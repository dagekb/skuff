// Tester for ekte handel i nettleseren (trading/js/ekte.js), kjørt mot liksom-børsen (binance-liksom.js) over en ekte
// WebSocket på denne maskinen. Ingenting her snakker med Binance, og nøklene er liksom-nøkler.
// Kjøres sammen med de andre (node --test trading/bot/test.js), eller alene: node --test trading/bot/test-ekte.js
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const M = require('../js/motor.js');
const E = require('../js/ekte.js');
const L = require('./binance-liksom.js');

const GRUNN = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'innstillinger.json'), 'utf8'));

// Starter liksom-børsen like etter at et lys er lukket (så kjøpssignalet er ferskt), med en børs koblet til.
async function rigg(valg = {}) {
  const s = await L.start(0, Object.assign({ etterLys: [valg.lys || '4h', 2] }, valg.bors));
  const adresse = `ws://127.0.0.1:${s.port}/ws-api/v3`, data = `http://127.0.0.1:${s.port}`;
  const bors = new E.EkteBors({ nokkel: L.LIKSOM_NOKKEL, hemmelig: valg.hemmelig || L.LIKSOM_HEMMELIG, adresse, tidsavbrudd: valg.tidsavbrudd || 1500, WebSocket: valg.WebSocket });
  const grunn = Object.assign({}, GRUNN, { overstyr: valg.overstyr || {} });
  const T = E.nyTilstand('live');
  const dep = { bors, cfg: grunn, hentLys: E.lagLysHenter({ data }), lagre: () => {} };
  const runde = async (ekstra) => {
    const r = await E.runde(T, Object.assign({}, dep, ekstra));
    r.logg = T.logg.splice(0).reverse();
    r.tekst = r.logg.map(l => `[${l.type}] ${l.sym || '-'} ${l.tekst}`).join('\n');
    return r;
  };
  const nytt = async (strategi, mynter, belop) => { await bors.forbered(mynter); return E.nyttOppsett(T, grunn, { strategi, mynter, belop }, bors.naa()); };
  const apne = () => s.bors.ordre.filter(o => o.status === 'NEW');
  const antallKall = m => s.bors.kall.filter(x => x === m).length;
  const slutt = async () => { bors.lukk(); await s.stopp(); };
  return { s, liksom: s.bors, bors, grunn, T, dep, runde, nytt, apne, antallKall, slutt };
}

test('ekte: signaturen er lik eksempelet i Binance sin dokumentasjon', async () => {
  const p = {
    symbol: 'BTCUSDT', side: 'SELL', type: 'LIMIT', timeInForce: 'GTC', quantity: '0.01000000', price: '52000.00', recvWindow: 100, timestamp: 1645423376532,
    apiKey: 'vmPUZE6mv9SD5VNHk4HlWFsOr6aKE2zvsw0MuIgwCIPy6utIco14y7Ju91duEh8A', signature: 'skal ikke være med', tom: null
  };
  const tekst = E.nyttelast(p);
  assert.strictEqual(tekst, 'apiKey=vmPUZE6mv9SD5VNHk4HlWFsOr6aKE2zvsw0MuIgwCIPy6utIco14y7Ju91duEh8A&price=52000.00&quantity=0.01000000&recvWindow=100&side=SELL&symbol=BTCUSDT&timeInForce=GTC&timestamp=1645423376532&type=LIMIT');
  // Nøkkelen under er eksempelnøkkelen fra dokumentasjonen (web-socket-api.md), ikke en ekte nøkkel.
  assert.strictEqual(await E.hmacHex('NhqPtmdSJYdKjVHjA7PZj4Mge3R5YNiP1e3UZjInClVN65XAbvqqM6A7H5fATj0j', tekst), 'aa1b5712c094bc4e57c05a1a5c1fd8d88dcd628338ea863fec7b88e59fe2db24');
});

test('ekte: Secret Key blir en nøkkel som ikke kan leses ut igjen', async () => {
  const n = await E.lagSignNokkel('hemmelig-som-ikke-skal-ut');
  assert.strictEqual(n.extractable, false);
  await assert.rejects(() => crypto.subtle.exportKey('raw', n));
  assert.match(await E.signer(n, 'a=1'), /^[0-9a-f]{64}$/);
});

test('ekte: tall sendes uten eksponent og med stegets desimaler', () => {
  assert.strictEqual(E.tallTekst(0.0000001), '0.00000010');
  assert.strictEqual(E.tallTekst(0.00076, 0.00001), '0.00076');
  assert.strictEqual(E.tallTekst(59484.3, 0.01), '59484.30');
});

test('ekte: hvilke strategier som kan handles, og kontroll av et nytt oppsett', () => {
  assert.ok(E.kanHandles('egen-v6-4h').ok && E.kanHandles('egen-v1-2-15m').ok && E.kanHandles('egen-v6-1h').ok);
  assert.ok(!E.kanHandles('egen-v5-4h').ok, 'short skal ikke kunne handles med ekte penger');
  assert.ok(!E.kanHandles('egen-v6-1d').ok && !E.kanHandles('finnes-ikke-4h').ok);
  assert.strictEqual(E.ferskGrense(900e3), 900e3);
  assert.strictEqual(E.ferskGrense(3600e3), 1200e3);
  assert.strictEqual(E.ferskGrense(14400e3), 3600e3);

  const T = E.nyTilstand('live'), filtre = { BTCUSDT: { minVerdi: 5, handles: true }, ETHUSDT: { minVerdi: 5, handles: true } };
  const begge = ['BTCUSDT', 'ETHUSDT'];
  const ok = E.vurderOppsett(T, GRUNN, { strategi: 'egen-v6-4h', mynter: begge, belop: 93 }, { filtre, ledig: 93 });
  assert.deepStrictEqual(ok.feil, []);
  assert.strictEqual(ok.anslag.hoyst, 46.5);
  assert.ok(ok.anslag.likDel);
  // 15 USD delt på to mynter er under minste kjøp.
  assert.match(E.vurderOppsett(T, GRUNN, { strategi: 'egen-v6-4h', mynter: begge, belop: 15 }, { filtre, ledig: 93 }).feil.join(' '), /minste kjøp/);
  // Mer enn det som står ledig.
  assert.match(E.vurderOppsett(T, GRUNN, { strategi: 'egen-v6-4h', mynter: begge, belop: 100 }, { filtre, ledig: 93 }).feil.join(' '), /høyst sette inn 93/);
  // En vanlig strategi risikerer 1 % per handel: med lite penger blir kjøpene små, og det skal det advares om.
  const liten = E.vurderOppsett(T, GRUNN, { strategi: 'ema-kryss-1h', mynter: begge, belop: 60 }, { filtre, ledig: 93 });
  assert.deepStrictEqual(liten.feil, []);
  assert.match(liten.advarsler.join(' '), /hoppes over/);
  assert.match(E.vurderOppsett(T, GRUNN, { strategi: 'egen-v5-4h', mynter: begge, belop: 50 }, {}).feil.join(' '), /papirhandelen/i);
  assert.match(E.vurderOppsett(T, GRUNN, { strategi: 'egen-v6-4h', mynter: [], belop: 50 }, {}).feil.join(' '), /minst én mynt/);
  // Penger som er satt av til andre oppsett, kan ikke brukes en gang til.
  E.nyttOppsett(T, GRUNN, { strategi: 'egen-v6-4h', mynter: begge, belop: 60 }, 1);
  const to = E.vurderOppsett(T, GRUNN, { strategi: 'egen-v1-2-4h', mynter: begge, belop: 40 }, { filtre, ledig: 93 });
  assert.match(to.feil.join(' '), /høyst sette inn 33/);
  assert.match(E.vurderOppsett(T, GRUNN, { strategi: 'egen-v6-4h', mynter: ['BTCUSDT'], belop: 20 }, { filtre, ledig: 93 }).advarsler.join(' '), /samme strategi og mynt/);
  for (let i = 0; i < 4; i++) E.nyttOppsett(T, GRUNN, { strategi: 'egen-v1-2-4h', mynter: ['BTCUSDT'], belop: 1 }, 1);
  assert.match(E.vurderOppsett(T, GRUNN, { strategi: 'egen-v2-2-4h', mynter: ['BTCUSDT'], belop: 20 }, { filtre }).feil.join(' '), /fem oppsett/);
});

test('ekte: inn og ut av et oppsett', () => {
  const T = E.nyTilstand('live');
  const o = E.nyttOppsett(T, GRUNN, { strategi: 'egen-v6-4h', mynter: ['BTCUSDT'], belop: 50 }, 1000);
  assert.strictEqual(o.id, '1');
  assert.strictEqual(o.konto.saldo.USDT, 50);
  E.endreBelop(o, 25, 2000);
  assert.strictEqual(o.konto.saldo.USDT, 75);
  assert.strictEqual(o.belop, 75);
  assert.strictEqual(o.konto.startkapital, 75);
  E.endreBelop(o, -70, 3000);
  assert.strictEqual(o.belop, 5);
  assert.throws(() => E.endreBelop(o, -6, 4000), /bare 5,00 USDT/);
  assert.deepStrictEqual(o.innskudd.map(x => x[1]), [50, 25, -70]);
  assert.strictEqual(E.nyttOppsett(T, GRUNN, { strategi: 'egen-v6-1h', mynter: ['ETHUSDT'], belop: 20 }, 1).id, '2');
});

