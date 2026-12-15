// Huset: en gåbar modell av vår halvdel av tomannsboligen (venstre halvdel sett fra veien).
// Denne filen setter alt sammen: lys, himmel, etterbehandling, spilleren, styring, ting man kan trykke på og kartet.
// Planen bygges i plankoordinater (x fra skilleveggen mot gavlen, d bakover). Fordi vi bor i venstre halvdel,
// speiles hele scenen om skilleveggen (scene.scale.x = -1): kamera og styring regnes om tilsvarende.
import {
  THREE, PI, GK, GH, GL, BF, BB, MOBIL, scene, lastTeksturer, settAniso, lagMaterialer, M, KOL, SKJUL, FLATER,
  TRYKK, DORER, settDorlyd, byggBotter, klemme, lerp,
} from './js/grunn.js';
import { byggHuset } from './js/bygning.js';
import { byggMobler, LYSKILDER, ROMLYS, settRomlys, AKTIVE } from './js/inne.js';
import { byggUte, VIND, SKYER, RV, gressAvstand } from './js/ute.js';
import { Sky } from 'three/addons/objects/Sky.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

const $ = s => document.querySelector(s);
const TY = -0.05;

// =====================================================================
//  GJENGIVELSE
// =====================================================================
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
// Oppløsningen tilpasses maskinen: går det tregt, tegnes færre punkter (se tilpassOpplosning)
const MAKS_PR = Math.min(devicePixelRatio || 1, MOBIL ? 1.25 : 1.5), MIN_PR = 0.6;
let pr = MAKS_PR;
renderer.setPixelRatio(pr);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.shadowMap.autoUpdate = false;
$('#scene').appendChild(renderer.domElement);
settAniso(Math.min(MOBIL ? 4 : 8, renderer.capabilities.getMaxAnisotropy()));

scene.scale.x = -1;   // venstre halvdel: speilet om skilleveggen
const kamera = new THREE.PerspectiveCamera(70, 1, 0.04, 2500);
kamera.rotation.order = 'YXZ';
const iVerden = (x, y, d) => new THREE.Vector3(-x, y, -d);   // fra plan (x, y, d) til verden

// Himmel (fysisk himmelmodell). Den tegnes én gang til et kubekart når sola flytter seg, og brukes som bakgrunn
// og miljølys, i stedet for å regnes ut for hvert punkt på skjermen i hver ramme.
const sky = new Sky();
const skyU = sky.material.uniforms;
skyU.turbidity.value = 4; skyU.rayleigh.value = 1.4; skyU.mieCoefficient.value = 0.004; skyU.mieDirectionalG.value = 0.8;
const pmrem = new THREE.PMREMGenerator(renderer);
const himmelScene = new THREE.Scene(), himmel2 = new Sky(); himmel2.scale.setScalar(1000); himmelScene.add(himmel2);
let miljo = null;
const himmelRT = new THREE.WebGLCubeRenderTarget(MOBIL ? 256 : 512, { type: THREE.HalfFloatType });
const himmelKam = new THREE.CubeCamera(1, 3000, himmelRT);

const hemi = new THREE.HemisphereLight(0xdfeeff, 0x8a7f6a, 0.35); scene.add(hemi);
const sol = new THREE.DirectionalLight(0xfff1dc, 3.2);
scene.add(sol, sol.target);
sol.castShadow = true; sol.shadow.mapSize.set(MOBIL ? 1024 : 2048, MOBIL ? 1024 : 2048);
Object.assign(sol.shadow.camera, { left: -17, right: 17, top: 17, bottom: -17, near: 5, far: 120 });
sol.shadow.bias = -0.0003; sol.shadow.normalBias = 0.025;
scene.fog = new THREE.Fog(0xcfe2ef, 80, 650);

// =====================================================================
//  LYS I ROMMENE: et fast antall punktlys flyttes til de nærmeste lampene som er på
// =====================================================================
const ANTALL_LYS = MOBIL ? 4 : 6;
const lysPool = [];
for (let i = 0; i < ANTALL_LYS; i++) { const l = new THREE.PointLight(0xffd9a8, 0, 7, 2); scene.add(l); lysPool.push({ l, k: null }); }
const uteRom = { navn: 'Ute', paa: false, kilder: [] };
for (const [x, y, d, s] of [[3.95, 1.7, -0.45, 3], [5.75, 2.0, 2.6, 2.5], [9.2, RV + 5.8, -11.4, 8], [-3.5, 1.7, -0.45, 2.5]]) {
  const k = { x, y, d, farge: 0xffd29a, styrke: s, rekkevidde: 9, rom: uteRom }; LYSKILDER.push(k); uteRom.kilder.push(k);
}
let sistLysvalg = 0;
function velgLys(na, tving = false) {
  if (!tving && na - sistLysvalg < 300) return;
  sistLysvalg = na;
  const aktive = LYSKILDER.filter(k => (k.ekstra ? k.styrke > 0 || k.rom.navn === 'Peisen' && AKTIVE.peis?.paa : k.rom.paa))
    .map(k => { const dy = Math.abs(k.y - (sp.y + 1.5)); return { k, s: (k.x - sp.x) ** 2 + (k.d - sp.d) ** 2 + (dy > 1.8 ? 60 + dy * dy * 4 : dy * dy) }; })
    .sort((a, b) => a.s - b.s).slice(0, ANTALL_LYS);
  lysPool.forEach((p, i) => {
    const a = aktive[i];
    p.k = a ? a.k : null;
    if (a) { p.l.position.set(a.k.x, a.k.y, -a.k.d); p.l.color.set(a.k.farge); p.l.distance = a.k.rekkevidde; }
  });
}
function lysStyrke() { for (const p of lysPool) p.l.intensity = p.k ? p.k.styrke * 2.4 : 0; }

