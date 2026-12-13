// Dashbordet for trading-boten. Leser botens tilstand fra datagrenen «trading-data» og kurser rett fra Binance.
// All tekst fra data settes med textContent.
(function () {
  'use strict';

  const M = window.MOTOR;
  const $ = s => document.querySelector(s);
  const BINANCE = 'https://data-api.binance.vision/api/v3/';
  const sp = new URLSearchParams(location.search);
  const LOKAL = ['localhost', '127.0.0.1'].includes(location.hostname);
  const KILDE = sp.get('kilde') || (LOKAL ? '/trading-data/' : 'https://raw.githubusercontent.com/dagekb/skuff/trading-data/');
  const NAVN = { BTC: 'Bitcoin', ETH: 'Ethereum', XRP: 'XRP', BNB: 'BNB', SOL: 'Solana', ETC: 'Ethereum Classic', ADA: 'Cardano', DOGE: 'Dogecoin', LTC: 'Litecoin' };
  const SELV_NOKKEL = 'trading-selv';

  const G = {
    tilstand: null, handler: [], kurve: [], cfg: M.medStandard({}), live: {}, filtre: {},
    periode: 0, kursMynt: null, selvMynt: null, grafer: {}, lysCache: {}, fane: 'oversikt'
  };

  // ---------- Hjelpere ----------

  function el(tag, klasse, tekst) {
    const e = document.createElement(tag);
    if (klasse) e.className = klasse;
    if (tekst != null) e.textContent = tekst;
    return e;
  }
  const nfCache = {};
  const nf = d => (nfCache[d] = nfCache[d] || new Intl.NumberFormat('nb-NO', { minimumFractionDigits: d, maximumFractionDigits: d }));
  const ok = x => x != null && isFinite(x);
  function usd(x, d = 2) { return ok(x) ? nf(d).format(x) + ' USD' : '–'; }
  function usdF(x) { return ok(x) ? (x > 0.004 ? '+' : x < -0.004 ? '−' : '') + nf(2).format(Math.abs(x)) + ' USD' : '–'; }
  function pst(x, d = 2) { return ok(x) ? (x > 0 ? '+' : x < 0 ? '−' : '') + nf(d).format(Math.abs(x * 100)) + ' %' : '–'; }
  function pstU(x, d = 1) { return ok(x) ? nf(d).format(x * 100) + ' %' : '–'; }
  // Akseverdier med så mange desimaler som steget trenger; uten steg (verktøytips, tabell) to desimaler.
  function usdAkse(v, steg) { return nf(steg == null ? 2 : steg < 0.1 ? 2 : steg < 1 ? 1 : 0).format(v); }
  function kl(x) { return x > 0.004 ? 'pluss' : x < -0.004 ? 'minus' : ''; }
  function pris(p) { return ok(p) ? M.prisTekst(p) : '–'; }
  function prisPresis(p, sym) {
    if (!ok(p)) return '–';
    const steg = G.filtre[sym] && G.filtre[sym].prisSteg;
    const d = steg ? M.desimaler(steg) : (p >= 1 ? 2 : 4);
    return p.toLocaleString('nb-NO', { minimumFractionDigits: Math.min(d, 2), maximumFractionDigits: d });
  }
  function antall(a) { return ok(a) ? (+a.toPrecision(6)).toLocaleString('nb-NO', { maximumFractionDigits: 8 }) : '–'; }
  function tid(t) { return t ? GRAF.fullTid(t) : '–'; }
  function relTid(t) {
    const s = Math.round((Date.now() - t) / 1000);
    if (s < 60) return 'akkurat nå';
    if (s < 3600) return `for ${Math.round(s / 60)} min siden`;
    if (s < 86400) return `for ${Math.round(s / 3600)} t siden`;
    return `for ${Math.round(s / 86400)} døgn siden`;
  }
  function varighet(min) {
    if (!ok(min)) return '–';
    if (min < 60) return `${Math.round(min)} min`;
    if (min < 2880) return `${nf(1).format(min / 60)} t`;
    return `${nf(1).format(min / 1440)} døgn`;
  }
  const basis = s => M.basis(s);
  const navn = s => NAVN[basis(s)] || basis(s);
  function mynter() { return (G.cfg && G.cfg.mynter) || M.STANDARD.mynter; }

  async function hentJson(url, cache) {
    const svar = await fetch(url, { cache: cache || 'no-cache' });
    if (!svar.ok) throw new Error(`HTTP ${svar.status}`);
    return svar.json();
  }

  function flis(beholder, etikett, verdi, under, klasse) {
    const f = el('div', 'flis');
    f.append(el('div', 'flis-etikett', etikett));
    const v = el('div', 'flis-tall' + (klasse ? ' ' + klasse : ''), verdi);
    v.title = verdi;
    f.append(v);
    if (under) f.append(el('div', 'flis-under', under));
    beholder.append(f);
  }

  function tabell(tab, kolonner, rader, tomTekst) {
    tab.textContent = '';
    const hode = el('tr');
    for (const k of kolonner) hode.append(el('th', k.tall ? 'tall' : null, k.navn));
    tab.append(hode);
    if (!rader.length) {
      const tr = el('tr');
      const td = el('td', 'tom', tomTekst || 'Ingenting ennå.');
      td.colSpan = kolonner.length;
      tr.append(td);
      tab.append(tr);
      return;
    }
    for (const r of rader) {
      const tr = el('tr');
      for (const k of kolonner) {
        const v = k.verdi(r);
        const td = el('td', [k.tall ? 'tall' : '', k.klasse ? k.klasse(r) : ''].join(' ').trim() || null, v);
        tr.append(td);
      }
      tab.append(tr);
    }
  }

  function melding(tekst, feil) {
    const m = $('#melding');
    m.hidden = !tekst;
    m.textContent = tekst || '';
    m.classList.toggle('feil', !!feil);
  }

  // ---------- Data ----------

  async function lastBot() {
    const v = '?v=' + Math.floor(Date.now() / 60000);
    const [t, h, k, c] = await Promise.allSettled([
      hentJson(KILDE + 'tilstand.json' + v), hentJson(KILDE + 'handler.json' + v),
      hentJson(KILDE + 'kurve.json' + v), hentJson('innstillinger.json?v=' + Math.floor(Date.now() / 60000))
    ]);
    G.tilstand = t.status === 'fulfilled' ? t.value : null;
    G.handler = h.status === 'fulfilled' ? h.value : [];
    G.kurve = k.status === 'fulfilled' ? k.value : [];
    const cfgFil = c.status === 'fulfilled' ? c.value : {};
    G.cfg = M.medStandard((G.tilstand && G.tilstand.innstillinger) || cfgFil);
    G.cfgFil = M.medStandard(cfgFil);
    if (!G.kursMynt) G.kursMynt = mynter()[0];
    if (!G.selvMynt) G.selvMynt = mynter()[0];
    if (!G.tilstand) melding('Boten har ikke lagret noe ennå. Første kjøring kommer innen et kvarter etter at den er satt i gang.');
    else melding('');
  }

  async function hentLive() {
    try {
      const syms = mynter();
      const d = await hentJson(BINANCE + 'ticker/24hr?symbols=' + encodeURIComponent(JSON.stringify(syms)), 'no-store');
      for (const x of d) {
        G.live[x.symbol] = { pris: +x.lastPrice, endring: +x.priceChangePercent / 100, bud: +x.bidPrice, tilbud: +x.askPrice, tid: Date.now() };
      }
    } catch (e) { /* beholder forrige kurs */ }
  }

  async function hentFiltre() {
    if (Object.keys(G.filtre).length) return G.filtre;
    try {
      const d = await hentJson(BINANCE + 'exchangeInfo?symbols=' + encodeURIComponent(JSON.stringify(mynter())), 'default');
      for (const s of d.symbols) {
        const f = Object.fromEntries(s.filters.map(x => [x.filterType, x]));
        G.filtre[s.symbol] = { steg: +f.LOT_SIZE.stepSize, prisSteg: +f.PRICE_FILTER.tickSize, minVerdi: +((f.NOTIONAL || f.MIN_NOTIONAL || {}).minNotional || 5) };
      }
    } catch (e) { /* bruker standard */ }
    return G.filtre;
  }

  function tilLys(k) { return { t: k[0], o: +k[1], h: +k[2], l: +k[3], c: +k[4], v: +k[5], tSlutt: k[6] }; }

  async function hentLys(sym, iv, antallLys) {
    const nokkel = `${sym}-${iv}-${antallLys}`;
    const c = G.lysCache[nokkel];
    if (c && Date.now() - c.tid < 60000) return c.lys;
    const d = await hentJson(`${BINANCE}klines?symbol=${sym}&interval=${iv}&limit=${Math.min(1000, antallLys)}`, 'no-store');
    const lys = d.map(tilLys);
    G.lysCache[nokkel] = { tid: Date.now(), lys };
    return lys;
  }

  async function hentHistorikk(sym, iv, fra, til, framdrift) {
    const ut = [];
    let t = fra;
    while (t < til) {
      const d = await hentJson(`${BINANCE}klines?symbol=${sym}&interval=${iv}&startTime=${t}&endTime=${til}&limit=1000`, 'default');
      if (!d.length) break;
      for (const k of d) ut.push(tilLys(k));
      framdrift && framdrift(ut.length);
      if (d.length < 1000) break;
      t = d[d.length - 1][0] + 1;
    }
    return ut;
  }

  function priser() {
    const p = {};
    for (const s of mynter()) p[s] = (G.live[s] && G.live[s].pris) || (G.tilstand && G.tilstand.priser && G.tilstand.priser[s]) || null;
    return p;
  }

  function nesteKjoring(naa) {
    const d = new Date(naa);
    const m = d.getUTCMinutes();
    const t = new Date(naa);
    const neste = [4, 19, 34, 49].find(x => x > m);
    if (neste == null) { t.setUTCHours(t.getUTCHours() + 1); t.setUTCMinutes(4, 0, 0); } else t.setUTCMinutes(neste, 0, 0);
    return t.getTime();
  }

  // ---------- Oversikt ----------

  function visOversikt() {
    const T = G.tilstand, k = T && T.konto, p = priser();
    const start = k ? k.startkapital : G.cfg.startkapital;
    const verdi = k ? M.verdi(k, p) : null;
    $('#helt-verdi').textContent = usd(verdi);
    const e = $('#helt-endring');
    e.textContent = k ? `${usdF(verdi - start)} (${pst(verdi / start - 1)}) siden start ${tid(T.start)}` : '';
    e.className = 'helt-endring ' + (k ? kl(verdi - start) : '');
    const ref = T ? M.referanseVerdi(T.referanse, p) : null;
    $('#helt-ref').textContent = T && ref ? `Kjøp og hold ville vært ${usd(ref)} (${pst(ref / start - 1)}). Startet med ${usd(start, 0)}.` : '';

    const modus = G.cfg.modus;
    const merke = $('#modus-merke');
    merke.textContent = modus === 'live' ? 'EKTE PENGER · Binance' : modus === 'testnet' ? 'Binance testbørs · lekepenger' : 'Papirhandel · fiktive penger';
    merke.classList.toggle('live', modus === 'live');

    const s = $('#botstatus');
    s.textContent = '';
    if (T) {
      const gammel = Date.now() - T.oppdatert > 45 * 60000;
      const l1 = el('div');
      const prikk = el('span', 'prikk' + (gammel ? ' gammel' : ''));
      l1.append(prikk, document.createTextNode('Sist kjørt '), el('b', null, relTid(T.oppdatert)), document.createTextNode(` (${tid(T.oppdatert)})`));
      s.append(l1);
      s.append(el('div', null, gammel
        ? 'Boten har ikke kjørt på en stund. GitHub kan være forsinket, eller kjøringen har feilet.'
        : `Neste planlagte kjøring ca. ${tid(nesteKjoring(Date.now())).split(' ').pop()} (GitHub kan forsinke den)`));
      s.append(el('div', null, `${M.INTERVALL_MS[G.cfg.strategi.intervall] ? G.cfg.strategi.intervall : ''}-lys · ${T.runder} kjøringer${G.cfg.aktiv ? '' : ' · PAUSE: kjøper ikke'}`));
    }

    const f = $('#fliser');
    f.textContent = '';
    if (k) {
      const kontanter = k.saldo[k.valuta] || 0;
      const npos = Object.keys(k.posisjoner).length;
      const st = M.statistikk(G.handler, G.kurve.length ? G.kurve : [[0, start, start]], start);
      flis(f, 'Kontanter', usd(kontanter), pstU(kontanter / verdi, 0) + ' av verdien');
      flis(f, 'I mynter', usd(verdi - kontanter), npos ? `${npos} åpne posisjoner` : 'Ingen åpne posisjoner');
      flis(f, 'Realisert resultat', usdF(k.realisert), 'etter gebyrer', kl(k.realisert));
      flis(f, 'Gebyrer betalt', usd(k.gebyrTotalt), pstU(k.gebyrTotalt / start, 2) + ' av startkapitalen');
      flis(f, 'Lukkede handler', String(st.handler), st.handler ? `${pstU(st.treff, 0)} med gevinst` : 'Ingen ennå');
      flis(f, 'Største fall', pstU(st.maksNedgang, 1), 'fra toppen');
    }

    visVerdigraf(verdi, ref);
    visMynter();
    visKursgraf();
    visLogg($('#logg-kort'), 8);
  }

  function visVerdigraf(verdiNaa, refNaa) {
    if (!G.grafer.verdi) {
      G.grafer.verdi = GRAF.lag($('#graf-verdi'), { hoyde: 280, navn: 'Verdiutvikling for boten og kjøp og hold', yFormat: usdAkse, tom: 'Ingen kjøringer ennå' });
    }
    let kurve = G.kurve.slice();
    if (G.tilstand && ok(verdiNaa) && G.live[mynter()[0]]) kurve.push([Date.now(), verdiNaa, refNaa]);
    if (G.periode) {
      const fra = Date.now() - G.periode * 864e5;
      kurve = kurve.filter(p => p[0] >= fra);
    }
    const start = G.tilstand ? G.tilstand.konto.startkapital : G.cfg.startkapital;
    G.grafer.verdi.sett({
      serier: [
        { navn: 'Boten', type: 'linje', farge: '--graf-linje', data: kurve.map(p => [p[0], p[1]]), flate: true, endeTekst: v => nf(2).format(v) },
        { navn: 'Kjøp og hold', type: 'linje', farge: '--graf-ref', data: kurve.map(p => [p[0], p[2]]), endeTekst: v => nf(2).format(v) }
      ],
      referanser: [{ verdi: start, navn: 'Start' }]
    });
  }

  function posisjonInfo(pos, sym) {
    const p = priser()[sym];
    const sats = M.gebyrSats(G.cfg, false);
    const verdi = pos.antall * p;
    const netto = verdi * (1 - sats);
    const res = netto - pos.kostnad;
    return { pris: p, verdi, res, resPst: res / pos.kostnad };
  }

  function visMynter() {
    const b = $('#mynter');
    b.textContent = '';
    const T = G.tilstand;
    for (const sym of mynter()) {
      const kort = el('button', 'mynt');
      kort.type = 'button';
      const l = G.live[sym] || {};
      const topp = el('div', 'mynt-topp');
      const n = el('div', 'mynt-navn', basis(sym));
      n.append(el('small', null, navn(sym)));
      const pos = T && T.konto.posisjoner[sym];
      if (pos) n.append(el('span', 'mynt-merke', 'Eier'));
      const prisBoks = el('div');
      prisBoks.append(el('div', 'mynt-pris', pris(l.pris || (T && T.priser[sym]))));
      prisBoks.append(el('div', 'mynt-endring ' + kl(l.endring), ok(l.endring) ? pst(l.endring) + ' (24 t)' : ''));
      topp.append(n, prisBoks);
      kort.append(topp);
      const sg = T && T.signaler && T.signaler[sym];
      kort.append(el('div', 'mynt-status', sg ? sg.status : 'Venter på første kjøring.'));
      if (pos) {
        const info = posisjonInfo(pos, sym);
        const boks = el('div', 'mynt-pos');
        const rad = (a, bTekst, klasse) => { const r = el('div', 'rad'); r.append(el('span', null, a), el('span', klasse || null, bTekst)); boks.append(r); };
        rad('Antall', `${antall(pos.antall)} ${basis(sym)}`);
        rad('Kjøpt til', pris(pos.inngang));
        rad('Verdi nå', usd(info.verdi));
        rad('Resultat netto', `${usdF(info.res)} (${pst(info.resPst)})`, kl(info.res));
        rad('Stopp', pris(pos.stopp));
        if (pos.mal) rad('Kursmål', pris(pos.mal));
        kort.append(boks);
      }
      kort.addEventListener('click', () => {
        G.kursMynt = sym;
        visKursgraf();
        $('#graf-kurs').closest('.kort').scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      b.append(kort);
    }
  }

  function segment(beholder, valgt, vedValg) {
    beholder.textContent = '';
    for (const sym of mynter()) {
      const k = el('button', null, basis(sym));
      k.type = 'button';
      k.setAttribute('aria-pressed', String(sym === valgt));
      k.addEventListener('click', () => vedValg(sym));
      beholder.append(k);
    }
  }

  async function kursData(sym, handler, egenPos) {
    const iv = G.cfg.strategi.intervall;
    const ivMin = M.INTERVALL_MS[iv] / 60000;
    const dager = document.documentElement.clientWidth < 640 ? 3 : 7;
    const vis = Math.min(700, Math.round((dager * 24 * 60) / ivMin));
    const lys = await hentLys(sym, iv, Math.min(1000, vis + G.cfg.strategi.emaTrend + 50));
    const c = lys.map(x => x.c);
    const sakte = M.ema(c, G.cfg.strategi.emaSakte), trend = M.ema(c, G.cfg.strategi.emaTrend);
    const fra = Math.max(0, lys.length - vis);
    const synlig = lys.slice(fra);
    const t0 = synlig[0].t;
    const markorer = handler.filter(h => h.symbol === sym && h.tid >= t0).map(h => ({
      t: h.tid, verdi: h.pris, type: h.side,
      tekst: `${h.side === 'kjop' ? 'Kjøp' : 'Salg'} ${antall(h.antall)} til ${pris(h.pris)}${h.resultat != null ? ` · ${usdF(h.resultat)}` : ''}${h.grunn ? ` · ${h.grunn}` : ''}`
    }));
    const referanser = [];
    if (egenPos) {
      if (egenPos.stopp) referanser.push({ verdi: egenPos.stopp, navn: 'Stopp' });
      if (egenPos.mal) referanser.push({ verdi: egenPos.mal, navn: 'Kursmål' });
      referanser.push({ verdi: egenPos.inngang, navn: 'Kjøpt' });
    }
    return {
      serier: [
        { navn: `${basis(sym)}/USDT`, type: 'lys', farge: '--graf-opp', data: synlig },
        { navn: `EMA ${G.cfg.strategi.emaSakte}`, type: 'linje', farge: '--graf-linje', data: synlig.map((x, i) => [x.t, sakte[fra + i]]) },
        { navn: `EMA ${G.cfg.strategi.emaTrend} (trend)`, type: 'linje', farge: '--graf-ref', data: synlig.map((x, i) => [x.t, trend[fra + i]]) }
      ],
      referanser, markorer
    };
  }

  async function visKursgraf() {
    const sym = G.kursMynt || mynter()[0];
    segment($('#kurs-velger'), sym, s => { G.kursMynt = s; visKursgraf(); });
    $('#kurs-intervall').textContent = `· ${basis(sym)} · ${G.cfg.strategi.intervall}-lys`;
    if (!G.grafer.kurs) G.grafer.kurs = GRAF.lag($('#graf-kurs'), { hoyde: 320, navn: 'Kursgraf', yFormat: v => M.prisTekst(v) });
    try {
      const pos = G.tilstand && G.tilstand.konto.posisjoner[sym];
      G.grafer.kurs.sett(await kursData(sym, G.handler, pos));
    } catch (e) {
      G.grafer.kurs.sett({ serier: [] });
    }
  }

  function visLogg(ul, maks) {
    ul.textContent = '';
    const logg = (G.tilstand && G.tilstand.logg) || [];
    if (!logg.length) { ul.append(el('li', 'tom', 'Ingen hendelser ennå.')); return; }
    const IKON = { kjop: '▲ Kjøp', selg: '▼ Salg', info: '', advarsel: '⚠', feil: '✖ Feil' };
    for (const h of logg.slice(0, maks)) {
      const li = el('li');
      const t = el('time', null, tid(h.tid));
      const tekst = el('div', h.type === 'feil' || h.type === 'advarsel' ? h.type : null);
      if (IKON[h.type]) tekst.append(el('span', 'ikon', IKON[h.type]));
      if (h.sym) tekst.append(el('b', null, basis(h.sym) + ': '));
      tekst.append(document.createTextNode(h.tekst));
      li.append(t, tekst);
      ul.append(li);
    }
  }

  // ---------- Handler ----------

  function visHandler() {
    const T = G.tilstand;
    const start = T ? T.konto.startkapital : G.cfg.startkapital;
    const st = M.statistikk(G.handler, G.kurve.length ? G.kurve : [[0, start, start]], start);
    const f = $('#handler-fliser');
    f.textContent = '';
    flis(f, 'Lukkede handler', String(st.handler), `${st.vunnet} med gevinst, ${st.tapt} med tap`);
    flis(f, 'Treffprosent', st.handler ? pstU(st.treff, 0) : '–');
    flis(f, 'Snitt gevinst', st.vunnet ? usd(st.snittGevinst) : '–', null, st.vunnet ? 'pluss' : '');
    flis(f, 'Snitt tap', st.tapt ? usd(-st.snittTap) : '–', null, st.tapt ? 'minus' : '');
    flis(f, 'Gebyrer totalt', usd(st.gebyr), `${G.handler.length} ordre`);
    flis(f, 'Snitt holdetid', st.handler ? varighet(st.snittHoldMin) : '–');

    const pos = T ? Object.values(T.konto.posisjoner) : [];
    tabell($('#tab-posisjoner'), [
      { navn: 'Mynt', verdi: p => basis(p.symbol) },
      { navn: 'Antall', tall: true, verdi: p => antall(p.antall) },
      { navn: 'Kjøpt til', tall: true, verdi: p => pris(p.inngang) },
      { navn: 'Kurs nå', tall: true, verdi: p => pris(priser()[p.symbol]) },
      { navn: 'Verdi', tall: true, verdi: p => usd(posisjonInfo(p, p.symbol).verdi) },
      { navn: 'Resultat etter salg', tall: true, verdi: p => { const i = posisjonInfo(p, p.symbol); return `${usdF(i.res)} (${pst(i.resPst)})`; }, klasse: p => kl(posisjonInfo(p, p.symbol).res) },
      { navn: 'Stopp', tall: true, verdi: p => pris(p.stopp) },
      { navn: 'Kursmål', tall: true, verdi: p => (p.mal ? pris(p.mal) : '–') },
      { navn: 'Kjøpt', verdi: p => tid(p.tid) },
      { navn: 'Grunn', klasse: () => 'grunn', verdi: p => p.grunn || '' }
    ], pos, 'Ingen åpne posisjoner. Boten venter på signal.');

    const rader = G.handler.slice().reverse();
    tabell($('#tab-handler'), handelKolonner(), rader, 'Ingen handler ennå.');
  }

  function handelKolonner() {
    return [
      { navn: 'Tid', verdi: h => tid(h.tid) },
      { navn: 'Mynt', verdi: h => basis(h.symbol) },
      { navn: 'Handel', verdi: h => (h.side === 'kjop' ? 'Kjøp' : 'Salg'), klasse: h => 'side-' + h.side },
      { navn: 'Pris', tall: true, verdi: h => pris(h.pris) },
      { navn: 'Antall', tall: true, verdi: h => antall(h.antall) },
      { navn: 'Beløp', tall: true, verdi: h => usd(h.verdi) },
      { navn: 'Gebyr', tall: true, verdi: h => usd(h.gebyr, 3) },
      { navn: 'Resultat', tall: true, verdi: h => (h.resultat != null ? `${usdF(h.resultat)} (${pst(h.resultatPst)})` : ''), klasse: h => kl(h.resultat || 0) },
      { navn: 'Holdt', tall: true, verdi: h => (h.holdtMin != null ? varighet(h.holdtMin) : '') },
      { navn: 'Grunn', klasse: () => 'grunn', verdi: h => h.grunn || '' }
    ];
  }

  function lastNedCsv() {
    const kol = ['tid', 'mynt', 'handel', 'pris', 'antall', 'belop_usd', 'gebyr_usd', 'resultat_usd', 'grunn'];
    const linjer = [kol.join(';')];
    for (const h of G.handler) {
      linjer.push([new Date(h.tid).toISOString(), h.symbol, h.side, h.pris, h.antall, h.verdi.toFixed(2), h.gebyr.toFixed(4),
        h.resultat != null ? h.resultat.toFixed(2) : '', '"' + String(h.grunn || '').replace(/"/g, '""') + '"'].join(';'));
    }
    const a = el('a');
    a.href = URL.createObjectURL(new Blob([linjer.join('\n')], { type: 'text/csv' }));
    a.download = 'trading-handler.csv';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  // ---------- Test strategi ----------

  function fyllTestSkjema(cfg) {
    const f = $('#test-skjema');
    const s = cfg.strategi, r = cfg.risiko;
    f.intervall.value = s.intervall;
    f.startkapital.value = cfg.startkapital;
    f.tilbaketrekk.checked = s.tilbaketrekk;
    f.utbrudd.checked = s.utbrudd;
    f.bunnkjop.checked = s.bunnkjop;
    f.rsiKjop.value = s.rsiKjop;
    f.stoppAtr.value = s.stoppAtr;
    f.malAtr.value = s.malAtr;
    f.trailAtr.value = s.trailAtr;
    f.maksTimer.value = s.maksTimer;
    f.risiko.value = +(r.risikoPerHandel * 100).toFixed(2);
    f.maksAndel.value = Math.round(r.maksAndelPerMynt * 100);
    f.gebyr.value = +(cfg.gebyr.taker * 100).toFixed(3);
    f.bnbRabatt.checked = cfg.gebyr.bnbRabatt;
    const b = $('#test-mynter');
    b.textContent = '';
    for (const sym of mynter()) {
      const l = el('label');
      const i = el('input');
      i.type = 'checkbox'; i.name = 'mynt'; i.value = sym; i.checked = true;
      l.append(i, document.createTextNode(basis(sym)));
      b.append(l);
    }
  }

  function cfgFraSkjema() {
    const f = $('#test-skjema');
    const tallV = (n, std) => { const v = parseFloat(String(f[n].value).replace(',', '.')); return isFinite(v) ? v : std; };
    const g = tallV('gebyr', 0.1) / 100;
    return M.medStandard(M.flett(G.cfg, {
      startkapital: tallV('startkapital', 1000),
      mynter: [...f.querySelectorAll('input[name=mynt]:checked')].map(i => i.value),
      strategi: {
        intervall: f.intervall.value, tilbaketrekk: f.tilbaketrekk.checked, utbrudd: f.utbrudd.checked, bunnkjop: f.bunnkjop.checked,
        rsiKjop: tallV('rsiKjop', 40), stoppAtr: tallV('stoppAtr', 2), malAtr: tallV('malAtr', 4), trailAtr: tallV('trailAtr', 2.5), maksTimer: tallV('maksTimer', 24)
      },
      risiko: { risikoPerHandel: tallV('risiko', 1) / 100, maksAndelPerMynt: tallV('maksAndel', 30) / 100 },
      gebyr: { taker: g, maker: g, bnbRabatt: f.bnbRabatt.checked }
    }));
  }

  async function kjorTest(e) {
    e.preventDefault();
    const cfg = cfgFraSkjema();
    const fram = $('#test-framdrift');
    const knapp = $('#test-kjor');
    if (!cfg.mynter.length) { fram.textContent = 'Velg minst én mynt.'; return; }
    let dager = +$('#test-skjema').dager.value;
    const iv = cfg.strategi.intervall, ivMs = M.INTERVALL_MS[iv];
    let notat = '';
    if (iv === '15m' && dager > 90) { dager = 90; notat = ' (15-minutters lys: høyst 90 dager)'; }
    knapp.disabled = true;
    try {
      const til = Math.floor(Date.now() / ivMs) * ivMs;
      const fra = til - dager * 864e5;
      const oppvarming = (cfg.strategi.emaTrend + 60) * ivMs;
      const data = {};
      for (const sym of cfg.mynter) {
        fram.textContent = `Henter ${basis(sym)} …`;
        data[sym] = await hentHistorikk(sym, iv, fra - oppvarming, til, n => { fram.textContent = `Henter ${basis(sym)}: ${n} lys …`; });
      }
      fram.textContent = 'Regner …';
      await new Promise(r => setTimeout(r, 30));
      const r = M.backtest(data, cfg, { fra, filtre: await hentFiltre() });
      visTestResultat(r, cfg, data, fra);
      fram.textContent = `Ferdig: ${dager} dager${notat}.`;
    } catch (err) {
      fram.textContent = 'Klarte ikke å hente kurser fra Binance: ' + err.message;
    } finally {
      knapp.disabled = false;
    }
  }

  function visTestResultat(r, cfg, data, fra) {
    $('#test-resultat').hidden = false;
    const s = r.stat;
    const f = $('#test-fliser');
    f.textContent = '';
    flis(f, 'Resultat', pst(s.avkastning), usdF(s.sluttverdi - cfg.startkapital), kl(s.avkastning));
    flis(f, 'Kjøp og hold', pst(s.refAvkastning), 'samme mynter, samme periode', kl(s.refAvkastning));
    flis(f, 'Lukkede handler', String(s.handler), s.handler ? `${pstU(s.treff, 0)} med gevinst` : '');
    flis(f, 'Gebyrer', usd(s.gebyr), pstU(s.gebyr / cfg.startkapital, 1) + ' av startkapitalen');
    flis(f, 'Største fall', pstU(s.maksNedgang, 1), 'fra toppen');
    flis(f, 'Gevinst / tap', s.handler && ok(s.profittfaktor) ? nf(2).format(s.profittfaktor) : '–', 'over 1 betyr mer vunnet enn tapt');

    if (!G.grafer.test) G.grafer.test = GRAF.lag($('#graf-test'), { hoyde: 280, navn: 'Verdiutvikling i testen', yFormat: usdAkse });
    const steg = Math.max(1, Math.floor(r.kurve.length / 1500));
    const kurve = r.kurve.filter((_, i) => i % steg === 0 || i === r.kurve.length - 1);
    G.grafer.test.sett({
      serier: [
        { navn: 'Strategien', type: 'linje', farge: '--graf-linje', data: kurve.map(p => [p[0], p[1]]), flate: true, endeTekst: v => nf(0).format(v) },
        { navn: 'Kjøp og hold', type: 'linje', farge: '--graf-ref', data: kurve.map(p => [p[0], p[2]]), endeTekst: v => nf(0).format(v) }
      ],
      referanser: [{ verdi: cfg.startkapital, navn: 'Start' }]
    });

    const perMynt = cfg.mynter.map(sym => {
      const salg = r.handler.filter(h => h.symbol === sym && h.side === 'selg');
      const lys = data[sym].filter(x => x.t >= fra);
      return {
        sym, n: salg.length, vunnet: salg.filter(h => h.resultat > 0).length,
        res: salg.reduce((a, h) => a + h.resultat, 0),
        gebyr: r.handler.filter(h => h.symbol === sym).reduce((a, h) => a + h.gebyr, 0),
        kurs: lys.length ? lys[lys.length - 1].c / lys[0].o - 1 : null
      };
    });
    tabell($('#tab-test-mynt'), [
      { navn: 'Mynt', verdi: m => basis(m.sym) },
      { navn: 'Handler', tall: true, verdi: m => String(m.n) },
      { navn: 'Treff', tall: true, verdi: m => (m.n ? pstU(m.vunnet / m.n, 0) : '–') },
      { navn: 'Resultat', tall: true, verdi: m => usdF(m.res), klasse: m => kl(m.res) },
      { navn: 'Gebyrer', tall: true, verdi: m => usd(m.gebyr) },
      { navn: 'Kursendring', tall: true, verdi: m => pst(m.kurs), klasse: m => kl(m.kurs) }
    ], perMynt);

    const utdrag = { strategi: cfg.strategi, risiko: cfg.risiko, gebyr: cfg.gebyr };
    $('#test-json').textContent = JSON.stringify(utdrag, null, 2);
    tabell($('#tab-test-handler'), handelKolonner(), r.handler.slice().reverse().slice(0, 300), 'Strategien fant ingen handler i perioden.');
  }

  // ---------- Handle selv ----------

  function lesSelv() {
    try {
      const d = JSON.parse(localStorage.getItem(SELV_NOKKEL));
      if (d && d.konto) return d;
    } catch (e) { /* ny konto */ }
    const konto = M.nyKonto(M.medStandard({}), Date.now());
    delete konto.handler;
    return { konto, handler: [] };
  }
  function lagreSelv(d) { localStorage.setItem(SELV_NOKKEL, JSON.stringify(d)); }

  function visSelv() {
    const d = lesSelv(), k = d.konto, p = priser();
    const verdi = M.verdi(k, p);
    $('#selv-verdi').textContent = usd(verdi);
    const e = $('#selv-endring');
    e.textContent = `${usdF(verdi - k.startkapital)} (${pst(verdi / k.startkapital - 1)}) · gebyrer betalt ${usd(k.gebyrTotalt)}`;
    e.className = 'helt-endring ' + kl(verdi - k.startkapital);

    const sym = G.selvMynt;
    segment($('#selv-velger'), sym, s => { G.selvMynt = s; visSelv(); });
    const l = G.live[sym] || {};
    $('#selv-ask').textContent = prisPresis(l.tilbud, sym);
    $('#selv-bid').textContent = prisPresis(l.bud, sym);
    const pos = k.posisjoner[sym];
    $('#selv-eier').textContent = pos ? `${antall(pos.antall)} ${basis(sym)}` : `0 ${basis(sym)}`;
    oppdaterSelvInfo();

    tabell($('#tab-selv-beholdning'), [
      { navn: 'Mynt', verdi: q => basis(q.symbol) },
      { navn: 'Antall', tall: true, verdi: q => antall(q.antall) },
      { navn: 'Snittpris', tall: true, verdi: q => pris(q.inngang) },
      { navn: 'Kurs nå', tall: true, verdi: q => pris(p[q.symbol]) },
      { navn: 'Verdi', tall: true, verdi: q => usd(q.antall * p[q.symbol]) },
      { navn: 'Resultat etter salg', tall: true, verdi: q => { const i = posisjonInfo(q, q.symbol); return `${usdF(i.res)} (${pst(i.resPst)})`; }, klasse: q => kl(posisjonInfo(q, q.symbol).res) }
    ], Object.values(k.posisjoner), `Bare kontanter: ${usd(k.saldo[k.valuta])}.`);
    tabell($('#tab-selv-handler'), handelKolonner().filter(c => c.navn !== 'Grunn' && c.navn !== 'Holdt'), d.handler.slice().reverse(), 'Du har ikke handlet ennå.');
    visSelvGraf(d);
  }

  async function visSelvGraf(d) {
    if (!G.grafer.selv) G.grafer.selv = GRAF.lag($('#graf-selv'), { hoyde: 280, navn: 'Kursgraf', yFormat: v => M.prisTekst(v) });
    try {
      const pos = d.konto.posisjoner[G.selvMynt];
      G.grafer.selv.sett(await kursData(G.selvMynt, d.handler, pos ? { inngang: pos.inngang } : null));
    } catch (e) { G.grafer.selv.sett({ serier: [] }); }
  }

  function oppdaterSelvInfo() {
    const sym = G.selvMynt, l = G.live[sym] || {}, d = lesSelv();
    const belop = parseFloat(String($('#selv-belop').value).replace(',', '.')) || 0;
    const sats = M.gebyrSats(G.cfg, false);
    $('#selv-kjop-info').textContent = l.tilbud && belop
      ? `Du får ca. ${antall((belop / (l.tilbud * (1 + G.cfg.slure))) * (1 - sats))} ${basis(sym)}. Gebyr ca. ${usd(belop * sats, 3)} (${pstU(sats, 3)}). Ledig: ${usd(d.konto.saldo[d.konto.valuta])}.`
      : '';
    const pos = d.konto.posisjoner[sym];
    $('#selv-selg-info').textContent = pos && l.bud
      ? `Alt er verdt ca. ${usd(pos.antall * l.bud * (1 - sats))} etter gebyr.`
      : `Du eier ikke ${basis(sym)}.`;
  }

  async function ferskKurs(sym) {
    const d = await hentJson(`${BINANCE}ticker/bookTicker?symbol=${sym}`, 'no-store');
    const l = G.live[sym] || (G.live[sym] = {});
    l.bud = +d.bidPrice; l.tilbud = +d.askPrice; l.pris = (l.bud + l.tilbud) / 2;
    return l;
  }

  async function selvKjop(andel) {
    const sym = G.selvMynt, d = lesSelv(), k = d.konto;
    const sats = M.gebyrSats(G.cfg, false);
    let belop = andel ? (k.saldo[k.valuta] * andel) / (1 + (G.cfg.gebyr.bnbRabatt ? sats : 0)) : parseFloat(String($('#selv-belop').value).replace(',', '.'));
    belop = Math.min(belop, k.saldo[k.valuta]);
    if (andel) { $('#selv-belop').value = Math.floor(belop * 100) / 100; oppdaterSelvInfo(); return; }
    if (!(belop >= 5)) { alert('Minste ordre på Binance er 5 USD.'); return; }
    try {
      const l = await ferskKurs(sym);
      await hentFiltre();
      const fyll = M.simulerKjop(l.tilbud * (1 + G.cfg.slure), belop, G.cfg, G.filtre[sym], false);
      if (!fyll) { alert('Beløpet er for lite.'); return; }
      const gammel = k.posisjoner[sym];
      k.handler = d.handler;
      M.bokforKjop(k, sym, fyll, { stopp: null, grunn: 'Manuelt kjøp' }, Date.now());
      const ny = k.posisjoner[sym];
      if (gammel) {
        ny.inngang = (gammel.inngang * gammel.antall + ny.inngang * ny.antall) / (gammel.antall + ny.antall);
        ny.antall += gammel.antall; ny.kostnad += gammel.kostnad; ny.tid = gammel.tid;
      }
      delete k.handler;
      lagreSelv(d);
      visSelv();
    } catch (e) { alert('Fikk ikke kursen fra Binance. Prøv igjen.'); }
  }

  async function selvSelg(andel) {
    const sym = G.selvMynt, d = lesSelv(), k = d.konto;
    const pos = k.posisjoner[sym];
    if (!pos) return;
    try {
      const l = await ferskKurs(sym);
      await hentFiltre();
      const mengde = andel >= 1 ? Math.min(pos.antall, k.saldo[basis(sym)] || pos.antall) : pos.antall * andel;
      const fyll = M.simulerSalg(l.bud * (1 - G.cfg.slure), mengde, G.cfg, G.filtre[sym], false);
      if (!fyll || fyll.verdi < 5) { alert('Ordren blir under 5 USD, som er minste ordre på Binance.'); return; }
      k.handler = d.handler;
      M.bokforSalg(k, sym, fyll, 'Manuelt salg', Date.now());
      delete k.handler;
      lagreSelv(d);
      visSelv();
    } catch (e) { alert('Fikk ikke kursen fra Binance. Prøv igjen.'); }
  }

  // ---------- Om boten ----------

  function visOm() {
    const c = G.cfg, r = c.risiko;
    const s = Object.fromEntries(Object.entries(c.strategi).map(([k, v]) => [k, typeof v === 'number' ? String(v).replace('.', ',') : v]));
    const b = $('#om-strategi');
    b.textContent = '';
    const p = t => b.append(el('p', null, t));
    const ul = (linjer) => { const u = el('ul'); for (const l of linjer) u.append(el('li', null, l)); b.append(u); };
    p(`Boten handler ${mynter().map(basis).join(', ')} mot USDT på spotmarkedet (ingen belåning, ingen shorting). ` +
      `Den ser på ${s.intervall}-lys og vurderer hvert nytt lys når det er lukket.`);
    const kjop = [];
    if (s.tilbaketrekk) kjop.push(`Tilbaketrekk i opptrend: kursen er over EMA ${s.emaTrend}, EMA ${s.emaRask} er over EMA ${s.emaSakte}, RSI har vært under ${s.rsiKjop} de siste ${s.rsiVindu} lysene og krysser nå over ${s.rsiBekreft}.`);
    if (s.utbrudd) kjop.push(`Utbrudd: kursen lukker over toppen de siste ${s.utbruddLengde} lysene med minst ${s.volumFaktor} ganger vanlig volum.`);
    if (s.bunnkjop) kjop.push(`Oversolgt: kursen lukker under Bollinger-båndet med RSI under ${s.rsiBunn}.`);
    kjop.push(`Kjøpet droppes hvis forventet gevinst er mindre enn ${s.minMalVsKost} ganger det en runde koster i gebyr og slure (${pstU(M.rundeKost(c), 2)}).`);
    b.append(el('h3', null, 'Kjøp'));
    ul(kjop);
    b.append(el('h3', null, 'Salg'));
    ul([
      `Stopp-tap ${s.stoppAtr} × ATR under kjøpskursen, lagt inn med en gang.`,
      c.strategi.malAtr ? `Kursmål ${s.malAtr} × ATR over kjøpskursen.` : 'Ingen fast kursmål.',
      `Når kursen har steget like mye som avstanden til stoppen, flyttes stoppen til der gevinsten dekker gebyrene, og deretter følger den ${s.trailAtr} × ATR under toppen.`,
      c.strategi.maksTimer ? `Posisjonen selges senest etter ${s.maksTimer} timer (dagshandel).` : 'Ingen tidsgrense.'
    ]);
    b.append(el('h3', null, 'Risiko'));
    ul([
      `Hver handel risikerer høyst ${pstU(r.risikoPerHandel, 1)} av verdien (inkludert gebyrer), og høyst ${pstU(r.maksAndelPerMynt, 0)} av verdien i én mynt.`,
      `Ingen nye kjøp resten av dagen hvis verdien faller ${pstU(r.dagligTapsgrense, 0)} fra dagens start.`,
      `Nødstopp hvis verdien faller ${pstU(r.maksNedgang, 0)} fra toppen: ingen nye kjøp før boten nullstilles.`,
      `${r.pauseEtterTapTimer} timers pause i en mynt etter en tapshandel.`
    ]);
    b.append(el('h3', null, 'Gebyrer'));
    ul([
      `Binance spot: ${pstU(c.gebyr.taker, 3)} per handel${c.gebyr.bnbRabatt ? ', med 25 % rabatt fordi gebyret betales med BNB' : ''}. Ved kjøp trekkes gebyret i mynten, ved salg i USDT, slik Binance gjør.`,
      `Markedsordre fylles til beste salgskurs ved kjøp og beste kjøpskurs ved salg, pluss ${pstU(c.slure, 2)} slure.`,
      'Backtesten over siste år viste at 15-minutters lys tapte mest på gebyrer. Derfor er 1-times lys standard: færre handler, større bevegelser per handel.'
    ]);

    const rader = [
      ['Modus', c.modus === 'papir' ? 'Papirhandel (fiktive penger)' : c.modus === 'testnet' ? 'Binance testbørs' : 'Ekte handel på Binance'],
      ['Aktiv', c.aktiv ? 'Ja' : 'Nei (kjøper ikke)'],
      ['Startkapital', usd(c.startkapital, 0)],
      ['Mynter', mynter().map(basis).join(', ')],
      ['Lys', s.intervall],
      ['Strategier', [s.tilbaketrekk && 'tilbaketrekk', s.utbrudd && 'utbrudd', s.bunnkjop && 'oversolgt'].filter(Boolean).join(', ')],
      ['Stopp / kursmål / glidende', `${s.stoppAtr} / ${c.strategi.malAtr ? s.malAtr : '–'} / ${s.trailAtr} × ATR`],
      ['Tidsgrense', c.strategi.maksTimer ? `${s.maksTimer} t` : '–'],
      ['Risiko per handel', pstU(r.risikoPerHandel, 1)],
      ['Gebyr', pstU(c.gebyr.taker, 3) + (c.gebyr.bnbRabatt ? ' (BNB-rabatt)' : '')]
    ];
    if (G.cfgFil && JSON.stringify(G.cfgFil) !== JSON.stringify(G.cfg)) rader.push(['Merk', 'Innstillingene på GitHub er endret og tas i bruk ved neste kjøring.']);
    tabell($('#tab-innstillinger'), [{ navn: 'Innstilling', verdi: x => x[0] }, { navn: 'Verdi', verdi: x => x[1] }], rader);
    visLogg($('#logg-full'), 400);
  }

  // ---------- Faner og oppstart ----------

  function visFane() {
    const navnet = (location.hash || '#oversikt').slice(1);
    G.fane = ['oversikt', 'handler', 'test', 'selv', 'om'].includes(navnet) ? navnet : 'oversikt';
    for (const s of document.querySelectorAll('.fane')) s.hidden = s.id !== 'fane-' + G.fane;
    for (const a of document.querySelectorAll('.faner a')) {
      if (a.dataset.fane === G.fane) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    }
    tegnFane();
  }

  function tegnFane() {
    if (G.fane === 'oversikt') visOversikt();
    else if (G.fane === 'handler') visHandler();
    else if (G.fane === 'selv') visSelv();
    else if (G.fane === 'om') visOm();
  }

  function lyttere() {
    window.addEventListener('hashchange', visFane);
    for (const b of document.querySelectorAll('[data-periode]')) {
      b.addEventListener('click', () => {
        G.periode = +b.dataset.periode;
        for (const x of document.querySelectorAll('[data-periode]')) x.setAttribute('aria-pressed', String(x === b));
        visOversikt();
      });
    }
    $('#last-ned-csv').addEventListener('click', lastNedCsv);
    $('#test-skjema').addEventListener('submit', kjorTest);
    $('#test-tilbakestill').addEventListener('click', () => fyllTestSkjema(G.cfgFil || G.cfg));
    $('#selv-kjop').addEventListener('click', () => selvKjop(0));
    $('#selv-belop').addEventListener('input', oppdaterSelvInfo);
    for (const b of document.querySelectorAll('#selv-kjop-snarvei button')) b.addEventListener('click', () => selvKjop(+b.dataset.andel));
    for (const b of document.querySelectorAll('#selv-selg-snarvei button')) {
      b.addEventListener('click', () => {
        const andel = +b.dataset.andel;
        if (confirm(`Selge ${andel >= 1 ? 'alt' : Math.round(andel * 100) + ' %'} av ${basis(G.selvMynt)} til markedskurs?`)) selvSelg(andel);
      });
    }
    $('#selv-nullstill').addEventListener('click', () => {
      if (confirm('Slette dine handler og starte på nytt med 1 000 USD?')) { localStorage.removeItem(SELV_NOKKEL); visSelv(); }
    });
    document.addEventListener('visibilitychange', () => { if (!document.hidden) oppfrisk(true); });
  }

  let sistBot = 0;
  async function oppfrisk(alt) {
    if (document.hidden) return;
    if (alt || Date.now() - sistBot > 120000) { await lastBot(); sistBot = Date.now(); }
    await hentLive();
    tegnFane();
  }

  async function start() {
    lyttere();
    await Promise.all([lastBot(), hentLive()]);
    sistBot = Date.now();
    fyllTestSkjema(G.cfg);
    visFane();
    hentFiltre();
    setInterval(() => oppfrisk(false), 15000);
  }

  start();
})();
