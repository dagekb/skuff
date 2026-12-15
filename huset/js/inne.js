// Innredning: møbler, kjøkken, bad, lamper, stikkontakter og ting man kan trykke på (lysbrytere, peis, TV, vaskemaskin).
// Rommene er tomme på bildene i annonsen, så møblene er et forslag. Faste ting (kjøkken, bad, peis) er som på bildene.
import {
  THREE, PI, GK, GH, GL, KNE, LOFTTAK, TANH, M, boks, rboks, ror, mo, kol, rnd, spre, mat, trykkbar, dor, lerretTekstur, scene,
} from './grunn.js';
import { stikk, LOFT } from './bygning.js';

// =====================================================================
//  LYS: hver lyskilde hører til et rom og har en bryter
// =====================================================================
export const LYSKILDER = [];   // { x, y, d, farge, styrke, rekkevidde, rom }
export const ROMLYS = {};      // rom -> { paa, mat, kilder: [] }
function rom(navn) {
  if (!ROMLYS[navn]) {
    const m = M.lampe.clone(); m.userData = { ...M.lampe.userData };
    const mg = M.lampeGull.clone(); mg.userData = { ...M.lampeGull.userData };
    ROMLYS[navn] = { navn, paa: false, mat: m, matGull: mg, kilder: [] };
  }
  return ROMLYS[navn];
}
function lys(romNavn, x, y, d, styrke = 4, rekkevidde = 7, farge = 0xffd9a8) {
  const r = rom(romNavn), k = { x, y, d, farge, styrke, rekkevidde, rom: r };
  r.kilder.push(k); LYSKILDER.push(k); return k;
}
export function settRomlys(r, paa) {
  r.paa = paa; r.mat.emissiveIntensity = paa ? 2.2 : 0; r.matGull.emissiveIntensity = paa ? 1.1 : 0;
}
// Bryter på veggen. lang/c/a som stikk(): c er veggflaten, inn er retningen ut i rommet.
function bryter(lang, c, a, y, inn, romNavn, tekst) {
  const r = rom(romNavn);
  const o = lang === 'x' ? mo(a, y, c, inn > 0 ? 180 : 0) : mo(c, y, a, inn > 0 ? 270 : 90);
  const g = new THREE.Group(); g.applyMatrix4(o.M4); scene.add(g);
  // Forsiden av o vender mot rommet (lokal +z)
  const plate = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.085, 0.012), M.plastHvit); plate.position.z = 0.006;
  const vippe = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 0.01), M.plastHvit); vippe.position.z = 0.016;
  g.add(plate, vippe);
  const oppdater = () => { vippe.rotation.x = r.paa ? -0.18 : 0.18; };
  oppdater();
  trykkbar([plate, vippe], { tekst: () => `${r.paa ? 'Slå av' : 'Slå på'} lyset ${tekst || ''}`.trim(), gjor: () => { settRomlys(r, !r.paa); oppdater(); } });
  r.oppdaterBryter = r.oppdaterBryter || [];
  r.oppdaterBryter.push(oppdater);
}

