/* ============================================================
   Lyd for musikkbøkene (Gitarboka og Fløyteboka)

   Alt lages i nettleseren med Web Audio, uten lydfiler.
   Toner skrives som «C4», «F#4», «Bb4» i koden (engelsk B er norsk H).
   Bruk LYD.norsk() når de skal vises: B4 -> H, Bb4 -> B.

     LYD.start()                          må kalles i et trykk (iOS)
     LYD.spill("A4", {klang, lengde, naar, styrke})   klang: "gitar" | "floyte" | "piano"
     LYD.akkord(["E2","B2",…], {ned, spre, demp})     et drag over strengene
     LYD.klikk(sterk, naar)               metronomlyd
     LYD.metronom({bpm, slag, ved})       -> {stopp(), bpm(n)}; ved(slag, tid) kalles presist
     LYD.stopp()                          demper alt som klinger
     LYD.lytt({ved, lav, hoy})            slår på mikrofonen -> {stopp(), akkord(toner)}
     LYD.les(tekst)                       leser høyt på norsk
   Lyden fra mikrofonen lagres aldri og sendes aldri noe sted.
   ============================================================ */
const LYD = (() => {
  const NAVN = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
  const TRINN = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  let ac = null, ut = null, buss = null;

  function start() {
    try {
      if (!ac) {
        ac = new (window.AudioContext || window.webkitAudioContext)();
        ut = ac.createDynamicsCompressor(); ut.threshold.value = -14; ut.ratio.value = 6;
        ut.connect(ac.destination);
        nyBuss();
      }
      if (ac.state !== "running") ac.resume().catch(() => {});
    } catch (e) {}
    return ac;
  }
  function nyBuss() { buss = ac.createGain(); buss.gain.value = .9; buss.connect(ut); }
  function stopp() {
    if (!ac) return;
    const b = buss; b.gain.setTargetAtTime(0, ac.currentTime, .03); setTimeout(() => b.disconnect(), 300); nyBuss();
  }
  const naa = () => ac ? ac.currentTime : 0;

  /* ---------- Toner og navn ---------- */
  function midi(n) {
    if (typeof n === "number") return n;
    const m = /^([A-G])(#|b)?(-?\d)$/.exec(n);
    return m ? (+m[3] + 1) * 12 + TRINN[m[1]] + (m[2] === "#" ? 1 : m[2] === "b" ? -1 : 0) : NaN;
  }
  const navn = m => NAVN[((m % 12) + 12) % 12] + (Math.floor(m / 12) - 1);
  const frekvens = n => 440 * 2 ** ((midi(n) - 69) / 12);
  // Norsk visning uten oktav: H for engelsk B, B for engelsk Bb, ♯ og ♭ ellers.
  function norsk(n) {
    const s = (typeof n === "number" ? navn(n) : n).replace(/-?\d+$/, "");
    if (s === "B") return "H";
    if (s === "Bb" || s === "A#") return "B";
    return s.replace("#", "♯").replace("b", "♭");
  }
  // Slik tonen sies: Fiss, Ciss, Ess …
  function uttale(n) {
    const s = (typeof n === "number" ? navn(n) : n).replace(/-?\d+$/, "");
    return { "C#": "Ciss", "D#": "Diss", "F#": "Fiss", "G#": "Giss", "A#": "B", Bb: "B", B: "H", Eb: "Ess", Ab: "Ass", Db: "Dess", Gb: "Gess" }[s] || s;
  }

  /* ---------- Instrumentene ---------- */
  // Gitarstreng med Karplus–Strong: støy som går i ring i en bitteliten forsinkelse og blir mørkere for hver runde.
  const strenger = new Map();
  function strengbuffer(f, demp) {
    const nk = f.toFixed(2) + (demp ? "d" : "");
    if (strenger.has(nk)) return strenger.get(nk);
    const sr = ac.sampleRate, sek = demp ? .35 : 3.2, L = Math.floor(sr * sek), b = ac.createBuffer(1, L, sr), d = b.getChannelData(0);
    const P = sr / f, N = Math.floor(P - .5), frac = P - .5 - N, ap = (1 - frac) / (1 + frac), ring = new Float32Array(N);
    let sist = 0;
    for (let i = 0; i < N; i++) { const r = Math.random() * 2 - 1; sist = sist * .45 + r * .55; ring[i] = sist; }
    // Anslaget en femtedel inne på strengen tar bort noen overtoner og gir en rundere klang.
    const pl = Math.max(1, Math.floor(N * .2)), r2 = ring.slice(); for (let i = 0; i < N; i++) ring[i] = r2[i] - r2[(i + pl) % N] * .8;
    const tap = demp ? .93 : Math.min(.9992, .9965 + .0022 * Math.min(1, 110 / f + .2));
    let i0 = 0, x1 = 0, y1 = 0, forrige = 0;
    for (let i = 0; i < L; i++) {
      const v = ring[i0], mid = tap * (.5 * v + .5 * forrige); forrige = v;
      const y = ap * mid + x1 - ap * y1; x1 = mid; y1 = y;
      ring[i0] = y; i0 = (i0 + 1) % N; d[i] = v;
    }
    let maks = 0; for (let i = 0; i < L; i++) maks = Math.max(maks, Math.abs(d[i]));
    const ut_ = Math.floor(sr * .05); for (let i = 0; i < L; i++) d[i] = d[i] / maks * Math.min(1, (L - i) / ut_);
    if (strenger.size > 90) strenger.clear();
    strenger.set(nk, b);
    return b;
  }
  function gitar(f, t, lengde, styrke, demp) {
    const s = ac.createBufferSource(), g = ac.createGain(), kr = ac.createBiquadFilter();
    s.buffer = strengbuffer(f, demp); kr.type = "peaking"; kr.frequency.value = 210; kr.gain.value = 5; kr.Q.value = .9;
    s.connect(kr); kr.connect(g); g.connect(buss);
    g.gain.setValueAtTime(styrke * .8, t);
    if (lengde) g.gain.setTargetAtTime(0, t + lengde, .06);
    s.start(t); s.stop(t + (lengde ? lengde + .5 : 3.2));
    return { stopp: tid => { try { g.gain.cancelScheduledValues(tid); g.gain.setTargetAtTime(0, tid, .03); s.stop(tid + .3); } catch (e) {} } };
  }
  let stoy = null;
  function floyte(f, t, lengde, styrke) {
    const g = ac.createGain(), sl = lengde || .8;
    if (!stoy) { stoy = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = stoy.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
    const lfo = ac.createOscillator(), lg = ac.createGain();
    lfo.frequency.value = 4.8; lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(f * .0035, t + Math.min(.6, sl)); lfo.connect(lg);
    const alle = [lfo];
    [[1, 1], [2, .16], [3, .1], [4, .025]].forEach(([k, a]) => {
      const o = ac.createOscillator(), og = ac.createGain();
      o.frequency.setValueAtTime(f * k * .985, t); o.frequency.exponentialRampToValueAtTime(f * k, t + .045);
      lg.connect(o.detune); og.gain.value = a; o.connect(og); og.connect(g); alle.push(o);
    });
    const n = ac.createBufferSource(), nf = ac.createBiquadFilter(), ng = ac.createGain();
    n.buffer = stoy; n.loop = true; nf.type = "bandpass"; nf.frequency.value = f * 2; nf.Q.value = 1.2;
    ng.gain.setValueAtTime(.18, t); ng.gain.exponentialRampToValueAtTime(.022, t + .07); n.connect(nf); nf.connect(ng); ng.connect(g); alle.push(n);
    g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(styrke * .32, t + .035);
    g.gain.setValueAtTime(styrke * .32, t + Math.max(.04, sl - .05)); g.gain.linearRampToValueAtTime(.0001, t + sl + .03);
    g.connect(buss);
    alle.forEach(o => { o.start(t); o.stop(t + sl + .08); });
    return { stopp: tid => { try { g.gain.cancelScheduledValues(tid); g.gain.setTargetAtTime(0, tid, .02); } catch (e) {} } };
  }
  function piano(f, t, lengde, styrke) {
    const g = ac.createGain(), sl = Math.max(.5, lengde || .8) + .4;
    [["triangle", 1, 1], ["sine", 2, .25], ["sine", 3, .06]].forEach(([ty, k, a]) => { const o = ac.createOscillator(), og = ac.createGain(); o.type = ty; o.frequency.value = f * k; og.gain.value = a; o.connect(og); og.connect(g); o.start(t); o.stop(t + sl + .05); });
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(styrke * .34, t + .01); g.gain.exponentialRampToValueAtTime(styrke * .12, t + .25); g.gain.exponentialRampToValueAtTime(.0001, t + sl);
    g.connect(buss);
    return { stopp: tid => { try { g.gain.cancelScheduledValues(tid); g.gain.setTargetAtTime(0, tid, .03); } catch (e) {} } };
  }

  function spill(n, { klang = "piano", lengde, naar = 0, styrke = .8, demp = false } = {}) {
    if (!start()) return null;
    const f = frekvens(n), t = ac.currentTime + Math.max(0, naar) + .005;
    if (!(f > 20)) return null;
    return klang === "gitar" ? gitar(f, t, lengde, styrke, demp) : klang === "floyte" ? floyte(f, t, lengde, styrke) : piano(f, t, lengde, styrke);
  }
  // Ett drag over strengene. ned = fra den mørkeste til den lyseste.
  function akkord(toner, { ned = true, spre = .022, styrke = .55, naar = 0, lengde, demp = false } = {}) {
    const l = toner.filter(x => x !== null && x !== undefined && x !== "x");
    (ned ? l : l.slice().reverse()).forEach((n, i) => spill(n, { klang: "gitar", naar: naar + i * spre, styrke: styrke * (ned ? 1 : .8), lengde, demp }));
  }

  function klikk(sterk, naar = 0) {
    if (!start()) return;
    const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + Math.max(0, naar);
    o.frequency.value = sterk ? 1568 : 1046; o.type = "triangle";
    g.gain.setValueAtTime(sterk ? .5 : .3, t); g.gain.exponentialRampToValueAtTime(.001, t + .06);
    o.connect(g); g.connect(ut); o.start(t); o.stop(t + .08);
  }
  // Lydklokken bestemmer takten; setTimeout ser bare litt fram i tid. ved(slag, omSekunder) kalles når slaget høres.
  function metronom({ bpm = 80, slag = 4, ved = null, lyd = true } = {}) {
    if (!start()) return { stopp() {}, bpm() {} };
    let gaar = true, n = 0, neste = ac.currentTime + .1, tid = null;
    (function runde() {
      if (!gaar) return;
      if (neste < ac.currentTime - .5) neste = ac.currentTime + .05;   // siden har vært i bakgrunnen
      while (neste < ac.currentTime + .15) {
        const om = neste - ac.currentTime, s = n % slag;
        if (lyd) klikk(s === 0, om);
        if (ved) { const nn = n; setTimeout(() => gaar && ved(s, nn), Math.max(0, om * 1000)); }
        n++; neste += 60 / bpm;
      }
      tid = setTimeout(runde, 40);
    })();
    return { stopp() { gaar = false; clearTimeout(tid); }, bpm(b) { bpm = b; } };
  }

  /* ---------- Mikrofonen ---------- */
  // YIN: finner hvor lang én svingning er ved å måle hvor lik lyden er med seg selv litt senere.
  function yin(b, sr, lav, hoy) {
    const W = Math.min(1024, b.length >> 1), maks = Math.min(Math.floor(sr / lav), b.length - W - 1), min = Math.max(2, Math.floor(sr / hoy));
    const d = new Float32Array(maks + 2);
    for (let t = 1; t <= maks + 1 && t + W <= b.length; t++) { let s = 0; for (let i = 0; i < W; i++) { const x = b[i] - b[i + t]; s += x * x; } d[t] = s; }
    d[0] = 1; let sum = 0;
    for (let t = 1; t <= maks + 1; t++) { sum += d[t]; d[t] = sum ? d[t] * t / sum : 1; }
    let tau = -1;
    for (let t = min; t <= maks; t++) if (d[t] < .14) { while (t + 1 <= maks && d[t + 1] < d[t]) t++; tau = t; break; }
    if (tau < 0) { let m = .32; for (let t = min; t <= maks; t++) if (d[t] < m) { m = d[t]; tau = t; } if (tau < 0) return null; }
    const a = d[tau - 1], c = d[tau + 1], n = a + c - 2 * d[tau], sk = n ? (a - c) / (2 * n) : 0;
    return { f: sr / (tau + Math.max(-1, Math.min(1, sk))), q: 1 - d[tau] };
  }

  // ved({slag: "tone"|"stille"|"nivaa", navn, midi, cent, frekvens, styrke, ny, holdt}). «ny» er sann én gang per anslag.
  async function lytt({ ved, lav = 70, hoy = 2600, bilder = 3, stemming = 0 } = {}) {
    start();
    if (!ac) throw new Error("ingen lyd");
    if (!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia)) throw new Error("ingen mikrofon");
    const strom = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
    const kilde = ac.createMediaStreamSource(strom), an = ac.createAnalyser(), fa = ac.createAnalyser();
    an.fftSize = 4096; fa.fftSize = 16384; fa.smoothingTimeConstant = .3; kilde.connect(an); kilde.connect(fa);
    const buf = new Float32Array(an.fftSize), sp = new Float32Array(fa.frequencyBinCount);
    let gaar = true, raf = 0, gulv = .002, sist = null, stab = null, k = 0, lavest = 1, t0 = 0, klar = true, forrigeKjoring = 0, varStille = true, siden = 0;
    // Lyder siden selv lager, skal ikke telle: kall pause(ms) når det spilles noe.
    let stilleTil = 0;
    function runde(naa_) {
      if (!gaar) return;
      raf = requestAnimationFrame(runde);
      if (naa_ - forrigeKjoring < 22) return;
      forrigeKjoring = naa_;
      an.getFloatTimeDomainData(buf);
      const b = buf.subarray(buf.length - 2048 - Math.ceil(ac.sampleRate / lav));
      let r = 0; for (let i = b.length - 1024; i < b.length; i++) r += b[i] * b[i]; r = Math.sqrt(r / 1024);
      gulv = r < gulv ? Math.max(.0004, r) : Math.min(.02, gulv * 1.002);
      const grense = Math.max(.004, gulv * 3.5);
      ved({ slag: "nivaa", styrke: Math.min(1, r / (grense * 6)) });
      if (r < grense || naa_ < stilleTil) {
        k = 0; stab = null; if (r < grense * .7) klar = true; lavest = Math.min(lavest, r);
        if (!varStille) { varStille = true; ved({ slag: "stille" }); }
        return;
      }
      const p = yin(b, ac.sampleRate, lav, hoy);
      if (!p || p.q < .75) { k = 0; return; }
      const halv = 12 * Math.log2(p.f / 440) + 69 - stemming / 100, m = Math.round(halv), cent = Math.round((halv - m) * 100);
      if (m === stab) k++; else { stab = m; k = 1; siden = naa_; }
      if (naa_ - t0 < 160) lavest = r; else lavest = Math.min(lavest, r);
      if (k < bilder) return;
      const ny = m !== sist || klar || r > lavest * 1.9;
      if (ny) { sist = m; klar = false; t0 = naa_; lavest = r; siden = naa_; }
      varStille = false;
      ved({ slag: "tone", navn: navn(m), midi: m, cent, frekvens: p.f, styrke: Math.min(1, r / (grense * 6)), ny, holdt: naa_ - siden });
    }
    raf = requestAnimationFrame(runde);
    // Hvor godt klinger akkorden? Ser etter hver tone i lydbildet. Svarer { treff 0–1, mangler: [tonenavn], ekstra: [tonenavn] }.
    function akkordSjekk(toner) {
      fa.getFloatFrequencyData(sp);
      const bin = f => Math.round(f / (ac.sampleRate / fa.fftSize)), krom = new Float32Array(12);
      let topp = -200; for (let i = bin(70); i < bin(1400); i++) topp = Math.max(topp, sp[i]);
      for (let m = 40; m <= 84; m++) {
        const i = bin(440 * 2 ** ((m - 69 + stemming / 100) / 12)); let v = -200; for (let j = i - 1; j <= i + 1; j++) v = Math.max(v, sp[j]);
        const side = Math.max(sp[bin(440 * 2 ** ((m - 69.5) / 12))], sp[bin(440 * 2 ** ((m - 68.5) / 12))]);
        if (v > topp - 38 && v > side + 3) krom[m % 12] += 10 ** ((v - topp) / 20);
      }
      const vil = [...new Set(toner.filter(x => x != null).map(x => midi(x) % 12))], maks = Math.max(...krom) || 1;
      const mangler = vil.filter(x => krom[x] < maks * .07), ekstra = [...krom.keys()].filter(x => !vil.includes(x) && krom[x] > maks * .5);
      return { treff: Math.max(0, (vil.length - mangler.length - ekstra.length * .5) / vil.length), mangler: mangler.map(x => NAVN[x]), ekstra: ekstra.map(x => NAVN[x]), stille: topp < -75 };
    }
    return {
      stopp() { gaar = false; cancelAnimationFrame(raf); try { kilde.disconnect(); strom.getTracks().forEach(t => t.stop()); } catch (e) {} },
      pause(ms) { stilleTil = performance.now() + ms; },
      akkord: akkordSjekk
    };
  }

  /* ---------- Les høyt ---------- */
  let stemme = null;
  function finnStemme() { try { const s = speechSynthesis.getVoices(); stemme = s.find(v => /^(nb|no)/i.test(v.lang)) || s.find(v => /^nn/i.test(v.lang)) || null; } catch (e) {} }
  if ("speechSynthesis" in window) { finnStemme(); try { speechSynthesis.addEventListener("voiceschanged", finnStemme); } catch (e) {} }
  function les(tekst, { fart = .95, ferdig } = {}) {
    try {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(String(tekst).replace(/♯/g, "iss").replace(/<[^>]*>/g, ""));
      u.lang = "nb-NO"; if (stemme) u.voice = stemme; u.rate = fart; if (ferdig) u.onend = ferdig;
      speechSynthesis.speak(u);
    } catch (e) { if (ferdig) ferdig(); }
  }
  function tiStille() { try { speechSynthesis.cancel(); } catch (e) {} }

  return { start, stopp, naa, midi, navn, frekvens, norsk, uttale, spill, akkord, klikk, metronom, lytt, les, tiStille, kanLese: "speechSynthesis" in window, _yin: yin, kontekst: () => ac };
})();
window.LYD = LYD;
