// Ute: terreng, garasjer med takterrasse mot veien, inngangstrapper, terrassen bak, hagen og nabolaget.
// Planmål som i resten av huset: x fra skilleveggen (0) mot gavlen, d fra fasaden mot veien (0) bakover mot hagen.
// Naboen ligger på negativ x. Veien ligger lavere enn hagen; garasjene står i skråningen med terrasse på taket.
import {
  THREE, PI, GK, GH, BF, BB, MOBIL, M, boks, rboks, skraa, skraaX, prisme, ror, mo, kol, flate, legg, mat,
  rnd, spre, klemme, lerp, bladTekstur, lerretTekstur, scene, TX,
} from './grunn.js';
import { trapp, vindu } from './bygning.js';

export const RV = -3.9;   // veien
const speil = x => -0.2 - x;

// ---------- Planter på kort med blad (gjennomsiktige plan i kryss) ----------
let BM = null;
function bladMat() {
  if (BM) return BM;
  const lag = (type, farge) => { const m = mat(farge, { map: bladTekstur(type), at: 0.45, side: THREE.DoubleSide, r: 0.85 }); m.userData.s = 0; return m; };
  BM = { bok: lag('bok', 0xffffff), rodo: lag('rodo', 0xffffff), hekk: lag('hekk', 0xffffff), gran: lag('gran', 0xffffff), bjork: lag('bok', 0xe8f0c0) };
  BM.stamme = mat(0xffffff, { t: 'bark', s: 0.8, r: 0.95 });
  BM.bjorkStamme = mat(0xe9e6df, { r: 0.8 });
  BM.blomstRodo = mat(0xc4427a, { r: 0.7 });
  return BM;
}
// Ett bladkort: plan med størrelse s, dreid tilfeldig, sentrum i (x, y, d) i plan
function kort(x, y, d, s, m) {
  const g = new THREE.PlaneGeometry(s, s);
  g.rotateY(rnd() * PI); g.rotateX(spre(0.6)); g.rotateZ(spre(0.6));
  g.translate(x, y, -d); legg(g, m, true);
}
// Krone: mange kort spredt i en ellipsoide
function krone(x, y, d, rx, ry, n, s, m) {
  for (let i = 0; i < n; i++) {
    const u = rnd() * 2 - 1, a = rnd() * PI * 2, r = Math.cbrt(rnd());
    const q = Math.sqrt(1 - u * u) * r;
    kort(x + Math.cos(a) * q * rx, y + u * r * ry, d + Math.sin(a) * q * rx, s * (0.8 + rnd() * 0.4), m);
  }
}
function lovtre(x, y, d, h, type = 'bok') {
  const B = bladMat(), o = mo(x, y, d), st = type === 'bjork' ? B.bjorkStamme : B.stamme;
  o.s(0.1 * h / 8, 0.17 * h / 8, h * 0.55, 0, 0, 0, st, 10);
  for (let i = 0; i < 6; i++) {
    const a = i / 6 * PI * 2 + spre(0.4), y0 = h * (0.35 + rnd() * 0.2);
    o.ror([0, y0, 0], [Math.cos(a) * h * 0.22, y0 + h * 0.25, Math.sin(a) * h * 0.22], 0.05 * h / 8, st, 6);
  }
  kol(x - 0.2, x + 0.2, y, y + 3, d - 0.2, d + 0.2);
  const nk = MOBIL ? 50 : 110;
  krone(x, y + h * 0.66, d, h * 0.3, h * 0.27, nk, h * 0.2, type === 'bjork' ? B.bjork : B.bok);
}
function grantre(x, y, d, h, r) {
  const B = bladMat(), o = mo(x, y, d);
  o.s(0.06, 0.14, h * 0.9, 0, 0, 0, B.stamme, 8);
  const lag = Math.round(h * 2.2);
  for (let i = 0; i < lag; i++) {
    const t = i / lag, yy = h * (0.12 + t * 0.85), rr = r * (1 - t) + 0.15;
    for (let k = 0; k < 3; k++) {
      const g = new THREE.PlaneGeometry(rr * 2.1, rr * 1.4); g.translate(0, -rr * 0.25, 0); g.rotateY(k * PI / 3 + i * 0.7); g.translate(x, y + yy, -d); legg(g, B.gran);
    }
  }
  kol(x - r * 0.5, x + r * 0.5, y, y + h, d - r * 0.5, d + r * 0.5);
}
function thuja(x, y, d, h, r) {
  const B = bladMat(), o = mo(x, y, d);
  o.l([[0, 0], [r * 0.85, h * 0.05], [r, h * 0.3], [r * 0.85, h * 0.65], [r * 0.4, h * 0.92], [0, h]], 0, 0, 0, mat(0x2f4a28, { r: 0.95 }), 12);
  krone(x, y + h * 0.5, d, r * 0.95, h * 0.48, MOBIL ? 16 : 34, r * 0.9, B.hekk);
  kol(x - r * 0.8, x + r * 0.8, y, y + h, d - r * 0.8, d + r * 0.8);
}
function rododendron(x, y, d, r, blomster = true) {
  const B = bladMat(), o = mo(x, y, d);
  o.k(r * 0.85, 0, r * 0.55, 0, mat(0x223a22, { r: 1 }), 0.7, 10);
  krone(x, y + r * 0.6, d, r, r * 0.55, MOBIL ? 18 : 40, r * 0.7, B.rodo);
  if (blomster) for (let i = 0; i < 9; i++) { const a = rnd() * PI * 2; o.k(0.09, Math.cos(a) * r * 0.75, r * (0.75 + rnd() * 0.4), Math.sin(a) * r * 0.75, B.blomstRodo, 0.8, 8); }
  kol(x - r * 0.8, x + r * 0.8, y, y + r * 1.2, d - r * 0.8, d + r * 0.8);
}
function hekk(x0, x1, d0, d1, y0, h) {
  const B = bladMat(), kjerne = mat(0x29401f, { r: 1 });
  boks(x0 + 0.1, x1 - 0.1, y0, y0 + h - 0.15, d0 + 0.1, d1 - 0.1, kjerne, true);
  const L = Math.max(x1 - x0, d1 - d0), n = Math.round(L * (MOBIL ? 6 : 14) * h / 2);
  for (let i = 0; i < n; i++) {
    const x = lerp(x0, x1, rnd()), d = lerp(d0, d1, rnd()), y = y0 + rnd() * h;
    kort(x, y, d, 0.55 + rnd() * 0.3, B.hekk);
  }
}