// =====================================================================
//  DAG OG KVELD
// =====================================================================
let kveld = false, inneLys = 0;
const MILJO = { dag: [0.75, 0.42], kveld: [0.25, 0.2] };   // miljølys ute, inne
function settSol(hoyde, retning) {
  // retning i plan: vinkel fra +d (hagen) mot +x (gavlen)
  const e = hoyde * PI / 180, a = retning * PI / 180;
  const px = Math.sin(a) * Math.cos(e), py = Math.sin(e), pd = Math.cos(a) * Math.cos(e);
  sol.position.set(px * 60 + 2.7, Math.max(py, 0.05) * 60, -(pd * 60 + 3.7)); sol.target.position.set(2.7, 0, -3.7);
  const verden = new THREE.Vector3(-px, py, -pd);
  skyU.sunPosition.value.copy(verden);
  const u2 = himmel2.material.uniforms;
  u2.sunPosition.value.copy(verden);
  for (const k of ['turbidity', 'rayleigh', 'mieCoefficient', 'mieDirectionalG']) u2[k].value = skyU[k].value;
  if (miljo) miljo.dispose();
  miljo = pmrem.fromScene(himmelScene, 0.02).texture;
  scene.environment = miljo;
  himmelKam.update(renderer, himmelScene);
  scene.background = himmelRT.texture;
}
function settKveld(pa) {
  kveld = pa;
  if (pa) {
    skyU.rayleigh.value = 2.4; settSol(-3.5, 250);
    sol.intensity = 0; hemi.intensity = 0.05; hemi.color.set(0x5d6f9a);
    scene.fog.color.set(0x1b2135); renderer.toneMappingExposure = 1.25;
  } else {
    skyU.rayleigh.value = 1.4; settSol(38, 215);
    sol.intensity = 3.2; sol.color.set(0xfff1dc); hemi.intensity = 0.3; hemi.color.set(0xdfeeff);
    scene.fog.color.set(0xcfe2ef); renderer.toneMappingExposure = 1.0;
  }
  for (const r of Object.values(ROMLYS)) if (r.navn !== 'Peisen' && r.navn !== 'TV') { settRomlys(r, pa); (r.oppdaterBryter || []).forEach(f => f()); }
  uteRom.paa = pa;
  M.lampe.emissiveIntensity = pa ? 2.2 : 0; M.lampeGull.emissiveIntensity = pa ? 1.1 : 0;
  for (const s of SKYER) s.material.opacity = pa ? 0.12 : 1;
  velgLys(performance.now(), true); lysStyrke();
  renderer.shadowMap.needsUpdate = true;
  const k = $('#knappKveld');
  k.setAttribute('aria-pressed', pa ? 'true' : 'false'); k.textContent = pa ? '☀️' : '🌙'; k.setAttribute('aria-label', pa ? 'Dag' : 'Kveld');
}

// =====================================================================
//  KVALITET: skygger av omgivelseslys (GTAO) og kantutjevning, kan slås av på svake maskiner
// =====================================================================
let composer = null, gtao = null;
// Rask er standard overalt; høy kvalitet må velges med ✨ (huskes i nettleseren)
let kvalitet = localStorage.getItem('huset-kval') || 'lav';
function lagComposer() {
  const w = innerWidth, h = innerHeight, pr = renderer.getPixelRatio();
  const rt = new THREE.WebGLRenderTarget(w * pr, h * pr, { type: THREE.HalfFloatType, samples: 4 });
  composer = new EffectComposer(renderer, rt);
  composer.addPass(new RenderPass(scene, kamera));
  gtao = new GTAOPass(scene, kamera, w, h);
  gtao.blendIntensity = 0.85;
  gtao.updateGtaoMaterial({ radius: 0.45, distanceExponent: 1.4, thickness: 1.2, scale: 1.0, samples: 12 });
  gtao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 6, rings: 2, samples: 12 });
  composer.addPass(gtao);
  composer.addPass(new OutputPass());
}
function settKvalitet(k, lagre = false) {
  kvalitet = k; if (lagre) localStorage.setItem('huset-kval', k);
  if (k === 'hoy' && !composer) { lagComposer(); storrelse(); }
  const b = $('#knappKvalitet');
  b.setAttribute('aria-pressed', k === 'hoy' ? 'true' : 'false');
  b.title = k === 'hoy' ? 'Høy kvalitet (trykk for raskere)' : 'Rask (trykk for høy kvalitet)';
  b.setAttribute('aria-label', b.title);
}

