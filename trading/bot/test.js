// Tester for motoren og boten. Kjør: node --test trading/bot/test.js
'use strict';

const test = require('node:test');
const assert = require('node:assert');
const os = require('os');
const fs = require('fs');
const path = require('path');
const M = require('../js/motor.js');
const Papirbors = require('./bors/papir.js');
const { runde, komprimer } = require('./bot.js');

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
  const f = M.forvaltPosisjon(M.lagStrategi('tilbaketrekk-1h'), pos, lys, ind, 1, cfg);
  assert.ok(f.flyttet);
  assert.ok(pos.stopp > 100, `stopp ${pos.stopp}`);
  assert.strictEqual(f.selg, null);
});

// Tilfeldig gange med litt stigning (fast frø, så testene er like hver gang).
function kunstigeLys(n, ivMs, frø = 7) {
  const tilfeldig = () => { frø = (frø * 16807) % 2147483647; return frø / 2147483647 - 0.5; };
  const lys = [];
  let p = 100;
  for (let i = 0; i < n; i++) {
    const ny = p * (1 + 0.0004 + 0.02 * tilfeldig());
    lys.push({ t: i * ivMs, o: p, h: Math.max(p, ny) * 1.003, l: Math.min(p, ny) * 0.997, c: ny, v: 100 + 200 * (tilfeldig() + 0.5), tSlutt: (i + 1) * ivMs - 1 });
    p = ny;
  }
  return lys;
}

test('strategiene: typene i 3 intervaller, noen bare på 4 timer, og våre egne, med overstyring', () => {
  const ider = M.strategiIder();
  // 86 med de egne bare på 4 timer (v1.1, v1.2, v2.1, v2.2, v3.2, v4.2, v5 og v6 medregnet), pluss de 12 egne på
  // 15 minutter og 1 time (24), minus de 33 som tapte hvert år og er tatt ut (M.FJERNET).
  assert.strictEqual(M.FJERNET.size, 33);
  assert.strictEqual(ider.length, 86 + 24 - 33);
  assert.strictEqual(ider.filter(id => M.lagStrategi(id).type === 'Egen').length, 36);
  assert.strictEqual(new Set(ider).size, ider.length);
  assert.ok(ider.includes('gullkors-4h') && !ider.includes('gullkors-1h') && ider.includes('ichimoku-4h'));
  assert.ok(!ider.includes('ichimoku-15m') && !ider.some(id => id.startsWith('rsi2-')) && ider.includes('myntkast-4h'));
  // Fjernede strategier kan fortsatt bygges (for «Test strategi» og gamle handler).
  for (const id of M.FJERNET) assert.ok(M.lagStrategi(id), id);
  assert.ok(ider.includes('egen-v1-4h') && ider.includes('egen-v2-4h') && ider.includes('egen-v3-4h'));
  // Våre egne finnes også på 15 minutter og 1 time: samme regler og like mange lys, og tidsgrensen som de andre
  // trendstrategiene har på de lysene (24 og 72 timer i stedet for 240).
  for (const f of Object.keys(M.FAMILIER).filter(k => M.FAMILIER[k].type === 'Egen')) for (const iv of ['15m', '1h', '4h']) assert.ok(ider.includes(`${f}-${iv}`), `${f}-${iv}`);
  assert.strictEqual(M.lagStrategi('egen-v3-1h').param.maksTimer, 72);
  assert.strictEqual(M.lagStrategi('egen-v1-15m').param.maksTimer, 24);
  assert.strictEqual(M.lagStrategi('egen-v1-1-15m').param.maksTimer, 0);
  assert.deepStrictEqual(Object.assign({}, M.lagStrategi('egen-v6-15m').param), Object.assign({}, M.lagStrategi('egen-v6-4h').param));
  assert.ok(/tidsgrensen på 24 timer/.test(M.lagStrategi('egen-v1-1-15m').kort) && /tidsgrensen på 240 timer/.test(M.lagStrategi('egen-v1-1-4h').kort));
  // Handlene lagres for utvalg og lånenivåer bare for de egne på 4 timer (og døgnlys).
  assert.ok(M.handlerOveralt(M.lagStrategi('egen-v6-4h')) && M.handlerOveralt(M.lagStrategi('egen-v6-1d')));
  assert.ok(!M.handlerOveralt(M.lagStrategi('egen-v6-15m')) && !M.handlerOveralt(M.lagStrategi('egen-v6-1h')) && !M.handlerOveralt(M.lagStrategi('ema-kryss-4h')));
  assert.ok(ider.includes('egen-v4-4h') && M.lagStrategi('egen-v4-4h').param.aarsLaas === 0.1);
  assert.strictEqual(M.lagStrategi('egen-v2-4h').param.stoppAtr, 3);
  assert.strictEqual(M.lagStrategi('gullkors-1h'), null);
  // v1.1 er v1 uten tidsgrense.
  const v11 = M.lagStrategi('egen-v1-1-4h'), v1 = M.lagStrategi('egen-v1-4h');
  assert.ok(ider.includes('egen-v1-1-4h') && v11.param.maksTimer === 0 && v1.param.maksTimer === 240);
  assert.deepStrictEqual(Object.assign({}, v11.param, { maksTimer: 240 }), v1.param);
  // v1.2: lik del av kontoen per mynt (1/antall mynter), like mange plasser som mynter, ingen reserve.
  const v12 = M.lagStrategi('egen-v1-2-4h'), r12 = M.risikoFor(M.medStandard({}), v12, 5).risiko;
  assert.ok(ider.includes('egen-v1-2-4h') && v12.param.maksTimer === 0 && r12.maksAndelPerMynt === 0.2 && r12.maksPosisjoner === 5 && r12.kontantReserve === 0);
  assert.strictEqual(M.risikoFor(M.medStandard({}), M.soloStrategi('egen-v1-2-4h'), 1).risiko.maksAndelPerMynt, 1);
  const k12 = M.nyKonto(M.medStandard({}), 0);
  naer(M.storrelse(k12, 100, 99, 1000, M.risikoFor(M.medStandard({}), v12, 4)), 250);
  // v2.2, v3.2 og v4.2 har også lik del. I v4.2 virker gevinstlåsen på den like delen (25 % av den når året er 10 % i pluss).
  for (const id of ['egen-v2-2-4h', 'egen-v3-2-4h', 'egen-v4-2-4h']) assert.ok(ider.includes(id) && M.lagStrategi(id).param.likDel === 1, id);
  assert.strictEqual(M.lagStrategi('egen-v2-2-4h').param.maksTimer, 0);
  assert.strictEqual(M.lagStrategi('egen-v3-2-4h').param.maksTimer, 240);
  const k42 = M.nyKonto(M.medStandard({}), 0), c42 = M.risikoFor(M.medStandard({}), M.lagStrategi('egen-v4-2-4h'), 4);
  k42.aar = { aar: 2026, start: 1000 };
  naer(M.storrelse(k42, 100, 90, 1000, c42), 250);
  naer(M.storrelse(k42, 100, 90, 1100, c42), 1100 / 4 * 0.25);
  assert.strictEqual(M.storrelse(k42, 100, 90, 899, c42), 0);
  const v21 = M.lagStrategi('egen-v2-1-4h');
  assert.ok(ider.includes('egen-v2-1-4h') && v21.param.maksTimer === 0);
  assert.deepStrictEqual(Object.assign({}, v21.param, { maksTimer: 240 }), M.lagStrategi('egen-v2-4h').param);
  assert.strictEqual(M.lagStrategi('finnesikke-1h'), null);
  assert.strictEqual(M.lagStrategi('macd-2h'), null);
  const s = M.lagStrategi('utbrudd-15m', { 'utbrudd-15m': { volumFaktor: 2 } });
  assert.strictEqual(s.param.volumFaktor, 2);
  assert.strictEqual(s.param.lengde, 96);
  assert.strictEqual(s.ivMs, 15 * 60000);
  for (const id of ider) assert.ok(M.forklaring(M.lagStrategi(id)).length >= 3, id);
});

test('alle strategiene gir signaler uten feil, og myntkastet er likt hver gang', () => {
  const lys = kunstigeLys(800, 36e5);
  for (const id of M.strategiIder()) {
    const st = M.lagStrategi(id);
    const ind = M.indikatorer(st, lys, 'TESTUSDT');
    let kjop = 0;
    for (let i = 1; i < lys.length; i++) {
      const sg = M.signalInn(st, lys, ind, i, cfg);
      assert.strictEqual(typeof sg.status, 'string', `${id} lys ${i}`);
      if (sg.kjop) {
        kjop++;
        assert.ok(sg.stopp < sg.pris && Number.isFinite(sg.stopp), `${id}: stopp ${sg.stopp} pris ${sg.pris}`);
        assert.ok(sg.mal == null || sg.mal > sg.pris, `${id}: mål ${sg.mal}`);
      }
    }
    // Våre egne trenger Bitcoin som markedsfilter og kjøper ikke på en mynt alene (de prøves i egne tester).
    if (id.endsWith('-1h') && !['bollinger-1h'].includes(id) && st.type !== 'Egen') assert.ok(kjop > 0, `${id} kjøpte aldri på 800 lys`);
  }
  const a = M.terning('BTCUSDT|123'), b = M.terning('BTCUSDT|123');
  assert.strictEqual(a, b);
  assert.ok(a >= 0 && a < 1);
});

