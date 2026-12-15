// Grunnmuren for Huset: mål, teksturer, materialer og byggeklosser som resten av filene bruker.
//
// Mål i meter. Plankoordinater: x går fra skilleveggen mot naboen (x = 0) til gavlen (x = 5,4),
// d går fra fasaden mot veien (d = 0) bakover mot hagen (d = 7,5). I three.js er z = -d, y er høyde.
// Gulv: kjeller -2,25, hovedetasje 0, loft 2,6. Terrenget foran ligger på -1,3 og i hagen på -0,45.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
export { THREE };

export const PI = Math.PI;
export const GK = -2.25, GH = 0, GL = 2.6;
export const KNE = 4.3, LOFTTAK = 4.95;
export const TANH = Math.tan(38 * PI / 180);
export const MONE = KNE + 3.95 * TANH;
export const BF = -1.3, BB = -0.45;
export const MOBIL = matchMedia('(pointer: coarse)').matches;

// ---------- Tilfeldige tall med fast frø, så alt blir likt hver gang ----------
let fro = 20251;
export const rnd = () => (fro = (fro * 16807) % 2147483647) / 2147483647;
export const klemme = (v, a, b) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const spre = (a) => (rnd() - 0.5) * 2 * a;

export const scene = new THREE.Scene();

// =====================================================================
//  TEKSTURER
// =====================================================================
// Ferdige teksturer (CC0 fra Poly Haven, se tekstur/LISENS.txt) og teksturer tegnet i nettleseren.
const laster = new THREE.TextureLoader();
export const TX = {};
let maksAniso = 8;
export function settAniso(n) { maksAniso = n; }
function forbered(t, farge) {
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = maksAniso;
  t.colorSpace = farge ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  return t;
}
const FILER = {
  laminat: 'fnr', eik: 'fnr', eiklys: 'fnr', valnott: 'fnr', stoff: 'fnr', teppe: 'fnr', pledd: 'fnr',
  gress: 'fnr', asfalt: 'fnr', betong: 'fnr', takstein: 'fnr', bark: 'fnr', stein: 'fnr', terrasse: 'fnr', puss: 'n',
};
export function lastTeksturer(fremdrift) {
  const jobber = [];
  let ferdig = 0, totalt = 0;
  for (const [navn, typer] of Object.entries(FILER)) {
    TX[navn] = {};
    for (const t of typer) {
      totalt++;
      jobber.push(new Promise(ok => {
        laster.load(`tekstur/${navn}_${t}.jpg`, tex => { TX[navn][t] = forbered(tex, t === 'f'); ok(); fremdrift && fremdrift(++ferdig / totalt); },
          undefined, () => { ok(); fremdrift && fremdrift(++ferdig / totalt); });
      }));
    }
  }
  return Promise.all(jobber);
}