test('ekte: kobler til, leser saldo og prøver en ordre uten å sende den', async () => {
  const r = await rigg();
  try {
    await r.bors.forbered(['BTCUSDT', 'ETHUSDT']);
    assert.ok(Math.abs(r.bors.naa() - r.liksom.naa()) < 500, 'klokken skal følge børsen sin');
    assert.deepStrictEqual(await r.bors.saldo(), { USDT: { ledig: 93, laast: 0 } });
    assert.strictEqual(r.bors.konto.kanHandle, true);
    assert.strictEqual(r.bors.filtre.BTCUSDT.steg, 0.00001);
    assert.strictEqual(await r.bors.testOrdre('BTCUSDT', 10), true);
    assert.strictEqual(r.liksom.ordre.length, 0, 'prøveordren skal ikke bli en ordre');
    // Klokken på børsen hopper: første kall avvises (-1021), klokken stilles på nytt og kallet går gjennom.
    r.liksom.styr({ fram: 60000 });
    assert.ok((await r.bors.saldo()).USDT);
    // En nøkkel uten rett til å handle.
    r.liksom.styr({ kanHandle: false });
    await assert.rejects(() => r.bors.testOrdre('BTCUSDT', 10), e => e.kode === -2015 && /Enable Spot/.test(E.forklar(e)));
  } finally { await r.slutt(); }
});

test('ekte: feil Secret Key gir en forklaring, ikke en ordre', async () => {
  const r = await rigg({ hemmelig: 'helt-feil-hemmelighet' });
  try {
    await assert.rejects(() => r.bors.saldo(), e => e.kode === -1022 && /Secret Key er feil/.test(E.forklar(e)));
    const o = await r.nytt('egen-v6-4h', ['BTCUSDT'], 50).catch(() => null);
    assert.strictEqual(r.liksom.ordre.length, 0);
    assert.ok(o === null || !Object.keys(o.konto.posisjoner).length);
  } finally { await r.slutt(); }
});

test('ekte: kjøper, legger stoppen hos børsen, og bokfører når stoppen slår inn', async () => {
  const r = await rigg();
  try {
    const o = await r.nytt('egen-v6-4h', ['BTCUSDT', 'ETHUSDT'], 93);
    const r1 = await r.runde();
    assert.strictEqual(r1.feil, 0, r1.tekst);
    assert.deepStrictEqual(r1.advarsler, []);
    const P = o.konto.posisjoner;
    assert.deepStrictEqual(Object.keys(P).sort(), ['BTCUSDT', 'ETHUSDT'], r1.tekst);
    // Kontoen deles likt på de to myntene, og oppsettet bruker aldri mer enn sine egne penger.
    const kjop = o.konto.handler.filter(h => h.side === 'kjop');
    assert.ok(kjop.every(h => h.verdi > 44 && h.verdi <= 46.5), JSON.stringify(kjop.map(h => h.verdi)));
    assert.ok(o.konto.saldo.USDT >= 0 && o.konto.saldo.USDT < 3);
    // Stoppene står som ordre hos børsen, under kursen, med hele mengden som kan selges.
    const apne = r.apne();
    assert.strictEqual(apne.length, 2);
    for (const a of apne) {
      const pos = P[a.symbol], f = r.bors.filtre[a.symbol];
      assert.strictEqual(a.type, 'STOP_LOSS');
      assert.strictEqual(a.side, 'SELL');
      assert.strictEqual(pos.beskyttelse.id, a.orderId);
      assert.ok(a.stopPrice < r.liksom.kurs(a.symbol, r.liksom.naa()));
      assert.ok(Math.abs(a.origQty - M.rundNed(pos.antall, f.steg)) < 1e-12);
    }
    // Regnskapet stemmer med børsen: myntene er låst i stoppene, og gebyret er trukket i mynten.
    const saldo = await r.bors.saldo();
    assert.ok(Math.abs(saldo.BTC.ledig + saldo.BTC.laast - P.BTCUSDT.antall) < 1e-9);
    assert.ok(Math.abs(saldo.USDT.ledig - o.konto.saldo.USDT) < 0.01);
    assert.ok(o.konto.gebyrTotalt > 0.08 && o.konto.gebyrTotalt < 0.1);

    // Neste runde i samme lys: ingenting nytt, ingen nye ordre.
    const plassert = r.antallKall('order.place');
    const r2 = await r.runde();
    assert.strictEqual(r2.feil, 0, r2.tekst);
    assert.strictEqual(r.antallKall('order.place'), plassert);
    assert.strictEqual(r2.logg.length, 0, r2.tekst);

    // Bitcoin faller 5 %: stoppen slår inn hos børsen mens «nettleseren er lukket», og bokføres i neste runde.
    r.liksom.styr({ punkt: { BTCUSDT: r.liksom.kurs('BTCUSDT', r.liksom.naa()) * 0.95 } });
    r.liksom.styr({ fram: 60000 });
    const r3 = await r.runde();
    assert.strictEqual(r3.feil, 0, r3.tekst);
    assert.deepStrictEqual(r3.advarsler, [], 'en stopp som nettopp er bokført, skal ikke gi advarsel');
    assert.ok(!P.BTCUSDT && P.ETHUSDT, r3.tekst);
    const salg = o.konto.handler.find(h => h.side === 'selg');
    assert.strictEqual(salg.grunn, 'Stopp-tap');
    assert.ok(salg.resultat < 0);
    assert.match(r3.tekst, /Solgte .* \(Stopp-tap\)/);
    assert.ok(o.konto.pause.BTCUSDT > r.bors.naa(), 'pause etter tap');
    assert.strictEqual(r.apne().length, 1);
    // Verdien i regnskapet er det som faktisk er igjen (USDT + ETH + støvet i BTC).
    const s3 = await r.bors.saldo(), eth = r.bors.pris('ETHUSDT'), btc = r.bors.pris('BTCUSDT');
    const ekte = s3.USDT.ledig + (s3.ETH.ledig + s3.ETH.laast) * eth + s3.BTC.ledig * btc;
    assert.ok(Math.abs(o.verdi - ekte) < 0.05, `${o.verdi} mot ${ekte}`);
  } finally { await r.slutt(); }
});

test('ekte: et kjøp uten svar sendes ikke to ganger', async () => {
  const r = await rigg();
  try {
    const o = await r.nytt('egen-v6-4h', ['BTCUSDT'], 50);
    // Børsen utfører kjøpet, men svaret kommer aldri fram (nettet faller ut midt i).
    r.liksom.styr({ feil: { metode: 'order.place', type: 'taus', antall: 1 } });
    const r1 = await r.runde();
    assert.strictEqual(r1.feil, 1);
    assert.match(r1.tekst, /Sjekker neste runde/);
    assert.ok(o.venter.BTCUSDT && o.venter.BTCUSDT.type === 'kjop');
    assert.strictEqual(Object.keys(o.konto.posisjoner).length, 0);
    assert.strictEqual(r.liksom.ordre.filter(x => x.type === 'MARKET').length, 1);
    // Neste runde: finner kjøpet hos børsen, bokfører det og legger stoppen. Ikke noe nytt kjøp.
    const r2 = await r.runde();
    assert.strictEqual(r2.feil, 0, r2.tekst);
    assert.ok(o.konto.posisjoner.BTCUSDT, r2.tekst);
    assert.ok(!o.venter.BTCUSDT);
    assert.strictEqual(r.liksom.ordre.filter(x => x.type === 'MARKET').length, 1, 'bare ett kjøp');
    assert.strictEqual(r.apne().length, 1);
    assert.ok(Math.abs(o.konto.saldo.USDT - (await r.bors.saldo()).USDT.ledig + 43) < 0.01);
  } finally { await r.slutt(); }
});

test('ekte: en avvist ordre gir feil i loggen og ingen posisjon', async () => {
  const r = await rigg();
  try {
    const o = await r.nytt('egen-v6-4h', ['BTCUSDT'], 50);
    r.liksom.styr({ feil: { metode: 'order.place', type: 'avvis', antall: 1 } });
    const r1 = await r.runde();
    assert.strictEqual(r1.feil, 1);
    assert.match(r1.tekst, /brøt en av Binance sine regler/);
    assert.ok(!o.venter.BTCUSDT && !o.konto.posisjoner.BTCUSDT);
    assert.strictEqual(o.konto.saldo.USDT, 50);
    // Ett forsøk per lys: neste runde prøver ikke igjen før neste lys er lukket.
    const r2 = await r.runde();
    assert.strictEqual(r2.feil, 0);
    assert.ok(!o.konto.posisjoner.BTCUSDT);
    r.liksom.styr({ etterLys: ['4h', 1] });
    const r3 = await r.runde();
    assert.ok(o.konto.posisjoner.BTCUSDT, r3.tekst);
  } finally { await r.slutt(); }
});

test('ekte: pause, prøvemodus, for gammelt signal og for lite penger gir ingen ordre', async () => {
  const r = await rigg();
  try {
    const o = await r.nytt('egen-v6-4h', ['BTCUSDT'], 50);
    o.paa = false;
    assert.match((await r.runde()).tekst, /satt på pause/);
    o.paa = true;
    r.liksom.styr({ etterLys: ['4h', 1] });
    const p = await r.runde({ prove: true });
    assert.match(p.tekst, /Prøvemodus: ville kjøpt BTC for 49,\d\d USD/);
    assert.strictEqual(r.antallKall('order.place'), 0);
    assert.strictEqual(Object.keys(o.konto.posisjoner).length, 0);
    // Siden åpnes to timer etter at lyset ble lukket: for sent for 4-timerslys (grensen er én time).
    r.liksom.styr({ etterLys: ['4h', 120] });
    assert.match((await r.runde()).tekst, /lukket for 120 minutter siden/);
    // Et oppsett som har fått for lite penger: kjøpet er under minste kjøp og hoppes over.
    const lite = await r.nytt('egen-v6-4h', ['ETHUSDT'], 8);
    r.liksom.styr({ etterLys: ['4h', 1] });
    const r4 = await r.runde();
    assert.match(r4.tekst, /ETHUSDT .*under minste kjøp \(10 USD\)/);
    assert.strictEqual(Object.keys(lite.konto.posisjoner).length, 0);
    assert.ok(o.konto.posisjoner.BTCUSDT, r4.tekst);
  } finally { await r.slutt(); }
});

