// Tester for motoren og boten. Kjør: node --test trading/bot/
'use strict';

const test = require('node:test');
const assert = require('node:assert');
const os = require('os');
const fs = require('fs');
const path = require('path');
const M = require('../js/motor.js');
const Papirbors = require('./bors/papir.js');
const { runde } = require('./bot.js');

const cfg = M.medStandard({});
const naer = (a, b, eps = 1e-9) => assert.ok(Math.abs(a - b) < eps, `${a} != ${b}`);

test('avrunding til Binance sine steg', () => {
  assert.strictEqual(M.rundNed(123.456, 0.1), 123.4);
  assert.strictEqual(M.rundNed(0.0123456, 0.00001), 0.01234);
  assert.strictEqual(M.rundNed(1.0, 0.001), 1);
  assert.strictEqual(M.rundPris(47962.934, 0.01), 47962.93);
  assert.strictEqual(M.desimaler(1e-7), 7);
});

test('kjøp og salg til samme kurs koster to gebyrer', () => {
  const k = M.nyKonto(cfg, 0);
  const kjop = M.simulerKjop(100, 300, cfg, { steg: 0.0001, minVerdi: 5 });
  assert.strictEqual(kjop.gebyrValuta, 'base');
  M.bokforKjop(k, 'ETHUSDT', kjop, { stopp: 95, grunn: 'test' }, 0);
  naer(k.saldo.USDT, 700);
  naer(k.saldo.ETH, 3 * 0.999);
  const salg = M.simulerSalg(100, k.posisjoner.ETHUSDT.antall, cfg, { steg: 0.0001, minVerdi: 5 });
  const h = M.bokforSalg(k, 'ETHUSDT', salg, 'test', 1);
  // 300 * 0.1 % ved kjøp, og 0.1 % av det som er igjen ved salg (avrundet ned til 0.0001 ETH)
  naer(h.resultat, salg.verdi - salg.gebyr - 300, 1e-9);
  assert.ok(h.resultat < -0.59 && h.resultat > -0.61, `resultat ${h.resultat}`);
  naer(k.gebyrTotalt, 0.3 + salg.gebyr, 1e-9);
  assert.ok(!k.posisjoner.ETHUSDT);
  naer(M.verdi(k, { ETHUSDT: 100 }), 1000 + h.resultat, 1e-6);
});

test('BNB-rabatt gir 0,075 % og gebyr i USDT', () => {
  const c = M.medStandard({ gebyr: { bnbRabatt: true } });
  const f = M.simulerKjop(100, 100, c, { steg: 0.001 });
  assert.strictEqual(f.gebyrValuta, 'USDT');
  naer(f.gebyr, 0.075, 1e-9);
});

test('stopp og kursmål', () => {
  const pos = { inngang: 100, stopp: 98, mal: 104 };
  assert.deepStrictEqual(M.sjekkStoppMal(pos, { o: 99, h: 99.5, l: 98.5, c: 99 }), null);
  assert.strictEqual(M.sjekkStoppMal(pos, { o: 99, h: 99.5, l: 97, c: 98 }).pris, 98);
  assert.strictEqual(M.sjekkStoppMal(pos, { o: 97, h: 99, l: 96, c: 98 }).pris, 97);       // gap ned: fylles på åpningen
  assert.strictEqual(M.sjekkStoppMal(pos, { o: 99, h: 105, l: 97, c: 100 }).grunn, 'Stopp-tap'); // begge: stopp først
  const mal = M.sjekkStoppMal(pos, { o: 101, h: 105, l: 100, c: 104 });
  assert.strictEqual(mal.pris, 104);
  assert.strictEqual(mal.maker, true);
});

test('størrelse følger risiko og tak', () => {
  const k = M.nyKonto(cfg, 0);
  // stopp 1 % unna: 1 % risiko gir ca. 10 USD / (1 % + kost) = ~790 USD, men taket er 30 % = 300 USD
  naer(M.storrelse(k, 100, 99, 1000, cfg), 300);
  // stopp 10 % unna: 10 / (0,1 + 0,0026) = ~97 USD
  const u = M.storrelse(k, 100, 90, 1000, cfg);
  assert.ok(u > 95 && u < 99, String(u));
});

