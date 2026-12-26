/* ============================================================
   Instrumentlyder til musikksidene (musikkfaget på Skolen)

   48 instrumenter og 28 trommer som korte lydfiler i musikk/klang/ (lisens: klang/LISENS.txt). Hver fil hentes først når den trengs.
     KLANG.start()                       må kalles i et trykk (iOS)
     KLANG.hent(["fiolin", "trommer"])   henter lydfilene, gir et løfte
     KLANG.tone("fiolin", 69, { naar, lengde, styrke, pan })   69 = A4 (midi)
     KLANG.tromme("skarptromme", { naar, styrke, pan })
     KLANG.spill(hendelser, { ved, ferdig, sloyfe, fra })      -> { stopp() }
         hendelser: [{ t: sekund, i: "piano", m: 60, d: varighet, s: styrke 0–1, p: pan, k: nummeret som sendes til ved(k, h) }] eller { t, tr: "hihat", s }
     KLANG.svingning({ hz, styrke, form })                     -> { sett({hz, styrke, form}), stopp() }  (til lydbølgene)
     KLANG.stopp()                       alt blir stille
   Hver fil: et pip etter 0,1 s (merket), så én tone for hver fjerde halvtone fra og med «fra».
   ============================================================ */
const KLANG = (() => {
  const ROT = "/musikk/klang/", V = 1;
  // navn: [laveste tone, antall toner, sekunder per tone, 1 = holdt tone (kan forlenges)]
  const LISTE = { piano: [28, 18, 2.9, 0], cembalo: [36, 13, 2.2, 0], klokkespill: [72, 9, 2, 0], vibrafon: [53, 10, 2.5, 0], marimba: [45, 12, 1.3, 0], xylofon: [65, 10, 1.1, 0], rorklokker: [60, 6, 2.9, 0], hakkebrett: [48, 10, 2.4, 0], orgel: [36, 13, 2.4, 1], trekkspill: [48, 11, 2.3, 1], munnspill: [60, 9, 2.3, 1], gitar: [40, 12, 2.6, 0], stalgitar: [40, 12, 2.6, 0], elgitar: [40, 12, 2.6, 0], vrenggitar: [40, 11, 2.5, 1], kontrabass: [28, 9, 2.1, 0], elbass: [28, 9, 2.3, 0], synthbass: [28, 9, 1.8, 1], fiolin: [55, 11, 2.5, 1], bratsj: [48, 10, 2.5, 1], cello: [36, 10, 2.5, 1], strykebass: [28, 8, 2.5, 1], knips: [40, 13, 1.2, 0], harpe: [31, 16, 2.6, 0], pauker: [38, 5, 2.2, 0], strykere: [36, 14, 2.6, 1], kor: [43, 10, 2.6, 1], trompet: [54, 9, 2.3, 1], trombone: [40, 9, 2.3, 1], tuba: [28, 8, 2.3, 1], horn: [41, 10, 2.3, 1], messing: [43, 10, 2.3, 1], altsaks: [49, 9, 2.3, 1], tenorsaks: [44, 9, 2.3, 1], obo: [58, 9, 2.3, 1], fagott: [34, 10, 2.3, 1], klarinett: [50, 11, 2.3, 1], piccolo: [74, 8, 2.3, 1], floyte: [60, 10, 2.3, 1], blokkfloyte: [60, 9, 2.3, 1], panfloyte: [60, 9, 2.1, 1], blikkfloyte: [62, 8, 2.3, 1], okarina: [60, 8, 2.3, 1], firkant: [48, 11, 1.5, 1], sagtann: [48, 11, 1.5, 1], svev: [48, 9, 2.9, 1], sitar: [48, 9, 2.6, 0], banjo: [48, 10, 1.7, 0], shamisen: [50, 9, 1.7, 0], koto: [48, 10, 2.4, 0], mbira: [55, 9, 1.7, 0], sekkepipe: [55, 8, 2.2, 1], fele: [55, 11, 2.5, 1], zurna: [60, 8, 2.3, 1], stalpanne: [55, 9, 2, 0], taiko: [40, 4, 2, 0] };
  const TROMMER = "basstromme skarptromme kantslag klapp hihat hihataapen crash ride tamlav tammidt tamhoy tamburin kubjelle bongohoy bongolav congademp congahoy congalav timbaleshoy agogohoy agogolav kabasa maracas guiro claves treblokkhoy treblokklav triangel".split(" ");
  const NAVN = { piano: "piano", cembalo: "cembalo", klokkespill: "klokkespill", vibrafon: "vibrafon", marimba: "marimba", xylofon: "xylofon", rorklokker: "rørklokker", hakkebrett: "hakkebrett", orgel: "orgel", trekkspill: "trekkspill", munnspill: "munnspill", gitar: "gitar", stalgitar: "gitar med stålstrenger", elgitar: "elgitar", vrenggitar: "elgitar med vreng", kontrabass: "kontrabass (knipset)", elbass: "elbass", synthbass: "synthbass", fiolin: "fiolin", bratsj: "bratsj", cello: "cello", strykebass: "kontrabass", knips: "knipsede strenger", harpe: "harpe", pauker: "pauker", strykere: "strykere", kor: "kor", trompet: "trompet", trombone: "trombone", tuba: "tuba", horn: "valthorn", messing: "messingblåsere", altsaks: "altsaksofon", tenorsaks: "tenorsaksofon", obo: "obo", fagott: "fagott", klarinett: "klarinett", piccolo: "piccolofløyte", floyte: "tverrfløyte", blokkfloyte: "blokkfløyte", panfloyte: "panfløyte", blikkfloyte: "blikkfløyte", okarina: "okarina", firkant: "synth", sagtann: "synth", svev: "synth", sitar: "sitar", banjo: "banjo", shamisen: "shamisen", koto: "koto", mbira: "mbira", sekkepipe: "sekkepipe", fele: "fele", zurna: "zurna", stalpanne: "stålpanne", taiko: "taikotromme" };
  let ac = null, ut = null, buss = null, rom = null; const lyd = {}, klar = {}, aktive = new Set();

  function start() {
    if (!ac) {
      const C = window.AudioContext || window.webkitAudioContext; if (!C) return null;
      try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch (e) {}   // så lyden høres på iPad og iPhone selv om stillebryteren er på
      ac = new C(); ut = ac.createDynamicsCompressor(); ut.threshold.value = -12; ut.ratio.value = 5; ut.connect(ac.destination); buss = ac.createGain(); buss.gain.value = .85; buss.connect(ut);
      // Litt rom rundt lyden: en kort klang laget av støy som dør ut
      const n = Math.floor(ac.sampleRate * 1.1), b = ac.createBuffer(2, n, ac.sampleRate); for (let k = 0; k < 2; k++) { const d = b.getChannelData(k); let y = 0; for (let i = 0; i < n; i++) { y = y * .55 + (Math.random() * 2 - 1) * .45; d[i] = y * (1 - i / n) ** 3.2; } }
      const c = ac.createConvolver(), g = ac.createGain(); c.buffer = b; g.gain.value = .16; buss.connect(g); g.connect(c); c.connect(ut); rom = g;
    }
    if (ac.state !== "running") ac.resume().catch(() => {});
    return ac;
  }
  const lesLyd = d => new Promise((ok, nei) => { const p = ac.decodeAudioData(d, ok, nei); if (p && p.then) p.then(ok, nei); });
  function hentEn(n) {
    if (klar[n]) return klar[n]; if (n !== "trommer" && !LISTE[n]) return Promise.reject(new Error("Ukjent instrument: " + n)); start();
    return klar[n] = fetch(`${ROT}${n}.mp3?v=${V}`).then(r => { if (!r.ok) throw new Error("Får ikke hentet lyden"); return r.arrayBuffer(); }).then(lesLyd).then(b => {
      const d = b.getChannelData(0), sr = b.sampleRate; let m = 0, hvor = 0; for (let i = 0; i < Math.min(d.length, sr * .3); i++) if (Math.abs(d[i]) > m) { m = Math.abs(d[i]); hvor = i; }
      lyd[n] = { b, null: hvor / sr - .001 + .3 }; return lyd[n];
    }).catch(e => { delete klar[n]; throw e; });
  }
  const hent = l => Promise.all([...new Set([].concat(l))].map(hentEn));

  function avspill(x, fra, lengde, t, { fart = 1, styrke = .8, pan = 0, inn = .002, slipp = .06 }) {
    const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = x.b; s.playbackRate.value = fart; s.connect(g); let sist = g;
    if (pan && ac.createStereoPanner) { sist = ac.createStereoPanner(); sist.pan.value = pan; g.connect(sist); } sist.connect(buss);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(styrke, t + inn); g.gain.setValueAtTime(styrke, Math.max(t + inn, t + lengde)); g.gain.linearRampToValueAtTime(0, t + lengde + slipp);
    s.start(t, x.null + fra); s.stop(t + lengde + slipp + .02); const o = { s, g }; aktive.add(o); s.onended = () => aktive.delete(o); return o;
  }
  function tone(i, m, { naar = 0, lengde = 1, styrke = .8, pan = 0, tid } = {}) {
    if (!start() || !lyd[i]) return; const [fra, antall, sek, holdt] = LISTE[i], n = Math.max(0, Math.min(antall - 1, Math.round((m - fra) / 4))), fart = 2 ** ((m - fra - n * 4) / 12), bit = sek + .06, t = (tid === undefined ? ac.currentTime : tid) + naar + .005, plass = n * bit, varer = sek / fart;
    if (!holdt) { avspill(lyd[i], plass, Math.min(lengde, varer - .08), t, { fart, styrke, pan, slipp: Math.min(.12, .08 + lengde * .05) }); return; }
    // Holdte toner som er lengre enn lyden: samme tone en gang til, over i hverandre
    const hel = varer - .42; let gaatt = 0, k = 0; while (gaatt < lengde && k < 12) { const l = Math.min(lengde - gaatt, k ? hel - .35 / fart : hel); avspill(lyd[i], plass + (k ? .35 : 0), l, t + gaatt, { fart, styrke, pan, inn: k ? .12 : .004, slipp: gaatt + l < lengde - .01 ? .14 : .07 }); gaatt += l; k++; }
  }
  function tromme(n, { naar = 0, styrke = .8, pan = 0, tid } = {}) {
    const i = TROMMER.indexOf(n); if (!start() || !lyd.trommer || i < 0) return; const t = (tid === undefined ? ac.currentTime : tid) + naar + .005;
    const o = avspill(lyd.trommer, i * 1.36, 1.25, t, { styrke, pan }); if (n === "hihat") aktive.forEach(a => { if (a.aapen && a !== o) { try { a.g.gain.cancelScheduledValues(t); a.g.gain.setTargetAtTime(0, t, .02); } catch (e) {} } }); if (n === "hihataapen") o.aapen = true;
  }
  const maa = l => [...new Set(l.map(h => h.tr ? "trommer" : h.i))];
  // Lydklokka bestemmer når alt høres. setTimeout ser bare et lite stykke fram, så det går an å stoppe og bytte tempo.
  let spiller = null;
  function spill(l, { ved, ferdig, sloyfe, lengde, klar: kl } = {}) {
    if (spiller) spiller.stopp(); start(); const h = l.slice().sort((a, b) => a.t - b.t), slutt = lengde || Math.max(0, ...h.map(x => x.t + (x.d || .3))); let gaar = true, tid = null, i = 0, null0 = 0, runde = 0; const vent = new Set();
    const o = { stopp() { if (!gaar) return; gaar = false; clearTimeout(tid); vent.forEach(clearTimeout); stopp(); if (spiller === o) spiller = null; if (ferdig) ferdig(false); }, get gaar() { return gaar; }, naa: () => null0 ? ac.currentTime - null0 : 0 }; spiller = o;
    const senere = (f, s) => { const x = setTimeout(() => { vent.delete(x); f(); }, Math.max(0, s * 1000)); vent.add(x); };
    hent(maa(h)).then(() => { if (!gaar) return; if (kl) kl(); null0 = ac.currentTime + .12; (function gaa() { if (!gaar) return; const naa = ac.currentTime - null0;
      while (i < h.length && h[i].t + runde * slutt < naa + .25) { const x = h[i++], t = null0 + x.t + runde * slutt; if (x.tr) tromme(x.tr, { tid: t, styrke: x.s, pan: x.p }); else if (x.m !== undefined) tone(x.i, x.m, { tid: t, lengde: x.d, styrke: x.s, pan: x.p }); if (ved && x.k !== undefined) senere(() => gaar && ved(x.k, x), t - ac.currentTime); if (i === h.length && sloyfe) { i = 0; runde++; } }
      if (i >= h.length) { senere(() => { if (!gaar) return; gaar = false; if (spiller === o) spiller = null; if (ferdig) ferdig(true); }, null0 + slutt - ac.currentTime + .05); return; } tid = setTimeout(gaa, 60); })(); }).catch(() => { gaar = false; if (spiller === o) spiller = null; if (ferdig) ferdig(false, "Får ikke hentet lyden. Sjekk nettet, og prøv igjen."); });
    return o;
  }
  function stopp() { if (!ac) return; const t = ac.currentTime; aktive.forEach(({ s, g }) => { try { g.gain.cancelScheduledValues(t); g.gain.setTargetAtTime(0, t, .02); s.stop(t + .15); } catch (e) {} }); aktive.clear(); if (spiller && spiller.gaar) spiller.stopp(); }
  function svingning({ hz = 440, styrke = .4, form = "sine" } = {}) {
    if (!start()) return { sett() {}, stopp() {} }; const o = ac.createOscillator(), g = ac.createGain(), f = { sine: 1, triangle: .9, square: .32, sawtooth: .36 }; let fo = form; o.type = form; o.frequency.value = hz; g.gain.value = 0; o.connect(g); g.connect(ut); o.start(); g.gain.setTargetAtTime(styrke * f[form] * .5, ac.currentTime, .03);
    return { sett(v) { if (v.form) o.type = fo = v.form; if (v.hz) o.frequency.setTargetAtTime(v.hz, ac.currentTime, .015); if (v.styrke !== undefined) styrke = v.styrke; g.gain.setTargetAtTime(styrke * f[fo] * .5, ac.currentTime, .03); }, stopp() { g.gain.setTargetAtTime(0, ac.currentTime, .03); o.stop(ac.currentTime + .3); } };
  }
  document.addEventListener("visibilitychange", () => { if (document.hidden && spiller) spiller.stopp(); });
  return { start, hent, tone, tromme, spill, stopp, svingning, LISTE, TROMMER, NAVN, get spiller() { return spiller; }, naa: () => ac ? ac.currentTime : 0, treghet: () => ac ? (ac.outputLatency || ac.baseLatency || 0) : 0 };
})();