test('ekte: glidende stopp flyttes hos børsen, og tidsgrensen selger', async () => {
  // v6 med glidende stopp (for testen): stoppen følger 2 × ATR under toppen når gevinsten er like stor som risikoen.
  const r = await rigg({ overstyr: { 'egen-v6-4h': { trailStartR: 1, trailAtr: 2, maksTimer: 60 } } });
  try {
    const o = await r.nytt('egen-v6-4h', ['BTCUSDT'], 50);
    await r.runde();
    const forste = o.konto.posisjoner.BTCUSDT.beskyttelse, start = o.konto.posisjoner.BTCUSDT.stopp;
    let flyttet = 0;
    for (let i = 0; i < 8; i++) {
      r.liksom.styr({ etterLys: ['4h', 1] });
      const x = await r.runde();
      assert.strictEqual(x.feil, 0, x.tekst);
      if (/Flyttet stoppen/.test(x.tekst)) flyttet++;
    }
    const pos = o.konto.posisjoner.BTCUSDT;
    assert.ok(flyttet >= 3, 'stoppen skal ha blitt flyttet flere ganger');
    assert.ok(pos.stopp > start && pos.stopp > pos.inngang);
    assert.notStrictEqual(pos.beskyttelse.id, forste.id);
    const apne = r.apne();
    assert.strictEqual(apne.length, 1, 'den gamle stoppen skal være avbrutt');
    assert.ok(Math.abs(apne[0].stopPrice - pos.stopp) < 0.011);
    // Tidsgrensen (60 timer = 15 lys): selges til markedskurs, og stoppen avbrytes.
    r.liksom.styr({ fram: 7 * 4 * 3600e3 });
    r.liksom.styr({ etterLys: ['4h', 1] });
    const x = await r.runde();
    assert.strictEqual(x.feil, 0, x.tekst);
    assert.match(x.tekst, /Solgte .* \(Tidsgrense \(60 t\)\)/);
    assert.ok(o.konto.realisert > 0);
    // Signalet gjelder fortsatt, så strategien kjøper igjen på samme lys (som i backtestene), med ny stopp.
    const ny = o.konto.posisjoner.BTCUSDT;
    assert.ok(ny && ny.id !== pos.id && ny.stopp < ny.inngang, x.tekst);
    assert.deepStrictEqual(r.apne().map(a => a.orderId), [ny.beskyttelse.id], 'bare den nye stoppen står igjen');
    assert.ok(Math.abs(o.konto.saldo.USDT - (await r.bors.saldo()).USDT.ledig + 43) < 0.01);
    assert.deepStrictEqual(x.advarsler, []);
  } finally { await r.slutt(); }
});

test('ekte: kursmål legges som OCO, og bokføres når målet nås', async () => {
  const r = await rigg({ overstyr: { 'egen-v6-4h': { malAtr: 2 } } });
  try {
    const o = await r.nytt('egen-v6-4h', ['ETHUSDT'], 50);
    const r1 = await r.runde();
    assert.strictEqual(r1.feil, 0, r1.tekst);
    const pos = o.konto.posisjoner.ETHUSDT;
    assert.strictEqual(pos.beskyttelse.type, 'oco');
    const apne = r.apne();
    assert.deepStrictEqual(apne.map(a => a.type).sort(), ['LIMIT_MAKER', 'STOP_LOSS']);
    assert.ok(Math.abs(apne.find(a => a.type === 'LIMIT_MAKER').price - pos.mal) < 0.011);
    // Kursen hopper over målet: salget med grense fylles, og stoppen faller bort.
    r.liksom.styr({ punkt: { ETHUSDT: pos.mal * 1.01 } });
    r.liksom.styr({ fram: 60000 });
    const r2 = await r.runde();
    assert.strictEqual(r2.feil, 0, r2.tekst);
    assert.match(r2.tekst, /Solgte .* \(Kursmål nådd\)/);
    assert.ok(!o.konto.posisjoner.ETHUSDT && o.konto.realisert > 0);
    assert.strictEqual(r.apne().length, 0);
  } finally { await r.slutt(); }
});

test('ekte: «Selg alt» avbryter stoppene og selger, også når stoppen alt er fylt', async () => {
  const r = await rigg();
  try {
    const o = await r.nytt('egen-v6-4h', ['BTCUSDT', 'ETHUSDT'], 93);
    await r.runde();
    assert.strictEqual(r.apne().length, 2);
    // Bitcoin-stoppen slår inn hos børsen rett før knappen trykkes: salget skal bokføres én gang, ikke sendes på nytt.
    r.liksom.styr({ punkt: { BTCUSDT: r.liksom.kurs('BTCUSDT', r.liksom.naa()) * 0.95 } });
    const marked = r.liksom.ordre.filter(x => x.type === 'MARKET').length;
    const solgt = await E.selgAlt(r.T, o, r.dep);
    assert.strictEqual(solgt.length, 2);
    assert.deepStrictEqual(solgt.map(h => h.grunn).sort(), ['Solgt for hånd', 'Stopp-tap']);
    assert.strictEqual(r.liksom.ordre.filter(x => x.type === 'MARKET').length, marked + 1, 'bare ETH selges til markedskurs');
    assert.strictEqual(Object.keys(o.konto.posisjoner).length, 0);
    assert.strictEqual(r.apne().length, 0);
    const saldo = await r.bors.saldo();
    assert.ok(Math.abs(saldo.USDT.ledig - o.konto.saldo.USDT) < 0.01);
    assert.deepStrictEqual(E.avstem(r.T, saldo).advarsler, []);
  } finally { await r.slutt(); }
});

test('ekte: støv etter forrige handel selges sammen med neste kjøp', async () => {
  const r = await rigg();
  try {
    const o = await r.nytt('egen-v6-4h', ['BTCUSDT'], 50);
    await r.runde();
    await E.selgAlt(r.T, o, r.dep);
    const stov = o.konto.saldo.BTC;
    assert.ok(stov > 0 && stov < 0.00001, 'etter salget ligger det igjen en rest som er mindre enn ett steg: ' + stov);
    assert.ok(Math.abs((await r.bors.saldo()).BTC.ledig - stov) < 1e-10);
    r.liksom.styr({ etterLys: ['4h', 1] });
    const x = await r.runde();
    assert.strictEqual(x.feil, 0, x.tekst);
    const pos = o.konto.posisjoner.BTCUSDT, kjop = o.konto.handler.filter(h => h.side === 'kjop').pop();
    assert.ok(Math.abs(pos.antall - (kjop.antall * 0.999 + stov)) < 1e-9, 'støvet skal være med i det som kan selges');
    assert.ok(Math.abs(pos.stov - stov) < 1e-12);
    assert.deepStrictEqual(x.advarsler, []);
  } finally { await r.slutt(); }
});

test('ekte: to oppsett deler kontoen uten å bruke hverandres penger', async () => {
  const r = await rigg({ bors: { saldo: { USDT: 93 } } });
  try {
    const a = await r.nytt('egen-v6-4h', ['BTCUSDT', 'ETHUSDT'], 60);
    const b = await r.nytt('egen-v1-2-4h', ['BTCUSDT'], 33);
    const x = await r.runde();
    assert.strictEqual(x.feil, 0, x.tekst);
    assert.deepStrictEqual(x.advarsler, []);
    assert.ok(a.konto.posisjoner.BTCUSDT && a.konto.posisjoner.ETHUSDT && b.konto.posisjoner.BTCUSDT, x.tekst);
    assert.ok(b.konto.handler[0].verdi <= 33 && a.konto.handler.every(h => h.verdi <= 30));
    // Hvert oppsett har sin egen stopp hos børsen, og summen er det kontoen eier.
    const btc = r.apne().filter(o => o.symbol === 'BTCUSDT');
    assert.strictEqual(btc.length, 2);
    const saldo = await r.bors.saldo();
    assert.ok(Math.abs(saldo.BTC.ledig + saldo.BTC.laast - a.konto.posisjoner.BTCUSDT.antall - b.konto.posisjoner.BTCUSDT.antall) < 1e-9);
    assert.ok(Math.abs(saldo.USDT.ledig - a.konto.saldo.USDT - b.konto.saldo.USDT) < 0.01);
    // Eieren selger noe selv hos Binance: avstemmingen sier fra.
    r.liksom.styr({ saldo: { ETH: 0 } });
    assert.match(E.avstem(r.T, await r.bors.saldo()).advarsler.join(' '), /ETH, men Binance-kontoen har bare/);
    // «Fjern fra oppsettet»: posisjonen tas ut av regnskapet, og advarselen forsvinner.
    await E.glemPosisjon(r.T, a, 'ETHUSDT', r.dep);
    assert.ok(!a.konto.posisjoner.ETHUSDT && a.konto.saldo.ETH === 0);
    assert.deepStrictEqual(E.avstem(r.T, await r.bors.saldo()).advarsler, []);
  } finally { await r.slutt(); }
});