test('backtest: regnskapet går opp for alle strategiene', () => {
  const filtre = { TESTUSDT: { steg: 0.001, minVerdi: 5 } };
  let medHandler = 0;
  for (const id of M.strategiIder()) {
    const st = M.lagStrategi(id);
    const lys = kunstigeLys(1500, st.ivMs);
    const r = M.backtest({ TESTUSDT: lys }, { mynter: ['TESTUSDT'] }, st, { filtre });
    if (r.stat.handler > 0) medHandler++;
    const salg = r.handler.filter(h => h.side === 'selg');
    const kjop = r.handler.filter(h => h.side === 'kjop');
    assert.ok(kjop.length - salg.length <= 1, id);
    naer(r.konto.gebyrTotalt, r.handler.reduce((s, h) => s + h.gebyr, 0), 1e-6);
    // Verdien på slutten = start + realisert + urealisert (åpen posisjon) + verdien av støvet
    const siste = lys[lys.length - 1].c;
    const v = M.verdi(r.konto, { TESTUSDT: siste });
    naer(r.kurve[r.kurve.length - 1][1], v, 1e-6);
    const aapen = r.konto.posisjoner.TESTUSDT;
    const urealisert = aapen ? aapen.antall * siste - aapen.kostnad : 0;
    const stov = (r.konto.saldo.TEST || 0) * siste - (aapen ? aapen.antall * siste : 0);
    naer(v, 1000 + r.konto.realisert + urealisert + stov, 1e-6);
    const pm = M.perMynt(r.handler);
    if (salg.length) naer(pm.TESTUSDT.resultat, r.konto.realisert, 1e-6);
  }
  assert.ok(medHandler >= 30, `bare ${medHandler} strategier handlet`);
});

test('backtest fra en dato bruker lysene før bare til oppvarming', () => {
  const st = M.lagStrategi('ema-kryss-1h');
  const lys = kunstigeLys(1500, 36e5);
  const fra = lys[600].t;
  const r = M.backtest({ TESTUSDT: lys }, {}, st, { fra, filtre: { TESTUSDT: { steg: 0.001 } } });
  assert.strictEqual(r.kurve.length, 900);
  assert.ok(r.handler.every(h => h.tid >= fra));
});

test('kurven komprimeres likt for alle strategiene', () => {
  const naa = 100 * 864e5;
  const k = { t: [], ref: [], s: { a: [], b: [] } };
  for (let t = 0; t <= naa; t += 15 * 60000) { k.t.push(t); k.ref.push(1); k.s.a.push(2); if (t > naa / 2) k.s.b.push(3); }
  while (k.s.b.length < k.t.length) k.s.b.unshift(null);
  const c = komprimer(k, naa);
  assert.ok(c.t.length < 900 && c.t.length > 800, String(c.t.length));
  assert.strictEqual(c.s.a.length, c.t.length);
  assert.strictEqual(c.s.b.length, c.t.length);
  assert.strictEqual(c.t[c.t.length - 1], naa);
  assert.strictEqual(c.s.b[0], null);
});

test('mynt alene: samme strategi, men hele kontoen kan stå i mynten', () => {
  for (const id of ['egen-v4-4h', 'ema-kryss-1h']) {
    const s = M.soloStrategi(id, { [id]: { stoppAtr: 2.5 } });
    assert.strictEqual(s.param.maksAndelPerMynt, 1);
    assert.strictEqual(s.param.stoppAtr, 2.5);
    assert.strictEqual(M.risikoFor(M.medStandard({}), s).risiko.maksAndelPerMynt, 1);
  }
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
  const lagBors = () => new Papirbors(M.medStandard(JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'innstillinger.json')))), marked);
  const r = await runde(mappe, { naa, marked, bors: lagBors(), stille: true });
  assert.strictEqual(r.feil, 0);
  const t = JSON.parse(fs.readFileSync(path.join(mappe, 'tilstand.json')));
  assert.strictEqual(t.versjon, 2);
  assert.strictEqual(t.runder, 1);
  const innst = M.medStandard(JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'innstillinger.json'))));
  const antallMynter = innst.mynter.length;
  assert.deepStrictEqual(t.mynter, innst.mynter);
  assert.strictEqual(Object.keys(t.strategier).length, M.strategiIder().length);
  for (const [id, s] of Object.entries(t.strategier)) {
    // Noen strategier (f.eks. tidsserie-momentum) kjøper med en gang; da har de bare betalt gebyr og slure.
    assert.ok(Math.abs(s.verdi - 1000) < 5, `${id}: ${s.verdi}`);
    assert.strictEqual(Object.keys(s.signaler).length, antallMynter, id);
  }
  await runde(mappe, { naa: naa + 15 * 60000, marked, bors: lagBors(), stille: true });
  const k = JSON.parse(fs.readFileSync(path.join(mappe, 'kurve.json')));
  assert.strictEqual(k.t.length, 2);
  assert.strictEqual(Object.keys(k.s).length, M.strategiIder().length);
  assert.ok(Object.values(k.s).every(a => a.length === 2));
  // Endres myntene i innstillingene, starter papirhandelen på nytt.
  const t2 = JSON.parse(fs.readFileSync(path.join(mappe, 'tilstand.json')));
  assert.strictEqual(t2.runder, 2);
  t2.mynter = ['BTCUSDT', 'ETHUSDT'];
  fs.writeFileSync(path.join(mappe, 'tilstand.json'), JSON.stringify(t2));
  await runde(mappe, { naa: naa + 30 * 60000, marked, bors: lagBors(), stille: true });
  const t3 = JSON.parse(fs.readFileSync(path.join(mappe, 'tilstand.json')));
  assert.strictEqual(t3.runder, 1);
  assert.deepStrictEqual(t3.mynter, innst.mynter);
  fs.rmSync(mappe, { recursive: true });
});

test('historikk: døgntallene gir samme resultat som backtesten', () => {
  const Hm = require('./historikk.js');
  const KV = 15 * 60000, DAG = 864e5;
  const lys = kunstigeLys(45 * 96, KV).map(x => [x.t + Hm.START - 5 * DAG, x.o, x.h, x.l, x.c, x.v]);
  // Fire 15-minutterslys blir ett timelys.
  const time = Hm.sammenslaa(lys, 36e5);
  assert.strictEqual(time.length, lys.length / 4);
  assert.strictEqual(time[1].o, lys[4][1]);
  assert.strictEqual(time[1].c, lys[7][4]);
  naer(time[1].h, Math.max(...lys.slice(4, 8).map(x => x[2])));
  naer(time[1].v, lys.slice(4, 8).reduce((s, x) => s + x[5], 0), 1e-6);

  const D = 38, slutt = Hm.START + D * DAG;
  const st = M.lagStrategi('ema-kryss-1h');
  const c = M.flett(M.utenNodstopp(M.medStandard({ mynter: ['TESTUSDT'] })), { startkapital: 1e10 });
  const r = M.backtest({ TESTUSDT: time.filter(x => x.t + 36e5 <= slutt) }, c, st, { fra: Hm.START, til: slutt, filtre: { TESTUSDT: { steg: 0, minVerdi: 1e-12 } } });
  assert.ok(r.stat.handler > 3, `bare ${r.stat.handler} handler`);
  const H = Object.assign({ start: Hm.START, dager: D, skala: Hm.SKALA, startkapital: 1000, gebyr: c.gebyr, slure: c.slure, ref: { TESTUSDT: [] }, s: {} });
  for (let k = 0; k <= D; k++) H.ref.TESTUSDT.push(lys.find(x => x[0] + KV === Hm.START + k * DAG)[4]);
  H.s[st.id] = Hm.tilDager(r, D);
  const s = M.periodeStat(H, st.id, 0, D);
  naer(s.avkastning, r.stat.avkastning, 2e-4);
  naer(s.refAvkastning, r.stat.refAvkastning, 2e-3);
  assert.strictEqual(s.handler, r.stat.handler);
  assert.strictEqual(s.vunnet, r.stat.vunnet);
  naer(s.gebyr, r.stat.gebyr / 1e7, 0.05);
  assert.ok(s.maksNedgang <= r.stat.maksNedgang + 1e-3 && s.maksNedgang > 0);
  // To perioder etter hverandre ganges sammen til hele perioden.
  const a = M.periodeStat(H, st.id, 0, 20), b = M.periodeStat(H, st.id, 20, D);
  naer((1 + a.avkastning) * (1 + b.avkastning), 1 + s.avkastning, 1e-9);
  const k = M.periodeKurve(H, st.id, 0, D);
  assert.strictEqual(k[0][0], Hm.START);
  assert.strictEqual(k[k.length - 1][0], slutt);
  naer(k[k.length - 1][1], 1000 * (1 + s.avkastning), 1e-6);
  // Handlene lagres med beløpene som andel av kontoen rett før handelen.
  const HF = Hm.tilHandler(r, ['TESTUSDT'], 0);
  assert.strictEqual(HF.rader.length, r.handler.length);
  const kol = Object.fromEntries(HF.kolonner.map((n, i) => [n, i]));
  const h0 = HF.rader[0];
  naer(h0[kol.andel] * r.cfg.startkapital, r.handler[0].verdi, r.handler[0].verdi * 1e-3);
  assert.strictEqual(HF.grunner[h0[kol.grunn]], r.handler[0].grunn);
  assert.ok(HF.rader.every(x => x[kol.mynt] === 0));
  // Pakket og pakket ut gir de samme tallene.
  for (const k of ['d', 'lo', 'n', 'w', 'f']) assert.deepStrictEqual(M.pakkUt(Hm.pakk(H.s[st.id][k])), H.s[st.id][k]);
  assert.deepStrictEqual(M.pakkUt(Hm.pakk([0, 0, 0, 5, 0, -3, 0, 0])), [0, 0, 0, 5, 0, -3, 0, 0]);
  assert.deepStrictEqual(Hm.aarListe(D).map(y => [y.aar, y.a, y.b, y.hittil]), [[2018, 0, D, true]]);
});

