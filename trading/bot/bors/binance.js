// Ekte handel på Binance (spot), eller Binance sin testbørs (testnet.binance.vision) med lekepenger.
// Samme grensesnitt som papirbørsen, så boten er lik i alle modusene.
//
// Nøklene leses fra miljøvariablene BINANCE_API_KEY og BINANCE_API_SECRET og skal ALDRI inn i repoet.
// Lag nøkkelen med bare «Enable Spot & Margin Trading» (aldri uttak), og lås den til IP-adressen boten kjører fra.
// Binance stenger API-et for servere i USA (HTTP 451), også GitHub sine. Ekte handel må derfor kjøres fra
// en maskin i Norge/Europa, f.eks. en Raspberry Pi eller PC hjemme: se «Koble til Binance» i trading/README.md.
'use strict';

const crypto = require('crypto');
const M = require('../../js/motor.js');

const ADRESSE = { live: 'https://api.binance.com', testnet: 'https://testnet.binance.vision' };

class BinanceFeil extends Error {
  constructor(status, kode, melding) { super(`Binance svarte ${status} (${kode}): ${melding}`); this.status = status; this.kode = kode; }
}

class Binancebors {
  constructor(cfg, modus) {
    this.cfg = cfg;
    this.navn = modus === 'live' ? 'binance' : 'binance-testnet';
    this.base = process.env.BINANCE_URL || ADRESSE[modus];
    this.nokkel = process.env.BINANCE_API_KEY || '';
    this.hemmelig = process.env.BINANCE_API_SECRET || '';
    if (!this.nokkel || !this.hemmelig) throw new Error('BINANCE_API_KEY og BINANCE_API_SECRET mangler.');
    if (modus === 'live' && process.env.BINANCE_LIVE !== 'ja') {
      throw new Error('Ekte handel krever i tillegg miljøvariabelen BINANCE_LIVE=ja (en ekstra sikring).');
    }
    this.avvik = 0;
  }

  async kall(metode, sti, params = {}, signert = false) {
    const q = new URLSearchParams();
    for (const [k, v] of Object.entries(params)) if (v != null) q.set(k, String(v));
    if (signert) {
      q.set('recvWindow', '5000');
      q.set('timestamp', String(Date.now() + this.avvik));
      q.set('signature', crypto.createHmac('sha256', this.hemmelig).update(q.toString()).digest('hex'));
    }
    const svar = await fetch(`${this.base}${sti}?${q}`, {
      method: metode, headers: { 'X-MBX-APIKEY': this.nokkel }, signal: AbortSignal.timeout(15000)
    });
    const tekst = await svar.text();
    let data;
    try { data = JSON.parse(tekst); } catch { data = { msg: tekst.slice(0, 200) }; }
    if (!svar.ok) throw new BinanceFeil(svar.status, data.code, data.msg);
    return data;
  }

  async forbered(syms) {
    const tid = await this.kall('GET', '/api/v3/time');
    this.avvik = tid.serverTime - Date.now();
    const info = await this.kall('GET', '/api/v3/exchangeInfo', { symbols: JSON.stringify(syms) });
    this.filtre = {};
    for (const s of info.symbols) {
      const f = Object.fromEntries(s.filters.map(x => [x.filterType, x]));
      this.filtre[s.symbol] = {
        steg: +f.LOT_SIZE.stepSize, minAntall: +f.LOT_SIZE.minQty, prisSteg: +f.PRICE_FILTER.tickSize,
        minVerdi: +((f.NOTIONAL || f.MIN_NOTIONAL || {}).minNotional || 5)
      };
    }
    const bok = await this.kall('GET', '/api/v3/ticker/bookTicker', { symbols: JSON.stringify(syms) });
    this.bok = {};
    for (const x of bok) this.bok[x.symbol] = { bud: +x.bidPrice, tilbud: +x.askPrice };
  }

  pris(sym) { const b = this.bok[sym]; return b ? (b.bud + b.tilbud) / 2 : null; }

  // Saldoene på kontoen (ledig + låst i ordre).
  async saldo() {
    const k = await this.kall('GET', '/api/v3/account', { omitZeroBalances: 'true' }, true);
    const ut = {};
    for (const b of k.balances) ut[b.asset] = +b.free + +b.locked;
    return ut;
  }