// ---------- Gress som beveger seg i vinden ----------
export const VIND = { t: { value: 0 } };
function gress(omrader) {
  const blad = new THREE.BufferGeometry(), P = [], H = [];
  // Én tust: fem blad i en liten vifte, hvert blad én spiss trekant
  for (let i = 0; i < 5; i++) {
    const a = i / 5 * PI + spre(0.2), h = 0.06 + rnd() * 0.07, w = 0.008, lx = spre(0.06), lz = spre(0.06), b = spre(0.035);
    const cx = Math.cos(a) * w, cz = Math.sin(a) * w;
    P.push(lx - cx, 0, lz - cz, lx + cx, 0, lz + cz, lx + b, h, lz + b * 0.5);
    H.push(0, 0, 1);
  }
  blad.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  blad.setAttribute('h', new THREE.Float32BufferAttribute(H, 1));
  blad.computeVertexNormals();
  const nrm = blad.attributes.normal; for (let i = 0; i < nrm.count; i++) nrm.setXYZ(i, 0, 1, 0);
  const m = new THREE.MeshStandardMaterial({ color: 0x7c9b47, roughness: 0.9, side: THREE.DoubleSide });
  m.onBeforeCompile = s => {
    s.uniforms.uTid = VIND.t;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float h; uniform float uTid; varying float vH;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vH = h;
        vec3 ip = instanceMatrix[3].xyz;
        float v = sin(uTid * 1.7 + ip.x * 0.35 + ip.z * 0.22) * 0.5 + sin(uTid * 3.1 + ip.x * 1.3) * 0.2;
        transformed.x += v * 0.07 * h; transformed.z += v * 0.04 * h;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vH;')
      .replace('vec4 diffuseColor = vec4( diffuse, opacity );', 'vec4 diffuseColor = vec4( mix(diffuse * 0.45, diffuse * 1.15, vH), opacity );');
  };
  // Gresset deles i ruter på 5 x 5 m, så det som er bak kameraet eller langt unna ikke tegnes
  const tetthet = MOBIL ? 14 : 34, RUTE = 5, ruter = new Map();
  const M4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), sk = new THREE.Vector3(), p = new THREE.Vector3();
  for (const o of omrader) {
    const k = Math.round((o.x1 - o.x0) * (o.d1 - o.d0) * tetthet);
    for (let j = 0; j < k; j++) {
      const x = lerp(o.x0, o.x1, rnd()), d = lerp(o.d0, o.d1, rnd());
      e.set(0, rnd() * PI * 2, 0); q.setFromEuler(e); const s = 0.8 + rnd() * 0.5; sk.set(s, s * (0.7 + rnd() * 0.6), s);
      p.set(x, o.h(x, d), -d); M4.compose(p, q, sk);
      const nk = Math.floor(x / RUTE) + ',' + Math.floor(d / RUTE);
      if (!ruter.has(nk)) ruter.set(nk, { x: (Math.floor(x / RUTE) + 0.5) * RUTE, d: (Math.floor(d / RUTE) + 0.5) * RUTE, m: [] });
      ruter.get(nk).m.push(M4.clone());
    }
  }
  for (const r of ruter.values()) {
    const im = new THREE.InstancedMesh(blad, m, r.m.length);
    r.m.forEach((mx, i) => im.setMatrixAt(i, mx));
    im.receiveShadow = true; im.computeBoundingSphere(); im.boundingSphere.radius += 0.2;
    im.userData.x = r.x; im.userData.d = r.d;
    scene.add(im); GRESS.push(im);
  }
}
// Gressruter langt unna skjules (kalles fra hus.js et par ganger i sekundet)
export const GRESS = [];
export function gressAvstand(x, d, maks) {
  for (const g of GRESS) g.visible = (g.userData.x - x) ** 2 + (g.userData.d - d) ** 2 < maks * maks;
}

