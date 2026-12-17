#!/usr/bin/env node
// En liksom-børs som oppfører seg som Binance sitt WebSocket-API, laget etter den offisielle dokumentasjonen
// (github.com/binance/binance-spot-api-docs, web-socket-api.md). Brukes til å prøve «Ekte handel» (trading/js/ekte.js
// og ekte-ui.js) uten ekte penger og uten nøkler: Binance stenger både API-et og testbørsen sin for servere i USA,
// så herfra kan de ikke nås.
//
//   node trading/bot/binance-liksom.js 8098          WebSocket på ws://127.0.0.1:8098/ws-api/v3 og lys på /api/v3/klines
//
// På siden: sett localStorage «trading-ekte-adresse» til {"ws":"ws://127.0.0.1:8098/ws-api/v3","data":"http://127.0.0.1:8098"}
// (bare på localhost), og bruk nøklene LIKSOM_NOKKEL / LIKSOM_HEMMELIG under. Kursene følger en sti som styres med
// POST /styr ({ "sti": { "BTCUSDT": [[tid, kurs], ...] }, "fram": millisekunder, "saldo": { "USDT": 93 }, "feil": {...} }),
// og GET /tilstand viser saldo, ordre og handler. Dette er ikke Binance: ordrebok, delvise fyll og mye annet mangler.
'use strict';

const crypto = require('crypto');
const http = require('http');

const LIKSOM_NOKKEL = 'liksomnokkel0000000000000000000000000000000000000000000000000000';
const LIKSOM_HEMMELIG = 'liksomhemmelig00000000000000000000000000000000000000000000000000';
const MS = { '1m': 60e3, '15m': 900e3, '1h': 3600e3, '4h': 14400e3, '1d': 86400e3 };
const REGLER = {
  BTCUSDT: { steg: 0.00001, minAntall: 0.00001, prisSteg: 0.01, start: 60000 },
  ETHUSDT: { steg: 0.0001, minAntall: 0.0001, prisSteg: 0.01, start: 2000 },
  BNBUSDT: { steg: 0.001, minAntall: 0.001, prisSteg: 0.01, start: 450 },
  XRPUSDT: { steg: 0.1, minAntall: 0.1, prisSteg: 0.0001, start: 1.5 },
  SOLUSDT: { steg: 0.001, minAntall: 0.001, prisSteg: 0.01, start: 60 },
  ADAUSDT: { steg: 0.1, minAntall: 0.1, prisSteg: 0.0001, start: 0.4 },
  LINKUSDT: { steg: 0.01, minAntall: 0.01, prisSteg: 0.001, start: 8 },
  NEXOUSDT: { steg: 0.01, minAntall: 0.01, prisSteg: 0.001, start: 0.5 }
};
// De samme myntene mot USDC, med samme kurs. NEXO finnes ikke mot USDC hos Binance, og heller ikke her.
for (const s of Object.keys(REGLER)) if (s !== 'NEXOUSDT') REGLER[s.replace(/USDT$/, 'USDC')] = REGLER[s];
const KVOTER = ['USDT', 'USDC'];
const des = steg => { const s = String(steg); if (s.includes('e-')) return +s.split('e-')[1]; const i = s.indexOf('.'); return i < 0 ? 0 : s.length - i - 1; };
const paaSteg = (x, steg) => Math.abs(x / steg - Math.round(x / steg)) < 1e-6;
const t8 = x => (+x).toFixed(8);

class Feil extends Error { constructor(status, kode, msg) { super(msg); this.status = status; this.kode = kode; } }

class LiksomBors {
  constructor(valg = {}) {
    this.nokkel = valg.nokkel || LIKSOM_NOKKEL;
    this.hemmelig = valg.hemmelig || LIKSOM_HEMMELIG;
    this.avvik = valg.avvik || 0;                 // klokken: ekte tid + avvik
    if (valg.etterLys) this.settEtterLys(valg.etterLys);
    this.saldo = { USDT: { ledig: 93, laast: 0 } };
    for (const [k, v] of Object.entries(valg.saldo || {})) this.saldo[k] = { ledig: v, laast: 0 };
    this.sti = {};                                // { SYM: [[tid, kurs], ...] } stigende i tid
    this.ordre = [];
    this.handler = [];
    this.lister = [];
    this.nesteOrdre = 1000;
    this.nesteHandel = 1;
    this.nesteListe = 1;
    this.gebyr = valg.gebyr != null ? valg.gebyr : 0.001;
    this.spread = valg.spread != null ? valg.spread : 0.0002;
    // { metode, type, antall, hvis(params) }: «taus» utfører kallet uten å svare, «avvis» svarer med en feil uten å
    // utføre det, «svar» svarer med f.svar ({ status, result | error }), etter å ha utført kallet når f.utfor er satt.
    this.feil = null;
    this.kanHandle = valg.kanHandle !== false;
    this.eos = !!valg.eos;                        // kontoen er i EØS: parene mot USDT er stengt for den
    this.bnbGebyr = !!valg.bnbGebyr;              // trekk gebyrene i BNB (som «bruk BNB til gebyrer» hos Binance)
    this.sistSjekket = this.naa();
    this.kall = [];                               // logg over metodene som er kalt (til testene)
    const naa = this.naa();
    for (const [s, r] of Object.entries(REGLER)) if (s.endsWith('USDT')) this.sti[s] = standardSti(r.start, naa);
  }
  naa() { return Date.now() + this.avvik; }
  // Still klokken fram til noen minutter etter at neste lys er lukket: ['4h', 2] = to minutter etter neste 4-timerslys.
  settEtterLys(v) {
    const [iv, min] = [].concat(v), ms = MS[iv] || MS['4h'], naa = this.naa();
    this.avvik += Math.floor(naa / ms) * ms + ms + (min != null ? +min : 2) * 60e3 - naa;
  }

