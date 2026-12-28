// Fjellposten: banene, i seks grupper fra lett til vanskelig. Mål i meter, y peker nedover. Alle er laget til dette spillet.
// En ferdig bane: jord er bakken fra venstre til høyre (den lukkes nedover av motor.js), hul er lukkede rom inne i fjellet, stein er lukkede former i
// lufta, brev [x, y, tyngde] er det som skal hentes («opp», «ned», «venstre» og «hoyre» snur tyngden), maal er postkassen, pigg er tornebusker,
// sopp [x, y, sprett, dytt], is og vind er firkanter [x0, y0, x1, y1(, ax, ay)]. spor er veien for lag/bot.js. Endres en bane, må lag/bot.js kjøres på nytt.
//
// De fleste skrives som en kjørerute (vei) av ord, der tallene er bredde og høyde:
// f flatt · o opp og n ned (mykt) · O opp og N ned (rett) · h haug · d dump · k hopp som krummer opp · K landing som krummer ned · s trinn opp · t trinn ned
// g gjel (bredde, dybde, hvor mye lavere den andre siden er) · G samme med torner · b brev (høyde, tyngde) · p torn · P torn i taket · T tak (høyde, tykkelse), T0 slutt
// q torn i lufta (høyde) · S hylle i lufta (fram, opp, bredde, tykkelse) · B brev på hylla · i is på og av · m sopp (sprett, dytt) · v vind over neste gjel (ax, ay) · M postkassen her
(function (rot) {
'use strict';
const V = 'M-7 -22 L-6 -20 L-6 0 ', H = (x, y) => ` L${x} ${y} L${x} ${y - 20} l1 -2`; // veggen til venstre og til høyre
const r2 = v => +v.toFixed(2);
function vei(id, navn, tips, rute, mer = {}) {
  let x = 0, y = 0, tak = null, is = null, vind = null, hylle = null; const J = [mer.venstre || `M-7 -24 L-6 -22 L-6 0`, 'L0 0'], o = { id, navn, tips, start: [0, 0, 1], maal: null, brev: [], pigg: [], sopp: [], is: [], stein: [], vind: [] };
  const til = (dx, dy, c) => { const k = h => c ? `C${c.map(([a, b]) => `${r2(x + dx * a)} ${r2(y + dy * b - h)}`).join(' ')} ${r2(x + dx)} ${r2(y + dy - h)}` : `L${r2(x + dx)} ${r2(y + dy - h)}`; J.push(k(0)); if (tak) tak.sti.push(k(tak.h)); x += dx; y += dy; };
  const MYK = [[.5, 0], [.5, 1]];
  for (const ord of rute.trim().split(/\s+/)) {
    const k = ord[0], a = ord.slice(1).split(',').map(v => isNaN(+v) || v === '' ? v : +v), [p, q, r, s] = a;
    if (k === 'f') til(p, 0); else if (k === 'o') til(p, -q, MYK); else if (k === 'n') til(p, q, MYK); else if (k === 'O') til(p, -q); else if (k === 'N') til(p, q);
    else if (k === 'h' || k === 'd') { const u = k === 'h' ? -q : q; til(p / 2, u, MYK); til(p / 2, -u, MYK); }
    else if (k === 'k') til(p, -q, [[.5, 0], [.85, .55]]); else if (k === 'K') til(p, q, [[.15, .45], [.5, 1]]); else if (k === 's') til(0, -p); else if (k === 't') til(0, p);
    else if (k === 'g' || k === 'G') { if (vind) { o.vind.push([r2(x), r2(y - 26), r2(x + p), r2(y + q), ...vind]); vind = null; } if (k === 'G') for (let u = 1; u < p - .5; u += 2) o.pigg.push([r2(x + u), r2(y + q - .3)]); const T = tak; tak = null; til(0, q); til(p, 0); til(0, (r || 0) - q); tak = T; if (T) T.sti.push(`L${r2(x)} ${r2(y - T.h)}`); }
    else if (k === 'b') o.brev.push([r2(x), r2(y - (p === '' ? 1.1 : p)), ...(q ? [q] : [])]); else if (k === 'p') o.pigg.push([r2(x), r2(y - .25)]); else if (k === 'q') o.pigg.push([r2(x), r2(y - p)]); else if (k === 'P') o.pigg.push([r2(x), r2(y - tak.h + .3)]);
    else if (k === 'T') { if (tak) { const { sti, x0, y0, h, t } = tak; o.stein.push(`M${r2(x0)} ${r2(y0 - h - t)} L${r2(x0)} ${r2(y0 - h)} ${sti.join(' ')} L${r2(x)} ${r2(y - h - t)}`); tak = null; } if (p) tak = { h: p, t: q || 12, x0: x, y0: y, sti: [] }; }
    else if (k === 'S') { const X = x + p, Y = y - q, w = r, t = s || .8; hylle = [X + w / 2, Y]; o.stein.push(`M${r2(X)} ${r2(Y)} L${r2(X + w)} ${r2(Y)} L${r2(X + w - .4)} ${r2(Y + t)} L${r2(X + .4)} ${r2(Y + t)}`); } else if (k === 'B') o.brev.push([r2(hylle[0] + (p || 0)), r2(hylle[1] - 1.1)]);
    else if (k === 'i') { if (is) { o.is.push([r2(is[0]), r2(is[1] - 9), r2(x), r2(is[1] + 9)]); is = null; } else is = [x, y]; } else if (k === 'm') o.sopp.push([r2(x), r2(y), p || 11, ...(q ? [q] : [])]); else if (k === 'v') vind = [p, q];
    else if (k === 'M') o.maal = [r2(x), r2(y - 1)]; else throw Error(`${id}: ukjent ${ord}`);
  }
  til(5, 0); if (!o.maal) o.maal = [r2(x), r2(y - 1)]; til(6, 0); o.jord = J.join(' ') + H(r2(x), r2(y)); { const bunn = Math.max(...flat(o.jord).map(v => v[1])); if (bunn > 12) o.bunn = r2(bunn + 14); } for (const f of ['pigg', 'sopp', 'is', 'stein', 'vind']) if (!o[f].length) delete o[f];
  const { venstre, brev, stein, ...resten } = mer; if (brev) o.brev.push(...brev); if (stein) o.stein = [...(o.stein || []), ...stein]; return Object.assign(o, resten);
}
// Et rør gjennom fjellet: midtlinja, og bredden der den er. Brev, torner og postkassen settes ut etter hvor langt inn i røret de står, og hvor langt fra midten.
const flat = (typeof module !== 'undefined' && module.exports ? require('./motor.js') : rot.Motor).flat;
function ror(id, navn, tips, sti, bredde, ting, mer = {}) {
  const p = flat(sti), l = [0]; for (let i = 1; i < p.length; i++) l.push(l[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); const L = l[l.length - 1], B = typeof bredde === 'number' ? () => bredde : s => { let i = 1; while (i < bredde.length - 1 && bredde[i][0] < s) i++; const [a, u] = bredde[i - 1], [b, v] = bredde[i]; return u + (v - u) * Math.max(0, Math.min(1, (s - a) / (b - a))); };
  const paa = (s, av = 0) => { if (s < 0) s += L; let i = 1; while (i < p.length - 1 && l[i] < s) i++; const u = (s - l[i - 1]) / (l[i] - l[i - 1]), dx = (p[i][0] - p[i - 1][0]) / (l[i] - l[i - 1]), dy = (p[i][1] - p[i - 1][1]) / (l[i] - l[i - 1]); return [r2(p[i - 1][0] + dx * u * (l[i] - l[i - 1]) - dy * av), r2(p[i - 1][1] + dy * u * (l[i] - l[i - 1]) + dx * av)]; };
  const S = [...new Set([...l, ...(typeof bredde === 'number' ? [] : bredde.map(b => b[0]))])].filter(s => s <= L).sort((a, b) => a - b), side = t => S.map(s => { const h = B(s) / 2, a = paa(Math.max(0, s - .02)), b = paa(Math.min(L, s + .02)), d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; let c = paa(s), n; if (d < .025) n = null; else n = [-(b[1] - a[1]) / d, (b[0] - a[0]) / d]; if (!n) { const e = paa(Math.max(0, s - .3)), f = paa(Math.min(L, s + .3)), g = Math.hypot(f[0] - e[0], f[1] - e[1]); n = [-(f[1] - e[1]) / g, (f[0] - e[0]) / g]; } return [r2(c[0] + n[0] * h * t), r2(c[1] + n[1] * h * t)]; });
  const rens = q => { const ut = [q[0]]; for (let i = 1; i < q.length; i++) { const a = paa(Math.max(0, S[i] - .05)), b = paa(Math.min(L, S[i] + .05)), u = ut[ut.length - 1]; if ((q[i][0] - u[0]) * (b[0] - a[0]) + (q[i][1] - u[1]) * (b[1] - a[1]) > .006) ut.push(q[i]); } return ut; }; // i trange svinger bretter innsiden seg, og de punktene tas bort
  const omriss = [...rens(side(1)), ...rens(side(-1)).reverse()], start = paa(ting.start || 2.5), snu = ting.vei || 1, siste = paa(ting.maal || -2.5), hoyde = s => B(s < 0 ? s + L : s) / 2;
  const o = { id, navn, tips, start: [start[0], r2(start[1] + hoyde(ting.start || 2.5)), snu], maal: ting.maalpkt || [siste[0], r2(siste[1] + hoyde(ting.maal || -2.5) - 1)], brev: ting.brev.map(([s, av, g]) => [...paa(s, av || 0), ...(g ? [g] : [])]), hul: ['M' + omriss.map(q => q.join(' ')).join(' L')], spor: [] };
  if (ting.pigg) o.pigg = ting.pigg.map(([s, av]) => paa(s, av < 0 ? av - 0 : av)); if (ting.is) o.is = ting.is; const T = ting.brev.map(([s], i) => [s < 0 ? s + L : s, i]); for (let s = 8; s < L - 3; s += 4) if (!T.some(t => Math.abs(t[0] - s) < 2)) T.push([s]); o.spor = T.sort((a, b) => a[0] - b[0]).map(([s, i]) => i === undefined ? paa(s) : [...o.brev[i].slice(0, 2), i]); return Object.assign(o, mer);
}
const bue = (cx, cy, r, a, b, n = 20) => Array.from({ length: n + 1 }, (_, i) => { const v = (a + (b - a) * i / n) * Math.PI / 180; return `L${r2(cx + r * Math.cos(v))} ${r2(cy - r * Math.sin(v))}`; }).join(' '); // 0 er høyre, 90 er opp

// En gruve: etasjer over hverandre, der annenhver går mot høyre og venstre. Hver etasje er en kjørerute som i vei, og speilvendes når den går mot venstre. Man faller ned i
// enden av etasjen, eller løftes opp av vind når opp er satt. rom er høyden under taket, gap er bredden på hullet. Høyst 3 meter dype gjel, ellers blir gulvet tykt.
function gruve(id, navn, tips, ruter, { opp = false, rom = opp ? 8 : 6.5, gap = 11, ...mer } = {}) {
  const e = ruter.map((r, i) => { const o = vei(id, '', '', i && !opp ? `f${gap} ${r}` : r), p = flat(o.jord).slice(3, -2); p.splice(-2); const [L, slutt] = p[p.length - 1], y = p.map(q => q[1]); return { o, p, L, slutt, min: Math.min(...y), maks: Math.max(...y) + .8, foran: i && opp ? gap : 0, bak: i < ruter.length - 1 || opp ? gap : 0 }; });
  const W = Math.max(...e.map(q => q.foran + q.L + q.bak + (q === e[e.length - 1] ? 6 : 0))), n = e.length, ut = { id, navn, tips, start: [3, 0, 1], brev: [], stein: [], pigg: [], sopp: [], is: [], vind: [], spor: [] }, SNU = { venstre: 'hoyre', hoyre: 'venstre' }; let gulv;
  e.forEach((q, i) => { q.Y = i ? opp ? e[i - 1].Y + e[i - 1].min - rom - q.maks : e[i - 1].Y + e[i - 1].maks + rom - q.min : 0; });
  e.forEach((q, i) => {
    const h = i % 2 === 0, X = x => r2(h ? x + q.foran : W - x - q.foran), Y = y => r2(y + q.Y), rekt = r => [Math.min(X(r[0]), X(r[2])), Y(r[1]), Math.max(X(r[0]), X(r[2])), Y(r[3])], siste = i === n - 1, ende = siste || opp ? W - q.foran : W - gap, k = ut.brev.length;
    const topp = [...q.p, [ende, q.slutt], [ende, q.maks], [0, q.maks]].map(v => [X(v[0]), Y(v[1])]); if (i === (opp ? 0 : n - 1)) gulv = topp.slice(0, -2); else ut.stein.push('M' + topp.map(v => v.join(' ')).join(' L')); for (const s of q.o.stein || []) ut.stein.push('M' + flat(s).map(v => `${X(v[0])} ${Y(v[1])}`).join(' L'));
    for (const b of q.o.brev) { ut.brev.push([X(b[0]), Y(b[1]), ...(b[2] ? [h ? b[2] : SNU[b[2]] || b[2]] : [])]); ut.spor.push([X(b[0]), Y(b[1]), ut.brev.length - 1]); }
    for (const b of q.o.pigg || []) ut.pigg.push([X(b[0]), Y(b[1])]); for (const b of q.o.sopp || []) ut.sopp.push([X(b[0]), Y(b[1]), b[2], ...(b[3] ? [h ? b[3] : -b[3]] : [])]); for (const b of q.o.is || []) ut.is.push([...rekt([b[0], q.min - 1, b[2], q.maks - .3])]); for (const b of q.o.vind || []) ut.vind.push([...rekt([b[0], Math.max(b[1], q.min - rom), b[2], b[3]]), h ? b[4] : -b[4], b[5]]);
    if (siste) ut.maal = [X(q.L + 2), Y(q.slutt - 1)];
    else if (opp) { const v = e[i + 1], a = v.Y - 1.5, m = X(ende - gap / 2), r = [m - gap / 2, m + gap / 2].map(r2); ut.vind.push([r[0], r2(a), r[1], Y(q.slutt), 0, -14.5], [r[0], r2(v.Y - rom), r[1], r2(a), h ? -8 : 8, 0]); ut.spor.push([m, r2(v.Y - 1.8), undefined, gap, 'over']); }
    else ut.spor.push([X(ende + gap / 2), Y(q.slutt + 2), undefined, gap / 2]);
  });
  const s = e[n - 1], t = r2(opp ? s.Y + s.min - rom - 3 : e[0].min - rom); if (gulv[0][0] < gulv[1][0] || gulv[0][0] === 0) gulv.reverse(); ut.hul = [`M0 ${t} L${W} ${t} L${gulv.map(v => v.join(' ')).join(' L')}`]; // det nederste gulvet er selve hulen
  for (const f of ['pigg', 'sopp', 'is', 'vind']) if (!ut[f].length) delete ut[f]; return Object.assign(ut, mer);
}
// Et langt rør, skrevet som en rute: f fram · v og h sving mot venstre og høyre (grader, radius) · V og H kvart sving der et brev med pil dreier tyngden, så samme side er gulv hele veien
// b brev · x brev som snur tyngden tvers over røret · p torn på gulvet · P torn på andre siden · w ny bredde
function orm(id, navn, tips, rute, bredde = 4.6, mer = {}) {
  let x = 0, y = 0, a = 0, l = 0, g = [0, 1], w = bredde; const sti = ['M0 0'], brev = [], pigg = [], br = [[0, w]], navnG = v => v[1] > .5 ? 'ned' : v[1] < -.5 ? 'opp' : v[0] < 0 ? 'venstre' : 'hoyre';
  const N = () => [Math.sin(a), Math.cos(a)], side = () => { const n = N(), d = n[0] * g[0] + n[1] * g[1]; return d > .3 ? 1 : d < -.3 ? -1 : 0; }, av = (s = side()) => s * (w / 2 - 1.1), fram = d => { x += Math.cos(a) * d; y -= Math.sin(a) * d; l += d; sti.push(`L${r2(x)} ${r2(y)}`); };
  const sving = (gr, R, midt) => { const n = Math.ceil(Math.abs(gr) / 9), d = gr / n * Math.PI / 180; for (let i = 0; i < n; i++) { if (midt && i === n >> 1) midt(); a += d / 2; fram(2 * R * Math.sin(Math.abs(d) / 2)); a += d / 2; } };
  for (const ord of rute.trim().split(/\s+/)) {
    const k = ord[0], [p, q] = ord.slice(1).split(',').map(Number);
    if (k === 'f') fram(p); else if (k === 'v') sving(p, q); else if (k === 'h') sving(-p, q); else if (k === 'b') brev.push([l, av()]); else if (k === 'w') { br.push([l, w], [l + 3, p]); w = p; }
    else if (k === 'p') pigg.push([l, side() * (w / 2 - .3)]); else if (k === 'P') pigg.push([l, -side() * (w / 2 - .3)]); else if (k === 'x') { brev.push([l, av(), navnG([-g[0], -g[1]])]); g = [-g[0], -g[1]]; }
    else if (k === 'V' || k === 'H') { const s = side() || 1, gr = k === 'V' ? 90 : -90, hul = s > 0 === gr > 0, etter = () => { const u = a; a = Math.round((u + gr * Math.PI / 180) / (Math.PI / 2)) * Math.PI / 2; const n = N(); a = u; return n.map(v => Math.round(v * s)); }; const ny = etter(), sett = () => { brev.push([l, av(s), navnG(ny)]); g = ny; }; if (hul) { sett(); sving(gr, p || 8); } else sving(gr, p || 8, sett); }
    else throw Error(`${id}: ukjent ${ord}`);
  }
  const s = side(), n = N(), h = w / 2 - 1, slutt = [r2(x - Math.cos(a) * 2.5 + n[0] * s * h), r2(y + Math.sin(a) * 2.5 + n[1] * s * h)]; return ror(id, navn, tips, sti.join(' '), br.length > 1 ? [...br, [l, w]] : bredde, { brev, pigg: pigg.length ? pigg : undefined, maalpkt: slutt }, mer);
}
