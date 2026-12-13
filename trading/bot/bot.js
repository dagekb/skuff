#!/usr/bin/env node
// Trading-boten. Én kjøring = én runde: hent kurser, sjekk stopp og kursmål, flytt stopper, se etter signaler,
// handle, og lagre tilstanden i datamappen (tilstand.json, handler.json, kurve.json).
//
//   node trading/bot/bot.js <datamappe>              én runde (slik GitHub Actions kjører den hvert kvarter)
//   node trading/bot/bot.js <datamappe> --nullstill   start på nytt med startkapitalen
//   node trading/bot/bot.js <datamappe> --sloyfe      kjør hvert minutt (på egen maskin)
//   node trading/bot/bot.js <datamappe> --server 8080 vis dashbordet lokalt på http://localhost:8080/trading/
//
// Modus (papir / testnet / live) og strategi står i trading/innstillinger.json.
'use strict';

const fs = require('fs');
const path = require('path');
const M = require('../js/motor.js');
const marked = require('./marked.js');

const TRADING = path.join(__dirname, '..');
const INNSTILLINGER = process.env.TRADING_INNSTILLINGER || path.join(TRADING, 'innstillinger.json');
const VERSJON = 1;

function lesJson(fil, std) {
  try { return JSON.parse(fs.readFileSync(fil, 'utf8')); } catch (e) { if (e.code !== 'ENOENT') throw e; return std; }
}
function skrivJson(fil, data) {
  fs.writeFileSync(fil + '.tmp', JSON.stringify(data, null, fil.endsWith('tilstand.json') ? 1 : 0));
  fs.renameSync(fil + '.tmp', fil);
}
const r2 = x => Math.round(x * 100) / 100;
const r8 = x => Math.round(x * 1e8) / 1e8;

function lagBors(cfg, markedKilde) {
  if (cfg.modus === 'papir') return new (require('./bors/papir.js'))(cfg, markedKilde);
  if (cfg.modus === 'testnet' || cfg.modus === 'live') return new (require('./bors/binance.js'))(cfg, cfg.modus);
  throw new Error(`Ukjent modus «${cfg.modus}» i innstillingene (papir, testnet eller live).`);
}

// Kurven: alle punkter de siste 3 døgnene, ett per time de siste 90 dagene, ett per døgn før det.
function komprimer(kurve, naa) {
  const ut = [], sett = new Set();
  for (let i = kurve.length - 1; i >= 0; i--) {
    const p = kurve[i], alder = naa - p[0];
    const noekkel = alder < 3 * 864e5 ? 'p' + p[0] : alder < 90 * 864e5 ? 't' + Math.floor(p[0] / 36e5) : 'd' + M.osloDato(p[0]);
    if (sett.has(noekkel)) continue;
    sett.add(noekkel);
    ut.push(p);
  }
  return ut.reverse();
}

function nyTilstand(cfg, naa) {
  return {
    versjon: VERSJON, modus: cfg.modus, start: naa, oppdatert: null, runder: 0,
    konto: (() => { const k = M.nyKonto(cfg, naa); delete k.handler; return k; })(),
    referanse: null, startPriser: null, priser: {}, sistBehandlet: {}, signaler: {}, logg: []
  };
}