test('glidende stopp sikrer gevinst etter 1R', () => {
  const pos = { inngang: 100, stopp: 96, startStopp: 96, hoyeste: 100, tid: 0, atr: 2 };
  const lys = [{ t: 0, o: 100, h: 101, l: 99, c: 100 }, { t: 36e5, o: 100, h: 105, l: 100, c: 104.5 }];
  const ind = { atr: [2, 2], emaSakte: [90, 90] };
  const f = M.forvaltPosisjon(pos, lys, ind, 1, cfg);
  assert.ok(f.flyttet);
  assert.ok(pos.stopp > 100, `stopp ${pos.stopp}`);
  assert.strictEqual(f.selg, null);
});

test('backtest: regnskapet går opp', () => {
  // Kunstig kurs: bølger oppover, så strategien får handle.
  // Tilfeldig gange med litt stigning (fast frø, så testen er lik hver gang).
  let frø = 7;
  const tilfeldig = () => { frø = (frø * 16807) % 2147483647; return frø / 2147483647 - 0.5; };
  const lys = [];
  let p = 100;
  for (let i = 0; i < 3000; i++) {
    const ny = p * (1 + 0.0004 + 0.02 * tilfeldig());
    lys.push({ t: i * 36e5, o: p, h: Math.max(p, ny) * 1.003, l: Math.min(p, ny) * 0.997, c: ny, v: 100 + 200 * (tilfeldig() + 0.5) });
    p = ny;
  }
  const c = { mynter: ['TESTUSDT'], strategi: { utbrudd: true, bunnkjop: true, rsiKjop: 45 } };
  const r = M.backtest({ TESTUSDT: lys }, c, { filtre: { TESTUSDT: { steg: 0.001, minVerdi: 5 } } });
  assert.ok(r.stat.handler > 3, `bare ${r.stat.handler} handler`);
  const salg = r.handler.filter(h => h.side === 'selg');
  const kjop = r.handler.filter(h => h.side === 'kjop');
  assert.ok(kjop.length - salg.length <= 1);
  naer(r.konto.gebyrTotalt, r.handler.reduce((s, h) => s + h.gebyr, 0), 1e-6);
  // Verdien på slutten = start + realisert + urealisert (åpen posisjon) + verdien av støvet
  const siste = lys[lys.length - 1].c;
  const v = M.verdi(r.konto, { TESTUSDT: siste });
  naer(r.kurve[r.kurve.length - 1][1], v, 1e-6);
  const aapen = r.konto.posisjoner.TESTUSDT;
  const urealisert = aapen ? aapen.antall * siste - aapen.kostnad : 0;
  const stov = (r.konto.saldo.TEST || 0) * siste - (aapen ? aapen.antall * siste : 0);
  naer(v, 1000 + r.konto.realisert + urealisert + stov, 1e-6);
});

test('papirbørs og bot: en runde med falske markedsdata', async () => {
  const naa = Date.UTC(2026, 11, 13, 12, 5);
  const lys = [];
  let p = 100;
  for (let i = 999; i >= 0; i--) {
    const t = Math.floor(naa / 36e5) * 36e5 - (i + 1) * 36e5;
    const ny = p * (1 + 0.0005 * Math.sin(i / 5));
    lys.push({ t, o: p, h: Math.max(p, ny) * 1.001, l: Math.min(p, ny) * 0.999, c: ny, v: 10, tSlutt: t + 36e5 - 1 });
    p = ny;
  }
  const marked = {
    hentLys: async (sym, iv) => (iv === '1m' ? [] : lys),
    hentBok: async syms => Object.fromEntries(syms.map(s => [s, { bud: p * 0.9999, tilbud: p * 1.0001 }])),
    hentFiltre: async syms => Object.fromEntries(syms.map(s => [s, { steg: 0.001, minVerdi: 5, prisSteg: 0.01 }]))
  };
  const mappe = fs.mkdtempSync(path.join(os.tmpdir(), 'trading-'));
  const r = await runde(mappe, { naa, marked, bors: new Papirbors(M.medStandard(JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'innstillinger.json')))), marked) });
  assert.strictEqual(r.feil, 0);
  const t = JSON.parse(fs.readFileSync(path.join(mappe, 'tilstand.json')));
  assert.strictEqual(t.runder, 1);
  assert.ok(Math.abs(t.verdi - 1000) < 1e-6);
  assert.strictEqual(Object.keys(t.signaler).length, 4);
  fs.rmSync(mappe, { recursive: true });
});