  // Parene mot USDC har ikke egen sti: de følger den samme kursen som mot USDT.
  stiNavn(sym) { return this.basis(sym) + 'USDT'; }
  stien(sym) { return REGLER[sym] ? this.sti[this.stiNavn(sym)] : null; }

  // Kursen på et tidspunkt: rett linje i logaritmen mellom punktene i stien, og siste stigning videre etter siste punkt.
  kurs(sym, t) {
    const p = this.stien(sym);
    if (!p) throw new Feil(400, -1121, 'Invalid symbol.');
    if (t <= p[0][0]) return p[0][1];
    for (let i = 1; i < p.length; i++) {
      if (t <= p[i][0]) { const a = p[i - 1], b = p[i], f = (t - a[0]) / (b[0] - a[0]); return Math.exp(Math.log(a[1]) + f * (Math.log(b[1]) - Math.log(a[1]))); }
    }
    return p[p.length - 1][1];
  }
  bok(sym, t = this.naa()) { const k = this.kurs(sym, t); return { bud: k * (1 - this.spread / 2), tilbud: k * (1 + this.spread / 2), siste: k }; }

  lys(sym, iv, valg = {}) {
    const ms = MS[iv];
    if (!ms) throw new Feil(400, -1120, 'Invalid interval.');
    const naa = this.naa(), grense = Math.min(1000, +valg.limit || 500);
    const sisteStart = Math.floor(naa / ms) * ms;
    let til = valg.endTime != null ? Math.min(+valg.endTime, naa) : naa;
    let slutt = Math.min(sisteStart, Math.floor(til / ms) * ms);
    let fra = valg.startTime != null ? Math.ceil(+valg.startTime / ms) * ms : slutt - (grense - 1) * ms;
    const ut = [];
    for (let t = fra; t <= slutt && ut.length < grense; t += ms) {
      const o = this.kurs(sym, t), c = this.kurs(sym, Math.min(t + ms, naa));
      // Høy og lav: innom alle punktene i stien som ligger inne i lyset, pluss en ørliten veke.
      let h = Math.max(o, c), l = Math.min(o, c);
      for (const [pt, pk] of this.stien(sym)) if (pt > t && pt < Math.min(t + ms, naa)) { h = Math.max(h, pk); l = Math.min(l, pk); }
      ut.push([t, t8(o), t8(h * 1.00001), t8(l * 0.99999), t8(c), '1000.00000000', t + ms - 1, t8(1000 * c), 100, '500.00000000', t8(500 * c), '0']);
    }
    return ut;
  }

  // ---------- Regnskap ----------
  s(asset) { return this.saldo[asset] || (this.saldo[asset] = { ledig: 0, laast: 0 }); }
  regler(sym) { const r = REGLER[sym]; if (!r) throw new Feil(400, -1121, 'Invalid symbol.'); return r; }
  kvote(sym) { return KVOTER.find(k => sym.endsWith(k)) || 'USDT'; }
  basis(sym) { return sym.slice(0, -this.kvote(sym).length); }

  handel(o, antall, pris, tid) {
    const b = this.basis(o.symbol), kv = this.kvote(o.symbol), verdi = antall * pris, kjop = o.side === 'BUY';
    // Med BNB-gebyr trekkes 75 % av gebyret i BNB (til dagens kurs) så lenge kontoen har nok BNB, ellers som vanlig.
    let gebyr = kjop ? antall * this.gebyr : verdi * this.gebyr, gebyrI = kjop ? b : kv;
    if (this.bnbGebyr && b !== 'BNB') {
      const iBnb = verdi * this.gebyr * 0.75 / this.kurs('BNB' + kv, tid);
      if (this.s('BNB').ledig >= iBnb) { gebyr = iBnb; gebyrI = 'BNB'; }
    }
    if (kjop) { this.s(kv).ledig -= verdi; this.s(b).ledig += antall; }
    else { this.s(b)[o.laast ? 'laast' : 'ledig'] -= antall; this.s(kv).ledig += verdi; o.laast = 0; }
    this.s(gebyrI).ledig -= gebyr;
    const h = {
      symbol: o.symbol, id: this.nesteHandel++, orderId: o.orderId, orderListId: o.orderListId, price: t8(pris), qty: t8(antall), quoteQty: t8(verdi),
      commission: t8(gebyr), commissionAsset: gebyrI, time: tid, isBuyer: kjop, isMaker: o.type === 'LIMIT_MAKER', isBestMatch: true
    };
    this.handler.push(h);
    o.executedQty = antall; o.cummulativeQuoteQty = verdi; o.status = 'FILLED'; o.updateTime = tid;
    return h;
  }

