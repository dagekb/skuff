/* ============================================================
   Pianoboka: hør det ekte pianoet med mikrofonen

   Toner fra et piano klinger over i hverandre, og flere toner sammen ser ut som én dyp felles grunntone (C, E og G gir en
   C). Derfor letes det aldri etter én tonehøyde i hele lyden. I stedet:
     1. Anslaget: lyden får plutselig nye frekvenser. Grensen følger lyden i rommet, så en svak mikrofon går like bra.
     2. Det nye: lydbildet rett etter anslaget minus lydbildet rett før. Da er det som klang fra før, borte.
     3. Tonen: den tangenten som forklarer mest av det nye, med grunntone og overtoner. Bare tonenavnet teller, ikke oktaven.
   En riktig tone teller så snart den er sikker (ca. 0,1 s). En feil tone må være tydelig og vare, så dunk, prat og
   etterklang ikke blir til feil. Prøv endringer med node pianoboka/lytt-test.js.
   Lyden blir verken lagret eller sendt noe sted.

     LYTT.paa(mal)   mal: { riktig(m), tone(m), mangler(), treff(m), samlet(), glapp(), opptatt(), vis(m), nivaa(0–100), feil(tekst) }
     LYTT.av(), LYTT.er(), LYTT.stille(ms), LYTT.akkordTil(ms), LYTT.mal(nyttMal)
   ============================================================ */