// ---------- Inngangstrapp med repos, rekkverk og lite saltak på stolper ----------
function inngang(a0, a1, egen) {
  const xm = (a0 + a1) / 2, rx0 = xm - 0.62, rx1 = xm + 0.62;
  boks(rx0, rx1, BF, -0.03, -1.15, -0.2, { alle: M.betong, topp: M.stein }); flate(rx0, rx1, -1.15, -0.2, -0.03);
  trapp({ x0: xm - 0.5, x1: xm + 0.5, dA: -1.15, hA: -0.03, dB: -3.05, hB: BF, n: 7, tM: M.betong, massiv: true, bunn: BF, kolTrinn: true });
  // Rekkverk i hvitmalt tre langs reposet og trappa
  for (const x of [rx0, rx1 - 0.05]) {
    boks(x, x + 0.05, -0.03, 0.95, -1.15, -1.1, M.ramme);
    boks(x - 0.01, x + 0.06, 0.92, 0.97, -1.15, -0.2, M.ramme);
    for (let d = -1.05; d < -0.25; d += 0.12) boks(x + 0.012, x + 0.038, -0.03, 0.92, d - 0.012, d + 0.012, M.ramme, false);
    kol(x, x + 0.05, -0.03, 0.97, -1.15, -0.2);
    skraa(x, x + 0.05, -1.15, 0.93, -3.05, BF + 0.95, 0.06, M.ramme); kol(x, x + 0.05, BF, 0.97, -3.05, -1.15);
    boks(x, x + 0.05, BF, BF + 1.0, -3.1, -3.0, M.ramme, false);
    for (let i = 0; i < 7; i++) { const d = -1.3 - i * 0.255, yb = -0.03 - (i + 0.5) * ((-0.03 - BF) / 7); boks(x + 0.012, x + 0.038, yb, yb + 0.9 - 0.02, d - 0.012, d + 0.012, M.ramme, false); }
  }
  // Stolper og tak (saltak med ryggen ut fra veggen)
  for (const x of [rx0 + 0.02, rx1 - 0.07]) boks(x, x + 0.05, 0.97, 2.32, -1.15, -1.1, M.ramme, false);
  const y0 = 2.32, y1 = 2.78;
  skraaX(rx0 - 0.18, y0 - 0.05, xm, y1, -1.35, -0.2, 0.05, { alle: M.ramme, topp: M.takstein });
  skraaX(xm, y1, rx1 + 0.18, y0 - 0.05, -1.35, -0.2, 0.05, { alle: M.ramme, topp: M.takstein });
  boks(rx0 - 0.02, rx1 + 0.02, y0 - 0.08, y0, -1.2, -1.1, M.ramme, false);
  const tre = new THREE.ExtrudeGeometry(new THREE.Shape([new THREE.Vector2(rx0 - 0.05, y0), new THREE.Vector2(rx1 + 0.05, y0), new THREE.Vector2(xm, y1 - 0.02)]), { depth: 0.03, bevelEnabled: false });
  tre.translate(0, 0, 1.33); legg(tre, M.ramme);
  boks(xm - 0.04, xm + 0.04, y1 - 0.04, y1 + 0.06, -1.38, -0.2, M.takrenne, false);
  // Lampe ved døra, husnummer uten tall, og blomster
  const lx = a1 + 0.22 * (egen ? 1 : -1);
  boks(lx - 0.07, lx + 0.07, 1.55, 1.82, -0.32, -0.2, M.svart, false); boks(lx - 0.055, lx + 0.055, 1.58, 1.79, -0.33, -0.32, egen || M.lampe, false);
  const pa = mo(rx1 - 0.3, -0.03, -0.9); pa.l([[0, 0], [0.12, 0], [0.15, 0.3], [0, 0.3]], 0, 0, 0, M.potteGra, 16);
  rododendron(rx1 - 0.3, 0.27, -0.9, 0.22, true);
  // Dørmatte
  boks(xm - 0.4, xm + 0.4, -0.03, -0.015, -0.75, -0.25, M.teppeMork, false);
}

