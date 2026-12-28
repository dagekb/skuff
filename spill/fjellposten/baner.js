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
const Baner = [];
const gruppe = (id, navn, tekst, liste) => { for (const b of liste) { b.gruppe = id; Baner.push(b); } return { id, navn, tekst }; };
const Grupper = [
gruppe('ny', 'Nybegynner', 'Rolige turer der du blir kjent med gass, brems og balanse.', [
  { id: 'morgen', navn: 'Morgenrunden', tips: 'Gi gass, og slipp litt før toppene.', start: [0, 0, 1], maal: [84, -1], brev: [[17, -2.9], [38, .4], [62, -3.3]],
    jord: V + 'L8 0 C12 0 13 -2 17 -2 C21 -2 23 1.4 28 1.4 L42 1.4 C48 1.4 52 -2.4 58 -2.4 L66 -2.4 C71 -2.4 73 0 78 0' + H(90, 0) },
  vei('smaabolger', 'Småbølger', 'Hold gassen jevn over bølgene.', 'f8 h10,.8 h10,1 f2 b f4 h11,1.2 f3 b h12,1.4 f5 b'),
  vei('sletta', 'Den lange sletta', 'Her kan du bare kjøre på.', 'f8 n14,3 b f6 o10,1.5 b n14,3 f6 b'),
  vei('steg', 'Fire avsatser', 'Slipp gassen litt når nesa løfter seg.', 'f8 o7,1.6 f3 b f4 o7,1.6 f3 b f4 o7,1.6 f3 b f4 o7,1.6'),
  vei('bolla', 'Suppebollen', 'Ned i bollen og opp igjen.', 'f8 n9,4 f3 b f3 o10,3.5 f3 b f2 n8,3 f3 b f1 o9,3'),
  vei('planker', 'Plankebrua', 'Sprekkene er små. Hold farten, så merker du dem nesten ikke.', 'f10 g.5,1 f5 g.5,1 f4 b f2 g.55,1 f5 g.55,1 f4 b f2 h11,1.4 f2 g.6,1 f4 b f3'),
  { id: 'glemt', navn: 'Glemte noe hjemme', tips: 'Snu med snuknappen. Postkassen står der du startet.', start: [0, 0, 1], maal: [-3, -1], brev: [[16, -3], [33, 1.8], [50, -2.9]],
    jord: V + 'L8 0 C12 0 13 -2 16 -2 C20 -2 22 2.8 27 2.8 L38 2.8 C44 2.8 45 -2 50 -2' + H(56, -2) },
  vei('port', 'Fjellporten', 'Det er god plass under taket.', 'f8 T4.4,3 o8,1.5 f4 b f4 n8,1.5 f3 b T0 f5 h9,2 b f2 T4.4,3 f8 T0'),
  vei('trinn', 'Ned trappa', 'Et lite dytt bakover før hvert trinn, så lander du på begge hjul.', 'f8 t.8 f7 b t.9 f7 t1 f7 b t1 f8 b o8,2 f3 t1.200 f8 b'),
  vei('hatten', 'Første sopp', 'Soppen kaster deg opp. Hold mopeden vannrett.', 'f12 m9 f1.500 b3.500 f4.500 s1.500 f20 b f3 n8,1.500 f3 b'),
  vei('oppover', 'Oppover og oppover', 'Len deg framover i bakkene.', 'f8 o12,3 f3 b o12,3.5 f3 b o12,3 f3 b o10,2.5'),
  vei('nedover', 'Nedover og nedover', 'Bremsen er god å ha her.', 'f6 n12,3.5 b f4 n12,4 f3 b f4 n12,4 f5 b h8,1.2'),
  vei('midten', 'Midt imellom', 'Ett brev på hver side av postkassen. Du må snu.', 'f5 M f10 o8,2 f4 b', { venstre: 'M-31 -24 L-30 -22 L-30 -2 L-26 -2 C-20 -2 -20 0 -14 0', brev: [[-27, -3.1]] }),
  vei('glatt', 'Første is', 'På isen virker verken gass eller brems. Ta fart først.', 'f12 b i f10 i f5 o8,1.5 b f4 i n9,1.5 f6 i b f5'),
  vei('telt', 'Teltplassen', 'Teltene er spisse på toppen. Ta det med ro.', 'f9 O4,1 N4,1 b f5 O4,1.2 N4,1.2 f5 b O5,1.5 N5,1.5 f4 b'),
  vei('svai', 'Myra', 'Ned i hver dump, og gass på vei opp.', 'f7 d7,1.2 d7,1.4 b d7,1.6 f3 d9,2 b f3 d8,1.8 b'),
  { id: 'kneika', navn: 'Kneika', tips: 'Len deg framover i bratta, ellers steiler mopeden.', start: [0, 0, 1], maal: [76, -9], brev: [[22, -5], [40, -9.6], [57, -4.6]],
    jord: V + 'L10 0 C16 0 18 -4 22 -4 L28 -4 C33 -4 35 -8.6 40 -8.6 C45 -8.6 46 -3.6 52 -3.6 L60 -3.6 C66 -3.6 66 -8 72 -8' + H(82, -8) },
  vei('sprett', 'Et lite hopp', 'Prøv å lande på begge hjul samtidig.', 'f14 k3,.8 K5,.8 f8 b f6 k4,1.1 K6,1.1 f7 b f4'),
]),
gruppe('lett', 'Lett', 'De første hoppene, tunnelene og tornene.', [
  vei('dobbel', 'To gode hopp', 'Mer fart gir lengre hopp.', 'f16 k4,1.3 G4,3 K6,1.3 f8 b f5 k4,1.5 G5,3 K6,1.5 f5 b f3'),
  { id: 'gruva', navn: 'Gruva', tips: 'Lavt under taket. En steiling ender i hjelmen.', start: [0, 0, 1], maal: [80, 5], brev: [[20, 3], [42, 5], [60, 2.6]],
    jord: V + 'L8 0 C12 0 14 4 18 4 L26 4 C31 4 33 6 38 6 L46 6 C52 6 54 3.600 58 3.600 L62 3.600 C68 3.600 69 6 73 6' + H(86, 6), stein: ['M11 -18 L10 -4 C14 -3 15 .8 19 .8 L26 .8 C31 .8 33 2.6 38 2.6 L46 2.6 C51 2.6 53 .2 58 .2 L62 .2 C68 .2 69 2.200 73 2.200 L76 -18'], pigg: [[23, 1], [42, 2.8], [60, .4]] },
  vei('kamelen', 'Kamelryggen', 'Gass opp, slipp på toppen.', 'f8 h12,2 h12,2.4 f2 b h13,2.8 f4 b h13,3 f3 b'),
  vei('gjelet', 'Over gjelet', 'Ta sats, og len deg så du lander rett.', 'f14 k4,1.2 G4,4 K6,1.2 f6 b f6 k4,1.3 G5,4,-.3 K6,1.6 f4 b'),
  vei('taket', 'Pass hodet', 'Taket følger veien. Unngå å steile.', 'f8 T3.2 n8,2 f3 b h10,1.5 f3 o9,2.5 b f3 d10,1.5 T0 f4 b'),
  vei('sopprekka', 'Tre på rad', 'Sikt på neste sopp mens du er i lufta.', 'f12 m9 f1.500 b3.500 f14 m10 f1.500 b4.500 f14 m9 f1.500 b3.500 f10'),
  vei('hyllebrev', 'Brevet på hylla', 'Hopp opp på hylla. Er farten for liten, møter du kanten.', 'f14 k4,1.5 t1.5 S2.5,1.8,9 B f16 b f10 k4,1.500 t1.500 S2.500,2,10 B f17 b'),
  vei('drops', 'Store trinn', 'Hold nesa litt oppe når du kjører utfor.', 'f8 t2 f9 b t2.5 f9 b o9,3 f4 t3 f10 b o8,2 b'),
  { id: 'blaais', navn: 'Blåisen', tips: 'På isen får du nesten ikke feste. Ta fart før du kommer dit.', start: [0, 0, 1], maal: [88, -4.500], brev: [[24, -1], [46, -3.4], [70, -.4]],
    jord: V + 'L14 0 L34 0 C39 0 41 -2.400 46 -2.400 C51 -2.400 53 .6 60 .6 L74 .6 C78 .6 79 -3.500 84 -3.500' + H(94, -3.5), is: [[14, -1, 42, 1], [54, -1, 74, 2]] },
  vei('torneveien', 'Tornehekken', 'Rampene kaster deg over tornene, hvis du har litt fart.', 'f14 k3,1 t1 f1.3 p f4 b f10 k3,1 t1 f1.3 p f1 p f6 b f9 k3,1.200 t1.200 f1.300 p f1.500 p f6 b f4'),
  vei('kjeller', 'Kjellertrappa', 'Bratt ned, og fart nok til å komme opp.', 'f8 K8,5 f6 b o9,5 f5 b K8,5 f6 b o9,4.5'),
  vei('vindhaug', 'Medvind', 'Vinden bærer deg over. Hold mopeden rett.', 'f12 k3,.8 v2,-5 G9,4 f18 b f9 k3,.8 v2,-5 G11,4 f18 b'),
  vei('bratta', 'Bratta', 'Len deg framover, ellers går du rundt.', 'f10 O7,4 f4 b f3 O7,5 f4 b N8,4 f5 b'),
  vei('frem', 'Fram og tilbake', 'Alt ligger på samme side. Så er det bare å komme seg hjem.', 'f3 M f6 n8,2.5 f4 b o9,4 f4 b'),
  vei('bjelker', 'Under bjelkene', 'Tornene henger lavt. Hold begge hjul nede.', 'f10 T3.6,3 f4 P f6 P f3 b f4 P f5 T0 h8,1.5 b f2 T3.6,3 f4 P f4 P f4 T0'),
  vei('isbakken', 'Isbakken', 'Den som bremser for sent, bremser ikke.', 'f10 o9,2.5 f3 b i n14,4 f6 i f5 b o9,3 b'),
  vei('rulle', 'Rullesteinene', 'Små slag hele veien. Len deg mot dem.', 'f10 O1.5,.5 N1.5,.5 f3 O2,.7 N2,.7 f4 b O2,.8 N2,.8 f2 O2,.8 N2,.8 f4 b O2.5,1 N2.5,1 f5 b'),
  vei('steinhopp', 'Fra stein til stein', 'Jevn fart hele veien, så går det nesten av seg selv.', 'f14 k2.5,.6 G3,5 f5 G3,5 f5 b G3.2,5 f6 G3.5,5,.5 f6 b f6 G3.500,5 f5 G3.500,5 f6 o7,2 b'),
]),
gruppe('middels', 'Middels', 'Nå må du styre i lufta, snu og ta fart på riktig sted.', [
  { id: 'bekken', navn: 'Over bekken', tips: 'I lufta vrir du mopeden ved å lene deg. Land på begge hjul.', start: [0, 0, 1], maal: [92, -1], brev: [[25, -5], [50, -4.4], [74, -4.6]],
    jord: V + 'L12 0 C16 0 18 -1 21 -2.2 L21.5 6 L28.500 6 L29 -.6 C32 0 34 0 38 0 C42 0 44 -1 47 -2 L47.500 6 L54 6 L54.500 -.4 C58 0 60 0 62 0 C66 0 68 -1 71 -2.200 L71.500 6 L79 6 L79.500 -.6 C82 0 84 0 86 0' + H(98, 0), pigg: [[23, 5.7], [25, 5.7], [27, 5.7], [49, 5.7], [51, 5.7], [53, 5.7], [73, 5.7], [75, 5.7], [77, 5.7]] },
  ror('tarmen', 'Fjelltarmen', 'Hold deg midt i røret, og la farten bære deg opp.', 'M-6 0 L6 0 C14 0 14 6 22 6 C30 6 30 -2 38 -2 C46 -2 46 5 54 5 L72 5', 3.8, { brev: [[28, .4], [46, .4], [64, .4]] }),
  vei('sagtann', 'Sagtanna', 'Hvert hopp ender med et fall. Len deg litt framover.', 'f10 O4,2 t2 f1 O4,2 t2 f3 b f3 O5,2.5 t2.5 f3 b f3 O5,2.5 t2.5 f5 b'),
  vei('bolgedal', 'Vaskebrettet', 'Finn takta. Kjør over toppene, ikke ned i hullene.', 'f12 h5,1.2 h5,1.3 h5,1.4 b h5,1.4 h5,1.5 f3 b h4,1.2 h4,1.2 h4,1.2 f2 b'),
  vei('sopp', 'Soppskogen', 'Soppene kaster deg rett til værs. Styr mopeden vannrett i lufta.', 'f14 m12.500 f1.500 b5 f3 s4 f22 b f6 m14.500 f4 s7 f18 b o6,.6 f3'),
  vei('langhopp', 'Langhoppet', 'Full gass, og hold nesa i ro.', 'f22 k5,1.8 G8,5 K8,1.8 f6 b f14 k5,2 G9,5,1 K8,1 f4 b'),
  vei('dyrtrapp', 'Opp trinnene', 'Vipp forhjulet opp på trinnet, og gi gass.', 'f12 s.8 f7 s.9 f5 b f2 s1 f7 s1 f5 b f2 s1.1 f7 b'),
  ror('himmelhopp', 'Opp er ned', 'Brevet med pil snur tyngden. Vri deg rundt, og kjør i taket.', 'M-6 0 L78 0', 6.4, { brev: [[28, 2, 'opp'], [54, -2, 'ned'], [72, 2]] }),
  { id: 'skaret', navn: 'Vindskaret', tips: 'Vinden bærer deg over juvet, men bare hvis du holder mopeden rett.', start: [0, 0, 1], maal: [82, -5], brev: [[20, -3], [36, -7], [62, -5.4]],
    jord: V + 'L10 0 C15 0 18 -1.500 22 -2.600 L22.500 12 L48 12 L48.500 -4 L64 -4.400 C68 -4.400 70 -4 74 -4' + H(88, -4), vind: [[22, -26, 48, 12, 1, -7.6]], pigg: [[25, 11.7], [29, 11.7], [33, 11.7], [37, 11.7], [41, 11.7], [45, 11.7]] },
  vei('naalehuset', 'Nålehuset', 'Torner over og under. Små bevegelser.', 'f10 T3.6 o8,2 f1 P f4 b n8,2 f3 P h8,1 f3 b f1 P f4 T0 f3 k3,1 t1 f1.5 p f6 b'),
  vei('isrenna', 'Isrenna', 'All farten får du i bakken. Bruk den godt.', 'f8 K9,4 i f7 b i o9,3.5 f4 i n12,3 f4 i b o8,2.5 b'),
  { id: 'roys', navn: 'Steinrøysa', tips: 'Kjør rolig. Hold hjulene i bakken og hodet unna steinene.', start: [0, 0, 1], maal: [78, -3], brev: [[18, -2.4], [38, -3.2], [58, -2.6]],
    jord: V + 'L7 0 L9 -.8 L10.500 -.2 L12.500 -1.300 L14 -.5 L16.500 -1.500 L19.500 -1.400 L21 -.3 L23 -1.100 L25 0 L27 -.9 L29.500 -2 L31.500 -1.200 L34 -2.300 L39.500 -2.200 L41.500 -.9 L43.500 -1.700 L45.500 -.5 L48 -1.600 L50 -.6 L53 -1.800 L55 -1 L57 -1.700 L60 -1.600 L62 -.6 L64.500 -1.900 L67 -1.200 L70 -2.100' + H(84, -2) },
  vei('stupet', 'Stupet', 'Det er langt ned. Land på begge hjul.', 'f10 t6 f10 b f4 t7 f10 b o10,4 b'),
  vei('husken', 'Husken', 'Kjør fram og tilbake til farten holder.', 'f2 M f1 o8,7 f4 b', { venstre: 'M-15 -26 L-14 -24 L-14 -6.500 L-11 -6.500 C-6 -6.500 -7 0 -2 0', brev: [[-12.300, -7.500]] }),
  ror('roret', 'Det trange røret', 'Nesten ingen plass til å steile. Rolig med gassen.', 'M-6 0 L10 0 C18 0 20 4 28 4 L36 4 C44 4 46 0 54 0 L60 0 C67 0 69 5 76 5 L90 5', 3, { brev: [[24, .3], [40, .3], [64, .3], [88, .3]] }),
  vei('soppstige', 'Soppstigen', 'Høyt opp for hver sopp. Styr mot kanten.', 'f12 m12 f6 s4.500 f22 b f6 m12 f6 s4.500 f22 b f6 m11.500 f6 s4 f16 b'),
  vei('bruene', 'Bruene', 'Tre bruer over tornene. Brems så vidt på hver.', 'f12 S2.5,0,6 B S11,.4,6 B S19.5,0,6 B G28,6 f8 b f8 k3,.8 G5,5 K5,.8 b'),
  vei('grotta', 'Dryppsteinsgrotta', 'Bratt ned under lavt tak. Hold igjen på bremsen.', 'f8 T3.8 K7,4 f5 b o8,2 f4 K7,4 f5 b o9,3 f3 b T0'),
  vei('motvind', 'Motvind', 'Vinden holder igjen. Du trenger mer fart enn du tror.', 'f20 k4,1.5 v-4,-1 G6,5,.5 K6,1 f6 b f16 k4,1.5 v-5,-2 G6,5,.5 K6,1 f4 b'),
  vei('halvror', 'Halvrøret', 'Opp på den ene siden, så på den andre. Snu i toppen.', 'M f3 k7,5.500 f6 b', { venstre: 'M-19 -26 L-18 -24 L-18 -5.500 L-13 -5.500 C-12 -2.500 -10 0 -6 0', brev: [[-16, -6.600]] }),
]),
gruppe('vanskelig', 'Vanskelig', 'Trange rør, høye vegger og lange fall.', [
  { id: 'dalen', navn: 'Dyrdalen', tips: 'Ta fart fram og tilbake til du kommer opp.', start: [0, 0, 1], maal: [46, -5], brev: [[-5.600, -3.400], [20, 5.4], [39, -5]],
    jord: 'M-9 -30 L-8 -28 L-8 -9 C-8 -3 -5 0 0 0 C6 0 8 6.400 15 6.400 L25 6.400 C33 6.400 33 -4 40 -4' + H(52, -4) },
  vei('etasjer', 'To etasjer', 'Ta hylla først, og hent brevene under på vei tilbake.', 'f18 k5,2.4 t2.4 S3,3.4,12,.6 B f9 b f22 k5,2.4 t2.4 S3,3.4,10,.6 B f18', { spor: [[32, -4.500, 0], [40.500, -1], [32, -1.100, 1], [44, -1], [67, -4.500, 2]] }),
  { id: 'tonna', navn: 'Tønna', tips: 'Ta fart, og kjør hele runden innvendig. Brevet henger i toppen.', start: [-22, 0, 1], maal: [-20, -1], brev: [[0, -9.500], [-9, 0 - 1.100]], hul: ['M-26 -4.500 L-26 0 L0 0 ' + bue(0, -5.500, 5.500, -90, 170) + ' L-5.500 -4.500'], spor: [[-9, -1.100, 1], [0, -1], [4.500, -5.500], [0, -9.500, 0], [-4, -6], [-14, -1]] },
  ror('slyngen', 'Slyngveien', 'Bratt sving i enden av hver etasje. Snu mopeden og kjør videre ned.', 'M-6 0 L30 0 C38 0 38 9 30 9 L4 9 C-4 9 -4 18 4 18 L34 18', 5.200, { brev: [[22, .4], [66, .4], [104, .4]] }),
  ror('opptur', 'Heisveien', 'Bratt opp i et rør. Len deg langt framover.', 'M-6 0 L6 0 C16 0 14 -7 24 -7 C34 -7 32 -14 42 -14 L58 -14', 3.8, { brev: [[24, .3], [42, .3], [54, .3]] }),
  vei('tornegangen', 'Tornegangen', 'Hopp, land, og hopp igjen.', 'f14 T5.500 k3,1 t1 f1.500 p f6 k3,1 t1 f1.500 p f1 p f5 b f5 k3,1.200 t1.200 f1.500 p f1.500 p f6 b T0 f3'),
  ror('sidevei', 'Opp langs veggen', 'Pilen peker mot høyre, og da blir veggen til vei.', 'M-6 0 L20 0 C27 0 28 -1 28 -8 L28 -18 C28 -26 34 -24 34 -32 L34 -40 C34 -48 28 -46 28 -54 L28 -66', 4.600, { brev: [[24, .4, 'hoyre'], [44, .3], [62, .3], [82, .3]], maalpkt: [28, -63] }),
  vei('vippehuset', 'Krypkjelleren', 'Lavere tak enn dette finnes ikke. Hold nesa nede.', 'f8 T2.800 h8,1 f2 b h8,1.200 d8,1.200 b f3 o8,2 f3 n8,2 b f3 T0'),
  { id: 'etasjehuset', navn: 'Etasjehuset', tips: 'Ned én etasje om gangen. Snu for hver landing.', start: [-3, 0, 1], maal: [21, 17], brev: [[20, 4.900], [-3, 10.900], [8, 16.900]], hul: ['M-6 -5 L24 -5 L24 18 L-6 18'], stein: ['M-6 0 L13 0 L13 1 L-6 1', 'M4 6 L24 6 L24 7 L4 7', 'M-6 12 L13 12 L13 13 L-6 13'], spor: [[14, -1], [20, 4.900, 0], [5, 5], [2, 9], [-3, 10.900, 1], [12, 11], [16, 15], [8, 16.900, 2]] },
  vei('kast', 'Høyt og langt', 'Langt svev. Bruk vippene til å rette deg opp.', 'f22 k5,3 G9,6 K8,3 f4 b f12 k5,3.200 t3.200 S6,3.700,13 B f26 b'),
  vei('ispiggen', 'Glatt over kanten', 'Fart før isen, og hendene i ro på den.', 'f14 i o9,2 f3 i b i n9,2.500 f3 i G3.500,4 f7 b f3 i h9,1.500 f4 i f3 b'),
  ror('bolgeror', 'Berg-og-dal-røret', 'Bratt opp og bratt ned i ett rør.', 'M-6 0 L8 0 C16 0 14 7 22 7 C30 7 28 0 36 0 C44 0 42 7 50 7 C58 7 56 0 64 0 L76 0', 3.600, { brev: [[28, .3], [48, .3], [68, .3], [84, .3]] }),
  ror('skruen', 'Skrutrekkeren', 'Fire etasjer ned i et trangt rør.', 'M-6 0 L16 0 C23 0 23 7.500 16 7.500 L4 7.500 C-3 7.500 -3 15 4 15 L16 15 C23 15 23 22.500 16 22.500 L-4 22.500', 3.600, { brev: [[16, .3], [40, .3], [66, .3], [88, .3]] }),
  vei('soppskred', 'Soppskredet', 'Disse soppene kaster deg framover også.', 'f12 m9,1 f1 G9,5 f26 b f3 m10,1 f1 G10,5,-1 f28 b f3 m11,1 f1 G10,6,-2 f30 b'),
  { id: 'heisen', navn: 'Vindheisen', tips: 'La vinden løfte deg, og kjør ut på toppen.', start: [-3, 0, 1], maal: [47, -16], brev: [[8, -1.100], [23, -10], [38, -16.100]], hul: ['M-6 -5 L17 -5 L17 -28 L52 -28 L52 -15 L29 -15 L29 0 L-6 0'], vind: [[17, -16, 29, 0, 0, -14], [17, -28, 29, -16, 4, -5]] },
  vei('flisa', 'Søylegangen', 'Søylene er smale. Finn riktig fart, og hold den.', 'f16 k3,.6 G3.500,6 f3.500 G3.500,6 f3.500 b G3.500,6 f3.500 G4,6,.5 f7 b f5 k3,.6 G3.500,6 f3.500 G3.500,6 f3.500 G3.500,6 f7 b'),
  ror('taksletta', 'Kjøretur i taket', 'Lang tur opp ned, med bølger i taket.', 'M-6 0 L12 0 C20 0 22 3 30 3 C38 3 40 -1 48 -1 L62 -1 C70 -1 72 2 80 2 L92 2', 6, { brev: [[24, 1.800, 'opp'], [58, -1.800], [78, -1.800, 'ned'], [92, 1.600]] }),
  vei('veggen', 'Opp og tilbake', 'Opp på kanten, snu, og ta sats tilbake til hylla.', 'f10 M f12 k7,6 f4 b', { stein: ['M8 -4.600 L24 -4.600 L24 -3.800 L8 -3.800'], brev: [[12, -5.700]], spor: [[27, -5], [33, -7.100, 0], [29, -7.500], [21, -6], [12, -5.700, 1], [6, -3]] }),
  vei('nalhull', 'Sytråden', 'Torner annenhver gang oppe og nede.', 'f12 T4.600 f4 k2,.6 t.6 f1.200 p f6 P f5 k2,.6 t.6 f1.200 p f6 P f3 b f3 k2,.6 t.6 f1.200 p f6 P f4 b T0 f3'),
  { id: 'sjakten', navn: 'Sjakten', tips: 'Rett ned, og så tilbake samme vei som du kom.', start: [-3, 0, 1], maal: [3, 9], brev: [[24, -1.100], [35, 8.900], [16, 8.900]], hul: ['M-6 -4.500 L38 -4.500 L38 10 L0 10 L0 5.500 L31 5.500 L31 0 L-6 0'], spor: [[24, -1.100, 0], [33.500, 3], [35, 8.900, 1], [16, 8.900, 2]] },
]),
gruppe('ekspert', 'Ekspert', 'Her må alt du kan, brukes samtidig.', [
  { id: 'lokka', navn: 'Trollsvingen', tips: 'Ta fart opp veggen, len deg framover i lufta, og land på hylla over deg.', start: [0, 0, 1], maal: [17.500, -7], brev: [[34, -1], [51.400, -6], [30, -7]],
    jord: V + 'L40 0 C48 0 52 -3 52 -8 L51 -13 L53 -20 l1 -2', stein: ['M14 -6 L41 -6 L42.500 -5.400 L41 -4.800 L18 -4.600 L14 -5.200'], pigg: [[24, -4.4], [29, -4.4]] },
  ror('snorkel', 'Snorkelen', 'Tyngden følger røret rundt svingen. Følg pilene.', 'M-6 0 L30 0 C40 0 40 -11 30 -11 L-2 -11', 4.800, { brev: [[34, 1, 'hoyre'], [49, 1, 'opp'], [68, .6], [76, 0]] }),
  vei('mesterhopp', 'Tre lange', 'Tre lange hopp uten pause.', 'f30 k6,2.600 G12,7 K8,2.600 f4 b f16 k6,2.600 G12,7 K8,2.600 f4 b f16 k6,2.600 G12,7 K8,2.600 b'),
  ror('trangt', 'Nåløyet', 'Røret er så vidt høyere enn deg.', 'M-6 0 L6 0 C13 0 14 3 21 3 C28 3 29 -1 36 -1 C43 -1 44 3 51 3 C58 3 59 8 66 8 C73 8 74 4 81 4 L92 4', 2.750, { brev: [[24, .2], [40, .2], [56, .2], [74, .2], [92, .2]] }),
  vei('tilbakeigjen', 'Hele veien hjem', 'Alle hoppene må tas to ganger.', 'f3 M f15 k4,1.300 G4,4 K4,1.300 f9 b f9 k4,1.300 G4.500,4 K4,1.300 f9 b f7'),
  vei('toppen', 'Siste post til toppen', 'Alt du har lært, på én tur.', 'f13 k6,2 G7,8,1 f9 m15 f5 s7 f24 b f8 n8,1.500 i f5 b f4 i o9,2 f10 m14 f5 s6.500 f24 b o8,2', { brev: [[22.500, -4.600]], rekke: [3, 0, 1, 2] }),
  { id: 'fossen', navn: 'Fossesteinene', tips: 'Skrå hyller hele veien ned. Brems tidlig.', start: [-3, 0, 1], maal: [21, 26], brev: [[21, 6.500], [-2, 14.500], [21, 22]], hul: ['M-6 -6 L25 -6 L25 27 L-6 27'], stein: ['M-6 0 L2 0 L13 1.600 L13 2.400 L-6 2.400', 'M5 9.500 L16 8 L25 8 L25 10.500 L5 10.500', 'M-6 16 L3 16 L14 17.600 L14 18.500 L-6 18.500'], spor: [[14, 2], [21, 6.500, 0], [4, 10], [-2, 14.500, 1], [15, 18], [21, 22, 2]] },
  vei('katapult', 'Katapulten', 'Lang rampe og høy hylle. Hold farten hele veien.', 'f24 k6,3.200 t3.200 S5,4.200,13 B f26 b f14 k6,3.200 t3.200 S5,4.400,13 B f24'),
  vei('soppkjede', 'Fra sopp til sopp', 'Sopp på hver søyle, og torner imellom.', 'f12 m9,1 f1 G10,5 f9 m9,1 f1 G10,5,-.500 f22 b f3 m10,1 f1 G13,5,-1 f24 b'),
  vei('orkan', 'Orkanen', 'Vinden vil ha deg oppover. Hold igjen.', 'f16 k3,.8 v2,-7.500 G14,8 f9 b f12 k3,.8 v-3,-6 G8,8,.500 f8 b f4'),
  { id: 'vektlos', navn: 'Tyngdeløst', tips: 'Fire piler i samme rom. Tenk ut veien før du kjører.', start: [-9, 10, 1], maal: [-8, 9], brev: [[8, 8.600, 'hoyre'], [8.600, -8, 'opp'], [-8, -8.600, 'venstre'], [-8.600, 2, 'ned']], hul: ['M-12 -7 C-12 -9.500 -9.500 -10 -7 -10 L7 -10 C9.500 -10 10 -9.500 10 -7 L10 7 C10 9.500 9.500 10 7 10 L-12 10'], stein: ['M-3 -4 L3 -4 L4 -3 L4 3 L3 4 L-3 4 L-4 3 L-4 -3'] },
  vei('steintrapp', 'Trollsteinene', 'Høye trinn. Forhjulet opp først, så gass.', 'f12 O2,.6 s1.100 f6 b O2,.6 s1.200 f6 b O2,.6 s1.300 f6 b'),
  vei('spranget', 'Det lange spranget', 'Alt du har av fart, og litt til.', 'f34 k6,2.600 G13,7 K8,2.600 f6 b f24 k6,2.800 G13,7,.5 K8,2.300 f4 b'),
  vei('isstup', 'Isstupet', 'Is, stup og torner. Bruk farten, ikke bremsen.', 'f12 i o8,2 f2 i t5 f7 b f3 i f6 i k3,.8 G5,4 f7 b i n8,3 f3 i f5 b'),
  ror('tyngdeslalom', 'Tyngdeslalåm', 'Gulv, tak, gulv, tak. Vri deg i tide.', 'M-6 0 L108 0', 6.800, { brev: [[26, 2.200, 'opp'], [48, -2.200, 'ned'], [70, 2.200, 'opp'], [92, -2.200, 'ned'], [106, 2.200]] }),
  vei('hyllevei', 'Hylleveien', 'Hylle etter hylle, med torner under.', 'f18 k4,1.200 S3,.6,5 B S11,1.400,5 B S19,2.200,5 B G30,8,-1 f6 b'),
]),
gruppe('mester', 'Mester', 'For dem som aldri gir opp.', [
  ror('snegla', 'Sneglehuset', 'Rundt og rundt innover. Tyngden følger med på veien.', 'M-6 0 L26 0 C34 0 36 -2 36 -10 L36 -18 C36 -26 34 -28 26 -28 L10 -28 C2 -28 0 -26 0 -18 C0 -10 2 -8 10 -8 L20 -8 C26 -8 27 -10 27 -14 C27 -18 26 -19 21 -19 L12 -19', 4.600, { brev: [[31, .8, 'hoyre'], [54, .8, 'opp'], [82, .8, 'venstre'], [102, .8, 'ned'], [124, .8, 'hoyre'], [138, .6]], vei: 1, maalpkt: [14, -18] }),
  vei('klatring', 'Klatreveggen', 'Få forhjulet over kanten, og dra deg opp.', 'f12 O2,.8 s1.500 f7 b O2,.8 s1.700 f7 b O2,.8 s1.800 f7 b'),
  ror('mark', 'Meitemarken', 'Trangt, bratt og langt.', 'M-6 0 L6 0 C14 0 12 6 20 6 C28 6 26 -1 34 -1 C42 -1 40 7 48 7 L54 7 C62 7 60 1 68 1 C76 1 74 8 82 8 L94 8', 2.900, { brev: [[26, .2], [48, .2], [78, .2], [104, .2]] }),
  { id: 'ringen', navn: 'Ringen', tips: 'Én runde rundt steinen, og så ut igjen samme vei.', start: [-26, 0, 1], maal: [-24, -1], brev: [[4.200, -2.300, 'hoyre'], [8.800, -12.500, 'opp'], [-4, -18.300, 'venstre'], [-8.200, -6.400, 'ned']], hul: ['M-30 -4.500 L-30 0 L0 0 ' + bue(0, -10, 10, -90, 213, 36)], stein: ['M4.500 -10 ' + bue(0, -10, 4.500, 0, 345, 23)], spor: [[4.200, -2.300, 0], [8.800, -12.500, 1], [-4, -18.300, 2], [-8.200, -6.400, 3], [-14, -1]] },
  vei('klippen', 'Høyklippen', 'Trinn, hyller og torner om hverandre.', 'f14 O2,.8 s1.600 f8 b k3,1 G5,5 K4,1 f6 O2,.8 s1.700 f7 b f6 k4,2 t2 S3,3.500,6 B f16 b'),
  ror('kjelleren', 'Fem etasjer', 'Langt ned i mørket, etasje for etasje.', 'M-6 0 L20 0 C26 0 26 6.500 20 6.500 L4 6.500 C-2 6.500 -2 13 4 13 L20 13 C26 13 26 19.500 20 19.500 L4 19.500 C-2 19.500 -2 26 4 26 L26 26', 3.600, { brev: [[18, .3], [44, .3], [70, .3], [94, .3], [120, .3]] }),
  vei('uvaer', 'Uvær på fjellet', 'Is, vind og torner på samme tur.', 'f14 i o8,2 f3 i b k3,.8 v2,-7 G11,7 f6 b i n9,3 f3 i G4,4 f8 b k3,1 t1 f1.500 p f1.500 p f6 b'),
  ror('pilregn', 'Pilregnet', 'Seks piler. Vær klar før du tar den neste.', 'M-6 0 L10 0 C18 0 20 -4 28 -4 C36 -4 38 2 46 2 L60 2 C68 2 70 -3 78 -3 L104 -3', 6.400, { brev: [[20, 2, 'opp'], [38, -2, 'ned'], [56, 2, 'opp'], [74, -2, 'ned'], [92, 2, 'opp'], [108, -2, 'ned']] }),
  { id: 'taarnet', navn: 'Tårnet', tips: 'Opp i vinden, ned gjennom hullene, og lever i kjelleren.', start: [-3, 0, 1], maal: [52, -1], brev: [[26, -4.500], [40, -18.100], [52, -9.100], [40, -1.100]], hul: ['M-6 -5 L17 -5 L17 -30 L56 -30 L56 0 L-6 0'], stein: ['M29 -17 L46 -17 L46 -16 L30 -16 L30 0 L29 0', 'M37 -8 L56 -8 L56 -7 L37 -7'], vind: [[17, -18, 29, 0, 0, -14], [17, -30, 29, -18, 4, -5]], spor: [[26, -4.500, 0], [24, -12], [30, -20], [40, -18.100, 1], [50, -14], [52, -9.100, 2], [35, -6], [40, -1.100, 3]] },
  vei('tornerosa', 'Tornehagen', 'Ett galt vipp, så er det over.', 'f14 T5 k3,1 t1 f1.500 p f1.500 p f6 P f3 b f3 k3,1 t1 f1.500 p f1.500 p f6 P f2 b T0 f8 k4,1.300 G6,5 K5,1.300 f6 b'),
  ror('spiralen', 'Dypet', 'Røret snur seg under deg hele veien.', 'M-6 0 L24 0 C32 0 34 2 34 10 L34 22 C34 30 32 32 24 32 L6 32 C-2 32 -4 30 -4 22 L-4 16 C-4 10 -2 9 4 9 L18 9 C23 9 24 10 24 15 C24 21 22 22 16 22 L8 22', 4.600, { brev: [[24, .4], [52, -.4], [84, -.4, 'venstre'], [104, -.4, 'opp'], [120, -.4, 'hoyre'], [131, -.6, 'ned']], vei: 1 }),
  vei('finalen', 'Den siste posten', 'Alt på én gang. Lykke til.', 'f16 k4,1.300 G5,5 K5,1.300 f6 b O2,.8 s1.500 f8 T3.400 h8,1.200 f2 P f4 b T0 f12 m11,1 f1 G10,6,-2 f28 b f3 i n9,3 f3 i G4,4 f8 k4,2 t2 S3,3.500,7 B f18 b'),
]),
gruppe('ekspedisjon', 'Ekspedisjon', 'Lange turer over hele fjellet. Hold ut, for det er langt hjem.', [
  vei('langturen', 'Langturen', 'Fem mil i beina. Spar kreftene, men ikke farten.', 'f16 k4,1.300 G5,4 K6,1.300 f8 b f6 h9,2 h9,2.400 h9,2 f4 b f10 k3,1 t1 f1.500 p f1.500 p f8 b f4 N8,5 f6 b o10,5 f6 h6,1.300 h6,1.500 h6,1.300 f3 b f12 k4,1.600 G7,5 K7,1.600 f8 b t3 f14 b'),
  vei('topptur', 'Topptur', 'Opp, opp og opp. Så er det bare å komme seg ned.', 'f12 O7,4 f6 b O2,.8 s1.300 f9 b O8,5 f6 O2,.8 s1.400 f9 b o12,5 f8 O9,6 f6 b t4 f14 t5 f16 b k3,.8 G5,5 K5,.8 f6 N10,7 f8 b h8,1.500 f4 b'),
  vei('isbreen', 'Over isbreen', 'Is i alle bakker, og sprekker imellom.', 'f16 i o9,2 f3 i b i n10,3 f4 i G4,4 f10 b f3 i h10,1.800 f4 i f16 k3,.8 G5,5 K5,.8 f8 b i f8 i o9,3 f4 b i n14,5 f5 i G4.500,4 f12 i o9,2.500 f3 i t2 f12 b k3,.8 G4,4 f8 b'),
  vei('steinura', 'Steinura', 'Fra stein til stein, lenger enn du har gjort før.', 'f16 k3,.6 G3.500,6 f3.500 G3.500,6 f3.500 G3.500,6 f6 b f8 O2,.8 N2,.8 f2 O2.500,1 N2.500,1 f3 O2,.8 N2,.8 f4 b f10 k3,.6 G3.500,6 f3.500 G4,6 f4 G4,6 f8 b O2,.8 s1.400 f9 b f8 k3,.6 G4,6 f3.500 G4,6 f3.500 G4,6 f3.500 G4,6 f8 b'),
  vei('soppjakt', 'Soppturen', 'Fire sopper, fire svev. Rett opp mopeden før du lander.', 'f14 m12 f6 s4.500 f24 b f6 m11,1 f1 G10,6,-1 f28 b f5 m13.500 f5 s6 f24 b f8 n10,4 f4 b f8 m12,1 f1 G12,6,-1 f28 b t4 f14 b'),
  vei('vindkorridor', 'Vindkorridoren', 'Vinden skifter for hvert gjel. Se på strekene før du hopper.', 'f16 k3,.8 v2,-7 G13,7 f14 b f8 k4,1.500 v-4,-1 G6,5 K6,1 f8 b f8 k3,.8 v3,-6 G14,7 f16 b o8,3 f4 k3,.8 v-3,-7 G9,7 f14 b f6 k3,.8 v0,-7.500 G15,8 f16 b'),
  vei('langhelg', 'Langhelga', 'Hyller, hopp og en lang bakke hjem.', 'f22 k6,3.200 t3.200 S5,4.200,13 B f28 b f12 k5,2 G8,5 K8,1.800 f8 b f20 k6,3 t3 S10,3.900,18 B f36 b N8,5 f8 o9,4 f6 b f12 k4,2 t2 S3,3.500,8 B f20 b'),
  vei('tornekrattet', 'Tornekrattet', 'Torner under, torner over, og enda flere torner.', 'f14 T5 k3,1 t1 f1.500 p f1.500 p f6 P f4 b f4 k3,1 t1 f1.500 p f6 P f5 b f5 k3,1.200 t1.200 f1.500 p f1.500 p f7 P f4 b T0 f12 k4,1.300 G6,5 K5,1.300 f8 b T3.600,6 f5 P h8,1 f3 P f5 P d8,1 f4 b T0 f12 k3,1.200 t1.200 f1.500 p f1.500 p f1.500 p f8 b'),
  vei('viddene', 'Over viddene', 'Bølge etter bølge. Finn rytmen, og slipp den aldri.', 'f12 h6,1.400 h6,1.600 h6,1.800 b h7,2 h7,2.200 f3 b f6 d8,2 d8,2.400 d8,2 b h6,1.500 h6,1.500 h6,1.500 f3 b f12 k5,2 G8,5 K8,2 f6 b h8,2.500 h8,2.800 h8,3 f4 b f4 h5,1.300 h5,1.400 h5,1.500 h5,1.400 f3 b'),
  vei('trappefjell', 'Trappefjellet', 'Forhjulet opp, gass, og så en gang til. Og en gang til.', 'f12 O2,.8 s1.300 f9 b O2,.8 s1.400 f9 O2,.8 s1.500 f9 b t4 f14 O2,.8 s1.500 f9 b f8 k4,1.300 G5,5 K5,1.300 f8 O2,.8 s1.600 f9 b O2,.8 s1.500 f9 O2,.8 s1.400 f8 b t6 f16 b'),
  vei('fjellovergang', 'Fjellovergangen', 'Tunneler på begge sider av toppen.', 'f12 T3.600,8 o9,3 f4 b h8,1.300 f3 P f4 o9,3 f4 b T0 f12 k5,2 G8,6 K8,2 f6 b T3.600,8 n10,4 f4 P d8,1.300 f3 b n9,3 f4 h8,1.200 f3 b T0 f14 k5,2.200 G9,6 K8,2 f6 b'),
  vei('hyllefjellet', 'Hyllefjellet', 'Smale hyller høyt over tornene. Land mykt.', 'f18 k4,1.200 S3,.6,6 B S12,1.200,6 B S21,1.800,6 B G31,8,-1 f8 b f16 k4,1.200 S3,.4,6 S12,.4,6 B S21,.4,6 B G30,8,1.200 f8 b t3 f16 b'),
  vei('fallskjerm', 'Nedoverbakke', 'Femti meter ned. Bremsen er vennen din.', 'f10 t5 f12 b n10,5 f5 t4 f12 b k3,.8 G5,5,2 f10 N8,6 f8 b t6 f14 b n12,7 f6 k3,.8 G6,5,3 f12 b t5 f12 n10,5 f6 b'),
  vei('natt', 'Nattekspressen', 'Alle hoppene kommer tett. Hold farten oppe.', 'f26 k5,2 G8,6 K8,2 f6 b f12 k6,2.600 G12,7 K8,2.600 f6 b f14 k6,2.600 G13,7 K8,2.300 f6 b f14 k6,2.800 G13,7,.5 K8,2.300 f8 b f16 k6,2.600 G14,7,1 K8,2 f8 b'),
  vei('froststorm', 'Froststormen', 'Is på bakken og vind i lufta.', 'f16 i o8,2 f3 i b f14 k3,.8 v2,-7 G12,7 f12 b i n9,3 f4 i G4,4 f12 b f10 k3,.8 v-2,-6 G8,6 f12 b i h10,2 f3 i f4 k3,1 t1 f1.500 p f1.500 p f8 b f14 k3,.8 v2,-7 G14,8 f14 i f5 i f5 b'),
  vei('villmarka', 'Gjennom villmarka', 'Alt fjellet har å by på, i én lang tur.', 'f16 k4,1.300 G5,4 K6,1.300 f8 b f8 m12 f6 s4.500 f24 b f6 T3.600,6 h8,1.200 f3 P f4 d8,1.200 f3 b T0 f12 k3,1 t1 f1.500 p f1.500 p f8 b O2,.8 s1.400 f9 b i n10,4 f4 i G4,4 f12 b f16 k5,3 t3 S8,3.800,16 B f32 b'),
  vei('jubileum', 'Den store fjellturen', 'Den lengste turen ute. Pakk nistepakke.', 'f22 k5,2 G8,6 K8,2 f8 b O2,.8 s1.500 f9 b f10 k3,.8 v2,-7 G13,7 f14 b f5 m13 f6 s5.500 f26 b f14 k3,.6 G3.500,6 f3.500 G3.500,6 f3.500 G3.500,6 f8 b T3.500,5 h8,1.200 f3 P f4 n9,3 f4 b T0 f16 k6,2.600 G12,7 K8,2.600 f8 b i n10,4 f4 i G4,4 f14 k5,3.200 t3.200 S6,3.700,13 B f28 b'),
]),
gruppe('gruver', 'Gruver', 'Etasje på etasje inne i fjellet, fram og tilbake.', [
  gruve('stollen', 'Stollen', 'Ned to etasjer. Snu mopeden for hver landing.', ['f12 h9,1.500 f4 b f8 k3,1 t1 f1.500 p f8 b f6', 'f6 h7,1.300 h7,1.500 f4 b f10 k3,.8 G4,3 f12 b f4', 'f8 d8,1.200 f4 b f6 k3,1 t1 f1.500 p f1.500 p f8 b f4']),
  gruve('sjaktheis', 'Sjaktheisen', 'Vinden i sjakten løfter deg én etasje om gangen.', ['f14 h8,1.300 f5 b f6', 'f8 k3,.8 G4,3 f12 b f5', 'f8 h7,1.300 h7,1.300 f5 b f3'], { opp: true }),
  gruve('malmgang', 'Malmgangen', 'Fire etasjer med hull i gulvet.', ['f14 k3,.8 G4,3 f10 b f8 k3,.8 G4.500,3 f10', 'f6 k3,.8 G4,3 f10 b f8 k3,.6 G3.500,3 f3.500 G3.500,3 f8 b', 'f8 h6,1.300 h6,1.400 h6,1.300 f3 b f10 k3,.8 G5,3 f10', 'f6 k3,1 t1 f1.500 p f1.500 p f8 b f8 k3,.8 G4,3 f10 b']),
  gruve('krystall', 'Krystallgruva', 'Is på hvert gulv. Snu før du sklir i veggen.', ['f12 i f10 i f6 b i h9,1.500 f4 i f4', 'f4 i f8 i f4 b f6 k3,.8 G4,3 i f8 i f5 b', 'f6 i o8,1.500 f4 i f4 b i n8,1.500 f5 i f6', 'f6 i h9,1.500 f5 i f4 b f8 k3,.8 G4,3 f10 b']),
  gruve('omvendt', 'Taklampene', 'Ta brevet med pil, og kjør i taket forbi tornene.', ['f16 b1.100,opp f12 p f2 p f2 p f14 b5.300,ned f16', 'f12 b1.100,opp f12 p f2 p f2 p f2 p f12 b5.300,ned f14 b', 'f8 h8,1.300 f5 b f10 k3,1 t1 f1.500 p f1.500 p f10 b']),
  gruve('soppkjeller', 'Soppkjelleren', 'Lave tak og sterke sopper. Ikke ta for mye fart.', ['f16 m7,1 f1 G8,3 f16 b f4', 'f14 m8,1 f1 G8,3 f18 b f6', 'f8 k3,.8 G4,3 f12 b f4 m7,1 f1 G8,3 f16 b'], { rom: 9 }),
  gruve('bergtatt', 'Bergtatt', 'Høye trinn i mørket.', ['f12 O2,.6 s1 f8 b O2,.6 s1.100 f8 t2.500 f8', 'f8 O2,.8 s1.300 f8 b f8 k3,1 t1 f1.500 p f8', 'f8 O2,.6 s1 f8 O2,.6 s1.200 f8 b t2 f12 b'], { rom: 7.500 }),
  gruve('luftsjakt', 'Luftsjakten', 'Opp fire etasjer. Len deg mot utgangen når du nærmer deg toppen.', ['f14 k3,.8 G4,3 f12 b f4', 'f8 h7,1.300 h7,1.500 f5 b f4', 'f8 k3,1 t1 f1.500 p f1.500 p f9 b f4', 'f8 k3,.8 G4,3 f3.500 G4,3 f10 b f3'], { opp: true }),
  gruve('dobbeltspor', 'Dobbeltsporet', 'Tak på vei ut, gulv på vei hjem.', ['f14 b1.100,opp f10 p f2 p f8 p f2 p f14 b5.300,ned f16', 'f8 k3,.8 G4,3 f3.500 G4,3 f10 b f8 k3,1 t1 f1.500 p f1.500 p f8', 'f12 b1.100,opp f10 p f2 p f2 p f12 b5.300,ned f16 b', 'f8 h6,1.300 h6,1.400 f4 b f10 k3,.8 G5,3 f12 b']),
  gruve('kullsvart', 'Kullsvart', 'Fem etasjer rett ned i mørket.', ['f14 k3,1 t1 f1.500 p f8 b f6', 'f6 h7,1.500 h7,1.500 f4 b f4', 'f6 k3,.8 G4.500,3 f10 b f4', 'f6 d8,1.500 d8,1.500 f4 b f4', 'f6 k3,1 t1 f1.500 p f1.500 p f9 b f5']),
  gruve('steinheis', 'Steinheisen', 'Bratte trinn mellom heisene.', ['f14 O2,.6 s1 f9 b f4', 'f8 k3,1 t1 f1.500 p f1.500 p f9 b f4', 'f14 O2,.6 s1 f10 b t1.600 f8 f4', 'f8 k3,.8 G5,3 f12 b f3'], { opp: true, rom: 8.500 }),
  gruve('underjord', 'Under fjellet', 'Lange ganger med lave bjelker.', ['f12 T3.600,2.200 f5 P f6 P f4 b f4 P f4 T0 f10 k3,.8 G4,3 f10 b', 'f6 T3.600,2.200 h8,1 f3 P f5 P f4 b T0 f12 k3,1 t1 f1.500 p f8', 'f6 k3,.8 G4,3 f8 T3.600,2.200 f4 P f4 b d8,1 f3 P f4 T0 f6 b', 'f8 h7,1.500 h7,1.500 f4 b f10 k3,.8 G5,3 f12 b'], { rom: 7.500 }),
  gruve('vannvei', 'Den lange stollen', 'Tre etasjer, og hver av dem er en hel bane.', ['f14 k3,.8 G4,3 f10 b h7,1.500 h7,1.500 f10 k3,1 t1 f1.500 p f1.500 p f9 b f8 k3,.8 G5,3 f12', 'f6 k3,.6 G3.500,3 f3.500 G3.500,3 f3.500 G3.500,3 f8 b i f8 i h8,1.500 f8 k3,1 t1 f1.500 p f9 b f8 k3,.8 G4,3 f10', 'f8 d8,1.500 d8,1.500 f4 b f10 k3,.8 G5,3 f10 b f8 k3,1.200 t1.200 f1.500 p f1.500 p f10 b']),
  gruve('fjellheis', 'Fjellheisen', 'Opp fem etasjer til dagslyset.', ['f14 h8,1.500 f5 b f4', 'f8 k3,.8 G4,3 f12 b f4', 'f8 k3,1 t1 f1.500 p f1.500 p f9 b f4', 'f8 h7,1.400 h7,1.600 f5 b f4', 'f8 k3,.8 G5,3 f14 b f3'], { opp: true }),
  gruve('gulltaket', 'Gulltaket', 'Gullet henger i taket. Det gjør tornene også.', ['f14 b1.100,opp f16 b5.300 f10 p f2 p f12 b5.300,ned f14', 'f12 b1.100,opp f8 p f2 p f10 b5.300 f10 p f12 b5.300,ned f14', 'f12 b1.100,opp f10 p f2 p f2 p f2 p f10 b5.300,ned f24 k3,.8 G4,3 f12 b']),
  gruve('dypgruva', 'Dypgruva', 'Seks etasjer. Den som haster, kommer ikke ned.', ['f14 k3,.8 G4,3 f10 b f5', 'f14 k3,1 t1 f1.500 p f1.500 p f8 b f4', 'f8 i f8 i f3 h8,1.200 f10 b f8', 'f8 O2,.6 s1 f8 b t1.600 f8', 'f14 k3,.6 G3.500,3 f3.500 G3.500,3 f8 b f4', 'f8 d8,1.500 f10 k3,1 t1 f1.500 p f9 b f4'], { rom: 7 }),
  gruve('hovedsjakt', 'Hovedsjakten', 'Alt gruva har, fra bunnen til toppen.', ['f14 k3,.8 G4,3 f3.500 G4,3 f9 b f6 k3,1 t1 f1.500 p f9 b f4', 'f16 O2,.6 s.900 f10 b f10 k3,.8 G5,3 f14 b f4', 'f8 i h8,1.500 f5 i f5 b f8 k3,1 t1 f1.500 p f1.500 p f10 b f4', 'f8 h7,1.500 h7,1.700 f5 b f8 k3,.8 G5,3 f14 b f3'], { opp: true, rom: 8.500 }),
]),
gruppe('legende', 'Legende', 'Rør som snor seg, og tyngde som følger med. Bare for legender.', [
  orm('lindorm', 'Lindormen', 'Rundt én gang, og videre. Samme side er gulv hele veien.', 'f44 V8 f10 V8 f8 b f14 V8 f2 V8 f12 b f4', 4.800),
  orm('fjelltrappa', 'Himmeltrappa', 'Pilene gjør veggen til vei, og toppen av veggen til gulv.', 'f24 V8 f10 x f14 b f4 H8 f12 x f14 b f8 V8 f10 x f14 b f4 H8 f12 x f18 b f4', 5),
  orm('dragehalen', 'Dragehalen', 'Bølger på gulvet, bølger i taket.', 'f24 v18,12 h36,12 v18,12 f10 x f22 h18,12 v36,12 h18,12 f4 b f12 x f22 v20,12 h40,12 v20,12 f6 b f12 x f24 b f12 x f18 b f4', 6.4),
  orm('stupbratt', 'Stupbratt', 'Ned veggen med pilen, og rett ut på gulvet igjen.', 'f16 x f16 H8 f8 b f8 x f14 V8 f16 b f10 x f16 H8 f8 b f8 x f14 V8 f20 b f5', 5),
  orm('knuten', 'Knuten', 'Opp, tilbake over taket, og ned igjen på andre siden.', 'f44 V8 f10 b f4 V8 f12 b f14 x f14 H8 f12 b f4 H8 f12 x f24 b f6', 5),
  orm('sikksakk', 'Sikksakk', 'Gulv, tak og torner annenhver gang.', 'f22 x f12 P f2 P f14 b f4 x f12 P f2 P f14 x f12 P f8 P f12 b f4 x f18 b f12 P f2 P f8 x f14 P f2 P f14 x f18 b f4', 6.600),
  orm('trangsyn', 'Trangsynt', 'Det smaleste og lengste røret i fjellet.', 'f12 h38,9 v76,9 h38,9 f6 b f4 v32,9 h64,9 v32,9 f6 b f5 h36,9 v36,9 f8 v36,9 h36,9 b f6 h40,9 v80,9 h40,9 f8 b f4 v32,9 h32,9 f6 v32,9 h32,9 f8 b f4', 3.1),
  orm('kjempeorm', 'Kjempeormen', 'Fire kvarte svinger opp, og fire til.', 'f44 V9 f12 b f6 V9 f12 b f10 x f14 H8 f12 b f6 H8 f12 x f26 b f10 V9 f10 x f14 H8 f10 x f18 b f5', 5),
  orm('dobbeltsnegl', 'Dobbeltsneglen', 'Innover, innover og enda lenger innover.', 'f44 V9 f26 V9 b f30 V9 f16 V9 b f20 V8 f4 V8 f6 b f8', 4.800),
  orm('jettegryta', 'Jettegryta', 'Fall ned i svingen, snu, og følg veggen.', 'f26 h180,5 f22 b f6 v180,5 f24 b f26 V8 f8 x f14 b f4 H8 f12 x f16 b f5', 5),
  orm('urverket', 'Urverket', 'Tyngden tikker rundt som viseren på en klokke.', 'f22 V8 f6 x f12 H8 f18 P f2 P f12 x f20 V8 f6 x f12 H8 f16 b f10 P f8 P f8 x f18 b f4', 6),
  orm('ekko', 'Ekkoet', 'Det samme en gang til, bare trangere.', 'f22 V8 f4 b f5 x f13 H8 f14 b f8 H8 f8 x f13 V8 f18 b w4.200 f12 V8 f4 b f5 x f13 H8 f14 b f8 H8 f8 x f13 V8 f20 b f5', 5),
  orm('midnattsormen', 'Midnattsormen', 'Den lengste ormen. Tell etasjene, så går du deg ikke vill.', 'f50 V9 f8 V9 b f20 b f12 x f14 H8 f8 H8 f12 x f14 b f24 V9 f8 V9 b f20 x f14 H8 f8 H8 f12 x f30 b f6', 5),
  { id: 'labyrint', navn: 'Labyrinten', tips: 'Tyngden snur fire ganger. Veien ut er den samme som inn.', start: [-26, 0, 1], maal: [-24, -1], brev: [[5.200, -2.500, 'hoyre'], [10.700, -14.500, 'opp'], [0, -22.800], [-6, -21.900, 'venstre'], [-10.600, -8.600, 'ned']], hul: ['M-30 -4.500 L-30 0 L0 0 ' + bue(0, -12, 12, -90, 219, 40)], stein: ['M6 -12 ' + bue(0, -12, 6, 0, 345, 23)], spor: [[-18, -2.500], [5.200, -2.500, 0], [10.700, -14.500, 1], [0, -22.800, 2], [-6, -21.900, 3], [-10.600, -8.600, 4], [-18, -2.500]] },
  gruve('underverket', 'Underverket', 'Fire etasjer på hodet og på hjul.', ['f14 k3,.8 G4,3 f12 b1.100,opp f10 p f2 p f2 p f14 b5.300,ned f16', 'f10 b1.100,opp f8 p f2 p f10 b5.300 f10 p f12 b5.300,ned f16', 'f8 k3,1 t1 f1.500 p f1.500 p f9 b f8 k3,.8 G5,3 f12 b f6 h7,1.500 f6', 'f12 b1.100,opp f10 p f2 p f2 p f2 p f12 b5.300,ned f24 k3,.8 G4,3 f12 b']),
  gruve('sisteetasje', 'Siste etasje', 'Seks etasjer opp fra mørket. Etter denne er det ingen flere.', ['f14 k3,.8 G4,3 f3.500 G4,3 f10 b f4', 'f8 k3,1 t1 f1.500 p f1.500 p f10 b f4', 'f8 i h8,1.500 f5 i f5 b f4', 'f8 O2,.6 s1.100 f8 b f8 f4', 'f8 k3,.8 G5,3 f14 b f4', 'f8 k3,1 t1 f1.500 p f1.500 p f1.500 p f10 b f3'], { opp: true, rom: 8.500 }),
]),
];
Baner.Grupper = Grupper;
if (typeof module !== 'undefined' && module.exports) module.exports = Baner; else rot.Baner = Baner;
})(typeof self !== 'undefined' ? self : globalThis);