async function runde(mappe, valg = {}) {
  const cfg = M.medStandard(lesJson(INNSTILLINGER, {}));
  const naa = valg.naa || Date.now();
  const filer = { tilstand: path.join(mappe, 'tilstand.json'), handler: path.join(mappe, 'handler.json'), kurve: path.join(mappe, 'kurve.json') };
  fs.mkdirSync(mappe, { recursive: true });

  let tilstand = lesJson(filer.tilstand, null);
  let handler = lesJson(filer.handler, []);
  let kurve = lesJson(filer.kurve, []);
  const hendelser = [];
  const si = (sym, type, tekst) => { hendelser.push({ tid: naa, sym, type, tekst }); console.log(`${sym || '-'} [${type}] ${tekst}`); };

  if (process.env.TRADING_BARE_PAPIR && cfg.modus !== 'papir') {
    console.log(`Modus er «${cfg.modus}». Her kjøres bare papirhandel (ekte handel kjøres på egen maskin), så ingenting gjøres.`);
    return { hoppetOver: true };
  }
  if (tilstand && tilstand.modus !== cfg.modus && !valg.nullstill) {
    throw new Error(`Modus er endret fra ${tilstand.modus} til ${cfg.modus}. Kjør med --nullstill for å starte på nytt.`);
  }
  if (!tilstand || valg.nullstill) {
    tilstand = nyTilstand(cfg, naa);
    handler = []; kurve = [];
    si(null, 'info', `Ny start i ${cfg.modus === 'papir' ? 'papirhandel' : cfg.modus} med ${cfg.startkapital} ${cfg.valuta}.`);
  }
  const konto = tilstand.konto;
  konto.handler = handler;

  const syms = cfg.mynter;
  const iv = cfg.strategi.intervall, ivMs = M.INTERVALL_MS[iv];
  const bors = valg.bors || lagBors(cfg, valg.marked);
  const kilde = valg.marked || marked;
  await bors.forbered(syms);

  if (bors.saldo) {
    const s = await bors.saldo();
    const ny = { [cfg.valuta]: s[cfg.valuta] || 0 };
    for (const sym of syms) ny[M.basis(sym)] = s[M.basis(sym)] || 0;
    if (s.BNB) ny.BNB = s.BNB;
    konto.saldo = ny;
  }

  const priser = {};
  for (const sym of syms) priser[sym] = bors.pris(sym);
  if (!tilstand.referanse) {
    tilstand.startPriser = Object.fromEntries(syms.map(s => [s, bors.bok[s].tilbud]));
    tilstand.referanse = M.referanse(tilstand.startPriser, cfg);
  }

  const etterSalg = (sym, h) => {
    if (h.resultat < 0 && cfg.risiko.pauseEtterTapTimer) konto.pause[sym] = naa + cfg.risiko.pauseEtterTapTimer * 36e5;
    const fortegn = h.resultat >= 0 ? '+' : '';
    si(sym, 'selg', `Solgte ${r8(h.antall)} til ${M.prisTekst(h.pris)} (${h.grunn}). Resultat ${fortegn}${r2(h.resultat)} USD etter gebyr på ${r2(h.gebyr)} USD.`);
  };
  const selgNaa = async (sym, pos, grunn) => {
    await bors.avbryt(sym, pos);
    const fyll = await bors.selg(sym, pos.antall);
    if (!fyll) { si(sym, 'advarsel', `Kunne ikke selge (for lite igjen etter avrunding).`); delete konto.posisjoner[sym]; return; }
    etterSalg(sym, M.bokforSalg(konto, sym, fyll, grunn, naa));
  };

  let feil = 0;
  const verdiFor = M.verdi(konto, priser);
  for (const m of M.oppdaterRisiko(konto, verdiFor, naa, cfg)) si(null, 'advarsel', m);

  for (const sym of syms) {
    try {
      const lys = (await kilde.hentLys(sym, iv, { antall: 1000 })).filter(x => x.tSlutt < naa);
      const ind = M.indikatorer(lys, cfg.strategi);
      const sisteI = lys.length - 1;
      const sist = tilstand.sistBehandlet[sym] || lys[sisteI - 1].t;
      const nye = [];
      for (let i = Math.max(0, sisteI - 48); i <= sisteI; i++) if (lys[i].t > sist) nye.push(i);

      // 1) Lys som er lukket siden sist: stopp/kursmål innenfor lyset, så flytt stoppen og se etter salgssignal.
      for (const i of nye) {
        let pos = konto.posisjoner[sym];
        if (pos) {
          const tr = await bors.sjekkBeskyttelse(sym, pos, lys[i].t, lys[i].t + ivMs);
          if (tr) { etterSalg(sym, M.bokforSalg(konto, sym, tr.fyll, tr.grunn, tr.tid)); pos = null; }
        }
        if (pos) {
          const gammel = pos.stopp;
          const f = M.forvaltPosisjon(pos, lys, ind, i, cfg);
          if (f.selg) await selgNaa(sym, pos, f.selg);
          else if (f.flyttet) {
            pos.beskyttelse = await bors.flyttStopp(sym, pos);
            si(sym, 'info', `Flyttet stoppen fra ${M.prisTekst(gammel)} til ${M.prisTekst(pos.stopp)}.`);
          }
        }
        tilstand.sistBehandlet[sym] = lys[i].t;
      }

      // 2) Tiden etter siste lukkede lys.
      const pos = konto.posisjoner[sym];
      if (pos) {
        const tr = await bors.sjekkBeskyttelse(sym, pos, lys[sisteI].t + ivMs, naa);
        if (tr) etterSalg(sym, M.bokforSalg(konto, sym, tr.fyll, tr.grunn, tr.tid));
      }

      // 3) Kjøpssignal på siste lukkede lys (bare om det er ferskt, ikke et gammelt signal etter en lang pause).
      const sg = M.signalInn(lys, ind, sisteI, cfg);
      const ferskt = nye.includes(sisteI) && naa - lys[sisteI].tSlutt < ivMs;
      tilstand.signaler[sym] = {
        tid: lys[sisteI].t, status: sg.status, trend: sg.trend, rsi: sg.rsi != null ? r2(sg.rsi) : null,
        atr: ind.atr[sisteI], emaTrend: ind.emaTrend[sisteI], kjop: !!sg.kjop
      };
      if (sg.kjop && ferskt && !konto.posisjoner[sym]) {
        const k = M.kanKjope(konto, sym, cfg, naa);
        if (!cfg.aktiv) si(sym, 'info', `${sg.grunn}, men boten er satt på pause i innstillingene.`);
        else if (!k.ok) si(sym, 'info', `${sg.grunn}, men kjøper ikke: ${k.grunn.toLowerCase()}.`);
        else {
          const pris = bors.bok[sym].tilbud;
          const stopp = pris - cfg.strategi.stoppAtr * sg.atr;
          const mal = sg.mal ? pris + (sg.mal - sg.pris) : null;
          const usdt = M.storrelse(konto, pris, stopp, M.verdi(konto, priser), cfg);
          const fyll = usdt > 0 ? await bors.kjop(sym, usdt) : null;
          if (!fyll) si(sym, 'info', `${sg.grunn}, men beløpet (${r2(usdt)} USD) er under minste ordre.`);
          else {
            const h = M.bokforKjop(konto, sym, fyll, { stopp, mal, grunn: sg.grunn, type: sg.type, atr: sg.atr }, naa);
            const ny = konto.posisjoner[sym];
            ny.beskyttelse = await bors.beskytt(sym, ny);
            si(sym, 'kjop', `Kjøpte ${r8(h.antall)} for ${r2(h.verdi)} USD til ${M.prisTekst(h.pris)} (${sg.grunn}). ` +
              `Stopp ${M.prisTekst(stopp)}${mal ? ', kursmål ' + M.prisTekst(mal) : ''}. Gebyr ${r2(h.gebyr)} USD.`);
          }
        }
      }
    } catch (e) {
      feil++;
      si(sym, 'feil', e.message);
    }
  }

  if (bors.saldo && cfg.modus !== 'papir') {
    const s = await bors.saldo();
    for (const k of Object.keys(konto.saldo)) konto.saldo[k] = s[k] || 0;
  }
  const verdiNaa = M.verdi(konto, priser);
  for (const m of M.oppdaterRisiko(konto, verdiNaa, naa, cfg)) si(null, 'advarsel', m);
  const refVerdi = M.referanseVerdi(tilstand.referanse, priser);
  kurve.push([naa, r2(verdiNaa), r2(refVerdi)]);

  delete konto.handler;
  Object.assign(tilstand, {
    versjon: VERSJON, modus: cfg.modus, bors: bors.navn, oppdatert: naa, runder: tilstand.runder + 1,
    priser, verdi: r2(verdiNaa), refVerdi: r2(refVerdi), intervall: iv, innstillinger: cfg,
    logg: hendelser.reverse().concat(tilstand.logg || []).slice(0, 400)
  });
  if (feil === syms.length) throw new Error('Ingen av myntene kunne behandles. Lagrer ikke.');
  skrivJson(filer.tilstand, tilstand);
  skrivJson(filer.handler, handler);
  skrivJson(filer.kurve, komprimer(kurve, naa));
  console.log(`Verdi ${r2(verdiNaa)} USD (kjøp og hold: ${r2(refVerdi)} USD). Posisjoner: ${Object.keys(konto.posisjoner).join(', ') || 'ingen'}.`);
  return { tilstand, handler, kurve, feil };
}