// =====================================================================
//  MØBELKLOSSER
// =====================================================================
// Polygon i plan (x, d) trukket opp fra y0 til y1 (peis, hjørnebenker)
function plate(pts, y0, y1, m) {
  const s = new THREE.Shape(pts.map(([x, d]) => new THREE.Vector2(x, d)));
  const g = new THREE.ExtrudeGeometry(s, { depth: y1 - y0, bevelEnabled: false, curveSegments: 16 });
  g.applyMatrix4(new THREE.Matrix4().set(1, 0, 0, 0, 0, 0, 1, y0, 0, -1, 0, 0, 0, 0, 0, 1));
  mo(0, 0, 0).g(g, m);
}
function sofa(x, y, d, rot, w, dep = 0.92, armV = true, armH = true, m = M.sofa, puter = [M.pute, M.puteGra]) {
  const o = mo(x, y, d, rot), W = w / 2, D = dep / 2;
  o.r(-W, W, 0.1, 0.42, -D + 0.02, D, m, 0.04, true);                 // ramme
  o.r(-W + (armV ? 0.18 : 0), W - (armH ? 0.18 : 0), 0.38, 0.86, D - 0.2, D, m, 0.06);  // rygg
  if (armV) o.r(-W, -W + 0.2, 0.1, 0.64, -D, D, m, 0.07);
  if (armH) o.r(W - 0.2, W, 0.1, 0.64, -D, D, m, 0.07);
  const a0 = armV ? -W + 0.2 : -W, a1 = armH ? W - 0.2 : W, n = Math.max(1, Math.round((a1 - a0) / 0.7));
  for (let i = 0; i < n; i++) {
    const p = a0 + (a1 - a0) * i / n + 0.006, q = a0 + (a1 - a0) * (i + 1) / n - 0.006;
    o.r(p, q, 0.4, 0.53, -D + 0.01, D - 0.18, m, 0.05);                  // sete
    o.r(p + 0.02, q - 0.02, 0.53, 0.9, D - 0.24, D - 0.08, m, 0.08);     // ryggpute
  }
  for (const lx of [-W + 0.07, W - 0.07]) for (const ld of [-D + 0.09, D - 0.07]) o.s(0.022, 0.016, 0.1, lx, 0, ld, M.svart, 10);
  // Pyntputer
  for (let i = 0; i < puter.length; i++) {
    const px = (i % 2 ? 1 : -1) * (W - 0.42) + spre(0.05);
    const g = new THREE.BoxGeometry(0.44, 0.42, 0.13, 3, 3, 1); bule(g, 0.05);
    g.rotateX(-0.25); g.rotateY(spre(0.25)); g.translate(px, 0.74, -(D - 0.27)); o.g(g, puter[i]);
  }
  return o;
}
// Gjør en boks puteaktig (buler ut på midten)
function bule(g, mengde) {
  const p = g.attributes.position; g.computeBoundingBox(); const b = g.boundingBox;
  const sx = (b.max.x - b.min.x) / 2, sy = (b.max.y - b.min.y) / 2;
  for (let i = 0; i < p.count; i++) {
    const nx = p.getX(i) / sx, ny = p.getY(i) / sy, f = Math.max(0, 1 - nx * nx) * Math.max(0, 1 - ny * ny);
    p.setZ(i, p.getZ(i) * (1 + f * mengde / Math.max(0.01, Math.abs(p.getZ(i)))) );
  }
  g.computeVertexNormals();
}
function bord(x, y, d, w, dep, h, m = M.eik, rot = 0, ben = M.eik) {
  const o = mo(x, y, d, rot), W = w / 2, D = dep / 2;
  o.r(-W, W, h - 0.035, h, -D, D, m, 0.008, true);
  o.b(-W + 0.05, W - 0.05, h - 0.11, h - 0.035, -D + 0.05, -D + 0.07, ben); o.b(-W + 0.05, W - 0.05, h - 0.11, h - 0.035, D - 0.07, D - 0.05, ben);
  for (const lx of [-W + 0.06, W - 0.06]) for (const ld of [-D + 0.06, D - 0.06]) o.b(lx - 0.022, lx + 0.022, 0, h - 0.035, ld - 0.022, ld + 0.022, ben);
  return o;
}
function stol(x, y, d, rot, m = M.eik, sete = null) {
  const o = mo(x, y, d, rot);
  o.r(-0.21, 0.21, 0.43, 0.47, -0.2, 0.2, m, 0.01, true);
  if (sete) o.r(-0.19, 0.19, 0.47, 0.5, -0.18, 0.18, sete, 0.015);
  for (const lx of [-0.18, 0.18]) for (const ld of [-0.17, 0.17]) o.b(lx - 0.016, lx + 0.016, 0, 0.43, ld - 0.016, ld + 0.016, m);
  for (const lx of [-0.18, 0.18]) o.b(lx - 0.016, lx + 0.016, 0.47, 0.9, 0.155, 0.185, m);
  for (const y2 of [0.62, 0.74, 0.86]) o.r(-0.18, 0.18, y2 - 0.03, y2 + 0.03, 0.16, 0.18, m, 0.008);
}
function kontorstol(x, y, d, rot) {
  const o = mo(x, y, d, rot);
  for (let i = 0; i < 5; i++) { const a = i * 2 * PI / 5; o.ror([0, 0.06, 0], [Math.cos(a) * 0.3, 0.04, Math.sin(a) * 0.3], 0.016, M.svart); o.k(0.025, Math.cos(a) * 0.3, 0.025, Math.sin(a) * 0.3, M.svart, 1, 8); }
  o.s(0.025, 0.025, 0.4, 0, 0.06, 0, M.stal, 10);
  o.r(-0.25, 0.25, 0.44, 0.53, -0.24, 0.24, M.svartKlaer, 0.04, true);
  o.r(-0.23, 0.23, 0.6, 1.12, 0.2, 0.27, M.svartKlaer, 0.04);
  o.b(-0.03, 0.03, 0.5, 0.65, 0.22, 0.25, M.svart);
  for (const s of [-1, 1]) { o.b(s * 0.25 - 0.015, s * 0.25 + 0.015, 0.5, 0.68, -0.05, 0.0, M.svart); o.r(s * 0.25 - 0.03, s * 0.25 + 0.03, 0.68, 0.71, -0.15, 0.08, M.svart, 0.01); }
}
function seng(x, y, d, rot, w, len, dyne = M.dyne, ramme = M.hvitMatt) {
  const o = mo(x, y, d, rot), W = w / 2, L = len / 2;
  o.r(-W, W, 0.12, 0.36, -L, L, ramme, 0.015, true);
  for (const lx of [-W + 0.05, W - 0.05]) for (const ld of [-L + 0.05, L - 0.05]) o.b(lx - 0.03, lx + 0.03, 0, 0.12, ld - 0.03, ld + 0.03, ramme);
  o.r(-W + 0.03, W - 0.03, 0.36, 0.56, -L + 0.03, L - 0.03, M.sengetoy, 0.06);           // madrass
  o.r(-W - 0.03, W + 0.03, 0.12, 1.1, L - 0.08, L, M.hodegavl, 0.04, true);              // hodegavl
  // Dyne som henger litt over kantene
  o.r(-W - 0.005, W + 0.005, 0.5, 0.63, -L + 0.06, L * 0.3, dyne, 0.06);
  o.r(-W - 0.02, -W + 0.02, 0.28, 0.6, -L + 0.06, L * 0.3, dyne, 0.02); o.r(W - 0.02, W + 0.02, 0.28, 0.6, -L + 0.06, L * 0.3, dyne, 0.02);
  o.r(-W + 0.02, W - 0.02, 0.6, 0.66, L * 0.18, L * 0.42, dyne, 0.03);                   // brettet kant
  const n = w > 1.2 ? 2 : 1;
  for (let i = 0; i < n; i++) {
    const c = -W + (i + 0.5) * w / n;
    o.r(c - w / n / 2 + 0.09, c + w / n / 2 - 0.09, 0.56, 0.72, L - 0.5, L - 0.1, M.sengetoy, 0.07);
  }
  o.r(-W + 0.05, W - 0.05, 0.63, 0.67, -L + 0.12, -L + 0.55, M.pleddGra, 0.02);          // pledd ved fotenden
}
function nattbord(x, y, d, rot, m = M.hvitMatt) {
  const o = mo(x, y, d, rot);
  o.r(-0.22, 0.22, 0.06, 0.5, -0.19, 0.19, m, 0.01, true);
  for (const y2 of [0.12, 0.3]) { o.b(-0.2, 0.2, y2, y2 + 0.16, -0.195, -0.19, m); o.b(-0.05, 0.05, y2 + 0.07, y2 + 0.09, -0.21, -0.195, M.messing); }
  for (const lx of [-0.18, 0.18]) for (const ld of [-0.15, 0.15]) o.s(0.012, 0.012, 0.06, lx, 0, ld, M.messing, 6);
  return o;
}
function bordlampe(x, y, d, rom_) {
  const o = mo(x, y, d);
  o.l([[0, 0], [0.06, 0], [0.065, 0.02], [0.03, 0.05], [0.012, 0.06], [0.012, 0.25], [0, 0.25]], 0, 0, 0, M.messing, 16);
  o.l([[0.1, 0.0], [0.07, 0.17], [0.066, 0.17], [0.096, 0.0]], 0, 0.2, 0, rom_ ? rom(rom_).mat : M.lampe, 20);
}
// Garderobeskap med dører, håndtak og sokkel
function skap(x, y, d, rot, w, dep, h, m = M.hvitMatt, dorer = 2, hand = M.stal, sokkel = M.hvitMatt) {
  const o = mo(x, y, d, rot), W = w / 2, D = dep / 2;
  o.b(-W, W, 0, 0.08, -D + 0.04, D, sokkel, true);
  o.b(-W, W, 0.08, h, -D + 0.02, D, m, true);
  for (let i = 0; i < dorer; i++) {
    const p = -W + w * i / dorer + 0.002, q = -W + w * (i + 1) / dorer - 0.002;
    o.r(p, q, 0.085, h - 0.005, -D, -D + 0.022, m, 0.004);
    const hx = i % 2 ? p + 0.05 : q - 0.05;
    o.r(hx - 0.008, hx + 0.008, h * 0.42, h * 0.42 + 0.22, -D - 0.03, -D, hand, 0.006);
  }
  return o;
}
// Bokhylle med bøker
function bokrad(o, x0, x1, y, d0, d1, fyll = 0.85) {
  const farger = [M.bok1, M.bok2, M.bok3, M.bok4, M.bok5, M.bok6];
  let x = x0 + 0.01;
  while (x < x1 - 0.03) {
    if (rnd() > fyll) { x += 0.05 + rnd() * 0.1; continue; }
    const t = 0.018 + rnd() * 0.035, h = 0.17 + rnd() * 0.11, dyp = (d1 - d0) * (0.7 + rnd() * 0.25);
    if (rnd() < 0.08 && x + h < x1) { o.r(x, x + h, y, y + t, d0, d0 + dyp, farger[(rnd() * 6) | 0], 0.003); x += h + 0.01; continue; }
    o.r(x, Math.min(x1, x + t), y, y + h, d0, d0 + dyp, farger[(rnd() * 6) | 0], 0.003);
    x += t + 0.002;
  }
}
function bokhylle(x, y, d, rot, w, h, dep = 0.3, m = M.hvitMatt) {
  const o = mo(x, y, d, rot), W = w / 2, D = dep / 2;
  o.b(-W, -W + 0.02, 0, h, -D, D, m, true); o.b(W - 0.02, W, 0, h, -D, D, m, true); o.b(-W, W, 0, h, D - 0.01, D, m);
  const n = Math.round(h / 0.34);
  for (let i = 0; i <= n; i++) {
    const y2 = i * (h - 0.02) / n; o.b(-W + 0.02, W - 0.02, y2, y2 + 0.02, -D, D, m);
    if (i < n) bokrad(o, -W + 0.02, W - 0.02, y2 + 0.02, -D + 0.02, D - 0.02, 0.8);
  }
  kol(x - W, x + W, y, y + h, d - D, d + D);
  return o;
}
// Potteplante med blader
function plante(x, y, d, s = 1, potte = M.potteHvit, type = 'blad') {
  const o = mo(x, y, d);
  o.l([[0, 0], [0.065 * s, 0], [0.085 * s, 0.16 * s], [0.08 * s, 0.16 * s], [0, 0.15 * s]], 0, 0, 0, potte, 18);
  o.s(0.078 * s, 0.078 * s, 0.005, 0, 0.145 * s, 0, M.jord, 14);
  const n = type === 'gress' ? 22 : 11;
  for (let i = 0; i < n; i++) {
    const a = i / n * PI * 2 + spre(0.3), h = (0.18 + rnd() * 0.2) * s, l = (type === 'gress' ? 0.012 : 0.045) * s;
    const g = new THREE.SphereGeometry(1, 8, 4); g.scale(l, h * 0.55, l * 0.35);
    g.translate(0, h * 0.5, 0); g.rotateZ(0.35 + rnd() * 0.5); g.rotateY(a); g.translate(0, 0.15 * s, 0);
    o.g(g, rnd() < 0.5 ? M.lov : M.lovMork);
  }
}
function blomsterbukett(x, y, d, s = 1, m = M.blomst) {
  const o = mo(x, y, d);
  o.l([[0, 0], [0.04 * s, 0], [0.05 * s, 0.05 * s], [0.03 * s, 0.14 * s], [0.035 * s, 0.17 * s], [0, 0.17 * s]], 0, 0, 0, M.glass, 16);
  for (let i = 0; i < 7; i++) {
    const a = rnd() * PI * 2, r = rnd() * 0.06 * s, h = 0.26 * s + rnd() * 0.08 * s;
    o.ror([0, 0.12 * s, 0], [Math.cos(a) * r, h, Math.sin(a) * r], 0.003, M.stilk, 4);
    o.k(0.028 * s, Math.cos(a) * r, h, Math.sin(a) * r, i % 3 ? m : M.blomstHvit, 0.8, 8);
  }
}
function bilde(lang, x, y, d, w, h, tekstur, ramme = M.svart, inn = 1) {
  const m = new THREE.MeshStandardMaterial({ map: tekstur, roughness: 0.6 });
  m.userData.s = 0;
  if (lang === 'x') { boks(x - w / 2, x + w / 2, y, y + h, d - (inn > 0 ? 0 : 0.03), d + (inn > 0 ? 0.03 : 0), ramme, false); }
  else { boks(x - (inn > 0 ? 0 : 0.03), x + (inn > 0 ? 0.03 : 0), y, y + h, d - w / 2, d + w / 2, ramme, false); }
  const g = new THREE.PlaneGeometry(w - 0.07, h - 0.07);
  const me = new THREE.Mesh(g, m);
  if (lang === 'x') { me.position.set(x, y + h / 2, -(d + inn * 0.031)); me.rotation.y = inn > 0 ? PI : 0; }
  else { me.position.set(x + inn * 0.031, y + h / 2, -d); me.rotation.y = inn > 0 ? PI / 2 : -PI / 2; }
  me.scale.x = -1;   // hele huset er speilet (venstre halvdel), så bildene snus tilbake
  me.material.side = THREE.DoubleSide;
  scene.add(me);
}
// Malerier og fotografier, tegnet i nettleseren
function maleri(type) {
  return lerretTekstur(256, (g, n, m) => {
    if (type === 'fjell') {
      const gr = g.createLinearGradient(0, 0, 0, m); gr.addColorStop(0, '#9cc0d8'); gr.addColorStop(1, '#e8eef0'); g.fillStyle = gr; g.fillRect(0, 0, n, m);
      g.fillStyle = '#5d6f7d'; g.beginPath(); g.moveTo(0, m * .7); g.lineTo(n * .3, m * .3); g.lineTo(n * .5, m * .55); g.lineTo(n * .75, m * .25); g.lineTo(n, m * .6); g.lineTo(n, m); g.lineTo(0, m); g.fill();
      g.fillStyle = '#f4f6f7'; g.beginPath(); g.moveTo(n * .25, m * .37); g.lineTo(n * .3, m * .3); g.lineTo(n * .36, m * .38); g.fill(); g.beginPath(); g.moveTo(n * .7, m * .32); g.lineTo(n * .75, m * .25); g.lineTo(n * .8, m * .33); g.fill();
      g.fillStyle = '#3f5a3a'; g.fillRect(0, m * .82, n, m * .18);
    } else if (type === 'hav') {
      const gr = g.createLinearGradient(0, 0, 0, m); gr.addColorStop(0, '#f3c48a'); gr.addColorStop(0.5, '#e98a6a'); gr.addColorStop(0.52, '#38607e'); gr.addColorStop(1, '#1f3b52'); g.fillStyle = gr; g.fillRect(0, 0, n, m);
      g.fillStyle = 'rgba(255,230,180,.8)'; g.beginPath(); g.arc(n * .6, m * .48, n * .08, PI, 0); g.fill();
      for (let i = 0; i < 30; i++) { g.fillStyle = `rgba(255,220,170,${rnd() * .5})`; g.fillRect(n * .45 + rnd() * n * .3, m * .55 + rnd() * m * .3, 8 + rnd() * 20, 1.5); }
    } else if (type === 'abstrakt') {
      g.fillStyle = '#efe9df'; g.fillRect(0, 0, n, m);
      for (const [c, x, y, r] of [['#c9873a', .3, .4, .25], ['#2f4f6d', .65, .55, .3], ['#b6463c', .5, .25, .12], ['#e2c27a', .75, .2, .1]]) { g.fillStyle = c; g.globalAlpha = .85; g.beginPath(); g.arc(n * x, m * y, n * r, 0, PI * 2); g.fill(); }
      g.globalAlpha = 1; g.strokeStyle = '#222'; g.lineWidth = 3; g.beginPath(); g.moveTo(n * .1, m * .8); g.bezierCurveTo(n * .4, m * .6, n * .6, m * .95, n * .9, m * .7); g.stroke();
    } else {   // svart-hvitt foto av kysten
      const gr = g.createLinearGradient(0, 0, 0, m); gr.addColorStop(0, '#d9d9d9'); gr.addColorStop(0.55, '#8d8d8d'); gr.addColorStop(1, '#3a3a3a'); g.fillStyle = gr; g.fillRect(0, 0, n, m);
      g.fillStyle = '#2a2a2a'; g.beginPath(); g.moveTo(0, m * .6); g.quadraticCurveTo(n * .3, m * .45, n * .55, m * .62); g.lineTo(n, m * .58); g.lineTo(n, m); g.lineTo(0, m); g.fill();
      g.fillStyle = '#f0f0f0'; g.fillRect(n * .7, m * .45, n * .05, m * .15); g.fillStyle = '#b00'; g.fillRect(n * .7, m * .43, n * .05, m * .03);
    }
  }, 192);
}

