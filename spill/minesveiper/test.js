// Prøver Minesveiper. Kjør: node spill/minesveiper/test.js [motor|tjeneste|parti|bombe|gjenoppta|faner|brudd|lenke|pc|finger|laas]
// «motor» trenger ingenting. Resten trenger webhotell/onskeliste på port 8099 (php -S) med varsel_opphav = http://localhost:8098 i
// _config.php, og Playwright. Hver «enhet» er en egen nettleserøkt. Uten navn kjøres alle samtidig.
const http = require('http'), fs = require('fs'), path = require('path'), M = require('./motor.js');
const ROT = path.join(__dirname, '../..'), PORT = +(process.env.SIDEPORT || 8098), VERT = `http://localhost:${PORT}`, SIDE = VERT + '/spill/minesveiper/', API = 'http://localhost:8099/minerom.php';
const HASH = /spill: \{[^}]*hash: "([0-9a-f]+)"/.exec(fs.readFileSync(ROT + '/pinmur.js', 'utf8'))[1];
const kall = async f => (await fetch(API, { method: 'POST', headers: { Origin: VERT }, body: new URLSearchParams(f) })).json(), sov = ms => new Promise(r => setTimeout(r, ms));
let nettleser;
const en = async navn => {
  const feil = [], logg = [], ok = (c, m) => { if (!c) throw Error(m); logg.push('  ok  ' + m); };
  const enhet = async (valg = {}) => {
    const ctx = valg.ctx || await nettleser.newContext({ viewport: { width: 390, height: 844 }, ...valg });
    if (!valg.ctx) { await ctx.route(/fonts\.(googleapis|gstatic)/, r => r.abort()); if (!valg.laast) await ctx.addInitScript(h => localStorage.setItem('skuff_pin_spill', h), HASH); }
    const p = await ctx.newPage(); p.ctx = ctx; p.on('pageerror', e => feil.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/ERR_FAILED|ERR_INTERNET|40\d/.test(m.text())) feil.push(m.text()); });
    await p.goto(SIDE + (valg.sok || '')); return p;
  };
  try { await T[navn]({ ok, enhet }); ok(!feil.length, 'ingen feil i nettleseren ' + feil.join(' | ')); } catch (e) { logg.push('  FEIL ' + e.message.slice(0, 600)); process.exitCode = 1; }
  console.log(navn + '\n' + logg.join('\n'));
};
const status = (p, t, ms = 15000) => p.waitForFunction(x => document.getElementById('status').textContent.includes(x), t, { timeout: ms });
const rom = p => p.evaluate(() => { const [kode, r] = Object.entries(JSON.parse(localStorage['skuff-mine-rom']))[0]; return { kode, nokkel: (r.h || r.j).nokkel }; });
const antall = p => p.evaluate(() => document.querySelectorAll('#brett .r:not(.sk)').length), poeng = p => p.evaluate(() => [0, 1].map(i => +document.querySelector(`#lag${i} strong`).textContent));
const kart = async kode => { const { execFileSync } = require('child_process'); return execFileSync('mariadb', ['-S', process.env.SOKKEL || '/tmp/sjakktest.sock', '-uroot', process.env.DB || 'sjakktest', '-Ne', `SELECT kart FROM mi_rom WHERE kode='${+kode}'`]).toString().trim(); }; // fasiten, rett fra testdatabasen
const finn = async (p, k, mine) => { await klar(p); const sk = await p.evaluate(() => [...document.querySelectorAll('#brett .r')].map(r => r.classList.contains('sk'))); return [...k].findIndex((c, i) => sk[i] && (mine ? c === 'x' : /[1-8]/.test(c))); };
const klar = p => p.waitForFunction(() => document.getElementById('brett').classList.contains('kan'), null, { timeout: 15000 });
const trykk = async (p, i) => { await klar(p); await p.click(`#brett [data-i="${i}"]`); };
const lag = async (v, valg = 's') => { await v.click('#fVenn'); await v.fill('#navn', 'Kari'); await v.click(`#romstr [data-v=${valg}]`); await v.click('#romstart [data-v=h]'); await v.click('#lagRom'); await status(v, 'Venter på motspiller'); return (await v.textContent('#kodevis')).replace(/\D/g, ''); };
const bli = async (g, kode, navn) => { await g.click('#fVenn'); await g.fill('#navn', navn); await g.fill('#kode', kode); await g.click('#kodeskjema button'); };
const par = async (enhet, a, b, str) => { const v = await enhet(a), g = await enhet(b), kode = await lag(v, str); await bli(g, kode, 'Ola <b>'); await status(v, 'Din tur'); await status(g, 'Venter på Kari'); return { v, g, kode, k: await kart(kode) }; };
const like = async (a, b, m) => { for (let i = 0; i < 40; i++) { const [x, y] = await Promise.all([a, b].map(p => p.evaluate(() => [...document.querySelectorAll('#brett .r')].map(r => r.className.replace(/ (ny|fant|siste|sikte|omr|venter|hint)/g, '')).join()))); if (x === y) return; await sov(200); } throw Error('brettene er ulike: ' + m); };