test('ekte: et oppsett kan handle mot USDC (Binance stengte USDT-parene for EØS i 2025)', async () => {
  const r = await rigg({ bors: { saldo: { USDT: 0, USDC: 93 } } });
  try {
    // NEXO finnes ikke mot USDC: det skal ikke velte resten, og oppsettet skal avvises med en forklaring.
    await r.bors.forbered(['BTCUSDC', 'ETHUSDC', 'NEXOUSDC']);
    assert.ok(r.bors.filtre.BTCUSDC && r.bors.filtre.ETHUSDC && !r.bors.filtre.NEXOUSDC && r.bors.ukjent.NEXOUSDC);
    const saldo0 = await r.bors.saldo();
    const info = { filtre: r.bors.filtre, ledig: saldo0.USDC.ledig };
    assert.match(E.vurderOppsett(r.T, r.grunn, { strategi: 'egen-v6-4h', mynter: ['NEXOUSDC'], valuta: 'USDC', belop: 50 }, info).feil.join(' '), /NEXO kan ikke handles mot USDC/);
    assert.match(E.vurderOppsett(r.T, r.grunn, { strategi: 'egen-v6-4h', mynter: ['BTCUSDT'], valuta: 'USDC', belop: 50 }, info).feil.join(' '), /må handles mot/);
    assert.match(E.vurderOppsett(r.T, r.grunn, { strategi: 'egen-v6-4h', mynter: ['BTCUSDC'], valuta: 'USDC', belop: 100 }, info).feil.join(' '), /høyst sette inn 93,00 USDC/);
    assert.deepStrictEqual(E.vurderOppsett(r.T, r.grunn, { strategi: 'egen-v6-4h', mynter: ['BTCUSDC', 'ETHUSDC'], valuta: 'USDC', belop: 93 }, info).feil, []);

    // v6 følger også Bitcoin (selger når Bitcoin faller under trenden): den må få Bitcoin mot USDC, ikke mot USDT.
    const o = await r.nytt('egen-v6-4h', ['BTCUSDC', 'ETHUSDC'], 93);
    assert.strictEqual(o.valuta, 'USDC');
    assert.strictEqual(o.konto.valuta, 'USDC');
    const x = await r.runde();
    assert.strictEqual(x.feil, 0, x.tekst);
    assert.deepStrictEqual(x.advarsler, []);
    assert.ok(o.konto.posisjoner.BTCUSDC && o.konto.posisjoner.ETHUSDC, x.tekst);
    assert.deepStrictEqual(r.apne().map(k => k.symbol).sort(), ['BTCUSDC', 'ETHUSDC']);
    assert.ok(r.liksom.ordre.every(k => k.symbol.endsWith('USDC')), 'ingen ordre skal gå mot USDT');
    const saldo = await r.bors.saldo();
    assert.ok(Math.abs(saldo.USDC.ledig - o.konto.saldo.USDC) < 0.01);
    assert.ok(!saldo.USDT || saldo.USDT.ledig === 0);
    assert.ok(o.konto.saldo.USDT === undefined, 'oppsettet skal ikke føre noe i USDT');
    assert.ok(Math.abs(M.verdi(o.konto, { BTCUSDC: r.bors.pris('BTCUSDC'), ETHUSDC: r.bors.pris('ETHUSDC') }) - 93) < 0.5);
    // Selg alt: pengene kommer tilbake i USDC.
    await E.selgAlt(r.T, o, r.dep);
    const etter = await r.bors.saldo();
    assert.strictEqual(r.apne().length, 0);
    assert.ok(etter.USDC.ledig > 92 && Math.abs(etter.USDC.ledig - o.konto.saldo.USDC) < 0.01);
    assert.deepStrictEqual(E.avstem(r.T, etter).advarsler, []);
    // Ta ut og sett inn: tekstene nevner riktig valuta.
    assert.throws(() => E.endreBelop(o, -500, r.bors.naa()), /USDC som ikke står i mynter/);
  } finally { await r.slutt(); }
});

test('ekte: en konto i EØS får ikke handle mot USDT, og det sies tydelig', async () => {
  const r = await rigg({ bors: { saldo: { USDT: 20, USDC: 73 }, eos: true } });
  try {
    await r.bors.forbered(['BTCUSDT', 'BTCUSDC']);
    await r.bors.saldo();
    // Tillatelsene til kontoen passer ikke med USDT-parene: det gir en advarsel før noe er forsøkt.
    assert.strictEqual(r.bors.tillatt('BTCUSDT'), false);
    assert.strictEqual(r.bors.tillatt('BTCUSDC'), true);
    const info = () => ({ filtre: r.bors.filtre, sperret: r.bors.sperret, tillatt: s => r.bors.tillatt(s) });
    const v = E.vurderOppsett(r.T, r.grunn, { strategi: 'egen-v6-4h', mynter: ['BTCUSDT'], belop: 20 }, info());
    assert.deepStrictEqual(v.feil, []);
    assert.match(v.advarsler.join(' '), /ser ikke ut til å ha lov til å handle mot USDT/);
    assert.deepStrictEqual(E.vurderOppsett(r.T, r.grunn, { strategi: 'egen-v6-4h', mynter: ['BTCUSDC'], belop: 20 }, info()).advarsler.filter(a => /lov til/.test(a)), []);
    // Prøveordren blir avvist av Binance: da er det sikkert, og oppsettet stoppes.
    await assert.rejects(() => r.bors.testOrdre('BTCUSDT', 20), e => E.erSperret(e) && /EØS/.test(E.forklar(e)));
    assert.deepStrictEqual(r.bors.sperret, { USDT: true });
    await r.bors.testOrdre('BTCUSDC', 20);
    assert.match(E.vurderOppsett(r.T, r.grunn, { strategi: 'egen-v6-4h', mynter: ['BTCUSDT'], belop: 20 }, info()).feil.join(' '), /lar ikke kontoen din handle mot USDT.*Velg USDC/);
    // Et oppsett som likevel står mot USDT: kjøpet avvises, forklares, og ingenting bokføres.
    const o = await r.nytt('egen-v6-4h', ['BTCUSDT'], 20);
    const x = await r.runde();
    assert.ok(x.feil >= 1);
    assert.match(x.tekst, /EØS/);
    assert.strictEqual(Object.keys(o.konto.posisjoner).length, 0);
    assert.strictEqual(o.konto.saldo.USDT, 20);
  } finally { await r.slutt(); }
});

test('ekte: ett oppsett mot USDT og ett mot USDC bruker hver sin pott', async () => {
  const r = await rigg({ bors: { saldo: { USDT: 40, USDC: 50 } } });
  try {
    const a = await r.nytt('egen-v6-4h', ['BTCUSDT'], 40);
    const b = await r.nytt('egen-v1-2-4h', ['BTCUSDC', 'ETHUSDC'], 50);
    assert.strictEqual(a.valuta, 'USDT');
    assert.strictEqual(b.valuta, 'USDC');
    // For mye mot USDC selv om det er penger i USDT: de to valutaene regnes hver for seg.
    assert.match(E.vurderOppsett(r.T, r.grunn, { strategi: 'egen-v6-4h', mynter: ['ETHUSDC'], belop: 20 }, { filtre: r.bors.filtre, ledig: 50 }).feil.join(' '), /høyst sette inn 0,00 USDC/);
    const x = await r.runde();
    assert.strictEqual(x.feil, 0, x.tekst);
    assert.deepStrictEqual(x.advarsler, []);
    assert.ok(a.konto.posisjoner.BTCUSDT && b.konto.posisjoner.BTCUSDC && b.konto.posisjoner.ETHUSDC, x.tekst);
    const saldo = await r.bors.saldo();
    assert.ok(Math.abs(saldo.USDT.ledig - a.konto.saldo.USDT) < 0.01 && Math.abs(saldo.USDC.ledig - b.konto.saldo.USDC) < 0.01);
    assert.ok(Math.abs(saldo.BTC.ledig + saldo.BTC.laast - a.konto.posisjoner.BTCUSDT.antall - b.konto.posisjoner.BTCUSDC.antall) < 1e-9);
    const av = E.avstem(r.T, saldo);
    assert.deepStrictEqual(av.advarsler, []);
    assert.ok(av.penger.USDT >= 0 && av.penger.USDC >= 0);
    // Mangler det USDC på kontoen, sier avstemmingen fra om akkurat den valutaen.
    await E.selgAlt(r.T, b, r.dep);
    r.liksom.styr({ saldo: { USDC: 1 } });
    assert.match(E.avstem(r.T, await r.bors.saldo()).advarsler.join(' '), /USDC til gode, men Binance-kontoen har bare 1,00 USDC/);
  } finally { await r.slutt(); }
});

test('ekte: gebyr som Binance trekker i BNB, føres som kostnad i oppsettet', async () => {
  const r = await rigg({ bors: { saldo: { USDC: 93, BNB: 0.05 }, bnbGebyr: true } });
  try {
    const o = await r.nytt('egen-v6-4h', ['BTCUSDC'], 60);
    const x = await r.runde();
    assert.strictEqual(x.feil, 0, x.tekst);
    const kjop = o.konto.handler[0], pos = o.konto.posisjoner.BTCUSDC;
    assert.ok(r.liksom.handler[0].commissionAsset === 'BNB');
    assert.ok(kjop.gebyr > 0.03 && kjop.gebyr < 0.06, 'gebyret i dollar: ' + kjop.gebyr);
    assert.ok(Math.abs(pos.antall - kjop.antall) < 1e-12, 'hele kjøpet ligger i posisjonen når gebyret er tatt i BNB');
    assert.ok(!o.konto.saldo.BNB, 'oppsettet skal ikke få en negativ BNB-saldo');
    assert.ok(Math.abs(o.konto.saldo.USDC - (60 - kjop.verdi - kjop.gebyr)) < 1e-6, 'gebyret er trukket fra oppsettets penger');
    assert.deepStrictEqual(x.advarsler, []);
    const solgt = await E.selgAlt(r.T, o, r.dep);
    assert.strictEqual(solgt.length, 1);
    assert.ok(Math.abs(o.konto.gebyrTotalt - kjop.gebyr - solgt[0].gebyr) < 1e-9);
    assert.deepStrictEqual(E.avstem(r.T, await r.bors.saldo()).advarsler, []);
  } finally { await r.slutt(); }
});

