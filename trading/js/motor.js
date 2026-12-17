// Motoren til trading-boten på skuff.no: indikatorer, strategiene, risiko, gebyrer og regnskap.
// Samme fil brukes av boten (Node, trading/bot/bot.js), backtestene (trading/bot/backtest.js) og dashbordet
// i nettleseren, så papirhandel, backtest og (senere) ekte handel på Binance regner helt likt.
(function (rot, lag) {
  if (typeof module === 'object' && module.exports) module.exports = lag();
  else rot.MOTOR = lag();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const MIN = 60000;
  const TIME = 60 * MIN;
  const INTERVALL_MS = { '1m': MIN, '5m': 5 * MIN, '15m': 15 * MIN, '30m': 30 * MIN, '1h': TIME, '2h': 2 * TIME, '4h': 4 * TIME, '1d': 24 * TIME };
  const INTERVALLER = ['15m', '1h', '4h'];
  // Aksjemodus (eieren ba om den 17. desember 2026): døgnlys fra Yahoo Finance, egen historikk (aksjer/historikk/ på
  // datagrenen) og aldri blandet med kryptoen. Equinor er med som EQNR på New York-børsen (i USD, samme selskap som
  // på Oslo Børs). binance: den tokeniserte aksjen på Binance (handles døgnet rundt, men har bare kurser siden juni 2026).
  // SPY (S&P 500) er markedsfilteret for strategiene som ellers ser på Bitcoin. sym er nøkkelen i motoren (kursene slås
  // opp som <navn>USDT, som for myntene), ticker er navnet hos Yahoo og på børsen.
  const AKSJER = [
    { sym: 'EQNRUSDT', ticker: 'EQNR', navn: 'Equinor', binance: null },
    { sym: 'AAPLUSDT', ticker: 'AAPL', navn: 'Apple', binance: 'AAPLBUSDT' },
    { sym: 'MSFTUSDT', ticker: 'MSFT', navn: 'Microsoft', binance: 'MSFTBUSDT' },
    { sym: 'NVDAUSDT', ticker: 'NVDA', navn: 'Nvidia', binance: 'NVDABUSDT' },
    { sym: 'AMZNUSDT', ticker: 'AMZN', navn: 'Amazon', binance: 'AMZNBUSDT' },
    { sym: 'GOOGLUSDT', ticker: 'GOOGL', navn: 'Alphabet (Google)', binance: 'GOOGLBUSDT' },
    { sym: 'METAUSDT', ticker: 'META', navn: 'Meta', binance: 'METABUSDT' },
    { sym: 'TSLAUSDT', ticker: 'TSLA', navn: 'Tesla', binance: 'TSLABUSDT' },
    { sym: 'NFLXUSDT', ticker: 'NFLX', navn: 'Netflix', binance: 'NFLXBUSDT' },
    { sym: 'COINUSDT', ticker: 'COIN', navn: 'Coinbase', binance: 'COINBUSDT' },
    { sym: 'MSTRUSDT', ticker: 'MSTR', navn: 'Strategy (MicroStrategy)', binance: 'MSTRBUSDT' },
    { sym: 'SPYUSDT', ticker: 'SPY', navn: 'S&P 500-fondet SPY', binance: 'SPYBUSDT' },
    { sym: 'QQQUSDT', ticker: 'QQQ', navn: 'Nasdaq 100-fondet QQQ', binance: 'QQQBUSDT' }
  ];
  const AKSJE_MARKED = 'SPYUSDT';
  // Valutaene (eieren ba om dem 17. desember 2026): ekte valutaer som kan handles mot USDT på Binance. Der Binance har
  // paret omvendt (USDTTRY), kjøper man valutaen ved å selge USDT. sym er nøkkelen i motoren (valutaens pris i USD, som
  // <valuta>USDT), yahoo er kursen som brukes til historikken (omvendt: USD i valutaen, så prisen er 1 / kursen).
  // Euroen er markedsfilteret (en svak dollar) der strategiene ellers ser på Bitcoin.
  const VALUTAER = [
    { sym: 'EURUSDT', ticker: 'EUR', yahoo: 'EURUSD=X', navn: 'Euro', binance: 'EURUSDT', binanceFra: 'januar 2020' },
    { sym: 'TRYUSDT', ticker: 'TRY', yahoo: 'TRY=X', omvendt: true, navn: 'Tyrkisk lira', binance: 'USDTTRY', binanceFra: 'desember 2019' },
    { sym: 'BRLUSDT', ticker: 'BRL', yahoo: 'BRL=X', omvendt: true, navn: 'Brasiliansk real', binance: 'USDTBRL', binanceFra: 'oktober 2020' },
    { sym: 'ZARUSDT', ticker: 'ZAR', yahoo: 'ZAR=X', omvendt: true, navn: 'Sørafrikansk rand', binance: 'USDTZAR', binanceFra: 'mars 2020' },
    { sym: 'ARSUSDT', ticker: 'ARS', yahoo: 'ARS=X', omvendt: true, navn: 'Argentinsk peso', binance: 'USDTARS', binanceFra: 'april 2023' },
    { sym: 'MXNUSDT', ticker: 'MXN', yahoo: 'MXN=X', omvendt: true, navn: 'Meksikansk peso', binance: 'USDTMXN', binanceFra: 'april 2024' },
    { sym: 'COPUSDT', ticker: 'COP', yahoo: 'COP=X', omvendt: true, navn: 'Colombiansk peso', binance: 'USDTCOP', binanceFra: 'juni 2024' },
    { sym: 'IDRUSDT', ticker: 'IDR', yahoo: 'IDR=X', omvendt: true, navn: 'Indonesisk rupiah', binance: 'USDTIDR', binanceFra: 'november 2025' },
    { sym: 'KZTUSDT', ticker: 'KZT', yahoo: 'KZT=X', omvendt: true, navn: 'Kasakhstansk tenge', binance: 'USDTKZT', binanceFra: 'mai 2026' },
    { sym: 'THBUSDT', ticker: 'THB', yahoo: 'THB=X', omvendt: true, navn: 'Thailandsk baht', binance: 'USDTTHB', binanceFra: 'oktober 2026' }
  ];
  const VALUTA_MARKED = 'EURUSDT';

  // Standardverdier. innstillinger.json overstyrer det som står der.
  const STANDARD = {
    aktiv: true,
    modus: 'papir',              // papir | testnet | live
    startkapital: 1000,          // per strategi
    valuta: 'USDT',
    mynter: ['BTCUSDT', 'ETHUSDT', 'XRPUSDT', 'BNBUSDT', 'SOLUSDT', 'ADAUSDT', 'LINKUSDT', 'NEXOUSDT'],
    aktive: ['tilbaketrekk-1h'], // strategiene som handler på Binance (i papirmodus handler alle)
    overstyr: {},                // { "tilbaketrekk-1h": { "stoppAtr": 2.5 } }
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
    slure: 0.0003,               // ekstra prisavvik på markedsordre, i tillegg til kjøps-/salgskurs
    laanRente: 0.1,              // rente per år på det som er lånt: mynter ved short og USDT ved lån (Binance Margin; varierer)
    laan: 0,                     // lån: hvor mye som kan lånes, som andel av kontoens verdi (0 = ingen lån, 1 = 100 %). Se storrelse.
    laanGrense: 1.1,             // tvangssalg når verdiene er mindre enn så mange ganger lånet (Binance Cross Margin: 1,1)
    live: { maksOrdreUsdt: 50 }
  };

  function erObjekt(x) { return x && typeof x === 'object' && !Array.isArray(x); }
  function flett(a, b) {
    const ut = Array.isArray(a) ? a.slice() : Object.assign({}, a);
    if (!erObjekt(b)) return ut;
    for (const k of Object.keys(b)) ut[k] = erObjekt(a && a[k]) && erObjekt(b[k]) ? flett(a[k], b[k]) : b[k];
    return ut;
  }
  function medStandard(cfg) {
    const c = flett(STANDARD, cfg || {});
    if (cfg && Array.isArray(cfg.aktive)) c.aktive = cfg.aktive.slice();
    if (cfg && Array.isArray(cfg.mynter)) c.mynter = cfg.mynter.slice();
    return c;
  }

  function basis(sym) { return sym.replace(/(USDT|USDC|FDUSD|BUSD)$/, ''); }

  // Datoen i Oslo. Oslo er alltid én eller to timer foran UTC, så datoen skifter kl. 22 eller 23 UTC: svaret huskes
  // fram til kl. 22 UTC (og ellers ut timen), så backtestene ikke formaterer en dato for hvert lys.
  let osloFmt = null, osloFra = 1, osloTil = 0, osloSist = '';
  function osloDato(t) {
    if (t >= osloFra && t < osloTil) return osloSist;
    osloFmt = osloFmt || new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Oslo', year: 'numeric', month: '2-digit', day: '2-digit' });
    const dato = osloFmt.format(new Date(t));
    const time = Math.floor(t / TIME) * TIME, kl22 = Math.floor(t / (24 * TIME)) * 24 * TIME + 22 * TIME;
    osloFra = time; osloTil = time < kl22 ? kl22 : time + TIME; osloSist = dato;
    return dato;
  }
  function pst(x, d) { return (x * 100).toFixed(d == null ? 1 : d).replace('.', ',') + ' %'; }
  function tall(x, d) { return Number(x).toFixed(d == null ? 0 : d).replace('.', ','); }
  // Formatet lages én gang per antall desimaler: toLocaleString med innstillinger lager et nytt hver gang, og strategiene
  // skriver en statustekst med kursen for hvert lys (det tok over halvparten av tiden i backtestene).
  const prisFmt = {};
  function prisTekst(p) {
    const d = p >= 1000 ? 0 : p >= 100 ? 1 : p >= 1 ? 3 : 4;
    const f = prisFmt[d] || (prisFmt[d] = new Intl.NumberFormat('nb-NO', { minimumFractionDigits: d, maximumFractionDigits: d }));
    return f.format(Number(p));
  }

  // ---------- Indikatorer (tabeller like lange som lysene, null før de har nok data) ----------

  function tom(n) { return new Array(n).fill(null); }

  // Glidende snitt og EMA som tåler null i starten (f.eks. EMA av MACD).
  function ema(v, n) {
    const ut = tom(v.length);
    let start = v.findIndex(x => x != null);
    if (start < 0 || v.length - start < n) return ut;
    let s = 0;
    for (let i = start; i < start + n; i++) s += v[i];
    let e = s / n;
    ut[start + n - 1] = e;
    const k = 2 / (n + 1);
    for (let i = start + n; i < v.length; i++) { e = v[i] * k + e * (1 - k); ut[i] = e; }
    return ut;
  }

  function sma(v, n) {
    const ut = tom(v.length);
    let s = 0, antall = 0;
    for (let i = 0; i < v.length; i++) {
      if (v[i] == null) { s = 0; antall = 0; continue; }
      s += v[i]; antall++;
      if (antall > n) { s -= v[i - n]; antall = n; }
      if (antall === n) ut[i] = s / n;
    }
    return ut;
  }

  function stdav(v, n, snitt) {
    const ut = tom(v.length);
    for (let i = n - 1; i < v.length; i++) {
      if (snitt[i] == null) continue;
      let s = 0;
      for (let j = i - n + 1; j <= i; j++) s += (v[j] - snitt[i]) ** 2;
      ut[i] = Math.sqrt(s / n);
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

  // Høyeste/laveste verdi de n forrige lysene (uten lyset selv).
  // Vinduet er de n verdiene før i. Så lenge den høyeste fortsatt er i vinduet, holder det å se på den nye verdien;
  // først når den faller ut, letes hele vinduet gjennom (samme svar som å lete hver gang, men mye raskere på lange serier).
  function hoyesteFor(v, n) {
    const ut = tom(v.length);
    let m = -Infinity, mi = -1;
    for (let i = n; i < v.length; i++) {
      if (mi < i - n) { m = -Infinity; mi = -1; for (let j = i - n; j < i; j++) if (v[j] > m) { m = v[j]; mi = j; } }
      else if (v[i - 1] > m) { m = v[i - 1]; mi = i - 1; }
      ut[i] = m;
    }
    return ut;
  }
  function lavesteFor(v, n) {
    const ut = tom(v.length);
    let m = Infinity, mi = -1;
    for (let i = n; i < v.length; i++) {
      if (mi < i - n) { m = Infinity; mi = -1; for (let j = i - n; j < i; j++) if (v[j] < m) { m = v[j]; mi = j; } }
      else if (v[i - 1] < m) { m = v[i - 1]; mi = i - 1; }
      ut[i] = m;
    }
    return ut;
  }

  function bollinger(c, n, k) {
    const midt = sma(c, n), sd = stdav(c, n, midt);
    return {
      midt, ned: midt.map((m, i) => (m == null ? null : m - k * sd[i])), opp: midt.map((m, i) => (m == null ? null : m + k * sd[i]))
    };
  }

  function macd(c, rask, sakte, signal) {
    const a = ema(c, rask), b = ema(c, sakte);
    const linje = a.map((x, i) => (x == null || b[i] == null ? null : x - b[i]));
    return { linje, signal: ema(linje, signal) };
  }

  function stokastisk(lys, n, kGlatt, dGlatt) {
    const raa = tom(lys.length);
    for (let i = n - 1; i < lys.length; i++) {
      let h = -Infinity, l = Infinity;
      for (let j = i - n + 1; j <= i; j++) { if (lys[j].h > h) h = lys[j].h; if (lys[j].l < l) l = lys[j].l; }
      raa[i] = h > l ? (100 * (lys[i].c - l)) / (h - l) : 50;
    }
    const k = sma(raa, kGlatt);
    return { k, d: sma(k, dGlatt) };
  }

  function supertrend(lys, n, faktor) {
    const a = atr(lys, n), linje = tom(lys.length), retning = tom(lys.length);
    let fo = null, fn = null, r = 1;
    for (let i = 0; i < lys.length; i++) {
      if (a[i] == null) continue;
      const hl2 = (lys[i].h + lys[i].l) / 2, bo = hl2 + faktor * a[i], bn = hl2 - faktor * a[i];
      const fc = i > 0 ? lys[i - 1].c : lys[i].c;
      fo = fo == null || bo < fo || fc > fo ? bo : fo;
      fn = fn == null || bn > fn || fc < fn ? bn : fn;
      if (r === -1 && lys[i].c > fo) r = 1;
      else if (r === 1 && lys[i].c < fn) r = -1;
      retning[i] = r; linje[i] = r === 1 ? fn : fo;
    }
    return { linje, retning };
  }

  function heikinAshi(lys) {
    const o = tom(lys.length), c = tom(lys.length);
    for (let i = 0; i < lys.length; i++) {
      const x = lys[i];
      c[i] = (x.o + x.h + x.l + x.c) / 4;
      o[i] = i === 0 ? (x.o + x.c) / 2 : (o[i - 1] + c[i - 1]) / 2;
    }
    return { o, c, gronn: c.map((v, i) => v > o[i]) };
  }

  // Vektet snitt og Hull-snittet (raskere snittlinje med lite etterslep).
  function wma(v, n) {
    const ut = tom(v.length), d = (n * (n + 1)) / 2;
    for (let i = n - 1; i < v.length; i++) {
      let s = 0, hel = true;
      for (let j = 0; j < n; j++) { const x = v[i - j]; if (x == null) { hel = false; break; } s += x * (n - j); }
      if (hel) ut[i] = s / d;
    }
    return ut;
  }
  function hull(c, n) {
    const a = wma(c, Math.round(n / 2)), b = wma(c, n);
    return wma(a.map((x, i) => (x == null || b[i] == null ? null : 2 * x - b[i])), Math.round(Math.sqrt(n)));
  }

  // Kaufmans adaptive snitt: følger kursen tett når den går rett vei, og ligger stille når den hakker.
  function kama(c, n, rask, sakte) {
    const ut = tom(c.length);
    if (c.length <= n) return ut;
    const fr = 2 / (rask + 1), sl = 2 / (sakte + 1);
    let k = c[n - 1];
    for (let i = n; i < c.length; i++) {
      let stoy = 0;
      for (let j = i - n + 1; j <= i; j++) stoy += Math.abs(c[j] - c[j - 1]);
      const er = stoy ? Math.abs(c[i] - c[i - n]) / stoy : 0;
      k += (er * (fr - sl) + sl) ** 2 * (c[i] - k);
      ut[i] = k;
    }
    return ut;
  }

  // ADX med +DI og −DI (Wilder): hvor sterk trenden er, og hvilken vei.
  function adx(lys, n) {
    const N = lys.length, pdi = tom(N), mdi = tom(N), ax = tom(N);
    let tr = 0, pdm = 0, mdm = 0, adxv = null;
    const dxs = [];
    for (let i = 1; i < N; i++) {
      const x = lys[i], f = lys[i - 1];
      const opp = x.h - f.h, ned = f.l - x.l;
      const p = opp > ned && opp > 0 ? opp : 0, m = ned > opp && ned > 0 ? ned : 0;
      const t = Math.max(x.h - x.l, Math.abs(x.h - f.c), Math.abs(x.l - f.c));
      if (i <= n) { tr += t; pdm += p; mdm += m; if (i < n) continue; }
      else { tr = tr - tr / n + t; pdm = pdm - pdm / n + p; mdm = mdm - mdm / n + m; }
      const P = tr ? (100 * pdm) / tr : 0, Mi = tr ? (100 * mdm) / tr : 0;
      pdi[i] = P; mdi[i] = Mi;
      const dx = P + Mi ? (100 * Math.abs(P - Mi)) / (P + Mi) : 0;
      if (adxv == null) { dxs.push(dx); if (dxs.length === n) { adxv = dxs.reduce((a, b) => a + b, 0) / n; ax[i] = adxv; } }
      else { adxv = (adxv * (n - 1) + dx) / n; ax[i] = adxv; }
    }
    return { pdi, mdi, adx: ax };
  }

  // Høyeste og laveste de n siste lysene, med lyset selv.
  function vindu(lys, n) {
    const hh = tom(lys.length), ll = tom(lys.length);
    for (let i = n - 1; i < lys.length; i++) {
      let h = -Infinity, l = Infinity;
      for (let j = i - n + 1; j <= i; j++) { if (lys[j].h > h) h = lys[j].h; if (lys[j].l < l) l = lys[j].l; }
      hh[i] = h; ll[i] = l;
    }
    return { hh, ll };
  }

  // Aroon: hvor nylig den høyeste og laveste kursen de n siste lysene var (100 = nå).
  function aroon(lys, n) {
    const N = lys.length, opp = tom(N), ned = tom(N);
    for (let i = n; i < N; i++) {
      let hi = i - n, lo = i - n;
      for (let j = i - n + 1; j <= i; j++) { if (lys[j].h >= lys[hi].h) hi = j; if (lys[j].l <= lys[lo].l) lo = j; }
      opp[i] = (100 * (n - (i - hi))) / n; ned[i] = (100 * (n - (i - lo))) / n;
    }
    return { opp, ned };
  }

  // Williams %R: 0 = på toppen av perioden, −100 = på bunnen.
  function williamsR(lys, n) {
    const { hh, ll } = vindu(lys, n);
    return lys.map((x, i) => (hh[i] == null ? null : hh[i] > ll[i] ? (-100 * (hh[i] - x.c)) / (hh[i] - ll[i]) : -50));
  }

  // Parabolic SAR (Wilder): et stopp som strammes inn jo lenger trenden varer.
  function parabolsk(lys, steg, maks) {
    const N = lys.length, s = tom(N), retning = tom(N);
    if (N < 3) return { sar: s, retning };
    let opp = lys[1].c >= lys[0].c, v = opp ? lys[0].l : lys[0].h, ep = opp ? lys[1].h : lys[1].l, af = steg;
    for (let i = 2; i < N; i++) {
      const x = lys[i];
      v += af * (ep - v);
      if (opp) {
        v = Math.min(v, lys[i - 1].l, lys[i - 2].l);
        if (x.l < v) { opp = false; v = ep; ep = x.l; af = steg; }
        else if (x.h > ep) { ep = x.h; af = Math.min(af + steg, maks); }
      } else {
        v = Math.max(v, lys[i - 1].h, lys[i - 2].h);
        if (x.h > v) { opp = true; v = ep; ep = x.h; af = steg; }
        else if (x.l < ep) { ep = x.l; af = Math.min(af + steg, maks); }
      }
      s[i] = v; retning[i] = opp ? 1 : -1;
    }
    return { sar: s, retning };
  }

  // On-Balance Volume: volumet legges til på dager som stiger og trekkes fra på dager som faller.
  function obv(lys) {
    const ut = tom(lys.length);
    let v = 0;
    for (let i = 0; i < lys.length; i++) { if (i > 0) v += lys[i].c > lys[i - 1].c ? lys[i].v : lys[i].c < lys[i - 1].c ? -lys[i].v : 0; ut[i] = v; }
    return ut;
  }

  // Fast «tilfeldig» tall i [0, 1) for et symbol og et tidspunkt, så myntkastet blir likt i backtest og live.
  function terning(tekst) {
    let h = 2166136261;
    for (let i = 0; i < tekst.length; i++) { h ^= tekst.charCodeAt(i); h = Math.imul(h, 16777619); }
    h ^= h >>> 13; h = Math.imul(h, 0x5bd1e995); h ^= h >>> 15;
    return (h >>> 0) / 4294967296;
  }

  // ---------- Strategiene ----------
  // Hver familie har: navn, type, kort (én setning), stil ('dag' = korte handler, 'trend' = lar vinnere løpe),
  // param (standardverdier), variant (justeringer per lysintervall), ind (indikatorer), inn (kjøpssignal),
  // ut (eget salgssignal, valgfritt) og forklaring (tekst til dashbordet).
  // inn returnerer null (for lite data), { status } (ikke kjøp) eller { kjop: true, grunn, stopp?, mal? }.
  // Stopp, kursmål, glidende stopp og tidsgrense er felles og styres av param.

  const FELLES = { atrLengde: 14, stoppAtr: 2, malAtr: 0, trailStartR: 0, trailAtr: 0, minMalVsKost: 2 };
  // Døgnlys (aksjene) har samme antall lys som 4 timer, altså seks ganger så lang tid.
  const TIDSGRENSE = { dag: { '15m': 8, '1h': 24, '4h': 72, '1d': 432 }, trend: { '15m': 24, '1h': 72, '4h': 240, '1d': 1440 } };
  const trendTekst = (c, e, n) => (c > e ? `Over EMA ${n}` : `Under EMA ${n} (nedtrend)`);
  // Bitcoin over (eller under) sitt eget snitt for hvert tidspunkt, til strategiene som bruker Bitcoin som filter for
  // hele markedet. Tabellen er den samme for alle myntene i en kjøring, så den lages én gang per lysserie og lengde
  // (på 15-minutterslys tok det ellers mesteparten av tiden). Kjennemerket (antall lys og det siste lyset) gjør at
  // den lages på nytt når serien har fått et nytt lys eller det siste lyset er endret.
  const btcHurtig = new WeakMap();
  function btcLinje(btc, lengde, under) {
    let h = btcHurtig.get(btc);
    if (!h) btcHurtig.set(btc, h = {});
    const siste = btc[btc.length - 1], merke = `${btc.length}:${btc[0].t}:${siste.t}:${siste.c}`, k = (under ? 'u' : 'o') + lengde;
    if (h[k] && h[k].merke === merke) return h[k];
    const e = ema(btc.map(x => x.c), lengde), v = new Array(btc.length);
    let stigende = true;
    for (let i = 0; i < btc.length; i++) {
      v[i] = e[i] == null ? null : under ? btc[i].c < e[i] : btc[i].c > e[i];
      if (i && !(btc[i].t > btc[i - 1].t)) stigende = false;
    }
    return (h[k] = { merke, v, stigende, m: null });
  }
  // Det samme lagt på lysene til en mynt (null der Bitcoin ikke har noe lys på samme tid). Går tiden oppover i begge
  // seriene, følges de med en peker hver; ellers brukes en tabell fra tid til verdi.
  function btcPaa(L, btc, lengde, under) {
    const ut = new Array(L.length).fill(null);
    if (!btc || !btc.length) return ut;
    const tab = btcLinje(btc, lengde, under);
    let ok = tab.stigende;
    if (ok) {
      for (let i = 0, j = 0; i < L.length; i++) {
        const t = L[i].t;
        if (i && !(t > L[i - 1].t)) { ok = false; break; }
        while (j < btc.length && btc[j].t < t) j++;
        ut[i] = j < btc.length && btc[j].t === t ? tab.v[j] : null;
      }
      if (ok) return ut;
    }
    if (!tab.m) { tab.m = new Map(); btc.forEach((x, i) => { if (tab.v[i] != null) tab.m.set(x.t, tab.v[i]); }); }
    for (let i = 0; i < L.length; i++) { const x = tab.m.get(L[i].t); ut[i] = x == null ? null : x; }
    return ut;
  }
  // Hvor lenge n lys varer, som tekst («ca. 17 døgn»). forklaring() setter lyslengden (ellers 4 timer).
  let tekstIv = '4h';
  const ca = n => { const t = n * INTERVALL_MS[tekstIv] / TIME; return t >= 48 ? `ca. ${Math.round(t / 24)} døgn` : `ca. ${Math.round(t)} timer`; };

  const FAMILIER = {
    tilbaketrekk: {
      navn: 'Tilbaketrekk i opptrend', type: 'Trend', stil: 'dag',
      kort: 'Kjøper når RSI snur opp etter en dukkert, men bare når trenden er opp.',
      param: { emaRask: 21, emaSakte: 55, emaTrend: 200, rsiLengde: 14, rsiKjop: 40, rsiBekreft: 50, rsiVindu: 6, stoppAtr: 2, malAtr: 4, trailStartR: 1, trailAtr: 2.5, minMalVsKost: 3 },
      ind: (L, p, c) => ({ emaRask: ema(c, p.emaRask), emaSakte: ema(c, p.emaSakte), emaTrend: ema(c, p.emaTrend), rsi: rsi(c, p.rsiLengde) }),
      inn(L, I, i, p) {
        const c = L[i].c;
        if (I.emaTrend[i] == null || I.rsi[i - 1] == null || I.emaSakte[i] == null) return null;
        if (c <= I.emaTrend[i]) return { status: `Nedtrend (under EMA ${p.emaTrend}). Kjøper ikke.` };
        if (I.emaRask[i] <= I.emaSakte[i]) return { status: `Over EMA ${p.emaTrend}, men EMA ${p.emaRask} er under EMA ${p.emaSakte}. Venter.` };
        let dukket = false;
        for (let j = i - 1; j >= Math.max(0, i - p.rsiVindu); j--) if (I.rsi[j] != null && I.rsi[j] < p.rsiKjop) dukket = true;
        if (dukket && I.rsi[i] >= p.rsiBekreft && I.rsi[i - 1] < p.rsiBekreft && c > I.emaSakte[i]) return { kjop: true, grunn: 'RSI snudde opp i opptrend' };
        return { status: `Opptrend, RSI ${tall(I.rsi[i])}. Venter på en dukkert under ${p.rsiKjop}.` };
      },
      forklaring: p => [`Bare i opptrend: kursen over EMA ${p.emaTrend} og EMA ${p.emaRask} over EMA ${p.emaSakte}.`,
        `Kjøper når RSI har vært under ${p.rsiKjop} de siste ${p.rsiVindu} lysene og krysser tilbake over ${p.rsiBekreft}.`]
    },

    utbrudd: {
      navn: 'Utbrudd med volum', type: 'Utbrudd', stil: 'dag',
      kort: 'Kjøper når kursen bryter over toppen for perioden, med høyt volum.',
      param: { lengde: 48, volumFaktor: 1.5, emaTrend: 200, stoppAtr: 2, trailStartR: 1, trailAtr: 3 },
      variant: { '15m': { lengde: 96 }, '4h': { lengde: 30 } },
      ind: (L, p, c) => { const v = sma(L.map(x => x.v), 20); return { topp: hoyesteFor(L.map(x => x.h), p.lengde), volSnitt: v.map((_, i) => (i ? v[i - 1] : null)), emaTrend: ema(c, p.emaTrend) }; },
      inn(L, I, i, p) {
        const x = L[i];
        if (I.topp[i] == null || I.volSnitt[i] == null || I.emaTrend[i] == null) return null;
        if (x.c <= I.emaTrend[i]) return { status: `Nedtrend (under EMA ${p.emaTrend}). Kjøper ikke.` };
        if (x.c > I.topp[i] && x.v > p.volumFaktor * I.volSnitt[i]) return { kjop: true, grunn: `Brøt over toppen (${prisTekst(I.topp[i])}) med høyt volum` };
        return { status: `Venter på lukking over ${prisTekst(I.topp[i])} med minst ${tall(p.volumFaktor, 1)} × vanlig volum.` };
      },
      forklaring: p => [`Kursen lukker over den høyeste toppen de siste ${p.lengde} lysene.`, `Volumet er minst ${tall(p.volumFaktor, 1)} ganger snittet, og kursen er over EMA ${p.emaTrend}.`]
    },

    bollinger: {
      navn: 'Bollinger-sprett', type: 'Tilbake til snittet', stil: 'dag',
      kort: 'Kjøper når kursen faller under det nedre Bollinger-båndet, og selger når den er tilbake ved midten.',
      param: { bbLengde: 20, bbBredde: 2, rsiLengde: 14, rsiMaks: 30, stoppAtr: 2 },
      ind: (L, p, c) => { const b = bollinger(c, p.bbLengde, p.bbBredde); return { bbMidt: b.midt, bbNed: b.ned, rsi: rsi(c, p.rsiLengde) }; },
      inn(L, I, i, p) {
        const c = L[i].c;
        if (I.bbNed[i] == null || I.rsi[i] == null) return null;
        if (c < I.bbNed[i] && I.rsi[i] < p.rsiMaks) return { kjop: true, grunn: `Under nedre bånd med RSI ${tall(I.rsi[i])}`, mal: I.bbMidt[i] };
        return { status: `RSI ${tall(I.rsi[i])}. Venter på lukking under ${prisTekst(I.bbNed[i])} med RSI under ${p.rsiMaks}.` };
      },
      ut: (pos, L, I, i) => (I.bbMidt[i] != null && L[i].c >= I.bbMidt[i] ? 'Tilbake ved midten av båndet' : null),
      forklaring: p => [`Kjøper når kursen lukker under nedre Bollinger-bånd (${p.bbLengde} lys, ${tall(p.bbBredde, 1)} standardavvik) og RSI er under ${p.rsiMaks}.`,
        'Kursmålet er midten av båndet.']
    },

    'ema-kryss': {
      navn: 'EMA-kryss 9/21', type: 'Trend', stil: 'trend',
      kort: 'Kjøper når den raske snittlinjen krysser over den langsomme i en opptrend, og selger når den krysser ned.',
      param: { emaRask: 9, emaSakte: 21, emaTrend: 200, stoppAtr: 2.5 },
      ind: (L, p, c) => ({ rask: ema(c, p.emaRask), sakte: ema(c, p.emaSakte), emaTrend: ema(c, p.emaTrend) }),
      inn(L, I, i, p) {
        const c = L[i].c;
        if (I.emaTrend[i] == null || I.sakte[i - 1] == null) return null;
        const over = I.rask[i] > I.sakte[i];
        if (over && I.rask[i - 1] <= I.sakte[i - 1] && c > I.emaTrend[i]) return { kjop: true, grunn: `EMA ${p.emaRask} krysset over EMA ${p.emaSakte}` };
        return { status: `${trendTekst(c, I.emaTrend[i], p.emaTrend)}. EMA ${p.emaRask} er ${over ? 'over' : 'under'} EMA ${p.emaSakte}. Venter på kryss opp.` };
      },
      ut: (pos, L, I, i, p) => (I.rask[i] < I.sakte[i] ? `EMA ${p.emaRask} krysset under EMA ${p.emaSakte}` : null),
      forklaring: p => [`Kjøper når EMA ${p.emaRask} krysser over EMA ${p.emaSakte} og kursen er over EMA ${p.emaTrend}.`, `Selger når EMA ${p.emaRask} krysser under igjen.`]
    },

    macd: {
      navn: 'MACD-kryss', type: 'Trend', stil: 'trend',
      kort: 'Kjøper når MACD krysser over signallinjen i en opptrend, og selger når den krysser under.',
      param: { rask: 12, sakte: 26, signal: 9, emaTrend: 200, stoppAtr: 2.5 },
      ind: (L, p, c) => { const m = macd(c, p.rask, p.sakte, p.signal); return { m: m.linje, s: m.signal, emaTrend: ema(c, p.emaTrend) }; },
      inn(L, I, i, p) {
        const c = L[i].c;
        if (I.emaTrend[i] == null || I.s[i - 1] == null) return null;
        const over = I.m[i] > I.s[i];
        if (over && I.m[i - 1] <= I.s[i - 1] && c > I.emaTrend[i]) return { kjop: true, grunn: 'MACD krysset over signallinjen' };
        return { status: `${trendTekst(c, I.emaTrend[i], p.emaTrend)}. MACD er ${over ? 'over' : 'under'} signallinjen.` };
      },
      ut: (pos, L, I, i) => (I.m[i] < I.s[i] ? 'MACD krysset under signallinjen' : null),
      forklaring: p => [`MACD (${p.rask}, ${p.sakte}, ${p.signal}): kjøper når MACD krysser over signallinjen og kursen er over EMA ${p.emaTrend}.`, 'Selger når MACD krysser under signallinjen.']
    },

    rsi2: {
      navn: 'RSI-2 (Connors)', type: 'Tilbake til snittet', stil: 'dag',
      kort: 'Kjøper korte, kraftige fall i en langsiktig opptrend, og selger ved første sprett.',
      param: { rsiLengde: 2, rsiMaks: 10, smaTrend: 200, smaUt: 5, stoppAtr: 3 },
      ind: (L, p, c) => ({ rsi: rsi(c, p.rsiLengde), trend: sma(c, p.smaTrend), ut: sma(c, p.smaUt) }),
      inn(L, I, i, p) {
        const c = L[i].c;
        if (I.trend[i] == null || I.rsi[i] == null) return null;
        if (c <= I.trend[i]) return { status: `Under SMA ${p.smaTrend} (nedtrend). Kjøper ikke.` };
        if (I.rsi[i] < p.rsiMaks) return { kjop: true, grunn: `RSI(2) ${tall(I.rsi[i])} i opptrend` };
        return { status: `Opptrend, RSI(2) ${tall(I.rsi[i])}. Venter på under ${p.rsiMaks}.` };
      },
      ut: (pos, L, I, i, p) => (I.ut[i] != null && L[i].c > I.ut[i] ? `Lukket over SMA ${p.smaUt}` : null),
      forklaring: p => [`Bare når kursen er over SMA ${p.smaTrend}.`, `Kjøper når RSI over ${p.rsiLengde} lys er under ${p.rsiMaks}, og selger når kursen lukker over SMA ${p.smaUt}.`]
    },

    supertrend: {
      navn: 'Supertrend', type: 'Trend', stil: 'trend',
      kort: 'Følger trenden med en ATR-linje: kjøper når den snur opp, selger når den snur ned.',
      param: { atrLengde: 10, faktor: 3, stoppAtr: 3 },
      ind: (L, p) => { const s = supertrend(L, p.atrLengde, p.faktor); return { st: s.linje, retning: s.retning }; },
      inn(L, I, i, p) {
        if (I.retning[i] == null || I.retning[i - 1] == null) return null;
        if (I.retning[i] === 1 && I.retning[i - 1] === -1) return { kjop: true, grunn: 'Supertrend snudde opp', stopp: I.st[i] };
        return { status: I.retning[i] === 1 ? `Supertrend er opp (linje ${prisTekst(I.st[i])}). Venter på neste snu.` : `Supertrend er ned. Venter på at kursen lukker over ${prisTekst(I.st[i])}.` };
      },
      ut: (pos, L, I, i) => (I.retning[i] === -1 ? 'Supertrend snudde ned' : null),
      forklaring: p => [`Supertrend med ATR ${p.atrLengde} og faktor ${tall(p.faktor, 1)}.`, 'Kjøper når trenden snur opp, med stoppen på Supertrend-linjen. Selger når den snur ned.']
    },

    skilpadde: {
      navn: 'Skilpadde (Donchian 55/20)', type: 'Utbrudd', stil: 'trend',
      kort: 'Klassisk «turtle»: kjøper ny 55-lystopp, selger når kursen faller under 20-lysbunnen.',
      param: { innLengde: 55, utLengde: 20, stoppAtr: 2 },
      ind: (L, p) => ({ topp: hoyesteFor(L.map(x => x.h), p.innLengde), bunn: lavesteFor(L.map(x => x.l), p.utLengde) }),
      inn(L, I, i, p) {
        if (I.topp[i] == null) return null;
        if (L[i].c > I.topp[i]) return { kjop: true, grunn: `Ny ${p.innLengde}-lystopp` };
        return { status: `Venter på lukking over ${prisTekst(I.topp[i])} (toppen de siste ${p.innLengde} lysene).` };
      },
      ut: (pos, L, I, i, p) => (I.bunn[i] != null && L[i].c < I.bunn[i] ? `Under ${p.utLengde}-lysbunnen` : null),
      forklaring: p => [`Kjøper når kursen lukker over toppen de siste ${p.innLengde} lysene.`, `Selger når den lukker under bunnen de siste ${p.utLengde} lysene.`]
    },

    momentum: {
      navn: 'Momentum', type: 'Momentum', stil: 'dag',
      kort: 'Kjøper når kursen har steget raskt nok over en periode, og rir på farten.',
      param: { rocLengde: 24, rocProsent: 3, emaTrend: 50, stoppAtr: 2, trailStartR: 1, trailAtr: 2.5 },
      variant: { '15m': { rocLengde: 16, rocProsent: 1.2 }, '4h': { rocLengde: 18, rocProsent: 6 } },
      ind: (L, p, c) => ({ roc: c.map((x, i) => (i >= p.rocLengde ? (x / c[i - p.rocLengde] - 1) * 100 : null)), emaTrend: ema(c, p.emaTrend) }),
      inn(L, I, i, p) {
        if (I.roc[i - 1] == null || I.emaTrend[i] == null) return null;
        if (I.roc[i] > p.rocProsent && I.roc[i - 1] <= p.rocProsent && L[i].c > I.emaTrend[i]) return { kjop: true, grunn: `Steg ${tall(I.roc[i], 1)} % på ${p.rocLengde} lys` };
        return { status: `Endring siste ${p.rocLengde} lys: ${tall(I.roc[i], 1)} %. Venter på over ${tall(p.rocProsent, 1)} %.` };
      },
      forklaring: p => [`Kjøper når kursen har steget mer enn ${tall(p.rocProsent, 1)} % de siste ${p.rocLengde} lysene og er over EMA ${p.emaTrend}.`, 'Glidende stopp tar vare på gevinsten.']
    },

    stokastisk: {
      navn: 'Stokastisk kryss', type: 'Trend', stil: 'dag',
      kort: 'Kjøper når stokastisk snur opp fra oversolgt i en opptrend.',
      param: { kLengde: 14, kGlatt: 3, dGlatt: 3, niva: 20, utNiva: 80, emaTrend: 200, stoppAtr: 1.5, malAtr: 3 },
      ind: (L, p, c) => { const s = stokastisk(L, p.kLengde, p.kGlatt, p.dGlatt); return { k: s.k, d: s.d, emaTrend: ema(c, p.emaTrend) }; },
      inn(L, I, i, p) {
        if (I.d[i - 1] == null || I.emaTrend[i] == null) return null;
        if (L[i].c <= I.emaTrend[i]) return { status: `Nedtrend (under EMA ${p.emaTrend}). Kjøper ikke.` };
        if (I.k[i] > I.d[i] && I.k[i - 1] <= I.d[i - 1] && I.k[i - 1] < p.niva) return { kjop: true, grunn: `Stokastisk snudde opp fra ${tall(I.k[i - 1])}` };
        return { status: `Opptrend, stokastisk ${tall(I.k[i])}. Venter på kryss opp under ${p.niva}.` };
      },
      ut: (pos, L, I, i, p) => (I.k[i] > p.utNiva ? `Stokastisk over ${p.utNiva}` : null),
      forklaring: p => [`Stokastisk (${p.kLengde}, ${p.kGlatt}, ${p.dGlatt}) i opptrend (over EMA ${p.emaTrend}).`, `Kjøper når %K krysser over %D under ${p.niva}, og selger over ${p.utNiva}.`]
    },

    'z-score': {
      navn: 'Z-score (avvik fra snittet)', type: 'Tilbake til snittet', stil: 'dag',
      kort: 'Kjøper når kursen er uvanlig langt under snittet, og selger når den er tilbake.',
      param: { lengde: 50, z: 2, stoppAtr: 3 },
      ind: (L, p, c) => { const m = sma(c, p.lengde), sd = stdav(c, p.lengde, m); return { z: c.map((x, i) => (m[i] == null || !sd[i] ? null : (x - m[i]) / sd[i])), snitt: m }; },
      inn(L, I, i, p) {
        if (I.z[i] == null) return null;
        if (I.z[i] < -p.z) return { kjop: true, grunn: `${tall(-I.z[i], 1)} standardavvik under snittet`, mal: I.snitt[i] };
        return { status: `Avvik fra snittet: ${tall(I.z[i], 1)} standardavvik. Venter på under −${tall(p.z, 1)}.` };
      },
      ut: (pos, L, I, i) => (I.z[i] != null && I.z[i] > 0 ? 'Tilbake over snittet' : null),
      forklaring: p => [`Kjøper når kursen er mer enn ${tall(p.z, 1)} standardavvik under SMA ${p.lengde}.`, 'Selger når den er tilbake over snittet.']
    },

    klem: {
      navn: 'Bollinger-klem', type: 'Utbrudd', stil: 'dag',
      kort: 'Kjøper når kursen bryter ut etter en rolig periode der båndene var smale.',
      param: { bbLengde: 20, bbBredde: 2, vindu: 100, nylig: 6, emaTrend: 200, stoppAtr: 2, trailStartR: 1, trailAtr: 2.5 },
      ind: (L, p, c) => {
        const b = bollinger(c, p.bbLengde, p.bbBredde);
        const bredde = b.midt.map((m, i) => (m == null ? null : (b.opp[i] - b.ned[i]) / m));
        const klem = tom(c.length);
        for (let i = p.vindu; i < c.length; i++) {
          let mi = -1, mv = Infinity;
          for (let j = i - p.vindu + 1; j <= i; j++) if (bredde[j] != null && bredde[j] < mv) { mv = bredde[j]; mi = j; }
          klem[i] = mi >= 0 && i - mi < p.nylig;
        }
        return { bbOpp: b.opp, klem, emaTrend: ema(c, p.emaTrend) };
      },
      inn(L, I, i, p) {
        if (I.klem[i] == null || I.emaTrend[i] == null || I.bbOpp[i] == null) return null;
        if (I.klem[i] && L[i].c > I.bbOpp[i] && L[i].c > I.emaTrend[i]) return { kjop: true, grunn: 'Brøt ut av et Bollinger-klem' };
        return { status: I.klem[i] ? `Smale bånd nå. Venter på lukking over ${prisTekst(I.bbOpp[i])}.` : 'Båndene er ikke smale. Venter på en rolig periode.' };
      },
      forklaring: p => [`Båndbredden var den smaleste på ${p.vindu} lys for høyst ${p.nylig} lys siden.`, `Kjøper når kursen lukker over øvre bånd og er over EMA ${p.emaTrend}.`]
    },

    'heikin-ashi': {
      navn: 'Heikin-Ashi-trend', type: 'Trend', stil: 'trend',
      kort: 'Bruker utjevnede Heikin-Ashi-lys: kjøper når de blir grønne i en opptrend, selger ved første røde.',
      param: { antall: 2, emaTrend: 200, stoppAtr: 2 },
      ind: (L, p, c) => { const h = heikinAshi(L); return { gronn: h.gronn, emaTrend: ema(c, p.emaTrend) }; },
      inn(L, I, i, p) {
        if (I.emaTrend[i] == null || i < p.antall + 1) return null;
        if (L[i].c <= I.emaTrend[i]) return { status: `Nedtrend (under EMA ${p.emaTrend}). Kjøper ikke.` };
        let ok = !I.gronn[i - p.antall];
        for (let j = i - p.antall + 1; j <= i; j++) ok = ok && I.gronn[j];
        if (ok) return { kjop: true, grunn: `${p.antall} grønne Heikin-Ashi-lys etter rødt` };
        return { status: `Opptrend. Siste Heikin-Ashi-lys er ${I.gronn[i] ? 'grønt' : 'rødt'}.` };
      },
      ut: (pos, L, I, i) => (!I.gronn[i] ? 'Heikin-Ashi-lyset ble rødt' : null),
      forklaring: p => [`Kjøper etter ${p.antall} grønne Heikin-Ashi-lys rett etter et rødt, når kursen er over EMA ${p.emaTrend}.`, 'Selger på første røde lys.']
    },

    myntkast: {
      navn: 'Myntkast (kontroll)', type: 'Tilfeldig', stil: 'dag',
      kort: 'Kjøper helt tilfeldig. Viser hva flaks gir etter gebyrer: en god strategi bør slå denne.',
      param: { sjanse: 0.03, stoppAtr: 2, malAtr: 4 },
      variant: { '15m': { sjanse: 0.01 }, '4h': { sjanse: 0.08 } },
      ind: () => ({}),
      inn(L, I, i, p) {
        if (terning(`${I.sym}|${L[i].t}`) < p.sjanse) return { kjop: true, grunn: 'Tilfeldig kjøp' };
        return { status: `Kaster mynt ved hvert lys (${tall(p.sjanse * 100, 0)} % sjanse for kjøp).` };
      },
      forklaring: p => [`Kjøper tilfeldig med ${tall(p.sjanse * 100, 0)} % sjanse per lys, med vanlig stopp og kursmål.`,
        'Den er med for å vise hva ren flaks gir. Ligger en strategi under myntkastet, er den ikke noe å stole på.']
    },

    // ---------- Pakke 2 (desember 2026): kjente strategier fra bøker, forskning og TradingView, skrevet på nytt her ----------

    gullkors: {
      navn: 'Gullkors 50/200 døgn', type: 'Trend', stil: 'trend', intervaller: ['4h'], lysTrengs: 2000,
      kort: 'Klassikeren: eier mynten når 50-døgnssnittet er over 200-døgnssnittet, og selger ved «dødskorset».',
      param: { smaRask: 300, smaSakte: 1200, stoppAtr: 4, maksTimer: 0 },
      ind: (L, p, c) => ({ rask: sma(c, p.smaRask), sakte: sma(c, p.smaSakte) }),
      inn(L, I, i, p) {
        if (I.sakte[i] == null) return null;
        if (I.rask[i] > I.sakte[i] && L[i].c > I.rask[i]) return { kjop: true, grunn: '50-døgnssnittet er over 200-døgnssnittet og kursen over begge' };
        return { status: I.rask[i] > I.sakte[i] ? 'Gullkors, men kursen er under 50-døgnssnittet. Venter.' : '50-døgnssnittet er under 200-døgnssnittet. Venter på gullkors.' };
      },
      ut: (pos, L, I, i) => (I.rask[i] < I.sakte[i] ? 'Dødskors: 50-døgnssnittet krysset under 200-døgnssnittet' : null),
      variant: { '1d': { smaRask: 50, smaSakte: 200 } },
      forklaring: p => [`Kjøper når snittet for ${Math.round(p.smaRask / 6)} døgn er over snittet for ${Math.round(p.smaSakte / 6)} døgn og kursen er over begge.`, 'Selger når det korte snittet krysser under det lange («dødskors»). Ingen tidsgrense.'],
      forklaring1d: p => [`Kjøper når snittet for ${p.smaRask} handelsdager er over snittet for ${p.smaSakte} handelsdager og kursen er over begge.`, 'Selger når det korte snittet krysser under det lange («dødskors»). Ingen tidsgrense.']
    },

    tsmom: {
      navn: 'Tidsserie-momentum', type: 'Momentum', stil: 'trend', intervaller: ['4h'],
      kort: 'Fra forskningen: eier mynten når den har steget den siste måneden, og står over når den har falt.',
      param: { lengde: 180, stoppAtr: 4, maksTimer: 0 },
      ind: (L, p, c) => ({ mom: c.map((x, i) => (i >= p.lengde ? x / c[i - p.lengde] - 1 : null)) }),
      inn(L, I, i, p) {
        if (I.mom[i] == null) return null;
        if (I.mom[i] > 0) return { kjop: true, grunn: `Steget ${tall(I.mom[i] * 100, 1)} % siste ${Math.round(p.lengde / 6)} døgn` };
        return { status: `Ned ${tall(-I.mom[i] * 100, 1)} % siste ${Math.round(p.lengde / 6)} døgn. Venter på positiv utvikling.` };
      },
      ut: (pos, L, I, i, p) => (I.mom[i] != null && I.mom[i] < 0 ? `Lavere enn for ${Math.round(p.lengde / 6)} døgn siden` : null),
      forklaring: p => [`Kjøper når kursen er høyere enn for ${p.lengde} lys siden (${ca(p.lengde)}).`, 'Selger når den er lavere. Ingen tidsgrense.']
    },

    keltner: {
      navn: 'Keltner-utbrudd', type: 'Utbrudd', stil: 'trend',
      kort: 'Kjøper når kursen bryter over et bånd på snittet pluss to ganger svingningen (ATR), i opptrend.',
      param: { lengde: 20, faktor: 2, emaTrend: 200, stoppAtr: 2 },
      ind: (L, p, c) => { const m = ema(c, p.lengde), a = atr(L, p.lengde); return { midt: m, opp: m.map((x, i) => (x == null || a[i] == null ? null : x + p.faktor * a[i])), emaTrend: ema(c, p.emaTrend) }; },
      inn(L, I, i, p) {
        if (I.opp[i - 1] == null || I.emaTrend[i] == null) return null;
        const c = L[i].c;
        if (c > I.opp[i] && L[i - 1].c <= I.opp[i - 1] && c > I.emaTrend[i]) return { kjop: true, grunn: 'Brøt over Keltner-båndet' };
        return { status: `${trendTekst(c, I.emaTrend[i], p.emaTrend)}. Øvre bånd ${prisTekst(I.opp[i])}.` };
      },
      ut: (pos, L, I, i, p) => (I.midt[i] != null && L[i].c < I.midt[i] ? `Under EMA ${p.lengde} (midten av båndet)` : null),
      forklaring: p => [`Øvre bånd er EMA ${p.lengde} pluss ${tall(p.faktor, 1)} × ATR. Kjøper når kursen lukker over båndet og er over EMA ${p.emaTrend}.`, `Selger når kursen lukker under EMA ${p.lengde}.`]
    },

    adx: {
      navn: 'ADX-trend', type: 'Trend', stil: 'trend',
      kort: 'Kjøper når +DI krysser over −DI og ADX sier at trenden er sterk, og selger når retningen snur.',
      param: { adxLengde: 14, adxNiva: 25, emaTrend: 200, stoppAtr: 2.5 },
      ind: (L, p, c) => Object.assign(adx(L, p.adxLengde), { emaTrend: ema(c, p.emaTrend) }),
      inn(L, I, i, p) {
        if (I.adx[i] == null || I.pdi[i - 1] == null || I.emaTrend[i] == null) return null;
        const kryss = I.pdi[i] > I.mdi[i] && I.pdi[i - 1] <= I.mdi[i - 1];
        if (kryss && I.adx[i] > p.adxNiva && L[i].c > I.emaTrend[i]) return { kjop: true, grunn: `+DI krysset over −DI med ADX ${tall(I.adx[i], 0)}` };
        return { status: `ADX ${tall(I.adx[i], 0)} (sterk trend over ${p.adxNiva}). +DI er ${I.pdi[i] > I.mdi[i] ? 'over' : 'under'} −DI.` };
      },
      ut: (pos, L, I, i) => (I.mdi[i] > I.pdi[i] ? '−DI krysset over +DI' : null),
      forklaring: p => [`Kjøper når +DI krysser over −DI, ADX(${p.adxLengde}) er over ${p.adxNiva} og kursen er over EMA ${p.emaTrend}.`, 'Selger når −DI går over +DI.']
    },

    ichimoku: {
      navn: 'Ichimoku-skyen', type: 'Trend', stil: 'trend',
      kort: 'Kjøper når kursen er over skyen og den raske linjen krysser over den langsomme, og selger under kijun-linjen.',
      param: { tenkan: 9, kijun: 26, senkouB: 52, stoppAtr: 2.5 },
      ind(L, p) {
        const t = vindu(L, p.tenkan), k = vindu(L, p.kijun), b = vindu(L, p.senkouB), s = p.kijun;
        const tl = t.hh.map((h, i) => (h == null ? null : (h + t.ll[i]) / 2)), kl = k.hh.map((h, i) => (h == null ? null : (h + k.ll[i]) / 2));
        const bl = b.hh.map((h, i) => (h == null ? null : (h + b.ll[i]) / 2));
        // Skyen som gjelder nå, er regnet ut for «kijun» lys siden.
        const a = L.map((x, i) => (i >= s && tl[i - s] != null && kl[i - s] != null ? (tl[i - s] + kl[i - s]) / 2 : null));
        const sb = L.map((x, i) => (i >= s ? bl[i - s] : null));
        return { tenkan: tl, kijunL: kl, skyTopp: a.map((x, i) => (x == null || sb[i] == null ? null : Math.max(x, sb[i]))) };
      },
      inn(L, I, i, p) {
        if (I.skyTopp[i] == null || I.kijunL[i - 1] == null) return null;
        const over = L[i].c > I.skyTopp[i];
        if (over && I.tenkan[i] > I.kijunL[i] && I.tenkan[i - 1] <= I.kijunL[i - 1]) return { kjop: true, grunn: 'Over skyen, tenkan krysset over kijun' };
        return { status: `Kursen er ${over ? 'over' : 'under'} skyen (${prisTekst(I.skyTopp[i])}). Venter på at tenkan krysser over kijun over skyen.` };
      },
      ut: (pos, L, I, i) => (I.kijunL[i] != null && L[i].c < I.kijunL[i] ? 'Under kijun-linjen' : null),
      forklaring: p => [`Tenkan er midten av de siste ${p.tenkan} lysene, kijun av de siste ${p.kijun}, og skyen bygger på dem og de siste ${p.senkouB}, flyttet ${p.kijun} lys fram.`, 'Kjøper når kursen er over skyen og tenkan krysser over kijun. Selger når kursen lukker under kijun.']
    },

    sar: {
      navn: 'Parabolic SAR', type: 'Trend', stil: 'trend',
      kort: 'Kjøper når SAR-punktene snur under kursen i en opptrend, og bruker dem som stopp som strammes inn.',
      param: { sarSteg: 0.02, sarMaks: 0.2, emaTrend: 200, stoppAtr: 3 },
      ind: (L, p, c) => Object.assign(parabolsk(L, p.sarSteg, p.sarMaks), { emaTrend: ema(c, p.emaTrend) }),
      inn(L, I, i, p) {
        if (I.retning[i - 1] == null || I.emaTrend[i] == null) return null;
        if (I.retning[i] === 1 && I.retning[i - 1] === -1 && L[i].c > I.emaTrend[i]) return { kjop: true, grunn: 'SAR snudde under kursen', stopp: I.sar[i] };
        return { status: `${trendTekst(L[i].c, I.emaTrend[i], p.emaTrend)}. SAR er ${I.retning[i] === 1 ? 'under' : 'over'} kursen.` };
      },
      ut: (pos, L, I, i) => (I.retning[i] === -1 ? 'SAR snudde over kursen' : null),
      forklaring: p => [`Parabolic SAR med steg ${tall(p.sarSteg, 2)} og høyst ${tall(p.sarMaks, 2)}. Kjøper når SAR snur under kursen og kursen er over EMA ${p.emaTrend}.`, 'Stoppen settes på SAR-punktet, og den selger når SAR snur over kursen.']
    },

    chandelier: {
      navn: 'Trend med Chandelier-stopp', type: 'Trend', stil: 'trend',
      kort: 'Kjøper når kursen krysser over EMA 50 i opptrend, og selger når den faller 3 × ATR fra toppen.',
      param: { emaRask: 50, emaSakte: 200, chLengde: 22, chFaktor: 3, stoppAtr: 3 },
      ind: (L, p, c) => { const v = vindu(L, p.chLengde), a = atr(L, p.chLengde); return { rask: ema(c, p.emaRask), sakte: ema(c, p.emaSakte), lysekrone: v.hh.map((h, i) => (h == null || a[i] == null ? null : h - p.chFaktor * a[i])) }; },
      inn(L, I, i, p) {
        if (I.sakte[i] == null || I.rask[i - 1] == null) return null;
        const c = L[i].c;
        if (c > I.rask[i] && L[i - 1].c <= I.rask[i - 1] && I.rask[i] > I.sakte[i]) return { kjop: true, grunn: `Krysset over EMA ${p.emaRask} i opptrend` };
        return { status: `EMA ${p.emaRask} er ${I.rask[i] > I.sakte[i] ? 'over' : 'under'} EMA ${p.emaSakte}. Venter på kryss over EMA ${p.emaRask}.` };
      },
      ut: (pos, L, I, i, p) => (I.lysekrone[i] != null && L[i].c < I.lysekrone[i] ? `${tall(p.chFaktor, 1)} × ATR under toppen (Chandelier)` : null),
      forklaring: p => [`Kjøper når kursen krysser over EMA ${p.emaRask} og EMA ${p.emaRask} er over EMA ${p.emaSakte}.`, `Selger når kursen lukker ${tall(p.chFaktor, 1)} × ATR under toppen de siste ${p.chLengde} lysene.`]
    },

    kama: {
      navn: 'Adaptivt snitt (KAMA)', type: 'Trend', stil: 'trend',
      kort: 'Kaufmans snitt følger kursen tett når den går rett vei og ligger stille når den hakker. Kjøper over snittet.',
      param: { kamaLengde: 10, kamaRask: 2, kamaSakte: 30, emaTrend: 200, stoppAtr: 2.5 },
      ind: (L, p, c) => ({ k: kama(c, p.kamaLengde, p.kamaRask, p.kamaSakte), emaTrend: ema(c, p.emaTrend) }),
      inn(L, I, i, p) {
        if (I.k[i - 1] == null || I.emaTrend[i] == null) return null;
        const c = L[i].c;
        if (c > I.k[i] && L[i - 1].c <= I.k[i - 1] && I.k[i] > I.k[i - 1] && c > I.emaTrend[i]) return { kjop: true, grunn: 'Krysset over KAMA, som stiger' };
        return { status: `${trendTekst(c, I.emaTrend[i], p.emaTrend)}. Kursen er ${c > I.k[i] ? 'over' : 'under'} KAMA.` };
      },
      ut: (pos, L, I, i) => (I.k[i] != null && L[i].c < I.k[i] ? 'Under KAMA' : null),
      forklaring: p => [`KAMA(${p.kamaLengde}, ${p.kamaRask}, ${p.kamaSakte}). Kjøper når kursen krysser over KAMA mens den stiger, over EMA ${p.emaTrend}.`, 'Selger når kursen lukker under KAMA.']
    },

    hull: {
      navn: 'Hull-snitt', type: 'Trend', stil: 'trend',
      kort: 'Hull-snittet har lite etterslep. Kjøper når det snur opp i en opptrend, og selger når det snur ned.',
      param: { hullLengde: 55, emaTrend: 200, stoppAtr: 2.5 },
      ind: (L, p, c) => ({ h: hull(c, p.hullLengde), emaTrend: ema(c, p.emaTrend) }),
      inn(L, I, i, p) {
        if (I.h[i - 2] == null || I.emaTrend[i] == null) return null;
        const snuOpp = I.h[i] > I.h[i - 1] && I.h[i - 1] <= I.h[i - 2];
        if (snuOpp && L[i].c > I.emaTrend[i]) return { kjop: true, grunn: `Hull-snittet (${p.hullLengde}) snudde opp` };
        return { status: `${trendTekst(L[i].c, I.emaTrend[i], p.emaTrend)}. Hull-snittet ${I.h[i] > I.h[i - 1] ? 'stiger' : 'faller'}.` };
      },
      ut: (pos, L, I, i) => (I.h[i] < I.h[i - 1] ? 'Hull-snittet snudde ned' : null),
      forklaring: p => [`Kjøper når Hull-snittet (${p.hullLengde} lys) snur opp og kursen er over EMA ${p.emaTrend}.`, 'Selger når det snur ned.']
    },

    aroon: {
      navn: 'Aroon-kryss', type: 'Trend', stil: 'trend',
      kort: 'Måler hvor nylig toppen og bunnen var. Kjøper når «opp» krysser over «ned» og nye topper kommer ofte.',
      param: { aroonLengde: 25, aroonNiva: 70, emaTrend: 200, stoppAtr: 2.5 },
      ind: (L, p, c) => Object.assign(aroon(L, p.aroonLengde), { emaTrend: ema(c, p.emaTrend) }),
      inn(L, I, i, p) {
        if (I.opp[i - 1] == null || I.emaTrend[i] == null) return null;
        if (I.opp[i] > I.ned[i] && I.opp[i - 1] <= I.ned[i - 1] && I.opp[i] >= p.aroonNiva && L[i].c > I.emaTrend[i]) return { kjop: true, grunn: `Aroon opp (${tall(I.opp[i], 0)}) krysset over ned` };
        return { status: `Aroon opp ${tall(I.opp[i], 0)}, ned ${tall(I.ned[i], 0)}.` };
      },
      ut: (pos, L, I, i) => (I.ned[i] > I.opp[i] ? 'Aroon ned krysset over opp' : null),
      forklaring: p => [`Aroon(${p.aroonLengde}). Kjøper når «opp» krysser over «ned» og er minst ${p.aroonNiva}, over EMA ${p.emaTrend}.`, 'Selger når «ned» går over «opp».']
    },

    williams: {
      navn: 'Williams %R-sprett', type: 'Tilbake til snittet', stil: 'dag',
      kort: 'Kjøper når kursen har vært helt nede i perioden og snur opp, i en opptrend. Selger når den er nær toppen.',
      param: { wrLengde: 14, wrKjop: -80, wrSelg: -20, smaTrend: 200, stoppAtr: 2 },
      ind: (L, p, c) => ({ wr: williamsR(L, p.wrLengde), smaTrend: sma(c, p.smaTrend) }),
      inn(L, I, i, p) {
        if (I.wr[i - 1] == null || I.smaTrend[i] == null) return null;
        if (I.wr[i] > p.wrKjop && I.wr[i - 1] <= p.wrKjop && L[i].c > I.smaTrend[i]) return { kjop: true, grunn: `%R snudde opp fra under ${p.wrKjop}` };
        return { status: `%R er ${tall(I.wr[i], 0)}. ${L[i].c > I.smaTrend[i] ? 'Over' : 'Under'} SMA ${p.smaTrend}.` };
      },
      ut: (pos, L, I, i, p) => (I.wr[i] > p.wrSelg ? `%R over ${p.wrSelg} (nær toppen)` : null),
      forklaring: p => [`Williams %R(${p.wrLengde}). Kjøper når den krysser opp gjennom ${p.wrKjop} og kursen er over SMA ${p.smaTrend}.`, `Selger når %R er over ${p.wrSelg}.`]
    },

    obv: {
      navn: 'Volum-trend (OBV)', type: 'Volum', stil: 'trend',
      kort: 'On-Balance Volume følger hvor pengene går. Kjøper når OBV krysser over snittet sitt i opptrend.',
      param: { obvLengde: 20, emaTrend: 100, stoppAtr: 2.5 },
      ind: (L, p, c) => { const o = obv(L); return { o, oSnitt: ema(o, p.obvLengde), emaTrend: ema(c, p.emaTrend) }; },
      inn(L, I, i, p) {
        if (I.oSnitt[i - 1] == null || I.emaTrend[i] == null) return null;
        if (I.o[i] > I.oSnitt[i] && I.o[i - 1] <= I.oSnitt[i - 1] && L[i].c > I.emaTrend[i]) return { kjop: true, grunn: `OBV krysset over EMA ${p.obvLengde} av seg selv` };
        return { status: `${trendTekst(L[i].c, I.emaTrend[i], p.emaTrend)}. OBV er ${I.o[i] > I.oSnitt[i] ? 'over' : 'under'} snittet.` };
      },
      ut: (pos, L, I, i) => (I.o[i] < I.oSnitt[i] ? 'OBV under snittet sitt' : null),
      forklaring: p => [`Kjøper når OBV krysser over sitt eget snitt (EMA ${p.obvLengde}) og kursen er over EMA ${p.emaTrend}.`, 'Selger når OBV faller under snittet.']
    },

    // ---------- Våre egne strategier (utvikles i versjoner, se trading/README.md) ----------
    // v1 er utviklet på 2018–2023 og testet én gang på 2024–2026. Den ser på Bitcoin (alle.BTCUSDT) som filter for
    // hele markedet, og trenger derfor BTCUSDT blant myntene og lange lysserier (lysTrengs).
    'egen-v1': {
      navn: 'Egen v1: trend med markedsfilter', type: 'Egen', stil: 'trend', lysTrengs: 2000, marked: true,
      kort: 'Vår egen: kjøper utbrudd til ny 100-lystopp, men bare når Bitcoin er i opptrend. Satser mer per handel enn de andre.',
      param: { innLengde: 100, utLengde: 40, btcLengde: 600, stoppAtr: 2, risikoPerHandel: 0.02, maksAndelPerMynt: 0.5 },
      ind(L, p, c, ctx) {
        const btc = ctx && ctx.alle && ctx.alle.BTCUSDT;
        const btcOk = btcPaa(L, btc, p.btcLengde);
        return { topp: hoyesteFor(L.map(x => x.h), p.innLengde), bunn: lavesteFor(L.map(x => x.l), p.utLengde), btcOk };
      },
      inn(L, I, i, p) {
        if (I.topp[i] == null) return null;
        if (I.btcOk[i] == null) return { status: `Venter på nok data om Bitcoin (trendlinje over ${p.btcLengde} lys).` };
        const over = L[i].c > I.topp[i];
        if (over && I.btcOk[i]) return { kjop: true, grunn: `Ny ${p.innLengde}-lystopp, Bitcoin i opptrend` };
        if (!I.btcOk[i]) return { status: `Bitcoin er under trendlinjen (EMA ${p.btcLengde}), så ingen kjøp nå.` };
        return { status: `Bitcoin er i opptrend. Venter på lukking over ${prisTekst(I.topp[i])} (toppen de siste ${p.innLengde} lysene).` };
      },
      ut: (pos, L, I, i, p) => (I.bunn[i] != null && L[i].c < I.bunn[i] ? `Under ${p.utLengde}-lysbunnen` : null),
      forklaring: p => [
        `Kjøper når kursen lukker over toppen de siste ${p.innLengde} lysene (${ca(p.innLengde)}).`,
        `Men bare når Bitcoin er over sin trendlinje (EMA ${p.btcLengde}, ${ca(p.btcLengde)}). Da står den over i nedgangstider for hele markedet.`,
        `Selger når kursen lukker under bunnen de siste ${p.utLengde} lysene.`,
        `Risikerer ${tall(p.risikoPerHandel * 100, 1)} % av verdien per handel og har høyst ${tall(p.maksAndelPerMynt * 100, 0)} % i én mynt (de andre strategiene: 1 % og 30 %). Det gir større gevinster og større fall.`,
        'Utviklet på kursene 2018–2023 og testet én gang på 2024–2026, som den ikke hadde sett.'
      ]
    },
    'egen-v2': {
      navn: 'Egen v2: trend med markedsfilter og romsligere stopp', type: 'Egen', stil: 'trend', lysTrengs: 2000, marked: true,
      kort: 'Vår egen, versjon 2: som v1, men med stopp 3 × ATR, så den ikke stoppes ut av vanlige svingninger i en trend.',
      param: { innLengde: 100, utLengde: 40, btcLengde: 600, stoppAtr: 3, risikoPerHandel: 0.02, maksAndelPerMynt: 0.5 },
      ind(L, p, c, ctx) {
        const btc = ctx && ctx.alle && ctx.alle.BTCUSDT;
        const btcOk = btcPaa(L, btc, p.btcLengde);
        return { topp: hoyesteFor(L.map(x => x.h), p.innLengde), bunn: lavesteFor(L.map(x => x.l), p.utLengde), btcOk };
      },
      inn(L, I, i, p) {
        if (I.topp[i] == null) return null;
        if (I.btcOk[i] == null) return { status: `Venter på nok data om Bitcoin (trendlinje over ${p.btcLengde} lys).` };
        const over = L[i].c > I.topp[i];
        if (over && I.btcOk[i]) return { kjop: true, grunn: `Ny ${p.innLengde}-lystopp, Bitcoin i opptrend` };
        if (!I.btcOk[i]) return { status: `Bitcoin er under trendlinjen (EMA ${p.btcLengde}), så ingen kjøp nå.` };
        return { status: `Bitcoin er i opptrend. Venter på lukking over ${prisTekst(I.topp[i])} (toppen de siste ${p.innLengde} lysene).` };
      },
      ut: (pos, L, I, i, p) => (I.bunn[i] != null && L[i].c < I.bunn[i] ? `Under ${p.utLengde}-lysbunnen` : null),
      forklaring: p => [
        `Kjøper når kursen lukker over toppen de siste ${p.innLengde} lysene (${ca(p.innLengde)}).`,
        `Men bare når Bitcoin er over sin trendlinje (EMA ${p.btcLengde}, ${ca(p.btcLengde)}). Da står den over i nedgangstider for hele markedet.`,
        `Selger når kursen lukker under bunnen de siste ${p.utLengde} lysene.`,
        `Risikerer ${tall(p.risikoPerHandel * 100, 1)} % av verdien per handel og har høyst ${tall(p.maksAndelPerMynt * 100, 0)} % i én mynt (de andre strategiene: 1 % og 30 %). Det gir større gevinster og større fall.`,
        'Forskjellen fra v1 er stoppen: 3 × ATR i stedet for 2 × ATR, så vanlige svingninger i en trend ikke selger. Handlene blir omtrent like store, fordi de fleste uansett når taket per mynt.',
        'Utviklet på kursene 2018–2023 (+1 168 %, største fall 20 %, mot +1 272 % og 26 % for v1) og testet én gang på 2024–2026: +43 % og største fall 21 %, mot +62 % og 25 % for v1. Den slo altså ikke v1 i den prøven, men på 12 nye mynter og på 20 mynter i 2024–2026 (prøven for v3) var den den mest robuste av v1, v2 og v3.'
      ]
    },
    'egen-v3': {
      navn: 'Egen v3: tre trendsignaler med markedsfilter', type: 'Egen', stil: 'trend', lysTrengs: 2000, marked: true,
      kort: 'Vår egen, versjon 3: kjøper når ett av tre vanlige trendsignaler slår inn mens Bitcoin er i opptrend, og selger først når alle tre har snudd.',
      param: { hullLengde: 55, aroonLengde: 25, aroonNiva: 70, emaRask: 9, emaSakte: 21, emaTrend: 200, btcLengde: 600, stoppAtr: 2.5,
        risikoPerHandel: 0.015, maksAndelPerMynt: 0.4 },
      ind(L, p, c, ctx) {
        const btc = ctx && ctx.alle && ctx.alle.BTCUSDT;
        const btcOk = btcPaa(L, btc, p.btcLengde);
        const ar = aroon(L, p.aroonLengde);
        return { h: hull(c, p.hullLengde), opp: ar.opp, ned: ar.ned, rask: ema(c, p.emaRask), sakte: ema(c, p.emaSakte), emaTrend: ema(c, p.emaTrend), btcOk };
      },
      inn(L, I, i, p) {
        if (I.h[i - 2] == null || I.opp[i - 1] == null || I.sakte[i - 1] == null || I.emaTrend[i] == null) return null;
        if (I.btcOk[i] == null) return { status: `Venter på nok data om Bitcoin (trendlinje over ${p.btcLengde} lys).` };
        if (!I.btcOk[i]) return { status: `Bitcoin er under trendlinjen (EMA ${p.btcLengde}), så ingen kjøp nå.` };
        const c = L[i].c;
        if (c <= I.emaTrend[i]) return { status: `Bitcoin er i opptrend, men mynten er under EMA ${p.emaTrend}.` };
        const grunner = [];
        if (I.h[i] > I.h[i - 1] && I.h[i - 1] <= I.h[i - 2]) grunner.push(`Hull-snittet (${p.hullLengde}) snudde opp`);
        if (I.opp[i] > I.ned[i] && I.opp[i - 1] <= I.ned[i - 1] && I.opp[i] >= p.aroonNiva) grunner.push('Aroon opp krysset over ned');
        if (I.rask[i] > I.sakte[i] && I.rask[i - 1] <= I.sakte[i - 1]) grunner.push(`EMA ${p.emaRask} krysset over EMA ${p.emaSakte}`);
        if (grunner.length) return { kjop: true, grunn: grunner.join(', ') + ', Bitcoin i opptrend' };
        return { status: 'Bitcoin og mynten er i opptrend. Venter på at Hull-snittet snur opp, Aroon krysser opp eller EMA 9 krysser over EMA 21.' };
      },
      ut(pos, L, I, i, p) {
        if (I.h[i - 1] == null || I.opp[i] == null || I.sakte[i] == null) return null;
        const ned = I.h[i] < I.h[i - 1] && I.ned[i] > I.opp[i] && I.rask[i] < I.sakte[i];
        return ned ? 'Alle tre trendsignalene har snudd ned' : null;
      },
      forklaring: p => [
        `Kjøper når minst ett av tre trendsignaler slår inn: Hull-snittet (${p.hullLengde} lys) snur opp, Aroon(${p.aroonLengde}) «opp» krysser over «ned» og er minst ${p.aroonNiva}, eller EMA ${p.emaRask} krysser over EMA ${p.emaSakte}.`,
        `Men bare når mynten er over EMA ${p.emaTrend} og Bitcoin over sin trendlinje (EMA ${p.btcLengde}, ${ca(p.btcLengde)}).`,
        'Selger først når alle tre har snudd ned samtidig, ellers ved stopp-tap eller tidsgrensen.',
        `Risikerer ${tall(p.risikoPerHandel * 100, 1)} % av verdien per handel og har høyst ${tall(p.maksAndelPerMynt * 100, 0)} % i én mynt.`,
        'Utviklet på 20 mynter i 2018–2023 (de fire vi handler og 16 andre). Testet én gang på 12 nye mynter (2019–2026) og på 2024–2026: i pluss i alle 8 prøvene, men med lavere avkastning per fall enn v2 (median 0,42 mot 0,61). På BTC, ETH, XRP og BNB i 2024–2026: +58 % (v2 +43 %, v1 +62 %).'
      ]
    },
    'egen-v4': {
      navn: 'Egen v4: som v2, med gevinstlås og tapsgrense for året', type: 'Egen', stil: 'trend', lysTrengs: 2000, marked: true,
      kort: 'Vår egen, versjon 4: som v2, men satser mindre resten av året når året er 10 % i pluss, og kjøper ikke mer når året er 10 % i minus.',
      param: { innLengde: 100, utLengde: 40, btcLengde: 600, stoppAtr: 3, risikoPerHandel: 0.02, maksAndelPerMynt: 0.5,
        aarsLaas: 0.1, laasRisiko: 0.25, aarsTapsgrense: 0.1 },
      ind(L, p, c, ctx) {
        const btc = ctx && ctx.alle && ctx.alle.BTCUSDT;
        const btcOk = btcPaa(L, btc, p.btcLengde);
        return { topp: hoyesteFor(L.map(x => x.h), p.innLengde), bunn: lavesteFor(L.map(x => x.l), p.utLengde), btcOk };
      },
      inn(L, I, i, p) {
        if (I.topp[i] == null) return null;
        if (I.btcOk[i] == null) return { status: `Venter på nok data om Bitcoin (trendlinje over ${p.btcLengde} lys).` };
        const over = L[i].c > I.topp[i];
        if (over && I.btcOk[i]) return { kjop: true, grunn: `Ny ${p.innLengde}-lystopp, Bitcoin i opptrend` };
        if (!I.btcOk[i]) return { status: `Bitcoin er under trendlinjen (EMA ${p.btcLengde}), så ingen kjøp nå.` };
        return { status: `Bitcoin er i opptrend. Venter på lukking over ${prisTekst(I.topp[i])} (toppen de siste ${p.innLengde} lysene).` };
      },
      ut: (pos, L, I, i, p) => (I.bunn[i] != null && L[i].c < I.bunn[i] ? `Under ${p.utLengde}-lysbunnen` : null),
      forklaring: p => [
        `Kjøper når kursen lukker over toppen de siste ${p.innLengde} lysene (${ca(p.innLengde)}), men bare når Bitcoin er over sin trendlinje (EMA ${p.btcLengde}).`,
        `Selger når kursen lukker under bunnen de siste ${p.utLengde} lysene, ved stopp-tap eller tidsgrensen. Kjøp og salg er som i v2.`,
        `Risikerer ${tall(p.risikoPerHandel * 100, 1)} % av verdien per handel og har høyst ${tall(p.maksAndelPerMynt * 100, 0)} % i én mynt.`,
        `Gevinstlås: når året er ${tall(p.aarsLaas * 100, 0)} % i pluss, risikeres bare ${tall(p.laasRisiko * 100, 0)} % av det vanlige resten av året, så gevinsten ikke går tapt.`,
        `Tapsgrense: når året er ${tall(p.aarsTapsgrense * 100, 0)} % i minus, kjøper den ikke mer før nyttår. Handler som er åpne, kan fortsatt tape litt.`,
        'Laget for å gå i pluss flest mulig år. Utviklet på 20 mynter i 2018–2023 og prøvd én gang på 16 nye mynter og 2024–2026: i pluss i 31 av 45 kurv-år (v2: 34), men verste år −11 % (v2: −24 %) og en tredjedel mindre fall. Den gikk altså ikke i pluss alle år.'
      ]
    },
    // v5 (eieren ba om den 17. desember 2026): som v2 når Bitcoin er i opptrend, og short (lån og salg av mynter)
    // når Bitcoin er i nedtrend. langPaa/shortPaa slår sidene av og på (til forskning).
    'egen-v5': {
      navn: 'Egen v5: trend begge veier (kjøp og short)', type: 'Egen', stil: 'trend', lysTrengs: 2000, marked: true,
      kort: 'Vår egen, versjon 5: kjøper utbrudd når Bitcoin er i opptrend (som v2), og shorter brudd ned (låner og selger mynten) når Bitcoin er i nedtrend.',
      param: { innLengde: 100, utLengde: 40, btcLengde: 600, stoppAtr: 3, risikoPerHandel: 0.02, maksAndelPerMynt: 0.5,
        shortInn: 100, shortUt: 40, langPaa: 1, shortPaa: 1 },
      ind(L, p, c, ctx) {
        const btc = ctx && ctx.alle && ctx.alle.BTCUSDT;
        const btcOk = btcPaa(L, btc, p.btcLengde);
        const h = L.map(x => x.h), l = L.map(x => x.l);
        return { topp: hoyesteFor(h, p.innLengde), bunn: lavesteFor(l, p.utLengde), sBunn: lavesteFor(l, p.shortInn), sTopp: hoyesteFor(h, p.shortUt), btcOk };
      },
      inn(L, I, i, p) {
        if (I.topp[i] == null || I.sBunn[i] == null) return null;
        if (I.btcOk[i] == null) return { status: `Venter på nok data om Bitcoin (trendlinje over ${p.btcLengde} lys).` };
        const c = L[i].c;
        if (I.btcOk[i]) {
          if (!p.langPaa) return { status: 'Bitcoin er i opptrend, men kjøp er slått av.' };
          if (c > I.topp[i]) return { kjop: true, grunn: `Ny ${p.innLengde}-lystopp, Bitcoin i opptrend` };
          return { status: `Bitcoin er i opptrend. Venter på lukking over ${prisTekst(I.topp[i])} for å kjøpe.` };
        }
        if (!p.shortPaa) return { status: 'Bitcoin er i nedtrend, og short er slått av.' };
        if (c < I.sBunn[i]) return { short: true, grunn: `Ny ${p.shortInn}-lysbunn, Bitcoin i nedtrend` };
        return { status: `Bitcoin er i nedtrend. Venter på lukking under ${prisTekst(I.sBunn[i])} for å shorte.` };
      },
      ut(pos, L, I, i, p) {
        const c = L[i].c;
        if (pos.short) return I.sTopp[i] != null && c > I.sTopp[i] ? `Over ${p.shortUt}-lystoppen` : null;
        return I.bunn[i] != null && c < I.bunn[i] ? `Under ${p.utLengde}-lysbunnen` : null;
      },
      forklaring: p => [
        `Når Bitcoin er over sin trendlinje (EMA ${p.btcLengde}): kjøper når kursen lukker over toppen de siste ${p.innLengde} lysene, og selger under bunnen de siste ${p.utLengde} lysene (som v2).`,
        `Når Bitcoin er under trendlinjen: shorter når kursen lukker under bunnen de siste ${p.shortInn} lysene, altså låner mynten og selger den, og kjøper den tilbake når kursen lukker over toppen de siste ${p.shortUt} lysene. Da tjener den på at kursen faller.`,
        `Short går som på Binance Margin, og hver short er høyst halve kontoen. Men flere short samtidig kan til sammen bli større enn kontoen (på det meste rundt 190 % i historikken). Pengene fra salget står som sikkerhet, og lånet koster rente (regnet som ${tall((STANDARD.laanRente) * 100, 0)} % i året, et forsiktig anslag). Stoppen ligger over kursen. Stiger kursen mye, kan tapet bli større enn ved kjøp, fordi det ikke har noe tak.`,
        `Risikerer ${tall(p.risikoPerHandel * 100, 1)} % av verdien per handel og har høyst ${tall(p.maksAndelPerMynt * 100, 0)} % i én mynt, begge veier.`,
        'Utviklet på 2018–2023 uten finjustering: short-siden er v2 speilvendt (100 lys inn, 40 lys ut). Med 7 mynter: +9 981 % (største fall 38 %) mot +3 555 % (28 %) for v2. Short-siden alene ga +216 %, mest i fallårene 2018 (+77 %) og 2022 (+57 %). Med 30 % lånerente: +8 197 %. Med bare BTC, ETH, XRP og BNB: +2 652 % (27 %) mot +1 168 % (20 %).',
        'Prøvd én gang på 2024–i dag: +95 % (største fall 34 %) mot +55 % (25 %) for v2 med 7 mynter, og +60 % mot +43 % med 4. Men v5 var dårligere enn v2 i 2024 (+32 % mot +53 %) og 2025 (−18 % mot −3 %), og vant bare i fallåret 2026 (+82 % mot +4 %). Short-siden alene tapte 14 % og 19 % de to første årene. Lang-siden er v2, som var sett i hele perioden før. Short tjener i lange fall og taper i sidelengs marked.'
      ]
    }
  };

  // v1.1 (eieren ba om den 17. desember 2026): helt lik v1, men uten tidsgrensen (v1 selger senest etter 240 timer,
  // standarden for trendstrategier på 4-timers lys). Lagt til etter at hele 2018–2026 var sett, så det er ingen ærlig prøve.
  FAMILIER['egen-v1-1'] = Object.assign({}, FAMILIER['egen-v1'], {
    navn: 'Egen v1.1: som v1, uten tidsgrense',
    kort: 'Vår egen, versjon 1.1: som v1, men uten tidsgrensen på 240 timer, så en handel kan stå så lenge trenden varer.',
    param: Object.assign({}, FAMILIER['egen-v1'].param, { maksTimer: 0 }),
    forklaring: p => FAMILIER['egen-v1'].forklaring(p).slice(0, 4).concat([
      'Forskjellen fra v1: ingen tidsgrense. v1 selger senest etter 240 timer (10 døgn), som er standarden for alle trendstrategiene på 4-timers lys, ikke noe som ble valgt for v1. Her selges det bare under bunnen eller ved stopp-tap.',
      'Hvem som vinner, avhenger av hvor mange mynter som deler kontoen. Tidsgrensen frigjør plassene (høyst fire handler og 50 % i én mynt) til nye utbrudd. Med 7 mynter er det mange utbrudd som konkurrerer om plassene, og der vinner v1: 2018–2026 +9 424 % (største fall 32 %) mot +3 892 % (39 %). Med bare BTC, ETH, XRP og BNB i én konto er det sjelden kø, og der vinner v1.1: 2018–2023 +1 619 % mot +1 272 %, og 2024–2026 +87 % mot +62 %, men med større fall (36 % mot 26 %). Det samme gjelder når hver mynt handles for seg.'
    ])
  });

  // v1.2 (eieren ba om den 17. desember 2026): som v1.1, men hvert kjøp bruker en lik del av hele kontoen
  // (verdien delt på antall mynter strategien handler: 100 % med én mynt, 50 % med to, 20 % med fem), i stedet for å
  // regne størrelsen ut fra risikoen til stoppen. Stoppen og salgsreglene er de samme. Se likDel i risikoFor.
  FAMILIER['egen-v1-2'] = Object.assign({}, FAMILIER['egen-v1-1'], {
    navn: 'Egen v1.2: som v1.1, med lik del av kontoen',
    kort: 'Vår egen, versjon 1.2: som v1.1, men hvert kjøp bruker kontoen delt likt på myntene (100 % med én mynt, 20 % med fem).',
    param: Object.assign({}, FAMILIER['egen-v1-1'].param, { likDel: 1, maksAndelPerMynt: 1 }),
    forklaring: p => FAMILIER['egen-v1'].forklaring(p).slice(0, 3).concat([
      'Hvert kjøp bruker en lik del av hele kontoen: verdien delt på antall mynter (med 7 mynter 1/7, med bare én mynt hele kontoen). Alle myntene kan eies samtidig, og ingen penger holdes igjen som reserve. v1 og v1.1 regner i stedet størrelsen ut fra stoppen, så et tap ved stopp blir høyst 2 % av kontoen.',
      'Ingen tidsgrense, som v1.1. Stopp-tap ved 2 × ATR som i v1, så et tap ved stopp er omtrent avstanden til stoppen (ofte 3–8 %) av myntens del.',
      'Med 7 mynter i én konto: 2018–2023 +1 727 % (største fall 25 %) mot +3 074 % (39 %) for v1.1 og +5 543 % (33 %) for v1, og 2024–i dag +97 % (26 %) mot +36 % (32 %) og +69 % (25 %). Med bare BTC, ETH, XRP og BNB: 2018–2023 +822 % (37 %) mot +1 619 % og +1 272 %, og 2024–i dag +104 % (25 %) mot +87 % og +62 %. Når hver mynt handles for seg (BTC, ETH, XRP og BNB, 1 000 USD delt likt, én sammenhengende kjøring): 2018–2023 +506 % (største fall 36 %) mot +230 % (14 %) for v1.1 og +148 % (9 %) for v1, og siste 6 år +547 % (29 %) mot +184 % (18 %) og +123 % (11 %). Da står hele myntens del i mynten, så både gevinstene og fallene blir større. I én felles konto sprer lik del pengene jevnt, men setter mindre i de beste utbruddene, som v1 og v1.1 gjør når stoppen ligger nær. v1.2 ble laget etter at hele 2018–2026 var sett, så 2024–i dag er ingen ærlig prøve.'
    ])
  });

  // v2.1 (eieren ba om den 17. desember 2026): helt lik v2, men uten tidsgrensen på 240 timer. Også laget etter at
  // hele 2018–2026 var sett.
  FAMILIER['egen-v2-1'] = Object.assign({}, FAMILIER['egen-v2'], {
    navn: 'Egen v2.1: som v2, uten tidsgrense',
    kort: 'Vår egen, versjon 2.1: som v2 (stopp 3 × ATR), men uten tidsgrensen på 240 timer, så en handel kan stå så lenge trenden varer.',
    param: Object.assign({}, FAMILIER['egen-v2'].param, { maksTimer: 0 }),
    forklaring: p => FAMILIER['egen-v2'].forklaring(p).slice(0, 5).concat([
      'Forskjellen fra v2: ingen tidsgrense. v2 selger senest etter 240 timer (10 døgn), standarden for trendstrategiene på 4-timers lys. Her selges det bare under bunnen eller ved stopp-tap.',
      'Som for v1 avhenger det av hvor mange mynter som deler kontoen. Med 7 mynter: 2018–2023 +2 006 % (største fall 37 %) mot +3 555 % (28 %) for v2, men 2024–2026 +61 % mot +55 %. Med bare BTC, ETH, XRP og BNB: 2018–2023 +1 664 % (33 %) mot +1 168 % (20 %), og 2024–2026 +63 % mot +43 %. Fallene blir større uten tidsgrensen.'
    ])
  });

  // v2.2, v3.2 og v4.2 (eieren ba om dem 17. desember 2026): som v1.2, lik del av kontoen per mynt i stedet for
  // størrelse etter stoppen. v2.2 bygger på v2.1 (uten tidsgrense), slik v1.2 bygger på v1.1. v3.2 og v4.2 bygger på v3 og
  // v4 med deres egne regler, også tidsgrensen (det finnes ingen v3.1 eller v4.1). Laget etter at hele 2018–2026 var sett.
  const V6_TEKST_FORSKNING = 'Utviklet 17. desember 2026 med hele 2018–2026 sett, for å slå v1.2 de siste 4 og 6 årene. Rundt 300 varianter ble prøvd. Bare de tre endringene her hjalp både på våre 7 mynter og på 17 andre mynter som bare ble brukt som kontroll. Filtre på volum, ADX og relativ styrke, glidende stopp, kjøp av fall, short, døgnlys og timelys hjalp ikke eller gjorde det verre.';
  const V6_TEKST_RESULTAT = 'Laget etter at hele perioden var sett, og valgt fordi den slo v1.2, så tallene er ingen ærlig prøve. I historikken per 17. desember 2026, med 7 mynter i én konto: siste 4 år +325 % (største fall 24 %) mot +171 % (24 %) for v1.2, og siste 6 år +4 062 % (24 %) mot +1 806 % (24 %). Med bare BTC, ETH, XRP og BNB: +264 % og +1 687 % mot +138 % og +979 %. Hver mynt for seg var den bedre for alle 7 i begge periodene (ETH siste 6 år bare så vidt: +1 220 % mot +1 215 %). På 17 andre mynter var den bedre for 14 siste 6 år og 10 siste 4 år. Siste 2 år er begge i minus (−5 % mot −10 %), og i 2022 og 2026 var v6 litt dårligere (−3 % og −1 % mot 0 %). 27 nabovarianter (andre tall for de tre endringene) ga +295 % til +362 % siste 4 år og +2 492 % til +4 451 % siste 6 år, så valget hviler ikke på ett heldig tall. Forvent likevel mindre forskjell framover: bare papirhandelen fra nå av er en ærlig test.';
  const LIKDEL_TEKST = 'Hvert kjøp bruker en lik del av hele kontoen: verdien delt på antall mynter (med 7 mynter 1/7, med bare én mynt hele kontoen). Alle myntene kan eies samtidig, og ingen penger holdes igjen som reserve.';
  const utenRisiko = l => !/^(Risikerer|Utviklet|Prøvd|Laget for|Gevinstlås)/.test(l);
  function likDelFamilie(base, navn, kort, tekster, ekstraParam) {
    return Object.assign({}, FAMILIER[base], {
      navn, kort,
      param: Object.assign({}, FAMILIER[base].param, { likDel: 1, maksAndelPerMynt: 1 }, ekstraParam || {}),
      forklaring: p => FAMILIER[base].forklaring(p).filter(utenRisiko).concat([LIKDEL_TEKST], tekster(p))
    });
  }
  FAMILIER['egen-v2-2'] = likDelFamilie('egen-v2', 'Egen v2.2: som v2.1, med lik del av kontoen',
    'Vår egen, versjon 2.2: som v2.1 (stopp 3 × ATR, ingen tidsgrense), men hvert kjøp bruker kontoen delt likt på myntene.',
    () => ['Ingen tidsgrense, som v2.1: selges bare under bunnen eller ved stopp-tap.', 'Med 7 mynter i én konto: 2018–2023 +2 316 % (største fall 30 %) mot +2 006 % (37 %) for v2.1 og +3 555 % (28 %) for v2, og 2024–i dag +77 % (28 %) mot +61 % og +55 %. Med bare BTC, ETH, XRP og BNB: 2018–2023 +1 029 % (42 %) mot +1 664 % og +1 168 %, og 2024–i dag +97 % (27 %) mot +63 % og +43 %. Hver mynt for seg (de fire, én sammenhengende kjøring): 2018–2023 +627 % (41 %) mot +162 % (12 %) for v2.1 og +113 % (5 %) for v2, og siste 6 år +627 % (32 %) mot +133 % og +85 %. Laget etter at hele 2018–2026 var sett, så det er ingen ærlig prøve.'], { maksTimer: 0 });
  FAMILIER['egen-v3-2'] = likDelFamilie('egen-v3', 'Egen v3.2: som v3, med lik del av kontoen',
    'Vår egen, versjon 3.2: som v3 (tre trendsignaler), men hvert kjøp bruker kontoen delt likt på myntene.',
    () => ['Ellers som v3, med samme stopp og tidsgrense.', 'Med 7 mynter i én konto: 2018–2023 +767 % (største fall 32 %) mot +908 % (37 %) for v3, og 2024–i dag +45 % (26 %) mot +96 % (27 %). Med bare BTC, ETH, XRP og BNB: 2018–2023 +585 % (38 %) mot +551 % (29 %), og 2024–i dag +51 % (24 %) mot +58 % (20 %). Hver mynt for seg (de fire): 2018–2023 +446 % (41 %) mot +74 % (11 %), og siste 6 år +319 % (27 %) mot +55 % (11 %). Laget etter at hele 2018–2026 var sett, så det er ingen ærlig prøve.']);
  FAMILIER['egen-v4-2'] = likDelFamilie('egen-v4', 'Egen v4.2: som v4, med lik del av kontoen',
    'Vår egen, versjon 4.2: som v4 (gevinstlås og tapsgrense for året), men hvert kjøp bruker kontoen delt likt på myntene.',
    p => [`Gevinstlås: når året er ${tall(p.aarsLaas * 100, 0)} % i pluss, kjøper den bare for ${tall(p.laasRisiko * 100, 0)} % av den like delen resten av året.`,
      'Ellers som v4, med samme stopp og tidsgrense.', 'Med 7 mynter i én konto: 2018–2023 +344 % (største fall 18 %) mot +755 % (16 %) for v4, og 2024–i dag +18 % (17 %) mot +26 % (17 %). Med bare BTC, ETH, XRP og BNB: 2018–2023 +118 % (22 %) mot +341 % (14 %), og 2024–i dag +43 % (11 %) mot +44 % (13 %). Hver mynt for seg (de fire): 2018–2023 +226 % (19 %) mot +57 % (5 %), og siste 6 år +88 % (18 %) mot +63 % (6 %). Laget etter at hele 2018–2026 var sett, så det er ingen ærlig prøve.']);

  // v6 (eieren ba 17. desember 2026 om en strategi som slår v1.2 de siste 4 og 6 årene): v1.2 med tre endringer som
  // alle hjalp både på våre 7 mynter og på 17 kontrollmynter: kjøper alt når kursen er nær toppen (innAtr × ATR under),
  // bredere stopp, og selger når Bitcoin lukker under et raskere snitt (btcUt). Forsket fram med hele 2018–2026 sett,
  // så tallene er ingen ærlig prøve. Se «v6» i trading/README.md.
  FAMILIER['egen-v6'] = {
    navn: 'Egen v6: tidligere inn, ut med Bitcoin', type: 'Egen', stil: 'trend', lysTrengs: 2000, marked: true,
    kort: 'Vår egen, versjon 6: som v1.2, men kjøper allerede når kursen er nær toppen, har bredere stopp og selger når Bitcoin faller under sitt raskere snitt.',
    param: { innLengde: 100, innAtr: 1, utLengde: 40, btcLengde: 600, btcUt: 400, stoppAtr: 3, maksTimer: 0, likDel: 1, maksAndelPerMynt: 1 },
    ind(L, p, c, ctx) {
      const btc = ctx && ctx.alle && ctx.alle.BTCUSDT;
      // btcOk: Bitcoin over trendlinjen (kjøp tillatt). btcSvak: Bitcoin under salgslinjen (selg, og ingen nye kjøp).
      const btcOk = btcPaa(L, btc, p.btcLengde), btcSvak = btcPaa(L, btc, p.btcUt, true);
      return { topp: hoyesteFor(L.map(x => x.h), p.innLengde), bunn: lavesteFor(L.map(x => x.l), p.utLengde), btcOk, btcSvak };
    },
    inn(L, I, i, p) {
      if (I.topp[i] == null) return null;
      if (I.btcOk[i] == null) return { status: `Venter på nok data om Bitcoin (trendlinje over ${p.btcLengde} lys).` };
      if (!I.btcOk[i]) return { status: `Bitcoin er under trendlinjen (EMA ${p.btcLengde}), så ingen kjøp nå.` };
      if (I.btcSvak[i]) return { status: `Bitcoin er under salgslinjen (EMA ${p.btcUt}), så ingen kjøp nå.` };
      const c = L[i].c, grense = I.topp[i] - p.innAtr * (I.atr[i] || 0);
      if (c > I.topp[i]) return { kjop: true, grunn: `Ny ${p.innLengde}-lystopp, Bitcoin i opptrend` };
      if (c > grense) return { kjop: true, grunn: `Nær ${p.innLengde}-lystoppen, Bitcoin i opptrend` };
      return { status: `Bitcoin er i opptrend. Venter på lukking over ${prisTekst(grense)} (${tall(p.innAtr, 1)} × ATR under toppen de siste ${p.innLengde} lysene).` };
    },
    ut(pos, L, I, i, p) {
      if (I.btcSvak[i]) return `Bitcoin under EMA ${p.btcUt}`;
      return I.bunn[i] != null && L[i].c < I.bunn[i] ? `Under ${p.utLengde}-lysbunnen` : null;
    },
    forklaring: p => [
      `Kjøper når kursen lukker høyst ${tall(p.innAtr, 1)} × ATR under toppen de siste ${p.innLengde} lysene (${ca(p.innLengde)}), altså litt før selve utbruddet. ATR er hvor mye kursen pleier å svinge per lys. v1.2 venter til kursen er over toppen.`,
      `Men bare når Bitcoin er over sin trendlinje (EMA ${p.btcLengde}, ${ca(p.btcLengde)}) og over salgslinjen under.`,
      `Selger når kursen lukker under bunnen de siste ${p.utLengde} lysene, og selger alt når Bitcoin lukker under sin salgslinje (EMA ${p.btcUt}, ${ca(p.btcUt)}). v1.2 selger ikke når Bitcoin snur, den bare lar være å kjøpe.`,
      'Bare kjøp: den låner aldri og shorter aldri. Når Bitcoin er i nedtrend, står pengene i USDT.',
      LIKDEL_TEKST + ' Ingen tidsgrense, som v1.2.',
      V6_TEKST_FORSKNING,
      V6_TEKST_RESULTAT
    ]
  };

  // Tatt ut 13. desember 2026 (eieren ba om det): tapte penger i hvert eneste år 2018–2026 i historikken.
  // De kjøres ikke lenger av boten eller i backtestene, men kan fortsatt prøves under «Test strategi».
  const FJERNET = new Set([
    'tilbaketrekk-15m', 'utbrudd-15m', 'bollinger-15m', 'bollinger-1h', 'ema-kryss-15m', 'macd-15m',
    'rsi2-15m', 'rsi2-1h', 'rsi2-4h', 'supertrend-15m', 'momentum-15m', 'momentum-1h', 'stokastisk-15m',
    'stokastisk-1h', 'z-score-15m', 'z-score-1h', 'klem-15m', 'heikin-ashi-15m', 'heikin-ashi-1h',
    'myntkast-15m', 'myntkast-1h', 'keltner-15m', 'adx-15m', 'ichimoku-15m', 'sar-15m', 'chandelier-15m',
    'kama-15m', 'kama-1h', 'hull-15m', 'aroon-15m', 'williams-15m', 'williams-1h', 'obv-15m'
  ]);
  function erFjernet(id) { return FJERNET.has(id); }

  // marked 'aksjer': alle typene på døgnlys (id <type>-1d). Ellers kryptostrategiene.
  function strategiIder(marked) {
    const ut = [];
    if (marked === 'aksjer' || marked === 'valuta') { for (const f of Object.keys(FAMILIER)) ut.push(`${f}-1d`); return ut; }
    for (const [f, d] of Object.entries(FAMILIER)) for (const iv of d.intervaller || INTERVALLER) if (!FJERNET.has(`${f}-${iv}`)) ut.push(`${f}-${iv}`);
    return ut;
  }

  // Bygger en strategi (familie + intervall + parametre). overstyr er { id: { param: verdi } } fra innstillingene.
  // Døgnlys (1d, aksjene) bruker innstillingene for 4 timer der typen har egne per intervall, og tidsgrensen i
  // timer ganges med seks (samme antall lys).
  function lagStrategi(id, overstyr) {
    const m = /^(.+)-(15m|1h|4h|1d)$/.exec(id);
    if (!m || !FAMILIER[m[1]]) return null;
    const f = FAMILIER[m[1]], iv = m[2];
    if (iv !== '1d' && f.intervaller && !f.intervaller.includes(iv)) return null;
    const variant = (f.variant || {})[iv] || (iv === '1d' ? (f.variant || {})['4h'] : null);
    const fp = iv === '1d' && f.param && f.param.maksTimer ? Object.assign({}, f.param, { maksTimer: f.param.maksTimer * 6 }) : f.param;
    const param = Object.assign({}, FELLES, { maksTimer: TIDSGRENSE[f.stil][iv] }, fp, variant, (overstyr || {})[id]);
    const kort = f.type === 'Egen' && (iv === '15m' || iv === '1h') ? f.kort.replace('240 timer', TIDSGRENSE.trend[iv] + ' timer') : f.kort;
    return { id, familie: m[1], intervall: iv, ivMs: INTERVALL_MS[iv], navn: f.navn, type: f.type, kort, stil: f.stil, param };
  }
  // Strategien med bare én mynt («alene»): samme regler, men hele kontoen kan stå i den ene mynten.
  // Brukes til å regne ut hver mynt for seg, så dashbordet kan dele pengene likt på myntene man velger.
  function soloStrategi(id, overstyr) {
    const egne = (overstyr || {})[id] || {};
    return lagStrategi(id, { [id]: Object.assign({}, egne, { maksAndelPerMynt: 1 }) });
  }
  function alleStrategier(cfg) { return strategiIder().map(id => lagStrategi(id, cfg && cfg.overstyr)); }
  // Handlene lagres alltid for felles konto med alle myntene og for hver mynt alene. For utvalgene av mynter og for
  // lånenivåene lagres de bare for våre egne strategier, og ikke på 15 minutter og 1 time (tusenvis av handler i
  // rundt 40 filer per strategi ville tatt for mye plass på datagrenen).
  function handlerOveralt(strat) { return !!strat && strat.type === 'Egen' && strat.intervall !== '15m' && strat.intervall !== '1h'; }

  // marked: 'aksjer' eller 'valuta' for døgnlysene (standard aksjer).
  function forklaring(strat, marked) {
    const f = FAMILIER[strat.familie], p = strat.param, dogn = strat.intervall === '1d';
    const kortLys = !dogn && f.type === 'Egen' && strat.intervall !== '4h';
    const ut = dogn ? forklaringDogn(f, p, marked === 'valuta') : kortLys ? forklaringKortLys(f, p, strat.intervall) : f.forklaring(p).slice();
    ut.push(`Stopp-tap ${tall(p.stoppAtr, 1)} × ATR under kjøpet${strat.familie === 'supertrend' ? ' (eller på Supertrend-linjen)' : ''}.`);
    if (p.malAtr > 0) ut.push(`Kursmål ${tall(p.malAtr, 1)} × ATR over kjøpet.`);
    if (p.trailStartR > 0 && p.trailAtr > 0) ut.push(`Når gevinsten er like stor som risikoen, flyttes stoppen til «gevinst etter gebyr» og følger så ${tall(p.trailAtr, 1)} × ATR under toppen.`);
    if (p.maksTimer) ut.push(dogn ? `Selges senest etter ${Math.round(p.maksTimer / 24)} døgn.` : `Selges senest etter ${p.maksTimer} timer.`);
    if (p.risikoPerHandel == null && p.maksAndelPerMynt == null) ut.push('Risikerer 1 % av verdien per handel og har høyst 30 % i én mynt (felles for alle, kan endres i innstillingene).');
    return ut;
  }

  // Aksjene (døgnlys): ett lys er én handelsdag. Tidsangivelsene for 4-timerslys tas bort, Bitcoin blir S&P 500 (SPY),
  // og resultatene fra kryptoforskningen (linjer med «+N %») tas ut, siden de ikke gjelder aksjene.
  function forklaringDogn(f, p, valuta) {
    const linjer = f.forklaring1d ? f.forklaring1d(p) : f.forklaring(p)
      .filter(l => !/[+−-]\d[\d  ]*(,\d+)? %/.test(l) && !/^(Utviklet|Prøvd|Laget for|Laget etter)/.test(l))
      .map(l => l.replace(/ \((ca\. )?\d+ døgn\)/g, '').replace(/, ca\. \d+ døgn/g, '').replace(/(\d+) døgn/g, (x, n) => `${n * 6} handelsdager`).replace(/(\d+) timer\b/g, (x, n) => `${n / 4} døgn`)
        .replace(/\blysene\b/g, 'handelsdagene').replace(/\bper lys\b/g, 'per handelsdag').replace(/(\d+) lys\b/g, '$1 handelsdager')
        .replace(/\bBitcoin\b/g, valuta ? 'euroen (EUR)' : 'S&P 500 (SPY)'));
    return [valuta
      ? 'Laget for krypto på 4-timerslys. Her brukes de samme reglene på døgnlys for valutaene (ett lys er én handelsdag), ' +
        'med euroen (EUR mot USD) som markedsfilter i stedet for BTC. Reglene er ikke tilpasset valutaene.'
      : 'Laget for krypto på 4-timerslys. Her brukes de samme reglene på døgnlys for aksjene (ett lys er én handelsdag), ' +
        'med S&P 500-fondet SPY som markedsfilter i stedet for BTC. Reglene er ikke tilpasset aksjene.', ...linjer];
  }

  // Våre egne strategier på 15 minutter og 1 time (eieren ba om dem 17. desember 2026): de er laget og prøvd på
  // 4-timerslys, og her brukes de samme reglene med like mange lys. Tidene i teksten regnes om, og resultatene fra
  // forskningen (linjer med «+N %» og «Utviklet …») tas ut, siden de gjelder 4 timer.
  const LYSNAVN = { '15m': '15-minutterslys', '1h': 'timelys', '4h': '4-timerslys' };
  function forklaringKortLys(f, p, iv) {
    const grense = TIDSGRENSE.trend[iv], grenseTekst = `${grense} timer${grense >= 48 ? ` (${grense / 24} døgn)` : ''}`;
    tekstIv = iv;
    let linjer;
    try { linjer = f.forklaring(p); } finally { tekstIv = '4h'; }
    linjer = linjer
      .filter(l => !/[+−-]\d[\d  ]*(,\d+)? %/.test(l) && !/^(Utviklet|Prøvd|Laget for|Laget etter)/.test(l))
      .map(l => l.replace(/240 timer \(10 døgn\)/g, grenseTekst).replace(/4-timers lys/g, LYSNAVN[iv]).replace(' (på det meste rundt 190 % i historikken)', ''));
    return [`Laget og prøvd på 4-timerslys. Her brukes de samme reglene på ${LYSNAVN[iv]}, med like mange lys: 100 lys er ` +
      `${iv === '15m' ? 'ca. 25 timer' : 'ca. 4 døgn'} i stedet for ca. 17 døgn. Reglene er ikke tilpasset de korte lysene, og tallene fra ` +
      'forskningen gjelder ikke her. Flere handler betyr også mer i gebyrer.', ...linjer];
  }

  // alle: lysene for alle myntene i samme intervall ({ BTCUSDT: [...], ... }), for strategier som ser på hele markedet.
  function indikatorer(strat, lys, sym, alle) {
    const c = lys.map(x => x.c);
    const I = FAMILIER[strat.familie].ind(lys, strat.param, c, { sym, alle: alle || {} });
    I.atr = atr(lys, strat.param.atrLengde);
    I.sym = sym || '';
    return I;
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

  // Short: selg lånte mynter for et beløp i USDT. Gebyret trekkes i USDT.
  function simulerShort(pris, usdt, cfg, filter) {
    filter = filter || {};
    const antall = rundNed(usdt / pris, filter.steg);
    const verdi = antall * pris;
    if (antall <= 0 || verdi < (filter.minVerdi || 5)) return null;
    const g = verdi * gebyrSats(cfg, false);
    return { side: 'selg', antall, pris, verdi, gebyr: g, gebyrValuta: 'USDT', gebyrUsd: g };
  }
  // Kjøp tilbake de lånte myntene. Gebyret regnes i USDT (på Binance trekkes det i mynten, så man kjøper litt mer).
  function simulerDekk(pris, antall, cfg, filter, maker) {
    const verdi = antall * pris;
    if (antall <= 0) return null;
    const g = verdi * gebyrSats(cfg, maker);
    return { side: 'kjop', antall, pris, verdi, gebyr: g, gebyrValuta: 'USDT', gebyrUsd: g };
  }
  // Fyll for å lukke en posisjon til en pris (slure legges på her: salg lavere, kjøp tilbake høyere).
  function lukkFyll(pos, pris, cfg, filter, maker) {
    if (pos.short) return simulerDekk(maker ? pris : pris * (1 + cfg.slure), pos.antall, cfg, filter, maker);
    return simulerSalg(maker ? pris : pris * (1 - cfg.slure), pos.antall, cfg, filter, maker);
  }

  // ---------- Konto og regnskap ----------
  // Handlene har side 'kjop' når en posisjon åpnes og 'selg' når den lukkes, også for short (short: true), der
  // åpningen er et salg av lånte mynter og lukkingen et kjøp tilbake. Da kan statistikken telle likt for begge.
  // Lånte mynter står i konto.lan (antall per mynt) og trekkes fra verdien.

  function nyKonto(cfg, tid) {
    return {
      valuta: cfg.valuta, startkapital: cfg.startkapital, start: tid,
      saldo: { [cfg.valuta]: cfg.startkapital }, posisjoner: {}, handler: [],
      gebyrTotalt: 0, realisert: 0, topp: cfg.startkapital, dag: null, nodstopp: null, pause: {}, nesteId: 1
    };
  }

  // Symbolet for en mynt (BTC -> BTCUSDT). Huskes, fordi verdien regnes ut for hvert lys i backtestene og det
  // ellers lages en ny streng (og nye lister fra Object.entries) hver gang.
  const symHurtig = {};
  function symAv(mynt, valuta) { const h = symHurtig[valuta] || (symHurtig[valuta] = {}); return h[mynt] || (h[mynt] = mynt + valuta); }
  function verdi(konto, priser) {
    let sum = 0;
    const val = konto.valuta, saldo = konto.saldo, lan = konto.lan;
    for (const mynt in saldo) {
      const antall = saldo[mynt];
      if (mynt === val) sum += antall;
      else if (antall) { const p = priser[symAv(mynt, val)]; if (p) sum += antall * p; }
    }
    if (lan) for (const mynt in lan) {
      const antall = lan[mynt];
      if (!antall) continue;
      const sym = symAv(mynt, val), p = priser[sym] || (konto.posisjoner[sym] || {}).inngang;
      if (p) sum -= antall * p;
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

  // Short: selg lånte mynter. Pengene fra salget står i USDT, men er bundet som sikkerhet for lånet (se storrelse).
  function bokforShort(konto, sym, fyll, meta, tid) {
    const b = basis(sym), v = konto.valuta;
    konto.lan = konto.lan || {};
    konto.saldo[v] += fyll.verdi - fyll.gebyrUsd;
    konto.lan[b] = (konto.lan[b] || 0) + fyll.antall;
    konto.gebyrTotalt += fyll.gebyrUsd;
    const id = konto.nesteId++;
    konto.posisjoner[sym] = {
      id, symbol: sym, short: true, antall: fyll.antall, inngang: fyll.pris, kostnad: fyll.verdi - fyll.gebyrUsd,
      tid, stopp: meta.stopp, startStopp: meta.stopp, mal: meta.mal || null, laveste: fyll.pris, hoyeste: fyll.pris,
      grunn: meta.grunn, type: meta.type || null, atr: meta.atr || null, beskyttelse: null, rente: 0, renteTid: tid
    };
    const h = {
      id, tid, symbol: sym, side: 'kjop', short: true, pris: fyll.pris, antall: fyll.antall, verdi: fyll.verdi,
      gebyr: fyll.gebyrUsd, grunn: meta.grunn, stopp: meta.stopp, mal: meta.mal || null
    };
    konto.handler.push(h);
    return h;
  }
  // Kjøp tilbake og betal lånet. Resultatet er salgssummen minus kjøpet, gebyrene og renten.
  function bokforDekk(konto, sym, fyll, grunn, tid) {
    const pos = konto.posisjoner[sym], b = basis(sym), v = konto.valuta;
    konto.saldo[v] -= fyll.verdi + fyll.gebyrUsd;
    konto.lan[b] = Math.max(0, (konto.lan[b] || 0) - fyll.antall);
    if (konto.lan[b] < 1e-12) delete konto.lan[b];
    konto.gebyrTotalt += fyll.gebyrUsd;
    const rente = pos ? pos.rente || 0 : 0;
    const resultat = (pos ? pos.kostnad : 0) - fyll.verdi - fyll.gebyrUsd - rente;
    konto.realisert += resultat;
    const h = {
      id: pos ? pos.id : null, tid, symbol: sym, side: 'selg', short: true, pris: fyll.pris, antall: fyll.antall, verdi: fyll.verdi,
      gebyr: fyll.gebyrUsd + rente, rente, grunn, resultat, resultatPst: pos && pos.kostnad ? resultat / pos.kostnad : 0,
      inngang: pos ? pos.inngang : null, holdtMin: pos ? Math.round((tid - pos.tid) / MIN) : null
    };
    konto.handler.push(h);
    if (pos) delete konto.posisjoner[sym];
    return h;
  }
  function bokforLukk(konto, sym, fyll, grunn, tid) {
    const pos = konto.posisjoner[sym];
    return pos && pos.short ? bokforDekk(konto, sym, fyll, grunn, tid) : bokforSalg(konto, sym, fyll, grunn, tid);
  }
  // Renten på lånte mynter fram til tid, trukket fra USDT (Binance regner den hver time).
  // Med lån (cfg.laan) også renten på lånte USDT: den legges til lånet og summeres i konto.laanRente.
  function belastRente(konto, priser, tid, cfg) {
    const sats = cfg.laanRente != null ? cfg.laanRente : STANDARD.laanRente;
    const P = konto.posisjoner;
    for (const sym in P) {
      const pos = P[sym];
      if (!pos.short) continue;
      const fra = pos.renteTid || pos.tid;
      if (tid <= fra) continue;
      const r = pos.antall * (priser[pos.symbol] || pos.inngang) * sats * (tid - fra) / (365 * 864e5);
      konto.saldo[konto.valuta] -= r;
      pos.rente = (pos.rente || 0) + r;
      pos.renteTid = tid;
    }
    if (!(cfg.laan > 0)) return;
    const fra = konto.laanTid != null ? konto.laanTid : konto.start;
    if (tid > fra) {
      const g = gjeld(konto);
      if (g > 0) trekkLaanRente(konto, g * sats * (tid - fra) / (365 * 864e5));
      konto.laanTid = tid;
    }
  }
  function trekkLaanRente(konto, r) {
    if (!(r > 0)) return;
    konto.saldo[konto.valuta] -= r;
    konto.laanRente = (konto.laanRente || 0) + r;
  }
  // Lånte USDT: det som mangler når pengene fra short-salg (bundet som sikkerhet) er holdt utenfor.
  function gjeld(konto) {
    let bundet = 0;
    const P = konto.posisjoner;
    for (const sym in P) if (P[sym].short) bundet += P[sym].kostnad;
    return Math.max(0, bundet - konto.saldo[konto.valuta]);
  }
  // Hvor godt lånene er dekket til prisene som er oppgitt: verdiene delt på lånene (USDT og lånte mynter), slik Binance
  // regner «margin level». Uendelig uten lån.
  function laanNivaa(konto, priser) {
    const v = konto.valuta;
    let eier = Math.max(0, konto.saldo[v]), skylder = Math.max(0, -konto.saldo[v]);
    const saldo = konto.saldo, lan = konto.lan;
    for (const mynt in saldo) if (mynt !== v && saldo[mynt]) eier += saldo[mynt] * (priser[symAv(mynt, v)] || 0);
    if (lan) for (const mynt in lan) if (lan[mynt]) skylder += lan[mynt] * (priser[symAv(mynt, v)] || 0);
    return skylder > 0 ? eier / skylder : Infinity;
  }

  // ---------- Risiko ----------

  let aarDato = '', aarSist = '';
  function oppdaterRisiko(konto, verdiNaa, tid, cfg) {
    const meldinger = [];
    const dato = osloDato(tid);
    if (dato !== aarDato) { aarDato = dato; aarSist = dato.slice(0, 4); }   // året huskes per dato (kalles for hvert lys)
    if (!konto.dag || konto.dag.dato !== dato) konto.dag = { dato, start: verdiNaa, stoppet: false };
    if (!konto.aar || konto.aar.aar !== aarSist) konto.aar = { aar: aarSist, start: verdiNaa };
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

  // Strategier kan ha egen risiko per handel og egen grense per mynt (param.risikoPerHandel, param.maksAndelPerMynt).
  // likDel (v1.2): hvert kjøp er verdien delt på antall mynter (antall, ellers cfg.mynter), høyst maksAndelPerMynt, med
  // like mange plasser som mynter og uten kontantreserve. Bremsene (v4.2) gjelder den like delen (se storrelse).
  // Strategier kan også ha en brems (se bremsFaktor): toppBrems, bremsMin, aarsTapsgrense, aarsMinus, aarsLaas, laasRisiko.
  const BREMS = ['toppBrems', 'bremsMin', 'aarsTapsgrense', 'aarsMinus', 'aarsLaas', 'laasRisiko'];
  function risikoFor(cfg, strat, antall) {
    const p = (strat && strat.param) || {}, r = {};
    if (p.risikoPerHandel != null) r.risikoPerHandel = p.risikoPerHandel;
    if (p.maksAndelPerMynt != null) r.maksAndelPerMynt = p.maksAndelPerMynt;
    if (p.likDel > 0) {
      const n = Math.max(1, antall || (cfg.mynter || []).length || 1);
      r.likDel = 1;
      r.maksAndelPerMynt = Math.min(p.maksAndelPerMynt != null ? p.maksAndelPerMynt : 1, 1 / n);
      r.maksPosisjoner = n;
      r.kontantReserve = 0;
    }
    for (const k of BREMS) if (p[k] != null) r[k] = p[k];
    return Object.keys(r).length ? flett(cfg, { risiko: r }) : cfg;
  }

  // Hvor stor del av vanlig risiko et nytt kjøp får (1 = vanlig, 0 = ingen kjøp). Bare for strategier som ber om det:
  // - aarsTapsgrense: ingen nye kjøp resten av kalenderåret når verdien er så mye under årets start
  // - aarsMinus: denne andelen av risikoen så lenge året er i minus
  // - aarsLaas + laasRisiko: når året er så mye i pluss, bare laasRisiko av risikoen (for å beholde gevinsten)
  // - toppBrems + bremsMin: risikoen synker jevnt med fallet fra toppen, ned til bremsMin ved et fall på toppBrems
  function bremsFaktor(konto, verdiNaa, r) {
    let f = 1;
    if (r.toppBrems && konto.topp) f = Math.min(f, Math.max(r.bremsMin != null ? r.bremsMin : 0.25, 1 - (1 - verdiNaa / konto.topp) / r.toppBrems));
    if (konto.aar && konto.aar.start) {
      const iAar = verdiNaa / konto.aar.start - 1;
      if (r.aarsTapsgrense && iAar <= -r.aarsTapsgrense) return 0;
      if (r.aarsMinus != null && iAar < 0) f = Math.min(f, r.aarsMinus);
      if (r.aarsLaas && iAar >= r.aarsLaas) f = Math.min(f, r.laasRisiko != null ? r.laasRisiko : 0.5);
    }
    return f;
  }

  // Hvor mye USDT et kjøp skal være: tap ved stopp (inkl. gebyrer) skal være høyst risikoPerHandel av verdien.
  // Med lån (cfg.laan, f.eks. 0,5 = 50 %) handler strategien som om kontoen var så mye større: hvert kjøp, grensen per
  // mynt og reserven regnes av verdien × (1 + lån), og det som mangler i USDT, lånes. Lånet blir høyst lån × verdien
  // når det kjøpes (2 000 USD og 50 % lån: handler for høyst 3 000 USD). Renten trekkes i belastRente.
  function storrelse(konto, pris, stopp, verdiNaa, cfg) {
    const r = cfg.risiko;
    const laan = cfg.laan > 0 ? +cfg.laan : 0, grunnlag = verdiNaa * (1 + laan);
    const tapPerKrone = Math.abs(pris - stopp) / pris + rundeKost(cfg);
    // Lik del (v1.2 osv.): verdien delt på antall mynter, ganget med bremsen, uansett hvor stoppen ligger.
    let usdt = r.likDel ? grunnlag * r.maksAndelPerMynt * bremsFaktor(konto, verdiNaa, r)
      : (grunnlag * r.risikoPerHandel * bremsFaktor(konto, verdiNaa, r)) / tapPerKrone;
    // Pengene fra short-salg er sikkerhet for lånet og kan ikke brukes på nytt (ingen giring).
    let bundet = 0;
    for (const p of Object.values(konto.posisjoner)) if (p.short) bundet += p.kostnad;
    const ledig = (konto.saldo[konto.valuta] + verdiNaa * laan - bundet - grunnlag * r.kontantReserve) / (1 + gebyrSats(cfg, false));
    usdt = Math.min(usdt, grunnlag * r.maksAndelPerMynt, ledig);
    return Math.max(0, usdt);
  }

  // ---------- Kjøp, salg og stopp (felles for alle strategiene) ----------
  // Vurderer om lys i (som er lukket) gir kjøpssignal for strategien. Gir alltid en statustekst til dashbordet.
  function signalInn(strat, L, I, i, cfg) {
    const f = FAMILIER[strat.familie], p = strat.param, x = L[i], a = I.atr[i];
    if (i < 1 || a == null) return { kjop: false, status: 'Samler data' };
    const r = f.inn(L, I, i, p);
    if (!r) return { kjop: false, status: 'Samler data' };
    // Short: { short: true, grunn }. Signalet har da kjop: true (åpne en posisjon) og short: true, med stoppen over kursen.
    if (r.short) {
      const stoppS = x.c + p.stoppAtr * a;
      const malS = p.malAtr > 0 ? x.c - p.malAtr * a : null;
      const forv = malS ? (x.c - malS) / x.c : (stoppS - x.c) / x.c, kostS = rundeKost(cfg);
      if (forv < p.minMalVsKost * kostS) return { kjop: false, status: `${r.grunn}, men forventet gevinst (${pst(forv, 2)}) er for liten mot gebyrene (${pst(kostS, 2)} per runde).` };
      return { kjop: true, short: true, grunn: r.grunn, pris: x.c, stopp: stoppS, mal: malS, atr: a, status: r.grunn };
    }
    if (!r.kjop) return { kjop: false, status: r.status };
    let stopp = x.c - p.stoppAtr * a;
    if (r.stopp != null && r.stopp < x.c) stopp = Math.min(r.stopp, x.c - 0.5 * a);   // egen stopp, men ikke helt inntil kursen
    const mal = r.mal != null && r.mal > x.c ? r.mal : p.malAtr > 0 ? x.c + p.malAtr * a : null;
    const forventet = mal ? (mal - x.c) / x.c : (x.c - stopp) / x.c;
    const kost = rundeKost(cfg);
    if (forventet < p.minMalVsKost * kost) {
      return { kjop: false, status: `${r.grunn}, men forventet gevinst (${pst(forventet, 2)}) er for liten mot gebyrene (${pst(kost, 2)} per runde).` };
    }
    return { kjop: true, grunn: r.grunn, pris: x.c, stopp, mal, atr: a, status: r.grunn };
  }

  // Ved hvert lukket lys mens man eier mynten: flytt stoppen opp og se etter salgssignal.
  function forvaltPosisjon(strat, pos, L, I, i, cfg) {
    const p = strat.param, x = L[i], a = I.atr[i] || pos.atr, f = FAMILIER[strat.familie];
    if (pos.short) {
      // Short: glidende stopp er ikke i bruk for short ennå; stoppen ligger fast over kursen.
      pos.laveste = Math.min(pos.laveste || pos.inngang, x.l);
      const timerS = (x.t + strat.ivMs - pos.tid) / TIME;
      let selgS = null;
      if (p.maksTimer && timerS >= p.maksTimer) selgS = `Tidsgrense (${p.maksTimer} t)`;
      else if (f.ut) selgS = f.ut(pos, L, I, i, p) || null;
      return { flyttet: false, selg: selgS };
    }
    pos.hoyeste = Math.max(pos.hoyeste, x.h);
    const R = pos.inngang - pos.startStopp;
    let ny = pos.stopp;
    if (p.trailStartR > 0 && R > 0 && pos.hoyeste >= pos.inngang + p.trailStartR * R) {
      ny = Math.max(ny, pos.inngang * (1 + rundeKost(cfg)));          // gevinsten etter gebyrer er sikret
      if (p.trailAtr > 0 && a) ny = Math.max(ny, pos.hoyeste - p.trailAtr * a);
    }
    ny = Math.min(ny, x.c * 0.999);                                  // stoppen skal ligge under kursen
    const flyttet = ny > pos.stopp * 1.0000001;
    if (flyttet) pos.stopp = ny;
    let selg = null;
    const timer = (x.t + strat.ivMs - pos.tid) / TIME;
    if (p.maksTimer && timer >= p.maksTimer) selg = `Tidsgrense (${p.maksTimer} t)`;
    else if (f.ut) selg = f.ut(pos, L, I, i, p) || null;
    return { flyttet, selg };
  }

  const TVANGSSALG = 'Tvangssalg (lånet var ikke lenger dekket)';
  function stoppGrunn(pos) { return pos.short ? 'Stopp-tap (short)' : pos.stopp >= pos.inngang ? 'Glidende stopp (gevinst sikret)' : 'Stopp-tap'; }

  // Stopp og kursmål ligger som ordre «på børsen». Sjekkes mot ett lys (1 min i papirhandel, samme intervall i backtest).
  // Treffer begge i samme lys, regnes stoppen først (det forsiktige valget).
  function sjekkStoppMal(pos, x) {
    if (pos.short) {
      if (x.o >= pos.stopp) return { pris: x.o, grunn: stoppGrunn(pos), maker: false };
      if (pos.mal && x.o <= pos.mal) return { pris: x.o, grunn: 'Kursmål nådd', maker: true };
      if (x.h >= pos.stopp) return { pris: pos.stopp, grunn: stoppGrunn(pos), maker: false };
      if (pos.mal && x.l <= pos.mal) return { pris: pos.mal, grunn: 'Kursmål nådd', maker: true };
      return null;
    }
    if (x.o <= pos.stopp) return { pris: x.o, grunn: stoppGrunn(pos), maker: false };
    if (pos.mal && x.o >= pos.mal) return { pris: x.o, grunn: 'Kursmål nådd', maker: true };
    if (x.l <= pos.stopp) return { pris: pos.stopp, grunn: stoppGrunn(pos), maker: false };
    if (pos.mal && x.h >= pos.mal) return { pris: pos.mal, grunn: 'Kursmål nådd', maker: true };
    return null;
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
    if (ref) for (const s in ref) v += ref[s] * (priser[s] || 0);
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
  // Resultat per mynt fra en liste med handler.
  function perMynt(handler) {
    const ut = {};
    for (const h of handler) {
      const m = ut[h.symbol] || (ut[h.symbol] = { handler: 0, vunnet: 0, resultat: 0, gebyr: 0 });
      m.gebyr += h.gebyr || 0;
      if (h.side === 'selg') { m.handler++; if (h.resultat > 0) m.vunnet++; m.resultat += h.resultat; }
    }
    return ut;
  }

  // Sammenligningen av strategiene (backtest og papirhandel) kjøres uten nødstopp, så man ser hele perioden.
  // Med ekte penger gjelder nødstoppen. nodstoppTid sier når den ville slått inn: [[t, verdi], ...] -> t eller null.
  function utenNodstopp(cfg) { return flett(cfg, { risiko: { maksNedgang: 0 } }); }
  function nodstoppTid(kurve, grense) {
    if (!grense) return null;
    let topp = -Infinity;
    for (const p of kurve) {
      if (p[1] == null) continue;
      if (p[1] > topp) topp = p[1];
      if (p[1] < topp * (1 - grense)) return p[0];
    }
    return null;
  }

  // ---------- Backtest ----------
  // data: { BTCUSDT: [lys...], ... } der lys = { t, o, h, l, c, v } og t er åpningstid i ms, i strategiens intervall.
  // Lysene før valg.fra brukes bare til å regne indikatorene. Signal ved lukking av et lys gir ordre på åpningen
  // av neste lys. Stopp og kursmål sjekkes mot høy/lav i lyset. valg.ind kan ha ferdige indikatorer per mynt.
  // valg.alle: lys for flere mynter enn dem det handles i (f.eks. Bitcoin som markedsfilter), ellers brukes data.
  function backtest(data, cfgInn, stratInn, valg) {
    valg = valg || {};
    const cfg = medStandard(cfgInn);
    const strat = typeof stratInn === 'string' ? lagStrategi(stratInn, cfg.overstyr) : stratInn;
    if (!strat) throw new Error('Ukjent strategi: ' + stratInn);
    const syms = Object.keys(data).filter(s => data[s] && data[s].length);
    const iv = strat.ivMs, slure = cfg.slure, cfgStr = risikoFor(cfg, strat, syms.length);
    const filtre = valg.filtre || {};
    const ind = {};
    // Lysene ligger vanligvis i stigende tid: da finnes lyset for hvert tidspunkt med en peker per mynt (mye raskere
    // enn et oppslag per mynt og lys). Ellers brukes en tabell fra tid til plass.
    let stigende = true;
    for (const s of syms) {
      ind[s] = (valg.ind && valg.ind[s]) || indikatorer(strat, data[s], s, valg.alle || data);
      const d = data[s];
      for (let i = 1; i < d.length && stigende; i++) if (!(d[i].t > d[i - 1].t)) stigende = false;
    }
    const idx = stigende ? null : syms.map(s => new Map(data[s].map((x, i) => [x.t, i])));
    const N = syms.length, lys = syms.map(s => data[s]), pek = new Array(N).fill(0), plass = new Array(N).fill(-1);
    const iPerioden = tt => (!valg.fra || tt >= valg.fra) && (!valg.til || tt + iv <= valg.til);
    // Alle tidspunktene i perioden, i stigende rekkefølge og uten gjentakelser: flettet rett fra seriene når de er
    // stigende, ellers samlet i et sett og sortert.
    let tider;
    if (stigende) {
      const p = new Array(N).fill(0);
      tider = [];
      for (;;) {
        let t = Infinity;
        for (let k = 0; k < N; k++) { const d = lys[k]; if (p[k] < d.length && d[p[k]].t < t) t = d[p[k]].t; }
        if (t === Infinity) break;
        for (let k = 0; k < N; k++) { const d = lys[k]; if (p[k] < d.length && d[p[k]].t === t) p[k]++; }
        if (iPerioden(t)) tider.push(t);
      }
    } else {
      const alle = new Set();
      for (const d of lys) for (let i = 0; i < d.length; i++) if (iPerioden(d[i].t)) alle.add(d[i].t);
      tider = [...alle].sort((a, b) => a - b);
    }
    // valg.signaler ({}): kjøpssignalene per mynt og lys huskes her og kan brukes igjen i flere kjøringer av samme
    // strategi på de samme lysene (felles konto, hver mynt alene og utvalg av myntene). Signalet avhenger bare av
    // lysene, indikatorene og strategiens regler, ikke av kontoen. undefined = ikke regnet ut, null = ikke kjøp.
    const memo = valg.signaler ? syms.map(s => valg.signaler[s] || (valg.signaler[s] = new Array(data[s].length))) : null;
    // Setter plass[k] til plassen til lyset som starter ved t for mynt k (−1 når mynten ikke har noe lys da).
    const finn = t => {
      for (let k = 0; k < N; k++) {
        if (idx) { const i = idx[k].get(t); plass[k] = i == null ? -1 : i; continue; }
        const d = lys[k];
        let p = pek[k];
        while (p < d.length && d[p].t < t) p++;
        pek[k] = p;
        plass[k] = p < d.length && d[p].t === t ? p : -1;
      }
    };
    const konto = nyKonto(cfg, tider[0]);
    const kurve = [], priser = {}, ventende = {}, startPriser = {};
    if (tider.length) { finn(tider[0]); for (let k = 0; k < N; k++) if (plass[k] >= 0) startPriser[syms[k]] = lys[k][plass[k]].o; }
    const ref = referanse(startPriser, cfg);
    // Lån (cfg.laan): hver handel får lånet etter handelen (h.lan), renten på lånte USDT trekkes fortløpende, og blir
    // verdiene mindre enn cfg.laanGrense ganger lånene, selges alt (som børsen ville gjort). laanStat samler tallene.
    const laan = cfg.laan > 0, laanSats = cfg.laanRente != null ? cfg.laanRente : STANDARD.laanRente;
    const laanStat = laan ? { rente: 0, maksAndel: 0, minNivaa: Infinity, tvang: 0 } : null;
    const medLaan = h => { if (laan && h) h.lan = gjeld(konto); return h; };
    const verst = {};

    for (const t of tider) {
      finn(t);
      if (laan) belastRente(konto, priser, t, cfg);    // hull i lysene: renten fram til dette lyset åpner
      for (let k = 0; k < N; k++) {
        const i = plass[k];
        if (i < 0) continue;
        const s = syms[k], x = lys[k][i];
        const v = ventende[s];
        if (v) {
          delete ventende[s];
          const pos = konto.posisjoner[s];
          if (v.type === 'selg' && pos) {
            belastRente(konto, priser, t, cfg);
            const f = lukkFyll(pos, x.o, cfg, filtre[s], false);
            if (f) etterSalg(medLaan(bokforLukk(konto, s, f, v.grunn, t)), s, t);
          } else if (v.type === 'kjop' && !pos && kanKjope(konto, s, cfgStr, t).ok) {
            const sg = v.signal;
            const pris = sg.short ? x.o * (1 - slure) : x.o * (1 + slure);
            const stopp = pris - (sg.pris - sg.stopp);
            const mal = sg.mal ? pris + (sg.mal - sg.pris) : null;
            const usdt = storrelse(konto, pris, stopp, verdi(konto, Object.assign({}, priser, { [s]: x.o })), cfgStr);
            const f = sg.short ? simulerShort(pris, usdt, cfg, filtre[s]) : simulerKjop(pris, usdt, cfg, filtre[s], false);
            if (f) medLaan((sg.short ? bokforShort : bokforKjop)(konto, s, f, { stopp, mal, grunn: sg.grunn, atr: sg.atr }, t));
          }
        }
        const pos = konto.posisjoner[s];
        if (pos && pos.tid <= t) {
          const tr = sjekkStoppMal(pos, x);
          if (tr) {
            if (pos.short) belastRente(konto, priser, t, cfg);
            const g0 = laan ? gjeld(konto) : 0;
            const f = lukkFyll(pos, tr.pris, cfg, filtre[s], tr.maker);
            if (f) etterSalg(medLaan(bokforLukk(konto, s, f, tr.grunn, t)), s, t);
            // Stoppen kan ha slått inn når som helst i lyset: det som ble betalt ned, koster rente for hele lyset.
            if (laan) trekkLaanRente(konto, (g0 - gjeld(konto)) * laanSats * iv / (365 * 864e5));
          }
        }
        priser[s] = x.c;
      }
      if (laan) {
        // Dårligste kurs i lyset for alle på en gang (laveste for det man eier, høyeste for det man har lånt og solgt).
        for (let k = 0; k < N; k++) {
          const s = syms[k], pos = konto.posisjoner[s];
          verst[s] = plass[k] < 0 ? priser[s] : pos && pos.short ? lys[k][plass[k]].h : lys[k][plass[k]].l;
        }
        const nivaa = laanNivaa(konto, verst), grense = cfg.laanGrense || 1.1;
        if (nivaa < laanStat.minNivaa) laanStat.minNivaa = nivaa;
        if (nivaa < grense) {
          // Børsen selger når dekningen når grensen, ikke på bunnen av lyset: kursene regnes så mye bedre enn de
          // dårligste at dekningen akkurat var på grensen (alle myntene like mye), men aldri bedre enn åpningen.
          laanStat.tvang++;
          const lam = grense / Math.max(nivaa, 1e-9);
          for (let k = 0; k < N; k++) {
            const s = syms[k], pos = konto.posisjoner[s];
            if (!pos) continue;
            const o = plass[k] < 0 ? verst[s] : lys[k][plass[k]].o;
            const pris = pos.short ? Math.max(verst[s] / lam, o) : Math.min(verst[s] * lam, o);
            const f = lukkFyll(pos, pris, cfg, filtre[s], false);
            if (f) etterSalg(medLaan(bokforLukk(konto, s, f, TVANGSSALG, t)), s, t);
          }
        }
      }
      const tLukk = t + iv;
      belastRente(konto, priser, tLukk, cfg);
      const vNaa = verdi(konto, priser);
      if (laan) { const a = vNaa > 0 ? gjeld(konto) / vNaa : 0; if (a > laanStat.maksAndel) laanStat.maksAndel = a; }
      oppdaterRisiko(konto, vNaa, tLukk, cfg);
      for (let k = 0; k < N; k++) {
        const i = plass[k];
        if (i < 0) continue;
        const s = syms[k], pos = konto.posisjoner[s];
        if (pos) {
          const f = forvaltPosisjon(strat, pos, data[s], ind[s], i, cfg);
          if (f.selg) ventende[s] = { type: 'selg', grunn: f.selg };
        } else {
          let sg = memo ? memo[k][i] : undefined;
          if (sg === undefined) {
            sg = signalInn(strat, data[s], ind[s], i, cfg);
            if (!sg.kjop) sg = null;
            if (memo) memo[k][i] = sg;
          }
          if (sg && kanKjope(konto, s, cfgStr, tLukk).ok) ventende[s] = { type: 'kjop', signal: sg };
        }
      }
      kurve.push(laan ? [tLukk, vNaa, referanseVerdi(ref, priser), konto.laanRente || 0] : [tLukk, vNaa, referanseVerdi(ref, priser)]);
    }

    function etterSalg(h, s, t) {
      if (h.resultat < 0 && cfg.risiko.pauseEtterTapTimer) konto.pause[s] = t + cfg.risiko.pauseEtterTapTimer * TIME;
    }

    const ut = { konto, kurve, handler: konto.handler, stat: statistikk(konto.handler, kurve, cfg.startkapital), cfg, strat };
    if (laan) { laanStat.rente = konto.laanRente || 0; ut.laan = laanStat; }
    return ut;
  }

  // ---------- Historikk (én sammenhengende kjøring fra 2018, se trading/bot/historikk.js) ----------
  // dager.json har per strategi daglige tall: d = endring i ln(verdi) × skala per døgn (UTC), lo = hvor langt under
  // døgnets sluttverdi den laveste verdien i døgnet var, n/w = lukkede handler/med gevinst, f = gebyrer i ppm av verdien.
  // Kjøringen bruker stor startkapital, så avrunding og minste ordre ikke spiller inn; tallene gjøres om til
  // startkapitalen ved starten av hver periode. ref har kursene ved hvert døgnskifte (null før mynten fantes).
  // Listene kan være pakket som tekst («~N» = N nuller), se pakk() i historikk.js.
  // Med lån (historikk/laan-<N>/, se cfg.laan) har hver strategi også r = renten på lånet i ppm av verdien per døgn, og
  // ls = [største lån / verdien, laveste dekning (verdier / lån), antall tvangssalg] for hele kjøringen.
  const DAGTALL = ['d', 'lo', 'n', 'w', 'f', 'r'];
  const LAAN_NIVAA = [25, 50, 100];   // lånenivåene (prosent av kontoen) som historikken regnes ut for
  // Børsene utregningene kan gjøres for: gebyret for en markedsordre (taker) og en ordre som blir stående (maker) på
  // laveste trinn, uten rabatter. Binance: 0,10 %. Nexo Pro: 0,40 % / 0,30 % under 10 000 USD omsatt på 30 dager
  // (pro.nexo.com/fees, lest 17. desember 2026; halvparten når gebyret betales med NEXO-mynten). Strategiene bruker
  // markedsordre. BORS_EKSTRA er børsene historikken regnes ut for i tillegg, i historikk/bors-<navn>/.
  const BORSER = {
    binance: { navn: 'Binance', taker: 0.001, maker: 0.001 },
    nexo: { navn: 'Nexo Pro', taker: 0.004, maker: 0.003 }
  };
  const BORS_EKSTRA = ['nexo'];
  function pakkUt(x) {
    if (typeof x !== 'string') return x;
    const ut = [];
    for (const t of x.split(',')) { if (t[0] === '~') for (let k = +t.slice(1); k > 0; k--) ut.push(0); else ut.push(+t); }
    return ut;
  }
  function histStrategi(H, id) {
    const r = H.s[id];
    if (!r) return null;
    for (const k of DAGTALL) if (r[k] != null) r[k] = pakkUt(r[k]);
    if (!r.L) {
      const L = new Array(r.d.length + 1);
      L[0] = 0;
      for (let k = 0; k < r.d.length; k++) L[k + 1] = L[k] + r.d[k];
      r.L = L;
    }
    return r;
  }
  function histRefFaktor(H, a, b) {
    const sats = gebyrSats(H, false), ut = [];
    for (const s of Object.keys(H.ref)) {
      const p = H.ref[s];
      if (p[a] && p[b]) ut.push(p[b] / p[a]);
    }
    return ut.length ? (ut.reduce((x, y) => x + y, 0) / ut.length) * (1 - sats) / (1 + H.slure) : null;
  }
  // Tall for strategien fra døgn a til døgn b (indekser fra H.start), med startkapitalen ved a.
  function periodeStat(H, id, a, b) {
    const r = histStrategi(H, id);
    if (!r || !(b > a)) return null;
    const S = H.skala, L = r.L, start = H.startkapital;
    let topp = L[a], maksNed = 0, n = 0, w = 0, gebyr = 0, rente = 0;
    for (let k = a; k < b; k++) {
      const lav = L[k + 1] - r.lo[k];
      if (lav < topp) maksNed = Math.max(maksNed, 1 - Math.exp((lav - topp) / S));
      if (L[k + 1] > topp) topp = L[k + 1];
      n += r.n[k]; w += r.w[k];
      if (r.f[k]) gebyr += (r.f[k] / 1e6) * start * Math.exp((L[k] - L[a]) / S);
      if (r.r && r.r[k]) rente += (r.r[k] / 1e6) * start * Math.exp((L[k] - L[a]) / S);
    }
    const ref = histRefFaktor(H, a, b);
    const avk = Math.exp((L[b] - L[a]) / S) - 1;
    const ut = {
      avkastning: avk, refAvkastning: ref == null ? null : ref - 1, sluttverdi: start * (1 + avk),
      handler: n, vunnet: w, tapt: n - w, treff: n ? w / n : 0, maksNedgang: maksNed, gebyr,
      perAar: Math.pow(1 + avk, 365 / (b - a)) - 1
    };
    if (r.r) ut.rente = rente;     // renten på lånet i perioden (USD med startkapitalen ved a), bare med lån
    return ut;
  }
  // Verdikurve (ett punkt per døgn) for strategien og kjøp og hold fra døgn a til b: [[t, verdi, kjøp og hold], ...]
  function periodeKurve(H, id, a, b, maks) {
    const r = histStrategi(H, id), ut = [];
    if (!r) return ut;
    const start = H.startkapital, steg = Math.max(1, Math.ceil((b - a) / (maks || 800)));
    for (let k = a; k <= b; k += (k + steg > b && k < b ? b - k : steg)) {
      const ref = histRefFaktor(H, a, k);
      ut.push([H.start + k * 864e5, start * Math.exp((r.L[k] - r.L[a]) / H.skala), ref == null ? null : start * ref]);
    }
    return ut;
  }
  // ---------- Dine mynter: pengene delt likt, hver mynt handlet for seg ----------
  // HS (historikk/solo.json eller backtest/solo.json) har samme form som dager.json, men per strategi og mynt:
  // HS.s[id][SYM] = { d, lo, n, w, f } for mynten alene i egen konto. Med syms deles startkapitalen likt på myntene
  // ved døgn a, uten omfordeling. En mynt uten tall (ikke på Binance ennå) står som kontanter.
  function soloSerie(HS, id, sym) {
    const m = HS && HS.s && HS.s[id];
    const r = m && m[sym];
    if (!r) return null;
    if (!r.L) {
      for (const k of DAGTALL) if (r[k] != null) r[k] = pakkUt(r[k]);
      const L = new Array(r.d.length + 1);
      L[0] = 0;
      for (let k = 0; k < r.d.length; k++) L[k + 1] = L[k] + r.d[k];
      r.L = L;
    }
    return r;
  }
  // Kjøp og hold for myntene, delt likt: hver mynt kjøpes ved starten, eller når den kom på Binance (kontanter før).
  function delRefFaktor(HS, syms, a, b) {
    if (!HS.ref || !syms.length) return null;
    const sats = gebyrSats(HS, false);
    let sum = 0;
    for (const s of syms) {
      const p = HS.ref[s];
      let k = a;
      while (p && k < b && !p[k]) k++;
      sum += p && p[k] && p[b] && k < b ? (p[b] / p[k]) * (1 - sats) / (1 + HS.slure) : 1;
    }
    return sum / syms.length;
  }
  function delVerdier(HS, id, syms, a) {
    const S = HS.skala, ser = syms.map(s => soloSerie(HS, id, s));
    return {
      ser, N: syms.length,
      u: (i, k) => (ser[i] ? Math.exp((ser[i].L[k] - ser[i].L[a]) / S) : 1),
      v(k) { let x = 0; for (let i = 0; i < ser.length; i++) x += this.u(i, k); return x / ser.length; }
    };
  }
  function delStat(HS, id, syms, a, b) {
    if (!(b > a) || !syms.length || !HS.s[id] || !syms.some(s => HS.s[id][s])) return null;
    const S = HS.skala, start = HS.startkapital, V = delVerdier(HS, id, syms, a), N = V.N;
    let topp = 1, maksNed = 0, n = 0, w = 0, gebyr = 0, rente = 0;
    const medRente = V.ser.some(r => r && r.r);
    for (let k = a; k < b; k++) {
      let v = 0, lav = 0;
      for (let i = 0; i < N; i++) {
        const r = V.ser[i], x = V.u(i, k + 1);
        v += x;
        if (!r) { lav += x; continue; }
        lav += x * Math.exp(-r.lo[k] / S);
        n += r.n[k]; w += r.w[k];
        if (r.f[k]) gebyr += (r.f[k] / 1e6) * (start / N) * V.u(i, k);
        if (r.r && r.r[k]) rente += (r.r[k] / 1e6) * (start / N) * V.u(i, k);
      }
      v /= N; lav /= N;
      if (lav < topp) maksNed = Math.max(maksNed, 1 - lav / topp);
      if (v > topp) topp = v;
    }
    const ref = delRefFaktor(HS, syms, a, b);
    const avk = V.v(b) - 1;
    const ut = {
      avkastning: avk, refAvkastning: ref == null ? null : ref - 1, sluttverdi: start * (1 + avk),
      handler: n, vunnet: w, tapt: n - w, treff: n ? w / n : 0, maksNedgang: maksNed, gebyr,
      perAar: Math.pow(1 + avk, 365 / (b - a)) - 1
    };
    if (medRente) ut.rente = rente;
    return ut;
  }
  function delKurve(HS, id, syms, a, b, maks) {
    const ut = [];
    if (!HS.s[id] || !syms.length) return ut;
    const start = HS.startkapital, V = delVerdier(HS, id, syms, a), steg = Math.max(1, Math.ceil((b - a) / (maks || 800)));
    for (let k = a; k <= b; k += (k + steg > b && k < b ? b - k : steg)) {
      const ref = delRefFaktor(HS, syms, a, k);
      ut.push([HS.start + k * 864e5, start * V.v(k), ref == null ? null : start * ref]);
    }
    return ut;
  }
  // ---------- Sparing: fast innskudd hver måned og uttak ved nyttår ----------
  // rel(k) er verdien ved døgn k delt på verdien ved døgn a (strategien eller kjøp og hold). Pengene følger den samme
  // prosentvise utviklingen, også det som settes inn senere (boten regner i prosent av kontoen). Innskuddet kommer den
  // 1. i hver måned etter start. Ved hvert nyttår tas valg.uttak (andel, 0–1) av beholdningen ut, også i tapsår.
  // aar har per år årets gevinst (verdien ved nyttår minus verdien ved forrige nyttår og årets innskudd), uttaket og verdien etter.
  function sparing(H, rel, a, b, valg) {
    const start = valg.start, mnd = valg.mnd || 0, uttak = valg.uttak || 0;
    const steg = Math.max(1, Math.ceil((b - a) / (valg.maks || 800)));
    let V = start, innsatt = start, uttatt = 0, aarStart = start, aarInn = 0, forrige = rel(a) || 1;
    const kurve = [], aar = [], strom = [[0, -start]];
    for (let k = a; k <= b; k++) {
      const t = H.start + k * 864e5, d = new Date(t);
      if (k > a) {
        const r = rel(k);
        if (r != null && forrige) { V *= r / forrige; forrige = r; }
        if (d.getUTCDate() === 1) {
          if (d.getUTCMonth() === 0) {
            const gevinst = V - aarStart - aarInn, u = V > 0 ? V * uttak : 0;
            V -= u; uttatt += u;
            if (u > 0) strom.push([k - a, u]);
            aar.push({ aar: d.getUTCFullYear() - 1, gevinst, uttak: u, verdi: V });
            aarStart = V; aarInn = 0;
          }
          if (k < b && mnd > 0) { V += mnd; innsatt += mnd; aarInn += mnd; strom.push([k - a, -mnd]); }
        }
      }
      if ((k - a) % steg === 0 || k === b) kurve.push([t, V, innsatt]);
    }
    strom.push([b - a, V]);
    return { kurve, innsatt, uttatt, slutt: V, gevinst: V + uttatt - innsatt, aar, perAar: internrente(strom) };
  }
  // Årlig avkastning på pengene (internrente): renten r der innskudd, uttak og verdien til slutt går opp i null,
  // når hvert beløp regnes om med (1 + r)^(døgn / 365,25). strom: [[døgn fra start, beløp]], innskudd negative.
  // Kan sammenlignes med «Snitt per år» uten sparing. null når den ikke finnes (f.eks. under ett døgn).
  function internrente(strom) {
    if (strom.length < 2 || strom[strom.length - 1][0] <= 0) return null;
    const nv = rr => strom.reduce((s, [d, x]) => s + x / Math.pow(1 + rr, d / 365.25), 0);
    let lo = -0.9999, hi = 1;
    while (nv(hi) > 0 && hi < 1e6) hi *= 2;
    if (nv(lo) < 0 || nv(hi) > 0) return null;
    for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (nv(m) > 0) lo = m; else hi = m; }
    return (lo + hi) / 2;
  }
  function histRel(H, id, a) {
    const r = histStrategi(H, id);
    return r ? k => Math.exp((r.L[k] - r.L[a]) / H.skala) : null;
  }
  function histRefRel(H, a) { return k => histRefFaktor(H, a, k); }
  function delRel(HS, id, syms, a) {
    if (!HS.s[id] || !syms.some(s => HS.s[id][s])) return null;
    const V = delVerdier(HS, id, syms, a);
    return k => V.v(k);
  }
  function delRefRel(HS, syms, a) { return k => delRefFaktor(HS, syms, a, k); }

  function histDag(H, t) { return Math.max(0, Math.min(H.dager, Math.round((t - H.start) / 864e5))); }

  return {
    soloStrategi, soloSerie, delRefFaktor, delStat, delKurve, sparing, internrente, histRel, histRefRel, delRel, delRefRel,
    histStrategi, histRefFaktor, periodeStat, periodeKurve, histDag, pakkUt, LAAN_NIVAA, BORSER, BORS_EKSTRA,
    STANDARD, INTERVALL_MS, INTERVALLER, AKSJER, AKSJE_MARKED, VALUTAER, VALUTA_MARKED, FAMILIER, medStandard, flett, basis, osloDato,
    ema, sma, rsi, atr, bollinger, macd, stokastisk, supertrend, heikinAshi, hoyesteFor, lavesteFor, terning,
    wma, hull, kama, adx, vindu, aroon, williamsR, parabolsk, obv,
    // Øk VERSJON (og ?v= i trading/index.html) når motor.js eller dashbord.js endres, så nettleseren ikke blander gamle og nye filer.
    VERSJON: 33,
    strategiIder, erFjernet, FJERNET, lagStrategi, alleStrategier, handlerOveralt, forklaring, indikatorer,
    gebyrSats, rundeKost, rundNed, rundPris, desimaler, simulerKjop, simulerSalg, simulerShort, simulerDekk, lukkFyll,
    nyKonto, verdi, bokforKjop, bokforSalg, bokforShort, bokforDekk, bokforLukk, belastRente, gjeld, laanNivaa, TVANGSSALG,
    oppdaterRisiko, kanKjope, storrelse, risikoFor, bremsFaktor,
    signalInn, forvaltPosisjon, sjekkStoppMal, stoppGrunn,
    referanse, referanseVerdi, statistikk, perMynt, backtest, utenNodstopp, nodstoppTid,
    pst, tall, prisTekst
  };
});