const T = {
  // Sannsynlighetene mot full opptelling på et lite brett, og at nivåene slår hverandre
  async motor({ ok }) {
    M.STR.t = { b: 4, m: 5 }; const alle = [], nb = M.naboer(4); (function f(a, i) { if (a.length === 5) return alle.push(new Set(a)); for (let j = i; j < 16; j++) f([...a, j], j + 1); })([], 0); let verst = 0, n = 0;
    for (let r = 0; r < 40; r++) { const k = M.lagKart('t'), s = new M.Stilling('t', 0); while (s.vinner < 0) {
      const a = M.analyser(s), tell = new Array(16).fill(0); let N = 0; for (const c of alle) if (s.brett.every((v, i) => v === -1 || (v >= 9 ? c.has(i) : !c.has(i) && nb[i].filter(x => c.has(x)).length === v))) { N++; for (const i of c) tell[i]++; }
      s.brett.forEach((v, i) => { if (v === -1) { verst = Math.max(verst, Math.abs(a.p[i] - tell[i] / N)); n++; } }); const sk = s.brett.map((v, i) => v === -1 ? i : -1).filter(i => i >= 0); s.gjor(String(sk[Math.floor(Math.random() * sk.length)]), k); } }
    ok(verst < 1e-9, `sjansene er nøyaktige (${n} ruter mot full opptelling)`); let gitt = 0, maks = 0, tid = Date.now();
    for (const [a, b, ant] of [[1, 0, 40], [2, 1, 60], [3, 2, 80], [4, 3, 60]]) { let v = 0; for (let i = 0; i < ant; i++) { const k = M.lagKart('l'), s = new M.Stilling('l', i % 2); while (s.vinner < 0) { if (!M.analyser(s)) gitt++; const t0 = Date.now(), x = M.velg(M.synlig(s), s.tur ? b : a).trekk; maks = Math.max(maks, Date.now() - t0); if (!s.gjor(x, k)) throw Error('ulovlig ' + x); } if (!s.vinner) v++; } ok(v > ant / 2, `${M.NIVAA[a].navn} slår ${M.NIVAA[b].navn} ${v}–${ant - v}`); }
    ok(!gitt, `regner alltid nøyaktig, lengste tenketid ${maks} ms`);
  },
  // Tilfeldige partier rett mot tjenesten: PHP og motor.js skal være enige etter hvert trekk, og ingenting skjult skal røpes
  async tjeneste({ ok }) {
    let n = 0, nei = 0; const p_ = (c, m) => { if (!c) throw Error(m); };
    await Promise.all([0, 1, 2, 3].map(async w => { for (let p = 0; p < 3; p++) {
      const str = p % 2 ? 's' : 'l', h = await kall({ gjor: 'lag', navn: 'A', str, start: '?' }), j = await kall({ gjor: 'med', kode: h.kode, navn: 'B' }), N = { h: h.nokkel, j: j.nokkel }; let d = j;
      for (let g = 1; g <= 2; g++) {
        const s = new M.Stilling(str, d.start === 'h' ? 0 : 1); p_(/^\.+$/.test(d.kart), 'nytt kart skal være skjult');
        while (s.vinner < 0) {
          const r = 'hj'[s.tur], a = 'jh'[s.tur], x = M.velg(M.synlig(s), 1 + (n + w) % 3).trekk, f = { gjor: 'trekk', kode: h.kode, g, nr: s.antall };
          if (Math.random() < .08) { p_(!(await kall({ ...f, nokkel: N[a], t: x })).ok, 'feil spiller fikk flytte'); nei++; } if (Math.random() < .08 && !s.kanBombe()) { p_(!(await kall({ ...f, nokkel: N[r], t: 'b10' })).ok, 'ulovlig bombe'); nei++; }
          d = await kall({ ...f, nokkel: N[r], t: x }); p_(d.ok, 'trekk ' + JSON.stringify(d)); if (Math.random() < .1) { const e = await kall({ ...f, nokkel: N[r], t: x }); p_(e.ok && e.v === d.v && e.trekk === d.trekk, 'samme trekk talt to ganger'); }
          p_(s.gjor(x, d.kart), 'motoren sa nei til ' + x); n++; p_(d.poeng.h === s.poeng[0] && d.poeng.j === s.poeng[1] && (s.vinner < 0 ? d.vinner === '' && d.tur === 'hj'[s.tur] : d.vinner === 'hj'[s.vinner]), 'poeng eller tur er ulik');
          if (s.vinner < 0) s.brett.forEach((v, i) => p_((v === -1) === (d.kart[i] === '.'), 'røper en skjult rute')); else p_(d.kart.split('x').length - 1 === M.STR[str].m, 'fasiten til slutt');
        }
        const o = await kall({ gjor: 'omkamp', kode: h.kode, nokkel: N.h, g }), e = await kall({ gjor: 'omkamp', kode: h.kode, nokkel: N.h, g }); p_(o.g === g && e.g === g, 'startet omkamp alene'); d = await kall({ gjor: 'omkamp', kode: h.kode, nokkel: N.j, g }); p_(d.g === g + 1 && d.start !== o.start, 'omkamp');
      }
      p_(!(await kall({ gjor: 'trekk', kode: h.kode, nokkel: '', g: 3, nr: 0, t: '1' })).ok && !(await kall({ gjor: 'trekk', kode: h.kode, nokkel: 'x', g: 3, nr: 0, t: '1' })).ok, 'tilskuer fikk flytte');
    } })); ok(true, `tjenesten og motoren er enige i ${n} trekk, ${nei} juksforsøk avvist`);
  },
  async parti({ ok, enhet }) {
    const { v, g, kode, k } = await par(enhet); await trykk(v, await finn(v, k, true)); await status(v, 'Der var det en mine'); await g.waitForFunction(() => document.querySelector('#lag0 strong').textContent === '1'); ok(true, 'mine gir poeng, og man fortsetter');
    await trykk(v, await finn(v, k, false)); await status(g, 'Din tur'); await status(v, 'Venter på Ola b'); ok(true, 'bom: turen går videre'); await like(v, g, 'etter bom');
    const s = await enhet(); await bli(s, kode, 'Eva'); await status(s, 'Ola b leter'); ok(await s.isHidden('#bombeKn') && await s.isHidden('#giopp2'), 'tredje person ser på uten knapper');
    for (let i = 1; i <= 11; i++) await trykk(g, await finn(g, k, true)); await status(g, 'Du vant!'); await status(v, 'Ola b vant'); await status(s, 'Ola b vant'); ok((await poeng(v)).join() === '1,11', '11 av 21 gir seier'); await like(v, g, 'til slutt'); ok(await v.locator('#brett .glemt').count() === 9, 'minene ingen fant, vises til slutt');
    await v.click('#omkamp'); await g.waitForFunction(() => document.getElementById('omkamp').textContent === 'Godta omkamp'); await g.click('#omkamp'); await status(g, 'Din tur'); await status(v, 'Venter på Ola b'); ok(await antall(v) === 0, 'omkamp: nytt brett, og den andre begynner');
    await g.click('#giopp2'); await g.click('#giopp2'); await status(v, 'Du vant!'); await status(g, 'Kari vant'); ok(true, 'gi opp');
  },
  async bombe({ ok, enhet }) {
    const { v, g, k } = await par(enhet, {}, {}, 'l'); ok(await v.isDisabled('#bombeKn'), 'ingen bombe når det står likt'); await trykk(v, await finn(v, k, true)); await klar(v); ok(await v.isDisabled('#bombeKn'), 'ingen bombe når man leder'); await trykk(v, await finn(v, k, false)); await status(g, 'Din tur'); await klar(g);
    await g.click('#bombeKn'); await status(g, 'Hvor skal bomben falle?'); let i = -1, best = 0; for (let f = 0; f < 256; f++) { const m = M.omraade(16, f).filter(x => k[x] === 'x').length; if (m > best) { best = m; i = f; } }
    const foer = await poeng(g); await g.click(`#brett [data-i="${i}"]`); await status(g, 'Bomben tok'); const e = await poeng(g); ok(e[1] - foer[1] >= best - 1 && e[1] > 1, `bomben tok ${e[1] - foer[1]} miner`); await like(v, g, 'etter bomben'); ok(await g.isDisabled('#bombeKn') && await v.locator('#lag1.brukt').count() === 1 && await v.locator('#lag0.brukt').count() === 0, 'bomben er brukt'); ok((await v.textContent('#logg')).includes('Ola b bombet og fant'), 'loggboka forteller det');
  },
  async gjenoppta({ ok, enhet }) {
    const { v, g, kode, k } = await par(enhet); await trykk(v, await finn(v, k, true)); await trykk(v, await finn(v, k, false)); await status(g, 'Din tur'); await g.reload(); await status(g, 'Din tur'); await like(v, g, 'etter omlasting'); ok(true, 'laster på nytt og fortsetter');
    const ctx = v.ctx; await v.close(); await g.waitForFunction(() => document.getElementById('lag0').textContent.includes('ikke her nå'), null, { timeout: 25000 }); ok(true, 'den som lukker siden, vises som borte'); await trykk(g, await finn(g, k, false));
    const v2 = await enhet({ ctx }); await v2.click('#romliste button'); await status(v2, 'Din tur'); await like(v2, g, 'etter å ha åpnet igjen'); ok(true, 'åpner igjen fra «Fortsett i et rom»'); await g.waitForFunction(() => document.getElementById('lag0').textContent.includes('er her')); await v2.ctx.close(); await g.waitForFunction(() => document.getElementById('lag0').textContent.includes('ikke her nå'), null, { timeout: 25000 });
    const ny = await enhet(); await bli(ny, kode, 'kari'); await status(ny, 'Din tur'); await trykk(ny, await finn(ny, k, false)); await status(g, 'Din tur'); ok(true, 'ny mobil, samme navn: får plassen tilbake'); const f = await enhet(); await bli(f, '00000', 'X'); await f.waitForSelector('#nettfeil:not([hidden])'); ok((await f.textContent('#nettfeil')).includes('Finner ikke'), 'feil kode gir beskjed');
  },
  async faner({ ok, enhet }) { const a = await enhet(), { v, g, k } = await par(enhet, { ctx: a.ctx }, { ctx: a.ctx }); await trykk(v, await finn(v, k, false)); await status(g, 'Din tur'); await g.reload(); await status(g, 'Din tur'); await trykk(g, await finn(g, k, false)); await status(v, 'Din tur'); ok(true, 'to faner i samme nettleser er to spillere'); },
  async brudd({ ok, enhet }) {
    const { v, g, k } = await par(enhet); await v.ctx.setOffline(true); await trykk(v, await finn(v, k, false)); await v.waitForSelector('#kontakt:not([hidden])', { timeout: 15000 }); ok(await antall(g) === 0, 'uten nett: beskjed, og trekket er ikke framme'); await v.ctx.setOffline(false); await status(g, 'Din tur'); await v.waitForSelector('#kontakt', { state: 'hidden' }); ok(true, 'trekket sendes når nettet er tilbake');
    const n = await antall(v); await g.ctx.setOffline(true); await trykk(g, await finn(g, k, false)); await sov(300); await g.ctx.setOffline(false); await g.reload(); await status(v, 'Din tur'); ok(await antall(v) > n, 'siden lastet på nytt før trekket ble sendt: det går ikke tapt'); await like(v, g, 'etter brudd');
    const a = await rom(v), b = await rom(g), i = k.indexOf('x'); ok(a.nokkel !== b.nokkel, 'hver spiller har sin egen nøkkel'); ok(!(await kall({ gjor: 'trekk', ...b, g: 1, nr: 2, t: i })).ok, 'kan ikke spille når det ikke er ens tur'); ok(/\./.test((await kall({ gjor: 'hent', ...b })).kart) && !(await kall({ gjor: 'hent', ...b })).kart.includes('x'), 'tjenesten røper ikke hvor minene er');
  },
  async lenke({ ok, enhet }) { const v = await enhet(), kode = await lag(v), g = await enhet({ sok: '?rom=' + kode }); ok(!g.url().includes('rom='), 'koden fjernes fra adressen'); ok((await g.inputValue('#kode')).replace(' ', '') === kode, 'lenken fyller ut koden'); await g.fill('#navn', 'Ola'); await g.click('#kodeskjema button'); await status(v, 'Din tur'); await status(g, 'Venter på Kari'); await g.click('#forlat'); await g.click('#forlat'); await g.waitForSelector('#lobby:not([hidden])'); ok(true, 'ble med fra lenken og forlot rommet'); },
  async pc({ ok, enhet }) {
    const p = await enhet(); await klar(p); await p.click('#tips'); await p.waitForSelector('#brett .hint'); ok(/sjanse|sikkert/.test(await p.textContent('#under')), 'tips: ' + await p.textContent('#under')); const pcKart = () => p.evaluate(() => JSON.parse(localStorage['skuff-mine-v1']).pc.kart);
    await p.click('#pcstr [data-v=s]'); await klar(p); await trykk(p, 0); await klar(p); await p.reload(); ok(await antall(p) > 0, 'spillet huskes'); const k = await pcKart(); ok(k.length === 100, 'lite brett');
    for (let i = 0; i < 25 && !/Du vant|Maskinen vant/.test(await p.textContent('#status')); i++) { const m = await finn(p, k, true); if (m < 0) break; await trykk(p, m).catch(() => { }); await sov(120); } await status(p, 'vant'); ok(/Du vant/.test(await p.textContent('#status')), 'vant mot maskinen');
    await p.click('#pcstart [data-v=j]'); await klar(p); ok(await antall(p) > 0, 'maskinen begynner når man velger det'); await p.click('#giopp'); await p.click('#giopp'); await status(p, 'Maskinen vant'); ok(await p.locator('#brett .glemt').count() > 0, 'gi opp viser minene'); await p.selectOption('#nivaa', '4'); await p.click('#nytt'); await klar(p); ok(true, 'mester svarer'); await p.focus('#brett [tabindex="0"]'); await p.keyboard.press('ArrowRight'); const n = await antall(p); const sk = await p.evaluate(() => document.activeElement.classList.contains('sk')); await p.keyboard.press('Enter'); if (sk) await p.waitForFunction(n => document.querySelectorAll('#brett .r:not(.sk)').length > n, n); ok(true, 'virker med tastatur');
    await p.click('#hjelpKn'); ok(await p.isVisible('#hjelp'), 'hjelp'); await p.click('#hjelp button');
  },
  async finger({ ok, enhet }) { // fingeren skyver med lupe
    const p = await enhet({ hasTouch: true, isMobile: true }); await klar(p); const r = await p.locator('#brett').boundingBox(), c = await p.ctx.newCDPSession(p), rute = i => ({ x: r.x + r.width * ((i % 16 + .5) / 16), y: r.y + r.height * ((Math.floor(i / 16) + .5) / 16) }), rør = (type, i) => c.send('Input.dispatchTouchEvent', { type, touchPoints: i == null ? [] : [typeof i === 'number' ? rute(i) : i] });
    await rør('touchStart', 100); ok(await p.isVisible('#lupe'), 'lupa vises'); await sov(200); await rør('touchMove', 120); await rør('touchMove', { x: r.x + 50, y: r.y - 40 }); await rør('touchEnd'); await sov(150); ok(await antall(p) === 0, 'skyv ut av brettet: angrer'); await rør('touchStart', 100); await rør('touchMove', 40); await rør('touchEnd'); await sov(150); ok(await antall(p) === 0, 'raskt sveip åpner ingenting');
    await rør('touchStart', 100); await sov(250); await rør('touchMove', 119); await rør('touchMove', 120); await rør('touchEnd'); await p.waitForFunction(() => !document.querySelector('[data-i="120"]').classList.contains('sk')); ok(await p.evaluate(() => document.querySelector('[data-i="100"]').classList.contains('sk') || document.querySelector('[data-i="120"]').classList.contains('t0')), 'ruta der fingeren slipper, åpnes'); ok(await p.isHidden('#lupe'), 'lupa forsvinner');
  },
  async laas({ ok, enhet }) { const p = await enhet({ laast: true, sok: '?rom=12345' }); await p.waitForSelector('#pinmur'); ok(await p.isHidden('#brett') && p.url().includes('rom=12345'), 'pinkode-muren vises, og lenken overlever til koden er skrevet'); const m = await enhet({ colorScheme: 'dark' }), farge = () => m.evaluate(() => getComputedStyle(document.body).backgroundColor), a = await farge(); await m.click('[data-temabryter]'); ok(a !== await farge(), 'temabryteren virker'); ok(await m.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'ingen vannrett rulling på mobil'); },
};
(async () => {
  const hva = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(T), MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' }; let tjener;
  if (hva.some(n => !/^(motor|tjeneste)$/.test(n))) { tjener = http.createServer((q, s) => { let f = path.join(ROT, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html'; fs.readFile(f, (e, d) => { s.writeHead(e ? 404 : 200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream' }); s.end(d || ''); }); }).listen(PORT); nettleser = await require('playwright').chromium.launch(); }
  await Promise.all(hva.filter(n => n !== 'motor').map(en)); if (hva.includes('motor')) await en('motor'); if (nettleser) await nettleser.close(); if (tjener) tjener.close();
})();