// ---------- Feilene den uavhengige gjennomgangen fant (17. desember 2026): hver av dem kunne kostet ekte penger ----------

// En WebSocket som «mister» neste melding med en bestemt metode: kallet når aldri fram til børsen.
function mistende() {
  const mist = { metode: null };
  class WS extends WebSocket {
    send(d) {
      try { const m = JSON.parse(d); if (mist.metode && m.method === mist.metode) { mist.metode = null; return; } } catch (e) { /* ikke JSON */ }
      super.send(d);
    }
  }
  return { WS, mist };
}
const UKJENT = { status: 504, error: { code: -1007, msg: 'Timeout waiting for response from backend server. Send status unknown; execution status unknown.' } };

test('ekte: en stopp uten svar finnes igjen på vår egen id, og legges ikke inn to ganger', async () => {
  // Kontoen har også 0,01 BTC som eieren selv eier, utenfor oppsettet: en stopp til ville solgt dem.
  const r = await rigg({ bors: { saldo: { USDT: 93, BTC: 0.01 } } });
  try {
    const o = await r.nytt('egen-v6-4h', ['BTCUSDT'], 50);
    assert.match(o.merke, /^[a-z0-9]{1,5}$/);
    // Børsen legger inn stoppen, men svaret kommer aldri fram.
    r.liksom.styr({ feil: { metode: 'order.place', type: 'taus', antall: 1, hvis: p => p.type === 'STOP_LOSS' } });
    const r1 = await r.runde();
    assert.strictEqual(r1.feil, 1, r1.tekst);
    const pos = o.konto.posisjoner.BTCUSDT;
    assert.ok(pos && !pos.beskyttelse && pos.beskytter && pos.beskytter.cid.startsWith(`sk-${o.merke}-BTC-b`), 'det som ble sendt, er lagret med vår id');
    assert.strictEqual(r.apne().length, 1, 'stoppen står hos børsen');
    assert.strictEqual(r.apne()[0].clientOrderId, pos.beskytter.cid);
    // Neste runde finner den igjen i stedet for å legge inn en til.
    const r2 = await r.runde();
    assert.strictEqual(r2.feil, 0, r2.tekst);
    assert.match(r2.tekst, /står hos Binance/);
    assert.ok(!pos.beskytter && pos.beskyttelse && pos.beskyttelse.id === r.apne()[0].orderId);
    assert.strictEqual(r.apne().length, 1, 'fortsatt bare én stopp');
    assert.deepStrictEqual(r2.advarsler, []);
    // Kursen faller under stoppen: bare oppsettets mynter selges, eierens egne står urørt.
    const eid = pos.antall;
    r.liksom.styr({ punkt: { BTCUSDT: pos.stopp * 0.98 } });
    r.liksom.styr({ fram: 60000 });
    const r3 = await r.runde();
    assert.strictEqual(r3.feil, 0, r3.tekst);
    assert.ok(!o.konto.posisjoner.BTCUSDT);
    const solgt = r.liksom.handler.filter(h => !h.isBuyer).reduce((sum, h) => sum + +h.qty, 0);
    assert.ok(Math.abs(solgt - Math.floor(eid * 1e5) / 1e5) < 1e-9, `solgt ${solgt}, oppsettet eide ${eid}`);
    assert.ok((await r.bors.saldo()).BTC.ledig >= 0.01, 'eierens egne 0,01 BTC er ikke solgt');
  } finally { await r.slutt(); }
});

test('ekte: en stopp som aldri kom fram, legges inn på nytt (og bare én gang)', async () => {
  const { WS, mist } = mistende();
  const r = await rigg({ WebSocket: WS, tidsavbrudd: 500 });
  try {
    const o = await r.nytt('egen-v6-4h', ['BTCUSDT'], 50);
    // Kjøpet går gjennom (order.place nr. 1), stoppen (order.place nr. 2) forsvinner på veien.
    const send = WS.prototype.send;
    let nr = 0;
    WS.prototype.send = function (d) { if (/"method":"order.place"/.test(d) && ++nr === 2) return; send.call(this, d); };
    const r1 = await r.runde();
    WS.prototype.send = send;
    assert.strictEqual(r1.feil, 1, r1.tekst);
    const pos = o.konto.posisjoner.BTCUSDT;
    assert.ok(pos && pos.beskytter && !pos.beskyttelse);
    assert.strictEqual(r.apne().length, 0);
    // Rett etterpå er det for tidlig å si at den aldri kom fram: ingenting sendes.
    const r2 = await r.runde();
    assert.strictEqual(r.apne().length, 0, r2.tekst);
    assert.ok(pos.beskytter);
    // Etter et halvt minutt er det avklart: stoppen legges inn.
    r.liksom.styr({ fram: 30000 });
    const r3 = await r.runde();
    assert.strictEqual(r3.feil, 0, r3.tekst);
    assert.ok(!pos.beskytter && pos.beskyttelse);
    assert.strictEqual(r.apne().length, 1);
    assert.strictEqual(mist.metode, null);
  } finally { await r.slutt(); }
});

test('ekte: en OCO uten svar finnes igjen selv om Binance svarer med en kode vi ikke kjenner', async () => {
  // Dokumentasjonen sier ikke hvilken kode en ukjent ordreliste gir. Uansett kode avgjør listen over åpne ordre.
  const RAR = { status: 400, error: { code: -2099, msg: 'Something we have never seen.' } };
  const r = await rigg({ overstyr: { 'egen-v6-4h': { malAtr: 2 } } });
  try {
    const o = await r.nytt('egen-v6-4h', ['ETHUSDT'], 50);
    r.liksom.styr({ feil: { metode: 'orderList.place.oco', type: 'taus', antall: 1 } });
    const r1 = await r.runde();
    assert.strictEqual(r1.feil, 1, r1.tekst);
    const pos = o.konto.posisjoner.ETHUSDT;
    assert.ok(pos && pos.beskytter && pos.beskytter.type === 'oco' && !pos.beskyttelse);
    assert.strictEqual(r.apne().length, 2, 'begge beina står hos børsen');
    r.liksom.styr({ feil: { metode: 'orderList.status', type: 'svar', antall: 9, svar: RAR, hvis: p => p.origClientOrderId != null } });
    const r2 = await r.runde();
    assert.strictEqual(r2.feil, 0, r2.tekst);
    assert.ok(!pos.beskytter && pos.beskyttelse && pos.beskyttelse.type === 'oco' && pos.beskyttelse.ordre.length === 2);
    assert.strictEqual(r.apne().length, 2, 'ingen ny OCO');
    // Og en som aldri kom fram, legges inn på nytt når den heller ikke står blant de åpne.
    await r.bors.avbryt('ETHUSDT', pos);
    assert.strictEqual(r.apne().length, 0);
    pos.beskytter = Object.assign({ cid: 'sk-finnes-ikke', tid: r.liksom.naa() - 60000 }, r.bors.beskyttMaal('ETHUSDT', pos));
    const r3 = await r.runde();
    assert.strictEqual(r3.feil, 0, r3.tekst);
    assert.ok(!pos.beskytter && pos.beskyttelse && pos.beskyttelse.cid !== 'sk-finnes-ikke');
    assert.strictEqual(r.apne().length, 2);
    // «Vet ikke» (504) er ikke et nei: da ventes det, og ingenting sendes.
    await r.bors.avbryt('ETHUSDT', pos);
    pos.beskytter = Object.assign({ cid: 'sk-vet-ikke', tid: r.liksom.naa() - 60000 }, r.bors.beskyttMaal('ETHUSDT', pos));
    r.liksom.styr({ feil: null });
    r.liksom.styr({ feil: { metode: 'orderList.status', type: 'svar', antall: 1, svar: UKJENT } });
    const r4 = await r.runde();
    assert.strictEqual(r4.feil, 1, r4.tekst);
    assert.ok(pos.beskytter && !pos.beskyttelse);
    assert.strictEqual(r.apne().length, 0);
  } finally { await r.slutt(); }
});

test('ekte: «ukjent utfall» fra Binance (504, -1007) regnes ikke som avvist', async () => {
  const r = await rigg({ bors: { saldo: { USDT: 200 } } });
  try {
    const o = await r.nytt('egen-v6-4h', ['BTCUSDT'], 50);
    // Børsen utfører kjøpet, men svarer at den ikke vet om det gikk.
    r.liksom.styr({ feil: { metode: 'order.place', type: 'svar', utfor: true, antall: 1, svar: UKJENT } });
    const r1 = await r.runde();
    assert.strictEqual(r1.feil, 1);
    assert.match(r1.tekst, /Sjekker neste runde/);
    assert.ok(o.venter.BTCUSDT && o.venter.BTCUSDT.type === 'kjop', 'kjøpet står som uavklart');
    const r2 = await r.runde();
    assert.strictEqual(r2.feil, 0, r2.tekst);
    assert.ok(o.konto.posisjoner.BTCUSDT && !o.venter.BTCUSDT);
    assert.strictEqual(r.apne().length, 1, 'stoppen er lagt inn');
    // Neste lys: ikke noe nytt kjøp oppå det første.
    r.liksom.styr({ etterLys: ['4h', 1] });
    const r3 = await r.runde();
    assert.strictEqual(r3.feil, 0, r3.tekst);
    assert.strictEqual(r.liksom.ordre.filter(x => x.type === 'MARKET' && x.side === 'BUY').length, 1, 'bare ett kjøp');
    assert.deepStrictEqual(r3.advarsler, []);
    // Og en vanlig avvisning (400) er fortsatt en avvisning.
    const e = await r.bors.kall('order.status', { symbol: 'BTCUSDT', orderId: 999999 }, true).catch(x => x);
    assert.ok(e.kode === -2013 && !e.ukjent);
  } finally { await r.slutt(); }
});