// Tegnede teksturer: farge og høydekart. Høydekartet gjøres om til et normalkart (relieff).
function lerretet(n) { const c = document.createElement('canvas'); c.width = c.height = n; return c; }
function normalFraHoyde(c, styrke) {
  const n = c.width, g = c.getContext('2d'), inn = g.getImageData(0, 0, n, n).data;
  const ut = lerretet(n), go = ut.getContext('2d'), bilde = go.createImageData(n, n), o = bilde.data;
  const h = (x, y) => inn[(((y + n) % n) * n + ((x + n) % n)) * 4] / 255;
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const dx = (h(x + 1, y) - h(x - 1, y)) * styrke, dy = (h(x, y + 1) - h(x, y - 1)) * styrke;
    const L = Math.hypot(dx, dy, 1), i = (y * n + x) * 4;
    o[i] = (-dx / L * 0.5 + 0.5) * 255; o[i + 1] = (dy / L * 0.5 + 0.5) * 255; o[i + 2] = (1 / L * 0.5 + 0.5) * 255; o[i + 3] = 255;
  }
  go.putImageData(bilde, 0, 0);
  return ut;
}
export function tegnet(n, farge, hoyde, styrke = 4) {
  const fc = lerretet(n); farge(fc.getContext('2d'), n);
  const r = { f: forbered(new THREE.CanvasTexture(fc), true) };
  if (hoyde) { const hc = lerretet(n); const g = hc.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, n, n); hoyde(g, n); r.n = forbered(new THREE.CanvasTexture(normalFraHoyde(hc, styrke)), false); }
  return r;
}
export function lerretTekstur(n, tegn, m = n) {
  const c = document.createElement('canvas'); c.width = n; c.height = m; tegn(c.getContext('2d'), n, m);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = maksAniso; return t;
}
function skygge(hex, l, s = 0) { const c = new THREE.Color(hex); c.offsetHSL(0, s, l); return '#' + c.getHexString(); }
function prikker(g, n, mengde, alfa, lys = 0.5) {
  for (let i = 0; i < mengde; i++) {
    g.fillStyle = rnd() < lys ? `rgba(255,255,255,${alfa * rnd()})` : `rgba(0,0,0,${alfa * rnd()})`;
    const s = 1 + rnd() * 2; g.fillRect(rnd() * n, rnd() * n, s, s);
  }
}
// Fliser: kolonner x rader, fuge i piksler, farge og variasjon
function fliser(k, r, fuge, base, fugefarge, varia, forskyv = 0) {
  return [
    (g, n) => {
      g.fillStyle = fugefarge; g.fillRect(0, 0, n, n);
      const w = n / k, h = n / r;
      for (let j = 0; j < r; j++) for (let i = -1; i <= k; i++) {
        const x = i * w + (j % 2) * forskyv * w;
        const gr = g.createLinearGradient(x, j * h, x + w, j * h + h);
        const c = skygge(base, spre(varia)); gr.addColorStop(0, skygge(c, 0.015)); gr.addColorStop(1, skygge(c, -0.015));
        g.fillStyle = gr; g.fillRect(x + fuge / 2, j * h + fuge / 2, w - fuge, h - fuge);
      }
      prikker(g, n, n * 6, 0.025);
    },
    (g, n) => {
      g.fillStyle = '#000'; g.fillRect(0, 0, n, n);
      const w = n / k, h = n / r;
      for (let j = 0; j < r; j++) for (let i = -1; i <= k; i++) {
        const x = i * w + (j % 2) * forskyv * w;
        g.fillStyle = '#9a9a9a'; g.fillRect(x + fuge / 2, j * h + fuge / 2, w - fuge, h - fuge);
        g.fillStyle = '#c8c8c8'; g.fillRect(x + fuge / 2 + 1.5, j * h + fuge / 2 + 1.5, w - fuge - 3, h - fuge - 3);
      }
    },
  ];
}
let P = null;   // tegnede teksturer, lages i lagMaterialer()
// Trestavs eikeparkett, satt sammen av biter fra eiketeksturen
function lagParkett() {
  const bilde = TX.eik.f && TX.eik.f.image;
  return tegnet(1024, (g, n) => {
    g.fillStyle = '#c9a26a'; g.fillRect(0, 0, n, n);
    const rader = 8, stav = n / rader / 3;
    for (let r = 0; r < rader * 3; r++) {
      let x = -rnd() * 200;
      while (x < n) {
        const l = 140 + rnd() * 260;
        if (bilde) { const sx = rnd() * (bilde.width - 300), sy = rnd() * (bilde.height - 40); g.drawImage(bilde, sx, sy, l, stav, x, r * stav, l, stav); }
        g.fillStyle = `rgba(${rnd() < .5 ? '255,235,200' : '120,80,30'},${rnd() * .14})`; g.fillRect(x, r * stav, l, stav);
        g.fillStyle = 'rgba(70,45,20,.35)'; g.fillRect(x, r * stav, 1.5, stav);
        x += l;
      }
      g.fillStyle = r % 3 === 0 ? 'rgba(60,40,15,.45)' : 'rgba(60,40,15,.2)'; g.fillRect(0, r * stav, n, r % 3 === 0 ? 2 : 1);
    }
  }, (g, n) => { const stav = n / 24; for (let r = 0; r < 24; r++) { g.fillStyle = r % 3 === 0 ? '#000' : '#999'; g.fillRect(0, r * stav, n, r % 3 === 0 ? 3 : 1); } }, 3);
}
function lagTegnede() {
  P = {};
  // Liggende kledning (dobbelfals), 8 bord per meter: skygge under hvert bord
  P.kledning = tegnet(256, (g, n) => {
    g.fillStyle = '#f4f4f1'; g.fillRect(0, 0, n, n);
    for (let i = 0; i < 8; i++) {
      const y = i * n / 8, h = n / 8;
      const gr = g.createLinearGradient(0, y, 0, y + h);
      gr.addColorStop(0, '#d9d9d5'); gr.addColorStop(0.12, '#f6f6f3'); gr.addColorStop(0.9, '#efefec'); gr.addColorStop(1, '#e3e3df');
      g.fillStyle = gr; g.fillRect(0, y, n, h);
      g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(0, y, n, 1.5);
    }
    prikker(g, n, 900, 0.03);
  }, (g, n) => {
    for (let i = 0; i < 8; i++) {
      const y = i * n / 8, h = n / 8;
      const gr = g.createLinearGradient(0, y, 0, y + h);
      gr.addColorStop(0, '#202020'); gr.addColorStop(0.08, '#8a8a8a'); gr.addColorStop(1, '#f0f0f0');
      g.fillStyle = gr; g.fillRect(0, y, n, h);
    }
  }, 6);
  // Stående panel inne, 12 cm bord med V-fuge
  const panelH = (g, n) => {
    for (let i = 0; i < 8; i++) {
      const x = i * n / 8;
      const gr = g.createLinearGradient(x, 0, x + 5, 0); gr.addColorStop(0, '#000'); gr.addColorStop(1, '#fff');
      g.fillStyle = gr; g.fillRect(x, 0, 5, n);
      const gr2 = g.createLinearGradient(x - 4, 0, x, 0); gr2.addColorStop(0, '#fff'); gr2.addColorStop(1, '#222');
      g.fillStyle = gr2; g.fillRect(x - 4, 0, 4, n);
    }
  };
  P.panel = tegnet(256, (g, n) => {
    g.fillStyle = '#f5f5f2'; g.fillRect(0, 0, n, n);
    for (let i = 0; i < 8; i++) { const x = i * n / 8; g.fillStyle = skygge('#f5f5f2', spre(0.008)); g.fillRect(x + 2, 0, n / 8 - 2, n); g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(x, 0, 1.5, n); }
  }, panelH, 3);
  // Mønstertapet (grå damask) i stua
  P.tapet = tegnet(512, (g, n) => {
    g.fillStyle = '#8b8d93'; g.fillRect(0, 0, n, n);
    const c = n / 2;
    const motiv = (x, y, s) => {
      g.save(); g.translate(x, y); g.scale(s, s);
      g.strokeStyle = 'rgba(232,233,238,.6)'; g.lineWidth = 3;
      g.beginPath(); g.ellipse(0, 0, c * .3, c * .46, 0, 0, PI * 2); g.stroke();
      g.fillStyle = 'rgba(205,207,214,.38)'; g.beginPath(); g.ellipse(0, 0, c * .17, c * .3, 0, 0, PI * 2); g.fill();
      for (const sy of [-1, 1]) {
        g.beginPath(); g.moveTo(0, sy * c * .72); g.quadraticCurveTo(c * .22, sy * c * .55, 0, sy * c * .36); g.quadraticCurveTo(-c * .22, sy * c * .55, 0, sy * c * .72); g.stroke();
        for (const sx of [-1, 1]) { g.beginPath(); g.moveTo(0, sy * c * .46); g.bezierCurveTo(sx * c * .45, sy * c * .4, sx * c * .5, sy * c * .1, sx * c * .3, 0); g.stroke(); }
      }
      g.fillStyle = 'rgba(238,239,243,.5)'; g.beginPath(); g.arc(0, 0, c * .05, 0, PI * 2); g.fill();
      g.restore();
    };
    for (const [x, y] of [[0, 0], [c, c], [n, 0], [0, n], [n, n]]) motiv(x, y, 1);
    for (const [x, y] of [[c, 0], [0, c], [n, c], [c, n]]) { g.strokeStyle = 'rgba(225,226,232,.45)'; g.lineWidth = 2; g.beginPath(); g.arc(x, y, c * .1, 0, PI * 2); g.stroke(); }
    prikker(g, n, 3000, 0.04);
  }, (g, n) => { g.fillStyle = '#808080'; g.fillRect(0, 0, n, n); prikker(g, n, 20000, 0.5); }, 1.2);
  // Badet: store beige fliser på veggen, lyse små på gulvet
  P.badVegg = tegnet(512, ...fliser(2, 4, 3, '#d6c9b2', '#bfb4a1', 0.025), 5);
  P.badGulv = tegnet(512, ...fliser(6, 6, 4, '#cfcdc8', '#a9a7a2', 0.03), 5);
  P.kjokkenFlis = tegnet(512, ...fliser(8, 8, 4, '#cdbfa6', '#e4ddd0', 0.05), 5);
  P.entreFlis = tegnet(256, ...fliser(3, 3, 3, '#6f665d', '#3c3835', 0.07), 5);
  P.flisMork = tegnet(256, ...fliser(4, 4, 3, '#5d5c5a', '#2e2e2e', 0.06), 4);
  // Gardinstoff med blader (soverommene)
  P.gardinBlad = tegnet(256, (g, n) => {
    g.fillStyle = '#f1f1ec'; g.fillRect(0, 0, n, n);
    for (let i = 0; i < 40; i++) {
      const x = rnd() * n, y = rnd() * n, a = rnd() * PI, l = 14 + rnd() * 20;
      g.save(); g.translate(x, y); g.rotate(a);
      g.fillStyle = rnd() < .5 ? 'rgba(45,52,48,.8)' : 'rgba(110,120,112,.7)';
      g.beginPath(); g.ellipse(0, 0, l, l * .32, 0, 0, PI * 2); g.fill();
      g.strokeStyle = 'rgba(240,240,236,.6)'; g.lineWidth = 1; g.beginPath(); g.moveTo(-l, 0); g.lineTo(l, 0); g.stroke();
      g.restore();
    }
  });
  // Gul duk med mønster (stuebordet)
  P.duk = tegnet(256, (g, n) => {
    g.fillStyle = '#d6a72f'; g.fillRect(0, 0, n, n);
    g.strokeStyle = 'rgba(250,230,160,.55)'; g.lineWidth = 2;
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
      const x = (i + .5) * n / 4, y = (j + .5) * n / 4;
      g.beginPath(); g.arc(x, y, 18, 0, PI * 2); g.stroke();
      for (let k = 0; k < 8; k++) { const a = k * PI / 4; g.beginPath(); g.ellipse(x + Math.cos(a) * 24, y + Math.sin(a) * 24, 6, 3, a, 0, PI * 2); g.stroke(); }
    }
    prikker(g, n, 1500, 0.06);
  }, (g, n) => { g.fillStyle = '#808080'; g.fillRect(0, 0, n, n); for (let y = 0; y < n; y += 2) { g.fillStyle = y % 4 ? '#9a9a9a' : '#6a6a6a'; g.fillRect(0, y, n, 1); } }, 1);
  // Fint stoff (gardiner)
  P.voal = tegnet(128, (g, n) => { g.fillStyle = '#e9e8e4'; g.fillRect(0, 0, n, n); for (let x = 0; x < n; x += 3) { g.fillStyle = `rgba(0,0,0,${0.02 + rnd() * 0.03})`; g.fillRect(x, 0, 1, n); } });
  // Tak: hvitt panel i kjelleren
  P.himling = P.panel;
  P.parkett = lagParkett();
  // Furupanel i tak (kjøkken, bad og et soverom): gyllen furu med kvister og fuger
  P.furu = tegnet(512, (g, n) => {
    const b = n / 4;
    for (let i = 0; i < 4; i++) {
      const y = i * b, base = skygge('#d6a462', spre(0.04));
      g.fillStyle = base; g.fillRect(0, y, n, b);
      for (let k = 0; k < 26; k++) {
        g.strokeStyle = `rgba(150,90,40,${0.08 + rnd() * 0.12})`; g.lineWidth = 1 + rnd() * 2;
        const yy = y + rnd() * b; g.beginPath(); g.moveTo(0, yy);
        g.bezierCurveTo(n * .3, yy + spre(6), n * .6, yy + spre(6), n, yy + spre(3)); g.stroke();
      }
      for (let k = 0; k < 2; k++) {
        const x = rnd() * n, yy = y + b * (0.25 + rnd() * 0.5), r = 4 + rnd() * 7;
        const gr = g.createRadialGradient(x, yy, 0, x, yy, r * 2.2);
        gr.addColorStop(0, 'rgba(90,45,15,.95)'); gr.addColorStop(0.45, 'rgba(120,65,25,.6)'); gr.addColorStop(1, 'rgba(160,100,40,0)');
        g.fillStyle = gr; g.beginPath(); g.ellipse(x, yy, r * 2.2, r * 1.2, 0, 0, PI * 2); g.fill();
      }
      g.fillStyle = 'rgba(70,40,15,.55)'; g.fillRect(0, y, n, 2);
    }
    prikker(g, n, 2000, 0.04);
  }, (g, n) => { for (let i = 0; i < 4; i++) { const y = i * n / 4; const gr = g.createLinearGradient(0, y, 0, y + 6); gr.addColorStop(0, '#000'); gr.addColorStop(1, '#fff'); g.fillStyle = gr; g.fillRect(0, y, n, 6); } }, 3);
  // Hvitt takpanel på tvers (stua)
  P.himlingX = tegnet(256, (g, n) => {
    g.fillStyle = '#f6f6f3'; g.fillRect(0, 0, n, n);
    for (let i = 0; i < 8; i++) { const y = i * n / 8; g.fillStyle = 'rgba(0,0,0,.16)'; g.fillRect(0, y, n, 1.5); }
  }, (g, n) => { for (let i = 0; i < 8; i++) { const y = i * n / 8; const gr = g.createLinearGradient(0, y, 0, y + 5); gr.addColorStop(0, '#000'); gr.addColorStop(1, '#fff'); g.fillStyle = gr; g.fillRect(0, y, n, 5); } }, 3);
  // Brunbeiset panel i boden
  P.brunPanel = tegnet(256, (g, n) => {
    for (let i = 0; i < 4; i++) {
      const x = i * n / 4; g.fillStyle = skygge('#7a5c42', spre(0.05)); g.fillRect(x, 0, n / 4, n);
      for (let k = 0; k < 14; k++) { g.strokeStyle = `rgba(40,25,15,${0.1 + rnd() * 0.15})`; g.lineWidth = 1 + rnd(); const xx = x + rnd() * n / 4; g.beginPath(); g.moveTo(xx, 0); g.bezierCurveTo(xx + spre(4), n * .3, xx + spre(4), n * .7, xx + spre(3), n); g.stroke(); }
      g.fillStyle = 'rgba(20,12,6,.7)'; g.fillRect(x, 0, 3, n);
    }
    for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(230,220,200,${rnd() * 0.12})`; g.beginPath(); g.ellipse(rnd() * n, rnd() * n, 6 + rnd() * 20, 3 + rnd() * 12, 0, 0, PI * 2); g.fill(); }
  }, (g, n) => { for (let i = 0; i < 4; i++) { const x = i * n / 4; g.fillStyle = '#000'; g.fillRect(x, 0, 4, n); } }, 4);
  // Porøs trefiberplate i bodtaket
  P.fiber = tegnet(256, (g, n) => { g.fillStyle = '#6d665c'; g.fillRect(0, 0, n, n); prikker(g, n, 12000, 0.35); for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(30,28,25,${rnd() * .3})`; g.fillRect(rnd() * n, rnd() * n, 2 + rnd() * 8, 1); } },
    (g, n) => { g.fillStyle = '#808080'; g.fillRect(0, 0, n, n); prikker(g, n, 15000, 0.8); }, 2);
  // Badet: hvite fliser 20x20, blå bord, blå gulvfliser på skrå
  P.badHvit = tegnet(512, ...fliser(6, 6, 3, '#eef0f1', '#c9cdd0', 0.012), 5);
  P.badBla = tegnet(256, (g, n) => {
    g.fillStyle = '#9aa7b8'; g.fillRect(0, 0, n, n);
    for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) {
      const x = i * n / 2, y = j * n / 2;
      g.fillStyle = skygge('#253f78', spre(0.04)); g.fillRect(x + 2, y + 2, n / 2 - 4, n / 2 - 4);
      for (let k = 0; k < 10; k++) { g.strokeStyle = `rgba(200,210,235,${0.15 + rnd() * 0.25})`; g.lineWidth = 1 + rnd() * 2; g.beginPath(); g.moveTo(x + rnd() * n / 2, y + rnd() * n / 2); g.bezierCurveTo(x + rnd() * n / 2, y + rnd() * n / 2, x + rnd() * n / 2, y + rnd() * n / 2, x + rnd() * n / 2, y + rnd() * n / 2); g.stroke(); }
    }
  }, (g, n) => { g.fillStyle = '#000'; g.fillRect(0, 0, n, n); g.fillStyle = '#ccc'; for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) g.fillRect(i * n / 2 + 3, j * n / 2 + 3, n / 2 - 6, n / 2 - 6); }, 5);
  P.badGulvBla = tegnet(512, (g, n) => {
    g.fillStyle = '#c9cfd8'; g.fillRect(0, 0, n, n);
    g.save(); g.translate(n / 2, n / 2); g.rotate(PI / 4);
    const s = n / 2 / Math.SQRT2;
    for (let j = -4; j < 4; j++) for (let i = -4; i < 4; i++) {
      const x = i * s, y = j * s;
      g.fillStyle = skygge('#2c4a86', spre(0.05)); g.fillRect(x + 2, y + 2, s - 4, s - 4);
      for (let k = 0; k < 6; k++) { g.strokeStyle = `rgba(190,205,235,${0.1 + rnd() * 0.2})`; g.lineWidth = 1 + rnd() * 2; g.beginPath(); g.moveTo(x + rnd() * s, y + rnd() * s); g.quadraticCurveTo(x + rnd() * s, y + rnd() * s, x + rnd() * s, y + rnd() * s); g.stroke(); }
    }
    g.restore();
  }, (g, n) => {
    g.fillStyle = '#000'; g.fillRect(0, 0, n, n);
    g.save(); g.translate(n / 2, n / 2); g.rotate(PI / 4); const s = n / 2 / Math.SQRT2; g.fillStyle = '#c8c8c8';
    for (let j = -4; j < 4; j++) for (let i = -4; i < 4; i++) g.fillRect(i * s + 3, j * s + 3, s - 6, s - 6);
    g.restore();
  }, 5);
  // Svamptapet i gult (et soverom)
  P.gulSvamp = tegnet(256, (g, n) => { g.fillStyle = '#e8d49a'; g.fillRect(0, 0, n, n); for (let i = 0; i < 600; i++) { g.fillStyle = `rgba(${rnd() < .5 ? '255,245,210' : '200,170,100'},${rnd() * .16})`; g.beginPath(); g.ellipse(rnd() * n, rnd() * n, 6 + rnd() * 18, 4 + rnd() * 14, rnd() * PI, 0, PI * 2); g.fill(); } });
  // Børstet stål (kjøkkenets vegg over benken)
  P.borstet = tegnet(256, (g, n) => { g.fillStyle = '#9fa3a7'; g.fillRect(0, 0, n, n); for (let y = 0; y < n; y++) { g.fillStyle = `rgba(${rnd() < .5 ? '255,255,255' : '0,0,0'},${rnd() * .08})`; g.fillRect(0, y, n, 1); } });
  // Benkeplate: svart med blå og grå korn
  P.granitt = tegnet(256, (g, n) => { g.fillStyle = '#16181d'; g.fillRect(0, 0, n, n); for (let i = 0; i < 5000; i++) { g.fillStyle = ['rgba(70,90,140,.55)', 'rgba(150,150,155,.35)', 'rgba(0,0,0,.6)', 'rgba(40,60,110,.5)'][i % 4]; const s = 1 + rnd() * 3; g.fillRect(rnd() * n, rnd() * n, s, s); } });
  // Kjøkkenkappe med blomster
  P.kappe = tegnet(256, (g, n) => {
    g.fillStyle = '#f7f5f0'; g.fillRect(0, 0, n, n);
    for (let i = 0; i < 30; i++) { const x = rnd() * n, y = rnd() * n; g.fillStyle = ['#c9485b', '#e08aa0', '#6a9a5a', '#e5c25a'][i % 4]; g.beginPath(); g.arc(x, y, 3 + rnd() * 5, 0, PI * 2); g.fill(); }
  });
}