  // Stoppene og kursmålene som står inne: gå gjennom kursen minutt for minutt siden sist, og fyll dem som er truffet.
  sjekkStopp() {
    const naa = this.naa();
    const apne = this.ordre.filter(o => o.status === 'NEW' && (o.stopPrice || o.type === 'LIMIT_MAKER'));
    if (apne.length) {
      const fra = Math.min(this.sistSjekket, naa), steg = Math.max(60e3, Math.ceil((naa - fra) / 3000 / 60e3) * 60e3);
      const tider = [];
      for (let t = fra; t < naa; t += steg) tider.push(t);
      tider.push(naa);
      for (const sym of new Set(apne.map(o => o.symbol))) for (const [pt] of this.stien(sym)) if (pt > fra && pt < naa) tider.push(pt);
      tider.sort((a, b) => a - b);
      for (const t of tider) {
        for (const o of apne) {
          if (o.status !== 'NEW') continue;
          const k = this.kurs(o.symbol, t);
          const stopp = o.stopPrice && k <= o.stopPrice, mal = o.type === 'LIMIT_MAKER' && k >= o.price;
          if (!stopp && !mal) continue;
          this.handel(o, o.origQty, mal ? o.price : (o.type === 'STOP_LOSS' ? k * (1 - this.spread / 2) : Math.max(o.price, Math.min(o.stopPrice, k))), t);
          if (o.orderListId >= 0) {
            for (const x of this.ordre) if (x.orderListId === o.orderListId && x !== o && x.status === 'NEW') this.avbrytOrdre(x, t, 'EXPIRED');
            const l = this.lister.find(x => x.orderListId === o.orderListId);
            if (l) l.listOrderStatus = 'ALL_DONE';
          }
        }
      }
    }
    this.sistSjekket = naa;
  }
  // Fyller en andel av kursmålet (LIMIT_MAKER) i en OCO: som hos Binance avbrytes stoppen da med en gang, mens listen
  // står som EXECUTING til resten av kursmålet er fylt eller avbrutt.
  delvisFyll(sym, andel) {
    const o = this.ordre.find(x => x.symbol === sym && x.type === 'LIMIT_MAKER' && x.status === 'NEW' && x.orderListId >= 0);
    if (!o) throw new Error('Fant ikke noe åpent kursmål for ' + sym);
    const r = this.regler(sym), tid = this.naa(), b = this.basis(sym), kv = this.kvote(sym);
    const antall = +(Math.floor(o.origQty * andel / r.steg + 1e-9) * r.steg).toFixed(des(r.steg)), verdi = antall * o.price;
    const stopp = this.ordre.find(x => x.orderListId === o.orderListId && x !== o);
    // Mengden var låst på stoppen: resten flyttes over på kursmålet, som fortsatt står.
    const laast = stopp.laast; stopp.laast = 0; stopp.status = 'EXPIRED'; stopp.updateTime = tid;
    this.s(b).laast -= antall; this.s(kv).ledig += verdi * (1 - this.gebyr);
    o.laast = laast - antall; o.executedQty = antall; o.cummulativeQuoteQty = verdi; o.status = 'PARTIALLY_FILLED'; o.updateTime = tid;
    this.handler.push({ symbol: sym, id: this.nesteHandel++, orderId: o.orderId, orderListId: o.orderListId, price: t8(o.price), qty: t8(antall), quoteQty: t8(verdi),
      commission: t8(verdi * this.gebyr), commissionAsset: kv, time: tid, isBuyer: false, isMaker: true, isBestMatch: true });
    return o;
  }
  avbrytOrdre(o, tid, status = 'CANCELED') {
    if (o.laast) { const b = this.s(this.basis(o.symbol)); b.laast -= o.laast; b.ledig += o.laast; o.laast = 0; }
    o.status = status; o.updateTime = tid;
  }

