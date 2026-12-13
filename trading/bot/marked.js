// Åpne markedsdata fra Binance (ingen nøkkel). data-api.binance.vision er Binance sin egen adresse for
// markedsdata og virker også fra land der api.binance.com er stengt (f.eks. GitHub sine servere i USA).
'use strict';

const ADRESSER = (process.env.BINANCE_DATA_URL || 'https://data-api.binance.vision,https://api.binance.com')
  .split(',').map(s => s.trim()).filter(Boolean);

async function hentJson(sti) {
  let sisteFeil;
  for (let forsok = 0; forsok < 3; forsok++) {
    for (const base of ADRESSER) {
      try {
        const svar = await fetch(base + sti, { headers: { 'User-Agent': 'skuff-trading/1' }, signal: AbortSignal.timeout(15000) });
        if (svar.status === 429 || svar.status === 418) throw new Error(`Binance ber oss vente (HTTP ${svar.status})`);
        if (!svar.ok) throw new Error(`HTTP ${svar.status} fra ${base}: ${(await svar.text()).slice(0, 200)}`);
        return await svar.json();
      } catch (e) { sisteFeil = e; }
    }
    await new Promise(r => setTimeout(r, 1500 * (forsok + 1)));
  }
  throw sisteFeil;
}

function tilLys(k) { return { t: k[0], o: +k[1], h: +k[2], l: +k[3], c: +k[4], v: +k[5], tSlutt: k[6] }; }

// Lys for et symbol. Med fra/til hentes alt i perioden (flere kall à 1000 lys).
async function hentLys(sym, intervall, valg = {}) {
  if (!valg.fra) {
    const k = await hentJson(`/api/v3/klines?symbol=${sym}&interval=${intervall}&limit=${valg.antall || 1000}`);
    return k.map(tilLys);
  }
  const ut = [];
  let fra = valg.fra;
  const til = valg.til || Date.now();
  while (fra < til) {
    const k = await hentJson(`/api/v3/klines?symbol=${sym}&interval=${intervall}&startTime=${fra}&endTime=${til}&limit=1000`);
    if (!k.length) break;
    for (const x of k) ut.push(tilLys(x));
    const neste = k[k.length - 1][0] + 1;
    if (neste <= fra || k.length < 1000) break;
    fra = neste;
  }
  return ut;
}

// Beste kjøps- og salgskurs akkurat nå.
async function hentBok(syms) {
  const d = await hentJson(`/api/v3/ticker/bookTicker?symbols=${encodeURIComponent(JSON.stringify(syms))}`);
  const ut = {};
  for (const x of d) ut[x.symbol] = { bud: +x.bidPrice, tilbud: +x.askPrice };
  return ut;
}

// Minste mengde, prissteg og minste ordre per symbol (Binance sine regler).
async function hentFiltre(syms) {
  const d = await hentJson(`/api/v3/exchangeInfo?symbols=${encodeURIComponent(JSON.stringify(syms))}`);
  const ut = {};
  for (const s of d.symbols) {
    const f = Object.fromEntries(s.filters.map(x => [x.filterType, x]));
    ut[s.symbol] = {
      steg: +(f.LOT_SIZE?.stepSize || 0), minAntall: +(f.LOT_SIZE?.minQty || 0),
      prisSteg: +(f.PRICE_FILTER?.tickSize || 0),
      minVerdi: +(f.NOTIONAL?.minNotional || f.MIN_NOTIONAL?.minNotional || 5),
      status: s.status
    };
  }
  return ut;
}

module.exports = { hentJson, hentLys, hentBok, hentFiltre, tilLys };
