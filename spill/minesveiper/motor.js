// Minesveiper for to: reglene og datamaskinen. Virker på siden, i en egen tråd (Worker) og i Node.
//
// Begge leter etter miner på det samme brettet. Finner du en, får du ett poeng og fortsetter. Bommer du, åpnes ruta (og alt
// det tomme rundt), og turen går videre. Den som ligger under, kan én gang bombe 5 x 5 ruter. Flest miner vinner.
//
// Et trekk er en tekst: «34» åpner rute 34, «b34» bomber rundt den. Rutene er nummerert linje for linje fra øverst til venstre.
// «Kartet» er én tegn per rute: x er mine, 0–8 tallet i ruta, og . noe vi ikke vet (det tjenesten ikke har avslørt ennå).
(function (rot) {
'use strict';
// Brettene: b ruter bortover, h nedover og m miner, alltid et oddetall. Rundt 15 % miner gir store tomme områder å åpne.
const STR = { a: { b: 10, h: 10, m: 15 }, b: { b: 16, h: 16, m: 39 }, c: { b: 22, h: 22, m: 73 }, d: { b: 16, h: 8, m: 19 }, e: { b: 24, h: 12, m: 43 }, f: { b: 30, h: 16, m: 73 },
  l: { b: 16, h: 16, m: 51 }, s: { b: 10, h: 10, m: 21 } };   // de to første brettene, med flere miner: bare for spill som alt er i gang
const ERSTATT = { l: 'b', s: 'a' };               // brettet man får neste gang i stedet
const NIVAA = [{ navn: 'Nybegynner' }, { navn: 'Lett' }, { navn: 'Middels' }, { navn: 'Sterk' }, { navn: 'Mester' }];
const SKJULT = -1, MINE = 9;                      // i brettet: -1 skjult, 0–8 åpnet, 9 mine funnet av spiller 0, 10 av spiller 1

const huskNabo = {};
function naboer(o) { // o er noe med b og h: et brett i STR eller en Stilling
  const n = o.b + 'x' + o.h; if (huskNabo[n]) return huskNabo[n];
  const ut = []; for (let i = 0; i < o.b * o.h; i++) ut.push(rundt(o, i, 1).filter(x => x !== i));
  return huskNabo[n] = ut;
}
function rundt({ b, h }, i, r) { // rutene høyst r unna, uten det som er utenfor brettet
  const y = Math.floor(i / b), x = i % b, ut = [];
  for (let v = Math.max(0, y - r); v <= Math.min(h - 1, y + r); v++) for (let u = Math.max(0, x - r); u <= Math.min(b - 1, x + r); u++) ut.push(v * b + u);
  return ut;
}
const omraade = (o, i) => rundt(o, i, 2);         // det bomben tar
function lagKart(str, tilf = Math.random) {
  const { b, h, m } = STR[str], n = b * h, alle = Array.from({ length: n }, (_, i) => i);
  for (let i = 0; i < m; i++) { const j = i + Math.floor(tilf() * (n - i)); [alle[i], alle[j]] = [alle[j], alle[i]]; }
  return tegnKart(str, new Set(alle.slice(0, m)));
}
const tegnKart = (str, mine) => naboer(STR[str]).map((nb, i) => mine.has(i) ? 'x' : nb.filter(x => mine.has(x)).length).join('');
// Det første trykket i et parti treffer aldri en mine: ligger det en der, flyttes den til en tilfeldig ledig rute.
function tryggStart(kart, str, felt, tilf = Math.random) {
  if (kart[felt] !== 'x') return kart; const mine = new Set(), ledig = []; [...kart].forEach((c, i) => c === 'x' ? mine.add(i) : ledig.push(i));
  mine.delete(felt); mine.add(ledig[Math.floor(tilf() * ledig.length)]); return tegnKart(str, mine);
}

class Stilling {
  constructor(str, start) {
    this.str = str; this.b = STR[str].b; this.h = STR[str].h; this.brett = new Array(this.b * this.h).fill(SKJULT);
    this.poeng = [0, 0]; this.bombe = [true, true]; this.tur = start; this.antall = 0; this.vinner = -1;
  }
  get maal() { return (STR[this.str].m + 1) / 2; }
  get igjen() { return STR[this.str].m - this.poeng[0] - this.poeng[1]; }
  kanBombe(hvem = this.tur) { return this.vinner < 0 && this.bombe[hvem] && this.poeng[hvem] < this.poeng[1 - hvem]; }
  lovlig(t) {
    const m = /^(b?)(\d{1,3})$/.exec(t), i = m ? +m[2] : -1;
    if (!m || this.vinner >= 0 || i >= this.brett.length) return false;
    return m[1] ? this.kanBombe() && omraade(this, i).some(x => this.brett[x] === SKJULT) : this.brett[i] === SKJULT;
  }
  // Gjør trekket. Gir hvem, minene som ble funnet og rutene som ble åpnet, med avstanden fra der man trykket.
  gjor(t, kart) {
    if (!this.lovlig(t)) return null;
    const bombe = t[0] === 'b', felt = +t.slice(bombe ? 1 : 0), hvem = this.tur, nb = naboer(this), miner = [], aapnet = [];
    let ko = bombe ? omraade(this, felt).filter(i => this.brett[i] === SKJULT) : [felt];
    if (ko.some(i => kart[i] === '.')) return null;
    for (let d = 0; ko.length; d++) {
      const neste = [];
      for (const i of ko) {
        if (this.brett[i] !== SKJULT) continue;
        if (kart[i] === 'x') { this.brett[i] = MINE + hvem; miner.push(i); continue; }
        this.brett[i] = +kart[i]; aapnet.push([i, d]);
        if (kart[i] === '0') for (const j of nb[i]) if (this.brett[j] === SKJULT) neste.push(j);
      }
      ko = neste;
    }
    if (bombe) this.bombe[hvem] = false;
    this.poeng[hvem] += miner.length; this.antall++;
    if (this.poeng[hvem] >= this.maal) this.vinner = hvem; else if (!miner.length) this.tur = 1 - hvem;
    return { hvem, felt, bombe, miner, aapnet };
  }
  kopi() { const k = Object.create(Stilling.prototype); Object.assign(k, this, { brett: [...this.brett], poeng: [...this.poeng], bombe: [...this.bombe] }); return k; }
}
// Bare det begge spillerne ser. Datamaskinen får dette og aldri kartet.
const synlig = s => ({ str: s.str, brett: [...s.brett], poeng: [...s.poeng], bombe: [...s.bombe], tur: s.tur });
const fraSynlig = o => Object.assign(new Stilling(o.str, o.tur), { brett: [...o.brett], poeng: [...o.poeng], bombe: [...o.bombe] });

/* ============================ Sannsynligheter ============================
   Alle måtene minene kan ligge på, gitt tallene som er åpnet, er like sannsynlige. De telles nøyaktig:
   ruter som inngår i de samme tallene, slås sammen til grupper, gruppene tas én om gangen, og vi husker bare hvor mange miner
   hvert tall ennå mangler. Til slutt legges resten av minene i rutene ingen tall sier noe om. */
const C = []; for (let n = 0; n <= Math.max(...Object.values(STR).map(o => o.b * o.h)); n++) { C[n] = new Float64Array(n + 1); C[n][0] = C[n][n] = 1; for (let k = 1; k < n; k++) C[n][k] = C[n - 1][k - 1] + C[n - 1][k]; }
const velgK = (n, k) => k < 0 || k > n ? 0 : C[n][k];
const gang = (a, b) => { const ut = new Array(a.length + b.length - 1).fill(0); for (let i = 0; i < a.length; i++) if (a[i]) for (let j = 0; j < b.length; j++) ut[i + j] += a[i] * b[j]; return ut; };
const leggTil = (a, b, f, sk) => { for (let i = 0; i < b.length; i++) if (b[i]) a[i + sk] = (a[i + sk] || 0) + f * b[i]; };

function tallene(s) { // hvert åpnet tall med skjulte naboer: hvor mange miner som mangler, og hvor de kan ligge
  const nb = naboer(s), ut = [];
  s.brett.forEach((v, i) => { if (v < 1 || v > 8) return; let mangler = v; const skjult = []; for (const j of nb[i]) if (s.brett[j] >= MINE) mangler--; else if (s.brett[j] === SKJULT) skjult.push(j); if (skjult.length) ut.push({ i, mangler, skjult }); });
  return ut;
}
const GRENSE = 40000;
function analyser(s) { // { p: sjansen for mine i hver skjult rute, vekt: hvor mange måter det kan være på } eller null
  const T = tallene(s), igjen = s.igjen, hvilke = new Map(); let arbeid = 0;
  T.forEach((t, k) => t.skjult.forEach(i => { if (!hvilke.has(i)) hvilke.set(i, []); hvilke.get(i).push(k); }));
  const grupper = new Map(); for (const [i, l] of hvilke) { const n = l.join(); if (!grupper.has(n)) grupper.set(n, { ruter: [], tall: l }); grupper.get(n).ruter.push(i); }
  const G = [...grupper.values()], fri = []; s.brett.forEach((v, i) => { if (v === SKJULT && !hvilke.has(i)) fri.push(i); });
  const avTall = T.map(() => []); G.forEach((g, k) => g.tall.forEach(t => avTall[t].push(k)));
  // Deler av brettet som ikke henger sammen, regnes hver for seg. Rekkefølgen holder få tall åpne om gangen.
  const tatt = new Set(), deler = [];
  for (let a = 0; a < G.length; a++) {
    if (tatt.has(a)) continue; const rekke = [], aapne = new Map(), kant = new Set([a]);
    while (kant.size) {
      let best = -1, bv = 1e9; for (const g of kant) { let nye = 0; for (const t of G[g].tall) { if (!aapne.has(t)) nye++; else if (aapne.get(t) === 1) nye--; } if (nye < bv) { bv = nye; best = g; } }
      kant.delete(best); tatt.add(best); rekke.push(best);
      for (const t of G[best].tall) { aapne.set(t, (aapne.has(t) ? aapne.get(t) : avTall[t].length) - 1); for (const g of avTall[t]) if (!tatt.has(g)) kant.add(g); }
    }
    deler.push(rekke);
  }
  const losDel = rekke => {
    const siste = new Map(); rekke.forEach((g, k) => G[g].tall.forEach(t => siste.set(t, k)));
    const lag = [[]], sett = new Set(); // hvilke tall som er åpne etter hvert steg
    rekke.forEach((g, k) => { G[g].tall.forEach(t => sett.add(t)); for (const t of [...sett]) if (siste.get(t) === k) sett.delete(t); lag.push([...sett]); });
    const bak = rekke.map(() => new Map()); bak.push(new Map([['', [1]]]));
    const videre = (k, st) => { // alle måtene å fylle gruppe k på
      const g = G[rekke[k]], naa = {}; lag[k].forEach((t, j) => naa[t] = st[j]); let maks = g.ruter.length; for (const t of g.tall) { if (naa[t] === undefined) naa[t] = T[t].mangler; maks = Math.min(maks, naa[t]); }
      const ut = []; for (let m = 0; m <= maks; m++) { if (g.tall.some(t => siste.get(t) === k && naa[t] !== m)) continue; ut.push([m, lag[k + 1].map(t => g.tall.includes(t) ? naa[t] - m : naa[t])]); }
      return ut;
    };
    const rest = (k, st) => {
      const n = st.join(), h = bak[k].get(n); if (h) return h; if (++arbeid > GRENSE) throw 0;
      const ut = []; for (const [m, ny] of videre(k, st)) leggTil(ut, rest(k + 1, ny), velgK(G[rekke[k]].ruter.length, m), m);
      for (let i = 0; i < ut.length; i++) ut[i] = ut[i] || 0; bak[k].set(n, ut); return ut;
    };
    const total = rest(0, []); let frem = new Map([['', [[], [1]]]]); const vent = [];
    for (let k = 0; k < rekke.length; k++) { // forfra, og sammen med det bakfra: ventet antall miner i hver gruppe
      const neste = new Map(), e = [], str = G[rekke[k]].ruter.length;
      for (const [st, w] of frem.values()) for (const [m, ny] of videre(k, st)) {
        const r = bak[k + 1].get(ny.join()); if (!r || !r.length) continue; const c = velgK(str, m); if (m) leggTil(e, gang(w, r), c * m, m);
        const n = ny.join(); if (!neste.has(n)) neste.set(n, [ny, []]); leggTil(neste.get(n)[1], w, c, m); const v = neste.get(n)[1]; for (let i = 0; i < v.length; i++) v[i] = v[i] || 0;
      }
      vent.push(e); frem = neste;
    }
    return { rekke, total, vent };
  };
  let D; try { D = deler.map(losDel); } catch { return null; }
  const foran = [[1]], bakre = [[1]]; D.forEach(d => foran.push(gang(foran[foran.length - 1], d.total.length ? d.total : [0]))); [...D].reverse().forEach(d => bakre.push(gang(bakre[bakre.length - 1], d.total.length ? d.total : [0])));
  const alt = foran[D.length]; let vekt = 0, friV = 0; alt.forEach((w, k) => { const x = w * velgK(fri.length, igjen - k); vekt += x; friV += x * (igjen - k); });
  if (!(vekt > 0)) return { p: [], vekt: 0 };
  const p = new Array(s.brett.length).fill(0); fri.forEach(i => p[i] = friV / vekt / fri.length);
  D.forEach((d, k) => {
    const andre = gang(foran[k], bakre[D.length - 1 - k]), W = j => { let x = 0; andre.forEach((w, o) => x += w * velgK(fri.length, igjen - j - o)); return x; }, w = d.total.map((_, j) => W(j));
    d.rekke.forEach((g, q) => { let x = 0; d.vent[q].forEach((e, j) => { if (e) x += e * (w[j] === undefined ? W(j) : w[j]); }); const v = x / vekt / G[g].ruter.length; for (const i of G[g].ruter) p[i] = v; });
  });
  return { p, vekt, fri: fri.length };
}
function anslag(s) { // som et menneske: ser på ett tall om gangen
  const p = new Array(s.brett.length).fill(-1), sikre = new Set(), tomme = new Set(), T = tallene(s); let skjulte = 0; s.brett.forEach(v => { if (v === SKJULT) skjulte++; });
  for (const t of T) { const v = t.mangler / t.skjult.length; for (const i of t.skjult) { if (v >= 1) sikre.add(i); if (v <= 0) tomme.add(i); p[i] = Math.max(p[i], v); } }
  s.brett.forEach((v, i) => { if (v === SKJULT) p[i] = tomme.has(i) ? 0 : p[i] < 0 ? s.igjen / skjulte : p[i]; });
  return { p, sikre: [...sikre] };
}

/* ============================ Datamaskinen ============================ */
function besteBombe(s, p) { let best = -1, bv = -1; s.brett.forEach((_, i) => { let v = 0, n = 0; for (const j of omraade(s, i)) if (s.brett[j] === SKJULT) { v += p[j]; n++; } if (n && v > bv + 1e-9) { bv = v; best = i; } }); return { felt: best, venter: bv }; }
function velg(syn, nivaa, tilf = Math.random) {
  const s = fraSynlig(syn), skjult = []; s.brett.forEach((v, i) => { if (v === SKJULT) skjult.push(i); }); if (!skjult.length) return null;
  const en = l => l[Math.floor(tilf() * l.length)], bak = s.poeng[1 - s.tur] - s.poeng[s.tur], motMangler = s.maal - s.poeng[1 - s.tur], kan = s.kanBombe(), { b, h, m } = STR[s.str], snitt = 25 * m / (b * h), del = x => Math.max(1, Math.round(x * m)); // snitt: så mange miner 5 x 5 ruter har i gjennomsnitt
  const svar = (i, p) => ({ trekk: String(i), p: p[i] }), bomb = (b, p) => ({ trekk: 'b' + b.felt, p: Math.min(1, b.venter) });
  if (nivaa <= 2) {
    const { p, sikre } = anslag(s);
    if (kan && (nivaa === 0 ? tilf() < .1 : bak >= del(.08))) return bomb(nivaa < 2 ? { felt: en(skjult), venter: 0 } : besteBombe(s, p), p);
    if (sikre.length && tilf() < [.45, .85, 1][nivaa]) return svar(en(sikre), p);
    if (tilf() < [.75, .3, 0][nivaa]) return svar(en(skjult), p);
    const maks = Math.max(...skjult.filter(i => nivaa === 2 || !sikre.includes(i)).map(i => p[i]), 0); return svar(en(skjult.filter(i => p[i] >= maks - [.25, .12, 1e-9][nivaa])), p);
  }
  const a = analyser(s), p = a ? a.p : anslag(s).p, topp = Math.max(...skjult.map(i => p[i])), sikre = skjult.filter(i => p[i] > 1 - 1e-9), like = skjult.filter(i => p[i] > topp - 1e-9);
  if (kan) {
    const o = besteBombe(s, p.map((x, i) => x > 1 - 1e-9 && s.brett[i] === SKJULT ? 0 : x)); // de sikre får vi uansett
    if (o.venter > 1e-9 && (nivaa === 3 ? bak >= del(.1) || motMangler <= del(.12) : o.venter >= 1.3 * snitt || motMangler <= del(.1) || (sikre.length >= bak && o.venter >= .8 * snitt) || (s.igjen < .4 * m && o.venter >= .6 * snitt))) return bomb(o, p);
  }
  if (sikre.length) return svar(en(sikre), p);
  if (nivaa === 3 || !a) return svar(en(like), p);
  // Mester: hva får jeg hvis det er en mine, og hva gir jeg motstanderen hvis det ikke er det?
  const verdi = t => { const x = analyser(t); if (!x) return [1, 1]; let sikkert = 0, best = 0; t.brett.forEach((v, i) => { if (v !== SKJULT) return; if (x.p[i] > 1 - 1e-9) sikkert++; else if (x.p[i] > best) best = x.p[i]; }); return [x.vekt, sikkert + best]; };
  const sett = new Map(); for (const i of [...skjult].sort(() => tilf() - .5)) { const n = p[i].toFixed(5); if (!sett.has(n)) sett.set(n, []); if (sett.get(n).length < 3) sett.get(n).push(i); }
  const kandidater = [...sett.entries()].sort((x, y) => y[0] - x[0]).slice(0, 5).flatMap(x => x[1]); for (const i of sett.get((0).toFixed(5)) || []) if (!kandidater.includes(i)) kandidater.push(i);
  let best = null, bv = -1e9; const nb = naboer(s), slutt = Date.now() + 1500;
  for (const i of kandidater) {
    let v = 0;
    if (p[i] > 1e-9) { const t = s.kopi(); t.brett[i] = MINE + s.tur; t.poeng[s.tur]++; v += p[i] * (1 + verdi(t)[1]); }
    const funnet = nb[i].filter(j => s.brett[j] >= MINE).length, ukjent = nb[i].filter(j => s.brett[j] === SKJULT).length;
    for (let n = funnet; n <= funnet + ukjent; n++) { const t = s.kopi(); t.brett[i] = n; const [w, g] = verdi(t); if (w) v -= w / a.vekt * (g + (n ? 0 : .5)); }
    if (v > bv + 1e-9) { bv = v; best = i; } if (Date.now() > slutt) break;
  }
  return svar(best, p);
}
const tips = syn => { const s = fraSynlig(syn), a = analyser(s), p = a ? a.p : anslag(s).p; let best = -1; s.brett.forEach((v, i) => { if (v === SKJULT && (best < 0 || p[i] > p[best] + 1e-9)) best = i; }); return { trekk: String(best), p: p[best] }; };

const Motor = { STR, ERSTATT, NIVAA, SKJULT, MINE, Stilling, naboer, omraade, lagKart, tryggStart, synlig, fraSynlig, analyser, anslag, velg, tips };
if (typeof module !== 'undefined' && module.exports) module.exports = Motor;
else if (typeof document === 'undefined') rot.onmessage = e => { const { id, syn, nivaa } = e.data; rot.postMessage({ id, svar: nivaa === 'tips' ? tips(syn) : velg(syn, nivaa) }); };
else rot.Motor = Motor;
})(typeof self !== 'undefined' ? self : globalThis);
