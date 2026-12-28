// Fjellposten: alt som tegnes. Alle mål er meter; bare gjør(…) kjenner skjermen.
(function (rot) {
'use strict';
const M = rot.Motor, DAG = { himmel: '#a9d3e4', sol: '#fff1b8', fjell: ['#8fb9d3', '#6f9cc0', '#4f7ba6'], sno: '#f3f9fd', jord: '#3b4a6b', lag: ['#33405f', '#2b3652'], gress: '#4f9d5d', is: '#e4f7ff', vind: 'rgba(255,255,255,.75)', skygge: 'rgba(20,38,63,.42)' };
const NATT = { himmel: '#1b2b52', sol: '#f3f0d8', fjell: ['#2a4170', '#233660', '#1c2b50'], sno: '#a9bfe2', jord: '#0f1830', lag: ['#0b1226', '#080d1c'], gress: '#2f7d62', is: '#a8dcf2', vind: 'rgba(220,235,255,.5)', skygge: 'rgba(235,242,255,.42)' };
const FIGUR = { moped: '#12a5a0', sete: '#22304a', metall: '#eef2f6', dekk: '#1a2235', eik: '#cfd8e3', pels: '#7f8794', lys: '#f7f8fa', mork: '#20262f', hjelm: '#f2b51d', veske: '#c8231c', kant: '#14263f' };
const ens = f => Object.fromEntries(Object.keys(FIGUR).map(k => [k, f]));

const areal = f => f.reduce((s, p, i) => { const q = f[(i + 1) % f.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0);
function bygg(bane) { // former som bare trengs én gang per bane
  const alt = new Path2D(), gress = new Path2D(), is = new Path2D(), hule = bane.hul.length;
  const alle = bane.flater.flat(), vx = Math.min(...alle.map(p => p[0])), hx = Math.max(...alle.map(p => p[0])), ty = Math.min(...alle.map(p => p[1]));
  if (hule) alt.rect(vx - 60, ty - 60, hx - vx + 120, bane.y1 - ty + 120); // inne i fjellet er alt jord unntatt hulene (fylles med evenodd)
  bane.flater.forEach((f, n) => {
    f.forEach((p, i) => i ? alt.lineTo(p[0], p[1]) : alt.moveTo(p[0], p[1])); alt.closePath(); const r = (areal(f) > 0 ? 1 : -1) * (n < hule ? -1 : 1); let aapen = null;
    f.forEach((p, i) => { const q = f[(i + 1) % f.length], dx = (q[0] - p[0]) * r, dy = q[1] - p[1], opp = dx > 0 && Math.abs(dy) < dx * 2.500 && !(!hule && n === 0 && i >= f.length - 3 && p[1] >= bane.y1), mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2; if (!opp) { aapen = null; return; } const d = bane.is.some(z => mx >= z[0] && mx <= z[2] && my >= z[1] && my <= z[3]) ? is : gress; if (aapen !== d) d.moveTo(p[0], p[1]); d.lineTo(q[0], q[1]); aapen = d; });
  });
  const f = bane.flater[0], xs = f.map(p => p[0]); return { alt, gress, is, hule, v: Math.min(...xs), h: Math.max(...xs), bunn: bane.y1, topp: Math.min(...f.map(p => p[1])) };
}
const tagg = x => Math.abs(x - Math.floor(x) - .5) * 4 - 1, bolge = (x, f) => tagg(x * .31 + f) * .5 + tagg(x * .83 + f * 2.100) * .3 + tagg(x * 2.170 + f * 3.700) * .11; // spisse topper
function fjell(c, w, h, P, fro, kx, ky, s) { // tre fjellrekker som flytter seg saktere jo lenger bak de er
  c.fillStyle = P.himmel; c.fillRect(0, 0, w, h); c.fillStyle = P.sol; c.beginPath(); c.arc(w * (.74 - fro % 3 * .2), h * .2, Math.min(w, h) * .075, 0, 7); c.fill();
  P.fjell.forEach((farge, i) => {
    const f = [.05, .11, .2][i], grunn = h * (.5 + i * .13) - ky * s * f * .5, hoy = h * [.25, .19, .13][i], topp = x => grunn - hoy * (bolge((x + kx * s * f) / (330 - i * 50), fro * 1.700 + i * 4) + .35), n = 7; const p = [];
    for (let x = -((kx * s * f) % n) - n; x < w + n; x += n) p.push([x, topp(x)]); c.fillStyle = farge; c.beginPath(); c.moveTo(-n, h); for (const q of p) c.lineTo(q[0], q[1]); c.lineTo(w + n, h); c.fill();
    if (i === 0) { const g = grunn - hoy * .62; c.save(); c.beginPath(); c.moveTo(-n, h); for (const q of p) c.lineTo(q[0], q[1]); c.lineTo(w + n, h); c.clip(); c.fillStyle = P.sno; c.beginPath(); c.moveTo(-n, -9); p.forEach((q, j) => c.lineTo(q[0], g + Math.abs(((Math.round((q[0] + kx * s * f) / n) % 6) + 6) % 6 - 3) * 6 - 8)); c.lineTo(w + n, -9); c.fill(); c.restore(); }
  });
}
function terreng(c, F, P, tid) {
  c.fillStyle = P.jord; const R = F.hule ? 'evenodd' : 'nonzero'; c.fill(F.alt, R); if (!F.hule) { c.fillRect(F.v - 60, F.topp, 60.050, F.bunn - F.topp + 60); c.fillRect(F.h - .05, F.topp, 60, F.bunn - F.topp + 60); c.fillRect(F.v, F.bunn - .05, F.h - F.v, 60); }
  c.save(); c.clip(F.alt, R); P.lag.forEach((f, i) => { c.save(); c.translate(0, 1.300 + i * 2.200); c.fillStyle = f; c.fill(F.alt, R); c.restore(); }); c.restore();
  c.lineCap = 'butt'; c.lineJoin = 'round'; c.save(); c.clip(F.alt, R); c.lineWidth = .7; c.strokeStyle = P.gress; c.stroke(F.gress); c.lineWidth = .9; c.strokeStyle = P.is; c.stroke(F.is); c.restore();
}
const PIL = { ned: 0, venstre: 1, opp: 2, hoyre: 3 };
function brev(c, x, y, a = 1, t) { c.save(); c.translate(x, y); c.scale(a, a); c.fillStyle = '#fff'; c.strokeStyle = FIGUR.kant; c.lineWidth = .07; c.lineJoin = 'round'; c.beginPath(); c.rect(-.5, -.34, 1, .68); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-.5, -.34); c.lineTo(0, .08); c.lineTo(.5, -.34); c.stroke(); c.fillStyle = FIGUR.veske; if (t) { c.fillStyle = FIGUR.kant; c.beginPath(); c.arc(0, 0, .62, 0, 7); c.fill(); c.rotate(PIL[t] * Math.PI / 2); c.fillStyle = FIGUR.hjelm; c.beginPath(); c.moveTo(0, .48); c.lineTo(-.4, .02); c.lineTo(-.16, .02); c.lineTo(-.16, -.42); c.lineTo(.16, -.42); c.lineTo(.16, .02); c.lineTo(.4, .02); c.closePath(); c.fill(); } else { c.beginPath(); c.arc(0, .06, .12, 0, 7); c.fill(); } c.restore(); }
function kasse(c, x, y, opp) { // postkassen: foten står en meter under midten
  c.save(); c.translate(x, y); c.strokeStyle = FIGUR.kant; c.lineWidth = .08; c.lineJoin = 'round'; c.fillStyle = '#8a5a35'; c.fillRect(-.1, .2, .2, .85); c.fillStyle = FIGUR.veske; c.beginPath(); c.moveTo(-.62, .3); c.lineTo(-.62, -.2); c.arc(-.27, -.2, .35, Math.PI, 0); c.lineTo(.62, -.55); c.lineTo(.62, .3); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = '#fff'; c.fillRect(-.45, -.18, .36, .09); c.save(); c.translate(.36, -.1); c.rotate(opp ? 0 : Math.PI / 2); c.fillStyle = FIGUR.hjelm; c.beginPath(); c.moveTo(-.05, 0); c.lineTo(-.05, -.95); c.lineTo(.42, -.78); c.lineTo(.05, -.58); c.lineTo(.05, 0); c.closePath(); c.fill(); c.stroke(); c.restore(); c.restore();
}
function sopp(c, x, y, sprett) { const k = 1 - .3 * sprett; c.save(); c.translate(x, y); c.strokeStyle = FIGUR.kant; c.lineWidth = .07; c.fillStyle = '#f4ead4'; c.beginPath(); c.moveTo(-.24, .05); c.lineTo(-.18, -.4 * k); c.lineTo(.18, -.4 * k); c.lineTo(.24, .05); c.closePath(); c.fill(); c.stroke(); c.translate(0, -.34 * k); c.scale(1 + .16 * sprett, k); c.fillStyle = '#e2572b'; c.beginPath(); c.moveTo(-.85, 0); c.bezierCurveTo(-.8, -.75, .8, -.75, .85, 0); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#fff'; for (const [a, b, r] of [[-.42, -.22, .1], [0, -.38, .12], [.42, -.2, .1]]) { c.beginPath(); c.arc(a, b, r, 0, 7); c.fill(); } c.restore(); }
function torn(c, x, y, tak) { c.save(); c.translate(x, y); if (tak) c.scale(1, -1); c.fillStyle = '#7b1f4b'; c.strokeStyle = FIGUR.kant; c.lineWidth = .05; c.lineJoin = 'round'; c.beginPath(); for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2 + x, r = i % 2 ? .2 : .44; c[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } c.closePath(); c.fill(); c.stroke(); c.restore(); }
function vind(c, v, P, tid) { c.strokeStyle = P.vind; c.lineWidth = .07; c.lineCap = 'round'; const w = v[2] - v[0], l = Math.hypot(v[4], v[5]) || 1, ux = v[4] / l, uy = v[5] / l; for (let i = 0; i < 34; i++) { const h = v[3] - v[1], y = v[3] - ((i * 7.300 + tid * 7) % h), x = v[0] + 1 + (i * 5.170 % (w - 2)); c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + ux * .8 + .15, y + uy * .8, x + ux * 1.700, y + uy * 1.700); c.stroke(); } }

/* Mopeden og grevlingen. p er stedet til alt, vri går fra -1 til 1 når de snur. */
function lem(c, a, b, l1, l2, vei) { const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.min(Math.hypot(dx, dy), l1 + l2 - .001), t = Math.atan2(dy, dx), u = Math.acos((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d)) * vei, k = [a[0] + Math.cos(t + u) * l1, a[1] + Math.sin(t + u) * l1]; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(k[0], k[1]); c.lineTo(b[0], b[1]); c.stroke(); }
function hjul(c, h, F) { c.save(); c.translate(h.x, h.y); c.rotate(h.v); c.strokeStyle = F.dekk; c.lineWidth = .13; c.beginPath(); c.arc(0, 0, M.R - .065, 0, 7); c.stroke(); c.strokeStyle = F.eik; c.lineWidth = .045; for (let i = 0; i < 3; i++) { c.rotate(Math.PI / 3); c.beginPath(); c.moveTo(-.29, 0); c.lineTo(.29, 0); c.stroke(); } c.fillStyle = F.metall; c.beginPath(); c.arc(0, 0, .075, 0, 7); c.fill(); c.restore(); }
function moped(c, p, vri, F, uten) {
  for (const h of p.hjul) hjul(c, h, F); c.save(); c.translate(p.x, p.y); c.rotate(p.a); const L = h => { const dx = h.x - p.x, dy = h.y - p.y, k = Math.cos(p.a), s = Math.sin(p.a); return [k * dx + s * dy, -s * dx + k * dy]; }, [v, h] = p.hjul.map(L), sn = vri < 0 ? -1 : 1, bak = sn > 0 ? v : [-h[0], h[1]], fram = sn > 0 ? h : [-v[0], v[1]]; c.scale(Math.abs(vri) < .15 ? .15 * sn : vri, 1);
  c.lineCap = c.lineJoin = 'round'; c.strokeStyle = F.metall; c.lineWidth = .1; c.beginPath(); c.moveTo(.42, -.3); c.lineTo(fram[0], fram[1]); c.moveTo(-.18, .3); c.lineTo(bak[0], bak[1]); c.stroke();
  c.strokeStyle = F.mork; c.lineWidth = .08; c.beginPath(); c.moveTo(-.1, .42); c.lineTo(-.85, .28); c.stroke();
  c.fillStyle = F.moped; c.beginPath(); c.moveTo(.5, -.42); c.lineTo(.62, -.2); c.bezierCurveTo(.4, .1, .4, .38, .22, .42); c.lineTo(-.3, .42); c.bezierCurveTo(-.5, .3, -.7, .1, -.98, .02); c.lineTo(-.92, -.16); c.lineTo(-.1, -.14); c.bezierCurveTo(.05, .1, .2, .1, .34, -.36); c.closePath(); c.fill();
  c.fillStyle = F.sete; c.beginPath(); c.roundRect ? c.roundRect(-.86, -.27, .8, .15, .07) : c.rect(-.86, -.27, .8, .15); c.fill(); c.strokeStyle = F.sete; c.lineWidth = .09; c.beginPath(); c.moveTo(.45, -.34); c.lineTo(.36, -.56); c.lineTo(.22, -.55); c.stroke(); c.fillStyle = F.hjelm; c.beginPath(); c.arc(.62, -.33, .1, 0, 7); c.fill();
  if (!uten) { c.fillStyle = F.veske; c.beginPath(); c.roundRect ? c.roundRect(-.98, -.72, .42, .42, .06) : c.rect(-.98, -.72, .42, .42); c.fill(); c.strokeStyle = F.lys; c.lineWidth = .04; c.beginPath(); c.moveTo(-.96, -.58); c.lineTo(-.77, -.46); c.lineTo(-.58, -.58); c.stroke(); grevling(c, F, p.len || 0); }
  c.restore();
}
function grevling(c, F, len) { // hofta sitter på setet, hendene holder styret, og kroppen følger når man lener seg
  const s = [-.16 + len * .2, -.62 + Math.abs(len) * .04]; c.strokeStyle = F.mork; c.lineWidth = .15; lem(c, [-.36, -.3], [.06, .36], .4, .4, -1); c.fillStyle = F.pels; c.beginPath(); c.moveTo(-.62, -.26); c.bezierCurveTo(-.72, -.6, s[0] - .32, s[1] - .12, s[0], s[1] - .1); c.bezierCurveTo(s[0] + .24, s[1], -.02, -.3, -.12, -.24); c.closePath(); c.fill(); c.lineWidth = .12; lem(c, [s[0] + .02, s[1] + .06], [.24, -.54], .26, .26, 1); hode(c, F, -.1 + len * .15, -.9 + Math.abs(len) * .04);
}
function hode(c, F, x, y) {
  c.save(); c.translate(x, y); c.fillStyle = F.lys; c.beginPath(); c.moveTo(-.2, -.1); c.bezierCurveTo(-.1, -.3, .2, -.2, .38, .04); c.bezierCurveTo(.42, .12, .36, .15, .3, .15); c.bezierCurveTo(.1, .24, -.16, .24, -.2, .08); c.closePath(); c.fill();
  c.fillStyle = F.mork; c.beginPath(); c.moveTo(-.1, -.06); c.lineTo(.3, .03); c.lineTo(.3, .09); c.lineTo(-.1, .08); c.closePath(); c.fill(); c.beginPath(); c.arc(.38, .07, .05, 0, 7); c.fill(); c.fillStyle = F.lys; c.beginPath(); c.arc(.1, .01, .028, 0, 7); c.fill();
  c.fillStyle = F.hjelm; c.beginPath(); c.arc(-.03, -.02, .27, Math.PI * .98, Math.PI * 1.880); c.lineTo(.26, -.05); c.lineTo(-.29, .02); c.closePath(); c.fill(); c.restore();
}
function falt(c, x, y, a, F) { c.save(); c.translate(x, y); c.rotate(a); c.translate(.2, .55); c.fillStyle = F.pels; c.beginPath(); c.ellipse(-.25, -.42, .3, .36, .3, 0, 7); c.fill(); c.strokeStyle = F.mork; c.lineWidth = .14; c.lineCap = 'round'; for (const [p, q, r, s] of [[-.4, -.15, -.62, .1], [-.15, -.12, .02, .14], [-.05, -.5, .26, -.36], [-.45, -.55, -.74, -.66]]) { c.beginPath(); c.moveTo(p, q); c.lineTo(r, s); c.stroke(); } hode(c, F, -.15, -.85); c.restore(); }

function miniatyr(cv, bane, nr) { // bildet på frimerket er banen selv
  const c = cv.getContext('2d'), w = cv.width = 420, h = cv.height = 300, F = bygg(bane), b = bane.b, P = { ...DAG }, farger = [['#a9d3e4', '#3b4a6b', '#4f9d5d'], ['#f3c9a5', '#5a3a57', '#d9694a'], ['#c9c3e6', '#35355f', '#7b6cc4'], ['#bfe6dc', '#205058', '#2c9c8f']][nr % 4];
  P.himmel = farger[0]; P.jord = farger[1]; P.gress = farger[2]; P.lag = [farger[1], farger[1]]; if (nr % 4) { P.fjell = ['rgba(255,255,255,.35)', 'rgba(255,255,255,.3)', 'rgba(255,255,255,.25)']; P.sno = 'rgba(255,255,255,.4)'; } fjell(c, w, h, P, nr % 12, 0, 0, 1);
  const punkt = [...b.brev, b.maal, b.start], x0 = Math.min(...punkt.map(p => p[0])) - 4, x1 = Math.max(...punkt.map(p => p[0])) + 4, y0 = Math.min(...punkt.map(p => p[1])), y1 = Math.max(...punkt.map(p => p[1])), s = bane.hul.length ? Math.min(w / (x1 - x0), h / (y1 - y0 + 7)) : Math.min(w / Math.min(x1 - x0, 46), h / Math.min(y1 - y0 + 7, 26)), m = [Math.max(x0 + 23, Math.min(x1 - 23, (b.brev[1] || b.brev[0])[0])), (y0 + y1) / 2]; if (x1 - x0 < 46 || bane.hul.length) m[0] = (x0 + x1) / 2;
  c.save(); c.translate(w / 2, h * .56); c.scale(s, s); c.translate(-m[0], -m[1]); (b.vind || []).forEach(v => vind(c, v, P, 0)); terreng(c, F, P, 0); (b.sopp || []).forEach(q => sopp(c, q[0], q[1], 0)); (b.pigg || []).forEach(q => torn(c, q[0], q[1])); b.brev.forEach(q => brev(c, q[0], q[1], 1.7, q[2])); kasse(c, b.maal[0], b.maal[1] - .6, true); c.restore();
}
function minikart(bane, F, bredde, hoyde, D) { // hele banen i ett lite bilde. Gir bildet og en funksjon fra meter til punkter på kartet
  const b = bane.b, p = [...b.brev, b.maal, b.start], hele = bane.hul.flat(), q = hele.length ? hele : p, x0 = Math.min(...q.map(v => v[0])) - (hele.length ? 1.5 : 7), x1 = Math.max(...q.map(v => v[0])) + (hele.length ? 1.5 : 7), y0 = Math.min(...q.map(v => v[1])) - (hele.length ? 1.5 : 4), y1 = Math.max(...q.map(v => v[1])) + (hele.length ? 1.5 : 4);
  const s = Math.min(bredde / (x1 - x0), hoyde / (y1 - y0)), w = Math.max(46, (x1 - x0) * s), h = Math.max(34, (y1 - y0) * s), dx = (w - (x1 - x0) * s) / 2, dy = (h - (y1 - y0) * s) / 2, cv = document.createElement('canvas'), c = cv.getContext('2d'); cv.width = w * D; cv.height = h * D; c.scale(D, D);
  c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); c.save(); c.translate(dx, dy); c.scale(s, s); c.translate(-x0, -y0); c.fillStyle = '#7f90a8'; c.fill(F.alt, F.hule ? 'evenodd' : 'nonzero'); if (!F.hule) { c.fillRect(F.v - 60, F.topp, 60, 200); c.fillRect(F.h, F.topp, 60, 200); c.fillRect(F.v, F.bunn - .1, F.h - F.v, 60); }
  c.fillStyle = '#7b1f4b'; for (const t of b.pigg || []) c.fillRect(t[0] - .6, t[1] - .6, 1.2, 1.2); c.fillStyle = '#e2572b'; for (const t of b.sopp || []) c.fillRect(t[0] - .9, t[1] - 1, 1.8, 1); c.restore(); return { cv, w, h, sted: (x, y) => [Math.max(3, Math.min(w - 3, dx + (x - x0) * s)), Math.max(3, Math.min(h - 3, dy + (y - y0) * s))] };
}
rot.Tegn = { minikart, DAG, NATT, FIGUR, ens, bygg, fjell, terreng, brev, kasse, sopp, torn, vind, moped, falt, miniatyr };
})(self);