test('dine mynter: pengene delt likt, hver mynt for seg', () => {
  const Hm = require('./historikk.js');
  const S = Hm.SKALA, D = 4;
  // To mynter: A dobles første døgn, B faller 50 % andre døgn. C finnes ikke ennå (kontanter).
  const serie = d => ({ d: Hm.pakk(d.map(x => Math.round(Math.log(x) * S))), lo: Hm.pakk([0, 0, 0, 0]), n: Hm.pakk([1, 0, 1, 0]), w: Hm.pakk([1, 0, 0, 0]), f: Hm.pakk([0, 0, 0, 0]) });
  const HS = { start: Hm.START, dager: D, skala: S, startkapital: 1000, gebyr: { taker: 0, maker: 0 }, slure: 0,
    ref: { AUSDT: [1, 2, 2, 2, 2], BUSDT: [1, 1, 0.5, 0.5, 0.5], CUSDT: [0, 0, 0, 0, 0] },
    s: { x: { AUSDT: serie([2, 1, 1, 1]), BUSDT: serie([1, 0.5, 1, 1]) } } };
  const ab = M.delStat(HS, 'x', ['AUSDT', 'BUSDT'], 0, D);
  naer(ab.avkastning, (2 + 0.5) / 2 - 1, 1e-3);
  naer(ab.refAvkastning, (2 + 0.5) / 2 - 1, 1e-9);
  assert.strictEqual(ab.handler, 4);
  assert.strictEqual(ab.vunnet, 2);
  naer(M.delStat(HS, 'x', ['AUSDT'], 0, D).avkastning, 1, 1e-3);
  // En mynt uten tall står som kontanter.
  naer(M.delStat(HS, 'x', ['AUSDT', 'CUSDT'], 0, D).avkastning, 0.5, 1e-3);
  naer(M.delRefFaktor(HS, ['AUSDT', 'CUSDT'], 0, D), 1.5, 1e-9);
  // Fra døgn 1: A står stille, B faller 50 %.
  naer(M.delStat(HS, 'x', ['AUSDT', 'BUSDT'], 1, D).avkastning, -0.25, 1e-3);
  const k = M.delKurve(HS, 'x', ['AUSDT', 'BUSDT'], 0, D);
  naer(k[k.length - 1][1], 1250, 0.5);
});

test('felles konto for utvalg: alle unntatt én mynt i samme slags konto', async () => {
  const Hm = require('./historikk.js');
  const sju = ['BTCUSDT', 'ETHUSDT', 'XRPUSDT', 'BNBUSDT', 'SOLUSDT', 'ADAUSDT', 'LINKUSDT'];
  const u7 = Hm.utvalgFor(sju);
  assert.strictEqual(u7.length, 8);
  assert.strictEqual(u7[5].mappe, 'BTC-ETH-XRP-BNB-SOL-LINK');
  assert.strictEqual(u7[7].mappe, 'BTC-ETH-XRP-BNB');
  assert.deepStrictEqual(Hm.utvalgFor(['AUSDT', 'BUSDT']), []);
  assert.deepStrictEqual(Hm.utvalgFor(sju, [['ETHUSDT', 'BTCUSDT'], sju, []]).map(u => u.mappe), ['BTC-ETH']);

  const KV = 15 * 60000, DAG = 864e5, mynter = ['AUSDT', 'BUSDT', 'CUSDT'], rader = {};
  mynter.forEach((m, i) => { rader[m] = kunstigeLys(60 * 96, KV, 11 + i).map(x => [x.t + Hm.START - 20 * DAG, x.o, x.h, x.l, x.c, x.v]); });
  const naa = Hm.START + 40 * DAG, ider = ['ema-kryss-1h', 'egen-v1-4h'];
  const les = (mappe, fil) => fs.readFileSync(path.join(mappe, 'historikk', fil), 'utf8');
  const m0 = fs.mkdtempSync(path.join(os.tmpdir(), 'utvalg-'));
  const ov = await Hm.kjor(m0, { rader, mynter, ider, tving: true, naa, lys: path.join(m0, 'lys') });
  assert.deepStrictEqual(ov.utvalg.map(u => u.mappe), ['B-C', 'A-C', 'A-B']);
  for (const u of ov.utvalg) for (const fil of ['aar.json', 'dager.json', 'mynter.json', 'handler/egen-v1-4h.json']) assert.ok(fs.existsSync(path.join(m0, 'historikk', 'utvalg', u.mappe, fil)), u.mappe + '/' + fil);
  // En ny kjøring innen 20 timer hopper over seg selv, men ikke når utvalgene mangler i aar.json.
  assert.strictEqual(await Hm.kjor(m0, { rader, mynter, ider, naa: naa + 1000, lys: path.join(m0, 'lys') }), null);
  const utenUtvalg = JSON.parse(les(m0, 'aar.json'));
  delete utenUtvalg.utvalg;
  fs.writeFileSync(path.join(m0, 'historikk', 'aar.json'), JSON.stringify(utenUtvalg));
  assert.ok(await Hm.kjor(m0, { rader, mynter, ider, naa: naa + 1000, lys: path.join(m0, 'lys') }));
  // Handlene lagres bare for våre egne strategier.
  assert.deepStrictEqual(fs.readdirSync(path.join(m0, 'historikk', 'utvalg', 'A-B', 'handler')), ['egen-v1-4h.json']);
  // Utvalget er en vanlig backtest med bare de myntene, og kjøp og hold er snittet av dem.
  const A = JSON.parse(les(m0, 'utvalg/A-B/aar.json')), H = JSON.parse(les(m0, 'utvalg/A-B/dager.json')), Hele = JSON.parse(les(m0, 'dager.json'));
  assert.deepStrictEqual(A.mynter, ['AUSDT', 'BUSDT']);
  assert.deepStrictEqual(Object.keys(H.ref), ['AUSDT', 'BUSDT']);
  assert.deepStrictEqual(Object.keys(H.s), ider);
  const D = A.dager, slutt = Hm.START + D * DAG, st = M.lagStrategi('ema-kryss-1h');
  const data = {};
  for (const m of ['AUSDT', 'BUSDT']) data[m] = Hm.sammenslaa(rader[m], 36e5).filter(x => x.t + 36e5 <= slutt);
  const c = M.flett(M.utenNodstopp(M.medStandard(JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'innstillinger.json'), 'utf8')))), { startkapital: 1e10, mynter: ['AUSDT', 'BUSDT'] });
  const r = M.backtest(data, c, st, { fra: Hm.START, til: slutt, filtre: { AUSDT: { steg: 0, minVerdi: 1e-12 }, BUSDT: { steg: 0, minVerdi: 1e-12 } } });
  assert.ok(r.stat.handler > 3, `bare ${r.stat.handler} handler`);
  naer(A.strategier['ema-kryss-1h'].hele.avkastning, r.stat.avkastning, 2e-4);
  assert.strictEqual(A.strategier['ema-kryss-1h'].hele.handler, r.stat.handler);
  naer(M.periodeStat(H, 'ema-kryss-1h', 0, D).avkastning, A.strategier['ema-kryss-1h'].hele.avkastning, 1e-5);
  assert.notStrictEqual(Hele.s['ema-kryss-1h'].d, H.s['ema-kryss-1h'].d);
});

test('sparing: innskudd hver måned og uttak av beholdningen ved nyttår', () => {
  const H = { start: Date.UTC(2018, 0, 1) };
  const flat = M.sparing(H, () => 1, 0, 365, { start: 1000, mnd: 100, uttak: 0.5 });
  assert.strictEqual(flat.innsatt, 1000 + 11 * 100);
  naer(flat.uttatt, 1050, 1e-9);
  naer(flat.slutt, 1050, 1e-9);
  // 10 % opp 1. juli: beholdningen ved nyttår er 1 500 × 1,1 + 600, og halvparten tas ut.
  const r = M.sparing(H, k => (k >= 181 ? 1.1 : 1), 0, 365, { start: 1000, mnd: 100, uttak: 0.5 });
  naer(r.uttatt, 1125, 1e-9);
  naer(r.slutt, 1125, 1e-9);
  naer(r.aar[0].gevinst, 150, 1e-9);
  naer(r.gevinst, r.slutt + r.uttatt - r.innsatt, 1e-9);
  assert.strictEqual(r.aar.length, 1);
  assert.strictEqual(r.aar[0].aar, 2018);
  // Internrenten: 1 000 som blir 1 100 på ett år er 10 % i året; uten endring er den 0.
  naer(M.internrente([[0, -1000], [365.25, 1100]]), 0.1, 1e-9);
  naer(flat.perAar === null ? 0 : M.internrente([[0, -1000], [365, 1000]]), 0, 1e-9);
  // Uttaket gjelder beholdningen, også i tapsår.
  naer(M.sparing(H, k => (k >= 100 ? 0.8 : 1), 0, 365, { start: 1000, mnd: 0, uttak: 0.1 }).uttatt, 80, 1e-9);
});