// ---------- Garasjer langs veien med takterrasse ----------
function garasjer() {
  const x0 = -6.8, x1 = 6.8, dF = -11.2, dB = -5.5;
  // Støttemur med fire porter
  const porter = [[-6.3, -3.9], [-3.6, -1.2], [0.8, 3.2], [3.5, 5.9]];
  const hull = porter.map(([a, b]) => ({ a, b, y0: RV, y1: RV + 2.15 }));
  const mur = { m: { alle: M.mur, foran: mat(0xd5d3cc, { t: 'betong', s: 2 }) } };
  let a = x0; for (const h of hull) { boks(a, h.a, RV, BF - 0.12, dF, dF + 0.25, mur.m); boks(h.a, h.b, h.y1, BF - 0.12, dF, dF + 0.25, mur.m); a = h.b; } boks(a, x1, RV, BF - 0.12, dF, dF + 0.25, mur.m);
  boks(x0 - 0.05, x1 + 0.05, BF - 0.12, BF + 0.05, dF - 0.05, dF + 0.3, M.betong);
  const port = mat(0xe9e8e3, { r: 0.45 });
  for (const [a0, a1] of porter) {
    boks(a0, a1, RV, RV + 2.15, dF + 0.1, dF + 0.14, port);
    for (let y = RV + 0.42; y < RV + 2.1; y += 0.43) boks(a0 + 0.02, a1 - 0.02, y - 0.012, y + 0.012, dF + 0.08, dF + 0.1, M.lysgra, false);
    boks((a0 + a1) / 2 - 0.12, (a0 + a1) / 2 + 0.12, RV + 0.3, RV + 0.34, dF + 0.04, dF + 0.08, M.stal, false);
    for (const x of [a0 - 0.06, a1]) boks(x, x + 0.06, RV, RV + 2.2, dF - 0.02, dF + 0.1, M.ramme, false);
    boks(a0 - 0.06, a1 + 0.06, RV + 2.15, RV + 2.21, dF - 0.02, dF + 0.1, M.ramme, false);
    const l = mo((a0 + a1) / 2, RV + 2.35, dF); l.r(-0.09, 0.09, 0, 0.12, -0.06, 0, M.svart, 0.01); l.b(-0.07, 0.07, 0.01, 0.03, -0.07, -0.06, M.lampe);
  }
  // Mellomvegger inni (ikke synlige) og garasjegolv; takterrassen i betong
  boks(x0, x1, BF - 0.02, BF + 0.005, dF + 0.25, dB, M.betong, false); flate(x0, x1, dF, dB, BF + 0.005);
  for (let x = x0 + 0.5; x < x1; x += 1.0) boks(x, x + 0.01, BF + 0.005, BF + 0.006, dF + 0.3, dB, M.mur, false);
  // Hvitt gjerde rundt takterrassen
  const gjerde = (a0, a1, d0, d1) => {
    const langsX = a1 - a0 > d1 - d0;
    boks(a0, a1, BF + 0.95, BF + 1.02, d0, d1, M.ramme);
    boks(a0, a1, BF + 0.1, BF + 0.16, d0 + (langsX ? 0.01 : 0), d1 - (langsX ? 0.01 : 0), M.ramme, false);
    const L = langsX ? a1 - a0 : d1 - d0;
    for (let t = 0.06; t < L; t += 0.12) {
      if (langsX) boks(a0 + t - 0.03, a0 + t + 0.03, BF + 0.16, BF + 0.95, d0 + 0.015, d1 - 0.015, M.ramme, false);
      else boks(a0 + 0.015, a1 - 0.015, BF + 0.16, BF + 0.95, d0 + t - 0.03, d0 + t + 0.03, M.ramme, false);
    }
    for (let t = 0; t <= L + 0.01; t += 1.6) {
      if (langsX) boks(a0 + t - 0.04, a0 + t + 0.04, BF, BF + 1.06, d0 - 0.02, d1 + 0.02, M.ramme, false);
      else boks(a0 - 0.02, a1 + 0.02, BF, BF + 1.06, d0 + t - 0.04, d0 + t + 0.04, M.ramme, false);
    }
    kol(Math.min(a0, a1), Math.max(a0, a1), BF, BF + 1.05, d0, d1);
  };
  gjerde(-14, x1 + 0.05, dF + 0.02, dF + 0.08);
  gjerde(x1 + 0.0, x1 + 0.06, dF + 0.08, -6.3);
  // Trapp fra veien opp til takterrassen, mellom garasjene og naboskråningen
  trapp({ x0: 6.9, x1: 8.3, dA: dF - 0.4, hA: RV, dB: -6.3, hB: BF, n: 15, tM: M.betong, massiv: true, bunn: RV, kolTrinn: true });
  boks(8.3, 8.5, RV, BF + 0.15, dF - 0.4, -6.3, { alle: M.mur, topp: M.betong });
  boks(6.8, 6.9, RV, BF - 0.12, dF - 0.4, dF, M.mur);
  ror([8.45, RV + 0.95, dF - 0.4], [8.45, BF + 0.95, -6.3], 0.022, M.stal, 10); ror([6.95, RV + 0.95, dF - 0.4], [6.95, BF + 0.95, -6.3], 0.022, M.stal, 10);
  for (let i = 0; i <= 4; i++) { const t = i / 4, d = lerp(dF - 0.4, -6.3, t), y = lerp(RV, BF, t); ror([8.45, y, d], [8.45, y + 0.95, d], 0.016, M.stal, 8); ror([6.95, y, d], [6.95, y + 0.95, d], 0.016, M.stal, 8); }
  // Utemøbler og blomsterkasser på takterrassen
  const bordT = mo(-2.0, BF, -8.3); bordT.s(0.45, 0.45, 0.03, 0, 0.72, 0, M.terrasse, 24); bordT.s(0.03, 0.03, 0.72, 0, 0, 0, M.svart, 8); bordT.s(0.25, 0.25, 0.02, 0, 0, 0, M.svart, 16); kol(-2.45, -1.55, BF, BF + 0.75, -8.75, -7.85);
  for (const [x, d, r] of [[-2.0, -9.0, 0], [-2.0, -7.6, 180], [-2.75, -8.3, 90]]) {
    const o = mo(x, BF, d, r); o.r(-0.22, 0.22, 0.42, 0.46, -0.22, 0.2, M.svart, 0.01); o.r(-0.22, 0.22, 0.46, 0.92, 0.18, 0.22, M.svart, 0.01);
    for (const lx of [-0.2, 0.2]) for (const ld of [-0.2, 0.18]) o.b(lx - 0.012, lx + 0.012, 0, 0.42, ld - 0.012, ld + 0.012, M.svart);
  }
  for (const x of [-5.5, 0.0, 4.5]) { boks(x, x + 1.2, BF, BF + 0.4, -10.9, -10.5, M.terrasse, true); rododendron(x + 0.6, BF + 0.35, -10.7, 0.32, false); }
}

