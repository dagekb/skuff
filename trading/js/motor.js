// Motoren til trading-boten på skuff.no: indikatorer, strategi, risiko, gebyrer og regnskap.
// Samme fil brukes av boten (Node, trading/bot/bot.js) og av dashbordet i nettleseren (backtest og visning),
// så papirhandel, backtest og (senere) ekte handel på Binance regner helt likt.
(function (rot, lag) {
  if (typeof module === 'object' && module.exports) module.exports = lag();
  else rot.MOTOR = lag();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const MIN = 60000;
  const TIME = 60 * MIN;
  const INTERVALL_MS = { '1m': MIN, '5m': 5 * MIN, '15m': 15 * MIN, '30m': 30 * MIN, '1h': TIME, '2h': 2 * TIME, '4h': 4 * TIME };

  // Standardverdier. innstillinger.json overstyrer det som står der.
  const STANDARD = {
    aktiv: true,
    modus: 'papir',              // papir | testnet | live
    startkapital: 1000,
    valuta: 'USDT',
    mynter: ['BTCUSDT', 'ETHUSDT', 'XRPUSDT', 'BNBUSDT'],
    strategi: {
      intervall: '1h',
      emaRask: 21, emaSakte: 55, emaTrend: 200,
      rsiLengde: 14, atrLengde: 14,
      tilbaketrekk: true, rsiKjop: 40, rsiBekreft: 50, rsiVindu: 6,
      utbrudd: false, utbruddLengde: 48, volumFaktor: 1.5,
      bunnkjop: false, bbLengde: 20, bbBredde: 2, rsiBunn: 28, bunnMaksUnderTrend: 0.03,
      stoppAtr: 2, malAtr: 4, trailStartR: 1, trailAtr: 2.5,
      maksTimer: 24, trendBrudd: false,
      minMalVsKost: 3
    },
    risiko: {
      risikoPerHandel: 0.01,     // andel av verdien man tåler å tape på én handel (inkl. gebyrer)
      maksAndelPerMynt: 0.3,     // høyst så stor andel av verdien i én mynt
      maksPosisjoner: 4,
      kontantReserve: 0.02,
      dagligTapsgrense: 0.03,    // ingen nye kjøp resten av dagen etter så stort fall fra dagens start
      maksNedgang: 0.2,          // nødstopp: ingen nye kjøp etter så stort fall fra toppen
      pauseEtterTapTimer: 2      // ingen nytt kjøp i samme mynt så lenge etter en tapshandel
    },
    gebyr: { taker: 0.001, maker: 0.001, bnbRabatt: false },  // Binance spot, vanlig bruker (VIP 0)
    slure: 0.0003                // ekstra prisavvik på markedsordre, i tillegg til kjøps-/salgskurs
  };

  function erObjekt(x) { return x && typeof x === 'object' && !Array.isArray(x); }
  function flett(a, b) {
    const ut = Array.isArray(a) ? a.slice() : Object.assign({}, a);
    if (!erObjekt(b)) return ut;
    for (const k of Object.keys(b)) ut[k] = erObjekt(a && a[k]) && erObjekt(b[k]) ? flett(a[k], b[k]) : b[k];
    return ut;
  }
  function medStandard(cfg) { return flett(STANDARD, cfg || {}); }

  function basis(sym) { return sym.replace(/(USDT|USDC|FDUSD|BUSD)$/, ''); }
  function intervallMs(cfg) { return INTERVALL_MS[cfg.strategi.intervall] || TIME; }

  let osloFmt = null;
  function osloDato(t) {
    osloFmt = osloFmt || new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Oslo', year: 'numeric', month: '2-digit', day: '2-digit' });
    return osloFmt.format(new Date(t));
  }

  // ---------- Indikatorer (tabeller like lange som lysene, null før de har nok data) ----------

  function tom(n) { return new Array(n).fill(null); }

  function ema(v, n) {
    const ut = tom(v.length);
    if (v.length < n) return ut;
    let s = 0;
    for (let i = 0; i < n; i++) s += v[i];
    let e = s / n;
    ut[n - 1] = e;
    const k = 2 / (n + 1);
    for (let i = n; i < v.length; i++) { e = v[i] * k + e * (1 - k); ut[i] = e; }
    return ut;
  }

  function sma(v, n) {
    const ut = tom(v.length);
    let s = 0;
    for (let i = 0; i < v.length; i++) {
      s += v[i];
      if (i >= n) s -= v[i - n];
      if (i >= n - 1) ut[i] = s / n;
    }
    return ut;
  }

  function rsi(c, n) {
    const ut = tom(c.length);
    if (c.length <= n) return ut;
    let opp = 0, ned = 0;
    for (let i = 1; i <= n; i++) { const d = c[i] - c[i - 1]; if (d > 0) opp += d; else ned -= d; }
    opp /= n; ned /= n;
    ut[n] = ned === 0 ? 100 : 100 - 100 / (1 + opp / ned);
    for (let i = n + 1; i < c.length; i++) {
      const d = c[i] - c[i - 1];
      opp = (opp * (n - 1) + Math.max(d, 0)) / n;
      ned = (ned * (n - 1) + Math.max(-d, 0)) / n;
      ut[i] = ned === 0 ? 100 : 100 - 100 / (1 + opp / ned);
    }
    return ut;
  }

  function atr(lys, n) {
    const ut = tom(lys.length);
    if (lys.length < n) return ut;
    let s = 0, a = 0;
    for (let i = 0; i < lys.length; i++) {
      const x = lys[i];
      const tr = i === 0 ? x.h - x.l : Math.max(x.h - x.l, Math.abs(x.h - lys[i - 1].c), Math.abs(x.l - lys[i - 1].c));
      if (i < n) { s += tr; if (i === n - 1) { a = s / n; ut[i] = a; } }
      else { a = (a * (n - 1) + tr) / n; ut[i] = a; }
    }
    return ut;
  }

  // Høyeste verdi de n forrige lysene (uten lyset selv).
  function hoyesteFor(v, n) {
    const ut = tom(v.length);
    for (let i = n; i < v.length; i++) {
      let m = -Infinity;
      for (let j = i - n; j < i; j++) if (v[j] > m) m = v[j];
      ut[i] = m;
    }
    return ut;
  }

  function bollinger(c, n, k) {
    const midt = sma(c, n), ned = tom(c.length), opp = tom(c.length);
    for (let i = n - 1; i < c.length; i++) {
      let s = 0;
      for (let j = i - n + 1; j <= i; j++) s += (c[j] - midt[i]) ** 2;
      const sd = Math.sqrt(s / n);
      ned[i] = midt[i] - k * sd; opp[i] = midt[i] + k * sd;
    }
    return { midt, ned, opp };
  }

  function indikatorer(lys, s) {
    const c = lys.map(x => x.c), h = lys.map(x => x.h), v = lys.map(x => x.v);
    const vol = sma(v, 20);
    const bb = bollinger(c, s.bbLengde, s.bbBredde);
    return {
      emaRask: ema(c, s.emaRask), emaSakte: ema(c, s.emaSakte), emaTrend: ema(c, s.emaTrend),
      rsi: rsi(c, s.rsiLengde), atr: atr(lys, s.atrLengde),
      topp: hoyesteFor(h, s.utbruddLengde),
      volSnitt: vol.map((_, i) => (i > 0 ? vol[i - 1] : null)),   // snittet av de 20 forrige
      bbMidt: bb.midt, bbNed: bb.ned
    };
  }

  // ---------- Gebyrer og ordrefylling ----------

  function gebyrSats(cfg, maker) {
    let s = maker ? cfg.gebyr.maker : cfg.gebyr.taker;
    if (cfg.gebyr.bnbRabatt) s *= 0.75;
    return s;
  }
  // Hva en hel runde (kjøp + salg med markedsordre) koster i andel av beløpet.
  function rundeKost(cfg) { return 2 * gebyrSats(cfg, false) + 2 * cfg.slure; }

  function desimaler(steg) {
    const s = String(steg);
    if (s.includes('e-')) return +s.split('e-')[1];
    const i = s.indexOf('.');
    return i < 0 ? 0 : s.length - i - 1;
  }
  function rundNed(x, steg) {
    if (!steg) return x;
    const n = Math.floor(x / steg + 1e-9);
    return +(n * steg).toFixed(desimaler(steg));
  }
  function rundPris(x, steg) { return steg ? +(Math.round(x / steg) * steg).toFixed(desimaler(steg)) : x; }

  // Kjøp for et beløp i USDT til en gitt fyllpris. Som på Binance trekkes gebyret i mynten man kjøper
  // (med BNB-rabatt regnes det i USDT, som om gebyret betales med BNB man har kjøpt for USDT).
  function simulerKjop(pris, usdt, cfg, filter, maker) {
    filter = filter || {};
    const antall = rundNed(usdt / pris, filter.steg);
    const verdi = antall * pris;
    if (antall <= 0 || verdi < (filter.minVerdi || 5)) return null;
    const sats = gebyrSats(cfg, maker);
    if (cfg.gebyr.bnbRabatt) return { side: 'kjop', antall, pris, verdi, gebyr: verdi * sats, gebyrValuta: 'USDT', gebyrUsd: verdi * sats };
    return { side: 'kjop', antall, pris, verdi, gebyr: antall * sats, gebyrValuta: 'base', gebyrUsd: antall * sats * pris };
  }

  // Salg av et antall. Gebyret trekkes i USDT.
  function simulerSalg(pris, antall, cfg, filter, maker) {
    filter = filter || {};
    const a = rundNed(antall, filter.steg);
    const verdi = a * pris;
    if (a <= 0 || verdi < Math.min(filter.minVerdi || 5, 1)) return null;
    const g = verdi * gebyrSats(cfg, maker);
    return { side: 'selg', antall: a, pris, verdi, gebyr: g, gebyrValuta: 'USDT', gebyrUsd: g };
  }

  // ---------- Konto og regnskap ----------

  function nyKonto(cfg, tid) {
    return {
      valuta: cfg.valuta, startkapital: cfg.startkapital, start: tid,
      saldo: { [cfg.valuta]: cfg.startkapital }, posisjoner: {}, handler: [],
      gebyrTotalt: 0, realisert: 0, topp: cfg.startkapital, dag: null, nodstopp: null, pause: {}, nesteId: 1
    };
  }

  function verdi(konto, priser) {
    let sum = 0;
    for (const [mynt, antall] of Object.entries(konto.saldo)) {
      if (mynt === konto.valuta) sum += antall;
      else if (antall && priser[mynt + konto.valuta]) sum += antall * priser[mynt + konto.valuta];
    }
    return sum;
  }

  // Gebyret trekkes i valutaen børsen oppgir: i mynten (kjøp uten BNB), i USDT, eller i BNB.
  function trekkGebyr(konto, fyll, b, salg) {
    const g = fyll.gebyrValuta;
    if (g === 'base') { if (salg) konto.saldo[b] = Math.max(0, (konto.saldo[b] || 0) - fyll.gebyr); return; }
    const valuta = g === 'USDT' ? konto.valuta : g;
    konto.saldo[valuta] = (konto.saldo[valuta] || 0) - fyll.gebyr;
  }

  function bokforKjop(konto, sym, fyll, meta, tid) {
    const b = basis(sym), v = konto.valuta;
    const netto = fyll.gebyrValuta === 'base' ? fyll.antall - fyll.gebyr : fyll.antall;
    konto.saldo[v] -= fyll.verdi;
    trekkGebyr(konto, fyll, b, false);
    konto.saldo[b] = (konto.saldo[b] || 0) + netto;
    konto.gebyrTotalt += fyll.gebyrUsd;
    const id = konto.nesteId++;
    konto.posisjoner[sym] = {
      id, symbol: sym, antall: netto, inngang: fyll.pris, kostnad: fyll.verdi + (fyll.gebyrValuta === 'base' ? 0 : fyll.gebyrUsd),
      tid, stopp: meta.stopp, startStopp: meta.stopp, mal: meta.mal || null, hoyeste: fyll.pris,
      grunn: meta.grunn, type: meta.type || null, atr: meta.atr || null, beskyttelse: null
    };
    const h = {
      id, tid, symbol: sym, side: 'kjop', pris: fyll.pris, antall: fyll.antall, verdi: fyll.verdi,
      gebyr: fyll.gebyrUsd, grunn: meta.grunn, stopp: meta.stopp, mal: meta.mal || null
    };
    konto.handler.push(h);
    return h;
  }

  function bokforSalg(konto, sym, fyll, grunn, tid) {
    const pos = konto.posisjoner[sym], b = basis(sym), v = konto.valuta;
    konto.saldo[b] = Math.max(0, (konto.saldo[b] || 0) - fyll.antall);
    if (konto.saldo[b] < 1e-12) konto.saldo[b] = 0;
    konto.saldo[v] += fyll.verdi;
    trekkGebyr(konto, fyll, b, true);
    konto.gebyrTotalt += fyll.gebyrUsd;
    const andel = pos ? Math.min(1, fyll.antall / pos.antall) : 1;
    // Det som er igjen etter avrunding til Binance sin minste mengde, er «støv»: det blir liggende i saldoen,
    // men handelen regnes som lukket og hele kostnaden føres på den.
    const lukkes = !pos || (pos.antall - fyll.antall) * fyll.pris < 1;
    const kostnad = pos ? (lukkes ? pos.kostnad : pos.kostnad * andel) : 0;
    const resultat = fyll.verdi - fyll.gebyrUsd - kostnad;
    konto.realisert += resultat;
    const h = {
      id: pos ? pos.id : null, tid, symbol: sym, side: 'selg', pris: fyll.pris, antall: fyll.antall, verdi: fyll.verdi,
      gebyr: fyll.gebyrUsd, grunn, resultat, resultatPst: kostnad ? resultat / kostnad : 0,
      inngang: pos ? pos.inngang : null, holdtMin: pos ? Math.round((tid - pos.tid) / MIN) : null
    };
    konto.handler.push(h);
    if (pos) {
      if (lukkes) delete konto.posisjoner[sym];
      else { pos.antall -= fyll.antall; pos.kostnad -= kostnad; }
    }
    return h;
  }

  // ---------- Risiko ----------

  function oppdaterRisiko(konto, verdiNaa, tid, cfg) {
    const meldinger = [];
    const dato = osloDato(tid);
    if (!konto.dag || konto.dag.dato !== dato) konto.dag = { dato, start: verdiNaa, stoppet: false };
    if (verdiNaa > konto.topp) konto.topp = verdiNaa;
    const r = cfg.risiko;
    if (!konto.dag.stoppet && r.dagligTapsgrense && verdiNaa < konto.dag.start * (1 - r.dagligTapsgrense)) {
      konto.dag.stoppet = true;
      meldinger.push(`Dagens tapsgrense (${pst(r.dagligTapsgrense)}) er nådd. Ingen nye kjøp før i morgen.`);
    }
    if (!konto.nodstopp && r.maksNedgang && verdiNaa < konto.topp * (1 - r.maksNedgang)) {
      konto.nodstopp = { tid, verdi: verdiNaa };
      meldinger.push(`Nødstopp: verdien har falt ${pst(r.maksNedgang)} fra toppen. Ingen nye kjøp før boten nullstilles.`);
    }
    return meldinger;
  }

  function kanKjope(konto, sym, cfg, tid) {
    if (konto.posisjoner[sym]) return { ok: false, grunn: 'Har allerede posisjon' };
    if (konto.nodstopp) return { ok: false, grunn: 'Nødstopp er aktiv' };
    if (konto.dag && konto.dag.stoppet) return { ok: false, grunn: 'Dagens tapsgrense er nådd' };
    if (Object.keys(konto.posisjoner).length >= cfg.risiko.maksPosisjoner) return { ok: false, grunn: 'Maks antall posisjoner' };
    if (konto.pause[sym] && konto.pause[sym] > tid) return { ok: false, grunn: 'Pause etter tap' };
    return { ok: true };
  }

  // Hvor mye USDT et kjøp skal være: tap ved stopp (inkl. gebyrer) skal være høyst risikoPerHandel av verdien.
  function storrelse(konto, pris, stopp, verdiNaa, cfg) {
    const r = cfg.risiko;
    const tapPerKrone = (pris - stopp) / pris + rundeKost(cfg);
    let usdt = (verdiNaa * r.risikoPerHandel) / tapPerKrone;
    const ledig = (konto.saldo[konto.valuta] - verdiNaa * r.kontantReserve) / (1 + gebyrSats(cfg, false));
    usdt = Math.min(usdt, verdiNaa * r.maksAndelPerMynt, ledig);
    return Math.max(0, usdt);
  }

  // ---------- Strategi ----------

  function pst(x, d) { return (x * 100).toFixed(d == null ? 1 : d).replace('.', ',') + ' %'; }
  function tall(x, d) { return Number(x).toFixed(d == null ? 0 : d).replace('.', ','); }

  // Vurderer om lys i (som er lukket) gir kjøpssignal. Gir alltid en statustekst til dashbordet.
  function signalInn(lys, ind, i, cfg) {
    const s = cfg.strategi, x = lys[i], a = ind.atr[i];
    if (a == null || ind.emaTrend[i] == null || ind.rsi[i] == null || i < 1) return { kjop: false, trend: null, status: 'Samler data' };
    const trend = x.c > ind.emaTrend[i] ? (ind.emaRask[i] > ind.emaSakte[i] ? 'opp' : 'svak') : 'ned';
    const r = ind.rsi[i];
    let grunn = null, type = null;

    if (s.tilbaketrekk && trend === 'opp') {
      let dukket = false;
      for (let j = i - 1; j >= Math.max(0, i - s.rsiVindu); j--) if (ind.rsi[j] != null && ind.rsi[j] < s.rsiKjop) dukket = true;
      if (dukket && r >= s.rsiBekreft && ind.rsi[i - 1] < s.rsiBekreft && x.c > ind.emaSakte[i]) {
        grunn = 'Tilbaketrekk i opptrend'; type = 'tilbaketrekk';
      }
    }
    if (!grunn && s.utbrudd && trend !== 'ned' && ind.topp[i] != null && x.c > ind.topp[i] &&
        ind.volSnitt[i] && x.v > s.volumFaktor * ind.volSnitt[i]) {
      grunn = 'Utbrudd med høyt volum'; type = 'utbrudd';
    }
    if (!grunn && s.bunnkjop && ind.bbNed[i] != null && x.c < ind.bbNed[i] && r < s.rsiBunn &&
        x.c > ind.emaTrend[i] * (1 - s.bunnMaksUnderTrend)) {
      grunn = 'Oversolgt under Bollinger-båndet'; type = 'bunn';
    }

    if (!grunn) {
      let status;
      if (trend === 'ned') status = `Nedtrend (under EMA ${s.emaTrend}). Kjøper ikke.`;
      else if (trend === 'svak') status = `Over EMA ${s.emaTrend}, men EMA ${s.emaRask} er under EMA ${s.emaSakte}. Venter.`;
      else status = `Opptrend, RSI ${tall(r)}. Venter på tilbaketrekk (RSI under ${s.rsiKjop})` +
        (s.utbrudd && ind.topp[i] ? ` eller utbrudd over ${prisTekst(ind.topp[i])}.` : '.');
      return { kjop: false, trend, rsi: r, status };
    }

    const stopp = x.c - s.stoppAtr * a;
    let mal = s.malAtr > 0 ? x.c + s.malAtr * a : null;
    if (type === 'bunn') mal = ind.bbMidt[i] > x.c ? ind.bbMidt[i] : mal;
    const forventet = mal ? (mal - x.c) / x.c : (s.stoppAtr * a) / x.c;
    const kost = rundeKost(cfg);
    if (forventet < s.minMalVsKost * kost) {
      return { kjop: false, trend, rsi: r, status: `${grunn}, men forventet gevinst (${pst(forventet, 2)}) er for liten mot gebyrene (${pst(kost, 2)} per runde).` };
    }
    return { kjop: true, grunn, type, pris: x.c, stopp, mal, atr: a, trend, rsi: r, status: grunn };
  }

  // Ved hvert lukket lys mens man eier mynten: flytt stoppen opp og se etter salgssignal.
  function forvaltPosisjon(pos, lys, ind, i, cfg) {
    const s = cfg.strategi, x = lys[i], a = ind.atr[i] || pos.atr;
    pos.hoyeste = Math.max(pos.hoyeste, x.h);
    const R = pos.inngang - pos.startStopp;
    let ny = pos.stopp;
    if (s.trailStartR > 0 && R > 0 && pos.hoyeste >= pos.inngang + s.trailStartR * R) {
      ny = Math.max(ny, pos.inngang * (1 + rundeKost(cfg)));          // gevinsten etter gebyrer er sikret
      if (s.trailAtr > 0 && a) ny = Math.max(ny, pos.hoyeste - s.trailAtr * a);
    }
    ny = Math.min(ny, x.c * 0.999);                                  // stoppen skal ligge under kursen
    const flyttet = ny > pos.stopp * 1.0000001;
    if (flyttet) pos.stopp = ny;
    let selg = null;
    const timer = (x.t + (lys[1] ? lys[1].t - lys[0].t : TIME) - pos.tid) / TIME;
    if (s.maksTimer && timer >= s.maksTimer) selg = `Tidsgrense (${s.maksTimer} t)`;
    else if (s.trendBrudd && pos.type !== 'bunn' && ind.emaSakte[i] != null && x.c < ind.emaSakte[i]) selg = `Trendbrudd (under EMA ${s.emaSakte})`;
    return { flyttet, selg };
  }

  function stoppGrunn(pos) { return pos.stopp >= pos.inngang ? 'Glidende stopp (gevinst sikret)' : 'Stopp-tap'; }

  // Stopp og kursmål ligger som ordre «på børsen». Sjekkes mot ett lys (1 min i papirhandel, samme intervall i backtest).
  // Treffer begge i samme lys, regnes stoppen først (det forsiktige valget).
  function sjekkStoppMal(pos, x) {
    if (x.o <= pos.stopp) return { pris: x.o, grunn: stoppGrunn(pos), maker: false };
    if (pos.mal && x.o >= pos.mal) return { pris: x.o, grunn: 'Kursmål nådd', maker: true };
    if (x.l <= pos.stopp) return { pris: pos.stopp, grunn: stoppGrunn(pos), maker: false };
    if (pos.mal && x.h >= pos.mal) return { pris: pos.mal, grunn: 'Kursmål nådd', maker: true };
    return null;
  }

  function prisTekst(p) {
    const d = p >= 1000 ? 0 : p >= 100 ? 1 : p >= 1 ? 3 : 4;
    return Number(p).toLocaleString('nb-NO', { minimumFractionDigits: d, maximumFractionDigits: d });
  }

  // ---------- Kjøp og hold (sammenligning) ----------

  function referanse(startPriser, cfg) {
    const syms = Object.keys(startPriser), del = cfg.startkapital / syms.length, sats = gebyrSats(cfg, false);
    const ref = {};
    for (const s of syms) ref[s] = (del * (1 - sats)) / (startPriser[s] * (1 + cfg.slure));
    return ref;
  }
  function referanseVerdi(ref, priser) {
    let v = 0;
    for (const [s, a] of Object.entries(ref || {})) v += a * (priser[s] || 0);
    return v;
  }

  // ---------- Statistikk ----------

  function statistikk(handler, kurve, startkapital) {
    const salg = handler.filter(h => h.side === 'selg');
    const vunnet = salg.filter(h => h.resultat > 0), tapt = salg.filter(h => h.resultat <= 0);
    const sum = (l, f) => l.reduce((s, x) => s + f(x), 0);
    const gevinst = sum(vunnet, h => h.resultat), tap = -sum(tapt, h => h.resultat);
    let topp = -Infinity, maksNed = 0;
    for (const p of kurve) { if (p[1] > topp) topp = p[1]; maksNed = Math.max(maksNed, 1 - p[1] / topp); }
    const siste = kurve.length ? kurve[kurve.length - 1] : [0, startkapital, startkapital];
    return {
      handler: salg.length, vunnet: vunnet.length, tapt: tapt.length,
      treff: salg.length ? vunnet.length / salg.length : 0,
      snittGevinst: vunnet.length ? gevinst / vunnet.length : 0,
      snittTap: tapt.length ? tap / tapt.length : 0,
      profittfaktor: tap > 0 ? gevinst / tap : (gevinst > 0 ? Infinity : 0),
      resultat: sum(salg, h => h.resultat),
      gebyr: sum(handler, h => h.gebyr || 0),
      sluttverdi: siste[1], avkastning: siste[1] / startkapital - 1,
      refAvkastning: siste[2] != null ? siste[2] / startkapital - 1 : null,
      maksNedgang: maksNed,
      snittHoldMin: salg.length ? sum(salg, h => h.holdtMin || 0) / salg.length : 0
    };
  }

  // ---------- Backtest ----------
  // data: { BTCUSDT: [lys...], ... } der lys = { t, o, h, l, c, v } og t er åpningstid i ms.
  // Signal ved lukking av et lys gir ordre på åpningen av neste lys. Stopp og kursmål sjekkes mot høy/lav.
  function backtest(data, cfgInn, valg) {
    valg = valg || {};
    const cfg = medStandard(cfgInn);
    const syms = Object.keys(data).filter(s => data[s] && data[s].length);
    const iv = intervallMs(cfg), slure = cfg.slure;
    const filtre = valg.filtre || {};
    const ind = {}, idx = {};
    const alle = new Set();
    for (const s of syms) {
      ind[s] = indikatorer(data[s], cfg.strategi);
      idx[s] = new Map(data[s].map((x, i) => [x.t, i]));
      for (const x of data[s]) if (!valg.fra || x.t >= valg.fra) alle.add(x.t);
    }
    const tider = [...alle].sort((a, b) => a - b);
    const konto = nyKonto(cfg, tider[0]);
    const kurve = [], priser = {}, ventende = {}, startPriser = {};
    for (const s of syms) { const i = idx[s].get(tider[0]); if (i != null) startPriser[s] = data[s][i].o; }
    const ref = referanse(startPriser, cfg);

    for (const t of tider) {
      for (const s of syms) {
        const i = idx[s].get(t);
        if (i == null) continue;
        const x = data[s][i];
        const v = ventende[s];
        if (v) {
          delete ventende[s];
          const pos = konto.posisjoner[s];
          if (v.type === 'selg' && pos) {
            const f = simulerSalg(x.o * (1 - slure), pos.antall, cfg, filtre[s], false);
            if (f) etterSalg(bokforSalg(konto, s, f, v.grunn, t), s, t);
          } else if (v.type === 'kjop' && !pos && kanKjope(konto, s, cfg, t).ok) {
            const pris = x.o * (1 + slure);
            const sg = v.signal;
            const stopp = pris - (sg.atr * cfg.strategi.stoppAtr);
            const mal = sg.mal ? pris + (sg.mal - sg.pris) : null;
            const usdt = storrelse(konto, pris, stopp, verdi(konto, Object.assign({}, priser, { [s]: x.o })), cfg);
            const f = simulerKjop(pris, usdt, cfg, filtre[s], false);
            if (f) bokforKjop(konto, s, f, { stopp, mal, grunn: sg.grunn, type: sg.type, atr: sg.atr }, t);
          }
        }
        const pos = konto.posisjoner[s];
        if (pos && pos.tid <= t) {
          const tr = sjekkStoppMal(pos, x);
          if (tr) {
            const f = simulerSalg(tr.maker ? tr.pris : tr.pris * (1 - slure), pos.antall, cfg, filtre[s], tr.maker);
            if (f) etterSalg(bokforSalg(konto, s, f, tr.grunn, t), s, t);
          }
        }
        priser[s] = x.c;
      }
      const tLukk = t + iv;
      const vNaa = verdi(konto, priser);
      oppdaterRisiko(konto, vNaa, tLukk, cfg);
      for (const s of syms) {
        const i = idx[s].get(t);
        if (i == null) continue;
        const pos = konto.posisjoner[s];
        if (pos) {
          const f = forvaltPosisjon(pos, data[s], ind[s], i, cfg);
          if (f.selg) ventende[s] = { type: 'selg', grunn: f.selg };
        } else {
          const sg = signalInn(data[s], ind[s], i, cfg);
          if (sg.kjop && kanKjope(konto, s, cfg, tLukk).ok) ventende[s] = { type: 'kjop', signal: sg };
        }
      }
      kurve.push([tLukk, vNaa, referanseVerdi(ref, priser)]);
    }

    function etterSalg(h, s, t) {
      if (h.resultat < 0 && cfg.risiko.pauseEtterTapTimer) konto.pause[s] = t + cfg.risiko.pauseEtterTapTimer * TIME;
    }

    return { konto, kurve, handler: konto.handler, stat: statistikk(konto.handler, kurve, cfg.startkapital), cfg };
  }

  return {
    STANDARD, INTERVALL_MS, medStandard, flett, basis, intervallMs, osloDato,
    ema, sma, rsi, atr, bollinger, hoyesteFor, indikatorer,
    gebyrSats, rundeKost, rundNed, rundPris, desimaler, simulerKjop, simulerSalg,
    nyKonto, verdi, bokforKjop, bokforSalg,
    oppdaterRisiko, kanKjope, storrelse,
    signalInn, forvaltPosisjon, sjekkStoppMal, stoppGrunn,
    referanse, referanseVerdi, statistikk, backtest,
    pst, tall, prisTekst
  };
});