  // ---------- Kall ----------
  // Sjekker nøkkel, tid og signatur slik dokumentasjonen beskriver (HMAC-SHA256 over parametrene sortert på navn).
  godkjenn(p) {
    if (!p || p.apiKey == null) throw new Feil(400, -1102, "Mandatory parameter 'apiKey' was not sent, was empty/null, or malformed.");
    if (p.apiKey !== this.nokkel) throw new Feil(401, -2015, 'Invalid API-key, IP, or permissions for action.');
    if (p.timestamp == null) throw new Feil(400, -1102, "Mandatory parameter 'timestamp' was not sent, was empty/null, or malformed.");
    if (p.signature == null) throw new Feil(400, -1102, "Mandatory parameter 'signature' was not sent, was empty/null, or malformed.");
    const naa = this.naa(), vindu = p.recvWindow != null ? +p.recvWindow : 5000;
    if (!(p.timestamp < naa + 1000 && naa - p.timestamp <= vindu)) throw new Feil(400, -1021, "Timestamp for this request is outside of the recvWindow.");
    const tekst = Object.keys(p).filter(k => k !== 'signature').sort().map(k => `${k}=${p[k]}`).join('&');
    const fasit = crypto.createHmac('sha256', this.hemmelig).update(tekst).digest('hex');
    if (String(p.signature).toLowerCase() !== fasit) throw new Feil(400, -1022, 'Signature for this request is not valid.');
  }
  tall(p, navn, paakrevd) {
    if (p[navn] == null) { if (paakrevd) throw new Feil(400, -1102, `Mandatory parameter '${navn}' was not sent, was empty/null, or malformed.`); return null; }
    const tekst = String(p[navn]);
    if (!/^\d+(\.\d+)?$/.test(tekst)) throw new Feil(400, -1100, `Illegal characters found in parameter '${navn}'; legal range is '^([0-9]{1,20})(\\.[0-9]{1,20})?$'.`);
    return +tekst;
  }
  ordreSvar(o) {
    return {
      symbol: o.symbol, orderId: o.orderId, orderListId: o.orderListId, clientOrderId: o.clientOrderId, price: t8(o.price || 0), origQty: t8(o.origQty),
      executedQty: t8(o.executedQty), origQuoteOrderQty: t8(o.origQuoteOrderQty || 0), cummulativeQuoteQty: t8(o.cummulativeQuoteQty), status: o.status,
      timeInForce: o.timeInForce || 'GTC', type: o.type, side: o.side, stopPrice: t8(o.stopPrice || 0), time: o.time, updateTime: o.updateTime,
      isWorking: o.status === 'NEW', workingTime: o.time, selfTradePreventionMode: 'NONE'
    };
  }
  // Lager og sjekker én ordre. test = bare sjekk (order.test).
  nyOrdre(p, test, listeId = -1) {
    if (!this.kanHandle) throw new Feil(401, -2015, 'Invalid API-key, IP, or permissions for action.');
    if (this.eos && this.kvote(p.symbol) === 'USDT' && REGLER[p.symbol]) throw new Feil(400, -2010, 'This symbol is not permitted for this account.');
    const sym = p.symbol, r = this.regler(sym), naa = this.naa(), bok = this.bok(sym), b = this.basis(sym);
    if (p.side !== 'BUY' && p.side !== 'SELL') throw new Feil(400, -1117, 'Invalid side.');
    const antall = this.tall(p, 'quantity'), kvote = this.tall(p, 'quoteOrderQty'), pris = this.tall(p, 'price'), stopp = this.tall(p, 'stopPrice');
    const cid = p.newClientOrderId || 'liksom' + crypto.randomBytes(6).toString('hex');
    if (!/^[.A-Z:/a-z0-9_-]{1,36}$/.test(cid)) throw new Feil(400, -1100, "Illegal characters found in parameter 'newClientOrderId'.");
    if (this.ordre.some(x => x.clientOrderId === cid && x.status === 'NEW')) throw new Feil(400, -2010, 'Duplicate order sent.');
    const o = {
      symbol: sym, orderId: this.nesteOrdre, orderListId: listeId, clientOrderId: cid, side: p.side, type: p.type, time: naa, updateTime: naa,
      price: pris || 0, stopPrice: stopp || 0, origQty: antall || 0, origQuoteOrderQty: kvote || 0, executedQty: 0, cummulativeQuoteQty: 0, status: 'NEW', laast: 0, timeInForce: p.timeInForce
    };
    const lot = a => {
      if (a < r.minAntall || !paaSteg(a, r.steg)) throw new Feil(400, -1013, 'Filter failure: LOT_SIZE');
    };
    const pristrinn = (x) => { if (!paaSteg(x, r.prisSteg)) throw new Feil(400, -1013, 'Filter failure: PRICE_FILTER'); };
    const belop = v => { if (v < 5) throw new Feil(400, -1013, 'Filter failure: NOTIONAL'); };
    if (p.type === 'MARKET') {
      if ((antall == null) === (kvote == null)) throw new Feil(400, -1102, "Mandatory parameter 'quantity' was not sent, was empty/null, or malformed.");
      const k = p.side === 'BUY' ? bok.tilbud : bok.bud;
      let a = antall;
      if (kvote != null) {
        if (des(String(p.quoteOrderQty)) > 8) throw new Feil(400, -1111, 'Parameter precision is over the maximum defined for this asset.');
        a = +(Math.floor(kvote / k / r.steg + 1e-9) * r.steg).toFixed(des(r.steg));
        if (a < r.minAntall) throw new Feil(400, -1013, 'Filter failure: LOT_SIZE');
      } else lot(a);
      belop(a * k);
      if (p.side === 'BUY' && this.s(this.kvote(sym)).ledig < a * k - 1e-9) throw new Feil(400, -2010, 'Account has insufficient balance for requested action.');
      if (p.side === 'SELL' && this.s(b).ledig < a - 1e-12) throw new Feil(400, -2010, 'Account has insufficient balance for requested action.');
      if (test) return {};
      this.nesteOrdre++;
      o.origQty = a;
      this.ordre.push(o);
      const h = this.handel(o, a, k, naa);
      const svar = this.ordreSvar(o);
      svar.transactTime = naa;
      svar.fills = [{ price: h.price, qty: h.qty, commission: h.commission, commissionAsset: h.commissionAsset, tradeId: h.id }];
      return svar;
    }
    if (p.type === 'STOP_LOSS' || p.type === 'STOP_LOSS_LIMIT' || p.type === 'LIMIT_MAKER') {
      if (p.side !== 'SELL') throw new Feil(400, -1013, 'Liksom-børsen støtter bare stopp og kursmål for salg.');
      if (antall == null) throw new Feil(400, -1102, "Mandatory parameter 'quantity' was not sent, was empty/null, or malformed.");
      lot(antall);
      if (p.type === 'LIMIT_MAKER') {
        if (pris == null) throw new Feil(400, -1102, "Mandatory parameter 'price' was not sent, was empty/null, or malformed.");
        pristrinn(pris); belop(antall * pris);
        if (pris <= bok.siste) throw new Feil(400, -2010, 'Order would immediately match and take.');
      } else {
        if (stopp == null) throw new Feil(400, -1102, "Mandatory parameter 'stopPrice' was not sent, was empty/null, or malformed.");
        pristrinn(stopp);
        if (p.type === 'STOP_LOSS_LIMIT') {
          if (pris == null || !p.timeInForce) throw new Feil(400, -1102, "Mandatory parameter 'price' was not sent, was empty/null, or malformed.");
          pristrinn(pris); belop(antall * pris);
        } else { if (pris != null) throw new Feil(400, -1106, "Parameter 'price' sent when not required."); belop(antall * bok.siste); }
        if (stopp >= bok.siste) throw new Feil(400, -2010, 'Stop price would trigger immediately.');
      }
      if (this.ordre.filter(x => x.symbol === sym && x.status === 'NEW' && x.stopPrice).length >= 5 && p.type !== 'LIMIT_MAKER') throw new Feil(400, -1013, 'Filter failure: MAX_NUM_ALGO_ORDERS');
      // I en OCO låses mengden bare én gang (de to ordrene deler den).
      const delt = listeId >= 0 && this.ordre.some(x => x.orderListId === listeId);
      if (!delt && this.s(b).ledig < antall - 1e-12) throw new Feil(400, -2010, 'Account has insufficient balance for requested action.');
      if (test) return {};
      this.nesteOrdre++;
      if (!delt) { this.s(b).ledig -= antall; this.s(b).laast += antall; o.laast = antall; }
      this.ordre.push(o);
      return { symbol: sym, orderId: o.orderId, orderListId: listeId, clientOrderId: cid, transactTime: naa };
    }
    throw new Feil(400, -1116, 'Invalid orderType.');
  }

