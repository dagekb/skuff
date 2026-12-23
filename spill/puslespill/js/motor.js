/* Puslemotoren: brikker med tapper, bord som kan flyttes og zoomes, skuff med løse brikker, og brikker som smetter sammen.
     PUSLE.nett(forhold, antall)  -> { c, r }  antall kolonner og rader som ligger nærmest antallet, med omtrent kvadratiske brikker
     PUSLE.start({ lerret, bilde, c, r, fro, snudd, svak, tilstand, ved })  -> spillet
   ved: { endret(), lagt(antall, totalt), klikk(slag), si(tekst), ferdig() }. Spillet: hint() kanter() bland() rydd() zoom(f) tilpass() svak(p) tilstand() slipp().

   Verden måles i bildets egne punkter (B x H). En brikke har fasiten sin i bildet. En gruppe er brikker som henger sammen, med plass
   (x, y) og dreining r (0 til 3 kvarte omdreininger): punkt i verden = R(r) * punkt i bildet + (x, y). Da ligger alt riktig når x = y = r = 0. */
const PUSLE = (() => {
  const MARG = .31, SIDE = 4096;   // luft rundt brikken til tappene (andel av brikken), og største side på et ark med ferdige brikker
  const kl = (v, a, b) => Math.max(a, Math.min(b, v)), snu = (x, y, r) => r === 0 ? [x, y] : r === 1 ? [-y, x] : r === 2 ? [-x, -y] : [y, -x];
  function terning(fro) { let a = fro >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

  function nett(forhold, antall) {
    let best = null;
    for (let r = 1; r <= 60; r++) for (const c of [Math.floor(r * forhold), Math.ceil(r * forhold)]) { if (c < 1 || c * r < 2) continue;
      const p = Math.abs(Math.log(c * r / antall)) * 2 + Math.abs(Math.log(forhold * r / c)); if (!best || p < best.p) best = { c, r, p }; }
    return { c: best.c, r: best.r };
  }

  // Én side mellom to brikker: ti punkter langs (u) og på tvers (v) av siden, med tilfeldig tapp
  function sider(c, r, fro) {
    const T = terning(fro), j = .035, t = .1, u = () => (T() * 2 - 1) * j; let b = u(), flip = T() < .5;
    const en = () => { const gml = flip; flip = T() < .5; const a = flip === gml ? -b : b; b = u(); const cc = u(), d = u(), e = u(), f = flip ? -1 : 1;
      return [[0, 0], [.2, a], [.5 + b + d, -t + cc], [.5 - t + b, t + cc], [.5 - 2 * t + b - d, 3 * t + cc], [.5 + 2 * t + b - d, 3 * t + cc], [.5 + t + b, t + cc], [.5 + b + d, -t + cc], [.8, e], [1, 0]].map(([x, y]) => [x, y * f]); };
    const v = [], l = []; for (let y = 0; y < r - 1; y++) for (let x = 0; x < c; x++) v[y * c + x] = en(); for (let x = 0; x < c - 1; x++) for (let y = 0; y < r; y++) l[y * c + x] = en();
    return { v, l };   // v: vannrett side under brikken, l: loddrett side til høyre for brikken
  }

  function start(o) {
    const cv = o.lerret, cx = cv.getContext("2d"), B = o.bilde.width, H = o.bilde.height, { c, r } = o, N = c * r, bw = B / c, bh = H / r, bm = (bw + bh) / 2, M = Math.round(MARG * Math.max(bw, bh)), ved = Object.assign({ endret() {}, lagt() {}, klikk() {}, si() {}, ferdig() {} }, o.ved), T = terning((o.fro || 1) + 77);
    let slutt = false, svak = o.svak || 0, bareKant = false, ferdig = false, trengerTegning = true, raf = 0, dpr = 1, VB = 0, VH = 0;

    // ---------- Brikkene ----------
    const S = sider(c, r, o.fro || 1), rad = i => Math.floor(i / c), kol = i => i % c, kant = i => rad(i) === 0 || kol(i) === 0 || rad(i) === r - 1 || kol(i) === c - 1;
    function form(i) {   // Path2D i bildets punkter
      const p = new Path2D(), x = kol(i) * bw, y = rad(i) * bh, vann = (s, X, Y, bak) => { const q = s.map(([u, v]) => [X + u * bw, Y + v * bm]); if (bak) q.reverse(); for (let k = 1; k < 10; k += 3) p.bezierCurveTo(q[k][0], q[k][1], q[k + 1][0], q[k + 1][1], q[k + 2][0], q[k + 2][1]); }, lodd = (s, X, Y, bak) => { const q = s.map(([u, v]) => [X + v * bm, Y + u * bh]); if (bak) q.reverse(); for (let k = 1; k < 10; k += 3) p.bezierCurveTo(q[k][0], q[k][1], q[k + 1][0], q[k + 1][1], q[k + 2][0], q[k + 2][1]); };
      p.moveTo(x, y);
      rad(i) ? vann(S.v[i - c], x, y) : p.lineTo(x + bw, y); kol(i) < c - 1 ? lodd(S.l[i], x + bw, y) : p.lineTo(x + bw, y + bh);
      rad(i) < r - 1 ? vann(S.v[i], x, y + bh, 1) : p.lineTo(x, y + bh); kol(i) ? lodd(S.l[i - 1], x, y, 1) : p.lineTo(x, y); p.closePath(); return p;
    }
    const former = Array.from({ length: N }, (_, i) => form(i)), sb = Math.ceil(bw + 2 * M), sh = Math.ceil(bh + 2 * M), prRad = Math.max(1, Math.floor(SIDE / (sb + 2))), prKol = Math.max(1, Math.floor(SIDE / (sh + 2))), ark = [];
    const strek = Math.max(1.1, Math.min(bm * .03, 5));
    for (let i = 0; i < N; i++) {
      const a = Math.floor(i / (prRad * prKol)), k = i % (prRad * prKol); if (!ark[a]) { const e = document.createElement("canvas"), n = Math.min(prRad * prKol, N - a * prRad * prKol); e.width = Math.min(n, prRad) * (sb + 2); e.height = Math.ceil(n / prRad) * (sh + 2); ark[a] = e; ark[a].x = e.getContext("2d"); }
      const x = ark[a].x, ox = k % prRad * (sb + 2) + 1, oy = Math.floor(k / prRad) * (sh + 2) + 1; tegnBrikke(x, i, ox - kol(i) * bw + M, oy - rad(i) * bh + M);
    }
    function tegnBrikke(x, i, dx, dy) {
      x.save(); x.translate(dx, dy); x.save(); x.clip(former[i]);
      x.drawImage(o.bilde, 0, 0);
      x.lineJoin = "round"; x.lineWidth = strek * 1.6; x.save(); x.translate(strek * .55, strek * .55); x.strokeStyle = "rgba(255,255,255,.5)"; x.stroke(former[i]); x.restore(); x.save(); x.translate(-strek * .55, -strek * .55); x.strokeStyle = "rgba(0,0,0,.34)"; x.stroke(former[i]); x.restore();
      x.restore(); x.lineWidth = Math.max(.7, strek * .35); x.strokeStyle = "rgba(0,0,0,.42)"; x.stroke(former[i]); x.restore();
    }
    const flis = i => { const a = Math.floor(i / (prRad * prKol)), k = i % (prRad * prKol); return [ark[a], k % prRad * (sb + 2) + 1, Math.floor(k / prRad) * (sh + 2) + 1]; };
    const lagtArk = document.createElement("canvas"); lagtArk.width = B; lagtArk.height = H; const lx = lagtArk.getContext("2d");   // alt som ligger på riktig plass

    // ---------- Tilstanden ----------
    let grupper = [], skuff = [], laast = new Set(); const drei = new Array(N).fill(0), hvor = new Array(N).fill(null);   // hvor[i]: gruppen på bordet, ellers null
    const nyGruppe = (b, x, y, rr) => { const g = { b, x, y, r: rr }; b.forEach(i => { hvor[i] = g; }); grupper.push(g); return g; };
    const laas = b => b.forEach(i => { laast.add(i); hvor[i] = null; const [a, X, Y] = flis(i); lx.drawImage(a, X, Y, sb, sh, kol(i) * bw - M, rad(i) * bh - M, sb, sh); });
    if (o.tilstand) { const t = o.tilstand, sett = new Set(), ny = i => Number.isInteger(i) && i >= 0 && i < N && !sett.has(i) && sett.add(i); laas((t.laast || []).filter(ny)); (t.g || []).forEach(([x, y, rr, b]) => { b = (b || []).filter(ny); if (b.length) nyGruppe(b, x * B, y * B, (rr | 0) & 3); }); (t.skuff || []).forEach(([i, rr]) => { if (ny(i)) { skuff.push(i); drei[i] = (rr | 0) & 3; } }); for (let i = 0; i < N; i++) if (!sett.has(i)) skuff.push(i); }
    else { skuff = Array.from({ length: N }, (_, i) => i); for (let i = N - 1; i > 0; i--) { const j = Math.floor(T() * (i + 1)); [skuff[i], skuff[j]] = [skuff[j], skuff[i]]; } if (o.snudd) skuff.forEach(i => { drei[i] = Math.floor(T() * 4); }); }
    const rundt = v => Math.round(v * 1e4) / 1e4, tilstand = () => ({ laast: [...laast], g: grupper.map(g => [rundt(g.x / B), rundt(g.y / B), g.r, g.b]), skuff: skuff.map(i => [i, drei[i]]) });
    const synlig = () => bareKant && skuff.some(kant) ? skuff.filter(kant) : skuff;

    // ---------- Flatene: bordet med rammen, og skuffen nederst eller til høyre ----------
    let bord = { x: 0, y: 0, b: 1, h: 1 }, sk = { x: 0, y: 0, b: 1, h: 1, ned: true, s: 80, k: 1, ut: 0, rull: false }, V = { z: 1, x: 0, y: 0 }, zMin = 1, zPass = 1;
    function maal(behold) {
      const rk = cv.getBoundingClientRect(), gB = VB; VB = Math.max(50, rk.width); VH = Math.max(50, rk.height); dpr = Math.min(3, window.devicePixelRatio || 1); cv.width = Math.round(VB * dpr); cv.height = Math.round(VH * dpr);
      const ned = VB < VH * 1.08, f = B / H; let tykk;
      if (ned) { const trengs = Math.min(VH * .62, (VB - 20) / f + 60); tykk = kl(VH - trengs, Math.min(130, VH * .3), VH * .44); bord = { x: 0, y: 0, b: VB, h: VH - tykk }; Object.assign(sk, { x: 0, y: VH - tykk, b: VB, h: tykk, ned }); }
      else { const trengs = Math.min(VB * .8, (VH - 20) * f + 60); tykk = kl(VB - trengs, Math.min(150, VB * .24), VB * .34); bord = { x: 0, y: 0, b: VB - tykk, h: VH }; Object.assign(sk, { x: VB - tykk, y: 0, b: tykk, h: VH, ned }); }
      const gz = V.z / zPass; zPass = Math.min((bord.b - 22) / B, (bord.h - 22) / H); zMin = zPass * .62;
      if (behold && gB) { V.z = zPass * gz; } else V.z = zPass; tilpassPlass(!behold || Math.abs(gz - 1) < .02); fordel(); merk();
    }
    function tilpassPlass(midt) { if (midt) { V.x = bord.x + (bord.b - B * V.z) / 2; V.y = bord.y + (bord.h - H * V.z) / 2; } const lx2 = B * .6 * V.z, ly = H * .6 * V.z; V.x = kl(V.x, bord.x + bord.b - B * V.z - Math.max(lx2, (bord.b - B * V.z) / 2), bord.x + Math.max(lx2, (bord.b - B * V.z) / 2)); V.y = kl(V.y, bord.y + bord.h - H * V.z - Math.max(ly, (bord.h - H * V.z) / 2), bord.y + Math.max(ly, (bord.h - H * V.z) / 2)); }
    function fordel() {   // størrelsen på plassene i skuffen: alle synlige på én gang når det går, ellers rulling
      const n = Math.max(1, synlig().length), lang = (sk.ned ? sk.b : sk.h) - 12, tverr = (sk.ned ? sk.h : sk.b) - 14, onske = kl(Math.max(bw, bh) * zPass * 1.5, 62, 210); let best = 0, bk = 1;
      for (let k = 1; k <= n; k++) { const s = Math.min(tverr / k, lang / Math.ceil(n / k)); if (s > best) { best = s; bk = k; } }
      if (best >= Math.min(onske, 74)) { sk.k = bk; sk.s = Math.min(best, onske); sk.rull = false; sk.ut = 0; } else { const s = kl(onske, 62, 116); sk.k = Math.max(1, Math.floor(tverr / s)); sk.s = Math.min(s, tverr / sk.k); sk.rull = true; }
      const maks = Math.max(0, Math.ceil(n / sk.k) * sk.s - lang); sk.maks = maks; sk.ut = kl(sk.ut, 0, maks); if (!maks) sk.rull = false;
    }
    function plass(n) {   // midten av plass nummer n i skuffen, på skjermen
      const l = synlig().length, lin = Math.ceil(l / sk.k), a = Math.floor(n / sk.k), t = n % sk.k, lang = sk.ned ? sk.b : sk.h, tverr = sk.ned ? sk.h : sk.b, fra = sk.rull || sk.maks ? 6 - sk.ut : (lang - lin * sk.s) / 2, u = fra + (a + .5) * sk.s, v = (tverr - sk.k * sk.s) / 2 + (t + .5) * sk.s + 2;
      return sk.ned ? [sk.x + u, sk.y + v] : [sk.x + v, sk.y + u];
    }
    const skala = () => sk.s / 1.5 / Math.max(bw, bh);
    const tilVerden = (x, y) => [(x - V.x) / V.z, (y - V.y) / V.z], iSkuff = (x, y) => x >= sk.x && y >= sk.y, midt = i => [(kol(i) + .5) * bw, (rad(i) + .5) * bh];

    // ---------- Tegning ----------
    // merk(true): bare brikkene som dras, har flyttet seg. Da gjenbrukes resten av bildet (bak).
    const bak = document.createElement("canvas"); let bakOk = false;
    const merk = bareDratt => { if (bareDratt !== true) bakOk = false; trengerTegning = true; if (!raf && !slutt) raf = requestAnimationFrame(tegn); };
    let blink = [], flyr = [], ferdigTid = 0, farge = {}; const lesFarger = () => { const s = getComputedStyle(cv), f = (n, d) => s.getPropertyValue(n).trim() || d; farge = { bord: f("--bord", "#2f5d62"), bord2: f("--bord2", "#28525a"), ramme: f("--ramme", "#24484e"), kant: f("--rammekant", "#e9d8a6"), skuff: f("--skuff", "#b98a55"), skuff2: f("--skuff2", "#8d6437"), lys: f("--lys", "#ffd23f") }; };
    function brikke(x, i, mx, my, s, v) { const [a, X, Y] = flis(i); x.save(); x.translate(mx, my); if (v) x.rotate(v * Math.PI / 2); x.drawImage(a, X, Y, sb, sh, -sb / 2 * s, -sh / 2 * s, sb * s, sh * s); x.restore(); }   // fritt på skjermen, midten i (mx, my)
    function gruppe(g, naa) {
      let vink = g.r, x = g.x, y = g.y; const loft = g.loft || 0;
      cx.save(); cx.translate(V.x, V.y - loft); cx.scale(V.z, V.z);
      if (g.vri) { const k = Math.min(1, (naa - g.vri.t) / 150), v = -(1 - k) * Math.PI / 2; if (k >= 1) g.vri = null; else merk(); cx.translate(g.vri.x, g.vri.y); cx.rotate(v); cx.translate(-g.vri.x, -g.vri.y); }
      cx.translate(x, y); if (vink) cx.rotate(vink * Math.PI / 2);
      const en = () => g.b.forEach(i => { const [a, X, Y] = flis(i); cx.drawImage(a, X, Y, sb, sh, kol(i) * bw - M, rad(i) * bh - M, sb, sh); });
      if (g.drar && g.b.length < 80) { cx.save(); cx.shadowColor = "rgba(0,0,0,.5)"; cx.shadowBlur = 14 * dpr; cx.shadowOffsetX = 5 * dpr; cx.shadowOffsetY = 9 * dpr; en(); cx.restore(); } en(); cx.restore();
    }
    function tegn(naa) {
      raf = 0; trengerTegning = false; if (slutt) return; naa = naa || performance.now(); rulleGli(naa); kantPan();
      const drar = grupper.filter(g => g.drar);
      if (trengerTegning) bakOk = false;
      if (bakOk && drar.length) { cx.setTransform(1, 0, 0, 1, 0, 0); cx.drawImage(bak, 0, 0); cx.setTransform(dpr, 0, 0, dpr, 0, 0); } else { tegnAlt(naa); if (drar.length && !trengerTegning && !flyr.length) { if (bak.width !== cv.width || bak.height !== cv.height) { bak.width = cv.width; bak.height = cv.height; } bak.getContext("2d").drawImage(cv, 0, 0); bakOk = true; } }
      drar.forEach(g => { if (g.loftMaal && g.loft < g.loftMaal) { g.loft = Math.min(g.loftMaal, g.loft + 7); merk(true); } gruppe(g, naa); });
      flyr = flyr.filter(f => { const k = Math.min(1, (naa - f.t) / f.varer), e = 1 - Math.pow(1 - k, 3); brikke(cx, f.i, f.fra[0] + (f.til()[0] - f.fra[0]) * e, f.fra[1] + (f.til()[1] - f.fra[1]) * e, f.s0 + (V.z - f.s0) * e, f.r * (1 - e)); if (k >= 1) { f.da(); merk(); return false; } merk(); return true; });
      if (trengerTegning && !raf) raf = requestAnimationFrame(tegn);
    }
    function tegnAlt(naa) {
      cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.imageSmoothingQuality = "high"; cx.fillStyle = farge.bord; cx.fillRect(0, 0, VB, VH);
      cx.save(); cx.beginPath(); cx.rect(bord.x, bord.y, bord.b, bord.h); cx.clip();
      { cx.strokeStyle = farge.bord2; cx.lineWidth = 10; cx.beginPath(); for (let i = -VH; i < VB; i += 44) { cx.moveTo(i, VH); cx.lineTo(i + VH, 0); } cx.stroke(); }
      cx.save(); cx.translate(V.x, V.y); cx.scale(V.z, V.z); const k = 5 / V.z;
      cx.fillStyle = farge.kant; cx.fillRect(-k, -k, B + 2 * k, H + 2 * k); cx.fillStyle = farge.ramme; cx.fillRect(0, 0, B, H);
      if (svak && !ferdig) { cx.globalAlpha = svak; cx.drawImage(o.bilde, 0, 0); cx.globalAlpha = 1; }
      cx.drawImage(lagtArk, 0, 0);
      if (ferdig) { const a = Math.min(1, (naa - ferdigTid) / 900); cx.globalAlpha = a; cx.drawImage(o.bilde, 0, 0); cx.globalAlpha = 1; if (a < 1) merk(); }
      blink = blink.filter(b => { const a = 1 - (naa - b.t) / 520; if (a <= 0) return false; cx.fillStyle = `rgba(255,255,255,${(a * .6).toFixed(3)})`; b.b.forEach(i => cx.fill(former[i])); merk(); return true; });
      cx.restore();
      grupper.filter(g => !g.drar).forEach(g => gruppe(g, naa)); if (tast && tast.g) { const [mx, my] = tastMidt(); cx.strokeStyle = farge.lys; cx.lineWidth = 4; cx.strokeRect(V.x + (mx - bw / 2) * V.z, V.y + (my - bh / 2) * V.z, bw * V.z, bh * V.z); }
      cx.restore();
      // Skuffen
      cx.fillStyle = farge.skuff; cx.fillRect(sk.x, sk.y, sk.b, sk.h); cx.fillStyle = farge.skuff2; sk.ned ? cx.fillRect(sk.x, sk.y, sk.b, 5) : cx.fillRect(sk.x, sk.y, 5, sk.h);
      cx.save(); cx.beginPath(); cx.rect(sk.x, sk.y, sk.b, sk.h); cx.clip(); const l = synlig(), s = skala();
      for (let n = 0; n < l.length; n++) { const [x, y] = plass(n); if (x < sk.x - sk.s || y < sk.y - sk.s || x > VB + sk.s || y > VH + sk.s) continue; if (tast && !tast.g && tast.n === n) { cx.fillStyle = farge.lys; cx.beginPath(); cx.arc(x, y, sk.s * .5, 0, 7); cx.fill(); } brikke(cx, l[n], x, y, s, drei[l[n]]); }
      if (sk.maks) { const lang = (sk.ned ? sk.b : sk.h) - 24, len = Math.max(36, lang * lang / (lang + sk.maks)), p = 12 + (lang - len) * sk.ut / sk.maks; cx.fillStyle = "rgba(0,0,0,.35)"; cx.beginPath(); const R = (x, y, b, h) => cx.roundRect ? cx.roundRect(x, y, b, h, 3) : cx.rect(x, y, b, h); sk.ned ? R(sk.x + p, sk.y + sk.h - 8, len, 5) : R(sk.x + sk.b - 8, sk.y + p, 5, len); cx.fill(); }
      cx.restore();
    }

    // ---------- Smette sammen ----------
    const toleranse = () => Math.min(bm * .34, Math.max(bm * .2, 13 / V.z));
    function fest(g) {
      const tol = toleranse(); let klikk = false, funnet = true;
      while (funnet) { funnet = false;
        if (g.r === 0 && Math.abs(g.x) < tol && Math.abs(g.y) < tol) { grupper.splice(grupper.indexOf(g), 1); laas(g.b); blink.push({ b: g.b.slice(), t: performance.now() }); ved.klikk("plass"); ved.lagt(laast.size, N); if (laast.size === N) vunnet(); return "plass"; }
        for (const i of g.b) { const nab = [kol(i) ? i - 1 : -1, kol(i) < c - 1 ? i + 1 : -1, i - c, i + c]; for (const j of nab) { if (j < 0 || j >= N) continue; const h = hvor[j]; if (!h || h === g || h.drar || h.r !== g.r || Math.abs(h.x - g.x) > tol || Math.abs(h.y - g.y) > tol) continue;
          const stor = h.b.length >= g.b.length ? h : g; const x = stor.x, y = stor.y; h.b.forEach(q => { g.b.push(q); hvor[q] = g; }); g.x = x; g.y = y; grupper.splice(grupper.indexOf(h), 1); funnet = klikk = true; break; } if (funnet) break; } }
      if (klikk) ved.klikk("sammen"); return klikk ? "sammen" : "";
    }
    function vunnet() { ferdig = true; ferdigTid = performance.now(); tast = null; tilpass(); merk(); ved.ferdig(); }
    const gMidt = g => { let a = 0, b = 0; g.b.forEach(i => { const [x, y] = midt(i); a += x; b += y; }); const [x, y] = snu(a / g.b.length, b / g.b.length, g.r); return [x + g.x, y + g.y]; };
    function slippGruppe(g) {
      g.drar = false; if (g.loft) { g.y -= g.loft / V.z; g.loft = 0; } g.loftMaal = 0; const [mx, my] = gMidt(g), px = V.x + mx * V.z, py = V.y + my * V.z;
      if (iSkuff(px, py)) { if (g.b.length === 1) { tilSkuff(g, px, py); merk(); ved.endret(); return "skuff"; } }
      const inn = 14, nx = kl(px, bord.x + inn, bord.x + bord.b - inn), ny = kl(py, bord.y + inn, bord.y + bord.h - inn); g.x += (nx - px) / V.z; g.y += (ny - py) / V.z;
      const s = fest(g); merk(); ved.endret(); return s;
    }
    function tilSkuff(g, px, py) { const i = g.b[0], l = synlig(); let best = skuff.length, d = 1e9; l.forEach((q, n) => { const [x, y] = plass(n), e = Math.hypot(x - px, y - py); if (e < d) { d = e; best = skuff.indexOf(q); } }); grupper.splice(grupper.indexOf(g), 1); hvor[i] = null; drei[i] = g.r; skuff.splice(best, 0, i); fordel(); }
    function utAvSkuff(i, x, y, loft) { const n = synlig().indexOf(i); skuff.splice(skuff.indexOf(i), 1); const [mx, my] = midt(i), [a, b] = snu(mx, my, drei[i]), [vx, vy] = tilVerden(x, y); const g = nyGruppe([i], vx - a, vy - b, drei[i]); g.loft = loft ? 1 : 0; fordel(); if (tast && !tast.g) tast.n = Math.min(tast.n, Math.max(0, synlig().length - 1)); return [g, n]; }
    function vri(g, x, y) { if (!o.snudd) return; const [a, b] = snu(g.x - x, g.y - y, 1); g.x = x + a; g.y = y + b; g.r = (g.r + 1) & 3; if (!rolig()) g.vri = { t: performance.now(), x, y }; ved.klikk("vri"); }

    // ---------- Pekere: hver finger kan flytte sin egen brikke, to fingre på bordet zoomer ----------
    const P = new Map(); let gli = null;
    const treff = (x, y, slakk) => { const [vx, vy] = tilVerden(x, y); for (let n = grupper.length - 1; n >= 0; n--) { const g = grupper[n]; if (g.drar) continue; const [a, b] = snu(vx - g.x, vy - g.y, (4 - g.r) & 3); if (g.b.some(i => cx.isPointInPath(former[i], a, b))) return g; }
      if (!slakk) return null; let best = null, d = slakk / V.z + bm * .5; cx.save(); for (const g of grupper) { if (g.drar) continue; const [a, b] = snu(vx - g.x, vy - g.y, (4 - g.r) & 3); for (const i of g.b) { const [mx, my] = midt(i), e = Math.hypot(a - mx, b - my); if (e < d) { d = e; best = g; } } } cx.restore(); return best; };
    const iPlass = (x, y) => { const l = synlig(); let best = -1, d = sk.s * .62; l.forEach((q, n) => { const [a, b] = plass(n), e = Math.hypot(a - x, b - y); if (e < d) { d = e; best = n; } }); return best < 0 ? null : l[best]; };
    const pos = e => { const k = cv.getBoundingClientRect(); return [e.clientX - k.left, e.clientY - k.top]; }, loftFor = e => e.pointerType === "touch" ? kl(66 - bm * V.z * .5, 0, 42) : 0;
    function ta(p, g, x, y, e) { p.slag = "brikke"; p.g = g; g.drar = true; g.loft = g.loft || 0; g.loftMaal = loftFor(e); grupper.splice(grupper.indexOf(g), 1); grupper.push(g); p.ax = (x - V.x) / V.z - g.x; p.ay = (y - V.y) / V.z - g.y; ved.klikk("ta"); merk(); }
    function ned(e) {
      if (ferdig || (e.pointerType === "mouse" && e.button)) return; e.preventDefault(); if (tast) { if (tast.g) slippGruppe(tast.g); tast = null; } const [x, y] = pos(e); try { cv.setPointerCapture(e.pointerId); } catch (f) {}
      const p = { x, y, x0: x, y0: y, t: performance.now(), type: e.pointerType }; gli = null;
      if (iSkuff(x, y)) { p.slag = "skuff"; p.i = iPlass(x, y); p.ut = sk.ut; p.sist = [[p.t, sk.ned ? x : y]]; if (p.i != null && p.type !== "mouse" && sk.rull) p.vent = setTimeout(() => { if (P.get(e.pointerId) === p && p.slag === "skuff" && !p.ruller) { vibrer(12); fraSkuff(p, e); } }, 330); }
      else { const andre = [...P.values()].find(q => q.slag === "bord" || (q.slag === "brikke" && !q.flyttet && p.t - q.t < 350));
        if (andre) { if (andre.slag === "brikke") { andre.g.drar = false; andre.g.loft = andre.g.loftMaal = 0; andre.slag = "bord"; andre.g = null; } p.slag = "bord"; }
        else { const g = treff(x, y, p.type === "touch" ? 12 : 0); if (g) ta(p, g, x, y, e); else p.slag = "bord"; } }
      P.set(e.pointerId, p); merk();
    }
    function fraSkuff(p, e) { clearTimeout(p.vent); const i = p.i, [g] = utAvSkuff(i, p.x, p.y, false); p.slag = "bord"; ta(p, g, p.x, p.y, e); p.flyttet = true; const [mx, my] = midt(i), [a, b] = snu(mx, my, g.r); p.ax = a; p.ay = b; g.x = (p.x - V.x) / V.z - a; g.y = (p.y - V.y) / V.z - b; merk(); }
    function flytt(e) {
      const p = P.get(e.pointerId); if (!p) return; const [x, y] = pos(e), dx = x - p.x, dy = y - p.y; const langt = Math.hypot(x - p.x0, y - p.y0);
      if (p.slag === "bord") { const to = [...P.values()].filter(q => q.slag === "bord"); if (to.length >= 2) { const q = to.find(q => q !== p), d0 = Math.hypot(p.x - q.x, p.y - q.y), d1 = Math.hypot(x - q.x, y - q.y), m0 = [(p.x + q.x) / 2, (p.y + q.y) / 2], m1 = [(x + q.x) / 2, (y + q.y) / 2]; zoomOm(d0 > 8 ? d1 / d0 : 1, m0[0], m0[1]); V.x += m1[0] - m0[0]; V.y += m1[1] - m0[1]; } else { V.x += dx; V.y += dy; } tilpassPlass(); }
      p.x = x; p.y = y; if (langt > 6) p.flyttet = true; let bare = false;
      if (p.slag === "brikke") { p.g.x = (x - V.x) / V.z - p.ax; p.g.y = (y - V.y) / V.z - p.ay; bare = true; }
      else if (p.slag === "skuff") {
        const u = sk.ned ? x : y, u0 = sk.ned ? p.x0 : p.y0, v = Math.abs(sk.ned ? y - p.y0 : x - p.x0), langs = Math.abs(u - u0);
        if (p.ruller) { sk.ut = kl(p.ut - (u - u0), 0, sk.maks); p.sist.push([performance.now(), u]); if (p.sist.length > 6) p.sist.shift(); if (p.i != null && v > sk.s * .9 && !iSkuff(x, y)) { fraSkuff(p, e); } }
        else if (p.i == null || (sk.rull && p.type !== "mouse" && langs > 8 && langs > v * 1.15)) { if (langs > 5 && sk.maks) { p.ruller = true; clearTimeout(p.vent); } }
        else if (langt > 7) fraSkuff(p, e);
      } merk(bare);
    }
    function opp(e) {
      const p = P.get(e.pointerId); if (!p) return; P.delete(e.pointerId); clearTimeout(p.vent); const naa = performance.now();
      if (p.slag === "brikke") { const g = p.g; if (!p.flyttet && naa - p.t < 400 && o.snudd && e.type !== "pointercancel") { g.drar = false; g.loft = g.loftMaal = 0; const [vx, vy] = tilVerden(p.x, p.y); vri(g, vx, vy); fest(g); merk(); ved.endret(); return; } if (!p.flyttet) { g.drar = false; g.loft = g.loftMaal = 0; merk(); return; } slippGruppe(g); }
      else if (p.slag === "skuff" && p.ruller) { const a = p.sist[0], b = p.sist[p.sist.length - 1], dt = b[0] - a[0]; if (dt > 10 && naa - b[0] < 60) gli = { f: -(b[1] - a[1]) / dt, t: naa }; }
      else if (p.slag === "skuff" && !p.flyttet && p.i != null && o.snudd && naa - p.t < 400) { drei[p.i] = (drei[p.i] + 1) & 3; ved.klikk("vri"); ved.endret(); } merk();
    }
    function rulleGli(naa) { if (!gli) return; const dt = Math.min(40, naa - gli.t); gli.t = naa; sk.ut = kl(sk.ut + gli.f * dt, 0, sk.maks); gli.f *= Math.pow(.996, dt); if (Math.abs(gli.f) < .02 || sk.ut === 0 || sk.ut === sk.maks) gli = null; else trengerTegning = true; }
    function kantPan() { if (V.z < zPass * 1.05) return; for (const p of P.values()) if (p.slag === "brikke" && p.flyttet && !iSkuff(p.x, p.y)) { const m = 34, f = 6, vx = p.x < bord.x + m ? f : p.x > bord.x + bord.b - m ? -f : 0, vy = p.y < bord.y + m ? f : p.y > bord.y + bord.h - m && !sk.ned ? -f : 0; if (vx || vy) { const a = V.x, b = V.y; V.x += vx; V.y += vy; tilpassPlass(); if (V.x !== a || V.y !== b) { p.g.x = (p.x - V.x) / V.z - p.ax; p.g.y = (p.y - V.y) / V.z - p.ay; trengerTegning = true; } } } }
    function zoomOm(f, x, y) { const z = kl(V.z * f, zMin, Math.max(zPass * 1.5, Math.min(zPass * 14, 150 / bm))), k = z / V.z; V.x = x - (x - V.x) * k; V.y = y - (y - V.y) * k; V.z = z; tilpassPlass(); merk(); }
    function hjul(e) { e.preventDefault(); const [x, y] = pos(e); if (iSkuff(x, y)) { sk.ut = kl(sk.ut + (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) * (e.deltaMode ? 20 : 1), 0, sk.maks); merk(); } else zoomOm(Math.exp(-e.deltaY * (e.deltaMode ? .05 : e.ctrlKey ? .01 : .0016)), x, y); }
    const tilpass = () => { V.z = zPass; tilpassPlass(true); merk(); };

    // ---------- Tastatur ----------
    let tast = null; const tastMidt = () => midt(tast.y * c + tast.x);
    function taster(e) {
      if (ferdig || e.ctrlKey || e.metaKey || e.altKey) return; const k = e.key, l = synlig(), pil = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[k];
      if (tast && tast.g) { const i = tast.g.b[0];
        if (pil) { tast.x = kl(tast.x + pil[0], 0, c - 1); tast.y = kl(tast.y + pil[1], 0, r - 1); tastFlytt(); ved.si(`Rad ${tast.y + 1}, kolonne ${tast.x + 1}`); }
        else if ((k === "r" || k === "R") && o.snudd) { tast.g.r = (tast.g.r + 1) & 3; tastFlytt(); ved.klikk("vri"); }
        else if (k === "Enter" || k === " ") { const g = tast.g; tast.g = null; const s = slippGruppe(g); ved.si(s ? "Den passer!" : "Den passet ikke der."); if (!s && hvor[i] && hvor[i].b.length === 1) { tilSkuff(hvor[i], sk.x, sk.y); ved.endret(); } tast = ferdig ? null : { n: Math.min(tast.n, Math.max(0, synlig().length - 1)) }; merk(); }
        else if (k === "Escape") { const g = tast.g; tast.g = null; tilSkuff(g, sk.x, sk.y); merk(); } else return; e.preventDefault(); return; }
      if (pil && l.length) { tast = tast ? { n: (tast.n + (pil[0] || pil[1]) + l.length) % l.length } : { n: 0 }; const lin = Math.floor(tast.n / sk.k), lang = (sk.ned ? sk.b : sk.h) - 12; if (sk.maks) sk.ut = kl(kl(sk.ut, (lin + 1) * sk.s - lang, lin * sk.s), 0, sk.maks); ved.si(`Brikke ${tast.n + 1} av ${l.length}`); merk(); e.preventDefault(); }
      else if ((k === "Enter" || k === " ") && tast && l.length) { const n = tast.n, i = l[n], [g] = utAvSkuff(i, 0, 0); tast = { n, g, x: Math.floor((c - 1) / 2), y: Math.floor((r - 1) / 2) }; g.drar = true; tastFlytt(); ved.si("Brikken er løftet. Flytt med piltastene, og legg den ned med Enter."); e.preventDefault(); }
      else if ((k === "r" || k === "R") && tast && o.snudd && l.length) { drei[l[tast.n]] = (drei[l[tast.n]] + 1) & 3; merk(); }
      else if (k === "+" || k === "-") zoomOm(k === "+" ? 1.3 : 1 / 1.3, bord.x + bord.b / 2, bord.y + bord.h / 2);
    }
    function tastFlytt() { const g = tast.g, [mx, my] = midt(g.b[0]), [a, b] = snu(mx, my, g.r), [tx, ty] = tastMidt(); g.x = tx - a; g.y = ty - b; merk(); }

    // ---------- Hjelp og rydding ----------
    function hint() {
      if (ferdig || flyr.length) return false; const inntil = i => [kol(i) ? i - 1 : -1, kol(i) < c - 1 ? i + 1 : -1, i - c, i + c].filter(j => laast.has(j)).length, l = synlig(); let i = null, fra, s0, rr;
      if (l.length) { const g = l.map(q => [q, inntil(q) * 2 + (kant(q) ? 1 : 0)]), m = Math.max(...g.map(q => q[1])); i = g.find(q => q[1] === m)[0]; fra = plass(l.indexOf(i)); s0 = skala(); rr = drei[i]; skuff.splice(skuff.indexOf(i), 1); fordel(); ut([i]); }
      else { const g = grupper.find(q => !q.drar); if (!g) return false; const b = g.b.slice(); grupper.splice(grupper.indexOf(g), 1); const alle = b.length; b.forEach((q, n) => { const [mx, my] = midt(q), [a, d] = snu(mx, my, g.r); send(q, [V.x + (a + g.x) * V.z, V.y + (d + g.y) * V.z], V.z, g.r, n === alle - 1 ? b : null); hvor[q] = null; }); merk(); return true; }
      function ut() { send(i, fra, s0, rr, [i]); } merk(); return true;
    }
    function send(i, fra, s0, rr, laasDa) { const [mx, my] = midt(i); flyr.push({ i, fra, s0, r: rr > 2 ? rr - 4 : rr, t: performance.now(), varer: rolig() ? 1 : 650, til: () => [V.x + mx * V.z, V.y + my * V.z], da: () => { if (!laasDa) return; laas(laasDa); blink.push({ b: laasDa, t: performance.now() }); ved.klikk("plass"); ved.lagt(laast.size, N); ved.endret(); if (laast.size === N) vunnet(); } }); }
    function rydd() { let n = 0; grupper.slice().forEach(g => { if (g.b.length === 1 && !g.drar) { const i = g.b[0]; grupper.splice(grupper.indexOf(g), 1); hvor[i] = null; drei[i] = g.r; skuff.push(i); n++; } }); fordel(); merk(); ved.endret(); return n; }
    function bland() { for (let i = skuff.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [skuff[i], skuff[j]] = [skuff[j], skuff[i]]; } merk(); ved.endret(); }

    const lytt = [["pointerdown", ned], ["pointermove", flytt], ["pointerup", opp], ["pointercancel", opp], ["wheel", hjul, { passive: false }], ["keydown", taster], ["contextmenu", e => e.preventDefault()], ["blur", () => { if (tast && !tast.g) { tast = null; merk(); } }]]; lytt.forEach(([n, f, v]) => cv.addEventListener(n, f, v));
    const ro = new ResizeObserver(() => maal(true)); ro.observe(cv); const tema = new MutationObserver(() => { lesFarger(); merk(); }); tema.observe(document.documentElement, { attributes: true, attributeFilter: ["data-tema"] });
    lesFarger(); maal(false); ved.lagt(laast.size, N);
    return { hint, bland, rydd, tilstand, tilpass, N, c, r,
      kanter: p => { bareKant = p === undefined ? !bareKant : !!p; sk.ut = 0; fordel(); merk(); return bareKant; }, zoom: f => zoomOm(f, bord.x + bord.b / 2, bord.y + bord.h / 2), svak: p => { svak = p; merk(); },
      info: () => ({ laast: laast.size, skuff: skuff.length, grupper: grupper.map(g => ({ x: g.x, y: g.y, r: g.r, b: g.b.slice() })), V: Object.assign({}, V), sk: Object.assign({}, sk), bord, ferdig, zPass, B, H }), plassen: i => { const n = synlig().indexOf(i); return n < 0 ? null : plass(n); }, maalet: i => { const [x, y] = midt(i); return [V.x + x * V.z, V.y + y * V.z]; }, drei: i => drei[i],
      slipp: () => { slutt = true; cancelAnimationFrame(raf); ro.disconnect(); tema.disconnect(); lytt.forEach(([n, f, v]) => cv.removeEventListener(n, f, v)); ark.forEach(a => { a.width = a.height = 0; }); lagtArk.width = bak.width = 0; } };
  }
  return { nett, start };
})();