// =====================================================================
//  KJØKKENINNREDNING (bjørk, Ikea 2003): profilerte fronter, glassdører, benkeplate i granittlook
// =====================================================================
// Front med ramme (profilert) eller glass. o: lokal mo med fronten mot lav d.
function front(o, x0, x1, y0, y1, dF, type = 'dor', handtak = 'v') {
  const t = 0.02, r = 0.055;
  o.r(x0, x1, y0, y1, dF - t, dF, M.bjorkInnr, 0.003);
  if (type === 'glass') {
    o.b(x0 + r, x1 - r, y0 + r, y1 - r, dF - t - 0.002, dF - t + 0.008, M.glassFrost);
    for (let yy = y0 + r + 0.06; yy < y1 - r - 0.03; yy += 0.09) o.b(x0 + r, x1 - r, yy, yy + 0.006, dF - t - 0.003, dF - t, M.bjorkInnr);
  } else {
    o.b(x0 + r, x1 - r, y0 + r, y1 - r, dF - t + 0.004, dF - t + 0.006, M.bjorkInnr);   // fordypning
    o.b(x0 + r - 0.006, x1 - r + 0.006, y0 + r - 0.006, y1 - r + 0.006, dF - t - 0.002, dF - t + 0.0045, M.bjorkInnr);
  }
  // Bøylehåndtak i stål
  if (handtak === 'v') { const hx = x1 - 0.045; o.b(hx - 0.006, hx + 0.006, (y0 + y1) / 2 - 0.08, (y0 + y1) / 2 + 0.08, dF - t - 0.03, dF - t - 0.018, M.stal); for (const s of [-1, 1]) o.b(hx - 0.005, hx + 0.005, (y0 + y1) / 2 + s * 0.075 - 0.005, (y0 + y1) / 2 + s * 0.075 + 0.005, dF - t - 0.03, dF - t, M.stal); }
  else if (handtak === 'h') { const hy = y1 - 0.05, m = (x0 + x1) / 2; o.b(m - 0.09, m + 0.09, hy - 0.006, hy + 0.006, dF - t - 0.03, dF - t - 0.018, M.stal); for (const s of [-1, 1]) o.b(m + s * 0.085 - 0.005, m + s * 0.085 + 0.005, hy - 0.005, hy + 0.005, dF - t - 0.03, dF - t, M.stal); }
  else if (handtak === 'hv') { const hx = x0 + 0.045; o.b(hx - 0.006, hx + 0.006, (y0 + y1) / 2 - 0.08, (y0 + y1) / 2 + 0.08, dF - t - 0.03, dF - t - 0.018, M.stal); for (const s of [-1, 1]) o.b(hx - 0.005, hx + 0.005, (y0 + y1) / 2 + s * 0.075 - 0.005, (y0 + y1) / 2 + s * 0.075 + 0.005, dF - t - 0.03, dF - t, M.stal); }
}
// Underskap langs en vegg: moduler = [[bredde, type], ...], type 'dor', 'dor2', 'skuff', 'oppvask', 'komfyr'
function underskap(x, d, rot, moduler, dyp = 0.6, hoyde = 0.88, benk = true) {
  const w = moduler.reduce((s, [b]) => s + b, 0), o = mo(x, 0, d, rot), D = dyp / 2;
  o.b(-w / 2, w / 2, 0, 0.1, -D + 0.05, D, M.svartMatt, true);           // sokkel
  o.b(-w / 2, w / 2, 0.1, hoyde - 0.04, -D + 0.02, D, M.bjorkInnr, true);  // skrog
  let x0 = -w / 2;
  for (const [b, type] of moduler) {
    const x1 = x0 + b, dF = -D + 0.02;
    if (type === 'skuff') { const h = (hoyde - 0.14) / 4; for (let i = 0; i < 4; i++) front(o, x0 + 0.002, x1 - 0.002, 0.1 + i * h + 0.002, 0.1 + (i + 1) * h - 0.002, dF, 'dor', 'h'); }
    else if (type === 'skuff3') { const hs = [0.36, 0.2, 0.18]; let yy = 0.1; for (const h of hs) { front(o, x0 + 0.002, x1 - 0.002, yy + 0.002, yy + h - 0.002, dF, 'dor', 'h'); yy += h; } }
    else if (type === 'dor2') { front(o, x0 + 0.002, (x0 + x1) / 2 - 0.002, 0.102, hoyde - 0.042, dF, 'dor', 'v'); front(o, (x0 + x1) / 2 + 0.002, x1 - 0.002, 0.102, hoyde - 0.042, dF, 'dor', 'hv'); }
    else if (type === 'oppvask') { front(o, x0 + 0.002, x1 - 0.002, 0.102, hoyde - 0.042, dF, 'dor', 'h'); }
    else front(o, x0 + 0.002, x1 - 0.002, 0.102, hoyde - 0.042, dF, 'dor', 'v');
    x0 = x1;
  }
  if (benk) {
    o.r(-w / 2, w / 2, hoyde - 0.04, hoyde, -D - 0.02, D, M.granitt, 0.006);
    o.b(-w / 2, w / 2, hoyde - 0.045, hoyde - 0.035, -D - 0.021, -D - 0.015, M.svart);
  }
  return { o, w };
}
function overskap(x, d, rot, moduler, y0 = 1.45, y1 = 2.2, dyp = 0.35) {
  const w = moduler.reduce((s, [b]) => s + b, 0), o = mo(x, 0, d, rot), D = dyp / 2;
  o.b(-w / 2, w / 2, y0, y1, -D + 0.02, D, M.bjorkInnr);
  o.b(-w / 2, w / 2, y1, 2.4, -D + 0.02, D, M.bjorkInnr);           // lukket opp til taket
  let x0 = -w / 2;
  for (const [b, type] of moduler) {
    const x1 = x0 + b, dF = -D + 0.02;
    if (type === 'glass2') { front(o, x0 + 0.002, (x0 + x1) / 2 - 0.002, y0 + 0.002, y1 - 0.002, dF, 'glass', 'v'); front(o, (x0 + x1) / 2 + 0.002, x1 - 0.002, y0 + 0.002, y1 - 0.002, dF, 'glass', 'hv'); }
    else front(o, x0 + 0.002, x1 - 0.002, y0 + 0.002, y1 - 0.002, dF, type === 'glass' ? 'glass' : 'dor', 'v');
    x0 = x1;
  }
  // Lysrør under overskapene
  o.b(-w / 2 + 0.05, w / 2 - 0.05, y0 - 0.025, y0, -D + 0.04, -D + 0.08, rom('Kjøkkenet').mat);
  return o;
}

// =====================================================================
//  ROMMENE
// =====================================================================
export const AKTIVE = {};   // ting som beveger seg: peis, tv, vaskemaskin
export function byggMobler() {
  stue(); kjokken(); entre(); bad(); loft(); kjeller();
}