test('egen v1: kjøper utbrudd bare når Bitcoin er over trendlinjen, og med egen risiko', () => {
  const st = M.lagStrategi('egen-v1-4h');
  const iv = st.ivMs, n = 1400;
  // Mynten stiger jevnt (nye topper hele tiden). Bitcoin faller først og stiger så.
  const lag = f => Array.from({ length: n }, (_, i) => { const c = f(i); return { t: i * iv, o: c * 0.999, h: c * 1.0002, l: c * 0.99, c, v: 100, tSlutt: (i + 1) * iv - 1 }; });
  const mynt = lag(i => 100 * Math.pow(1.001, i));
  const btc = lag(i => (i < 900 ? 50000 * Math.pow(0.9995, i) : 50000 * Math.pow(0.9995, 900) * Math.pow(1.003, i - 900)));
  const I = M.indikatorer(st, mynt, 'TESTUSDT', { TESTUSDT: mynt, BTCUSDT: btc });
  const kjopFor = (a, b) => { let k = 0; for (let i = a; i < b; i++) if (M.signalInn(st, mynt, I, i, cfg).kjop) k++; return k; };
  assert.strictEqual(kjopFor(650, 900), 0, 'kjøpte mens Bitcoin falt');
  assert.ok(kjopFor(1050, n) > 0, 'kjøpte ikke da Bitcoin steg');
  // Uten Bitcoin-data kjøper den aldri.
  const uten = M.indikatorer(st, mynt, 'TESTUSDT', { TESTUSDT: mynt });
  assert.ok(!M.signalInn(st, mynt, uten, n - 1, cfg).kjop);
  // Egen risiko: 2 % per handel og høyst 50 % i én mynt.
  const r = M.risikoFor(cfg, st).risiko;
  assert.strictEqual(r.risikoPerHandel, 0.02);
  assert.strictEqual(r.maksAndelPerMynt, 0.5);
  assert.strictEqual(M.risikoFor(cfg, M.lagStrategi('macd-4h')), cfg);
  // Backtesten med Bitcoin bare som filter handler ikke Bitcoin.
  const bt = M.backtest({ TESTUSDT: mynt }, { mynter: ['TESTUSDT'] }, st, { alle: { TESTUSDT: mynt, BTCUSDT: btc } });
  assert.ok(bt.handler.length > 0 && bt.handler.every(h => h.symbol === 'TESTUSDT'));
  assert.ok(bt.handler.every(h => h.tid > 900 * iv));
});

test('årsbrems: gevinstlås, tapsgrense og nytt år (egen v4)', () => {
  const cfg = M.risikoFor(M.medStandard({}), M.lagStrategi('egen-v4-4h'));
  const konto = { saldo: { USDT: 1000 }, valuta: 'USDT', posisjoner: {}, topp: 1000, pause: {} };
  M.oppdaterRisiko(konto, 1000, Date.UTC(2025, 5, 1), cfg);
  assert.strictEqual(konto.aar.start, 1000);
  assert.strictEqual(M.bremsFaktor(konto, 1050, cfg.risiko), 1);           // +5 %: vanlig risiko
  assert.strictEqual(M.bremsFaktor(konto, 1100, cfg.risiko), 0.25);        // +10 %: gevinstlås
  assert.strictEqual(M.bremsFaktor(konto, 950, cfg.risiko), 1);            // −5 %: vanlig
  assert.strictEqual(M.bremsFaktor(konto, 899, cfg.risiko), 0);            // over 10 % ned: ingen kjøp
  const full = M.storrelse(konto, 100, 95, 1050, cfg), laast = M.storrelse(konto, 100, 95, 1100, cfg);
  assert.ok(laast < full * 0.3 && M.storrelse(konto, 100, 95, 899, cfg) === 0);
  M.oppdaterRisiko(konto, 900, Date.UTC(2026, 0, 2, 12), cfg);           // nytt år: ny start
  assert.strictEqual(konto.aar.aar, '2026');
  assert.strictEqual(M.bremsFaktor(konto, 900, cfg.risiko), 1);
  // Strategier uten brems påvirkes ikke.
  assert.strictEqual(M.bremsFaktor(konto, 500, M.risikoFor(M.medStandard({}), M.lagStrategi('egen-v2-4h')).risiko), 1);
});

test('short: lån og salg, rente, stopp over kursen og kjøp tilbake', () => {
  const cfg = M.medStandard({ laanRente: 0.1 });
  const k = M.nyKonto(cfg, 0);
  const f = M.simulerShort(100, 300, cfg, { steg: 0.001 });
  assert.strictEqual(f.antall, 3);
  M.bokforShort(k, 'ETHUSDT', f, { stopp: 110, grunn: 'test' }, 0);
  // Verdien: 1000 + 300 − gebyr − 3 lånte × kurs. Faller kursen, stiger verdien.
  naer(M.verdi(k, { ETHUSDT: 100 }), 1000 - 0.3);
  naer(M.verdi(k, { ETHUSDT: 90 }), 1000 - 0.3 + 30);
  // Rente for ett år på 3 × 90 = 270 USD lånt: 27 USD.
  M.belastRente(k, { ETHUSDT: 90 }, 365 * 864e5, cfg);
  naer(k.posisjoner.ETHUSDT.rente, 27);
  // Pengene fra salget er bundet: bare 1000 − reserve kan brukes til nye handler.
  assert.ok(M.storrelse(k, 100, 90, M.verdi(k, { ETHUSDT: 90 }), M.flett(cfg, { risiko: { risikoPerHandel: 1, maksAndelPerMynt: 1 } })) < 1000);
  const pos = k.posisjoner.ETHUSDT;
  assert.strictEqual(M.sjekkStoppMal(pos, { o: 100, h: 105, l: 95, c: 100 }), null);
  assert.strictEqual(M.sjekkStoppMal(pos, { o: 100, h: 111, l: 95, c: 109 }).pris, 110);
  assert.strictEqual(M.sjekkStoppMal(pos, { o: 112, h: 115, l: 111, c: 114 }).pris, 112);   // gap opp: fylles på åpningen
  const d = M.lukkFyll(pos, 90, M.flett(cfg, { slure: 0 }), {}, false);
  const h = M.bokforLukk(k, 'ETHUSDT', d, 'test', 365 * 864e5);
  // 300 − 0,3 inn, 270 + 0,27 ut, 27 rente
  naer(h.resultat, 300 - 0.3 - 270 - 0.27 - 27);
  assert.ok(h.short && h.side === 'selg' && !k.posisjoner.ETHUSDT && !k.lan.ETH);
  naer(M.verdi(k, { ETHUSDT: 90 }), 1000 + h.resultat);
});

test('short i backtest: tjener på fall, og v5 shorter bare når Bitcoin er i nedtrend', () => {
  // Kurs som stiger, så faller jevnt. Bitcoin følger samme kurs.
  const n = 1600, t0 = Date.UTC(2020, 0, 1), iv = 4 * 36e5;
  const lys = [];
  for (let i = 0; i < n; i++) {
    const c = i < 800 ? 100 + i * 0.1 : 180 - (i - 800) * 0.15 + Math.sin(i / 3);
    lys.push({ t: t0 + i * iv, o: c, h: c * 1.003, l: c * 0.997, c, v: 1 });
  }
  const st = M.lagStrategi('egen-v5-4h');
  const r = M.backtest({ TESTUSDT: lys }, { mynter: ['TESTUSDT'] }, st, { alle: { TESTUSDT: lys, BTCUSDT: lys }, filtre: { TESTUSDT: { steg: 0, minVerdi: 1e-9 } } });
  const shortLukk = r.handler.filter(h => h.short && h.side === 'selg');
  assert.ok(shortLukk.length > 0, 'ingen short');
  assert.ok(shortLukk.reduce((s, h) => s + h.resultat, 0) > 0, 'short tjente ikke på fallet');
  // Ingen short mens Bitcoin er over EMA 600 (i stigningen).
  assert.ok(r.handler.filter(h => h.short && h.side === 'kjop').every(h => h.tid > t0 + 800 * iv));
  const uten = M.backtest({ TESTUSDT: lys }, { mynter: ['TESTUSDT'], overstyr: { 'egen-v5-4h': { shortPaa: 0 } } }, M.lagStrategi('egen-v5-4h', { 'egen-v5-4h': { shortPaa: 0 } }), { alle: { TESTUSDT: lys, BTCUSDT: lys }, filtre: { TESTUSDT: { steg: 0, minVerdi: 1e-9 } } });
  assert.ok(uten.handler.every(h => !h.short));
  assert.ok(r.stat.avkastning > uten.stat.avkastning);
});