// Blad og barnål på gjennomsiktige kort (trær, busker, hekker)
export function bladTekstur(type) {
  return lerretTekstur(256, (g, n) => {
    g.clearRect(0, 0, n, n);
    const antall = type === 'gran' ? 0 : type === 'hekk' ? 420 : 160;
    if (type === 'gran') {
      g.strokeStyle = '#3b2a1e'; g.lineWidth = 3; g.beginPath(); g.moveTo(n / 2, n); g.lineTo(n / 2, 8); g.stroke();
      for (let y = 10; y < n; y += 5) {
        const b = (y / n) * n * 0.48;
        for (const s of [-1, 1]) {
          g.strokeStyle = `hsl(${120 + rnd() * 20},${30 + rnd() * 15}%,${14 + rnd() * 14}%)`; g.lineWidth = 2;
          g.beginPath(); g.moveTo(n / 2, y); g.lineTo(n / 2 + s * b * (0.7 + rnd() * 0.3), y + 10 + rnd() * 8); g.stroke();
        }
      }
      return;
    }
    for (let i = 0; i < antall; i++) {
      const r = Math.sqrt(rnd()) * n * 0.46, a = rnd() * PI * 2, x = n / 2 + Math.cos(a) * r, y = n / 2 + Math.sin(a) * r;
      const l = type === 'hekk' ? 6 + rnd() * 6 : 10 + rnd() * 12, w = l * (type === 'rodo' ? 0.32 : 0.55);
      let h, s, li;
      if (type === 'bok') { h = 78 + rnd() * 34; s = 35 + rnd() * 25; li = 20 + rnd() * 18; }
      else if (type === 'rodo') { h = 95 + rnd() * 20; s = 30 + rnd() * 20; li = 14 + rnd() * 16; }
      else if (type === 'hekk') { h = 85 + rnd() * 35; s = 35 + rnd() * 25; li = 16 + rnd() * 20; }
      else { h = 70 + rnd() * 40; s = 35 + rnd() * 30; li = 22 + rnd() * 22; }
      g.save(); g.translate(x, y); g.rotate(rnd() * PI * 2);
      const gr = g.createLinearGradient(-w, 0, w, 0);
      gr.addColorStop(0, `hsl(${h},${s}%,${li - 6}%)`); gr.addColorStop(1, `hsl(${h},${s}%,${li + 8}%)`);
      g.fillStyle = gr; g.beginPath(); g.ellipse(0, 0, l, w, 0, 0, PI * 2); g.fill();
      g.strokeStyle = `hsla(${h},${s}%,${li - 12}%,.6)`; g.lineWidth = 1; g.beginPath(); g.moveTo(-l, 0); g.lineTo(l, 0); g.stroke();
      g.restore();
    }
  });
}

