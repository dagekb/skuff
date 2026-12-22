// Penslene. En pensel tegner korte biter av en strek (fra a til b) på strek-lerretet, uten å vite noe om lag eller angring.
// Alt er i papirets egne mål, så samme strek kan tegnes i full størrelse og i en liten avspilling.
const PENSLER = (() => {
  const TAU = Math.PI * 2;

  // Tilfeldighet med frø, slik at avspillingen blir helt lik det barnet tegnet
  function terning(fro) {
    let a = fro >>> 0;
    return () => {
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  const rgb = hex => {
    const n = parseInt(hex.slice(1), 16);
    return [n >> 16 & 255, n >> 8 & 255, n & 255];
  };
  const hex = (r, g, b) => "#" + [r, g, b].map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("");
  const bland = (a, b, t) => { const p = rgb(a), q = rgb(b); return hex(p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, p[2] + (q[2] - p[2]) * t); };
  const lys = ([r, g, b]) => (r * .299 + g * .587 + b * .114) / 255;

  function lerret(b, h) { const c = document.createElement("canvas"); c.width = b; c.height = h; return c; }

  // ---------- Papirkorn ----------
  // Et støyfelt som går rundt i kantene. Verdiene er jevnt fordelt fra 0 til 1, så en grense på 0,4 dekker nøyaktig 60 % av papiret.
  const felt = {};
  function stoyfelt(n, grov, fro) {
    const k = n + "-" + grov + "-" + fro;
    if (felt[k]) return felt[k];
    const r = terning(fro);
    let a = new Float32Array(n * n);
    for (let i = 0; i < a.length; i++) a[i] = r();
    for (let runde = 0; runde < 2; runde++) for (const [dx, dy] of [[1, 0], [0, 1]]) {
      const ut = new Float32Array(n * n);
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
        let s = 0;
        for (let d = -grov; d <= grov; d++) s += a[((y + dy * d + n) % n) * n + (x + dx * d + n) % n];
        ut[y * n + x] = s;
      }
      a = ut;
    }
    // litt fin støy oppå, så kornene ikke blir runde klatter
    for (let i = 0; i < a.length; i++) a[i] += r() * (grov + 1) * .9;
    const orden = Array.from(a.keys()).sort((p, q) => a[p] - a[q]);
    const jevn = new Float32Array(n * n);
    orden.forEach((i, plass) => { jevn[i] = plass / orden.length; });
    return felt[k] = jevn;
  }

  const KORN = {
    blyant: { n: 192, grov: 1, fro: 11, grense: [.50, .34, .16, 0], myk: .42 },
    stift: { n: 256, grov: 1, fro: 23, grense: [.48, .34, .20, .06], myk: .24 },
    vann: { n: 256, grov: 3, fro: 37, grense: [.2], myk: .8 }
  };
  const monstre = new Map();
  function korn(ctx, farge, slag, nivaa) {
    const k = farge + slag + nivaa;
    let m = monstre.get(k);
    if (m) return m;
    const s = KORN[slag], f = stoyfelt(s.n, s.grov, s.fro), g = s.grense[Math.min(nivaa, s.grense.length - 1)];
    const c = lerret(s.n, s.n), cx = c.getContext("2d"), id = cx.createImageData(s.n, s.n), d = id.data, [r, gr, b] = rgb(farge);
    for (let i = 0; i < f.length; i++) {
      const v = Math.max(0, Math.min(1, (f[i] - g) / s.myk));
      d[i * 4] = r; d[i * 4 + 1] = gr; d[i * 4 + 2] = b; d[i * 4 + 3] = v * 255;
    }
    cx.putImageData(id, 0, 0);
    m = ctx.createPattern(c, "repeat");
    if (monstre.size > 40) monstre.delete(monstre.keys().next().value);
    monstre.set(k, m);
    return m;
  }

  // ---------- Myke prikker og klatter ----------
  const prikker = new Map();
  // Rund prikk som blir gjennomsiktig ut mot kanten. kjerne = hvor stor del som er helt dekkende.
  function prikk(farge, kjerne) {
    const k = farge + kjerne;
    let c = prikker.get(k);
    if (c) return c;
    c = lerret(128, 128);
    const cx = c.getContext("2d"), g = cx.createRadialGradient(64, 64, 0, 64, 64, 64), [r, gr, b] = rgb(farge);
    for (let i = 0; i <= 10; i++) {
      const t = i / 10, a = t <= kjerne ? 1 : 1 - (t - kjerne) / (1 - kjerne);
      g.addColorStop(t, `rgba(${r},${gr},${b},${(a * a * (3 - 2 * a)).toFixed(3)})`);
    }
    cx.fillStyle = g; cx.fillRect(0, 0, 128, 128);
    if (prikker.size > 40) prikker.delete(prikker.keys().next().value);
    prikker.set(k, c);
    return c;
  }
  // Ujevn klatt, som en våt pensel
  function klatt(farge, nr) {
    const k = "klatt" + farge + nr;
    let c = prikker.get(k);
    if (c) return c;
    c = lerret(128, 128);
    const cx = c.getContext("2d"), r = terning(100 + nr), n = 11, p = [];
    for (let i = 0; i < n; i++) { const v = i / n * TAU, rad = 55 + r() * 8; p.push([64 + Math.cos(v) * rad, 64 + Math.sin(v) * rad]); }
    cx.fillStyle = farge; cx.beginPath();
    for (let i = 0; i <= n; i++) {
      const a = p[i % n], b = p[(i + 1) % n], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
      i ? cx.quadraticCurveTo(a[0], a[1], mx, my) : cx.moveTo(mx, my);
    }
    cx.fill();
    prikker.set(k, c);
    return c;
  }

  // ---------- Hjelpere for tegning ----------
  function linje(cx, s, farge, bredde) {
    if (s.l < .01) { cx.fillStyle = farge; cx.beginPath(); cx.arc(s.x1, s.y1, bredde / 2, 0, TAU); cx.fill(); return; }
    cx.strokeStyle = farge; cx.lineWidth = bredde; cx.lineCap = "round"; cx.lineJoin = "round";
    cx.beginPath(); cx.moveTo(s.x0, s.y0); cx.lineTo(s.x1, s.y1); cx.stroke();
  }
  function gnist(cx, x, y, r, v) {
    cx.beginPath();
    for (let i = 0; i < 8; i++) { const a = v + i * TAU / 8, q = i % 2 ? r * .28 : r; cx[i ? "lineTo" : "moveTo"](x + Math.cos(a) * q, y + Math.sin(a) * q); }
    cx.closePath(); cx.fill();
  }
  const klem = (v, a, b) => v < a ? a : v > b ? b : v;

  // ---------- Selve penslene ----------
  // str: [minst, størst, standard] i papirets mål. bredde(): hvor bred streken er akkurat nå. steg(): avstand mellom bitene.
  // forbered(): alt tilfeldig trekkes én gang per bit, så speilbildene i en mandala blir like.
  // blanding: hvordan streken legges oppå laget. masker: bruker hjelpelerretene (akvarell og glød).
  const P = {
    blyant: {
      navn: "Blyant", str: [3, 40, 9], stab: .25, fart: true,
      bredde: (s, p, t) => s.str * (.75 + p * .5) * (1 + t * t * 5),
      steg: w => Math.max(1.4, w * .22),
      tegn(cx, s, b) {
        const tung = b.p * (1 - b.t * .65);
        cx.fillStyle = korn(cx, s.farge, "blyant", tung < .25 ? 0 : tung < .5 ? 1 : tung < .78 ? 2 : 3);
        cx.globalAlpha = .16 + tung * .5;
        cx.beginPath(); cx.arc(b.x1, b.y1, b.w / 2, 0, TAU); cx.fill();
        cx.globalAlpha = 1;
      }
    },
    tusj: {
      navn: "Tusj", str: [4, 90, 20], stab: .35,
      bredde: (s, p) => s.str * (.88 + p * .24),
      steg: w => Math.max(1.5, w * .12),
      tegn(cx, s, b) { linje(cx, b, s.farge, b.w); }
    },
    penn: {
      navn: "Penn", str: [2, 60, 12], stab: .45, fart: true, spiss: true,
      bredde: (s, p) => s.str * (.18 + Math.pow(p, 1.25) * 1.5),
      steg: () => 1.6,
      tegn(cx, s, b) { linje(cx, b, s.farge, b.w); }
    },
    stift: {
      navn: "Stift", str: [8, 110, 30], stab: .25,
      bredde: (s, p, t) => s.str * (.85 + p * .3) * (1 + t * t * 1.6),
      steg: w => Math.max(2, w * .16),
      forbered: (s, b) => ({ x: (s.rnd() - .5) * b.w * .14, y: (s.rnd() - .5) * b.w * .14, r: .43 + s.rnd() * .09 }),
      tegn(cx, s, b, r) {
        cx.fillStyle = korn(cx, s.farge, "stift", b.p < .3 ? 0 : b.p < .55 ? 1 : b.p < .8 ? 2 : 3);
        cx.globalAlpha = .55;
        cx.beginPath(); cx.arc(b.x1 + r.x, b.y1 + r.y, b.w * r.r, 0, TAU); cx.fill();
        cx.globalAlpha = 1;
      }
    },
    maling: {
      navn: "Maling", str: [16, 240, 80], stab: .4, blanding: "multiply", masker: true, farger: true,
      bredde: (s, p) => s.str * (.55 + p * .9),
      steg: w => Math.max(3, w * .13),
      forbered: s => ({ v: s.rnd() * TAU, n: Math.floor(s.rnd() * 5), k: .97 + s.rnd() * .06 }),
      tegn(cx, s, b, r, m) {
        const y = b.w * r.k, i = Math.max(b.w * .25, b.w - Math.max(6, Math.min(16, b.w * .16)) * 2);
        for (const [c, bilde, d] of [[m[0], klatt(s.farge, r.n), y], [m[1], prikk("#000000", .72), i * 1.12]]) {
          c.save(); c.translate(b.x1, b.y1); c.rotate(r.v); c.drawImage(bilde, -d / 2, -d / 2, d, d); c.restore();
        }
      },
      // Streken settes sammen av en ytre og en indre form: kanten blir mørkere, slik vannmaling tørker
      settSammen(cx, s, tegnMaske) {
        cx.globalAlpha = .8; tegnMaske(0);
        cx.globalCompositeOperation = "destination-out";
        cx.globalAlpha = .4; tegnMaske(1);
        cx.globalAlpha = .22; cx.fillStyle = korn(cx, "#000000", "vann", 0); tegnMaske(-1);
        cx.globalCompositeOperation = "source-over"; cx.globalAlpha = 1;
      }
    },
    marker: {
      navn: "Marker", str: [16, 140, 46], stab: .35, blanding: "multiply", dekk: .55,
      bredde: s => s.str, steg: () => 3,
      tegn(cx, s, b) {
        const nx = b.w * .36, ny = -b.w * .36;
        cx.fillStyle = cx.strokeStyle = s.farge; cx.lineWidth = b.w * .24; cx.lineJoin = "round";
        cx.beginPath(); cx.moveTo(b.x0 - nx, b.y0 - ny); cx.lineTo(b.x0 + nx, b.y0 + ny); cx.lineTo(b.x1 + nx, b.y1 + ny); cx.lineTo(b.x1 - nx, b.y1 - ny); cx.closePath();
        cx.fill(); cx.stroke();
      }
    },
    spray: {
      navn: "Spray", str: [30, 340, 130], stab: .1, holder: true, sprer: 1.15,
      bredde: (s, p) => s.str * (.7 + p * .6), steg: w => Math.max(4, w * .09),
      forbered(s, b) {
        const n = Math.round(16 + b.w * .2), a = [];
        for (let i = 0; i < n; i++) { const v = s.rnd() * TAU, d = Math.pow(s.rnd(), .7) * b.w * .5; a.push(Math.cos(v) * d, Math.sin(v) * d, 1 + s.rnd() * 2 * (1.2 - d / b.w)); }
        return a;
      },
      tegn(cx, s, b, a) {
        cx.fillStyle = s.farge; cx.globalAlpha = .75; cx.beginPath();
        for (let i = 0; i < a.length; i += 3) { const x = b.x1 + a[i], y = b.y1 + a[i + 1]; cx.moveTo(x + a[i + 2], y); cx.arc(x, y, a[i + 2], 0, TAU); }
        cx.fill(); cx.globalAlpha = 1;
      }
    },
    neon: {
      navn: "Glød", str: [6, 70, 20], stab: .45, masker: true, sprer: 3.4,
      bredde: (s, p) => s.str * (.8 + p * .4), steg: w => Math.max(2, w * .28),
      tegn(cx, s, b, r, m) {
        const d = b.w * 3.3;
        m[0].globalAlpha = .19; m[0].drawImage(prikk(s.farge, .12), b.x1 - d / 2, b.y1 - d / 2, d, d); m[0].globalAlpha = 1;
        linje(m[1], b, s.kjerne = s.kjerne || bland(s.farge, "#ffffff", .86), b.w * .42);
      },
      settSammen(cx, s, tegnMaske) { tegnMaske(0); tegnMaske(1); }
    },
    regnbue: {
      navn: "Regnbue", str: [8, 160, 50], stab: .4, egneFarger: true,
      bredde: (s, p) => s.str * (.85 + p * .3), steg: w => Math.max(1.5, w * .08),
      tegn(cx, s, b) { linje(cx, b, `hsl(${(b.fra * .32 + s.fro % 360) % 360} 92% 58%)`, b.w); }
    },
    glitter: {
      navn: "Glitter", str: [14, 150, 54], stab: .3, sprer: 1.2,
      bredde: (s, p) => s.str * (.8 + p * .4), steg: w => Math.max(4, w * .16),
      forbered(s, b) {
        const n = Math.round(7 + b.w * .22), a = [];
        for (let i = 0; i < n; i++) {
          const v = s.rnd() * TAU, d = Math.sqrt(s.rnd()) * b.w * .5;
          a.push([Math.cos(v) * d, Math.sin(v) * d, 1.6 + s.rnd() * 3.4, Math.floor(s.rnd() * 5), s.rnd() < .035 ? 1 : 0, s.rnd() * TAU]);
        }
        return a;
      },
      tegn(cx, s, b, a) {
        const f = s.flak = s.flak || [s.farge, bland(s.farge, "#ffffff", .45), bland(s.farge, "#ffffff", .8), bland(s.farge, "#000000", .22), "#ffffff"];
        // bunnfargen legges under det som alt er drysset
        cx.globalCompositeOperation = "destination-over"; linje(cx, b, s.bunn = s.bunn || bland(s.farge, "#ffffff", .25), b.w * .74); cx.globalCompositeOperation = "source-over";
        for (const [x, y, r, n, stor, v] of a) { cx.fillStyle = f[n]; if (!stor) cx.fillRect(b.x1 + x - r / 2, b.y1 + y - r / 2, r, r); }
        // gnistene tegnes til slutt i hver bit, så de ligger øverst
        cx.fillStyle = "#ffffff";
        for (const [x, y, r, , stor, v] of a) if (stor) gnist(cx, b.x1 + x, b.y1 + y, r * 1.2 + b.w * .11, v);
      }
    },
    visk: {
      navn: "Visk", str: [14, 300, 70], stab: .15, visk: true, egneFarger: true,
      bredde: (s, p) => s.str * (.85 + p * .3), steg: w => Math.max(1.5, w * .1),
      tegn(cx, s, b) {
        if (s.myk) { cx.globalAlpha = .22; cx.drawImage(prikk("#000000", 0), b.x1 - b.w * .65, b.y1 - b.w * .65, b.w * 1.3, b.w * 1.3); cx.globalAlpha = 1; }
        else linje(cx, b, "#000000", b.w);
      }
    },
    stempel: {
      navn: "Stempel", str: [60, 700, 220], stab: 0, stempel: true, sprer: 1.5,
      bredde: (s, p) => s.str, steg: w => w * 1.05,
      forbered: (s, b) => ({ v: b.fra < 1 ? 0 : (s.rnd() - .5) * .7, k: b.fra < 1 ? 1 : .8 + s.rnd() * .3 }),
      tegn(cx, s, b, r) {
        const bilde = STEMPLER.bilde(s.stempel, s.farge);
        if (!bilde) return;
        const d = b.w * r.k;
        cx.save(); cx.translate(b.x1, b.y1); cx.rotate(r.v); cx.drawImage(bilde, -d / 2, -d / 2, d, d); cx.restore();
      }
    }
  };
  Object.entries(P).forEach(([id, p]) => { p.id = id; });

  // ---------- Speiling ----------
  // Matrisene som gjør én strek til flere: 2 = speil, 4 = speil begge veier, 6 og 8 = mandala
  function speil(n, cx, cy) {
    if (!n || n < 2) return [[1, 0, 0, 1, 0, 0]];
    const ut = [], rot = n / 2 < 2 ? 1 : n === 4 ? 2 : n;
    for (let i = 0; i < rot; i++) for (const s of [1, -1]) {
      const v = i / rot * TAU, c = Math.cos(v), d = Math.sin(v);
      // speil om loddrett akse, så drei rundt midten
      const a = c * s, b = d * s, e = -d, f = c;
      ut.push([a, b, e, f, cx - a * cx - e * cy, cy - b * cx - f * cy]);
    }
    return ut;
  }

  // ---------- En strek ----------
  // m er motoren (lerretene), v er valgene. Punktene kommer rått fra pennen og glattes her.
  class Strek {
    constructor(m, v) {
      Object.assign(this, v);
      this.m = m; this.pensel = P[v.pensel];
      this.rnd = terning(v.fro);
      this.mat = speil(v.sym, m.b / 2, m.h / 2);
      this.raa = []; this.fra = 0; this.t = 0;
      this.skitten = null;
      this.w = 0; this.fart = 0;
    }
    // x, y i papirets mål. p: trykk 0–1, t: hvor mye pennen ligger 0–1, dt: millisekunder siden forrige punkt
    legg(x, y, p, t, dt) {
      this.raa.push(Math.round(x * 8), Math.round(y * 8), Math.round(p * 1000), Math.round(t * 1000), Math.min(2000, Math.round(dt)));
      if (!this.sist) {
        this.sist = this.midt = this.pos = { x, y, p, t };
        this.ute = { x, y };
        this.w = this.pensel.bredde(this, this.pensel.spiss ? p * .35 : p, t);
        this.bit(x, y, x, y, p, t);
        return;
      }
      const P0 = this.pensel;
      if (P0.fart && !this.trykk) {
        // Uten trykkfølsom penn: rolig strek blir tykk, rask strek blir tynn
        const f = Math.hypot(x - this.sist.x, y - this.sist.y) / Math.max(4, dt);
        this.fart += (f - this.fart) * .25;
        p = klem(.72 - this.fart * .075, .28, .72);
      }
      const k = 1 - klem(this.stab, 0, .96), s = this.pos;
      const ny = { x: s.x + (x - s.x) * k, y: s.y + (y - s.y) * k, p: s.p + (p - s.p) * .4, t: s.t + (t - s.t) * .3 };
      if (Math.hypot(ny.x - s.x, ny.y - s.y) < .25 && P0.holder) { this.bit(s.x, s.y, s.x, s.y, ny.p, ny.t); this.sist = { x, y, p, t }; return; }
      this.kurve(s, ny);
      this.pos = ny; this.sist = { x, y, p, t };
    }
    // Glatt kurve fra forrige midtpunkt, gjennom q1, til midtpunktet mellom q1 og q2
    kurve(q1, q2) {
      const a = this.midt, b = { x: (q1.x + q2.x) / 2, y: (q1.y + q2.y) / 2, p: (q1.p + q2.p) / 2, t: (q1.t + q2.t) / 2 };
      const l = Math.hypot(q1.x - a.x, q1.y - a.y) + Math.hypot(b.x - q1.x, b.y - q1.y);
      const n = Math.max(1, Math.ceil(l / 3));
      for (let i = 1; i <= n; i++) {
        const u = i / n, v = 1 - u;
        this.gaa(v * v * a.x + 2 * v * u * q1.x + u * u * b.x, v * v * a.y + 2 * v * u * q1.y + u * u * b.y, a.p + (b.p - a.p) * u, a.t + (b.t - a.t) * u);
      }
      this.midt = b;
    }
    gaa(x, y, p, t) {
      const u = this.ute, maal = this.pensel.bredde(this, p, t);
      let d = Math.hypot(x - u.x, y - u.y);
      const steg = this.pensel.steg(this.w);
      while (d >= steg) {
        const k = steg / d, nx = u.x + (x - u.x) * k, ny = u.y + (y - u.y) * k;
        this.w += (maal - this.w) * Math.min(1, steg / 14);
        this.fra += steg;
        this.bit(u.x, u.y, nx, ny, p, t);
        u.x = nx; u.y = ny;
        d = Math.hypot(x - u.x, y - u.y);
      }
    }
    bit(x0, y0, x1, y1, p, t) {
      const P0 = this.pensel, b = { x0, y0, x1, y1, p, t, w: this.w, l: Math.hypot(x1 - x0, y1 - y0), fra: this.fra };
      const r = P0.forbered ? P0.forbered(this, b) : null, m = this.m, k = m.skala;
      const marg = this.w * (P0.sprer || 1) * .55 + 4;
      const cx = P0.visk ? this.maal : m.strek, masker = P0.masker ? m.masker() : null;
      for (const M of this.mat) {
        const alle = masker || [cx], kk = masker ? k / 2 : k;
        for (const c of alle) c.setTransform(M[0] * kk, M[1] * kk, M[2] * kk, M[3] * kk, M[4] * kk, M[5] * kk);
        P0.tegn(cx, this, b, r, masker);
        this.merk(M[0] * x0 + M[2] * y0 + M[4], M[1] * x0 + M[3] * y0 + M[5], marg);
        this.merk(M[0] * x1 + M[2] * y1 + M[4], M[1] * x1 + M[3] * y1 + M[5], marg);
      }
    }
    merk(x, y, r) {
      this.m.merkFliser(x - r, y - r, x + r, y + r);
      const s = this.skitten;
      if (!s) this.skitten = [x - r, y - r, x + r, y + r];
      else { if (x - r < s[0]) s[0] = x - r; if (y - r < s[1]) s[1] = y - r; if (x + r > s[2]) s[2] = x + r; if (y + r > s[3]) s[3] = y + r; }
    }
    // Setter sammen maskene i det området som er endret siden sist
    vis() {
      const s = this.skitten; this.skitten = null;
      if (!s) return;
      if (this.pensel.settSammen) this.settSammen(s);
      this.m.klipp(s, this.pensel.visk);
    }
    settSammen(s) {
      const m = this.m, k = m.skala, cx = m.strek, C = m.masker();
      const x = Math.max(0, Math.floor(s[0] * k / 2) * 2), y = Math.max(0, Math.floor(s[1] * k / 2) * 2);
      const x2 = Math.min(m.pb, Math.ceil(s[2] * k / 2) * 2), y2 = Math.min(m.ph, Math.ceil(s[3] * k / 2) * 2);
      if (x2 <= x || y2 <= y) return;
      cx.setTransform(1, 0, 0, 1, 0, 0);
      cx.save(); cx.beginPath(); cx.rect(x, y, x2 - x, y2 - y); cx.clip(); cx.clearRect(x, y, x2 - x, y2 - y);
      // litt ekstra rundt, så det ikke blir synlige skjøter der masken forstørres
      const ux = Math.max(0, x - 4), uy = Math.max(0, y - 4), ub = Math.min(m.pb, x2 + 4) - ux, uh = Math.min(m.ph, y2 + 4) - uy;
      this.pensel.settSammen(cx, this, n => {
        if (n < 0) { cx.save(); cx.scale(k, k); cx.fillRect(x / k, y / k, (x2 - x) / k, (y2 - y) / k); cx.restore(); }
        else cx.drawImage(C[n].canvas, ux / 2, uy / 2, ub / 2, uh / 2, ux, uy, ub, uh);
      });
      cx.restore();
    }
    slutt() {
      if (!this.sist) return;
      // Ta igjen det glattingen ligger etter, og la pennestreken smalne av
      const a = this.pos, b = this.sist, d = Math.hypot(b.x - a.x, b.y - a.y);
      const n = d > 1 ? 3 : 1;
      for (let i = 1; i <= n; i++) {
        const u = i / n, q = { x: a.x + (b.x - a.x) * u, y: a.y + (b.y - a.y) * u, p: this.pensel.spiss ? a.p * (1 - u * .85) : a.p, t: a.t };
        this.kurve(this.pos, q); this.pos = q;
      }
      this.kurve(this.pos, this.pos);
      this.vis();
    }
  }

  return { P, Strek, terning, rgb, hex, bland, lys, lerret, speil, korn, prikk, linje, gnist, klem };
})();