test('egen v6: kjøper nær toppen, selger når Bitcoin faller under salgslinjen, og shorter aldri', () => {
  const st = M.lagStrategi('egen-v6-4h'), p = st.param;
  assert.ok(M.strategiIder().includes('egen-v6-4h') && M.strategiIder().includes('egen-v6-1h') && M.strategiIder().includes('egen-v6-15m'));
  assert.deepStrictEqual([p.innLengde, p.innAtr, p.utLengde, p.btcLengde, p.btcUt, p.stoppAtr, p.maksTimer, p.likDel], [100, 1, 40, 600, 400, 3, 0, 1]);
  // Lik del av kontoen, som v1.2.
  const r5 = M.risikoFor(M.medStandard({}), st, 5).risiko;
  assert.ok(r5.maksAndelPerMynt === 0.2 && r5.maksPosisjoner === 5 && r5.kontantReserve === 0);
  const iv = st.ivMs, n = 1500;
  const lag = (f, sving) => Array.from({ length: n }, (_, i) => { const c = f(i); return { t: i * iv, o: c, h: c * (1 + sving), l: c * (1 - sving), c, v: 100, tSlutt: (i + 1) * iv - 1 }; });
  // Mynten: stiger til lys 1000, ligger så flatt rett under toppen (innen 1 × ATR), og faller fra lys 1300.
  const mynt = lag(i => (i < 1000 ? 100 * Math.pow(1.001, i) : i < 1300 ? 100 * Math.pow(1.001, 1000) * 0.995 : 100 * Math.pow(1.001, 1000) * 0.995 * Math.pow(0.998, i - 1300)), 0.01);
  // Bitcoin: stiger hele veien. I «dykk» faller den 20 % fra lys 1100: under EMA 400, men fortsatt over EMA 600.
  const btcOpp = lag(i => 50000 * Math.pow(1.001, i), 0.005);
  const I = M.indikatorer(st, mynt, 'TESTUSDT', { TESTUSDT: mynt, BTCUSDT: btcOpp });
  const cfg1 = M.medStandard({});
  // Flatt rett under toppen: v6 kjøper («Nær …»), v1.2 gjør det ikke (venter på ny topp).
  const s6 = M.signalInn(st, mynt, I, 1050, cfg1);
  assert.ok(s6.kjop && /Nær 100-lystoppen/.test(s6.grunn), JSON.stringify(s6));
  const v12 = M.lagStrategi('egen-v1-2-4h');
  assert.ok(!M.signalInn(v12, mynt, M.indikatorer(v12, mynt, 'TESTUSDT', { TESTUSDT: mynt, BTCUSDT: btcOpp }), 1050, cfg1).kjop);
  // Mer enn 1 × ATR under toppen: ingen kjøp.
  assert.ok(!M.signalInn(st, mynt, I, 1400, cfg1).kjop);
  // Bitcoin under salgslinjen (EMA 400) men over trendlinjen (EMA 600): ingen kjøp, og åpne handler selges.
  const btcDykk = lag(i => 50000 * Math.pow(1.001, Math.min(i, 1100)) * (i > 1100 ? Math.pow(0.99, Math.min(i - 1100, 22)) : 1), 0.005);
  const Id = M.indikatorer(st, mynt, 'TESTUSDT', { TESTUSDT: mynt, BTCUSDT: btcDykk });
  const svak = Id.btcSvak.findIndex((v, i) => v && Id.btcOk[i]);
  assert.ok(svak > 1100, 'fant ikke et lys der Bitcoin er under EMA 400 og over EMA 600');
  assert.ok(!M.signalInn(st, mynt, Id, svak, cfg1).kjop && /salgslinjen/.test(M.signalInn(st, mynt, Id, svak, cfg1).status));
  assert.strictEqual(M.FAMILIER['egen-v6'].ut({ inngang: 1 }, mynt, Id, svak, p), 'Bitcoin under EMA 400');
  assert.strictEqual(M.FAMILIER['egen-v6'].ut({ inngang: 1 }, mynt, I, 1050, p), null);
  // Uten Bitcoin-data kjøper den aldri.
  assert.ok(!M.signalInn(st, mynt, M.indikatorer(st, mynt, 'TESTUSDT', { TESTUSDT: mynt }), 1050, cfg1).kjop);
  // Bare kjøp: aldri short eller lån, heller ikke når Bitcoin og mynten faller lenge.
  const fall = lag(i => (i < 700 ? 100 * Math.pow(1.001, i) : 100 * Math.pow(1.001, 700) * Math.pow(0.999, i - 700)), 0.01);
  for (const [data, btc] of [[mynt, btcDykk], [fall, fall]]) {
    const bt = M.backtest({ TESTUSDT: data }, { mynter: ['TESTUSDT'] }, st, { alle: { TESTUSDT: data, BTCUSDT: btc }, filtre: { TESTUSDT: { steg: 0, minVerdi: 1e-9 } } });
    assert.ok(bt.handler.length > 0 && bt.handler.every(h => !h.short), 'v6 skal aldri shorte');
    assert.ok(bt.handler.filter(h => h.side === 'selg').some(h => /Bitcoin under EMA 400|Under 40-lysbunnen|Stopp-tap/.test(h.grunn)));
  }
  const dykk = M.backtest({ TESTUSDT: mynt }, { mynter: ['TESTUSDT'] }, st, { alle: { TESTUSDT: mynt, BTCUSDT: btcDykk }, filtre: { TESTUSDT: { steg: 0, minVerdi: 1e-9 } } });
  assert.ok(dykk.handler.some(h => h.side === 'selg' && h.grunn === 'Bitcoin under EMA 400'), 'solgte ikke da Bitcoin falt under salgslinjen');
  // Forklaringen sier at tallene ikke er en ærlig prøve, og for aksjene tas kryptotallene ut.
  const f = M.forklaring(st).join(' ');
  assert.ok(/hele 2018–2026 sett/.test(f) && /Stopp-tap 3,0 × ATR/.test(f) && /ingen ærlig prøve/.test(f) && /shorter aldri/.test(f), f);
  // På 15 minutter og 1 time: tydelig merket, tidene regnet om, og uten tallene fra forskningen på 4 timer.
  const f1 = M.forklaring(M.lagStrategi('egen-v6-1h')).join(' '), f15 = M.forklaring(M.lagStrategi('egen-v6-15m')).join(' ');
  assert.ok(/Laget og prøvd på 4-timerslys/.test(f1) && /på timelys/.test(f1) && /100 lysene \(ca\. 4 døgn\)/.test(f1) && /EMA 600, ca\. 25 døgn/.test(f1), f1);
  assert.ok(/på 15-minutterslys/.test(f15) && /100 lysene \(ca\. 25 timer\)/.test(f15) && /EMA 400, ca\. 4 døgn/.test(f15), f15);
  assert.ok(!/[+−-]\d[\d  ]* %/.test(f1 + f15) && !/hele 2018–2026 sett/.test(f1 + f15) && /shorter aldri/.test(f15));
  assert.ok(/100 lysene \(ca\. 17 døgn\)/.test(f) && /EMA 600, ca\. 100 døgn/.test(f) && /EMA 400, ca\. 67 døgn/.test(f), f);
  const f11 = M.forklaring(M.lagStrategi('egen-v1-1-15m')).join(' ');
  assert.ok(/v1 selger senest etter 24 timer, som er standarden for alle trendstrategiene på 15-minutterslys/.test(f11) && !/240 timer/.test(f11), f11);
  assert.ok(/senest etter 72 timer \(3 døgn\)/.test(M.forklaring(M.lagStrategi('egen-v2-1-1h')).join(' ')));
  const fd = M.forklaring(M.lagStrategi('egen-v6-1d')).join(' ');
  assert.ok(fd.includes('S&P 500') && !/\+\d[\d  ]* %/.test(fd), fd);
});

test('aksjene: døgnlys, egne id-er og ingen blanding med kryptostrategiene', () => {
  const ider = M.strategiIder('aksjer');
  assert.strictEqual(ider.length, Object.keys(M.FAMILIER).length);
  assert.ok(ider.every(id => id.endsWith('-1d')));
  assert.ok(!M.strategiIder().some(id => id.endsWith('-1d')), 'kryptolisten har fått døgnlys');
  assert.ok(M.AKSJER.some(a => a.ticker === 'EQNR') && M.AKSJER.every(a => a.sym === a.ticker + 'USDT'));
  assert.ok(M.AKSJER.some(a => a.sym === M.AKSJE_MARKED));
  const g = M.lagStrategi('gullkors-1d');
  assert.strictEqual(g.ivMs, 864e5);
  assert.strictEqual(g.param.smaRask, 50);
  assert.strictEqual(M.lagStrategi('egen-v1-1d').param.maksTimer, 240 * 6);
  assert.strictEqual(M.lagStrategi('egen-v1-4h').param.maksTimer, 240);
  assert.strictEqual(M.lagStrategi('myntkast-1d').param.sjanse, M.lagStrategi('myntkast-4h').param.sjanse);
  const f = M.forklaring(M.lagStrategi('egen-v1-2-1d')).join(' ');
  assert.ok(f.includes('S&P 500') && !/\+\d[\d  ]* %/.test(f), 'kryptoresultatene skal ikke stå for aksjene');
});

test('aksjene: historikken regnes med aksjen som nøkkel og SPY som marked', async () => {
  const aksjer = require('./aksjer.js');
  const DAG = 864e5, rader = {};
  const n = 2400, t0 = Date.UTC(2014, 0, 1);
  for (const a of M.AKSJER) {
    rader[a.sym] = [];
    for (let i = 0; i < n; i++) {
      const t = t0 + i * DAG, d = new Date(t).getUTCDay();
      if (d === 0 || d === 6) continue;
      const c = 50 + i * 0.05 + 5 * Math.sin(i / 20 + a.sym.length);
      rader[a.sym].push([t, c, c * 1.01, c * 0.99, c, 1000]);
    }
  }
  const mappe = fs.mkdtempSync(path.join(os.tmpdir(), 'aksjer-'));
  const ov = await aksjer.kjor(mappe, { rader, tving: true, naa: t0 + n * DAG });
  assert.ok(fs.existsSync(path.join(mappe, 'aksjer', 'historikk', 'dager.json')));
  assert.ok(!fs.existsSync(path.join(mappe, 'historikk')), 'aksjene skal ikke skrive i kryptohistorikken');
  assert.ok(ov.kjopOgHold.hele > 0.2, 'kjøp og hold skal regnes fra 2018 (også når 1. januar er stengt)');
  const filer = fs.readdirSync(path.join(mappe, 'aksjer', 'historikk', 'handler')).map(f => JSON.parse(fs.readFileSync(path.join(mappe, 'aksjer', 'historikk', 'handler', f))));
  assert.strictEqual(filer.length, M.strategiIder('aksjer').length);
  assert.ok(filer.some(F => F.rader.length > 0), 'ingen handler');
  assert.ok(filer.every(F => F.grunner.every(g => !g.includes('Bitcoin'))));
  const H = JSON.parse(fs.readFileSync(path.join(mappe, 'aksjer', 'historikk', 'dager.json')));
  assert.ok(Object.values(H.ref).every(r => r.every(x => x != null)), 'kursen skal fylles inn i helgene');
  // Felles konto uten én aksje (alle unntatt én), med handlene bare for våre egne strategier.
  assert.strictEqual(ov.utvalg.length, M.AKSJER.length);
  const u = path.join(mappe, 'aksjer', 'historikk', 'utvalg', ov.utvalg[0].mappe);
  const UA = JSON.parse(fs.readFileSync(path.join(u, 'aar.json')));
  assert.strictEqual(UA.mynter.length, M.AKSJER.length - 1);
  assert.strictEqual(Object.keys(UA.strategier).length, M.strategiIder('aksjer').length);
  assert.ok(fs.readdirSync(path.join(u, 'handler')).every(f => f.startsWith('egen-')));
});