// =====================================================================
//  MATERIALER
// =====================================================================
// s: hvor mange meter én teksturrute dekker (teksturen legges på etter verdensmål, så den ikke strekkes).
export function mat(farge, o = {}) {
  const t = o.t ? (typeof o.t === 'string' ? (TX[o.t] || P[o.t]) : o.t) : null;
  const m = new (o.fys ? THREE.MeshPhysicalMaterial : THREE.MeshStandardMaterial)({
    color: farge, roughness: o.r ?? 0.85, metalness: o.m ?? 0,
    map: o.map || (t && !o.utenFarge ? t.f : null) || null,
    normalMap: o.n === false ? null : (o.nmap || (t ? t.n : null) || null),
    roughnessMap: t && t.r && o.rmap !== false ? t.r : null,
    transparent: !!o.trans, opacity: o.op ?? 1, depthWrite: o.dw ?? !o.trans,
    emissive: o.em ?? 0x000000, emissiveIntensity: o.ei ?? 1, side: o.side ?? THREE.FrontSide,
    alphaTest: o.at ?? 0, envMapIntensity: o.env ?? 1,
  });
  if (m.normalMap && o.ns !== undefined) m.normalScale.set(o.ns, o.ns);
  if (o.fys) Object.assign(m, o.fys);
  if (o.polyOff) { m.polygonOffset = true; m.polygonOffsetFactor = -1; m.polygonOffsetUnits = -1; }
  m.userData.s = o.s || 0;
  return m;
}
export const M = {};
export function lagMaterialer() {
  lagTegnede();
  const puss = { nmap: TX.puss.n, ns: 0.25 };
  Object.assign(M, {
    // Vegger og tak
    hvit: mat(0xf1f1ee, { ...puss, s: 2.5 }), vegg: mat(0xf1f1ee, { ...puss, s: 2.5 }),
    lysgra: mat(0xc9cbcb, { ...puss, s: 2.5 }), lysgra2: mat(0xd7d8d7, { ...puss, s: 2.5 }), gralig: mat(0xbfc2c3, { ...puss, s: 2.5 }),
    tak: mat(0xf8f8f6, { ...puss, s: 3, r: 0.95 }),
    panel: mat(0xffffff, { t: 'panel', s: 1, r: 0.6 }), himling: mat(0xffffff, { t: 'panel', s: 1, r: 0.7 }),
    tapet: mat(0xffffff, { t: 'tapet', s: 0.72, r: 0.75 }),
    badVegg: mat(0xffffff, { t: 'badVegg', s: 1.2, r: 0.25 }), badGulv: mat(0xffffff, { t: 'badGulv', s: 0.9, r: 0.4 }),
    kjokkenFlis: mat(0xffffff, { t: 'kjokkenFlis', s: 0.6, r: 0.3 }), entreFlis: mat(0xffffff, { t: 'entreFlis', s: 0.9, r: 0.5 }),
    flisMork: mat(0xffffff, { t: 'flisMork', s: 1, r: 0.55 }),
    parkett: mat(0xfff3e2, { t: 'parkett', s: 1.6, r: 0.32, env: 1.2 }),
    furu: mat(0xffffff, { t: 'furu', s: 0.5, r: 0.5 }), himlingX: mat(0xffffff, { t: 'himlingX', s: 1, r: 0.6 }),
    brunPanel: mat(0xffffff, { t: 'brunPanel', s: 0.5, r: 0.7 }), fiber: mat(0xffffff, { t: 'fiber', s: 1.2, r: 1 }),
    badHvit: mat(0xffffff, { t: 'badHvit', s: 1.2, r: 0.18, env: 1.2 }), badBla: mat(0xffffff, { t: 'badBla', s: 0.4, r: 0.2, env: 1.2 }),
    badGulvBla: mat(0xffffff, { t: 'badGulvBla', s: 1.2, r: 0.3 }),
    blaVegg: mat(0x3e4f67, { ...puss, s: 2.5 }), graVegg: mat(0xa6a9ab, { ...puss, s: 2.5 }), kremVegg: mat(0xefeadf, { ...puss, s: 2.5 }),
    gulVegg: mat(0xffffff, { t: 'gulSvamp', s: 0.9, r: 0.85 }), kremPanel: mat(0xf3eee2, { t: 'panel', s: 1, r: 0.6 }),
    malt: mat(0xebebe8, { t: 'betong', s: 2, r: 0.8, utenFarge: true, ns: 0.6 }),
    furuBeis: mat(0xa8683e, { t: 'eik', s: 0.8, r: 0.45 }), bjorkInnr: mat(0xffe2b0, { t: 'eiklys', s: 0.9, r: 0.45 }),
    borstet: mat(0xffffff, { t: 'borstet', s: 0.6, r: 0.32, m: 0.85 }), granitt: mat(0xffffff, { t: 'granitt', s: 0.6, r: 0.18, env: 1.2 }),
    laminat: mat(0xfff6ea, { t: 'laminat', s: 2.2, r: 0.55, ns: 0.6 }),
    betongGulv: mat(0xa8a8a6, { t: 'betong', s: 2.5 }),
    kledning: mat(0xffffff, { t: 'kledning', s: 1, r: 0.7 }), mur: mat(0x9d9d99, { t: 'betong', s: 2.5 }),
    pipe: mat(0x6b6b6d, { t: 'betong', s: 1.2 }), pipeBeslag: mat(0x2c2d2f, { r: 0.5, m: 0.5 }),
    takstein: mat(0xb9bcbf, { t: 'takstein', s: 1.6, r: 0.75 }), takrenne: mat(0x2f3134, { r: 0.42, m: 0.6 }),
    ramme: mat(0xf8f8f6, { r: 0.4 }), list: mat(0xf6f6f3, { r: 0.45 }),
    glass: mat(0xd2e4ec, { trans: true, op: 0.16, r: 0.02, env: 1.6 }),
    glassFrost: mat(0xf2f4f5, { trans: true, op: 0.82, r: 0.4 }),
    glassMork: mat(0x26323d, { r: 0.08, m: 0.6, env: 1.3 }), dor: mat(0xf5f5f2, { r: 0.38 }),
    // Metall og plast
    metall: mat(0xc3c6ca, { r: 0.28, m: 0.9 }), stal: mat(0xd5d7d9, { r: 0.18, m: 0.95 }), krom: mat(0xeef0f2, { r: 0.06, m: 1 }),
    messing: mat(0xc9a55a, { r: 0.3, m: 0.9 }),
    svart: mat(0x1d1d1f, { r: 0.55 }), svartMatt: mat(0x1a1a1b, { r: 0.85 }), svartBlank: mat(0x0f0f11, { r: 0.12, m: 0.2 }),
    jern: mat(0x222223, { r: 0.7, m: 0.5 }), plastGra: mat(0x8d9094, { r: 0.5 }), plastHvit: mat(0xf2f2f0, { r: 0.35 }),
    // Tre
    eik: mat(0xffffff, { t: 'eik', s: 1.2, r: 0.55 }), eikLys: mat(0xfff2dc, { t: 'eiklys', s: 1.2, r: 0.55 }),
    valnott: mat(0xffffff, { t: 'valnott', s: 1.2, r: 0.55 }), heltre: mat(0xd9c39a, { t: 'eik', s: 0.8, r: 0.6 }),
    // Stoff
    sofa: mat(0x4f5054, { t: 'stoff', s: 0.5, r: 1 }), sofaLys: mat(0x8e9298, { t: 'stoff', s: 0.5, r: 1 }),
    kjellersofa: mat(0x5d6b78, { t: 'stoff', s: 0.5, r: 1 }),
    pute: mat(0xe6e0d6, { t: 'stoff', s: 0.4, r: 1 }), puteGul: mat(0xd4ad4c, { t: 'stoff', s: 0.4, r: 1 }), puteGra: mat(0xa6a29b, { t: 'stoff', s: 0.4, r: 1 }),
    pledd: mat(0xffffff, { t: 'pledd', s: 0.5, r: 1 }), pleddGra: mat(0xb8b4ad, { t: 'pledd', s: 0.5, r: 1 }),
    duk: mat(0xffffff, { t: 'duk', s: 0.55, r: 0.9 }),
    gardin: mat(0xd9d8d4, { t: 'voal', s: 0.4, r: 1, side: THREE.DoubleSide }),
    gardinBlad: mat(0xffffff, { t: 'gardinBlad', s: 0.5, r: 1, side: THREE.DoubleSide }),
    gardinBeige: mat(0xcfbc9b, { t: 'voal', s: 0.4, r: 1, side: THREE.DoubleSide }),
    kappe: mat(0xffffff, { t: 'kappe', s: 0.35, r: 1, side: THREE.DoubleSide }),
    teppe: mat(0xe8e2d6, { t: 'teppe', s: 0.8, r: 1 }), teppeMork: mat(0x3d4045, { t: 'teppe', s: 0.6, r: 1 }),
    teppeBad: mat(0xe9e3d8, { t: 'pledd', s: 0.4, r: 1 }),
    sengetoy: mat(0xf3f1ec, { t: 'stoff', s: 0.5, r: 1 }), dyne: mat(0xa9bbcc, { t: 'stoff', s: 0.6, r: 1 }),
    dyneGra: mat(0xb9b6b0, { t: 'stoff', s: 0.6, r: 1 }), dyneGronn: mat(0x7e9a7c, { t: 'stoff', s: 0.6, r: 1 }),
    hodegavl: mat(0x8b8d90, { t: 'stoff', s: 0.4, r: 1 }), handkle: mat(0xf2efe8, { t: 'pledd', s: 0.3, r: 1 }),
    handkleGra: mat(0x9c9890, { t: 'pledd', s: 0.3, r: 1 }),
    // Ute
    gress: mat(0xd8e6c0, { t: 'gress', s: 3, r: 1 }), gressUt: mat(0xb4c69a, { t: 'gress', s: 7, r: 1 }),
    asfalt: mat(0xffffff, { t: 'asfalt', s: 3.5, r: 0.95 }), terrasse: mat(0xffffff, { t: 'terrasse', s: 1.8, r: 0.9 }),
    stein: mat(0xffffff, { t: 'stein', s: 1.8 }), betong: mat(0xcfcfcc, { t: 'betong', s: 2.5 }),
    bark: mat(0xffffff, { t: 'bark', s: 1.2 }), bjork: mat(0xe8e5de, { r: 0.85 }), jord: mat(0x4a3a2c, { r: 1 }),
    kantstein: mat(0xa9a8a4, { t: 'betong', s: 1 }),
    // Lys (lyser når de er slått på)
    lampe: mat(0xfbf5e6, { em: 0xffe2b0, ei: 0 }), lampeGull: mat(0xd6b25a, { m: 0.7, r: 0.3, em: 0xffd590, ei: 0 }),
    // Diverse
    bil: mat(0x23375a, { r: 0.22, m: 0.6, env: 1.4 }), bilglass: mat(0x141a22, { r: 0.05, m: 0.6, env: 1.5 }),
    dekk: mat(0x161616, { r: 0.9 }), felg: mat(0xa9adb2, { r: 0.25, m: 0.85 }),
    speil: mat(0xe8eef2, { r: 0.02, m: 1, env: 1.2 }), skjerm: mat(0x07080a, { r: 0.08, m: 0.4 }),
    blomst: mat(0xe2587f, { r: 0.7 }), blomstHvit: mat(0xf3eee2, { r: 0.7 }), blomstLilla: mat(0x9a5fb5, { r: 0.7 }),
    potte: mat(0xb5643e, { r: 0.8 }), potteHvit: mat(0xeeeeea, { r: 0.4 }), potteGra: mat(0x6d6e70, { r: 0.6 }),
    lov: mat(0x4f7c36, { r: 0.8 }), lovMork: mat(0x325c2e, { r: 0.8 }), stilk: mat(0x5a7a3a, { r: 0.8 }),
    bok1: mat(0x7d2f2f), bok2: mat(0x2f4f7d), bok3: mat(0xc9b37a), bok4: mat(0x3f6b4b), bok5: mat(0xd9d4c8), bok6: mat(0x1f2a33),
    kartong: mat(0xb8916a, { r: 0.95 }), plastBla: mat(0x2f6fd0, { r: 0.4 }), rodt: mat(0xa8322c, { r: 0.55 }),
    hvitMatt: mat(0xeeeeec, { r: 0.6 }), hvitBlank: mat(0xfafafa, { r: 0.1, env: 1.2 }), porselen: mat(0xfdfdfb, { r: 0.08, env: 1.2 }),
    benk: mat(0x26272a, { r: 0.25, env: 1.1 }), kobber: mat(0xb06a45, { r: 0.35, m: 0.85 }),
    ved: mat(0x8a6a48, { r: 0.95 }), aske: mat(0x3a3836, { r: 1 }),
    gummi: mat(0x2a2a2a, { r: 0.8 }), lerret: mat(0xf0ede6, { r: 0.9 }),
    frukt1: mat(0xd8342c, { r: 0.4 }), frukt2: mat(0xe8b631, { r: 0.45 }), frukt3: mat(0x7dad3c, { r: 0.45 }), frukt4: mat(0xe27a2a, { r: 0.5 }),
    stearin: mat(0xf6f1e4, { r: 0.6, em: 0xffcc80, ei: 0 }),
    blaKlaer: mat(0x34496b, { t: 'stoff', s: 0.4, r: 1 }), rodKlaer: mat(0x8f2f2f, { t: 'stoff', s: 0.4, r: 1 }),
    beigeKlaer: mat(0xb9a688, { t: 'stoff', s: 0.4, r: 1 }), svartKlaer: mat(0x26272b, { t: 'stoff', s: 0.4, r: 1 }),
  });
  return M;
}
export const tegnede = () => P;