// ---------- Leilighetsbygget ved siden av gavlen (gult) ----------
function blokk(x0, x1, d0, d1, y0, etasjer) {
  const H = etasjer * 2.8 + 0.6;
  const kled = mat(0xffffff, { t: 'kledning', s: 1, r: 0.75 }); kled.color.set(0xe5c766);
  boks(x0, x1, y0 - 0.6, y0 + 0.2, d0, d1, M.mur);
  boks(x0, x1, y0 + 0.2, y0 + H, d0, d1, kled);
  boks(x0 - 0.4, x1 + 0.4, y0 + H, y0 + H + 0.35, d0 - 0.4, d1 + 0.4, { alle: M.ramme, topp: M.takstein }, false);
  for (let e = 0; e < etasjer; e++) {
    const y = y0 + 0.2 + e * 2.8 + 0.9;
    for (let d = d0 + 1.2; d < d1 - 0.8; d += 2.6) {
      for (const [x, s] of [[x0, -1], [x1, 1]]) {
        boks(x + s * 0.02 - 0.03, x + s * 0.02 + 0.03, y - 0.06, y + 1.36, d - 0.06, d + 1.06, M.ramme, false);
        boks(x + s * 0.04 - 0.01, x + s * 0.04 + 0.01, y, y + 1.3, d, d + 1.0, M.glassMork, false);
      }
    }
    // Balkonger mot hagen
    if (e > 0) for (let x = x0 + 1.0; x < x1 - 2; x += 4.2) {
      boks(x, x + 3.0, y - 0.95, y - 0.8, d1, d1 + 1.4, M.betong, false);
      boks(x, x + 3.0, y - 0.8, y + 0.15, d1 + 1.36, d1 + 1.4, mat(0xf2f2ee, { r: 0.5 }), false);
    }
    for (let x = x0 + 0.8; x < x1 - 0.8; x += 2.1) for (const d of [d0, d1]) {
      const s = d === d0 ? -1 : 1;
      boks(x - 0.06, x + 1.06, y - 0.06, y + 1.36, d + s * 0.02 - 0.03, d + s * 0.02 + 0.03, M.ramme, false);
      boks(x, x + 1.0, y, y + 1.3, d + s * 0.04 - 0.01, d + s * 0.04 + 0.01, M.glassMork, false);
    }
  }
}
// Enkelt nabohus med saltak
function nabohus(x, y, d, w, dyp, rot, farge, takFarge = 0x3a3d42) {
  const o = mo(x, y, d, rot), vm = mat(0xffffff, { t: 'kledning', s: 1, r: 0.75 }), tm = mat(takFarge, { t: 'takstein', s: 1.6, r: 0.8 });
  vm.color.set(farge);
  const H = 4.6, W = w / 2, D = dyp / 2, top = H + D * 0.75;
  o.b(-W, W, -1.5, H, -D, D, vm, true);
  const tri = new THREE.Shape([new THREE.Vector2(-D, H), new THREE.Vector2(D, H), new THREE.Vector2(0, top)]);
  for (const side of [-1, 1]) { const g = new THREE.ExtrudeGeometry(tri, { depth: 0.01, bevelEnabled: false }); g.rotateY(PI / 2); g.translate(side * W + (side > 0 ? 0 : 0.01), 0, 0); o.g(g, vm); }
  const L = Math.hypot(D + 0.4, top - H + 0.3), a = Math.atan2(top - H + 0.3, D + 0.4);
  for (const side of [-1, 1]) { const g = new THREE.BoxGeometry(w + 0.6, 0.15, L); g.rotateX(side * a); g.translate(0, (H - 0.3 + top) / 2 + 0.05, side * (D + 0.4) / 2); o.g(g, tm); }
  for (const lz of [-D - 0.02, D + 0.02]) for (const lx of [-W * 0.6, -W * 0.15, W * 0.3, W * 0.7]) for (const ly of [1.0, 3.2]) {
    o.b(lx - 0.45, lx + 0.45, ly, ly + 1.0, lz - 0.02, lz + 0.02, M.ramme); o.b(lx - 0.38, lx + 0.38, ly + 0.07, ly + 0.93, lz - 0.03, lz + 0.03, M.glassMork);
  }
}

// ---------- Skyer ----------
export const SKYER = [];
function skyer() {
  const tex = lerretTekstur(256, (g, n, m) => {
    g.clearRect(0, 0, n, m);
    for (let i = 0; i < 26; i++) {
      const x = n * (0.2 + rnd() * 0.6), y = m * (0.45 + spre(0.12)), r = n * (0.08 + rnd() * 0.12);
      const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, 'rgba(255,255,255,.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, PI * 2); g.fill();
    }
  }, 128);
  const m = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, fog: false, color: 0xffffff, side: THREE.DoubleSide });
  for (let i = 0; i < 14; i++) {
    const a = rnd() * PI * 2, r = 150 + rnd() * 160, s = 60 + rnd() * 70;
    const me = new THREE.Mesh(new THREE.PlaneGeometry(s, s * 0.5), m);
    me.position.set(Math.cos(a) * r, 55 + rnd() * 40, Math.sin(a) * r); me.lookAt(0, me.position.y - 25, 0);
    me.userData.fart = 0.4 + rnd() * 0.6; me.renderOrder = -1; scene.add(me); SKYER.push(me);
  }
}

