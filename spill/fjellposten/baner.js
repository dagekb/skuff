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

const Baner = [];
const gruppe = (id, navn, tekst, liste) => { for (const b of liste) { b.gruppe = id; Baner.push(b); } return { id, navn, tekst }; };
const Grupper = [
gruppe('ny', 'Nybegynner', 'Rolige turer der du blir kjent med gass, brems og balanse.', [
  { id: 'morgen', navn: 'Morgenrunden', tips: 'Gi gass, og slipp litt før toppene.', start: [0, 0, 1], maal: [84, -1], brev: [[17, -2.9], [38, .4], [62, -3.3]],
    jord: V + 'L8 0 C12 0 13 -2 17 -2 C21 -2 23 1.4 28 1.4 L42 1.4 C48 1.4 52 -2.4 58 -2.4 L66 -2.4 C71 -2.4 73 0 78 0' + H(90, 0) },
  vei('smaabolger', 'Småbølger', 'Hold gassen jevn over bølgene.', 'f8 h8,1 h8,1.2 b f4 h8,1.5 f1 b h9,1.6 f5 b'),
  vei('sletta', 'Den lange sletta', 'Her kan du bare kjøre på.', 'f8 n14,3 b f6 o10,1.5 b n14,3 f6 b'),
  vei('steg', 'Fire avsatser', 'Slipp gassen litt når nesa løfter seg.', 'f8 o7,1.6 f3 b f4 o7,1.6 f3 b f4 o7,1.6 f3 b f4 o7,1.6'),
  vei('bolla', 'Suppebollen', 'Ned i bollen og opp igjen.', 'f8 n9,4 f3 b f3 o10,3.5 f3 b f2 n8,3 f3 b f1 o9,3'),
  vei('planker', 'Plankebrua', 'Sprekkene er små. Hold farten, så merker du dem nesten ikke.', 'f10 g.7,1 f5 g.8,1 f4 b f2 g.8,1 f5 g.9,1 f4 b f2 h8,1.5 g.8,1 f3 b f3'),
  { id: 'glemt', navn: 'Glemte noe hjemme', tips: 'Snu med snuknappen. Postkassen står der du startet.', start: [0, 0, 1], maal: [-3, -1], brev: [[16, -3], [33, 1.8], [50, -2.9]],
    jord: V + 'L8 0 C12 0 13 -2 16 -2 C20 -2 22 2.8 27 2.8 L38 2.8 C44 2.8 45 -2 50 -2' + H(56, -2) },
  vei('port', 'Fjellporten', 'Det er god plass under taket.', 'f8 T4.4,3 o8,1.5 f4 b f4 n8,1.5 f3 b T0 f5 h9,2 b f2 T4.4,3 f8 T0'),
  vei('trinn', 'Ned trappa', 'Et lite dytt bakover før hvert trinn, så lander du på begge hjul.', 'f8 t.8 f7 b t.9 f7 t1 f7 b t1 f8 b o8,2 f3 t1.200 f8 b'),
  vei('hatten', 'Første sopp', 'Soppen kaster deg opp. Hold mopeden vannrett.', 'f14 m10 b4.5 f6 s2 f6 b f8 n8,2 f3 b'),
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
  vei('dobbel', 'To gode hopp', 'Mer fart gir lengre hopp.', 'f16 k4,1.3 g4,3 K6,1.3 f8 b f5 k4,1.5 g5,3 K6,1.5 f5 b f3'),
  { id: 'gruva', navn: 'Gruva', tips: 'Lavt under taket. En steiling ender i hjelmen.', start: [0, 0, 1], maal: [80, 5], brev: [[20, 3], [42, 5], [60, 2.6]],
    jord: V + 'L8 0 C12 0 14 4 18 4 L26 4 C31 4 33 6 38 6 L46 6 C52 6 54 3.600 58 3.600 L62 3.600 C68 3.600 69 6 73 6' + H(86, 6), stein: ['M11 -18 L10 -4 C14 -3 15 .8 19 .8 L26 .8 C31 .8 33 2.6 38 2.6 L46 2.6 C51 2.6 53 .2 58 .2 L62 .2 C68 .2 69 2.200 73 2.200 L76 -18'], pigg: [[23, 1], [42, 2.8], [60, .4]] },
  vei('kamelen', 'Kamelryggen', 'Gass opp, slipp på toppen.', 'f8 h9,2.5 h9,3 b h9,3.4 f4 b h10,3.8 f3 b'),
  vei('gjelet', 'Over gjelet', 'Ta sats, og len deg så du lander rett.', 'f14 k4,1.2 G4,4 K6,1.2 f6 b f6 k4,1.3 G5,4,-.3 K6,1.6 f4 b'),
  vei('taket', 'Pass hodet', 'Taket følger veien. Unngå å steile.', 'f8 T3.2 n8,2 f3 b h10,1.5 f3 o9,2.5 b f3 d10,1.5 T0 f4 b'),
  vei('sopprekka', 'Tre på rad', 'Sikt på neste sopp mens du er i lufta.', 'f12 m9 b4 f12 m10 b5 f12 m9 b4 f8'),
  vei('hyllebrev', 'Brevet på hylla', 'Hopp opp på hylla. Er farten for liten, kjører du under.', 'f14 k4,1.5 t1.5 S2.5,1.8,9 B f16 b f10 k4,1.500 t1.500 S2.500,2,10 B f17 b'),
  vei('drops', 'Store trinn', 'Hold nesa litt oppe når du kjører utfor.', 'f8 t2 f9 b t2.5 f9 b o9,3 f4 t3 f10 b o8,2 b'),
  { id: 'blaais', navn: 'Blåisen', tips: 'På isen får du nesten ikke feste. Ta fart før du kommer dit.', start: [0, 0, 1], maal: [88, -4.500], brev: [[24, -1], [46, -3.4], [70, -.4]],
    jord: V + 'L14 0 L34 0 C39 0 41 -2.400 46 -2.400 C51 -2.400 53 .6 60 .6 L74 .6 C78 .6 79 -3.500 84 -3.500' + H(94, -3.5), is: [[14, -1, 42, 1], [54, -1, 74, 2]] },
  vei('torneveien', 'Tornehekken', 'Rampene kaster deg over tornene, hvis du har litt fart.', 'f14 k3,1 t1 f1.3 p f4 b f10 k3,1 t1 f1.3 p f1 p f6 b f9 k3,1.200 t1.200 f1.300 p f1.500 p f6 b f4'),
  vei('kjeller', 'Kjellertrappa', 'Bratt ned, og fart nok til å komme opp.', 'f8 K8,5 f6 b o9,5 f5 b K8,5 f6 b o9,4.5'),
  vei('vindhaug', 'Medvind', 'Vinden bærer deg over. Hold mopeden rett.', 'f10 k3,.8 v3,-6 g10,5 f6 b f4 o7,2 v2,-7 g12,6,-.5 f6 b'),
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
  ror('slyngen', 'Slyngveien', 'Bratt sving i enden av hver etasje. Snu mopeden og kjør videre ned.', 'M-6 0 L30 0 C38 0 38 9 30 9 L4 9 C-4 9 -4 18 4 18 L34 18', 4.4, { brev: [[22, .4], [66, .4], [104, .4]] }),
  { id: 'sopp', navn: 'Soppskogen', tips: 'Soppene kaster deg rett til værs. Styr mopeden vannrett i lufta.', start: [0, 0, 1], maal: [66, -10], brev: [[14, -5], [27, -6.4], [48, -9.6]],
    jord: V + 'L18 0 L18.500 -4 L32 -4 L32.500 -1 L41 -1 L41.500 -8.400 L52 -8.400 C56 -8.400 58 -9 60 -9' + H(72, -9), sopp: [[14, 0, 12.5], [37, -1, 15]] },
  vei('langhopp', 'Langhoppet', 'Full gass, og hold nesa i ro.', 'f22 k5,1.8 G8,5 K8,1.8 f6 b f14 k5,2 G9,5,1 K8,1 f4 b'),
  vei('dyrtrapp', 'Opp trinnene', 'Vipp forhjulet opp på trinnet, og gi gass.', 'f12 s.8 f7 s.9 f5 b f2 s1 f7 s1 f5 b f2 s1.1 f7 b'),
  ror('himmelhopp', 'Opp er ned', 'Brevet med pil snur tyngden. Vri deg rundt, og kjør i taket.', 'M-6 0 L78 0', 6.4, { brev: [[28, 2, 'opp'], [54, -2, 'ned'], [72, 2]] }),
  { id: 'skaret', navn: 'Vindskaret', tips: 'Vinden bærer deg over juvet, men bare hvis du holder mopeden rett.', start: [0, 0, 1], maal: [82, -5], brev: [[20, -3], [36, -7], [62, -5.4]],
    jord: V + 'L10 0 C15 0 18 -1.500 22 -2.600 L22.500 12 L48 12 L48.500 -4 L64 -4.400 C68 -4.400 70 -4 74 -4' + H(88, -4), vind: [[22, -26, 48, 12, 1, -7.6]], pigg: [[25, 11.7], [29, 11.7], [33, 11.7], [37, 11.7], [41, 11.7], [45, 11.7]] },
  vei('naalehuset', 'Nålehuset', 'Torner over og under. Små bevegelser.', 'f10 T3.6 o8,2 f1 P f4 b n8,2 f3 P h8,1 f3 b f1 P f4 T0 f3 k3,1 t1 f1.5 p f6 b'),
  vei('isrenna', 'Isrenna', 'All farten får du i bakken. Bruk den godt.', 'f8 K9,4 i f7 b i o9,3.5 f4 i n12,3 f4 i b o8,2.5 b'),
  { id: 'roys', navn: 'Steinrøysa', tips: 'Kjør rolig. Hold hjulene i bakken og hodet unna steinene.', start: [0, 0, 1], maal: [78, -3], brev: [[18, -2.4], [38, -3.2], [58, -2.6]],
    jord: V + 'L7 0 L9 -.8 L10.500 -.2 L12.500 -1.300 L14 -.5 L16.500 -1.500 L19.500 -1.400 L21 -.3 L23 -1.100 L25 0 L27 -.9 L29.500 -2 L31.500 -1.200 L34 -2.300 L39.500 -2.200 L41.500 -.9 L43.500 -1.700 L45.500 -.5 L48 -1.600 L50 -.6 L53 -1.800 L55 -1 L57 -1.700 L60 -1.600 L62 -.6 L64.500 -1.900 L67 -1.200 L70 -2.100' + H(84, -2) },
  vei('etasjer', 'To etasjer', 'Ta hylla først, og hent brevene under på vei tilbake.', 'f12 k4,1.6 t1.6 S3,2.4,12 B f9 b f13 k4,1.8 t1.8 S3,2.6,10 B f16', { spor: [[25, -3.500, 0], [32, -2], [33.500, -1], [25, -1.100, 1], [37, -1], [49, -3.500, 2]] }),
  vei('husken', 'Husken', 'Kjør fram og tilbake til farten holder.', 'f2 M f1 o8,7 f4 b', { venstre: 'M-15 -26 L-14 -24 L-14 -6.500 L-11 -6.500 C-6 -6.500 -7 0 -2 0', brev: [[-12.300, -7.500]] }),
  ror('roret', 'Det trange røret', 'Nesten ingen plass til å steile. Rolig med gassen.', 'M-6 0 L10 0 C18 0 20 4 28 4 L36 4 C44 4 46 0 54 0 L60 0 C67 0 69 5 76 5 L90 5', 3, { brev: [[24, .3], [40, .3], [64, .3], [88, .3]] }),
  vei('soppstige', 'Soppstigen', 'Høyt opp for hver sopp. Styr mot kanten.', 'f12 m13 f6 s5 f13 b f3 m13 f6 s5 f13 b f3 m12 f6 s4 f9 b'),
  vei('bruene', 'Bruene', 'Tre bruer over tornene. Brems så vidt på hver.', 'f12 S2.5,0,6 B S11,.4,6 B S19.5,0,6 B G28,6 f8 b f8 k3,.8 G5,5 K5,.8 b'),
  vei('grotta', 'Dryppsteinsgrotta', 'Bratt ned under lavt tak. Hold igjen på bremsen.', 'f8 T3.8 K7,4 f5 b o8,2 f4 K7,4 f5 b o9,3 f3 b T0'),
  vei('motvind', 'Motvind', 'Vinden holder igjen. Du trenger mer fart enn du tror.', 'f20 k4,1.5 v-4,-1 G6,5,.5 K6,1 f6 b f16 k4,1.5 v-5,-2 G6,5,.5 K6,1 f4 b'),
  vei('halvror', 'Halvrøret', 'Opp på den ene siden, så på den andre. Snu i toppen.', 'M f3 k7,5.500 f6 b', { venstre: 'M-19 -26 L-18 -24 L-18 -5.500 L-13 -5.500 C-12 -2.500 -10 0 -6 0', brev: [[-16, -6.600]] }),
]),
gruppe('vanskelig', 'Vanskelig', 'Trange rør, høye vegger og lange fall.', [
  { id: 'dalen', navn: 'Dyrdalen', tips: 'Ta fart fram og tilbake til du kommer opp.', start: [0, 0, 1], maal: [46, -5], brev: [[-5.600, -3.400], [20, 5.4], [39, -5]],
    jord: 'M-9 -30 L-8 -28 L-8 -9 C-8 -3 -5 0 0 0 C6 0 8 6.400 15 6.400 L25 6.400 C33 6.400 33 -4 40 -4' + H(52, -4) },
  vei('stupet', 'Stupet', 'Det er langt ned. Land på begge hjul.', 'f10 t6 f10 b f4 t7 f10 b o10,4 b'),
  { id: 'tonna', navn: 'Tønna', tips: 'Ta fart, og kjør hele runden innvendig. Brevet henger i toppen.', start: [-22, 0, 1], maal: [-20, -1], brev: [[0, -9.500], [-9, 0 - 1.100]], hul: ['M-26 -4.500 L-26 0 L0 0 ' + bue(0, -5.500, 5.500, -90, 170) + ' L-5.500 -4.500'], spor: [[-9, -1.100, 1], [0, -1], [4.500, -5.500], [0, -9.500, 0], [-4, -6], [-14, -1]] },
  vei('bolgedal', 'Vaskebrettet', 'Finn takta. Kjør over toppene, ikke ned i hullene.', 'f12 h5,1.2 h5,1.3 h5,1.4 b h5,1.4 h5,1.5 f3 b h4,1.2 h4,1.2 h4,1.2 f2 b'),
  ror('opptur', 'Heisveien', 'Bratt opp i et rør. Len deg langt framover.', 'M-6 0 L6 0 C16 0 14 -7 24 -7 C34 -7 32 -14 42 -14 L58 -14', 3.8, { brev: [[24, .3], [42, .3], [54, .3]] }),
  vei('tornegangen', 'Tornegangen', 'Hopp, land, og hopp igjen.', 'f14 T5.500 k3,1 t1 f1.500 p f6 k3,1 t1 f1.500 p f1 p f5 b f5 k3,1.200 t1.200 f1.500 p f1.500 p f6 b T0 f3'),
  ror('sidevei', 'Opp langs veggen', 'Pilen peker mot høyre, og da blir veggen til vei.', 'M-6 0 L20 0 C27 0 28 -1 28 -8 L28 -18 C28 -26 34 -24 34 -32 L34 -40 C34 -48 28 -46 28 -54 L28 -66', 4.600, { brev: [[24, .4, 'hoyre'], [44, .3], [62, .3], [82, .3]], maalpkt: [28, -63] }),
  vei('vippehuset', 'Krypkjelleren', 'Lavere tak enn dette finnes ikke. Hold nesa nede.', 'f8 T2.800 h8,1 f2 b h8,1.200 d8,1.200 b f3 o8,2 f3 n8,2 b f3 T0'),
  { id: 'etasjehuset', navn: 'Etasjehuset', tips: 'Ned én etasje om gangen. Snu for hver landing.', start: [-3, 0, 1], maal: [21, 17], brev: [[20, 4.900], [-3, 10.900], [8, 16.900]], hul: ['M-6 -5 L24 -5 L24 18 L-6 18'], stein: ['M-6 0 L13 0 L13 1 L-6 1', 'M4 6 L24 6 L24 7 L4 7', 'M-6 12 L13 12 L13 13 L-6 13'], spor: [[14, -1], [20, 4.900, 0], [5, 5], [2, 9], [-3, 10.900, 1], [12, 11], [16, 15], [8, 16.900, 2]] },
  vei('kast', 'Høyt og langt', 'Langt svev. Bruk vippene til å rette deg opp.', 'f22 k5,3 G9,6 K8,3 f4 b f12 k5,3.200 t3.200 S4,4.200,8 B f20 b'),
  vei('ispiggen', 'Glatt over kanten', 'Fart før isen, og hendene i ro på den.', 'f14 i o9,2 f3 i b i n9,2.500 f3 i G3.500,4 f7 b f3 i h9,1.500 f4 i f3 b'),
  vei('steintrapp', 'Trollsteinene', 'Høye trinn. Forhjulet opp først, så gass.', 'f12 O2,.6 s1.100 f6 b O2,.6 s1.200 f6 b O2,.6 s1.300 f6 b'),
  ror('skruen', 'Skrutrekkeren', 'Fire etasjer ned i et trangt rør.', 'M-6 0 L16 0 C23 0 23 7.500 16 7.500 L4 7.500 C-3 7.500 -3 15 4 15 L16 15 C23 15 23 22.500 16 22.500 L-4 22.500', 3.600, { brev: [[16, .3], [40, .3], [66, .3], [88, .3]] }),
  vei('soppskred', 'Soppskredet', 'Disse soppene kaster deg framover også.', 'f12 m11,2 f1 G9,5 f14 b f4 m12,2 f1 G11,5,-1 f14 b f4 m13,1 f1 G8,6,-3 f10 b'),
  { id: 'heisen', navn: 'Vindheisen', tips: 'La vinden løfte deg, og kjør ut på toppen.', start: [-3, 0, 1], maal: [47, -16], brev: [[8, -1.100], [23, -10], [38, -16.100]], hul: ['M-6 -5 L17 -5 L17 -22 L52 -22 L52 -15 L29 -15 L29 0 L-6 0'], vind: [[17, -16, 29, 0, 0, -14], [17, -22, 29, -16, 4, -9]] },
  vei('flisa', 'Søylegangen', 'Søylene er smale. Finn riktig fart, og hold den.', 'f16 k3,.6 G3.500,6 f3.500 G3.500,6 f3.500 b G3.500,6 f3.500 G4,6,.5 f7 b f5 k3,.6 G3.500,6 f3.500 G3.500,6 f3.500 G3.500,6 f7 b'),
  ror('taksletta', 'Kjøretur i taket', 'Lang tur opp ned, med bølger i taket.', 'M-6 0 L12 0 C20 0 22 3 30 3 C38 3 40 -1 48 -1 L62 -1 C70 -1 72 2 80 2 L92 2', 6, { brev: [[24, 1.800, 'opp'], [58, -1.800], [78, -1.800, 'ned'], [92, 1.600]] }),
  vei('veggen', 'Opp og tilbake', 'Opp på kanten, snu, og ta sats tilbake til hylla.', 'f10 M f12 k7,6 f4 b', { stein: ['M8 -4.600 L24 -4.600 L24 -3.800 L8 -3.800'], brev: [[12, -5.700]], spor: [[27, -5], [33, -7.100, 0], [29, -7.500], [21, -6], [12, -5.700, 1], [6, -3]] }),
  vei('katapult', 'Katapulten', 'Brattere rampe, høyere hylle.', 'f24 k5,3.500 t3.500 S3,6,8 B f18 b f14 k5,3.500 t3.500 S3,6.500,8 B f16'),
  { id: 'sjakten', navn: 'Sjakten', tips: 'Rett ned, og så tilbake samme vei som du kom.', start: [-3, 0, 1], maal: [3, 9], brev: [[24, -1.100], [35, 8.900], [16, 8.900]], hul: ['M-6 -4.500 L38 -4.500 L38 10 L0 10 L0 5.500 L31 5.500 L31 0 L-6 0'], spor: [[24, -1.100, 0], [33.500, 3], [35, 8.900, 1], [16, 8.900, 2]] },
]),
gruppe('ekspert', 'Ekspert', 'Her må alt du kan, brukes samtidig.', [
  { id: 'lokka', navn: 'Trollsvingen', tips: 'Ta fart opp veggen, len deg framover i lufta, og land på hylla over deg.', start: [0, 0, 1], maal: [17.500, -7], brev: [[34, -1], [51.400, -6], [30, -7]],
    jord: V + 'L40 0 C48 0 52 -3 52 -8 L51 -13 L53 -20 l1 -2', stein: ['M14 -6 L41 -6 L42.500 -5.400 L41 -4.800 L18 -4.600 L14 -5.200'], pigg: [[24, -4.4], [29, -4.4]] },
  ror('snorkel', 'Snorkelen', 'Tyngden følger røret rundt svingen. Følg pilene.', 'M-6 0 L30 0 C40 0 40 -11 30 -11 L-2 -11', 4.800, { brev: [[34, 1, 'hoyre'], [49, 1, 'opp'], [68, .6], [76, 0]] }),
  vei('klatring', 'Klatreveggen', 'Få forhjulet over kanten, og dra deg opp.', 'f12 O2,.8 s1.500 f7 b O2,.8 s1.700 f7 b O2,.8 s1.800 f7 b'),
  ror('trangt', 'Nåløyet', 'Røret er så vidt høyere enn deg.', 'M-6 0 L6 0 C13 0 14 3 21 3 C28 3 29 -1 36 -1 C43 -1 44 3 51 3 C58 3 59 8 66 8 C73 8 74 4 81 4 L92 4', 2.750, { brev: [[24, .2], [40, .2], [56, .2], [74, .2], [92, .2]] }),
  vei('tilbakeigjen', 'Hele veien hjem', 'Alle hoppene må tas to ganger.', 'f3 M f15 k4,1.300 G4,4 K4,1.300 f9 b f9 k4,1.300 G4.500,4 K4,1.300 f9 b f7'),
  { id: 'toppen', navn: 'Siste post til toppen', tips: 'Alt du har lært, på én tur.', start: [0, 0, 1], maal: [116, -19], brev: [[20, -4.6], [41, -9.6], [60, -8.200], [95, -17.2]],
    jord: V + 'L10 0 C14 0 16 -1 19 -2 L19.500 6 L26 6 L26.500 -1 C30 -1 31 -1 34 -1 L36 -1 L36.500 -8.500 L46 -8.500 C50 -8.500 52 -7 56 -7 L66 -7 C70 -7 71 -9 75 -9 L87 -9 L87.500 -16 L99 -16 C104 -16 105 -18 109 -18' + H(121, -18), sopp: [[32, -1, 15.5], [81, -9, 14.5]], is: [[54, -8, 68, -6]], pigg: [[21.5, 5.7], [24, 5.7]] },
  { id: 'fossen', navn: 'Fossesteinene', tips: 'Skrå hyller hele veien ned. Brems tidlig.', start: [-3, 0, 1], maal: [21, 26], brev: [[21, 6.500], [-2, 14.500], [21, 22]], hul: ['M-6 -6 L25 -6 L25 27 L-6 27'], stein: ['M-6 0 L2 0 L13 1.600 L13 2.400 L-6 2.400', 'M5 9.500 L16 8 L25 8 L25 10.500 L5 10.500', 'M-6 16 L3 16 L14 17.600 L14 18.500 L-6 18.500'], spor: [[14, 2], [21, 6.500, 0], [4, 10], [-2, 14.500, 1], [15, 18], [21, 22, 2]] },
  vei('nalhull', 'Sytråden', 'Torner annenhver gang oppe og nede.', 'f12 T4.600 f4 k2,.6 t.6 f1.200 p f6 P f5 k2,.6 t.6 f1.200 p f6 P f3 b f3 k2,.6 t.6 f1.200 p f6 P f4 b T0 f3'),
  vei('soppkjede', 'Fra sopp til sopp', 'Sopp på hver søyle, og torner imellom.', 'f12 m9,1 f1 G8,5 f5 m9,1 f1 G8,5,-.500 f6 b f1 m9,1 f1 G9,5,-.500 f5 m9,1 f1 G8,5,-1 f10 b'),
  vei('orkan', 'Orkanen', 'Vinden vil ha deg oppover. Hold igjen.', 'f16 k3,.8 v2,-7.500 G14,8 f9 b f12 k3,.8 v-3,-6 G8,8,.500 f8 b f4'),
  { id: 'vektlos', navn: 'Tyngdeløst', tips: 'Fire piler i samme rom. Tenk ut veien før du kjører.', start: [-9, 10, 1], maal: [-8, 9], brev: [[8, 8.600, 'hoyre'], [8.600, -8, 'opp'], [-8, -8.600, 'venstre'], [-8.600, 2, 'ned']], hul: ['M-12 -7 C-12 -9.500 -9.500 -10 -7 -10 L7 -10 C9.500 -10 10 -9.500 10 -7 L10 7 C10 9.500 9.500 10 7 10 L-12 10'], stein: ['M-3 -4 L3 -4 L4 -3 L4 3 L3 4 L-3 4 L-4 3 L-4 -3'] },
  ror('bolgeror', 'Berg-og-dal-røret', 'Bratt opp og bratt ned i ett rør.', 'M-6 0 L8 0 C16 0 14 7 22 7 C30 7 28 0 36 0 C44 0 42 7 50 7 C58 7 56 0 64 0 L76 0', 3.600, { brev: [[28, .3], [48, .3], [68, .3], [84, .3]] }),
  vei('spranget', 'Det lange spranget', 'Alt du har av fart, og litt til.', 'f34 k6,2.600 G13,7 K8,2.600 f6 b f24 k6,2.800 G13,7,.5 K8,2.300 f4 b'),
  vei('isstup', 'Isstupet', 'Is, stup og torner. Bruk farten, ikke bremsen.', 'f12 i o8,2 f2 i t5 f7 b f3 i f6 i k3,.8 G5,4 f7 b i n8,3 f3 i f5 b'),
  ror('tyngdeslalom', 'Tyngdeslalåm', 'Gulv, tak, gulv, tak. Vri deg i tide.', 'M-6 0 L108 0', 6.800, { brev: [[26, 2.200, 'opp'], [48, -2.200, 'ned'], [70, 2.200, 'opp'], [92, -2.200, 'ned'], [106, 2.200]] }),
  vei('hyllevei', 'Hylleveien', 'Hylle etter hylle, med torner under.', 'f18 k4,1.200 S3,.6,5 B S11,1.400,5 B S19,2.200,5 B G30,8,-1 f6 b'),
]),
gruppe('mester', 'Mester', 'For dem som aldri gir opp.', [
  ror('snegla', 'Sneglehuset', 'Rundt og rundt innover. Tyngden følger med på veien.', 'M-6 0 L26 0 C34 0 36 -2 36 -10 L36 -18 C36 -26 34 -28 26 -28 L10 -28 C2 -28 0 -26 0 -18 C0 -10 2 -8 10 -8 L20 -8 C26 -8 27 -10 27 -14 C27 -18 26 -19 21 -19 L12 -19', 4.600, { brev: [[31, .8, 'hoyre'], [54, .8, 'opp'], [82, .8, 'venstre'], [102, .8, 'ned'], [124, .8, 'hoyre'], [138, .6]], vei: 1, maalpkt: [14, -18] }),
  vei('mesterhopp', 'Tre lange', 'Tre lange hopp uten pause.', 'f30 k6,2.600 G12,7 K8,2.600 f4 b f16 k6,2.600 G12,7 K8,2.600 f4 b f16 k6,2.600 G12,7 K8,2.600 b'),
  ror('mark', 'Meitemarken', 'Trangt, bratt og langt.', 'M-6 0 L6 0 C14 0 12 6 20 6 C28 6 26 -1 34 -1 C42 -1 40 7 48 7 L54 7 C62 7 60 1 68 1 C76 1 74 8 82 8 L94 8', 2.900, { brev: [[26, .2], [48, .2], [78, .2], [104, .2]] }),
  { id: 'ringen', navn: 'Ringen', tips: 'Én runde rundt steinen, og så ut igjen samme vei.', start: [-26, 0, 1], maal: [-24, -1], brev: [[3.500, -1, 'hoyre'], [7.400, -11, 'opp'], [-3.500, -15.400, 'venstre'], [-7, -5.500, 'ned']], hul: ['M-30 -4.500 L-30 0 L0 0 ' + bue(0, -8.500, 8.500, -90, 208, 36)], stein: ['M4 -8.500 ' + bue(0, -8.500, 4, 0, 345, 23)], spor: [[3.500, -1, 0], [7.400, -11, 1], [-3.500, -15.400, 2], [-7, -5.500, 3], [-14, -1]] },
  vei('klippen', 'Høyklippen', 'Trinn, hyller og torner om hverandre.', 'f14 O2,.8 s1.600 f8 b k3,1 G5,5 K4,1 f6 O2,.8 s1.700 f7 b f6 k4,2 t2 S3,3.500,6 B f16 b'),
  ror('kjelleren', 'Fem etasjer', 'Langt ned i mørket, etasje for etasje.', 'M-6 0 L20 0 C26 0 26 6.500 20 6.500 L4 6.500 C-2 6.500 -2 13 4 13 L20 13 C26 13 26 19.500 20 19.500 L4 19.500 C-2 19.500 -2 26 4 26 L26 26', 3.300, { brev: [[18, .3], [44, .3], [70, .3], [94, .3], [120, .3]] }),
  vei('uvaer', 'Uvær på fjellet', 'Is, vind og torner på samme tur.', 'f14 i o8,2 f3 i b k3,.8 v2,-7 G11,7 f6 b i n9,3 f3 i G4,4 f8 b k3,1 t1 f1.500 p f1.500 p f6 b'),
  ror('pilregn', 'Pilregnet', 'Seks piler. Vær klar før du tar den neste.', 'M-6 0 L10 0 C18 0 20 -4 28 -4 C36 -4 38 2 46 2 L60 2 C68 2 70 -3 78 -3 L104 -3', 6.400, { brev: [[20, 2, 'opp'], [38, -2, 'ned'], [56, 2, 'opp'], [74, -2, 'ned'], [92, 2, 'opp'], [108, -2, 'ned']] }),
  { id: 'taarnet', navn: 'Tårnet', tips: 'Opp i vinden, ned gjennom hullene, og hjem til porten.', start: [-3, 0, 1], maal: [2, -1], brev: [[23, -8], [40, -18.100], [52, -9.100], [40, -1.100]], hul: ['M-6 -5 L17 -5 L17 -26 L56 -26 L56 0 L-6 0'], stein: ['M29 -17 L46 -17 L46 -16 L30 -16 L30 -5 L29 -5', 'M37 -8 L56 -8 L56 -7 L37 -7'], vind: [[17, -18, 29, -6, 0, -15], [17, -26, 29, -18, 4, -8]], spor: [[23, -8, 0], [30, -20], [40, -18.100, 1], [50, -14], [52, -9.100, 2], [35, -6], [40, -1.100, 3], [20, -1]] },
  vei('tornerosa', 'Tornehagen', 'Ett galt vipp, så er det over.', 'f14 T5 k3,1 t1 f1.500 p f1.500 p f6 P f3 b f3 k3,1 t1 f1.500 p f1.500 p f6 P f2 b T0 f8 k4,1.300 G6,5 K5,1.300 f6 b'),
  ror('spiralen', 'Dypet', 'Røret snur seg under deg hele veien.', 'M-6 0 L24 0 C32 0 34 2 34 10 L34 22 C34 30 32 32 24 32 L6 32 C-2 32 -4 30 -4 22 L-4 16 C-4 10 -2 9 4 9 L18 9 C23 9 24 10 24 15 C24 21 22 22 16 22 L8 22', 4.600, { brev: [[24, .4], [52, -.4], [84, -.4, 'venstre'], [104, -.4, 'opp'], [120, -.4, 'hoyre'], [131, -.6, 'ned']], vei: 1 }),
  vei('finalen', 'Den siste posten', 'Alt på én gang. Lykke til.', 'f16 k4,1.300 G5,5 K5,1.300 f6 b O2,.8 s1.500 f8 T3.400 h8,1.200 f2 P f4 b T0 f8 m13,3 f1 G9,6,-3 f7 b i n9,3 f3 i G4,4 f8 k4,2 t2 S3,3.500,7 B f18 b'),
]),
];
Baner.Grupper = Grupper;
if (typeof module !== 'undefined' && module.exports) module.exports = Baner; else rot.Baner = Baner;
})(typeof self !== 'undefined' ? self : globalThis);