// =====================================================================
//  SPILLEREN: BEVEGELSE OG KOLLISJON
// =====================================================================
// Høyden din og synsvinkelen kan stilles i ?-menyen (huskes i nettleseren). Øynene sitter 11 cm under issen.
const INNST_STD = { hoyde: 180, vid: 100 };
const innst = { ...INNST_STD, ...(() => { try { return JSON.parse(localStorage.getItem('huset-innst')) || {}; } catch (_) { return {}; } })() };
let OYE = innst.hoyde / 100 - 0.11;
const R = 0.22, STEG = 0.45;
const sp = { x: 3.35, d: -8.2, y: BF, vy: 0, yaw: 0, pitch: -0.06, bakken: true };
let oyeY = sp.y + OYE;

function bakkeUnder(x, d, y) {
  let best = -Infinity;
  for (const f of FLATER) {
    if (x < f.x0 || x > f.x1 || d < f.d0 || d > f.d1) continue;
    const h = f.h(x, d);
    if (h <= y + STEG && h > best) best = h;
  }
  return best === -Infinity ? y - 5 : best;
}
function skyvUt(p) {
  const lo = p.y + 0.42, hi = p.y + 1.75;
  const liste = KOL.concat(DORER.filter(D => D.v < 0.08).map(D => D.kol));
  for (let it = 0; it < 3; it++) {
    for (const c of liste) {
      if (c.y1 <= lo || c.y0 >= hi) continue;
      if (p.x < c.x0 - R || p.x > c.x1 + R || p.d < c.d0 - R || p.d > c.d1 + R) continue;
      const cx = klemme(p.x, c.x0, c.x1), cd = klemme(p.d, c.d0, c.d1);
      const dx = p.x - cx, dd = p.d - cd, L2 = dx * dx + dd * dd;
      if (L2 >= R * R) continue;
      if (L2 > 1e-10) { const L = Math.sqrt(L2); p.x = cx + dx / L * R; p.d = cd + dd / L * R; }
      else {
        const valg = [[p.x - c.x0 + R, -1, 0], [c.x1 - p.x + R, 1, 0], [p.d - c.d0 + R, 0, -1], [c.d1 - p.d + R, 0, 1]].sort((a, b) => a[0] - b[0])[0];
        p.x += valg[1] * valg[0]; p.d += valg[2] * valg[0];
      }
    }
  }
}

const taster = new Set();
const spakVektor = { x: 0, y: 0 };
let hopp = false;
// Retninger i plan: framover og til høyre på skjermen (verden er speilet)
const fram = yaw => [-Math.sin(yaw), Math.cos(yaw)];
const hoyre = yaw => [-Math.cos(yaw), -Math.sin(yaw)];
function settKamera() {
  kamera.position.copy(iVerden(sp.x, oyeY, sp.d));
  kamera.rotation.set(sp.pitch, -sp.yaw, 0);
}
function oppdaterSpiller(dt) {
  let f = 0, s = 0;
  if (taster.has('KeyW') || taster.has('ArrowUp')) f += 1;
  if (taster.has('KeyS') || taster.has('ArrowDown')) f -= 1;
  if (taster.has('KeyD')) s += 1;
  if (taster.has('KeyA')) s -= 1;
  if (taster.has('ArrowLeft')) sp.yaw -= 2.2 * dt;
  if (taster.has('ArrowRight')) sp.yaw += 2.2 * dt;
  f += -spakVektor.y; s += spakVektor.x;
  const len = Math.hypot(f, s); if (len > 1) { f /= len; s /= len; }
  const fart = (taster.has('ShiftLeft') || taster.has('ShiftRight') ? 4.0 : 2.2) * (len > 0 ? 1 : 0);
  const [fx, fd] = fram(sp.yaw), [rx, rd] = hoyre(sp.yaw);
  const mx = (f * fx + s * rx) * fart * dt, md = (f * fd + s * rd) * fart * dt;
  const n = Math.max(1, Math.ceil(Math.hypot(mx, md) / 0.08));
  for (let i = 0; i < n; i++) {
    sp.x += mx / n; sp.d += md / n;
    skyvUt(sp);
    const g = bakkeUnder(sp.x, sp.d, sp.y);
    if (g > sp.y) sp.y = g;
  }
  const g = bakkeUnder(sp.x, sp.d, sp.y);
  if (hopp && sp.bakken) { sp.vy = 4.2; sp.bakken = false; }
  hopp = false;
  if (sp.bakken && sp.vy <= 0 && sp.y - g < STEG && sp.y - g > 0) sp.y = g;
  if (sp.y > g + 1e-4 || sp.vy > 0) { sp.vy -= 9.8 * dt; sp.y += sp.vy * dt; sp.bakken = false; if (sp.y <= g) { sp.y = g; sp.vy = 0; sp.bakken = true; } }
  else { sp.y = g; sp.vy = 0; sp.bakken = true; }
  const mal = sp.y + OYE; oyeY = Math.abs(mal - oyeY) > 1.2 ? mal : lerp(oyeY, mal, 1 - Math.exp(-dt * 16));
  settKamera();
}

