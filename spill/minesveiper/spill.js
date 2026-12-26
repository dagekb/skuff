{
'use strict';
const $ = id => document.getElementById(id), { STR, Stilling, omraade } = Motor;
const trekant = (v, a, b, c) => v === 'h' ? a : v === 'j' ? b : c;

/* ---------- lagring i denne nettleseren ---------- */
const les = (l, k) => { try { return JSON.parse(l()[k]) || null; } catch { return null; } };
const skrivL = (l, k, v) => { try { if (v == null) l().removeItem(k); else l().setItem(k, JSON.stringify(v)); } catch { } };
const LS = () => localStorage, SS = () => sessionStorage;
const S = { modus: 'pc', navn: '', lyd: true, romstr: 'b', romstart: '?', pcstr: 'b', pcstart: 'h', nivaa: 1 };
const pc = { nr: 0, str: 'b', start: 0, trekk: [], kart: '', opp: false, merker: [] };
const gyldigKart = (k, str, helt) => typeof k === 'string' && k.length === STR[str].b * STR[str].h && (helt ? /^[x0-8]+$/ : /^[x0-8.]+$/).test(k);
const gyldigeMerker = (l, str) => (Array.isArray(l) ? l : []).filter(i => Number.isInteger(i) && i >= 0 && i < STR[str].b * STR[str].h);
function lastInn(d) {
  const annet = (les(LS, 'spill-meg') || {}).navn || (les(LS, 'skuff-sjakk-v1') || {}).navn; // navnet fra de andre spillene
  S.navn = String(d && typeof d.navn === 'string' ? d.navn : annet || '').slice(0, 14); if (!d) return;
  if (d.modus === 'venn') S.modus = 'venn'; if (d.lyd === false) S.lyd = false; if (Motor.NIVAA[d.nivaa]) S.nivaa = +d.nivaa;
  for (const k of ['romstr', 'pcstr']) { const v = Motor.ERSTATT[d[k]] || d[k]; if (STR[v]) S[k] = v; } for (const k of ['romstart', 'pcstart']) if (['h', 'j', '?'].includes(d[k])) S[k] = d[k];
  const p = d.pc; if (!p || !STR[p.str] || !gyldigKart(p.kart, p.str, true) || !Array.isArray(p.trekk) || !p.trekk.length && Motor.ERSTATT[p.str]) return;
  const s = new Stilling(p.str, p.start ? 1 : 0); if (p.trekk.every(t => typeof t === 'string' && s.gjor(t, p.kart))) Object.assign(pc, { nr: +p.nr || 0, str: p.str, start: p.start ? 1 : 0, trekk: p.trekk, kart: p.kart, opp: p.opp === true, merker: gyldigeMerker(p.merker, p.str) });
}
lastInn(les(LS, 'skuff-mine-v1'));
const lagre = () => skrivL(LS, 'skuff-mine-v1', { ...S, pc });
const rommene = () => les(LS, 'skuff-mine-rom') || {};

/* ---------- lyd ---------- */
let lydK = null;
const vekkLyd = () => { if (S.lyd) try { lydK = lydK || new (window.AudioContext || window.webkitAudioContext)(); lydK.resume().catch(() => { }); } catch { } };
function tone(type, fra, til, tid, styrke, start = 0) {
  const t = lydK.currentTime + start, o = lydK.createOscillator(), g = lydK.createGain(); o.type = type; o.frequency.setValueAtTime(fra, t); o.frequency.exponentialRampToValueAtTime(til, t + tid);
  g.gain.setValueAtTime(styrke, t); g.gain.exponentialRampToValueAtTime(.001, t + tid); o.connect(g).connect(lydK.destination); o.start(t); o.stop(t + tid + .02);
}
function spillLyd(slag) {
  if (!S.lyd || !lydK || lydK.state !== 'running') return;
  if (slag === 'mine') { tone('triangle', 620, 620, .12, .25); tone('triangle', 930, 930, .2, .25, .09); }
  else if (slag === 'plask') tone('sine', 420, 130, .16, .3);
  else if (slag === 'smell') { const n = lydK.createBufferSource(), b = lydK.createBuffer(1, lydK.sampleRate * .5, lydK.sampleRate), d = b.getChannelData(0), g = lydK.createGain(); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 3; n.buffer = b; g.gain.value = .4; n.connect(g).connect(lydK.destination); n.start(); tone('sine', 120, 35, .45, .6); }
  else if (slag === 'seier') [523, 659, 784, 1047].forEach((f, i) => tone('triangle', f, f, .22, .25, i * .11)); else if (slag === 'tap') [392, 330, 262].forEach((f, i) => tone('triangle', f, f, .25, .2, i * .14));
}

/* ---------- datamaskinen: får bare det som er synlig på brettet, aldri kartet ---------- */
let arb = null, arbVirker = true, jobb = 0, venter = null;
const regnHer = j => j.nivaa === 'tips' ? Motor.tips(j.syn) : Motor.velg(j.syn, j.nivaa);
function lagArb() {
  const uten = () => { arb = null; arbVirker = false; const v = venter; if (v) { venter = null; v.ok(regnHer(v)); } }; if (!arbVirker) return;
  try { const w = arb = new Worker('motor.js?v=2'); w.onmessage = e => { const v = venter; if (v && v.id === e.data.id) { venter = null; v.ok(e.data.svar); } }; w.onerror = () => { if (arb === w) uten(); }; } catch { arbVirker = false; arb = null; }
}
function regn(syn, nivaa) { if (!arb) lagArb(); return new Promise(ok => { const j = venter = { id: ++jobb, ok, syn, nivaa }; if (arb) arb.postMessage({ id: j.id, syn, nivaa }); else setTimeout(() => { if (venter === j) { venter = null; ok(regnHer(j)); } }, 20); }); }
let tenker = false, pcRunde = 0;
const avbryt = () => { venter = null; tenker = false; pcRunde++; };
async function pcTur() {
  if (S.modus !== 'pc' || tenker || !V || V.spoler || pc.opp || V.s.vinner >= 0 || V.s.tur !== 1) return;
  tenker = true; const min = ++pcRunde, start = Date.now(); tegn(); const svar = await regn(Motor.synlig(V.s), S.nivaa);
  await new Promise(r => setTimeout(r, Math.max(0, 620 - (Date.now() - start)))); if (min !== pcRunde) return;
  tenker = false; if (svar) { pcTrekk(svar.trekk); lagre(); } vis();
}
const pcTrekk = t => { if (!pc.trekk.length) pc.kart = Motor.tryggStart(pc.kart, pc.str, +t); pc.trekk.push(t); };
function nyttSpill() { avbryt(); Object.assign(pc, { nr: pc.nr + 1, str: S.pcstr, start: trekant(S.pcstart, 0, 1, Math.random() < .5 ? 0 : 1), trekk: [], kart: Motor.lagKart(S.pcstr), opp: false, merker: [] }); nullstill(); lagre(); vis(); }

/* ---------- partiet akkurat nå, likt for datamaskin og venn ---------- */
function aktiv() {
  if (S.modus === 'pc') return { id: 'pc' + pc.nr, str: pc.str, start: pc.start, trekk: pc.trekk, kart: pc.kart, min: 0, navn: ['Du', 'Maskinen'], opp: pc.opp ? 0 : -1 };
  if (!net || net.fase !== 'spiller') return null; const T = net.T, r = net.rolle;
  return { id: net.kode + ':' + T.g, str: T.str, start: T.start === 'h' ? 0 : 1, trekk: T.trekk ? T.trekk.split(' ') : [], kart: T.kart, min: trekant(r, 0, 1, -1), navn: [T.navn.h || (r === 'h' ? 'Du' : 'Motspiller'), T.navn.j || (r === 'j' ? 'Du' : r === 'h' ? 'Motspiller' : 'Spiller 2')], opp: T.opp ? (T.opp === 'h' ? 0 : 1) : -1 };
}
/* V er det som vises. Nye trekk spilles av ett og ett, så man rekker å se hva den andre gjør. */
let V = null, A = null, bombe = false, merking = false, hint = -1, hinttekst = '', ur = 0;
const vinner = () => !V || !A || V.s.antall < A.trekk.length ? -1 : V.s.vinner >= 0 ? V.s.vinner : A.opp >= 0 ? 1 - A.opp : -1;
const iGang = () => !!V && !!A && A.min >= 0 && vinner() < 0;
const kan = () => !!V && !!A && !V.spoler && V.s.antall === A.trekk.length && vinner() < 0 && V.s.tur === A.min && !(net && S.modus === 'venn' && net.vent);
function nullstill() { bombe = false; hint = -1; hinttekst = ''; }
function vis() {
  A = aktiv();
  if (!A) { const str = net && net.T ? net.T.str : S.romstr; clearTimeout(ur); V = { id: '', s: new Stilling(str, 0), logg: [], spoler: false }; heleBrettet(); return tegn(); }
  if (!V || V.id !== A.id || V.s.antall > A.trekk.length) { // nytt parti, eller siden er nettopp lastet: rett til stillingen nå
    clearTimeout(ur); V = { id: A.id, s: new Stilling(A.str, A.start), logg: [], spoler: false, gammel: A.trekk.length }; nullstill(); for (const t of A.trekk) { const r = V.s.gjor(t, A.kart); if (!r) break; foer(r); } heleBrettet(); return tegn(), pcTur();
  }
  if (!V.spoler) neste(); else tegn();
}
function neste() {
  if (V.s.antall >= A.trekk.length) { V.spoler = false; if (vinner() >= 0) visRest(); tegn(); return pcTur(); }
  const r = V.s.gjor(A.trekk[V.s.antall], A.kart); if (!r) { V.spoler = false; return tegn(); }
  foer(r); V.spoler = true; if (r.hvem !== A.min) hint = -1; nyttTrekk(r); tegn();
  const lengst = r.aapnet.length ? r.aapnet[r.aapnet.length - 1][1] : 0, min = V; ur = setTimeout(() => { if (V === min) neste(); }, (r.bombe ? 700 : r.hvem === A.min ? 60 : 420) + Math.min(400, lengst * 26));
}
function foer(r) { // loggboka: én linje per tur
  V.siste = r; const l = V.logg[V.logg.length - 1], ny = !l || l.hvem !== r.hvem || l.bom || r.bombe || l.bombe;
  if (ny) V.logg.push({ hvem: r.hvem, funn: r.miner.length, bombe: r.bombe, bom: !r.miner.length }); else { l.funn += r.miner.length; l.bom = !r.miner.length; }
}

/* ---------- brettet ---------- */
const brett = $('brett'), ikon = n => `<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#${n}"/></svg>`; let ruter = [], fokus = 0, forrigeSiste = -1;
/* Avlange brett vises på høykant når skjermen er på høykant. Rutene har de samme numrene, så to spillere kan se brettet hver sin vei.
   K og R er kolonner og rader slik brettet vises. rutenr() og sted() regner mellom plassen på skjermen og nummeret i motoren. */
let K = 0, R = 0, snudd = false; const staaende = matchMedia('(orientation:portrait)');
const rutenr = (x, y) => x < 0 || y < 0 || x >= K || y >= R ? -1 : snudd ? x * V.s.b + y : y * V.s.b + x;
const sted = i => { const y = Math.floor(i / V.s.b), x = i % V.s.b; return snudd ? [y, x] : [x, y]; };
function heleBrettet() {
  const { b, h } = V.s, ant = b * h, foer = K + 'x' + R; snudd = b > h && staaende.matches; [K, R] = snudd ? [h, b] : [b, h];
  if (foer !== K + 'x' + R) {
    document.documentElement.style.setProperty('--n', K); document.documentElement.style.setProperty('--m', R); fokus = Math.min(fokus, ant - 1);
    ruter = Array.from({ length: ant }, (_, i) => { const k = document.createElement('button'); k.type = 'button'; k.dataset.i = i; k.tabIndex = i === fokus ? 0 : -1; return k; }); brett.replaceChildren(...ruter.map((_, p) => ruter[rutenr(p % K, Math.floor(p / K))]));
  }
  ruter.forEach((_, i) => rute(i)); forrigeSiste = -1; merkSiste(); if (vinner() >= 0) visRest();
}
function rute(i, ekstra = '') {
  const v = V.s.brett[i], k = ruter[i], [x, y] = sted(i), pos = `Rad ${y + 1}, kolonne ${x + 1}: `, trygg = merket(i); k.style.animationDelay = '';
  k.className = 'r ' + (v < 0 ? trygg ? 'sk trygg' : 'sk' : v >= 9 ? 'm' + (v - 9) : 't' + v) + ekstra; k.innerHTML = trygg ? ikon('trygg') : v >= 9 ? ikon('f' + (v - 9)) : v > 0 ? v : '';
  k.setAttribute('aria-label', pos + (v < 0 ? trygg ? 'skjult, merket som trygg' : 'skjult' : v >= 9 ? 'mine, ' + (v === 9 ? 'rødt' : 'blått') + ' flagg' : v ? v : 'tom'));
}
function merkSiste() { if (forrigeSiste >= 0 && ruter[forrigeSiste]) ruter[forrigeSiste].classList.remove('siste'); forrigeSiste = V.siste ? V.siste.felt : -1; if (forrigeSiste >= 0) ruter[forrigeSiste].classList.add('siste'); }
function nyttTrekk(r) {
  for (const [i, d] of r.aapnet) { rute(i, ' ny'); ruter[i].style.animationDelay = Math.min(d, 18) * 26 + 'ms'; } for (const i of r.miner) rute(i, ' fant'); merkSiste();
  if (r.bombe) { const b = document.createElement('div'), [x, y] = sted(r.felt), p = 100 / K, q = 100 / R; b.className = 'smell'; b.style.cssText = `width:${p * 5}%;height:${q * 5}%;left:${(x - 2) * p}%;top:${(y - 2) * q}%`; brett.append(b); setTimeout(() => b.remove(), 600); }
  const v = vinner(); spillLyd(r.bombe ? 'smell' : r.miner.length ? 'mine' : 'plask'); if (v >= 0) spillLyd(A.min < 0 || v === A.min ? 'seier' : 'tap');
  if (r.hvem === A.min && r.miner.length && navigator.vibrate) try { navigator.vibrate(r.bombe ? 80 : 25); } catch { }
}
function visRest() { V.s.brett.forEach((v, i) => { if (v < 0 && A.kart[i] === 'x' && !ruter[i].classList.contains('glemt')) { ruter[i].classList.add('glemt'); ruter[i].innerHTML = ikon('mine'); ruter[i].setAttribute('aria-label', ruter[i].getAttribute('aria-label').replace('skjult', 'mine som ingen fant')); } }); }

/* Egne merker: ruter man selv mener er trygge. En merket rute kan ikke åpnes før merket er fjernet. Merkene ligger bare i denne
   nettleseren (sammen med spillet eller plassen i rommet) og sendes aldri til den andre. */
function merker() { if (S.modus === 'pc') return pc.merker; if (!net.merker || net.merker.g !== net.T.g) net.merker = { g: net.T.g, r: [] }; return net.merker.r; }
const merket = i => !!A && A.min >= 0 && V.s.brett[i] < 0 && merker().includes(i);
function merk(i) {
  if (!iGang() || V.s.brett[i] >= 0 || ruter[i].classList.contains('venter')) return; const l = merker(), h = l.indexOf(i); if (h < 0) l.push(i); else l.splice(h, 1);
  if (S.modus === 'pc') lagre(); else husk(net); if (hint < 0) hinttekst = ''; rute(i, ruter[i].classList.contains('hint') ? ' hint' : ''); tegn();
}

/* Sikte: musa peker, fingeren skyver med lupe og velger når den slipper. */
let sikt = null, sikteNaa = [], sistePek = 0;
const ved = e => { const r = brett.getBoundingClientRect(); return rutenr(Math.floor((e.clientX - r.left) / r.width * K), Math.floor((e.clientY - r.top) / r.height * R)); };
function settSikte(i) { for (const j of sikteNaa) ruter[j] && ruter[j].classList.remove('sikte', 'omr'); sikteNaa = i < 0 || !merking && merket(i) ? [] : bombe ? omraade(V.s, i) : [i]; for (const j of sikteNaa) ruter[j].classList.add(bombe ? 'omr' : 'sikte'); }
function visLupe(e, i) {
  const L = $('lupe'); if (i < 0) { L.hidden = true; return; } const [x, y] = sted(i), u = [];
  for (let v = y - 2; v <= y + 2; v++) for (let h = x - 2; h <= x + 2; h++) { const j = rutenr(h, v); if (j < 0) { u.push(document.createElement('i')); continue; } const k = ruter[j].cloneNode(true); k.removeAttribute('data-i'); k.tabIndex = -1; u.push(k); }
  L.replaceChildren(...u); L.hidden = false; L.style.left = Math.max(4, Math.min(innerWidth - 162, e.clientX - 79)) + 'px'; L.style.top = Math.max(4, e.clientY - 214) + 'px';
}
const slippSikte = () => { sikt = null; $('lupe').hidden = true; settSikte(-1); };
brett.addEventListener('pointerdown', e => {
  if (sikt) return; const i = ved(e);
  if (e.button === 2 || !e.button && (e.shiftKey || e.ctrlKey)) { vekkLyd(); try { brett.setPointerCapture(e.pointerId); } catch { } if (i >= 0) { merk(i); settSikte(kan() ? i : -1); } return; } // høyreklikk, eller skift og venstre (på Mac også ctrl)
  if (e.button) return; vekkLyd(); if (i < 0 || !(merking || kan())) return;
  sikt = { id: e.pointerId, x: e.clientX, y: e.clientY, t: e.timeStamp, finger: e.pointerType === 'touch' }; try { brett.setPointerCapture(e.pointerId); } catch { } settSikte(i); if (sikt.finger) visLupe(e, i);
});
brett.addEventListener('pointermove', e => { if (sikt ? e.pointerId !== sikt.id : e.pointerType === 'touch' || !(merking || kan())) return; const i = ved(e); settSikte(i); if (sikt && sikt.finger) visLupe(e, i); });
brett.addEventListener('pointerup', e => {
  sistePek = Date.now(); if (!sikt || e.pointerId !== sikt.id) return; const i = ved(e), s = sikt, sveip = s.finger && e.timeStamp - s.t < 180 && Math.hypot(e.clientX - s.x, e.clientY - s.y) > 40; slippSikte(); if (i >= 0 && !sveip) trykk(i);
});
brett.addEventListener('pointercancel', slippSikte); brett.addEventListener('pointerleave', () => { if (!sikt) settSikte(-1); });
brett.addEventListener('contextmenu', e => e.preventDefault());
brett.addEventListener('click', e => { const k = e.target.closest('[data-i]'); if (k && Date.now() - sistePek > 500) trykk(+k.dataset.i); }); // tastatur og skjermleser
brett.addEventListener('keydown', e => {
  if (e.key === 'Enter' && e.shiftKey && e.target.dataset.i) { e.preventDefault(); return merk(+e.target.dataset.i); }
  const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!d) return; e.preventDefault(); const [x, y] = sted(fokus), til = rutenr(x + d[0], y + d[1]); if (til < 0) return;
  ruter[fokus].tabIndex = -1; fokus = til; ruter[fokus].tabIndex = 0; ruter[fokus].focus(); if (bombe && kan()) settSikte(fokus);
});
addEventListener('keydown', e => { if (/INPUT|SELECT/.test(e.target.tagName) || e.metaKey || e.ctrlKey || e.altKey) return; if (e.key === 'b' || e.key === 'B') $('bombeKn').click(); else if (e.key === 'Escape' && bombe) { bombe = false; settSikte(-1); tegn(); } });
staaende.addEventListener('change', () => { if (!V) return; slippSikte(); heleBrettet(); tegn(); });
const trykk = i => merking ? merk(i) : velg(i);
function velg(i) {
  vekkLyd(); const t = (bombe ? 'b' : '') + i; if (!kan() || !V.s.lovlig(t)) return; if (merket(i)) { hint = -1; hinttekst = 'Ruta er merket som trygg. Fjern merket først.'; return tegn(); } nullstill(); settSikte(-1); ruter.forEach(k => k.classList.remove('hint'));
  if (S.modus === 'pc') { pcTrekk(t); lagre(); vis(); } else { sendMin({ gjor: 'trekk', g: net.T.g, nr: A.trekk.length, t }); for (const j of t[0] === 'b' ? omraade(V.s, i) : [i]) if (V.s.brett[j] < 0) ruter[j].classList.add('venter'); tegn(); }
}

