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
     5. Hammerslaget: et lite nettverk følger tangenten øvelsen venter på (lagSlag). Det er det som hører pianoet når noen synger med.
     6. Læring: hvordan hver tangent klinger på akkurat dette pianoet, i dette rommet, huskes på enheten (laert). Det læres litt av hver tone
        som høres sikkert, og på siden «Lær siden pianoet ditt» (laer), der tonen spilles både svakt og hardt og hvert anslag huskes for seg.
        Stemmingen læres også, for hver tangent (c, i hundredeler av en halvtone). Et piano er sjelden stemt helt likt overalt, og nettet hører svake slag mye bedre når det vet det.
        Ligner lyden på noe som er lært, slipper en svak tone lettere gjennom.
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

  /* Hammerslaget: et lite nettverk (slagnett.js) som følger tangenten øvelsen venter på, og svarer på ett spørsmål: ble akkurat den slått an nå?
     Det ser på de ti første deltonene og mellomrommene mellom dem, fra 64 ms før til 96 ms etter, og har øvd på pianolyd med sang i samme tone,
     snakk, andre tangenter, dunk og klang i rommet. Slik høres pianoet også når barnet synger med. Se lag/slagnett/. */
  function lagSlag(sr) {
    if (typeof SLAGNETT === "undefined") return null;
    const PRE = 8, POST = 13, T = 21, H = 10, W2 = Math.round(.022 * sr), W = W2 * 2, HOPP = Math.round(.008 * sr), V = {}, bin = atob(SLAGNETT.v), vindu = new Float64Array(W2); let p = 0, sv = 0;
    for (const [k, form, s] of SLAGNETT.lag) { const n = form.reduce((a, x) => a * x, 1), l = V[k] = new Float32Array(n); for (let i = 0; i < n; i++) { const q = bin.charCodeAt(p++); l[i] = (q > 127 ? q - 256 : q) * s; } }
    for (let i = 0; i < W2; i++) sv += vindu[i] = .5 - .5 * Math.cos(2 * Math.PI * (i + .5) / W2); // to og to lydprøver slås sammen: halve arbeidet, og ingenting av pianoet ligger så høyt
    const A = V["c1.bias"].length, B = V["c2.bias"].length, D = V["f1.bias"].length, o1 = new Float32Array(A * 72), o2 = new Float32Array(B * 21), x = new Float32Array(4 * H * T), tabeller = new Map(), spor = new Map();
    function nett(m) {
      const w1 = V["c1.weight"], w2 = V["c2.weight"], f = V["f1.weight"], g = V["f2.weight"], b1 = V["c1.bias"], b2 = V["c2.bias"], n = o2.length; let q = 0;
      for (let a = 0; a < A; a++) for (let h = 0; h < 8; h++) for (let t = 0; t < 9; t++) { let s = b1[a], w = a * 60; for (let c = 0; c < 4; c++) for (let i = 0; i < 3; i++) { const e = (c * H + h + i) * T + t * 2; s += w1[w] * x[e] + w1[w + 1] * x[e + 1] + w1[w + 2] * x[e + 2] + w1[w + 3] * x[e + 3] + w1[w + 4] * x[e + 4]; w += 5; } o1[q++] = s > 0 ? s : 0; }
      q = 0; for (let k = 0; k < B; k++) for (let h = 0; h < 3; h++) for (let t = 0; t < 7; t++) { let s = b2[k], w = k * A * 9; for (let c = 0; c < A; c++) for (let i = 0; i < 3; i++) { const e = (c * 8 + h * 2 + i) * 9 + t; s += w2[w] * o1[e] + w2[w + 1] * o1[e + 1] + w2[w + 2] * o1[e + 2]; w += 3; } o2[q++] = s > 0 ? s : 0; }
      let ut = V["f2.bias"][0]; for (let d = 0; d < D; d++) { const r = d * (n + 1); let s = V["f1.bias"][d] + f[r + n] * (m - 66) / 12; for (let i = 0; i < n; i++) s += f[r + i] * o2[i]; if (s > 0) ut += s * g[d]; } return ut;
    }
    // Bølgene som lyden måles mot: ti deltoner og ti mellomrom for tangenten m, stemt som pianoet er
    function tabell(m, st) {
      const k = m + "|" + st; let q = tabeller.get(k); if (q) return q; const f0 = 440 * 2 ** ((m - 69 + st / 100) / 12), B0 = .0003 * 2 ** ((m - 60) / 10); q = [];
      for (let h = 1; h <= 2 * H; h++) { const F = h <= H ? f0 * h * Math.sqrt(1 + B0 * h * h) : f0 * (h - H - .5); if (F >= 5300) { q.push(null); continue; } const w = 2 * Math.PI * F / sr, c = new Float32Array(W2), s = new Float32Array(W2); for (let i = 0; i < W2; i++) { c[i] = Math.cos(w * (2 * i + .5)) * vindu[i] / sv; s[i] = -Math.sin(w * (2 * i + .5)) * vindu[i] / sv; } q.push({ c, s, r: Math.cos(w * HOPP), i: -Math.sin(w * HOPP) }); }
      if (tabeller.size > 24) tabeller.delete(tabeller.keys().next().value); tabeller.set(k, q); return q;
    }
    const nyttSpor = (m, st) => ({ m, st, tab: tabell(m, st), j: 0, n: 0, a: new Float32Array(2 * H * T), c: new Float32Array(H * T), s: new Float32Array(H * T), pr: new Float64Array(H), pi: new Float64Array(H), g: [-99, -99] });
    function kolonne(q, buf, o) {
      q.a.copyWithin(0, 1); q.c.copyWithin(0, 1); q.s.copyWithin(0, 1); q.n++;
      for (let k = 0; k < 2 * H; k++) {
        const t = q.tab[k], e = k * T + T - 1; if (!t) { q.a[e] = 0; if (k < H) q.c[e] = q.s[e] = 0; continue; } let x0 = 0, y0 = 0; const c = t.c, s = t.s; for (let i = 0, e2 = o; i < W2; i++, e2 += 2) { const v = buf[e2] + buf[e2 + 1]; x0 += v * c[i]; y0 += v * s[i]; }
        q.a[e] = Math.hypot(x0, y0); if (k < H) { const xr = x0 * q.pr[k] + y0 * q.pi[k], xi = y0 * q.pr[k] - x0 * q.pi[k], ur = xr * t.r - xi * t.i, ui = xr * t.i + xi * t.r, d = Math.hypot(ur, ui) + 1e-20; q.c[e] = ur / d; q.s[e] = ui / d; q.pr[k] = x0; q.pi[k] = y0; }
      }
    }
    function svar(q) {
      let ref = 1e-12, stiger = 0; for (let i = 0; i < H * T; i++) if (q.a[i] > ref) ref = q.a[i];
      // Uten at minst to deltoner øker nå, er det ikke noe slag, og da trengs ikke nettet
      for (let h = 0; h < H; h++) { const e = h * T, etter = Math.max(q.a[e + 10], q.a[e + 11], q.a[e + 12]); if (etter > ref * .03 && etter > 1.12 * Math.min(q.a[e + 4], q.a[e + 5], q.a[e + 6])) stiger++; } if (stiger < 2) return -20;
      for (let c = 0; c < 2 * H; c++) for (let k = 0, e = c * T; k < T; k++, e++) x[e] = q.tab[c] ? Math.max(-7, Math.min(0, Math.log(q.a[e] / ref + 1e-6))) / 3.5 + 1 : -1;
      for (let h = 0; h < H; h++) for (let k = 0; k < T; k++) { const e = h * T + Math.max(k, 1); x[(2 * H + h) * T + k] = q.tab[h] ? q.c[e] : 0; x[(3 * H + h) * T + k] = q.tab[h] ? q.s[e] : 0; } return nett(q.m);
    }
    return {
      // Følger tangentene i «nokler» til og med siste lydprøve. stemt(m) er stemmingen i hundredeler av en halvtone. g er det laveste av to øyeblikk på rad, e bare det siste. Svarer med [{ m, n, g }]: slaget kom ved lydprøve n, og g sier hvor sikkert det er (over 0 er mer sannsynlig enn ikke)
      se(buf, slutt, nokler, stemt) {
        const ut = [], siste = Math.floor((slutt - W) / HOPP), start = slutt - buf.length; for (const m of [...spor.keys()]) if (!nokler.includes(m)) spor.delete(m);
        for (const m of nokler) {
          const st = Math.round(stemt(m) / 6) * 6; let q = spor.get(m); if (!q || q.st !== st || siste - q.j > 60) { q = nyttSpor(m, st); q.j = siste - T - 3; spor.set(m, q); }
          while (q.j < siste) { q.j++; const o = q.j * HOPP - start; if (o < 0) continue; kolonne(q, buf, o); if (q.n < T + 1) continue; q.g = [q.g[1], svar(q)]; ut.push({ m, n: (q.j - POST + 1) * HOPP + W / 2, g: Math.min(q.g[0] === -99 ? q.g[1] : q.g[0], q.g[1]), e: q.g[1] }); }
        }
        return ut;
      },
      // Ble tangenten m slått an ved lydprøve n? Null hvis lyden ikke rekker langt nok ennå.
      sjekk(buf, slutt, m, n, stemt) {
        if (m < 43 || m > 90) return null; const st = Math.round(stemt(m) / 6) * 6, midt = Math.round((n - W / 2) / HOPP), start = slutt - buf.length, q = nyttSpor(m, st); let maks = -99; if ((midt + POST) * HOPP + W > slutt) return null;
        for (let j = midt - PRE - 4; j <= midt + POST + 1; j++) { const o = j * HOPP - start; if (o < 0 || o + W > buf.length) continue; kolonne(q, buf, o); if (q.n > T) maks = Math.max(maks, svar(q)); } return maks;
      }
    };
  }

  /* Hører på en strøm av lyd. se(buf, slutt): buf er de siste lydprøvene, og slutt er nummeret på den siste. Svarer med
     det som er hørt siden sist: [{ m, sikker }], der m er tangenten. riktig(m) sier om en tone er en av dem vi venter på, og venter er de samme
     tonene som tall (høyst fire, ellers brukes ikke nettet til å lete). */
  function lagHorer(sr, laert = {}) {
    const HOPP = Math.round(sr * .0107), N1 = 1024, N2 = 8192, f1 = lagFft(N1), f2 = lagFft(N2), k0 = Math.ceil(90 * N1 / sr), k1 = Math.floor(5000 * N1 / sr), hz = sr / N2, B1 = Math.ceil(75 / hz), B2 = Math.floor(5200 / hz);
    const bilder = Array.from({ length: 5 }, () => new Float32Array(N1 / 2)), etter = new Float32Array(N2 / 2), foer = new Float32Array(N2 / 2), nytt = new Float32Array(N2 / 2);
    let neste = 0, nr = 0, stoy = 0, sterk = 0, anslag = [], hort = -1e9, sist = -1e9, stemt = 0, tak = 0, niva = 0, siste = null; let laerer = null, nyRunde = false, okt = 0; { const c = Object.values(laert).filter(q => q.c !== undefined).map(q => q.c).sort((x, y) => x - y); if (c.length) stemt = c[c.length >> 1]; } const stem = m => (laert[m] && laert[m].c !== undefined ? laert[m].c : stemt); const slag = lagSlag(sr), OKT = [0, 0, 0], VINDU = Float64Array.from({ length: Math.round(sr * .044) }, (_, i, L = Math.round(sr * .044)) => .5 - .5 * Math.cos(2 * Math.PI * (i + .5) / L)), REST = .14, STIG = 4, FOER = .8, TID = .36, GRENSE = 2, slagSist = new Map();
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
      se(buf, slutt, riktig = () => false, venter = []) {
        const ut = [];
        // Først nettet: tangentene vi venter på, og de samme en oktav opp og ned (noen spiller et annet sted på pianoet)
        if (slag && venter.length && venter.length <= 4) {
          const nokler = [...new Set(OKT[okt] >= 8 ? venter.map(m => m + [0, 12, -12][okt]) : venter.flatMap(m => [m, m + 12, m - 12]))].filter(m => m >= 45 && m <= 88); let best = null;
          for (const h of slag.se(buf, slutt, nokler, stem)) {
            if (siste && siste.m === h.m && h.n - siste.a.n > sr * .3) h.g = Math.max(h.g, h.e - 1.5); // samme tangent igjen, kanskje mye svakere: da er ett øyeblikk nok hvis det er ekstra sikkert
            const o = venter.includes(h.m) ? 0 : venter.includes(h.m - 12) ? 1 : 2, q = laert[h.m], krav_ = (q && q.n >= 3 ? Math.max(1, Math.min(GRENSE, q.g > 0 ? q.g * .45 : 9, q.s >= 0 ? q.s * .6 : 9)) : GRENSE) + (o === okt ? 0 : 1), f = slagSist.get(h.m % 12), siden = f === undefined ? 9 : (h.n - f) / sr;
            if (siden < .16 || h.g < krav_ + (siden < .3 ? 1 : 0)) continue; // det samme slaget skal ikke telle to ganger
            slagSist.set(h.m % 12, h.n); best = { m: h.m, p: 1, n: h.n, g: h.g }; OKT[o]++; if (OKT[o] > OKT[okt] + 2) okt = o; // spilles det hele tiden i samme oktav, følges bare den
            const g = laert[h.m]; if (g) g.g = +((g.g || h.g) * .85 + h.g * .15).toFixed(2); siste = { a: { n: h.n }, m: h.m }; hort = Math.max(hort, h.n); sist = slutt; ut.push(best);
          }
          if (best) { laerAv(buf, slutt, best); anslag = anslag.filter(a => a.n > best.n + sr * .09); }
        } if (!neste || slutt - neste > buf.length / 2) neste = slutt - HOPP;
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
      laer(m) { laerer = m; nyRunde = true; anslag = []; slagSist.clear(); }, slag: () => slag, niva: () => niva, stopp() { anslag = []; }, siste: () => siste, sist: () => sist,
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
    function husk(m, p, j, av) { const q = laert[m]; if (!q) return laert[m] = { n: 1, l: av, p, j }; const w = Math.max(.12, 1 / (q.n + 1)), l = q.l.map((x, i) => x + (av[i] - x) * w), n = Math.hypot(...l) || 1; return Object.assign(q, { n: Math.min(99, q.n + 1), l: l.map(x => +(x / n).toFixed(4)), p: +(q.p + (p - q.p) * w).toFixed(3), j: +(q.j + (j - q.j) * w).toFixed(3) }); }
    // Hvor mange hundredeler tangenten m er stemt fra riktig, målt på deltonene i det nye lydbildet. Null hvis for lite passer.
    function skjev(m) { const f0 = 440 * 2 ** ((m - 69) / 12), B = .0003 * 2 ** ((m - 60) / 10), st = stem(m); let s = 0, w = 0; for (const t of topper) { const h = Math.round(t.f / f0); if (h < 1 || h > 6) continue; const c = 1200 * Math.log2(t.f / (f0 * h * Math.sqrt(1 + B * h * h))); if (Math.abs(c - st) < 40) { s += c * t.e * h; w += t.e * h; } } return w > sum * .4 ? Math.max(-45, Math.min(45, s / w)) : null; }
    // Nettet hørte tonen. Passer lyden svært godt med tangenten (da er det neppe en stemme med), læres det litt av den: klangen og stemmingen
    function laerAv(buf, slutt, h) {
      const a = { n: h.n }, r = maal(buf, slutt, a, Math.min(slutt, h.n + Math.round(sr * .2))), p = r ? passer(h.m) : 0; if (p < .7 || r.b.m !== h.m) return; const j = piano(buf, slutt, a, r, h.m), c = skjev(h.m); if (j < .4) return;
      const q = husk(h.m, p, j, avtrykk(h.m)); if (c !== null) { stemt += (c - stemt) * .15; q.c = +(q.c === undefined ? stemt : q.c + (c - q.c) * .1).toFixed(1); }
    }
    // Et svakt anslag klinger annerledes enn et hardt. Når noen lærer siden pianoet, huskes derfor hvert anslag for seg (v), og hvor sikkert nettet hørte det svakeste (s)
    function huskStyrke(m, av, q, g) { const c = skjev(m); if (nyRunde) { delete q.v; delete q.s; if (c !== null) q.c = +c.toFixed(1); nyRunde = false; } else if (c !== null) q.c = +(q.c === undefined ? c : q.c + (c - q.c) / (q.v.length + 1)).toFixed(1); stemt += ((q.c || 0) - stemt) * .3; q.v = [...(q.v || []), av.map(x => +x.toFixed(3))].slice(-6); if (g !== null && g !== undefined) q.s = +Math.max(0, Math.min(q.s === undefined ? 99 : q.s, g)).toFixed(2); }
    function ligner(q, av) { return Math.max(likt(q.l, av), ...(q.v || []).map(x => likt(x, av))); }
    // Hvor mye av tonen som må være piano: strengt når tonen passer dårlig med tangenten, mildt når den passer svært godt
    function krav(p) { return p < .45 ? .75 : .57 - .45 * Math.max(0, Math.min(1, (p - .6) / .14)); }
    function avgjor(buf, slutt, a, naa, siste_, helt, riktig, ut) {
      const r = maal(buf, slutt, a, naa); if (!r) { if (helt) a.ferdig = true; return; }
      const v = [...r.kl.values()].find(x => riktig(x.m)), sek = (naa - a.n) / sr; let funn = null, j = 0;
      if (laerer !== null) {                             // noen lærer siden pianoet: tonen er kjent, så det holder at den er tydelig med
        const k = [...r.kl.values()].find(x => (x.m - laerer) % 12 === 0); if (k && sek > .15 && r.forhold > .1 && k.p > .22 && k.p > r.b.p * .6) { huskStyrke(k.m, avtrykk(k.m), husk(k.m, k.p, piano(buf, slutt, a, r, k.m), avtrykk(k.m)), slag && slag.sjekk(buf, slutt, k.m, a.n, stem)); a.ferdig = true; siste = { a, m: k.m }; ut.push({ m: k.m, p: k.p }); } else if (helt) a.ferdig = true; return;
      }
      if (v && !a.svakt) {
        // Riktig tone: den må være den beste, eller nesten like god som den beste. Naboen på klaviaturet må være klart bedre for å vinne.
        const q = laert[v.m], lik = q && ganger(v.m) >= 3 ? ligner(q, avtrykk(v.m)) : 0, kjent = lik > .92, nok = kjent ? Math.min(.3, q.p * .6) : .3, tap = kjent && sek > .15 ? .74 : sek > .15 ? .84 : .94;
        if (v.p > nok && r.forhold > .1 && (v === r.b || v.p > r.b.p * tap)) { j = piano(buf, slutt, a, r, v.m); if (j >= (lik && lik < .6 && ganger(v.m) >= 6 ? Math.max(.5, krav(v.p)) : 0) && j >= Math.min(krav(v.p), lik > .955 && sek > .15 ? (lik > .98 && v.p > .7 ? 0 : q.j * .4) : kjent ? Math.max(.04, q.j * .6) : 1)) funn = v; }
      }
      // Samme tone en gang til, svakere enn den som fortsatt klinger: da er det ingenting «nytt» igjen. Men deltonene hopper opp idet hammeren treffer.
      if (!funn && siste && sek < .3 && r.forhold < 1.5 && a.n - siste.a.n > sr * .15 && riktig(siste.m)) {
        nytt.set(etter); finnTopper(); const p = passer(siste.m); if (p > .6 && !(laert[siste.m] && ganger(siste.m) >= 6 && ligner(laert[siste.m], avtrykk(siste.m)) < .7) && (j = piano(buf, slutt, a, r, siste.m)) >= (p > .8 ? .42 : .6)) funn = { m: siste.m, p };
      }
      if (!funn && siste_ && !a.svakt && r.b !== v && r.b.p > .5 && r.b.p > r.c.p * 1.22 && r.forhold > .3 && !(v && v.p > r.b.p * .7) && piano(buf, slutt, a, r, r.b.m) >= (r.b.p > .76 ? .4 : .7)) funn = r.b;
      // Et svakt anslag midt i en sterk klang (svakt) teller bare når det er samme tone en gang til.
      // Nettet har siste ord: en gal tone må være et tydelig slag, og en riktig må i hvert fall ikke være sang
      if (funn && slag) { const g = Math.max(...[funn.m, funn.m - 12, funn.m + 12].map(m => slag.sjekk(buf, slutt, m, a.n, stem)).map(q => (q === null ? -99 : q))); if (g > -99 && g < (riktig(funn.m) ? .5 : 1.5)) funn = null; }
      // Får ingen ja, prøves det igjen med litt mer lyd. Etter en stund er dunket og de første ekkoene over.
      if (!funn) { if (helt || (siste_ && !(v && v.p > r.b.p * .7))) a.ferdig = true; return; }
      if (funn === v && slag && OKT[okt] >= 8) OKT.fill(0); // nettet hørte det ikke: kanskje det spilles i en annen oktav nå
      if (funn === v && v.p > .62) husk(v.m, v.p, j, avtrykk(v.m));
      a.ferdig = true; siste = { a, m: funn.m }; const forrS = slagSist.get(funn.m % 12); if (forrS !== undefined && Math.abs(a.n - forrS) < sr * .12) return; slagSist.set(funn.m % 12, a.n);
      // Pianoer er ofte stemt litt lavt eller høyt. Det læres sakte av grunntonen i tonene som høres sikkert.
      const f = 440 * 2 ** ((funn.m - 69) / 12), t = topper.filter(q => Math.abs(1200 * Math.log2(q.f / f) - stemt) < 35).sort((x, y) => y.v - x.v)[0]; if (t && funn.p > .5 && sek > .1) stemt = Math.max(-40, Math.min(40, stemt + (1200 * Math.log2(t.f / f) - stemt) * .15));
      ut.push({ m: funn.m, p: funn.p });
    }
  }

  /* Mikrofonen settes på vent mellom øvelsene (av), ikke slås av, ellers spør Safari om lov på nytt hver gang. Etter tre minutter på vent,
     eller når noen trykker «Stopp» (slukk), slippes den helt. Valget om å lytte huskes på enheten (vil), så neste øvelse begynner å lytte selv. */
  // Det siden har lært om pianoet, ligger bare på enheten
  const LAERT = "pianobok-lytt-laert"; let laert = {}, lagreT = 0; try { laert = JSON.parse(localStorage.getItem(LAERT)) || {}; } catch (e) {}
  for (const k of Object.keys(laert)) { const q = laert[k]; if (!q || !Array.isArray(q.l) || q.l.length !== 8 || !(q.n > 0) || !(q.p >= 0) || !(q.j >= 0)) delete laert[k]; else { if (q.c !== undefined && !(Math.abs(q.c) <= 45)) delete q.c; if (q.v && !(Array.isArray(q.v) && q.v.every(x => Array.isArray(x) && x.length === 8))) delete q.v; } }
  const lagreLaert = () => { lagreT = 0; try { localStorage.setItem(LAERT, JSON.stringify(laert)); } catch (e) {} };
  function laer(m, f) { M.laer = m === null ? null : { m, f, n: 0 }; if (M.hor) M.hor.laer(m); if (m === null) lagreLaert(); }
  function glem() { Object.keys(laert).forEach(k => { delete laert[k]; }); lagreLaert(); }
  const NOKKEL = "pianobok-lytt", vil = v => { try { if (v === undefined) return localStorage.getItem(NOKKEL) === "1"; localStorage.setItem(NOKKEL, v ? "1" : "0"); } catch (e) {} return !!v; };
  const lever = () => !!M.strom && M.strom.getTracks().every(t => t.readyState === "live"), paaVent = v => { if (M.strom) M.strom.getTracks().forEach(t => { t.enabled = !v; }); };
  async function paa(nyttMal) {
    const id = M.nr = (M.nr || 0) + 1; mal = nyttMal; clearTimeout(M.slukk); if (PIANO.okt) PIANO.okt(true); ac = PIANO.start(); if (!ac) return false;
    if (!lever()) {
      M.ac = null; M.venter = M.venter || navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } }).finally(() => { M.venter = null; });
      try {
        M.strom = await M.venter; // noen nettlesere slår på støyfjerning for stemmer likevel, og den demper pianoet: be om å få den av
        const sp = M.strom.getAudioTracks()[0], inn = sp && sp.getSettings ? sp.getSettings() : {}; if (inn.echoCancellation || inn.noiseSuppression || inn.autoGainControl) await sp.applyConstraints({ echoCancellation: false, noiseSuppression: false, autoGainControl: false }).catch(() => {});
      }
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
    const rett = m => !!mal.riktig(m), l = M.hor.se(M.buf, slutt, rett, M.laer ? [] : M.akkordTil && mal.mangler ? mal.mangler() : mal.venter ? mal.venter() : []); if (mal.nivaa) mal.nivaa(Math.round(100 * M.hor.niva()));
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
      if (M.akkordTil) { (mal.mangler ? mal.mangler() : []).forEach(x => { if ((x - h.m) % 12 === 0) mal.treff(x); }); if (mal.mangler && !mal.mangler().length) { M.akkordTil = 0; mal.samlet(); } continue; }
      if (mal.vis) mal.vis(h.m); mal.tone(h.m);
    }
  }
  return { finnes, paa, av, slukk, vil, laer, laert: () => laert, glem, er: () => M.paa, mal: m => { mal = m; M.akkordTil = 0; }, stille: ms => { M.stille = Math.max(M.stille, performance.now() + ms); }, akkordTil: ms => { M.akkordTil = ms ? performance.now() + ms : 0; }, venterAkkord: () => M.akkordTil > 0, _horer: lagHorer, _M: M };
})();