  finnOrdre(p) {
    const o = this.ordre.find(x => x.symbol === p.symbol && (p.orderId != null ? x.orderId === +p.orderId : x.clientOrderId === p.origClientOrderId));
    if (p.orderId == null && p.origClientOrderId == null) throw new Feil(400, -1102, "Param 'origClientOrderId' or 'orderId' must be sent, but both were empty/null!");
    return o;
  }

  // Ett kall, slik det kommer over WebSocket: gir { status, result } eller { status, error }.
  behandle(metode, p = {}) {
    this.kall.push(metode);
    try {
      this.sjekkStopp();
      const signert = !['time', 'ping', 'exchangeInfo', 'ticker.book', 'ticker.price', 'klines'].includes(metode);
      if (signert) this.godkjenn(p);
      const svar = this.utfor(metode, p);
      return { status: 200, result: svar };
    } catch (e) {
      if (!(e instanceof Feil)) throw e;
      return { status: e.status, error: { code: e.kode, msg: e.message } };
    }
  }
  utfor(metode, p) {
    const naa = this.naa();
    switch (metode) {
      case 'ping': return {};
      case 'time': return { serverTime: naa };
      case 'exchangeInfo': {
        const syms = p.symbols || (p.symbol ? [p.symbol] : Object.keys(REGLER));
        return {
          timezone: 'UTC', serverTime: naa, symbols: syms.map(s => {
            const r = this.regler(s);
            return {
              symbol: s, status: 'TRADING', baseAsset: this.basis(s), quoteAsset: this.kvote(s), baseAssetPrecision: 8, quotePrecision: 8,
              orderTypes: ['LIMIT', 'LIMIT_MAKER', 'MARKET', 'STOP_LOSS', 'STOP_LOSS_LIMIT', 'TAKE_PROFIT', 'TAKE_PROFIT_LIMIT'], ocoAllowed: true, quoteOrderQtyMarketAllowed: true,
              permissions: [], permissionSets: [this.kvote(s) === 'USDT' ? ['SPOT', 'MARGIN', 'TRD_GRP_004'] : ['SPOT', 'MARGIN', 'TRD_GRP_004', 'TRD_GRP_EOS']],
              filters: [
                { filterType: 'PRICE_FILTER', minPrice: t8(r.prisSteg), maxPrice: '1000000.00000000', tickSize: t8(r.prisSteg) },
                { filterType: 'LOT_SIZE', minQty: t8(r.minAntall), maxQty: '9000.00000000', stepSize: t8(r.steg) },
                { filterType: 'NOTIONAL', minNotional: '5.00000000', applyMinToMarket: true, maxNotional: '9000000.00000000', applyMaxToMarket: false, avgPriceMins: 5 },
                { filterType: 'MAX_NUM_ALGO_ORDERS', maxNumAlgoOrders: 5 }
              ]
            };
          })
        };
      }
      case 'ticker.book': {
        const en = s => { const b = this.bok(s); return { symbol: s, bidPrice: t8(b.bud), bidQty: '1.00000000', askPrice: t8(b.tilbud), askQty: '1.00000000' }; };
        return p.symbol ? en(p.symbol) : (p.symbols || Object.keys(REGLER)).map(en);
      }
      case 'ticker.price': return { symbol: p.symbol, price: t8(this.kurs(p.symbol, naa)) };
      case 'klines': return this.lys(p.symbol, p.interval, p);
      case 'account.status': {
        const balances = Object.entries(this.saldo).filter(([, v]) => !p.omitZeroBalances || v.ledig + v.laast > 1e-12)
          .map(([asset, v]) => ({ asset, free: t8(Math.max(0, v.ledig)), locked: t8(Math.max(0, v.laast)) }));
        return {
          makerCommission: 10, takerCommission: 10, buyerCommission: 0, sellerCommission: 0, canTrade: this.kanHandle, canWithdraw: true, canDeposit: true,
          commissionRates: { maker: t8(this.gebyr), taker: t8(this.gebyr), buyer: '0.00000000', seller: '0.00000000' }, accountType: 'SPOT', balances, permissions: this.eos ? ['TRD_GRP_EOS'] : ['SPOT'], uid: 1
        };
      }
      case 'order.test': return this.nyOrdre(p, true);
      case 'order.place': return this.nyOrdre(p, false);
      case 'order.status': { const o = this.finnOrdre(p); if (!o) throw new Feil(400, -2013, 'Order does not exist.'); return this.ordreSvar(o); }
      case 'order.cancel': {
        const o = this.finnOrdre(p);
        if (!o || (o.status !== 'NEW' && o.status !== 'PARTIALLY_FILLED')) throw new Feil(400, -2011, 'Unknown order sent.');
        if (o.orderListId >= 0) throw new Feil(400, -2011, 'Unknown order sent.');
        this.avbrytOrdre(o, naa);
        return this.ordreSvar(o);
      }
      case 'openOrders.status': return this.ordre.filter(o => (o.status === 'NEW' || o.status === 'PARTIALLY_FILLED') && (!p.symbol || o.symbol === p.symbol)).map(o => this.ordreSvar(o));
      case 'allOrders': {
        if (!p.symbol) throw new Feil(400, -1102, "Mandatory parameter 'symbol' was not sent, was empty/null, or malformed.");
        return this.ordre.filter(o => o.symbol === p.symbol).slice(-(+p.limit || 500)).map(o => this.ordreSvar(o));
      }
      case 'myTrades': {
        if (!p.symbol) throw new Feil(400, -1102, "Mandatory parameter 'symbol' was not sent, was empty/null, or malformed.");
        return this.handler.filter(h => h.symbol === p.symbol && (p.orderId == null || h.orderId === +p.orderId));
      }
      case 'orderList.place.oco': {
        const id = this.nesteListe++;
        const felles = { symbol: p.symbol, side: p.side, quantity: p.quantity };
        const en = (hvor) => this.nyOrdre(Object.assign({}, felles, { type: p[hvor + 'Type'], price: p[hvor + 'Price'], stopPrice: p[hvor + 'StopPrice'], timeInForce: p[hvor + 'TimeInForce'], newClientOrderId: p[hvor + 'ClientOrderId'] }), false, id);
        if (!['STOP_LOSS', 'STOP_LOSS_LIMIT'].includes(p.belowType) || p.aboveType !== 'LIMIT_MAKER') throw new Feil(400, -1013, 'Liksom-børsen støtter bare OCO for salg med LIMIT_MAKER over og stopp under.');
        if (p.listClientOrderId && this.lister.some(x => x.listClientOrderId === p.listClientOrderId && x.listOrderStatus !== 'ALL_DONE')) throw new Feil(400, -2010, 'Duplicate order sent.');
        const start = this.ordre.length;
        let under, over;
        try { under = en('below'); over = en('above'); }
        catch (e) { for (const o of this.ordre.splice(start)) this.avbrytOrdre(o, naa); throw e; }
        const liste = { orderListId: id, contingencyType: 'OCO', listStatusType: 'EXEC_STARTED', listOrderStatus: 'EXECUTING', listClientOrderId: p.listClientOrderId || 'liste' + id, transactionTime: naa, symbol: p.symbol,
          orders: [under, over].map(o => ({ symbol: p.symbol, orderId: o.orderId, clientOrderId: o.clientOrderId })) };
        this.lister.push(liste);
        return liste;
      }
      case 'openOrderLists.status': return this.lister.filter(l => l.listOrderStatus !== 'ALL_DONE');
      case 'orderList.status': {
        if (p.orderListId == null && p.origClientOrderId == null) throw new Feil(400, -1102, "Param 'origClientOrderId' or 'orderListId' must be sent, but both were empty/null!");
        const l = this.lister.find(x => (p.orderListId != null ? x.orderListId === +p.orderListId : x.listClientOrderId === p.origClientOrderId));
        if (!l) throw new Feil(400, -2018, 'Order list does not exist.');
        return l;
      }
      case 'orderList.cancel': {
        const l = this.lister.find(x => x.orderListId === +p.orderListId && x.symbol === p.symbol);
        if (!l || l.listOrderStatus === 'ALL_DONE') throw new Feil(400, -2011, 'Unknown order sent.');
        const rapporter = [];
        for (const o of this.ordre) if (o.orderListId === l.orderListId && (o.status === 'NEW' || o.status === 'PARTIALLY_FILLED')) { this.avbrytOrdre(o, naa); rapporter.push(this.ordreSvar(o)); }
        l.listOrderStatus = 'ALL_DONE'; l.listStatusType = 'ALL_DONE';
        return Object.assign({}, l, { orderReports: rapporter });
      }
      default: throw new Feil(400, -1000, `Unknown method: ${metode}`);
    }
  }