// ---------- Stua ----------
function stue() {
  // Hjørnepeis (hvit, pusset) i hjørnet mellom skilleveggen og kjøkkenveggen
  const P0 = 3.55;
  plate([[0, P0], [1.15, P0], [1.15, P0 + 0.18], [0.18, P0 + 1.15], [0, P0 + 1.15]], 0, 0.06, M.betong);                  // gulvplate
  plate([[0, P0], [0.92, P0], [0.92, P0 + 0.16], [0.16, P0 + 0.92], [0, P0 + 0.92]], 0.06, 1.25, M.hvit);                // brennkammer
  plate([[0, P0], [0.97, P0], [0.97, P0 + 0.2], [0.2, P0 + 0.97], [0, P0 + 0.97]], 1.25, 1.31, M.hvit);                  // hylle
  plate([[0, P0], [0.72, P0], [0.72, P0 + 0.12], [0.12, P0 + 0.72], [0, P0 + 0.72]], 1.31, 2.4, M.hvit);                 // kappe opp til taket
  kol(0, 0.92, 0, 1.3, P0, P0 + 0.92);
  // Glassdøra på den skrå fronten: posisjon midt på diagonalen, vendt mot rommet
  const cx = (0.92 + 0.16) / 2, cd = P0 + (0.16 + 0.92) / 2, vinkel = 3 * PI / 4;
  const peis = new THREE.Group(); peis.position.set(cx, 0, -cd); peis.rotation.y = vinkel; scene.add(peis);
  // Lokalt: +z ut mot rommet. Brennkammer (mørkt), flammer, glass og ramme.
  const kammerTex = lerretTekstur(128, (g, n) => {
    g.fillStyle = '#141210'; g.fillRect(0, 0, n, n);
    for (let y = 0; y < n; y += 14) for (let x = (y / 14) % 2 * 16; x < n; x += 32) { g.fillStyle = `rgb(${40 + rnd() * 15},${33 + rnd() * 10},${28})`; g.fillRect(x + 1, y + 1, 30, 12); }
    g.fillStyle = '#2a2420'; g.fillRect(0, n * 0.82, n, n * 0.18);
  });
  const kammer = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.62), new THREE.MeshStandardMaterial({ map: kammerTex, roughness: 1 }));
  kammer.position.set(0, 0.68, 0.005); peis.add(kammer);
  for (const [lx, ly, rz] of [[-0.1, 0.42, 0.3], [0.08, 0.42, -0.25], [0, 0.46, 0.05]]) {
    const ved = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, 0.34, 8), M.ved); ved.rotation.z = PI / 2 + rz; ved.position.set(lx, ly, 0.04); peis.add(ved);
  }
  // Flammer: animert tekstur på et plan, med additiv blanding
  const ild = document.createElement('canvas'); ild.width = 128; ild.height = 128;
  const ildTex = new THREE.CanvasTexture(ild); ildTex.colorSpace = THREE.SRGBColorSpace;
  const ildMat = new THREE.MeshBasicMaterial({ map: ildTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
  const flamme = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.5), ildMat); flamme.position.set(0, 0.66, 0.07); peis.add(flamme);
  const glass = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 0.58), new THREE.MeshStandardMaterial({ color: 0x20262b, transparent: true, opacity: 0.28, roughness: 0.04, metalness: 0.3 }));
  glass.position.set(0, 0.68, 0.11); peis.add(glass);
  const svart = (w, h, x, y) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.03), M.jern); m.position.set(x, y, 0.1); m.castShadow = true; peis.add(m); return m; };
  const rammer = [svart(0.66, 0.05, 0, 0.36), svart(0.66, 0.05, 0, 1.0), svart(0.05, 0.64, -0.31, 0.68), svart(0.05, 0.64, 0.31, 0.68), svart(0.03, 0.12, 0.27, 0.7)];
  const glod = lys('Peisen', cx + 0.25, 0.7, cd + 0.25, 0, 6, 0xff9a4a);
  glod.ekstra = true;
  const P = { paa: false, t: 0, glod, ildTex, ild, flamme };
  P.sett = paa => { P.paa = paa; flamme.visible = paa; glod.styrke = paa ? 3 : 0; };
  P.oppdater = (dt) => {
    if (!P.paa) return;
    P.t += dt; P.u = (P.u || 0) + dt;
    glod.styrke = 2.6 + Math.sin(P.t * 13) * 0.4 + Math.sin(P.t * 7.3) * 0.5;
    if (P.u < 1 / 24) return;   // flammene tegnes 24 ganger i sekundet
    P.u = 0;
    const g = ild.getContext('2d'), n = 128;
    g.clearRect(0, 0, n, n);
    for (let i = 0; i < 14; i++) {
      const x = n * (0.2 + 0.6 * ((i * 0.37 + Math.sin(P.t * 2.1 + i)) % 1 + 1) % 1), h = n * (0.35 + 0.35 * (0.5 + 0.5 * Math.sin(P.t * 7 + i * 1.7)));
      const gr = g.createRadialGradient(x, n * 0.82, 2, x, n * 0.82 - h * 0.4, h * 0.55);
      gr.addColorStop(0, 'rgba(255,240,180,.95)'); gr.addColorStop(0.35, 'rgba(255,160,40,.7)'); gr.addColorStop(1, 'rgba(200,40,0,0)');
      g.fillStyle = gr; g.beginPath(); g.ellipse(x, n * 0.82 - h * 0.35, n * 0.09, h * 0.45, 0, 0, PI * 2); g.fill();
    }
    ildTex.needsUpdate = true;
  };
  P.sett(false);
  trykkbar([glass, flamme, ...rammer], { tekst: () => P.paa ? 'Slukk i peisen' : 'Tenn opp i peisen', gjor: () => P.sett(!P.paa) });
  AKTIVE.peis = P;
  // Vedkurv og peissett ved siden av
  const vk = mo(1.25, 0, 3.8); vk.l([[0.2, 0], [0.22, 0.3], [0.2, 0.3], [0, 0.02]], 0, 0, 0, M.jern, 18);
  for (let i = 0; i < 6; i++) vk.sl(0.04, 0.36, spre(0.08), 0.12 + (i % 3) * 0.07, spre(0.08), 'x', M.ved, 8);
  const ps = mo(0.12, 0, 4.75); ps.s(0.1, 0.1, 0.02, 0, 0, 0, M.jern, 12); ps.s(0.01, 0.01, 0.65, 0, 0, 0, M.jern, 6);
  for (const a of [0, 2.1, 4.2]) ps.ror([0, 0.62, 0], [Math.cos(a) * 0.05, 0.08, Math.sin(a) * 0.05], 0.006, M.jern, 5);

  // TV på den blå veggen, med benk under, og vegghylle
  const tvB = mo(0.25, 0, 5.75, 90);
  tvB.r(-0.9, 0.9, 0.12, 0.5, -0.2, 0.2, M.eik, 0.01, true);
  for (const lx of [-0.85, 0.85]) tvB.b(lx - 0.02, lx + 0.02, 0, 0.12, -0.15, 0.15, M.svart);
  for (let i = 0; i < 3; i++) { const p = -0.9 + i * 0.6; tvB.b(p + 0.005, p + 0.595, 0.14, 0.48, -0.205, -0.2, M.eik); tvB.b(p + 0.27, p + 0.33, 0.44, 0.452, -0.215, -0.205, M.svart); }
  tvB.b(-0.4, 0.4, 0.5, 0.56, -0.12, 0.05, M.svart);   // lydplanke
  const tvG = new THREE.Group(); tvG.position.set(0.03, 1.25, -5.75); tvG.rotation.y = PI / 2; scene.add(tvG);
  const ramme = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.84, 0.045), M.svartBlank); ramme.castShadow = true; tvG.add(ramme);
  const tvCanvas = document.createElement('canvas'); tvCanvas.width = 256; tvCanvas.height = 144;
  const tvTex = new THREE.CanvasTexture(tvCanvas); tvTex.colorSpace = THREE.SRGBColorSpace;
  const skjerm = new THREE.Mesh(new THREE.PlaneGeometry(1.41, 0.8), new THREE.MeshStandardMaterial({ color: 0x050607, roughness: 0.1, metalness: 0.2, emissiveMap: tvTex, emissive: 0xffffff, emissiveIntensity: 0 }));
  skjerm.position.z = 0.0235; skjerm.scale.x = -1; tvG.add(skjerm);
  const tvLys = lys('TV', 0.9, 1.2, 5.75, 0, 4, 0x9fc4ff); tvLys.ekstra = true;
  const TV = { paa: false, t: 0 };
  TV.sett = paa => { TV.paa = paa; skjerm.material.emissiveIntensity = paa ? 1.4 : 0; tvLys.styrke = paa ? 0.8 : 0; };
  TV.oppdater = dt => {
    if (!TV.paa) return; TV.t += dt; TV.u = (TV.u || 0) + dt;
    if (TV.u < 1 / 24) return;
    TV.u = 0;
    const g = tvCanvas.getContext('2d'), w = 256, h = 144, t = TV.t;
    // Et rolig naturprogram: fjord med båt og skyer som driver
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#6fa7d6'); gr.addColorStop(0.55, '#cfe4f0'); gr.addColorStop(0.56, '#2f5f7a'); gr.addColorStop(1, '#1b3a4e');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.fillStyle = '#4b6a4a'; g.beginPath(); g.moveTo(0, 80); g.lineTo(50, 45); g.lineTo(95, 70); g.lineTo(150, 38); g.lineTo(210, 72); g.lineTo(256, 55); g.lineTo(256, 81); g.lineTo(0, 81); g.fill();
    for (let i = 0; i < 4; i++) { const x = ((t * 6 + i * 80) % 330) - 40; g.fillStyle = 'rgba(255,255,255,.85)'; g.beginPath(); g.ellipse(x, 20 + i * 6, 22, 7, 0, 0, PI * 2); g.ellipse(x + 15, 17 + i * 6, 15, 6, 0, 0, PI * 2); g.fill(); }
    const bx = ((t * 12) % 300) - 30; g.fillStyle = '#e9e5da'; g.fillRect(bx, 92, 26, 6); g.fillStyle = '#b33'; g.fillRect(bx + 8, 86, 8, 6);
    for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(255,255,255,${0.15 + 0.15 * Math.sin(t * 3 + i)})`; g.fillRect((i * 37 + t * 20) % w, 85 + (i * 13) % 55, 6, 1); }
    tvTex.needsUpdate = true;
  };
  TV.sett(false);
  trykkbar([ramme, skjerm], { tekst: () => TV.paa ? 'Slå av TV-en' : 'Slå på TV-en', gjor: () => TV.sett(!TV.paa) });
  AKTIVE.tv = TV;
  // Lang vegghylle på den blå veggen (som på bildet), med pynt
  boks(0, 0.22, 1.72, 1.745, 4.75, 6.75, M.hvitMatt, false);
  const hy = mo(0.11, 1.745, 0); bokrad(mo(0.11, 1.745, 6.15, 90), -0.5, 0.15, 0, -0.08, 0.08, 0.9);
  hy.l([[0, 0], [0.05, 0], [0.06, 0.12], [0.03, 0.2], [0, 0.2]], 0, 0, 5.0, M.potteHvit, 16);
  plante(0.11, 1.745, 5.35, 0.7, M.potteGra);
  bilde('d', 0, 1.78, 5.7, 0.5, 0.36, maleri('fjell'), M.svart, 1);
  // Sofa langs gavlen, med bord, teppe og lenestol
  sofa(4.92, 0, 5.6, 270, 2.3, 0.95, true, true, M.sofa, [M.puteGul, M.pute, M.puteGra]);
  boks(4.5, 4.85, 0.53, 0.555, 4.75, 5.3, M.pledd, false);
  const tp = mo(3.05, 0, 5.6); tp.r(-1.35, 1.35, 0, 0.012, -1.05, 1.05, M.teppe, 0.004);
  bord(3.75, 0, 5.6, 1.2, 0.7, 0.45, M.eik, 90, M.eik);
  const sb = mo(3.75, 0.45, 5.6); sb.b(-0.2, 0.2, 0, 0.012, -0.35, 0.35, M.duk);
  blomsterbukett(3.75, 0.462, 5.4, 1, M.blomst);
  sb.r(-0.12, 0.08, 0.012, 0.03, 0.05, 0.3, M.bok2, 0.004); sb.r(-0.1, 0.1, 0.03, 0.045, 0.08, 0.28, M.bok3, 0.004);
  sb.l([[0, 0], [0.04, 0], [0.042, 0.09], [0, 0.09]], 0.1, 0.012, -0.2, M.porselen, 16);
  // Lenestol mot peisen
  const ls = mo(1.65, 0, 4.85, 225);
  ls.r(-0.4, 0.4, 0.1, 0.42, -0.38, 0.38, M.sofaLys, 0.05, true); ls.r(-0.4, 0.4, 0.38, 0.95, 0.22, 0.38, M.sofaLys, 0.06);
  ls.r(-0.4, -0.31, 0.1, 0.62, -0.38, 0.38, M.sofaLys, 0.04); ls.r(0.31, 0.4, 0.1, 0.62, -0.38, 0.38, M.sofaLys, 0.04);
  ls.r(-0.32, 0.32, 0.4, 0.52, -0.36, 0.2, M.sofaLys, 0.05);
  for (const lx of [-0.33, 0.33]) for (const ld of [-0.31, 0.31]) ls.s(0.018, 0.012, 0.1, lx, 0, ld, M.eik, 8);
  // Gulvlampe bak lenestolen
  const gl = mo(1.25, 0, 4.4); gl.s(0.14, 0.15, 0.02, 0, 0, 0, M.svart, 18); gl.s(0.012, 0.012, 1.45, 0, 0.02, 0, M.svart, 8);
  gl.l([[0.2, 0], [0.13, 0.25], [0.125, 0.25], [0.195, 0]], 0, 1.3, 0, rom('Stua').mat, 22);
  // Pendellamper foran vinduene, og taklampe
  for (const x of [1.8, 3.3]) { const p = mo(x, 2.4, 7.15); p.s(0.004, 0.004, 0.6, 0, -0.6, 0, M.svart, 4); p.l([[0.002, 0.18], [0.04, 0.17], [0.11, 0.05], [0.13, 0], [0.125, 0], [0.105, 0.05], [0.035, 0.16], [0, 0.17]], 0, -0.78, 0, rom('Stua').mat, 24); }
  const tl = mo(2.7, 2.4, 5.5); tl.l([[0, 0], [0.24, 0], [0.22, -0.05], [0.15, -0.09], [0, -0.1]], 0, 0, 0, rom('Stua').mat, 28); tl.s(0.25, 0.25, 0.012, 0, -0.012, 0, M.messing, 28);
  lys('Stua', 2.7, 2.0, 5.5, 4.5, 8); lys('Stua', 2.5, 1.6, 7.0, 3, 6);
  // Persienner (plissé) i øvre del av vinduene, som på bildet
  for (const [a, b] of [[1.2, 2.45], [2.65, 3.9]]) {
    boks(a, b, 1.6, 2.0, 7.47, 7.49, M.lerret, false);
    for (let y = 1.62; y < 2.0; y += 0.03) boks(a, b, y, y + 0.004, 7.465, 7.47, M.hvitMatt, false);
    boks(a, b, 1.98, 2.06, 7.45, 7.5, M.plastHvit, false);
  }
  // Planter i vinduskarmen
  plante(1.5, 0.85, 7.45, 0.9, M.potteHvit); plante(3.6, 0.85, 7.45, 0.8, M.potte, 'gress'); blomsterbukett(2.2, 0.85, 7.47, 0.8, M.blomstLilla);
  // Bilder på grå vegg mot gavlen
  bilde('d', 5.4, 1.3, 5.6, 0.8, 0.55, maleri('svarthvitt'), M.svart, -1);
  // Stikkontakter og bryter (som på bildene)
  stikk('d', 0, 4.9, 0.3, 1); stikk('d', 0, 6.4, 0.3, 1); stikk('x', 7.5, 1.0, 0.3, -1); stikk('x', 7.5, 3.0, 0.3, -1);
  stikk('d', 5.4, 4.4, 0.3, -1); stikk('x', 3.55, 2.2, 0.3, 1);
  bryter('x', 3.55, 4.45, 1.05, 1, 'Stua', 'i stua');
  // Søppelbøtte? Nei: dørmatte innenfor terrassedøra
  boks(4.35, 5.1, 0, 0.012, 6.95, 7.45, M.teppeMork, false);
}

// ---------- Kjøkkenet ----------
function kjokken() {
  // Benkerekke langs skilleveggen (fronter mot +x): åpen hylle, høyskap med stekeovn og mikro, så benk med koketopp
  // Høyskap ved vinduet
  const hs = mo(0.3, 0, 0.62, 90);
  hs.b(-0.3, 0.3, 0, 0.1, -0.25, 0.3, M.svartMatt, true); hs.b(-0.3, 0.3, 0.1, 2.4, -0.28, 0.3, M.bjorkInnr, true);
  front(hs, -0.298, 0.298, 0.1, 0.5, -0.28, 'dor', 'h'); front(hs, -0.298, 0.298, 0.5, 0.82, -0.28, 'dor', 'h');
  hs.r(-0.295, 0.295, 0.83, 1.42, -0.31, -0.28, M.svartBlank, 0.005); hs.b(-0.24, 0.24, 0.92, 1.25, -0.312, -0.305, M.glassMork);
  hs.b(-0.25, 0.25, 1.33, 1.345, -0.34, -0.31, M.stal); for (const s of [-1, 1]) hs.b(s * 0.24 - 0.006, s * 0.24 + 0.006, 1.33, 1.345, -0.34, -0.31, M.stal);
  for (let i = 0; i < 4; i++) hs.s(0.012, 0.012, 0.015, -0.2 + i * 0.05, 1.37, -0.3, M.stal, 10);
  hs.r(-0.295, 0.295, 1.45, 1.8, -0.31, -0.28, M.stal, 0.005); hs.b(-0.25, 0.12, 1.5, 1.75, -0.312, -0.305, M.glassMork); hs.b(0.16, 0.26, 1.55, 1.7, -0.315, -0.31, M.svart);
  front(hs, -0.298, 0.298, 1.82, 2.38, -0.28, 'dor', 'v');
  // Åpen hjørnehylle helt ute ved vinduet
  const ah = mo(0.3, 0, 0.16, 90);
  ah.b(-0.15, 0.15, 0, 2.38, 0.27, 0.3, M.bjorkInnr);
  for (let y = 0.1; y < 2.3; y += 0.3) { ah.r(-0.15, 0.15, y, y + 0.018, -0.25, 0.28, M.bjorkInnr, 0.004); }
  plante(0.25, 1.32, 0.12, 0.55, M.potteHvit); ah.l([[0, 0], [0.05, 0], [0.05, 0.12], [0, 0.12]], 0.1, 1.62, 0, M.porselen, 14);
  // Benken langs skilleveggen (d 0,92–3,45), fronter mot +x
  underskap(0.3, 2.185, 90, [[0.5, 'skuff'], [0.6, 'skuff3'], [0.6, 'dor'], [0.83, 'dor2']], 0.6);
  // Induksjonstopp og kjøkkenvifte (pyramide i stål)
  boks(0.08, 0.58, 0.9, 0.905, 1.55, 2.15, M.svartBlank, false);
  for (const [px, pd, r] of [[0.2, 1.7, 0.09], [0.2, 2.0, 0.075], [0.45, 1.7, 0.075], [0.45, 2.0, 0.09]]) { const k = mo(px, 0.905, pd); k.t(r, 0.002, 0, 0.0005, 0, M.plastGra, true, 32); }
  const vf = mo(0.26, 1.55, 1.85);
  vf.l([[0.001, 0], [0.32, 0], [0.32, 0.05], [0.1, 0.38], [0.1, 0.38]], 0, 0, 0, M.stal, 4);
  vf.s(0.1, 0.1, 0.48, 0, 0.38, 0, M.stal, 4);
  vf.b(-0.2, 0.2, -0.002, 0.004, -0.2, 0.2, M.metall);
  // Overskap med glassfelt
  overskap(0.18, 1.2, 90, [[0.55, 'glass']], 1.45, 2.2);
  overskap(0.18, 2.88, 90, [[0.55, 'glass2'], [0.55, 'dor']].slice(0, 2), 1.45, 2.2);
  // Stålplate som sprutvegg over benken
  boks(0, 0.008, 0.9, 1.45, 0.92, 3.45, M.borstet, false, false);
  // Benkerekke langs veggen mot stua (fronter mot -d): oppvask med kum
  underskap(1.29, 3.15, 0, [[0.6, 'dor2'], [0.6, 'oppvask'], [0.18, 'dor']], 0.6);
  overskap(1.29, 3.275, 0, [[0.6, 'glass2'], [0.78, 'glass2']], 1.45, 2.2);
  boks(0.6, 1.97, 0.9, 1.45, 3.442, 3.45, M.borstet, false, false);
  // Oppvaskkum i stål med blandebatteri
  const kum = mo(0.92, 0.9, 3.12);
  kum.b(-0.27, 0.27, -0.002, 0.003, -0.22, 0.2, M.stal);
  kum.b(-0.25, 0.04, -0.18, 0.0035, -0.2, 0.18, M.stal); kum.b(0.06, 0.25, -0.12, 0.0035, -0.2, 0.18, M.stal);
  kum.b(-0.24, 0.03, -0.18, -0.17, -0.19, 0.17, M.metall);
  kum.s(0.025, 0.028, 0.05, 0, 0, 0.26, M.krom, 14); kum.ror([0, 0.04, 0.26], [0, 0.32, 0.26], 0.012, M.krom, 10);
  kum.t(0.08, 0.012, 0, 0.32, 0.18, M.krom, false, 16, PI); kum.ror([0.03, 0.08, 0.26], [0.03, 0.1, 0.12], 0.007, M.krom, 8);
  // Kjøleskap (dobbeldør i stål) ved døra til entreen. Dørene kan åpnes.
  const kx0 = 1.98, kx1 = 2.72, kd0 = 2.78, kd1 = 3.45;
  boks(kx0, kx1, 0, 1.82, kd0 + 0.06, kd1, { alle: M.stal, foran: M.hvitMatt }, true);
  boks(kx0 + 0.04, kx1 - 0.04, 0.78, 1.78, kd0 + 0.06, kd0 + 0.07, M.hvitMatt, false);   // innsiden
  for (const y of [1.05, 1.32, 1.55]) boks(kx0 + 0.05, kx1 - 0.05, y, y + 0.008, kd0 + 0.07, kd1 - 0.06, M.glass, false);
  const ky = (x, y, d, m, r, h) => { const o = mo(x, y, d); o.s(r, r, h, 0, 0, 0, m, 12); };
  ky(2.1, 1.058, 3.1, M.frukt2, 0.04, 0.2); ky(2.22, 1.058, 3.15, M.hvitBlank, 0.035, 0.24); rboks(2.35, 2.6, 1.058, 1.13, 2.95, 3.25, M.frukt3, 0.01);
  ky(2.5, 1.328, 3.1, M.rodt, 0.05, 0.1); rboks(2.05, 2.3, 1.328, 1.42, 2.9, 3.2, M.lerret, 0.01); ky(2.4, 1.558, 3.05, M.frukt4, 0.06, 0.07);
  for (let i = 0; i < 2; i++) { const x0 = kx0 + 0.005 + i * 0.365, x1 = x0 + 0.36; boks(x0, x1, 0.06, 0.38 + i * 0.0, kd0, kd0 + 0.06, M.stal, false); boks(x0 + 0.03, x1 - 0.03, 0.34, 0.355, kd0 - 0.03, kd0, M.krom, false); }
  boks(kx0 + 0.005, kx1 - 0.005, 0.4, 0.75, kd0, kd0 + 0.06, M.stal, false); boks(kx0 + 0.15, kx1 - 0.15, 0.7, 0.715, kd0 - 0.03, kd0, M.krom, false);
  dor({ lang: 'x', c: kd0 + 0.03, a0: kx0, a1: (kx0 + kx1) / 2, y0: 0.76, h: 1.06, hengsel: 'a', mot: '-', type: 'kjol', navn: 'kjøleskapet', vinkel: 1.1 });
  dor({ lang: 'x', c: kd0 + 0.03, a0: (kx0 + kx1) / 2, a1: kx1, y0: 0.76, h: 1.06, hengsel: 'b', mot: '-', type: 'kjol', navn: 'kjøleskapet', vinkel: 1.1 });
  boks(kx0, kx1, 1.82, 2.4, kd0 + 0.06, kd1, M.bjorkInnr); front(mo((kx0 + kx1) / 2, 0, (kd0 + kd1) / 2 + 0.03), -0.36, 0.36, 1.84, 2.38, -(kd1 - kd0) / 2 + 0.03, 'dor', 'h');
  // Småting på benken
  const bk = (x, d) => mo(x, 0.9, d);
  { const o = bk(0.3, 2.55); o.l([[0, 0], [0.08, 0], [0.085, 0.02], [0.07, 0.2], [0.03, 0.24], [0, 0.24]], 0, 0, 0, M.stal, 18); o.b(-0.01, 0.01, 0.1, 0.18, 0.07, 0.11, M.svart); }  // vannkoker
  { const o = bk(0.3, 3.1); o.r(-0.13, 0.13, 0, 0.36, -0.12, 0.15, M.svart, 0.02); o.s(0.06, 0.06, 0.1, 0, 0.01, -0.05, M.glass, 16); }       // kaffetrakter
  { const o = bk(1.62, 3.28); o.r(-0.14, 0.14, 0, 0.18, -0.07, 0.07, M.stal, 0.02); o.b(-0.1, 0.1, 0.18, 0.181, -0.04, 0.04, M.svart); }    // brødrister
  { const o = bk(0.12, 1.35); o.r(-0.02, 0.02, 0, 0.35, -0.2, 0.2, M.eik, 0.01); }                                                           // skjærefjøl
  { const o = bk(0.25, 1.2); o.l([[0, 0], [0.06, 0], [0.065, 0.16], [0, 0.16]], 0, 0, 0, M.porselen, 16); for (let i = 0; i < 5; i++) o.ror([0, 0.1, 0], [spre(0.04), 0.33, spre(0.04)], 0.008, i % 2 ? M.eik : M.svart, 5); }
  { const o = bk(1.38, 3.22); o.l([[0, 0], [0.06, 0], [0.13, 0.08], [0.125, 0.08], [0, 0.01]], 0, 0, 0, M.porselen, 20); o.k(0.04, 0.02, 0.05, 0, M.frukt1, 1, 10); o.k(0.035, -0.04, 0.05, 0.02, M.frukt3, 1, 10); o.k(0.04, 0.03, 0.06, 0.04, M.frukt4, 1, 10); o.k(0.03, -0.01, 0.09, -0.03, M.frukt2, 1.3, 10); }
  { const o = bk(1.2, 3.33); o.s(0.03, 0.03, 0.2, 0, 0, 0, M.plastHvit, 12); o.s(0.008, 0.008, 0.06, 0, 0.2, 0, M.svart, 6); }               // oppvaskmiddel
  // Spisebord med stoler ved vinduet, og hyller på veggen
  bord(1.75, 0, 1.0, 1.1, 0.75, 0.74, M.heltre, 0, M.heltre);
  stol(1.5, 0, 1.6, 0, M.heltre); stol(2.05, 0, 1.6, 0, M.heltre); stol(1.5, 0, 0.42, 180, M.heltre); stol(2.05, 0, 0.42, 180, M.heltre);
  boks(1.55, 1.95, 0.74, 0.745, 0.85, 1.15, M.lerret, false); blomsterbukett(1.75, 0.745, 1.0, 0.8, M.frukt2);
  // Vegghylle i metall og tre på veggen mot entreen
  const vh = mo(2.6, 1.0, 0.7, 270);
  for (const s of [-0.38, 0.38]) vh.b(s - 0.006, s + 0.006, 0, 0.9, 0.12, 0.13, M.svart);
  for (const y of [0.05, 0.4, 0.75]) { vh.r(-0.4, 0.4, y, y + 0.018, -0.1, 0.12, M.lerret, 0.004); }
  vh.l([[0, 0], [0.05, 0], [0.05, 0.15], [0, 0.15]], -0.2, 0.068, 0, M.porselen, 14); plante(2.6, 1.418, 0.6, 0.6, M.potteHvit); bokrad(vh, 0.0, 0.35, 0.768, -0.08, 0.08, 0.95);
  bilde('x', 2.3, 1.35, 0, 0.3, 0.24, maleri('abstrakt'), M.hvitMatt, 1);
  // Vinduet: kappe og plante
  plante(1.2, 0.95, 0.06, 0.6, M.potte); plante(1.65, 0.95, 0.06, 0.55, M.potteHvit, 'gress');
  // Innfelte spotter i furutaket
  for (const [x, d] of [[0.9, 0.8], [0.9, 2.0], [0.9, 3.0], [1.9, 0.8], [1.9, 2.0]]) { const o = mo(x, 2.4, d); o.s(0.045, 0.045, 0.006, 0, -0.006, 0, M.stal, 16); o.s(0.032, 0.032, 0.002, 0, -0.008, 0, rom('Kjøkkenet').mat, 16); }
  const tk = mo(1.6, 2.4, 1.6); tk.s(0.004, 0.004, 0.25, 0, -0.25, 0, M.svart, 4); tk.l([[0.002, 0.15], [0.09, 0.13], [0.13, 0], [0.125, 0], [0.085, 0.12], [0, 0.14]], 0, -0.4, 0, rom('Kjøkkenet').mat, 20);
  lys('Kjøkkenet', 1.4, 2.0, 1.7, 4, 6); lys('Kjøkkenet', 0.6, 1.4, 2.2, 1.5, 3);
  // Gulvmatte foran benken
  boks(0.65, 1.15, 0, 0.01, 1.3, 2.6, M.teppeMork, false);
  stikk('d', 0.008, 1.0, 1.1, 1); stikk('x', 3.442, 0.75, 1.1, -1); stikk('x', 0, 2.5, 0.3, 1);
  bryter('d', 2.75, 1.82, 1.05, -1, 'Kjøkkenet', 'i kjøkkenet');
}

// ---------- Entreen ----------
function entre() {
  // Knagger med jakker på veggen mot kjøkkenet, skohylle og benk under
  boks(2.85, 2.87, 1.55, 1.65, 0.15, 1.6, M.eik, false);
  for (let d = 0.25; d < 1.6; d += 0.22) { const o = mo(2.9, 1.6, d); o.ror([-0.03, 0, 0], [0.03, 0.02, 0], 0.008, M.stal, 6); o.k(0.012, 0.035, 0.025, 0, M.stal, 1, 6); }
  const klaer = [M.blaKlaer, M.rodKlaer, M.beigeKlaer, M.svartKlaer, M.blaKlaer];
  for (let i = 0; i < 5; i++) {
    const d = 0.3 + i * 0.27, o = mo(2.97, 0.85, d, 90);
    o.r(-0.15, 0.15, 0, 0.75, -0.06, 0.06, klaer[i], 0.05);
    o.r(-0.22, -0.13, 0.25, 0.73, -0.05, 0.05, klaer[i], 0.04); o.r(0.13, 0.22, 0.25, 0.73, -0.05, 0.05, klaer[i], 0.04);
  }
  const sb = mo(3.05, 0, 0.9, 90);
  sb.r(-0.55, 0.55, 0.42, 0.46, -0.17, 0.17, M.eik, 0.01, true); sb.r(-0.5, 0.5, 0.46, 0.52, -0.15, 0.15, M.puteGra, 0.02);
  for (const lx of [-0.52, 0.52]) sb.b(lx - 0.02, lx + 0.02, 0, 0.42, -0.15, 0.15, M.eik);
  sb.b(-0.52, 0.52, 0.15, 0.17, -0.15, 0.15, M.eik);
  for (let i = 0; i < 4; i++) { const x = -0.4 + i * 0.26; sb.r(x - 0.05, x + 0.05, 0.17, 0.27, -0.13, 0.13, i % 2 ? M.svart : M.beigeKlaer, 0.03); sb.r(x - 0.12 + 0.13, x + 0.12 - 0.13 + 0.09, 0, 0.1, -0.13, 0.13, i % 2 ? M.gummi : M.blaKlaer, 0.03); }
  // Speil og varmepumpe
  const sp = mo(4.42, 1.0, 1.75, 270); sp.r(-0.3, 0.3, 0, 0.9, -0.02, 0, M.eik, 0.01); sp.b(-0.27, 0.27, 0.03, 0.87, -0.021, -0.02, M.speil);
  const vp = mo(1.6, 2.0, 3.66, 180); vp.r(-0.45, 0.45, 0, 0.3, -0.11, 0.11, M.plastHvit, 0.04); vp.b(-0.4, 0.4, 0.02, 0.05, -0.115, -0.105, M.plastGra);
  for (let x = -0.38; x < 0.38; x += 0.02) vp.b(x, x + 0.008, 0.05, 0.08, -0.112, -0.105, M.plastGra);
  vp.b(0.3, 0.38, 0.2, 0.22, -0.112, -0.11, M.plastBla);
  // Sikringsskap
  const fs = mo(4.42, 1.5, 2.6, 270); fs.r(-0.22, 0.22, 0, 0.5, -0.1, 0, M.plastHvit, 0.01); fs.b(-0.2, 0.2, 0.02, 0.48, -0.105, -0.1, M.hvitMatt);
  // Dørmatte, taklampe og bryter
  boks(3.05, 3.65, 0.007, 0.018, 0.15, 0.6, M.teppeMork, false);
  const tl = mo(3.6, 2.4, 1.6); tl.l([[0, 0], [0.17, 0], [0.16, -0.04], [0.1, -0.07], [0, -0.08]], 0, 0, 0, rom('Entreen').mat, 24);
  lys('Entreen', 3.6, 2.0, 1.6, 3, 6);
  bryter('x', 0, 3.95, 1.05, 1, 'Entreen', 'i entreen'); stikk('d', 2.85, 2.9, 0.3, 1);
  // Lys over kjellertrappa
  const kl = mo(4.95, -0.2, 1.6); kl.l([[0, 0], [0.1, 0], [0.09, -0.05], [0, -0.06]], 0, 0, 0, rom('Kjellergangen').mat, 16);
  // Lampe over trappa (loft)
  const tr = mo(4.95, LOFTTAK, 1.9); tr.l([[0, 0], [0.14, 0], [0.13, -0.05], [0, -0.06]], 0, 0, 0, rom('Gangen').mat, 18);
  lys('Gangen', 4.9, 4.4, 1.9, 2.5, 6);
}

// ---------- Badet ----------
function bad() {
  const y = GL, [bx0, bx1] = LOFT.bad;   // 0–2,4 og d 0–2,35
  // Blått flisbord rundt hele rommet, og en blå stripe opp ved badekaret (som på bildene)
  const bord_ = (x0, x1, d0, d1) => boks(x0, x1, y + 1.12, y + 1.22, d0, d1, M.badBla, false, false);
  bord_(0, 0.004, 0, 3.45); bord_(2.396, 2.4, 0, 2.35); bord_(0.75, 2.4, 2.346, 2.35); bord_(0, 2.4, 0, 0.004);
  bord_(0, 0.75, 3.446, 3.45); bord_(0.746, 0.75, 2.35, 2.55); bord_(0.746, 0.75, 3.37, 3.45);   // rundt enden av gangen
  boks(1.75, 1.9, y, KNE + 0.3, 0, 0.004, M.badBla, false, false);
  // Innebygd boblebadekar under vinduet (langs fasaden), med blå flis på fronten
  const k0 = 0.02, k1 = 1.72, kd = 0.78;
  boks(k0, k1, y, y + 0.5, 0, kd, { alle: M.badHvit, foran: M.badHvit, bak: M.badHvit, topp: M.badBla }, true);
  boks(k0, k1, y, y + 0.12, kd - 0.004, kd, M.badBla, false, false);
  boks(k0 + 0.6, k0 + 0.9, y + 0.15, y + 0.32, kd - 0.006, kd, M.plastHvit, false, false);   // inspeksjonsluke
  const kar = mo((k0 + k1) / 2, y + 0.5, kd / 2);
  kar.r(-0.8, 0.8, 0, 0.03, -0.36, 0.36, M.porselen, 0.02);
  kar.r(-0.74, 0.74, -0.38, 0.032, -0.3, 0.3, M.porselen, 0.12);
  kar.b(-0.72, 0.72, -0.37, 0.034, -0.28, 0.28, mat(0xe7edf0, { r: 0.1 }));
  for (const lx of [-0.5, 0, 0.5]) kar.s(0.018, 0.018, 0.006, lx, -0.2, -0.28, M.krom, 12);
  { const o = mo(0.85, y + 0.62, 0.02); o.r(-0.06, 0.06, 0, 0.05, -0.05, 0, M.krom, 0.01); o.ror([0, 0.025, -0.05], [0, 0.025, -0.14], 0.012, M.krom); o.s(0.02, 0.02, 0.04, -0.05, 0.05, -0.03, M.krom, 10); }
  // Dusjhjørne med glass og forkrommet ramme i hjørnet mot kontoret og gangen
  const s0 = 1.5, s1 = 2.4, sd0 = 1.45, sd1 = 2.35;
  boks(s0, s1, y, y + 0.03, sd0, sd1, M.badGulvBla, false);
  const gl = mat(0xdfeef3, { trans: true, op: 0.1, r: 0.1, env: 0.08 }); gl.userData.s = 0;
  boks(s0, s0 + 0.008, y + 0.03, y + 1.95, sd0 + 0.02, sd1, gl, true, false); boks(s0, s1, y + 0.03, y + 1.95, sd0, sd0 + 0.008, gl, true, false);
  for (const [x0, x1, d0, d1] of [[s0 - 0.005, s0 + 0.02, sd0, sd0 + 0.02], [s0 - 0.005, s0 + 0.02, sd1 - 0.02, sd1], [s1 - 0.02, s1, sd0 - 0.005, sd0 + 0.015]])
    boks(x0, x1, y + 0.03, y + 1.96, d0, d1, M.krom, false);
  boks(s0, s1, y + 1.95, y + 1.97, sd0 - 0.005, sd0 + 0.015, M.krom, false); boks(s0 - 0.005, s0 + 0.015, y + 1.95, y + 1.97, sd0, sd1, M.krom, false);
  boks(s0 + 0.012, s0 + 0.03, y + 0.95, y + 1.15, sd0 + 0.25, sd0 + 0.27, M.krom, false);
  { const o = mo(2.39, y, 2.1, 180); o.b(0, 0.025, 0.9, 1.95, -0.012, 0.012, M.krom); o.b(0.0, 0.08, 1.1, 1.16, -0.03, 0.03, M.krom); o.s(0.03, 0.02, 0.18, 0.08, 1.5, 0, M.krom, 12); o.ror([0.08, 1.5, 0], [0.08, 1.2, 0], 0.008, M.svart); o.r(0.0, 0.06, 0.95, 1.05, -0.06, 0.06, M.krom, 0.01); }
  { const o = mo(2.33, y + 1.2, 1.75, 90); o.b(-0.12, 0.12, 0, 0.01, -0.06, 0.06, M.krom); o.s(0.025, 0.025, 0.18, -0.06, 0.01, 0, M.plastBla, 10); o.s(0.022, 0.022, 0.15, 0.03, 0.01, 0, M.plastHvit, 10); }
  // Vegghengt toalett med trykkplate på skilleveggen
  { const o = mo(0.18, y, 1.08, 90);
    o.r(-0.2, 0.2, 0.0, 1.05, 0.0, 0.18, M.badHvit, 0.005);
    o.r(-0.08, 0.08, 0.85, 0.99, -0.005, 0.0, M.krom, 0.01);
    o.r(-0.18, 0.18, 0.28, 0.42, -0.55, 0.0, M.porselen, 0.07); o.r(-0.17, 0.17, 0.42, 0.44, -0.55, -0.03, M.porselen, 0.015);
    o.r(-0.17, 0.17, 0.44, 0.47, -0.2, 0.0, M.porselen, 0.015);
    o.b(0.24, 0.26, 0.7, 0.72, -0.12, 0, M.krom); o.sl(0.055, 0.11, 0.25, 0.64, -0.07, 'x', M.lerret, 14); o.kol(-0.2, 0.2, 0, 0.47, -0.55, 0); }
  // Servantskap i bjørk med heldekkende servant, overskap med speil (langs veggen mot kontoret)
  for (const [sd, rom_] of [[0.42, 0], [1.12, 1]]) { const o = mo(1.9, y, sd, 270);
    o.r(-0.3, 0.3, 0.15, 0.82, 0.02, 0.48, M.bjorkInnr, 0.01, true);
    front(o, -0.298, -0.002, 0.152, 0.818, 0.02, 'dor', 'v'); front(o, 0.002, 0.298, 0.152, 0.818, 0.02, 'dor', 'hv');
    o.r(-0.32, 0.32, 0.82, 0.86, -0.0, 0.5, M.porselen, 0.015);
    o.r(-0.18, 0.18, 0.815, 0.862, 0.12, 0.4, mat(0xe9eef0, { r: 0.08 }), 0.06);
    o.s(0.02, 0.025, 0.04, 0, 0.86, 0.45, M.krom, 12); o.ror([0, 0.9, 0.45], [0, 0.95, 0.35], 0.012, M.krom); o.ror([0, 0.95, 0.45], [0, 0.98, 0.52], 0.006, M.krom);
    if (rom_) { o.s(0.03, 0.032, 0.17, -0.22, 0.86, 0.4, mat(0xd8e6c8, { r: 0.3 }), 12); o.s(0.008, 0.008, 0.05, -0.22, 1.03, 0.4, M.svart, 6); }
    else o.s(0.035, 0.035, 0.12, 0.22, 0.86, 0.38, M.porselen, 12);
    // Speilskap i bjørk
    o.r(-0.29, 0.29, 1.3, 2.0, 0.3, 0.48, M.bjorkInnr, 0.01);
    o.b(-0.26, 0.26, 1.35, 1.95, 0.295, 0.3, M.speil);
    o.b(-0.3, 0.3, 2.0, 2.04, 0.25, 0.48, M.bjorkInnr); o.b(-0.26, 0.26, 1.98, 2.0, 0.27, 0.29, rom('Badet').mat);
    o.kol(-0.32, 0.32, 0, 0.86, 0, 0.5); }
  // Håndklestang, håndklær, badematte, papirholder og planter
  { const o = mo(1.17, y, 2.35, 0); o.ror([-0.24, 1.3, -0.05], [0.24, 1.3, -0.05], 0.012, M.krom, 10); o.r(-0.22, 0.02, 0.95, 1.32, -0.07, -0.03, M.handkle, 0.02); o.r(0.05, 0.22, 1.05, 1.32, -0.07, -0.03, M.handkleGra, 0.02); }
  { const o = mo(1.0, y, 1.75); o.s(0.36, 0.36, 0.012, 0, 0, 0, M.teppeBad, 32); }
  // Håndkletørker på skilleveggen der badet går rundt enden av gangen
  { const o = mo(0, y, 2.85); for (const dz of [-0.25, 0.25]) o.ror([0.06, 0.3, dz], [0.06, 1.3, dz], 0.014, M.krom, 10);
    for (let k = 0; k < 8; k++) o.ror([0.06, 0.38 + k * 0.12, -0.25], [0.06, 0.38 + k * 0.12, 0.25], 0.009, M.krom, 8);
    o.r(0.03, 0.09, 0.85, 1.28, -0.2, 0.15, M.handkle, 0.02); }
  plante(1.4, y + 0.5, 0.05, 0.6, M.potteHvit);
  // Varmekabler i gulvet gir ingen synlige ting. Dekor-fliser som på bildet:
  for (const [d, yy] of [[0.6, 1.6], [1.9, 1.75]]) boks(2.396, 2.4, y + yy, y + yy + 0.1, d, d + 0.1, M.badBla, false, false);
  // Innfelte spotter i furutaket, med lys
  for (const [x, d] of [[0.6, 1.1], [1.6, 1.1], [1.0, 1.9], [0.38, 2.95]]) { const o = mo(x, LOFTTAK, d); o.s(0.04, 0.04, 0.006, 0, -0.006, 0, M.krom, 14); o.s(0.028, 0.028, 0.002, 0, -0.008, 0, rom('Badet').mat, 14); }
  lys('Badet', 1.2, 4.5, 1.2, 4, 5);
  bryter('d', 0.85, 2.52, GL + 1.05, 1, 'Badet', 'på badet'); stikk('d', 2.4, 0.77, GL + 1.25, -1, false);
}

// ---------- Loftet: gang og soverom ----------
function loft() {
  const y = GL;
  // Gangen
  const tl = mo(2.2, LOFTTAK, 2.95); tl.l([[0, 0], [0.15, 0], [0.14, -0.05], [0, -0.06]], 0, 0, 0, rom('Gangen').mat, 20);
  lys('Gangen', 2.2, 4.5, 2.95, 3, 6);
  bryter('x', 2.45, 4.2, y + 1.05, 1, 'Gangen', 'i gangen');
  bilde('x', 2.95, y + 1.35, 3.45, 0.45, 0.6, maleri('hav'), M.eik, -1);
  { const o = mo(2.95, y, 3.28, 0); o.r(-0.3, 0.3, 0, 0.75, -0.17, 0.17, M.hvitMatt, 0.01, true); for (let i = 0; i < 3; i++) { o.b(-0.28, 0.28, 0.05 + i * 0.23, 0.26 + i * 0.23, -0.175, -0.17, M.hvitMatt); o.b(-0.05, 0.05, 0.15 + i * 0.23, 0.165 + i * 0.23, -0.19, -0.175, M.stal); } plante(3.15, y + 0.75, 3.3, 0.6, M.potteGra); }

  // Soverom 1 (mot hagen, mot skilleveggen): dobbeltseng, garderobe og to vinduer med liftgardiner
  const [a0, a1, d0, d1] = LOFT.sov1;
  seng(1.06, y, 5.55, 90, 1.6, 2.05, M.dyneGra);
  nattbord(0.25, y, 4.45, 90); nattbord(0.25, y, 6.65, 90);
  bordlampe(0.25, y + 0.5, 4.45, 'Soverom 1'); bordlampe(0.25, y + 0.5, 6.65, 'Soverom 1');
  { const o = mo(0.25, y + 0.5, 6.65); o.r(-0.06, 0.06, 0, 0.03, 0.02, 0.12, M.bok2, 0.004); }
  skap(0.8, y, 3.86, 180, 1.4, 0.6, 2.05, M.hvitMatt, 2, M.stal);
  const tp = mo(1.8, y, 5.55); tp.r(-0.75, 0.75, 0, 0.012, -1.1, 1.1, M.teppe, 0.004);
  for (const [p, q] of [[0.4, 1.4], [1.6, 2.6]]) {
    // Liftgardiner (gammelrosa) øverst i vinduene
    boks(p, q, y + 1.35, y + 1.55, 7.46, 7.5, mat(0x9b7d84, { t: 'stoff', s: 0.4, r: 1 }), false);
    for (let k = 0; k < 3; k++) boks(p, q, y + 1.35 + k * 0.06, y + 1.38 + k * 0.06, 7.44, 7.47, mat(0x8a6c73, { t: 'stoff', s: 0.4, r: 1 }), false);
  }
  { const o = mo(2.83, y, 4.2, 270); o.r(-0.45, 0.45, 0, 0.8, -0.22, 0.22, M.hvitMatt, 0.01, true); for (let i = 0; i < 3; i++) { o.b(-0.43, 0.43, 0.06 + i * 0.25, 0.28 + i * 0.25, -0.225, -0.22, M.hvitMatt); o.b(-0.06, 0.06, 0.16 + i * 0.25, 0.175 + i * 0.25, -0.24, -0.225, M.messing); } }
  { const o = mo(2.83, y + 0.8, 4.2, 270); o.r(-0.3, 0.3, 0.25, 0.95, 0.2, 0.22, M.eik, 0.01); o.b(-0.27, 0.27, 0.28, 0.92, 0.198, 0.2, M.speil); }
  plante(2.85, y + 0.8, 3.9, 0.5, M.potteHvit); blomsterbukett(2.8, y + 0.8, 4.5, 0.6, M.blomstHvit);
  { const o = mo(1.5, LOFTTAK, 5.4); o.l([[0, 0], [0.18, 0], [0.17, -0.05], [0.1, -0.08], [0, -0.085]], 0, 0, 0, rom('Soverom 1').mat, 24); o.s(0.185, 0.185, 0.01, 0, -0.01, 0, M.krom, 24); }
  lys('Soverom 1', 1.5, 4.5, 5.4, 3.5, 7);
  bryter('d', 3.05, 3.85, y + 1.05, -1, 'Soverom 1', 'på soverommet'); stikk('d', 0, 4.65, y + 0.3, 1); stikk('d', 0, 6.45, y + 0.3, 1);
  // Knagg på panelveggen (som på bildet)
  { const o = mo(3.04, y + 1.6, 5.3, 270); o.ror([0, 0, 0], [0, 0.0, -0.06], 0.006, M.svart); o.ror([0, 0, -0.06], [0, 0.07, -0.08], 0.006, M.svart); o.ror([-0.1, 0, -0.01], [0.1, 0, -0.01], 0.006, M.svart); }

  // Soverom 2 (gult, mot hagen ved gavlen): seng, skrivebord ved gavlvinduet
  seng(3.63, y, 6.4, 0, 0.9, 2.0, M.dyneGronn);
  nattbord(4.35, y, 7.15, 0); bordlampe(4.35, y + 0.5, 7.15, 'Soverom 2');
  bord(5.1, y, 4.7, 1.0, 0.5, 0.74, M.heltre, 270, M.heltre); kontorstol(4.5, y, 4.7, 90);
  { const o = mo(5.1, y + 0.74, 4.7, 270); o.r(-0.25, 0.25, 0, 0.018, -0.12, 0.1, M.plastGra, 0.004); o.r(-0.24, 0.24, 0.018, 0.022, 0.0, 0.17, M.svart, 0.002); o.b(-0.23, 0.23, 0.02, 0.26, 0.17, 0.18, M.svart); }
  skap(3.43, y, 4.7, 90, 1.0, 0.55, 2.0, M.bjorkInnr, 2, M.stal, M.bjorkInnr);
  bokhylle(5.24, y, 6.35, 270, 0.8, 1.6, 0.3, M.bjorkInnr);
  bilde('d', 5.4, y + 1.4, 3.9, 0.26, 0.34, maleri('abstrakt'), M.eik, -1);
  { const o = mo(4.3, LOFTTAK, 5.6); o.s(0.004, 0.004, 0.2, 0, -0.2, 0, M.svart, 4); o.k(0.13, 0, -0.32, 0, rom('Soverom 2').mat, 0.85, 20); }
  lys('Soverom 2', 4.3, 4.4, 5.6, 3.5, 7);
  bryter('x', 3.55, 4.4, y + 1.05, 1, 'Soverom 2', 'på soverommet');
  stikk('d', 5.4, 5.2, y + 0.3, -1); stikk('x', 7.5, 4.2, y + 0.3, -1);
  // Rullegardin i gavlvinduet
  boks(5.36, 5.39, y + 1.45, y + 1.65, 4.3, 5.1, M.lerret, false);

  // Kontoret (det minste rommet, mot veien): skrivebord under vinduet, bokhylle og blå rullegardin.
  // Døra slår inn mot gavlveggen, så det står ingenting der.
  const [c0, c1] = LOFT.sov3;
  boks(2.7, 3.95, y + 1.45, y + 1.6, 0.03, 0.07, mat(0x1f3046, { t: 'stoff', s: 0.4, r: 1 }), false);
  boks(2.7, 3.95, y + 1.6, y + 1.65, 0.02, 0.07, M.plastHvit, false);
  bord(3.3, y, 0.36, 1.4, 0.66, 0.74, M.hvitMatt, 0, M.hvitMatt);
  { const o = mo(3.3, y + 0.74, 0.36, 180);
    o.r(-0.22, 0.22, 0, 0.018, -0.2, -0.05, M.plastGra, 0.004);                      // tastatur
    o.b(0.3, 0.36, 0, 0.012, -0.18, -0.08, M.plastGra);                                // mus
    o.b(-0.03, 0.03, 0, 0.012, 0.08, 0.16, M.svart); o.b(-0.015, 0.015, 0.012, 0.16, 0.13, 0.15, M.svart);
    o.b(-0.3, 0.3, 0.12, 0.47, 0.11, 0.13, M.svart);                                   // skjerm
    o.r(0.45, 0.62, 0, 0.02, -0.05, 0.18, M.bok2, 0.004); }
  kontorstol(3.3, y, 1.0, 0);
  bokhylle(c0 + 0.16, y, 1.5, 90, 0.8, 1.8, 0.3, M.hvitMatt);
  skap(4.12, y, 0.24, 180, 0.5, 0.45, 0.62, M.hvitMatt, 1, M.stal);
  { const o = mo(4.12, y + 0.62, 0.26); o.r(-0.2, 0.2, 0, 0.16, -0.16, 0.16, M.plastGra, 0.02); o.b(-0.15, 0.15, 0.16, 0.165, -0.1, 0.1, M.svart); }
  plante(2.72, y, 0.3, 1.6, M.potteGra);
  { const o = mo(3.3, y, 1.25); o.r(-0.7, 0.7, 0, 0.01, -0.55, 0.55, M.teppe, 0.004); }
  { const o = mo(3.45, LOFTTAK, 1.4); o.l([[0, 0], [0.15, 0], [0.14, -0.05], [0, -0.06]], 0, 0, 0, rom('Kontoret').mat, 20); }
  lys('Kontoret', 3.45, 4.3, 1.4, 3, 6);
  bryter('x', 2.35, 3.1, y + 1.05, -1, 'Kontoret', 'på kontoret'); stikk('x', 0, 2.75, y + 0.3, 1);
}

// ---------- Kjelleren ----------
function kjeller() {
  const y = GK;
  // Vaskerommet: vaskekum i stål på benk, rør, vaskemaskin og tørketrommel, lysrør
  { const o = mo(0, y, 2.6, 90);
    o.b(-0.35, 0.35, 0.75, 0.78, -0.55, 0, M.stal);
    o.b(-0.33, 0.33, 0.55, 0.77, -0.53, -0.02, M.stal);
    o.b(-0.3, 0.3, 0.6, 0.771, -0.5, -0.05, M.metall);
    for (const s of [-0.3, 0.3]) o.ror([s, 0.75, -0.5], [s, 0.0, -0.5], 0.015, M.stal);
    o.ror([-0.1, 1.05, -0.02], [-0.1, 1.05, -0.2], 0.012, M.krom); o.ror([-0.1, 1.05, -0.2], [-0.1, 0.92, -0.25], 0.01, M.krom); o.s(0.02, 0.02, 0.06, -0.1, 1.04, -0.05, M.krom, 10);
    // Benk av tre under kummen, med maling og spann
    for (const yy of [0.08, 0.35]) o.b(-0.34, 0.34, yy, yy + 0.02, -0.5, -0.06, M.eik);
    for (const s of [-0.33, 0.33]) for (const dd of [-0.48, -0.08]) o.b(s - 0.015, s + 0.015, 0, 0.37, dd - 0.015, dd + 0.015, M.eik);
    o.s(0.08, 0.08, 0.13, -0.15, 0.37, -0.3, M.hvitMatt, 16); o.s(0.08, 0.08, 0.13, 0.08, 0.37, -0.3, M.kobber, 16); o.s(0.1, 0.09, 0.2, 0.0, 0.1, -0.3, M.plastBla, 16);
    o.kol(-0.35, 0.35, 0, 0.8, -0.55, 0); }
  // Rør langs veggene og taket, som på bildet
  for (const [a, b] of [[[0.05, -0.3, 0.1], [0.05, -0.3, 3.6]], [[0.05, -0.38, 0.1], [0.05, -0.38, 3.6]], [[0.1, -0.3, 0.06], [2.9, -0.3, 0.06]]]) ror(a, b, 0.025, M.hvitMatt, 10);
  ror([0.06, -0.38, 2.4], [0.06, y + 0.75 + 0.35, 2.4], 0.012, M.kobber, 8); ror([0.06, -0.38, 2.8], [0.06, y + 0.95, 2.8], 0.012, M.kobber, 8);
  ror([0.15, y, 3.4], [0.15, -0.25, 3.4], 0.055, M.hvitMatt, 12);   // avløpsrør
  { const o = mo(1.5, y, 1.8); o.s(0.08, 0.08, 0.004, 0, 0, 0, M.jern, 16); }        // sluk
  // Vaskemaskin og tørketrommel (vaskemaskinen kan startes)
  const vm = mo(0.35, y, 0.33, 90);
  vm.r(-0.3, 0.3, 0, 0.85, -0.3, 0.3, M.plastHvit, 0.02, true);
  vm.b(-0.28, 0.28, 0.72, 0.83, -0.305, -0.3, M.plastHvit); vm.b(-0.25, -0.05, 0.75, 0.8, -0.306, -0.304, M.plastGra);
  vm.s(0.03, 0.03, 0.02, 0.15, 0.775, -0.31, M.krom, 14);
  vm.t(0.2, 0.025, 0, 0.42, -0.31, M.krom, false, 24);
  const trommel = new THREE.Group(); trommel.position.set(0.66, y + 0.42, -0.33); trommel.rotation.y = PI / 2; scene.add(trommel);
  const dorGlass = new THREE.Mesh(new THREE.CircleGeometry(0.18, 24), mat(0x31414d, { trans: true, op: 0.35, r: 0.05 })); dorGlass.position.z = 0.012; trommel.add(dorGlass);
  const klaerI = new THREE.Mesh(new THREE.CircleGeometry(0.16, 12), M.blaKlaer); klaerI.position.z = -0.02; trommel.add(klaerI);
  const klaerI2 = new THREE.Mesh(new THREE.CircleGeometry(0.08, 8), M.rodKlaer); klaerI2.position.set(0.05, -0.05, -0.019); trommel.add(klaerI2);
  const VM = { paa: false, t: 0, vinkel: 0 };
  VM.sett = paa => { VM.paa = paa; VM.t = 0; };
  VM.oppdater = dt => { if (!VM.paa) return; VM.t += dt; const fart = VM.t % 20 < 14 ? 3 : 14; klaerI.rotation.z += dt * fart; klaerI2.rotation.z += dt * fart; klaerI2.position.set(Math.cos(VM.t * fart) * 0.06, Math.sin(VM.t * fart) * 0.06, 0.021); };
  trykkbar([dorGlass, klaerI, klaerI2], { tekst: () => VM.paa ? 'Stopp vaskemaskinen' : 'Start vaskemaskinen', gjor: () => VM.sett(!VM.paa) });
  AKTIVE.vaskemaskin = VM;
  const tt = mo(0.35, y, 1.0, 90); tt.r(-0.3, 0.3, 0, 0.85, -0.3, 0.3, M.plastHvit, 0.02, true); tt.t(0.19, 0.02, 0, 0.45, -0.31, M.plastGra, false, 24); tt.b(-0.25, 0.1, 0.74, 0.8, -0.305, -0.3, M.plastGra);
  // Klesstativ og skittentøykurv
  { const o = mo(1.9, y, 3.0); for (const s of [-0.5, 0.5]) { o.ror([s, 0, -0.25], [s, 1.0, 0], 0.01, M.plastHvit); o.ror([s, 0, 0.25], [s, 1.0, 0], 0.01, M.plastHvit); } for (let k = -2; k <= 2; k++) o.ror([-0.5, 1.0, k * 0.05], [0.5, 1.0, k * 0.05], 0.004, M.plastHvit); o.r(-0.35, -0.05, 0.6, 1.0, -0.005, 0.005, M.handkle, 0.002); o.r(0.05, 0.3, 0.75, 1.0, 0.045, 0.055, M.blaKlaer, 0.002); o.kol(-0.5, 0.5, 0, 1.0, -0.25, 0.25); }
  { const o = mo(1.2, y, 0.35); o.l([[0, 0], [0.18, 0], [0.22, 0.5], [0.21, 0.5], [0.17, 0.02], [0, 0.02]], 0, 0, 0, M.kartong, 16); o.k(0.15, 0, 0.45, 0, M.beigeKlaer, 0.5, 10); }
  // Lysrør i taket
  { const o = mo(1.5, -0.2, 1.8); o.b(-0.62, 0.62, -0.06, 0, -0.06, 0.06, M.plastHvit); o.b(-0.6, 0.6, -0.08, -0.06, -0.04, 0.04, rom('Vaskerommet').mat); }
  lys('Vaskerommet', 1.5, -0.4, 1.8, 3.5, 6, 0xf2f6ff);
  bryter('d', 2.95, 1.45, y + 1.05, -1, 'Vaskerommet', 'i vaskerommet'); stikk('x', 0, 0.9, y + 1.1, 1);
  // Varmtvannsbereder
  { const o = mo(2.6, y, 0.4); o.s(0.27, 0.27, 1.45, 0, 0, 0, M.plastHvit, 24, true); o.s(0.27, 0.27, 0.03, 0, 1.45, 0, M.plastGra, 24); o.ror([0.1, 1.48, 0], [0.1, 2.0, 0], 0.012, M.kobber); }

  // Kjellergangen
  { const o = mo(3.4, -0.2, 1.8); o.l([[0, 0], [0.12, 0], [0.11, -0.05], [0, -0.06]], 0, 0, 0, rom('Kjellergangen').mat, 16); }
  lys('Kjellergangen', 3.8, -0.5, 1.8, 3, 6);
  bryter('x', 3.65, 3.3, y + 1.05, -1, 'Kjellergangen', 'i kjellergangen');
  { const o = mo(3.1, y + 1.55, 1.0, 90); o.b(-0.6, 0.6, 0, 0.02, -0.0, 0.03, M.eik); for (let i = 0; i < 4; i++) o.ror([-0.45 + i * 0.3, 0, -0.01], [-0.45 + i * 0.3, 0.05, -0.08], 0.007, M.stal); o.r(-0.5, -0.3, -0.7, 0.03, -0.12, -0.04, M.blaKlaer, 0.04); o.r(0.1, 0.32, -0.8, 0.03, -0.12, -0.04, M.beigeKlaer, 0.04); }
  { const o = mo(3.21, y, 2.9, 90); o.r(-0.4, 0.4, 0, 0.35, -0.15, 0.15, M.eik, 0.01, true); for (let i = 0; i < 4; i++) o.r(-0.35 + i * 0.2, -0.22 + i * 0.2, 0.02, 0.12, -0.13, 0.12, i % 2 ? M.gummi : M.svart, 0.03); }

  // Boden: brunt panel, porøse takplater, stålreoler med esker, sykkel, fryseboks, verktøy
  const reol = (x, d, rot, w = 0.9, h = 1.85) => {
    const o = mo(x, y, d, rot);
    for (const lx of [-w / 2, w / 2]) for (const ld of [-0.2, 0.2]) o.b(lx - 0.018, lx + 0.018, 0, h, ld - 0.018, ld + 0.018, M.metall);
    for (const yy of [0.1, 0.55, 1.0, 1.45, h - 0.03]) o.b(-w / 2, w / 2, yy, yy + 0.025, -0.21, 0.21, M.hvitMatt);
    for (const yy of [0.125, 0.575, 1.025, 1.475]) {
      let p = -w / 2 + 0.03;
      while (p < w / 2 - 0.15) {
        const bw = 0.18 + rnd() * 0.22, bh = 0.18 + rnd() * 0.22, m = [M.kartong, M.plastBla, M.kartong, M.hvitMatt, M.rodt][(rnd() * 5) | 0];
        if (rnd() < 0.85) o.r(p, Math.min(w / 2 - 0.02, p + bw), yy, yy + bh, -0.18, 0.18, m, 0.008);
        p += bw + 0.03;
      }
    }
    o.kol(-w / 2, w / 2, 0, h, -0.22, 0.22);
  };
  reol(5.15, 4.3, 270); reol(5.15, 6.95, 270); reol(1.0, 7.25, 180, 1.2); reol(2.4, 7.25, 180, 1.2);
  { const o = mo(0.36, y, 4.8, 90); o.r(-0.45, 0.45, 0, 0.85, -0.33, 0.33, M.plastHvit, 0.03, true); o.b(-0.43, 0.43, 0.85, 0.87, -0.31, 0.31, M.plastGra); o.b(-0.1, 0.1, 0.7, 0.75, -0.34, -0.33, M.plastGra); }   // fryseboks
  // Sykkel lent mot veggen
  { const o = mo(2.6, y, 4.0, 0);
    for (const s of [-0.52, 0.52]) { o.t(0.33, 0.022, s, 0.34, 0, M.gummi, false, 28); o.t(0.3, 0.008, s, 0.34, 0, M.felg, false, 20); for (let k = 0; k < 8; k++) { const a = k * PI / 8; o.ror([s - Math.cos(a) * 0.3, 0.34 - Math.sin(a) * 0.3, 0], [s + Math.cos(a) * 0.3, 0.34 + Math.sin(a) * 0.3, 0], 0.002, M.felg, 3); } }
    o.ror([-0.52, 0.34, 0], [-0.05, 0.36, 0], 0.016, M.rodt); o.ror([-0.05, 0.36, 0], [0.38, 0.78, 0], 0.016, M.rodt); o.ror([-0.05, 0.36, 0], [-0.15, 0.82, 0], 0.016, M.rodt);
    o.ror([-0.15, 0.82, 0], [0.38, 0.78, 0], 0.016, M.rodt); o.ror([0.38, 0.78, 0], [0.52, 0.34, 0], 0.016, M.rodt); o.ror([-0.52, 0.34, 0], [-0.15, 0.82, 0], 0.012, M.rodt);
    o.ror([0.38, 0.78, 0], [0.42, 0.98, 0], 0.014, M.svart); o.ror([0.42, 0.98, -0.25], [0.42, 0.98, 0.25], 0.012, M.svart);
    o.r(-0.25, -0.05, 0.88, 0.94, -0.06, 0.06, M.svart, 0.02); o.ror([-0.15, 0.82, 0], [-0.17, 0.9, 0], 0.012, M.svart);
    o.kol(-0.85, 0.85, 0, 1.0, -0.2, 0.2); }
  // Hageredskaper, dekk og stige
  for (let i = 0; i < 4; i++) { const o = mo(0.08, y, 5.6 + i * 0.12); o.ror([0, 0.02, 0], [0.06, 1.5, 0.02], 0.014, M.eik); if (i % 2) o.r(-0.08, 0.12, 0, 0.25, -0.01, 0.01, M.metall, 0.01); else for (let k = -3; k <= 3; k++) o.ror([0.02 + k * 0.025, 0.02, 0], [0.02 + k * 0.025, 0.15, 0], 0.004, M.metall); }
  for (let i = 0; i < 4; i++) { const o = mo(4.0, y + 0.09 + i * 0.2, 7.1); o.t(0.29, 0.09, 0, 0, 0, M.gummi, true, 20); }
  kol(3.7, 4.3, y, y + 0.8, 6.8, 7.4);
  { const o = mo(3.4, y, 7.42, 0); for (const s of [-0.22, 0.22]) o.ror([s, 0, 0], [s, 2.0, -0.02], 0.02, M.metall); for (let k = 1; k < 7; k++) o.ror([-0.22, k * 0.28, 0], [0.22, k * 0.28, 0], 0.012, M.metall); }
  // Lyspærer i taket
  for (const [x, d] of [[1.6, 5.6], [3.8, 5.6]]) { const o = mo(x, -0.2, d); o.s(0.035, 0.035, 0.07, 0, -0.07, 0, M.plastHvit, 12); o.k(0.045, 0, -0.11, 0, rom('Boden').mat, 1.2, 14); }
  lys('Boden', 2.7, -0.6, 5.6, 4, 8, 0xffe2b8);
  bryter('x', 3.75, 3.35, y + 1.05, 1, 'Boden', 'i boden');
}
