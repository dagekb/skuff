// Prøver sjakken i ekte nettlesere mot den ekte romtjenesten. Kjør: node spill/sjakk/test.js [parti|gjenoppta|faner|brudd|lenke|pc|laas]
// Trenger Playwright og webhotell/onskeliste på port 8099 (php -S), med varsel_opphav = http://localhost:<SIDEPORT, vanligvis 8098> i _config.php.
// Hver «enhet» er en egen nettleserøkt. Uten navn kjøres alle samtidig.
const http = require('http'), fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const ROT = path.join(__dirname, '../..'), PORT = +(process.env.SIDEPORT || 8098), SIDE = `http://localhost:${PORT}/spill/sjakk/`;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
const HASH = /spill: \{[^}]*hash: "([0-9a-f]+)"/.exec(fs.readFileSync(ROT + '/pinmur.js', 'utf8'))[1];
let nettleser;
const ny = async (navn, ut) => { // en test: egne enheter og egne feilmeldinger
  const feil = [], logg = [];
  const ok = (c, m) => { if (!c) throw Error(m); logg.push('  ok  ' + m); };
  const enhet = async (valg = {}) => {
    const ctx = valg.ctx || await nettleser.newContext({ viewport: { width: 390, height: 844 }, ...valg });
    if (!valg.ctx) { await ctx.route(/fonts\.(googleapis|gstatic)/, r => r.abort()); if (!valg.laast) await ctx.addInitScript(h => localStorage.setItem('skuff_pin_spill', h), HASH); }
    const p = await ctx.newPage(); p.ctx = ctx;
    p.on('pageerror', e => feil.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/ERR_FAILED|ERR_INTERNET|40\d/.test(m.text())) feil.push(m.text()); });
    await p.goto(SIDE + (valg.sok || '')); return p;
  };
  try { await ut({ ok, enhet }); ok(!feil.length, 'ingen feil i nettleseren ' + feil.join(' | ')); } catch (e) { logg.push('  FEIL ' + e.message.slice(0, 600)); process.exitCode = 1; }
  console.log(navn + '\n' + logg.join('\n'));
};
const vent = (p, t) => p.waitForFunction(x => document.getElementById('status').textContent.includes(x), t, { timeout: 15000 });
const felt = s => (+s[1] - 1) * 16 + 'abcdefgh'.indexOf(s[0]);
const trekk = async (p, u) => {
  await p.click(`#brett button[data-s="${felt(u)}"]`); await p.click(`#brett button[data-s="${felt(u.slice(2))}"]`);
  if (u[4]) await p.click(`#promo button[aria-label="${{ q: 'dronning', r: 'tårn', b: 'løper', n: 'springer' }[u[4]]}"]`);
};
const antall = p => p.locator('#trekk [data-n]').count();
const spill = async (a, b, l) => { let i = await antall(a); for (const [k, u] of l.split(' ').entries()) { const [x, y] = k % 2 ? [b, a] : [a, b]; await trekk(x, u); i++; await y.waitForFunction(n => document.querySelectorAll('#trekk [data-n]').length === n, i, { timeout: 8000 }); } };
const lag = async (v, navn = 'Kari') => { await v.click('#fVenn'); await v.fill('#navn', navn); await v.click('#romfarge [data-v=w]'); await v.click('#lagRom'); await vent(v, 'Venter på motspiller'); return (await v.textContent('#kodevis')).replace(/\D/g, ''); };
const bli = async (g, kode, navn) => { await g.click('#fVenn'); await g.fill('#navn', navn); await g.fill('#kode', kode); await g.click('#kodeskjema button'); };
const par = async (enhet, a, b) => { const v = await enhet(a), g = await enhet(b), kode = await lag(v); await bli(g, kode, 'Ola <b>'); await vent(v, 'Din tur'); await vent(g, 'Venter på Kari'); return { v, g, kode }; };

