// Tegnemotoren: lagene, strek-lerretet, angring og loggen som avspillingen bruker.
// iPad har lite minne til lerreter, så det finnes bare ett lerret per lag, ett til streken, og to små hjelpemasker når de trengs.
// Angring lagres som små fliser (256 x 256) av det som var der før, pakket sammen, ikke som hele bilder.
const FLIS = 256;

const PAKK = {
  // Enkel og rask pakking av piksler: «n like» eller «n ulike». Tomme fliser blir null.
  inn(u) {
    const n = u.length;
    let tom = true;
    for (let i = 0; i < n; i++) if (u[i]) { tom = false; break; }
    if (tom) return null;
    const ut = new Uint32Array(n + (n >> 1) + 8);
    let o = 0, i = 0;
    while (i < n) {
      let j = i + 1;
      const v = u[i];
      while (j < n && u[j] === v) j++;
      if (j - i >= 3) { ut[o++] = 0x80000000 | (j - i); ut[o++] = v; i = j; continue; }
      const start = i, hode = o++;
      while (i < n && !(i + 2 < n && u[i] === u[i + 1] && u[i] === u[i + 2])) ut[o++] = u[i++];
      ut[hode] = i - start;
    }
    return ut.slice(0, o);
  },
  ut(p, n) {
    const u = new Uint32Array(n);
    if (!p) return u;
    let o = 0, i = 0;
    while (o < p.length) {
      const h = p[o++], k = h & 0x7fffffff;
      if (h & 0x80000000) { const v = p[o++]; if (v) u.fill(v, i, i + k); i += k; }
      else { u.set(p.subarray(o, o + k), i); o += k; i += k; }
    }
    return u;
  },
  // Masker (0/1) pakkes som lengder av vekselvis 0 og 1
  maskeInn(m) {
    const ut = []; let v = 0, l = 0;
    for (let i = 0; i < m.length; i++) { if ((m[i] ? 1 : 0) === v) l++; else { ut.push(l); v ^= 1; l = 1; } }
    ut.push(l);
    return new Uint32Array(ut);
  },
  maskeUt(p, n) {
    const m = new Uint8Array(n); let v = 0, i = 0;
    for (const l of p) { if (v) m.fill(1, i, i + l); i += l; v ^= 1; }
    return m;
  },
  async zip(u) {
    const s = new Blob([u]).stream().pipeThrough(new CompressionStream("deflate-raw"));
    return new Uint8Array(await new Response(s).arrayBuffer());
  },
  async unzip(b) {
    const s = new Blob([b]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
    return new Uint32Array(await new Response(s).arrayBuffer());
  }
};

class Motor {
  // b, h: papirets mål. skala: hvor store lerretene er i forhold til papiret (avspillingen bruker mindre lerreter).
  constructor({ b, h, skala = 1, maksLag = 8, angre = true, minne = 90e6, steg = 80 }) {
    this.b = b; this.h = h; this.skala = skala;
    this.pb = Math.round(b * skala); this.ph = Math.round(h * skala);
    this.maksLag = maksLag; this.brukAngre = angre; this.minne = minne; this.maksSteg = steg;
    this.lag = []; this.aktiv = 0; this.nesteId = 1;
    this.papir = { slag: "hvit", farge: "#ffffff" };
    this.strekC = PENSLER.lerret(this.pb, this.ph);
    this.strek = this.strekC.getContext("2d");
    this.fb = Math.ceil(this.pb / FLIS); this.fh = Math.ceil(this.ph / FLIS);
    this.fliser = new Uint8Array(this.fb * this.fh);
    this.bakover = []; this.fremover = []; this.logg = [];
    this.loggFra = 0;           // første plass i loggen som er endret siden sist lagring
    this.vedEndring = () => {}; // appen lytter her
    this._masker = null; this.strektegning = null;
  }

  // ---------- Lag ----------
  nyttLag(navn, id) {
    const c = PENSLER.lerret(this.pb, this.ph), cx = c.getContext("2d");
    if (!cx) return null;
    const l = { id: id || "l" + this.nesteId++, navn: navn || "Lag " + (this.lag.length + 1), synlig: true, dekk: 1, laas: false, c, cx, endret: true, tom: true };
    if (id) this.nesteId = Math.max(this.nesteId, +String(id).slice(1) + 1 || 1);
    return l;
  }
  get na() { return this.lag[this.aktiv]; }
  finn(id) { return this.lag.find(l => l.id === id); }
  slipp() { // Gi minnet tilbake med en gang (Safari venter ellers lenge med det)
    for (const l of this.lag) { l.c.width = l.c.height = 0; }
    this.strekC.width = this.strekC.height = 0; this.slippMasker();
    if (this._hjelp) { this._hjelp.width = this._hjelp.height = 0; this._hjelp = null; }
    if (this._felt) { this._felt.masker.forEach(c => { c.width = c.height = 0; }); this._felt = null; } this.utenfor = null;
    this.lag = []; this.bakover = []; this.fremover = [];
  }

  masker() {
    if (!this._masker) this._masker = [0, 1].map(() => PENSLER.lerret(Math.ceil(this.pb / 2), Math.ceil(this.ph / 2)).getContext("2d"));
    return this._masker;
  }
  slippMasker() { if (this._masker) { this._masker.forEach(c => { c.canvas.width = c.canvas.height = 0; }); this._masker = null; } }

  // ---------- Innenfor linjene ----------
  // Feltene i et fargeleggingsbilde, i halv størrelse: hvert felt har sitt nummer, og 0 er selve strekene.
  feltkart() {
    if (this._felt || !this.strektegning) return this._felt;
    const b = Math.ceil(this.pb / 2), h = Math.ceil(this.ph / 2), c = PENSLER.lerret(b, h), cx = c.getContext("2d", { willReadFrequently: true });
    cx.drawImage(this.strektegning, 0, 0, b, h);
    const d = cx.getImageData(0, 0, b, h).data, nr = new Uint16Array(b * h), ko = new Int32Array(b * h); c.width = c.height = 0;
    let antall = 0;
    for (let s = 0; s < nr.length; s++) {
      if (nr[s] || d[s * 4 + 3] > 100) continue;
      antall++; let n = 0, i = 0; ko[n++] = s; nr[s] = antall;
      while (i < n) {
        const q = ko[i++], x = q % b;
        if (x && !nr[q - 1] && d[q * 4 - 1] <= 100) { nr[q - 1] = antall; ko[n++] = q - 1; }
        if (x < b - 1 && !nr[q + 1] && d[q * 4 + 7] <= 100) { nr[q + 1] = antall; ko[n++] = q + 1; }
        if (q >= b && !nr[q - b] && d[(q - b) * 4 + 3] <= 100) { nr[q - b] = antall; ko[n++] = q - b; }
        if (q < nr.length - b && !nr[q + b] && d[(q + b) * 4 + 3] <= 100) { nr[q + b] = antall; ko[n++] = q + b; }
      }
      if (n < 12) { while (n) { nr[ko[--n]] = 0; d[ko[n] * 4 + 3] = 255; } antall--; }   // et par punkter mellom to streker er ikke et felt
    }
    return this._felt = { nr, b, h, masker: new Map() };
  }
  // Holder det som tegnes nå, inne i feltet der streken begynte (punkt i papirets mål, null = av). Med speiling teller feltet i hvert speilbilde.
  holdInne(punkt, sym) {
    const K = punkt && this.feltkart(); this.utenfor = null;
    if (!K) return;
    const k = this.skala / 2, felt = new Set();
    for (const M of PENSLER.speil(sym, this.b / 2, this.h / 2)) {
      const x = Math.floor((M[0] * punkt[0] + M[2] * punkt[1] + M[4]) * k), y = Math.floor((M[1] * punkt[0] + M[3] * punkt[1] + M[5]) * k), her = (X, Y) => X >= 0 && Y >= 0 && X < K.b && Y < K.h ? K.nr[Y * K.b + X] : 0;
      let f = her(x, y);
      // Traff man selve streken, gjelder det nærmeste feltet
      for (let r = 1; !f && r < 40; r++) for (let v = 0; v < 16 && !f; v++) f = her(Math.round(x + Math.cos(v * Math.PI / 8) * r), Math.round(y + Math.sin(v * Math.PI / 8) * r));
      if (f) felt.add(f);
    }
    if (!felt.size) return;
    const id = [...felt].sort((a, b) => a - b).join();
    let c = K.masker.get(id);
    if (!c) {
      // Masken er tett utenfor feltet. Feltet får vokse litt inn under streken, så det ikke blir en lys kant.
      const { nr, b, h } = K, inne = new Uint8Array(b * h); let front = [];
      for (let i = 0; i < nr.length; i++) if (felt.has(nr[i])) inne[i] = 1;
      for (let i = 0; i < nr.length; i++) if (inne[i]) { const x = i % b; if ((x && !inne[i - 1]) || (x < b - 1 && !inne[i + 1]) || (i >= b && !inne[i - b]) || (i < nr.length - b && !inne[i + b])) front.push(i); }
      for (let n = 0; n < Math.max(1, Math.round(this.skala * this.b / 1000)); n++) {
        const ny = [], annet = i => nr[i] && !felt.has(nr[i]), prov = i => { if (inne[i] || nr[i] || [-1, 1, -b, b, -b - 1, -b + 1, b - 1, b + 1].some(q => annet(i + q))) return; inne[i] = 1; ny.push(i); };
        for (const i of front) { const x = i % b; if (x) prov(i - 1); if (x < b - 1) prov(i + 1); if (i >= b) prov(i - b); if (i < nr.length - b) prov(i + b); }
        front = ny;
      }
      c = PENSLER.lerret(b, h); const cx = c.getContext("2d"), d = cx.createImageData(b, h), u = new Uint32Array(d.data.buffer);
      for (let i = 0; i < u.length; i++) if (!inne[i]) u[i] = 0xff000000;
      cx.putImageData(d, 0, 0);
      if (K.masker.size > 2) { const [eldst, g] = K.masker.entries().next().value; g.width = g.height = 0; K.masker.delete(eldst); }
    } else K.masker.delete(id);
    K.masker.set(id, c); this.utenfor = c;
  }
  // Fjerner det som havnet utenfor feltet, i ruta [x0, y0, x1, y1] (papirets mål)
  klipp(rute, visk) {
    if (!this.utenfor || !rute) return;
    const k = this.skala / 2, x = Math.max(0, Math.floor(rute[0] * k)) * 2, y = Math.max(0, Math.floor(rute[1] * k)) * 2, b = Math.min(this.pb, Math.ceil(rute[2] * k) * 2) - x, h = Math.min(this.ph, Math.ceil(rute[3] * k) * 2) - y;
    if (b <= 0 || h <= 0) return;
    const bort = (cx, X, Y, modus) => { cx.globalCompositeOperation = modus; cx.drawImage(this.utenfor, x / 2, y / 2, b / 2, h / 2, X, Y, b, h); }, cx = visk ? this.na.cx : this.strek;
    cx.save(); cx.setTransform(1, 0, 0, 1, 0, 0); cx.globalAlpha = 1; bort(cx, x, y, "destination-out");
    if (visk) {
      // Viskelæret virker rett på laget, så det som ble visket bort utenfor feltet, legges tilbake (strek-lerretet har kopien)
      const H = this._hjelp || (this._hjelp = PENSLER.lerret(256, 256)); if (H.width < b) H.width = b; if (H.height < h) H.height = h;
      const hx = H.getContext("2d"); hx.globalCompositeOperation = "source-over"; hx.clearRect(0, 0, H.width, H.height);
      hx.drawImage(this.strekC, x, y, b, h, 0, 0, b, h); bort(hx, 0, 0, "destination-in");
      cx.globalCompositeOperation = "lighter"; cx.drawImage(H, 0, 0, b, h, x, y, b, h);
    }
    cx.restore();
  }

  // ---------- Fliser ----------
  merkFliser(x0, y0, x1, y1) {
    const k = this.skala / FLIS;
    const a = Math.max(0, Math.floor(x0 * k)), b = Math.min(this.fb - 1, Math.floor(x1 * k));
    const c = Math.max(0, Math.floor(y0 * k)), d = Math.min(this.fh - 1, Math.floor(y1 * k));
    for (let y = c; y <= d; y++) for (let x = a; x <= b; x++) this.fliser[y * this.fb + x] = 1;
  }
  flisRute(i) {
    const x = i % this.fb * FLIS, y = Math.floor(i / this.fb) * FLIS;
    return [x, y, Math.min(FLIS, this.pb - x), Math.min(FLIS, this.ph - y)];
  }
  // Området (i piksler) som de merkede flisene dekker
  flisOmraade() {
    let a = 1e9, b = -1, c = 1e9, d = -1;
    this.fliser.forEach((v, i) => { if (!v) return; const x = i % this.fb, y = (i / this.fb) | 0; if (x < a) a = x; if (x > b) b = x; if (y < c) c = y; if (y > d) d = y; });
    if (b < 0) return null;
    const x = a * FLIS, y = c * FLIS;
    return [x, y, Math.min(this.pb, (b + 1) * FLIS) - x, Math.min(this.ph, (d + 1) * FLIS) - y];
  }
  lesFliser(cx) {
    const o = this.flisOmraade(), ut = new Map();
    if (!o) return ut;
    // én lesing av hele området er mye raskere enn mange små
    const [ox, oy, ob] = o, d = new Uint32Array(cx.getImageData(ox, oy, ob, o[3]).data.buffer);
    this.fliser.forEach((v, i) => {
      if (!v) return;
      const [x, y, b, h] = this.flisRute(i), u = new Uint32Array(b * h);
      for (let r = 0; r < h; r++) { const s = (y - oy + r) * ob + (x - ox); u.set(d.subarray(s, s + b), r * b); }
      ut.set(i, PAKK.inn(u));
    });
    return ut;
  }
  async skrivFliser(cx, fliser) {
    for (const [i, p] of fliser) {
      const [x, y, b, h] = this.flisRute(i);
      if (!p) { cx.clearRect(x, y, b, h); continue; }
      const u = PAKK.ut(p.zip ? await PAKK.unzip(p.zip) : p, b * h);
      cx.putImageData(new ImageData(new Uint8ClampedArray(u.buffer), b, h), x, y);
    }
  }
  tomFliser() { this.fliser.fill(0); }

  // ---------- Angre ----------
  husk(steg) {
    this.fremover = [];
    if (steg.op) { this.logg.push(steg.op); this.loggFra = Math.min(this.loggFra, this.logg.length - 1); }
    if (this.brukAngre) {
      this.bakover.push(steg);
      this.rydd();
      clearTimeout(this._pakk); this._pakk = setTimeout(() => this.pakkGamle(), 700);
    }
    this.vedEndring(steg);
  }
  storrelse(steg) {
    let n = steg.minne || 200;
    if (steg.fliser) for (const p of steg.fliser.values()) n += p ? (p.zip ? p.zip.byteLength : p.byteLength) : 8;
    return n;
  }
  rydd() {
    let sum = 0;
    const b = this.bakover;
    for (let i = b.length - 1; i >= 0; i--) {
      sum += this.storrelse(b[i]);
      // de fem siste beholdes alltid
      if ((sum > this.minne && b.length - i > 5) || b.length - i > this.maksSteg) { b.splice(0, i + 1); break; }
    }
  }
  // Eldre steg pakkes hardere når det er stille
  async pakkGamle() {
    if (typeof CompressionStream === "undefined") return;
    for (const steg of this.bakover.slice(0, -4)) {
      if (!steg.fliser || steg.pakket) continue;
      steg.pakket = true;
      for (const [i, p] of steg.fliser) if (p && !p.zip && p.byteLength > 6000) {
        try { const z = await PAKK.zip(p); if (z.byteLength < p.byteLength * .8 && steg.fliser.get(i) === p) steg.fliser.set(i, { zip: z }); } catch (e) { return; }
      }
    }
  }
  kan(vei) { return (vei < 0 ? this.bakover : this.fremover).length > 0; }
  async steg(vei) {
    if (this.opptatt) return null;
    const fra = vei < 0 ? this.bakover : this.fremover, til = vei < 0 ? this.fremover : this.bakover;
    const s = fra.pop();
    if (!s) return null;
    this.opptatt = true;
    try {
      if (s.fliser) {
        const l = this.finn(s.lagId);
        this.tomFliser(); for (const i of s.fliser.keys()) this.fliser[i] = 1;
        const na = this.lesFliser(l.cx); this.tomFliser();
        l.cx.setTransform(1, 0, 0, 1, 0, 0);
        await this.skrivFliser(l.cx, s.fliser);
        s.fliser = na; s.pakket = false; l.endret = true;
        this.aktiv = this.lag.indexOf(l);
      } else await (vei < 0 ? s.angre() : s.gjenta());
      if (s.op) {
        if (vei < 0) this.logg.pop(); else this.logg.push(s.op);
        this.loggFra = Math.min(this.loggFra, this.logg.length - (vei < 0 ? 0 : 1));
      }
      til.push(s);
    } finally { this.opptatt = false; }
    this.vedEndring(s, true);
    return s;
  }
  angre() { return this.steg(-1); }
  gjenta() { return this.steg(1); }

  // ---------- Strek ----------
  begynn(valg) {
    const l = this.na;
    this.avbryt(); this.tomFliser();
    const P = PENSLER.P[valg.pensel];
    if (this.maskerFor !== valg.pensel) { this.slippMasker(); this.maskerFor = valg.pensel; }
    this.holdInne(valg.inne, valg.sym);
    this.s = new PENSLER.Strek(this, Object.assign({ fro: Math.floor(Math.random() * 1e9), sym: 0, stab: P.stab, dekk: 1 }, valg));
    if (P.visk) {
      // Viskelæret virker rett på laget. Strek-lerretet er ledig nå og brukes som kopi av det som var der.
      this.strek.setTransform(1, 0, 0, 1, 0, 0); this.strek.globalCompositeOperation = "copy"; this.strek.drawImage(l.c, 0, 0);
      this.strek.globalCompositeOperation = "source-over";
      l.cx.globalCompositeOperation = "destination-out"; this.s.maal = l.cx;
    }
    return this.s;
  }
  blanding(valg) { const P = PENSLER.P[valg.pensel]; return { modus: P.blanding || "source-over", alfa: (P.dekk || 1) * (valg.dekk == null ? 1 : valg.dekk) }; }
  avslutt() {
    const s = this.s; if (!s) return null;
    s.slutt(); this.s = null;
    const l = this.na, P = s.pensel;
    const op = { t: "strek", lag: l.id, pensel: s.pensel.id, farge: s.farge, str: s.str, dekk: s.dekk, stab: s.stab, sym: s.sym || 0, fro: s.fro, trykk: !!s.trykk, myk: !!s.myk, stempel: s.stempel || null, p: new Int16Array(s.raa) };
    if (this.utenfor) op.inne = s.inne;
    this.utenfor = null;
    let fliser = null;
    if (P.visk) {
      l.cx.setTransform(1, 0, 0, 1, 0, 0); l.cx.globalCompositeOperation = "source-over"; l.cx.globalAlpha = 1;
      if (this.brukAngre) fliser = this.lesFliser(this.strek);
      this.tomStrek(true);
    } else fliser = this.leggPaa(l, this.blanding({ pensel: s.pensel.id, dekk: s.dekk }));
    this.tomFliser(); l.endret = true; l.tom = false;
    this.husk({ lagId: l.id, fliser, op });
    return op;
  }
  // Legger strek-lerretet på laget og gir tilbake det som lå der før
  leggPaa(l, { modus, alfa }) {
    const o = this.flisOmraade();
    if (!o) { this.tomStrek(true); return new Map(); }
    const for_ = this.brukAngre ? this.lesFliser(l.cx) : null;
    l.cx.setTransform(1, 0, 0, 1, 0, 0); l.cx.globalAlpha = alfa; l.cx.globalCompositeOperation = modus;
    l.cx.drawImage(this.strekC, o[0], o[1], o[2], o[3], o[0], o[1], o[2], o[3]);
    l.cx.globalAlpha = 1; l.cx.globalCompositeOperation = "source-over";
    this.tomStrek();
    return for_;
  }
  tomStrek(alt) {
    const o = alt ? [0, 0, this.pb, this.ph] : this.flisOmraade();
    this.strek.setTransform(1, 0, 0, 1, 0, 0); this.strek.globalAlpha = 1; this.strek.globalCompositeOperation = "source-over";
    if (o) this.strek.clearRect(...o);
    if (this._masker) for (const c of this._masker) { c.setTransform(1, 0, 0, 1, 0, 0); if (o) c.clearRect(o[0] / 2 - 1, o[1] / 2 - 1, o[2] / 2 + 2, o[3] / 2 + 2); }
  }
  avbryt() {
    this.utenfor = null;
    const s = this.s; if (!s) return;
    this.s = null;
    if (s.pensel.visk) {
      const l = this.na;
      l.cx.setTransform(1, 0, 0, 1, 0, 0); l.cx.globalAlpha = 1; l.cx.globalCompositeOperation = "copy"; l.cx.drawImage(this.strekC, 0, 0);
      l.cx.globalCompositeOperation = "source-over"; this.tomStrek(true);
    } else this.tomStrek();
    this.tomFliser();
  }

  // ---------- Former, tekst og fylling ----------
  // Tegner en form på strek-lerretet (både mens man drar og når den er ferdig)
  tegnForm(o) {
    this.tomStrek(); this.tomFliser();
    this.holdInne(o.inne, o.sym);
    const cx = this.strek, k = this.skala, bane = FORMER.bane(o.form, o.x0, o.y0, o.x1, o.y1), m = o.str;
    for (const M of PENSLER.speil(o.sym, this.b / 2, this.h / 2)) {
      cx.setTransform(M[0] * k, M[1] * k, M[2] * k, M[3] * k, M[4] * k, M[5] * k);
      cx.lineCap = cx.lineJoin = "round"; cx.lineWidth = o.str; cx.strokeStyle = cx.fillStyle = o.farge;
      cx.stroke(bane); if (o.fyll && o.form !== "linje") cx.fill(bane);
      let a = 1e9, b = -1e9, c = 1e9, d = -1e9;
      for (const [x, y] of FORMER.hjorner(o)) { const X = M[0] * x + M[2] * y + M[4], Y = M[1] * x + M[3] * y + M[5]; a = Math.min(a, X); b = Math.max(b, X); c = Math.min(c, Y); d = Math.max(d, Y); }
      this.merkFliser(a - m, c - m, b + m, d + m); this.klipp([a - m, c - m, b + m, d + m]);
    }
  }
  tegnTekst(o) {
    this.tomStrek(); this.tomFliser();
    const cx = this.strek, k = this.skala, linjer = o.tekst.split("\n");
    cx.setTransform(k, 0, 0, k, 0, 0); cx.translate(o.x, o.y); cx.rotate(o.vinkel || 0);
    cx.font = `${o.vekt || 700} ${o.str}px ${o.skrift}`; cx.fillStyle = o.farge; cx.textAlign = "center"; cx.textBaseline = "middle";
    let b = 0;
    linjer.forEach((l, i) => { cx.fillText(l, 0, (i - (linjer.length - 1) / 2) * o.str * 1.15); b = Math.max(b, cx.measureText(l).width); });
    const r = Math.hypot(b / 2 + o.str, linjer.length * o.str);
    this.merkFliser(o.x - r, o.y - r, o.x + r, o.y + r);
    return [b, linjer.length * o.str * 1.15];
  }
  fest(op) { // form eller tekst som ligger på strek-lerretet, legges på laget
    const l = this.na, fliser = this.leggPaa(l, { modus: "source-over", alfa: op.dekk == null ? 1 : op.dekk });
    this.tomFliser(); l.endret = true; l.tom = false;
    op.lag = l.id; this.utenfor = null;
    this.husk({ lagId: l.id, fliser, op });
  }
  glemForm() { this.utenfor = null; this.tomStrek(); this.tomFliser(); }

  // Alle synlige lag samlet, slik barnet ser det
  samle(cx, { papir = true, linjer = true, bare = null, medStrek = false } = {}) {
    const b = cx.canvas.width, h = cx.canvas.height; // fyller lerretet helt ut, uansett størrelse
    cx.setTransform(1, 0, 0, 1, 0, 0); cx.globalAlpha = 1; cx.globalCompositeOperation = "source-over";
    if (papir) PAPIR.tegn(cx, this.papir, b, h, b / this.b); else cx.clearRect(0, 0, b, h);
    cx.imageSmoothingQuality = "high";
    this.lag.forEach((l, i) => {
      if (bare != null ? i !== bare : !l.synlig) return;
      cx.globalAlpha = l.dekk;
      if (medStrek && this.s && i === this.aktiv && !this.s.pensel.visk) {
        const bl = this.blanding({ pensel: this.s.pensel.id, dekk: this.s.dekk });
        cx.drawImage(l.c, 0, 0, b, h); cx.globalAlpha = l.dekk * bl.alfa; cx.globalCompositeOperation = bl.modus; cx.drawImage(this.strekC, 0, 0, b, h);
        cx.globalCompositeOperation = "source-over";
      } else cx.drawImage(l.c, 0, 0, b, h);
      cx.globalAlpha = 1;
    });
    if (linjer && this.strektegning) cx.drawImage(this.strektegning, 0, 0, b, h);
  }
  // Et bilde av hele tegningen som et nytt lerret
  bilde(maks, valg = {}) {
    const skala = Math.min(1, maks ? maks / Math.max(this.pb, this.ph) : 1);
    const c = PENSLER.lerret(Math.round(this.pb * skala), Math.round(this.ph * skala));
    this.samle(c.getContext("2d"), valg);
    return c;
  }

  fyll(x, y, { farge, dekk = 1, tol = 40, tett = 1 }) {
    const X = Math.floor(x * this.skala), Y = Math.floor(y * this.skala), b = this.pb, h = this.ph;
    if (X < 0 || Y < 0 || X >= b || Y >= h) return null;
    let funn;
    if (this.grense) funn = FYLL.finnGrense(this.grense, b, h, X, Y);
    else {
      const c = PENSLER.lerret(b, h), cx = c.getContext("2d", { willReadFrequently: true });
      this.samle(cx, { linjer: false });
      const d = cx.getImageData(0, 0, b, h).data;
      c.width = c.height = 0;
      funn = FYLL.finn(d, b, h, X, Y, { tol, tett });
    }
    if (!funn || !funn.antall) return null;
    return this.fyllMaske(funn, farge, dekk);
  }
  fyllMaske(funn, farge, dekk, fraLogg) {
    const l = fraLogg ? this.finn(fraLogg) || this.na : this.na, { x, y, b, h, maske } = funn;
    this.tomFliser();
    this.merkFliser(x / this.skala, y / this.skala, (x + b) / this.skala, (y + h) / this.skala);
    const fliser = this.brukAngre ? this.lesFliser(l.cx) : null; this.tomFliser();
    const id = l.cx.getImageData(x, y, b, h);
    FYLL.farg(id.data, maske, b, h, PENSLER.rgb(farge), dekk, funn);
    l.cx.putImageData(id, x, y); l.endret = true; l.tom = false;
    const op = { t: "fyll", lag: l.id, farge, dekk, x, y, b, h, m: PAKK.maskeInn(maske), kant: funn.kant };
    if (this.brukAngre) this.husk({ lagId: l.id, fliser, op });
    return op;
  }
  farge(x, y) { // Pipetten
    const X = Math.floor(x * this.skala), Y = Math.floor(y * this.skala);
    if (X < 0 || Y < 0 || X >= this.pb || Y >= this.ph) return null;
    const c = PENSLER.lerret(1, 1), cx = c.getContext("2d", { willReadFrequently: true });
    PAPIR.tegn(cx, { slag: "ren", farge: this.papir.farge }, 1, 1, 1);
    for (const l of this.lag) if (l.synlig) { cx.globalAlpha = l.dekk; cx.drawImage(l.c, X, Y, 1, 1, 0, 0, 1, 1); }
    const d = cx.getImageData(0, 0, 1, 1).data;
    return PENSLER.hex(d[0], d[1], d[2]);
  }

  // ---------- Endringer i lagene ----------
  leggTilLag(navn, etter = this.aktiv + 1) {
    if (this.lag.length >= this.maksLag) return null;
    const l = this.nyttLag(navn); if (!l) return null;
    const inn = () => { this.lag.splice(etter, 0, l); this.aktiv = etter; }, ut = () => { this.lag.splice(this.lag.indexOf(l), 1); this.aktiv = Math.max(0, Math.min(etter - 1, this.lag.length - 1)); };
    inn();
    this.husk({ angre: ut, gjenta: inn, op: { t: "nytt", id: l.id, navn: l.navn, plass: etter } });
    return l;
  }
  alleFliser(l) { this.fliser.fill(1); const f = this.lesFliser(l.cx); this.tomFliser(); return f; }
  fjernLag(i) {
    if (this.lag.length < 2) return false;
    const l = this.lag[i], fliser = this.alleFliser(l), aktiv = this.aktiv;
    let minne = 0; fliser.forEach(p => { minne += p ? p.byteLength : 8; });
    const ut = () => { this.lag.splice(this.lag.indexOf(l), 1); this.aktiv = Math.max(0, Math.min(this.lag.length - 1, i - 1 < 0 ? 0 : i - 1)); l.c.width = l.c.height = 0; };
    ut();
    this.husk({
      minne, gjenta: ut, op: { t: "bort", id: l.id },
      angre: async () => { l.c.width = this.pb; l.c.height = this.ph; await this.skrivFliser(l.cx, fliser); l.endret = true; this.lag.splice(i, 0, l); this.aktiv = aktiv; }
    });
    return true;
  }
  flyttLag(i, til) {
    if (til < 0 || til >= this.lag.length || i === til) return false;
    const flytt = (a, b) => { const na = this.na, [l] = this.lag.splice(a, 1); this.lag.splice(b, 0, l); this.aktiv = this.lag.indexOf(na); };
    flytt(i, til);
    this.husk({ angre: () => flytt(til, i), gjenta: () => flytt(i, til), op: { t: "flytt", fra: i, til } });
    return true;
  }
  sett(i, felt, verdi) { // navn, synlig, dekk, laas
    const l = this.lag[i], for_ = l[felt];
    if (for_ === verdi) return;
    l[felt] = verdi;
    // dra i glideren skal bli ett steg, ikke hundre
    const s = this.bakover[this.bakover.length - 1];
    if (felt === "dekk" && s && s.felt === "dekk" && s.lag === l && Date.now() - s.tid < 1500 && !this.fremover.length) { s.ny = verdi; s.op.v = verdi; s.tid = Date.now(); this.loggFra = Math.min(this.loggFra, this.logg.length - 1); this.vedEndring(s); return; }
    const steg = { felt, lag: l, ny: verdi, tid: Date.now(), angre: () => { l[felt] = for_; }, op: { t: "sett", id: l.id, felt, v: verdi } };
    steg.gjenta = () => { l[felt] = steg.ny; };
    this.husk(steg);
  }
  slaaSammen(i) { // laget slås sammen med det under
    if (i < 1) return false;
    const o = this.lag[i], u = this.lag[i - 1], fo = this.alleFliser(o), fu = this.alleFliser(u), aktiv = this.aktiv, uDekk = u.dekk;
    let minne = 0; [fo, fu].forEach(f => f.forEach(p => { minne += p ? p.byteLength : 8; }));
    const slaa = () => {
      const cx = u.cx; cx.setTransform(1, 0, 0, 1, 0, 0);
      if (u.dekk < 1) { // bak inn dekkevnen, ellers ville det øverste laget også blitt gjennomsiktig
        cx.globalCompositeOperation = "destination-in"; cx.fillStyle = `rgba(0,0,0,${u.dekk})`; cx.fillRect(0, 0, this.pb, this.ph); cx.globalCompositeOperation = "source-over"; u.dekk = 1;
      }
      if (o.synlig) { cx.globalAlpha = o.dekk; cx.drawImage(o.c, 0, 0); cx.globalAlpha = 1; }
      this.lag.splice(this.lag.indexOf(o), 1); o.c.width = o.c.height = 0;
      u.endret = true; this.aktiv = this.lag.indexOf(u);
    };
    slaa();
    this.husk({
      minne, gjenta: slaa, op: { t: "slaa", id: o.id, under: u.id },
      angre: async () => {
        o.c.width = this.pb; o.c.height = this.ph; await this.skrivFliser(o.cx, fo); await this.skrivFliser(u.cx, fu);
        u.dekk = uDekk; o.endret = u.endret = true; this.lag.splice(i, 0, o); this.aktiv = aktiv;
      }
    });
    return true;
  }
  tomLag(i) {
    const l = this.lag[i], fliser = this.alleFliser(l);
    l.cx.setTransform(1, 0, 0, 1, 0, 0); l.cx.clearRect(0, 0, this.pb, this.ph); l.endret = true;
    this.husk({ lagId: l.id, fliser, op: { t: "tom", id: l.id } });
  }
  settPapir(p) {
    const for_ = this.papir; this.papir = p;
    this.husk({ angre: () => { this.papir = for_; }, gjenta: () => { this.papir = p; }, op: { t: "papir", p } });
  }
  leggBilde(bilde, navn) { // et foto eller bilde som nytt lag, tilpasset papiret
    const l = this.leggTilLag(navn); if (!l) return null;
    const bb = bilde.naturalWidth || bilde.width, bh = bilde.naturalHeight || bilde.height, k = Math.min(this.pb / bb, this.ph / bh);
    this.strek.setTransform(1, 0, 0, 1, 0, 0); this.strek.imageSmoothingQuality = "high";
    this.strek.drawImage(bilde, (this.pb - bb * k) / 2, (this.ph - bh * k) / 2, bb * k, bh * k);
    this.fliser.fill(1);
    this.fest({ t: "bilde" });
    return l;
  }
}

// ---------- Papir ----------
const PAPIR = {
  slag: { hvit: "Hvitt", rutet: "Rutet", linjert: "Linjert", skrive: "Skrivelinjer", prikk: "Prikker" },
  farger: [["#ffffff", "Hvit"], ["#fff4d6", "Krem"], ["#ffe0ea", "Rosa"], ["#dff1ff", "Lyseblå"], ["#e2f7dc", "Lysegrønn"], ["#f1e6ff", "Lyselilla"], ["#c9a77c", "Papp"], ["#2b3a67", "Natt"], ["#17151f", "Svart"]],
  // k: piksler per papirmål
  tegn(cx, p, b, h, k) {
    cx.globalAlpha = 1; cx.globalCompositeOperation = "source-over";
    cx.fillStyle = p.farge; cx.fillRect(0, 0, b, h);
    const mork = PENSLER.lys(PENSLER.rgb(p.farge)) < .45, blek = mork ? "rgba(255,255,255,.22)" : "rgba(60,110,200,.28)", sterk = mork ? "rgba(255,255,255,.5)" : "rgba(60,110,200,.6)";
    const strek = (x0, y0, x1, y1, f, w) => { cx.strokeStyle = f; cx.lineWidth = w * k; cx.beginPath(); cx.moveTo(x0, y0); cx.lineTo(x1, y1); cx.stroke(); };
    cx.lineCap = "butt"; cx.setLineDash([]);
    if (p.slag === "rutet") { const r = 60 * k; for (let x = r; x < b; x += r) strek(x, 0, x, h, blek, 2); for (let y = r; y < h; y += r) strek(0, y, b, y, blek, 2); }
    if (p.slag === "linjert") { const r = 100 * k; for (let y = r * 1.5; y < h; y += r) strek(0, y, b, y, blek, 3); }
    if (p.slag === "prikk") { const r = 70 * k; cx.fillStyle = sterk; cx.beginPath(); for (let y = r; y < h; y += r) for (let x = r; x < b; x += r) { cx.moveTo(x + 4 * k, y); cx.arc(x, y, 4 * k, 0, 7); } cx.fill(); }
    if (p.slag === "skrive") {
      // Tre linjer til store og små bokstaver: topp, midt (stiplet) og grunnlinje
      const r = 330 * k;
      for (let y = 110 * k; y + 220 * k < h; y += r) {
        cx.fillStyle = mork ? "rgba(255,255,255,.06)" : "rgba(255,210,31,.16)"; cx.fillRect(0, y + 100 * k, b, 100 * k);
        strek(0, y, b, y, blek, 3); cx.setLineDash([22 * k, 18 * k]); strek(0, y + 100 * k, b, y + 100 * k, blek, 3); cx.setLineDash([]); strek(0, y + 200 * k, b, y + 200 * k, sterk, 5);
      }
    }
  }
};

// ---------- Former ----------
const FORMER = {
  navn: { linje: "Strek", firkant: "Firkant", sirkel: "Sirkel", trekant: "Trekant", stjerne: "Stjerne", hjerte: "Hjerte" },
  // Hjørnene i rammen rundt formen, i papirets mål
  hjorner: ({ x0, y0, x1, y1 }) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]],
  bane(form, x0, y0, x1, y1) {
    const p = new Path2D(), x = Math.min(x0, x1), y = Math.min(y0, y1), b = Math.max(1, Math.abs(x1 - x0)), h = Math.max(1, Math.abs(y1 - y0)), mx = x + b / 2, my = y + h / 2;
    if (form === "linje") { p.moveTo(x0, y0); p.lineTo(x1, y1); }
    else if (form === "firkant") p.rect(x, y, b, h);
    else if (form === "sirkel") p.ellipse(mx, my, b / 2, h / 2, 0, 0, Math.PI * 2);
    else if (form === "trekant") { p.moveTo(mx, y); p.lineTo(x + b, y + h); p.lineTo(x, y + h); p.closePath(); }
    else if (form === "stjerne") {
      for (let i = 0; i < 10; i++) { const v = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? .45 : 1; p[i ? "lineTo" : "moveTo"](mx + Math.cos(v) * r * b / 2, my + h * .04 + Math.sin(v) * r * h * .54); }
      p.closePath();
    } else if (form === "hjerte") {
      const X = u => x + u * b, Y = v => y + v * h;
      p.moveTo(X(.5), Y(1)); p.bezierCurveTo(X(.1), Y(.7), X(0), Y(.5), X(0), Y(.3)); p.bezierCurveTo(X(0), Y(-.05), X(.42), Y(-.1), X(.5), Y(.24));
      p.bezierCurveTo(X(.58), Y(-.1), X(1), Y(-.05), X(1), Y(.3)); p.bezierCurveTo(X(1), Y(.5), X(.9), Y(.7), X(.5), Y(1)); p.closePath();
    }
    return p;
  }
};
