// Fjellposten: banene, i seks grupper fra lett til vanskelig. Mål i meter, y peker nedover. Alle er laget til dette spillet.
// En ferdig bane: jord er bakken fra venstre til høyre (den lukkes nedover av motor.js), hul er lukkede rom inne i fjellet, stein er lukkede former i
// lufta, brev [x, y, tyngde] er det som skal hentes («opp», «ned», «venstre» og «hoyre» snur tyngden), maal er postkassen, pigg er tornebusker,
// sopp [x, y, sprett, dytt], is og vind er firkanter [x0, y0, x1, y1(, ax, ay)]. spor er veien for lag/bot.js. Endres en bane, må lag/bot.js kjøres på nytt.
//
// De fleste skrives som en kjørerute (vei) av ord, der tallene er bredde og høyde:
// f flatt · o opp og n ned (mykt) · O opp og N ned (rett) · h haug · d dump · k hopp som krummer opp · K landing som krummer ned · s trinn opp · t trinn ned
// g gjel (bredde, dybde, hvor mye lavere den andre siden er) · G samme med torner · b brev (høyde, tyngde) · p torn · P torn i taket · T tak (høyde, tykkelse), T0 slutt
// S hylle i lufta (fram, opp, bredde, tykkelse) · B brev på hylla · i is på og av · m sopp (sprett, dytt) · v vind over neste gjel (ax, ay) · M postkassen her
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
    else if (k === 'b') o.brev.push([r2(x), r2(y - (p === '' ? 1.1 : p)), ...(q ? [q] : [])]); else if (k === 'p') o.pigg.push([r2(x), r2(y - .25)]); else if (k === 'P') o.pigg.push([r2(x), r2(y - tak.h + .3)]);
    else if (k === 'T') { if (tak) { const { sti, x0, y0, h, t } = tak; o.stein.push(`M${r2(x0)} ${r2(y0 - h - t)} L${r2(x0)} ${r2(y0 - h)} ${sti.join(' ')} L${r2(x)} ${r2(y - h - t)}`); tak = null; } if (p) tak = { h: p, t: q || 12, x0: x, y0: y, sti: [] }; }
    else if (k === 'S') { const X = x + p, Y = y - q, w = r, t = s || .8; hylle = [X + w / 2, Y]; o.stein.push(`M${r2(X)} ${r2(Y)} L${r2(X + w)} ${r2(Y)} L${r2(X + w - .4)} ${r2(Y + t)} L${r2(X + .4)} ${r2(Y + t)}`); } else if (k === 'B') o.brev.push([r2(hylle[0] + (p || 0)), r2(hylle[1] - 1.1)]);
    else if (k === 'i') { if (is) { o.is.push([r2(is[0]), r2(is[1] - 9), r2(x), r2(is[1] + 9)]); is = null; } else is = [x, y]; } else if (k === 'm') o.sopp.push([r2(x), r2(y), p || 11, ...(q ? [q] : [])]); else if (k === 'v') vind = [p, q];
    else if (k === 'M') o.maal = [r2(x), r2(y - 1)]; else throw Error(`${id}: ukjent ${ord}`);
  }
  til(5, 0); if (!o.maal) o.maal = [r2(x), r2(y - 1)]; til(6, 0); o.jord = J.join(' ') + H(r2(x), r2(y)); for (const f of ['pigg', 'sopp', 'is', 'stein', 'vind']) if (!o[f].length) delete o[f];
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