const LYTT = (() => {
  const M = { paa: false, stille: 0, akkordTil: 0 };
  let mal = null, ac = null;
  const finnes = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia);

  // Rask Fourier-transformasjon av ekte tall. Gir styrken i hver frekvens (n/2 tall).
  function lagFft(n) {
    const re = new Float64Array(n), im = new Float64Array(n), rev = new Uint32Array(n), co = new Float64Array(n / 2), si = new Float64Array(n / 2), bit = Math.log2(n);
    for (let i = 0; i < n; i++) { let r = 0; for (let b = 0; b < bit; b++) if (i >> b & 1) r |= 1 << (bit - 1 - b); rev[i] = r; }
    for (let i = 0; i < n / 2; i++) { co[i] = Math.cos(2 * Math.PI * i / n); si[i] = Math.sin(2 * Math.PI * i / n); }
    return (b, fra, L, ut) => {                       // L lydprøver fra «fra», med myke kanter, og nuller resten
      for (let i = 0; i < n; i++) { re[rev[i]] = i < L ? b[fra + i] * (.5 - .5 * Math.cos(2 * Math.PI * (i + .5) / L)) : 0; im[i] = 0; }
      for (let s = 2; s <= n; s *= 2) { const h = s / 2, st = n / s; for (let i = 0; i < n; i += s) for (let j = 0, k = 0; j < h; j++, k += st) { const x = re[i + j + h] * co[k] + im[i + j + h] * si[k], y = im[i + j + h] * co[k] - re[i + j + h] * si[k]; re[i + j + h] = re[i + j] - x; im[i + j + h] = im[i + j] - y; re[i + j] += x; im[i + j] += y; } }
      for (let i = 0; i < n / 2; i++) ut[i] = Math.sqrt(re[i] * re[i] + im[i] * im[i]) * 2 / L;
      return ut;
    };
  }

  /* Hører på en strøm av lyd. se(buf, slutt): buf er de siste lydprøvene, og slutt er nummeret på den siste. Svarer med
     det som er hørt siden sist: [{ m, sikker }], der m er tangenten. riktig(m) sier om en tone er en av dem vi venter på. */
  function lagHorer(sr) {
    const HOPP = Math.round(sr * .0107), N1 = 1024, N2 = 8192, f1 = lagFft(N1), f2 = lagFft(N2), k0 = Math.ceil(90 * N1 / sr), k1 = Math.floor(5000 * N1 / sr), hz = sr / N2, B1 = Math.ceil(75 / hz), B2 = Math.floor(5200 / hz);
    const bilder = Array.from({ length: 5 }, () => new Float32Array(N1 / 2)), etter = new Float32Array(N2 / 2), foer = new Float32Array(N2 / 2), nytt = new Float32Array(N2 / 2);
    let neste = 0, nr = 0, stoy = 0, sterk = 0, ansl = null, sist = -1e9, stemt = 0, tak = 0, niva = 0, siste = null;
    // Hvor mye av toppene i «nytt» som passer med tangenten m
    let topper = [], sum = 0;
    function finnTopper() {
      topper = []; sum = 0; let maks = 0; for (let i = B1; i < B2; i++) if (nytt[i] > maks) maks = nytt[i];
      for (let i = B1; i < B2; i++) { const v = nytt[i]; if (v < maks * .03 || v < nytt[i - 1] || v <= nytt[i + 1]) continue; const a = nytt[i - 1], c = nytt[i + 1], d = a + c - 2 * v, p = d ? (a - c) / (2 * d) : 0, f = (i + p) * hz, e = Math.pow(v, .7); topper.push({ f, e, v }); sum += e; }
      return maks;
    }
    function passer(m) {
      const f0 = 440 * 2 ** ((m - 69 + stemt / 100) / 12), B = .0003 * 2 ** ((m - 60) / 10); let forklart = 0, har = 0, av = 0, grunn = 0;
      const truffet = new Array(13).fill(0);
      for (const t of topper) { const h = Math.round(t.f / f0); if (h < 1 || h > 12) continue; const c = 1200 * Math.log2(t.f / (f0 * h * Math.sqrt(1 + B * h * h))), g = Math.exp(-((c / Math.max(28, 9 * hz / (f0 * h) * 173)) ** 2)); forklart += t.e * g; truffet[h] = Math.max(truffet[h], t.e * g); }
      const st = Math.max(...truffet) || 1; for (let h = 1; h <= 6; h++) { if (f0 * h > 5000) break; const w = 1 / h; av += w; har += w * Math.min(1, truffet[h] / st * 4); } grunn = Math.min(1, truffet[1] / st * 5);
      return forklart / (sum || 1) * (.25 + .5 * har / av + .25 * grunn);
    }
    function maal(buf, slutt, a, naa) {                 // sammenligner like lange stykker rett før og rett etter anslaget
      const L = Math.min(Math.round(sr * .2), naa - a.n), p = buf.length - (slutt - a.n), fra = p, til = p - Math.round(sr * .012) - L; if (til < 0) return null;
      f2(buf, fra, L, etter); f2(buf, til, L, foer); for (let i = 0; i < etter.length; i++) nytt[i] = Math.max(0, etter[i] - foer[i] * 1.1);
      const maks = finnTopper(), fm = foer.reduce((x, v, i) => (i >= B1 && i < B2 && v > x ? v : x), 0); if (!sum) return null;
      const l = []; for (let m = 36; m <= 96; m++) l.push({ m, p: passer(m) }); l.sort((x, y) => y.p - x.p);
      const kl = new Map(); l.forEach(x => { if (!kl.has(x.m % 12)) kl.set(x.m % 12, x); }); const [b, c] = [...kl.values()];
      return { L, b, c, kl, forhold: maks / (fm || 1e-9), maks };
    }
    return {
      se(buf, slutt, riktig = () => false) {
        const ut = []; if (!neste || slutt - neste > buf.length / 2) neste = slutt - HOPP;
        for (; neste <= slutt; neste += HOPP) {
          const p = buf.length - (slutt - neste) - N1; if (p < 0) continue; const x = bilder[nr % 5], y = bilder[(nr + 3) % 5], z = bilder[(nr + 2) % 5]; nr++; f1(buf, p, N1, x);
          let flyt = 0, alt = 0; for (let k = k0; k < k1; k++) { const d = x[k] - Math.max(y[k], z[k]); if (d > 0) flyt += d; alt += x[k]; } if (nr < 6) { tak = alt; stoy = flyt; continue; }
          // stoy: hvor mye lyden svinger når ingenting skjer. tak: lyden i rommet når det er stille.
          if (flyt < stoy * 2) stoy += (flyt - stoy) * .05; else stoy *= 1.004; tak = alt < tak ? tak + (alt - tak) * .2 : tak * 1.0008; sterk = Math.max(alt, sterk * .985); niva = Math.max(0, Math.min(1, Math.log10(alt / (tak || 1e-9)) / 1.6));
          if (flyt > stoy * 3.2 && flyt > sterk * .1 && neste - sist > sr * .085 && (!ansl || neste - ansl.n > sr * .12)) { if (ansl && !ansl.ferdig) avgjor(buf, slutt, ansl, neste, true, riktig, ut); ansl = { n: neste - Math.round(N1 * .55), flyt }; sist = neste; }
          else if (ansl && !ansl.ferdig && flyt > ansl.flyt * 1.3 && neste - ansl.n < sr * .05) ansl.flyt = flyt;
          if (ansl && !ansl.ferdig) { const L = neste - ansl.n; if (L >= sr * .075 && (nr & 1)) avgjor(buf, slutt, ansl, neste, L >= sr * .19, riktig, ut); }
        }
        return ut;
      },
      niva: () => niva, stopp() { ansl = null; }, siste: () => siste, sist: () => (ansl ? ansl.n : sist),
      // Er tonen m med i det som kom ved siste anslag? Den må ha sin egen grunntone, ikke bare være overtone av en annen.
      med(buf, slutt, m) {
        if (!siste) return false; const a = siste.a, naa = Math.min(slutt, a.n + Math.round(sr * .2)); if (naa - a.n < sr * .11 || slutt - a.n > sr * .6) return false; const r = maal(buf, slutt, a, naa); if (!r) return false;
        const f = 440 * 2 ** ((m - 69 + stemt / 100) / 12), t = topper.filter(q => Math.abs(1200 * Math.log2(q.f / f)) < 45).sort((x, y) => y.v - x.v)[0]; return !!t && t.v > r.maks * .06;
      }
    };
    // En pianotone ligger helt stille i høyden og blir svakere. Stemmer glir og sveller, og er derfor ikke en gal tone.
    function jevn(buf, slutt, a, r) {
      const t = topper.reduce((x, y) => (y.v * Math.sqrt(y.f) > x.v * Math.sqrt(x.f) ? y : x)).f, H = r.L >> 1, p = buf.length - (slutt - a.n), topp = X => { let j = 0, maks = 0; for (let i = Math.max(2, Math.floor(t * .94 / hz)); i <= t * 1.06 / hz; i++) if (X[i] > maks) { maks = X[i]; j = i; } const d = X[j - 1] + X[j + 1] - 2 * X[j]; return { f: j + (d ? (X[j - 1] - X[j + 1]) / (2 * d) : 0), v: maks }; };
      const q = topp(f2(buf, p + Math.round(sr * .01), H, etter)), s = topp(f2(buf, p + r.L - H, H, etter)); return Math.abs(1200 * Math.log2(s.f / q.f)) < 22 && s.v < q.v * 1.25;
    }
    function avgjor(buf, slutt, a, naa, siste_, riktig, ut) {
      const r = maal(buf, slutt, a, naa); if (!r) { if (siste_) a.ferdig = true; return; }
      const v = [...r.kl.values()].find(x => riktig(x.m)), sek = r.L / sr; let funn = null;
      // Riktig tone: den må være den beste, eller nesten like god som den beste. Naboen på klaviaturet må være klart bedre for å vinne.
      if (v && v.p > .3 && r.forhold > .1 && (v === r.b || v.p > r.b.p * (sek > .15 ? .84 : .94))) funn = v;
      else if (siste_ && r.b.p > .42 && r.b.p > r.c.p * 1.22 && r.forhold > .3 && !(v && v.p > r.b.p * .7) && jevn(buf, slutt, a, r)) funn = r.b;
      if (!funn) { if (siste_) a.ferdig = true; return; }
      a.ferdig = true; siste = { a, m: funn.m };
      // Pianoer er ofte stemt litt lavt eller høyt. Det læres sakte av grunntonen i tonene som høres sikkert.
      const f = 440 * 2 ** ((funn.m - 69) / 12), t = topper.filter(q => Math.abs(1200 * Math.log2(q.f / f) - stemt) < 35).sort((x, y) => y.v - x.v)[0]; if (t && funn.p > .5 && sek > .1) stemt = Math.max(-40, Math.min(40, stemt + (1200 * Math.log2(t.f / f) - stemt) * .15));
      ut.push({ m: funn.m, p: funn.p });
    }
  }

  async function paa(nyttMal) {
    mal = nyttMal; if (PIANO.okt) PIANO.okt(true); ac = PIANO.start(); if (!ac) return false;
    try { M.strom = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } }); }
    catch (e) { if (PIANO.okt) PIANO.okt(false); if (mal && mal.feil) mal.feil("Fikk ikke bruke mikrofonen. Gi nettleseren lov (på iPad: Innstillinger › Safari › Mikrofon)."); return false; }
    ac = PIANO.start(); M.kilde = ac.createMediaStreamSource(M.strom);
    M.an = ac.createAnalyser(); M.an.fftSize = 32768; M.buf = new Float32Array(32768); M.kilde.connect(M.an);
    Object.assign(M, { paa: true, hor: lagHorer(ac.sampleRate), t0: performance.now(), akkordTil: 0, skift: 0 });
    M.raf = requestAnimationFrame(runde);
    return true;
  }
  function av() {
    if (!M.paa) return; M.paa = false; cancelAnimationFrame(M.raf); M.akkordTil = 0;
    try { M.kilde.disconnect(); M.strom.getTracks().forEach(t => t.stop()); } catch (e) {}
    if (PIANO.okt) PIANO.okt(false);
  }
  function runde() {
    if (!M.paa) return; M.raf = requestAnimationFrame(runde); if (!mal) return;
    const na = performance.now(), slutt = Math.round((ac.currentTime !== undefined ? ac.currentTime : (na - M.t0) / 1000) * ac.sampleRate); if (slutt < 8192) return;
    M.an.getFloatTimeDomainData(M.buf);
    const rett = m => !!mal.riktig(m), l = M.hor.se(M.buf, slutt, rett); if (mal.nivaa) mal.nivaa(Math.round(100 * M.hor.niva()));
    // Siden spiller selv, eller øvelsen er opptatt: det som høres nå, teller ikke
    if ((mal.opptatt && mal.opptatt()) || na < M.stille) { M.hor.stopp(); return; }
    // Venter på de andre tonene i et samtidig-steg. Kom de ikke, må alle spilles på nytt.
    if (M.akkordTil) {
      const mangler = mal.mangler ? mal.mangler() : [];
      if (!mangler.length) M.akkordTil = 0;
      else if (na < M.akkordTil) { mangler.forEach(x => { if (l.some(h => (h.m - x) % 12 === 0) || M.hor.med(M.buf, slutt, x + M.skift)) mal.treff(x); }); if (!mal.mangler().length) { M.akkordTil = 0; mal.samlet(); } return; }
      else { M.akkordTil = 0; mal.glapp(); }
    }
    for (const h of l) {
      // Spilles det i en annen oktav enn i arket, letes de andre tonene i akkorden opp i den samme oktaven
      const ventet = mal.mangler ? mal.mangler().filter(x => (x - h.m) % 12 === 0) : []; M.skift = ventet.length ? h.m - ventet.reduce((a, x) => (Math.abs(x - h.m) < Math.abs(a - h.m) ? x : a)) : 0;
      if (mal.vis) mal.vis(h.m); mal.tone(h.m); if (M.akkordTil) break;
    }
  }
  return { finnes, paa, av, er: () => M.paa, mal: m => { mal = m; M.akkordTil = 0; }, stille: ms => { M.stille = Math.max(M.stille, performance.now() + ms); }, akkordTil: ms => { M.akkordTil = ms ? performance.now() + ms : 0; }, venterAkkord: () => M.akkordTil > 0, _horer: lagHorer, _M: M };
})();
