// QR-kode-generator (byte-modus, feilretting M, versjon 1–10). Ingen eksterne avhengigheter.
// Følger QR-standarden (ISO/IEC 18004). Brukes slik: OLQR.draw(canvas, 'https://…')
(function (root) {
  'use strict';

  // [antall blokker med kort lengde, datakodeord per kort blokk, antall lange blokker, feilrettingskodeord per blokk]
  var BLOCKS_M = [null,
    [1, 16, 0, 10], [1, 28, 0, 16], [1, 44, 0, 26], [2, 32, 0, 18], [2, 43, 0, 24],
    [4, 27, 0, 16], [4, 31, 0, 18], [2, 38, 2, 22], [3, 36, 2, 22], [4, 43, 1, 26]];
  var ALIGN = [null, [], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34], [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50]];

  function gfMul(x, y) {
    var z = 0;
    for (var i = 7; i >= 0; i--) {
      z = (z << 1) ^ ((z >>> 7) * 0x11D);
      z ^= ((y >>> i) & 1) * x;
    }
    return z & 0xFF;
  }

  function rsDivisor(degree) {
    var result = [];
    for (var i = 0; i < degree - 1; i++) result.push(0);
    result.push(1);
    var r = 1;
    for (i = 0; i < degree; i++) {
      for (var j = 0; j < result.length; j++) {
        result[j] = gfMul(result[j], r);
        if (j + 1 < result.length) result[j] ^= result[j + 1];
      }
      r = gfMul(r, 0x02);
    }
    return result;
  }

  function rsRemainder(data, divisor) {
    var result = divisor.map(function () { return 0; });
    data.forEach(function (b) {
      var factor = b ^ result.shift();
      result.push(0);
      divisor.forEach(function (coef, i) { result[i] ^= gfMul(coef, factor); });
    });
    return result;
  }

  function utf8(text) {
    var out = [];
    var s = unescape(encodeURIComponent(text));
    for (var i = 0; i < s.length; i++) out.push(s.charCodeAt(i));
    return out;
  }

  function dataCodewords(v) {
    var b = BLOCKS_M[v];
    return b[0] * b[1] + b[2] * (b[1] + 1);
  }

  function encode(bytes) {
    var v, ccBits;
    for (v = 1; v <= 10; v++) {
      ccBits = v < 10 ? 8 : 16;
      if (4 + ccBits + bytes.length * 8 <= dataCodewords(v) * 8) break;
    }
    if (v > 10) throw new Error('For lang tekst for QR-kode');
    var cap = dataCodewords(v) * 8;
    var bits = [];
    var push = function (val, len) { for (var i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1); };
    push(4, 4); // byte-modus
    push(bytes.length, ccBits);
    bytes.forEach(function (b) { push(b, 8); });
    push(0, Math.min(4, cap - bits.length));
    while (bits.length % 8) bits.push(0);
    var data = [];
    for (var i = 0; i < bits.length; i += 8) {
      var byte = 0;
      for (var j = 0; j < 8; j++) byte = (byte << 1) | bits[i + j];
      data.push(byte);
    }
    for (var pad = 0xEC; data.length < cap / 8; pad ^= 0xEC ^ 0x11) data.push(pad);

    // Del i blokker, legg til feilretting og fletter sammen.
    var cfg = BLOCKS_M[v], blocks = [], pos = 0, div = rsDivisor(cfg[3]);
    for (i = 0; i < cfg[0] + cfg[2]; i++) {
      var len = cfg[1] + (i < cfg[0] ? 0 : 1);
      var d = data.slice(pos, pos + len);
      pos += len;
      blocks.push({ d: d, e: rsRemainder(d, div) });
    }
    var result = [];
    for (i = 0; i <= cfg[1]; i++) blocks.forEach(function (bl) { if (i < bl.d.length) result.push(bl.d[i]); });
    for (i = 0; i < cfg[3]; i++) blocks.forEach(function (bl) { result.push(bl.e[i]); });
    return { version: v, codewords: result };
  }

  function makeMatrix(v, codewords, mask) {
    var size = 17 + 4 * v, m = [], fn = [], x, y, i;
    for (y = 0; y < size; y++) { m.push([]); fn.push([]); for (x = 0; x < size; x++) { m[y].push(false); fn[y].push(false); } }
    var set = function (x, y, dark) { m[y][x] = dark; fn[y][x] = true; };

    // Tidsmønster
    for (i = 0; i < size; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
    // Søkemønstre (de tre store firkantene) med hvit kant
    [[3, 3], [size - 4, 3], [3, size - 4]].forEach(function (c) {
      for (var dy = -4; dy <= 4; dy++) for (var dx = -4; dx <= 4; dx++) {
        var xx = c[0] + dx, yy = c[1] + dy;
        if (xx < 0 || yy < 0 || xx >= size || yy >= size) continue;
        var dist = Math.max(Math.abs(dx), Math.abs(dy));
        set(xx, yy, dist !== 2 && dist !== 4);
      }
    });
    // Justeringsmønstre
    var al = ALIGN[v];
    for (i = 0; i < al.length; i++) for (var j = 0; j < al.length; j++) {
      if ((i === 0 && j === 0) || (i === 0 && j === al.length - 1) || (i === al.length - 1 && j === 0)) continue;
      for (var ddy = -2; ddy <= 2; ddy++) for (var ddx = -2; ddx <= 2; ddx++) {
        set(al[i] + ddx, al[j] + ddy, Math.max(Math.abs(ddx), Math.abs(ddy)) !== 1);
      }
    }
    // Reserver formatområdet (fylles inn til slutt)
    drawFormat(m, fn, size, mask);
    // Versjonsinformasjon (versjon 7+)
    if (v >= 7) {
      var rem = v;
      for (i = 0; i < 12; i++) rem = (rem << 1) ^ ((rem >>> 11) * 0x1F25);
      var vbits = (v << 12) | rem;
      for (i = 0; i < 18; i++) {
        var bit = ((vbits >>> i) & 1) === 1, a = size - 11 + (i % 3), b = Math.floor(i / 3);
        set(a, b, bit);
        set(b, a, bit);
      }
    }
    // Data i sikksakk nedenfra og opp
    var k = 0, total = codewords.length * 8;
    for (var right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (var vert = 0; vert < size; vert++) {
        for (var jj = 0; jj < 2; jj++) {
          x = right - jj;
          var upward = ((right + 1) & 2) === 0;
          y = upward ? size - 1 - vert : vert;
          if (!fn[y][x] && k < total) {
            m[y][x] = ((codewords[k >>> 3] >>> (7 - (k & 7))) & 1) === 1;
            k++;
          }
        }
      }
    }
    // Maske
    for (y = 0; y < size; y++) for (x = 0; x < size; x++) {
      if (fn[y][x]) continue;
      var inv;
      switch (mask) {
        case 0: inv = (x + y) % 2 === 0; break;
        case 1: inv = y % 2 === 0; break;
        case 2: inv = x % 3 === 0; break;
        case 3: inv = (x + y) % 3 === 0; break;
        case 4: inv = (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0; break;
        case 5: inv = (x * y) % 2 + (x * y) % 3 === 0; break;
        case 6: inv = ((x * y) % 2 + (x * y) % 3) % 2 === 0; break;
        default: inv = ((x + y) % 2 + (x * y) % 3) % 2 === 0;
      }
      if (inv) m[y][x] = !m[y][x];
    }
    return m;
  }

  function drawFormat(m, fn, size, mask) {
    var data = (0 << 3) | mask; // feilretting M = 00
    var rem = data;
    for (var i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
    var bits = ((data << 10) | rem) ^ 0x5412;
    var set = function (x, y, dark) { m[y][x] = dark; fn[y][x] = true; };
    var bit = function (i) { return ((bits >>> i) & 1) === 1; };
    for (i = 0; i <= 5; i++) set(8, i, bit(i));
    set(8, 7, bit(6));
    set(8, 8, bit(7));
    set(7, 8, bit(8));
    for (i = 9; i < 15; i++) set(14 - i, 8, bit(i));
    for (i = 0; i < 8; i++) set(size - 1 - i, 8, bit(i));
    for (i = 8; i < 15; i++) set(8, size - 15 + i, bit(i));
    set(8, size - 8, true); // alltid mørk
  }

  function penalty(m) {
    var size = m.length, p = 0, x, y, run, i;
    // Regel 1: lange rekker med samme farge
    for (var pass = 0; pass < 2; pass++) {
      for (y = 0; y < size; y++) {
        run = 1;
        for (x = 1; x < size; x++) {
          var a = pass ? m[x][y] : m[y][x], b = pass ? m[x - 1][y] : m[y][x - 1];
          if (a === b) { run++; if (run === 5) p += 3; else if (run > 5) p++; } else run = 1;
        }
      }
    }
    // Regel 2: 2x2-blokker
    for (y = 0; y < size - 1; y++) for (x = 0; x < size - 1; x++) {
      var c = m[y][x];
      if (c === m[y][x + 1] && c === m[y + 1][x] && c === m[y + 1][x + 1]) p += 3;
    }
    // Regel 3: mønstre som ligner søkemønsteret
    var pat1 = [1, 0, 1, 1, 1, 0, 1, 0, 0, 0, 0], pat2 = [0, 0, 0, 0, 1, 0, 1, 1, 1, 0, 1];
    for (y = 0; y < size; y++) for (x = 0; x <= size - 11; x++) {
      var r1 = true, r2 = true, c1 = true, c2 = true;
      for (i = 0; i < 11; i++) {
        var h = m[y][x + i] ? 1 : 0, vv = m[x + i][y] ? 1 : 0;
        if (h !== pat1[i]) r1 = false;
        if (h !== pat2[i]) r2 = false;
        if (vv !== pat1[i]) c1 = false;
        if (vv !== pat2[i]) c2 = false;
      }
      p += 40 * ((r1 ? 1 : 0) + (r2 ? 1 : 0) + (c1 ? 1 : 0) + (c2 ? 1 : 0));
    }
    // Regel 4: balanse mellom mørkt og lyst
    var dark = 0;
    for (y = 0; y < size; y++) for (x = 0; x < size; x++) if (m[y][x]) dark++;
    var total = size * size;
    p += (Math.ceil(Math.abs(dark * 20 - total * 10) / total) - 1) * 10;
    return p;
  }

  function matrix(text) {
    var enc = encode(utf8(text)), best = null, bestP = Infinity;
    for (var mask = 0; mask < 8; mask++) {
      var mm = makeMatrix(enc.version, enc.codewords, mask), pp = penalty(mm);
      if (pp < bestP) { bestP = pp; best = mm; }
    }
    return best;
  }

  function draw(canvas, text) {
    var m = matrix(text), quiet = 4, n = m.length + quiet * 2;
    var px = Math.max(1, Math.floor(canvas.width / n));
    var offset = Math.floor((canvas.width - px * n) / 2);
    var ctx = canvas.getContext('2d');
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#000';
    for (var y = 0; y < m.length; y++) for (var x = 0; x < m.length; x++) {
      if (m[y][x]) ctx.fillRect(offset + (x + quiet) * px, offset + (y + quiet) * px, px, px);
    }
  }

  root.OLQR = { matrix: matrix, draw: draw };
})(typeof window !== 'undefined' ? window : this);