test('valutaene: omvendte kurser snus, feilkurser tas bort, og alle kan handles på Binance', async () => {
  const { utenFeilkurser, dagFor } = require('./aksjer.js');
  assert.ok(M.VALUTAER.every(v => v.binance && (v.omvendt ? v.binance === 'USDT' + v.ticker : v.binance === v.ticker + 'USDT')));
  assert.ok(M.AKSJER.every(a => a.ticker === 'EQNR' || a.binance === a.ticker + 'BUSDT'), 'alt unntatt Equinor skal kunne handles på Binance');
  assert.ok(M.VALUTAER.some(v => v.sym === M.VALUTA_MARKED));
  const r = [[1, 0, 0, 0, 18.2], [2, 0, 0, 0, 14.86], [3, 0, 0, 0, 18.17], [4, 0, 0, 0, 9], [5, 0, 0, 0, 9.1]];
  assert.deepStrictEqual(utenFeilkurser(r).map(x => x[0]), [1, 3, 4, 5]);   // devalueringen (dag 4) står
  assert.strictEqual(dagFor(Date.UTC(2026, 11, 17, 14, 30) / 1000, 'America/New_York'), Date.UTC(2026, 11, 17));
  assert.strictEqual(dagFor(Date.UTC(2026, 6, 16, 23, 0) / 1000, 'Europe/London'), Date.UTC(2026, 6, 17));
  assert.ok(M.forklaring(M.lagStrategi('egen-v1-1d'), 'valuta').join(' ').includes('euroen'));
});

test('lån: handler som om kontoen var større, med rente på det som lånes', () => {
  // 2 000 USD og 50 % lån: kan handle for 3 000 USD. Uten lån: 2 000 USD. Med 100 %: 4 000 USD.
  const st = M.lagStrategi('egen-v6-4h');
  const kjop = laan => {
    const c = M.risikoFor(M.medStandard({ startkapital: 2000, laan }), st, 1);
    return M.storrelse(M.nyKonto(c, 0), 100, 90, 2000, c);
  };
  naer(kjop(0), 2000 / 1.001, 0.01);
  naer(kjop(0.5), 3000 / 1.001, 0.01);
  naer(kjop(1), 4000 / 1.001, 0.01);
  // Med sju mynter får hver en sjudel av det større beløpet, og lånet blir aldri større enn 50 % av verdien ved kjøpet.
  const c7 = M.risikoFor(M.medStandard({ startkapital: 2000, laan: 0.5 }), st, 7), k7 = M.nyKonto(c7, 0);
  naer(M.storrelse(k7, 100, 90, 2000, c7), 3000 / 7, 0.01);
  k7.saldo.USDT = -900;                               // 900 lånt av en konto som er verdt 2 000
  naer(M.storrelse(k7, 100, 90, 2000, c7), 100 / 1.001, 0.01);
  k7.saldo.USDT = -1000;
  assert.strictEqual(M.storrelse(k7, 100, 90, 2000, c7), 0);
  // Strategier med risiko per handel: risikoen, grensen per mynt og reserven regnes av det større beløpet.
  const ema = M.lagStrategi('ema-kryss-1h'), cE = l => M.risikoFor(M.medStandard({ startkapital: 2000, laan: l }), ema);
  naer(M.storrelse(M.nyKonto(cE(0.5), 0), 100, 98, 2000, cE(0.5)) / M.storrelse(M.nyKonto(cE(0), 0), 100, 98, 2000, cE(0)), 1.5, 1e-9);

  // Renten: 10 % per år av det som er lånt, lagt til lånet. Uten lån (cfg.laan = 0) trekkes ingenting.
  const c = M.medStandard({ startkapital: 2000, laan: 0.5 });
  assert.strictEqual(c.laanRente, 0.1);
  const k = M.nyKonto(c, 0);
  k.saldo.USDT = -1000; k.saldo.BTC = 30;
  assert.strictEqual(M.gjeld(k), 1000);
  M.belastRente(k, { BTCUSDT: 100 }, 365 * 864e5, c);
  naer(k.saldo.USDT, -1100, 1e-9);
  naer(k.laanRente, 100, 1e-9);
  M.belastRente(k, { BTCUSDT: 100 }, 365 * 864e5, c);   // samme tidspunkt en gang til: ingen ny rente
  naer(k.saldo.USDT, -1100, 1e-9);
  const u = M.medStandard({ startkapital: 2000 }), ku = M.nyKonto(u, 0);
  ku.saldo.USDT = -1000;
  M.belastRente(ku, {}, 365 * 864e5, u);
  assert.strictEqual(ku.saldo.USDT, -1000);
  // Penger på kontoen er ikke lån, og dekningen er verdiene delt på lånet.
  k.saldo.USDT = 500;
  assert.strictEqual(M.gjeld(k), 0);
  assert.strictEqual(M.laanNivaa(k, { BTCUSDT: 100 }), Infinity);
  k.saldo.USDT = -1000;
  naer(M.laanNivaa(k, { BTCUSDT: 100 }), 3, 1e-9);
});

test('lån i backtest: større kjøp, lånet på hver handel, rente i regnskapet og tvangssalg', () => {
  const IV = 4 * 36e5, n = 900;
  // Jevn oppgang med små svingninger, så en trendstrategi kjøper og selger flere ganger.
  const lys = kunstigeLys(n, IV, 5);
  const data = { BTCUSDT: lys };
  const filtre = { BTCUSDT: { steg: 0, minVerdi: 1e-12 } };
  const st = M.lagStrategi('egen-v1-2-4h', { 'egen-v1-2-4h': { innLengde: 20, utLengde: 10, btcLengde: 50 } });
  const kjor = laan => M.backtest(data, M.flett(M.utenNodstopp(M.medStandard({ mynter: ['BTCUSDT'], startkapital: 1e6 })), { laan }), st, { filtre });
  const r0 = kjor(0), r5 = kjor(0.5);
  assert.ok(r0.stat.handler > 2, `bare ${r0.stat.handler} handler`);
  // Uten lån er alt som før: ingen lånefelt på handlene, tre tall per punkt i kurven og ingen lånestatistikk.
  assert.strictEqual(r0.laan, undefined);
  assert.ok(r0.handler.every(h => !('lan' in h)));
  assert.ok(r0.kurve.every(p => p.length === 3));
  assert.ok(r0.kurve.every(p => p[1] > 0));
  // Med 50 % lån er første kjøp 1,5 ganger så stort, og en tredel av det er lånt.
  const k0 = r0.handler[0], k5 = r5.handler[0];
  assert.strictEqual(k5.tid, k0.tid);
  naer(k5.verdi / k0.verdi, 1.5, 1e-6);
  naer(k5.lan, k5.verdi - 1e6, 1);
  // Lånet er betalt ned når alt er solgt, og renten er trukket fra kontoen (10 % per år av lånet mens det sto).
  const s5 = r5.handler.find(h => h.side === 'selg');
  assert.strictEqual(s5.lan, 0);
  assert.ok(r5.laan.rente > 0);
  naer(r5.kurve[r5.kurve.length - 1][3], r5.laan.rente, 1e-6);
  const aar = (s5.tid - k5.tid) / (365 * 864e5);
  assert.ok(r5.kurve.find(p => p[0] === s5.tid + IV)[3] >= k5.lan * 0.1 * aar * 0.99, 'renten for første handel mangler');
  assert.ok(r5.laan.maksAndel > 0.3 && r5.laan.maksAndel < 0.75, `størst lån ${r5.laan.maksAndel}`);
  assert.ok(r5.laan.minNivaa > 1.5 && r5.laan.tvang === 0);
  // Regnskapet går opp: verdien til slutt er startkapitalen pluss resultatet av handlene minus renten.
  const res = r5.handler.filter(h => h.side === 'selg').reduce((x, h) => x + h.resultat, 0);
  if (!Object.keys(r5.konto.posisjoner).length) naer(r5.kurve[r5.kurve.length - 1][1], 1e6 + res - r5.laan.rente, 1);
  // Gevinst og tap blir større med lån.
  assert.ok(Math.abs(r5.stat.avkastning) > Math.abs(r0.stat.avkastning));
  // Historikkfilene: handlene får kolonnen lan (lånet etter handelen som andel av kontoen før den), og døgntallene
  // får renten (r, ppm av verdien) og ls = [største lån, laveste dekning, tvangssalg]. Uten lån er formen som før.
  const Hm = require('./historikk.js');
  const F5 = Hm.tilHandler(r5, ['BTCUSDT'], 0), F0 = Hm.tilHandler(r0, ['BTCUSDT'], 0);
  assert.strictEqual(F5.kolonner[F5.kolonner.length - 1], 'lan');
  assert.ok(!F0.kolonner.includes('lan'));
  assert.ok(F0.rader.every(x => x.length === F0.kolonner.length) && F5.rader.every(x => x.length === F5.kolonner.length));
  naer(F5.rader[0][F5.kolonner.indexOf('lan')], k5.lan / 1e6, 1e-3);
  naer(F5.rader[0][F5.kolonner.indexOf('andel')], 1.5, 2e-3);
  assert.strictEqual(F5.rader.find(x => x[2] === 1)[F5.kolonner.indexOf('lan')], 0);
  const D = Math.floor(n * IV / 864e5), d5 = Hm.tilDager(r5, D, 0), d0 = Hm.tilDager(r0, D, 0);
  assert.strictEqual(d0.r, undefined);
  assert.strictEqual(d0.ls, undefined);
  assert.strictEqual(d5.r.length, D);
  assert.deepStrictEqual(d5.ls, [+r5.laan.maksAndel.toFixed(4), +r5.laan.minNivaa.toFixed(3), 0]);
  const H5 = { start: 0, dager: D, skala: Hm.SKALA, startkapital: 1e6, gebyr: r5.cfg.gebyr, slure: r5.cfg.slure, ref: { BTCUSDT: [] }, s: { x: d5 } };
  const p5 = M.periodeStat(H5, 'x', 0, D);
  naer(p5.rente, r5.kurve.filter(p => p[0] <= D * 864e5).pop()[3], Math.max(1, p5.rente * 0.02));
  assert.strictEqual(M.periodeStat({ start: 0, dager: D, skala: Hm.SKALA, startkapital: 1e6, gebyr: r0.cfg.gebyr, slure: r0.cfg.slure, ref: { BTCUSDT: [] }, s: { x: d0 } }, 'x', 0, D).rente, undefined);
  assert.strictEqual(typeof Hm.pakk(d5.r), 'string');

  // Tvangssalg: 100 % lån, ingen stopp, og kursen faller 60 % i ett lys. Da er verdiene mindre enn 1,1 ganger lånet,
  // og alt selges på kursen der dekningen var 1,1 (ikke på bunnen), så litt av kontoen er igjen.
  const fall = lys.slice(0, 400).map(x => Object.assign({}, x));
  const i0 = fall.findIndex(x => x.t === k0.tid) + 3;
  fall[i0].l = fall[i0].o * 0.4; fall[i0].c = fall[i0].o * 0.45;
  for (let i = i0 + 1; i < fall.length; i++) { const f = fall[i0].c / lys[i0].c; fall[i].o *= f; fall[i].h *= f; fall[i].l *= f; fall[i].c *= f; }
  const utenStopp = M.lagStrategi('egen-v1-2-4h', { 'egen-v1-2-4h': { innLengde: 20, utLengde: 10, btcLengde: 50, stoppAtr: 1e6 } });
  const rt = M.backtest({ BTCUSDT: fall }, M.flett(M.utenNodstopp(M.medStandard({ mynter: ['BTCUSDT'], startkapital: 1e6 })), { laan: 1 }), utenStopp, { filtre });
  const tv = rt.handler.find(h => h.grunn === M.TVANGSSALG);
  assert.ok(tv, 'fant ikke tvangssalget');
  assert.strictEqual(tv.tid, fall[i0].t);
  assert.strictEqual(rt.laan.tvang, 1);
  assert.strictEqual(tv.lan, 0);
  assert.ok(tv.pris > fall[i0].l * 1.2 && tv.pris < fall[i0].o, `tvangssalg til ${tv.pris}`);
  const etter = rt.kurve.find(p => p[0] === fall[i0].t + IV)[1];
  assert.ok(etter > 0 && etter < 0.2e6, `verdien etter tvangssalget: ${etter}`);
  // Uten lån overlever kontoen det samme fallet med mer enn en tredel igjen.
  const ru = M.backtest({ BTCUSDT: fall }, M.utenNodstopp(M.medStandard({ mynter: ['BTCUSDT'], startkapital: 1e6 })), utenStopp, { filtre });
  assert.ok(ru.kurve.find(p => p[0] === fall[i0].t + IV)[1] > 0.35e6);
});