test('ekte: «Selg nå» mens et salg venter på avklaring, selger ikke to ganger', async () => {
  for (const egne of [0.01, 0]) {
    const r = await rigg({ bors: { saldo: Object.assign({ USDT: 93 }, egne ? { BTC: egne } : {}) }, overstyr: { 'egen-v6-4h': { maksTimer: 3 } } });
    try {
      const o = await r.nytt('egen-v6-4h', ['BTCUSDT'], 50);
      await r.runde();
      assert.ok(o.konto.posisjoner.BTCUSDT);
      // Neste lys: tidsgrensen selger. Salget utføres hos børsen, men svaret kommer aldri fram.
      r.liksom.styr({ etterLys: ['4h', 1] });
      r.liksom.styr({ feil: { metode: 'order.place', type: 'taus', antall: 1, hvis: p => p.type === 'MARKET' && p.side === 'SELL' } });
      const r2 = await r.runde();
      assert.strictEqual(r2.feil, 1, r2.tekst);
      assert.ok(o.venter.BTCUSDT && o.venter.BTCUSDT.type === 'selg' && o.konto.posisjoner.BTCUSDT, 'salget står som uavklart');
      // Brukeren ser posisjonen stå der og trykker «Selg nå».
      const ut = await E.selgAlt(r.T, o, r.dep, 'BTCUSDT');
      assert.strictEqual(ut.length, 1);
      assert.match(ut[0].grunn, /Tidsgrense/, 'det første salget bokføres, med sin egen grunn');
      assert.ok(!o.venter.BTCUSDT && !o.konto.posisjoner.BTCUSDT);
      assert.strictEqual(r.liksom.ordre.filter(x => x.type === 'MARKET' && x.side === 'SELL').length, 1, 'bare ett salg hos børsen');
      const s = await r.bors.saldo();
      assert.ok(Math.abs(((s.BTC || {}).ledig || 0) - egne) < 2e-5, 'eierens egne mynter er urørt');
      assert.ok(Math.abs(o.konto.saldo.USDT - s.USDT.ledig + 43) < 0.01, 'regnskapet stemmer med børsen');
      // Det som er solgt for hånd, kjøpes ikke tilbake på det samme lyset, selv om signalet fortsatt står der.
      const r3 = await r.runde();
      assert.strictEqual(r3.feil, 0, r3.tekst);
      assert.ok(!o.konto.posisjoner.BTCUSDT, r3.tekst);
      assert.strictEqual(r.liksom.ordre.filter(x => x.type === 'MARKET' && x.side === 'BUY').length, 1);
    } finally { await r.slutt(); }
  }
});

test('ekte: gebyr i flere valutaer i samme ordre føres hver for seg', async () => {
  const b = new E.EkteBors({ nokkel: 'x', hemmelig: 'y', forbindelse: { send: async () => ({ status: 200, result: { price: '600' } }) } });
  b.bok = { BNBUSDC: { bud: 600, tilbud: 600 } };
  const ordre = fills => ({ orderId: 1, side: 'BUY', executedQty: '0.00100000', cummulativeQuoteQty: '60.00000000', fills });
  const A = { price: '60000', qty: '0.0005', commission: '0.00003750', commissionAsset: 'BNB' };       // 0,0225 USD i BNB
  const B = { price: '60000', qty: '0.0005', commission: '0.00000050', commissionAsset: 'BTC' };       // 0,03 USD i BTC
  for (const fills of [[A, B], [B, A]]) {
    const x = await b.fyllFra('BTCUSDC', ordre(fills));
    assert.strictEqual(x.gebyrValuta, 'base');
    assert.ok(Math.abs(x.gebyr - 0.0000005) < 1e-12, 'gebyret i mynten er bare det som ble trukket i mynten');
    assert.ok(Math.abs(x.gebyrUsd - 0.03) < 1e-9 && Math.abs(x.ekstra - 0.0225) < 1e-9);
  }
  // Bokført: mynten minus gebyret i mynten, og begge gebyrene som kostnad.
  const T = E.nyTilstand('live');
  const o = E.nyttOppsett(T, GRUNN, { strategi: 'egen-v6-4h', mynter: ['BTCUSDC'], valuta: 'USDC', belop: 100 }, 1e12);
  const bare = await b.fyllFra('BTCUSDC', ordre([A]));
  assert.deepStrictEqual([bare.gebyrValuta, bare.ekstra], ['USDT', 0]);
  assert.ok(Math.abs(bare.gebyr - 0.0225) < 1e-9);
  // Uten handlene er gebyret ukjent: det prøves igjen i stedet for å bokføre feil antall.
  await assert.rejects(() => b.fyllFra('BTCUSDC', ordre(undefined), []), e => e.ukjent === true);
  assert.strictEqual(await b.fyllFra('BTCUSDC', { orderId: 2, side: 'BUY', executedQty: '0', cummulativeQuoteQty: '0' }, []), null);
  assert.ok(o.merke);
});

test('ekte: BNB tar slutt midt i et kjøp: stoppen dekker det som faktisk er på kontoen', async () => {
  const r = await rigg({ bors: { saldo: { USDT: 93, BNB: 1 }, bnbGebyr: true } });
  try {
    const o = await r.nytt('egen-v6-4h', ['BTCUSDT'], 50);
    // Kjøpet kommer i to biter: den første med gebyr i BNB, den andre med gebyr i mynten (BNB tok slutt).
    const ekte = r.liksom.nyOrdre.bind(r.liksom);
    r.liksom.nyOrdre = (p, test, liste) => {
      const svar = ekte(p, test, liste);
      if (!test && p.type === 'MARKET' && p.side === 'BUY' && svar.fills) {
        const f = svar.fills[0], halv = (+f.qty / 2).toFixed(8), iMynt = (+halv * 0.001).toFixed(8);
        svar.fills = [{ price: f.price, qty: halv, commission: (+f.commission / 2).toFixed(8), commissionAsset: 'BNB', tradeId: 1 }, { price: f.price, qty: halv, commission: iMynt, commissionAsset: 'BTC', tradeId: 2 }];
        r.liksom.saldo.BTC.ledig -= +iMynt;                    // børsen trakk gebyret i mynten
      }
      return svar;
    };
    const r1 = await r.runde();
    assert.strictEqual(r1.feil, 0, r1.tekst);
    const pos = o.konto.posisjoner.BTCUSDT, s = await r.bors.saldo();
    assert.ok(pos.beskyttelse, 'stoppen ble lagt inn');
    assert.ok(pos.antall <= s.BTC.ledig + s.BTC.laast + 1e-12, `oppsettet eier ${pos.antall}, kontoen har ${s.BTC.ledig + s.BTC.laast}`);
    assert.ok(pos.kostnad > pos.antall * pos.inngang, 'gebyret i BNB er med i kostnaden');
    assert.deepStrictEqual(r1.advarsler, []);
  } finally { await r.slutt(); }
});

test('ekte: stoppen legges inn og fylte stopp bokføres selv om kursene ikke kan hentes', async () => {
  const r = await rigg();
  try {
    const o = await r.nytt('egen-v6-4h', ['BTCUSDT'], 50);
    // Kjøpet utføres, men svaret uteblir.
    r.liksom.styr({ feil: { metode: 'order.place', type: 'taus', antall: 1 } });
    await r.runde();
    assert.ok(o.venter.BTCUSDT);
    // Fra nå svarer kurstjenesten med feil, mens Binance sitt handels-API virker.
    const ekte = r.dep.hentLys;
    r.dep.hentLys = async () => { throw new Error('Fikk ikke hentet kurser (HTTP 503).'); };
    const r2 = await r.runde();
    assert.strictEqual(r2.feil, 1);
    assert.match(r2.tekst, /Fikk ikke hentet kurser/);
    const pos = o.konto.posisjoner.BTCUSDT;
    assert.ok(pos && pos.beskyttelse, 'kjøpet er bokført og stoppen lagt inn, uten kurser');
    assert.strictEqual(r.apne().length, 1);
    // Stoppen slår inn mens kurstjenesten fortsatt er nede: salget bokføres likevel.
    r.liksom.styr({ punkt: { BTCUSDT: pos.stopp * 0.98 } });
    r.liksom.styr({ fram: 60000 });
    const r3 = await r.runde();
    assert.match(r3.tekst, /Solgte/);
    assert.ok(!o.konto.posisjoner.BTCUSDT);
    r.dep.hentLys = ekte;
  } finally { await r.slutt(); }
});

test('ekte: en flytting av stoppen som ikke gikk gjennom, prøves igjen neste runde', async () => {
  const { WS, mist } = mistende();
  const r = await rigg({ WebSocket: WS, tidsavbrudd: 500, overstyr: { 'egen-v6-4h': { trailStartR: 1, trailAtr: 2 } } });
  try {
    const o = await r.nytt('egen-v6-4h', ['BTCUSDT'], 50);
    await r.runde();
    let provd = false;
    for (let i = 0; i < 8 && !provd; i++) {
      r.liksom.styr({ etterLys: ['4h', 1] });
      const for0 = o.konto.posisjoner.BTCUSDT.stopp;
      if (i >= 2) mist.metode = 'order.cancel';
      const x = await r.runde();
      const pos = o.konto.posisjoner.BTCUSDT;
      if (mist.metode) { mist.metode = null; continue; }      // stoppen ble ikke flyttet på dette lyset
      if (i < 2) continue;
      // Avbrytingen kom aldri fram: regnskapet har det nye nivået, børsen det gamle.
      provd = true;
      assert.strictEqual(x.feil, 1, x.tekst);
      assert.ok(pos.stopp > for0);
      assert.ok(Math.abs(r.apne()[0].stopPrice - for0) < 0.011, 'børsen står på det gamle nivået');
      // Neste runde (samme lys): forskjellen oppdages, og stoppen flyttes.
      const y = await r.runde();
      assert.strictEqual(y.feil, 0, y.tekst);
      assert.match(y.tekst, /Flyttet stoppen/);
      assert.strictEqual(r.apne().length, 1);
      assert.ok(Math.abs(r.apne()[0].stopPrice - pos.stopp) < 0.011, 'børsen står på det nye nivået');
      // Og når nivåene er like, gjøres ingenting mer.
      const kall = r.antallKall('order.cancel');
      await r.runde();
      assert.strictEqual(r.antallKall('order.cancel'), kall);
    }
    assert.ok(provd, 'testen kom aldri til en flytting');
  } finally { await r.slutt(); }
});