// =====================================================================
export function byggUte() {
  const bakke = (x0, x1, d0, d1, h, m = M.gress) => { boks(x0, x1, -6, h, d0, d1, { alle: M.betong, topp: m }, false); flate(x0, x1, d0, d1, h); };
  // Veien, fortau og kantstein
  bakke(-70, 70, -19.5, -12.6, RV - 0.03, M.asfalt);
  boks(-70, 70, RV - 0.03, RV + 0.1, -12.6, -11.2, { alle: M.kantstein, topp: M.betong }, false); flate(-70, 70, -12.6, -11.2, RV + 0.1);
  boks(-70, 70, RV - 0.03, RV + 0.12, -12.7, -12.6, M.kantstein, false);
  for (let x = -68; x < 70; x += 4.5) boks(x, x + 2.2, RV - 0.029, RV - 0.026, -16.15, -16.0, M.hvitMatt, false);
  // Skråning mot veien utenfor garasjene, som en mur med plen over
  for (const [a, b] of [[-70, -6.8], [8.5, 70]]) { boks(a, b, RV, BF - 0.05, -11.2, -10.9, M.mur); }
  // Forhagen (på høyde med takterrassen). Hull for trappa opp fra veien.
  bakke(-14, -6.8, -10.9, -0.2, BF); bakke(8.5, 14, -10.9, -0.2, BF); bakke(6.8, 8.5, -6.3, -0.2, BF);
  bakke(-6.8, 6.8, -5.5, -0.2, BF);
  // Naboens kjellernedgang foran
  { const a = speil(2.05), b = speil(1.0);
    boks(a - 0.05, b + 0.05, GK - 0.25, GK, -1.4, -0.2, M.betong); flate(a, b, -1.4, -0.2, GK);
    trapp({ x0: a, x1: b, dA: -1.4, hA: GK, dB: -2.7, hB: BF, n: 5, tM: M.betong, massiv: true, bunn: GK - 0.25, kolTrinn: true });
    for (const [p, q] of [[a - 0.12, a], [b, b + 0.12]]) {
      boks(p, q, GK - 0.25, BF + 0.08, -2.7, -0.2, M.betong);
      boks(p + 0.03, q - 0.03, BF + 0.95, BF + 1.0, -2.7, -0.2, M.ramme); kol(p, q, BF, BF + 1.0, -2.7, -0.2);
      for (let d = -2.65; d < -0.2; d += 0.12) boks(p + 0.045, q - 0.045, BF + 0.08, BF + 0.95, d, d + 0.025, M.ramme, false);
    }
    boks(a - 0.12, b + 0.12, GK - 0.25, BF + 0.08, -0.2, -0.12, M.betong, false); }
  // Steinheller fra trappa opp fra veien til begge inngangene
  const helle = (x0, x1, d0, d1) => { for (let d = d0; d < d1 - 0.05; d += 0.5) for (let x = x0; x < x1 - 0.05; x += 0.5) boks(x + 0.02, Math.min(x1, x + 0.5) - 0.02, BF, BF + 0.025, d + 0.02, Math.min(d1, d + 0.5) - 0.02, M.stein, false); };
  helle(-4.2, 8.5, -6.3, -5.3); helle(2.85, 3.85, -5.3, -3.05); helle(-3.95, -2.95, -5.3, -3.05);
  // Sidene og bakhagen: terrenget stiger fra forhagen til hagen bak
  const side = (x0, x1) => {
    bakke(x0, x1, -0.2, 5.9, BF);
    boks(x0, x1, -6, BF, 5.9, 7.7, M.betong, false); skraa(x0, x1, 5.9, BF - 0.05, 7.7, BB - 0.05, 0.1, { alle: M.betong, topp: M.gress });
    flate(x0, x1, 5.9, 7.7, (x, d) => lerp(BF, BB, klemme((d - 5.9) / 1.8, 0, 1)));
  };
  side(5.6, 14); side(-14, -5.8);
  bakke(-14, 14, 7.7, 30, BB);
  boks(-400, 400, -8, RV - 0.1, -400, 400, { alle: M.gressUt }, false);
  boks(-400, 400, -8, BB - 0.08, 30, 400, { alle: M.gressUt }, false);

  // Inngangene (vår og naboens)
  inngang(2.95, 3.75, M.lampe); inngang(speil(3.75), speil(2.9), null);
  // Varmepumpa ute på fasaden ved gavlen, på kjellerhøyde
  { const o = mo(4.85, BF, -0.47); o.r(-0.42, 0.42, 0.12, 0.72, -0.15, 0.15, M.plastHvit, 0.02, true); o.s(0.21, 0.21, 0.02, -0.1, 0.42 - 0.21 + 0.0, -0.16, M.svart, 24);
    o.l([[0, 0], [0.2, 0], [0.2, 0.01], [0, 0.01]], -0.1, 0.42, -0.16, M.svart, 24);
    for (let r = 0.05; r < 0.21; r += 0.04) o.t(r, 0.004, -0.1, 0.42, -0.17, M.metall, false, 24);
    for (const lx of [-0.35, 0.35]) o.b(lx - 0.02, lx + 0.02, 0, 0.12, -0.15, 0.15, M.metall);
    o.ror([0.3, 0.6, 0.15], [0.3, 1.35, 0.25], 0.025, M.plastHvit); }
  // Lampe på gavlen
  { const o = mo(5.66, 1.85, 2.6, 90); o.r(-0.08, 0.08, 0, 0.26, -0.12, 0, M.svart, 0.01); o.b(-0.06, 0.06, 0.03, 0.23, -0.125, -0.12, M.lampe); }

  // Terrassen bak: grå tre-terrasse fra terrassedøra langs fasaden og forbi gavlen
  const TY = -0.05;
  boks(1.8, 9.2, BB - 0.2, TY, 7.7, 10.8, { alle: M.terrasse, topp: M.terrasse }, false); flate(1.8, 9.2, 7.7, 10.8, TY);
  boks(5.6, 9.2, BB - 0.2, TY, 5.4, 7.7, { alle: M.terrasse, topp: M.terrasse }, false); flate(5.6, 9.2, 5.4, 7.7, TY);
  for (let x = 1.9; x < 9.2; x += 0.6) boks(x, x + 0.06, BB, TY - 0.03, 10.74, 10.8, M.terrasse, false);
  boks(1.8, 9.2, TY - 0.15, TY, 10.8, 10.83, M.terrasse, false);
  // To trinn ned til plenen
  trapp({ x0: 3.6, x1: 5.4, dA: 10.8, hA: TY, dB: 11.5, hB: BB, n: 2, tM: M.terrasse, massiv: true, bunn: BB - 0.2, kolTrinn: true });
  // Spisebord, stoler, grill, potter og parasoll
  { const o = mo(7.0, TY, 8.9); o.r(-0.8, 0.8, 0.7, 0.74, -0.45, 0.45, M.terrasse, 0.01, true); for (const lx of [-0.7, 0.7]) for (const ld of [-0.36, 0.36]) o.b(lx - 0.03, lx + 0.03, 0, 0.7, ld - 0.03, ld + 0.03, M.svart); }
  for (const [x, d, r] of [[6.55, 8.2, 0], [7.45, 8.2, 0], [6.55, 9.6, 180], [7.45, 9.6, 180]]) {
    const o = mo(x, TY, d, r); o.r(-0.22, 0.22, 0.42, 0.46, -0.22, 0.2, M.svart, 0.01); o.r(-0.22, 0.22, 0.46, 0.9, 0.17, 0.21, M.svart, 0.01);
    for (const lx of [-0.2, 0.2]) for (const ld of [-0.2, 0.18]) o.b(lx - 0.012, lx + 0.012, 0, 0.42, ld - 0.012, ld + 0.012, M.svart);
    o.r(-0.2, 0.2, 0.46, 0.5, -0.2, 0.16, M.puteGra, 0.02);
  }
  { const o = mo(2.6, TY, 9.6); o.l([[0, 0.55], [0.32, 0.62], [0.34, 0.72], [0.3, 0.98], [0.05, 1.0], [0, 1.0]], 0, 0, 0, M.svartMatt, 24); o.t(0.33, 0.012, 0, 0.72, 0, M.stal, true, 24);
    for (const a of [0, 2.1, 4.2]) o.ror([0, 0.6, 0], [Math.cos(a) * 0.3, 0, Math.sin(a) * 0.3], 0.015, M.svart); o.s(0.02, 0.02, 0.03, 0, 1.0, 0, M.stal, 8); kol(2.25, 2.95, TY, TY + 1.0, 9.25, 9.95); }
  for (const [x, d, s] of [[8.7, 7.9, 0.3], [8.7, 10.3, 0.35], [2.2, 8.0, 0.28]]) { const o = mo(x, TY, d); o.l([[0, 0], [s * 0.8, 0], [s, s * 1.3], [0, s * 1.3]], 0, 0, 0, M.potteGra, 18); rododendron(x, TY + s * 1.2, d, s * 0.9, true); }
  // Markise over terrassedøra
  { const mk = mat(0xffffff, { map: lerretTekstur(128, (g, n) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#f2efe6' : '#3d5873'; g.fillRect(i * n / 8, 0, n / 8, n); } }), r: 0.9, side: THREE.DoubleSide });
    mk.userData.s = 0;
    boks(3.95, 5.5, 2.2, 2.34, 7.7, 7.86, M.plastHvit, false);
    const g = new THREE.PlaneGeometry(1.5, 2.1); g.rotateX(-PI / 2 + 0.22); g.translate(4.725, 2.0, -(7.86 + 1.02)); legg(g, mk, true);
    boks(3.97, 5.48, 1.72, 1.78, 9.86, 9.9, M.plastHvit, false);
    const vl = new THREE.PlaneGeometry(1.5, 0.2); vl.translate(4.725, 1.66, -9.9); legg(vl, mk);
    ror([4.0, 1.6, 7.72], [4.0, 1.77, 9.86], 0.018, M.metall); ror([5.45, 1.6, 7.72], [5.45, 1.77, 9.86], 0.018, M.metall); }
  // Parabol på bakveggen
  { const o = mo(2.9, 2.35, 7.7); o.ror([0, 0, 0], [0, 0.05, 0.35], 0.02, M.plastGra); o.b(-0.08, 0.08, -0.1, 0.1, 0, 0.02, M.plastGra);
    const sk = new THREE.SphereGeometry(0.42, 20, 8, 0, PI * 2, 0, 0.55); sk.rotateX(-PI / 2 - 0.4); sk.rotateY(0.6); sk.translate(2.9, 2.5, -(7.7 + 0.62)); legg(sk, M.plastHvit);
    o.ror([0, 0.12, 0.4], [-0.25, 0.25, 0.85], 0.01, M.plastGra); o.k(0.035, -0.25, 0.25, 0.85, M.plastGra, 1.4, 8); }
  // Naboens tilbygg med blått tak, inntil skilleveggen bak
  { const x0 = -1.6, x1 = -0.25, d0 = 7.7, d1 = 9.9, y0 = BB;
    boks(x0, x1, y0, y0 + 2.2, d0, d1, { alle: M.kledning }); kol(x0, x1, y0, y0 + 2.6, d0, d1);
    skraa(x0 - 0.15, x1 + 0.1, 7.7, y0 + 2.6, d1 + 0.25, y0 + 2.15, 0.06, { alle: M.ramme, topp: mat(0x2f5f93, { r: 0.45, m: 0.3 }) });
    boks(x0 - 0.03, x0, y0 + 0.9, y0 + 1.6, 8.2, 9.2, M.glassMork, false); boks(x0 - 0.05, x0, y0 + 0.85, y0 + 1.65, 8.15, 9.25, M.ramme, false);
    prisme([[d0, y0 + 2.2], [d1, y0 + 2.2], [d0, y0 + 2.6]], x0, x1, M.kledning); }
  // Naboens terrasse (mindre, med rekkverk)
  boks(-5.7, -1.7, BB - 0.2, TY, 7.7, 10.2, { alle: M.terrasse }, false); flate(-5.7, -1.7, 7.7, 10.2, TY);

  // Hagen: plen med gress som beveger seg, busker, trær og hekker
  gress([
    { x0: -13.5, x1: 13.5, d0: 11.6, d1: 27.5, h: () => BB },
    { x0: 9.3, x1: 13.5, d0: 7.8, d1: 11.6, h: () => BB },
    { x0: -13.5, x1: -5.8, d0: 10.3, d1: 11.6, h: () => BB },
    { x0: -6.8, x1: 6.8, d0: -5.4, d1: -3.2, h: () => BF },
    { x0: 0.0, x1: 2.6, d0: -3.2, d1: -0.3, h: () => BF },
    { x0: 4.1, x1: 6.8, d0: -3.2, d1: -0.6, h: () => BF },
    { x0: 8.6, x1: 13.5, d0: -10.6, d1: 5.6, h: () => BF },
    { x0: -13.5, x1: -7, d0: -10.6, d1: 5.6, h: () => BF },
  ]);
  rododendron(1.2, BF, -0.9, 0.75); rododendron(6.4, BF, -2.4, 0.6); rododendron(10.2, BB, 13.5, 1.2); rododendron(-9.5, BB, 14.0, 1.0);
  rododendron(9.8, TY, 9.6, 0.7); rododendron(-7.5, BF, -3.0, 0.9);
  for (let d = -9.2; d < 5.0; d += 0.95) thuja(10.4 + spre(0.08), BF, d, 2.6 + rnd() * 0.5, 0.45);
  for (let d = 8.4; d < 26; d += 1.0) thuja(13.3, BB, d, 2.8 + rnd() * 0.4, 0.5);
  hekk(-14.4, -13.4, 7.7, 29.5, BB, 3.1); hekk(-13.4, 13.4, 28.4, 29.4, BB, 2.5);
  hekk(-14.4, -13.4, -10.8, 5.6, BF, 2.4);
  lovtre(-7.5, BB, 19.5, 9, 'bok'); lovtre(7.0, BB, 23.5, 10, 'bok'); lovtre(-2.5, BB, 25.5, 8, 'bjork');
  lovtre(11.5, BF, -8.5, 7, 'bjork'); grantre(-11.0, BF, -8.0, 9, 2.0); grantre(12.0, BB, 27.0, 11, 2.4);
  // Klessnor og sandkasse i hagen
  { for (const x of [-4, 0]) { const o = mo(x, BB, 17); o.s(0.03, 0.03, 1.8, 0, 0, 0, M.metall, 8); o.ror([-0.5, 1.75, 0], [0.5, 1.75, 0], 0.02, M.metall); kol(x - 0.05, x + 0.05, BB, BB + 1.8, 16.95, 17.05); }
    for (const dd of [-0.4, -0.13, 0.13, 0.4]) ror([-4 + 0.5 * 0, BB + 1.75, 17 + dd], [0, BB + 1.75, 17 + dd], 0.004, M.plastHvit, 4); }
  // Leilighetsbygget ved gavlsiden, og nabolaget
  blokk(16.5, 29.5, -6, 14, BF, 4);
  nabohus(-24, BB, 6, 9, 8, 90, 0xf2f2ee); nabohus(-12, BB, 38, 10, 8, 0, 0xf4f4f2); nabohus(6, BB, 39, 11, 8, 0, 0xc84d3d); nabohus(23, BB, 36, 9, 8, 0, 0xf1efe8);
  nabohus(-16, RV, -27, 9, 8, 0, 0xf1efe8); nabohus(0, RV, -28, 10, 8, 0, 0x9fa7ad); nabohus(17, RV, -27, 9, 8, 0, 0xffffff);
  for (const [x, d] of [[-20, -22], [8, -22], [24, -21]]) lovtre(x, RV, d, 8, rnd() < 0.5 ? 'bok' : 'bjork');
  // Gatelys ved trappa
  { const o = mo(9.2, RV + 0.1, -12.0); o.s(0.06, 0.08, 6.0, 0, 0, 0, M.jern, 10, true); o.b(-0.08, 0.08, 5.9, 6.0, -0.05, 0.8, M.jern); o.b(-0.12, 0.12, 5.82, 5.9, 0.5, 0.8, M.lampe); }
  // Fjerne åser
  const as = mat(0x3d5a3a, { r: 1 });
  for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2, r = 210 + rnd() * 60; const o = mo(Math.cos(a) * r, -14, Math.sin(a) * r); o.k(55 + rnd() * 45, 0, 0, 0, as, 0.32, 16); }
  skyer();
  garasjer();
  // Usynlige grenser
  kol(-70, 70, -8, 20, -20, -19.5); kol(-70, -14.4, -8, 20, -19.5, 30); kol(14, 70, -8, 20, -11, 30); kol(-70, 70, -8, 20, 29.4, 30);
}