const T = {
  async parti({ ok, enhet }) {
    const { v, g, kode } = await par(enhet); await spill(v, g, 'f2f3 e7e5 g2g4 d8h4'); await vent(g, 'Du vant'); await vent(v, 'Ola b vant'); ok(true, 'matt vises hos begge');
    const s = await enhet(); await bli(s, kode, 'Eva'); await vent(s, 'Svart vant'); ok(await s.isHidden('#omkamp'), 'tredje person ser på uten knapper');
    await v.click('#omkamp'); await g.waitForFunction(() => document.getElementById('omkamp').textContent === 'Godta omkamp'); await g.click('#omkamp'); await vent(g, 'Din tur'); await vent(v, 'Venter på Ola'); ok(true, 'omkamp bytter farger');
    await spill(g, v, 'e2e4 e7e5 g1f3'); await vent(s, 'Svart er i trekket'); await g.click('#remis'); await v.waitForSelector('#tilbud:not([hidden])'); await v.click('#avslaa'); ok(await v.isHidden('#tilbud'), 'avslå remis');
    await trekk(v, 'b8c6'); await vent(g, 'Din tur'); await v.click('#remis'); await g.waitForSelector('#tilbud:not([hidden])'); await g.click('#godta'); await vent(v, 'Remis'); await vent(g, 'Remis'); ok(true, 'remis avtalt');
    await Promise.all([g.click('#omkamp'), v.click('#omkamp')]); await vent(v, 'Din tur'); await trekk(v, 'd2d4'); await vent(g, 'Din tur'); ok(true, 'omkamp når begge trykker samtidig');
    await g.click('#giopp2'); await g.click('#giopp2'); await vent(v, 'Du vant'); await vent(g, 'Kari vant'); ok(true, 'gi opp');
  },
  async gjenoppta({ ok, enhet }) {
    const { v, g, kode } = await par(enhet); await spill(v, g, 'e2e4 c7c5 g1f3'); await g.reload(); await vent(g, 'Din tur'); ok(await antall(g) === 3, 'motspiller laster på nytt og fortsetter'); await trekk(g, 'd7d6'); await vent(v, 'Din tur');
    const ctx = v.ctx; await v.close(); await g.waitForFunction(() => document.getElementById('oppe').textContent.includes('ikke her nå'), null, { timeout: 25000 }); ok(true, 'den som lukker siden, vises som borte');
    const v2 = await enhet({ ctx }); await v2.click('#romliste button'); await vent(v2, 'Din tur'); await trekk(v2, 'd2d4'); await vent(g, 'Din tur'); ok(true, 'åpner igjen fra «Fortsett i et rom» og spiller videre');
    await v2.ctx.close(); await g.waitForFunction(() => document.getElementById('oppe').textContent.includes('ikke her nå'), null, { timeout: 25000 });
    const ny = await enhet(); await bli(ny, kode, 'kari'); await vent(ny, 'Venter på Ola'); await trekk(g, 'c5d4'); await vent(ny, 'Din tur'); await trekk(ny, 'f3d4'); await vent(g, 'Din tur'); ok(true, 'ny mobil, samme navn: får plassen tilbake');
    const f = await enhet(); await bli(f, '00000', 'X'); await f.waitForSelector('#nettfeil:not([hidden])'); ok((await f.textContent('#nettfeil')).includes('Finner ikke'), 'feil kode gir beskjed');
  },
  async faner({ ok, enhet }) {
    const a = await enhet(), { v, g } = await par(enhet, { ctx: a.ctx }, { ctx: a.ctx }); await spill(v, g, 'e2e4 e7e5'); await v.reload(); await vent(v, 'Din tur'); await trekk(v, 'g1f3'); await vent(g, 'Din tur'); ok(true, 'to faner i samme nettleser er to spillere');
  },
  async brudd({ ok, enhet }) {
    const { v, g } = await par(enhet); await spill(v, g, 'e2e4 e7e5'); await v.ctx.setOffline(true); await trekk(v, 'g1f3'); await v.waitForSelector('#kontakt:not([hidden])', { timeout: 15000 }); ok(await antall(g) === 2, 'uten nett: beskjed, og trekket er ikke framme');
    await v.ctx.setOffline(false); await vent(g, 'Din tur'); await v.waitForSelector('#kontakt', { state: 'hidden' }); ok(await antall(g) === 3, 'trekket sendes når nettet er tilbake');
    await g.ctx.setOffline(true); await trekk(g, 'b8c6'); await g.waitForTimeout(300); await g.ctx.setOffline(false); await g.reload(); await vent(v, 'Din tur'); ok(await antall(v) === 4, 'siden lastet på nytt før trekket ble sendt: det går ikke tapt');
    // En som jukser, kan bare ødelegge for seg selv
    const plass = p => p.evaluate(() => { const [kode, r] = Object.entries(JSON.parse(localStorage['skuff-sjakk-rom']))[0]; return { kode, nokkel: (r.h || r.j).nokkel }; }), a = await plass(v), b = await plass(g); ok(a.kode === b.kode && a.nokkel !== b.nokkel, 'hver spiller har sin egen nøkkel');
    const jukse = (m, s) => g.evaluate(async ([b, m, s]) => (await fetch(`http://${location.hostname}:8099/sjakkrom.php`, { method: 'POST', body: new URLSearchParams({ gjor: 'spill', ...b, halv: JSON.stringify({ n: '', g: 1, m, q: false, d: -1, a: false, s }) }) })).json(), [b, m, s]);
    ok((await jukse('e2e4 e7e5 g1f3 b8c6 h2h4 a7a6', 500)).ok === false, 'tjenesten nekter trekk på vegne av motstanderen');
    ok((await jukse('e2e4 e7e5', 501)).ok === false, 'tjenesten nekter å ta tilbake et trekk som er spilt');
    await trekk(v, 'f1b5'); await vent(g, 'Din tur'); ok(true, 'partiet går videre etter juksforsøkene');
    // Selv om tjenesten skulle slippe det gjennom, godtar ikke siden trekk som er mine
    await v.route(/sjakkrom/, async rute => { const svar = await rute.fetch(), d = await svar.json(); if (d.j) { d.j.m = 'e2e4 e7e5 g1f3 b8c6 f1b5 a7a6 h2h4 h7h6'; d.j.s = 900; } await rute.fulfill({ response: svar, json: d }); });
    await trekk(g, 'g8f6'); await v.waitForTimeout(2500); ok(!(await v.textContent('#trekk')).includes('h4'), 'siden nekter det også');
  },
  async lenke({ ok, enhet }) {
    const v = await enhet(), kode = await lag(v), g = await enhet({ sok: '?rom=' + kode }); ok(!g.url().includes('rom='), 'koden fjernes fra adressen'); ok((await g.inputValue('#kode')).replace(' ', '') === kode, 'lenken fyller ut koden'); await g.fill('#navn', 'Ola'); await g.click('#kodeskjema button'); await vent(v, 'Din tur'); ok(true, 'ble med fra lenken'); await vent(g, 'Venter på Kari');
    await g.click('#forlat'); await g.click('#forlat'); await g.waitForSelector('#lobby:not([hidden])'); ok(true, 'forlat rommet');
  },
  async laas({ ok, enhet }) {
    const p = await enhet({ laast: true, sok: '?rom=12345' }); await p.waitForSelector('#pinmur'); ok(await p.isHidden('#brett') && p.url().includes('rom=12345'), 'pinkode-muren vises, og lenken overlever til koden er skrevet');
    const m = await enhet({ colorScheme: 'dark' }), farge = () => m.evaluate(() => getComputedStyle(document.body).backgroundImage), a = await farge(); await m.click('[data-temabryter]'); const b = await farge(); ok(a !== b, 'temabryteren virker'); ok(await m.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'ingen vannrett rulling på mobil');
  },
  async pc({ ok, enhet }) {
    const p = await enhet(); await p.click('#tips'); await p.waitForSelector('#brett .hint', { timeout: 20000 }); ok(true, 'tips'); await trekk(p, 'e2e4'); await vent(p, 'Din tur'); ok(await antall(p) === 2, 'maskinen svarer'); await p.reload(); ok(await antall(p) === 2, 'partiet huskes'); await p.click('#angre'); ok(await antall(p) === 0, 'angre');
    const sett = async (t, nivaa) => { await p.evaluate(([t, nivaa]) => { const o = JSON.parse(localStorage['skuff-sjakk-v1']); o.pc = { trekk: t.split(' '), farge: 'w', valg: 'w', nivaa, opp: false }; localStorage['skuff-sjakk-v1'] = JSON.stringify(o); }, [t, nivaa]); await p.reload(); };
    await sett('a2a4 b7b5 a4b5 a7a6 b5a6 c8b7 a6b7 h7h6', 0); await trekk(p, 'b7a8n'); ok((await p.textContent('#trekk')).includes('bxa8=S'), 'bondeforvandling til springer'); await vent(p, 'Din tur');
    await sett('e2e4 e7e5 g1f3 b8c6 f1c4 f8c5', 4); await trekk(p, 'e1g1'); ok((await p.textContent('#trekk')).includes('O-O'), 'rokade'); await vent(p, 'Din tur');
    await p.click('#giopp'); await p.click('#giopp'); await vent(p, 'Datamaskinen vant'); await p.click('#pcfarge [data-v=b]'); await p.click('#nytt'); await vent(p, 'Din tur'); ok(await antall(p) === 1, 'svart: maskinen begynner');
  },
};
module.exports = { trekk, vent, SIDE, HASH };
if (require.main === module) (async () => {
  const tjener = http.createServer((q, s) => { let f = path.join(ROT, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html'; fs.readFile(f, (e, d) => { s.writeHead(e ? 404 : 200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream' }); s.end(d || ''); }); }).listen(PORT);
  nettleser = await chromium.launch();
  const hva = process.argv.slice(2); await Promise.all((hva.length ? hva : Object.keys(T)).map(n => ny(n, T[n])));
  await nettleser.close(); tjener.close();
})();