// =====================================================================
//  BYGGING: alt fast slås sammen per materiale, så det tegnes raskt også på telefon
// =====================================================================
const botter = new Map();
export const KOL = [];      // hindringer: { x0, x1, d0, d1, y0, y1 }
export const SKJUL = [];    // det som skjuler ting man vil trykke på (vegger og gulv)
export const FLATER = [];   // gulv og bakke: { x0, x1, d0, d1, h(x, d) }
export const STATISKE = [];
export const kol = (x0, x1, y0, y1, d0, d1, skjul = false) => {
  const k = { x0: Math.min(x0, x1), x1: Math.max(x0, x1), y0, y1, d0: Math.min(d0, d1), d1: Math.max(d0, d1) };
  KOL.push(k); if (skjul) SKJUL.push(k); return k;
};
export const flate = (x0, x1, d0, d1, h) => FLATER.push({ x0, x1, d0, d1, h: typeof h === 'number' ? () => h : h });

function settUV(g, s) {
  const p = g.attributes.position, n = g.attributes.normal, uv = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) {
    const nx = Math.abs(n.getX(i)), ny = Math.abs(n.getY(i)), nz = Math.abs(n.getZ(i));
    let u, v;
    if (ny >= nx && ny >= nz) { u = p.getX(i); v = p.getZ(i); }
    else if (nx >= nz) { u = p.getZ(i); v = p.getY(i); }
    else { u = p.getX(i); v = p.getY(i); }
    uv[2 * i] = u / s; uv[2 * i + 1] = v / s;
  }
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
}
export function legg(geo, m, kast = true) {
  let g = geo.index ? geo.toNonIndexed() : geo;
  for (const a of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(a)) g.deleteAttribute(a);
  if (!g.attributes.normal) g.computeVertexNormals();
  if (m.userData.s) settUV(g, m.userData.s);
  else if (!g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
  let b = botter.get(m);
  if (!b) botter.set(m, b = { deler: [], kast: true });
  b.deler.push(g);
  if (!kast) b.kast = false;
}
export function byggBotter() {
  for (const [m, b] of botter) {
    let n = 0; for (const g of b.deler) n += g.attributes.position.count;
    const Pa = new Float32Array(n * 3), N = new Float32Array(n * 3), U = new Float32Array(n * 2);
    let o = 0;
    for (const g of b.deler) {
      Pa.set(g.attributes.position.array, o * 3); N.set(g.attributes.normal.array, o * 3); U.set(g.attributes.uv.array, o * 2);
      o += g.attributes.position.count;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(Pa, 3));
    geo.setAttribute('normal', new THREE.BufferAttribute(N, 3));
    geo.setAttribute('uv', new THREE.BufferAttribute(U, 2));
    geo.computeBoundingSphere();
    const mesh = new THREE.Mesh(geo, m);
    mesh.castShadow = b.kast && !m.transparent; mesh.receiveShadow = !m.transparent;
    mesh.matrixAutoUpdate = false; mesh.updateMatrix();
    scene.add(mesh);
    STATISKE.push(mesh);
  }
  botter.clear();
}
function utsnitt(g, s, n) {
  const ny = new THREE.BufferGeometry();
  for (const a of ['position', 'normal', 'uv']) {
    const at = g.attributes[a];
    ny.setAttribute(a, new THREE.BufferAttribute(at.array.slice(s * at.itemSize, (s + n) * at.itemSize), at.itemSize));
  }
  return ny;
}
const SIDER = ['hoyre', 'venstre', 'topp', 'bunn', 'foran', 'bak']; // +x, -x, +y, -y, +z (lav d), -z (høy d)
function leggFlerMat(g, m, kast) {
  if (m.isMaterial) { legg(g, m, kast); return; }
  for (let f = 0; f < 6; f++) legg(utsnitt(g, f * 6, 6), m[SIDER[f]] || m.alle, kast);
}
// Boks i plankoordinater. m er ett materiale eller { alle, hoyre, venstre, topp, bunn, foran, bak }.
export function boks(x0, x1, y0, y1, d0, d1, m, k = true, kast = true, skjul = false) {
  if (x1 < x0) [x0, x1] = [x1, x0]; if (d1 < d0) [d0, d1] = [d1, d0];
  if (x1 - x0 <= 1e-4 || y1 - y0 <= 1e-4 || d1 - d0 <= 1e-4) return;
  const g = new THREE.BoxGeometry(x1 - x0, y1 - y0, d1 - d0).toNonIndexed();
  g.translate((x0 + x1) / 2, (y0 + y1) / 2, -(d0 + d1) / 2);
  leggFlerMat(g, m, kast);
  if (k) kol(x0, x1, y0, y1, d0, d1, skjul);
}
// Avrundet boks (møbler, puter)
export function rboks(x0, x1, y0, y1, d0, d1, m, r = 0.02, seg = 2, k = false) {
  const w = x1 - x0, h = y1 - y0, l = d1 - d0;
  const g = new RoundedBoxGeometry(w, h, l, seg, Math.min(r, w / 2 - 1e-3, h / 2 - 1e-3, l / 2 - 1e-3));
  g.translate((x0 + x1) / 2, (y0 + y1) / 2, -(d0 + d1) / 2);
  legg(g, m);
  if (k) kol(x0, x1, y0, y1, d0, d1);
}
// Skrå plate mellom to punkter (d, y), over bredden x0–x1 (tak, trappevanger, rekkverk).
export function skraa(x0, x1, dA, yA, dB, yB, t, m, kast = true) {
  if (dB > dA) [dA, yA, dB, yB] = [dB, yB, dA, yA];   // så oversiden av platen vender opp
  const dy = yB - yA, dz = -(dB - dA), L = Math.hypot(dy, dz), a = Math.atan2(-dy, dz);
  const g = new THREE.BoxGeometry(x1 - x0, t, L).toNonIndexed();
  g.rotateX(a); g.translate((x0 + x1) / 2, (yA + yB) / 2, -(dA + dB) / 2);
  leggFlerMat(g, m, kast);
}
// Skrå plate langs x (takutspring over inngangen).
export function skraaX(xA, yA, xB, yB, d0, d1, t, m) {
  const L = Math.hypot(xB - xA, yB - yA), b = Math.atan2(yB - yA, xB - xA);
  const g = new THREE.BoxGeometry(L, t, d1 - d0).toNonIndexed();
  g.rotateZ(b); g.translate((xA + xB) / 2, (yA + yB) / 2, -(d0 + d1) / 2);
  leggFlerMat(g, m, true);
}
// Prisme: et omriss i (d, y)-planet trukket ut fra x0 til x1 (gavltrekanter, vegg under trappa).
export function prisme(pkt, x0, x1, m) {
  const s = new THREE.Shape(pkt.map(([d, y]) => new THREE.Vector2(d, y)));
  const g = new THREE.ExtrudeGeometry(s, { depth: x1 - x0, bevelEnabled: false });
  g.applyMatrix4(new THREE.Matrix4().set(0, 0, 1, x0, 0, 1, 0, 0, -1, 0, 0, 0, 0, 0, 0, 1));
  legg(g, m);
}
// Grunnflate: et omriss i planet [[x, d], …] trukket opp fra y0 til y1 (svingtrinn i trappa).
export function grunnflate(pkt, y0, y1, m, kast = true) {
  const s = new THREE.Shape(pkt.map(([x, d]) => new THREE.Vector2(x, d)));
  const g = new THREE.ExtrudeGeometry(s, { depth: y1 - y0, bevelEnabled: false });
  g.applyMatrix4(new THREE.Matrix4().set(1, 0, 0, 0, 0, 0, 1, y0, 0, -1, 0, 0, 0, 0, 0, 1));
  legg(g, m, kast);
}
// Rør mellom to punkter i plankoordinater
export function ror(a, b, r, m, seg = 10, kast = true) {
  const A = new THREE.Vector3(a[0], a[1], -a[2]), B = new THREE.Vector3(b[0], b[1], -b[2]);
  const L = A.distanceTo(B), g = new THREE.CylinderGeometry(r, r, L, seg, 1);
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize());
  g.applyQuaternion(q); g.translate((A.x + B.x) / 2, (A.y + B.y) / 2, (A.z + B.z) / 2);
  legg(g, m, kast);
}

