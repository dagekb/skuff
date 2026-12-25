/* Sjakkmotor: regler, notasjon og datamotstander.
   Samme fil brukes av siden (Motor.*) og som Web Worker (svarer på {id, trekk, nivaa}). */
const Motor = (() => {
  'use strict';
  // Brikker: 1 bonde, 2 springer, 3 løper, 4 tårn, 5 dronning, 6 konge. Svart = +8.
  const P = 1, N = 2, B = 3, R = 4, Q = 5, K = 6, SVART = 8;
  const HJORNE = { 0: 2, 4: 3, 7: 1, 112: 8, 116: 12, 119: 4 }; // rokaderett som ryker når feltet røres
  const SPR = [-33, -31, -18, -14, 14, 18, 31, 33], DIA = [-17, -15, 15, 17], RET = [-16, -1, 1, 16], ALLE = [...DIA, ...RET];
  const KAPT = 1 << 17, EP = 2 << 17, ROK = 4 << 17, DOB = 8 << 17;
  const fra = m => m & 127, til = m => (m >> 7) & 127, prom = m => (m >> 14) & 7;

  // ---------- evalueringstabeller (PeSTO, a8 først) ----------
  const VMG = [0, 82, 337, 365, 477, 1025, 0], VEG = [0, 94, 281, 297, 512, 936, 0], FASE = [0, 0, 1, 1, 2, 4, 0];
  const MG = [0,
    [0,0,0,0,0,0,0,0,98,134,61,95,68,126,34,-11,-6,7,26,31,65,56,25,-20,-14,13,6,21,23,12,17,-23,-27,-2,-5,12,17,6,10,-25,-26,-4,-4,-10,3,3,33,-12,-35,-1,-20,-23,-15,24,38,-22,0,0,0,0,0,0,0,0],
    [-167,-89,-34,-49,61,-97,-15,-107,-73,-41,72,36,23,62,7,-17,-47,60,37,65,84,129,73,44,-9,17,19,53,37,69,18,22,-13,4,16,13,28,19,21,-8,-23,-9,12,10,19,17,25,-16,-29,-53,-12,-3,-1,18,-14,-19,-105,-21,-58,-33,-17,-28,-19,-23],
    [-29,4,-82,-37,-25,-42,7,-8,-26,16,-18,-13,30,59,18,-47,-16,37,43,40,35,50,37,-2,-4,5,19,50,37,37,7,-2,-6,13,13,26,34,12,10,4,0,15,15,15,14,27,18,10,4,15,16,0,7,21,33,1,-33,-3,-14,-21,-13,-12,-39,-21],
    [32,42,32,51,63,9,31,43,27,32,58,62,80,67,26,44,-5,19,26,36,17,45,61,16,-24,-11,7,26,24,35,-8,-20,-36,-26,-12,-1,9,-7,6,-23,-45,-25,-16,-17,3,0,-5,-33,-44,-16,-20,-9,-1,11,-6,-71,-19,-13,1,17,16,7,-37,-26],
    [-28,0,29,12,59,44,43,45,-24,-39,-5,1,-16,57,28,54,-13,-17,7,8,29,56,47,57,-27,-27,-16,-16,-1,17,-2,1,-9,-26,-9,-10,-2,-4,3,-3,-14,2,-11,-2,-5,2,14,5,-35,-8,11,2,8,15,-3,1,-1,-18,-9,10,-15,-25,-31,-50],
    [-65,23,16,-15,-56,-34,2,13,29,-1,-20,-7,-8,-4,-38,-29,-9,24,2,-16,-20,6,22,-22,-17,-20,-12,-27,-30,-25,-14,-36,-49,-1,-27,-39,-46,-44,-33,-51,-14,-14,-22,-46,-44,-30,-15,-27,1,7,-8,-64,-43,-16,9,8,-15,36,12,-54,8,-28,24,14]];
  const EG = [0,
    [0,0,0,0,0,0,0,0,178,173,158,134,147,132,165,187,94,100,85,67,56,53,82,84,32,24,13,5,-2,4,17,17,13,9,-3,-7,-7,-8,3,-1,4,7,-6,1,0,-5,-1,-8,13,8,8,10,13,0,2,-7,0,0,0,0,0,0,0,0],
    [-58,-38,-13,-28,-31,-27,-63,-99,-25,-8,-25,-2,-9,-25,-24,-52,-24,-20,10,9,-1,-9,-19,-41,-17,3,22,22,22,11,8,-18,-18,-6,16,25,16,17,4,-18,-23,-3,-1,15,10,-3,-20,-22,-42,-20,-10,-5,-2,-20,-23,-44,-29,-51,-23,-15,-22,-18,-50,-64],
    [-14,-21,-11,-8,-7,-9,-17,-24,-8,-4,7,-12,-3,-13,-4,-14,2,-8,0,-1,-2,6,0,4,-3,9,12,9,14,10,3,2,-6,3,13,19,7,10,-3,-9,-12,-3,8,10,13,3,-7,-15,-14,-18,-7,-1,4,-9,-15,-27,-23,-9,-23,-5,-9,-16,-5,-17],
    [13,10,18,15,12,12,8,5,11,13,13,11,-3,3,8,3,7,7,7,5,4,-3,-5,-3,4,3,13,1,2,1,-1,2,3,5,8,4,-5,-6,-8,-11,-4,0,-5,-1,-7,-12,-8,-16,-6,-6,0,2,-9,-9,-11,-3,-9,2,3,-1,-5,-13,4,-20],
    [-9,22,22,27,27,19,10,20,-17,20,32,41,58,25,30,0,-20,6,9,49,47,35,19,9,3,22,24,45,57,40,57,36,-18,28,19,47,31,34,39,23,-16,-27,15,6,9,17,10,5,-22,-23,-30,-16,-16,-23,-36,-32,-33,-28,-22,-43,-5,-32,-20,-41],
    [-74,-35,-18,-18,-11,15,4,-17,-12,17,14,17,17,38,23,11,10,17,23,15,20,45,44,13,-8,22,24,27,26,33,26,3,-18,-4,21,24,27,23,9,-11,-19,-3,11,21,23,16,7,-9,-27,-11,4,13,14,4,-5,-17,-53,-34,-21,-11,-28,-14,-24,-43]];
  // Ferdige tabeller per brikke og 0x88-felt, verdi inkludert, fortegn etter farge
  const TM = [], TE = [];
  for (let b = 0; b < 16; b++) {
    TM[b] = new Int16Array(128); TE[b] = new Int16Array(128);
    const t = b & 7; if (!t || t > 6) continue;
    for (let s = 0; s < 128; s++) {
      if (s & 0x88) continue;
      const r = s >> 4, f = s & 15, i = b & 8 ? r * 8 + f : (7 - r) * 8 + f, g = b & 8 ? -1 : 1;
      TM[b][s] = g * (VMG[t] + MG[t][i]); TE[b][s] = g * (VEG[t] + EG[t][i]);
    }
  }

  // ---------- Zobrist ----------
  let fro = 20240917;
  const rnd = () => { fro ^= fro << 13; fro ^= fro >>> 17; fro ^= fro << 5; return fro | 0; };
  const ZA = [], ZB = [];
  for (let b = 0; b < 16; b++) { ZA[b] = Int32Array.from({ length: 128 }, rnd); ZB[b] = Int32Array.from({ length: 128 }, rnd); }
  const ZR = Int32Array.from({ length: 32 }, rnd), ZE = Int32Array.from({ length: 256 }, rnd), ZT = [rnd(), rnd()];

  // ---------- stilling ----------
  class Stilling {
    constructor() {
      this.b = new Uint8Array(128); this.tur = 0; this.rok = 15; this.ep = -1; this.halv = 0;
      this.k = [4, 116]; this.mg = 0; this.eg = 0; this.fase = 0; this.ha = 0; this.hb = 0;
      this.hist = [];
      const bak = [R, N, B, Q, K, B, N, R];
      for (let f = 0; f < 8; f++) {
        this.sett(f, bak[f]); this.sett(16 + f, P); this.sett(96 + f, P | SVART); this.sett(112 + f, bak[f] | SVART);
      }
      this.ha ^= ZR[15]; this.hb ^= ZR[31];
    }
    sett(s, b) { this.b[s] = b; this.mg += TM[b][s]; this.eg += TE[b][s]; this.fase += FASE[b & 7]; this.ha ^= ZA[b][s]; this.hb ^= ZB[b][s]; if ((b & 7) === K) this.k[b >> 3] = s; }
    fjern(s) { const b = this.b[s]; this.b[s] = 0; this.mg -= TM[b][s]; this.eg -= TE[b][s]; this.fase -= FASE[b & 7]; this.ha ^= ZA[b][s]; this.hb ^= ZB[b][s]; return b; }
    angrepet(s, av) { // av: 0 hvit, 8 svart
      const b = this.b, d = av ? 1 : -1;
      let x = s + d * 15; if (!(x & 0x88) && b[x] === (P | av)) return true;
      x = s + d * 17; if (!(x & 0x88) && b[x] === (P | av)) return true;
      for (let i = 0; i < 8; i++) { x = s + SPR[i]; if (!(x & 0x88) && b[x] === (N | av)) return true; }
      for (let i = 0; i < 8; i++) {
        const v = ALLE[i], sl = i < 4 ? B : R; x = s + v;
        if (!(x & 0x88) && b[x] === (K | av)) return true;
        while (!(x & 0x88)) { const q = b[x]; if (q) { if (q === (sl | av) || q === (Q | av)) return true; break; } x += v; }
      }
      return false;
    }
    sjakk() { return this.angrepet(this.k[this.tur >> 3], this.tur ^ 8); }
    generer(kunSlag) {
      const ut = [], b = this.b, tur = this.tur, opp = tur ? -16 : 16;
      for (let s = 0; s < 120; s++) {
        if (s & 0x88) { s += 7; continue; }
        const br = b[s]; if (!br || (br & 8) !== tur) continue;
        const t = br & 7;
        if (t === P) {
          const rad = s >> 4, sist = rad === (tur ? 1 : 6);
          let x = s + opp;
          if (!b[x]) {
            if (sist) for (let p = Q; p >= N; p--) { if (!kunSlag || p === Q) ut.push(s | x << 7 | p << 14); }
            else if (!kunSlag) { ut.push(s | x << 7); if (rad === (tur ? 6 : 1) && !b[x + opp]) ut.push(s | (x + opp) << 7 | DOB); }
          }
          for (let e = -1; e < 2; e += 2) {
            x = s + opp + e; if (x & 0x88) continue;
            if (b[x] && (b[x] & 8) !== tur) { if (sist) for (let p = Q; p >= N; p--) ut.push(s | x << 7 | p << 14 | KAPT); else ut.push(s | x << 7 | KAPT); }
            else if (x === this.ep) ut.push(s | x << 7 | KAPT | EP);
          }
        } else {
          const ret = t === N ? SPR : t === B ? DIA : t === R ? RET : ALLE, glir = t !== N && t !== K;
          for (let i = 0; i < ret.length; i++) {
            let x = s + ret[i];
            while (!(x & 0x88)) {
              const m = b[x];
              if (m) { if ((m & 8) !== tur) ut.push(s | x << 7 | KAPT); break; }
              if (!kunSlag) ut.push(s | x << 7);
              if (!glir) break; x += ret[i];
            }
          }
          if (t === K && !kunSlag) {
            const kort = tur ? 4 : 1, lang = tur ? 8 : 2, im = tur ^ 8;
            if (this.rok & kort && !b[s + 1] && !b[s + 2] && !this.angrepet(s, im) && !this.angrepet(s + 1, im)) ut.push(s | (s + 2) << 7 | ROK);
            if (this.rok & lang && !b[s - 1] && !b[s - 2] && !b[s - 3] && !this.angrepet(s, im) && !this.angrepet(s - 1, im)) ut.push(s | (s - 2) << 7 | ROK);
          }
        }
      }
      return ut;
    }
    gjor(m) { // returnerer false (og angrer) hvis egen konge står i sjakk
      const f = fra(m), t = til(m), tur = this.tur;
      const h = { m, slatt: 0, rok: this.rok, ep: this.ep, halv: this.halv, ha: this.ha, hb: this.hb };
      this.hist.push(h);
      if (this.ep >= 0) { this.ha ^= ZE[this.ep]; this.hb ^= ZE[this.ep + 128]; }
      this.ep = -1;
      if (m & KAPT) h.slatt = this.fjern(m & EP ? t + (tur ? 16 : -16) : t);
      const br = this.fjern(f);
      this.sett(t, prom(m) ? prom(m) | tur : br);
      if (m & ROK) { if (t > f) { this.sett(f + 1, this.fjern(f + 3)); } else { this.sett(f - 1, this.fjern(f - 4)); } }
      this.halv = (br & 7) === P || m & KAPT ? 0 : this.halv + 1;
      const tap = (HJORNE[f] || 0) | (HJORNE[t] || 0);
      if (tap & this.rok) { this.ha ^= ZR[this.rok]; this.hb ^= ZR[this.rok + 16]; this.rok &= ~tap; this.ha ^= ZR[this.rok]; this.hb ^= ZR[this.rok + 16]; }
      if (m & DOB) { // en passant-felt settes bare når en fiendtlig bonde står klar
        const im = P | (tur ^ 8);
        if ((!((t + 1) & 0x88) && this.b[t + 1] === im) || (!((t - 1) & 0x88) && this.b[t - 1] === im)) { this.ep = (f + t) >> 1; this.ha ^= ZE[this.ep]; this.hb ^= ZE[this.ep + 128]; }
      }
      this.tur ^= 8; this.ha ^= ZT[0]; this.hb ^= ZT[1];
      if (this.angrepet(this.k[tur >> 3], tur ^ 8)) { this.angre(); return false; }
      return true;
    }
    angre() {
      const h = this.hist.pop(), m = h.m; this.tur ^= 8;
      if (m) {
        const f = fra(m), t = til(m), tur = this.tur;
        const br = this.fjern(t); this.sett(f, prom(m) ? P | tur : br);
        if (m & ROK) { if (t > f) this.sett(f + 3, this.fjern(f + 1)); else this.sett(f - 4, this.fjern(f - 1)); }
        if (h.slatt) this.sett(m & EP ? t + (tur ? 16 : -16) : t, h.slatt);
      }
      this.rok = h.rok; this.ep = h.ep; this.halv = h.halv; this.ha = h.ha; this.hb = h.hb;
      return m;
    }
    pass() {
      this.hist.push({ m: 0, slatt: 0, rok: this.rok, ep: this.ep, halv: this.halv, ha: this.ha, hb: this.hb });
      if (this.ep >= 0) { this.ha ^= ZE[this.ep]; this.hb ^= ZE[this.ep + 128]; this.ep = -1; }
      this.halv++; this.tur ^= 8; this.ha ^= ZT[0]; this.hb ^= ZT[1];
    }
    lovlige() { return this.generer().filter(m => this.gjor(m) && (this.angre(), true)); }
    gjentatt() { // antall tidligere forekomster av samme stilling
      let n = 0; const h = this.hist;
      for (let i = h.length - 2, stopp = Math.max(0, h.length - this.halv); i >= stopp; i -= 2) if (h[i].ha === this.ha && h[i].hb === this.hb) n++;
      return n;
    }
    forLite() { // ikke nok materiell til å sette matt
      let lett = 0, lys = 0, mork = 0, spr = 0;
      for (let s = 0; s < 128; s++) {
        if (s & 0x88) continue; const t = this.b[s] & 7; if (!t || t === K) continue;
        if (t === P || t === R || t === Q) return false;
        lett++; if (t === N) spr++; else if (((s >> 4) + s) & 1) lys++; else mork++;
      }
      return lett < 2 || (!spr && (!lys || !mork));
    }
    slutt() { // null eller {res:'1-0'|'0-1'|'½-½', grunn}
      if (!this.lovlige().length) return this.sjakk() ? { res: this.tur ? '1-0' : '0-1', grunn: 'matt' } : { res: '½-½', grunn: 'patt' };
      if (this.forLite()) return { res: '½-½', grunn: 'materiell' };
      if (this.halv >= 100) return { res: '½-½', grunn: '50' };
      if (this.gjentatt() >= 2) return { res: '½-½', grunn: 'gjentakelse' };
      return null;
    }
  }

  // ---------- notasjon ----------
  const felt = s => 'abcdefgh'[s & 15] + ((s >> 4) + 1), PB = '  nbrq', NO = ['', '', 'S', 'L', 'T', 'D', 'K'];
  const uci = m => felt(fra(m)) + felt(til(m)) + (prom(m) ? PB[prom(m)] : '');
  const finn = (st, u) => st.lovlige().find(m => uci(m) === u) || 0;
  function san(st, m) { // norsk notasjon: K D T L S
    const f = fra(m), t = til(m), br = st.b[f] & 7; let s;
    if (m & ROK) s = t > f ? 'O-O' : 'O-O-O';
    else if (br === P) s = (m & KAPT ? felt(f)[0] + 'x' : '') + felt(t) + (prom(m) ? '=' + NO[prom(m)] : '');
    else {
      const like = st.lovlige().filter(x => til(x) === t && fra(x) !== f && (st.b[fra(x)] & 7) === br);
      let sk = '';
      if (like.length) sk = !like.some(x => (fra(x) & 15) === (f & 15)) ? felt(f)[0] : !like.some(x => fra(x) >> 4 === f >> 4) ? felt(f)[1] : felt(f);
      s = NO[br] + sk + (m & KAPT ? 'x' : '') + felt(t);
    }
    st.gjor(m); if (st.sjakk()) s += st.lovlige().length ? '+' : '#'; st.angre();
    return s;
  }
  /** Spill gjennom en liste UCI-trekk. Returnerer stillingen, eller null ved ulovlig trekk. */
  function spill(liste) { const st = new Stilling(); for (const u of liste) { const m = finn(st, u); if (!m) return null; st.gjor(m); } return st; }

  // ---------- åpninger ----------
  const APN = [
    ['Spansk parti', 'e2e4 e7e5 g1f3 b8c6 f1b5 a7a6 b5a4 g8f6 e1g1 f8e7'], ['Spansk parti, Berlin', 'e2e4 e7e5 g1f3 b8c6 f1b5 g8f6 e1g1 f6e4 d2d4'],
    ['Italiensk parti', 'e2e4 e7e5 g1f3 b8c6 f1c4 f8c5 c2c3 g8f6 d2d3'], ['Tospringerspill', 'e2e4 e7e5 g1f3 b8c6 f1c4 g8f6 d2d3 f8e7'],
    ['Skotsk parti', 'e2e4 e7e5 g1f3 b8c6 d2d4 e5d4 f3d4 g8f6'], ['Russisk forsvar', 'e2e4 e7e5 g1f3 g8f6 f3e5 d7d6 e5f3 f6e4 d2d4'],
    ['Philidors forsvar', 'e2e4 e7e5 g1f3 d7d6 d2d4 g8f6 b1c3'], ['Wienerparti', 'e2e4 e7e5 b1c3 g8f6 f2f4 d7d5'], ['Kongegambit', 'e2e4 e7e5 f2f4 e5f4 g1f3 g7g5'],
    ['Siciliansk forsvar, Najdorf', 'e2e4 c7c5 g1f3 d7d6 d2d4 c5d4 f3d4 g8f6 b1c3 a7a6'], ['Siciliansk forsvar, drage', 'e2e4 c7c5 g1f3 d7d6 d2d4 c5d4 f3d4 g8f6 b1c3 g7g6'],
    ['Siciliansk forsvar', 'e2e4 c7c5 g1f3 b8c6 d2d4 c5d4 f3d4 g8f6 b1c3 e7e5'], ['Siciliansk forsvar', 'e2e4 c7c5 g1f3 e7e6 d2d4 c5d4 f3d4 a7a6'],
    ['Fransk forsvar', 'e2e4 e7e6 d2d4 d7d5 b1c3 g8f6 c1g5 f8e7'], ['Fransk forsvar, fremstøt', 'e2e4 e7e6 d2d4 d7d5 e4e5 c7c5 c2c3 b8c6 g1f3'],
    ['Caro-Kann', 'e2e4 c7c6 d2d4 d7d5 b1c3 d5e4 c3e4 c8f5 e4g3 f5g6'], ['Caro-Kann, fremstøt', 'e2e4 c7c6 d2d4 d7d5 e4e5 c8f5 g1f3 e7e6'],
    ['Skandinavisk forsvar', 'e2e4 d7d5 e4d5 d8d5 b1c3 d5a5 d2d4 g8f6'], ['Pirc-forsvar', 'e2e4 d7d6 d2d4 g8f6 b1c3 g7g6 g1f3 f8g7'], ['Aljekhins forsvar', 'e2e4 g8f6 e4e5 f6d5 d2d4 d7d6 g1f3'],
    ['Avslått dronninggambit', 'd2d4 d7d5 c2c4 e7e6 b1c3 g8f6 c1g5 f8e7 e2e3 e8g8'], ['Mottatt dronninggambit', 'd2d4 d7d5 c2c4 d5c4 g1f3 g8f6 e2e3 e7e6 f1c4'],
    ['Slavisk forsvar', 'd2d4 d7d5 c2c4 c7c6 g1f3 g8f6 b1c3 d5c4 a2a4 c8f5'], ['Nimzoindisk forsvar', 'd2d4 g8f6 c2c4 e7e6 b1c3 f8b4 e2e3 e8g8'],
    ['Dronningindisk forsvar', 'd2d4 g8f6 c2c4 e7e6 g1f3 b7b6 g2g3 c8b7 f1g2'], ['Kongeindisk forsvar', 'd2d4 g8f6 c2c4 g7g6 b1c3 f8g7 e2e4 d7d6 g1f3 e8g8'],
    ['Grünfeld-indisk', 'd2d4 g8f6 c2c4 g7g6 b1c3 d7d5 c4d5 f6d5 e2e4 d5c3 b2c3 f8g7'], ['Katalansk åpning', 'd2d4 g8f6 c2c4 e7e6 g2g3 d7d5 f1g2 f8e7 g1f3 e8g8'],
    ['Benoni-forsvar', 'd2d4 g8f6 c2c4 c7c5 d4d5 e7e6 b1c3 e6d5 c4d5 d7d6'], ['Hollandsk forsvar', 'd2d4 f7f5 g2g3 g8f6 f1g2 e7e6 g1f3'],
    ['Londonsystemet', 'd2d4 d7d5 g1f3 g8f6 c1f4 c7c5 e2e3 b8c6 c2c3'], ['Engelsk åpning', 'c2c4 e7e5 b1c3 g8f6 g1f3 b8c6 g2g3'], ['Engelsk åpning', 'c2c4 g8f6 b1c3 e7e6 g1f3 d7d5'],
    ['Réti-åpning', 'g1f3 d7d5 c2c4 e7e6 g2g3 g8f6 f1g2'], ['Birds åpning', 'f2f4 d7d5 g1f3 g8f6 e2e3']
  ].map(([navn, t]) => ({ navn, t: t.split(' ') }));
  const felles = (a, b) => { let i = 0; while (i < a.length && i < b.length && a[i] === b[i]) i++; return i; };
  function apning(trekk) { // navnet på åpningen når trekkene har skilt den fra de andre
    let best = 0, navn = '';
    for (const a of APN) {
      const n = felles(a.t, trekk); if (n <= best) continue;
      const samme = APN.filter(x => felles(x.t, trekk) >= n && x.t.slice(0, n).join() === a.t.slice(0, n).join());
      const rot = samme.map(x => x.navn.split(',')[0]);
      if (samme.length === 1) { best = n; navn = a.navn; } else if (rot.every(r => r === rot[0])) { best = n; navn = rot[0]; }
    }
    return navn;
  }

  // ---------- søk ----------
  const TS = 1 << 19, thA = new Int32Array(TS), thM = new Int32Array(TS), thV = new Int16Array(TS), thD = new Int8Array(TS), thF = new Uint8Array(TS);
  const MATT = 30000, VERDI = [0, 100, 320, 330, 500, 950, 20000];
  let st, noder, frist, stopp, drep, histT;
  function evaluer() {
    const f = Math.min(24, st.fase); let v = (st.mg * f + st.eg * (24 - f)) / 24;
    const b = st.b; let lh = 0, ls = 0;
    for (let s = 0; s < 120; s++) { if (s & 0x88) { s += 7; continue; } if (b[s] === B) lh++; else if (b[s] === (B | 8)) ls++; }
    if (lh > 1) v += 30; if (ls > 1) v -= 30;
    if (f < 10 && Math.abs(v) > 350) { // driv kongen mot kanten når du leder klart
      const kt = st.k[v > 0 ? 1 : 0], ke = st.k[v > 0 ? 0 : 1], r = kt >> 4, l = kt & 15, r2 = ke >> 4, l2 = ke & 15;
      const midt = Math.max(3 - r, r - 4) + Math.max(3 - l, l - 4), avst = Math.abs(r - r2) + Math.abs(l - l2);
      v += (v > 0 ? 1 : -1) * (midt * 12 + (14 - avst) * 6);
    }
    return (st.tur ? -v : v) + 10 | 0;
  }
  function sorter(ms, tt, ply) {
    const p = ms.map(m => {
      if (m === tt) return 1e9;
      if (m & KAPT) return 1e6 + VERDI[m & EP ? 1 : st.b[til(m)] & 7] * 16 - (st.b[fra(m)] & 7);
      if (prom(m) === Q) return 9e5;
      if (drep[ply] && (drep[ply][0] === m || drep[ply][1] === m)) return 8e5;
      return histT[(st.b[fra(m)] << 7) | til(m)];
    });
    for (let i = 1; i < ms.length; i++) { const m = ms[i], v = p[i]; let j = i - 1; while (j >= 0 && p[j] < v) { ms[j + 1] = ms[j]; p[j + 1] = p[j]; j--; } ms[j + 1] = m; p[j + 1] = v; }
    return ms;
  }
  const tid = () => { if ((++noder & 1023) === 0 && Date.now() > frist) stopp = true; return stopp; };
  function ro(a, be, ply) { // stillhetssøk: bare slag
    if (tid()) return 0;
    const s0 = evaluer(); if (ply > 60) return s0; if (s0 >= be) return s0; if (s0 > a) a = s0;
    let best = s0;
    for (const m of sorter(st.generer(true), 0, 99)) {
      if (!prom(m) && s0 + VERDI[m & EP ? 1 : st.b[til(m)] & 7] + 200 < a) continue;
      if (!st.gjor(m)) continue;
      const v = -ro(-be, -a, ply + 1); st.angre();
      if (stopp) return 0;
      if (v > best) { best = v; if (v > a) a = v; if (v >= be) break; }
    }
    return best;
  }
  function sok(d, a, be, ply, nullOk) {
    if (tid()) return 0;
    if (ply && (st.halv >= 100 || st.gjentatt() || st.forLite())) return 0;
    const s = st.sjakk(); if (s) d++;
    if (d <= 0) return ro(a, be, ply);
    const pv = be - a > 1, i = st.ha & (TS - 1); let tt = 0;
    if (thA[i] === st.hb && thF[i]) {
      tt = thM[i];
      if (ply && !pv && thD[i] >= d) {
        let v = thV[i]; if (v > 29000) v -= ply; else if (v < -29000) v += ply;
        if (thF[i] === 1 || (thF[i] === 2 && v >= be) || (thF[i] === 3 && v <= a)) return v;
      }
    }
    if (nullOk && !pv && !s && d >= 3 && st.fase > 4 && evaluer() >= be) {
      st.pass(); const v = -sok(d - 3, -be, -be + 1, ply + 1, false); st.angre();
      if (stopp) return 0; if (v >= be) return v > 29000 ? be : v;
    }
    let best = -MATT * 2, bm = 0, n = 0; const a0 = a;
    for (const m of sorter(st.generer(), tt, ply)) {
      if (!st.gjor(m)) continue; n++;
      const rolig = !(m & KAPT) && !prom(m); let v;
      if (n === 1) v = -sok(d - 1, -be, -a, ply + 1, true);
      else {
        const red = rolig && !s && d >= 3 && n > 3 ? (n > 10 ? 2 : 1) : 0;
        v = -sok(d - 1 - red, -a - 1, -a, ply + 1, true);
        if (v > a && red) v = -sok(d - 1, -a - 1, -a, ply + 1, true);
        if (v > a && v < be) v = -sok(d - 1, -be, -a, ply + 1, true);
      }
      st.angre(); if (stopp) return 0;
      if (v > best) {
        best = v; bm = m; if (v > a) a = v;
        if (v >= be) {
          if (rolig) { const k = drep[ply] || (drep[ply] = [0, 0]); if (k[0] !== m) { k[1] = k[0]; k[0] = m; } histT[(st.b[fra(m)] << 7) | til(m)] += d * d; }
          break;
        }
      }
    }
    if (!n) return s ? -MATT + ply : 0;
    let lagre = best; if (best > 29000) lagre += ply; else if (best < -29000) lagre -= ply;
    thA[i] = st.hb; thM[i] = bm; thV[i] = lagre; thD[i] = Math.min(127, d); thF[i] = best >= be ? 2 : best > a0 ? 1 : 3;
    return best;
  }
  const NIVAA = [
    { navn: 'Nybegynner', d: 1, stoy: 260 }, { navn: 'Lett', d: 2, stoy: 110 }, { navn: 'Middels', d: 3, stoy: 35 },
    { navn: 'Sterk', d: 6, ms: 1200 }, { navn: 'Mester', d: 40, ms: 2800 }
  ];
  /** Finn et trekk for den som er i trekket. Returnerer {trekk: uci, v, dybde}. */
  function velg(trekk, nivaa) {
    const n = NIVAA[nivaa] || NIVAA[2];
    st = spill(trekk); if (!st) return null;
    const rot = st.lovlige(); if (!rot.length) return null;
    if (nivaa >= 1 && trekk.length < 10) { // åpningsbok
      const b = APN.filter(a => a.t.length > trekk.length && felles(a.t, trekk) === trekk.length);
      if (b.length) return { trekk: b[Math.random() * b.length | 0].t[trekk.length], v: 0, dybde: 0 };
    }
    noder = 0; stopp = false; drep = []; histT = new Int32Array(2048); frist = Date.now() + (n.ms || 4000);
    if (n.stoy) { // svake nivåer: tilfeldig støy på hver vurdering
      let best = null;
      for (const m of rot) {
        st.gjor(m); const v = -sok(n.d - 1, -MATT * 2, MATT * 2, 1, true); st.angre();
        const w = v + (Math.random() - Math.random()) * n.stoy;
        if (!best || w > best.w) best = { m, w, v }; if (stopp) break;
      }
      return { trekk: uci(best.m), v: best.v, dybde: n.d };
    }
    let best = rot[0], bv = 0, dyp = 0; const start = Date.now();
    for (let d = 1; d <= n.d; d++) {
      let a = -MATT * 2, bm = 0; sorter(rot, best, 0);
      for (let i = 0; i < rot.length; i++) {
        const m = rot[i]; st.gjor(m); let v;
        if (!i) v = -sok(d - 1, -MATT * 2, -a, 1, true);
        else { v = -sok(d - 1, -a - 1, -a, 1, true); if (v > a && !stopp) v = -sok(d - 1, -MATT * 2, -a, 1, true); }
        st.angre(); if (stopp) break;
        if (v > a) { a = v; bm = m; best = m; bv = v; }
      }
      if (stopp) break; best = bm; bv = a; dyp = d;
      if (Math.abs(a) > 29000 || rot.length === 1 || Date.now() - start > n.ms * 0.55) break;
    }
    return { trekk: uci(best), v: bv, dybde: dyp, noder };
  }
  return { Stilling, uci, finn, san, spill, apning, velg, NIVAA, APN, fra, til, prom, felt, KAPT, ROK };
})();

if (typeof document === 'undefined' && typeof postMessage === 'function' && typeof module === 'undefined')
  onmessage = e => postMessage({ id: e.data.id, svar: Motor.velg(e.data.trekk, e.data.nivaa) });
if (typeof module !== 'undefined') module.exports = Motor;