/* ---------- alt utenom brettet ---------- */
const miner = n => n === 1 ? '1 mine' : n + ' miner';
function statustekst() {
  const v = vinner(), s = V.s, [a, b] = A.navn, p = A.min === 1 ? [s.poeng[1], s.poeng[0]] : s.poeng, mot = A.navn[A.min === 0 ? 1 : 0], sist = V.siste && s.antall ? V.siste : null;
  if (v >= 0) { const opp = s.vinner < 0, taper = A.navn[1 - v]; if (A.min < 0) return [`${A.navn[v]} vant`, opp ? `${taper} ga opp.` : `${s.poeng[v]} mot ${s.poeng[1 - v]}.`]; return v === A.min ? ['Du vant!', opp ? `${mot} ga opp.` : `${p[0]} mot ${p[1]}. Bra letet!`] : [`${mot} vant`, opp ? 'Du ga opp.' : `${p[1]} mot ${p[0]}.`]; }
  if (A.min < 0) return [`${A.navn[s.tur]} leter`, 'Begge plassene er tatt, så du ser på.'];
  if (merking) return [s.tur === A.min ? 'Din tur' : S.modus === 'pc' ? 'Maskinen leter …' : `Venter på ${mot}`, 'Trykk på rutene du vil merke som trygge.'];
  if (s.tur === A.min) {
    if (net && S.modus === 'venn' && net.vent) return ['Åpner ruta …', ''];
    if (bombe) return ['Hvor skal bomben falle?', hinttekst || 'Den åpner 5 × 5 ruter.'];
    if (hinttekst) return ['Din tur', hinttekst];
    if (sist && sist.hvem === A.min) return [sist.bombe ? `Bomben tok ${miner(sist.miner.length)}!` : 'Der var det en mine!', 'Du får fortsette.'];
    return ['Din tur', !s.antall ? 'Den første ruta er aldri en mine. Så begynner letingen.' : s.antall < 3 ? 'Finn en mine. Du skal treffe dem, ikke unngå dem.' : sist && sist.bombe ? `${mot} bombet og bommet.` : ''];
  }
  return [S.modus === 'pc' ? 'Maskinen leter …' : `Venter på ${mot}`, sist && sist.hvem === A.min && !V.spoler ? 'Du bommet.' : ''];
}
let loggNokkel = '';
function tegn() {
  const pcM = S.modus === 'pc', lob = !pcM && !net, vent = !pcM && net && net.fase !== 'spiller', s = V.s, v = vinner(), k = kan();
  if (bombe && !s.kanBombe()) bombe = false; if (merking && !iGang()) merking = false; brett.classList.toggle('kan', k); brett.classList.toggle('merker', merking); document.documentElement.classList.toggle('bred', K > R * 1.5); if (!k && !merking && !sikt) settSikte(-1);
  $('fPc').setAttribute('aria-pressed', pcM); $('fVenn').setAttribute('aria-pressed', !pcM); $('hoved').classList.toggle('lobby', lob || !!vent); { const h = lob || vent ? $('ark') : $('rad'); if ($('hode').parentNode !== h) h.prepend($('hode')); }
  const navn = A ? A.navn : [S.navn || 'Du', 'Motspiller'], live = net && net.fase === 'spiller' ? net.live : null;
  for (const h of [0, 1]) {
    const L = $('lag' + h), her = live && !pcM ? (live[h ? 'j' : 'h'] ? 'er her' : 'ikke her nå') : pcM && h ? Motor.NIVAA[S.nivaa].navn : ''; L.classList.toggle('tur', !!A && (v >= 0 ? v === h : s.tur === h)); L.classList.toggle('brukt', !s.bombe[h]);
    L.querySelector('b').textContent = navn[h]; L.querySelector('small').textContent = her && !(A && !pcM && h === A.min) ? her : A && !pcM && h === A.min ? 'deg' : ''; L.querySelector('strong').textContent = s.poeng[h]; L.setAttribute('aria-label', `${navn[h]}: ${miner(s.poeng[h])}`);
  }
  $('igjen').textContent = s.igjen; $('maal').textContent = 'først til ' + s.maal;
  let st = ['Spill mot en venn', 'Lag et rom, eller skriv koden du har fått.']; if (vent) st = net.fase === 'soker' ? [`Leter etter rom ${pen(net.kode)} …`, ''] : net.fase === 'lager' ? ['Lager rom …', ''] : ['Venter på motspiller …', 'Partiet starter når den andre har skrevet koden.']; if (A) st = statustekst();
  if (A && v >= 0 && A.min >= 0 && window.KONTO) KONTO.resultat('minesveiper', `Minesveiper mot ${pcM ? 'maskinen' : A.navn[1 - A.min]}: ${st.join('. ').replace('!. ', '! ')}`, { brett: `${s.b} × ${s.h}`, poeng: s.poeng.join('–'), trekk: A.trekk.length }, A.id + A.trekk.join(' '));
  if ($('status').textContent !== st[0]) $('status').textContent = st[0]; $('under').textContent = st[1]; $('under').hidden = !st[1];
  const bk = $('bombeKn'), spiller = A && A.min >= 0; bk.hidden = !spiller || v >= 0; if (spiller) { bk.disabled = !k || !s.kanBombe(A.min); bk.setAttribute('aria-pressed', bombe); bk.title = !s.bombe[A.min] ? 'Du har brukt bomben din' : s.kanBombe(A.min) ? 'Åpner 5 × 5 ruter' : 'Du kan bombe når du ligger under'; bk.lastElementChild.textContent = !s.bombe[A.min] ? 'Brukt' : 'Bombe'; }
  $('merkKn').hidden = bk.hidden; $('merkKn').setAttribute('aria-pressed', merking);
  $('lobby').hidden = !lob; $('billett').hidden = !(vent && net.fase === 'venter'); $('oppsett').hidden = !pcM; $('loggen').hidden = !A; $('pcKn').hidden = !pcM; $('nettKn').hidden = pcM || !net;
  $('nettfeil').hidden = pcM || !nettfeil; $('nettfeil').textContent = nettfeil; $('kontakt').hidden = pcM || !net || net.feil < 2; if (net) $('kodevis').textContent = pen(net.kode);
  $('nivaa').value = S.nivaa; for (const id of ['romstr', 'romstart', 'pcstr', 'pcstart']) for (const x of $(id).querySelectorAll('button')) x.setAttribute('aria-pressed', x.dataset.v === S[id]);
  $('tips').disabled = !k || bombe || !s.antall; $('giopp').disabled = v >= 0 || !s.antall; $('giopp').hidden = v >= 0; $('tips').hidden = v >= 0;
  if (net && !pcM) { const sp = !!spiller; $('giopp2').hidden = !sp || v >= 0; $('omkamp').hidden = !sp || v < 0; const min = sp && net.T.omk === net.rolle || net.vent && net.vent.gjor === 'omkamp'; $('omkamp').disabled = min; $('omkamp').textContent = min ? 'Venter på svar …' : sp && net.T.omk ? 'Godta omkamp' : 'Omkamp'; $('forlat').textContent = net.fase === 'spiller' ? 'Forlat rommet' : 'Avbryt'; if (sp && v >= 0 && net.T.omk && !min) $('under').textContent += ` ${A.navn[1 - A.min]} vil ha omkamp.`; }
  if (lob) tegnRomliste();
  const l = V.logg, nk = V.id + l.length + JSON.stringify(l[l.length - 1] || ''); if (nk !== loggNokkel) {
    loggNokkel = nk; const L = $('logg'); if (!l.length) L.innerHTML = '<li><p>Ingen har lett ennå.</p></li>'; else L.replaceChildren(...l.slice(-60).reverse().map(x => { const li = document.createElement('li'); li.className = 'l' + x.hvem; li.innerHTML = ikon(x.bombe ? 'bombe' : 'f' + x.hvem) + '<span></span>'; li.lastChild.textContent = `${navn[x.hvem]} ${x.bombe ? 'bombet og fant ' + (x.funn ? miner(x.funn) : 'ingenting') : x.funn ? 'fant ' + miner(x.funn) : 'bommet'}`; return li; }));
  }
}

