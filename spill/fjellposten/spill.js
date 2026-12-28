{
'use strict';
const $ = id => document.getElementById(id), { Bane, Tur, kjor, pakk, pakkUt, VERSJON } = Motor, T = Tegn;
const les = k => { try { return JSON.parse(localStorage[k]) || {}; } catch { return {}; } }, NOKKEL = 'skuff-fjell-v1';
const laast = document.documentElement.classList.contains('pinmur'); // siden er låst til pinkoden er skrevet
const gml = les(NOKKEL), S = { v: VERSJON, navn: String(gml.navn || les('spill-meg').navn || '').slice(0, 14), lyd: gml.lyd !== false, skygge: gml.skygge || 'rolig', gruppe: Baner.Grupper.some(q => q.id === gml.gruppe) ? gml.gruppe : Baner.Grupper[0].id, rek: gml.v === VERSJON && gml.rek || {}, venner: gml.v === VERSJON && gml.venner || {} };
const lagre = () => { try { localStorage[NOKKEL] = JSON.stringify(S); } catch { } };
const tall = (t, n = 2) => (t / 100).toFixed(n).replace('.', ',');
const hentBane = {}, bane = id => hentBane[id] || (hentBane[id] = new Bane(Baner.find(b => b.id === id)));
const maskin = {}; const maskintid = id => maskin[id] || (maskin[id] = kjor(bane(id), pakkUt(Turer[id])).tikk);
const MEDALJE = [['gull', 'Gull', 1.5], ['solv', 'Sølv', 2.2], ['bronse', 'Bronse', 1e9]], grense = (id, i) => Math.ceil(maskintid(id) * MEDALJE[i][2] / 50) * 50, medalje = (id, t) => MEDALJE.findIndex((_, i) => t <= grense(id, i));

/* ---------- lyd ---------- */
let ak = null, mot = null;
function vekk() { if (!S.lyd) return; try { ak = ak || new (window.AudioContext || window.webkitAudioContext)(); ak.resume().catch(() => { }); if (!mot) { const o = ak.createOscillator(), o2 = ak.createOscillator(), f = ak.createBiquadFilter(), g = ak.createGain(); o.type = 'sawtooth'; o2.type = 'square'; f.type = 'lowpass'; f.frequency.value = 420; g.gain.value = 0; o.connect(f); o2.connect(f); f.connect(g).connect(ak.destination); o.start(); o2.start(); mot = { o, o2, f, g }; } } catch { } }
function motorlyd(paa, w = 0, gass = 0) { if (!mot) return; const t = ak.currentTime, f = 42 + Math.min(50, Math.abs(w)) * 2.300; mot.o.frequency.setTargetAtTime(f, t, .05); mot.o2.frequency.setTargetAtTime(f / 2, t, .05); mot.f.frequency.setTargetAtTime(gass ? 900 : 380, t, .06); mot.g.gain.setTargetAtTime(paa && S.lyd ? gass ? .055 : .028 : 0, t, .05); }
function tone(type, a, b, tid, st, om = 0) { if (!S.lyd || !ak || ak.state !== 'running') return; const t = ak.currentTime + om, o = ak.createOscillator(), g = ak.createGain(); o.type = type; o.frequency.setValueAtTime(a, t); o.frequency.exponentialRampToValueAtTime(b, t + tid); g.gain.setValueAtTime(st, t); g.gain.exponentialRampToValueAtTime(.001, t + tid); o.connect(g).connect(ak.destination); o.start(t); o.stop(t + tid + .02); }
const LYD = { brev: () => { tone('triangle', 740, 740, .1, .22); tone('triangle', 1110, 1110, .18, .22, .08); }, krasj: () => { tone('square', 190, 50, .3, .2); tone('sine', 120, 40, .4, .4); }, ferdig: () => [392, 523, 659, 784].forEach((f, i) => tone('triangle', f, f, .24, .24, i * .1)), sprett: () => tone('sine', 180, 620, .26, .3), snu: () => tone('sine', 300, 420, .06, .1) };
const visLyd = () => document.querySelectorAll('.lydKn').forEach(k => k.setAttribute('aria-pressed', S.lyd)); document.querySelectorAll('.lydKn').forEach(k => k.onclick = () => { S.lyd = !S.lyd; vekk(); lagre(); visLyd(); });

/* ---------- menyen: frimerkene ---------- */
function stempel(id, t) { const m = medalje(id, t), n = MEDALJE[m][1].toUpperCase(); return `<svg viewBox="0 0 120 120" fill="none" stroke="currentColor" aria-hidden="true"><circle cx="60" cy="60" r="55" stroke-width="4"/><circle cx="60" cy="60" r="38" stroke-width="2.500"/><path id="b${id}${t}" d="M60 60m-43 0a43 43 0 0 1 86 0" stroke="none"/><path d="M15 73h90M15 47h90" stroke="none"/><g fill="currentColor" stroke="none" font-family="Passion One,sans-serif" text-anchor="middle"><text font-size="13" letter-spacing="1"><textPath href="#b${id}${t}" startOffset="50%">FJELLPOSTEN</textPath></text><text x="60" y="66" font-size="27" font-weight="700">${tall(t)}</text><text x="60" y="83" font-size="14">${n}</text></g></svg>`; }
function meny() {
  const levert = q => Baner.filter(b => b.gruppe === q.id && S.rek[b.id]).length, antall = q => Baner.filter(b => b.gruppe === q.id).length, valgt = Baner.Grupper.find(q => q.id === S.gruppe);
  $('grupper').replaceChildren(...Baner.Grupper.map(q => { const k = document.createElement('button'), n = levert(q), a = antall(q); k.dataset.gruppe = q.id; k.setAttribute('aria-pressed', q === valgt); k.innerHTML = `<b>${q.navn}</b><span>${n} av ${a}</span><i style="--del:${n / a}"></i>`; k.onclick = () => { S.gruppe = q.id; lagre(); meny(); $('grupper').querySelector('[aria-pressed=true]').focus({ preventScroll: true }); }; return k; })); $('gruppetekst').textContent = valgt.tekst;
  $('ark').replaceChildren(...Baner.filter(b => b.gruppe === valgt.id).map((b, i) => { const li = document.createElement('li'), k = document.createElement('button'), r = S.rek[b.id]; k.className = 'merke'; k.dataset.bane = b.id; k.innerHTML = `<canvas class="bilde" aria-hidden="true"></canvas><span class="navn"><span>${b.navn}</span><span>${i + 1}</span></span><span class="rek">${r ? 'Din beste: ' + tall(r.t) + ' s' : 'Ikke levert ennå'}</span>` + (r ? `<span class="postst ${MEDALJE[medalje(b.id, r.t)][0]}">${stempel(b.id, r.t)}</span>` : ''); k.onclick = () => start(b.id); li.append(k); T.miniatyr(k.firstChild, bane(b.id), Baner.indexOf(b)); return li; }));
  const n = Object.keys(S.rek).length; $('innledning').textContent = n ? n === Baner.length ? 'All posten er levert! Nå gjelder det bare å gjøre det raskere.' : `Du har levert posten på ${n} av ${Baner.length} ruter.` : 'Hent brevene med mopeden, og lever dem i postkassen. Hold balansen, for hodet tåler ikke bakken.';
}
const SKYGGER = [['ingen', 'Ingen'], ['meg', 'Min egen beste tur'], ['rolig', 'Maskinen, rolig'], ['kvikk', 'Maskinen, kvikk'], ['mester', 'Maskinen, full fart']], TAKT = { rolig: .5, kvikk: .72, mester: 1 };
$('skygge').innerHTML = SKYGGER.map(([v, n]) => `<option value="${v}">${n}</option>`).join(''); $('skygge').value = SKYGGER.some(q => q[0] === S.skygge) ? S.skygge : 'rolig'; $('skygge').onchange = e => { S.skygge = e.target.value; lagre(); };

/* ---------- utfordringer: hele turen ligger i lenken, og tiden regnes ut på nytt hos mottakeren ---------- */
let utf = null; const lagLenke = id => `${location.origin}${location.pathname}#${id}.${VERSJON}.${encodeURIComponent(S.navn.replace(/[.<>]/g, '')) || 'En venn'}.${S.rek[id].tur}.slutt`;
function lesLenke() {
  const d = location.hash.slice(1).split('.'); if (d.length < 4) return; history.replaceState(null, '', location.pathname); const [id, v, navn, tur] = d; let feil = 'Lenken er ikke hel. Be om å få den tilsendt på nytt.', n = 'En venn'; try { n = decodeURIComponent(navn).slice(0, 14) || n; } catch { }
  if (+v !== VERSJON) feil = 'Lenken er laget med en annen utgave av spillet, så turen kan ikke kjøres.'; else if (Baner.some(b => b.id === id)) { const kn = pakkUt(tur), t = kn && kjor(bane(id), kn); if (t && t.ferdig) { utf = { id, navn: n, t: t.tikk }; S.venner[id] = { navn: n, tur, t: t.tikk }; lagre(); } }
  $('lenkefeil').hidden = !!utf; $('lenkefeil').textContent = feil; if (utf) { $('utfordring').hidden = false; $('utfordring').querySelector('b').textContent = `${n} utfordrer deg!`; $('utfordring').querySelector('span').textContent = `Slå ${tall(utf.t)} sekunder på «${Baner.find(b => b.id === id).navn}».`; }
}
$('utfordring').querySelector('button').onclick = () => start(utf.id, true);

/* ---------- kjøringen ---------- */
const cv = $('lerret'), c = cv.getContext('2d'); let W = 0, H = 0, D = 1, g = null, raf = 0;
const mal = () => { D = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight; cv.width = W * D; cv.height = H * D; }; const lagKart = () => { const stor = Math.min(W, H) > 600; g.kart = T.minikart(g.b, g.F, stor ? 250 : Math.min(170, W * .42), stor ? 130 : 74, D); }; addEventListener('resize', () => { if (g) { mal(); lagKart(); tegn(1); } });
const bilde = t => ({ x: t.x, y: t.y, a: Math.atan2(t.s, t.c), hjul: t.hjul.map(h => ({ x: h.x, y: h.y, v: h.v })) });
const vinkel = (a, b, u) => { let d = b - a; if (d > Math.PI) d -= 2 * Math.PI; else if (d < -Math.PI) d += 2 * Math.PI; return a + d * u; };
const mellom = (a, b, u) => ({ x: a.x + (b.x - a.x) * u, y: a.y + (b.y - a.y) * u, a: vinkel(a.a, b.a, u), hjul: a.hjul.map((h, i) => ({ x: h.x + (b.hjul[i].x - h.x) * u, y: h.y + (b.hjul[i].y - h.y) * u, v: h.v + (b.hjul[i].v - h.v) * u })) });
function lagSkygge(id, venn) {
  const f = S.venner[id]; if (venn && f) return { navn: f.navn, kn: pakkUt(f.tur), takt: 1 }; if (S.skygge === 'meg') return S.rek[id] ? { navn: 'Rekorden din', kn: pakkUt(S.rek[id].tur), takt: 1 } : null; return TAKT[S.skygge] ? { navn: 'Maskinen', kn: pakkUt(Turer[id]), takt: TAKT[S.skygge] } : null;
}
function start(id, venn) {
  vekk(); const gr = Baner.find(b => b.id === id).gruppe; if (S.gruppe !== gr) { S.gruppe = gr; lagre(); } const b = bane(id), t = new Tur(b), sk = lagSkygge(id, venn), forste = !g; for (const d of ['slutt', 'pause']) if ($(d).open) $(d).close();
  g = { id, venn: !!venn, b, t, F: T.bygg(b), kn: [], naa: bilde(t), for: bilde(t), rest: 0, sist: 0, i: false, slutt: 0, kx: t.x, ky: t.y, vri: 1, len: 0, biter: [], sopp: new Map(), sk: sk && sk.kn ? { ...sk, t: new Tur(b), i: 0, rest: 0, for: null, naa: null } : null }; if (g.sk) g.sk.for = g.sk.naa = bilde(g.sk.t);
  $('meny').hidden = true; $('spill').hidden = false; document.body.style.overflow = 'hidden'; $('spill').dataset.bane = id; if (forste) { mal(); $('spill').classList.toggle('finger', matchMedia('(pointer:coarse)').matches); } trykket = tast = 0; document.querySelectorAll('#knapper .nede').forEach(k => k.classList.remove('nede'));
  lagKart(); const brevet = '<svg viewBox="0 0 24 17" aria-hidden="true"><rect x="1" y="1" width="22" height="15" fill="#fff" stroke="#14263f" stroke-width="2"/><path d="m1 1 11 9L23 1" fill="none" stroke="#14263f" stroke-width="2"/></svg>'; $('post').innerHTML = b.b.brev.length > 5 ? brevet + '<b></b>' : b.b.brev.map(() => brevet).join(''); $('tid').textContent = '0,00'; visPost(); rop(b.b.navn, b.b.tips); if (!raf) raf = requestAnimationFrame(ramme);
}
function rop(a, u) { $('rop').hidden = !a; $('rop').replaceChildren(a || ''); if (u) { const s = document.createElement('small'); s.textContent = u; $('rop').append(s); } }
function visPost() { const tell = $('post').querySelector('b'); if (tell) tell.textContent = `${g.t.brev.length - g.t.igjen} av ${g.t.brev.length}`; else [...$('post').children].forEach((k, i) => k.classList.toggle('tatt', g.t.brev[i])); $('post').setAttribute('aria-label', g.t.igjen ? `${g.t.igjen} brev igjen` : 'Alle brev hentet, lever i postkassen'); }
function ut() { cancelAnimationFrame(raf); raf = 0; g = null; motorlyd(false); for (const d of ['slutt', 'pause']) if ($(d).open) $(d).close(); $('spill').hidden = true; $('meny').hidden = false; document.body.style.overflow = ''; meny(); }

/* knappene: finger og tastatur legges sammen */
let trykket = 0, tast = 0; const TAST = { ArrowUp: 1, w: 1, W: 1, ArrowDown: 2, s: 2, S: 2, ArrowLeft: 4, a: 4, A: 4, ArrowRight: 8, d: 8, D: 8, ' ': 16 };
const dialogOppe = () => document.querySelector('dialog[open]');
addEventListener('keydown', e => { if (!g || dialogOppe() || e.ctrlKey || e.metaKey) return; const k = TAST[e.key]; if (k) { e.preventDefault(); if (g.t.krasj) { if (!e.repeat && g.slutt > 25) start(g.id, g.venn); return; } if (!e.repeat || k !== 16) tast |= k; vekk(); } else if (e.key === 'r' || e.key === 'R' || e.key === 'Enter' && g.t.krasj) start(g.id, g.venn); else if (e.key === 'Escape' || e.key === 'p') { e.preventDefault(); pause(); } });
addEventListener('keyup', e => { tast &= ~(TAST[e.key] || 0); }); addEventListener('blur', () => { tast = trykket = 0; });
const fingre = new Map(), knapp = (x, y) => { let best = 0, avst = 1.250; for (const k of document.querySelectorAll('#knapper button')) { const r = k.getBoundingClientRect(), d = Math.hypot(x - r.left - r.width / 2, y - r.top - r.height / 2) / (r.width / 2); if (d < avst) { avst = d; best = +k.dataset.k; } } return best; };
const samle = () => { trykket = [...fingre.values()].reduce((a, b) => a | b, 0); document.querySelectorAll('#knapper button').forEach(k => k.classList.toggle('nede', !!(trykket & k.dataset.k))); };
$('spill').addEventListener('pointerdown', e => { if (!g || e.target.closest('#pauseKn')) return; vekk(); if (e.pointerType !== 'mouse') $('spill').classList.add('finger'); if (g.t.krasj) { if (g.slutt > 25) start(g.id, g.venn); return; } fingre.set(e.pointerId, knapp(e.clientX, e.clientY)); samle(); });
$('spill').addEventListener('pointermove', e => { if (fingre.has(e.pointerId)) { const k = knapp(e.clientX, e.clientY), f = fingre.get(e.pointerId); if (k !== f && !(k === 16 && f)) { fingre.set(e.pointerId, k); samle(); } } });
for (const h of ['pointerup', 'pointercancel']) addEventListener(h, e => { if (fingre.delete(e.pointerId)) samle(); }); $('spill').addEventListener('contextmenu', e => e.preventDefault());

function ramme(naa) {
  raf = requestAnimationFrame(ramme); if (!g) return; const dt = Math.min(.1, g.sist ? (naa - g.sist) / 1000 : 0); g.sist = naa; if (dialogOppe()) { motorlyd(false); return; } g.rest += dt; let n = 0; while (g && g.rest >= .01 && n++ < 12) { g.rest -= .01; tikk(); } if (n > 12) g.rest = 0; if (g) tegn(g.rest / .01);
}
function land(b) { for (const q of g.b.naer(b.x, b.y)) { const u = Math.max(0, Math.min(q.l, (b.x - q.x) * q.dx + (b.y - q.y) * q.dy)), dx = b.x - q.x - q.dx * u, dy = b.y - q.y - q.dy * u, d = Math.hypot(dx, dy), r = b.brev ? .22 : .4; if (d >= r || d < 1e-6) continue; const nx = dx / d, ny = dy / d, v = b.vx * nx + b.vy * ny; b.x += nx * (r - d); b.y += ny * (r - d); if (v < 0) { b.vx = (b.vx - 1.400 * v * nx) * .9; b.vy = (b.vy - 1.400 * v * ny) * .9; b.w *= .8; } } } // det som faller av, blir liggende på bakken
function tikk() {
  const t = g.t, k = (tast | trykket) & 31; for (const b of g.biter) { b.x += b.vx * .01; b.y += b.vy * .01; b.vx += .1 * g.t.g[0]; b.vy += .1 * g.t.g[1]; b.a += b.w * .01; b.liv -= .01; if (!b.stov) land(b); } g.biter = g.biter.filter(b => b.liv > 0);
  if (t.krasj || t.ferdig) { g.for = g.naa; g.slutt++; if (t.ferdig && g.slutt === 70) visSlutt(); return; } if (!g.i) { if (!k) return; g.i = true; rop(''); } // klokka går fra første knappetrykk
  g.kn.push(k); const sprett = t.sprett; g.for = g.naa; t.tikkFrem(k); g.naa = bilde(t); g.vri += Math.sign(t.vei - g.vri) * Math.min(.2, Math.abs(t.vei - g.vri)); g.len += (((k & 8 ? 1 : 0) - (k & 4 ? 1 : 0)) * t.vei - g.len) * .15;
  const s = g.sk; if (s) { s.rest += s.takt; while (s.rest >= 1) { s.rest--; if (s.i < s.kn.length) { s.for = s.naa; s.t.tikkFrem(s.kn[s.i++]); s.naa = bilde(s.t); } } }
  if (t.sprett !== sprett) { LYD.sprett(); g.sopp.set(t.sprettet, t.tikk); } if (t.hendt) LYD[t.hendt](); if (t.hendt === 'brev') { visPost(); if (!t.igjen) { rop('Alle brevene er med!', 'Lever dem i postkassen.'); const denne = g; setTimeout(() => { if (g === denne && !t.ferdig && !t.krasj) rop(''); }, 1600); } }
  if (t.krasj) { rop(t.krasj === 'hode' ? 'Au, hodet!' : t.krasj === 'pigg' ? 'Au, torner!' : 'Oi, for langt ned!', $('spill').classList.contains('finger') ? 'Trykk for å prøve igjen.' : 'Trykk Enter for å prøve igjen.'); const [x, y] = t.hode(); g.fall = { x, y: y + .1, vx: t.vx * .6, vy: Math.min(-3, t.vy * .3 - 2), a: Math.atan2(t.s, t.c), w: t.w + 3 * t.vei, liv: 9 }; g.biter.push(g.fall); t.brev.forEach((h, i) => { if (h) g.biter.push({ brev: 1, x, y, vx: t.vx * .4 + (i - 1) * 2.200, vy: -4 - i, a: i, w: 4 - i * 3, liv: 9 }); }); if (navigator.vibrate) try { navigator.vibrate(60); } catch { } }
  const h = t.hjul[t.vei > 0 ? 0 : 1]; if (k & 1 && h.bakke && t.g[1] && Math.abs(h.w * Motor.R - h.vx * t.g[1]) > 1.500 && t.tikk % 4 === 0) g.biter.push({ stov: h.bakke, x: h.x, y: h.y + .35 * t.g[1], vx: -t.vei * (1 + t.tikk % 3), vy: (-1.500 - t.tikk % 5 * .3) * t.g[1], a: 0, w: 0, liv: .35 });
}
const morkt = () => { const t = document.documentElement.dataset.tema; return t ? t === 'mork' : matchMedia('(prefers-color-scheme:dark)').matches; };
function tegn(u) {
  const t = g.t, b = g.b.b, P = morkt() ? T.NATT : T.DAG, s = Math.sqrt(W * H) / 19.5, p = mellom(g.for, g.naa, u), tid = t.tikk / 100, fing = $('spill').classList.contains('finger'); p.len = g.len;
  const rolig = matchMedia('(prefers-reduced-motion:reduce)').matches, mx = p.x + (rolig ? 0 : Math.max(-3.500, Math.min(3.500, t.vx * .32))), my = p.y - .4; g.kx += (mx - g.kx) * .09; g.ky += (my - g.ky) * .12; const v = 4.200, hh = H / s * .36; if (p.y - g.ky > hh) g.ky = p.y - hh; else if (g.ky - p.y > hh) g.ky = p.y + hh; if (Math.abs(p.x - g.kx) > W / s * .42) g.kx = p.x - Math.sign(p.x - g.kx) * W / s * .42;
  c.setTransform(D, 0, 0, D, 0, 0); T.fjell(c, W, H, P, Baner.indexOf(b) % 12, g.kx, g.ky, s); c.translate(W / 2, H * (fing && H > W ? .44 : fing ? .42 : .56)); c.scale(s, s); c.translate(-g.kx, -g.ky);
  for (const z of b.vind || []) T.vind(c, z, P, performance.now() / 1000 % 1000); for (const q of b.sopp || []) { const d = t.tikk - (g.sopp.get(q) ?? -999); T.sopp(c, q[0], q[1], d < 30 ? Math.sin(d / 30 * Math.PI) : 0); } T.kasse(c, b.maal[0], b.maal[1], !t.igjen); T.terreng(c, g.F, P); for (const q of b.pigg || []) T.torn(c, q[0], q[1]);
  b.brev.forEach((q, i) => { if (!t.brev[i]) T.brev(c, q[0], q[1] + (rolig ? 0 : Math.sin(performance.now() / 400 + i) * .08), 1, q[2]); });
  if (g.sk) { const q = mellom(g.sk.for, g.sk.naa, 1); T.moped(c, q, g.sk.t.vei, T.ens(P.skygge)); }
  T.moped(c, p, g.vri, T.FIGUR, !!t.krasj); for (const q of g.biter) { if (q === g.fall) T.falt(c, q.x, q.y, q.a, T.FIGUR); else if (q.brev) { c.save(); c.translate(q.x, q.y); c.rotate(q.a); T.brev(c, 0, 0, .7); c.restore(); } else { c.globalAlpha = q.liv * 2; c.fillStyle = q.stov === 2 ? P.is : '#b7a58a'; c.beginPath(); c.arc(q.x, q.y, .1 + (.35 - q.liv) * .4, 0, 7); c.fill(); c.globalAlpha = 1; } }
  c.setTransform(D, 0, 0, D, 0, 0); if (!t.krasj && !t.ferdig) { const vei = b.spor && b.spor.find(v => v[2] >= 0 && !t.brev[v[2]]), q = vei ? b.brev[vei[2]] : t.igjen ? b.brev.filter((_, i) => !t.brev[i]).sort((a, z) => Math.hypot(a[0] - p.x, a[1] - p.y) - Math.hypot(z[0] - p.x, z[1] - p.y))[0] : b.maal, sx = W / 2 + (q[0] - g.kx) * s, sy = H * (fing && H > W ? .44 : fing ? .42 : .56) + (q[1] - g.ky) * s; if (sx < 0 || sx > W || sy < 0 || sy > H) { const px = Math.max(30, Math.min(W - 30, sx)), py = Math.max(px < g.kart.w + 50 ? g.kart.h + 104 : 96, Math.min(H * (fing ? .74 : 1) - 34, sy)); c.save(); c.translate(px, py); c.fillStyle = '#fff'; c.beginPath(); c.arc(0, 0, 21, 0, 7); c.fill(); c.rotate(Math.atan2(sy - py, sx - px)); c.fillStyle = '#c8231c'; c.beginPath(); c.moveTo(-6, -10); c.lineTo(11, 0); c.lineTo(-6, 10); c.fill(); c.restore(); } } // pil mot neste brev langs veien når det er utenfor skjermen
  kartet(b, p);
  $('tid').textContent = tall(t.tikk); const h = t.hjul[t.vei > 0 ? 0 : 1]; motorlyd(g.i && !t.krasj && !t.ferdig, h.w, (tast | trykket) & 1);
}

function kartet(b, p) { // minikartet under pauseknappen: brevene som er igjen, postkassen og mopeden
  const k = g.kart, r = $('pauseKn').getBoundingClientRect(), prikk = (x, y, st, f) => { [x, y] = k.sted(x, y); c.fillStyle = f; c.beginPath(); c.arc(x, y, st, 0, 7); c.fill(); }; c.save(); c.translate(r.left, r.bottom + 8); c.drawImage(k.cv, 0, 0, k.w, k.h); c.strokeStyle = '#14263f'; c.lineWidth = 2; c.strokeRect(0, 0, k.w, k.h);
  const [mx, my] = k.sted(b.maal[0], b.maal[1]); c.fillStyle = g.t.igjen ? '#fff' : '#c8231c'; c.strokeStyle = '#c8231c'; c.fillRect(mx - 3, my - 3, 6, 6); c.strokeRect(mx - 3, my - 3, 6, 6); b.brev.forEach((q, i) => { if (!g.t.brev[i]) prikk(q[0], q[1], b.brev.length > 9 ? 2.2 : 3.2, '#14263f'); }); prikk(p.x, p.y, 5, '#fff'); prikk(p.x, p.y, 3.8, '#078a85'); c.restore();
}

/* ---------- pause og slutt ---------- */
function pause() { if (!g || g.t.ferdig || dialogOppe()) return; tast = 0; fingre.clear(); samle(); motorlyd(false); $('pausetips').textContent = g.b.b.tips; $('pause').showModal(); }
$('pauseKn').onclick = pause; $('videreKn').onclick = () => $('pause').close(); $('omKn').onclick = $('igjenKn').onclick = () => start(g.id, g.venn); $('utKn').onclick = $('banerKn').onclick = ut; document.addEventListener('visibilitychange', () => { if (document.hidden && g && g.i && !g.t.krasj) pause(); });
$('slutt').addEventListener('cancel', e => { e.preventDefault(); ut(); });
function visSlutt() {
  const id = g.id, t = g.t.tikk, for_ = S.rek[id], ny = !for_ || t < for_.t, m = medalje(id, t); if (ny) { S.rek[id] = { t, tur: pakk(g.kn) }; lagre(); } motorlyd(false); if (window.KONTO) KONTO.resultat('fjellposten', `Fjellposten, ${g.b.b.navn}: ${tall(t)} s${ny ? ' (rekord)' : ''}`, { bane: id, hundredeler: t });
  const f = S.venner[id], mot = g.venn && f; $('sl').textContent = mot ? t < f.t ? `Du slo ${f.navn}!` : t === f.t ? 'Helt likt!' : `${f.navn} var raskere` : ny && for_ ? 'Ny rekord!' : 'Posten er levert!'; $('stempel').className = MEDALJE[m][0]; $('stempel').innerHTML = stempel(id, t);
  const d = []; if (mot) d.push(`${f.navn} brukte ${tall(f.t)} s.`); if (for_) d.push(ny ? `${tall(for_.t - t)} s raskere enn før.` : `Rekorden din er ${tall(for_.t)} s.`); if (m) d.push(`${MEDALJE[m - 1][1]} får du på ${tall(grense(id, m - 1), 1)} s.`); $('sluttekst').textContent = d.join(' ') || 'Raskere enn dette blir du nesten ikke.';
  $('nesteKn').hidden = Baner[Baner.length - 1].id === id; $('navn').value = S.navn; $('delKn').textContent = 'Del lenken'; $('slutt').showModal(); $('slutt').scrollTop = 0; ($('nesteKn').hidden ? $('igjenKn') : $('nesteKn')).focus();
}
$('nesteKn').onclick = () => start(Baner[Baner.findIndex(b => b.id === g.id) + 1].id);
$('delfelt').onsubmit = async e => {
  e.preventDefault(); S.navn = $('navn').value.trim().slice(0, 14); lagre(); const url = lagLenke(g.id), text = `Klarer du å slå ${tall(S.rek[g.id].t)} sekunder på «${g.b.b.navn}» i Fjellposten?`; let sv = 'Kopiert';
  if (navigator.share && matchMedia('(pointer:coarse)').matches) { try { await navigator.share({ title: 'Fjellposten', text, url }); return; } catch (f) { if (f.name === 'AbortError') return; } } try { await navigator.clipboard.writeText(text + ' ' + url); } catch { sv = 'Fikk ikke kopiert'; } $('delKn').textContent = sv; setTimeout(() => $('delKn').textContent = 'Del lenken', 2200);
};
$('hjelpKn').onclick = () => $('hjelp').showModal(); for (const d of ['hjelp', 'pause']) $(d).addEventListener('click', e => { if (e.target === $(d)) $(d).close(); });

/* ---------- start ---------- */
visLyd(); if (!laast) { for (const [id, r] of Object.entries(S.rek)) if (!Baner.some(b => b.id === id) || !(r && r.t > 0)) delete S.rek[id]; lesLenke(); } meny();
if (document.fonts) document.fonts.ready.then(() => { if (g) tegn(1); }); addEventListener('hashchange', () => { if (!g && !laast) { utf = null; lesLenke(); } });
}