// Møbelbygger: lokale koordinater (x, y, d) rundt et punkt, dreid 0/90/180/270 grader.
// Med rot 0 vender forsiden mot lav d (mot veien). 90: mot +x (gavlen), 180: mot hagen, 270: mot naboen.
export function mo(x, y, d, rot = 0) {
  const M4 = new THREE.Matrix4().makeTranslation(x, y, -d).multiply(new THREE.Matrix4().makeRotationY(rot * PI / 180));
  const ut = (g, m, kast = true) => { g.applyMatrix4(M4); legg(g, m, kast); return g; };
  const kolAv = g => { g.computeBoundingBox(); const b = g.boundingBox; kol(b.min.x, b.max.x, b.min.y, b.max.y, -b.max.z, -b.min.z); };
  return {
    M4,
    // boks
    b(x0, x1, y0, y1, d0, d1, m, k = false, kast = true) {
      const g = new THREE.BoxGeometry(x1 - x0, y1 - y0, d1 - d0).toNonIndexed();
      g.translate((x0 + x1) / 2, (y0 + y1) / 2, -(d0 + d1) / 2); ut(g, m, kast); if (k) kolAv(g);
    },
    // avrundet boks
    r(x0, x1, y0, y1, d0, d1, m, r = 0.02, k = false, seg = 2) {
      const w = x1 - x0, h = y1 - y0, l = d1 - d0;
      const g = new RoundedBoxGeometry(w, h, l, seg, Math.max(0.001, Math.min(r, w / 2 - 1e-3, h / 2 - 1e-3, l / 2 - 1e-3)));
      g.translate((x0 + x1) / 2, (y0 + y1) / 2, -(d0 + d1) / 2); ut(g, m); if (k) kolAv(g);
    },
    // sylinder (r0 topp, r1 bunn), står på ly
    s(r0, r1, h, lx, ly, ld, m, seg = 20, k = false) {
      const g = new THREE.CylinderGeometry(r0, r1, h, seg).toNonIndexed();
      g.translate(lx, ly + h / 2, -ld); ut(g, m); if (k) kolAv(g);
    },
    // liggende sylinder langs x eller d
    sl(r, len, lx, ly, ld, akse, m, seg = 16) {
      const g = new THREE.CylinderGeometry(r, r, len, seg);
      if (akse === 'x') g.rotateZ(PI / 2); else g.rotateX(PI / 2);
      g.translate(lx, ly, -ld); ut(g, m);
    },
    // kule (sy: flatt/høyt)
    k(r, lx, ly, ld, m, sy = 1, seg = 14, sx = 1) {
      const g = new THREE.SphereGeometry(r, seg, Math.max(6, seg >> 1));
      g.scale(sx, sy, sx); g.translate(lx, ly, -ld); ut(g, m);
    },
    // dreid profil: [[r, y], ...]
    l(pkt, lx, ly, ld, m, seg = 24) {
      const g = new THREE.LatheGeometry(pkt.map(([r, yy]) => new THREE.Vector2(r, yy)), seg);
      g.translate(lx, ly, -ld); ut(g, m);
    },
    // ring
    t(R, r, lx, ly, ld, m, liggende = true, seg = 24, bue = PI * 2) {
      const g = new THREE.TorusGeometry(R, r, 8, seg, bue);
      if (liggende) g.rotateX(PI / 2); g.translate(lx, ly, -ld); ut(g, m);
    },
    // rør mellom to lokale punkter
    ror(a, b, r, m, seg = 8) {
      const A = new THREE.Vector3(a[0], a[1], -a[2]), B = new THREE.Vector3(b[0], b[1], -b[2]);
      const L = A.distanceTo(B), g = new THREE.CylinderGeometry(r, r, L, seg, 1);
      g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize()));
      g.translate((A.x + B.x) / 2, (A.y + B.y) / 2, (A.z + B.z) / 2); ut(g, m);
    },
    g(geo, m, kast = true) { ut(geo.index ? geo.toNonIndexed() : geo, m, kast); },
    kol(x0, x1, y0, y1, d0, d1) { const g = new THREE.BoxGeometry(x1 - x0, y1 - y0, d1 - d0); g.translate((x0 + x1) / 2, (y0 + y1) / 2, -(d0 + d1) / 2); g.applyMatrix4(M4); kolAv(g); },
    // egen mesh (ikke slått sammen), f.eks. noe som kan trykkes på eller beveger seg
    egen(geo, m, foreldre = scene) { const me = new THREE.Mesh(geo, m); me.applyMatrix4(M4); me.castShadow = true; me.receiveShadow = true; foreldre.add(me); return me; },
  };
}