test('ekte: kursmålet i en OCO fylles delvis: resten får ny stopp, og det solgte bokføres', async () => {
  const r = await rigg({ overstyr: { 'egen-v6-4h': { malAtr: 2 } } });
  try {
    const o = await r.nytt('egen-v6-4h', ['ETHUSDT'], 50);
    await r.runde();
    const pos = o.konto.posisjoner.ETHUSDT, hele = pos.antall, forste = pos.beskyttelse.id;
    // 40 % av kursmålet fylles. Binance avbryter da stoppen, og resten står uten.
    r.liksom.styr({ delvis: { symbol: 'ETHUSDT', andel: 0.4 } });
    assert.deepStrictEqual(r.apne().map(a => a.type), [], 'ingen ordre med status NEW: stoppen er borte');
    const r2 = await r.runde();
    assert.strictEqual(r2.feil, 0, r2.tekst);
    assert.match(r2.tekst, /Solgte .* \(Kursmål nådd\)/);
    assert.match(r2.tekst, /delvis fylt/);
    const igjen = o.konto.posisjoner.ETHUSDT;
    assert.ok(igjen && igjen.antall < hele * 0.65 && igjen.antall > hele * 0.55, `igjen ${igjen && igjen.antall} av ${hele}`);
    assert.ok(igjen.beskyttelse && igjen.beskyttelse.id !== forste && igjen.beskyttelse.type === 'oco');
    assert.deepStrictEqual(r.apne().map(a => a.type).sort(), ['LIMIT_MAKER', 'STOP_LOSS'], 'resten har stopp og kursmål igjen');
    const s = await r.bors.saldo();
    assert.ok(Math.abs(s.ETH.laast - igjen.beskyttelse.antall) < 1e-9, 'det som er låst hos børsen, er det stoppen dekker');
    assert.ok(Math.abs(o.konto.saldo.USDT - s.USDT.ledig + 43) < 0.01, 'regnskapet stemmer med børsen');
    assert.deepStrictEqual(r2.advarsler, []);
  } finally { await r.slutt(); }
});

test('ekte: kan ikke siden lagre, sendes ingen nye kjøp (men stoppene passes)', async () => {
  const r = await rigg({ bors: { saldo: { USDT: 200 } } });
  try {
    const o = await r.nytt('egen-v6-4h', ['BTCUSDT'], 50);
    const full = () => { throw new Error('Kunne ikke lagre i nettleseren.'); };
    const r1 = await r.runde({ lagre: full });
    assert.strictEqual(r1.lagring, 'Kunne ikke lagre i nettleseren.');
    assert.strictEqual(r1.feil, 1, r1.tekst);
    assert.strictEqual(r.liksom.ordre.length, 0, 'ingen ordre er sendt');
    assert.ok(!o.venter.BTCUSDT && !o.konto.posisjoner.BTCUSDT);
    // Når lagringen virker igjen, går alt som vanlig (samme lys, så kjøpet er alt forsøkt: neste lys).
    r.liksom.styr({ etterLys: ['4h', 1] });
    const r2 = await r.runde();
    assert.strictEqual(r2.lagring, null);
    const pos = o.konto.posisjoner.BTCUSDT;
    assert.ok(pos && pos.beskyttelse, r2.tekst);
    // Svikter lagringen mens en posisjon er åpen, bokføres en fylt stopp likevel.
    r.liksom.styr({ punkt: { BTCUSDT: pos.stopp * 0.98 } });
    r.liksom.styr({ fram: 60000 });
    const r3 = await r.runde({ lagre: full });
    assert.match(r3.tekst, /Solgte/);
    assert.ok(!o.konto.posisjoner.BTCUSDT && r3.lagring);
  } finally { await r.slutt(); }
});

test('ekte: Binance ber oss vente (429): ingen kall før tiden er ute', async () => {
  const r = await rigg();
  try {
    await r.bors.forbered(['BTCUSDT']);
    const til = r.bors.naa() + 40000;
    r.liksom.styr({ feil: { metode: 'account.status', type: 'svar', antall: 1, svar: { status: 429, error: { code: -1003, msg: 'Too much request weight used.', data: { serverTime: r.bors.naa(), retryAfter: til } } } } });
    const e = await r.bors.saldo().catch(x => x);
    assert.strictEqual(e.status, 429);
    assert.ok(Math.abs(e.ventTil - (til - r.bors.avvik)) < 5 && r.bors.ventTil === e.ventTil);
    assert.match(E.forklar(e), /For mange kall .* til kl\. \d\d:\d\d:\d\d/);
    // Neste kall sendes ikke engang.
    const for0 = r.liksom.kall.length;
    const e2 = await r.bors.saldo().catch(x => x);
    assert.strictEqual(e2.status, 429);
    assert.strictEqual(r.liksom.kall.length, for0, 'ingenting ble sendt til børsen');
    r.bors.ventTil = Date.now() - 1;
    assert.ok((await r.bors.saldo()).USDT);
  } finally { await r.slutt(); }
});

test('ekte: mer låst hos Binance enn stoppene dekker, gir advarsel', async () => {
  const r = await rigg();
  try {
    const o = await r.nytt('egen-v6-4h', ['BTCUSDT'], 50);
    await r.runde();
    const pos = o.konto.posisjoner.BTCUSDT;
    assert.deepStrictEqual(E.avstem(r.T, await r.bors.saldo()).advarsler, []);
    const s = await r.bors.saldo();
    s.BTC.laast += pos.antall;                                  // som om en stopp til sto hos Binance
    assert.match(E.avstem(r.T, s).advarsler.join(' '), /låst i ordre hos Binance, men oppsettene har bare stopp for/);
  } finally { await r.slutt(); }
});

test('ekte: en posisjon tas ikke ut av oppsettet hvis stoppen ikke lar seg avbryte', async () => {
  const r = await rigg();
  try {
    const o = await r.nytt('egen-v6-4h', ['BTCUSDT'], 50);
    await r.runde();
    r.liksom.styr({ feil: { metode: 'order.cancel', type: 'avvis', antall: 1, kode: -1003, msg: 'Way too many requests.' } });
    await assert.rejects(() => E.glemPosisjon(r.T, o, 'BTCUSDT', r.dep));
    assert.ok(o.konto.posisjoner.BTCUSDT && r.apne().length === 1, 'posisjonen og stoppen står');
    await E.glemPosisjon(r.T, o, 'BTCUSDT', r.dep);
    assert.ok(!o.konto.posisjoner.BTCUSDT && r.apne().length === 0);
  } finally { await r.slutt(); }
});

// ---------- Andre gjennomgang (17. desember 2026) ----------

