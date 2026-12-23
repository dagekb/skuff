#!/usr/bin/env node
// Trading-boten. Én kjøring = én runde for hver strategi: hent kurser, sjekk stopp og kursmål, flytt stopper,
// se etter signaler, handle, og lagre tilstanden i datamappen (tilstand.json, handler.json, kurve.json).
// I papirhandel kjører alle strategiene, hver med sin egen konto. Mot Binance kjører bare de i «aktive».
//
//   node trading/bot/bot.js <datamappe>              én runde (slik GitHub Actions kjører den hvert kvarter)
//   node trading/bot/bot.js <datamappe> --nullstill   start på nytt med startkapitalen
//   node trading/bot/bot.js <datamappe> --sloyfe      kjør hvert minutt (på egen maskin)
//   node trading/bot/bot.js <datamappe> --server 8080 vis dashbordet lokalt på http://localhost:8080/trading/
//
// Modus (papir / testnet / live), aktive strategier og risiko står i trading/innstillinger.json.
'use strict';

const fs = require('fs');
const path = require('path');
const M = require('../js/motor.js');
const marked = require('./marked.js');

const TRADING = path.join(__dirname, '..');
const INNSTILLINGER = process.env.TRADING_INNSTILLINGER || path.join(TRADING, 'innstillinger.json');
const VERSJON = 2;

function lesJson(fil, std) {
  try { return JSON.parse(fs.readFileSync(fil, 'utf8')); } catch (e) { if (e.code !== 'ENOENT') throw e; return std; }
}
// Tall rundes til 8 gjeldende siffer, så filene ikke blir unødig store.
function skrivJson(fil, data, innrykk) {
  const tekst = JSON.stringify(data, (k, v) => (typeof v === 'number' && !Number.isInteger(v) ? +v.toPrecision(8) : v), null, innrykk || 0);
  fs.writeFileSync(fil + '.tmp', tekst);
  fs.renameSync(fil + '.tmp', fil);
}
const r2 = x => Math.round(x * 100) / 100;
const r8 = x => Math.round(x * 1e8) / 1e8;

function lagBors(cfg, markedKilde) {
  if (cfg.modus === 'papir') return new (require('./bors/papir.js'))(cfg, markedKilde);
  if (cfg.modus === 'testnet' || cfg.modus === 'live') return new (require('./bors/binance.js'))(cfg, cfg.modus);
  throw new Error(`Ukjent modus «${cfg.modus}» i innstillingene (papir, testnet eller live).`);
}

// Kurven: alle punkter siste døgn, ett per time i 14 dager, ett per 4. time i 90 dager, så ett per døgn.
// kurve = { t: [tider], ref: [kjøp og hold], s: { strategi: [verdier] } }, alle like lange.
function komprimer(kurve, naa) {
  const behold = [], sett = new Set();
  for (let i = kurve.t.length - 1; i >= 0; i--) {
    const t = kurve.t[i], alder = naa - t;
    const n = alder < 864e5 ? 'p' + t : alder < 14 * 864e5 ? 't' + Math.floor(t / 36e5) :
      alder < 90 * 864e5 ? 'f' + Math.floor(t / 144e5) : 'd' + M.osloDato(t);
    if (sett.has(n)) continue;
    sett.add(n);
    behold.push(i);
  }
  behold.reverse();
  const velg = a => behold.map(i => (a[i] === undefined ? null : a[i]));
  const s = {};
  for (const id of Object.keys(kurve.s)) s[id] = velg(kurve.s[id]);
  return { t: velg(kurve.t), ref: velg(kurve.ref), s };
}

function nyStrategi(cfg, naa) {
  const konto = M.nyKonto(cfg, naa);
  delete konto.handler;
  return { start: naa, konto, sistBehandlet: {}, signaler: {}, verdi: cfg.startkapital };
}

function nyTilstand(cfg, naa) {
  return {
    versjon: VERSJON, modus: cfg.modus, start: naa, oppdatert: null, runder: 0,
    referanse: null, startPriser: null, priser: {}, strategier: {}, logg: []
  };
}