// =====================================================================
//  TING MAN KAN TRYKKE PÅ: dører, lysbrytere, peisen, TV-en, vaskemaskinen
// =====================================================================
const straale = new THREE.Raycaster();
// Avstand til nærmeste vegg eller gulv langs strålen (boksene i SKJUL er i plan)
// Hvor langt ut langs strålen den treffer boksen b (i plan), eller Infinity
function boksTreff(O, D, b, maks) {
  let t0 = 0, t1 = maks;
  for (const [lo, hi, i] of [[b.x0, b.x1, 0], [b.y0, b.y1, 1], [b.d0, b.d1, 2]]) {
    if (Math.abs(D[i]) < 1e-9) { if (O[i] < lo || O[i] > hi) return Infinity; continue; }
    let ta = (lo - O[i]) / D[i], tb = (hi - O[i]) / D[i]; if (ta > tb) [ta, tb] = [tb, ta];
    t0 = Math.max(t0, ta); t1 = Math.min(t1, tb); if (t0 > t1) return Infinity;
  }
  return t0;
}
const iPlan = (o, r) => [[-o.x, o.y, -o.z], [-r.x, r.y, -r.z]];   // plan: x, y, d
function skjulAvstand(o, r, maks) {
  const [O, D] = iPlan(o, r);
  let best = maks;
  for (const b of SKJUL) { const t = boksTreff(O, D, b, best); if (t > 0.02 && t < best) best = t; }
  return best;
}
function finnTing(ndcX, ndcY) {
  straale.setFromCamera(new THREE.Vector2(ndcX, ndcY), kamera); straale.far = 3.0;
  const treff = straale.intersectObjects(TRYKK, false)[0];
  // Ser man gjennom en døråpning, gjelder det døra der (også når den står åpen og bladet er inntil veggen)
  const [O, D] = iPlan(straale.ray.origin, straale.ray.direction);
  let dor = null, td = 2.8;
  for (const Dr of DORER) { if (!Dr.handling) continue; const t = boksTreff(O, D, Dr.kol, td); if (t < td) { td = t; dor = Dr; } }
  const vegg = skjulAvstand(straale.ray.origin, straale.ray.direction, 3);
  if (treff && treff.distance <= 2.8 && vegg >= treff.distance - 0.03) return treff.object.userData.handling;
  return dor && vegg >= td - 0.03 ? dor.handling : null;
}
function veksleDor(D) {
  if (D.laast) { melding(D.laast); return; }
  if (D.mal === 0 || D.v < 0.5) D.mal = 1;
  else {
    const c = D.kol;
    if (sp.x > c.x0 - R && sp.x < c.x1 + R && sp.d > c.d0 - R && sp.d < c.d1 + R && sp.y < c.y1 && sp.y + 1.7 > c.y0) { melding('Gå ut av døråpningen først.'); return; }
    D.mal = 0;
  }
}
settDorlyd(veksleDor);
function samhandle(ndcX = 0, ndcY = 0) {
  const h = finnTing(ndcX, ndcY);
  if (!h) return false;
  h.gjor();
  velgLys(performance.now(), true);
  renderer.shadowMap.needsUpdate = true;
  return true;
}
function oppdaterDorer(dt) {
  let endret = false;
  for (const D of DORER) {
    if (D.v === D.mal) continue;
    D.v = D.mal > D.v ? Math.min(D.mal, D.v + dt * 2.2) : Math.max(D.mal, D.v - dt * 2.2);
    D.sett(D.v); if (D.v === D.mal) endret = true;   // skyggene tegnes på nytt når døra har stoppet
  }
  if (endret) renderer.shadowMap.needsUpdate = true;
}