test('ekte: lar ikke Binance oss avbryte stoppen, er den fortsatt vår (og ingenting selges ved siden av)', async () => {
  const r = await rigg({ bors: { saldo: { USDT: 93, BTC: 0.01 } }, overstyr: { 'egen-v6-4h': { maksTimer: 3 } } });
  try {
    const o = await r.nytt('egen-v6-4h', ['BTCUSDT'], 50);
    await r.runde();
    const id = o.konto.posisjoner.BTCUSDT.beskyttelse.id;
    r.liksom.styr({ etterLys: ['4h', 1] });                 // tidsgrensen vil selge
    // -2011 betyr ikke alltid at ordren er borte: Binance bruker den også for «Market is closed».
    r.liksom.styr({ feil: { metode: 'order.cancel', type: 'avvis', antall: 1, kode: -2011, msg: 'Market is closed.' } });
    const x = await r.runde();
    assert.strictEqual(x.feil, 1, x.tekst);
    assert.match(x.tekst, /lot oss ikke avbryte/);
    const pos = o.konto.posisjoner.BTCUSDT;
    assert.ok(pos && pos.beskyttelse && pos.beskyttelse.id === id, 'stoppen er fortsatt kjent');
    assert.strictEqual(r.liksom.handler.filter(h => !h.isBuyer).length, 0, 'ingenting er solgt');
    assert.deepStrictEqual(r.apne().map(a => a.orderId), [id]);
    // Neste runde går avbrytingen gjennom, og salget gjøres én gang.
    const y = await r.runde();
    assert.strictEqual(y.feil, 0, y.tekst);
    assert.match(y.tekst, /Solgte .* \(Tidsgrense/);
    assert.strictEqual(r.liksom.ordre.filter(q => q.type === 'MARKET' && q.side === 'SELL').length, 1);
    assert.ok((await r.bors.saldo()).BTC.ledig >= 0.01, 'eierens egne 0,01 BTC står urørt');
  } finally { await r.slutt(); }
});

test('ekte: en stopp Binance ikke tar imot, hindrer ikke strategiens eget salg, og mynten kjøpes ikke på nytt', async () => {
  const r = await rigg({ overstyr: { 'egen-v6-4h': { maksTimer: 3 } } });
  try {
    const o = await r.nytt('egen-v6-4h', ['BTCUSDT'], 50);
    r.liksom.styr({ feil: { metode: 'order.place', type: 'avvis', antall: 99, kode: -1013, msg: 'Filter failure: MAX_NUM_ALGO_ORDERS', hvis: p => p.type === 'STOP_LOSS' } });
    const r1 = await r.runde();
    assert.strictEqual(r1.feil, 1, r1.tekst);
    assert.ok(o.konto.posisjoner.BTCUSDT && !o.konto.posisjoner.BTCUSDT.beskyttelse);
    assert.ok(r1.advarsler.some(a => /har ingen stopp hos Binance/.test(a)), 'advarselen sier at stoppen mangler: ' + r1.advarsler.join(' | '));
    // Neste lys: stoppen avvises igjen, men tidsgrensen selger likevel.
    r.liksom.styr({ etterLys: ['4h', 1] });
    const r2 = await r.runde();
    assert.match(r2.tekst, /Solgte .* \(Tidsgrense \(3 t\)\)/);
    assert.ok(!o.konto.posisjoner.BTCUSDT);
    assert.deepStrictEqual(r2.advarsler, []);
    // Signalet står fortsatt, men mynten kjøpes ikke igjen så lenge stoppen ikke lar seg legge inn.
    r.liksom.styr({ etterLys: ['4h', 1] });
    const r3 = await r.runde();
    assert.match(r3.tekst, /tok ikke imot stoppen/);
    assert.strictEqual(r.liksom.ordre.filter(x => x.type === 'MARKET' && x.side === 'BUY').length, 1, 'bare det første kjøpet');
  } finally { await r.slutt(); }
});

test('ekte: står det alt en stopp med vår id hos Binance, tas den i bruk, og en som ikke passer, avbrytes', async () => {
  const r = await rigg({ bors: { saldo: { USDT: 93, BTC: 0.01 } }, overstyr: { 'egen-v6-4h': { trailStartR: 1, trailAtr: 2, maksTimer: 600 } } });
  try {
    const o = await r.nytt('egen-v6-4h', ['BTCUSDT'], 50);
    await r.runde();
    const pos = o.konto.posisjoner.BTCUSDT;
    const gammel = JSON.parse(JSON.stringify(pos.beskyttelse));
    for (let i = 0; i < 8 && r.apne()[0].orderId === gammel.id; i++) { r.liksom.styr({ etterLys: ['4h', 1] }); await r.runde(); }
    const riktig = r.apne()[0].orderId;
    assert.notStrictEqual(riktig, gammel.id, 'stoppen er flyttet (ny ordre hos børsen)');
    // Oppsettet «glemmer» flyttingen, som etter en lagring som sviktet: det husker bare den gamle, avbrutte stoppen.
    pos.beskyttelse = gammel;
    const y = await r.runde();
    assert.strictEqual(y.feil, 0, y.tekst);
    assert.match(y.tekst, /Fant stoppen igjen hos Binance/);
    assert.strictEqual(r.apne().length, 1, 'bare én stopp');
    assert.strictEqual(pos.beskyttelse.id, riktig);
    // En stopp til med vår id, men en annen mengde: den avbrytes, og den riktige beholdes.
    await r.bors.kall('order.place', { symbol: 'BTCUSDT', side: 'SELL', type: 'STOP_LOSS', quantity: '0.00500', stopPrice: E.tallTekst(pos.stopp * 0.9, 0.01), newClientOrderId: `sk-${o.merke}-BTC-b000000000zz` }, true);
    assert.strictEqual(r.apne().length, 2);
    assert.ok(y.advarsler.length === 0 && (await r.runde()).advarsler.some(a => /låst i ordre hos Binance/.test(a)), 'advarsel om mer låst enn stoppene dekker');
    pos.beskyttelse = null;
    const z = await r.runde();
    assert.strictEqual(z.feil, 0, z.tekst);
    assert.match(z.tekst, /Avbrøt en stopp hos Binance \(0,005 BTC\)/);
    assert.deepStrictEqual(r.apne().map(a => a.orderId), [riktig]);
    assert.strictEqual(pos.beskyttelse.id, riktig);
    assert.deepStrictEqual(z.advarsler, []);
  } finally { await r.slutt(); }
});

test('ekte: en gammel forbindelse som stenges sent, avviser ikke kall på den nye', async () => {
  const alle = [];
  class WS {
    constructor() { this.readyState = 0; this.sendt = []; alle.push(this); setTimeout(() => { this.readyState = 1; this.onopen && this.onopen(); }, 0); }
    send(d) { this.sendt.push(JSON.parse(d)); }
    close() { this.readyState = 3; }                        // «close» kommer ikke før testen sier det
  }
  const f = new E.Forbindelse('ws://liksom', { WebSocket: WS, tidsavbrudd: 60 });
  await assert.rejects(() => f.send('ping'), /svarte ikke i tide/);     // den første forbindelsen er død
  const lofte = f.send('time');                                         // åpner en ny
  await new Promise(ok => setTimeout(ok, 20));
  assert.strictEqual(alle.length, 2);
  alle[0].onclose();                                                    // den gamle stenges først nå
  alle[1].onmessage({ data: JSON.stringify({ id: alle[1].sendt[0].id, status: 200, result: { serverTime: 1 } }) });
  assert.deepStrictEqual((await lofte).result, { serverTime: 1 });
});

test('ekte: «Fjern uten å selge» bokfører en stopp som alt er fylt hos Binance', async () => {
  const r = await rigg();
  try {
    const o = await r.nytt('egen-v6-4h', ['BTCUSDT'], 50);
    await r.runde();
    const pos = o.konto.posisjoner.BTCUSDT;
    r.liksom.styr({ punkt: { BTCUSDT: pos.stopp * 0.98 } });
    r.liksom.styr({ fram: 60000 });                         // stoppen slår inn mens siden er «lukket»
    await E.glemPosisjon(r.T, o, 'BTCUSDT', r.dep);
    assert.ok(!o.konto.posisjoner.BTCUSDT);
    assert.strictEqual(o.konto.handler.filter(h => h.side === 'selg').length, 1, 'salget er bokført');
    assert.match(r.T.logg[0].tekst, /Stoppen var alt fylt hos Binance/);
    assert.ok(Math.abs(o.konto.saldo.USDT - ((await r.bors.saldo()).USDT.ledig - 43)) < 0.01, 'regnskapet stemmer med kontoen');
  } finally { await r.slutt(); }
});

test('ekte: et oppsett som er eldre enn det som er gjort hos Binance, merkes og handler ikke mer', async () => {
  const r = await rigg({ overstyr: { 'egen-v6-4h': { maksTimer: 3 } } });
  try {
    await r.nytt('egen-v6-4h', ['BTCUSDT'], 50);
    const kopi = JSON.stringify(r.T);                       // sikkerhetskopi før noe er handlet
    await r.runde();
    assert.deepStrictEqual(await E.merkForeldet(r.T, r.bors), [], 'tilstanden som har vært med hele veien, er ikke foreldet');
    // Kopien hentes inn igjen: den vet ikke om kjøpet og stoppen, og ville ellers kjøpt en gang til.
    const T2 = JSON.parse(kopi);
    assert.strictEqual((await E.merkForeldet(T2, r.bors)).length, 1);
    assert.ok(T2.oppsett[0].foreldet && T2.oppsett[0].foreldet.sym === 'BTCUSDT');
    const sendt = r.liksom.ordre.length;
    const x = await E.runde(T2, r.dep);
    assert.strictEqual(x.forsok, 0);
    assert.strictEqual(r.liksom.ordre.length, sendt, 'ingen ordre sendes fra et foreldet oppsett');
    assert.ok(E.avstem(T2, await r.bors.saldo()).advarsler.some(a => /stemmer ikke med Binance/.test(a)));
    await assert.rejects(() => E.selgAlt(T2, T2.oppsett[0], r.dep), /stemmer ikke med Binance/);
  } finally { await r.slutt(); }
  // Et kjøp som ble sendt uten at svaret kom fram, er IKKE foreldet: det som skulle sendes, ble lagret først.
  const q = await rigg();
  try {
    await q.nytt('egen-v6-4h', ['BTCUSDT'], 50);
    q.liksom.styr({ feil: { metode: 'order.place', type: 'taus', antall: 1 } });
    await q.runde();
    assert.strictEqual(q.liksom.ordre.length, 1, 'kjøpet ble utført hos børsen');
    assert.deepStrictEqual(await E.merkForeldet(JSON.parse(JSON.stringify(q.T)), q.bors), []);
  } finally { await q.slutt(); }
});

test('ekte: lysene til signalene er bare lukkede lys, og huskes til neste lys', async () => {
  const s = await L.start(0, { etterLys: ['1h', 5] });
  try {
    let kall = 0;
    const hent = E.lagLysHenter({ data: `http://127.0.0.1:${s.port}`, fetch: (u, v) => { kall++; return fetch(u, v); } });
    const naa = s.bors.naa();
    const lys = await hent('BTCUSDT', '1h', 300, naa);
    assert.strictEqual(lys.length, 299);
    assert.ok(lys.every(x => x.tSlutt < naa));
    assert.strictEqual(lys[lys.length - 1].t, Math.floor(naa / 3600e3) * 3600e3 - 3600e3);
    assert.strictEqual(await hent('BTCUSDT', '1h', 300, naa + 60000), lys, 'samme lys skal ikke hentes på nytt');
    assert.strictEqual(kall, 1);
    const flere = await hent('BTCUSDT', '1h', 1500, naa);
    assert.ok(flere.length >= 1500 && flere[flere.length - 1].t === lys[lys.length - 1].t, 'en større bestilling skal ikke få den korte listen fra minnet');
    assert.strictEqual(await hent('BTCUSDT', '1h', 1000, naa), flere);
    assert.ok(flere.every((x, i) => !i || x.t === flere[i - 1].t + 3600e3), 'ingen hull eller dobbelte lys');
  } finally { await s.stopp(); }
});