test('historikk med lån: egne mapper per nivå, rente i døgntallene og lånet på handlene', async () => {
  const Hm = require('./historikk.js');
  assert.deepStrictEqual(M.LAAN_NIVAA, [25, 50, 100]);
  const KV = 15 * 60000, DAG = 864e5, mynter = ['AUSDT', 'BUSDT', 'CUSDT'], rader = {};
  mynter.forEach((m, i) => { rader[m] = kunstigeLys(60 * 96, KV, 11 + i).map(x => [x.t + Hm.START - 20 * DAG, x.o, x.h, x.l, x.c, x.v]); });
  const naa = Hm.START + 40 * DAG, ider = ['ema-kryss-1h', 'egen-v1-2-4h'];
  const m0 = fs.mkdtempSync(path.join(os.tmpdir(), 'laan-'));
  const les = fil => JSON.parse(fs.readFileSync(path.join(m0, 'historikk', fil), 'utf8'));
  const valg = { rader, mynter, ider, naa, lys: path.join(m0, 'lys'), laanNivaa: [50] };
  const ov = await Hm.kjor(m0, Object.assign({ tving: true }, valg));
  assert.deepStrictEqual(ov.laan, [50]);
  assert.deepStrictEqual(ov.laanBedt, [50]);
  // Uten lån er filene som før: ingen rente i døgntallene og ingen lånekolonne på handlene.
  const H0 = les('dager.json'), F0 = les('handler/egen-v1-2-4h.json');
  assert.strictEqual(H0.laan, undefined);
  assert.strictEqual(H0.s['egen-v1-2-4h'].r, undefined);
  assert.ok(!F0.kolonner.includes('lan'));
  assert.ok(fs.existsSync(path.join(m0, 'historikk', 'handler', 'ema-kryss-1h.json')));
  // Med lån: samme filer i laan-50/, med samme tidsstempel, og handlene bare for våre egne strategier.
  const A5 = les('laan-50/aar.json'), H5 = les('laan-50/dager.json'), F5 = les('laan-50/handler/egen-v1-2-4h.json'), S5 = les('laan-50/solo.json');
  assert.strictEqual(A5.laan, 50);
  assert.strictEqual(A5.laget, ov.laget);
  assert.strictEqual(A5.laanRente, 0.1);
  assert.strictEqual(H5.laan, 50);
  assert.deepStrictEqual(A5.utvalg.map(u => u.mappe), ov.utvalg.map(u => u.mappe));
  for (const u of A5.utvalg) assert.strictEqual(les(`laan-50/utvalg/${u.mappe}/aar.json`).laan, 50);
  assert.deepStrictEqual(fs.readdirSync(path.join(m0, 'historikk', 'laan-50', 'handler')), ['egen-v1-2-4h.json']);
  assert.deepStrictEqual(fs.readdirSync(path.join(m0, 'historikk', 'laan-50', 'handler-solo')), ['egen-v1-2-4h.json']);
  assert.ok(les('laan-50/handler-solo/egen-v1-2-4h.json').kolonner.includes('lan'));
  const D = A5.dager, id = 'ema-kryss-1h';
  assert.strictEqual(F5.kolonner[F5.kolonner.length - 1], 'lan');
  // Tallene med lån er andre enn uten (kjøpene er halvannen gang så store), og renten summeres i periodeStat.
  const s5 = M.periodeStat(H5, id, 0, D), s0 = M.periodeStat(H0, id, 0, D);
  assert.ok(s0.handler > 3, `bare ${s0.handler} handler`);
  assert.strictEqual(s0.rente, undefined);
  assert.ok(s5.rente >= 0);
  assert.notStrictEqual(s5.avkastning, s0.avkastning);
  assert.ok(s5.gebyr > s0.gebyr * 1.2, 'kjøpene er ikke større med lån');
  naer(A5.strategier[id].hele.avkastning, s5.avkastning, 1e-5);
  assert.strictEqual(H5.s[id].ls.length, 3);
  assert.ok(H5.s[id].ls[0] <= 0.75, `størst lån ${H5.s[id].ls[0]}`);
  // Hver mynt alene har også rente og lånetall, og delStat summerer renten.
  assert.ok(S5.s[id].AUSDT.ls && typeof S5.s[id].AUSDT.r === 'string');
  assert.ok(M.delStat(S5, id, mynter, 0, D).rente >= 0);
  assert.strictEqual(M.delStat(les('solo.json'), id, mynter, 0, D).rente, undefined);
  // En ny kjøring innen 20 timer hopper over seg selv, men ikke når et lånenivå mangler eller er eldre.
  assert.strictEqual(await Hm.kjor(m0, Object.assign({}, valg, { naa: naa + 1000 })), null);
  assert.ok(await Hm.kjor(m0, Object.assign({}, valg, { naa: naa + 1000, laanNivaa: [50, 100] })));
  assert.ok(fs.existsSync(path.join(m0, 'historikk', 'laan-100', 'aar.json')));
  // Et nivå som ikke lenger er med, ryddes bort.
  assert.ok(await Hm.kjor(m0, Object.assign({}, valg, { naa: naa + 2000, laanNivaa: [50], tving: true })));
  assert.ok(!fs.existsSync(path.join(m0, 'historikk', 'laan-100')));
});