// =====================================================================
//  ROM, MENYER OG KART
// =====================================================================
const ROM = [
  ['K', 'Vaskerommet', 0, 3.0, 0, 3.7], ['K', 'Kjellergangen', 3.0, 5.4, 0, 3.7], ['K', 'Boden', 0, 5.4, 3.7, 7.5],
  ['H', 'Kjøkkenet', 0, 2.8, 0, 3.5], ['H', 'Entreen', 2.8, 5.4, 0, 3.5], ['H', 'Stua', 0, 5.4, 3.5, 7.5],
  ['L', 'Badet', 0, 2.45, 0, 2.4], ['L', 'Badet', 0, 0.8, 2.4, 3.5], ['L', 'Kontoret', 2.45, 4.45, 0, 2.4], ['L', 'Gangen', 0.8, 4.45, 2.4, 3.5], ['L', 'Trappa', 4.45, 5.4, 0, 3.5],
  ['L', 'Soverom 1', 0, 3.1, 3.5, 7.5], ['L', 'Soverom 2', 3.1, 5.4, 3.5, 7.5],
];
const ETASJE = { K: 'Kjelleren', H: 'Hovedetasjen', L: 'Loftet' };
function hvorEr() {
  const { x, d, y } = sp;
  if (x > 0 && x < 5.4 && d > 0 && d < 7.5) {
    if (x > 4.5 && d > 0.6 && d < 3.45 && y > 0.15 && y < 2.55) return ['Trappa', 'mellom etasjene'];
    if (x > 4.5 && d > 0.9 && d < 2.9 && y < -0.15 && y > -2.1) return ['Kjellertrappa', ''];
    const e = y < -1.0 ? 'K' : y < 1.5 ? 'H' : 'L';
    const r = ROM.find(r => r[0] === e && x >= r[2] && x <= r[3] && d >= r[4] && d <= r[5]);
    return [r ? r[1] : ETASJE[e], ETASJE[e]];
  }
  if (x > 1.8 && x < 9.2 && d > 5.4 && d < 10.8 && y > -0.3) return ['Terrassen', 'ute'];
  if (x > -6.8 && x < 6.8 && d > -11.2 && d < -5.5) return ['Takterrassen', 'ute'];
  if (d > 7.7) return ['Hagen', 'ute'];
  if (d < -11.2) return ['Veien', 'ute'];
  return ['Foran huset', 'ute'];
}
// [navn, x, d, y, yaw]. yaw 0 = mot hagen, PI = mot veien, PI/2 = mot naboen, -PI/2 = mot gavlen.
const STEDER = {
  H: [['Stua', 4.2, 4.0, GH, 1.0], ['Ved peisen', 2.4, 5.7, GH, 2.4], ['Kjøkkenet', 1.6, 2.3, GH, 2.3], ['Entreen', 3.4, 0.6, GH, 0]],
  L: [['Soverom 1', 2.4, 5.0, GL, 1.4], ['Soverom 2', 4.7, 4.3, GL, 0.35], ['Kontoret', 3.0, 2.0, GL, -2.6], ['Badet', 1.2, 1.8, GL, -2.6], ['Gangen', 3.9, 2.95, GL, PI / 2]],
  K: [['Boden', 3.0, 5.0, GK, PI / 2], ['Vaskerommet', 2.3, 2.1, GK, 2.2], ['Kjellergangen', 3.6, 2.6, GK, -2.6]],
  U: [['Foran huset', 3.35, -8.2, BF, 0], ['Takterrassen', -2.0, -9.6, BF, 0.25], ['Terrassen', 6.4, 10.3, TY, PI], ['Hagen', 1.0, 21, BB, PI], ['Veien', 7.6, -15.5, RV, 0.35]],
};
function gaaTil(navn) {
  for (const liste of Object.values(STEDER)) {
    const s = liste.find(s => s[0] === navn);
    if (s) { const [, x, d, y, yaw] = s; Object.assign(sp, { x, d, y, vy: 0, yaw, pitch: -0.05 }); oyeY = y + OYE; settKamera(); velgLys(performance.now(), true); return true; }
  }
  return false;
}
for (const [k, liste] of Object.entries(STEDER)) {
  const boksen = document.querySelector(`[data-rom="${k}"]`);
  for (const [navn] of liste) {
    const b = document.createElement('button'); b.type = 'button'; b.textContent = navn;
    b.addEventListener('click', () => { gaaTil(navn); visMeny(null); });
    boksen.appendChild(b);
  }
}
function visMeny(id) {
  for (const [m, k] of [['#menyRom', '#knappRom'], ['#menyHjelp', '#knappHjelp']]) {
    const vis = m === id && $(m).hidden;
    $(m).hidden = !vis; $(k).setAttribute('aria-expanded', vis ? 'true' : 'false');
  }
  if (id) { $('#kart').hidden = true; $('#knappKart').setAttribute('aria-pressed', 'false'); }
}
let meldingTid = 0;
function melding(t) { const m = $('#melding'); m.textContent = t; m.hidden = false; m.style.opacity = 1; meldingTid = performance.now() + 2600; }