// =====================================================================
//  TING MAN KAN TRYKKE PÅ
// =====================================================================
// Hver har tekst() for hintet og gjor() for handlingen. Meshene legges i TRYKK.
export const TRYKK = [];
export function trykkbar(meshes, h) {
  for (const me of [].concat(meshes)) { me.userData.handling = h; TRYKK.push(me); }
  return h;
}

// =====================================================================
//  DØRER
// =====================================================================
export const DORER = [];
export const APNINGER = [];   // åpninger i vegger, så listverket stopper ved dem: { lang, c, a0, a1, y0 }
let veksle = null;
export const settDorlyd = f => { veksle = f; };

function dorHandtak(grp, w, t, side) {
  // Vrider av stål på begge sider, med rund rosett
  const add = (geo, m) => { const me = new THREE.Mesh(geo, m); me.castShadow = true; grp.add(me); return me; };
  for (const s of [-1, 1]) {
    const z = s * (t / 2);
    const ros = new THREE.CylinderGeometry(0.026, 0.026, 0.012, 20); ros.rotateX(PI / 2); ros.translate(w - 0.07, 1.0, z + s * 0.006); add(ros, M.stal);
    const hals = new THREE.CylinderGeometry(0.009, 0.009, 0.055, 10); hals.rotateX(PI / 2); hals.translate(w - 0.07, 1.0, z + s * 0.035); add(hals, M.stal);
    const arm = new THREE.CylinderGeometry(0.0095, 0.0095, 0.13, 10); arm.rotateZ(PI / 2); arm.translate(w - 0.07 - 0.06 * side, 1.0, z + s * 0.062); add(arm, M.stal);
    const ns = new THREE.CylinderGeometry(0.012, 0.012, 0.01, 14); ns.rotateX(PI / 2); ns.translate(w - 0.07, 0.9, z + s * 0.005); add(ns, M.stal);
  }
}
function dorblad(w, h, type) {
  const grp = new THREE.Group();
  const add = (x0, x1, y0, y1, z0, z1, m, r = 0) => {
    const g = r ? new RoundedBoxGeometry(x1 - x0, y1 - y0, z1 - z0, 2, r) : new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0);
    g.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
    const me = new THREE.Mesh(g, m); me.castShadow = m !== M.glass; me.receiveShadow = true; grp.add(me); return me;
  };
  const t = type === 'inne' ? 0.04 : 0.058;
  if (type === 'glass') {
    const f = 0.1;
    add(0, f, 0, h, -t / 2, t / 2, M.ramme, 0.006); add(w - f, w, 0, h, -t / 2, t / 2, M.ramme, 0.006);
    add(0, w, 0, f + 0.1, -t / 2, t / 2, M.ramme, 0.006); add(0, w, h - f, h, -t / 2, t / 2, M.ramme, 0.006);
    add(f, w - f, f + 0.1, h - f, -0.006, 0.006, M.glass);
    for (const z of [-t / 2 - 0.004, t / 2 - 0.004]) { add(f - 0.012, f, f + 0.1, h - f, z, z + 0.008, M.list); add(w - f, w - f + 0.012, f + 0.1, h - f, z, z + 0.008, M.list); }
  } else if (type === 'kjol') {
    add(0, w, 0, h, -t / 2, t / 2, M.hvitBlank, 0.01);
    add(w - 0.06, w - 0.04, h * 0.2, h * 0.8, t / 2, t / 2 + 0.035, M.stal, 0.008);
    return grp;
  } else {
    add(0, w, 0, h, -t / 2, t / 2, M.dor, 0.004);
    if (type === 'ytter') {
      // Ytterdør med buet glassfelt øverst og fyllinger under
      const cx = w / 2, gy0 = h * 0.64, gy1 = h * 0.9, r = w * 0.27;
      const form = new THREE.Shape();
      form.moveTo(cx - r, gy0); form.lineTo(cx + r, gy0); form.lineTo(cx + r, gy1 - r * 0.5);
      form.quadraticCurveTo(cx, gy1 + r * 0.35, cx - r, gy1 - r * 0.5); form.closePath();
      const gg = new THREE.ExtrudeGeometry(form, { depth: t + 0.004, bevelEnabled: false, curveSegments: 10 }); gg.translate(0, 0, -(t + 0.004) / 2);
      const gm = new THREE.Mesh(gg, M.glassMork); grp.add(gm);
      add(cx - 0.012, cx + 0.012, gy0, gy1, -t / 2 - 0.006, t / 2 + 0.006, M.ramme);
      for (const s of [-1, 1]) {
        const z = s * t / 2;
        for (const [y0, y1] of [[0.12, 0.62], [0.72, gy0 - 0.08]]) {
          add(0.14, w - 0.14, y0, y1, z - 0.004, z + 0.004, M.list, 0.003);
          add(0.16, w - 0.16, y0 + 0.02, y1 - 0.02, z - 0.0065, z + 0.0065, M.dor, 0.003);
        }
      }
      // Postsprekk og ringeklokke-skilt
      add(w * 0.3, w * 0.7, 0.62, 0.66, t / 2, t / 2 + 0.012, M.stal);
    } else {
      // Innerdør med tre fyllinger
      for (const s of [-1, 1]) {
        const z = s * t / 2;
        for (const [y0, y1] of [[0.1, 0.62], [0.72, 1.32], [1.42, h - 0.1]]) {
          add(0.12, w - 0.12, y0, y1, z - 0.004, z + 0.004, M.list, 0.003);
          add(0.135, w - 0.135, y0 + 0.015, y1 - 0.015, z - 0.0065, z + 0.0065, M.dor, 0.003);
        }
      }
    }
  }
  dorHandtak(grp, w, t, 1);
  // Hengsler
  for (const y of [0.22, h - 0.25]) add(-0.006, 0.006, y, y + 0.1, -t / 2 - 0.003, t / 2 + 0.003, M.stal);
  return grp;
}
// lang: veggens retning, c: veggens midte, a0–a1: åpningen, hengsel 'a'/'b', mot: '+' (mot +d eller +x) eller '-'.
export function dor({ lang, c, a0, a1, y0, h, hengsel = 'a', mot = '+', type = 'inne', apen = false, navn = 'døra', laast = null, vinkel = 0.95, blad = null }) {
  const w = a1 - a0, ha = hengsel === 'a' ? a0 : a1, sg = hengsel === 'a' ? 1 : -1;
  const hx = lang === 'x' ? ha : c, hd = lang === 'x' ? c : ha;
  const cw = lang === 'x' ? { x: sg, z: 0 } : { x: 0, z: -sg };
  const nw = lang === 'x' ? { x: 0, z: mot === '+' ? -1 : 1 } : { x: mot === '+' ? 1 : -1, z: 0 };
  const th0 = Math.atan2(-cw.z, cw.x);
  const rot = (cw.z * nw.x - cw.x * nw.z) > 0 ? 1 : -1;
  const pivot = new THREE.Group(); pivot.position.set(hx, y0, -hd); pivot.rotation.y = th0; scene.add(pivot);
  const b = blad || dorblad(w - 0.03, h - 0.02, type); b.position.x = 0.015; b.position.y = 0.005; pivot.add(b);
  const t = 0.07;
  const D = {
    type: 'dor', pivot, th0, rot, v: apen ? 1 : 0, mal: apen ? 1 : 0, navn, laast, vinkel,
    kol: lang === 'x' ? { x0: a0, x1: a1, d0: c - t, d1: c + t, y0, y1: y0 + h } : { x0: c - t, x1: c + t, d0: a0, d1: a1, y0, y1: y0 + h },
    sett(v) { pivot.rotation.y = th0 + rot * (1 - Math.pow(1 - v, 2)) * PI / 2 * vinkel; },
  };
  const meshes = []; b.traverse(o => { if (o.isMesh) meshes.push(o); });
  D.handling = trykkbar(meshes, { tekst: () => D.laast ? 'Låst' : `${D.mal ? 'Lukk' : 'Åpne'} ${D.navn}`, gjor: () => veksle && veksle(D), dor: D });
  D.sett(D.v);
  DORER.push(D);
  if (type !== 'kjol') APNINGER.push({ lang, c, a0, a1, y0 });
  return D;
}