  // Styring fra testene.
  styr(d) {
    if (d.fram) { this.avvik += +d.fram; }
    if (d.etterLys) this.settEtterLys(d.etterLys);
    if (d.sti) for (const [s, p] of Object.entries(d.sti)) this.sti[this.stiNavn(s)] = p.slice().sort((a, b) => a[0] - b[0]);
    if (d.punkt) for (const [s, kurs] of Object.entries(d.punkt)) { const naa = this.naa(), n = this.stiNavn(s); this.sti[n] = this.sti[n].filter(x => x[0] < naa).concat([[naa - 1, this.kurs(s, naa)], [naa, +kurs]]); }
    if (d.saldo) for (const [k, v] of Object.entries(d.saldo)) this.saldo[k] = { ledig: +v, laast: 0 };
    if (d.feil !== undefined) this.feil = d.feil;
    if (d.kanHandle !== undefined) this.kanHandle = !!d.kanHandle;
    if (d.bnbGebyr !== undefined) this.bnbGebyr = !!d.bnbGebyr;
    if (d.eos !== undefined) this.eos = !!d.eos;
    if (d.delvis) this.delvisFyll(d.delvis.symbol, +d.delvis.andel);
    this.sjekkStopp();
    return this.tilstand();
  }
  tilstand() {
    return { naa: this.naa(), saldo: this.saldo, ordre: this.ordre.map(o => this.ordreSvar(o)), handler: this.handler, lister: this.lister, kall: this.kall.slice(-200) };
  }
}