/* ---------- knapper ---------- */
const toTrinn = (k, spor, naar, gjor) => { let t = 0, org = ''; const av = () => { clearTimeout(t); t = 0; k.classList.remove('sikker'); k.textContent = org; }; k.addEventListener('click', () => { if (t) { av(); gjor(); } else if (!naar()) gjor(); else { org = k.textContent; k.textContent = spor; k.classList.add('sikker'); t = setTimeout(av, 3500); } }); };
for (const id of ['romstr', 'pcstr']) $(id).innerHTML = ['a', 'b', 'c', 'd', 'e', 'f'].map(k => { const { b, h, m } = STR[k]; return `<button type="button" data-v="${k}" aria-label="${b} ganger ${h} ruter, ${m} miner"><i style="width:${b * .8}px;height:${h * .8}px"></i>${b} × ${h}</button>`; }).join('');
$('nivaa').innerHTML = Motor.NIVAA.map((n, i) => `<option value="${i}">${n.navn}</option>`).join('');
$('nivaa').onchange = e => { S.nivaa = +e.target.value; lagre(); avbryt(); tegn(); pcTur(); };
for (const id of ['romstr', 'romstart', 'pcstr', 'pcstart']) $(id).onclick = e => { const k = e.target.closest('button'), v = k && k.dataset.v; if (!v || S[id] === v) return; S[id] = v; lagre(); if (id === 'romstr') vis(); else if (id[0] === 'p' && (!pc.trekk.length || vinner() >= 0)) nyttSpill(); else { if (id[0] === 'p') hinttekst = 'Valget gjelder fra neste spill.'; tegn(); } };
$('bombeKn').onclick = () => { if (!kan() || !V.s.kanBombe()) return; bombe = !bombe; merking = false; settSikte(-1); hint = -1; hinttekst = ''; tegn(); };
$('merkKn').onclick = () => { if (!iGang()) return; merking = !merking; bombe = false; settSikte(-1); tegn(); };
$('tips').onclick = async () => { const n = V.s.antall, min = V; $('tips').disabled = true; const r = await regn(Motor.synlig(V.s), 'tips'); if (r && V === min && V.s.antall === n && kan()) { hint = +r.trekk; hinttekst = r.p > .9999 ? 'Her ligger det helt sikkert en mine.' : `Best sjanse her: ${Math.round(r.p * 100)} %.`; ruter[hint].classList.add('hint'); } tegn(); };
toTrinn($('giopp'), 'Sikker?', () => true, () => { if (vinner() >= 0) return; avbryt(); pc.opp = true; nullstill(); lagre(); A = aktiv(); visRest(); spillLyd('tap'); tegn(); });
toTrinn($('nytt'), 'Forkaste spillet?', () => pc.trekk.length > 3 && vinner() < 0, nyttSpill);
$('hjelpKn').onclick = () => $('hjelp').showModal(); $('hjelp').addEventListener('click', e => { if (e.target === $('hjelp')) $('hjelp').close(); });
const visLyd = () => { $('lydKn').setAttribute('aria-pressed', S.lyd); $('lydPa').toggleAttribute('hidden', !S.lyd); $('lydAv').toggleAttribute('hidden', S.lyd); };
$('lydKn').onclick = () => { S.lyd = !S.lyd; vekkLyd(); lagre(); visLyd(); };
function bytt(m) { if (S.modus === m) return; avbryt(); S.modus = m; nullstill(); lagre(); vis(); }
$('fPc').onclick = () => bytt('pc'); $('fVenn').onclick = () => bytt('venn');
$('navn').value = S.navn; $('navn').oninput = e => { S.navn = e.target.value.trim().slice(0, 14); lagre(); tegn(); };