// Enkel lokal nettjener: repoet på /, datamappen på /trading-data/. Bare for egen maskin.
function server(mappe, port) {
  const http = require('http');
  const ROT = path.join(TRADING, '..');
  const TYPER = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png' };
  http.createServer((req, res) => {
    let sti = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    let base = ROT;
    if (sti.startsWith('/trading-data/')) { base = mappe; sti = sti.slice('/trading-data'.length); }
    if (sti.endsWith('/')) sti += 'index.html';
    const fil = path.join(base, path.normalize(sti));
    if (!fil.startsWith(path.resolve(base))) { res.writeHead(403); return res.end(); }
    fs.readFile(fil, (e, data) => {
      if (e) { res.writeHead(404); return res.end('Fant ikke'); }
      res.writeHead(200, { 'Content-Type': TYPER[path.extname(fil)] || 'application/octet-stream', 'Cache-Control': 'no-cache' });
      res.end(data);
    });
  }).listen(port, '127.0.0.1', () => console.log(`Dashbord: http://localhost:${port}/trading/`));
}

async function hoved() {
  const arg = process.argv.slice(2);
  const mappe = path.resolve(arg.find(a => !a.startsWith('--') && !/^\d+$/.test(a)) || path.join(TRADING, 'data'));
  const nullstill = arg.includes('--nullstill');
  const pi = arg.indexOf('--server');
  if (pi >= 0) server(mappe, +(arg[pi + 1] || 8080));
  if (arg.includes('--sloyfe')) {
    let forste = true;
    for (;;) {
      try { await runde(mappe, { nullstill: nullstill && forste }); } catch (e) { console.error('Feil:', e.message); }
      forste = false;
      await new Promise(r => setTimeout(r, 60000));
    }
  } else if (pi < 0) {
    await runde(mappe, { nullstill });
  }
}

if (require.main === module) hoved().catch(e => { console.error('Feil:', e.message); process.exit(1); });

module.exports = { runde, komprimer, lagBors };
