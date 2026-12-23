// Fyllbøtta. Finner området rundt der man trykker, tetter små hull i streken og fyller helt inn under kanten av streken.
const FYLL = (() => {
  // Vanlig fylling linje for linje. a: 1 der det er åpent. Gir maske, antall og om den nådde kanten av papiret.
  function flom(a, b, h, sx, sy) {
    const m = new Uint8Array(b * h), st = [sx, sy];
    let n = 0, x0 = sx, x1 = sx, y0 = sy, y1 = sy, kant = false;
    if (!a[sy * b + sx]) return { m, n, kant, x0, x1, y0, y1 };
    while (st.length) {
      const y = st.pop(), x = st.pop(), r = y * b;
      if (m[r + x]) continue;
      let l = x, e = x;
      while (l > 0 && a[r + l - 1] && !m[r + l - 1]) l--;
      while (e < b - 1 && a[r + e + 1] && !m[r + e + 1]) e++;
      for (let i = r + l; i <= r + e; i++) m[i] = 1;
      n += e - l + 1;
      if (l < x0) x0 = l; if (e > x1) x1 = e; if (y < y0) y0 = y; if (y > y1) y1 = y;
      if (l === 0 || e === b - 1 || y === 0 || y === h - 1) kant = true;
      for (const q of [y - 1, y + 1]) {
        if (q < 0 || q >= h) continue;
        const s = q * b; let inne = false;
        for (let i = l; i <= e; i++) { const o = a[s + i] && !m[s + i]; if (o && !inne) st.push(i, q); inne = o; }
      }
    }
    return { m, n, kant, x0, x1, y0, y1 };
  }

  // Avstand til nærmeste strek (3 per rute rett, 4 på skrå), opp til et tak
  function avstand(a, b, h, tak) {
    const d = new Uint8Array(b * h);
    for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < b; x++, i++) {
      if (!a[i]) { d[i] = 0; continue; }
      let v = tak;
      if (x) v = Math.min(v, d[i - 1] + 3);
      if (y) { v = Math.min(v, d[i - b] + 3); if (x) v = Math.min(v, d[i - b - 1] + 4); if (x < b - 1) v = Math.min(v, d[i - b + 1] + 4); }
      d[i] = v;
    }
    for (let y = h - 1, i = b * h - 1; y >= 0; y--) for (let x = b - 1; x >= 0; x--, i--) {
      let v = d[i]; if (!v) continue;
      if (x < b - 1) v = Math.min(v, d[i + 1] + 3);
      if (y < h - 1) { v = Math.min(v, d[i + b] + 3); if (x < b - 1) v = Math.min(v, d[i + b + 1] + 4); if (x) v = Math.min(v, d[i + b - 1] + 4); }
      d[i] = v;
    }
    return d;
  }

  // Leter etter et hull i streken: fyller bare der det er bredt nok, og ser om fargen da holder seg inne.
  // Etterpå vokser fargen nedover mot streken igjen, men ikke ut gjennom hullet.
  function tettet(a, b, h, sx, sy, r0, valg) {
    const hb = Math.ceil(b / 2), hh = Math.ceil(h / 2), a2 = new Uint8Array(hb * hh);
    for (let y = 0; y < hh; y++) for (let x = 0; x < hb; x++) {
      const i = y * 2 * b + x * 2, hoyre = x * 2 + 1 < b, under = y * 2 + 1 < h;
      a2[y * hb + x] = a[i] & (hoyre ? a[i + 1] : 1) & (under ? a[i + b] : 1) & (hoyre && under ? a[i + b + 1] : 1);
    }
    const d = avstand(a2, hb, hh, 120), prov = valg > 1 ? [2, 4, 7, 11, 16, 22] : [2, 4, 7, 11];
    let px = sx >> 1, py = sy >> 1;
    for (const r of prov) {
      const grense = r * 3;
      // Gå bort fra streken til det er plass nok
      for (let n = 0; n < 60 && d[py * hb + px] <= grense; n++) {
        let bx = px, by = py, bd = d[py * hb + px];
        for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const X = px + dx, Y = py + dy; if (X < 0 || Y < 0 || X >= hb || Y >= hh) continue; if (d[Y * hb + X] > bd) { bd = d[Y * hb + X]; bx = X; by = Y; } }
        if (bx === px && by === py) break;
        px = bx; py = by;
      }
      if (d[py * hb + px] <= grense) return null;
      const k = new Uint8Array(hb * hh);
      for (let i = 0; i < k.length; i++) k[i] = d[i] > grense ? 1 : 0;
      const f = flom(k, hb, hh, px, py);
      if (r0.kant) { if (!f.kant) return voks(f, d, hb, hh, r); continue; }
      // Feltet holder seg inne på papiret. Deler et bittelite hull det i to, fylles bare den delen man trykket på.
      const v = voks(f, d, hb, hh, r); let n = 0;
      for (let i = 0; i < v.length; i++) n += v[i];
      return n * 4 < r0.n * .7 ? v : null;
    }
    return null;
  }
  function voks(f, d, b, h, r) {
    const m = f.m; let front = [];
    for (let y = f.y0; y <= f.y1; y++) for (let x = f.x0; x <= f.x1; x++) {
      const i = y * b + x; if (!m[i]) continue;
      if ((x && !m[i - 1]) || (x < b - 1 && !m[i + 1]) || (y && !m[i - b]) || (y < h - 1 && !m[i + b])) front.push(i);
    }
    for (let n = 0; n < r * 4 + 6 && front.length; n++) {
      const ny = [];
      for (const i of front) {
        const x = i % b, v = d[i];
        if (x) prov(i - 1, v, ny); if (x < b - 1) prov(i + 1, v, ny); if (i >= b) prov(i - b, v, ny); if (i < b * (h - 1)) prov(i + b, v, ny);
      }
      front = ny;
    }
    function prov(j, v, ny) { if (!m[j] && d[j] && d[j] <= v) { m[j] = 1; ny.push(j); } }
    return m;
  }

  // Klipper masken til området sitt, med litt luft til kanten rundt
  function klipp(m, b, h, kant) {
    let x0 = b, x1 = -1, y0 = h, y1 = -1;
    for (let y = 0; y < h; y++) {
      const r = y * b; let l = -1, e = -1;
      for (let x = 0; x < b; x++) if (m[r + x]) { l = x; break; }
      if (l < 0) continue;
      for (let x = b - 1; x >= 0; x--) if (m[r + x]) { e = x; break; }
      if (l < x0) x0 = l; if (e > x1) x1 = e; if (y < y0) y0 = y; y1 = y;
    }
    if (x1 < 0) return { antall: 0 };
    x0 = Math.max(0, x0 - 4); y0 = Math.max(0, y0 - 4); x1 = Math.min(b - 1, x1 + 4); y1 = Math.min(h - 1, y1 + 4);
    const B = x1 - x0 + 1, H = y1 - y0 + 1, ut = new Uint8Array(B * H); let n = 0;
    for (let y = 0; y < H; y++) { const s = (y + y0) * b + x0; for (let x = 0; x < B; x++) if (m[s + x]) { ut[y * B + x] = 1; n++; } }
    return { x: x0, y: y0, b: B, h: H, maske: ut, antall: n, kant };
  }

  // d: pikslene slik de ser ut. tol: hvor ulik fargen kan være (0–255). tett: 0 = av, 1 = små hull, 2 = større hull
  function finn(d, b, h, sx, sy, { tol = 40, tett = 1 }) {
    const s = (sy * b + sx) * 4, R = d[s], G = d[s + 1], B = d[s + 2], a = new Uint8Array(b * h), t = tol * tol * 3;
    for (let i = 0, j = 0; i < a.length; i++, j += 4) { const r = d[j] - R, g = d[j + 1] - G, c = d[j + 2] - B; a[i] = r * r + g * g + c * c <= t ? 1 : 0; }
    const f = flom(a, b, h, sx, sy);
    let m = f.m;
    if (tett && f.n > 900) {
      const v = tettet(a, b, h, sx, sy, f, tett);
      if (v) {
        // Fra halv til full størrelse, og helt inn til streken
        const hb = Math.ceil(b / 2), ny = new Uint8Array(b * h);
        for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < b; x++, i++) if (f.m[i] && v[(y >> 1) * hb + (x >> 1)]) ny[i] = 1;
        for (let n = 0; n < 3; n++) {
          const nye = [];
          for (let y = 1; y < h - 1; y++) for (let x = 1, i = y * b + 1; x < b - 1; x++, i++) if (!ny[i] && f.m[i] && (ny[i - 1] || ny[i + 1] || ny[i - b] || ny[i + b])) nye.push(i);
          for (const i of nye) ny[i] = 1;
        }
        m = ny;
      }
    }
    fyllPrikker(m, b, h, f);
    return klipp(m, b, h, "myk");
  }
  // Små hull i fyllet (korn fra blyant og stift) tettes, så barnet slipper hvite prikker
  function fyllPrikker(m, b, h, f) {
    for (let y = Math.max(1, f.y0); y < Math.min(h - 1, f.y1); y++) for (let x = Math.max(1, f.x0), i = y * b + x; x < Math.min(b - 1, f.x1); x++, i++)
      if (!m[i] && m[i - 1] + m[i + 1] + m[i - b] + m[i + b] >= 3) m[i] = 1;
  }

  // Fargeleggingsbilder: bare strekene på tegningen stopper fargen, og hele feltet får farge
  function finnGrense(g, b, h, sx, sy) {
    if (g[sy * b + sx]) { // traff selve streken: finn nærmeste felt
      let funnet = null;
      for (let r = 2; r < 40 && !funnet; r += 2) for (let v = 0; v < 16; v++) {
        const x = Math.round(sx + Math.cos(v * Math.PI / 8) * r), y = Math.round(sy + Math.sin(v * Math.PI / 8) * r);
        if (x >= 0 && y >= 0 && x < b && y < h && !g[y * b + x]) { funnet = [x, y]; break; }
      }
      if (!funnet) return null;
      [sx, sy] = funnet;
    }
    const a = new Uint8Array(b * h);
    for (let i = 0; i < a.length; i++) a[i] = g[i] ? 0 : 1;
    return klipp(flom(a, b, h, sx, sy).m, b, h, "under");
  }

  // Legger fargen i pikslene. Kanten rundt får fargen under streken, så det ikke blir en lys rand.
  function farg(d, m, b, h, [R, G, B], dekk, funn) {
    const legg = (j, a) => { // vanlig «oppå»
      const A = d[j + 3] / 255, ut = a + A * (1 - a);
      d[j] = (R * a + d[j] * A * (1 - a)) / ut; d[j + 1] = (G * a + d[j + 1] * A * (1 - a)) / ut; d[j + 2] = (B * a + d[j + 2] * A * (1 - a)) / ut; d[j + 3] = ut * 255;
    };
    const under = (j, a) => {
      const A = d[j + 3] / 255, ut = A + a * (1 - A); if (A >= 1 || !ut) return;
      d[j] = (d[j] * A + R * a * (1 - A)) / ut; d[j + 1] = (d[j + 1] * A + G * a * (1 - A)) / ut; d[j + 2] = (d[j + 2] * A + B * a * (1 - A)) / ut; d[j + 3] = ut * 255;
    };
    // Ringen rundt masken, i to eller tre runder
    let ring = [], sett = Uint8Array.from(m), runder = funn.kant === "under" ? 4 : 2;
    let forrige = null;
    for (let n = 0; n < runder; n++) {
      const ny = [];
      const prov = i => { if (!sett[i]) { sett[i] = 1; ny.push(i); } };
      const rundt = i => { const x = i % b; if (x) prov(i - 1); if (x < b - 1) prov(i + 1); if (i >= b) prov(i - b); if (i < b * (h - 1)) prov(i + b); };
      if (!forrige) { for (let i = 0; i < m.length; i++) if (m[i]) rundt(i); } else forrige.forEach(rundt);
      ring.push(ny); forrige = ny;
    }
    if (funn.kant !== "under") {
      // Er feltet fylt fra før, har strekkanten gammel farge i seg. Den byttes ut like mye som den gamle fargen synes.
      const i0 = m.indexOf(1) * 4, gR = d[i0], gG = d[i0 + 1], gB = d[i0 + 2], gA = d[i0 + 3];
      const ulik = j => Math.abs(d[j] - gR) + Math.abs(d[j + 1] - gG) + Math.abs(d[j + 2] - gB);
      ring.forEach(r => {
        const nye = [];
        for (const i of r) {
          const j = i * 4;
          if (gA < 250 || d[j + 3] < 250) { under(j, dekk); continue; }
          let L = ulik(j);
          for (let dy = -3; dy <= 3; dy++) for (let dx = -3; dx <= 3; dx++) { const q = i + dy * b + dx; if (q >= 0 && q < m.length && d[q * 4 + 3] > 250) L = Math.max(L, ulik(q * 4)); }
          const igjen = (L ? 1 - ulik(j) / L : 0) * dekk;
          if (igjen > .02) nye.push(j, d[j] + (R - gR) * igjen, d[j + 1] + (G - gG) * igjen, d[j + 2] + (B - gB) * igjen);
        }
        for (let q = 0; q < nye.length; q += 4) { d[nye[q]] = nye[q + 1]; d[nye[q] + 1] = nye[q + 2]; d[nye[q] + 2] = nye[q + 3]; }
      });
    } else ring.forEach(r => r.forEach(i => legg(i * 4, dekk)));
    for (let i = 0; i < m.length; i++) if (m[i]) legg(i * 4, dekk);
  }

  return { finn, finnGrense, farg, flom };
})();
