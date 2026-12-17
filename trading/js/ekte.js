// Ekte handel på Binance rett fra nettleseren (eieren ba om det 17. desember 2026).
//
// Nøklene (API Key og Secret Key) finnes bare i nettleseren til den som bruker siden: de sendes aldri andre steder enn
// til Binance, og skal ALDRI inn i repoet. Alt som krever nøkkel går over Binance sitt WebSocket-API
// (wss://ws-api.binance.com), fordi REST-API-et deres ikke slipper signerte kall fra nettsider (CORS). Kursene til
// signalene er de samme åpne lysene som resten av dashbordet bruker (data-api.binance.vision).
//
// Filen har ingen visning: se ekte-ui.js. Den virker også i Node (testene i trading/bot/test.js og liksom-børsen
// trading/bot/binance-liksom.js), så handelsrunden kan prøves uten ekte penger.
//
// Oppbygging:
// - Forbindelse: én WebSocket mot Binance, svar kobles til spørsmål med id.
// - EkteBors: samme grensesnitt som bors/binance.js (forbered, kjop, selg, beskytt, avbryt, sjekkBeskyttelse).
// - runde(): én runde for alle oppsettene. Hvert oppsett er én strategi med sine mynter og sin del av pengene,
//   bokført for seg (samme regnskap som papirhandelen i motor.js), mens myntene ligger samlet på Binance-kontoen.
// - Stoppen (og kursmålet) legges som ordre hos Binance rett etter kjøpet, så en åpen handel er beskyttet også når
//   nettleseren er lukket. Nye kjøp, flytting av stoppen og strategiens egne salgssignaler skjer bare mens siden er åpen.
(function (rot, lag) {
  if (typeof module === 'object' && module.exports) module.exports = lag(require('./motor.js'));
  else rot.EKTE = lag(rot.MOTOR);
})(typeof self !== 'undefined' ? self : this, function (M) {
  'use strict';

  const VERSJON = 1;
  const ADRESSE = {
    live: { ws: 'wss://ws-api.binance.com:443/ws-api/v3', data: 'https://data-api.binance.vision' },
    testnet: { ws: 'wss://ws-api.testnet.binance.vision/ws-api/v3', data: 'https://data-api.binance.vision' }
  };
  // Minste kjøp: det dobbelte av Binance sin minste ordre (5 USD), og minst 10 USD. Da kan stoppen alltid legges inn
  // og mynten alltid selges igjen, også etter et kursfall.
  const MIN_KJOP = 10;
  // Det oppsettene kan handle mot. USDC er med fordi Binance stengte handel mot USDT for kunder i EØS 31. mars 2025
  // (MiCA): en norsk konto må derfor som regel bruke USDC. Signalene regnes på lysene til paret som handles.
  const VALUTAER = ['USDT', 'USDC'];
  const kvote = sym => VALUTAER.find(v => sym.endsWith(v)) || sym.slice(M.basis(sym).length);
  // Valutaen et oppsett handler mot: den som er valgt, ellers den myntene står mot.
  const valutaFor = valg => valg.valuta || (valg.mynter && valg.mynter[0] && kvote(valg.mynter[0])) || 'USDT';
  const r2 = x => Math.round(x * 100) / 100;
  const r8 = x => Math.round(x * 1e8) / 1e8;
  // Tall i tekstene til brukeren, med norsk komma.
  const usdT = x => M.tall(r2(x), 2);
  const antT = x => String(r8(x)).replace('.', ',');

  // ---------- Signering (HMAC-SHA256, som i Binance sin dokumentasjon) ----------

  // Alle parametrene unntatt signaturen, sortert etter navn, som «navn=verdi» med & mellom.
  function nyttelast(params) {
    return Object.keys(params).filter(k => k !== 'signature' && params[k] != null).sort().map(k => `${k}=${params[k]}`).join('&');
  }
  async function hmacHex(hemmelig, tekst) { return signer(await lagSignNokkel(hemmelig), tekst); }
  // Tall som tekst uten eksponent (1e-7 ville blitt avvist), med så mange desimaler som steget har.
  function tallTekst(x, steg) { return (+x).toFixed(steg ? M.desimaler(steg) : 8); }

  // ---------- Secret Key som en nøkkel nettleseren ikke gir fra seg ----------
  // Secret Key brukes bare til å signere. Den gjøres derfor om til en WebCrypto-nøkkel som ikke kan leses ut igjen
  // («extractable: false»): siden kan be nettleseren signere med den, men ingen skript kan hente ut selve nøkkelen.
  // Det er denne nøkkelen (ikke teksten) som huskes på enheten når brukeren ber om det (se ekte-ui.js).
  async function lagSignNokkel(hemmelig) {
    return crypto.subtle.importKey('raw', new TextEncoder().encode(hemmelig), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  }
  async function signer(signNokkel, tekst) {
    const sig = await crypto.subtle.sign('HMAC', signNokkel, new TextEncoder().encode(tekst));
    return Array.from(new Uint8Array(sig), b => b.toString(16).padStart(2, '0')).join('');
  }

  // ---------- Feil fra Binance, forklart på norsk ----------

  class BinanceFeil extends Error {
    constructor(status, kode, melding) {
      super(`Binance svarte ${status}${kode != null ? ` (${kode})` : ''}: ${melding || 'ukjent feil'}`);
      this.status = status; this.kode = kode; this.raa = melding || '';
    }
  }
  // Binance sier at kontoen ikke får handle paret (f.eks. USDT-parene for kunder i EØS).
  const erSperret = e => !!e && /not permitted for this account|restricted for this account/i.test(e.raa || '');
  function forklar(e) {
    if (!e) return 'Ukjent feil';
    const k = e.kode, m = e.raa || e.message || String(e);
    if (k === -2015) return 'Binance godtok ikke nøkkelen: API Key er feil, nøkkelen er låst til en annen IP-adresse, eller den mangler rettigheten «Enable Spot & Margin Trading».';
    if (k === -2014) return 'API Key har feil format. Sjekk at hele nøkkelen er limt inn.';
    if (k === -1022) return 'Signaturen ble ikke godtatt. Secret Key er feil (den vises bare én gang hos Binance, da nøkkelen ble laget).';
    if (k === -1021) return 'Klokken på enheten stemmer ikke med Binance sin. Still klokken automatisk og prøv igjen.';
    if (erSperret(e)) return 'Binance lar ikke kontoen din handle dette paret. For kunder i EØS (også Norge) er handel mot USDT stengt: velg USDC i oppsettet.';
    if (k === -2010 && /insufficient balance/i.test(m)) return 'Binance-kontoen har ikke nok ledig saldo til ordren.';
    if (k === -2010 && /trigger immediately/i.test(m)) return 'Stoppen ligger over dagens kurs og ville slått inn med en gang.';
    if (k === -2011) return `Binance lot oss ikke avbryte ordren (${m}). Prøver igjen neste runde.`;
    if (k === -1013) return `Ordren brøt en av Binance sine regler for beløp eller pris (${m}).`;
    if (k === -1003 || e.status === 429 || e.status === 418) return `For mange kall til Binance. Venter ${e.ventTil ? 'til kl. ' + new Date(e.ventTil).toTimeString().slice(0, 8) : 'litt'} før neste forsøk.`;
    if (e.status === 403) return 'Binance sin brannmur stoppet kallet (403). Prøv igjen om litt.';
    if (e.status === 451) return 'Binance er stengt fra landet eller nettet du er på (451).';
    return e.message || String(e);
  }

  // ---------- Forbindelsen (WebSocket-API-et) ----------

  class Forbindelse {
    constructor(adresse, valg = {}) {
      this.adresse = adresse;
      this.WS = valg.WebSocket || (typeof WebSocket !== 'undefined' ? WebSocket : null);
      this.tidsavbrudd = valg.tidsavbrudd || 15000;
      this.venter = new Map();
      this.nr = 0;
      this.ws = null;
      this.apner = null;
      this.vekt = null;   // siste REQUEST_WEIGHT fra Binance: { brukt, grense }
    }
    apne() {
      if (this.ws && this.ws.readyState === 1) return Promise.resolve();
      if (this.apner) return this.apner;
      if (!this.WS) return Promise.reject(new Error('Nettleseren mangler WebSocket.'));
      const lofte = new Promise((ok, feil) => {
        let ferdig = false, ws;
        const avslutt = (e) => { if (ferdig) return; ferdig = true; clearTimeout(t); if (e) feil(e); else ok(); };
        const t = setTimeout(() => { try { ws && ws.close(); } catch (e) { /* stengt */ } avslutt(new Error('Fikk ikke kontakt med Binance (tidsavbrudd).')); }, 12000);
        try { ws = new this.WS(this.adresse); } catch (e) { return avslutt(new Error('Fikk ikke kontakt med Binance.')); }
        ws.onopen = () => { this.ws = ws; avslutt(); };
        ws.onerror = () => avslutt(new Error('Fikk ikke kontakt med Binance. Sjekk nettet, og at Binance er tilgjengelig der du er.'));
        ws.onclose = () => {
          if (this.ws === ws) this.ws = null;
          avslutt(new Error('Forbindelsen til Binance ble stengt.'));
          // Bare kallene som ble sendt på DENNE forbindelsen: en gammel forbindelse som stenges sent, skal ikke avvise
          // kall som venter på svar på den nye.
          for (const [id, v] of this.venter) {
            if (v.ws !== ws) continue;
            this.venter.delete(id);
            clearTimeout(v.t);
            const e = new Error('Forbindelsen til Binance ble brutt før svaret kom.'); e.ukjent = true; v.feil(e);
          }
        };
        ws.onmessage = h => {
          let d;
          try { d = JSON.parse(typeof h.data === 'string' ? h.data : String(h.data)); } catch (e) { return; }
          const v = d && this.venter.get(d.id);
          if (!v) return;
          this.venter.delete(d.id);
          clearTimeout(v.t);
          v.ok(d);
        };
      });
      this.apner = lofte;
      const rydd = () => { if (this.apner === lofte) this.apner = null; };
      lofte.then(rydd, rydd);
      return lofte;
    }
    async send(metode, params) {
      await this.apne();
      const id = `sk${++this.nr}-${Date.now().toString(36)}`, ws = this.ws;
      const svar = await new Promise((ok, feil) => {
        // Uten svar i tide er forbindelsen trolig død: den stenges, så neste kall åpner en ny.
        const t = setTimeout(() => {
          this.venter.delete(id);
          const e = new Error('Binance svarte ikke i tide.'); e.ukjent = true; feil(e);
          if (this.ws === ws) this.ws = null;
          try { ws.close(); } catch (x) { /* alt stengt */ }
        }, this.tidsavbrudd);
        this.venter.set(id, { ok, feil, t, ws });
        try { ws.send(JSON.stringify(params ? { id, method: metode, params } : { id, method: metode })); }
        catch (e) { clearTimeout(t); this.venter.delete(id); feil(new Error('Kunne ikke sende til Binance.')); }
      });
      const v = (svar.rateLimits || []).find(x => x.rateLimitType === 'REQUEST_WEIGHT');
      if (v) this.vekt = { brukt: v.count, grense: v.limit };
      return svar;
    }
    lukk() { const ws = this.ws; this.ws = null; if (ws) try { ws.close(); } catch (e) { /* alt stengt */ } }
  }

  // ---------- Børsen ----------

  class EkteBors {
    // valg: { nokkel (API Key), signNokkel (fra lagSignNokkel) eller hemmelig (Secret Key som tekst, gjøres om med en gang),
    //         miljo: 'live' | 'testnet', adresse (overstyrer), forbindelse, WebSocket }
    constructor(valg) {
      this.nokkel = valg.nokkel || '';
      this.signNokkel = valg.signNokkel || (valg.hemmelig ? lagSignNokkel(valg.hemmelig) : null);
      this.miljo = valg.miljo === 'testnet' ? 'testnet' : 'live';
      this.navn = this.miljo === 'live' ? 'binance' : 'binance-testnet';
      this.f = valg.forbindelse || new Forbindelse(valg.adresse || ADRESSE[this.miljo].ws, valg);
      this.avvik = 0;
      this.filtre = {};
      this.ukjent = {};                 // par som ikke finnes hos Binance
      this.sperret = {};                // valutaer Binance har nektet kontoen å handle mot: { USDT: true }
      this.bok = {};
      this.konto = null;
      this.ventTil = 0;                 // Binance har bedt oss vente (429/418): ingen kall før dette klokkeslettet (enhetens klokke)
    }
    naa() { return Date.now() + this.avvik; }

    async kall(metode, params = {}, signert = false, igjen = false) {
      const p = {};
      for (const k of Object.keys(params)) if (params[k] != null) p[k] = params[k];
      if (signert) {
        if (!this.nokkel || !this.signNokkel) throw new Error('API Key og Secret Key mangler.');
        p.apiKey = this.nokkel;
        p.recvWindow = 5000;
        p.timestamp = this.naa();
        p.signature = await signer(await this.signNokkel, nyttelast(p));
      }
      if (this.ventTil > Date.now()) {
        const e = new BinanceFeil(429, -1003, 'Too many requests');
        e.ventTil = this.ventTil;
        throw e;
      }
      const svar = await this.f.send(metode, Object.keys(p).length ? p : undefined);
      if (svar.status === 200) return svar.result;
      const feil = new BinanceFeil(svar.status, svar.error && svar.error.code, svar.error && svar.error.msg);
      // 5xx, -1006 og -1007: Binance vet ikke selv om kallet ble utført («execution status unknown»). Det må sjekkes,
      // ikke regnes som avvist.
      if (svar.status >= 500 || feil.kode === -1006 || feil.kode === -1007) feil.ukjent = true;
      // 429 (for mange kall) og 418 (utestengt): vent så lenge Binance sier, ellers blir utestengelsen lengre.
      if (svar.status === 429 || svar.status === 418) {
        const til = svar.error && svar.error.data && +svar.error.data.retryAfter;
        this.ventTil = feil.ventTil = til > 0 ? til - this.avvik : Date.now() + (svar.status === 418 ? 300000 : 60000);
      }
      // Klokken har drevet: still den mot Binance og prøv én gang til (ordren ble avvist, så den sendes ikke dobbelt).
      if (feil.kode === -1021 && signert && !igjen) { await this.synkTid(); return this.kall(metode, params, signert, true); }
      if (erSperret(feil) && params.symbol) this.sperret[kvote(params.symbol)] = true;
      throw feil;
    }

    async synkTid() {
      const t0 = Date.now();
      const r = await this.kall('time');
      this.avvik = Math.round(r.serverTime - (t0 + Date.now()) / 2);
      return this.avvik;
    }

    async forbered(syms) {
      await this.synkTid();
      const mangler = syms.filter(s => !this.filtre[s] && !this.ukjent[s]);
      if (mangler.length) {
        let info;
        try { info = await this.kall('exchangeInfo', { symbols: mangler }); }
        catch (e) {
          // Ett ukjent par (f.eks. NEXO mot USDC) gir feil for hele listen: spør om ett og ett, og hopp over de som ikke finnes.
          if (e.kode !== -1121) throw e;
          info = { symbols: [] };
          for (const m of mangler) {
            try { info.symbols.push(...(await this.kall('exchangeInfo', { symbol: m })).symbols); }
            catch (x) { if (x.kode !== -1121) throw x; this.ukjent[m] = true; }
          }
        }
        for (const s of info.symbols) {
          const f = Object.fromEntries(s.filters.map(x => [x.filterType, x]));
          this.filtre[s.symbol] = {
            steg: +f.LOT_SIZE.stepSize, minAntall: +f.LOT_SIZE.minQty, prisSteg: +f.PRICE_FILTER.tickSize,
            minVerdi: +((f.NOTIONAL || f.MIN_NOTIONAL || {}).minNotional || 5),
            typer: s.orderTypes || [], handles: s.status === 'TRADING',
            sett: (s.permissionSets || []).filter(x => x && x.length)
          };
        }
      }
      await this.hentBok(syms.filter(s => this.filtre[s]));
    }
    async hentBok(syms) {
      if (!syms.length) return this.bok;
      const bok = await this.kall('ticker.book', { symbols: syms });
      for (const x of [].concat(bok)) this.bok[x.symbol] = { bud: +x.bidPrice, tilbud: +x.askPrice };
      return this.bok;
    }
    pris(sym) { const b = this.bok[sym]; return b ? (b.bud + b.tilbud) / 2 : null; }

    // Saldoene på Binance-kontoen: { BTC: { ledig, laast }, ... }. Tar også vare på om kontoen kan handle, og gebyrsatsene.
    async saldo() {
      const k = await this.kall('account.status', { omitZeroBalances: true }, true);
      const ut = {};
      for (const b of k.balances || []) ut[b.asset] = { ledig: +b.free, laast: +b.locked };
      this.konto = {
        kanHandle: k.canTrade !== false, type: k.accountType || 'SPOT', tillatelser: k.permissions || null,
        gebyr: k.commissionRates ? { taker: +k.commissionRates.taker, maker: +k.commissionRates.maker } : null
      };
      return ut;
    }
    // Får kontoen handle paret? false = Binance har sagt nei, eller kontoens tillatelser passer ikke med parets
    // (hvert sett i permissionSets må inneholde minst én av kontoens). true = tillatelsene passer. null = vet ikke.
    tillatt(sym) {
      if (this.sperret[kvote(sym)] || this.ukjent[sym]) return false;
      const f = this.filtre[sym], t = this.konto && this.konto.tillatelser;
      if (!f || !t || !t.length || !f.sett || !f.sett.length) return null;
      return f.sett.every(sett => sett.some(x => t.includes(x)));
    }

    // Gjør et utført ordresvar om til samme form som papirbørsen gir.
    // Gebyrene summeres per valuta: en ordre kan fylles i flere biter med ulikt gebyr (f.eks. når BNB tar slutt midt i).
    // Gebyr i mynten selv er 'base' (du får færre mynter). Alt annet (valutaen paret handles mot, eller BNB regnet om
    // til den) er en kostnad i penger: alene som 'USDT' (slik motor.js kaller valutaen, også når det er USDC), eller
    // som «ekstra» ved siden av et gebyr i mynten.
    async fyllFra(sym, ordre, handler) {
      const liste = handler || ordre.fills || [];
      const antall = +ordre.executedQty || liste.reduce((s, f) => s + +f.qty, 0);
      const verdi = +ordre.cummulativeQuoteQty || liste.reduce((s, f) => s + +(f.quoteQty || f.price * f.qty), 0);
      if (!antall) return null;
      if (!liste.length) {
        // Ordren er utført, men Binance har ikke handlene klare: uten dem er gebyret ukjent, så det prøves igjen.
        const e = new Error('Binance har ikke handlene til ordren klare ennå.');
        e.ukjent = true;
        throw e;
      }
      const pris = verdi / antall;
      const b = M.basis(sym), kv = kvote(sym), andre = {};
      let iMynt = 0, iPenger = 0;
      for (const f of liste) {
        const g = +f.commission || 0, a = f.commissionAsset;
        if (!g) continue;
        if (a === b) iMynt += g; else if (a === kv) iPenger += g; else andre[a] = (andre[a] || 0) + g;
      }
      // Gebyr i en annen mynt (vanligvis BNB, når «bruk BNB til gebyrer» er slått på hos Binance) føres mot oppsettets
      // penger til dagens kurs, så regnskapet for oppsettet tar med hele kostnaden.
      for (const [a, g] of Object.entries(andre)) {
        const gs = a + kv;
        let kurs = this.pris(gs);
        if (!kurs) { try { kurs = +(await this.kall('ticker.price', { symbol: gs })).price; } catch (e) { kurs = 0; } }
        iPenger += g * kurs;
      }
      const side = ordre.side ? (ordre.side === 'BUY' ? 'kjop' : 'selg') : (liste[0] && liste[0].isBuyer ? 'kjop' : 'selg');
      if (iMynt > 0) return { side, antall, pris, verdi, gebyr: iMynt, gebyrValuta: 'base', gebyrUsd: iMynt * pris, ekstra: iPenger, ordreId: ordre.orderId };
      return { side, antall, pris, verdi, gebyr: iPenger, gebyrValuta: 'USDT', gebyrUsd: iPenger, ekstra: 0, ordreId: ordre.orderId };
    }
    // Svaret på en markedsordre har handlene med (fills). Mangler de, hentes de.
    async fyllFraSvar(sym, o) {
      if (+o.executedQty > 0 && !(o.fills && o.fills.length)) return this.fyllFra(sym, o, await this.handlerFor(sym, o.orderId));
      return this.fyllFra(sym, o);
    }

    async kjop(sym, usdt, cid) {
      const f = this.filtre[sym];
      if (!f || usdt < f.minVerdi) return null;
      const o = await this.kall('order.place', {
        symbol: sym, side: 'BUY', type: 'MARKET', quoteOrderQty: (Math.floor(usdt * 100) / 100).toFixed(2), newOrderRespType: 'FULL', newClientOrderId: cid
      }, true);
      return this.fyllFraSvar(sym, o);
    }

    // Kan dette antallet selges (over minste mengde og minste beløp)?
    kanSelge(sym, antall) {
      const f = this.filtre[sym], a = f ? M.rundNed(antall, f.steg) : 0, p = this.bok[sym] ? this.bok[sym].bud : 0;
      return !!f && a >= f.minAntall && a * p >= f.minVerdi ? a : 0;
    }
    async selg(sym, antall, cid) {
      const a = this.kanSelge(sym, antall);
      if (!a) return null;
      const o = await this.kall('order.place', {
        symbol: sym, side: 'SELL', type: 'MARKET', quantity: tallTekst(a, this.filtre[sym].steg), newOrderRespType: 'FULL', newClientOrderId: cid
      }, true);
      return this.fyllFraSvar(sym, o);
    }

    // Det som skal stå hos Binance for posisjonen: mengde, stopp og kursmål, avrundet til børsens steg.
    beskyttMaal(sym, pos) {
      const f = this.filtre[sym];
      return { type: pos.mal ? 'oco' : 'stopp', antall: M.rundNed(pos.antall, f.steg), stopp: M.rundPris(pos.stopp, f.prisSteg), mal: pos.mal ? M.rundPris(pos.mal, f.prisSteg) : null };
    }
    // Står stoppen hos Binance på et annet nivå enn posisjonen sier (f.eks. fordi en flytting ikke gikk gjennom)?
    beskyttAvvik(sym, pos) {
      const b = pos.beskyttelse, f = this.filtre[sym];
      if (!b || !f) return false;
      const m = this.beskyttMaal(sym, pos);
      return Math.abs(b.stopp - m.stopp) > f.prisSteg / 2 || (m.mal != null && b.mal != null && Math.abs(b.mal - m.mal) > f.prisSteg / 2) || (m.type !== b.type) ||
        Math.abs((+b.antall || 0) - m.antall) > f.steg / 2;
    }

    // Stopp (og kursmål) som ordre hos Binance. Stoppen er en markedsordre som utløses på stoppkursen (STOP_LOSS), så den
    // alltid blir fylt. Der Binance ikke tillater det for mynten, brukes stopp med grense 1 % under.
    // Med kursmål: OCO = salg med grense ved målet ELLER stoppen, den ene avbryter den andre.
    // cid er vår egen id for ordren (eller listen): med den kan ordren finnes igjen hvis svaret aldri kommer fram.
    async beskytt(sym, pos, cid) {
      const f = this.filtre[sym], m = this.beskyttMaal(sym, pos);
      const antall = tallTekst(m.antall, f.steg);
      const stopp = tallTekst(m.stopp, f.prisSteg);
      const marked = f.typer.includes('STOP_LOSS') || !f.typer.length;
      const grense = tallTekst(M.rundPris(pos.stopp * 0.99, f.prisSteg), f.prisSteg);
      if (pos.mal) {
        const p = { symbol: sym, side: 'SELL', quantity: antall, listClientOrderId: cid, aboveType: 'LIMIT_MAKER', abovePrice: tallTekst(m.mal, f.prisSteg), belowStopPrice: stopp };
        if (cid) { p.aboveClientOrderId = cid + '-m'; p.belowClientOrderId = cid + '-s'; }   // så beina også kan kjennes igjen på id-en
        if (marked) p.belowType = 'STOP_LOSS'; else Object.assign(p, { belowType: 'STOP_LOSS_LIMIT', belowPrice: grense, belowTimeInForce: 'GTC' });
        const r = await this.kall('orderList.place.oco', p, true);
        return { type: 'oco', id: r.orderListId, ordre: (r.orders || []).map(o => o.orderId), stopp: +stopp, mal: +p.abovePrice, antall: +antall, cid: cid || null, tid: this.naa() };
      }
      const p = { symbol: sym, side: 'SELL', quantity: antall, stopPrice: stopp, newClientOrderId: cid };
      if (marked) p.type = 'STOP_LOSS'; else Object.assign(p, { type: 'STOP_LOSS_LIMIT', price: grense, timeInForce: 'GTC' });
      const r = await this.kall('order.place', p, true);
      return { type: 'stopp', id: r.orderId, stopp: +stopp, antall: +antall, cid: cid || null, tid: this.naa() };
    }
    // Finner en stopp (eller OCO) som ble sendt uten at svaret kom fram, på vår egen id. m er det som ble sendt:
    // { cid, type, antall, stopp, mal, tid }. Gir beskyttelsen slik beskytt() ville gitt den, eller null når Binance
    // ikke kjenner den (den kom aldri fram).
    async finnBeskyttelse(sym, m) {
      const liste = r => ({ type: 'oco', id: r.orderListId, ordre: (r.orders || []).map(o => o.orderId), stopp: m.stopp, mal: m.mal, antall: m.antall, cid: m.cid, tid: m.tid });
      const enkel = r => ({ type: 'stopp', id: r.orderId, stopp: m.stopp, antall: m.antall, cid: m.cid, tid: m.tid });
      try {
        if (m.type === 'oco') return liste(await this.kall('orderList.status', { origClientOrderId: m.cid }, true));
        return enkel(await this.kall('order.status', { symbol: sym, origClientOrderId: m.cid }, true));
      } catch (e) {
        if (e.kode === -2013) return null;
        // Dokumentasjonen til Binance sier ikke hvilken kode en ukjent ordreliste gir. Alt som er et tydelig nei til
        // selve spørsmålet (ikke «vet ikke», ikke nøkkel, klokke eller for mange kall), avgjøres derfor av listen over
        // åpne ordre: står vår id der, er den vår. Ellers kom den aldri fram.
        if (e.ukjent || e.status !== 400 || !(e.kode <= -1100) || e.kode === -2014 || e.kode === -2015) throw e;
        if (m.type === 'oco') {
          const l = (await this.kall('openOrderLists.status', {}, true)).find(x => x.listClientOrderId === m.cid);
          return l ? liste(l) : null;
        }
        const o = (await this.kall('openOrders.status', { symbol: sym }, true)).find(x => x.clientOrderId === m.cid);
        return o ? enkel(o) : null;
      }
    }

    // Avbryter stoppen (og kursmålet). Viser det seg at ordren alt er fylt, helt eller delvis, gis { fyll, grunn, tid }
    // tilbake, så salget kan bokføres i stedet for at mynten selges en gang til.
    // pos.beskyttelse nullstilles først når alt er hentet: svikter noe underveis, finner neste runde ordren igjen.
    async avbryt(sym, pos) {
      const b = pos.beskyttelse;
      if (!b) return null;
      let rapporter;
      try {
        if (b.type === 'oco') rapporter = (await this.kall('orderList.cancel', { symbol: sym, orderListId: b.id }, true)).orderReports || [];
        else rapporter = [await this.kall('order.cancel', { symbol: sym, orderId: b.id }, true)];
      } catch (e) {
        if (e.kode !== -2011 && e.kode !== -2013) throw e;
        // -2011 betyr oftest at ordren ikke står hos Binance lenger (fylt, avbrutt eller utløpt), men Binance bruker
        // samme kode når den ikke lar oss avbryte akkurat nå («Market is closed», konto som ikke får avbryte). Derfor
        // spørres det om ordren: står den fortsatt, er stoppen fortsatt vår, og feilen gis videre.
        const tr = await this.sjekkBeskyttelse(sym, pos, true);
        if (!tr || tr.delvis) throw e;
        pos.beskyttelse = null;
        return tr.fyll ? tr : null;
      }
      let ut = null;
      for (const o of rapporter) {
        if (!(+o.executedQty > 0)) continue;
        const fyll = await this.fyllFra(sym, o, await this.handlerFor(sym, o.orderId));
        if (fyll) { ut = { fyll, grunn: o.type === 'LIMIT_MAKER' ? 'Kursmål nådd' : M.stoppGrunn(pos), tid: o.transactTime || this.naa() }; break; }
      }
      pos.beskyttelse = null;
      return ut;
    }

    async handlerFor(sym, ordreId) { return this.kall('myTrades', { symbol: sym, orderId: ordreId }, true); }

    // Er stoppen eller kursmålet fylt hos Binance? Gir { fyll, grunn, tid } når den er fylt, { borte: true } når ordren
    // er avbrutt eller utløpt uten å bli fylt (da må den legges inn på nytt), { delvis: true } når kursmålet i en OCO er
    // delvis fylt (da har Binance avbrutt stoppen, og resten står uten), og null når den fortsatt står.
    // sikkert = true: ordren er nettopp forsøkt avbrutt, så «finnes ikke» betyr at den er borte.
    async sjekkBeskyttelse(sym, pos, sikkert) {
      const b = pos.beskyttelse;
      if (!b) return null;
      let ider = [b.id];
      if (b.type === 'oco') ider = b.ordre && b.ordre.length ? b.ordre : (await this.kall('orderList.status', { orderListId: b.id }, true)).orders.map(o => o.orderId);
      const staar = o => o.status === 'NEW' || o.status === 'PARTIALLY_FILLED' || o.status === 'PENDING_NEW';
      const funn = [];
      let ukjente = 0;
      for (const id of ider) {
        try { funn.push(await this.kall('order.status', { symbol: sym, orderId: id }, true)); }
        catch (e) { if (e.kode === -2013) { ukjente++; continue; } throw e; }
      }
      for (const o of funn) {
        if (o.status === 'FILLED' || (+o.executedQty > 0 && !staar(o))) {
          const fyll = await this.fyllFra(sym, o, await this.handlerFor(sym, o.orderId));
          const grunn = o.type === 'LIMIT_MAKER' ? 'Kursmål nådd' : M.stoppGrunn(pos);
          return { fyll, grunn, tid: o.updateTime || this.naa() };
        }
      }
      const apne = funn.filter(staar);
      if (b.type === 'oco' && apne.length === 1 && +apne[0].executedQty > 0) return { delvis: true };
      if (apne.length) return null;
      // Rett etter at ordren er lagt inn, kan oppslaget hos Binance henge etter: da er «finnes ikke» ikke til å stole på.
      if (!sikkert && ukjente && !funn.length && b.tid && this.naa() - b.tid < 120000) return null;
      return { borte: true };
    }

    // Slår opp en ordre på vår egen id. null når Binance ikke kjenner den (den kom aldri fram).
    async ordreStatus(sym, cid) {
      try { return await this.kall('order.status', { symbol: sym, origClientOrderId: cid }, true); }
      catch (e) { if (e.kode === -2013) return null; throw e; }
    }
    async apneOrdre() { return this.kall('openOrders.status', {}, true); }
    // Åpne stopp hos Binance med vår egen id for ett oppsett og én mynt (prefiks «sk-<merke>-<mynt>-b»), slik
    // beskytt() ville gitt dem. hel = ingenting er fylt, og for en OCO står begge beina.
    async egneStopp(sym, prefiks) {
      const ordre = (await this.kall('openOrders.status', { symbol: sym }, true)).filter(x => x.side === 'SELL');
      const lister = (await this.kall('openOrderLists.status', {}, true)).filter(l => l.symbol === sym && String(l.listClientOrderId || '').startsWith(prefiks));
      const ut = [];
      for (const l of lister) {
        const ider = (l.orders || []).map(x => x.orderId), bein = ordre.filter(x => ider.includes(x.orderId));
        const st = bein.find(x => /^STOP_LOSS/.test(x.type)), ma = bein.find(x => x.type === 'LIMIT_MAKER'), en = st || ma || {};
        ut.push({ type: 'oco', id: l.orderListId, ordre: ider, stopp: st ? +st.stopPrice : 0, mal: ma ? +ma.price : 0, antall: +en.origQty || 0, cid: l.listClientOrderId, tid: l.transactionTime || 0,
          hel: !!(st && ma) && !(+st.executedQty > 0) && !(+ma.executedQty > 0) });
      }
      for (const x of ordre) {
        if (x.orderListId != null && x.orderListId >= 0) continue;
        if (!String(x.clientOrderId || '').startsWith(prefiks) || !/^STOP_LOSS/.test(x.type)) continue;
        ut.push({ type: 'stopp', id: x.orderId, stopp: +x.stopPrice, antall: +x.origQty, cid: x.clientOrderId, tid: x.time || 0, hel: !(+x.executedQty > 0) });
      }
      return ut;
    }
    // De siste ordrene for en mynt, også de som er fylt (til merkForeldet).
    async sisteOrdre(sym) { return this.kall('allOrders', { symbol: sym, limit: 200 }, true); }

    // Prøver en ordre uten å sende den til markedet: Binance sjekker nøkkel, signatur, rettigheter og reglene for beløp.
    async testOrdre(sym, usdt) {
      await this.kall('order.test', { symbol: sym, side: 'BUY', type: 'MARKET', quoteOrderQty: (+usdt).toFixed(2) }, true);
      return true;
    }
    lukk() { this.f.lukk(); }
  }

  // ---------- Lys til signalene (åpne markedsdata, ingen nøkkel) ----------

  function tilLys(k) { return { t: k[0], o: +k[1], h: +k[2], l: +k[3], c: +k[4], v: +k[5], tSlutt: k[6] }; }
  // Lager en henter som gir de siste «antall» LUKKEDE lysene fram til naa, og husker dem til neste lys er lukket.
  function lagLysHenter(valg = {}) {
    const base = (valg.data || ADRESSE.live.data).replace(/\/$/, '');
    const hent = valg.fetch || (typeof fetch !== 'undefined' ? fetch.bind(globalThis) : null);
    const lager = {};
    const json = async sti => {
      const svar = await hent(base + sti, { cache: 'no-store' });
      if (!svar.ok) throw new Error(`Fikk ikke hentet kurser (HTTP ${svar.status}).`);
      return svar.json();
    };
    return async function hentLys(sym, iv, antall, naa) {
      const ivMs = M.INTERVALL_MS[iv], sisteLukket = Math.floor(naa / ivMs) * ivMs - ivMs, n = `${sym}-${iv}`;
      const c = lager[n];
      if (c && c.siste === sisteLukket && c.bedt >= antall) return c.lys;
      let ut = [];
      if (antall <= 1000) ut = (await json(`/api/v3/klines?symbol=${sym}&interval=${iv}&limit=${antall}`)).map(tilLys);
      else {
        let fra = naa - (antall + 2) * ivMs;
        while (fra < naa) {
          const k = await json(`/api/v3/klines?symbol=${sym}&interval=${iv}&startTime=${fra}&endTime=${naa}&limit=1000`);
          if (!k.length) break;
          for (const x of k) ut.push(tilLys(x));
          const neste = k[k.length - 1][0] + 1;
          if (neste <= fra || k.length < 1000) break;
          fra = neste;
        }
      }
      ut = ut.filter(x => x.tSlutt < naa);
      // Bare husk listen når den går helt fram til det siste lukkede lyset (rett etter lysskiftet kan Binance henge litt etter).
      if (ut.length && ut[ut.length - 1].t === sisteLukket) lager[n] = { siste: sisteLukket, lys: ut, bedt: antall };
      return ut;
    };
  }

  // ---------- Oppsettene ----------
  // Tilstanden (lagres i nettleseren av ekte-ui.js): { versjon, miljo, motor, oppsett: [...], logg: [...], sist }

  function nyTilstand(miljo) { return { versjon: VERSJON, miljo: miljo === 'testnet' ? 'testnet' : 'live', motor: false, oppsett: [], logg: [], sist: null, nesteId: 1 }; }

  // Kan strategien handles med ekte penger? Short (v5) finnes bare i papirhandelen.
  function kanHandles(id) {
    const s = M.lagStrategi(id);
    if (!s) return { ok: false, grunn: 'Ukjent strategi' };
    if (s.intervall === '1d') return { ok: false, grunn: 'Bare krypto' };
    if (/^egen-v5$/.test(s.familie)) return { ok: false, grunn: 'Short er bare med i papirhandelen' };
    return { ok: true };
  }

  // Innstillingene for ett oppsett: de vanlige (trading/innstillinger.json), men med oppsettets mynter og beløp.
  // Ingen lån, og som i historikken ingen nødstopp (dagens tapsgrense og pausen etter tap gjelder).
  function oppsettCfg(grunn, o) {
    const c = M.utenNodstopp(M.medStandard(Object.assign({}, grunn, { mynter: o.mynter.slice(), startkapital: o.belop, valuta: valutaFor(o), modus: 'live', aktiv: true })));
    c.laan = 0;
    return c;
  }

  function nyttOppsett(T, grunn, valg, naa) {
    const id = String(T.nesteId || 1);
    T.nesteId = (+id) + 1;
    const o = {
      id, merke: Math.random().toString(36).slice(2, 7) || id, bors: valg.bors || 'binance', strategi: valg.strategi, mynter: valg.mynter.slice(), valuta: valutaFor(valg), belop: r2(valg.belop), start: naa, paa: true,
      sistBehandlet: {}, signaler: {}, forsokt: {}, venter: {}, kurve: [[naa, r2(valg.belop)]], verdi: r2(valg.belop), innskudd: [[naa, r2(valg.belop)]]
    };
    o.konto = M.nyKonto(oppsettCfg(grunn, o), naa);
    T.oppsett.push(o);
    return o;
  }

  // Sett inn mer (pluss) eller ta ut (minus) penger i et oppsett. Resultatet måles mot alt som er satt inn.
  function endreBelop(o, delta, naa) {
    const k = o.konto, ledig = k.saldo[k.valuta] || 0;
    if (delta < 0 && -delta > ledig + 1e-9) throw new Error(`Oppsettet har bare ${usdT(ledig)} ${k.valuta} som ikke står i mynter.`);
    k.saldo[k.valuta] = ledig + delta;
    k.startkapital = r2(k.startkapital + delta);
    o.belop = k.startkapital;
    k.topp = Math.max(0, (k.topp || 0) + delta);
    if (k.dag) k.dag.start += delta;
    if (k.aar) k.aar.start += delta;
    (o.innskudd || (o.innskudd = [])).push([naa, r2(delta)]);
    return o;
  }

  function minsteKjop(filter) { return Math.max(MIN_KJOP, 2 * ((filter && filter.minVerdi) || 5)); }

  function si(T, o, sym, type, tekst, naa) {
    T.logg.unshift({ tid: naa, o: o ? o.id : null, sym: sym || null, type, tekst });
    if (T.logg.length > 600) T.logg.length = 600;
  }

  // Verdikurven: alle punkter siste døgn, ett per time i 30 dager, så ett per døgn.
  function leggTilKurve(o, naa, verdi) {
    const k = o.kurve || (o.kurve = []);
    const sist = k[k.length - 1];
    if (sist && naa - sist[0] < 14 * 60000 && Math.abs(sist[1] - verdi) < 0.005) return;
    k.push([naa, r2(verdi)]);
    if (k.length < 900) return;
    const sett = new Set(), behold = [];
    for (let i = k.length - 1; i >= 0; i--) {
      const alder = naa - k[i][0];
      const n = alder < 864e5 ? 'p' + i : alder < 30 * 864e5 ? 't' + Math.floor(k[i][0] / 36e5) : 'd' + Math.floor(k[i][0] / 864e5);
      if (sett.has(n)) continue;
      sett.add(n);
      behold.push(k[i]);
    }
    o.kurve = behold.reverse();
  }

  // Sammenligner det oppsettene mener de eier med det som faktisk står på Binance-kontoen.
  // Gir advarsler (tekst) når kontoen har mindre enn oppsettene tror, f.eks. etter et salg gjort for hånd hos Binance.
  function avstem(T, saldo) {
    const eier = {}, penger = {}, ut = [];
    for (const o of T.oppsett) {
      const v = o.konto.valuta;
      penger[v] = (penger[v] || 0) + Math.max(0, o.konto.saldo[v] || 0);
      for (const p of Object.values(o.konto.posisjoner)) { const b = M.basis(p.symbol); eier[b] = (eier[b] || 0) + p.antall; }
    }
    for (const [b, a] of Object.entries(eier)) {
      const s = saldo[b] || { ledig: 0, laast: 0 }, har = s.ledig + s.laast;
      if (har < a * 0.995) ut.push(`Oppsettene eier ${antT(a)} ${b}, men Binance-kontoen har bare ${antT(har)}. Har du solgt eller flyttet noe selv?`);
    }
    for (const [v, sum] of Object.entries(penger)) {
      const u = saldo[v] || { ledig: 0, laast: 0 };
      if (u.ledig + u.laast < sum - 0.5) ut.push(`Oppsettene har ${usdT(sum)} ${v} til gode, men Binance-kontoen har bare ${usdT(u.ledig + u.laast)} ${v}.`);
    }
    // Mer låst i ordre hos Binance enn stoppene oppsettene kjenner til: da kan det stå en ordre der som siden ikke vet om.
    const vernet = {};
    for (const o of T.oppsett) for (const p of Object.values(o.konto.posisjoner)) {
      const x = p.beskyttelse || p.beskytter;
      if (x) { const b = M.basis(p.symbol); vernet[b] = (vernet[b] || 0) + x.antall; }
    }
    const mynter = new Set(Object.keys(eier));
    for (const o of T.oppsett) for (const s of o.mynter) mynter.add(M.basis(s));
    for (const b of mynter) {
      const a = eier[b] || 0, laast = (saldo[b] || { laast: 0 }).laast, v = vernet[b] || 0;
      if (laast - v > Math.max(a * 0.005, 1e-8)) ut.push(`${antT(laast)} ${b} er låst i ordre hos Binance, men oppsettene har bare stopp for ${antT(v)}. Har du ikke lagt inn en ordre selv, står det en ordre hos Binance som siden ikke kjenner: se under «Open Orders» der.`);
    }
    for (const o of T.oppsett) {
      for (const p of Object.values(o.konto.posisjoner)) {
        if (!p.beskyttelse && !o.foreldet) ut.push(`${M.basis(p.symbol)} (${antT(p.antall)}) har ingen stopp hos Binance akkurat nå. Den legges inn når motoren går (ikke i prøvemodus). Kommer den ikke, står grunnen i loggen.`);
      }
      if (o.foreldet) ut.push(FORELDET(o));
    }
    return { advarsler: ut, eier, penger };
  }
  const FORELDET = o => `Oppsettet ${M.lagStrategi(o.strategi) ? M.lagStrategi(o.strategi).navn : o.strategi} (${o.mynter.map(M.basis).join(', ')}) stemmer ikke med Binance: det er sendt ordre derfra som ikke er lagret her ` +
    '(nettleseren fikk ikke lagret, eller en eldre sikkerhetskopi er hentet inn). Oppsettet handler ikke mer. Se over «Open Orders» og saldoen hos Binance, og fjern oppsettet her.';

  // Er tilstanden i nettleseren eldre enn det som er gjort hos Binance? Det skjer når nettleseren ikke fikk lagret før
  // siden ble lastet på nytt, eller når en eldre sikkerhetskopi hentes inn. Hver ordre har oppsettets teller i id-en
  // (se ordreId): står det en ordre hos Binance med høyere teller enn oppsettet husker, har oppsettet glemt noe det
  // selv har gjort. Da merkes det (o.foreldet) og røres ikke mer, for regnskapet kan ikke lenger stoles på: det kunne
  // solgt mynter det ikke eier, eller kjøpt for penger det alt har brukt. Gir oppsettene som er merket.
  async function merkForeldet(T, bors) {
    const ut = [];
    for (const o of T.oppsett) {
      if (!o.foreldet && o.merke) {
        for (const sym of o.mynter) {
          const pre = `sk-${o.merke}-${M.basis(sym)}-`;
          let hoyest = 0;
          for (const x of await bors.sisteOrdre(sym)) {
            const id = String(x.clientOrderId || '');
            if (id.startsWith(pre)) hoyest = Math.max(hoyest, parseInt(id.slice(pre.length + 1 + TID_TEGN).split('-')[0], 36) || 0);
          }
          if (hoyest > (o.teller || 0)) { o.foreldet = { sym, hos: hoyest, her: o.teller || 0, tid: bors.naa() }; break; }
        }
      }
      if (o.foreldet) ut.push(o);
    }
    return ut;
  }

  // Vår egen id på en ordre: «sk-<oppsettets merke>-<mynt>-<slag><tid><teller>», høyst 36 tegn (Binance sin grense).
  // Merket er tilfeldig per oppsett, så to enheter eller en gammel sikkerhetskopi aldri forveksler hverandres ordre, og
  // telleren gjør at to ordre i samme runde aldri får samme id. slag: k = kjøp, s = salg, b = stopp (beskyttelse).
  const TID_TEGN = 9;
  function ordreId(o, sym, naa, slag) {
    o.teller = (o.teller || 0) + 1;
    return `sk-${o.merke || o.id}-${M.basis(sym)}-${slag}${naa.toString(36).padStart(TID_TEGN, '0').slice(-TID_TEGN)}${o.teller.toString(36)}`.slice(0, 36);
  }
  // Så lenge etter at en ordre ble sendt uten svar, kan Binance sitt oppslag henge etter. Før det sies det ikke at
  // ordren aldri kom fram.
  const AVKLAR_MS = 20000;
  const STOPP_NEI_MS = 864e5;
  // Gebyr i penger ved siden av et gebyr i mynten (se fyllFra): trekkes fra oppsettets penger og føres på kjøpet.
  function forEkstra(konto, h, fyll, pos) {
    const x = fyll.ekstra || 0;
    if (!(x > 0)) return;
    konto.saldo[konto.valuta] -= x;
    konto.gebyrTotalt += x;
    h.gebyr += x;
    if (pos) pos.kostnad += x;
  }
  const VENTER = sym => `En ordre for ${M.basis(sym)} venter på svar fra Binance. Prøv igjen om et halvt minutt.`;

  // Hvor lenge etter at et lys er lukket kjøpssignalet regnes som ferskt: 15 min på 15-minutterslys, 20 min på timeslys
  // og 1 time på 4-timerslys. Åpnes siden senere enn det, ventes det til neste lys (backtestene kjøper rett etter lukking).
  function ferskGrense(ivMs) { return Math.min(ivMs, Math.max(20 * 60000, ivMs / 4)); }

  // Sjekker et nytt oppsett før det lages. valg: { strategi, mynter (par mot valutaen), valuta, belop }.
  // info: { filtre (fra børsen), ledig (ledig av valutaen på Binance-kontoen), sperret ({ USDT: true }), tillatt (sym => true/false/null) }.
  // Gir { feil: [...], advarsler: [...], anslag } der feil stopper oppsettet og advarsler bare vises.
  function vurderOppsett(T, grunn, valg, info = {}) {
    const feil = [], advarsler = [];
    const kan = kanHandles(valg.strategi);
    if (!kan.ok) return { feil: [kan.grunn + '.'], advarsler, anslag: null };
    const mynter = valg.mynter || [], belop = +valg.belop, valuta = valutaFor(valg);
    if (!VALUTAER.includes(valuta) || mynter.some(m => kvote(m) !== valuta)) feil.push(`Myntene må handles mot ${VALUTAER.join(' eller ')}.`);
    if (!mynter.length) feil.push('Velg minst én mynt.');
    if (!(belop > 0)) feil.push('Skriv inn et beløp.');
    if (feil.length) return { feil, advarsler, anslag: null };
    const strat = M.lagStrategi(valg.strategi, grunn.overstyr);
    const r = M.risikoFor(oppsettCfg(grunn, { mynter, belop, valuta }), strat).risiko;
    const kost = 2 * ((grunn.gebyr && grunn.gebyr.taker) || 0.001) + 2 * (grunn.slure != null ? grunn.slure : 0.0003);
    const hoyst = belop * r.maksAndelPerMynt;
    const ved = d => Math.min(hoyst, r.likDel ? hoyst : (belop * r.risikoPerHandel) / (d + kost));
    const min = Math.max(...mynter.map(s => minsteKjop(info.filtre && info.filtre[s])));   // også for par børsen ikke kjenner
    const anslag = { likDel: !!r.likDel, hoyst: r2(hoyst), fra: r2(ved(0.1)), til: r2(ved(0.03)), plasser: Math.min(r.maksPosisjoner, mynter.length), risiko: r.risikoPerHandel, min };
    if (hoyst < min) feil.push(`Hvert kjøp blir høyst ${usdT(hoyst)} USD, og det er under minste kjøp (${min} USD). Øk beløpet${r.likDel ? ' eller velg færre mynter' : ''}.`);
    else if (!r.likDel && anslag.fra < min) advarsler.push(`Denne strategien risikerer ${(r.risikoPerHandel * 100).toFixed(1).replace('.', ',')} % av oppsettet per handel. Med ${usdT(belop)} USD blir kjøpene omtrent ${usdT(anslag.fra)}–${usdT(anslag.til)} USD, og kjøp under ${min} USD hoppes over.`);
    if (info.ledig != null) {
      const andre = T.oppsett.filter(o => o.konto.valuta === valuta).reduce((sum, o) => sum + Math.max(0, o.konto.saldo[valuta] || 0), 0);
      const fri = Math.max(0, info.ledig - andre);
      if (belop > fri + 0.005) feil.push(`Binance-kontoen har ${usdT(info.ledig)} ledige ${valuta}${andre > 0.005 ? `, og ${usdT(andre)} er satt av til andre oppsett` : ''}. Du kan høyst sette inn ${usdT(fri)} ${valuta}.`);
    }
    for (const s of mynter) {
      // Binance tillater 5 stoppordre per mynt (MAX_NUM_ALGO_ORDERS), og hvert oppsett legger én.
      if (T.oppsett.filter(o => o.mynter.includes(s)).length >= 5) feil.push(`${M.basis(s)} er alt med i fem oppsett. Binance tillater ikke flere stoppordre i samme mynt.`);
      if (info.filtre && !info.filtre[s]) feil.push(`${M.basis(s)} kan ikke handles mot ${valuta} hos Binance.`);
      else if (info.sperret && info.sperret[valuta]) { if (!feil.some(f => /lar ikke kontoen/.test(f))) feil.push(`Binance lar ikke kontoen din handle mot ${valuta}${valuta === 'USDT' ? ' (stengt for kunder i EØS)' : ''}. Velg ${VALUTAER.find(v => v !== valuta)}.`); }
      else if (info.tillatt && info.tillatt(s) === false) { if (!advarsler.some(f => /ser ikke ut til/.test(f))) advarsler.push(`Kontoen din ser ikke ut til å ha lov til å handle mot ${valuta} hos Binance${valuta === 'USDT' ? ' (stengt for kunder i EØS)' : ''}. Da blir kjøpene avvist: velg heller ${VALUTAER.find(v => v !== valuta)}.`); }
      else if (info.filtre && !info.filtre[s].handles) advarsler.push(`${M.basis(s)} kan ikke handles hos Binance akkurat nå.`);
    }
    if (T.oppsett.some(o => o.strategi === valg.strategi && o.mynter.some(s => mynter.includes(s)))) advarsler.push('Du har alt et oppsett med samme strategi og mynt. De vil kjøpe og selge samtidig.');
    return { feil, advarsler, anslag };
  }

  // ---------- Runden ----------
  // dep: { bors, cfg (trading/innstillinger.json), hentLys(sym, iv, antall, naa), lagre(), prove (send ingen ordre), naa }
  // Gir { feil, forsok, advarsler, saldo, naa, lagring }.
  // lagre() kan kaste (nettleserens lager er fullt). Da sendes ingen nye kjøp, for et kjøp som ikke er lagret, kan bli
  // glemt når siden lastes på nytt. Stopp, salg og bokføring går som vanlig (de beskytter pengene), og «lagring» i
  // svaret har feilmeldingen, så siden kan stoppe motoren og si fra.
  async function runde(T, dep) {
    const bors = dep.bors, grunn = dep.cfg || {}, prove = !!dep.prove;
    let lagring = null;
    const lagre = () => { try { if (dep.lagre) dep.lagre(); lagring = null; } catch (e) { lagring = e; } };
    const aktive = T.oppsett.filter(o => kanHandles(o.strategi).ok && !o.foreldet);
    const syms = [...new Set(aktive.flatMap(o => o.mynter))];
    if (!syms.length) return { feil: 0, forsok: 0, advarsler: T.oppsett.filter(o => o.foreldet).map(FORELDET), saldo: null, naa: dep.naa || bors.naa(), lagring: null };
    await bors.forbered(syms);
    const naa = dep.naa || bors.naa();
    let saldo = await bors.saldo();
    const priser = {};
    for (const s of syms) priser[s] = bors.pris(s);
    const ledig = {};                                     // ledig på Binance-kontoen per valuta (USDT, USDC), justert underveis
    for (const v of VALUTAER) ledig[v] = (saldo[v] || { ledig: 0 }).ledig;
    let endret = false;                                   // er det sendt ordre eller bokført noe i denne runden?
    const logg = (o, sym, type, tekst) => si(T, o, sym, type, tekst, naa);

    const lysLager = {};
    const hentLys = (sym, iv, antall) => {
      const n = `${sym}-${iv}`;
      if (!lysLager[n] || lysLager[n].antall < antall) lysLager[n] = { antall, lys: dep.hentLys(sym, iv, antall, naa) };
      return lysLager[n].lys;
    };

    let feil = 0, forsok = 0;
    for (const o of aktive) {
      const strat = M.lagStrategi(o.strategi, grunn.overstyr);
      const fam = M.FAMILIER[strat.familie], ivMs = strat.ivMs, iv = strat.intervall;
      const cfg = oppsettCfg(grunn, o), cfgR = M.risikoFor(cfg, strat);
      const konto = o.konto;
      const antallLys = Math.max(1000, fam.lysTrengs || 0);
      o.venter = o.venter || {}; o.forsokt = o.forsokt || {}; o.signaler = o.signaler || {}; o.sistBehandlet = o.sistBehandlet || {};

      // En rest som er for liten til en ordre hos Binance, blir liggende som «støv» i oppsettets saldo (se bokforKjop).
      const ryddRest = sym => { const p = konto.posisjoner[sym]; if (p && !bors.kanSelge(sym, p.antall)) delete konto.posisjoner[sym]; };
      const etterSalg = (sym, h, nytt) => {
        endret = true;
        if (h.resultat < 0 && cfg.risiko.pauseEtterTapTimer) konto.pause[sym] = naa + cfg.risiko.pauseEtterTapTimer * 36e5;
        logg(o, sym, 'selg', `Solgte ${antT(h.antall)} til ${M.prisTekst(h.pris)} (${h.grunn}). Resultat ${h.resultat >= 0 ? '+' : '−'}${usdT(Math.abs(h.resultat))} USD etter gebyr på ${usdT(h.gebyr)} USD.`);
        if (nytt) ledig[konto.valuta] += h.verdi;
        ryddRest(sym);
      };
      // Stoppen eller kursmålet er fylt hos Binance.
      const bokforStopp = (sym, tr) => etterSalg(sym, M.bokforLukk(konto, sym, tr.fyll, tr.grunn, tr.tid), false);
      const bokforKjop = (sym, fyll, meta) => {
        const b = M.basis(sym), stovFor = Math.max(0, konto.saldo[b] || 0);
        const h = M.bokforKjop(konto, sym, fyll, meta, naa);
        const pos = konto.posisjoner[sym];
        forEkstra(konto, h, fyll, pos);
        // Støv etter tidligere handler i mynten selges sammen med det nye kjøpet, så det ikke hoper seg opp.
        const stov = Math.min(stovFor, (saldo[b] || { ledig: 0 }).ledig);
        if (stov > 0) { pos.antall += stov; pos.stov = stov; }
        endret = true;
        ledig[konto.valuta] -= fyll.verdi;
        logg(o, sym, 'kjop', `Kjøpte ${antT(h.antall)} for ${usdT(h.verdi)} USD til ${M.prisTekst(h.pris)} (${meta.grunn}). Stopp ${M.prisTekst(meta.stopp)}${meta.mal ? ', kursmål ' + M.prisTekst(meta.mal) : ''}. Gebyr ${usdT(h.gebyr)} USD.`);
        return pos;
      };
      // Selger posisjonen til markedskurs. Ønsket lagres først (pos.selg), så salget prøves igjen neste runde om noe svikter.
      const selgNaa = async (sym, grunnSalg) => {
        let pos = konto.posisjoner[sym];
        if (!pos) return;
        if (prove) { logg(o, sym, 'info', `Prøvemodus: ville solgt ${antT(pos.antall)} ${M.basis(sym)} (${grunnSalg}).`); return; }
        await finnStopp(bors, sym, pos);
        pos.selg = grunnSalg;
        lagre();
        const tr = await bors.avbryt(sym, pos);
        lagre();
        if (tr) {                                        // stoppen rakk å bli fylt før vi fikk avbrutt den
          bokforStopp(sym, tr);
          lagre();
          pos = konto.posisjoner[sym];
          if (!pos) return;
          pos.selg = grunnSalg;
        }
        if (!bors.kanSelge(sym, pos.antall)) {
          logg(o, sym, 'advarsel', `Kunne ikke selge ${antT(pos.antall)} ${M.basis(sym)}: for lite til en ordre hos Binance. Mynten blir liggende på kontoen.`);
          delete konto.posisjoner[sym];
          return;
        }
        const cid = ordreId(o, sym, naa, 's');
        o.venter[sym] = { type: 'selg', cid, tid: bors.naa(), grunn: grunnSalg };
        lagre();
        endret = true;
        let fyll;
        try { fyll = await bors.selg(sym, pos.antall, cid); }
        catch (e) { if (!e.ukjent) delete o.venter[sym]; throw e; }
        delete o.venter[sym];
        if (fyll) etterSalg(sym, M.bokforLukk(konto, sym, fyll, grunnSalg, naa), true);
        lagre();
      };
      // Legger stoppen inn hos Binance (eller flytter den). Ligger kursen alt under stoppen, selges det med en gang.
      const sikre = async (sym, fra) => {
        let pos = konto.posisjoner[sym];
        if (!pos) return;
        if (prove) { logg(o, sym, 'info', `Prøvemodus: ville lagt stoppen på ${M.prisTekst(pos.stopp)}.`); return; }
        endret = true;
        const bort = async () => {                        // avbryter stoppen som står, og bokfører det som rakk å bli fylt
          const tr = await bors.avbryt(sym, pos);
          lagre();
          if (tr) { bokforStopp(sym, tr); lagre(); pos = konto.posisjoner[sym]; }
        };
        if (pos.beskyttelse) await bort();
        else {
          // Oppsettet kjenner ingen stopp for posisjonen. Før det legges inn en ny, ses det etter stopp med vår egen id hos
          // Binance: tilstanden her kan være eldre enn det som står der, eller et oppslag kan ha sagt «finnes ikke» for
          // tidlig. Én som passer helt, tas i bruk. Alle andre avbrytes, så det aldri står to.
          const egne = await bors.egneStopp(sym, `sk-${o.merke || o.id}-${M.basis(sym)}-b`);
          const passer = x => { pos.beskyttelse = x; const ja = x.hel && !bors.beskyttAvvik(sym, pos); pos.beskyttelse = null; return ja; };
          const behold = egne.find(passer) || null;
          for (const x of egne) {
            if (x === behold) continue;
            pos.beskyttelse = x;
            lagre();
            await bort();
            logg(o, sym, 'advarsel', `Avbrøt en stopp hos Binance (${antT(x.antall)} ${M.basis(sym)}) som oppsettet ikke hadde oversikt over.`);
            if (!pos) return;
          }
          if (behold) {
            delete behold.hel;
            pos.beskyttelse = behold;
            lagre();
            if (!bors.beskyttAvvik(sym, pos)) { logg(o, sym, 'info', 'Fant stoppen igjen hos Binance og tok den i bruk.'); return; }
            await bort();
          }
        }
        if (!pos) return;
        // Det som sendes, lagres først med vår egen id: kommer ikke svaret fram, finner neste runde ordren igjen på id-en
        // (pos.beskytter), i stedet for å legge inn en stopp til.
        const legg = async () => {
          const plan = Object.assign({ cid: ordreId(o, sym, naa, 'b'), tid: bors.naa() }, bors.beskyttMaal(sym, pos));
          pos.beskytter = plan;
          lagre();
          try { pos.beskyttelse = await bors.beskytt(sym, pos, plan.cid); }
          catch (e) { if (!e.ukjent) delete pos.beskytter; throw e; }
          delete pos.beskytter;
        };
        // Sier Binance tydelig nei til stoppen, huskes det (o.stoppNei): mynten kjøpes ikke på nytt før det har gått et
        // døgn eller en stopp er kommet inn, så det ikke bygges opp flere posisjoner uten stopp.
        const nei = e => { if (e instanceof BinanceFeil && !e.ukjent && e.status === 400) { (o.stoppNei = o.stoppNei || {})[sym] = naa; lagre(); } return e; };
        try { await legg(); }
        catch (e) {
          const m = e.raa || '', bok = bors.bok[sym] || {};
          if ((e.kode === -2010 || e.kode === -1013) && /trigger immediately|relationship of the prices|immediately match/i.test(m)) {
            if (pos.mal && bok.bud >= pos.mal) return selgNaa(sym, 'Kursmål nådd');
            if (!(bok.bud > pos.stopp) || /trigger immediately/i.test(m)) return selgNaa(sym, M.stoppGrunn(pos));
            throw nei(e);
          }
          if (e.kode === -2010 && /insufficient/i.test(m) && pos.stov > 0) {
            // Støvet fra tidligere handler er ikke på kontoen lenger (f.eks. gjort om til BNB): beskytt bare det nye kjøpet.
            const b = M.basis(sym);
            pos.antall -= pos.stov;
            konto.saldo[b] = Math.max(0, (konto.saldo[b] || 0) - pos.stov);
            pos.stov = 0;
            try { await legg(); } catch (e2) { throw nei(e2); }
          } else throw nei(e);
        }
        if (o.stoppNei) delete o.stoppNei[sym];
        lagre();
        if (fra != null) logg(o, sym, 'info', `Flyttet stoppen fra ${M.prisTekst(fra)} til ${M.prisTekst(pos.stopp)}.`);
      };

      for (const m of M.oppdaterRisiko(konto, M.verdi(konto, priser), naa, cfg)) logg(o, null, 'advarsel', m);

      for (const sym of o.mynter) {
        forsok++;
        try {
          // 0) En ordre fra forrige runde som vi ikke fikk svar på: spør Binance hva som skjedde, så ingenting gjøres to ganger.
          const v = o.venter[sym];
          if (v) {
            const ord = await bors.ordreStatus(sym, v.cid);
            if (!ord) {
              if (bors.naa() - v.tid < AVKLAR_MS) continue;     // for tidlig å si at den aldri kom fram
              delete o.venter[sym];
              logg(o, sym, 'info', `${v.type === 'kjop' ? 'Kjøpet' : 'Salget'} som ble sendt ${new Date(v.tid).toISOString().slice(11, 19)} UTC, kom aldri fram til Binance.`);
            } else if (+ord.executedQty > 0) {
              const fyll = await bors.fyllFra(sym, ord, await bors.handlerFor(sym, ord.orderId));
              delete o.venter[sym];
              if (v.type === 'kjop') bokforKjop(sym, fyll, v.meta);
              else if (konto.posisjoner[sym]) etterSalg(sym, M.bokforLukk(konto, sym, fyll, v.grunn, naa), false);
            } else if (ord.status === 'NEW' || ord.status === 'PENDING_NEW') continue;
            else delete o.venter[sym];
            lagre();
          }

          // 0b) En stopp som ble sendt uten at svaret kom fram: finn den igjen hos Binance, så det ikke legges inn to.
          let pos = konto.posisjoner[sym];
          if (pos && pos.beskytter) {
            if (pos.beskyttelse) delete pos.beskytter;
            else {
              const funnet = await bors.finnBeskyttelse(sym, pos.beskytter);
              if (funnet) { pos.beskyttelse = funnet; delete pos.beskytter; logg(o, sym, 'info', 'Stoppen som ble sendt uten at svaret kom fram, står hos Binance.'); }
              else if (bors.naa() - pos.beskytter.tid < AVKLAR_MS) continue;   // for tidlig å si at den aldri kom fram
              else delete pos.beskytter;
            }
            lagre();
          }

          // 1) Er stoppen eller kursmålet fylt hos Binance siden sist? Dette gjøres FØR kursene hentes, så en feil hos
          //    kurstjenesten aldri hindrer at en fylt stopp bokføres eller at en manglende stopp legges inn.
          let vernFeil = false;
          try {
            if (pos && pos.beskyttelse) {
              const tr = await bors.sjekkBeskyttelse(sym, pos);
              if (tr && tr.fyll) { pos.beskyttelse = null; bokforStopp(sym, tr); lagre(); }
              else if (tr && tr.borte) { pos.beskyttelse = null; logg(o, sym, 'advarsel', 'Stoppen hos Binance var borte (avbrutt eller utløpt). Legger den inn på nytt.'); }
              else if (tr && tr.delvis && !prove) {
                // Kursmålet er delvis fylt, og Binance har da avbrutt stoppen: avbryt resten, bokfør det som er solgt,
                // og la resten få ny stopp og nytt kursmål under.
                const x = await bors.avbryt(sym, pos);
                lagre();
                if (x) { bokforStopp(sym, x); lagre(); }
                logg(o, sym, 'info', 'Kursmålet ble delvis fylt. Resten får ny stopp.');
              }
            }
            // Et salg som ikke gikk gjennom forrige runde, prøves igjen.
            pos = konto.posisjoner[sym];
            if (pos && pos.selg && !prove) await selgNaa(sym, pos.selg);
            // Mangler stoppen hos Binance, eller står den på et annet nivå enn posisjonen sier (en flytting som ikke gikk
            // gjennom), legges den inn nå.
            pos = konto.posisjoner[sym];
            if (pos && !pos.selg && (!pos.beskyttelse || (!prove && bors.beskyttAvvik(sym, pos)))) await sikre(sym, pos.beskyttelse ? pos.beskyttelse.stopp : null);
          } catch (e) {
            // Et svar som mangler eller er «vet ikke», må avklares før noe mer gjøres med mynten: den venter til neste runde.
            if (!(e instanceof BinanceFeil) || e.ukjent || e.status !== 400) throw e;
            // Et tydelig nei fra Binance (f.eks. at stoppen ikke lar seg legge inn): si fra, men la strategiens egne salg
            // gå likevel, så posisjonen ikke blir stående uten både stopp og salg.
            feil++;
            vernFeil = true;
            logg(o, sym, 'feil', forklar(e));
            lagre();
          }

          const lys = await hentLys(sym, iv, antallLys);
          if (lys.length < 60) throw new Error(`For få lys for ${M.basis(sym)} (${lys.length}).`);
          let alle = null;
          if (fam.marked) {
            alle = {};
            for (const s of o.mynter) { try { alle[s] = await hentLys(s, iv, antallLys); } catch (e) { /* uten denne mynten */ } }
            // Strategiene leser Bitcoin som alle.BTCUSDT: her er det Bitcoin mot samme valuta som oppsettet handler mot.
            try { alle.BTCUSDT = await hentLys('BTC' + konto.valuta, iv, antallLys); } catch (e) { /* uten Bitcoin gir strategien ingen signaler */ }
          }
          const ind = M.indikatorer(strat, lys, sym, alle);
          const sisteI = lys.length - 1;
          const sist = o.sistBehandlet[sym] || lys[sisteI - 1].t;
          const nye = [];
          for (let i = Math.max(0, sisteI - 48); i <= sisteI; i++) if (lys[i].t > sist) nye.push(i);

          // 2) Lys som er lukket siden sist: flytt stoppen og se etter strategiens eget salgssignal.
          let flyttet = false;
          pos = konto.posisjoner[sym];
          const gammel = pos ? pos.stopp : null;
          for (const i of nye) {
            pos = konto.posisjoner[sym];
            if (pos && !pos.selg && lys[i].t + ivMs > pos.tid) {
              const f = M.forvaltPosisjon(strat, pos, lys, ind, i, cfg);
              if (f.selg) { await selgNaa(sym, f.selg); flyttet = false; }
              else if (f.flyttet) flyttet = true;
            }
            o.sistBehandlet[sym] = lys[i].t;
          }
          pos = konto.posisjoner[sym];
          if (pos && !pos.selg && (flyttet || (!pos.beskyttelse && !vernFeil))) await sikre(sym, flyttet ? gammel : null);

          // 3) Kjøpssignal på siste lukkede lys. Bare ferske signaler, og bare én gang per lys.
          const sg = M.signalInn(strat, lys, ind, sisteI, cfg);
          o.signaler[sym] = { tid: lys[sisteI].t, neste: lys[sisteI].t + 2 * ivMs, status: sg.status, kjop: !!sg.kjop };
          if (sg.kjop && !vernFeil && !konto.posisjoner[sym] && !o.venter[sym] && o.forsokt[sym] !== lys[sisteI].t) {
            const alder = naa - lys[sisteI].tSlutt;
            const k = M.kanKjope(konto, sym, cfgR, naa);
            const f = bors.filtre[sym];
            if (sg.short) logg(o, sym, 'info', `${sg.grunn}, men short er bare med i papirhandelen.`);
            else if (!o.paa) logg(o, sym, 'info', `${sg.grunn}, men oppsettet er satt på pause.`);
            else if (alder >= ferskGrense(ivMs)) logg(o, sym, 'info', `${sg.grunn}, men lyset ble lukket for ${Math.round(alder / 60000)} minutter siden. Venter på neste lys.`);
            else if (o.stoppNei && naa - (o.stoppNei[sym] || 0) < STOPP_NEI_MS) logg(o, sym, 'info', `${sg.grunn}, men kjøper ikke: Binance tok ikke imot stoppen for ${M.basis(sym)} sist (se loggen). Prøver tidligst om ${Math.ceil((o.stoppNei[sym] + STOPP_NEI_MS - naa) / 36e5)} timer.`);
            else if (!k.ok) logg(o, sym, 'info', `${sg.grunn}, men kjøper ikke: ${k.grunn.toLowerCase()}.`);
            else if (!f || !f.handles) logg(o, sym, 'advarsel', `${sg.grunn}, men ${M.basis(sym)} kan ikke handles hos Binance akkurat nå.`);
            else {
              const pris = bors.bok[sym].tilbud;
              const stopp = pris - (sg.pris - sg.stopp);
              const mal = sg.mal ? pris + (sg.mal - sg.pris) : null;
              const verdi = M.verdi(konto, priser);
              const egne = Math.max(0, konto.saldo[konto.valuta] || 0);
              const usdt = Math.floor(Math.min(M.storrelse(konto, pris, stopp, verdi, cfgR), egne) * 100) / 100;   // aldri mer enn oppsettets egne penger
              const min = minsteKjop(f);
              if (!(stopp > 0 && stopp < pris)) logg(o, sym, 'info', `${sg.grunn}, men stoppen (${M.prisTekst(stopp)}) ligger ikke under kursen.`);
              else if (usdt < min && M.bremsFaktor(konto, verdi, cfgR.risiko) === 0) logg(o, sym, 'info', `${sg.grunn}, men kjøper ikke: årets tapsgrense er nådd.`);
              else if (usdt < min) logg(o, sym, 'info', `${sg.grunn}, men beløpet (${usdT(usdt)} USD) er under minste kjøp (${min} USD).`);
              else if (usdt > ledig[konto.valuta] + 0.005) logg(o, sym, 'advarsel', `${sg.grunn}, men Binance-kontoen har bare ${usdT(ledig[konto.valuta])} ledige ${konto.valuta} (kjøpet er på ${usdT(usdt)}).`);
              else if (prove) logg(o, sym, 'info', `Prøvemodus: ville kjøpt ${M.basis(sym)} for ${usdT(usdt)} USD til ca. ${M.prisTekst(pris)} (${sg.grunn}), med stopp på ${M.prisTekst(stopp)}.`);
              else {
                const meta = { stopp, mal, grunn: sg.grunn, atr: sg.atr };
                const cid = ordreId(o, sym, naa, 'k');
                o.venter[sym] = { type: 'kjop', cid, tid: bors.naa(), usdt, meta };
                o.forsokt[sym] = lys[sisteI].t;
                lagre();
                if (lagring) { delete o.venter[sym]; throw lagring; }   // kan ikke lagre: da sendes ikke kjøpet
                endret = true;
                let fyll;
                try { fyll = await bors.kjop(sym, usdt, cid); }
                catch (e) { if (!e.ukjent) delete o.venter[sym]; throw e; }
                delete o.venter[sym];
                if (!fyll) logg(o, sym, 'info', `${sg.grunn}, men Binance fylte ikke kjøpet.`);
                else {
                  bokforKjop(sym, fyll, meta);
                  lagre();
                  await sikre(sym, null);
                }
              }
            }
            o.forsokt[sym] = lys[sisteI].t;
          }
        } catch (e) {
          feil++;
          logg(o, sym, 'feil', e.ukjent ? `${e.message} Sjekker neste runde hva som skjedde.` : forklar(e));
        }
        lagre();
      }

      const v = M.verdi(konto, priser);
      for (const m of M.oppdaterRisiko(konto, v, naa, cfg)) logg(o, null, 'advarsel', m);
      o.verdi = r2(v);
      leggTilKurve(o, naa, v);
      if (konto.handler.length > 2000) konto.handler.splice(0, konto.handler.length - 2000);
    }
    T.sist = naa;
    T.priser = priser;
    lagre();
    // Sammenlign med kontoen slik den er ETTER runden (en stopp som nettopp er bokført, skal ikke gi advarsel).
    if (endret) { try { saldo = await bors.saldo(); } catch (e) { /* bruker saldoen fra starten av runden */ } }
    return { feil, forsok, advarsler: avstem(T, saldo).advarsler, saldo, naa, lagring: lagring ? lagring.message || String(lagring) : null };
  }

  // En stopp som ble sendt uten at svaret kom fram (pos.beskytter), finnes igjen hos Binance før posisjonen selges eller
  // tas ut: ellers ble den stående, med mynten låst.
  async function finnStopp(bors, sym, pos) {
    if (!pos.beskytter) return;
    if (!pos.beskyttelse) {
      const funnet = await bors.finnBeskyttelse(sym, pos.beskytter);
      if (funnet) pos.beskyttelse = funnet;
      else if (bors.naa() - pos.beskytter.tid < AVKLAR_MS) throw new Error(VENTER(sym));
    }
    delete pos.beskytter;
  }

  // Selger alt et oppsett eier, til markedskurs, og avbryter stoppene (knappen «Selg alt»). Med sym: bare den mynten.
  async function selgAlt(T, o, dep, bare) {
    const bors = dep.bors, GRUNN = 'Solgt for hånd';
    if (o.foreldet) throw new Error(FORELDET(o));
    const lagre = () => { try { if (dep.lagre) dep.lagre(); } catch (e) { /* et salg stoppes aldri av at lagringen svikter */ } };
    await bors.forbered(o.mynter);
    const naa = bors.naa(), konto = o.konto, ut = [];
    o.venter = o.venter || {};
    const bokfor = (sym, fyll, grunn, tid) => {
      const h = M.bokforLukk(konto, sym, fyll, grunn, tid);
      si(T, o, sym, 'selg', `Solgte ${antT(h.antall)} til ${M.prisTekst(h.pris)} (${h.grunn}). Resultat ${h.resultat >= 0 ? '+' : '−'}${usdT(Math.abs(h.resultat))} USD etter gebyr på ${usdT(h.gebyr)} USD.`, naa);
      ut.push(h);
      const p = konto.posisjoner[sym];
      if (p && !bors.kanSelge(sym, p.antall)) delete konto.posisjoner[sym];
    };
    // En ordre som venter på avklaring (svaret kom aldri fram), avklares først. Ellers kunne det samme blitt solgt to
    // ganger, eller et salg som faktisk ble utført, aldri blitt bokført.
    const avklar = async sym => {
      const v = o.venter[sym];
      if (!v) return;
      const ord = await bors.ordreStatus(sym, v.cid);
      if (!ord) {
        if (bors.naa() - v.tid < AVKLAR_MS) throw new Error(VENTER(sym));
        delete o.venter[sym];                              // kom aldri fram til Binance
      } else if (+ord.executedQty > 0) {
        const fyll = await bors.fyllFra(sym, ord, await bors.handlerFor(sym, ord.orderId));
        delete o.venter[sym];
        if (v.type === 'kjop') {
          const h = M.bokforKjop(konto, sym, fyll, v.meta, naa);
          forEkstra(konto, h, fyll, konto.posisjoner[sym]);
          si(T, o, sym, 'kjop', `Kjøpte ${antT(h.antall)} for ${usdT(h.verdi)} USD til ${M.prisTekst(h.pris)} (${v.meta.grunn}). Gebyr ${usdT(h.gebyr)} USD.`, naa);
        } else if (konto.posisjoner[sym]) bokfor(sym, fyll, v.grunn, naa);
      } else if (ord.status === 'NEW' || ord.status === 'PENDING_NEW') throw new Error(VENTER(sym));
      else delete o.venter[sym];
      lagre();
    };
    for (const sym of [...new Set(Object.keys(konto.posisjoner).concat(Object.keys(o.venter)))]) {
      if (bare && sym !== bare) continue;
      await avklar(sym);
      let pos = konto.posisjoner[sym];
      if (!pos) continue;
      await finnStopp(bors, sym, pos);
      pos.selg = GRUNN;
      lagre();
      const tr = await bors.avbryt(sym, pos);
      if (tr) { bokfor(sym, tr.fyll, tr.grunn, tr.tid); pos = konto.posisjoner[sym]; if (pos) pos.selg = GRUNN; }
      lagre();
      if (!pos) continue;
      if (!bors.kanSelge(sym, pos.antall)) { delete konto.posisjoner[sym]; si(T, o, sym, 'advarsel', `Kunne ikke selge ${antT(pos.antall)} ${M.basis(sym)}: for lite til en ordre hos Binance.`, naa); lagre(); continue; }
      const cid = ordreId(o, sym, naa, 's');
      o.venter[sym] = { type: 'selg', cid, tid: bors.naa(), grunn: GRUNN };
      lagre();
      let fyll;
      try { fyll = await bors.selg(sym, pos.antall, cid); } catch (e) { if (!e.ukjent) delete o.venter[sym]; lagre(); throw e; }
      delete o.venter[sym];
      if (fyll) bokfor(sym, fyll, GRUNN, naa);
      lagre();
    }
    // Det som er solgt for hånd, kjøpes ikke tilbake på det samme lyset (signalet kan fortsatt stå der).
    const strat = M.lagStrategi(o.strategi);
    if (strat && ut.length) {
      o.forsokt = o.forsokt || {};
      for (const h of ut) o.forsokt[h.symbol] = Math.floor(naa / strat.ivMs) * strat.ivMs - strat.ivMs;
    }
    const priser = {};
    for (const s of o.mynter) priser[s] = bors.pris(s);
    o.verdi = r2(M.verdi(konto, priser));
    leggTilKurve(o, naa, o.verdi);
    lagre();
    return ut;
  }

  // Tar en posisjon ut av oppsettet uten å selge (når eieren har solgt eller flyttet mynten selv hos Binance).
  // Stoppen hos Binance avbrytes. Det oppsettet mente det eide, føres som tapt, så regnskapet ikke viser penger som ikke finnes.
  // Kan stoppen ikke avbrytes (annet enn at den alt er borte), stoppes det her: ellers ble den stående hos Binance uten
  // at noe oppsett visste om den.
  async function glemPosisjon(T, o, sym, dep) {
    const bors = dep.bors, konto = o.konto, naa = bors.naa();
    let pos = konto.posisjoner[sym];
    if (!pos) return;
    if (o.foreldet) throw new Error(FORELDET(o));
    await finnStopp(bors, sym, pos);
    const tr = await bors.avbryt(sym, pos);
    if (tr) {
      // Stoppen var alt fylt hos Binance (helt eller delvis): da er mynten solgt der, og salget bokføres som det er.
      const h = M.bokforLukk(konto, sym, tr.fyll, tr.grunn, tr.tid);
      si(T, o, sym, 'selg', `Stoppen var alt fylt hos Binance: solgte ${antT(h.antall)} til ${M.prisTekst(h.pris)} (${h.grunn}). Resultat ${h.resultat >= 0 ? '+' : '−'}${usdT(Math.abs(h.resultat))} USD etter gebyr på ${usdT(h.gebyr)} USD.`, naa);
      pos = konto.posisjoner[sym];
      if (pos && !bors.kanSelge(sym, pos.antall)) { delete konto.posisjoner[sym]; pos = null; }
    }
    if (pos) {
      delete konto.posisjoner[sym];
      konto.saldo[M.basis(sym)] = 0;
      si(T, o, sym, 'advarsel', `Tok ${antT(pos.antall)} ${M.basis(sym)} ut av oppsettet uten å selge (fjernet for hånd).`, naa);
    }
    try { if (dep.lagre) dep.lagre(); } catch (e) { /* siden sier fra om lagringen selv */ }
  }

  return {
    VERSJON, ADRESSE, MIN_KJOP, VALUTAER, kvote, erSperret, nyttelast, hmacHex, lagSignNokkel, signer, tallTekst, BinanceFeil, forklar, Forbindelse, EkteBors,
    lagLysHenter, nyTilstand, kanHandles, oppsettCfg, nyttOppsett, endreBelop, minsteKjop, ferskGrense, vurderOppsett, avstem, merkForeldet, runde, selgAlt, glemPosisjon, leggTilKurve
  };
});
