/* ============================================================
   Pianoboka: hør det ekte pianoet med mikrofonen

   Toner fra et piano klinger over i hverandre, og flere toner sammen ser ut som én dyp felles grunntone (C, E og G gir en
   C). Derfor letes det aldri etter én tonehøyde i hele lyden. I stedet:
     1. Anslaget: lyden får plutselig nye frekvenser. Grensen følger lyden i rommet, så en svak mikrofon går like bra.
     2. Det nye: lydbildet rett etter anslaget minus lydbildet rett før. Da er det som klang fra før, borte.
     3. Tonen: den tangenten som forklarer mest av det nye, med grunntone og overtoner. Bare tonenavnet teller, ikke oktaven.
     4. Piano eller stemme: en pianotone kommer brått og ligger helt stille i høyden. Snakk og sang glir og sveller, og teller ikke.
        Klang i rommet får noen overtoner til å skjelve, og det rammer noen tangenter mer enn andre. Derfor er kravet mildt når tonen
        passer svært godt med tangenten (det gjør stemmer nesten aldri), og strengt når den ikke gjør det (krav()).
     5. Læring: hvordan hver tangent klinger på akkurat dette pianoet, i dette rommet, huskes på enheten (laert). Det læres litt av hver tone
        som høres sikkert, og på siden «Lær siden pianoet ditt» (laer). Ligner lyden på det som er lært, slipper en svak tone lettere gjennom.
   En riktig tone teller så snart den er sikker (ca. 0,12 s). En feil tone må være tydelig og vare, så dunk og etterklang
   ikke blir til feil. Prøv endringer med node pianoboka/lytt-test.js.
   Lyden blir verken lagret eller sendt noe sted.

     LYTT.paa(mal)   mal: { riktig(m), tone(m), mangler(), treff(m), samlet(), glapp(), opptatt(), vis(m), nivaa(0–100), feil(tekst) }
     LYTT.av() (på vent), LYTT.slukk() (helt av), LYTT.vil() (skal øvelsene lytte av seg selv?), LYTT.er(), LYTT.stille(ms), LYTT.akkordTil(ms), LYTT.mal(nyttMal),
     LYTT.laer(m, f) (lærer tangenten m, f(antall) for hver gang den høres, laer(null) slutter), LYTT.laert(), LYTT.glem()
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
  function lagHorer(sr, laert = {}) {
    const HOPP = Math.round(sr * .0107), N1 = 1024, N2 = 8192, f1 = lagFft(N1), f2 = lagFft(N2), k0 = Math.ceil(90 * N1 / sr), k1 = Math.floor(5000 * N1 / sr), hz = sr / N2, B1 = Math.ceil(75 / hz), B2 = Math.floor(5200 / hz);
    const bilder = Array.from({ length: 5 }, () => new Float32Array(N1 / 2)), etter = new Float32Array(N2 / 2), foer = new Float32Array(N2 / 2), nytt = new Float32Array(N2 / 2);
    let neste = 0, nr = 0, stoy = 0, sterk = 0, anslag = [], hort = -1e9, sist = -1e9, stemt = 0, tak = 0, niva = 0, siste = null; let laerer = null; const VINDU = Float64Array.from({ length: Math.round(sr * .044) }, (_, i, L = Math.round(sr * .044)) => .5 - .5 * Math.cos(2 * Math.PI * (i + .5) / L)), REST = .14, STIG = 4, FOER = .8, TID = .36;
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
      const L = Math.min(Math.round(sr * .2), naa - a.n), p = buf.length - (slutt - a.n), fra = p + naa - a.n - L, til = p - Math.round(sr * .012) - L; if (til < 0) return null;
      f2(buf, fra, L, etter); f2(buf, til, L, foer); for (let i = 0; i < etter.length; i++) nytt[i] = Math.max(0, etter[i] - foer[i] * 1.1);
      const maks = finnTopper(), fm = foer.reduce((x, v, i) => (i >= B1 && i < B2 && v > x ? v : x), 0); if (!sum) return null;
      const l = []; for (let m = 36; m <= 96; m++) l.push({ m, p: passer(m) }); l.sort((x, y) => y.p - x.p);
      const kl = new Map(); l.forEach(x => { if (!kl.has(x.m % 12)) kl.set(x.m % 12, x); }); const [b, c] = [...kl.values()];
      return { L, H: naa - a.n, b, c, kl, forhold: maks / (fm || 1e-9), maks };
    }
    return {
      se(buf, slutt, riktig = () => false) {
        const ut = []; if (!neste || slutt - neste > buf.length / 2) neste = slutt - HOPP;
        for (; neste <= slutt; neste += HOPP) {
          const p = buf.length - (slutt - neste) - N1; if (p < 0) continue; const x = bilder[nr % 5], y = bilder[(nr + 3) % 5], z = bilder[(nr + 2) % 5]; nr++; f1(buf, p, N1, x);
          let flyt = 0, alt = 0; for (let k = k0; k < k1; k++) { const d = x[k] - Math.max(y[k], z[k]); if (d > 0) flyt += d; alt += x[k]; } if (nr < 6) { tak = alt; stoy = flyt; continue; }
          // stoy: hvor mye lyden svinger når ingenting skjer. tak: lyden i rommet når det er stille.
          if (flyt < stoy * 2) stoy += (flyt - stoy) * .05; else stoy *= 1.004; tak = alt < tak ? tak + (alt - tak) * .2 : tak * 1.0008; sterk = Math.max(alt, sterk * .985); niva = Math.max(0, Math.min(1, Math.log10(alt / (tak || 1e-9)) / 1.6));
          // Flere anslag kan være under vurdering samtidig: noen kan begynne å snakke rett før eller rett etter at tangenten trykkes.
          if (flyt > stoy * 3.2 && flyt > sterk * .06) {
            const n = neste - Math.round(N1 * .55), f = anslag[anslag.length - 1]; if (f && n - f.n < sr * .045) { if (flyt > sterk * .1) f.svakt = false; /* det samme anslaget */ }
            else if (n - hort > sr * .12) { anslag.push({ n, naar: .11, svakt: flyt < sterk * .1 }); if (anslag.length > 4) anslag.shift(); sist = neste; }
          }
          for (const [i, a] of [...anslag].entries()) { const L = neste - a.n, avbrutt = L >= sr * .12 && anslag.some((x, k) => k > i && !x.svakt); if (L < sr * a.naar) continue; a.naar += .04; avgjor(buf, slutt, a, neste, L >= sr * .19 || avbrutt, L >= sr * TID || avbrutt, riktig, ut); if (siste && siste.a === a) { hort = a.n; anslag = [a]; break; } }
          anslag = anslag.filter(a => !a.ferdig);
        }
        return ut;
      },
      laer(m) { laerer = m; anslag = []; }, niva: () => niva, stopp() { anslag = []; }, siste: () => siste, sist: () => sist,
      // Er tonen m med i det som kom ved siste anslag? Den må ha sin egen grunntone, ikke bare være overtone av en annen.
      med(buf, slutt, m) {
        if (!siste) return false; const a = siste.a, naa = Math.min(slutt, a.n + Math.round(sr * .2)); if (naa - a.n < sr * .11 || slutt - a.n > sr * .6) return false; const r = maal(buf, slutt, a, naa); if (!r) return false;
        const f = 440 * 2 ** ((m - 69 + stemt / 100) / 12), t = topper.filter(q => Math.abs(1200 * Math.log2(q.f / f)) < 45).sort((x, y) => y.v - x.v)[0]; return !!t && t.v > r.maks * .06;
      }
    };
    /* Er det et piano? En pianotone kommer brått og ligger helt stille i høyden. En stemme sveller opp og glir, både når den snakker og når den synger.
       De sterkeste deltonene i tonen m følges i små skritt, fra litt før anslaget: hvor fort de stiger, og hvor jevnt de svinger etterpå (rest, i radianer).
       Hver deltone måles for seg, for i en akkord kommer tonene aldri helt likt. Svarer med hvor stor del av tonen som er piano (0–1). */
    function piano(buf, slutt, a, r, m) {
      const f0 = 440 * 2 ** ((m - 69 + stemt / 100) / 12), W = VINDU.length, hopp = Math.round(sr * .006), p0 = buf.length - (slutt - a.n), start = Math.max(0, p0 - Math.round(W * 1.5)); let alt = 0, ja = 0;
      const dl = topper.filter(t => { const h = Math.round(t.f / f0); return h >= 1 && h <= 10 && Math.abs(1200 * Math.log2(t.f / (f0 * h))) < 60; }).sort((x, y) => y.v - x.v).slice(0, 5);
      for (const t of dl) {
        const w = 2 * Math.PI * t.f / sr, cw = Math.cos(w), sw = Math.sin(w), ph = [], am = []; let forr = 0;
        for (let s = start; s + W <= p0 + r.H; s += hopp) {
          let x = 0, y = 0, c = Math.cos(w * (s - start)), z = Math.sin(w * (s - start)); for (let i = 0; i < W; i++) { const g = buf[s + i] * VINDU[i]; x += g * c; y -= g * z; const q = c * cw - z * sw; z = z * cw + c * sw; c = q; }
          let f = Math.atan2(y, x); if (ph.length) f += 2 * Math.PI * Math.round((forr - f) / (2 * Math.PI)); ph.push(forr = f); am.push(Math.hypot(x, y));
        }
        alt += t.v; const topp = Math.max(...am), it = am.indexOf(topp); let bunn = topp; for (let i = 0; i < it; i++) bunn = Math.min(bunn, am[i]); if (bunn > topp * FOER) continue;
        let i7 = it; while (i7 > 0 && am[i7 - 1] >= bunn + (topp - bunn) * .75) i7--; let i2 = i7; while (i2 > 0 && am[i2 - 1] > bunn + (topp - bunn) * .15) i2--;
        const P = ph.slice(i7 + 2), n = P.length; if (n < 5 || i7 - i2 > STIG) continue; const mi = (n - 1) / 2, sn = P.reduce((q, v) => q + v, 0) / n, k = P.reduce((q, v, i) => q + (i - mi) * (v - sn), 0) / (n * (n * n - 1) / 12);
        if (Math.sqrt(P.reduce((q, v, i) => q + (v - sn - k * (i - mi)) ** 2, 0) / n) < REST) ja += t.v;
      }
      return alt ? ja / alt : 0;
    }
    // Hvor sterke de åtte første deltonene i tangenten m er i det nye lydbildet, som et fingeravtrykk (lengde 1)
    function avtrykk(m) {
      const f0 = 440 * 2 ** ((m - 69 + stemt / 100) / 12), B = .0003 * 2 ** ((m - 60) / 10), l = new Array(8).fill(0);
      for (const t of topper) { const h = Math.round(t.f / f0); if (h >= 1 && h <= 8 && Math.abs(1200 * Math.log2(t.f / (f0 * h * Math.sqrt(1 + B * h * h)))) < 45) l[h - 1] = Math.max(l[h - 1], Math.sqrt(t.v)); }
      const n = Math.hypot(...l) || 1; return l.map(x => x / n);
    }
    function ganger(m) { let n = 0; for (const k in laert) if ((k - m) % 12 === 0) n += laert[k].n; return n; }   // samme tone kan bli hørt i nabooktaven
    function likt(x, y) { return x.reduce((q, v, i) => q + v * y[i], 0); }
    function husk(m, p, j, av) { const q = laert[m]; if (!q) { laert[m] = { n: 1, l: av, p, j }; return; } const w = Math.max(.12, 1 / (q.n + 1)), l = q.l.map((x, i) => x + (av[i] - x) * w), n = Math.hypot(...l) || 1; laert[m] = { n: Math.min(99, q.n + 1), l: l.map(x => +(x / n).toFixed(4)), p: +(q.p + (p - q.p) * w).toFixed(3), j: +(q.j + (j - q.j) * w).toFixed(3) }; }
    // Hvor mye av tonen som må være piano: strengt når tonen passer dårlig med tangenten, mildt når den passer svært godt
    function krav(p) { return p < .45 ? .75 : .57 - .45 * Math.max(0, Math.min(1, (p - .6) / .14)); }
    function avgjor(buf, slutt, a, naa, siste_, helt, riktig, ut) {
      const r = maal(buf, slutt, a, naa); if (!r) { if (helt) a.ferdig = true; return; }
      const v = [...r.kl.values()].find(x => riktig(x.m)), sek = (naa - a.n) / sr; let funn = null, j = 0;
      if (laerer !== null) {                             // noen lærer siden pianoet: tonen er kjent, så det holder at den er tydelig med
        const k = [...r.kl.values()].find(x => (x.m - laerer) % 12 === 0); if (k && sek > .15 && r.forhold > .1 && k.p > .22 && k.p > r.b.p * .6) { husk(k.m, k.p, piano(buf, slutt, a, r, k.m), avtrykk(k.m)); a.ferdig = true; siste = { a, m: k.m }; ut.push({ m: k.m, p: k.p }); } else if (helt) a.ferdig = true; return;
      }
      if (v && !a.svakt) {
        // Riktig tone: den må være den beste, eller nesten like god som den beste. Naboen på klaviaturet må være klart bedre for å vinne.
        const q = laert[v.m], lik = q && ganger(v.m) >= 3 ? likt(q.l, avtrykk(v.m)) : 0, kjent = lik > .92, nok = kjent ? Math.min(.3, q.p * .6) : .3, tap = kjent && sek > .15 ? .74 : sek > .15 ? .84 : .94;
        if (v.p > nok && r.forhold > .1 && (v === r.b || v.p > r.b.p * tap)) { j = piano(buf, slutt, a, r, v.m); if (j >= (lik && lik < .6 && ganger(v.m) >= 6 ? Math.max(.5, krav(v.p)) : 0) && j >= Math.min(krav(v.p), lik > .955 && sek > .15 ? (lik > .98 && v.p > .7 ? 0 : q.j * .4) : kjent ? Math.max(.04, q.j * .6) : 1)) funn = v; }
      }
      // Samme tone en gang til, svakere enn den som fortsatt klinger: da er det ingenting «nytt» igjen. Men deltonene hopper opp idet hammeren treffer.
      if (!funn && siste && sek < .3 && r.forhold < 1.5 && a.n - siste.a.n > sr * .15 && riktig(siste.m)) {
        nytt.set(etter); finnTopper(); const p = passer(siste.m); if (p > .6 && !(laert[siste.m] && ganger(siste.m) >= 6 && likt(laert[siste.m].l, avtrykk(siste.m)) < .7) && (j = piano(buf, slutt, a, r, siste.m)) >= (p > .8 ? .42 : .6)) funn = { m: siste.m, p };
      }
      if (!funn && siste_ && !a.svakt && r.b !== v && r.b.p > .5 && r.b.p > r.c.p * 1.22 && r.forhold > .3 && !(v && v.p > r.b.p * .7) && piano(buf, slutt, a, r, r.b.m) >= (r.b.p > .76 ? .4 : .7)) funn = r.b;
      // Et svakt anslag midt i en sterk klang (svakt) teller bare når det er samme tone en gang til.
      // Får ingen ja, prøves det igjen med litt mer lyd. Etter en stund er dunket og de første ekkoene over.
      if (!funn) { if (helt || (siste_ && !(v && v.p > r.b.p * .7))) a.ferdig = true; return; }
      if (funn === v && v.p > .62) husk(v.m, v.p, j, avtrykk(v.m));
      a.ferdig = true; siste = { a, m: funn.m };
      // Pianoer er ofte stemt litt lavt eller høyt. Det læres sakte av grunntonen i tonene som høres sikkert.
      const f = 440 * 2 ** ((funn.m - 69) / 12), t = topper.filter(q => Math.abs(1200 * Math.log2(q.f / f) - stemt) < 35).sort((x, y) => y.v - x.v)[0]; if (t && funn.p > .5 && sek > .1) stemt = Math.max(-40, Math.min(40, stemt + (1200 * Math.log2(t.f / f) - stemt) * .15));
      ut.push({ m: funn.m, p: funn.p });
    }
  }

  /* Mikrofonen settes på vent mellom øvelsene (av), ikke slås av, ellers spør Safari om lov på nytt hver gang. Etter tre minutter på vent,
     eller når noen trykker «Stopp» (slukk), slippes den helt. Valget om å lytte huskes på enheten (vil), så neste øvelse begynner å lytte selv. */
  // Det siden har lært om pianoet, ligger bare på enheten
  const LAERT = "pianobok-lytt-laert"; let laert = {}, lagreT = 0; try { laert = JSON.parse(localStorage.getItem(LAERT)) || {}; } catch (e) {}
  for (const k of Object.keys(laert)) { const q = laert[k]; if (!q || !Array.isArray(q.l) || q.l.length !== 8 || !(q.n > 0) || !(q.p >= 0) || !(q.j >= 0)) delete laert[k]; }
  const lagreLaert = () => { lagreT = 0; try { localStorage.setItem(LAERT, JSON.stringify(laert)); } catch (e) {} };
  function laer(m, f) { M.laer = m === null ? null : { m, f, n: 0 }; if (M.hor) M.hor.laer(m); if (m === null) lagreLaert(); }
  function glem() { Object.keys(laert).forEach(k => { delete laert[k]; }); lagreLaert(); }
  const NOKKEL = "pianobok-lytt", vil = v => { try { if (v === undefined) return localStorage.getItem(NOKKEL) === "1"; localStorage.setItem(NOKKEL, v ? "1" : "0"); } catch (e) {} return !!v; };
  const lever = () => !!M.strom && M.strom.getTracks().every(t => t.readyState === "live"), paaVent = v => { if (M.strom) M.strom.getTracks().forEach(t => { t.enabled = !v; }); };
  async function paa(nyttMal) {
    const id = M.nr = (M.nr || 0) + 1; mal = nyttMal; clearTimeout(M.slukk); if (PIANO.okt) PIANO.okt(true); ac = PIANO.start(); if (!ac) return false;
    if (!lever()) {
      M.ac = null; M.venter = M.venter || navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } }).finally(() => { M.venter = null; });
      try { M.strom = await M.venter; }
      catch (e) { if (id !== M.nr) return false; if (PIANO.okt) PIANO.okt(false); if (mal && mal.feil) mal.feil("Fikk ikke bruke mikrofonen. Gi nettleseren lov (på iPad: Innstillinger › Safari › Mikrofon)."); return false; }
      if (id !== M.nr) { if (!M.paa) hvil(); return false; }
    }
    clearTimeout(M.slukk); paaVent(false); ac = PIANO.start();
    if (M.ac !== ac) { try { if (M.kilde) M.kilde.disconnect(); } catch (e) {} M.ac = ac; M.kilde = ac.createMediaStreamSource(M.strom); M.an = ac.createAnalyser(); M.an.fftSize = 32768; M.buf = new Float32Array(32768); M.kilde.connect(M.an); }
    cancelAnimationFrame(M.raf); Object.assign(M, { paa: true, hor: lagHorer(ac.sampleRate, laert), t0: performance.now(), akkordTil: 0, skift: 0, stille: Math.max(M.stille, performance.now() + 250) });
    if (M.laer) M.hor.laer(M.laer.m);
    M.raf = requestAnimationFrame(runde);
    return true;
  }
  function hvil() { paaVent(true); clearTimeout(M.slukk); M.slukk = setTimeout(slukk, 180000); }
  function av() { M.nr = (M.nr || 0) + 1; if (!M.paa) return; M.paa = false; cancelAnimationFrame(M.raf); M.akkordTil = 0; hvil(); }
  function slukk() {
    av(); clearTimeout(M.slukk); try { if (M.kilde) M.kilde.disconnect(); if (M.strom) M.strom.getTracks().forEach(t => t.stop()); } catch (e) {}
    M.strom = M.kilde = M.ac = null; if (PIANO.okt) PIANO.okt(false);
  }
  // Ingen lytting mens siden ligger i bakgrunnen. Er man tilbake i samme øvelse, fortsetter den.
  document.addEventListener("visibilitychange", () => { if (document.hidden) { if (M.paa) { const m = mal; av(); M.igjen = m; } } else if (M.igjen) { const m = M.igjen; M.igjen = null; if (m === mal && !M.paa && m.lever()) paa(m); } });

  function runde() {
    if (!M.paa) return; M.raf = requestAnimationFrame(runde); if (!mal) return;
    const na = performance.now(), slutt = Math.round((ac.currentTime !== undefined ? ac.currentTime : (na - M.t0) / 1000) * ac.sampleRate); if (slutt < 8192) return;
    M.an.getFloatTimeDomainData(M.buf);
    const rett = m => !!mal.riktig(m), l = M.hor.se(M.buf, slutt, rett); if (mal.nivaa) mal.nivaa(Math.round(100 * M.hor.niva()));
    if (l.length && !lagreT) lagreT = setTimeout(lagreLaert, 4000);
    // Siden spiller selv, eller øvelsen er opptatt: det som høres nå, teller ikke
    if ((mal.opptatt && mal.opptatt()) || na < M.stille) { M.hor.stopp(); return; }
    if (M.laer) { for (const h of l) if (M.laer && (h.m - M.laer.m) % 12 === 0) M.laer.f(++M.laer.n); return; }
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
  return { finnes, paa, av, slukk, vil, laer, laert: () => laert, glem, er: () => M.paa, mal: m => { mal = m; M.akkordTil = 0; }, stille: ms => { M.stille = Math.max(M.stille, performance.now() + ms); }, akkordTil: ms => { M.akkordTil = ms ? performance.now() + ms : 0; }, venterAkkord: () => M.akkordTil > 0, _horer: lagHorer, _M: M };
})();
