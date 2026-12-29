/* ============================================================
   Pianoboka: toner, sanger som data, pianolyd og opplesing

   Toner skrives på engelsk i koden (B4 = B, Bb4 = bess).
   Inni motoren er en tone et tall (midi, C4 = 60).

     MUSIKK.midi("F#4")   MUSIKK.navn(66)      -> 66, "F#4"
     MUSIKK.vis("Bb4")    MUSIKK.si("F#4")     -> "B♭", "fiss"
     MUSIKK.tolk(sang)    gjør en sang (se js/sanger.js) om til takter og steg
     PIANO.start()        må kalles i et trykk (iPad)
     PIANO.ned(m, styrke), PIANO.opp(m)        en tangent trykkes og slippes
     PIANO.spill(m, {lengde, naar, styrke})    en tone med fast lengde
     PIANO.pedal(paa), PIANO.klikk(sterk, naar), PIANO.stille()
     TALE.les(tekst, ferdig) når noen har trykket, TALE.selv(tekst, ferdig) ellers, TALE.stopp()
   Lyden lages i nettleseren. Ingen lydfiler.
   ============================================================ */
const MUSIKK = (() => {
  const NN = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
  const HT = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }, TR = { C: 0, D: 1, E: 2, F: 3, G: 4, A: 5, B: 6 };
  const COL = { C: "#ff4f3b", D: "#ff9a1f", E: "#ffd23f", F: "#3cc46b", G: "#2f8cff", A: "#9b5cff", B: "#ff6fb5" };
  const CNAVN = { C: "rød", D: "oransje", E: "gul", F: "grønn", G: "blå", A: "lilla", B: "rosa" };
  const SVART = "#2b2740";
  const del = n => { const m = /^([A-G])(#|b|n)?(-?\d)?$/.exec(n); return m ? { b: m[1], f: m[2] === "n" ? "" : m[2] || "", o: +m[3] } : null; };
  const midi = n => { if (typeof n === "number") return n; const d = del(n); return d ? (d.o + 1) * 12 + HT[d.b] + (d.f === "#" ? 1 : d.f === "b" ? -1 : 0) : NaN; };
  const navn = m => NN[((m % 12) + 12) % 12] + (Math.floor(m / 12) - 1);
  const tekst = n => typeof n === "number" ? navn(n) : n;
  const svart = m => [1, 3, 6, 8, 10].includes(((midi(m) % 12) + 12) % 12);
  // Eieren ville ha B i stedet for H (28. desember 2026), slik det står på klistremerkene. Den svarte ved siden av heter bess (B♭).
  function vis(n) { const d = del(tekst(n)); return d.b + (d.f === "#" ? "♯" : d.f === "b" ? "♭" : ""); }
  const SI = { "C#": "ciss", "D#": "diss", "E#": "eiss", "F#": "fiss", "G#": "giss", "A#": "aiss", "B#": "biss", Db: "dess", Eb: "ess", Fb: "fess", Gb: "gess", Ab: "ass", Bb: "bess", Cb: "cess" };
  const si = n => { const d = del(tekst(n)); return SI[d.b + d.f] || d.b; };
  const farge = n => { const d = del(tekst(n)); return svart(n) ? SVART : COL[navn(midi(n))[0]]; };
  // «C (rød)», «fiss (svart)»
  const medFarge = n => svart(n) ? `${si(n)} (svart)` : `${vis(n)} (${CNAVN[navn(midi(n))[0]]})`;
  const og = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " og " + l[l.length - 1];
  // Trinn over C0: hvert trinn er en halv linjeavstand på notearket. C4 = 28.
  const trinn = n => { const d = del(tekst(n)); return d.o * 7 + TR[d.b]; };

  /* ---------- Sanger ---------- */
  const rund = x => Math.round(x * 960) / 960;
  function hand(txt, h, L, opptakt) {
    const ut = []; let t = 0;
    for (const x of String(txt || "").trim().split(/\s+/)) {
      if (!x || /^\|+$/.test(x)) continue;
      const k = x.lastIndexOf(":"), a = k < 0 ? x : x.slice(0, k), d = k < 0 ? 1 : +x.slice(k + 1) || 1;
      const e = { h, t: rund(t), d, pause: a === "r", toner: [] };
      if (!e.pause) e.toner = a.split("+").map(y => { const [n, f] = y.split("@"); return { n, m: midi(n), f: +f || 0, h, d, t: e.t }; }).sort((p, q) => p.m - q.m);
      e.takt = opptakt ? Math.floor((t - opptakt) / L + 1e-6) + 1 : Math.floor(t / L + 1e-6);
      ut.push(e); t += d;
    }
    return { ev: ut, slutt: rund(t) };
  }
  // Sangen som takter og steg. Et steg er alt som skal trykkes på samme tid.
  function tolk(s) {
    const [a, b] = (s.takt || "4/4").split("/").map(Number), L = a * 4 / b, op = s.opptakt || 0;
    const H = hand(s.h, "h", L, op), V = hand(s.v, "v", L, op);
    if (s.ord) { const st = String(s.ord).trim().split(/\s+/); let i = 0; const mel = s.mel === "v" ? V : H; mel.ev.forEach(e => { if (!e.pause) { const o = st[i++]; e.ord = o && o !== "_" ? o : ""; } }); }
    return lagSteg({ s, L, slagT: a, slagN: b, op, h: H.ev, v: V.ev, slutt: Math.max(H.slutt, V.slutt), fra: 0 });
  }
  function lagSteg(P) {
    const m = new Map();
    for (const e of [...P.h, ...P.v]) if (!e.pause) { if (!m.has(e.t)) m.set(e.t, { t: e.t, toner: [], takt: e.takt }); m.get(e.t).toner.push(...e.toner); }
    P.steg = [...m.values()].sort((x, y) => x.t - y.t);
    P.steg.forEach((x, i) => { x.i = i; x.d = (i + 1 < P.steg.length ? P.steg[i + 1].t : P.slutt) - x.t; x.toner.sort((p, q) => p.m - q.m); });
    P.takter = 1 + Math.max(-1, ...P.h.map(e => e.takt), ...P.v.map(e => e.takt));
    return P;
  }
  // Bare noen takter, og bare en av hendene. hender: "h" | "v" | "b"
  function utdrag(P, { hender = "b", fra = 0, til = 1e9 } = {}) {
    const t0 = fra <= 0 ? 0 : P.op ? P.op + (fra - 1) * P.L : fra * P.L;
    const ta = l => l.filter(e => e.takt >= fra && e.takt < til).map(e => ({ ...e, t: rund(e.t - t0), takt: e.takt - fra, toner: e.toner.map(x => ({ ...x, t: rund(e.t - t0) })) }));
    const h = hender === "v" ? [] : ta(P.h), v = hender === "h" ? [] : ta(P.v), siste = [...h, ...v].reduce((a, e) => Math.max(a, e.t + e.d), 0);
    return lagSteg({ ...P, h, v, op: fra <= 0 ? P.op : 0, slutt: rund(siste), fra });
  }
  const alleMidi = P => P.steg.flatMap(s => s.toner.map(x => x.m));

  /* ---------- Akkorder ---------- */
  const AKK = { "": [0, 4, 7], m: [0, 3, 7], 7: [0, 4, 7, 10], m7b5: [0, 3, 6, 10], m7: [0, 3, 7, 10], maj7: [0, 4, 7, 11], dim: [0, 3, 6], sus4: [0, 5, 7], 6: [0, 4, 7, 9] };
  function akkord(navnet) {
    const m = /^([A-G])(#|b)?(maj7|m7b5|m7|m|7|dim|sus4|6)?/.exec(navnet); if (!m) return null;
    const b = m[1] === "H" ? "B" : m[1], g = (HT[b] + (m[2] === "#" ? 1 : m[2] === "b" ? -1 : 0) + 12) % 12;
    return { navn: navnet, grunn: g, slag: m[3] || "", kl: AKK[m[3] || ""].map(x => (g + x) % 12) };
  }
  // Akkorden skrevet på norsk: Bb -> B, B -> H
  const visAkkord = a => String(a).replace("#", "♯").replace(/^([A-G])b/, "$1♭");

  return { NN, COL, CNAVN, SVART, midi, navn, svart, vis, si, farge, medFarge, og, trinn, del, tolk, utdrag, alleMidi, akkord, visAkkord, rund, lagSteg };
})();

/* ---------- Pianoet ----------
   Hver tone er to litt ulike svingninger (strengene i et piano er aldri helt like), et filter som gjør klangen mørkere
   mens tonen dør ut, og et lite dunk fra hammeren. Lett nok for en gammel iPad. */
const PIANO = (() => {
  let ac = null, ut = null, stoy = null, bolger = null, pedal = false, lytter = false, prover = 0;
  const nede = new Map(); let alle = [];
  // iPad og iPhone: uten «playback» er pianoet stumt når stillebryteren er på. Med mikrofonen på må det være «play-and-record».
  function okt(mik) { lytter = !!mik; try { if (navigator.audioSession) navigator.audioSession.type = lytter ? "play-and-record" : "playback"; } catch (e) {} }
  // Safari slår bare på lyden når fingeren slippes (pointerup, touchend, click), ikke når den treffer skjermen. Er lyden
  // fortsatt stum etterpå, for eksempel etter en telefonsamtale eller skjermlås, lages den på nytt ved neste trykk.
  function vekk() {
    if (!start() || ac.state === "running" || lytter || prover) return; const a = ac;
    prover = setTimeout(() => { prover = 0; if (ac !== a || a.state === "running" || lytter) return; ac = null; nede.clear(); alle = []; try { a.close(); } catch (e) {} }, 700);
  }
  function start() {
    try {
      if (!ac) {
        okt(lytter);
        ac = new (window.AudioContext || window.webkitAudioContext)();
        const k = ac.createDynamicsCompressor(); k.threshold.value = -16; k.ratio.value = 5; k.release.value = .2;
        ut = ac.createGain(); ut.gain.value = .95; ut.connect(k); k.connect(ac.destination);
        stoy = ac.createBuffer(1, Math.floor(ac.sampleRate * .1), ac.sampleRate); const d = stoy.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
        bolger = [[1, .62, .42, .3, .2, .15, .1, .07, .05, .035, .025, .018], [1, .42, .2, .12, .075, .045, .028, .016, .01], [1, .2, .07, .03, .012]].map(l => { const r = new Float32Array(l.length + 1), im = new Float32Array(l.length + 1); l.forEach((v, i) => { im[i + 1] = v; }); return ac.createPeriodicWave(r, im); });
      }
      if (ac.state !== "running") { const p = ac.resume(); if (p && p.catch) p.catch(() => {}); }
    } catch (e) {}
    return ac;
  }
  const kl = x => Math.max(.05, Math.min(1, x));
  function lag(m, styrke, t) {
    const f = 440 * 2 ** ((m - 69) / 12), g = ac.createGain(), fi = ac.createBiquadFilter(), osc = [];
    const w = bolger[m < 52 ? 0 : m < 74 ? 1 : 2], s = kl(styrke), topp = .34 * (.25 + .75 * s) * (m < 48 ? 1.15 : m > 84 ? .8 : 1);
    const dod = Math.max(.35, 2.6 - (m - 36) * .038);   // dype toner varer lenger
    fi.type = "lowpass"; fi.Q.value = .4; const f0 = Math.min(11000, f * (2 + 6 * s) + 500);
    fi.frequency.setValueAtTime(f0, t); fi.frequency.setTargetAtTime(Math.min(f0, f * 1.9 + 250), t + .02, dod * .35);
    for (const c of m < 80 ? [-1.6, 1.6] : [0]) { const o = ac.createOscillator(); o.setPeriodicWave(w); o.frequency.value = f; o.detune.value = c; o.connect(fi); osc.push(o); }
    fi.connect(g); g.connect(ut);
    const niv = topp / Math.sqrt(osc.length);
    g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(niv, t + .004); g.gain.setTargetAtTime(niv * .55, t + .006, .09); g.gain.setTargetAtTime(.0001, t + .3, dod);
    const n = ac.createBufferSource(), nf = ac.createBiquadFilter(), ng = ac.createGain();
    n.buffer = stoy; nf.type = "bandpass"; nf.frequency.value = Math.min(3800, 700 + f * 1.5); nf.Q.value = .8; ng.gain.setValueAtTime(.09 * s, t); ng.gain.exponentialRampToValueAtTime(.0005, t + .045);
    n.connect(nf); nf.connect(ng); ng.connect(g); n.start(t); n.stop(t + .06);
    const slutt = t + dod * 5 + .6;
    osc.forEach(o => { o.start(t); o.stop(slutt); });
    const v = { m, t, slutt, slipp(tid, fort) { if (v.sluppet) return; v.sluppet = true; const x = Math.max(tid, v.t + .02); try { g.gain.cancelScheduledValues(x); g.gain.setTargetAtTime(.00005, x, fort ? .03 : m > 88 ? .3 : .075); osc.forEach(o => o.stop(x + (fort ? .25 : .7))); v.slutt = x + .7; } catch (e) {} } };
    const na = ac.currentTime; alle = alle.filter(x => x.slutt > na); if (alle.length > 30) alle.shift().slipp(na, true);
    alle.push(v);
    return v;
  }
  const naa = () => ac ? ac.currentTime : 0;
  function ned(m, styrke = .7) { if (!start()) return; const g = nede.get(m); if (g) g.slipp(naa(), true); nede.set(m, lag(m, styrke, naa() + .002)); }
  // Et kort trykk skal likevel klinge litt (minst: sekunder), ellers høres det tomt ut.
  function opp(m, minst = .4) { const v = nede.get(m); if (!v) return; nede.delete(m); if (pedal) { v.venter = true; return; } v.slipp(Math.max(naa(), v.t + minst)); }
  function spill(m, { lengde = .6, naar = 0, styrke = .65 } = {}) {
    m = MUSIKK.midi(m); if (!start() || !(m > 20 && m < 109)) return null;
    const t = naa() + Math.max(0, naar) + .003, v = lag(m, styrke, t);
    if (pedal) v.venter = true; else v.slipp(t + Math.max(.12, lengde));
    return v;
  }
  function settPedal(p) { pedal = !!p; if (!pedal && ac) alle.forEach(v => { if (v.venter) { v.venter = false; v.slipp(naa()); } }); }
  // Metronomen er støy uten tonehøyde, så mikrofonen aldri tar den for en tone.
  function klikk(sterk, naar = 0) {
    if (!start()) return; const t = naa() + Math.max(0, naar), n = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
    n.buffer = stoy; f.type = "bandpass"; f.frequency.value = sterk ? 2900 : 2000; f.Q.value = 2.4; g.gain.setValueAtTime(sterk ? 1.5 : .8, t); g.gain.exponentialRampToValueAtTime(.001, t + (sterk ? .06 : .045));
    n.connect(f); f.connect(g); g.connect(ut); n.start(t); n.stop(t + .08);
  }
  function tromme(naar = 0, styrke = .8) {
    if (!start()) return; const t = naa() + Math.max(0, naar), o = ac.createOscillator(), g = ac.createGain();
    o.frequency.setValueAtTime(190, t); o.frequency.exponentialRampToValueAtTime(70, t + .12); g.gain.setValueAtTime(styrke * .8, t); g.gain.exponentialRampToValueAtTime(.001, t + .22);
    o.connect(g); g.connect(ut); o.start(t); o.stop(t + .25); klikk(false, naar);
  }
  // Applaus i så mange sekunder: 34 som klapper hver i sin takt. Regnet ut her, ikke et opptak. Svarer med en funksjon som stopper den.
  function applaus(sek = 4) {
    if (!start()) return () => {}; const sr = 24000, n = Math.floor(sek * sr), b = ac.createBuffer(2, n, sr), k = [b.getChannelData(0), b.getChannelData(1)], r = Math.random;
    const styrke = t => Math.min(1, t / .45) * (t > sek * .55 ? Math.max(0, 1 - (t - sek * .55) / (sek * .45)) ** 1.4 : 1);
    for (let p = 0; p < 34; p++) {
      const takt = 1 / (3.4 + r() * 2.2), lyd = .35 + r() * .65, h = r(), f = 2 * Math.PI * (900 + r() * 1900) / sr, q = .8 + r() * .1, c1 = 2 * q * Math.cos(f), c2 = -q * q, slutt = sek * (.72 + r() * .28);
      for (let t = r() * .5; t < slutt; t += takt * (.92 + r() * .16)) {
        const a = Math.floor(t * sr), lang = Math.floor(sr * (.018 + r() * .014)), s = lyd * styrke(t) * (.75 + r() * .25); let y1 = 0, y2 = 0;
        for (let i = 0; i < lang && a + i < n; i++) { const x = (r() * 2 - 1) * Math.exp(-i / (lang * .22)), y = x + c1 * y1 + c2 * y2; y2 = y1; y1 = y; const v = (y + x * 1.3) * s; k[0][a + i] += v * (1 - h * .7); k[1][a + i] += v * (.3 + h * .7); const e = a + i + 700; if (e < n) { k[0][e] += v * .22; k[1][e] += v * .22; } }
      }
    }
    let topp = .01; for (const d of k) for (let i = 0; i < n; i++) topp = Math.max(topp, Math.abs(d[i])); const kilde = ac.createBufferSource(), g = ac.createGain(); kilde.buffer = b; g.gain.value = .85 / topp; kilde.connect(g); g.connect(ut); kilde.start();
    return () => { try { g.gain.setTargetAtTime(0, naa(), .06); kilde.stop(naa() + .4); } catch (e) {} };
  }
  function stille() { pedal = false; nede.clear(); if (!ac) return; alle.forEach(v => { v.venter = false; v.sluppet = false; v.slipp(naa(), true); }); alle = []; }
  const fanfare = () => [60, 64, 67, 72, 67, 72].forEach((m, i) => spill(m, { lengde: i > 4 ? .9 : .2, naar: i * .13, styrke: .6 }));
  return { start, vekk, okt, ned, opp, spill, pedal: settPedal, erPedal: () => pedal, klikk, tromme, applaus, stille, fanfare, naa, ac: () => ac };
})();

/* ---------- Les høyt ---------- */
const TALE = (() => {
  const kan = "speechSynthesis" in window; let nr = 0;
  const rens = t => String(t).replace(/<small>.*?<\/small>/g, "").replace(/<[^>]*>/g, " ").replace(/\b([A-G])m\b/g, "$1 moll").replace(/\b([A-G])7\b/g, "$1 sju").replace(/([A-G])♯/g, (_, b) => MUSIKK.si(b + "#4")).replace(/([A-G])♭/g, (_, b) => MUSIKK.si(b + "b4")).replace(/♯/g, " kryss ").replace(/♭/g, " b ").replace(/♮/g, " oppløsningstegn ").replace(/→/g, ", så ").replace(/½/g, "en halv").replace(/[★☆✓✕▶■↺♪♫]|\p{Extended_Pictographic}/gu, "").replace(/\s+/g, " ").trim();
  function les(t, ferdig) {
    const id = ++nr; let brukt = false; const f = () => { if (brukt || id !== nr) return; brukt = true; if (ferdig) ferdig(); }, s = rens(t);
    if (!kan || !s) { f(); return; }
    try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(s); STEMME.gi(u, "nb"); u.rate = .92; u.onend = f; u.onerror = f; speechSynthesis.speak(u); } catch (e) { f(); return; }
    if (ferdig) setTimeout(f, 2200 + s.length * 95);   // noen nettlesere sier aldri fra når de er ferdige
  }
  function stopp() { nr++; if (kan) try { speechSynthesis.cancel(); } catch (e) {} }
  // Det ingen har bedt om å få lest: bare når stemmen er slått på (/stemme.js), og aldri mens mikrofonen lytter. Svarer om det leses.
  function selv(t, ferdig) { if (!kan || !STEMME.paa() || !STEMME.har("nb") || LYTT.er() || (navigator.userActivation && !navigator.userActivation.hasBeenActive)) return false; les(t, ferdig); return true; }
  return { kan, les, selv, stopp, norsk: () => !!stemme, rens };
})();