test('historikk for en annen børs: egen mappe med børsens gebyr, og lavere avkastning', async () => {
  const Hm = require('./historikk.js');
  assert.deepStrictEqual(M.BORS_EKSTRA, ['nexo']);
  assert.strictEqual(M.BORSER.binance.taker, 0.001);
  assert.strictEqual(M.BORSER.nexo.taker, 0.004);
  const KV = 15 * 60000, DAG = 864e5, mynter = ['AUSDT', 'BUSDT', 'CUSDT'], rader = {};
  mynter.forEach((m, i) => { rader[m] = kunstigeLys(60 * 96, KV, 11 + i).map(x => [x.t + Hm.START - 20 * DAG, x.o, x.h, x.l, x.c, x.v]); });
  const naa = Hm.START + 40 * DAG, ider = ['ema-kryss-1h', 'egen-v1-2-4h'];
  const m0 = fs.mkdtempSync(path.join(os.tmpdir(), 'bors-'));
  const les = fil => JSON.parse(fs.readFileSync(path.join(m0, 'historikk', fil), 'utf8'));
  const valg = { rader, mynter, ider, naa, lys: path.join(m0, 'lys'), laanNivaa: [50], borser: ['nexo'] };
  const ov = await Hm.kjor(m0, Object.assign({ tving: true }, valg));
  assert.deepStrictEqual(ov.borser, ['nexo']);
  assert.deepStrictEqual(ov.borsBedt, ['nexo']);
  assert.deepStrictEqual(ov.laan, [50]);
  // Hovedmappen er uendret av at en børs er lagt til: Binance-gebyret, og ingen merking.
  const H0 = les('dager.json'), A0 = les('aar.json');
  assert.strictEqual(H0.gebyr.taker, 0.001);
  assert.strictEqual(H0.bors, undefined);
  // bors-nexo/: samme filer og tidsstempel, gebyret til Nexo Pro, ingen lån, handlene bare for våre egne på 4 timer.
  const An = les('bors-nexo/aar.json'), Hn = les('bors-nexo/dager.json'), Sn = les('bors-nexo/solo.json');
  assert.strictEqual(An.bors, 'nexo');
  assert.strictEqual(An.laget, ov.laget);
  assert.strictEqual(An.gebyr.taker, 0.004);
  assert.strictEqual(Hn.gebyr.taker, 0.004);
  assert.strictEqual(Hn.bors, 'nexo');
  assert.strictEqual(Hn.laan, undefined);
  assert.strictEqual(Sn.gebyr.taker, 0.004);
  assert.strictEqual(An.laan, undefined);
  assert.ok(!fs.existsSync(path.join(m0, 'historikk', 'bors-nexo', 'laan-50')), 'lån regnes ikke ut for den andre børsen');
  assert.deepStrictEqual(An.utvalg.map(u => u.mappe), ov.utvalg.map(u => u.mappe));
  for (const u of An.utvalg) assert.strictEqual(les(`bors-nexo/utvalg/${u.mappe}/aar.json`).bors, 'nexo');
  assert.deepStrictEqual(fs.readdirSync(path.join(m0, 'historikk', 'bors-nexo', 'handler')), ['egen-v1-2-4h.json']);
  assert.ok(!les('bors-nexo/handler/egen-v1-2-4h.json').kolonner.includes('lan'));
  // Samme handler, men fire ganger så høyt gebyr: mer betalt i gebyr og lavere avkastning, også for kjøp og hold.
  const D = An.dager, id = 'ema-kryss-1h';
  const sn = M.periodeStat(Hn, id, 0, D), s0 = M.periodeStat(H0, id, 0, D);
  assert.ok(s0.handler > 3, `bare ${s0.handler} handler`);
  assert.ok(sn.gebyr > s0.gebyr * 3 && sn.gebyr < s0.gebyr * 4.5, `gebyr ${s0.gebyr} og ${sn.gebyr}`);
  assert.ok(sn.avkastning < s0.avkastning, `${sn.avkastning} mot ${s0.avkastning}`);
  assert.ok(sn.refAvkastning < s0.refAvkastning);
  naer((1 + sn.refAvkastning) / (1 + s0.refAvkastning), 0.996 / 0.999, 1e-9);
  naer(An.strategier[id].hele.avkastning, sn.avkastning, 1e-5);
  assert.ok(M.delStat(Sn, id, mynter, 0, D).avkastning < M.delStat(les('solo.json'), id, mynter, 0, D).avkastning);
  assert.strictEqual(A0.strategier[id].hele.avkastning > An.strategier[id].hele.avkastning, true);
  // En ny kjøring innen 20 timer hopper over seg selv, men ikke når børsen mangler. En børs som er tatt ut, ryddes bort.
  assert.strictEqual(await Hm.kjor(m0, Object.assign({}, valg, { naa: naa + 1000 })), null);
  assert.ok(await Hm.kjor(m0, Object.assign({}, valg, { naa: naa + 2000, borser: [] })));
  assert.ok(!fs.existsSync(path.join(m0, 'historikk', 'bors-nexo')));
  assert.ok(fs.existsSync(path.join(m0, 'historikk', 'laan-50', 'aar.json')));
});

test('hurtigveiene gir samme svar: glidende topp og bunn, Bitcoin-filteret og gjenbrukte kjøpssignaler', () => {
  // Glidende høyeste og laveste mot den enkle utregningen, også med like verdier etter hverandre.
  let frø = 7;
  const tilf = () => (frø = (frø * 1103515245 + 12345) % 2147483648) / 2147483648;
  const v = Array.from({ length: 600 }, (x, i) => (i % 37 < 5 ? 10 : Math.round(tilf() * 50)));
  for (const n of [1, 2, 7, 40, 100]) {
    const h = M.hoyesteFor(v, n), l = M.lavesteFor(v, n);
    for (let i = 0; i < v.length; i++) {
      if (i < n) { assert.ok(h[i] == null && l[i] == null); continue; }
      assert.strictEqual(h[i], Math.max(...v.slice(i - n, i)), `høyeste ${n} ${i}`);
      assert.strictEqual(l[i], Math.min(...v.slice(i - n, i)), `laveste ${n} ${i}`);
    }
  }
  // Bitcoin-filteret: likt med og uten stigende tid (pekere eller tabell), og null der Bitcoin mangler lys.
  const iv = 144e5, btc = kunstigeLys(1500, iv), mynt = kunstigeLys(1500, iv).slice(200).filter((x, i) => i % 97 !== 5);
  const st = M.lagStrategi('egen-v6-4h');
  const I = M.indikatorer(st, mynt, 'TESTUSDT', { TESTUSDT: mynt, BTCUSDT: btc });
  const e6 = M.ema(btc.map(x => x.c), 600), e4 = M.ema(btc.map(x => x.c), 400), plass = new Map(btc.map((x, i) => [x.t, i]));
  mynt.forEach((x, i) => {
    const j = plass.get(x.t);
    assert.strictEqual(I.btcOk[i], e6[j] == null ? null : btc[j].c > e6[j], 'btcOk ' + i);
    assert.strictEqual(I.btcSvak[i], e4[j] == null ? null : btc[j].c < e4[j], 'btcSvak ' + i);
  });
  const snudd = mynt.slice().reverse(), Is = M.indikatorer(st, snudd, 'TESTUSDT', { TESTUSDT: snudd, BTCUSDT: btc });
  assert.deepStrictEqual(Is.btcOk.slice().reverse(), I.btcOk);
  const kort = btc.slice(0, 900), Ik = M.indikatorer(st, mynt, 'TESTUSDT', { TESTUSDT: mynt, BTCUSDT: kort });
  assert.ok(Ik.btcOk.slice(-100).every(x => x === null) && Ik.btcOk.some(x => x !== null));
  // Et nytt siste lys i samme liste gir ny utregning (boten og dashbordet oppdaterer det siste lyset).
  const btc2 = btc.map(x => Object.assign({}, x)), sisteFor = M.indikatorer(st, btc2, 'BTCUSDT', { BTCUSDT: btc2 }).btcOk[btc2.length - 1];
  btc2[btc2.length - 1].c = sisteFor ? btc2[btc2.length - 1].c * 0.01 : btc2[btc2.length - 1].c * 100;
  assert.strictEqual(M.indikatorer(st, btc2, 'BTCUSDT', { BTCUSDT: btc2 }).btcOk[btc2.length - 1], !sisteFor);

  // Kjøpssignalene som huskes fra én kjøring, gir nøyaktig samme handler og kurve i den neste (felles konto og alene).
  const data = { AUSDT: kunstigeLys(3000, 36e5), BUSDT: kunstigeLys(3000, 36e5).map(x => Object.assign({}, x, { c: x.c * 1.01, h: x.h * 1.02 })) };
  const cfgT = { mynter: ['AUSDT', 'BUSDT'] }, filtre = { AUSDT: { steg: 0, minVerdi: 1e-12 }, BUSDT: { steg: 0, minVerdi: 1e-12 } };
  for (const id of ['ema-kryss-1h', 'skilpadde-1h', 'utbrudd-1h']) {
    const s1 = M.lagStrategi(id), ind = { AUSDT: M.indikatorer(s1, data.AUSDT, 'AUSDT', data), BUSDT: M.indikatorer(s1, data.BUSDT, 'BUSDT', data) };
    const uten = M.backtest(data, cfgT, s1, { filtre, ind }), signaler = {};
    const med = M.backtest(data, cfgT, s1, { filtre, ind, signaler }), igjen = M.backtest(data, cfgT, s1, { filtre, ind, signaler });
    assert.ok(uten.handler.length > 4, id + ': for få handler i prøven');
    assert.deepStrictEqual(med.handler, uten.handler, id);
    assert.deepStrictEqual(igjen.handler, uten.handler, id);
    assert.deepStrictEqual(igjen.kurve, uten.kurve, id);
    assert.ok(signaler.AUSDT.some(x => x === null) && signaler.AUSDT.some(x => x && x.kjop), id + ': signalene ble ikke husket');
    const solo = M.soloStrategi(id), aUten = M.backtest({ AUSDT: data.AUSDT }, cfgT, solo, { filtre, ind: { AUSDT: ind.AUSDT } });
    const aMed = M.backtest({ AUSDT: data.AUSDT }, cfgT, solo, { filtre, ind: { AUSDT: ind.AUSDT }, signaler });
    assert.deepStrictEqual(aMed.handler, aUten.handler, id + ' alene');
    assert.deepStrictEqual(aMed.kurve, aUten.kurve, id + ' alene');
  }
});

// Testene for ekte handel i nettleseren (mot liksom-børsen på denne maskinen) kjøres sammen med resten.
require('./test-ekte.js');