// Kart: hindringene i den etasjen man står i, sett ovenfra (speilet som verden)
const kartCv = $('#kart canvas'), kg = kartCv.getContext('2d');
function tegnKart() {
  const W = kartCv.width, inne = sp.x > -0.3 && sp.x < 5.7 && sp.d > -0.3 && sp.d < 7.8;
  const omr = inne ? { x0: -0.6, x1: 6.0, d0: -0.6, d1: 8.1 } : { x0: -15, x1: 15, d0: -13, d1: 24 };
  const sk = (W - 20) / Math.max(omr.x1 - omr.x0, omr.d1 - omr.d0);
  const ox = W / 2 + (omr.x0 + omr.x1) / 2 * sk, oy = W / 2 + (omr.d0 + omr.d1) / 2 * sk;
  const P = (x, d) => [ox - x * sk, oy - d * sk];
  kg.clearRect(0, 0, W, W);
  kg.fillStyle = 'rgba(255,255,255,.08)'; kg.fillRect(0, 0, W, W);
  const lo = sp.y + 0.6, hi = sp.y + 1.5;
  const rute = c => { const [a, b] = P(c.x1, c.d1); kg.fillRect(a, b, Math.max(1.5, (c.x1 - c.x0) * sk), Math.max(1.5, (c.d1 - c.d0) * sk)); };
  kg.fillStyle = 'rgba(255,255,255,.85)';
  for (const c of KOL) {
    if (c.y1 <= lo || c.y0 >= hi) continue;
    if (c.x1 < omr.x0 || c.x0 > omr.x1 || c.d1 < omr.d0 || c.d0 > omr.d1 || (c.x1 - c.x0) > 40) continue;
    rute(c);
  }
  kg.fillStyle = '#ffb27a';
  for (const D of DORER) { if (D.v >= 0.08) continue; const c = D.kol; if (c.y1 <= lo || c.y0 >= hi) continue; rute(c); }
  const [px, py] = P(sp.x, sp.d);
  kg.save(); kg.translate(px, py); kg.rotate(sp.yaw);
  kg.fillStyle = '#ff5a4f'; kg.beginPath(); kg.moveTo(0, -9); kg.lineTo(6, 6); kg.lineTo(0, 3); kg.lineTo(-6, 6); kg.closePath(); kg.fill();
  kg.restore();
  kg.fillStyle = '#fff'; kg.font = '600 20px system-ui, sans-serif'; kg.fillText(inne ? hvorEr()[1] || '' : 'Tomta', 12, W - 12);
}

// =====================================================================
//  STYRING: TASTATUR, MUS OG BERØRING
// =====================================================================
const lerret = renderer.domElement;
let startet = false, laast = false;
addEventListener('keydown', e => {
  if (!startet) return;
  if (e.code === 'KeyE' || e.code === 'Enter') { samhandle(); return; }
  if (e.code === 'Space') { hopp = true; e.preventDefault(); return; }
  if (e.code === 'KeyM') { $('#knappKart').click(); return; }
  if (e.code === 'KeyK') { settKveld(!kveld); return; }
  if (e.code === 'Escape') visMeny(null);
  taster.add(e.code);
  if (e.code.startsWith('Arrow')) e.preventDefault();
});
addEventListener('keyup', e => taster.delete(e.code));
addEventListener('blur', () => taster.clear());
document.addEventListener('pointerlockchange', () => { laast = document.pointerLockElement === lerret; $('#sikte').hidden = !laast && !MOBIL; });

