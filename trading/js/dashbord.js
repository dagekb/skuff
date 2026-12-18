// Dashbordet for trading-boten. Leser botens tilstand og backtestene fra datagrenen «trading-data» og kurser
// rett fra Binance. All tekst fra data settes med textContent.
(function () {
  'use strict';

  const M = window.MOTOR;
  const $ = s => document.querySelector(s);
  const BINANCE = 'https://data-api.binance.vision/api/v3/';
  const sp = new URLSearchParams(location.search);
  const LOKAL = ['localhost', '127.0.0.1'].includes(location.hostname);
  const KILDE = sp.get('kilde') || (LOKAL ? '/trading-data/' : 'https://raw.githubusercontent.com/dagekb/skuff/trading-data/');
  // Krypto, aksjer eller valuta (17. desember 2026): hvert marked vises for seg, aldri blandet. Valget huskes i nettleseren,
  // og ?marked=krypto|aksjer|valuta i adressen setter det. Aksjer og valuta har bare historikken (aksjer/historikk/ og
  // valuta/historikk/ på datagrenen). ANNET: ikke krypto (ingen papirhandel, bare historikken).
  const MARKED_NOKKEL = 'trading-marked';
  const MARKEDER = ['krypto', 'aksjer', 'valuta'];
  const MARKED = (() => {
    const q = sp.get('marked');
    try {
      if (MARKEDER.includes(q)) localStorage.setItem(MARKED_NOKKEL, q);
      const m = localStorage.getItem(MARKED_NOKKEL);
      return MARKEDER.includes(m) ? m : 'krypto';
    } catch (e) { return MARKEDER.includes(q) ? q : 'krypto'; }
  })();
  const ANNET = MARKED !== 'krypto';
  const VALUTA = MARKED === 'valuta';
  const LISTE = VALUTA ? M.VALUTAER : M.AKSJER;
  const HIST0 = (ANNET ? MARKED + '/' : '') + 'historikk/';
  // Lån (eieren ba om det 17. desember 2026): en bryter for periodene fra historikken, der strategiene kan låne en
  // andel av kontoen (25, 50 eller 100 %) til 10 % rente per år. Hvert nivå er regnet ut for seg av historikk.js og
  // ligger i historikk/laan-<N>/ med samme filer som ellers, så alle tallene kommer fra en ekte kjøring med lån.
  // LAAN er nivået som vises (0 = uten lån); valget huskes i nettleseren. Bare krypto.
  const LAAN_NOKKEL = 'trading-laan';
  let LAAN = 0, laanMinne = null;
  // Børs (eieren ba om det 17. desember 2026): gebyrene i periodene fra historikken kan regnes for en annen børs enn
  // Binance (M.BORSER, f.eks. Nexo Pro). Hver børs er regnet ut for seg av historikk.js i historikk/bors-<navn>/, uten
  // lån. BORS er børsen som vises (null = Binance); valget huskes i nettleseren. Bare krypto.
  const BORS_NOKKEL = 'trading-bors';
  let BORS = null, borsMinne;
  const hist = () => HIST0 + (BORS ? `bors-${BORS}/` : LAAN ? `laan-${LAAN}/` : '');
  function borsOnsket() {
    if (borsMinne !== undefined) return borsMinne;
    try { return localStorage.getItem(BORS_NOKKEL) || null; } catch (e) { return null; }
  }
  function laanOnsket() {
    if (laanMinne != null) return laanMinne;
    try { return +localStorage.getItem(LAAN_NOKKEL) || 0; } catch (e) { return 0; }
  }
  const NAVN = {
    BTC: 'Bitcoin', ETH: 'Ethereum', XRP: 'XRP', BNB: 'BNB', SOL: 'Solana', ETC: 'Ethereum Classic', ADA: 'Cardano', DOGE: 'Dogecoin',
    LTC: 'Litecoin', TRX: 'Tron', LINK: 'Chainlink', NEXO: 'Nexo', AVAX: 'Avalanche', DOT: 'Polkadot', BCH: 'Bitcoin Cash', XLM: 'Stellar'
  };
  const SELV_NOKKEL = 'trading-selv';
  const AKTIVE_NOKKEL = 'trading-aktive';
  const MYNT_NOKKEL = ANNET ? 'trading-' + MARKED : 'trading-mynter';
  const PERIODER = [90, 180, 365];
  const IV_NAVN = { '15m': '15 min', '1h': '1 time', '4h': '4 timer', '1d': '1 døgn' };
  if (ANNET) for (const a of LISTE) NAVN[M.basis(a.sym)] = a.navn;
  const STIL_NAVN = { dag: 'Korte handler', trend: 'Følger trenden' };
  const PARAM_NAVN = {
    emaRask: 'Rask EMA (lys)', emaSakte: 'Langsom EMA (lys)', emaTrend: 'Trend-EMA (lys)', rsiLengde: 'RSI-lengde (lys)',
    rsiKjop: 'RSI-dukkert under', rsiBekreft: 'RSI krysser over', rsiVindu: 'Ser tilbake (lys)', lengde: 'Lengde (lys)',
    volumFaktor: 'Volum × snittet', bbLengde: 'Bollinger-lengde (lys)', bbBredde: 'Bollinger-bredde (std.avvik)', rsiMaks: 'RSI under',
    rask: 'Rask EMA (lys)', sakte: 'Langsom EMA (lys)', signal: 'Signallinje (lys)', smaTrend: 'Trend-SMA (lys)', smaUt: 'Selg over SMA (lys)',
    faktor: 'Faktor (× ATR)', innLengde: 'Kjøp over toppen for (lys)', utLengde: 'Selg under bunnen for (lys)', rocLengde: 'Ser tilbake (lys)',
    rocProsent: 'Stigning over (%)', kLengde: '%K-lengde (lys)', kGlatt: '%K-utjevning', dGlatt: '%D-utjevning', niva: 'Kjøp under',
    utNiva: 'Selg over', z: 'Standardavvik under snittet', vindu: 'Smaleste bånd på (lys)', nylig: 'For høyst (lys) siden',
    antall: 'Grønne lys på rad', sjanse: 'Sjanse for kjøp per lys', atrLengde: 'ATR-lengde (lys)', stoppAtr: 'Stopp (× ATR)',
    malAtr: 'Kursmål (× ATR, 0 = uten)', trailStartR: 'Glidende stopp fra (× risiko, 0 = av)', trailAtr: 'Glidende stopp (× ATR under toppen)',
    minMalVsKost: 'Forventet gevinst minst (× gebyr)', maksTimer: 'Selg senest etter (timer, 0 = aldri)',
    smaRask: 'Kort snitt, SMA (lys)', smaSakte: 'Langt snitt, SMA (lys)', adxLengde: 'ADX-lengde (lys)', adxNiva: 'ADX minst',
    tenkan: 'Tenkan (lys)', kijun: 'Kijun (lys)', senkouB: 'Senkou B (lys)', sarSteg: 'SAR-steg', sarMaks: 'SAR høyst',
    chLengde: 'Chandelier: topp de siste (lys)', chFaktor: 'Chandelier (× ATR under toppen)', kamaLengde: 'KAMA-lengde (lys)',
    kamaRask: 'KAMA rask', kamaSakte: 'KAMA langsom', hullLengde: 'Hull-lengde (lys)', aroonLengde: 'Aroon-lengde (lys)',
    aroonNiva: 'Aroon opp minst', wrLengde: '%R-lengde (lys)', wrKjop: 'Kjøp når %R krysser opp gjennom', wrSelg: 'Selg når %R er over',
    obvLengde: 'OBV-snitt (lys)',
    btcLengde: 'Bitcoins trendlinje, EMA (lys)', risikoPerHandel: 'Risiko per handel (0,02 = 2 %)', maksAndelPerMynt: 'Maks i én mynt (0,5 = 50 %)', likDel: 'Lik del av kontoen per mynt (1 = på)',
    aarsLaas: 'Gevinstlås fra (0,1 = året +10 %)', laasRisiko: 'Risiko etter gevinstlås (0,25 = en firedel)', aarsTapsgrense: 'Tapsgrense for året (0,1 = −10 %)',
    aarsMinus: 'Risiko når året er i minus (andel)', toppBrems: 'Brems ved fall fra toppen (0,2 = 20 %)', bremsMin: 'Laveste risiko med brems (andel)'
  };

  const G = {
    tilstand: null, handler: {}, kurve: null, cfg: M.medStandard({}), cfgFil: null, live: {}, filtre: {},
    oversikt: null, detaljer: {}, periode: 0, kursMynt: null, selvMynt: null, grafer: {}, lysCache: {}, fane: 'oversikt',
    liste: { periode: ANNET ? '6aar' : '365', intervall: 'alle', vis: 'alle', mynt: 'alle', sorter: 'avkastning', retning: -1, tall: 'avkastning', aarSorter: 'hele', aarRetning: -1, fra: null, til: null },
    hoved: { sti: HIST0 }, utv: {}, utvFeil: {}, periodeRes: null, laanNivaa: [], borser: [],
    detalj: { id: null, periode: null, mynt: null, vis: 150 },
    handlerValg: 'aktive', testValg: null, gammelTilstand: false
  };

  // Historikken for myntene som er valgt: den vanlige kontoen med alle myntene (G.hoved), eller felles konto for et av
  // utvalgene som er regnet ut (alle unntatt én mynt, og BTC, ETH, XRP og BNB; historikk/utvalg/<mappe>/). Andre utvalg
  // vises med pengene delt likt på myntene, hver mynt handlet for seg (solo.json).
  function utvalg() {
    const A = G.hoved.aar;
    if (!A || !Array.isArray(A.utvalg) || alleValgt()) return null;
    const v = valgteMynter();
    const u = A.utvalg.find(x => x.mynter.length === v.length && x.mynter.every(s => v.includes(s)));
    return u && !G.utvFeil[u.mappe] ? u.mappe : null;
  }
  function sett() {
    const u = utvalg();
    return u ? (G.utv[u] || (G.utv[u] = { mappe: u, sti: hist() + 'utvalg/' + u + '/' })) : G.hoved;
  }
  for (const k of ['aar', 'dagerH', 'myntH']) Object.defineProperty(G, k, { get: () => sett()[k] || null });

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
  function poeng(x) { return ok(x) ? (x > 0 ? '+' : x < 0 ? '−' : '') + nf(1).format(Math.abs(x * 100)) : '–'; }
  // Akseverdier med så mange desimaler som steget trenger; uten steg (verktøytips, tabell) to desimaler.
  // Kort beløp til trange steder: 950, 3,1k, 48k, 1,2 mill.
  function kortTall(v) {
    const a = Math.abs(v);
    if (a >= 1e6) return `${nf(a >= 1e7 ? 0 : 1).format(v / 1e6)} mill.`;
    if (a >= 1e3) return `${nf(a >= 1e4 ? 0 : 1).format(v / 1e3)}k`;
    return nf(0).format(v);
  }
  function usdAkse(v, steg) { return nf(steg == null ? 2 : steg < 0.1 ? 2 : steg < 1 ? 1 : 0).format(v); }
  function kl(x) { return x > 0.0004 ? 'pluss' : x < -0.0004 ? 'minus' : ''; }
  function pris(p) { return ok(p) ? M.prisTekst(p) : '–'; }
  function prisPresis(p, sym) {
    if (!ok(p)) return '–';
    const steg = G.filtre[sym] && G.filtre[sym].prisSteg;
    const d = steg ? M.desimaler(steg) : (p >= 1 ? 2 : 4);
    return p.toLocaleString('nb-NO', { minimumFractionDigits: Math.min(d, 2), maximumFractionDigits: d });
  }
  function antall(a) { return ok(a) ? (+a.toPrecision(6)).toLocaleString('nb-NO', { maximumFractionDigits: 8 }) : '–'; }
  function tid(t) { return t ? GRAF.fullTid(t) : '–'; }
  function dato(t) { return t ? new Date(t).toLocaleDateString('nb-NO', { day: 'numeric', month: 'short', year: 'numeric' }) : '–'; }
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
  function tallTekst(v) { return typeof v === 'number' ? String(+v.toPrecision(6)).replace('.', ',') : String(v); }
  const basis = s => M.basis(s);
  const navn = s => NAVN[basis(s)] || basis(s);
  function mynter() { return ANNET ? LISTE.map(a => a.sym) : (G.cfg && G.cfg.mynter) || M.STANDARD.mynter; }
  // Strategiene i valgt marked: kryptostrategiene, eller alle typene på døgnlys for aksjene.
  const ider = () => (ANNET ? M.strategiIder(MARKED) : M.strategiIder());
  function strat(id) { return M.lagStrategi(id, G.cfg.overstyr); }
  function stratNavn(id) { const s = M.lagStrategi(id); return s ? `${s.navn} · ${IV_NAVN[s.intervall]}` : id; }
  function profitt(s) { return s.handler ? (ok(s.profittfaktor) ? nf(2).format(s.profittfaktor) : (s.vunnet ? '∞' : '–')) : '–'; }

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

  // kolonner: { navn, tall, verdi(r) -> tekst, lag(r) -> node, klasse(r), sorter: nøkkel }
  function tabell(tab, kolonner, rader, tomTekst, valg = {}) {
    tab.textContent = '';
    const hode = el('tr');
    for (const k of kolonner) {
      const th = el('th', k.tall ? 'tall' : null);
      if (k.sorter && valg.vedSorter) {
        const aktiv = valg.sortert === k.sorter;
        th.setAttribute('aria-sort', aktiv ? (valg.retning < 0 ? 'descending' : 'ascending') : 'none');
        const b = el('button', 'sorter', k.navn + (aktiv ? (valg.retning < 0 ? ' ↓' : ' ↑') : ''));
        b.type = 'button';
        b.addEventListener('click', () => valg.vedSorter(k.sorter));
        th.append(b);
      } else th.textContent = k.navn;
      hode.append(th);
    }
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
      const tr = el('tr', valg.radKlasse ? valg.radKlasse(r) : null);
      for (const k of kolonner) {
        const td = el('td', [k.tall ? 'tall' : '', k.klasse ? k.klasse(r) : ''].join(' ').trim() || null);
        if (k.lag) { const n = k.lag(r); if (n) td.append(n); } else td.textContent = k.verdi(r);
        tr.append(td);
      }
      tab.append(tr);
    }
  }

  function melding(boks, tekst, feil) {
    boks.hidden = !tekst;
    boks.textContent = tekst || '';
    boks.classList.toggle('feil', !!feil);
  }

  // Liten kurve (SVG) til tabellene. Tallene står i tabellen, så den er bare pynt for skjermlesere.
  function sparkline(verdier, start) {
    const NS = 'http://www.w3.org/2000/svg';
    const v = (verdier || []).filter(ok);
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 100 28');
    svg.setAttribute('class', 'spark');
    svg.setAttribute('aria-hidden', 'true');
    if (v.length < 2) return svg;
    const min = Math.min(start, ...v), max = Math.max(start, ...v), h = max - min || 1;
    const y = x => 26 - ((x - min) / h) * 24;
    const ref = document.createElementNS(NS, 'line');
    ref.setAttribute('x1', '0'); ref.setAttribute('x2', '100'); ref.setAttribute('y1', y(start)); ref.setAttribute('y2', y(start));
    ref.setAttribute('class', 'spark-start');
    const linje = document.createElementNS(NS, 'polyline');
    linje.setAttribute('points', v.map((x, i) => `${(i / (v.length - 1)) * 100},${y(x).toFixed(1)}`).join(' '));
    linje.setAttribute('class', 'spark-linje');
    svg.append(ref, linje);
    return svg;
  }

  // ---------- Aktive strategier (lagres i nettleseren) ----------

  function aktive() {
    try {
      const a = JSON.parse(localStorage.getItem(AKTIVE_NOKKEL));
      if (Array.isArray(a)) return ider().filter(id => a.includes(id));
    } catch (e) { /* standard */ }
    return ider().filter(id => (G.cfg.aktive || []).includes(id));
  }
  function settAktiv(id, pa) {
    const a = new Set(aktive());
    if (pa) a.add(id); else a.delete(id);
    localStorage.setItem(AKTIVE_NOKKEL, JSON.stringify(ider().filter(x => a.has(x))));
  }
  function stjerne(id, vedEndring) {
    if (ANNET) return el('span', 'stjerne-plass');   // aksjene har ingen papirhandel å aktivere strategier i
    const pa = aktive().includes(id);
    const b = el('button', 'stjerne' + (pa ? ' pa' : ''), pa ? '★' : '☆');
    b.type = 'button';
    b.setAttribute('aria-pressed', String(pa));
    b.setAttribute('aria-label', `${pa ? 'Fjern' : 'Aktiver'} ${stratNavn(id)}`);
    b.title = pa ? 'Aktiv: med i Min portefølje' : 'Aktiver';
    b.addEventListener('click', e => { e.stopPropagation(); settAktiv(id, !pa); (vedEndring || tegnFane)(); });
    return b;
  }

  // ---------- Dine mynter (lagres i nettleseren) ----------
  // Boten papirhandler alle myntene i innstillingene. Valget her styrer hva dashbordet viser, og gir linjen
  // "mynter" som kan kopieres til innstillingene når boten skal handle med ekte penger.

  function valgteMynter() {
    try {
      const a = JSON.parse(localStorage.getItem(MYNT_NOKKEL));
      if (Array.isArray(a)) { const v = mynter().filter(s => a.includes(s)); if (v.length) return v; }
    } catch (e) { /* alle */ }
    return mynter().slice();
  }
  function settValgteMynter(liste) {
    const v = mynter().filter(s => liste.includes(s));
    if (!v.length || v.length === mynter().length) localStorage.removeItem(MYNT_NOKKEL);
    else localStorage.setItem(MYNT_NOKKEL, JSON.stringify(v));
  }
  const alleValgt = () => valgteMynter().length === mynter().length;
  const dineTekst = () => (alleValgt() ? `Dine mynter (alle ${mynter().length})` : `Dine mynter (${valgteMynter().map(basis).join(', ')})`);

  // Velger for én mynt. Med mange mynter blir det en nedtrekksliste, så den får plass på mobil.
  function myntVelger(beholder, liste, valgt, vedValg) {
    if (liste.length <= 5) return segment(beholder, liste.map(s => [s, basis(s)]), valgt, vedValg);
    beholder.textContent = '';
    const v = el('select', 'mynt-select');
    v.setAttribute('aria-label', beholder.getAttribute('aria-label') || 'Velg mynt');
    for (const sym of liste) { const o = el('option', null, `${basis(sym)} · ${navn(sym)}`); o.value = sym; v.append(o); }
    v.value = valgt;
    v.addEventListener('change', () => vedValg(v.value));
    beholder.append(v);
  }
  // Valgt mynt i en velger: beholdes hvis den fortsatt er blant dine mynter.
  const iListe = (sym, liste) => (liste.includes(sym) ? sym : liste[0]);

  function visDineMynter() {
    myntAvkryss($('#dine-mynter'), $('#dine-mynter-melding'));
    const valgt = valgteMynter();
    $('#dine-mynter-antall').textContent = `${valgt.length} av ${mynter().length} valgt`;
    $('#mynter-json').textContent = `"mynter": ${JSON.stringify(valgt)}`;
  }

  // Avkrysningsbokser for «Dine mynter». Brukes under Oversikt, Strategier og Handler, med det samme valget.
  // kompakt: bare kortnavnet (navnet står i verktøytipset), så de tar mindre plass over tabellene.
  function myntAvkryss(b, meldBoks, kompakt) {
    if (!b) return;
    b.textContent = '';
    b.classList.toggle('kompakt', !!kompakt);
    const valgt = valgteMynter();
    for (const sym of mynter()) {
      const pa = valgt.includes(sym);
      const l = el('label', 'mynt-valg' + (pa ? ' pa' : ''));
      const i = el('input');
      i.type = 'checkbox'; i.value = sym; i.checked = pa;
      i.addEventListener('change', () => {
        const ny = i.checked ? valgteMynter().concat(sym) : valgteMynter().filter(x => x !== sym);
        if (!ny.length) { i.checked = true; if (meldBoks) melding(meldBoks, 'Velg minst én mynt.'); return; }
        settValgteMynter(ny);
        tegnFane();
      });
      const t = el('span', 'mynt-valg-tekst');
      t.append(el('b', null, basis(sym)));
      if (kompakt) l.title = navn(sym); else t.append(el('small', null, navn(sym)));
      l.append(i, t);
      b.append(l);
    }
    const knapper = el('div', 'knapperad');
    const alle = el('button', 'knapp liten', 'Velg alle');
    alle.type = 'button';
    alle.disabled = alleValgt();
    alle.addEventListener('click', () => { settValgteMynter(mynter()); tegnFane(); });
    const fire = el('button', 'knapp liten', 'Bare BTC, ETH, XRP og BNB');
    fire.type = 'button';
    fire.addEventListener('click', () => { settValgteMynter(['BTCUSDT', 'ETHUSDT', 'XRPUSDT', 'BNBUSDT']); tegnFane(); });
    knapper.append(alle);
    if (!ANNET) knapper.append(fire);
    b.append(knapper);
    if (meldBoks) melding(meldBoks, '');
  }

  // Tall per mynt og år fra historikken (mynter.json), hentes først når de trengs.
  function lastMyntH(S = sett()) {
    if (S.myntH) return Promise.resolve(S.myntH);
    if (!S.myntLaster) {
      S.myntLaster = hentJson(KILDE + S.sti + 'mynter.json?v=' + Math.floor(Date.now() / 3600000))
        .then(d => { S.myntH = d; return d; })
        .catch(e => { S.myntLaster = null; throw e; });
    }
    return S.myntLaster;
  }

  // ---------- Data ----------

  async function lastBot() {
    const v = '?v=' + Math.floor(Date.now() / 60000);
    const [t, h, k, c] = await Promise.allSettled([
      hentJson(KILDE + 'tilstand.json' + v), hentJson(KILDE + 'handler.json' + v),
      hentJson(KILDE + 'kurve.json' + v), hentJson('innstillinger.json' + v)
    ]);
    G.tilstand = t.status === 'fulfilled' ? t.value : null;
    G.handler = h.status === 'fulfilled' && !Array.isArray(h.value) ? h.value : {};
    G.kurve = k.status === 'fulfilled' && k.value && Array.isArray(k.value.t) ? k.value : null;
    G.gammelTilstand = !!(G.tilstand && G.tilstand.versjon !== 2);
    if (G.gammelTilstand) { G.tilstand = null; G.handler = {}; G.kurve = null; }
    const cfgFil = c.status === 'fulfilled' ? c.value : {};
    G.cfgFil = M.medStandard(cfgFil);
    G.cfg = M.medStandard((G.tilstand && G.tilstand.innstillinger) || cfgFil);
    if (!G.kursMynt) G.kursMynt = mynter()[0];
    if (!G.selvMynt) G.selvMynt = mynter()[0];
    if (G.gammelTilstand) melding($('#melding'), 'Boten er oppdatert med mange strategier og starter papirhandelen på nytt ved neste kjøring (innen et kvarter).');
    else if (!G.tilstand) melding($('#melding'), 'Boten har ikke lagret noe ennå. Første kjøring kommer innen et kvarter etter at den er satt i gang.');
    else melding($('#melding'), '');
  }

  async function lastOversikt() {
    try { G.oversikt = await hentJson(KILDE + 'backtest/oversikt.json?v=' + Math.floor(Date.now() / 1800000)); } catch (e) { G.oversikt = G.oversikt || null; }
  }

  async function lastAar() {
    try {
      const v = '?v=' + Math.floor(Date.now() / 1800000);
      // aar.json uten lån sier hvilke lånenivåer som er regnet ut (laan). Er nivået som er valgt blant dem, vises det.
      const A0 = await hentJson(KILDE + HIST0 + 'aar.json' + v);
      G.laanNivaa = !ANNET && Array.isArray(A0.laan) ? A0.laan.filter(n => n > 0) : [];
      // borser sier hvilke andre børser som er regnet ut. En annen børs går foran lånet (lån er bare regnet med Binance-gebyr).
      G.borser = !ANNET && Array.isArray(A0.borser) ? A0.borser.filter(b => M.BORSER[b]) : [];
      const bors = G.borser.includes(borsOnsket()) ? borsOnsket() : null;
      const nivaa = !bors && G.laanNivaa.includes(laanOnsket()) ? laanOnsket() : 0;
      let A = A0;
      if (bors) {
        try { A = await hentJson(KILDE + HIST0 + `bors-${bors}/aar.json` + v); } catch (e) { A = null; }
        if (!A || A.bors !== bors) { A = A0; G.borser = G.borser.filter(b => b !== bors); }
      } else if (nivaa) {
        try { A = await hentJson(KILDE + HIST0 + `laan-${nivaa}/aar.json` + v); } catch (e) { A = null; }
        if (!A || A.laan !== nivaa) { A = A0; G.laanNivaa = G.laanNivaa.filter(n => n !== nivaa); }
      }
      const ny = A === A0 ? 0 : nivaa, nyBors = A === A0 ? null : bors;
      // Nytt lånenivå, ny børs eller ny historikk: utvalgene, døgntallene og handlene hentes på nytt når de trengs.
      if (ny !== LAAN || nyBors !== BORS || (G.hoved.aar && G.hoved.aar.laget !== A.laget)) { LAAN = ny; BORS = nyBors; nullstillHist(); }
      G.hoved.aar = A;
    } catch (e) { /* beholder det vi har */ }
  }
  // Glemmer alt som er hentet og regnet ut fra historikken (ikke backtestene og papirhandelen).
  function nullstillHist() {
    G.utv = {}; G.utvFeil = {}; G.hoved = { sti: hist() };
    for (const k of Object.keys(G)) if (/^(soloH|hh-|hs-|hu-)/.test(k)) delete G[k];
    G.periodeRes = null; G.aarDeltRes = null; G.aarSpar = null; G.bev = null; G.spolHist = null;
  }
  // Bytter lånenivå (0 = uten lån), henter tallene for det og tegner fanen på nytt.
  async function byttLaan(n) {
    laanMinne = n;
    try { if (n) localStorage.setItem(LAAN_NOKKEL, String(n)); else localStorage.removeItem(LAAN_NOKKEL); } catch (e) { /* huskes bare til siden lukkes */ }
    await lastAar();
    tegnFane();
  }
  // Bytter børsen gebyrene regnes for (null = Binance), henter tallene for den og tegner fanen på nytt.
  async function byttBors(b) {
    borsMinne = b || null;
    try { if (b) localStorage.setItem(BORS_NOKKEL, b); else localStorage.removeItem(BORS_NOKKEL); } catch (e) { /* huskes bare til siden lukkes */ }
    await lastAar();
    tegnFane();
  }
  const borsSats = b => M.BORSER[b || 'binance'].taker;
  // Setningen som forklarer børsvalget, til tekstene under tabellene og grafene (tom for Binance).
  function borsMerknad() {
    if (!BORS) return '';
    return `Med gebyrene til ${M.BORSER[BORS].navn}: hver handel koster ${nf(2).format(borsSats(BORS) * 100)} % (markedsordre på laveste trinn, uten rabatter) i stedet for ${nf(2).format(borsSats() * 100)} % hos Binance. ` +
      'Kursene er de samme (fra Binance), så bare gebyret er forskjellig. ';
  }
  const laanRente = () => (G.hoved.aar && G.hoved.aar.laanRente) || G.cfg.laanRente || 0.1;
  // Setningen som forklarer lånet, til tekstene under tabellene og grafene (tom uten lån).
  function laanMerknad() {
    if (BORS) return borsMerknad();
    if (!LAAN) return '';
    return `Med ${LAAN} % lån: strategien handler som om kontoen var ${LAAN} % større (${usd(1000 * (1 + LAAN / 100), 0)} for hver 1 000 USD), og det som mangler, lånes til ${nf(0).format(laanRente() * 100)} % rente per år. ` +
      'Renten er trukket fra i tallene. Kjøp og hold er uten lån. ';
  }
  const laanKort = () => (BORS ? `Med gebyrene til ${M.BORSER[BORS].navn}. ` : LAAN ? `Med ${LAAN} % lån. ` : '');
  // aar.json for utvalget som er valgt (tom når alle myntene er valgt eller utvalget ikke er regnet ut).
  function lastUtvalgAar() {
    const S = sett();
    if (S === G.hoved || S.aar) return Promise.resolve(S.aar);
    if (!S.aarLaster) {
      S.aarLaster = hentJson(KILDE + S.sti + 'aar.json?v=' + Math.floor(Date.now() / 1800000))
        .then(d => { S.aar = d; return d; })
        .catch(e => { S.aarLaster = null; G.utvFeil[S.mappe] = true; throw e; });
    }
    return S.aarLaster;
  }
  // Daglige tall for alle strategiene siden 2018 (ca. 1 MB), hentes først når de trengs.
  function lastDager() {
    const S = sett();
    if (S.dagerH) return Promise.resolve(S.dagerH);
    if (!S.dagerLaster) {
      S.dagerLaster = hentJson(KILDE + S.sti + 'dager.json?v=' + Math.floor(Date.now() / 3600000))
        .then(d => { S.dagerH = d; return d; })
        .catch(e => { S.dagerLaster = null; throw e; });
    }
    return S.dagerLaster;
  }
  // Handlene fra historikken for strategien: den felles kontoen (eller utvalget), eller hver mynt alene (solo).
  // For utvalgene er handlene lagret bare for våre egne strategier på 4-timerslys (M.handlerOveralt); da gir den null
  // for de andre. Det samme gjelder med lån og med en annen børs.
  function lastHandlerH(id, solo) {
    if ((LAAN || BORS) && !M.handlerOveralt(M.lagStrategi(id))) return Promise.resolve(null);
    if (solo) return lastFil('hs-' + id, `${hist()}handler-solo/${id}.json`, 3600000);
    const S = sett();
    if (S === G.hoved) return lastFil('hh-' + id, `${hist()}handler/${id}.json`, 3600000);
    if (!M.handlerOveralt(M.lagStrategi(id))) return Promise.resolve(null);
    return lastFil(`hu-${S.mappe}-${id}`, `${S.sti}handler/${id}.json`, 3600000);
  }

  async function lastDetalj(id) {
    const c = G.detaljer[id];
    if (c && Date.now() - c.hentet < 1800000) return c.data;
    const data = await hentJson(KILDE + `backtest/${id}.json?v=` + Math.floor(Date.now() / 1800000));
    G.detaljer[id] = { hentet: Date.now(), data };
    return data;
  }

  async function hentLive() {
    if (ANNET) return;
    try {
      const syms = mynter();
      const d = await hentJson(BINANCE + 'ticker/24hr?symbols=' + encodeURIComponent(JSON.stringify(syms)), 'no-store');
      for (const x of d) {
        G.live[x.symbol] = { pris: +x.lastPrice, endring: +x.priceChangePercent / 100, bud: +x.bidPrice, tilbud: +x.askPrice, tid: Date.now() };
      }
    } catch (e) { /* beholder forrige kurs */ }
  }

  async function hentFiltre() {
    if (ANNET || Object.keys(G.filtre).length) return G.filtre;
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
    const nokkel = `h-${sym}-${iv}-${fra}-${til}`;
    if (G.lysCache[nokkel]) return G.lysCache[nokkel].lys;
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
    G.lysCache[nokkel] = { tid: Date.now(), lys: ut };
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

  // ---------- Papirhandelen per strategi ----------

  function liveStrat(id) { const T = G.tilstand; return (T && T.strategier && T.strategier[id]) || null; }
  function liveVerdi(id) { const s = liveStrat(id); return s ? M.verdi(s.konto, priser()) : null; }
  function liveHandler(id) { return (G.handler[id] || []).map(h => Object.assign({ s: id }, h)); }
  function liveKurve(id) {
    const K = G.kurve;
    if (!K || !K.s[id]) return [];
    return K.t.map((t, i) => [t, K.s[id][i], K.ref[i]]).filter(p => p[1] != null);
  }
  function liveRefAvk() {
    const T = G.tilstand;
    return T && T.referanse ? M.referanseVerdi(T.referanse, priser()) / G.cfg.startkapital - 1 : null;
  }
  // Tall for papirhandelen i samme form som backtestene.
  function liveStat(id) {
    const L = liveStrat(id);
    if (!L) return null;
    const start = L.konto.startkapital;
    const kurve = liveKurve(id);
    const v = liveVerdi(id);
    kurve.push([Date.now(), v, null]);
    const s = M.statistikk(G.handler[id] || [], kurve, start);
    return Object.assign(s, {
      avkastning: v / start - 1, sluttverdi: v, refAvkastning: liveRefAvk(), gebyr: L.konto.gebyrTotalt,
      nodstopp: M.nodstoppTid(kurve, G.cfg.risiko.maksNedgang), aapne: Object.keys(L.konto.posisjoner).length,
      spark: kurve.map(p => p[1])
    });
  }

  function posisjonInfo(pos, sym) {
    const p = priser()[sym];
    const sats = M.gebyrSats(G.cfg, false);
    const verdi = pos.antall * p;
    // Short: kostnad er det salget ga; å kjøpe tilbake koster verdien pluss gebyr, og renten er alt betalt.
    const res = pos.short ? pos.kostnad - verdi * (1 + sats) - (pos.rente || 0) : verdi * (1 - sats) - pos.kostnad;
    return { pris: p, verdi, res, resPst: res / pos.kostnad };
  }

  // ---------- Min portefølje ----------

  function portefoljeKurve(ids) {
    const K = G.kurve;
    if (!K || !K.t.length || !ids.length) return [];
    const start = G.cfg.startkapital;
    return K.t.map((t, i) => [t, ids.reduce((s, id) => s + (K.s[id] && K.s[id][i] != null ? K.s[id][i] : start), 0), K.ref[i] * ids.length]);
  }

  function visOversikt() {
    const T = G.tilstand, p = priser();
    const ids = aktive();
    const iDrift = ids.filter(liveStrat);
    const start = ids.length * G.cfg.startkapital;
    const verdi = iDrift.length ? iDrift.reduce((s, id) => s + liveVerdi(id), 0) + (ids.length - iDrift.length) * G.cfg.startkapital : null;
    $('#helt-etikett').textContent = `Min portefølje nå · ${ids.length === 1 ? '1 aktiv strategi' : ids.length + ' aktive strategier'}`;
    $('#helt-verdi').textContent = ids.length ? usd(verdi) : '–';
    const e = $('#helt-endring');
    e.textContent = verdi != null ? `${usdF(verdi - start)} (${pst(verdi / start - 1)}) siden start ${tid(T.start)}` :
      ids.length ? '' : 'Ingen strategier er aktivert. Velg under «Strategier».';
    e.className = 'helt-endring ' + (verdi != null ? kl(verdi / start - 1) : '');
    const ref = T && T.referanse ? M.referanseVerdi(T.referanse, p) * ids.length : null;
    $('#helt-ref').textContent = ref && ids.length ? `Kjøp og hold ville vært ${usd(ref)} (${pst(ref / start - 1)}). ${ids.length} × ${usd(G.cfg.startkapital, 0)} fiktive penger.` : '';

    settMerke();

    const s = $('#botstatus');
    s.textContent = '';
    if (T) {
      const gammel = Date.now() - T.oppdatert > 45 * 60000;
      const l1 = el('div');
      l1.append(el('span', 'prikk' + (gammel ? ' gammel' : '')), document.createTextNode('Sist kjørt '), el('b', null, relTid(T.oppdatert)), document.createTextNode(` (${tid(T.oppdatert)})`));
      s.append(l1);
      s.append(el('div', null, gammel
        ? 'Boten har ikke kjørt på en stund. GitHub kan være forsinket, eller kjøringen har feilet.'
        : `Neste planlagte kjøring ca. ${tid(nesteKjoring(Date.now())).split(' ').pop()} (GitHub kan forsinke den)`));
      s.append(el('div', null, `${Object.keys(T.strategier).length} strategier i papirhandel · ${T.runder} kjøringer${G.cfg.aktiv ? '' : ' · PAUSE: kjøper ikke'}`));
    }

    const f = $('#fliser');
    f.textContent = '';
    if (iDrift.length) {
      let kontanter = 0, realisert = 0, gebyr = 0, npos = 0, n = 0, vunnet = 0;
      for (const id of iDrift) {
        const k = liveStrat(id).konto;
        kontanter += k.saldo[k.valuta] || 0; realisert += k.realisert; gebyr += k.gebyrTotalt; npos += Object.keys(k.posisjoner).length;
        for (const h of G.handler[id] || []) if (h.side === 'selg') { n++; if (h.resultat > 0) vunnet++; }
      }
      const kurve = portefoljeKurve(ids);
      const st = M.statistikk([], kurve.length ? kurve : [[0, start, start]], start);
      flis(f, 'Kontanter', usd(kontanter), pstU(kontanter / verdi, 0) + ' av verdien');
      flis(f, 'I mynter', usd(verdi - kontanter), npos ? `${npos} åpne posisjoner` : 'Ingen åpne posisjoner');
      flis(f, 'Realisert resultat', usdF(realisert), 'etter gebyrer', kl(realisert));
      flis(f, 'Gebyrer betalt', usd(gebyr), pstU(gebyr / start, 2) + ' av startkapitalen');
      flis(f, 'Lukkede handler', String(n), n ? `${pstU(vunnet / n, 0)} med gevinst` : 'Ingen ennå');
      flis(f, 'Største fall', pstU(st.maksNedgang, 1), 'fra toppen');
    }

    visPortefoljeGraf(ids, verdi, ref);
    visAktiveTabell(ids);
    visDineMynter();
    visMynter(ids);
    visKursgraf(ids);
    visLogg($('#logg-kort'), 8, ids);
    $('#aktive-json').textContent = `"aktive": ${JSON.stringify(ids)}`;
  }

  function visPortefoljeGraf(ids, verdiNaa, refNaa) {
    if (!G.grafer.verdi) {
      G.grafer.verdi = GRAF.lag($('#graf-verdi'), { hoyde: 280, navn: 'Verdiutvikling for porteføljen og kjøp og hold', yFormat: usdAkse, tom: 'Ingen kjøringer ennå' });
    }
    let kurve = portefoljeKurve(ids);
    if (kurve.length && ok(verdiNaa) && G.live[mynter()[0]]) kurve.push([Date.now(), verdiNaa, refNaa]);
    if (G.periode) {
      const fra = Date.now() - G.periode * 864e5;
      kurve = kurve.filter(p => p[0] >= fra);
    }
    const start = ids.length * G.cfg.startkapital;
    G.grafer.verdi.sett({
      serier: [
        { navn: ids.length === 1 ? stratNavn(ids[0]) : 'Aktive strategier', type: 'linje', farge: '--graf-linje', data: kurve.map(p => [p[0], p[1]]), flate: true, endeTekst: v => nf(2).format(v) },
        { navn: 'Kjøp og hold', type: 'linje', farge: '--graf-ref', data: kurve.map(p => [p[0], p[2]]), endeTekst: v => nf(2).format(v) }
      ],
      referanser: start ? [{ verdi: start, navn: 'Start' }] : []
    });
  }

  function navnLenke(id) {
    const a = el('a', 'strat-lenke', stratNavn(id));
    a.href = '#strategi/' + id;
    return a;
  }
  // Stjerne + navn på to linjer (navn, så lys og type), så tabellene får plass på mobil.
  function navnCelle(id, type) {
    const d = el('span', 'navn-boks');
    const s = M.lagStrategi(id);
    const tekst = el('span', 'navn-tekst');
    const a = el('a', 'strat-lenke', s.navn.replace(/-/g, '\u2011'));   // ikke del ord som «Bollinger-klem» over to linjer
    a.href = '#strategi/' + id;
    tekst.append(a, el('small', 'navn-under', IV_NAVN[s.intervall] + (type ? ' · ' + s.type : '')));
    d.append(stjerne(id), tekst);
    return d;
  }

  function visAktiveTabell(ids) {
    const o = G.oversikt;
    tabell($('#tab-aktive'), [
      { navn: 'Strategi', klasse: () => 'navn-celle', lag: id => navnCelle(id, false) },
      { navn: 'Verdi nå', tall: true, verdi: id => usd(liveVerdi(id)) },
      { navn: 'Live', tall: true, verdi: id => { const v = liveVerdi(id); return ok(v) ? pst(v / G.cfg.startkapital - 1) : '–'; }, klasse: id => kl((liveVerdi(id) || G.cfg.startkapital) / G.cfg.startkapital - 1) },
      { navn: 'Handler', tall: true, verdi: id => String((G.handler[id] || []).filter(h => h.side === 'selg').length) },
      { navn: 'Åpne', tall: true, verdi: id => { const L = liveStrat(id); return L ? String(Object.keys(L.konto.posisjoner).length) : '–'; } },
      { navn: 'Backtest 365 d', tall: true, verdi: id => (o && o.strategier[id] ? pst(o.strategier[id].p[365].avkastning, 1) : '–'), klasse: id => (o && o.strategier[id] ? kl(o.strategier[id].p[365].avkastning) : '') },
      { navn: 'Største fall 365 d', tall: true, verdi: id => (o && o.strategier[id] ? pstU(o.strategier[id].p[365].maksNedgang) : '–') }
    ], ids, 'Ingen aktive strategier. Trykk ☆ under «Strategier» for å velge.');
  }

  function visMynter(ids) {
    const b = $('#mynter');
    b.textContent = '';
    for (const sym of valgteMynter()) {
      const kort = el('button', 'mynt');
      kort.type = 'button';
      const l = G.live[sym] || {};
      const topp = el('div', 'mynt-topp');
      const n = el('div', 'mynt-navn', basis(sym));
      n.append(el('small', null, navn(sym)));
      const eiere = ids.filter(id => liveStrat(id) && liveStrat(id).konto.posisjoner[sym]);
      if (eiere.length) n.append(el('span', 'mynt-merke', eiere.length > 1 ? `Eier ×${eiere.length}` : 'Eier'));
      const prisBoks = el('div');
      prisBoks.append(el('div', 'mynt-pris', pris(l.pris || (G.tilstand && G.tilstand.priser[sym]))));
      prisBoks.append(el('div', 'mynt-endring ' + kl(l.endring), ok(l.endring) ? pst(l.endring) + ' (24 t)' : ''));
      topp.append(n, prisBoks);
      kort.append(topp);
      const status = el('div', 'mynt-status');
      const medSignal = ids.filter(id => liveStrat(id) && liveStrat(id).signaler[sym]);
      if (!medSignal.length) status.textContent = ids.length ? 'Venter på første kjøring.' : 'Ingen aktive strategier.';
      for (const id of medSignal.slice(0, 3)) {
        const r = el('div');
        r.append(el('b', null, (ids.length > 1 ? M.lagStrategi(id).navn.split(' (')[0] + ` (${M.lagStrategi(id).intervall})` : 'Status') + ': '), document.createTextNode(liveStrat(id).signaler[sym].status));
        status.append(r);
      }
      if (medSignal.length > 3) status.append(el('div', null, `… og ${medSignal.length - 3} strategier til`));
      kort.append(status);
      for (const id of eiere) {
        const pos = liveStrat(id).konto.posisjoner[sym];
        const info = posisjonInfo(pos, sym);
        const boks = el('div', 'mynt-pos');
        const rad = (a, bTekst, klasse) => { const r = el('div', 'rad'); r.append(el('span', null, a), el('span', klasse || null, bTekst)); boks.append(r); };
        if (ids.length > 1) boks.append(el('div', 'mynt-pos-navn', stratNavn(id)));
        rad(pos.short ? 'Short (lånt og solgt)' : 'Antall', `${antall(pos.antall)} ${basis(sym)}`);
        rad(pos.short ? 'Shortet til' : 'Kjøpt til', pris(pos.inngang));
        rad('Resultat netto', `${usdF(info.res)} (${pst(info.resPst)})`, kl(info.res));
        rad('Stopp', pris(pos.stopp));
        if (pos.mal) rad('Kursmål', pris(pos.mal));
        kort.append(boks);
      }
      kort.addEventListener('click', () => {
        G.kursMynt = sym;
        visKursgraf(aktive());
        $('#graf-kurs').closest('.kort').scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      b.append(kort);
    }
  }

  // Merket øverst sier alltid om pengene er fiktive eller ekte. På fanen «Ekte handel» er de ekte.
  function settMerke() {
    const modus = G.cfg.modus, merke = $('#modus-merke'), ekte = G.fane === 'ekte';
    merke.textContent = ekte ? 'EKTE PENGER · din Binance-konto' : modus === 'live' ? 'EKTE PENGER · Binance' : modus === 'testnet' ? 'Binance testbørs · lekepenger' : 'Papirhandel · fiktive penger';
    merke.classList.toggle('live', ekte || modus === 'live');
    // Bunnteksten sier «fiktive penger»: på fanen «Ekte handel» stemmer ikke det.
    const bunn = $('#bunn-tekst');
    if (ekte && bunn.dataset.vanlig == null) { bunn.dataset.vanlig = bunn.textContent; bunn.textContent = 'Kurser fra Binance. Fanen «Ekte handel» bruker ekte penger på din egen Binance-konto. Ikke investeringsråd.'; }
    else if (!ekte && bunn.dataset.vanlig != null) { bunn.textContent = bunn.dataset.vanlig; delete bunn.dataset.vanlig; }
  }

  function segment(beholder, valg, valgt, vedValg) {
    beholder.textContent = '';
    for (const [verdi, tekst] of valg) {
      const k = el('button', null, tekst);
      k.type = 'button';
      k.setAttribute('aria-pressed', String(String(verdi) === String(valgt)));
      k.addEventListener('click', () => vedValg(verdi));
      beholder.append(k);
    }
  }

  // Short (v5): side er hendelsen ('kjop' åpner, 'selg' lukker), men i markedet selges en short først og kjøpes tilbake til slutt.
  // markType gir det som skjer i markedet (▼ for salg, ▲ for kjøp), handlingNavn teksten.
  function markType(h) { return h.short ? (h.side === 'kjop' ? 'selg' : 'kjop') : h.side; }
  function handlingNavn(h) { return h.short ? (h.side === 'kjop' ? 'Short' : 'Kjøpt tilbake') : h.side === 'kjop' ? 'Kjøp' : 'Salg'; }
  function handelTekst(h) {
    return `${h.s ? stratNavn(h.s) + ': ' : ''}${handlingNavn(h)} ${antall(h.antall)} til ${pris(h.pris)}` +
      `${h.resultat != null ? ` · ${usdF(h.resultat)}` : ''}${h.grunn ? ` · ${h.grunn}` : ''}`;
  }

  // Kurs siste dager med glidende snitt, handler som trekanter og eventuelt egen posisjon som linjer.
  async function kursData(sym, iv, handler, egenPos) {
    const ivMin = M.INTERVALL_MS[iv] / 60000;
    const dager = document.documentElement.clientWidth < 640 ? 3 : 7;
    const vis = Math.max(60, Math.min(700, Math.round((dager * 24 * 60) / ivMin)));
    const lys = await hentLys(sym, iv, Math.min(1000, vis + 260));
    const c = lys.map(x => x.c);
    const e50 = M.ema(c, 50), e200 = M.ema(c, 200);
    const fra = Math.max(0, lys.length - vis);
    const synlig = lys.slice(fra);
    const t0 = synlig[0].t;
    const markorer = handler.filter(h => h.symbol === sym && h.tid >= t0).map(h => ({ t: h.tid, verdi: h.pris, type: markType(h), tekst: handelTekst(h) }));
    const referanser = [];
    if (egenPos) {
      if (egenPos.stopp) referanser.push({ verdi: egenPos.stopp, navn: 'Stopp' });
      if (egenPos.mal) referanser.push({ verdi: egenPos.mal, navn: 'Kursmål' });
      referanser.push({ verdi: egenPos.inngang, navn: egenPos.short ? 'Shortet' : 'Kjøpt' });
    }
    return {
      serier: [
        { navn: `${basis(sym)}/USDT`, type: 'lys', farge: '--graf-opp', data: synlig },
        { navn: 'EMA 50', type: 'linje', farge: '--graf-linje', data: synlig.map((x, i) => [x.t, e50[fra + i]]) },
        { navn: 'EMA 200 (trend)', type: 'linje', farge: '--graf-ref', data: synlig.map((x, i) => [x.t, e200[fra + i]]) }
      ],
      referanser, markorer
    };
  }

  async function visKursgraf(ids) {
    const sym = G.kursMynt = iListe(G.kursMynt, valgteMynter());
    const iv = ids.length ? M.lagStrategi(ids[0]).intervall : '1h';
    myntVelger($('#kurs-velger'), valgteMynter(), sym, s => { G.kursMynt = s; visKursgraf(aktive()); });
    $('#kurs-intervall').textContent = `· ${basis(sym)} · ${IV_NAVN[iv]}`;
    if (!G.grafer.kurs) G.grafer.kurs = GRAF.lag($('#graf-kurs'), { hoyde: 320, navn: 'Kursgraf', yFormat: v => M.prisTekst(v) });
    try {
      const handler = [].concat(...ids.map(liveHandler));
      const pos = ids.length === 1 && liveStrat(ids[0]) ? liveStrat(ids[0]).konto.posisjoner[sym] : null;
      G.grafer.kurs.sett(await kursData(sym, iv, handler, pos));
    } catch (e) {
      G.grafer.kurs.sett({ serier: [] });
    }
  }

  function visLogg(ul, maks, ids) {
    ul.textContent = '';
    const logg = ((G.tilstand && G.tilstand.logg) || []).filter(h => !ids || !h.s || ids.includes(h.s));
    if (!logg.length) { ul.append(el('li', 'tom', 'Ingen hendelser ennå.')); return; }
    const IKON = { kjop: '▲ Kjøp', selg: '▼ Salg', info: '', advarsel: '⚠', feil: '✖ Feil' };
    for (const h of logg.slice(0, maks)) {
      const li = el('li');
      const t = el('time', null, tid(h.tid));
      const tekst = el('div', h.type === 'feil' || h.type === 'advarsel' ? h.type : null);
      if (IKON[h.type]) tekst.append(el('span', 'ikon', IKON[h.type]));
      if (h.s) { const a = navnLenke(h.s); a.classList.add('logg-strat'); tekst.append(a, document.createTextNode(' ')); }
      if (h.sym) tekst.append(el('b', null, basis(h.sym) + ': '));
      tekst.append(document.createTextNode(h.tekst));
      li.append(t, tekst);
      ul.append(li);
    }
  }

  // ---------- Alle strategiene ----------

  // Faste perioder fra historikken som slutter i går: «Siste 2 år», «Siste 4 år» og «Siste 6 år».
  const FASTE = { '2aar': [730, 'Siste 2 år'], '4aar': [1461, 'Siste 4 år'], '6aar': [2191, 'Siste 6 år'] };
  const fast = p => Object.prototype.hasOwnProperty.call(FASTE, p);
  const FASTE_VALG = () => Object.entries(FASTE).map(([k, [, n]]) => [k, n]);
  // Strategier: «periode» (velg selv) eller en fast periode. Strategisiden: «hist» (siden 2018), «valgt» eller en fast.
  const erPeriode = p => p === 'periode' || fast(p);
  const erHist = p => p === 'hist' || p === 'valgt' || fast(p);
  const PERIODE_VALG = () => [...(ANNET ? [] : [['live', 'Live (papir)'], ...PERIODER.map(p => [String(p), `${p} dager`])]), ...FASTE_VALG(), ['aar', 'År for år'], ['periode', 'Velg periode']];
  const DAG_MS = 864e5;
  function isoDag(t) { return new Date(t).toISOString().slice(0, 10); }
  function fraIso(d) { return Date.parse(d + 'T00:00:00Z'); }
  // Valgt periode som døgnindekser [a, b) i historikken. «Til» er med. p er en fast periode («2aar», «4aar»),
  // «hist» (siden 2018) eller noe annet (datoene som er valgt under «Velg periode»).
  function valgtPeriode(p) {
    const A = G.aar, L = G.liste;
    if (!A) return null;
    const sisteDag = isoDag(A.slutt - DAG_MS);
    let fra, til;
    if (fast(p) || p === 'hist') {
      fra = p === 'hist' ? '2018-01-01' : isoDag(Math.max(A.start, A.slutt - FASTE[p][0] * DAG_MS));
      til = sisteDag;
    } else {
      if (!L.fra || L.fra < '2018-01-01' || L.fra > sisteDag) L.fra = '2018-01-01';
      if (!L.til || L.til > sisteDag || L.til < L.fra) L.til = sisteDag;
      fra = L.fra; til = L.til;
    }
    const a = Math.round((fraIso(fra) - A.start) / DAG_MS), b = Math.round((fraIso(til) + DAG_MS - A.start) / DAG_MS);
    return { a: Math.max(0, a), b: Math.min(A.dager, b), fra, til };
  }
  function periodeTekst(v) { return `${dato(fraIso(v.fra))}–${dato(fraIso(v.til))}`; }
  // Prosent som ikke runder et nesten totalt tap opp til «−100 %».
  function pstHel(x) { return ok(x) && x < -0.9995 ? '≈ −100 %' : pst(x, 1); }

  // ---------- Dine mynter i tabellene ----------
  // Når ikke alle myntene er krysset av, regnes tabellene ut med pengene delt likt på de avkryssede myntene, der hver
  // mynt handles for seg (backtest/solo.json og historikk/solo.json). Kolonnene er de samme som ellers.
  const delt = () => !alleValgt();
  // Hvilke utvalg som har egen felles konto (til teksten når pengene er delt likt).
  function utvalgHint() {
    const A = G.hoved.aar;
    if (!A || !Array.isArray(A.utvalg) || !A.utvalg.length) return '';
    const fire = A.utvalg.some(u => u.mappe === 'BTC-ETH-XRP-BNB');
    return ` Tar du bort bare én mynt${fire ? ', eller velger bare BTC, ETH, XRP og BNB' : ''}, vises i stedet én felles konto for dem, som kan sammenlignes rett med alle myntene.`;
  }
  // Historikken med pengene delt likt (hver mynt for seg): når ikke alle er valgt og utvalget ikke har egen felles konto.
  const deltH = () => delt() && !utvalg();
  function lastFil(nokkel, sti, alder) {
    if (G[nokkel]) return Promise.resolve(G[nokkel]);
    const l = nokkel + 'Laster';
    if (!G[l]) {
      G[l] = hentJson(KILDE + sti + '?v=' + Math.floor(Date.now() / alder))
        .then(d => { G[nokkel] = d; return d; })
        .catch(e => { G[l] = null; throw e; });
    }
    return G[l];
  }
  const lastSoloB = () => lastFil('soloB', 'backtest/solo.json', 1800000);
  const lastSoloH = () => lastFil('soloH', hist() + 'solo.json', 3600000);
  function hsFor(B, p, iv) {
    const x = B && B.perioder && B.perioder[p] && B.perioder[p][iv];
    return x ? Object.assign({ skala: B.skala, startkapital: B.startkapital, gebyr: B.gebyr, slure: B.slure }, x) : null;
  }
  // 90, 180 eller 365 dager for dine mynter.
  function regnDeltBacktest(P) {
    const syms = valgteMynter(), B = G.soloB, nokkel = `${P}-${syms.join()}-${B.laget}`;
    if (G.deltRes && G.deltRes.nokkel === nokkel) return G.deltRes;
    const res = { nokkel, s: {}, ref: null };
    for (const iv of ['1h', '4h', '15m']) {
      for (const id of ider().filter(x => M.lagStrategi(x).intervall === iv)) {
        const HS = hsFor(B, P, iv);
        const st = HS && M.delStat(HS, id, syms, 0, HS.dager);
        if (!st) continue;
        const k = M.delKurve(HS, id, syms, 0, HS.dager, 60);
        st.spark = k.map(x => x[1]);
        res.s[id] = st;
        if (!res.ref) res.ref = { avkastning: st.refAvkastning, spark: k.map(x => x[2]), fra: HS.start, til: HS.start + HS.dager * DAG_MS };
      }
    }
    G.deltRes = res;
    return res;
  }
  // «År for år» for dine mynter, i samme form som historikk/aar.json.
  function aarDelt() {
    const syms = valgteMynter(), HS = G.soloH, A0 = G.aar, nokkel = `${syms.join()}-${HS.laget}`;
    if (G.aarDeltRes && G.aarDeltRes.nokkel === nokkel) return G.aarDeltRes;
    const D = Math.min(A0.dager, HS.dager);
    const A = Object.assign({}, A0, { nokkel, kjopOgHold: {}, strategier: {} });
    const ref = (a, b) => { const f = M.delRefFaktor(HS, syms, a, b); return f == null ? null : f - 1; };
    for (const y of A0.aar) A.kjopOgHold[y.aar] = ref(y.a, Math.min(y.b, D));
    A.kjopOgHold.hele = ref(0, D);
    for (const id of ider()) {
      if (!HS.s[id]) continue;
      const o = { aar: {} };
      for (const y of A0.aar) o.aar[y.aar] = M.delStat(HS, id, syms, y.a, Math.min(y.b, D));
      o.hele = M.delStat(HS, id, syms, 0, D);
      A.strategier[id] = o;
    }
    G.aarDeltRes = A;
    return A;
  }
  // Det som må hentes før tabellen kan tegnes med dine mynter (null = ingenting).
  function deltMangler() {
    if (!delt()) return null;
    const P = G.liste.periode;
    if (PERIODER.map(String).includes(P) && !G.soloB) return lastSoloB;
    if ((P === 'aar' || erPeriode(P)) && deltH() && !G.soloH) return lastSoloH;
    return null;
  }

  function radFor(id) {
    const s = M.lagStrategi(id);
    const P = G.liste.periode;
    let r = null;
    if (P === 'live') r = liveStat(id);
    else if (erPeriode(P)) r = G.periodeRes && G.periodeRes.s[id] || null;
    else if (delt()) r = G.soloB ? regnDeltBacktest(P).s[id] || null : null;
    else if (G.oversikt && G.oversikt.strategier[id]) r = G.oversikt.strategier[id].p[P] || null;
    return { id, s, r };
  }

  // Regner ut alle strategiene for valgt periode fra dager.json (gjøres bare når perioden endres).
  // ---------- Sparing (lagres i nettleseren) ----------
  // Fast innskudd hver måned og uttak av en andel av beholdningen ved nyttår, regnet på historikken (M.sparing).
  const SPAR_NOKKEL = 'trading-sparing';
  function sparValg() {
    try { const v = JSON.parse(localStorage.getItem(SPAR_NOKKEL)) || {}; return { mnd: Math.max(0, +v.mnd || 0), uttak: Math.min(100, Math.max(0, +v.uttak || 0)) }; } catch (e) { return { mnd: 0, uttak: 0 }; }
  }
  const sparAktiv = () => { const v = sparValg(); return v.mnd > 0 || v.uttak > 0; };
  function sparTekst() {
    const v = sparValg(), d = [];
    if (v.mnd) d.push(`${usd(v.mnd, 0)} satt inn den 1. hver måned`);
    if (v.uttak) d.push(`${nf(0).format(v.uttak)} % av beholdningen tatt ut ved hvert nyttår`);
    return d.join(' og ');
  }
  function sparSkjema(beholder, vedEndring) {
    const v = sparValg();
    beholder.textContent = '';
    const felt = (tekst, verdi, enhet, maks, steg, navn) => {
      const l = el('label', 'spar-felt');
      const i = el('input');
      i.type = 'number'; i.min = 0; i.max = maks; i.step = steg; i.inputMode = 'decimal'; i.value = verdi || ''; i.placeholder = '0';
      i.dataset.navn = navn;
      l.append(document.createTextNode(tekst + ' '), i, document.createTextNode(' ' + enhet));
      i.addEventListener('change', () => {
        const ny = sparValg();
        ny[navn] = Math.max(0, Math.min(maks, +i.value || 0));
        if (ny.mnd || ny.uttak) localStorage.setItem(SPAR_NOKKEL, JSON.stringify(ny)); else localStorage.removeItem(SPAR_NOKKEL);
        G.periodeRes = null;
        vedEndring();
      });
      return l;
    };
    beholder.append(el('span', 'spar-tittel', 'Sparing:'), felt('Sett inn hver måned', v.mnd, 'USD', 1e7, 10, 'mnd'),
      felt('Ta ut ved nyttår', v.uttak, '% av beholdning', 100, 1, 'uttak'));
    // Lån: av, eller et av nivåene som er regnet ut. Gjelder de samme periodene som sparingen.
    if (G.laanNivaa.length) {
      const boks = el('span', 'laan-valg'), seg = el('span', 'segment laan-segment');
      seg.setAttribute('role', 'group');
      seg.setAttribute('aria-label', 'Lån i prosent av kontoen');
      segment(seg, [[0, 'Av'], ...G.laanNivaa.map(n => [n, `${n} %`])], LAAN, n => { segment(seg, [[0, 'Av'], ...G.laanNivaa.map(x => [x, `${x} %`])], n, () => {}); byttLaan(+n); });
      if (BORS) for (const k of seg.querySelectorAll('button')) k.disabled = true;
      boks.append(el('span', 'spar-tittel', 'Lån:'), seg,
        el('span', 'laan-merk', BORS ? 'er bare regnet ut med Binance sine gebyrer' : LAAN ? `av kontoen, ${nf(0).format(laanRente() * 100)} % rente per år` : `av kontoen kan lånes, ${nf(0).format(laanRente() * 100)} % rente per år`));
      beholder.append(boks);
    }
    // Børs: gebyrene til Binance, eller til en av de andre børsene som er regnet ut. Gjelder de samme periodene.
    if (G.borser && G.borser.length) {
      const boks = el('span', 'laan-valg'), seg = el('span', 'segment laan-segment');
      seg.setAttribute('role', 'group');
      seg.setAttribute('aria-label', 'Børsen gebyrene regnes for');
      const valg = [['binance', M.BORSER.binance.navn], ...G.borser.map(b => [b, M.BORSER[b].navn])];
      segment(seg, valg, BORS || 'binance', b => { segment(seg, valg, b, () => {}); byttBors(b === 'binance' ? null : b); });
      boks.append(el('span', 'spar-tittel', 'Børs:'), seg, el('span', 'laan-merk', `gebyr ${nf(2).format(borsSats(BORS) * 100)} % per handel`));
      beholder.append(boks);
    }
  }
  // Sparing for én strategi (eller kjøp og hold med id null) i døgnene a–b, med dine mynter når ikke alle er valgt.
  function sparFor(H, id, a, b, maks, dine = true) {
    const v = sparValg(), syms = dine && deltH() && G.soloH ? valgteMynter() : null;
    const rel = id == null ? (syms ? M.delRefRel(G.soloH, syms, a) : M.histRefRel(H, a)) : (syms ? M.delRel(G.soloH, id, syms, a) : M.histRel(H, id, a));
    return rel ? M.sparing(H, rel, a, b, { start: H.startkapital, mnd: v.mnd, uttak: v.uttak / 100, maks }) : null;
  }

  function detaljSparGraf(sp, rp, under) {
    $('#s-graf-under').textContent = under;
    if (!G.grafer.sVerdi) G.grafer.sVerdi = GRAF.lag($('#graf-s-verdi'), { hoyde: 280, navn: 'Verdiutvikling for strategien og kjøp og hold', yFormat: usdAkse, tom: 'Ingen data ennå' });
    const serier = [{ navn: 'Strategien med sparing', type: 'linje', farge: '--graf-linje', data: sp.kurve.map(p => [p[0], p[1]]), flate: true, endeTekst: v => nf(0).format(v) }];
    if (rp && rp.kurve.length === sp.kurve.length) serier.push({ navn: 'Kjøp og hold med sparing', type: 'linje', farge: '--graf-ref', data: rp.kurve.map(p => [p[0], p[1]]), endeTekst: v => nf(0).format(v) });
    serier.push({ navn: 'Satt inn', type: 'linje', farge: '--fg', stiplet: true, data: sp.kurve.map(p => [p[0], p[2]]), endeTekst: v => nf(0).format(v) });
    // Hvert nyttår som en stiplet linje, med uttaket over (når noe ble tatt ut).
    const pst = sparValg().uttak;
    const hendelser = sp.aar.map(y => ({
      t: Date.UTC(y.aar + 1, 0, 1),
      kort: y.uttak > 0 ? `tok ut ${nf(0).format(y.uttak)}` : '',
      minst: y.uttak > 0 ? `−${kortTall(y.uttak)}` : '',
      tekst: y.uttak > 0
        ? `Nyttår ${y.aar + 1}: tok ut ${usd(y.uttak, 0)} (${nf(0).format(pst)} % av beholdningen). Igjen: ${usd(y.verdi, 0)}.`
        : `Nyttår ${y.aar + 1}: verdi ${usd(y.verdi, 0)}.`
    }));
    G.grafer.sVerdi.sett({ serier, referanser: [], hendelser, hendelsenavn: pst > 0 ? 'Nyttår, med uttaket (USD)' : 'Nyttår' });
  }

  function regnPeriode(H, v) {
    const syms = deltH() && G.soloH ? valgteMynter() : null;
    const nokkel = `${v.a}-${v.b}-${H.laget}-${syms ? syms.join() + G.soloH.laget : utvalg() || 'alle'}-${JSON.stringify(sparValg())}`;
    if (G.periodeRes && G.periodeRes.nokkel === nokkel) return G.periodeRes;
    const res = { nokkel, s: {}, ref: null };
    for (const id of ider()) {
      const st = syms ? M.delStat(G.soloH, id, syms, v.a, v.b) : M.periodeStat(H, id, v.a, v.b);
      if (!st) continue;
      const k = syms ? M.delKurve(G.soloH, id, syms, v.a, v.b, 60) : M.periodeKurve(H, id, v.a, v.b, 60);
      st.spark = k.map(p => p[1]);
      if (sparAktiv()) st.spar = sparFor(H, id, v.a, v.b, 60);
      res.s[id] = st;
      if (!res.ref) res.ref = { avkastning: st.refAvkastning, spark: k.map(p => p[2]), spar: sparAktiv() ? sparFor(H, null, v.a, v.b, 60) : null };
    }
    G.periodeRes = res;
    return res;
  }

  function visStrategier() {
    const L = G.liste;
    segment($('#strat-periode'), PERIODE_VALG(), L.periode, v => { L.periode = String(v); visStrategier(); });
    segment($('#strat-intervall'), [['alle', 'Alle'], ['15m', '15 min'], ['1h', '1 time'], ['4h', '4 timer']], L.intervall, v => { L.intervall = v; visStrategier(); });
    segment($('#strat-vis'), [['alle', 'Alle'], ['aktive', 'Aktive']], L.vis, v => { L.vis = v; visStrategier(); });
    myntAvkryss($('#strat-mynter'), $('#strat-mynter-melding'), true);
    L.mynt = alleValgt() ? 'alle' : 'dine';
    const perMynt = L.mynt !== 'alle';
    const dine = myntTekst(new Set(valgteMynter()));
    $('#strat-mynter-under').textContent = !perMynt
      ? 'Alle myntene er med, så tabellen viser den vanlige kontoen der de deler pengene. Ta bort noen for å se strategiene med bare de andre.'
      : L.periode === 'live'
        ? `Papirhandelen har én felles konto for alle myntene, så tallene er for hele kontoen. «Bidrag fra dine mynter» viser hva ${dine} bidro med. De andre periodene kan vise bare dine mynter.`
        : utvalg() && (L.periode === 'aar' || erPeriode(L.periode))
        ? `Tallene er for én felles konto med ${usd(G.cfg.startkapital, 0)} der bare ${dine} handles, akkurat som den vanlige kontoen, men uten de andre. Da kan de sammenlignes rett med tallene for alle myntene.`
        : `Tallene er for ${usd(G.cfg.startkapital, 0)} delt likt på ${dine}, der hver mynt handles for seg med sin del. Kryss av alle for å se den vanlige kontoen.` +
          (L.periode === 'aar' || erPeriode(L.periode) ? utvalgHint() : '');
    $('#strat-tall-rad').hidden = L.periode !== 'aar';
    $('#strat-velg-rad').hidden = L.periode !== 'periode';
    $('#strat-spar').hidden = !erPeriode(L.periode) && L.periode !== 'aar';
    const hent = deltMangler();
    if (hent) {
      tabell($('#tab-strategier'), [{ navn: 'Strategi', verdi: () => '' }], [], 'Henter tallene for dine mynter …');
      $('#strategier-bunn').textContent = '';
      hent().then(() => { if (G.fane === 'strategier') visStrategier(); },
        () => tabell($('#tab-strategier'), [{ navn: 'Strategi', verdi: () => '' }], [], 'Tallene for dine mynter er ikke regnet ut ennå (kjøres én gang i døgnet). Kryss av alle myntene for å se den vanlige kontoen.'));
      return;
    }
    if (L.periode === 'aar') return visAarTabell();
    if (erPeriode(L.periode)) return visPeriodeTabell();
    visRangering();
  }

  async function visPeriodeTabell() {
    const L = G.liste, bunn = $('#strategier-bunn');
    if (!G.aar) { tabell($('#tab-strategier'), [{ navn: 'Strategi', verdi: () => '' }], [], 'Historikken er ikke regnet ut ennå. Den kjøres én gang i døgnet.'); bunn.textContent = ''; return; }
    const P0 = L.periode, v = valgtPeriode(P0);
    const fra = $('#strat-fra'), til = $('#strat-til'), maks = isoDag(G.aar.slutt - DAG_MS);
    fra.max = til.max = maks;
    if (document.activeElement !== fra) fra.value = v.fra;
    if (document.activeElement !== til) til.value = v.til;
    const aarListe = G.aar.aar.map(y => [y.aar, `${y.aar}-01-01`, y.hittil ? maks : `${y.aar}-12-31`]);
    const snarveier = [...aarListe.map(([n, f, t]) => [`${f}|${t}`, String(n)]), [`2018-01-01|${maks}`, 'Hele perioden']];
    segment($('#strat-snarvei'), snarveier, `${v.fra}|${v.til}`, x => { [L.fra, L.til] = String(x).split('|'); visStrategier(); });
    sparSkjema($('#strat-spar'), visStrategier);
    if (!G.dagerH) {
      tabell($('#tab-strategier'), [{ navn: 'Strategi', verdi: () => '' }], [], 'Henter historikken …');
      try { await lastDager(); } catch (e) { tabell($('#tab-strategier'), [{ navn: 'Strategi', verdi: () => '' }], [], 'Fikk ikke hentet historikken. Prøv igjen senere.'); return; }
      // Er børs eller lån byttet mens tallene ble hentet, er det et annet datasett som gjelder nå: byttet tegner selv på nytt.
      if (G.liste.periode !== P0 || G.fane !== 'strategier' || !G.dagerH) return;
    }
    regnPeriode(G.dagerH, v);
    visRangering();
  }

  function visRangering() {
    const L = G.liste;
    const harBacktest = !!G.oversikt;
    const akt = aktive();
    let rader = ider().map(radFor)
      .filter(x => (L.intervall === 'alle' || x.s.intervall === L.intervall) && (L.vis === 'alle' || akt.includes(x.id)));
    // Kjøp og hold som egen rad, sortert sammen med de andre.
    let refAvk = null, spark = null;
    if (L.periode === 'live') { refAvk = liveRefAvk(); spark = G.kurve ? G.kurve.ref : []; }
    else if (erPeriode(L.periode)) { if (G.periodeRes && G.periodeRes.ref) ({ avkastning: refAvk, spark } = G.periodeRes.ref); }
    else if (delt()) { if (G.soloB) ({ avkastning: refAvk, spark } = regnDeltBacktest(L.periode).ref || {}); }
    else if (G.oversikt && G.oversikt.kjopOgHold[L.periode]) ({ avkastning: refAvk, spark } = G.oversikt.kjopOgHold[L.periode]);
    const refSpar = erPeriode(L.periode) && G.periodeRes && G.periodeRes.ref ? G.periodeRes.ref.spar : null;
    if (ok(refAvk)) rader.push({ id: null, ref: true, r: { avkastning: refAvk, refAvkastning: refAvk, handler: null, spark, spar: refSpar } });
    const verdiFor = (x, k) => {
      if (!x.r) return -Infinity;
      if (k === 'navn') return x.ref ? 'Kjøp og hold' : stratNavn(x.id);
      if (k === 'mot') return x.r.avkastning - x.r.refAvkastning;
      if (k === 'ble') return x.r.avkastning;
      if (k.startsWith('spar.')) return x.r.spar && ok(x.r.spar[k.slice(5)]) ? x.r.spar[k.slice(5)] : -Infinity;
      if (k === 'bidrag') return x.ref || !G.handler ? -Infinity : myntSum(M.perMynt(G.handler[x.id] || []), valgteMynter()).res;
      const v = x.r[k];
      return ok(v) ? v : -Infinity;
    };
    rader.sort((a, b) => {
      const va = verdiFor(a, L.sorter), vb = verdiFor(b, L.sorter);
      if (typeof va === 'string') return va.localeCompare(vb, 'nb') * -L.retning;
      return (va === vb ? 0 : va > vb ? 1 : -1) * L.retning;
    });
    const sorter = k => {
      if (L.sorter === k) L.retning = -L.retning;
      else { L.sorter = k; L.retning = k === 'navn' || k === 'maksNedgang' || k === 'gebyr' || k === 'rente' ? 1 : -1; }
      visStrategier();
    };
    const start = G.cfg.startkapital;
    // Papirhandelen har bare den felles kontoen: med noen mynter avkrysset vises i tillegg hva de bidro med.
    const bidragKol = L.periode === 'live' && delt() ? (() => {
      const mSett = valgteMynter();
      const bidrag = x => (x.ref || !x.r || !G.handler ? null : myntSum(M.perMynt(G.handler[x.id] || []), mSett));
      return [{ navn: 'Bidrag fra dine mynter', tall: true, sorter: 'bidrag',
        verdi: x => { const b = bidrag(x); return b ? `${usd(b.res, 0)} (${b.handler} handler)` : ''; },
        klasse: x => { const b = bidrag(x); return b ? kl(b.res) : ''; } }];
    })() : [];
    // Med sparing (bare perioder fra historikken): kolonner for innskudd, verdi, uttak og gevinst i tillegg.
    const sparKol = erPeriode(L.periode) && sparAktiv() ? [
      { navn: 'Satt inn', tall: true, sorter: 'spar.innsatt', verdi: x => (x.r && x.r.spar ? usd(x.r.spar.innsatt, 0) : '') },
      { navn: 'Verdi til slutt', tall: true, sorter: 'spar.slutt', verdi: x => (x.r && x.r.spar ? usd(x.r.spar.slutt, 0) : '') },
      { navn: 'Tatt ut', tall: true, sorter: 'spar.uttatt', verdi: x => (x.r && x.r.spar ? usd(x.r.spar.uttatt, 0) : '') },
      { navn: 'Gevinst med sparing', tall: true, sorter: 'spar.gevinst', verdi: x => (x.r && x.r.spar ? usdF(x.r.spar.gevinst) : ''), klasse: x => (x.r && x.r.spar ? kl(x.r.spar.gevinst) : '') },
      { navn: 'Per år med sparing', tall: true, sorter: 'spar.perAar', verdi: x => (x.r && x.r.spar && ok(x.r.spar.perAar) ? pstHel(x.r.spar.perAar) : ''), klasse: x => (x.r && x.r.spar && ok(x.r.spar.perAar) ? kl(x.r.spar.perAar) : '') }
    ] : [];
    tabell($('#tab-strategier'), [
      { navn: 'Strategi', sorter: 'navn', klasse: () => 'navn-celle', lag: x => (x.ref ? refCelle() : navnCelle(x.id, true)) },
      { navn: 'Resultat', tall: true, sorter: 'avkastning', verdi: x => (x.r ? pstHel(x.r.avkastning) : '–'), klasse: x => (x.r ? kl(x.r.avkastning) : '') },
      { navn: `${nf(0).format(start)} USD ble til`, tall: true, sorter: 'ble', verdi: x => (x.r ? usd(start * (1 + x.r.avkastning), 0) : '–') },
      { navn: 'Mot kjøp og hold', tall: true, sorter: 'mot', verdi: x => (x.r && !x.ref ? poeng(x.r.avkastning - x.r.refAvkastning) : ''), klasse: x => (x.r && !x.ref ? kl(x.r.avkastning - x.r.refAvkastning) : '') },
      { navn: 'Handler', tall: true, sorter: 'handler', verdi: x => (x.r && x.r.handler != null ? String(x.r.handler) : '') },
      { navn: 'Treff', tall: true, sorter: 'treff', verdi: x => (x.r && x.r.handler ? pstU(x.r.treff, 0) : '') },
      { navn: 'Største fall', tall: true, sorter: 'maksNedgang', verdi: x => (x.r && x.r.maksNedgang != null ? pstU(x.r.maksNedgang) : '') },
      { navn: 'Gebyrer', tall: true, sorter: 'gebyr', verdi: x => (x.r && x.r.gebyr != null ? usd(x.r.gebyr, 0) : '') },
      ...(LAAN && erPeriode(L.periode) ? [{ navn: 'Renter på lånet', tall: true, sorter: 'rente', verdi: x => (x.r && x.r.rente != null ? usd(x.r.rente, 0) : '') }] : []),
      ...bidragKol,
      ...sparKol,
      { navn: 'Utvikling', klasse: () => 'spark-celle', lag: x => (x.r ? sparkline(x.r.spark, x.ref ? (x.r.spark || [])[0] : start) : null) }
    ], rader, L.vis === 'aktive' ? 'Ingen aktive strategier ennå. Velg «Alle» og trykk ☆.' : 'Ingen strategier å vise.', {
      vedSorter: sorter, sortert: L.sorter, retning: L.retning, radKlasse: radKlasse(akt)
    });
    const bunn = $('#strategier-bunn');
    if (L.periode === 'live') {
      bunn.textContent = G.tilstand ? `Papirhandel siden ${tid(G.tilstand.start)}, med kurser nå. Nødstoppen er slått av i sammenligningen, så du ser hele perioden.`
        : 'Papirhandelen har ikke startet ennå.';
    } else if (erPeriode(L.periode)) {
      const v = valgtPeriode(L.periode);
      bunn.textContent = `${periodeTekst(v)} (${v.b - v.a} dager), med ${usd(start, 0)} ved starten av perioden` +
        (deltH() ? `, delt likt på ${dineTekst().replace(/^D/, 'd')} der hver mynt handles for seg` : utvalg() ? ` i én felles konto med bare ${dineTekst().replace(/^D/, 'd')}` : '') + '. ' +
        (sparAktiv() ? `Med sparing: ${sparTekst()}. «Gevinst med sparing» er verdien til slutt pluss det som er tatt ut, minus alt som er satt inn. «Per år med sparing» er avkastningen per år på pengene fra de ble satt inn (sammenlign med «Snitt per år»); den er lavere enn uten sparing når de beste årene kom tidlig, da lite var satt inn. Innskuddene følger strategiens prosentvise utvikling. ` : '') +
        histMerknad();
    } else if (harBacktest) {
      const kh = delt() && G.soloB ? regnDeltBacktest(L.periode).ref : G.oversikt.kjopOgHold[L.periode];
      bunn.textContent = `Backtest ${kh ? `${dato(kh.fra)}–${dato(kh.til)}` : ''}, regnet ut ${tid(G.oversikt.laget)}. ` +
        (delt() ? `${usd(start, 0)} delt likt på ${dineTekst().replace(/^D/, 'd')}, hver mynt handlet for seg. ` : '') +
        `Samme risiko og gebyrer som boten (${pstU(G.oversikt.gebyr.taker, 2)} per handel og ${pstU(G.oversikt.slure, 2)} slure). Nødstoppen er slått av, så du ser hele perioden.`;
    } else bunn.textContent = 'Backtesten er ikke kjørt ennå. Den kjøres én gang i døgnet.';
  }

  // ---------- Strategiene per mynt ----------
  // Hver strategi har én konto for alle myntene. Tallet per mynt er bidraget: gevinst og tap på avsluttede handler i
  // mynten, delt på kontoens verdi ved start (for «År for år»: ved årets start). Åpne handler er ikke med.

  function myntSum(m, mSett) {
    const r = { res: 0, bidrag: 0, handler: 0, vunnet: 0 };
    for (const sym of mSett) {
      const x = m && m[sym];
      if (!x) continue;
      if (Array.isArray(x)) { r.res += x[0]; r.handler += x[1]; r.vunnet += x[2]; } else { r.res += x.resultat; r.handler += x.handler; r.vunnet += x.vunnet; }
    }
    return r;
  }
  function myntTekst(mSett) {
    const l = [...mSett];
    return l.length === 1 ? `${basis(l[0])} (${navn(l[0])})` : l.length === mynter().length ? 'alle myntene' : l.map(basis).join(', ');
  }

  // Hver mynt alene med egen konto (backtest og historikk regner det ut). Med flere mynter deles pengene likt på dem ved
  // start, uten omfordeling: verdien blir snittet av vekstfaktorene. En mynt uten tall (ikke på Binance ennå) er kontanter.
  function deltLikt(faktor, syms) { return syms.reduce((s, x) => s + (ok(faktor(x)) ? faktor(x) : 1), 0) / syms.length; }
  function soloHele(soloStrat, sym, aar) { const m = soloStrat && soloStrat[sym]; return aar.reduce((f, y) => f * (m && m[y] ? m[y][0] : 1), 1); }

  function refCelle() {
    const d = el('span', 'navn-boks'), t = el('span', 'navn-tekst');
    t.append(el('span', 'ref-navn', 'Kjøp og hold'), el('small', 'navn-under', 'Sammenligning'));
    d.append(el('span', 'stjerne-plass'), t);
    return d;
  }
  function radKlasse(akt) {
    return x => [x.ref ? 'ref-rad' : '', x.s && x.s.familie === 'myntkast' ? 'kontroll-rad' : '', x.id && akt.includes(x.id) ? 'aktiv-rad' : ''].join(' ').trim();
  }
  function histMerknad() {
    return laanMerknad() + `Regnet fra én sammenhengende kjøring fra 1. januar 2018 med samme risiko ${BORS ? 'som boten' : 'og gebyrer som boten'}, og uten nødstopp. ` +
      'En handel som var åpen ved starten av perioden, er med. ' + senereMynter();
  }
  // Mynter som kom på Binance etter 1. januar 2018 er med fra de kom. Kjøp og hold er snittet av myntene som fantes ved periodens start.
  function senereMynter() {
    const f = (G.aar && G.aar.forste) || {};
    const sene = Object.keys(f).filter(s => f[s] > Date.UTC(2018, 0, 8)).sort((a, b) => f[a] - f[b]);
    if (!sene.length) return '';
    const mnd = t => new Date(t).toLocaleDateString('nb-NO', { month: 'short', year: 'numeric' });
    return `Noen mynter kom på Binance senere og er med fra da (${sene.map(s => `${basis(s)} ${mnd(f[s])}`).join(', ')}). ` +
      'Kjøp og hold er snittet av myntene som fantes ved starten av perioden.';
  }

  // «1 000 USD i 2018 ble til» for hele kontoen. Står i alle tabellene for «År for år», uansett tall og mynter.
  function bleTilKolonne(hele, skjul) {
    const start = G.cfg.startkapital;
    return {
      navn: `${nf(0).format(start)} USD i 2018 ble til`, tall: true, sorter: 'heleBle',
      verdi: x => { if (skjul && skjul(x)) return ''; const h = hele(x); return h ? usd(start * (1 + h.avkastning), 0) : '–'; },
      klasse: x => { if (skjul && skjul(x)) return ''; const h = hele(x); return h ? kl(h.avkastning) : ''; }
    };
  }

  // Tabell med ett år per kolonne.
  const AAR_TALL = [['avkastning', 'Resultat'], ['ble', '1 000 USD ble til'], ['mot', 'Mot kjøp og hold'], ['maksNedgang', 'Største fall'], ['handler', 'Handler']];
  function aarVerdi(r, ref, tall) {
    if (!r) return null;
    if (tall === 'mot') return ok(ref) ? r.avkastning - ref : null;
    if (tall === 'ble') return ok(r.avkastning) ? G.cfg.startkapital * (1 + r.avkastning) : null;
    return r[tall];
  }
  function aarTekst(v, tall) {
    if (!ok(v)) return '–';
    if (tall === 'avkastning') return pstHel(v);
    if (tall === 'ble') return usd(v, 0);
    if (tall === 'mot') return poeng(v);
    if (tall === 'maksNedgang') return pstU(v, 0);
    return String(v);
  }

  // Sparing over hele historikken (fra 1. januar 2018) for hver strategi og kjøp og hold, til «År for år».
  function aarSparing(H) {
    const v = valgtPeriode('hist'), syms = deltH() && G.soloH ? valgteMynter() : null;
    const nokkel = `${H.laget}-${syms ? syms.join() + G.soloH.laget : utvalg() || 'alle'}-${JSON.stringify(sparValg())}`;
    if (G.aarSpar && G.aarSpar.nokkel === nokkel) return G.aarSpar;
    const ut = { nokkel, s: {}, ref: sparFor(H, null, v.a, v.b, 60) };
    for (const id of ider()) ut.s[id] = sparFor(H, id, v.a, v.b, 60);
    return (G.aarSpar = ut);
  }
  // Verdien med sparing ved slutten av året y (etter uttaket ved nyttår), uttaket da, eller verdien til slutt for året som pågår.
  function sparAar(sp, y) {
    if (!sp) return null;
    if (y === 'hele') return { verdi: sp.slutt, uttak: 0 };
    return sp.aar.find(x => x.aar === y) || (y === new Date(G.aar.slutt - DAG_MS).getUTCFullYear() ? { verdi: sp.slutt, uttak: 0 } : null);
  }

  function visAarTabell() {
    const L = G.liste, bunn = $('#strategier-bunn');
    const A = G.aar && deltH() && G.soloH ? aarDelt() : G.aar;
    const spar = sparAktiv();
    if (!spar && L.tall === 'spar') L.tall = 'avkastning';
    segment($('#strat-tall'), spar ? AAR_TALL.concat([['spar', 'Med sparing']]) : AAR_TALL, L.tall, v => { L.tall = v; visStrategier(); });
    sparSkjema($('#strat-spar'), () => { G.aarSpar = null; if (sparAktiv()) L.tall = 'spar'; visStrategier(); });
    if (!A) {
      tabell($('#tab-strategier'), [{ navn: 'Strategi', verdi: () => '' }], [], 'Historikken er ikke regnet ut ennå. Den kjøres én gang i døgnet.');
      bunn.textContent = '';
      return;
    }
    if (spar && !G.dagerH) {
      tabell($('#tab-strategier'), [{ navn: 'Strategi', verdi: () => '' }], [], 'Henter historikken …');
      lastDager().then(() => { if (G.fane === 'strategier' && G.liste.periode === 'aar') visStrategier(); },
        () => tabell($('#tab-strategier'), [{ navn: 'Strategi', verdi: () => '' }], [], 'Fikk ikke hentet historikken. Prøv igjen senere.'));
      return;
    }
    const S = spar ? aarSparing(G.dagerH) : null;
    const akt = aktive(), T = L.tall;
    const aar = A.aar.map(y => y.aar);
    let rader = ider().filter(id => A.strategier[id]).map(id => ({ id, s: M.lagStrategi(id), o: A.strategier[id] }))
      .filter(x => (L.intervall === 'alle' || x.s.intervall === L.intervall) && (L.vis === 'alle' || akt.includes(x.id)));
    for (const x of rader) x.sp = S ? S.s[x.id] : null;
    for (const x of rader) x.slo = aar.filter(y => x.o.aar[y] && ok(A.kjopOgHold[y]) && x.o.aar[y].avkastning > A.kjopOgHold[y]).length;
    const refO = { aar: Object.fromEntries(aar.map(y => [y, { avkastning: A.kjopOgHold[y] }])), hele: { avkastning: A.kjopOgHold.hele, perAar: Math.pow(1 + A.kjopOgHold.hele, 365 / A.dager) - 1 } };
    const medRef = T === 'avkastning' || T === 'ble' || T === 'spar';
    if (medRef) rader.push({ id: null, ref: true, o: refO, sp: S ? S.ref : null });
    const verdiFor = (x, k) => {
      if (k === 'navn') return x.ref ? 'Kjøp og hold' : stratNavn(x.id);
      if (k === 'slo') return x.ref ? -Infinity : x.slo;
      if (k === 'perAar') return x.o.hele && ok(x.o.hele.perAar) ? x.o.hele.perAar : -Infinity;
      if (k === 'heleBle' || k === 'helePst') return x.o.hele ? x.o.hele.avkastning : -Infinity;
      if (T === 'spar') { const a = sparAar(x.sp, k); return a ? a.verdi : -Infinity; }
      const r = k === 'hele' ? x.o.hele : x.o.aar[k];
      const v = x.ref && !medRef ? null : aarVerdi(r, k === 'hele' ? A.kjopOgHold.hele : A.kjopOgHold[k], T);
      return ok(v) ? v : -Infinity;
    };
    const omvendt = T === 'maksNedgang';
    rader.sort((a, b) => {
      const va = verdiFor(a, L.aarSorter), vb = verdiFor(b, L.aarSorter);
      if (typeof va === 'string') return va.localeCompare(vb, 'nb') * -L.aarRetning;
      return (va === vb ? 0 : va > vb ? 1 : -1) * L.aarRetning;
    });
    const sorter = k => {
      if (L.aarSorter === k) L.aarRetning = -L.aarRetning;
      else { L.aarSorter = k; L.aarRetning = k === 'navn' || (omvendt && k !== 'slo' && k !== 'perAar') ? 1 : -1; }
      visStrategier();
    };
    // Med sparing: verdien ved nyttår etter uttaket, med uttaket under.
    const sparCelle = k => ({
      tall: true, sorter: k,
      lag: x => {
        const a = sparAar(x.sp, k), d = el('span', 'aar-celle');
        d.append(el('span', null, a ? usd(a.verdi, 0) : '–'));
        if (a && a.uttak > 0) d.append(el('small', 'mynt-kurs', `tok ut ${usd(a.uttak, 0)}`));
        return d;
      }
    });
    const celle = k => T === 'spar' ? sparCelle(k) : ({
      tall: true, sorter: k,
      verdi: x => {
        if (x.ref && !medRef) return '';
        const r = k === 'hele' ? x.o.hele : x.o.aar[k];
        return aarTekst(aarVerdi(r, k === 'hele' ? A.kjopOgHold.hele : A.kjopOgHold[k], T), T);
      },
      klasse: x => {
        if (T !== 'avkastning' && T !== 'mot') return '';
        const r = k === 'hele' ? x.o.hele : x.o.aar[k];
        const v = aarVerdi(r, k === 'hele' ? A.kjopOgHold.hele : A.kjopOgHold[k], T);
        return ok(v) && !(x.ref && !medRef) ? kl(v) : '';
      }
    });
    const kolonner = [{ navn: 'Strategi', sorter: 'navn', klasse: () => 'navn-celle', lag: x => (x.ref ? refCelle() : navnCelle(x.id, true)) }];
    for (const y of A.aar) kolonner.push(Object.assign(celle(y.aar), { navn: y.hittil ? `${y.aar} (hittil)` : String(y.aar) }));
    // «Hele perioden» i prosent står alltid; med andre tall enn resultat kommer også det tallet for hele perioden.
    const HELE_NAVN = { mot: 'Mot kjøp og hold, hele perioden', maksNedgang: 'Største fall, hele perioden', handler: 'Handler, alle år' };
    if (HELE_NAVN[T]) kolonner.push(Object.assign(celle('hele'), { navn: HELE_NAVN[T] }));
    kolonner.push({
      navn: 'Hele perioden', tall: true, sorter: T === 'avkastning' ? 'hele' : 'helePst',
      verdi: x => (x.ref && !medRef ? '' : x.o.hele && ok(x.o.hele.avkastning) ? pstHel(x.o.hele.avkastning) : '–'),
      klasse: x => (x.ref && !medRef ? '' : x.o.hele && ok(x.o.hele.avkastning) ? kl(x.o.hele.avkastning) : '')
    });
    kolonner.push(bleTilKolonne(x => x.o.hele, x => x.ref && !medRef));
    if (T === 'avkastning') {
      kolonner.push({ navn: 'Snitt per år', tall: true, sorter: 'perAar', verdi: x => (x.o.hele ? pstHel(x.o.hele.perAar) : '–'), klasse: x => (x.o.hele ? kl(x.o.hele.perAar) : '') });
    }
    kolonner.push({ navn: 'Slo kjøp og hold', tall: true, sorter: 'slo', verdi: x => (x.ref ? '' : `${x.slo} av ${aar.length} år`) });
    if (S) kolonner.push(
      { navn: 'Satt inn', tall: true, verdi: x => (x.sp ? usd(x.sp.innsatt, 0) : '') },
      { navn: 'Verdi til slutt med sparing', tall: true, verdi: x => (x.sp ? usd(x.sp.slutt, 0) : '') },
      { navn: 'Tatt ut', tall: true, verdi: x => (x.sp ? usd(x.sp.uttatt, 0) : '') },
      { navn: 'Gevinst med sparing', tall: true, verdi: x => (x.sp ? usdF(x.sp.gevinst) : ''), klasse: x => (x.sp ? kl(x.sp.gevinst) : '') },
      { navn: 'Per år med sparing', tall: true, verdi: x => (x.sp && ok(x.sp.perAar) ? pstHel(x.sp.perAar) : ''), klasse: x => (x.sp && ok(x.sp.perAar) ? kl(x.sp.perAar) : '') });
    tabell($('#tab-strategier'), kolonner, rader, L.vis === 'aktive' ? 'Ingen aktive strategier ennå. Velg «Alle» og trykk ☆.' : 'Ingen strategier å vise.', {
      vedSorter: sorter, sortert: L.aarSorter, retning: L.aarRetning, radKlasse: radKlasse(akt)
    });
    bunn.textContent = (T === 'spar' ? `«Med sparing» viser verdien ved hvert nyttår etter uttaket, når ${usd(G.cfg.startkapital, 0)} ble satt inn 1. januar 2018 og latt stå med sparingen. ` : '') +
      (S ? `Med sparing: ${sparTekst()}. «Gevinst med sparing» er verdien til slutt pluss det som er tatt ut, minus alt som er satt inn. «Per år med sparing» er avkastningen per år på pengene fra de ble satt inn (sammenlign med «Snitt per år»); den er lavere enn uten sparing når de beste årene kom tidlig, da lite var satt inn. Innskuddene følger strategiens prosentvise utvikling. ` : '') +
      `Hvert år starter med ${usd(G.cfg.startkapital, 0)}. «Hele perioden» er ${usd(G.cfg.startkapital, 0)} satt inn 1. januar 2018 og latt stå. ${A.aar[A.aar.length - 1].hittil ? `${A.aar[A.aar.length - 1].aar} er til og med ${dato(A.slutt - DAG_MS)}. ` : ''}` +
      (deltH() ? `Pengene er delt likt på ${dineTekst().replace(/^D/, 'd')}, og hver mynt handles for seg. ` : utvalg() ? `Én felles konto med bare ${dineTekst().replace(/^D/, 'd')}. ` : '') +
      `Trykk på et årstall for å sortere, eller velg «Velg periode» for egne datoer. ${histMerknad()}`;
  }

  // ---------- Én strategi ----------

  async function visDetalj() {
    const id = G.detalj.id;
    const st = strat(id);
    if (!st) { location.hash = '#strategier'; return; }
    const D = G.detalj;
    if (!D.periode) D.periode = G.liste.periode;
    if (D.periode === 'aar') D.periode = 'hist';
    if (D.periode === 'periode') D.periode = 'valgt';
    if (!D.mynt) D.mynt = mynter()[0];
    $('#s-navn').textContent = st.navn;
    const merker = $('#s-merker');
    merker.textContent = '';
    for (const t of [IV_NAVN[st.intervall] + ' lys', st.type, STIL_NAVN[st.stil]]) merker.append(el('span', 'brikke', t));
    $('#s-kort').textContent = st.kort;
    const pa = aktive().includes(id);
    const knapp = $('#s-aktiver');
    knapp.textContent = pa ? '★ Aktiv i porteføljen' : '☆ Aktiver';
    knapp.setAttribute('aria-pressed', String(pa));
    knapp.classList.toggle('pa', pa);
    if (ANNET && !erHist(D.periode)) D.periode = '6aar';
    const pValg = ANNET ? [] : [['live', 'Live (papir)'], ...PERIODER.map(p => [String(p), `${p} dager`])];
    if (G.aar) pValg.push(...FASTE_VALG(), ['hist', 'Siden 2018'], ['valgt', 'Velg periode']);
    segment($('#s-periode'), pValg, D.periode, v => { D.periode = String(v); D.vis = 150; visDetalj(); });
    const hist = erHist(D.periode);
    $('#s-velg-periode').hidden = D.periode !== 'valgt';
    for (const k of ['#s-mynt-kort', '#s-kurs-kort', '#s-handler-kort']) $(k).hidden = hist;
    if (!hist) $('#s-bev-kort').hidden = true;
    myntAvkryss($('#s-mynter'), $('#s-mynter-melding'), true);
    const dineT = myntTekst(new Set(valgteMynter()));
    $('#s-mynter-under').textContent = alleValgt()
      ? 'Alle myntene er med, så tallene er for den vanlige kontoen der de deler pengene. Ta bort noen for å se strategien med bare de andre.'
      : D.periode === 'live'
        ? `Papirhandelen har én felles konto for alle myntene, så tallene er for hele kontoen, med ${dineT} først i tabellene. Velg en annen periode for å se strategien med bare dine mynter.`
        : utvalg() && erHist(D.periode)
        ? `Tallene og grafen er for én felles konto med ${usd(G.cfg.startkapital, 0)} der bare ${dineT} handles, akkurat som den vanlige kontoen, men uten de andre. Da kan de sammenlignes rett med tallene for alle myntene.`
        : `Tallene og grafen er for ${usd(G.cfg.startkapital, 0)} delt likt på ${dineT}, der hver mynt handles for seg med sin del. Kryss av alle for å se den vanlige kontoen.` +
          (erHist(D.periode) ? utvalgHint() : '');
    detaljAar(id);
    detaljMyntAar(id);

    const fk = $('#s-forklaring');
    fk.textContent = '';
    const ul = el('ul');
    for (const l of M.forklaring(st, MARKED)) ul.append(el('li', null, l));
    fk.append(ul);
    const std = M.lagStrategi(id);
    tabell($('#tab-s-param'), [
      { navn: 'Innstilling', verdi: k => PARAM_NAVN[k] || k },
      { navn: 'Verdi', tall: true, verdi: k => tallTekst(st.param[k]) + (st.param[k] !== std.param[k] ? ` (standard ${tallTekst(std.param[k])})` : '') }
    ], paramRekkefolge(st));

    $('#s-spar').hidden = !hist;
    if (D.periode === 'live') return visDetaljLive(id, st);
    // Med noen mynter: hent tallene der hver mynt handles for seg (solo.json) først.
    const hentDel = !delt() ? null : hist ? (deltH() && !G.soloH && lastSoloH) : (!G.soloB && lastSoloB);
    if (hentDel) {
      const P0 = D.periode;
      melding($('#s-melding'), 'Henter tallene for dine mynter …');
      try { await hentDel(); } catch (e) {
        $('#s-mynter-under').textContent = 'Tallene for dine mynter er ikke regnet ut ennå (kjøres én gang i døgnet), så tallene under er for den vanlige kontoen med alle myntene.';
      }
      if (G.detalj.id !== id || G.detalj.periode !== P0 || G.fane !== 'strategi') return;
      melding($('#s-melding'), '');
    }
    if (hist) return visDetaljHist(id);
    const boks = $('#s-melding');
    try {
      melding(boks, 'Henter backtesten …');
      const d = await lastDetalj(id);
      if (G.detalj.id !== id || D.periode === 'live') return;
      melding(boks, '');
      visDetaljBacktest(id, st, d);
    } catch (e) {
      melding(boks, 'Backtesten for denne strategien er ikke kjørt ennå. Den kjøres én gang i døgnet. Velg «Live» for papirhandelen.');
      $('#s-fliser').textContent = '';
    }
  }

  // Fliser for tall fra historikken eller for dine mynter (M.periodeStat / M.delStat har ikke snitt per handel).
  function enkleFliser(s, start, dager) {
    const f = $('#s-fliser');
    f.textContent = '';
    flis(f, 'Resultat', pstHel(s.avkastning), usdF(s.sluttverdi - start), kl(s.avkastning));
    flis(f, 'Kjøp og hold', pstHel(s.refAvkastning), delt() ? 'like mye i hver av dine mynter' : 'like mye i hver mynt', kl(s.refAvkastning));
    flis(f, 'Mot kjøp og hold', ok(s.refAvkastning) ? poeng(s.avkastning - s.refAvkastning) + ' poeng' : '–', 'prosentpoeng bedre eller dårligere', kl(s.avkastning - s.refAvkastning));
    if (dager >= 365) flis(f, 'Snitt per år', pstHel(s.perAar), 'årlig vekst i snitt', kl(s.perAar));
    flis(f, 'Lukkede handler', String(s.handler), s.handler ? `${pstU(s.treff, 0)} med gevinst` : 'Ingen');
    flis(f, 'Gebyrer', usd(s.gebyr), 'med kontoen slik den var da');
    if (s.rente != null) flis(f, 'Renter på lånet', usd(s.rente), `${nf(0).format(laanRente() * 100)} % per år av det som var lånt`);
    flis(f, 'Største fall', pstU(s.maksNedgang, 1), 'fra toppen, med døgnets laveste verdi');
    flis(f, 'Sluttverdi', usd(s.sluttverdi), `startet med ${usd(start, 0)}`);
    return f;
  }
  // Med lån: hvor stort lånet har vært og hvor godt det var dekket, for hele historikken (ls i døgntallene:
  // [største lån / verdien, laveste dekning, antall tvangssalg]). Med hver mynt for seg: det verste av myntene.
  function laanFlis(f, H, HS, id, syms) {
    if (!LAAN) return;
    const liste = HS ? syms.map(sym => HS.s[id] && HS.s[id][sym] && HS.s[id][sym].ls).filter(Boolean) : [H.s[id] && H.s[id].ls].filter(Boolean);
    if (!liste.length) return;
    const maks = Math.max(...liste.map(x => x[0])), dek = liste.map(x => x[1]).filter(x => x != null), tvang = liste.reduce((n, x) => n + (x[2] || 0), 0);
    const grense = (G.hoved.aar && G.hoved.aar.laanGrense) || 1.1;
    flis(f, 'Største lån', pstU(maks, 0), `av kontoens verdi, siden 2018${HS && syms.length > 1 ? ' (mynten med størst lån)' : ''}`);
    flis(f, 'Laveste dekning', dek.length ? nf(2).format(Math.min(...dek)) : '–',
      tvang ? `${tvang} tvangssalg siden 2018 (under ${nf(1).format(grense)})` : `verdier delt på lån, siden 2018. Under ${nf(1).format(grense)} selger børsen alt`, tvang ? 'minus' : '');
  }

  function detaljFliser(s, start, live) {
    const f = $('#s-fliser');
    f.textContent = '';
    flis(f, 'Resultat', pst(s.avkastning), usdF(s.sluttverdi - start) + (live ? ' med kurser nå' : ''), kl(s.avkastning));
    flis(f, 'Kjøp og hold', pst(s.refAvkastning), 'like mye i hver mynt', kl(s.refAvkastning));
    flis(f, 'Mot kjøp og hold', ok(s.refAvkastning) ? poeng(s.avkastning - s.refAvkastning) + ' poeng' : '–', 'prosentpoeng bedre eller dårligere', kl(s.avkastning - s.refAvkastning));
    flis(f, 'Lukkede handler', String(s.handler), s.handler ? `${pstU(s.treff, 0)} med gevinst` : 'Ingen ennå');
    flis(f, 'Gebyrer', usd(s.gebyr), pstU(s.gebyr / start, 1) + ' av startkapitalen');
    flis(f, 'Største fall', pstU(s.maksNedgang, 1), s.nodstopp ? `Nødstoppen (${pstU(G.cfg.risiko.maksNedgang, 0)}) ville slått inn ${dato(s.nodstopp)}` : 'fra toppen');
    flis(f, 'Gevinst / tap', profitt(s), 'over 1 betyr mer vunnet enn tapt');
    flis(f, 'Snitt gevinst', s.vunnet ? usd(s.snittGevinst) : '–', null, s.vunnet ? 'pluss' : '');
    flis(f, 'Snitt tap', s.tapt ? usd(-s.snittTap) : '–', null, s.tapt ? 'minus' : '');
    flis(f, 'Snitt holdetid', s.handler ? varighet(s.snittHoldMin) : '–');
    flis(f, 'Åpne posisjoner', String(s.aapne || 0), live ? 'nå' : 'ved slutten');
    flis(f, 'Sluttverdi', usd(s.sluttverdi), `startet med ${usd(start, 0)}`);
  }

  function detaljGraf(kurve, start, under) {
    $('#s-graf-under').textContent = under;
    if (!G.grafer.sVerdi) G.grafer.sVerdi = GRAF.lag($('#graf-s-verdi'), { hoyde: 280, navn: 'Verdiutvikling for strategien og kjøp og hold', yFormat: usdAkse, tom: 'Ingen data ennå' });
    G.grafer.sVerdi.sett({
      serier: [
        { navn: 'Strategien', type: 'linje', farge: '--graf-linje', data: kurve.map(p => [p[0], p[1]]), flate: true, endeTekst: v => nf(0).format(v) },
        { navn: 'Kjøp og hold', type: 'linje', farge: '--graf-ref', data: kurve.map(p => [p[0], p[2]]), endeTekst: v => nf(0).format(v) }
      ],
      referanser: [{ verdi: start, navn: 'Start' }]
    });
  }

  // Per mynt: dine mynter først (merket ✓), så de andre, og summer nederst.
  function detaljMynt(perMynt, start, solo) {
    start = start || G.cfg.startkapital;
    const valgt = valgteMynter();
    const tom = { handler: 0, vunnet: 0, resultat: 0, gebyr: 0 };
    const sum = liste => liste.reduce((a, sym) => { const m = perMynt[sym] || tom; return { handler: a.handler + m.handler, vunnet: a.vunnet + m.vunnet, resultat: a.resultat + m.resultat, gebyr: a.gebyr + m.gebyr }; }, tom);
    const rader = valgt.concat(mynter().filter(x => !valgt.includes(x))).map(sym => Object.assign({ sym, valgt: valgt.includes(sym) }, perMynt[sym] || tom));
    if (!alleValgt()) rader.push(Object.assign({ navn: 'Dine mynter', sumRad: true, syms: valgt }, sum(valgt)));
    rader.push(Object.assign({ navn: 'Alle mynter', sumRad: true, syms: mynter() }, sum(mynter())));
    // «Alene»: 1 000 USD i mynten alene; for summene delt likt på myntene.
    const alene = r => (!solo ? null : r.sumRad ? deltLikt(x => solo[x] && solo[x][0], r.syms) : solo[r.sym] ? solo[r.sym][0] : null);
    const aleneKol = solo ? [{ navn: `${nf(0).format(start)} USD alene ble til`, tall: true, verdi: r => (ok(alene(r)) ? usd(start * alene(r), 0) : '–'), klasse: r => (ok(alene(r)) ? kl(alene(r) - 1) : '') }] : [];
    tabell($('#tab-s-mynt'), [
      { navn: 'Mynt', lag: r => {
        if (r.sumRad) return el('b', null, r.navn);
        const d = el('span', 'mynt-celle');
        d.append(el('span', 'hake' + (r.valgt ? ' pa' : ''), r.valgt ? '✓' : ''), document.createTextNode(basis(r.sym)), el('small', null, navn(r.sym)));
        if (r.valgt) d.title = 'Med i dine mynter';
        return d;
      } },
      { navn: 'Handler', tall: true, verdi: r => String(r.handler) },
      { navn: 'Treff', tall: true, verdi: r => (r.handler ? pstU(r.vunnet / r.handler, 0) : '–') },
      { navn: 'Resultat', tall: true, verdi: r => usdF(r.resultat), klasse: r => kl(r.resultat) },
      { navn: 'Bidrag', tall: true, verdi: r => pst(r.resultat / start, 1), klasse: r => kl(r.resultat) },
      { navn: 'Gebyrer', tall: true, verdi: r => usd(r.gebyr) }
    ].concat(aleneKol), rader, '', { radKlasse: r => (r.sumRad ? 'sum-rad' : r.valgt ? '' : 'dempet-rad') });
    $('#s-mynt-under').textContent = `Handler, treff, resultat og gebyrer er fra den felles kontoen (avsluttede handler etter gebyrer). «Bidrag» er resultatet i prosent av startkapitalen på ${usd(start, 0)}, ` +
      'som alle myntene deler. Åpne handler er ikke med.' + (solo ? ` «Alene» er ${usd(start, 0)} i bare den mynten; for summene delt likt på myntene, hver handlet for seg.` : '') +
      (alleValgt() ? '' : ' Dine mynter står først, merket ✓.');
  }

  // Per mynt og år fra historikken (mynter.json): bidraget i den felles kontoen, og myntens egen kursendring.
  async function detaljMyntAar(id) {
    const kort = $('#s-mynt-aar-kort');
    if (!G.aar) { kort.hidden = true; return; }
    try { await lastMyntH(); } catch (e) { kort.hidden = true; return; }
    // Hver mynt alene (solo) står bare i mynter.json for alle myntene.
    if (utvalg()) { try { await lastMyntH(G.hoved); } catch (e) { /* uten «alene» */ } }
    if (G.detalj.id !== id || G.fane !== 'strategi') return;
    const H = G.myntH, o = H && H.strategier[id];
    kort.hidden = !o;
    if (!o) return;
    const valgt = valgteMynter();
    const sisteHittil = G.aar.aar.length && G.aar.aar[G.aar.aar.length - 1].hittil;
    const rader = valgt.concat(mynter().filter(x => !valgt.includes(x))).filter(sym => H.mynter.includes(sym)).map(sym => {
      const r = { sym, valgt: valgt.includes(sym), aar: {}, pluss: 0, med: 0, handler: 0 };
      for (const y of H.aar) {
        const v = o[sym] && o[sym][y];
        r.aar[y] = v || null;
        if (v) { r.med++; r.handler += v[1]; if (v[0] > 0) r.pluss++; }
      }
      return r;
    });
    const sumRad = (navnTekst, liste) => {
      const r = { navn: navnTekst, sumRad: true, liste, aar: {}, pluss: 0, med: 0, handler: 0 };
      for (const y of H.aar) {
        let b = 0, n = 0, w = 0;
        for (const sym of liste) { const v = o[sym] && o[sym][y]; if (v) { b += v[0]; n += v[1]; w += v[2]; } }
        r.aar[y] = n ? [b, n, w] : null;
        if (n) { r.med++; r.handler += n; if (b > 0) r.pluss++; }
      }
      return r;
    };
    if (!alleValgt()) rader.push(sumRad('Dine mynter', valgt));
    if (!utvalg()) rader.push(sumRad('Alle mynter', mynter()));
    const HM = H.solo ? H : G.hoved.myntH;
    const so = HM && HM.solo && HM.solo[id], start = G.cfg.startkapital;
    const ble = r => (!so ? null : r.sumRad ? start * deltLikt(x => soloHele(so, x, H.aar), r.liste) : start * soloHele(so, r.sym, H.aar));
    const kolonner = [{ navn: 'Mynt', lag: r => {
      if (r.sumRad) return el('b', null, r.navn);
      const d = el('span', 'mynt-celle');
      d.append(el('span', 'hake' + (r.valgt ? ' pa' : ''), r.valgt ? '✓' : ''), document.createTextNode(basis(r.sym)));
      return d;
    } }];
    H.aar.forEach((y, i) => kolonner.push({
      navn: i === H.aar.length - 1 && sisteHittil ? `${y} (hittil)` : String(y), tall: true,
      lag: r => {
        const v = r.aar[y], k = !r.sumRad && H.kurs && H.kurs[r.sym] ? H.kurs[r.sym][y] : null;
        const d = el('span', 'aar-celle');
        d.append(el('span', v ? kl(v[0]) : '', v ? pst(v[0], 1) : '–'));
        if (ok(k)) { const m = el('small', 'mynt-kurs', `mynten ${pstHel(k)}`); d.append(m); }
        d.title = v ? `${v[1]} handler, ${v[2]} med gevinst` : 'Ingen handler';
        return d;
      }
    }));
    kolonner.push({ navn: 'År i pluss', tall: true, verdi: r => (r.med ? `${r.pluss} av ${r.med}` : '–') });
    kolonner.push({ navn: 'Handler', tall: true, verdi: r => String(r.handler) });
    if (so) kolonner.push({ navn: `${nf(0).format(start)} USD i 2018 ble til (mynten alene)`, tall: true, verdi: r => (ok(ble(r)) ? usd(ble(r), 0) : '–'), klasse: r => (ok(ble(r)) ? kl(ble(r) / start - 1) : '') });
    tabell($('#tab-s-mynt-aar'), kolonner, rader, '', { radKlasse: r => (r.sumRad ? 'sum-rad' : r.valgt ? '' : 'dempet-rad') });
    $('#s-mynt-aar-under').textContent = laanKort() + (utvalg() ? `Den felles kontoen her har bare ${myntTekst(new Set(valgt))}. ` : '') + 'Hvert tall er bidraget fra mynten i strategiens felles konto: gevinst og tap etter gebyrer på handler som ble ' +
      'avsluttet i året, i prosent av kontoens verdi ved årets start. Under står hvor mye mynten selv steg eller falt i året. ' +
      '«År i pluss» teller årene med handler. ' + (so ? `Siste kolonne er ${usd(start, 0)} satt inn i 2018 i bare den mynten, handlet for seg (kontanter til mynten kom på Binance). ` +
      'For «Dine mynter» og «Alle mynter» er pengene delt likt på myntene. ' : '') + (utvalg() ? '' : 'Med bare noen av myntene i én felles konto: prøv «Test med dine mynter».');
  }

  function detaljHandler(handler, totalt) {
    const D = G.detalj;
    const rader = handler.slice().reverse();
    $('#s-handler-tittel').textContent = totalt > handler.length ? `Handlene (de siste ${handler.length} av ${totalt} ordre)` : `Handlene (${handler.length} ordre)`;
    tabell($('#tab-s-handler'), handelKolonner(), rader.slice(0, D.vis), 'Ingen handler i perioden.');
    const flere = $('#s-flere');
    flere.hidden = rader.length <= D.vis;
    flere.textContent = `Vis flere (${rader.length - D.vis} til)`;
    G.detaljHandler = handler;
  }

  async function detaljKurs(handler, valgLys, fra, under, egenPos) {
    const D = G.detalj;
    D.mynt = iListe(D.mynt, valgteMynter());
    myntVelger($('#s-kurs-velger'), valgteMynter(), D.mynt, s => { D.mynt = s; visDetalj(); });
    $('#s-kurs-under').textContent = under;
    if (!G.grafer.sKurs) G.grafer.sKurs = GRAF.lag($('#graf-s-kurs'), { hoyde: 320, navn: 'Kurs og handler', yFormat: v => M.prisTekst(v) });
    try {
      let data;
      if (valgLys.live) data = await kursData(D.mynt, valgLys.iv, handler, egenPos);
      else {
        const lys = await hentHistorikk(D.mynt, valgLys.iv, fra, valgLys.til);
        const c = lys.map(x => x.c), e = M.ema(c, 20);
        let mine = handler.filter(h => h.symbol === D.mynt);
        if (mine.length > 300) mine = mine.slice(-300);
        data = {
          serier: [
            { navn: `${basis(D.mynt)}/USDT (${valgLys.iv === '1d' ? 'døgn' : '4 timer'})`, type: 'lys', farge: '--graf-opp', data: lys },
            { navn: 'EMA 20', type: 'linje', farge: '--graf-ref', data: lys.map((x, i) => [x.t, e[i]]) }
          ],
          markorer: mine.map(h => ({ t: h.tid, verdi: h.pris, type: markType(h), tekst: handelTekst(h) }))
        };
      }
      if (D.mynt === G.detalj.mynt) G.grafer.sKurs.sett(data);
    } catch (e) { G.grafer.sKurs.sett({ serier: [] }); }
  }

  // ---------- Spol gjennom tiden ----------
  // Glider over hele perioden: lysene for én mynt fram til tidspunktet, handlene, posisjonen med kjøpspris og stopp,
  // kontoens verdi og en tidslinje med én rad per mynt (når boten eide den, kjøp og salg). Handlene og verdien kommer
  // fra backtesten, papirhandelen eller historikken (historikk/handler/<id>.json); lysene hentes fra Binance i biter.
  const SPOL_FART = [[1, 'Sakte'], [4, 'Middels'], [16, 'Fort']];
  const SPOL_VINDU = [[60, '60 lys'], [150, '150 lys'], [400, '400 lys']];
  const SPOL_LYS = [['15m', '15 min'], ['1h', '1 time'], ['4h', '4 timer'], ['1d', '1 døgn'], ['1w', '1 uke']];
  const SPOL_MS = { '15m': 9e5, '1h': 36e5, '4h': 144e5, '1d': 864e5, '1w': 7 * 864e5 };
  const SPOL_BIT = 1000;   // lys per henting fra Binance
  // Standard lyslengde: strategiens egen, eller lengre når perioden ellers blir over 4 400 lys.
  function spolIntervall(iv, fra, til) {
    for (const x of [iv, '1h', '4h', '1d']) {
      if (SPOL_MS[x] < SPOL_MS[iv]) continue;
      if ((til - fra) / SPOL_MS[x] <= 4400) return x;
    }
    return '1d';
  }
  // Hva kontoen eide ved tidspunktet t (kjøp uten salg etter), og indeksen til siste handel før.
  function spolTilstand(handler, t) {
    const apne = {};
    let siste = -1;
    for (let i = 0; i < handler.length && handler[i].tid <= t; i++) {
      const h = handler[i];
      siste = i;
      if (h.side === 'kjop') apne[h.symbol] = h;
      else delete apne[h.symbol];
    }
    return { apne, siste };
  }
  // Periodene boten eide mynten: [{ fra, til, apen }], til periodens slutt.
  function spolEie(mine, slutt) {
    const ut = [];
    let fra = null;
    for (const h of mine) {
      if (h.side === 'kjop') fra = h.tid;
      else if (fra != null) { ut.push({ fra, til: h.tid }); fra = null; }
    }
    if (fra != null) ut.push({ fra, til: slutt, apen: true });
    return ut;
  }
  function spolVerdi(kurve, t) {
    let i = 0;
    if (!kurve.length || kurve[0][0] > t) return null;
    while (i < kurve.length - 1 && kurve[i + 1][0] <= t) i++;
    const a = kurve[i], b = kurve[i + 1];
    const v = (k) => (b && a[k] != null && b[k] != null ? a[k] + ((b[k] - a[k]) * (t - a[0])) / Math.max(1, b[0] - a[0]) : a[k]);
    return { verdi: v(1), ref: v(2) };
  }
  // Handlene fra historikken (beløp som andel av kontoen) gjort om til vanlige handler, med beløp regnet fra kurven.
  // Med vekst (kontoens verdi ved handelen delt på verdien i 2018) og vekstA (det samme ved periodens start) blir beløpet
  // nøyaktig ved handelen, ellers brukes verdien ved starten av døgnet.
  function spolHistHandler(F, kurve, vekstA, start) {
    const k = F.kolonner.reduce((o, n, i) => (o[n] = i, o), {});
    let j = 0;
    const ut = [];
    for (const r of F.rader) {
      const t = r[k.tid];
      while (j < kurve.length - 1 && kurve[j + 1][0] <= t) j++;
      const v = k.vekst != null && r[k.vekst] != null && vekstA ? start * r[k.vekst] / vekstA : kurve.length ? kurve[j][1] : G.cfg.startkapital;
      const verdi = r[k.andel] * v;
      ut.push({
        tid: t, symbol: F.mynter[r[k.mynt]], side: r[k.side] ? 'selg' : 'kjop', pris: r[k.pris], verdi, antall: verdi / r[k.pris],
        resultat: r[k.resultatAndel] == null ? null : r[k.resultatAndel] * v, resultatPst: r[k.resultatPst],
        stopp: r[k.stopp], mal: r[k.mal], grunn: F.grunner[r[k.grunn]], short: k.short != null && !!r[k.short],
        lan: k.lan != null ? (r[k.lan] || 0) * v : null
      });
    }
    return ut;
  }

  function detaljSpol(id, kilde, handler, kurve, fra, til, start) {
    const kort = $('#s-spol-kort');
    kort.hidden = false;
    const st = strat(id);
    const gml = G.spol || {};
    const S = gml.id === id && gml.kilde === kilde ? gml : (spolStopp(), G.spol = {
      id, kilde, t: null, vindu: gml.vindu || (innerWidth < 600 ? 60 : 150), fart: gml.fart || 4, mynt: gml.mynt || null, lysValg: gml.lysValg || null
    });
    const dine = valgteMynter();
    // Handlene i perioden, og kjøp fra før som fortsatt var åpne da perioden startet.
    const alle = handler.filter(h => dine.includes(h.symbol)).sort((a, b) => a.tid - b.tid);
    const forStart = spolTilstand(alle.filter(h => h.tid < fra), fra).apne;
    S.handler = [...Object.values(forStart).sort((a, b) => a.tid - b.tid), ...alle.filter(h => h.tid >= fra && h.tid <= til)];
    S.kurve = kurve; S.start = start; S.raFra = fra; S.raTil = til; S.strIv = st.intervall;
    if (!S.mynt || !dine.includes(S.mynt)) S.mynt = iListe(G.detalj.mynt, dine);
    spolSettLys(S.lysValg || spolIntervall(st.intervall, fra, til));
    if (S.t == null) S.t = S.handler.length ? spolLys(Math.max(fra, S.handler[0].tid)) - 30 * S.ivMs : S.fra + Math.min(S.til - S.fra, 60 * S.ivMs);
    S.t = Math.max(S.fra, Math.min(S.til, S.t));
    const hva = kilde === 'live' ? 'Papirhandel med fiktive penger.'
      : kilde.startsWith('hist') ? `Fra én sammenhengende kjøring siden 2018. Beløpene er regnet om til kontoen i grafen (${usd(start, 0)} ved periodens start), og en handel som var åpen da perioden startet, er med.`
        : 'Backtest med fiktive penger.';
    const felles = (kilde.startsWith('hist') ? deltH() : delt()) && kilde !== 'live' ? ' Her vises den felles kontoen der alle myntene deler pengene (bare dine mynter i tidslinjen), så kontoverdien er ikke den samme som i grafen over.' : '';
    const short = S.handler.some(h => h.short);
    $('#s-spol-under').textContent = 'Dra i glideren, i grafene eller i tidslinjen for å se hva boten gjorde. Kursgrafen viser lysene fram til ' +
      (short
        ? 'tidspunktet du har valgt, med kjøp (▲), salg (▼), og pris inn og stopp mens boten er i en handel (skravert). En short starter med salg (▼, lånte mynter) og slutter med kjøp tilbake (▲). '
        : 'tidspunktet du har valgt, med kjøp (▲), salg (▼), og kjøpspris og stopp mens boten eier mynten (skravert). ') +
      `Tidslinjen under viser når boten ${short ? 'var i en handel i' : 'eide'} hver av dine mynter. ${hva}${felles}`;
    $('#s-spol-baner-h').textContent = short ? 'Når boten var i handel med hver mynt' : 'Når boten eide hver mynt';
    $('#s-spol-baner-tekst').textContent = short ? ' i handel (kjøpt eller short) · ▲ kjøp · ▼ salg · svakere etter valgt tidspunkt. Trykk på en rad for å se den mynten.'
      : ' eier mynten · ▲ kjøp · ▼ salg · svakere etter valgt tidspunkt. Trykk på en rad for å se den mynten.';
    myntVelger($('#s-spol-mynt'), dine, S.mynt, sym => { S.mynt = sym; spolTegn(); });
    const glider = $('#s-spol');
    glider.oninput = () => { spolStopp(); S.t = +glider.value; spolTegn(); };
    $('#s-spol-tilbake').onclick = () => { spolStopp(); spolFlytt(-1); };
    $('#s-spol-fram').onclick = () => { spolStopp(); spolFlytt(1); };
    $('#s-spol-forrige').onclick = () => { spolStopp(); spolHopp(-1); };
    $('#s-spol-neste').onclick = () => { spolStopp(); spolHopp(1); };
    $('#s-spol-spill').onclick = () => (S.timer ? spolStopp() : spolSpill());
    const fartValg = v => { S.fart = +v; segment($('#s-spol-fart'), SPOL_FART, S.fart, fartValg); };
    segment($('#s-spol-fart'), SPOL_FART, S.fart, fartValg);
    const vinduValg = v => { S.vindu = +v; segment($('#s-spol-vindu'), SPOL_VINDU, S.vindu, vinduValg); spolTegn(); };
    segment($('#s-spol-vindu'), SPOL_VINDU, S.vindu, vinduValg);
    const lysValg = v => { S.lysValg = v; spolSettLys(v); segment($('#s-spol-lys'), SPOL_LYS, S.iv, lysValg); spolTegn(); };
    segment($('#s-spol-lys'), SPOL_LYS, S.iv, lysValg);
    if (!G.grafer.sSpolKurs) {
      G.grafer.sSpolKurs = GRAF.lag($('#graf-s-spol-kurs'), {
        hoyde: 320, navn: 'Kursen og botens handler fram til valgt tidspunkt', yFormat: v => M.prisTekst(v), tabell: false,
        // Dra mot venstre for å gå fram i tid, mot høyre for å gå tilbake (som å dra i et kart).
        vedDra: e => { const S = G.spol; if (!S) return; if (e.type === 'ned') { spolStopp(); S.draFra = S.t; return; } S.t = S.draFra - Math.round(e.dt / S.steg) * S.steg; spolTegn(); }
      });
      G.grafer.sSpolVerdi = GRAF.lag($('#graf-s-spol-verdi'), {
        hoyde: 180, navn: 'Kontoens verdi gjennom hele perioden', yFormat: v => usd(v, 0), tabell: false,
        vedDra: e => { const S = G.spol; if (!S) return; spolStopp(); S.t = Math.round(e.t / S.steg) * S.steg; spolTegn(); }
      });
      spolBanerOppsett();
    }
    spolTegn();
  }
  // Lyslengden: glideren går ett lys om gangen (høyst ett døgn), og perioden rundes av til hele lys.
  function spolSettLys(iv) {
    const S = G.spol;
    S.iv = iv; S.ivMs = SPOL_MS[iv]; S.steg = Math.min(S.ivMs, 864e5);
    S.fra = Math.floor(S.raFra / S.steg) * S.steg; S.til = Math.ceil(S.raTil / S.steg) * S.steg;
    const glider = $('#s-spol');
    glider.min = S.fra; glider.max = S.til; glider.step = S.steg;
    if (S.t != null) S.t = Math.round(S.t / S.steg) * S.steg;
  }
  function spolStopp() {
    const S = G.spol;
    if (S && S.timer) { clearInterval(S.timer); S.timer = null; }
    const k = $('#s-spol-spill');
    if (k) k.textContent = '▶ Spill av';
  }
  function spolSpill() {
    const S = G.spol;
    if (!S) return;
    if (S.t >= S.til) S.t = S.fra;
    $('#s-spol-spill').textContent = '⏸ Pause';
    S.timer = setInterval(() => {
      if (G.spol !== S || G.fane !== 'strategi' || $('#s-spol-kort').hidden) { spolStopp(); return; }
      S.t = Math.min(S.til, S.t + S.fart * S.ivMs);
      spolTegn();
      if (S.t >= S.til) spolStopp();
    }, 120);
  }
  // Slutten av steget en handel skjedde i.
  function spolLys(t) { return Math.ceil(t / G.spol.steg) * G.spol.steg; }
  function spolFlytt(n) { const S = G.spol; S.t = Math.max(S.fra, Math.min(S.til, S.t + n * S.ivMs)); spolTegn(); }
  function spolHopp(retning) {
    const S = G.spol, H = S.handler;
    const h = retning > 0 ? H.find(x => spolLys(x.tid) > S.t) : [...H].reverse().find(x => spolLys(x.tid) < S.t);
    if (!h) return;
    S.t = Math.max(S.fra, spolLys(h.tid));
    S.mynt = h.symbol;
    myntVelger($('#s-spol-mynt'), valgteMynter(), S.mynt, sym => { S.mynt = sym; spolTegn(); });
    spolTegn();
  }

  // Lysene hentes i biter på 1 000 lys (samme bit gjenbrukes); biten med «nå» hentes på nytt etter et minutt.
  function spolBit(sym, iv, k) {
    const C = SPOL_BIT * SPOL_MS[iv], nokkel = `${sym}-${iv}-${k}`, c = G.lysCache['spol-' + nokkel];
    if (c && (c.lys || c.henter) && ((k + 1) * C < Date.now() || Date.now() - c.tid < 60000)) return c;
    const ny = { tid: Date.now(), lys: c && c.lys, henter: null };
    ny.henter = hentJson(`${BINANCE}klines?symbol=${sym}&interval=${iv}&startTime=${k * C}&endTime=${(k + 1) * C - 1}&limit=${SPOL_BIT}`, 'default')
      .then(d => { ny.lys = d.map(tilLys); ny.henter = null; return ny.lys; })
      .catch(e => { ny.henter = null; ny.feil = true; throw e; });
    G.lysCache['spol-' + nokkel] = ny;
    return ny;
  }
  // Lysene fra a til b (åpningstid), eller null mens noe hentes (vent på løftet i .vent).
  function spolLysFor(sym, iv, a, b) {
    const C = SPOL_BIT * SPOL_MS[iv], ut = [], vent = [];
    let feil = false;
    for (let k = Math.floor(a / C); k <= Math.floor(b / C); k++) {
      const c = spolBit(sym, iv, k);
      if (c.lys) { for (const x of c.lys) if (x.t >= a && x.t <= b) ut.push(x); } else if (c.henter) vent.push(c.henter); else feil = true;
    }
    return { lys: ut, vent: vent.length ? Promise.all(vent) : null, feil };
  }

  async function spolTegn() {
    const S = G.spol;
    if (!S) return;
    S.t = Math.max(S.fra, Math.min(S.til, S.t));
    const t = S.t, sym = S.mynt;
    const glider = $('#s-spol');
    glider.value = t;
    glider.setAttribute('aria-valuetext', tid(t));
    $('#s-spol-naa').textContent = tid(t);
    $('#s-spol-forrige').disabled = !S.handler.some(x => spolLys(x.tid) < t);
    $('#s-spol-neste').disabled = !S.handler.some(x => spolLys(x.tid) > t);
    const vs = $('#s-spol-mynt select');
    if (vs && vs.value !== sym) vs.value = sym;

    // Tallene ved tidspunktet
    const T = spolTilstand(S.handler, t), V = spolVerdi(S.kurve, t);
    const f = $('#s-spol-fliser');
    f.textContent = '';
    const r = V ? V.verdi / S.start - 1 : null, rr = V && V.ref != null ? V.ref / S.start - 1 : null;
    flis(f, 'Kontoens verdi', V ? usd(V.verdi, 0) : '–', `startet med ${usd(S.start, 0)}`);
    flis(f, 'Resultat så langt', V ? pstHel(r) : '–', V ? usdF(V.verdi - S.start) : '', V ? kl(r) : '');
    flis(f, 'Kjøp og hold så langt', ok(rr) ? pstHel(rr) : '–', 'like mye i hver mynt', ok(rr) ? kl(rr) : '');
    const apne = Object.keys(T.apne);
    flis(f, 'Eier nå', apne.length ? apne.map(s => basis(s) + (T.apne[s].short ? ' (short)' : '')).join(', ') : 'Bare kontanter', `${apne.length} av ${G.cfg.risiko.maksPosisjoner || 4} plasser`);

    const h = T.siste >= 0 ? S.handler[T.siste] : null;
    const hend = $('#s-spol-hendelse');
    hend.textContent = '';
    if (h) {
      hend.append(el('b', null, `Siste handling (${tid(h.tid)}): `),
        document.createTextNode(`${h.short ? (h.side === 'kjop' ? 'Shortet (lånte og solgte)' : 'Kjøpte tilbake') : h.side === 'kjop' ? 'Kjøpte' : 'Solgte'} ${basis(h.symbol)} til ${pris(h.pris)} for ${usd(h.verdi, 0)}` +
          (h.resultat != null ? `, ${h.resultat >= 0 ? 'gevinst' : 'tap'} ${usdF(h.resultat)}${ok(h.resultatPst) ? ` (${pst(h.resultatPst)})` : ''}` : '') +
          (h.grunn ? `. ${h.grunn}.` : '.') + (h.lan > 0.005 ? ` Lånt etter handelen: ${usd(h.lan, 0)}.` : '')));
    } else hend.textContent = 'Ingen handler ennå på dette tidspunktet.';

    tabell($('#tab-s-spol-pos'), [
      { navn: 'Mynt', verdi: p => basis(p.symbol) + (p.short ? ' (short)' : '') },
      { navn: 'Åpnet', verdi: p => tid(p.tid) },
      { navn: 'Pris inn', tall: true, verdi: p => pris(p.pris) },
      { navn: 'Beløp', tall: true, verdi: p => usd(p.verdi, 0) },
      { navn: 'Stopp ved start', tall: true, verdi: p => (p.stopp ? pris(p.stopp) : '–') },
      { navn: 'Hvorfor', klasse: () => 'grunn', verdi: p => p.grunn || '' }
    ], apne.map(s => T.apne[s]), 'Ingenting: boten står i kontanter.');
    tabell($('#tab-s-spol-siste'), [
      { navn: 'Tid', verdi: x => tid(x.tid) },
      { navn: 'Mynt', verdi: x => basis(x.symbol) },
      { navn: 'Handling', verdi: x => handlingNavn(x) },
      { navn: 'Pris', tall: true, verdi: x => pris(x.pris) },
      { navn: 'Resultat', tall: true, verdi: x => (x.resultat != null ? usdF(x.resultat) : ''), klasse: x => (x.resultat != null ? kl(x.resultat) : '') },
      { navn: 'Hvorfor', klasse: () => 'grunn', verdi: x => x.grunn || '' }
    ], S.handler.slice(Math.max(0, T.siste - 4), T.siste + 1).reverse(), 'Ingen handler ennå.');

    // Verdien gjennom hele perioden, med «nå»-linjen
    G.grafer.sSpolVerdi.sett({
      serier: [
        { navn: 'Strategien', type: 'linje', farge: '--graf-linje', data: S.kurve.map(p => [p[0], p[1]]) },
        { navn: 'Kjøp og hold', type: 'linje', farge: '--graf-ref', data: S.kurve.map(p => [p[0], p[2] != null ? p[2] : null]) }
      ],
      referanser: [{ verdi: S.start, navn: 'Start' }], tMin: S.fra, tMax: S.til, naa: t
    });
    spolBaner();

    // Kursen i mynten fram til tidspunktet (lys som er lukket ved t)
    const tMin = t - S.vindu * S.ivMs, tMax = t + Math.round(S.vindu * 0.12) * S.ivMs;
    const graf = G.grafer.sSpolKurs, merk = $('#s-spol-merk');
    const igjen = () => { if (G.spol === S && S.t === t && S.mynt === sym) spolTegn(); };
    const henter = () => { graf.valg.tom = 'Henter kursene …'; graf.sett({ serier: [] }); };
    let vsym = sym, L = spolLysFor(sym, S.iv, tMin - S.ivMs, t - S.ivMs);
    // Hent neste bit i forkant når man nærmer seg slutten av en bit (avspilling).
    if (t + S.vindu * S.ivMs * 0.3 < S.til) spolLysFor(sym, S.iv, t, t + S.vindu * S.ivMs * 0.3);
    if (L.vent && !L.lys.length) henter();
    if (L.vent) { L.vent.then(igjen, () => { if (G.spol === S) spolTegn(); }); if (!L.lys.length) return; }
    const harKurs = X => X.lys.some(x => x.t + S.ivMs <= t);
    // Før mynten kom på Binance (XRP, SOL, ADA og LINK kom etter 1. januar 2018): vis den første av dine mynter som
    // hadde kurser da, så grafen ikke står tom. Den valgte mynten tar over av seg selv når kursene starter.
    if (!L.feil && !harKurs(L)) {
      for (const alt of valgteMynter().filter(x => x !== sym)) {
        const La = spolLysFor(alt, S.iv, tMin - S.ivMs, t - S.ivMs);
        if (La.vent) { henter(); La.vent.then(igjen, igjen); return; }
        if (!La.feil && harKurs(La)) { vsym = alt; L = La; break; }
      }
    }
    merk.hidden = vsym === sym;
    if (vsym !== sym) merk.textContent = `${basis(sym)} var ikke på Binance ennå på dette tidspunktet, så grafen viser ${basis(vsym)}. ${basis(sym)} vises når kursene starter.`;
    const vis = L.lys.filter(x => x.t + S.ivMs <= t);
    const mine = S.handler.filter(x => x.symbol === vsym);
    const pos = T.apne[vsym];
    const ref = [];
    if (pos) {
      ref.push({ verdi: pos.pris, navn: pos.short ? 'Shortet til' : 'Kjøpt til' });
      if (pos.stopp) ref.push({ verdi: pos.stopp, navn: 'Stopp' });
      if (pos.mal) ref.push({ verdi: pos.mal, navn: 'Kursmål' });
    }
    graf.valg.tom = L.feil ? 'Fikk ikke hentet kursene fra Binance.' : `Ingen kurser for ${basis(sym)} på dette tidspunktet (ikke på Binance ennå).`;
    graf.sett(vis.length ? {
      serier: [{ navn: `${basis(vsym)}/USDT (${SPOL_LYS.find(x => x[0] === S.iv)[1]})`, type: 'lys', farge: '--graf-opp', data: vis }],
      markorer: mine.filter(x => x.tid <= t && x.tid >= tMin).map(x => ({ t: x.tid, verdi: x.pris, type: markType(x), tekst: handelTekst(x) })),
      referanser: ref, soner: spolEie(mine.filter(x => x.tid <= t), t), sonenavn: mine.some(x => x.short) ? 'I handel (kjøpt eller short)' : 'Eier mynten', tMin, tMax, lysMs: S.ivMs, naa: t
    } : { serier: [] });
  }

  // Tidslinjen: én rad per mynt over hele perioden, skravert mens boten eier mynten, med kjøp (▲) og salg (▼).
  // Det som kommer etter valgt tidspunkt, er svakere. Trykk eller dra for å flytte tidspunktet og velge mynt.
  const BANE = { rad: 22, venstre: 46, hoyre: 12, topp: 4, bunn: 22 };
  function spolBanerOppsett() {
    const b = $('#s-spol-baner'), c = el('canvas');
    c.tabIndex = 0;
    c.setAttribute('role', 'img');
    c.style.touchAction = 'pan-y';
    c.style.cursor = 'pointer';
    b.append(c);
    let ned = false;
    const pek = (e, velgMynt) => {
      const S = G.spol, g = S && S.bane;
      if (!g) return;
      const x = Math.max(g.X0, Math.min(g.X1, e.offsetX));
      spolStopp();
      S.t = Math.round((S.fra + ((x - g.X0) / (g.X1 - g.X0)) * (S.til - S.fra)) / S.steg) * S.steg;
      if (velgMynt) { const i = Math.floor((e.offsetY - BANE.topp) / BANE.rad); if (g.syms[i]) S.mynt = g.syms[i]; }
      spolTegn();
    };
    c.addEventListener('pointerdown', e => { ned = true; c.setPointerCapture(e.pointerId); pek(e, true); });
    c.addEventListener('pointermove', e => { if (ned) pek(e, false); });
    c.addEventListener('pointerup', () => { ned = false; });
    c.addEventListener('pointercancel', () => { ned = false; });
    new ResizeObserver(() => spolBaner()).observe(b);
    new MutationObserver(() => spolBaner()).observe(document.documentElement, { attributes: true, attributeFilter: ['data-tema'] });
  }
  function spolBaner() {
    const S = G.spol, b = $('#s-spol-baner'), c = b && b.querySelector('canvas');
    if (!S || !c || !b.clientWidth) return;
    const syms = valgteMynter(), Bw = b.clientWidth, Hh = BANE.topp + syms.length * BANE.rad + BANE.bunn;
    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    c.width = Math.round(Bw * dpr); c.height = Math.round(Hh * dpr);
    c.style.width = Bw + 'px'; c.style.height = Hh + 'px';
    const g = c.getContext('2d');
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, Bw, Hh);
    const css = n => getComputedStyle(b).getPropertyValue(n).trim() || '#888';
    const F = { tekst: css('--fg'), svak: css('--muted'), linje: css('--graf-linje'), rute: css('--graf-rutenett'), flate: css('--card') };
    const X0 = BANE.venstre, X1 = Bw - BANE.hoyre, xAv = t => X0 + ((t - S.fra) / Math.max(1, S.til - S.fra)) * (X1 - X0);
    S.bane = { X0, X1, syms };
    const t = S.t, xn = xAv(t);
    g.font = '12px system-ui, -apple-system, "Segoe UI", sans-serif';
    g.textBaseline = 'middle';
    syms.forEach((sym, i) => {
      const y0 = BANE.topp + i * BANE.rad, ym = y0 + BANE.rad / 2, valgt = sym === S.mynt;
      if (valgt) { g.fillStyle = F.rute; g.fillRect(0, y0, Bw, BANE.rad); }
      g.fillStyle = valgt ? F.tekst : F.svak;
      g.font = (valgt ? '600 ' : '') + '12px system-ui, -apple-system, "Segoe UI", sans-serif';
      g.textAlign = 'left';
      g.fillText(basis(sym), 6, ym);
      g.strokeStyle = F.rute; g.lineWidth = 1;
      g.beginPath(); g.moveTo(X0, y0 + BANE.rad - 0.5); g.lineTo(X1, y0 + BANE.rad - 0.5); g.stroke();
      const mine = S.handler.filter(h => h.symbol === sym);
      // Eier: fylt felt med kant, før og etter «nå»
      for (const z of spolEie(mine, S.til)) {
        const xa = xAv(Math.max(S.fra, z.fra)), xb = Math.max(xa + 1.5, xAv(Math.min(S.til, z.til)));
        for (const [a, bb, alfa] of [[xa, Math.min(xb, xn), 0.55], [Math.max(xa, xn), xb, 0.18]]) {
          if (bb <= a) continue;
          g.globalAlpha = alfa; g.fillStyle = F.linje; g.fillRect(a, y0 + 5, bb - a, BANE.rad - 10);
        }
        g.globalAlpha = 1;
      }
      // Kjøp og salg som små trekanter når det er plass (ikke flere enn ett per 4 punkter)
      let sistX = -Infinity;
      for (const h of mine) {
        const x = xAv(h.tid);
        if (x - sistX < 4) continue;
        sistX = x;
        g.globalAlpha = h.tid <= t ? 1 : 0.3;
        g.fillStyle = F.tekst;
        g.beginPath();
        if (markType(h) === 'kjop') { g.moveTo(x, y0 + 3); g.lineTo(x + 3.5, y0 + 9); g.lineTo(x - 3.5, y0 + 9); }
        else { g.moveTo(x, y0 + BANE.rad - 3); g.lineTo(x + 3.5, y0 + BANE.rad - 9); g.lineTo(x - 3.5, y0 + BANE.rad - 9); }
        g.closePath(); g.fill();
      }
      g.globalAlpha = 1;
    });
    // Tidsakse: start, midt og slutt
    const yA = BANE.topp + syms.length * BANE.rad + 6;
    g.fillStyle = F.svak; g.textBaseline = 'top'; g.font = '11px system-ui, -apple-system, "Segoe UI", sans-serif';
    [[S.fra, 'left'], [(S.fra + S.til) / 2, 'center'], [S.til, 'right']].forEach(([tt, al]) => { g.textAlign = al; g.fillText(dato(tt), xAv(tt), yA); });
    // «Nå»
    g.strokeStyle = F.tekst; g.lineWidth = 2;
    g.beginPath(); g.moveTo(Math.round(xn) + 0.5, BANE.topp); g.lineTo(Math.round(xn) + 0.5, yA - 4); g.stroke();
    c.setAttribute('aria-label', `Tidslinje for ${syms.length} mynter: når boten eide hver mynt, med kjøp og salg. Valgt tidspunkt ${tid(t)}.`);
  }

  // ---------- Alle bevegelser ----------
  // Innskudd, uttak ved nyttår, kjøp og salg i perioden fra historikken, med beløpet i mynt og i USD. Handlene er lagret
  // som andel av kontoen (historikk/handler/<id>.json, eller handler-solo/<id>.json med hver mynt alene), og gjøres om til
  // kontoen i grafen: 1 000 USD ved start, med innskudd og uttak når sparing er valgt.
  const BEV_VIS = [['alt', 'Alt'], ['penger', 'Inn og ut'], ['handler', 'Kjøp og salg']];
  async function detaljBev(id, H, v, b, P0) {
    const kort = $('#s-bev-kort'), D = G.detalj;
    const HS = deltH() && G.soloH ? G.soloH : null, syms = valgteMynter();
    let F;
    try { F = await lastHandlerH(id, !!HS); } catch (e) { kort.hidden = true; return; }
    if (G.detalj.id !== id || G.detalj.periode !== P0) return;
    if (!F) { bevUtenHandler(); return; }
    const nokkel = `${id}-${v.a}-${b}-${H.laget}-${HS ? syms.join() : utvalg() || 'alle'}-${JSON.stringify(sparValg())}`;
    if (!G.bev || G.bev.nokkel !== nokkel) G.bev = Object.assign({ nokkel }, bevRader(F, H, HS, id, syms, v.a, b));
    if (!G.bev.rader) { kort.hidden = true; return; }
    kort.hidden = false;
    const alle = G.bev.rader;
    const aarene = [];
    for (let y = new Date(H.start + v.a * DAG_MS).getUTCFullYear(); y <= new Date(H.start + (b - 1) * DAG_MS).getUTCFullYear(); y++) aarene.push(y);
    if (D.bevAar !== 'alle' && !aarene.includes(+D.bevAar)) D.bevAar = 'alle';
    if (!BEV_VIS.some(x => x[0] === D.bevVis)) D.bevVis = 'alt';
    const tegn = () => detaljBev(id, H, v, b, P0);
    segment($('#s-bev-aar'), [['alle', 'Alle år'], ...aarene.map(y => [String(y), String(y)])], D.bevAar, x => { D.bevAar = String(x); D.bevAntall = 200; tegn(); });
    segment($('#s-bev-vis'), BEV_VIS, D.bevVis, x => { D.bevVis = x; D.bevAntall = 200; tegn(); });
    const iAar = alle.filter(r => D.bevAar === 'alle' || new Date(r.t).getUTCFullYear() === +D.bevAar);
    const rader = iAar.filter(r => D.bevVis === 'alt' || (D.bevVis === 'penger' ? r.penger : !r.penger));
    G.bevVist = rader;

    // Summene for året (eller hele perioden) som fliser.
    const sum = (f, x) => iAar.filter(f).reduce((s, r) => s + x(r), 0);
    const inn = sum(r => r.type === 'inn' || r.type === 'start', r => r.usd), ut = sum(r => r.type === 'ut', r => r.usd);
    const kjopt = iAar.filter(r => r.type === 'handel' && r.mark === 'kjop'), solgt = iAar.filter(r => r.type === 'handel' && r.mark === 'selg');
    const lukket = iAar.filter(r => r.type === 'handel' && r.resultat != null);
    const res = lukket.reduce((s, r) => s + r.resultat, 0);
    const f = $('#s-bev-fliser');
    f.textContent = '';
    const nInn = iAar.filter(r => r.type === 'inn').length;
    flis(f, 'Satt inn', usd(inn, 0), iAar.some(r => r.type === 'start') ? (nInn ? `start og ${nInn} innskudd` : 'ved start') : `${nInn} innskudd`);
    flis(f, 'Tatt ut', usd(ut, 0), ut ? 'ved nyttår' : 'ingen uttak');
    // Kjøp og salg i sum kan bli store tall: kort form i flisen, hele beløpet under.
    const omsatt = (navn, liste, ord) => { const x = liste.reduce((s, r) => s + r.usd, 0); flis(f, navn, x >= 1e5 ? `${kortTall(x)} USD` : usd(x, 0), `${liste.length} ${ord}${x >= 1e5 ? `, ${usd(x, 0)}` : ''}`); };
    omsatt('Kjøpt for', kjopt, 'kjøp');
    omsatt('Solgt for', solgt, 'salg');
    flis(f, 'Resultat av handlene', (res >= 0 ? '+' : '') + usd(res, 0), `${lukket.length} avsluttet, etter gebyrer`, kl(res));
    if (G.bev.rente) flis(f, 'Renter på lånet', usd(G.bev.rente(D.bevAar === 'alle' ? null : +D.bevAar), 0), `${nf(0).format(laanRente() * 100)} % per år, trukket fra kontoen`);
    flis(f, D.bevAar === 'alle' ? 'Kontoen til slutt' : `Kontoen ved slutten av ${D.bevAar}`, usd(G.bev.aarSlutt(D.bevAar === 'alle' ? null : +D.bevAar), 0),
      D.bevAar !== 'alle' && G.bev.harUttak ? 'før uttaket ved nyttår' : '');

    $('#s-bev-tittel').textContent = `Alle bevegelser (${nf(0).format(rader.length)})`;
    if (!D.bevAntall) D.bevAntall = 200;
    tabell($('#tab-s-bev'), [
      { navn: 'Tid', verdi: r => (r.type === 'handel' ? tid(r.t) : dato(r.t)) },
      { navn: 'Hva', lag: r => el('span', 'bev-merke', `${BEV_TEGN[bevSlag(r)]} ${r.hva}`) },
      { navn: 'Mynt', verdi: r => (r.sym ? basis(r.sym) : '') },
      { navn: 'Antall', tall: true, verdi: r => (r.antall != null ? antall(r.antall) : '') },
      { navn: 'Kurs', tall: true, verdi: r => (r.pris != null ? pris(r.pris) : '') },
      { navn: 'Beløp', tall: true, verdi: r => (bevSlag(r) === 'inn' ? '+' : bevSlag(r) === 'ut' ? '−' : '') + usd(r.usd) },
      { navn: 'Resultat', tall: true, verdi: bevResultat, klasse: r => (r.resultat != null ? kl(r.resultat) : r.fram ? kl(r.fram.resPst) : '') },
      { navn: 'Kontoen', tall: true, verdi: r => usd(r.konto, 0) },
      ...(alle.some(r => r.lan != null) ? [{ navn: 'Lån etter', tall: true, verdi: r => (r.lan == null ? '' : r.lan > 0.005 ? usd(r.lan, 0) : '0') }] : []),
      { navn: 'Grunn', klasse: () => 'grunn', verdi: r => r.grunn || '' }
    ], rader.slice(0, D.bevAntall), 'Ingen bevegelser i ' + (D.bevAar === 'alle' ? 'perioden.' : D.bevAar + '.'), { radKlasse: r => 'bev-rad bev-' + bevSlag(r) });
    const flere = $('#s-bev-flere');
    flere.hidden = rader.length <= D.bevAntall;
    flere.textContent = `Vis flere (${nf(0).format(rader.length - D.bevAntall)} til)`;
    const sv = sparValg();
    $('#s-bev-under').textContent = `${periodeTekst(v)}, eldste først. ${usd(H.startkapital, 0)} ved start` +
      (HS ? `, delt likt på ${dineTekst().replace(/^D/, 'd')} der hver mynt handles for seg med sin del` : utvalg() ? ` i én felles konto med bare ${dineTekst().replace(/^D/, 'd')}` : '') +
      (sparAktiv() ? `, ${sparTekst()}` : '') + '. Beløpene er regnet om fra én sammenhengende kjøring siden 2018 til denne kontoen: en handel som brukte 30 % av kontoen der, ' +
      'bruker 30 % her. Resultatet er etter gebyrer, og et kjøp viser resultatet av handelen i parentes (eller «eies» når den fortsatt er åpen).' +
      (HS ? ' «Kontoen» er hele kontoen rett før handelen (myntens egen del ved handelen, de andre ved starten av døgnet), og hvert kjøp bruker av myntens egen del.' : ' «Kontoen» er verdien rett før handelen.') +
      (sv.mnd > 0 ? ' Innskudd som kommer mens boten eier mynter, regnes som om de fulgte kontoen med en gang (en forenkling), så et salg kan være større enn kjøpet.' : '') +
      (iAar.some(r => r.type === 'for') ? ' «Eide ved start» er mynter kjøpt før perioden som fortsatt var åpne, verdsatt til kursen ved start.' : '') +
      (G.bev.rente ? ` «Lån etter» er hvor mye som er lånt rett etter handelen${HS ? ' (i myntens del av kontoen)' : ''}: et kjøp som er større enn pengene på kontoen, lånes, og lånet betales ned når det selges. Renten (${nf(0).format(laanRente() * 100)} % per år) trekkes fra kontoen hele tiden og står samlet i flisen over.` : '');
  }
  // Utvalg med egen felles konto: handlene er lagret bare for våre egne strategier.
  function bevUtenHandler() {
    const kort = $('#s-bev-kort');
    kort.hidden = false;
    G.bevVist = [];
    $('#s-bev-tittel').textContent = 'Alle bevegelser';
    $('#s-bev-aar').textContent = ''; $('#s-bev-vis').textContent = ''; $('#s-bev-fliser').textContent = '';
    $('#s-bev-flere').hidden = true;
    tabell($('#tab-s-bev'), [{ navn: 'Bevegelser', verdi: () => '' }], [], BORS
      ? `Med gebyrene til ${M.BORSER[BORS].navn} er handlene lagret bare for våre egne strategier på 4-timerslys. Sett «Børs» til «Binance» for å se bevegelsene for denne strategien.`
      : LAAN
      ? `Med lån er handlene lagret bare for våre egne strategier på ${ANNET ? 'døgnlys' : '4-timerslys'}. Sett «Lån» til «Av» for å se bevegelsene for denne strategien.`
      : `For den felles kontoen med bare ${dineTekst().replace(/^D/, 'd')} er handlene lagret bare for våre egne strategier på ${ANNET ? 'døgnlys' : '4-timerslys'}. Kryss av alle ${ANNET ? '' : 'myntene '}for å se bevegelsene for denne strategien.`);
    $('#s-bev-under').textContent = '';
  }
  function bevRader(F, H, HS, id, syms, a, b) {
    const start = H.startkapital, sv = sparValg(), N = syms.length;
    const rel = HS ? M.delRel(HS, id, syms, a) : M.histRel(H, id, a);
    if (!rel) return null;
    // Kontoens verdi ved starten av hvert døgn k (etter innskudd og uttak den dagen).
    const sp = sparAktiv() ? sparFor(H, id, a, b, b - a + 1) : null;
    const verdi = k => { k = Math.max(a, Math.min(b, k)); return sp ? sp.kurve[k - a][1] : start * rel(k); };
    // Hva én enhet av handelens andel er verdt i USD: hele kontoen, eller myntens del når hver mynt handles for seg.
    // Med kolonnen vekst (kontoens verdi rett før handelen, delt på verdien i 2018) blir det nøyaktig ved handelen.
    // Uten den (eldre filer) brukes verdien ved starten av døgnet, som kan være langt unna når kursen faller i døgnet.
    // skala(k): hva 1 i kjøringens vekst ved periodens start er verdt i denne kontoen (start, eller mer med innskudd).
    const myntRel = {}, myntStart = {};
    const skala = k => { k = Math.max(a, Math.min(b, k)); return verdi(k) / rel(k); };
    const vekstStart = sym => {
      if (!HS) { if (myntStart[''] == null) myntStart[''] = M.histRel(H, id, 0)(a); return myntStart['']; }
      if (myntStart[sym] == null) { const f = M.delRel(HS, id, [sym], 0); myntStart[sym] = f ? f(a) : 1; }
      return myntStart[sym];
    };
    const enhet = (k, sym, g) => {
      k = Math.max(a, Math.min(b, k));
      if (g != null) return skala(k) / (HS ? N : 1) * g / vekstStart(sym);
      if (!HS) return verdi(k);
      if (!myntRel[sym]) myntRel[sym] = M.delRel(HS, id, [sym], a) || (() => 1);
      return (verdi(k) / rel(k) / N) * myntRel[sym](k);
    };
    const dag = t => Math.floor((t - H.start) / DAG_MS);
    const ut = [], tA = H.start + a * DAG_MS, tB = H.start + b * DAG_MS;
    ut.push({ t: tA, type: 'start', penger: true, hva: 'Satt inn ved start', usd: start, konto: start });
    if (sp) {
      for (let i = 1; i < sp.kurve.length; i++) {
        const d = sp.kurve[i][2] - sp.kurve[i - 1][2];
        if (d > 0) ut.push({ t: sp.kurve[i][0], type: 'inn', penger: true, hva: 'Innskudd', usd: d, konto: sp.kurve[i][1] });
      }
      for (const y of sp.aar) if (y.uttak > 0) {
        const t = Date.UTC(y.aar + 1, 0, 1);
        ut.push({ t, type: 'ut', penger: true, hva: `Uttak ved nyttår (${nf(0).format(sv.uttak)} %)`, usd: y.uttak, konto: y.verdi });
      }
    }
    const k = F.kolonner.reduce((o, n, i) => (o[n] = i, o), {});
    const dine = new Set(syms), apne = {}, aapneRader = {}, forAapne = {}, forRader = [];
    // Mynter kjøpt før perioden som fortsatt var åpne ved start: mengden regnet om til kontoen ved start.
    const leggFor = () => {
      for (const [sym, r] of Object.entries(apne)) {
        let kjopt;
        if (vk(r) != null) kjopt = r[k.andel] * enhet(a, sym, vk(r));
        else {
          const kb = dag(r[k.tid]);
          const vekst = kb >= 0 ? (HS ? M.delRel(HS, id, [sym], kb) : M.histRel(H, id, kb)) : null;
          const g = vekst ? vekst(a) : null;
          if (!g) continue;
          kjopt = r[k.andel] * enhet(a, sym) / g;
        }
        const mengde = kjopt / r[k.pris], kurs = (H.ref[sym] && H.ref[sym][a]) || r[k.pris];
        const short = k.short != null && !!r[k.short];
        const rad = { t: tA, type: 'for', sym, hva: short ? 'Short fra før' : 'Eide ved start', pris: kurs, antall: mengde, usd: mengde * kurs, konto: start,
          grunn: `${short ? 'Shortet' : 'Kjøpt'} ${dato(r[k.tid])} til ${pris(r[k.pris])}`, apen: true };
        forRader.push(rad); forAapne[sym] = rad;
      }
    };
    let forLagt = false;
    const vk = r => (k.vekst != null && r[k.vekst] != null ? r[k.vekst] : null);
    for (const r of F.rader) {
      const t = r[k.tid], sym = F.mynter[r[k.mynt]];
      if (!dine.has(sym)) continue;
      if (t >= tB) break;
      const h = { side: r[k.side] ? 'selg' : 'kjop', short: k.short != null && !!r[k.short] };
      if (t < tA) { if (h.side === 'kjop') apne[sym] = r; else delete apne[sym]; continue; }
      if (!forLagt) { leggFor(); forLagt = true; }
      const kd = dag(t), g = vk(r), e = enhet(kd, sym, g), usdV = r[k.andel] * e;
      const rad = {
        t, type: 'handel', sym, hva: handlingNavn(h), mark: markType(h), pris: r[k.pris], usd: usdV, antall: usdV / r[k.pris],
        resultat: r[k.resultatAndel] == null ? null : r[k.resultatAndel] * e, resPst: r[k.resultatPst], grunn: F.grunner[r[k.grunn]],
        lan: k.lan != null ? (r[k.lan] || 0) * e : null,
        // Kontoen rett før handelen. Når hver mynt handles for seg, er bare myntens egen del kjent ved handelen: den byttes
        // inn i verdien ved starten av døgnet (nøyaktig med én mynt).
        konto: g == null ? verdi(kd) : HS ? verdi(kd) - enhet(kd, sym) + e : skala(kd) * g / vekstStart(sym)
      };
      // Kjøpet får resultatet av handelen (når den ble lukket). Med sparing kan antallet i salget avvike fra kjøpet,
      // fordi innskudd og uttak mens mynten var eid, regnes som om de fulgte kontoen.
      if (h.side === 'kjop') { rad.apen = true; aapneRader[sym] = rad; }
      else {
        const kj = aapneRader[sym] || forAapne[sym];
        if (kj) {
          kj.apen = false; kj.fram = { resPst: r[k.resultatPst], resultat: rad.resultat };
          if (sp && kj.antall && Math.abs(rad.antall / kj.antall - 1) > 0.01) rad.grunn += ` (antallet er ${rad.antall > kj.antall ? 'større' : 'mindre'} enn i kjøpet fordi innskudd og uttak mens mynten var eid, følger kontoen)`;
        }
        delete aapneRader[sym]; delete forAapne[sym];
      }
      ut.push(rad);
    }
    if (!forLagt) leggFor();
    const alle = ut.concat(forRader).sort((x, y) => x.t - y.t || bevOrden(x) - bevOrden(y));
    // Kontoen ved slutten av året y (før uttaket og innskuddet ved nyttår), eller ved slutten av perioden.
    const aarSlutt = y => {
      if (y == null) return verdi(b);
      const s = sp && sp.aar.find(x => x.aar === y);
      if (s) return s.verdi + s.uttak;
      const kk = Math.round((Date.UTC(y + 1, 0, 1) - H.start) / DAG_MS);
      return kk >= b ? verdi(b) : sp ? sp.kurve[kk - a][1] - (sp.kurve[kk - a][2] - sp.kurve[kk - a - 1][2]) : verdi(kk);
    };
    // Renten på lånet i året y (eller hele perioden): døgnets rente i andel av verdien, ganget med kontoen den dagen.
    const serier = HS ? syms.map(sym => [sym, M.soloSerie(HS, id, sym)]).filter(x => x[1] && x[1].r) : [['', M.histStrategi(H, id)]].filter(x => x[1] && x[1].r);
    const rente = !serier.length ? null : y => {
      const fra = y == null ? a : Math.max(a, Math.round((Date.UTC(y, 0, 1) - H.start) / DAG_MS)), til = y == null ? b : Math.min(b, Math.round((Date.UTC(y + 1, 0, 1) - H.start) / DAG_MS));
      let sum = 0;
      for (const [sym, ser] of serier) for (let d = fra; d < til; d++) if (ser.r[d]) sum += (ser.r[d] / 1e6) * (HS ? enhet(d, sym) : verdi(d));
      return sum;
    };
    return { rader: alle, aarSlutt, rente, harUttak: !!(sp && sp.uttatt > 0) };
  }
  // Salg: gevinst eller tap. Kjøp: resultatet av handelen i parentes (når den ble solgt), eller «(eies)» hvis den er åpen.
  function bevResultat(r) {
    if (r.resultat != null) return `${usdF(r.resultat)} (${pst(r.resPst)})`;
    if (r.fram && ok(r.fram.resPst)) return `(${pst(r.fram.resPst)})`;
    if (r.apen) return '(eies)';
    return '';
  }
  // Fire slag med hver sin farge, stripe og tegn: kjøp (også kjøpt tilbake), salg (også short), inn og ut.
  const bevSlag = r => (r.type === 'handel' ? r.mark : r.type === 'start' ? 'inn' : r.type);
  const BEV_TEGN = { kjop: '▲', selg: '▼', inn: '+', ut: '−', for: '•' };
  const bevOrden = r => ({ ut: 0, start: 1, inn: 2, for: 3, handel: 4 })[r.type];

  // «Siden 2018» og «Velg periode»: handlene fra historikken.
  async function spolHist(id, H, v) {
    const kort = $('#s-spol-kort');
    let F;
    try { F = await lastHandlerH(id, false); } catch (e) { F = null; }
    if (!F) { spolStopp(); kort.hidden = true; return; }
    if (G.detalj.id !== id || !erHist(G.detalj.periode)) return;
    const kurve = M.periodeKurve(H, id, v.a, v.b, 100000);
    const nokkel = `${id}-${v.a}-${v.b}-${H.laget}-${utvalg() || 'alle'}`;
    if (!G.spolHist || G.spolHist.nokkel !== nokkel) G.spolHist = { nokkel, handler: spolHistHandler(F, kurve, M.histRel(H, id, 0)(v.a), H.startkapital) };
    detaljSpol(id, `hist-${v.a}-${v.b}`, G.spolHist.handler, kurve, H.start + v.a * DAG_MS, H.start + v.b * DAG_MS, H.startkapital);
  }

  function visDetaljBacktest(id, st, d) {
    const D = G.detalj, P = d.perioder[D.periode];
    if (!P) { melding($('#s-melding'), 'Mangler denne perioden i backtesten.'); return; }
    $('#s-signaler-kort').hidden = true;
    const start = G.oversikt ? G.oversikt.startkapital : G.cfg.startkapital;
    $('#s-graf-tittel').textContent = `Verdiutvikling siste ${D.periode} dager`;
    const HS = delt() && G.soloB ? hsFor(G.soloB, D.periode, st.intervall) : null, syms = valgteMynter();
    const ds = HS && M.delStat(HS, id, syms, 0, HS.dager);
    if (ds) {
      enkleFliser(ds, start, HS.dager);
      detaljGraf(M.delKurve(HS, id, syms, 0, HS.dager, 800), start, `Backtest ${dato(P.fra)}–${dato(P.til)} med ${usd(start, 0)} fiktive penger delt likt på ${dineTekst().replace(/^D/, 'd')}, hver mynt handlet for seg, med gebyrer og slure. Nødstoppen er slått av.`);
    } else {
      detaljFliser(P.stat, start, false);
      detaljGraf(P.kurve, start, `Backtest ${dato(P.fra)}–${dato(P.til)} med ${usd(start, 0)} fiktive penger, gebyrer og slure. Nødstoppen er slått av, så hele perioden vises.`);
    }
    detaljMynt(P.perMynt, start, G.oversikt && G.oversikt.strategier[id] && G.oversikt.strategier[id].p[D.periode] ? G.oversikt.strategier[id].p[D.periode].solo : null);
    const handler = P.handler.map(r => Object.fromEntries(P.kolonner.map((k, i) => [k, r[i]])));
    detaljHandler(handler, P.antallHandler || handler.length);
    const iv = +D.periode <= 90 ? '4h' : '1d';
    const mine = handler.filter(h => h.symbol === D.mynt).length;
    detaljSpol(id, D.periode, handler, P.kurve, P.fra, P.til, start);
    detaljKurs(handler, { iv, til: P.til }, P.fra,
      `Kursen i perioden med strategiens kjøp (▲) og salg (▼) i ${basis(D.mynt)}${mine > 300 ? ' (de siste 300)' : ''}. Hold over et punkt for detaljer.`);
  }

  // Tabellen «År for år» for én strategi. Et årstall åpner det året som valgt periode.
  function detaljAar(id) {
    const kort = $('#s-aar-kort');
    // Med noen mynter: hvert år med pengene delt likt på dem (historikk/solo.json), som under «Strategier».
    if (deltH() && G.aar && !G.soloH) {
      kort.hidden = true;
      lastSoloH().then(() => { if (G.detalj.id === id && G.fane === 'strategi') detaljAar(id); }, () => {});
      return;
    }
    const A = deltH() && G.aar ? aarDelt() : G.aar;
    kort.hidden = !A || !A.strategier[id];
    if (kort.hidden) return;
    const o = A.strategier[id];
    const rader = A.aar.map(y => ({ navn: y.hittil ? `${y.aar} (hittil)` : String(y.aar), r: o.aar[y.aar], ref: A.kjopOgHold[y.aar], fra: `${y.aar}-01-01`, til: y.hittil ? isoDag(A.slutt - DAG_MS) : `${y.aar}-12-31` }));
    rader.push({ navn: 'Hele perioden', r: o.hele, ref: A.kjopOgHold.hele, fra: '2018-01-01', til: isoDag(A.slutt - DAG_MS), hel: true });
    tabell($('#tab-s-aar'), [
      { navn: 'År', lag: x => {
        const b = el('button', 'lenkeknapp', x.navn);
        b.type = 'button';
        b.title = 'Vis perioden';
        b.addEventListener('click', () => { G.liste.fra = x.fra; G.liste.til = x.til; G.detalj.periode = 'valgt'; visDetalj(); $('#s-periode').scrollIntoView({ block: 'nearest' }); });
        return b;
      } },
      { navn: 'Resultat', tall: true, verdi: x => (x.r ? pstHel(x.r.avkastning) : '–'), klasse: x => (x.r ? kl(x.r.avkastning) : '') },
      { navn: `${nf(0).format(G.cfg.startkapital)} USD ble til`, tall: true, verdi: x => (x.r ? usd(G.cfg.startkapital * (1 + x.r.avkastning), 0) : '–') },
      { navn: 'Kjøp og hold', tall: true, verdi: x => pstHel(x.ref), klasse: x => kl(x.ref) },
      { navn: 'Med kjøp og hold', tall: true, verdi: x => (ok(x.ref) ? usd(G.cfg.startkapital * (1 + x.ref), 0) : '–') },
      { navn: 'Mot kjøp og hold', tall: true, verdi: x => (x.r && ok(x.ref) ? poeng(x.r.avkastning - x.ref) : '–'), klasse: x => (x.r && ok(x.ref) ? kl(x.r.avkastning - x.ref) : '') },
      { navn: 'Største fall', tall: true, verdi: x => (x.r ? pstU(x.r.maksNedgang, 0) : '–') },
      { navn: 'Handler', tall: true, verdi: x => (x.r ? String(x.r.handler) : '–') },
      { navn: 'Treff', tall: true, verdi: x => (x.r && x.r.handler ? pstU(x.r.treff, 0) : '–') },
      { navn: 'Gebyrer', tall: true, verdi: x => (x.r ? usd(x.r.gebyr, 0) : '–') }
    ], rader, '', { radKlasse: x => (x.hel ? 'sum-rad' : '') });
    const slo = A.aar.filter(y => o.aar[y.aar] && ok(A.kjopOgHold[y.aar]) && o.aar[y.aar].avkastning > A.kjopOgHold[y.aar]).length;
    $('#s-aar-under').textContent = laanKort() + `Hvert år starter med ${usd(G.cfg.startkapital, 0)}${deltH() ? `, delt likt på ${dineTekst().replace(/^D/, 'd')} der hver mynt handles for seg` : utvalg() ? ` i én felles konto med bare ${dineTekst().replace(/^D/, 'd')}` : ''}. Strategien slo kjøp og hold i ${slo} av ${A.aar.length} år. ` +
      'Trykk på et år for å se det i grafen. Gebyrer er det strategien betalte det året.';
  }

  async function visDetaljHist(id) {
    const D = G.detalj, boks = $('#s-melding');
    if (!(G.spol && G.spol.id === id && String(G.spol.kilde).startsWith('hist'))) { spolStopp(); $('#s-spol-kort').hidden = true; }
    $('#s-signaler-kort').hidden = true;
    const A = G.aar;
    const P0 = D.periode, v = valgtPeriode(P0);
    let H;
    try {
      if (!G.dagerH) melding(boks, 'Henter historikken …');
      H = await lastDager();
    } catch (e) { melding(boks, 'Fikk ikke hentet historikken. Prøv igjen senere.'); return; }
    if (G.detalj.id !== id || G.detalj.periode !== P0) return;
    melding(boks, '');
    const HS = deltH() && G.soloH ? G.soloH : null, syms = valgteMynter(), b = HS ? Math.min(v.b, HS.dager) : v.b;
    const s = HS ? M.delStat(HS, id, syms, v.a, b) : M.periodeStat(H, id, v.a, v.b);
    if (!s) { melding(boks, 'Mangler historikk for denne strategien.'); return; }
    const start = H.startkapital;
    const f = enkleFliser(s, start, b - v.a);
    laanFlis(f, H, HS, id, syms);
    $('#s-graf-tittel').textContent = P0 === 'hist' ? 'Verdiutvikling siden 2018' : fast(P0) ? `Verdiutvikling ${FASTE[P0][1].toLowerCase()}` : 'Verdiutvikling i valgt periode';
    const dineDel = HS ? `, delt likt på ${dineTekst().replace(/^D/, 'd')} der hver mynt handles for seg` : utvalg() ? ` i én felles konto med bare ${dineTekst().replace(/^D/, 'd')}` : '';
    sparSkjema($('#s-spar'), visDetalj);
    const sp = sparAktiv() ? sparFor(H, id, v.a, b, 800) : null;
    if (LAAN) $('#s-graf-tittel').textContent += ` med ${LAAN} % lån`;
    if (BORS) $('#s-graf-tittel').textContent += ` med gebyrene til ${M.BORSER[BORS].navn}`;
    if (sp) {
      const rp = sparFor(H, null, v.a, b, 800);
      flis(f, 'Satt inn med sparing', usd(sp.innsatt, 0), `${usd(start, 0)} ved start${sparValg().mnd ? ` og ${usd(sparValg().mnd, 0)} i måneden` : ''}` +
        (sparValg().uttak ? `. Tatt ut ved nyttår: ${usd(sp.uttatt, 0)} (${nf(0).format(sparValg().uttak)} % av beholdningen)` : ''));
      flis(f, 'Verdi til slutt med sparing', usd(sp.slutt, 0), rp ? `kjøp og hold: ${usd(rp.slutt, 0)}` : '', kl(sp.slutt - sp.innsatt));
      flis(f, 'Gevinst med sparing', (sp.gevinst >= 0 ? '+' : '') + usd(sp.gevinst, 0), `${pst(sp.gevinst / sp.innsatt, 0)} av det som er satt inn (verdi + uttak − innskudd)`, kl(sp.gevinst));
      flis(f, 'Per år med sparing', ok(sp.perAar) ? pstHel(sp.perAar) : '–', 'årlig avkastning på pengene fra de ble satt inn', ok(sp.perAar) ? kl(sp.perAar) : '');
      $('#s-graf-tittel').textContent += ' med sparing';
      detaljSparGraf(sp, rp, `${periodeTekst(v)}: ${usd(start, 0)} ved starten${dineDel}, ${sparTekst()}. Innskuddene følger strategiens prosentvise utvikling. ` +
        `«Resultat» gjelder ${usd(start, 0)} som sto inne hele perioden. Med sparing kommer de fleste pengene inn sent og er bare med på de siste årene, så gevinsten i prosent av det som er satt inn blir lavere, særlig når de beste årene kom tidlig. ` +
        `«Per år med sparing» er avkastningen per år på pengene fra den dagen de ble satt inn, og kan sammenlignes med «Snitt per år». ${histMerknad()}`);
    } else detaljGraf(HS ? M.delKurve(HS, id, syms, v.a, b, 800) : M.periodeKurve(H, id, v.a, v.b), start, `${periodeTekst(v)} med ${usd(start, 0)} fiktive penger ved starten${dineDel}. ${histMerknad()}`);
    if (!ANNET) spolHist(id, H, v);
    detaljBev(id, H, v, b, P0);
    const r = $('#s-velg-periode');
    if (r) r.hidden = D.periode !== 'valgt';
    if (D.periode === 'valgt') { $('#s-fra').value = v.fra; $('#s-til').value = v.til; $('#s-fra').max = $('#s-til').max = isoDag(A.slutt - DAG_MS); }
  }

  function visDetaljLive(id, st) {
    const L = liveStrat(id);
    melding($('#s-melding'), L ? '' : (G.cfg.modus === 'papir' ? 'Papirhandelen for denne strategien har ikke startet ennå.' : 'Strategien handler ikke nå (bare de aktive handler mot Binance).'));
    $('#s-graf-tittel').textContent = 'Verdiutvikling i papirhandelen';
    const sigKort = $('#s-signaler-kort');
    sigKort.hidden = !L;
    if (!L) { spolStopp(); $('#s-spol-kort').hidden = true; $('#s-fliser').textContent = ''; detaljGraf([], G.cfg.startkapital, ''); detaljMynt({}); detaljHandler([], 0); return; }
    const s = liveStat(id);
    const start = L.konto.startkapital;
    detaljFliser(s, start, true);
    const kurve = liveKurve(id);
    const v = liveVerdi(id), ref = G.tilstand.referanse ? M.referanseVerdi(G.tilstand.referanse, priser()) : null;
    if (kurve.length && G.live[mynter()[0]]) kurve.push([Date.now(), v, ref]);
    detaljGraf(kurve, start, `Papirhandel siden ${tid(L.start)} med ${usd(start, 0)} fiktive penger, mot kjøp og hold fra samme tid.`);
    tabell($('#tab-s-signaler'), [
      { navn: 'Mynt', verdi: sym => basis(sym) },
      { navn: 'Status', klasse: () => 'grunn', verdi: sym => (L.signaler[sym] ? L.signaler[sym].status : 'Venter på første kjøring.') },
      { navn: 'Eier', tall: true, verdi: sym => { const p = L.konto.posisjoner[sym]; return p ? `${antall(p.antall)} ${basis(sym)}${p.short ? ' (short)' : ''}` : '–'; } },
      { navn: 'Resultat', tall: true, verdi: sym => { const p = L.konto.posisjoner[sym]; if (!p) return ''; const i = posisjonInfo(p, sym); return `${usdF(i.res)} (${pst(i.resPst)})`; }, klasse: sym => { const p = L.konto.posisjoner[sym]; return p ? kl(posisjonInfo(p, sym).res) : ''; } },
      { navn: 'Stopp', tall: true, verdi: sym => { const p = L.konto.posisjoner[sym]; return p ? pris(p.stopp) : ''; } },
      { navn: 'Kursmål', tall: true, verdi: sym => { const p = L.konto.posisjoner[sym]; return p && p.mal ? pris(p.mal) : ''; } }
    ], mynter());
    const handler = G.handler[id] || [];
    detaljMynt(M.perMynt(handler), start);
    detaljHandler(handler, handler.length);
    const ivMs = M.INTERVALL_MS[st.intervall];
    detaljSpol(id, 'live', handler, kurve, L.start, Math.ceil(Date.now() / ivMs) * ivMs, start);
    detaljKurs(handler, { live: true, iv: st.intervall }, 0, `Siste dager på ${IV_NAVN[st.intervall]}-lys, med strategiens handler i papirhandelen.`, L.konto.posisjoner[G.detalj.mynt]);
  }

  // ---------- Handler ----------

  function fyllHandlerVelger() {
    const v = $('#handler-velger');
    const verdi = G.handlerValg;
    v.textContent = '';
    const o = el('option', null, 'Alle aktive strategier');
    o.value = 'aktive';
    v.append(o);
    for (const iv of M.INTERVALLER) {
      const g = el('optgroup');
      g.label = IV_NAVN[iv] + ' lys';
      for (const id of ider().filter(x => x.endsWith('-' + iv))) {
        const x = el('option', null, (aktive().includes(id) ? '★ ' : '') + M.lagStrategi(id).navn);
        x.value = id;
        g.append(x);
      }
      v.append(g);
    }
    v.value = verdi;
  }

  function myntSett(valg) {
    if (valg === 'alle') return null;
    if (valg === 'dine') return alleValgt() ? null : new Set(valgteMynter());
    return new Set([valg]);
  }

  function visHandler() {
    fyllHandlerVelger();
    const ids = G.handlerValg === 'aktive' ? aktive() : [G.handlerValg];
    const flere = ids.length > 1;
    myntAvkryss($('#handler-mynter'), $('#handler-mynter-melding'), true);
    const mSett = myntSett('dine');
    const handler = [].concat(...ids.map(liveHandler)).filter(h => !mSett || mSett.has(h.symbol)).sort((a, b) => a.tid - b.tid);
    const start = ids.length * G.cfg.startkapital;
    const kurve = flere ? portefoljeKurve(ids) : liveKurve(ids[0] || '');
    const st = M.statistikk(handler, kurve.length ? kurve : [[0, start, start]], start || 1);
    const f = $('#handler-fliser');
    f.textContent = '';
    flis(f, 'Lukkede handler', String(st.handler), `${st.vunnet} med gevinst, ${st.tapt} med tap`);
    flis(f, 'Treffprosent', st.handler ? pstU(st.treff, 0) : '–');
    flis(f, 'Snitt gevinst', st.vunnet ? usd(st.snittGevinst) : '–', null, st.vunnet ? 'pluss' : '');
    flis(f, 'Snitt tap', st.tapt ? usd(-st.snittTap) : '–', null, st.tapt ? 'minus' : '');
    flis(f, 'Gebyrer totalt', usd(st.gebyr), `${handler.length} ordre`);
    flis(f, 'Snitt holdetid', st.handler ? varighet(st.snittHoldMin) : '–');

    const pos = [];
    for (const id of ids) { const L = liveStrat(id); if (L) for (const p of Object.values(L.konto.posisjoner)) if (!mSett || mSett.has(p.symbol)) pos.push(Object.assign({ s: id }, p)); }
    const stratKol = flere ? [{ navn: 'Strategi', lag: p => navnLenke(p.s) }] : [];
    tabell($('#tab-posisjoner'), stratKol.concat([
      { navn: 'Mynt', verdi: p => basis(p.symbol) },
      { navn: 'Antall', tall: true, verdi: p => antall(p.antall) + (p.short ? ' (short)' : '') },
      { navn: 'Pris inn', tall: true, verdi: p => pris(p.inngang) },
      { navn: 'Kurs nå', tall: true, verdi: p => pris(priser()[p.symbol]) },
      { navn: 'Verdi', tall: true, verdi: p => usd((p.short ? -1 : 1) * posisjonInfo(p, p.symbol).verdi) },
      { navn: 'Resultat hvis lukket nå', tall: true, verdi: p => { const i = posisjonInfo(p, p.symbol); return `${usdF(i.res)} (${pst(i.resPst)})`; }, klasse: p => kl(posisjonInfo(p, p.symbol).res) },
      { navn: 'Stopp', tall: true, verdi: p => pris(p.stopp) },
      { navn: 'Kursmål', tall: true, verdi: p => (p.mal ? pris(p.mal) : '–') },
      { navn: 'Åpnet', verdi: p => tid(p.tid) },
      { navn: 'Grunn', klasse: () => 'grunn', verdi: p => p.grunn || '' }
    ]), pos, ids.length ? 'Ingen åpne posisjoner. Strategiene venter på signal.' : 'Ingen aktive strategier.');

    G.handlerRader = handler;
    tabell($('#tab-handler'), stratKol.concat(handelKolonner()), handler.slice().reverse().slice(0, 1000), 'Ingen handler ennå.');
  }

  function handelKolonner() {
    return [
      { navn: 'Tid', verdi: h => tid(h.tid) },
      { navn: 'Mynt', verdi: h => basis(h.symbol) },
      { navn: 'Handel', verdi: h => handlingNavn(h), klasse: h => 'side-' + markType(h) },
      { navn: 'Pris', tall: true, verdi: h => pris(h.pris) },
      { navn: 'Antall', tall: true, verdi: h => antall(h.antall) },
      { navn: 'Beløp', tall: true, verdi: h => usd(h.verdi) },
      { navn: 'Gebyr', tall: true, verdi: h => usd(h.gebyr, 3) },
      { navn: 'Resultat', tall: true, verdi: h => (h.resultat != null ? `${usdF(h.resultat)} (${pst(h.resultatPst)})` : ''), klasse: h => kl(h.resultatPst || 0) },
      { navn: 'Holdt', tall: true, verdi: h => (h.holdtMin != null ? varighet(h.holdtMin) : '') },
      { navn: 'Grunn', klasse: () => 'grunn', verdi: h => h.grunn || '' }
    ];
  }

  function lastNedCsv(handler, filnavn) {
    const kol = ['tid', 'strategi', 'mynt', 'handel', 'pris', 'antall', 'belop_usd', 'gebyr_usd', 'resultat_usd', 'grunn'];
    const linjer = [kol.join(';')];
    for (const h of handler) {
      linjer.push([new Date(h.tid).toISOString(), h.s || '', h.symbol, h.short ? (h.side === 'kjop' ? 'short' : 'kjop_tilbake') : h.side, h.pris, h.antall, (+h.verdi).toFixed(2), (+h.gebyr).toFixed(4),
        h.resultat != null ? (+h.resultat).toFixed(2) : '', '"' + String(h.grunn || '').replace(/"/g, '""') + '"'].join(';'));
    }
    const a = el('a');
    a.href = URL.createObjectURL(new Blob([linjer.join('\n')], { type: 'text/csv' }));
    a.download = filnavn;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  function bevCsv(rader, filnavn) {
    const kol = ['tid', 'hva', 'mynt', 'antall', 'kurs_usd', 'belop_usd', 'resultat_usd', 'resultat_pst', 'konto_usd', 'grunn'];
    const q = x => '"' + String(x || '').replace(/"/g, '""') + '"';
    const linjer = [kol.join(';')];
    for (const r of rader) {
      linjer.push([new Date(r.t).toISOString(), q(r.hva), r.sym ? basis(r.sym) : '', r.antall != null ? +r.antall.toPrecision(8) : '', r.pris != null ? r.pris : '',
        r.usd.toFixed(2), r.resultat != null ? r.resultat.toFixed(2) : '', ok(r.resPst) ? +(r.resPst * 100).toFixed(2) : r.fram && ok(r.fram.resPst) ? +(r.fram.resPst * 100).toFixed(2) : '', r.konto != null ? r.konto.toFixed(2) : '', q(r.grunn)].join(';'));
    }
    const a = el('a');
    a.href = URL.createObjectURL(new Blob([linjer.join('\n')], { type: 'text/csv' }));
    a.download = filnavn;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  // ---------- Test strategi ----------

  // Strategiens egne innstillinger først, så de felles (stopp, kursmål, tidsgrense).
  function paramRekkefolge(st) {
    const egne = Object.keys(M.FAMILIER[st.familie].param);
    return egne.concat(Object.keys(st.param).filter(k => !egne.includes(k)));
  }

  function testId() { const f = $('#test-skjema'); return `${f.familie.value}-${f.intervall.value}`; }
  // Noen strategier (de egne) finnes bare på ett intervall.
  function begrensIntervall() {
    const f = $('#test-skjema'), lov = M.FAMILIER[f.familie.value].intervaller || M.INTERVALLER;
    for (const o of f.intervall.options) o.disabled = !lov.includes(o.value);
    if (!lov.includes(f.intervall.value)) f.intervall.value = lov[0];
  }

  function fyllTestParam(id, cfg) {
    const st = M.lagStrategi(id, cfg.overstyr);
    const fs = $('#test-param');
    for (const x of [...fs.querySelectorAll('label')]) x.remove();
    for (const k of paramRekkefolge(st)) {
      const v = st.param[k];
      const l = el('label', null, PARAM_NAVN[k] || k);
      const i = el('input');
      i.type = 'number'; i.name = 'p-' + k; i.value = v; i.inputMode = 'decimal';
      i.step = Number.isInteger(v) && v >= 1 ? '1' : v < 0.2 ? '0.005' : '0.1';
      i.min = '0';
      l.append(i);
      fs.append(l);
    }
    $('#test-kort').textContent = st.kort;
  }

  function fyllTestSkjema(cfg, id) {
    const f = $('#test-skjema');
    const fam = $('#test-familie');
    if (!fam.options.length) {
      for (const [k, v] of Object.entries(M.FAMILIER)) { const o = el('option', null, v.navn); o.value = k; fam.append(o); }
    }
    const st = M.lagStrategi(id || aktive()[0] || 'tilbaketrekk-1h');
    f.familie.value = st.familie;
    f.intervall.value = st.intervall;
    begrensIntervall();
    f.startkapital.value = cfg.startkapital;
    const r = cfg.risiko;
    f.risiko.value = +(r.risikoPerHandel * 100).toFixed(2);
    f.maksAndel.value = Math.round(r.maksAndelPerMynt * 100);
    f.maksNedgang.value = 0;
    f.gebyr.value = +(cfg.gebyr.taker * 100).toFixed(3);
    f.bnbRabatt.checked = cfg.gebyr.bnbRabatt;
    const b = $('#test-mynter');
    b.textContent = '';
    const valgt = valgteMynter();
    G.testMynterSist = valgt.join();
    for (const sym of mynter()) {
      const l = el('label');
      const i = el('input');
      i.type = 'checkbox'; i.name = 'mynt'; i.value = sym; i.checked = valgt.includes(sym);
      l.append(i, document.createTextNode(basis(sym)));
      b.append(l);
    }
    fyllTestParam(st.id, cfg);
  }

  // Når «Dine mynter» er endret siden skjemaet ble fylt ut, krysses de av på nytt.
  function synkTestMynter() {
    const valgt = valgteMynter(), nokkel = valgt.join();
    if (G.testMynterSist === nokkel) return;
    G.testMynterSist = nokkel;
    for (const i of document.querySelectorAll('#test-mynter input[name=mynt]')) i.checked = valgt.includes(i.value);
  }

  function cfgFraSkjema() {
    const f = $('#test-skjema');
    const tallV = (el2, std) => { const v = parseFloat(String(el2.value).replace(',', '.')); return isFinite(v) ? v : std; };
    const g = tallV(f.gebyr, 0.1) / 100;
    const id = testId();
    const std = M.lagStrategi(id);
    const egne = {};
    for (const i of f.querySelectorAll('#test-param input')) {
      const k = i.name.slice(2), v = tallV(i, std.param[k]);
      if (v !== std.param[k]) egne[k] = v;
    }
    const cfg = M.medStandard(M.flett(G.cfg, {
      startkapital: tallV(f.startkapital, 1000),
      mynter: [...f.querySelectorAll('input[name=mynt]:checked')].map(i => i.value),
      overstyr: { [id]: egne },
      risiko: { risikoPerHandel: tallV(f.risiko, 1) / 100, maksAndelPerMynt: tallV(f.maksAndel, 30) / 100, maksNedgang: tallV(f.maksNedgang, 0) / 100 },
      gebyr: { taker: g, maker: g, bnbRabatt: f.bnbRabatt.checked }
    }));
    cfg.overstyr = { [id]: egne };
    return { cfg, id, egne, strat: M.lagStrategi(id, cfg.overstyr) };
  }

  async function kjorTest(e) {
    e.preventDefault();
    const { cfg, id, egne, strat: st } = cfgFraSkjema();
    const fram = $('#test-framdrift');
    const knapp = $('#test-kjor');
    if (!cfg.mynter.length) { fram.textContent = 'Velg minst én mynt.'; return; }
    let dager = +$('#test-skjema').dager.value;
    const ivMs = st.ivMs;
    let notat = '';
    if (st.intervall === '15m' && dager > 90) { dager = 90; notat = ' (15-minutters lys: høyst 90 dager her. Backtestene under «Strategier» har hele året.)'; }
    knapp.disabled = true;
    try {
      const til = Math.floor(Date.now() / ivMs) * ivMs;
      const fra = til - dager * 864e5;
      const fam = M.FAMILIER[st.familie];
      const oppvarming = Math.max(300, fam.lysTrengs || 0) * ivMs;
      const data = {}, alle = {};
      const hent = async sym => {
        fram.textContent = `Henter ${basis(sym)} …`;
        return hentHistorikk(sym, st.intervall, fra - oppvarming, til, n => { fram.textContent = `Henter ${basis(sym)}: ${n} lys …`; });
      };
      for (const sym of cfg.mynter) data[sym] = alle[sym] = await hent(sym);
      if (fam.marked && !alle.BTCUSDT) alle.BTCUSDT = await hent('BTCUSDT');
      fram.textContent = 'Regner …';
      await new Promise(r => setTimeout(r, 30));
      const r = M.backtest(data, cfg, st, { fra, filtre: await hentFiltre(), alle });
      visTestResultat(r, cfg, data, fra, id, egne);
      fram.textContent = `Ferdig: ${stratNavn(id)}, ${dager} dager${notat}.`;
    } catch (err) {
      fram.textContent = 'Klarte ikke å hente kurser fra Binance: ' + err.message;
    } finally {
      knapp.disabled = false;
    }
  }

  function visTestResultat(r, cfg, data, fra, id, egne) {
    $('#test-resultat').hidden = false;
    const s = r.stat;
    const f = $('#test-fliser');
    f.textContent = '';
    flis(f, 'Resultat', pst(s.avkastning), usdF(s.sluttverdi - cfg.startkapital), kl(s.avkastning));
    flis(f, 'Kjøp og hold', pst(s.refAvkastning), 'samme mynter, samme periode', kl(s.refAvkastning));
    flis(f, 'Lukkede handler', String(s.handler), s.handler ? `${pstU(s.treff, 0)} med gevinst` : '');
    flis(f, 'Gebyrer', usd(s.gebyr), pstU(s.gebyr / cfg.startkapital, 1) + ' av startkapitalen');
    flis(f, 'Største fall', pstU(s.maksNedgang, 1), r.konto.nodstopp ? `nødstopp ${dato(r.konto.nodstopp.tid)}` : 'fra toppen');
    flis(f, 'Gevinst / tap', profitt(s), 'over 1 betyr mer vunnet enn tapt');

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

    const utdrag = { overstyr: Object.keys(egne).length ? { [id]: egne } : {}, risiko: cfg.risiko, gebyr: cfg.gebyr };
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
    e.className = 'helt-endring ' + kl(verdi / k.startkapital - 1);

    const sym = G.selvMynt;
    myntVelger($('#selv-velger'), mynter(), sym, s => { G.selvMynt = s; visSelv(); });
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
      G.grafer.selv.sett(await kursData(G.selvMynt, '1h', d.handler, pos ? { inngang: pos.inngang } : null));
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

  // ---------- Om ----------

  function visOm() {
    const c = G.cfg, r = c.risiko;
    const b = $('#om-tekst');
    b.textContent = '';
    const p = t => b.append(el('p', null, t));
    const ul = linjer => { const u = el('ul'); for (const l of linjer) u.append(el('li', null, l)); b.append(u); };
    p(`Boten handler ${mynter().map(basis).join(', ')} mot USDT på spotmarkedet til Binance (ingen belåning, ingen shorting). ` +
      `Det finnes ${ider().length} strategier: ${Object.values(M.FAMILIER).filter(f => !f.intervaller && f.type !== 'Egen').length} typer på 15-minutters, 1-times og 4-timers lys, ` +
      `${Object.values(M.FAMILIER).filter(f => f.intervaller && f.type !== 'Egen').map(f => f.navn).join(' og ')} på 4-timers lys, og våre egne (${Object.values(M.FAMILIER).filter(f => f.type === 'Egen').map(f => f.navn).join(', ')}) på alle tre lyslengdene. ` +
      'Våre egne er laget og prøvd på 4-timers lys. På 15 minutter og 1 time brukes de samme reglene med like mange lys, uten at de er tilpasset. ' +
      `${M.FJERNET ? M.FJERNET.size : 33} strategier som tapte penger i hvert eneste år siden 2018, er tatt ut (mest de på 15-minutters lys). De kan fortsatt prøves under «Test strategi».`);
    b.append(el('h3', null, 'Papirhandel og backtest'));
    ul([
      `Hver strategi har sin egen konto med ${usd(c.startkapital, 0)} fiktive penger og handler for seg selv hvert kvarter, med ekte kurser fra Binance.`,
      'Én gang i døgnet testes alle strategiene på de siste 90, 180 og 365 dagene (backtest). Hver periode starter med ny konto.',
      '«År for år» og «Velg periode» bygger på én sammenhengende kjøring fra 1. januar 2018 til i dag. For hver periode regnes resultatet om til 1 000 USD ved starten. En handel som var åpen ved starten av perioden, er med.',
      'I backtesten skjer kjøpet på åpningen av lyset etter signalet. Stopp og kursmål sjekkes mot høyeste og laveste kurs i lyset (stoppen først hvis begge ble truffet).',
      `Nødstoppen er slått av i sammenligningen, så man ser hele perioden. Med ekte penger stopper boten nye kjøp når verdien har falt ${pstU(r.maksNedgang, 0)} fra toppen. Tabellene viser når det ville skjedd.`,
      '«Min portefølje» er strategiene du har stjernemerket. Valget lagres i denne nettleseren. Mot Binance handler bare strategiene i «aktive» i innstillingene.',
      `Hver strategi handler alle de ${mynter().length} myntene fra den samme kontoen, med høyst ${G.cfg.risiko.maksPosisjoner || 4} åpne handler samtidig. «Dine mynter» under «Oversikt» bestemmer hva dashbordet viser, og tallene per mynt er hva hver mynt bidro med i den felles kontoen. Mot Binance handler boten myntene i «mynter» i innstillingene.`
    ]);
    b.append(el('h3', null, 'Felles for alle strategiene'));
    ul([
      'Stopp-tap legges inn med en gang, et antall ATR (gjennomsnittlig svingning) under kjøpet. Noen har også kursmål eller glidende stopp.',
      `Kjøpet droppes hvis forventet gevinst er for liten mot det en runde koster i gebyr og slure (${pstU(M.rundeKost(c), 2)}).`,
      `Hver handel risikerer høyst ${pstU(r.risikoPerHandel, 1)} av verdien (inkludert gebyrer), og høyst ${pstU(r.maksAndelPerMynt, 0)} av verdien ligger i én mynt.`,
      `Ingen nye kjøp resten av dagen hvis verdien faller ${pstU(r.dagligTapsgrense, 0)} fra dagens start, og ${r.pauseEtterTapTimer} timers pause i en mynt etter en tapshandel.`,
      'Korte handler selges senest etter 8, 24 eller 72 timer (15 min, 1 time, 4 timer), trendstrategier etter 24, 72 eller 240 timer.'
    ]);
    b.append(el('h3', null, 'Gebyrer'));
    ul([
      `Binance spot: ${pstU(c.gebyr.taker, 3)} per handel${c.gebyr.bnbRabatt ? ', med 25 % rabatt fordi gebyret betales med BNB' : ''}. Ved kjøp trekkes gebyret i mynten, ved salg i USDT, slik Binance gjør.`,
      `Markedsordre fylles til beste salgskurs ved kjøp og beste kjøpskurs ved salg, pluss ${pstU(c.slure, 2)} slure.`,
      'Strategier med mange små handler taper mest på gebyrene. Det ser man tydelig på 15-minutters lys.'
    ]);
    tabell($('#tab-familier'), [
      { navn: 'Strategi', verdi: k => M.FAMILIER[k].navn },
      { navn: 'Type', verdi: k => M.FAMILIER[k].type },
      { navn: 'Stil', verdi: k => STIL_NAVN[M.FAMILIER[k].stil] },
      { navn: 'Hva den gjør', klasse: () => 'grunn', verdi: k => M.FAMILIER[k].kort },
      { navn: 'Se', lag: k => { const d = el('span', 'lenker'); for (const iv of M.FAMILIER[k].intervaller || M.INTERVALLER) { const a = el('a', null, iv); a.href = `#strategi/${k}-${iv}`; d.append(a, document.createTextNode(' ')); } return d; } }
    ], Object.keys(M.FAMILIER));

    const rader = [
      ['Modus', c.modus === 'papir' ? 'Papirhandel (fiktive penger)' : c.modus === 'testnet' ? 'Binance testbørs' : 'Ekte handel på Binance'],
      ['Kjøper', c.aktiv ? 'Ja' : 'Nei (pause)'],
      ['Startkapital per strategi', usd(c.startkapital, 0)],
      ['Mynter', mynter().map(basis).join(', ')],
      ['Aktive mot Binance', (c.aktive || []).map(stratNavn).join(', ') || '–'],
      ['Risiko per handel', pstU(r.risikoPerHandel, 1)],
      ['Maks i én mynt', pstU(r.maksAndelPerMynt, 0)],
      ['Nødstopp (ekte penger)', pstU(r.maksNedgang, 0)],
      ['Gebyr', pstU(c.gebyr.taker, 3) + (c.gebyr.bnbRabatt ? ' (BNB-rabatt)' : '')]
    ];
    for (const [id, o] of Object.entries(c.overstyr || {})) {
      if (Object.keys(o).length) rader.push([`Endret: ${stratNavn(id)}`, Object.entries(o).map(([k, v]) => `${PARAM_NAVN[k] || k} = ${tallTekst(v)}`).join(', ')]);
    }
    if (G.cfgFil && JSON.stringify(G.cfgFil) !== JSON.stringify(G.cfg)) rader.push(['Merk', 'Innstillingene på GitHub er endret og tas i bruk ved neste kjøring.']);
    tabell($('#tab-innstillinger'), [{ navn: 'Innstilling', verdi: x => x[0] }, { navn: 'Verdi', klasse: () => 'grunn', verdi: x => x[1] }], rader);
    visLogg($('#logg-full'), 800);
  }

  // ---------- Faner og oppstart ----------

  function visFane() {
    const h = decodeURIComponent((location.hash || '#oversikt').slice(1));
    let fane = h;
    if (h.startsWith('strategi/')) {
      fane = 'strategi';
      const id = h.slice(9);
      if (id !== G.detalj.id) { G.detalj = { id, periode: G.liste.periode, mynt: null, vis: 150 }; window.scrollTo(0, 0); }
    }
    G.fane = ['oversikt', 'strategier', 'strategi', 'handler', 'test', 'selv', 'ekte', 'om'].includes(fane) ? fane : 'oversikt';
    if (ANNET && G.fane !== 'strategi') G.fane = 'strategier';
    $('#marked-om').hidden = !(ANNET && G.fane === 'strategier');
    for (const s of document.querySelectorAll('.fane')) s.hidden = s.id !== 'fane-' + G.fane;
    const nav = G.fane === 'strategi' ? 'strategier' : G.fane;
    for (const a of document.querySelectorAll('.faner a')) {
      if (a.dataset.fane === nav) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    }
    if (G.fane === 'test' && G.testValg) { fyllTestSkjema(G.cfg, G.testValg); G.testValg = null; }
    if (G.fane === 'test') synkTestMynter();
    settMerke();
    tegnFane();
  }

  function tegnFane() {
    // Felles konto for utvalget: hent tallene først (er de ikke regnet ut, vises pengene delt likt på myntene).
    if (utvalg() && !G.aar) { lastUtvalgAar().then(tegnFane, tegnFane); return; }
    try {
      if (G.fane === 'oversikt') visOversikt();
      else if (G.fane === 'strategier') visStrategier();
      else if (G.fane === 'strategi') visDetalj();
      else if (G.fane === 'handler') visHandler();
      else if (G.fane === 'selv') visSelv();
      else if (G.fane === 'ekte') { if (window.EKTE_UI) window.EKTE_UI.vis(); }
      else if (G.fane === 'om') visOm();
    } catch (e) { visFeil(e); }
  }

  // En feil i én visning skal aldri stoppe resten av siden (fanene skal fortsatt virke).
  // Den vanligste årsaken er at nettleseren har en gammel motor.js i hurtiglageret, så da tilbys ny innlasting.
  const MOTOR_VERSJON = 36;
  function visFeil(e) {
    console.error(e);
    let b = $('#side-feil');
    if (!b) {
      b = el('div', 'melding feil');
      b.id = 'side-feil';
      b.setAttribute('role', 'alert');
      const forst = document.querySelector('main') || document.body;
      forst.prepend(b);
    }
    b.textContent = M.VERSJON !== MOTOR_VERSJON
      ? 'Siden er oppdatert, men nettleseren bruker noen gamle filer. '
      : `Noe gikk galt i denne visningen (${e && e.message ? e.message : e}). `;
    const knapp = el('button', 'lenkeknapp', 'Last inn siden på nytt');
    knapp.type = 'button';
    knapp.addEventListener('click', () => { location.replace(location.pathname + '?oppdatert=' + Date.now() + location.hash); });
    b.append(knapp);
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
    $('#s-aktiver').addEventListener('click', () => { const id = G.detalj.id; settAktiv(id, !aktive().includes(id)); visDetalj(); });
    $('#s-bev-flere').addEventListener('click', () => { G.detalj.bevAntall = (G.detalj.bevAntall || 200) + 500; visDetalj(); });
    $('#s-bev-csv').addEventListener('click', () => bevCsv(G.bevVist || [], `${G.detalj.id}-bevegelser-${G.detalj.bevAar || 'alle'}.csv`));
    $('#s-flere').addEventListener('click', () => { G.detalj.vis += 300; detaljHandler(G.detaljHandler || [], G.detaljHandler ? G.detaljHandler.length : 0); });
    $('#s-csv').addEventListener('click', () => lastNedCsv((G.detaljHandler || []).map(h => Object.assign({ s: G.detalj.id }, h)), `${G.detalj.id}-${G.detalj.periode}.csv`));
    $('#s-test-lenke').addEventListener('click', () => { G.testValg = G.detalj.id; });
    const nyPeriode = (fra, til, tegn) => {
      if (fra.value && til.value) { G.liste.fra = fra.value < til.value ? fra.value : til.value; G.liste.til = fra.value < til.value ? til.value : fra.value; tegn(); }
    };
    for (const x of ['#strat-fra', '#strat-til']) $(x).addEventListener('change', () => nyPeriode($('#strat-fra'), $('#strat-til'), visStrategier));
    for (const x of ['#s-fra', '#s-til']) $(x).addEventListener('change', () => nyPeriode($('#s-fra'), $('#s-til'), visDetalj));
    $('#kopier-aktive').addEventListener('click', async () => {
      try { await navigator.clipboard.writeText($('#aktive-json').textContent); $('#kopier-aktive').textContent = 'Kopiert'; } catch (e) { $('#kopier-aktive').textContent = 'Merk og kopier teksten'; }
      setTimeout(() => { $('#kopier-aktive').textContent = 'Kopier'; }, 2000);
    });
    $('#handler-velger').addEventListener('change', e => { G.handlerValg = e.target.value; visHandler(); });
    $('#kopier-mynter').addEventListener('click', async () => {
      try { await navigator.clipboard.writeText($('#mynter-json').textContent); $('#kopier-mynter').textContent = 'Kopiert'; } catch (e) { $('#kopier-mynter').textContent = 'Merk og kopier teksten'; }
      setTimeout(() => { $('#kopier-mynter').textContent = 'Kopier'; }, 2000);
    });
    $('#last-ned-csv').addEventListener('click', () => lastNedCsv(G.handlerRader || [], 'trading-handler.csv'));
    $('#test-skjema').addEventListener('submit', kjorTest);
    $('#test-familie').addEventListener('change', () => { begrensIntervall(); fyllTestParam(testId(), G.cfg); });
    $('#test-skjema').intervall.addEventListener('change', () => fyllTestParam(testId(), G.cfg));
    $('#test-tilbakestill').addEventListener('click', () => fyllTestSkjema(G.cfgFil || G.cfg, testId()));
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
    window.addEventListener('storage', e => { if (e.key === AKTIVE_NOKKEL) tegnFane(); });
  }

  let sistBot = 0, sistOversikt = 0;
  async function oppfrisk(alt) {
    if (document.hidden) return;
    const jobber = [hentLive()];
    if (alt || Date.now() - sistBot > 120000) { jobber.push(lastBot()); sistBot = Date.now(); }
    if (alt || Date.now() - sistOversikt > 1800000) { jobber.push(ANNET ? null : lastOversikt(), lastAar()); sistOversikt = Date.now(); }
    await Promise.all(jobber);
    // Ikke tegn testen eller siden for en strategi på nytt hele tiden (der er det tunge grafer og lange tabeller).
    // Historikken endres bare én gang i døgnet, så tabellene for år og valgt periode tegnes ikke på nytt.
    // Ekte handel tegner seg selv etter hver runde (ekte-ui.js).
    if (G.fane !== 'test' && G.fane !== 'strategi' && G.fane !== 'ekte' && !(G.fane === 'strategier' && (G.liste.periode === 'aar' || erPeriode(G.liste.periode)))) tegnFane();
  }

  // ---------- Krypto, aksjer eller valuta ----------

  // Ord om mynter blir ord om aksjer eller valutaer, og Bitcoin (markedsfilteret) blir S&P 500 eller euroen. Gjelder all
  // tekst under <main> utenom kryptoen, også det som tegnes senere (MutationObserver), så resten av dashbordet kan skrive
  // som før. «Myntkast» er et navn og står.
  const MYNT_ORD = VALUTA
    ? { '': 'valuta', en: 'valutaen', ene: 'valutaene', er: 'valutaer', ens: 'valutaens', enes: 'valutaenes' }
    : { '': 'aksje', en: 'aksjen', ene: 'aksjene', er: 'aksjer', ens: 'aksjens', enes: 'aksjenes' };
  function markedOrd(t) {
    return t.replace(/\b([Mm])ynt(enes|ens|ene|en|er)?\b/g, (x, m, e) => { const o = MYNT_ORD[e || '']; return m === 'M' ? o[0].toUpperCase() + o.slice(1) : o; })
      .replace(/\bBitcoin\b/g, VALUTA ? 'euroen' : 'S&P 500').replace(/\b(kom|var ikke|ikke) på Binance\b/g, VALUTA ? '$1 med' : '$1 på børs');
  }
  function oversettNode(n) {
    if (n.nodeType === 3) { const t = markedOrd(n.nodeValue); if (t !== n.nodeValue) n.nodeValue = t; return; }
    if (n.nodeType !== 1 || n.tagName === 'SCRIPT') return;
    for (const a of ['title', 'aria-label']) { const v = n.getAttribute(a); if (v) { const t = markedOrd(v); if (t !== v) n.setAttribute(a, t); } }
    for (const c of n.childNodes) oversettNode(c);
  }
  function oppsettMarked() {
    segment($('#marked-valg'), [['krypto', 'Krypto'], ['aksjer', 'Aksjer'], ['valuta', 'Valuta']], MARKED, v => {
      if (v === MARKED) return;
      location.replace(location.pathname + '?marked=' + v + (v === 'krypto' ? '#oversikt' : '#strategier'));
    });
    $('#marked-tekst').textContent = VALUTA ? `${LISTE.length} valutaer mot dollar, døgnkurser siden 2018`
      : ANNET ? 'Equinor og tolv store amerikanske aksjer, døgnkurser siden 2018' : `${mynter().length} mynter på Binance`;
    if (!ANNET) return;
    document.body.classList.add('ikke-krypto');
    const ord = VALUTA ? 'valutaene' : 'aksjene';
    document.title = `${VALUTA ? 'Valuta' : 'Aksjer'} – Trading – skuff`;
    $('#modus-merke').textContent = 'Historikk · fiktive penger';
    $('#bunn-tekst').textContent = VALUTA
      ? 'Valutakurser fra Yahoo Finance (døgnlys). Alle valutaene kan handles mot USDT på Binance. Fiktive penger, ikke investeringsråd.'
      : 'Aksjekurser fra Yahoo Finance (døgnlys, justert for utbytte og splitt). Fiktive penger, ikke investeringsråd.';
    $('#strategier-under').textContent = `Hver strategi starter med 1 000 fiktive USD og handler alle ${ord} fra én konto, med gebyrer. ` +
      'Velg en periode fra 2018 til i dag, eller «År for år». Trykk på navnet for å se hvordan den har handlet.';
    $('#marked-om-tittel').textContent = VALUTA ? 'Valuta' : 'Aksjer';
    const om = $('#marked-om-tekst');
    om.textContent = '';
    const p = t => om.append(el('p', null, t));
    if (VALUTA) {
      p(`${LISTE.map(a => `${a.navn} (${a.ticker})`).join(', ')}, fra 1. januar 2018 til i dag, målt i dollar. Hver strategi starter med 1 000 fiktive USD. ` +
        'Her er det bare historikken (ingen papirhandel), og valutaene blandes aldri med kryptoen eller aksjene.');
      p('Dette er alle de ekte valutaene som kan handles mot USDT på Binance nå (desember 2026). Euroen handles som EURUSDT. De andre har ' +
        'Binance bare omvendt (USDTTRY osv.), så der kjøper man valutaen ved å selge USDT. Pund, australske dollar, rubel, zloty og flere står som stengt på Binance og er ikke med. ' +
        `Kursene på Binance starter sent (${LISTE.map(a => `${a.ticker} ${a.binanceFra}`).join(', ')}), så historikken bruker de offisielle valutakursene fra Yahoo Finance. ` +
        'På Binance kan kursen avvike litt, mest for argentinske pesos.');
      p('Strategiene er de samme som for krypto, men på døgnlys: ett lys er én handelsdag. Markedsfilteret (BTC for kryptoen) er euroen mot dollar, ' +
        'altså om dollaren er svak. Yahoo har ikke omsetning for valutaer, så strategiene som ser på volum (som Utbrudd og OBV), handler aldri. ' +
        'Ingenting er tilpasset valutaene. Gebyret er det samme som for krypto (0,1 % per handel og litt slure).');
      p('Mange av disse valutaene har falt mye mot dollaren siden 2018 (særlig lira og peso), så kjøp og hold taper. Renten man ville fått i valutaen, er ikke med.');
    } else {
      const amerikanske = LISTE.filter(a => a.binance);
      p(`${LISTE.map(a => a.navn).join(', ')}, fra 1. januar 2018 til i dag. Hver strategi starter med 1 000 fiktive USD. ` +
        'Her er det bare historikken (ingen papirhandel), og aksjene blandes aldri med kryptoen eller valutaene.');
      p('Kursene er døgnlys fra Yahoo Finance, justert for utbytte og splitt: utbyttet regnes som kjøpt inn igjen i aksjen, så kjøp og hold ' +
        'tar med utbyttet. Equinor er EQNR på New York-børsen, altså samme selskap i USD, så endringer i kronekursen er med.');
      p('Strategiene er de samme som for krypto, men på døgnlys: ett lys er én handelsdag, så de ser seks ganger så langt tilbake i tid som på 4-timerslys. ' +
        'Markedsfilteret (BTC for kryptoen) er S&P 500-fondet SPY. Ingenting er tilpasset aksjene. Gebyret er det samme som for krypto ' +
        '(0,1 % per handel og litt slure), som hos Binance. Hos en norsk nettmegler er kurtasjen en annen.');
      p(`Binance har 122 tokeniserte aksjer som handles døgnet rundt som krypto (navnet slutter på «B», f.eks. AAPLBUSDT). ` +
        `Alle aksjene her unntatt Equinor kan handles der (${amerikanske.map(a => a.binance).join(', ')}). ` +
        'Kursene på Binance starter i juni 2026, så historikken bruker kursene fra børsen.');
    }
    oversettNode(document.querySelector('main'));
    new MutationObserver(ms => {
      for (const m of ms) {
        if (m.type === 'characterData') oversettNode(m.target);
        else for (const n of m.addedNodes) oversettNode(n);
      }
    }).observe(document.querySelector('main'), { childList: true, subtree: true, characterData: true });
  }

  // Tallene fra historikken for én strategi (alle myntene i én konto, uten lån), til fanen «Ekte handel».
  // bors: navnet på en annen børs enn Binance (M.BORSER), da med den børsens gebyrer.
  const ekteHist = {};
  // Tallene «Ekte handel» viser under et nytt oppsett: strategien i historikken for akkurat myntene som er valgt
  // (syms, mot USDT). slag: «alle» (den vanlige kontoen med alle myntene), «felles» (felles konto for et utvalg som er
  // regnet ut) eller «delt» (pengene delt likt og hver mynt handlet for seg: det nærmeste som finnes for andre utvalg).
  // Hver periode har «fra» (første dag), og «aar» har de to siste kalenderårene, så tallene kan sammenlignes med
  // «År for år» under Strategier.
  function histTall(id, bors, syms) {
    const mappe = HIST0 + (bors && bors !== 'binance' ? `bors-${bors}/` : '');
    const v = '?v=' + Math.floor(Date.now() / 3600000);
    const fil = f => ekteHist[mappe + f] || (ekteHist[mappe + f] = hentJson(KILDE + mappe + f + v).catch(e => { delete ekteHist[mappe + f]; throw e; }));
    return fil('aar.json').then(async A => {
      const valgt = (syms || []).filter(x => (A.mynter || []).includes(x));
      const alle = !valgt.length || valgt.length === A.mynter.length;
      const u = alle ? null : (A.utvalg || []).find(x => x.mynter.length === valgt.length && x.mynter.every(m => valgt.includes(m)));
      const regn = async slag => {
        const H = await fil(slag === 'alle' ? 'dager.json' : slag === 'felles' ? `utvalg/${u.mappe}/dager.json` : 'solo.json');
        const stat = (a, b) => { const b2 = Math.min(b, H.dager || b); return slag === 'delt' ? M.delStat(H, id, valgt, a, b2) : M.periodeStat(H, id, a, b2); };
        const ut = { slag, mynter: slag === 'alle' ? A.mynter : valgt, til: A.slutt - DAG_MS, aar: [] };
        for (const p of Object.keys(FASTE)) {
          const a = Math.max(0, Math.round((fraIso(isoDag(Math.max(A.start, A.slutt - FASTE[p][0] * DAG_MS))) - A.start) / DAG_MS));
          ut[p] = stat(a, A.dager);
          if (ut[p]) ut[p].fra = A.start + a * DAG_MS;
        }
        for (const y of (A.aar || []).slice(-2)) { const x = stat(y.a, y.b); if (x) ut.aar.push({ aar: y.aar, hittil: !!y.hittil, avkastning: x.avkastning }); }
        return ut;
      };
      const slag = alle ? 'alle' : u ? 'felles' : 'delt';
      let ut = null;
      try { ut = await regn(slag); } catch (e) { if (slag === 'alle') throw e; }
      return ut && ut['4aar'] ? ut : (slag === 'alle' ? ut : regn('alle'));
    });
  }
  // Det fanen «Ekte handel» (ekte-ui.js) låner herfra.
  window.DASH = {
    el, tabell, segment, flis, melding, usd, usdF, pst, kl, nf, tid, dato, relTid, antall, pris, stratNavn, navnLenke, lastNedCsv, histTall,
    IV_NAVN, NAVN, mynter, cfg: () => G.cfg, fane: () => G.fane, krypto: !ANNET
  };

  async function start() {
    oppsettMarked();
    lyttere();
    if (M.VERSJON !== MOTOR_VERSJON) visFeil(new Error('Gammel motor.js'));
    try {
      await Promise.all([lastBot(), hentLive(), ANNET ? null : lastOversikt(), lastAar()]);
      sistBot = sistOversikt = Date.now();
      fyllTestSkjema(G.cfg);
    } catch (e) { visFeil(e); }
    visFane();
    hentFiltre();
    setInterval(() => oppfrisk(false), 15000);
  }

  start();
})();