// Jevn stigning: sakte i et drøyt år, raskere de siste 25 døgnene (0,3 % per 4 timer), og videre i samme takt.
// Da er Bitcoin over trendlinjen sin, og hvert lukket lys er en ny topp, så trendstrategiene gir kjøpssignal.
function standardSti(kurs, naa) {
  const D = 864e5, per4t = 0.003;
  const nylig = Math.exp(-per4t * 6 * 25), gammel = nylig * Math.exp(-0.0002 * 6 * 400);
  return [[naa - 425 * D, kurs * gammel], [naa - 25 * D, kurs * nylig], [naa, kurs], [naa + 30 * D, kurs * Math.exp(per4t * 6 * 30)]];
}

// ---------- Nettjeneren: WebSocket for API-et, HTTP for lysene og styringen ----------

function sendRamme(sokkel, tekst, opkode = 1) {
  const data = Buffer.from(tekst);
  let hode;
  if (data.length < 126) hode = Buffer.from([0x80 | opkode, data.length]);
  else if (data.length < 65536) { hode = Buffer.alloc(4); hode[0] = 0x80 | opkode; hode[1] = 126; hode.writeUInt16BE(data.length, 2); }
  else { hode = Buffer.alloc(10); hode[0] = 0x80 | opkode; hode[1] = 127; hode.writeBigUInt64BE(BigInt(data.length), 2); }
  sokkel.write(Buffer.concat([hode, data]));
}