let dra = null;
lerret.addEventListener('mousedown', e => {
  if (!startet || MOBIL) return;
  visMeny(null);
  if (laast) { samhandle(); return; }
  dra = { x: e.clientX, y: e.clientY, flyttet: 0 };
});
addEventListener('mousemove', e => {
  if (!startet || MOBIL) return;
  if (laast) { sp.yaw += e.movementX * 0.0022; sp.pitch = klemme(sp.pitch - e.movementY * 0.0022, -1.45, 1.45); return; }
  if (dra) {
    const dx = e.clientX - dra.x, dy = e.clientY - dra.y; dra.x = e.clientX; dra.y = e.clientY; dra.flyttet += Math.abs(dx) + Math.abs(dy);
    sp.yaw -= dx * 0.004; sp.pitch = klemme(sp.pitch + dy * 0.004, -1.45, 1.45);
  }
});
addEventListener('mouseup', e => {
  if (!dra) return;
  const klikk = dra.flyttet < 5; dra = null;
  if (!klikk) return;
  const r = lerret.getBoundingClientRect();
  if (samhandle((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1)) return;
  if (lerret.requestPointerLock) { try { const p = lerret.requestPointerLock(); if (p && p.catch) p.catch(() => {}); } catch (_) {} }
});

const spak = $('#spak'), knott = spak.querySelector('i');
let spakId = null, spakStart = null;
const blikk = new Map();
lerret.addEventListener('touchstart', e => {
  if (!startet) return;
  e.preventDefault(); visMeny(null);
  for (const t of e.changedTouches) {
    if (spakId === null && t.clientX < innerWidth * 0.42 && t.clientY > innerHeight * 0.3) {
      spakId = t.identifier; spakStart = { x: t.clientX, y: t.clientY };
      spak.style.left = t.clientX + 'px'; spak.style.top = t.clientY + 'px'; spak.hidden = false; knott.style.transform = '';
      $('#spakhint').hidden = true;
    } else blikk.set(t.identifier, { x: t.clientX, y: t.clientY, x0: t.clientX, y0: t.clientY, t: performance.now() });
  }
}, { passive: false });
lerret.addEventListener('touchmove', e => {
  e.preventDefault();
  for (const t of e.changedTouches) {
    if (t.identifier === spakId) {
      let dx = t.clientX - spakStart.x, dy = t.clientY - spakStart.y; const L = Math.hypot(dx, dy), maks = 50;
      if (L > maks) { dx *= maks / L; dy *= maks / L; }
      spakVektor.x = dx / maks; spakVektor.y = dy / maks; knott.style.transform = `translate(${dx}px, ${dy}px)`;
    } else if (blikk.has(t.identifier)) {
      const b = blikk.get(t.identifier);
      sp.yaw -= (t.clientX - b.x) * 0.0055; sp.pitch = klemme(sp.pitch + (t.clientY - b.y) * 0.0055, -1.4, 1.4);
      b.x = t.clientX; b.y = t.clientY;
    }
  }
}, { passive: false });
const slutt = e => {
  for (const t of e.changedTouches) {
    if (t.identifier === spakId) { spakId = null; spakVektor.x = spakVektor.y = 0; spak.hidden = true; }
    else if (blikk.has(t.identifier)) {
      const b = blikk.get(t.identifier); blikk.delete(t.identifier);
      if (Math.hypot(t.clientX - b.x0, t.clientY - b.y0) < 10 && performance.now() - b.t < 350) samhandle(t.clientX / innerWidth * 2 - 1, -(t.clientY / innerHeight) * 2 + 1);
    }
  }
};
lerret.addEventListener('touchend', slutt); lerret.addEventListener('touchcancel', slutt);

$('#knappRom').addEventListener('click', () => visMeny('#menyRom'));
$('#knappHjelp').addEventListener('click', () => visMeny('#menyHjelp'));
$('#knappKveld').addEventListener('click', () => settKveld(!kveld));
$('#knappKvalitet').addEventListener('click', () => settKvalitet(kvalitet === 'hoy' ? 'lav' : 'hoy', true));
$('#knappKart').addEventListener('click', () => {
  const vis = $('#kart').hidden; visMeny(null); $('#kart').hidden = !vis; $('#knappKart').setAttribute('aria-pressed', vis ? 'true' : 'false');
});

function storrelse() {
  const w = innerWidth, h = innerHeight;
  renderer.setSize(w, h, false); kamera.aspect = w / h;
  // Synsvinkelen er bredden (innst.vid grader). Loddrett vinkel regnes ut fra den, men høyst 90° på liggende
  // skjerm og 105° på høykant, så bildet ikke blir for forvrengt.
  const v = 2 * Math.atan(Math.tan(innst.vid / 2 * PI / 180) * h / w) * 180 / PI;
  kamera.fov = klemme(v, 35, w >= h ? 90 : 105);
  kamera.updateProjectionMatrix();
  if (composer) { composer.setPixelRatio(renderer.getPixelRatio()); composer.setSize(w, h); }
}
addEventListener('resize', storrelse);

// Innstillinger: høyden din og synsvinkelen
function visInnst() {
  $('#innstHoyde').value = innst.hoyde; $('#verdiHoyde').textContent = `${innst.hoyde} cm`;
  $('#innstVid').value = innst.vid; $('#verdiVid').textContent = `${innst.vid}°`;
}
function brukInnst(lagre = true) {
  OYE = innst.hoyde / 100 - 0.11; oyeY = sp.y + OYE;
  storrelse(); settKamera(); visInnst();
  if (lagre) localStorage.setItem('huset-innst', JSON.stringify(innst));
}
$('#innstHoyde').addEventListener('input', e => { innst.hoyde = +e.target.value; brukInnst(); });
$('#innstVid').addEventListener('input', e => { innst.vid = +e.target.value; brukInnst(); });
$('#innstStandard').addEventListener('click', () => { Object.assign(innst, INNST_STD); localStorage.removeItem('huset-innst'); brukInnst(false); });
visInnst();

// =====================================================================
//  START: last teksturer, bygg og gå
// =====================================================================
const startknapp = $('#startknapp');
async function bygg() {
  await lastTeksturer(f => { startknapp.textContent = `Laster teksturer … ${Math.round(f * 100)} %`; });
  startknapp.textContent = 'Bygger huset …';
  await new Promise(r => setTimeout(r, 30));
  lagMaterialer();
  byggHuset();
  byggMobler();
  byggUte();
  byggBotter();
  settKveld(false);
  settKvalitet(kvalitet);
  storrelse();
  settKamera();
  velgLys(performance.now(), true);
  renderer.shadowMap.needsUpdate = true;
  startknapp.disabled = false; startknapp.textContent = 'Gå til huset';
  loop();
}
startknapp.addEventListener('click', () => {
  $('#start').hidden = true; startet = true;
  if (MOBIL) $('#spakhint').hidden = false;
  else { $('#sikte').hidden = false; try { const p = lerret.requestPointerLock(); if (p && p.catch) p.catch(() => {}); } catch (_) {} }
  melding(MOBIL ? 'Gå bort til ytterdøra og trykk på den for å åpne.' : 'Gå bort til ytterdøra og trykk E for å åpne.');
});

const klokke = new THREE.Clock();
let sistHint = 0, sistRom = 0;
// Tilpasser oppløsningen etter hvor raskt maskinen tegner: under ca. 40 bilder i sekundet går den ned,
// og når det går lett, prøver den forsiktig å gå opp igjen.
let rammer = 0, rammeTid = 0, sistNed = 0;
function tilpassOpplosning(ekte, na) {
  if (!startet || ekte > 0.25) return;
  rammer++; rammeTid += ekte;
  if (rammeTid < 1.5) return;
  const snitt = rammeTid / rammer; rammer = 0; rammeTid = 0;
  let ny = pr;
  if (snitt > 1 / 40) { ny = Math.max(MIN_PR, pr * 0.85); sistNed = na; }
  else if (snitt < 1 / 55 && pr < MAKS_PR && na - sistNed > 10000) ny = Math.min(MAKS_PR, pr * 1.1);
  if (Math.abs(ny - pr) > 0.01) { pr = ny; renderer.setPixelRatio(pr); storrelse(); }
}
function loop() {
  const ekte = klokke.getDelta(), dt = Math.min(0.05, ekte), na = performance.now();
  tilpassOpplosning(ekte, na);
  if (startet) oppdaterSpiller(dt); else settKamera();
  oppdaterDorer(dt);
  for (const a of Object.values(AKTIVE)) a.oppdater(dt);
  VIND.t.value += dt;
  // Øynene venner seg til lyset: mindre himmellys inne enn ute
  { const inne = sp.x > 0 && sp.x < 5.4 && sp.d > 0 && sp.d < 7.5 ? 1 : 0; inneLys = lerp(inneLys, inne, 1 - Math.exp(-dt * 3));
    const [u, i] = MILJO[kveld ? 'kveld' : 'dag']; scene.environmentIntensity = lerp(u, i, inneLys); }
  for (const s of SKYER) { s.position.x += s.userData.fart * dt; if (s.position.x > 320) s.position.x = -320; }
  velgLys(na); lysStyrke();
  if (startet && na - sistHint > 150) {
    sistHint = na;
    const h = MOBIL ? null : finnTing(0, 0), hint = $('#hint');
    if (h) { hint.hidden = false; hint.textContent = `E / klikk: ${h.tekst()}`; } else hint.hidden = true;
  }
  if (na - sistRom > 250) {
    sistRom = na; const [r, e] = hvorEr();
    gressAvstand(sp.x, sp.d, MOBIL ? 24 : 34);
    $('#rom').innerHTML = `${r}${e && e !== 'ute' && e !== r ? `<small>${e}</small>` : ''}`;
  }
  if (meldingTid && na > meldingTid) { $('#melding').style.opacity = 0; meldingTid = 0; setTimeout(() => { if (!meldingTid) $('#melding').hidden = true; }, 350); }
  if (!$('#kart').hidden) tegnKart();
  if (kvalitet === 'hoy' && composer) composer.render(dt); else renderer.render(scene, kamera);
  requestAnimationFrame(loop);
}

bygg().catch(e => {
  console.error(e);
  startknapp.textContent = 'Noe gikk galt'; startknapp.classList.add('feil');
});

// Til testing i nettleseren
window.HUSET = {
  sp, DORER, ROMLYS, AKTIVE, TRYKK, settKveld, settKvalitet, samhandle, gaaTil, renderer, kamera, scene, velgLys, settKamera, oppdaterDorer, get pr() { return pr; },
  get klar() { return !startknapp.disabled; },
};
