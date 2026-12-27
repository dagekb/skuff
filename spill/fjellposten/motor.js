// Fjellposten: fysikken. Virker på siden og i Node.
//
// Alt regnes i faste steg på 2 ms, med bare + - * / og kvadratrot, som gir nøyaktig samme svar i alle nettlesere. Da er en tur
// helt gitt av knappene som ble trykket, og når. Derfor kan rekorder, maskinens turer og lenker til venner lagres som en kort tekst.
// ENDRES fysikken eller en bane, blir gamle turer feil: øk VERSJON, og kjør lag/bot.js på nytt.
//
// Mål er meter, y peker nedover. Knappene er bit: 1 gass, 2 brems, 4 len bakover mot venstre, 8 len mot høyre, 16 snu.
(function (rot) {
'use strict';
const VERSJON = 2, DT = .002, DEL = 5;           // fem steg i hvert tikk, og ett tikk er et hundredels sekund
const G = 9.2, M = 3, I = 1.7, HM = .35, HI = .06, R = .42;
const AX = .88, AY = .62, KX = 620, CX = 15, KY = 185, CY = 9, SLAG = .28, KS = 2400;
const MOTOR = 9, TOPP = 37, BREMS = [40, 5.5];  // bakhjulet biter hardt, forhjulet mildere, så man ikke går rundt
// Å lene seg er et kort vipp: farten på dreiningen kommer med en gang, og det meste tas ut igjen etter VIPPTID tikk. Holdes knappen,
// kommer det et nytt vipp hvert VIPPIGJEN. tikk. Et vipp den andre veien kan komme før, så man kan rette opp.
const VIPP = 4.4, VIPPUT = 2.9, VIPPTID = 20, VIPPIGJEN = 36, VIPPMOT = 12, VIPPTOPP = 8.5;
const HODE = [-.1, -.9, .25], BREV = .45, MAAL = .75, PIGG = .32;
const GREP = { jord: 2, is: .05 };
const TYNGDE = { ned: [0, 1], opp: [0, -1], venstre: [-1, 0], hoyre: [1, 0] }; // noen brev snur tyngden

/* ---------- banene: baner av rette linjer og kurver blir til korte linjestykker ---------- */
function flat(sti) {
  const t = sti.match(/[a-zA-Z]|-?(?:\d+\.?\d*|\.\d+)/g), ut = []; let i = 0, x = 0, y = 0, k = '';
  const tall = () => +t[i++], pkt = (a, b) => { x = a; y = b; ut.push([a, b]); };
  while (i < t.length) {
    if (/[a-zA-Z]/.test(t[i])) k = t[i++]; const r = k === k.toLowerCase(), ox = r ? x : 0, oy = r ? y : 0, K = k.toUpperCase();
    if (K === 'M' || K === 'L') { const a = tall() + ox, b = tall() + oy; pkt(a, b); } else if (K === 'H') pkt(tall() + ox, y); else if (K === 'V') pkt(x, tall() + oy);
    else if (K === 'C') {
      const x0 = x, y0 = y, p = []; for (let j = 0; j < 3; j++) p.push([tall() + ox, tall() + oy]);
      const l = Math.abs(p[2][0] - x0) + Math.abs(p[2][1] - y0), n = Math.max(6, Math.min(40, Math.ceil(l / .45)));
      for (let j = 1; j <= n; j++) { const u = j / n, v = 1 - u, a = v * v * v, b = 3 * v * v * u, c = 3 * v * u * u, d = u * u * u; pkt(a * x0 + b * p[0][0] + c * p[1][0] + d * p[2][0], a * y0 + b * p[0][1] + c * p[1][1] + d * p[2][1]); }
    } else throw Error('ukjent ' + k);
  }
  return ut;
}
const RUTE = 2;
class Bane {
  constructor(b) {
    this.b = b; const jord = (b.jord ? [b.jord] : []).map(s => { const p = flat(s), x = p.map(q => q[0]), n = b.bunn || 16; return [...p, [Math.max(...x), n], [Math.min(...x), n]]; });
    this.hul = (b.hul || []).map(flat); this.flater = [...this.hul, ...jord, ...(b.stein || []).map(flat)]; this.is = b.is || []; this.linjer = [];
    for (const f of this.flater) for (let i = 0; i < f.length; i++) { const p = f[i], q = f[(i + 1) % f.length], dx = q[0] - p[0], dy = q[1] - p[1], l = Math.sqrt(dx * dx + dy * dy); if (l < 1e-9) continue; const mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2; this.linjer.push({ x: p[0], y: p[1], dx: dx / l, dy: dy / l, l, is: this.is.some(r => mx >= r[0] && mx <= r[2] && my >= r[1] && my <= r[3]) }); }
    // Soppene er en liten bue man spretter på: [x, y] er foten
    this.sopper = b.sopp || [];
    const xs = this.flater.flat().map(p => p[0]), ys = this.flater.flat().map(p => p[1]); this.x0 = Math.min(...xs) - 4; this.x1 = Math.max(...xs) + 4; this.y0 = Math.min(...ys) - 30; this.y1 = Math.max(...ys);
    this.nx = Math.ceil((this.x1 - this.x0) / RUTE); this.ruter = new Map();
    this.linjer.forEach((s, k) => { const ex = s.x + s.dx * s.l, ey = s.y + s.dy * s.l, a = Math.floor((Math.min(s.x, ex) - .5 - this.x0) / RUTE), b = Math.floor((Math.max(s.x, ex) + .5 - this.x0) / RUTE), c = Math.floor((Math.min(s.y, ey) - .5 - this.y0) / RUTE), d = Math.floor((Math.max(s.y, ey) + .5 - this.y0) / RUTE); for (let v = c; v <= d; v++) for (let u = a; u <= b; u++) { const n = v * this.nx + u; if (!this.ruter.has(n)) this.ruter.set(n, []); this.ruter.get(n).push(s); } });
  }
  naer(x, y) { return this.ruter.get(Math.floor((y - this.y0) / RUTE) * this.nx + Math.floor((x - this.x0) / RUTE)) || TOM; }
}
const TOM = [];

/* ---------- én tur ---------- */
class Tur {
  constructor(bane) {
    this.bane = bane; const [x, y, d] = bane.b.start;
    // ramma: sted, fart, retning som (cosinus, sinus), dreiefart. Hjulene: sted, fart, dreiefart, vinkel (bare til tegning)
    this.x = x; this.y = y - R - AY; this.vx = this.vy = 0; this.c = 1; this.s = 0; this.w = 0; this.vei = d || 1;
    this.hjul = [-1, 1].map(k => ({ x: x + k * AX, y: y - R, vx: 0, vy: 0, w: 0, v: 0, bakke: 0 }));
    this.g = TYNGDE.ned; this.vipp = 0; this.vippet = -100; this.tikk = 0; this.brev = bane.b.brev.map(() => false); this.igjen = this.brev.length; this.ferdig = false; this.krasj = ''; this.forrige = 0; this.snudd = -100; this.sprett = -100; this.hendt = null;
  }
  kopi() { const t = Object.create(Tur.prototype); Object.assign(t, this); t.hjul = [{ ...this.hjul[0] }, { ...this.hjul[1] }]; t.brev = [...this.brev]; return t; }
  hode() { const hx = HODE[0] * this.vei; return [this.x + this.c * hx - this.s * HODE[1], this.y + this.s * hx + this.c * HODE[1]]; }
  tikkFrem(k) { // ett hundredels sekund med knappene k. hendt: det som skjedde, til lyd og tegning
    this.hendt = null; if (this.ferdig || this.krasj) return;
    if (k & 16 && !(this.forrige & 16)) { this.vei = -this.vei; this.snudd = this.tikk; this.hendt = 'snu'; } this.forrige = k;
    this.len(k); for (let i = 0; i < DEL && !this.krasj; i++) this.steg(k); this.tikk++; if (this.krasj) { this.hendt = 'krasj'; return; }
    const H = this.hode(), b = this.bane.b, treff = (x, y, r) => { for (const h of this.hjul) { const dx = h.x - x, dy = h.y - y, q = R + r; if (dx * dx + dy * dy < q * q) return true; } const dx = H[0] - x, dy = H[1] - y, q = HODE[2] + r; return dx * dx + dy * dy < q * q; };
    for (let i = 0; i < b.brev.length; i++) if (!this.brev[i] && treff(b.brev[i][0], b.brev[i][1], BREV)) { this.brev[i] = true; this.igjen--; this.hendt = 'brev'; if (b.brev[i][2]) this.g = TYNGDE[b.brev[i][2]]; }
    if (b.pigg) for (const p of b.pigg) if (treff(p[0], p[1], PIGG)) { this.krasj = 'pigg'; this.hendt = 'krasj'; return; }
    if (this.y > this.bane.y1 + 3) { this.krasj = 'fall'; this.hendt = 'krasj'; return; }
    if (!this.igjen && treff(b.maal[0], b.maal[1], MAAL)) { this.ferdig = true; this.hendt = 'ferdig'; }
  }
  len(k) {
    const d = (k & 8 ? 1 : 0) - (k & 4 ? 1 : 0), siden = this.tikk - this.vippet;
    if (this.vipp && (siden >= VIPPTID || d === -this.vipp && siden >= VIPPMOT)) { const w = this.w * this.vipp; if (w > 0) this.w -= this.vipp * (w < VIPPUT ? w : VIPPUT); this.vipp = 0; }
    if (d && !this.vipp && (siden >= VIPPIGJEN || d !== this.vippvei)) { const w = this.w * d + VIPP; this.w = d * (w > VIPPTOPP ? this.w * d > VIPPTOPP ? this.w * d : VIPPTOPP : w); this.vipp = this.vippvei = d; this.vippet = this.tikk; }
  }
  steg(k) {
    const { c, s, bane } = this, bak = this.vei > 0 ? 0 : 1; const Gx = this.g[0] * G, Gy = this.g[1] * G; let fx = Gx * M, fy = Gy * M, tq = 0;
    if (bane.b.vind) for (const v of bane.b.vind) { const inne = (x, y) => x > v[0] && x < v[2] && y > v[1] && y < v[3]; if (inne(this.x, this.y)) { fx += v[4] * M; fy += v[5] * M; } for (const h of this.hjul) if (inne(h.x, h.y)) { h.vx += v[4] * DT; h.vy += v[5] * DT; } }
    for (let i = 0; i < 2; i++) { // fjæringen holder hjulene på plass, og dytter like hardt tilbake på ramma
      const h = this.hjul[i], dx = h.x - this.x, dy = h.y - this.y, rx = h.vx - this.vx + this.w * dy, ry = h.vy - this.vy - this.w * dx;
      const ex = c * dx + s * dy - (i ? AX : -AX), ey = -s * dx + c * dy - AY, ux = c * rx + s * ry, uy = -s * rx + c * ry;
      let lx = -KX * ex - CX * ux, ly = -KY * ey - CY * uy; if (ey < -SLAG) ly -= KS * (ey + SLAG); else if (ey > SLAG) ly -= KS * (ey - SLAG);
      const gx = c * lx - s * ly, gy = s * lx + c * ly; h.vx += (gx / HM + Gx) * DT; h.vy += (gy / HM + Gy) * DT; fx -= gx; fy -= gy; tq -= dx * gy - dy * gx;
      if (k & 2) { let m = (h.w - this.w) * HI / DT * .5; const maks = BREMS[i === bak ? 0 : 1]; if (m > maks) m = maks; else if (m < -maks) m = -maks; h.w -= m / HI * DT; tq += m; }
    }
    if (k & 1 && !(k & 2)) { const h = this.hjul[bak], m = MOTOR * this.vei; if (h.w * this.vei < TOPP) { h.w += m / HI * DT; tq -= m; } }
    this.vx += fx / M * DT; this.vy += fy / M * DT; this.w += tq / I * DT; this.w -= this.w * .5 * DT;
    this.x += this.vx * DT; this.y += this.vy * DT; const a = this.w * DT, nc = c - s * a, ns = s + c * a, l = Math.sqrt(nc * nc + ns * ns); this.c = nc / l; this.s = ns / l;
    for (const h of this.hjul) { h.x += h.vx * DT; h.y += h.vy * DT; h.v += h.w * DT; h.bakke = 0; for (const q of bane.naer(h.x, h.y)) this.stot(h, q); if (bane.sopper.length) this.sopp(h); }
    const [hx, hy] = this.hode(); for (const q of bane.naer(hx, hy)) { let u = (hx - q.x) * q.dx + (hy - q.y) * q.dy; u = u < 0 ? 0 : u > q.l ? q.l : u; const dx = hx - q.x - q.dx * u, dy = hy - q.y - q.dy * u; if (dx * dx + dy * dy < HODE[2] * HODE[2]) { this.krasj = 'hode'; return; } }
  }
  stot(h, q) {
    let u = (h.x - q.x) * q.dx + (h.y - q.y) * q.dy; u = u < 0 ? 0 : u > q.l ? q.l : u; const dx = h.x - q.x - q.dx * u, dy = h.y - q.y - q.dy * u, d2 = dx * dx + dy * dy; if (d2 >= R * R || d2 < 1e-12) return;
    const d = Math.sqrt(d2), nx = dx / d, ny = dy / d; h.x += nx * (R - d); h.y += ny * (R - d); h.bakke = q.is ? 2 : 1;
    const vn = h.vx * nx + h.vy * ny; if (vn >= 0) return; const jn = -vn * HM * 1.08; h.vx += jn / HM * nx; h.vy += jn / HM * ny;
    const tx = -ny, ty = nx, vt = h.vx * tx + h.vy * ty - h.w * R; let jt = -vt / (1 / HM + R * R / HI); const maks = jn * (q.is ? GREP.is : GREP.jord); if (jt > maks) jt = maks; else if (jt < -maks) jt = -maks;
    h.vx += jt / HM * tx; h.vy += jt / HM * ty; h.w -= R * jt / HI;
  }
  sopp(h) { // hele mopeden får farten med seg, men bare én gang per sprett
    if (this.tikk - this.sprett < 30) return;
    for (const p of this.bane.sopper) { const dx = h.x - p[0], dy = h.y - (p[1] - .1), q = .75 + R; if (dx * dx + dy * dy >= q * q || dy > 0) continue; const vy = Math.min(h.vy, this.vy); if (h.vy < -4) continue; const ny = -(p[2] || 11), nx = p[3] || 0; this.vx += nx; this.vy = ny; for (const j of this.hjul) { j.vy = ny; j.vx += nx; } this.w *= .3; this.sprett = this.tikk; this.sprettet = p; return; }
  }
}

/* ---------- turer som tekst: hvor lenge hver knappekombinasjon ble holdt ---------- */
const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
function pakk(knapper) { // [k, k, …], én per tikk → to tegn knapper/lengde, flere ved behov
  let ut = '', i = 0; while (i < knapper.length) { const k = knapper[i]; let n = 1; while (i + n < knapper.length && knapper[i + n] === k && n < 1024) n++; const m = n - 1; ut += ABC[k & 31 | (m > 31 ? 32 : 0)] + (m > 31 ? ABC[m >> 5] + ABC[m & 31] : ABC[m]); i += n; } return ut;
}
function pakkUt(t) { const ut = []; for (let i = 0; i < t.length;) { const a = ABC.indexOf(t[i++]), b = ABC.indexOf(t[i++]); if (a < 0 || b < 0) return null; let n = b; if (a & 32) { const d = ABC.indexOf(t[i++]); if (d < 0) return null; n = b << 5 | d; } for (let j = 0; j <= n; j++) ut.push(a & 31); if (ut.length > 60000) return null; } return ut; }
function kjor(bane, knapper) { const t = new Tur(bane); for (const k of knapper) { t.tikkFrem(k); if (t.ferdig || t.krasj) break; } return t; }

const Motor = { VERSJON, G, TYNGDE, R, AX, AY, HODE, BREV, MAAL, PIGG, Bane, Tur, flat, pakk, pakkUt, kjor };
if (typeof module !== 'undefined' && module.exports) module.exports = Motor; else rot.Motor = Motor;
})(typeof self !== 'undefined' ? self : globalThis);