// Strategiene som handler: alle i papirhandel, bare de aktive mot Binance.
function strategierFor(cfg) {
  if (cfg.modus === 'papir') return M.strategiIder();
  return (cfg.aktive || []).filter(id => M.lagStrategi(id));
}

async function runde(mappe, valg = {}) {
  const cfg = M.medStandard(lesJson(INNSTILLINGER, {}));
  // Lån (cfg.laan) finnes bare i historikken (dashbordets bryter «Lån»): boten låner aldri, hverken i papirhandelen
  // eller mot Binance, uansett hva som står i innstillingene.
  cfg.laan = 0;
  const naa = valg.naa || Date.now();
  const filer = { tilstand: path.join(mappe, 'tilstand.json'), handler: path.join(mappe, 'handler.json'), kurve: path.join(mappe, 'kurve.json') };
  fs.mkdirSync(mappe, { recursive: true });

  if (process.env.TRADING_BARE_PAPIR && cfg.modus !== 'papir') {
    console.log(`Modus er «${cfg.modus}». Her kjøres bare papirhandel (ekte handel kjøres på egen maskin), så ingenting gjøres.`);
    return { hoppetOver: true };
  }

  let tilstand = lesJson(filer.tilstand, null);
  let handler = lesJson(filer.handler, {});
  let kurve = lesJson(filer.kurve, null);
  const hendelser = [];
  const si = (s, sym, type, tekst) => { hendelser.push({ tid: naa, s, sym, type, tekst }); if (!valg.stille) console.log(`${s || '-'} ${sym || '-'} [${type}] ${tekst}`); };

  if (tilstand && tilstand.versjon === VERSJON && tilstand.modus !== cfg.modus && !valg.nullstill) {
    throw new Error(`Modus er endret fra ${tilstand.modus} til ${cfg.modus}. Kjør med --nullstill for å starte på nytt.`);
  }
  // Endres myntene, starter papirhandelen på nytt, så alle strategiene og kjøp og hold måles på de samme myntene.
  const sammeMynter = a => Array.isArray(a) && a.length === cfg.mynter.length && a.every((s, i) => s === cfg.mynter[i]);
  const gamleMynter = tilstand && (tilstand.mynter || (tilstand.startPriser && Object.keys(tilstand.startPriser)));
  const nyeMynter = tilstand && tilstand.versjon === VERSJON && gamleMynter && !sammeMynter(gamleMynter);
  if (!tilstand || valg.nullstill || tilstand.versjon !== VERSJON || nyeMynter) {
    const grunn = !tilstand || valg.nullstill ? '' : nyeMynter ? ` (nye mynter: ${cfg.mynter.map(s => s.replace(/USDT$/, '')).join(', ')})` : ' (ny versjon med mange strategier)';
    tilstand = nyTilstand(cfg, naa);
    handler = {}; kurve = null;
    si(null, null, 'info', `Ny start i ${cfg.modus === 'papir' ? 'papirhandel' : cfg.modus}${grunn}: ${cfg.startkapital} ${cfg.valuta} per strategi.`);
  }
  if (!kurve || !Array.isArray(kurve.t)) kurve = { t: [], ref: [], s: {} };

  // I papirhandel sammenlignes strategiene over tid, så nødstoppen er slått av der (dashbordet viser når den ville slått inn).
  const cfgRisiko = cfg.modus === 'papir' ? M.utenNodstopp(cfg) : cfg;
  const ider = strategierFor(cfg);
  if (!ider.length) throw new Error('Ingen strategier å kjøre. Sjekk «aktive» i innstillingene.');
  for (const id of ider) if (!tilstand.strategier[id]) tilstand.strategier[id] = nyStrategi(cfg, naa);

  const syms = cfg.mynter;
  const bors = valg.bors || lagBors(cfg, valg.marked);
  const kilde = valg.marked || marked;
  await bors.forbered(syms);

  const priser = {};
  for (const sym of syms) priser[sym] = bors.pris(sym);
  if (!tilstand.referanse) {
    tilstand.startPriser = Object.fromEntries(syms.map(s => [s, bors.bok[s].tilbud]));
    tilstand.referanse = M.referanse(tilstand.startPriser, cfg);
  }

  // Lysene hentes én gang per mynt og intervall, og bare lukkede lys brukes.
  // Strategier med lange indikatorer (lysTrengs) får flere lys enn de 1000 Binance gir i ett kall.
  const lysLager = {};
  const trengs = {};
  for (const id of ider) { const st = M.lagStrategi(id); trengs[st.intervall] = Math.max(trengs[st.intervall] || 1000, M.FAMILIER[st.familie].lysTrengs || 0); }
  const hentLys = async (sym, iv) => {
    const n = sym + iv, antall = trengs[iv] || 1000;
    if (!lysLager[n]) {
      const valgLys = antall > 1000 ? { fra: naa - antall * M.INTERVALL_MS[iv], til: naa } : { antall };
      lysLager[n] = kilde.hentLys(sym, iv, valgLys).then(l => l.filter(x => x.tSlutt < naa));
    }
    return lysLager[n];
  };
  // Alle myntene i et intervall (og Bitcoin), for strategier som ser på hele markedet.
  const alleLys = async iv => {
    const ut = {};
    for (const s of [...new Set([...syms, 'BTCUSDT'])]) { try { ut[s] = await hentLys(s, iv); } catch (e) { /* uten denne mynten */ } }
    return ut;
  };
  // Papirbørsen: hent minuttlysene for alle åpne posisjoner på én gang.
  if (bors.minuttLys) {
    for (const sym of syms) {
      let fra = Infinity;
      for (const id of ider) {
        const st = tilstand.strategier[id], pos = st.konto.posisjoner[sym];
        if (pos) fra = Math.min(fra, Math.max(pos.tid, st.sistBehandlet[sym] || 0, naa - 2 * 864e5));
      }
      if (fra < naa) await bors.minuttLys(sym, Math.floor(fra / 60000) * 60000);
    }
  }

  let feil = 0, forsok = 0;
  for (const id of ider) {
    const strat = M.lagStrategi(id, cfg.overstyr);
    const st = tilstand.strategier[id], konto = st.konto, ivMs = strat.ivMs;
    konto.handler = handler[id] || (handler[id] = []);

    const etterSalg = (sym, h) => {
      if (h.resultat < 0 && cfg.risiko.pauseEtterTapTimer) konto.pause[sym] = naa + cfg.risiko.pauseEtterTapTimer * 36e5;
      const fortegn = h.resultat >= 0 ? '+' : '';
      si(id, sym, h.short ? 'kjop' : 'selg', `${h.short ? 'Kjøpte tilbake (short)' : 'Solgte'} ${r8(h.antall)} til ${M.prisTekst(h.pris)} (${h.grunn}). Resultat ${fortegn}${r2(h.resultat)} USD etter ${h.short ? 'gebyr og lånerente' : 'gebyr'} på ${r2(h.gebyr)} USD.`);
    };
    const selgNaa = async (sym, pos, grunn) => {
      await bors.avbryt(sym, pos);
      if (pos.short) M.belastRente(konto, priser, naa, cfg);
      const fyll = pos.short ? (bors.dekk ? await bors.dekk(sym, pos.antall) : null) : await bors.selg(sym, pos.antall);
      if (!fyll) { si(id, sym, 'advarsel', pos.short ? 'Kunne ikke kjøpe tilbake.' : 'Kunne ikke selge (for lite igjen etter avrunding).'); if (!pos.short) delete konto.posisjoner[sym]; return; }
      etterSalg(sym, M.bokforLukk(konto, sym, fyll, grunn, naa));
    };

    for (const m of M.oppdaterRisiko(konto, M.verdi(konto, priser), naa, cfgRisiko)) si(id, null, 'advarsel', m);

    for (const sym of syms) {
      forsok++;
      try {
        const lys = await hentLys(sym, strat.intervall);
        const ind = M.indikatorer(strat, lys, sym, M.FAMILIER[strat.familie].marked ? await alleLys(strat.intervall) : null);
        const sisteI = lys.length - 1;
        const sist = st.sistBehandlet[sym] || lys[sisteI - 1].t;
        const nye = [];
        for (let i = Math.max(0, sisteI - 48); i <= sisteI; i++) if (lys[i].t > sist) nye.push(i);

        // 1) Lys som er lukket siden sist: stopp/kursmål innenfor lyset, så flytt stoppen og se etter salgssignal.
        for (const i of nye) {
          let pos = konto.posisjoner[sym];
          if (pos) {
            const tr = await bors.sjekkBeskyttelse(sym, pos, lys[i].t, lys[i].t + ivMs);
            if (tr) { if (pos.short) M.belastRente(konto, priser, tr.tid, cfg); etterSalg(sym, M.bokforLukk(konto, sym, tr.fyll, tr.grunn, tr.tid)); pos = null; }
          }
          if (pos && lys[i].t + ivMs > pos.tid) {
            const gammel = pos.stopp;
            const f = M.forvaltPosisjon(strat, pos, lys, ind, i, cfg);
            if (f.selg) await selgNaa(sym, pos, f.selg);
            else if (f.flyttet) {
              pos.beskyttelse = await bors.flyttStopp(sym, pos);
              si(id, sym, 'info', `Flyttet stoppen fra ${M.prisTekst(gammel)} til ${M.prisTekst(pos.stopp)}.`);
            }
          }
          st.sistBehandlet[sym] = lys[i].t;
        }

        // 2) Tiden etter siste lukkede lys.
        const pos = konto.posisjoner[sym];
        if (pos) {
          const tr = await bors.sjekkBeskyttelse(sym, pos, lys[sisteI].t + ivMs, naa);
          if (tr) { if (pos.short) M.belastRente(konto, priser, tr.tid, cfg); etterSalg(sym, M.bokforLukk(konto, sym, tr.fyll, tr.grunn, tr.tid)); }
        }

        // 3) Kjøpssignal på siste lukkede lys (bare om det er ferskt, ikke et gammelt signal etter en lang pause).
        const sg = M.signalInn(strat, lys, ind, sisteI, cfg);
        const ferskt = nye.includes(sisteI) && naa - lys[sisteI].tSlutt < ivMs;
        st.signaler[sym] = { tid: lys[sisteI].t, status: sg.status, kjop: !!sg.kjop };
        if (sg.kjop && ferskt && !konto.posisjoner[sym]) {
          const k = M.kanKjope(konto, sym, M.risikoFor(cfg, strat), naa);
          if (!cfg.aktiv) si(id, sym, 'info', `${sg.grunn}, men boten er satt på pause i innstillingene.`);
          else if (!k.ok) si(id, sym, 'info', `${sg.grunn}, men ${sg.short ? 'shorter' : 'kjøper'} ikke: ${k.grunn.toLowerCase()}.`);
          else if (sg.short && !bors.shortSalg) si(id, sym, 'info', `${sg.grunn}, men short er bare med i papirhandelen ennå (ikke mot Binance).`);
          else if (sg.short) {
            const pris = bors.bok[sym].bud;
            const stopp = pris - (sg.pris - sg.stopp);
            const mal = sg.mal ? pris + (sg.mal - sg.pris) : null;
            const usdt = M.storrelse(konto, pris, stopp, M.verdi(konto, priser), M.risikoFor(cfg, strat));
            const fyll = usdt > 0 ? await bors.shortSalg(sym, usdt) : null;
            if (!fyll) si(id, sym, 'info', `${sg.grunn}, men shorter ikke: beløpet (${r2(usdt)} USD) er for lite eller årets grense er nådd.`);
            else {
              const h = M.bokforShort(konto, sym, fyll, { stopp, mal, grunn: sg.grunn, atr: sg.atr }, naa);
              const ny = konto.posisjoner[sym];
              ny.beskyttelse = await bors.beskytt(sym, ny);
              si(id, sym, 'selg', `Solgte short ${r8(h.antall)} lånte for ${r2(h.verdi)} USD til ${M.prisTekst(h.pris)} (${sg.grunn}). ` +
                `Stopp ${M.prisTekst(stopp)}${mal ? ', kursmål ' + M.prisTekst(mal) : ''}. Gebyr ${r2(h.gebyr)} USD.`);
            }
          } else {
            const pris = bors.bok[sym].tilbud;
            const stopp = pris - (sg.pris - sg.stopp);
            const mal = sg.mal ? pris + (sg.mal - sg.pris) : null;
            const usdt = M.storrelse(konto, pris, stopp, M.verdi(konto, priser), M.risikoFor(cfg, strat));
            const brems = M.bremsFaktor(konto, M.verdi(konto, priser), M.risikoFor(cfg, strat).risiko);
            const fyll = usdt > 0 ? await bors.kjop(sym, usdt) : null;
            if (!fyll && brems === 0) si(id, sym, 'info', `${sg.grunn}, men kjøper ikke: årets tapsgrense er nådd.`);
            else if (!fyll) si(id, sym, 'info', `${sg.grunn}, men beløpet (${r2(usdt)} USD) er under minste ordre.`);
            else {
              const h = M.bokforKjop(konto, sym, fyll, { stopp, mal, grunn: sg.grunn, atr: sg.atr }, naa);
              const ny = konto.posisjoner[sym];
              ny.beskyttelse = await bors.beskytt(sym, ny);
              si(id, sym, 'kjop', `Kjøpte ${r8(h.antall)} for ${r2(h.verdi)} USD til ${M.prisTekst(h.pris)} (${sg.grunn}). ` +
                `Stopp ${M.prisTekst(stopp)}${mal ? ', kursmål ' + M.prisTekst(mal) : ''}. Gebyr ${r2(h.gebyr)} USD.`);
            }
          }
        }
      } catch (e) {
        feil++;
        si(id, sym, 'feil', e.message);
      }
    }

    M.belastRente(konto, priser, naa, cfg);
    const v = M.verdi(konto, priser);
    for (const m of M.oppdaterRisiko(konto, v, naa, cfgRisiko)) si(id, null, 'advarsel', m);
    st.verdi = r2(v);
    st.antall = konto.handler.filter(h => h.side === 'selg').length;
    if (konto.handler.length > 3000) konto.handler.splice(0, konto.handler.length - 3000);
    delete konto.handler;
  }

  // Strategier som ikke lenger kjøres (f.eks. fjernet fra «aktive»), tas ut av tilstanden, men handlene beholdes.
  for (const id of Object.keys(tilstand.strategier)) if (!ider.includes(id)) delete tilstand.strategier[id];
  // Strategier som er tatt helt ut (M.FJERNET), fjernes også fra handlene og kurven.
  for (const id of Object.keys(handler)) if (M.erFjernet(id)) delete handler[id];
  for (const id of Object.keys(kurve.s)) if (M.erFjernet(id)) delete kurve.s[id];

  const refVerdi = M.referanseVerdi(tilstand.referanse, priser);
  const n = kurve.t.length;
  kurve.t.push(naa);
  kurve.ref.push(r2(refVerdi));
  for (const id of ider) {
    const a = kurve.s[id] || (kurve.s[id] = []);
    while (a.length < n) a.push(null);
    a.push(tilstand.strategier[id].verdi);
  }

  const sum = ider.reduce((s, id) => s + tilstand.strategier[id].verdi, 0);
  Object.assign(tilstand, {
    versjon: VERSJON, modus: cfg.modus, mynter: cfg.mynter.slice(), bors: bors.navn, oppdatert: naa, runder: tilstand.runder + 1,
    priser, refVerdi: r2(refVerdi), innstillinger: cfg,
    logg: hendelser.reverse().concat(tilstand.logg || []).slice(0, 800)
  });
  if (feil === forsok) throw new Error('Ingenting kunne behandles. Lagrer ikke.');
  skrivJson(filer.tilstand, tilstand);
  skrivJson(filer.handler, handler);
  skrivJson(filer.kurve, komprimer(kurve, naa));
  const beste = ider.slice().sort((a, b) => tilstand.strategier[b].verdi - tilstand.strategier[a].verdi)[0];
  if (!valg.stille) {
    console.log(`${ider.length} strategier, snitt ${r2(sum / ider.length)} USD (kjøp og hold: ${r2(refVerdi)} USD). ` +
      `Best nå: ${beste} med ${tilstand.strategier[beste].verdi} USD. Feil: ${feil}.`);
  }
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