/* ======================================================================
   SPILL MOT EN VENN
   Tjenesten (webhotell/onskeliste/minerom.php) legger minene, avgjør trekkene og sender bare det som er åpnet. Her ligger
   net.T (den siste tilstanden) og net.vent (det jeg har gjort, men ikke fått svar på). Det siste sendes til det kommer fram;
   trekkene er nummerert, så det er trygt å sende det samme to ganger.
   ====================================================================== */
const API = /(^|\.)skuff\.no$/.test(location.hostname) ? 'https://onskeliste.skuff.no/minerom.php' : 'http://' + location.hostname + ':8099/minerom.php';
const laast = document.documentElement.classList.contains('pinmur');   // siden er låst til pinkoden er skrevet
let net = null, nettfeil = '';
function pen(k) { return k ? k.slice(0, 2) + ' ' + k.slice(2) : ''; }
function sendMin(h) { net.vent = h; husk(net); spor(net); }
function husk(n) { // plassen huskes i denne nettleseren, så man kan komme tilbake
  if (!/^[hj]$/.test(n.rolle) || !n.kode) return; const alle = rommene(), mot = n.T && n.T.med ? n.T.navn[n.rolle === 'h' ? 'j' : 'h'] || 'motspiller' : '';
  alle[n.kode] = { ...alle[n.kode], t: Date.now(), mot, [n.rolle]: { nokkel: n.nokkel, vent: n.vent, merker: n.merker } }; skrivL(LS, 'skuff-mine-rom', Object.fromEntries(Object.entries(alle).sort((a, b) => b[1].t - a[1].t).slice(0, 12))); skrivL(SS, 'skuff-mine-fane', { kode: n.kode, rolle: n.rolle });
}
async function kall(felt) { // vanlige skjemafelt, så nettleseren slipper å spørre om lov før hvert kall
  const stopp = new AbortController(), t = setTimeout(() => stopp.abort(), 8000);
  try { return await (await fetch(API, { method: 'POST', cache: 'no-store', signal: stopp.signal, body: new URLSearchParams(felt) })).json(); } finally { clearTimeout(t); }
}
async function spor(n) { // én samtale om gangen: har jeg gjort noe, sendes det, ellers spør vi bare hvordan det står til
  clearTimeout(n.ur); if (net !== n) return; if (n.opptatt) { n.igjen = true; return; } n.opptatt = true; n.igjen = false; const h = n.vent;
  try {
    const d = await kall({ gjor: 'hent', ...h, kode: n.kode, nokkel: n.nokkel, v: n.v }); if (net !== n) return; n.opptatt = false; const forrige = n.feil; n.feil = 0;
    if (d.ok) { if (h && n.vent === h) { n.vent = null; husk(n); } motta(n, d); } else if (d.borte || d.overtatt) { glem(n.kode); return avslutt(d.borte ? 'Rommet finnes ikke lenger.' : d.feil); }
    else if (h && !/serveren/.test(d.feil || '')) { n.vent = null; n.v = 0; n.igjen = true; husk(n); } // nei til trekket: hent stillingen på nytt
    else n.feil = forrige + 1;
  } catch { if (net !== n) return; n.opptatt = false; n.feil++; if (n.feil === 2) tegn(); }
  if (n.igjen) return spor(n);
  const T = n.T, ms = n.feil ? Math.min(5000, 1000 * n.feil) : document.hidden ? 8000 : !T || !T.med ? 1500 : T.vinner ? 2000 : T.tur === n.rolle ? 1800 : 900; n.ur = setTimeout(() => spor(n), ms);
}
function motta(n, d) {
  n.live = d.her; n.v = d.v;
  if (d.kart && STR[d.str] && gyldigKart(d.kart, d.str) && /^(b?\d{1,3}( |$))*$/.test(d.trekk)) { n.rolle = d.rolle; n.T = d; n.fase = d.med ? 'spiller' : 'venter'; if (d.med) nettfeil = ''; husk(n); ruter.forEach(k => k.classList.remove('venter')); vis(); } else tegn();
}
/* Andre faner i samme nettleser svarer på hvilke plasser de sitter på, så to faner kan spille mot hverandre. */
const kanal = 'BroadcastChannel' in window ? new BroadcastChannel('skuff-mine') : null, meg = Math.random(); let svarFraFaner = [];
if (kanal) kanal.onmessage = e => { const m = e.data; if (m.spor && net && net.kode === m.spor && /^[hj]$/.test(net.rolle)) kanal.postMessage({ til: m.fra, rolle: net.rolle }); else if (m.til === meg) svarFraFaner.push(m.rolle); };
async function iBruk(kode) { svarFraFaner = []; if (!kanal) return []; kanal.postMessage({ spor: kode, fra: meg }); await new Promise(r => setTimeout(r, 200)); return svarFraFaner; }