  // Gjør et utført ordresvar om til samme form som papirbørsen gir.
  async fyllFra(sym, ordre, handler) {
    const liste = handler || ordre.fills || [];
    const antall = +ordre.executedQty || liste.reduce((s, f) => s + +(f.qty), 0);
    const verdi = +ordre.cummulativeQuoteQty || liste.reduce((s, f) => s + +(f.quoteQty || f.price * f.qty), 0);
    if (!antall) return null;
    const pris = verdi / antall;
    let gebyr = 0, valuta = null;
    for (const f of liste) { gebyr += +f.commission; valuta = f.commissionAsset; }
    const b = M.basis(sym);
    let gebyrValuta = valuta === b ? 'base' : valuta === 'USDT' ? 'USDT' : (valuta || 'USDT');
    let gebyrUsd = gebyrValuta === 'base' ? gebyr * pris : gebyrValuta === 'USDT' ? gebyr : 0;
    if (valuta === 'BNB') {
      const bnb = this.bok.BNBUSDT ? this.pris('BNBUSDT') : +(await this.kall('GET', '/api/v3/ticker/price', { symbol: 'BNBUSDT' })).price;
      gebyrUsd = gebyr * bnb;
    }
    return { side: ordre.side === 'BUY' ? 'kjop' : 'selg', antall, pris, verdi, gebyr, gebyrValuta, gebyrUsd, ordreId: ordre.orderId };
  }

  async kjop(sym, usdt) {
    const tak = this.cfg.live && this.cfg.live.maksOrdreUsdt;
    if (tak && usdt > tak) usdt = tak;
    if (usdt < this.filtre[sym].minVerdi) return null;
    const o = await this.kall('POST', '/api/v3/order', {
      symbol: sym, side: 'BUY', type: 'MARKET', quoteOrderQty: usdt.toFixed(2), newOrderRespType: 'FULL'
    }, true);
    return this.fyllFra(sym, o);
  }

  async selg(sym, antall) {
    const f = this.filtre[sym];
    const a = M.rundNed(antall, f.steg);
    if (a < f.minAntall) return null;
    const o = await this.kall('POST', '/api/v3/order', {
      symbol: sym, side: 'SELL', type: 'MARKET', quantity: a, newOrderRespType: 'FULL'
    }, true);
    return this.fyllFra(sym, o);
  }

  // Legger stopp (og kursmål) som ordre på Binance, så posisjonen er beskyttet også mellom kjøringene.
  // Med kursmål: OCO = salg med grense ved målet ELLER stopp-ordre, den ene avbryter den andre.
  async beskytt(sym, pos) {
    const f = this.filtre[sym];
    const antall = M.rundNed(pos.antall, f.steg);
    const stopp = M.rundPris(pos.stopp, f.prisSteg);
    const grense = M.rundPris(pos.stopp * 0.995, f.prisSteg);   // stopp-grense litt under, så den fylles i fart
    if (pos.mal) {
      const r = await this.kall('POST', '/api/v3/orderList/oco', {
        symbol: sym, side: 'SELL', quantity: antall,
        aboveType: 'LIMIT_MAKER', abovePrice: M.rundPris(pos.mal, f.prisSteg),
        belowType: 'STOP_LOSS_LIMIT', belowStopPrice: stopp, belowPrice: grense, belowTimeInForce: 'GTC'
      }, true);
      return { type: 'oco', id: r.orderListId };
    }
    const r = await this.kall('POST', '/api/v3/order', {
      symbol: sym, side: 'SELL', type: 'STOP_LOSS_LIMIT', quantity: antall, stopPrice: stopp, price: grense, timeInForce: 'GTC'
    }, true);
    return { type: 'stopp', id: r.orderId };
  }

  async avbryt(sym, pos) {
    const b = pos.beskyttelse;
    if (!b || b.type === 'papir') return;
    try {
      if (b.type === 'oco') await this.kall('DELETE', '/api/v3/orderList', { symbol: sym, orderListId: b.id }, true);
      else await this.kall('DELETE', '/api/v3/order', { symbol: sym, orderId: b.id }, true);
    } catch (e) {
      if (e.kode !== -2011) throw e;   // -2011: ordren finnes ikke lenger (allerede fylt eller avbrutt)
    }
    pos.beskyttelse = null;
  }

  async flyttStopp(sym, pos) {
    await this.avbryt(sym, pos);
    return this.beskytt(sym, pos);
  }

  // Er stoppen eller kursmålet fylt på Binance? Tidsrommet brukes ikke: børsen vet selv.
  async sjekkBeskyttelse(sym, pos) {
    const b = pos.beskyttelse;
    if (!b || b.type === 'papir') return null;
    let ordreIder = [b.id];
    if (b.type === 'oco') {
      const liste = await this.kall('GET', '/api/v3/orderList', { orderListId: b.id }, true);
      if (liste.listOrderStatus !== 'ALL_DONE') return null;
      ordreIder = liste.orders.map(o => o.orderId);
    }
    for (const id of ordreIder) {
      const o = await this.kall('GET', '/api/v3/order', { symbol: sym, orderId: id }, true);
      if (o.status !== 'FILLED') continue;
      const handler = await this.kall('GET', '/api/v3/myTrades', { symbol: sym, orderId: id }, true);
      const fyll = await this.fyllFra(sym, o, handler);
      const grunn = o.type === 'LIMIT_MAKER' ? 'Kursmål nådd' : M.stoppGrunn(pos);
      pos.beskyttelse = null;
      return { fyll, grunn, tid: o.updateTime };
    }
    return null;
  }
}

module.exports = Binancebors;