function start(port, valg = {}) {
  const bors = valg.bors || new LiksomBors(valg);
  const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'content-type', 'Access-Control-Allow-Methods': 'GET, POST, OPTIONS' };
  const tjener = http.createServer((req, res) => {
    const u = new URL(req.url, 'http://x');
    const svar = (kode, data) => { res.writeHead(kode, Object.assign({ 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }, cors)); res.end(JSON.stringify(data)); };
    if (req.method === 'OPTIONS') { res.writeHead(204, cors); return res.end(); }
    try {
      if (u.pathname === '/api/v3/klines') return svar(200, bors.lys(u.searchParams.get('symbol'), u.searchParams.get('interval'), Object.fromEntries(u.searchParams)));
      if (u.pathname === '/tilstand') return svar(200, bors.tilstand());
      if (u.pathname === '/styr' && req.method === 'POST') {
        let kropp = '';
        req.on('data', d => { kropp += d; });
        req.on('end', () => { try { svar(200, bors.styr(JSON.parse(kropp || '{}'))); } catch (e) { svar(400, { feil: e.message }); } });
        return;
      }
      svar(404, { feil: 'Fant ikke' });
    } catch (e) { svar(e.status || 500, { code: e.kode, msg: e.message }); }
  });
  tjener.on('upgrade', (req, sokkel) => {
    const nokkel = req.headers['sec-websocket-key'];
    if (!nokkel) return sokkel.destroy();
    const godta = crypto.createHash('sha1').update(nokkel + '258EAFA5-E914-47DA-95CA-C5AB0DC85B11').digest('base64');
    sokkel.write(`HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: ${godta}\r\n\r\n`);
    let buffer = Buffer.alloc(0);
    sokkel.on('data', d => {
      buffer = Buffer.concat([buffer, d]);
      for (;;) {
        if (buffer.length < 2) return;
        const op = buffer[0] & 0x0f, maskert = buffer[1] & 0x80;
        let lengde = buffer[1] & 0x7f, pos = 2;
        if (lengde === 126) { if (buffer.length < 4) return; lengde = buffer.readUInt16BE(2); pos = 4; }
        else if (lengde === 127) { if (buffer.length < 10) return; lengde = Number(buffer.readBigUInt64BE(2)); pos = 10; }
        const maske = maskert ? buffer.subarray(pos, pos + 4) : null;
        if (maskert) pos += 4;
        if (buffer.length < pos + lengde) return;
        const data = Buffer.from(buffer.subarray(pos, pos + lengde));
        if (maske) for (let i = 0; i < data.length; i++) data[i] ^= maske[i % 4];
        buffer = buffer.subarray(pos + lengde);
        if (op === 8) { sokkel.end(); return; }
        if (op === 9) { sendRamme(sokkel, data, 10); continue; }
        if (op !== 1) continue;
        let m;
        try { m = JSON.parse(data.toString('utf8')); } catch (e) { continue; }
        // Feil som testene ber om (se this.feil).
        const f = bors.feil;
        if (f && f.metode === m.method && (f.antall == null || f.antall > 0) && (!f.hvis || f.hvis(m.params || {}))) {
          if (f.antall != null && --f.antall <= 0) bors.feil = null;
          if (f.type === 'taus') { bors.behandle(m.method, m.params); continue; }
          if (f.type === 'svar') { if (f.utfor) bors.behandle(m.method, m.params); sendRamme(sokkel, JSON.stringify(Object.assign({ id: m.id }, f.svar))); continue; }
          if (f.type === 'avvis') { sendRamme(sokkel, JSON.stringify({ id: m.id, status: 400, error: { code: f.kode || -1013, msg: f.msg || 'Filter failure: NOTIONAL' } })); continue; }
        }
        const svar = bors.behandle(m.method, m.params);
        sendRamme(sokkel, JSON.stringify(Object.assign({ id: m.id }, svar, { rateLimits: [{ rateLimitType: 'REQUEST_WEIGHT', interval: 'MINUTE', intervalNum: 1, limit: 6000, count: bors.kall.length % 6000 }] })));
      }
    });
    sokkel.on('error', () => {});
  });
  return new Promise(ok => tjener.listen(port, '127.0.0.1', () => ok({ tjener, bors, port: tjener.address().port, stopp: () => new Promise(r => { tjener.closeAllConnections && tjener.closeAllConnections(); tjener.close(r); }) })));
}

if (require.main === module) {
  const port = +(process.argv[2] || 8098);
  start(port).then(() => console.log(`Liksom-børs: ws://127.0.0.1:${port}/ws-api/v3 (lys på http://127.0.0.1:${port}/api/v3/klines). Nøkkel: ${LIKSOM_NOKKEL}  Hemmelig: ${LIKSOM_HEMMELIG}`));
}

module.exports = { LiksomBors, start, standardSti, LIKSOM_NOKKEL, LIKSOM_HEMMELIG, REGLER };