const nyttNet = (kode, fase) => ({ kode, fase, rolle: '', nokkel: '', T: null, vent: null, merker: null, v: 0, live: { h: false, j: false }, feil: 0, opptatt: false, igjen: false, ur: 0 });
const INGEN = 'Får ikke kontakt med rommene akkurat nå. Sjekk at du er på nett, og prøv igjen.';
async function lagRom() {
  nettfeil = ''; vekkLyd(); const n = net = nyttNet('', 'lager'); nullstill(); vis(); let d; try { d = await kall({ gjor: 'lag', navn: S.navn, str: S.romstr, start: S.romstart }); } catch { d = { feil: INGEN }; }
  if (net !== n) return; if (!d.ok) return avslutt(d.feil || INGEN); n.kode = d.kode; n.nokkel = d.nokkel; motta(n, d); n.ur = setTimeout(() => spor(n), 1500);
}
async function bliMed(kode, rolle) { // rolle: plassen denne fanen hadde før siden ble lastet på nytt
  kode = String(kode).replace(/\D/g, ''); if (kode.length !== 5) { nettfeil = 'Koden skal ha fem tall.'; return tegn(); }
  nettfeil = ''; vekkLyd(); const n = net = nyttNet(kode, 'soker'); nullstill(); vis(); const h = rommene()[kode] || {}; let plass = rolle && h[rolle] ? rolle : '';
  if (!plass && (h.h || h.j)) { const tatt = await iBruk(kode); if (net !== n) return; plass = ['h', 'j'].find(k => h[k] && !tatt.includes(k)) || ''; }
  if (plass) { n.rolle = plass; n.nokkel = h[plass].nokkel; n.vent = h[plass].vent || null; const m = h[plass].merker; n.merker = m && Array.isArray(m.r) ? m : null; return spor(n); } // jeg har spilt her før: samme plass, med trekket som kanskje ikke ble sendt
  let d; try { d = await kall({ gjor: 'med', kode, navn: S.navn }); } catch { d = { feil: INGEN }; } if (net !== n) return; if (!d.ok) return avslutt(d.feil || INGEN); n.nokkel = d.nokkel; motta(n, d); n.ur = setTimeout(() => spor(n), 900);
}
const glem = kode => { const a = rommene(); delete a[kode]; skrivL(LS, 'skuff-mine-rom', a); };
function avslutt(feil) { const n = net; net = null; nettfeil = feil || ''; if (n) clearTimeout(n.ur); skrivL(SS, 'skuff-mine-fane', null); nullstill(); if (S.modus === 'venn') vis(); }
function tegnRomliste() {
  const r = Object.entries(rommene()).filter(([k]) => /^\d{5}$/.test(k)).sort((a, b) => b[1].t - a[1].t).slice(0, 3); $('tidligere').hidden = !r.length;
  $('romliste').replaceChildren(...r.map(([k, v]) => { const b = document.createElement('button'); b.className = 'kn'; b.type = 'button'; b.textContent = v.mot ? `${pen(k)} mot ${v.mot}` : pen(k); b.onclick = () => bliMed(k); return b; }));
}
document.addEventListener('visibilitychange', () => { if (net && net.nokkel && !document.hidden) spor(net); });
$('lagRom').onclick = lagRom; $('kodeskjema').onsubmit = e => { e.preventDefault(); bliMed($('kode').value); $('kode').blur(); };
$('kode').oninput = e => { const v = e.target.value.replace(/\D/g, '').slice(0, 5), p = v.length > 2 ? pen(v) : v; if (p !== e.target.value) e.target.value = p; if (nettfeil) { nettfeil = ''; tegn(); } };
$('kopier').onclick = async () => {
  const k = $('kopier'), url = `${location.origin}${location.pathname}?rom=${net.kode}`; let t = 'Lenken er kopiert';
  if (navigator.share && matchMedia('(pointer:coarse)').matches) { try { await navigator.share({ title: 'Minesveiper', text: `Spill minesveiper mot meg. Koden er ${pen(net.kode)}.`, url }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(url); } catch { t = 'Skriv av koden i stedet'; } k.textContent = t; setTimeout(() => k.textContent = 'Del lenken', 2200);
};
toTrinn($('giopp2'), 'Sikker?', () => true, () => { if (net && net.T && !net.T.vinner) sendMin({ gjor: 'oppgi', g: net.T.g }); });
$('omkamp').onclick = () => { sendMin({ gjor: 'omkamp', g: net.T.g }); tegn(); };
toTrinn($('forlat'), 'Sikker?', () => A && A.min >= 0 && vinner() < 0, () => { $('kode').value = ''; avslutt(); });

/* ---------- start ---------- */
visLyd(); if (!pc.kart) Object.assign(pc, { str: S.pcstr, start: trekant(S.pcstart, 0, 1, 0), kart: Motor.lagKart(S.pcstr) });
if (laast) { S.modus = 'pc'; A = aktiv(); V = { id: '', s: new Stilling('b', 0), logg: [], spoler: false }; tegn(); }
else {
  // Lenken fra «Del lenken». Koden blir stående i adressen til pinkoden er skrevet.
  const kode = (new URLSearchParams(location.search).get('rom') || '').replace(/\D/g, '').slice(0, 5), fane = les(SS, 'skuff-mine-fane'); if (location.search) history.replaceState(null, '', location.pathname);
  if (kode.length === 5) { // har man vært i rommet før, går man rett inn, ellers rekker man å skrive navnet sitt
    S.modus = 'venn'; $('kode').value = pen(kode); if (rommene()[kode]) bliMed(kode, fane && fane.kode === kode ? fane.rolle : ''); else { vis(); (S.navn ? $('kodeskjema').querySelector('button') : $('navn')).focus(); }
  } else if (S.modus === 'venn' && fane && fane.kode) bliMed(fane.kode, fane.rolle); else vis();
}
}
