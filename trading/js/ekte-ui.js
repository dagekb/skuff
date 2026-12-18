// Fanen «Ekte handel»: handler med ekte penger på eierens Binance-konto, rett fra nettleseren (se ekte.js for motoren).
//
// Sikkerhet (les før du endrer noe her):
// - API Key og Secret Key finnes bare i nettleseren til den som bruker siden. De sendes bare til Binance, og skal aldri
//   skrives til localStorage, loggen, adressen, sikkerhetskopien eller noe annet sted.
// - Secret Key gjøres med en gang om til en WebCrypto-nøkkel som ikke kan leses ut igjen (E.lagSignNokkel). Med «Husk på
//   denne enheten» lagres den nøkkelen og API Key i IndexedDB. Selve teksten lagres aldri.
// - Adressen til børsen kan bare byttes på localhost (til liksom-børsen trading/bot/binance-liksom.js for testing).
// - Motoren går bare i én fane om gangen (Web Locks), og alt som endrer oppsettene går gjennom én kø (S.ko).
// - Innstillingene motoren handler etter (stopp, risiko, tapsgrenser) leses bare fra filen som ligger sammen med siden
//   (trading/innstillinger.json), aldri fra datakilden, som kan byttes med ?kilde= i adressen.
// - Kan ikke tilstanden lagres i nettleseren, sendes ingen nye kjøp, og motoren stopper.
(function () {
  'use strict';
  const M = window.MOTOR, E = window.EKTE;
  if (!M || !E) return;
  const $ = s => document.querySelector(s);
  const LAGER = 'trading-ekte';              // oppsett, handler og logg (aldri nøkler)
  const VALG = 'trading-ekte-valg';          // { prove, vaaken }
  const TEST_ADR = 'trading-ekte-adresse';   // bare på localhost: { ws, data }
  const VAKT = 'trading-ekte-vakt';          // reserve for nettlesere uten Web Locks
  const LAAS = 'skuff-trading-ekte-motor';
  const VARSEL = 'trading-ekte-varsel';      // e-post om handler: { nokkel, epost, bekreftet, fra, sendt, sist } (aldri børsnøkler)
  const VARSEL_ADR = 'https://onskeliste.skuff.no/handelsvarsel.php';
  const TEST_VARSEL = 'trading-ekte-varsel-adresse';   // bare på localhost
  const DB = 'skuff-trading-ekte', DB_LAGER = 'nokler', DB_ID = 'binance';
  const RUNDE_MS = 60000;
  const FANE_ID = Math.random().toString(36).slice(2);
  const IV = [['15m', '15 min'], ['1h', '1 time'], ['4h', '4 timer']];
  const r2 = x => Math.round(x * 100) / 100;
  let D = null;                              // window.DASH (hjelperne fra dashbord.js)

  const S = {
    T: null, valg: { prove: false, vaaken: false },
    bors: null, koblet: false, kobler: false, hale: '', husket: false, huskFeil: false, handel: null, feil: null,
    saldo: null, advarsler: [], hentLys: null, liksom: false,
    motor: false, annenFane: false, timer: null, neste: null, sist: null, rundeFeil: null, kjorer: false, handlingFeil: null,
    cfg: null, cfgFeil: null, lagreFeil: null,
    ko: Promise.resolve(), slipp: null, vaakenLaas: null,
    skjema: { bors: 'binance', familie: 'egen-v6', iv: '4h', mynter: ['BTC', 'ETH'], valuta: null, belop: '', hist: {}, laget: false },
    visHandler: 50, visLogg: 40, graf: null, sistKonto: 0,
    varsel: null, varselUi: { feil: null, melding: null, jobber: false, sender: false, forsok: 0, ventTil: 0, sjekk: null }
  };

  // ---------- Lagring ----------

  function les() {
    try {
      const t = JSON.parse(localStorage.getItem(LAGER));
      if (t && t.versjon === E.VERSJON && Array.isArray(t.oppsett)) { t.logg = t.logg || []; t.arkiv = t.arkiv || []; return t; }
    } catch (e) { /* tom eller ødelagt: start på nytt */ }
    const ny = E.nyTilstand('live');
    ny.arkiv = [];
    return ny;
  }
  const LAGRE_FEIL = 'Kunne ikke lagre i nettleseren (lageret er fullt eller stengt). Det som er gjort, huskes bare til siden lukkes: ikke lukk den før du har lastet ned en sikkerhetskopi nederst på siden.';
  const LAGRE_VERN = 'Nettleseren får ikke lagret (lageret er fullt eller stengt). Motoren sender ingen nye kjøp, men passer stopp og salg så lenge denne siden står åpen. ' +
    'Ikke lukk siden eller last den på nytt før du har lastet ned en sikkerhetskopi nederst på siden: det som er gjort etter at lagringen sviktet, huskes bare her.';
  // Gir true når tilstanden er lagret. Går det ikke, står grunnen i S.lagreFeil (vises øverst), og motoren sender
  // ingen nye kjøp (se dep() og kjorRunde()).
  function lagre() {
    const tekst = () => JSON.stringify(S.T);
    try { localStorage.setItem(LAGER, tekst()); S.lagreFeil = null; return true; }
    catch (e) {
      // Fullt lager: kutt loggen og prøv én gang til. Posisjonene er det viktigste.
      try { S.T.logg.length = Math.min(S.T.logg.length, 100); localStorage.setItem(LAGER, tekst()); S.lagreFeil = null; return true; }
      catch (e2) { S.lagreFeil = LAGRE_FEIL; return false; }
    }
  }
  // Innstillingene motoren handler etter: bare filen som ligger sammen med siden, aldri fra datakilden (?kilde=).
  async function hentCfg() {
    try {
      const svar = await fetch('innstillinger.json?t=' + Date.now(), { cache: 'no-store' });
      if (!svar.ok) throw new Error('HTTP ' + svar.status);
      const c = await svar.json();
      if (!c || typeof c !== 'object' || !c.risiko) throw new Error('filen mangler innhold');
      S.cfg = c; S.cfgFeil = null;
    } catch (e) {
      S.cfg = null;
      S.cfgFeil = 'Fikk ikke hentet innstillingene motoren handler etter (innstillinger.json). Last siden på nytt. Motoren kan ikke startes før de er hentet.';
    }
    return !!S.cfg;
  }
  function lesValg() { try { Object.assign(S.valg, JSON.parse(localStorage.getItem(VALG)) || {}); } catch (e) { /* standard */ } }
  function lagreValg() { try { localStorage.setItem(VALG, JSON.stringify(S.valg)); } catch (e) { /* ikke viktig */ } }

  // Nøklene: API Key og signeringsnøkkelen (som ikke kan leses ut) i IndexedDB. Aldri Secret Key som tekst.
  function db() {
    return new Promise((ok, feil) => {
      const r = indexedDB.open(DB, 1);
      r.onupgradeneeded = () => r.result.createObjectStore(DB_LAGER);
      r.onsuccess = () => ok(r.result);
      r.onerror = () => feil(r.error);
    });
  }
  async function dbGjor(modus, f) {
    const d = await db();
    try {
      return await new Promise((ok, feil) => {
        const t = d.transaction(DB_LAGER, modus), r = f(t.objectStore(DB_LAGER));
        t.oncomplete = () => ok(r.result);
        t.onerror = t.onabort = () => feil(t.error || r.error);
      });
    } finally { d.close(); }
  }
  const nokkelLes = () => dbGjor('readonly', l => l.get(DB_ID)).then(v => (v && v.nokkel && v.signNokkel ? v : null), () => null);
  const nokkelLagre = v => dbGjor('readwrite', l => l.put(v, DB_ID));
  const nokkelSlett = () => dbGjor('readwrite', l => l.delete(DB_ID)).catch(() => {});

  // Binance sine adresser. Bare på localhost kan de byttes til liksom-børsen (aldri på skuff.no).
  function adresser() {
    S.liksom = false;
    if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) {
      try {
        const a = JSON.parse(localStorage.getItem(TEST_ADR));
        if (a && a.ws && a.data) { S.liksom = true; return a; }
      } catch (e) { /* vanlig adresse */ }
    }
    return E.ADRESSE.live;
  }

  // ---------- Små hjelpere ----------

  const el = (tag, klasse, tekst) => D.el(tag, klasse, tekst);
  function knapp(tekst, klasse, vedKlikk) {
    const k = el('button', 'knapp' + (klasse ? ' ' + klasse : ''), tekst);
    k.type = 'button';
    if (vedKlikk) k.addEventListener('click', vedKlikk);
    return k;
  }
  const klokke = t => (t ? new Date(t).toLocaleTimeString('nb-NO', { hour: '2-digit', minute: '2-digit', second: '2-digit' }) : '–');
  const kortKlokke = t => new Date(t).toLocaleTimeString('nb-NO', { hour: '2-digit', minute: '2-digit' });
  const b = sym => M.basis(sym);
  // «BTC, ETH og XRP»
  const liste = a => (a.length > 1 ? `${a.slice(0, -1).join(', ')} og ${a[a.length - 1]}` : a[0] || '');
  // «Egen v6 · 4 timer»: navnet uten forklaringen etter kolon.
  const kortNavn = id => { const s = M.lagStrategi(id); return s ? `${s.navn.split(':')[0]} · ${D.IV_NAVN[s.intervall]}` : id; };
  const roligRull = () => (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth');
  // Oppsettene handler mot USDT eller USDC. Myntene i skjemaet er uten valuta («BTC»), og paret blir «BTCUSDC».
  const VAL = E.VALUTAER;
  const basiser = () => D.mynter().map(b);
  const alleMynter = () => [...new Set([...VAL.flatMap(v => ['BTC', ...basiser()].map(x => x + v)), ...S.T.oppsett.flatMap(o => o.mynter)])];
  const tall2 = x => D.nf(2).format(x);
  const dep = () => ({ bors: S.bors, cfg: S.cfg, hentLys: S.hentLys, lagre: () => { if (!lagre()) throw new Error(LAGRE_FEIL); }, prove: S.valg.prove });
  const paaFanen = () => D && D.fane() === 'ekte';
  const kurs = sym => (S.bors && S.bors.pris(sym)) || (S.T.priser || {})[sym] || null;
  // Per valuta: satt av til oppsett, ledig på Binance-kontoen, og det som ikke er satt av til noe (fri).
  const avsatt = v => S.T.oppsett.filter(o => o.konto.valuta === v).reduce((s, o) => s + Math.max(0, o.konto.saldo[v] || 0), 0);
  const ledigI = v => (S.saldo ? (S.saldo[v] ? S.saldo[v].ledig : 0) : null);
  const fri = v => (ledigI(v) == null ? null : Math.max(0, ledigI(v) - avsatt(v)));
  // Får kontoen handle mot valutaen? Binance stengte parene mot USDT for kunder i EØS i 2025.
  const stengt = v => !!(S.bors && (S.bors.sperret[v] || S.bors.tillatt('BTC' + v) === false));
  // Valutaen nye oppsett foreslås mot: den kontoen får handle mot, og har mest ledig av.
  function standardValuta() {
    const lov = VAL.filter(v => !stengt(v)), k = lov.length ? lov : VAL;
    return k.slice().sort((a, c) => (fri(c) || 0) - (fri(a) || 0))[0];
  }
  const valutaNaa = () => (VAL.includes(S.skjema.valuta) ? S.skjema.valuta : standardValuta());
  const vurderInfo = v => ({
    filtre: S.bors ? S.bors.filtre : null, ledig: S.koblet ? ledigI(v) : null,
    sperret: S.bors ? S.bors.sperret : null, tillatt: S.bors ? (sym => S.bors.tillatt(sym)) : null
  });
  // «12,00 USDT og 81,00 USDC», bare valutaene som er i bruk.
  function belopTekst(f) {
    const d = VAL.filter(v => (ledigI(v) || 0) > 0.005 || avsatt(v) > 0.005).map(v => `${tall2(f(v) || 0)} ${v}`);
    return d.length ? d.join(' og ') : null;
  }
  function si(type, tekst, o) {
    S.T.logg.unshift({ tid: S.bors ? S.bors.naa() : Date.now(), o: o ? o.id : null, sym: null, type, tekst });
    if (S.T.logg.length > 600) S.T.logg.length = 600;
  }
  // Alt som sender ordre eller endrer oppsettene går i kø, så en runde og et knappetrykk aldri går samtidig.
  function ko(f) {
    const p = S.ko.then(f, f);
    S.ko = p.catch(() => {});
    return p;
  }
  function oppdaterVerdier() {
    for (const o of S.T.oppsett) {
      const priser = {};
      for (const s of o.mynter) priser[s] = kurs(s);
      if (o.mynter.every(s => priser[s] || !o.konto.saldo[b(s)])) o.verdi = r2(M.verdi(o.konto, priser));
    }
  }

  // Spørsmål i en dialog. felt: { etikett, verdi } gir et tallfelt. Gir true / tallet som tekst, eller null ved avbryt.
  function spor(valg) {
    return new Promise(ferdig => {
      const d = $('#ekte-dlg');
      d.textContent = '';
      const skjema = el('form');
      skjema.append(el('h2', null, valg.tittel));
      for (const t of [].concat(valg.tekst || [])) skjema.append(el('p', null, t));
      let inn = null;
      if (valg.felt) {
        const l = el('label', 'ekte-felt', valg.felt.etikett);
        inn = el('input');
        inn.type = 'number'; inn.step = '0.01'; inn.inputMode = 'decimal';
        if (valg.felt.verdi != null) inn.value = valg.felt.verdi;
        l.append(inn);
        skjema.append(l);
      }
      const rad = el('div', 'knapperad');
      const nei = knapp('Avbryt', null, () => d.close());
      const ja = el('button', 'knapp ' + (valg.fare ? 'fare' : 'hoved'), valg.ok || 'OK');
      ja.type = 'submit';
      rad.append(nei, ja);
      skjema.append(rad);
      d.append(skjema);
      let svar = null;
      skjema.addEventListener('submit', e => { e.preventDefault(); svar = inn ? inn.value : true; d.close(); });
      d.addEventListener('close', () => ferdig(svar), { once: true });
      d.showModal();
    });
  }

  // ---------- Tilkobling ----------

  async function kobleTil(nokkel, signNokkel, husk) {
    S.kobler = true; S.feil = null;
    tegnKobling();
    const adr = adresser();
    const bors = new E.EkteBors({ nokkel, signNokkel, adresse: adr.ws });
    try {
      await bors.forbered(alleMynter());
      S.saldo = await bors.saldo();
      // Har nøkkelen lov til å handle? Binance sjekker en prøveordre uten å sende den til markedet.
      S.handel = null;
      // -2015 = nøkkelen mangler retten. Avslag på beløp eller saldo (-1013, -2010) kommer først etter at retten er sjekket.
      // «Not permitted for this account» = kontoen får ikke handle mot den valutaen (børsen husker det i bors.sperret).
      for (const v of VAL) {
        try { await bors.testOrdre('BTC' + v, 20); S.handel = true; }
        catch (e) {
          if (e.kode === -2015) { S.handel = false; break; }
          if (e.kode === -2010 || e.kode === -1013) S.handel = true;
        }
      }
      // Er det som er lagret her, eldre enn det som er gjort hos Binance? Da merkes oppsettet og handler ikke mer.
      if ((await E.merkForeldet(S.T, bors)).length) lagre();
      if (S.bors) S.bors.lukk();
      S.bors = bors; S.koblet = true; S.hale = nokkel.slice(-4);
      S.hentLys = E.lagLysHenter({ data: adr.data });
      S.huskFeil = false;
      if (husk) { try { await nokkelLagre({ nokkel, signNokkel, tid: Date.now() }); S.husket = true; } catch (e) { S.husket = false; S.huskFeil = true; } }
      oppdaterVerdier();
      S.advarsler = E.avstem(S.T, S.saldo).advarsler;
      S.sistKonto = Date.now();
    } catch (e) {
      bors.lukk();
      S.koblet = false;
      S.feil = E.forklar(e);
    }
    S.kobler = false;
    tegnAlt();
    if (S.koblet && S.T.motor && S.handel !== false) startMotor(true);
  }

  async function kobleFra(glem) {
    stoppMotor(glem ? 'Motoren stoppet fordi nøklene ble glemt.' : 'Motoren stoppet fordi siden ble koblet fra Binance.');
    await ko(async () => { if (S.bors) S.bors.lukk(); });
    S.bors = null; S.koblet = false; S.saldo = null; S.handel = null; S.feil = null; S.advarsler = [];
    if (glem) { await nokkelSlett(); S.husket = false; }
    tegnAlt();
  }

  // Saldo og kurser på nytt (uten å handle). Kalles inne i køen.
  async function hentKonto() {
    await S.bors.forbered(alleMynter());
    S.saldo = await S.bors.saldo();
    oppdaterVerdier();
    S.advarsler = E.avstem(S.T, S.saldo).advarsler;
    S.sistKonto = Date.now();
  }

  // ---------- Motoren ----------

  function vaktAnnen() { try { const v = JSON.parse(localStorage.getItem(VAKT)); return !!v && v.id !== FANE_ID && Date.now() - v.tid < 150000; } catch (e) { return false; } }
  function vaktSett() { try { localStorage.setItem(VAKT, JSON.stringify({ id: FANE_ID, tid: Date.now() })); } catch (e) { /* uten vakt */ } }
  function vaktSlett() { try { const v = JSON.parse(localStorage.getItem(VAKT)); if (v && v.id === FANE_ID) localStorage.removeItem(VAKT); } catch (e) { /* uten vakt */ } }
  function taLaas() {
    if (navigator.locks && navigator.locks.request) {
      return new Promise(ok => {
        navigator.locks.request(LAAS, { ifAvailable: true }, l => {
          if (!l) { ok(false); return undefined; }
          ok(true);
          return new Promise(slipp => { S.slipp = slipp; });
        }).catch(() => ok(false));
      });
    }
    if (vaktAnnen()) return Promise.resolve(false);
    vaktSett();
    return Promise.resolve(true);
  }
  function slippLaas() { if (S.slipp) { S.slipp(); S.slipp = null; } vaktSlett(); }
  async function annenFaneHarMotoren() {
    if (S.motor) return false;
    try {
      if (navigator.locks && navigator.locks.query) return (await navigator.locks.query()).held.some(l => l.name === LAAS);
    } catch (e) { /* bruk vakten */ }
    return vaktAnnen();
  }

  async function holdVaaken(paa) {
    try {
      if (paa && navigator.wakeLock && !S.vaakenLaas && !document.hidden) {
        S.vaakenLaas = await navigator.wakeLock.request('screen');
        S.vaakenLaas.addEventListener('release', () => { S.vaakenLaas = null; });
      } else if (!paa && S.vaakenLaas) { const l = S.vaakenLaas; S.vaakenLaas = null; await l.release(); }
    } catch (e) { /* nettleseren sa nei (f.eks. strømsparing) */ }
  }

  async function startMotor(igjen) {
    if (S.motor || !S.koblet) return;
    if (!S.cfg && !(await hentCfg())) { tegnAlt(); return; }
    if (!lagre()) { tegnAlt(); return; }
    if (!(await taLaas())) { S.annenFane = true; tegnMotor(); tegnTopp(); return; }
    S.annenFane = false;
    S.motor = true;
    S.T.motor = true;
    si('info', igjen ? 'Motoren startet igjen etter at siden ble åpnet på nytt.' : `Motoren startet${S.valg.prove ? ' i prøvemodus (sender ingen ordre)' : ''}.`);
    lagre();
    if (S.valg.vaaken) holdVaaken(true);
    planlegg(0);
    tegnAlt();
  }
  function stoppMotor(tekst) {
    if (!S.motor) { if (S.T.motor) { S.T.motor = false; lagre(); } return; }
    S.motor = false;
    S.T.motor = false;
    clearTimeout(S.timer);
    S.neste = null;
    si('info', tekst || 'Motoren stoppet. Stoppene som ligger hos Binance, står fortsatt.');
    lagre();
    slippLaas();
    holdVaaken(false);
    tegnAlt();
  }
  function planlegg(ms) {
    clearTimeout(S.timer);
    S.neste = Date.now() + ms;
    S.timer = setTimeout(kjorRunde, ms);
  }
  // Neste runde: om ett minutt, eller 8 sekunder etter neste kvarter (alle lysene lukkes på hele kvarter).
  function nesteVent() {
    const naa = S.bors ? S.bors.naa() : Date.now(), kvarter = 900000;
    const tilLys = Math.ceil((naa + 1) / kvarter) * kvarter + 8000 - naa;
    // Har Binance bedt oss vente (for mange kall), ventes det til tiden er ute, og litt til.
    const vent = S.bors && S.bors.ventTil > Date.now() ? S.bors.ventTil - Date.now() + 2000 : 0;
    return Math.max(5000, vent, Math.min(RUNDE_MS, tilLys));
  }
  async function kjorRunde() {
    if (!S.motor || S.kjorer) return;
    S.kjorer = true;
    tikk();
    await ko(async () => {
      if (!S.motor) return;
      vaktSett();
      try {
        const r = await E.runde(S.T, dep());
        S.sist = { tid: Date.now(), feil: r.feil, forsok: r.forsok };
        S.advarsler = r.advarsler || [];
        if (r.saldo) S.saldo = r.saldo;
        S.rundeFeil = null;
        S.sistKonto = Date.now();
        // Tilstanden lot seg ikke lagre: motoren går videre, men bare for å passe på det som eies. runde() sender ingen
        // nye kjøp når lagringen svikter, mens stopp, flytting av stopp og salg går som før (se LAGRE_VERN).
        if (r.lagring || !lagre()) {
          if (!S.bareVern) si('advarsel', 'Nettleseren får ikke lagret. Motoren sender ingen nye kjøp, men passer fortsatt stopp og salg.');
          S.bareVern = true;
        } else S.bareVern = false;
      } catch (e) {
        S.sist = { tid: Date.now(), feil: -1, forsok: 0 };
        S.rundeFeil = E.forklar(e);
        // Nøkkelen virker ikke lenger: det nytter ikke å prøve igjen hvert minutt.
        if (e && (e.kode === -2015 || e.kode === -2014 || e.kode === -1022)) {
          S.kjorer = false;
          stoppMotor('Motoren stoppet: ' + S.rundeFeil);
        }
      }
    });
    S.kjorer = false;
    if (S.motor) planlegg(nesteVent());
    tegnEtterRunde();
    varsleHandler();
  }

  // ---------- Tegning ----------

  function tegnAlt() {
    if (!D) return;
    tegnTopp();
    if (!paaFanen()) return;
    tegnKobling(); tegnMotor(); tegnVarsel(); tegnOppsett(); tegnNytt(); tegnGraf(); tegnHandler(); tegnLogg(); tegnKopi();
  }
  function tegnEtterRunde() {
    if (!D) return;
    tegnTopp();
    if (!paaFanen()) return;
    if (S.koblet) tegnKobling();
    tegnMotor(); tegnOppsett(); skjemaInfo(); tegnGraf(); tegnHandler(); tegnLogg();
  }

  function tegnTopp() {
    const merke = $('#ekte-merke');
    if (merke) {
      merke.hidden = !S.motor;
      merke.textContent = S.valg.prove ? '● Ekte handel: prøvemodus' : '● Ekte handel går';
    }
    if (!paaFanen()) return;
    const O = S.T.oppsett, tot = O.reduce((s, o) => s + (o.verdi || 0), 0), inn = O.reduce((s, o) => s + o.konto.startkapital, 0);
    $('#ekte-verdi').textContent = O.length ? D.usd(tot) : '–';
    const e = $('#ekte-endring');
    e.textContent = O.length && inn > 0 ? `${D.usdF(tot - inn)} (${D.pst(tot / inn - 1)}) av ${D.usd(inn)} satt inn` : 'Ingen oppsett ennå.';
    e.className = 'helt-endring ' + (O.length && inn > 0 ? D.kl(tot / inn - 1) : '');
    $('#ekte-ref').textContent = S.koblet && S.saldo
      ? (belopTekst(ledigI) ? `Binance-kontoen har ${belopTekst(ledigI)} ledig. ${belopTekst(fri)} er ikke satt av til noe oppsett.` : 'Binance-kontoen har verken USDT eller USDC ledig.')
      : 'Ikke koblet til Binance.';
    const st = $('#ekte-status');
    st.textContent = '';
    const l1 = el('div');
    l1.append(el('b', null, S.motor ? (S.valg.prove ? 'Motoren går i prøvemodus' : 'Motoren går') : 'Motoren står'));
    st.append(l1);
    for (const o of O.slice(0, 3)) st.append(el('div', null, `${kortNavn(o.strategi)} · ${o.mynter.length > 3 ? `${o.mynter.length} mynter` : o.mynter.map(b).join(', ')}`));
    if (O.length > 3) st.append(el('div', null, `og ${O.length - 3} oppsett til`));
    if (S.sist) st.append(el('div', null, `Siste runde ${klokke(S.sist.tid)}${S.sist.feil > 0 ? ` · ${S.sist.feil} feil` : S.sist.feil < 0 ? ' · mislyktes' : ''}`));
    const pm = $('#ekte-prove-merke'), merker = [];
    if (S.liksom) merker.push('Lokal test mot liksom-børsen: dette er ikke ekte penger.');
    if (S.valg.prove) merker.push('Prøvemodus er på: motoren sender ingen ordre til Binance. Den skriver bare i loggen hva den ville gjort.');
    D.melding(pm, merker.join(' '), false);
    const alle = [].concat(S.lagreFeil ? [S.motor ? LAGRE_VERN : S.lagreFeil] : [], S.cfgFeil || [], S.rundeFeil ? ['Siste runde mislyktes: ' + S.rundeFeil] : [], S.handlingFeil || [], S.advarsler || []);
    D.melding($('#ekte-advarsel'), alle.join(' '), true);
  }

  function tegnKobling() {
    const k = $('#ekte-kobling');
    k.textContent = '';
    if (S.kobler) { k.append(el('h2', null, 'Binance-kontoen'), el('p', 'under', 'Kobler til Binance …')); return; }
    if (!S.koblet) {
      k.append(el('h2', null, '1. Koble til Binance'));
      k.append(el('p', 'under', 'Lim inn API-nøkkelen du har laget hos Binance. Nøklene sendes bare til Binance, rett fra nettleseren din, og lagres aldri på skuff.no.'));
      if (S.feil) { const f = el('div', 'melding feil', S.feil); f.setAttribute('role', 'alert'); k.append(f); }
      if (S.T.motor) k.append(el('p', 'under', 'Motoren sto på da siden ble lukket. Den starter igjen når du har koblet til.'));
      const skjema = el('form', 'ekte-skjema');
      skjema.autocomplete = 'off';
      const felt = (tekst, type) => {
        const l = el('label', null, tekst), i = el('input');
        i.type = type; i.autocomplete = 'off'; i.spellcheck = false; i.autocapitalize = 'off';
        i.setAttribute('data-lpignore', 'true'); i.setAttribute('data-1p-ignore', 'true');
        l.append(i);
        skjema.append(l);
        return i;
      };
      // Secret Key er med vilje ikke et passordfelt: da ville nettleseren tilbudt å lagre den (og synkronisere den til
      // andre enheter). Tegnene skjules med CSS i stedet (klassen «hemmelig»).
      const nokkel = felt('API Key', 'text'), hem = felt('Secret Key', 'text');
      hem.className = 'hemmelig'; hem.name = 'ekte-hem-' + FANE_ID; hem.inputMode = 'text';
      const hl = el('label', 'kryss'), husk = el('input');
      husk.type = 'checkbox'; husk.checked = true;
      hl.append(husk, document.createTextNode(' Husk på denne enheten'));
      skjema.append(hl);
      skjema.append(el('p', 'under', 'Med «Husk» gjør nettleseren Secret Key om til en signeringsnøkkel som kan brukes, men ikke leses ut igjen, og lagrer den på denne enheten. Uten «Husk» må du lime inn nøklene hver gang siden åpnes, og motoren stopper når siden lastes på nytt.'));
      const send = el('button', 'knapp hoved', 'Koble til');
      send.type = 'submit';
      const rad = el('div', 'knapperad');
      rad.append(send);
      if (S.husket) rad.append(knapp('Prøv de lagrede nøklene igjen', null, kobleMedLagret), knapp('Glem nøklene', 'fare', () => kobleFra(true)));
      skjema.append(rad);
      skjema.addEventListener('submit', async e => {
        e.preventDefault();
        const n = nokkel.value.trim(), h = hem.value.trim();
        if (!n || !h) { S.feil = 'Lim inn både API Key og Secret Key.'; tegnKobling(); return; }
        hem.value = '';
        let sn;
        try { sn = await E.lagSignNokkel(h); } catch (x) { S.feil = 'Nettleseren kunne ikke lage signeringsnøkkelen.'; tegnKobling(); return; }
        kobleTil(n, sn, husk.checked);
      });
      k.append(skjema);
      const hjelp = el('details', 'ekte-hjelp');
      hjelp.append(el('summary', null, 'Slik lager du nøkkelen hos Binance'));
      const ol = el('ol');
      for (const t of [
        'Logg inn på Binance og åpne «API Management» (under kontoen din).',
        'Velg «Create API» og «System generated». Gi nøkkelen et navn, og fullfør sikkerhetssjekken.',
        'Kopier API Key og Secret Key. Secret Key vises bare denne ene gangen.',
        'Trykk «Edit restrictions» og kryss av for «Enable Spot & Margin Trading». «Enable Reading» står på fra før.',
        'La «Enable Withdrawals» stå AV. Da kan ingen ta pengene ut av Binance med nøkkelen, heller ikke om den kommer på avveie.',
        'Har du fast IP-adresse hjemme, bør du låse nøkkelen til den («Restrict access to trusted IPs only»). Uten IP-lås kan Binance etter en tid slå av handel på nøkkelen eller slette den. Da svarer Binance at nøkkelen ikke godtas, og du må lage en ny.'
      ]) ol.append(el('li', null, t));
      hjelp.append(ol);
      k.append(hjelp);
      return;
    }
    const hode = el('div', 'kort-hode');
    hode.append(el('h2', null, 'Binance-kontoen'));
    const kn = el('div', 'knapperad');
    kn.append(knapp('Oppdater', 'liten', () => endre(hentKonto, true)), knapp('Koble fra', 'liten', () => kobleFra(false)));
    if (S.husket) kn.append(knapp('Glem nøklene', 'liten fare', async () => {
      if (await spor({ tittel: 'Glemme nøklene?', tekst: ['Nøklene slettes fra denne enheten, og motoren stopper. Stoppene som ligger hos Binance, står fortsatt. Oppsettene og handlene beholdes.'], ok: 'Glem nøklene', fare: true })) kobleFra(true);
    }));
    hode.append(kn);
    k.append(hode);
    const handel = S.handel === true ? 'nøkkelen kan handle' : S.handel === false ? 'nøkkelen kan IKKE handle' : 'ukjent om nøkkelen kan handle';
    const g = S.bors.konto && S.bors.konto.gebyr ? ` · gebyr ${D.nf(2).format(S.bors.konto.gebyr.taker * 100)} %` : '';
    k.append(el('p', 'under', `Koblet til · nøkkel som slutter på ${S.hale} · ${handel}${g} · ${S.husket ? 'husket på denne enheten' : 'huskes til siden lukkes'}`));
    if (S.handel === false) {
      const f = el('div', 'melding feil', 'Nøkkelen kan lese kontoen, men har ikke lov til å handle. Åpne «API Management» hos Binance, trykk «Edit restrictions» på nøkkelen og kryss av for «Enable Spot & Margin Trading». Koble så til på nytt.');
      f.setAttribute('role', 'alert');
      k.append(f);
    }
    if (S.huskFeil) k.append(el('p', 'under', 'Nettleseren ville ikke lagre nøklene på denne enheten (f.eks. privat vindu). De huskes til siden lukkes.'));
    const rader = Object.entries(S.saldo || {}).filter(([, v]) => v.ledig + v.laast > 0)
      .map(([mynt, v]) => { const k = kurs(mynt + 'USDT') || kurs(mynt + 'USDC'); return { mynt, ledig: v.ledig, laast: v.laast, verdi: VAL.includes(mynt) ? v.ledig + v.laast : (k ? (v.ledig + v.laast) * k : null) }; })
      .sort((a, c) => (c.verdi || 0) - (a.verdi || 0));
    const ramme = el('div', 'tabell-ramme'), tab = el('table', 'tabell');
    D.tabell(tab, [
      { navn: 'Valuta', verdi: r => r.mynt },
      { navn: 'Ledig', tall: true, verdi: r => (VAL.includes(r.mynt) ? tall2(r.ledig) : D.antall(r.ledig)) },
      { navn: 'I ordre', tall: true, verdi: r => (r.laast ? (VAL.includes(r.mynt) ? tall2(r.laast) : D.antall(r.laast)) : '–') },
      { navn: 'Verdi', tall: true, verdi: r => (r.verdi == null ? '–' : D.usd(r.verdi)) }
    ], rader, 'Kontoen er tom.');
    ramme.append(tab);
    k.append(ramme);
    k.append(el('p', 'under', `«I ordre» er mynter som er låst i stoppene.${belopTekst(avsatt) ? ` Satt av til oppsett: ${belopTekst(avsatt)}. Ikke satt av: ${belopTekst(fri)}.` : ''}`));
    // Hva kontoen kan handle mot, og hva som må veksles først.
    const lov = VAL.filter(v => !stengt(v)), nei = VAL.filter(v => stengt(v));
    for (const v of nei) {
      const har = (S.saldo[v] ? S.saldo[v].ledig : 0) > 0.5;
      k.append(el('p', 'ekte-obs', `Binance lar ikke denne kontoen handle mot ${v}${v === 'USDT' ? ' (stengt for kunder i EØS siden 2025)' : ''}.${lov.length ? ` Bruk ${lov.join(' eller ')} i oppsettene.` : ''}${har && lov.length ? ` Du har ${tall2(S.saldo[v].ledig)} ${v}: veksle dem til ${lov[0]} hos Binance («Convert») for å bruke dem her.` : ''}`));
    }
    if (!VAL.some(v => (ledigI(v) || 0) > 0.5 || avsatt(v) > 0.5)) {
      k.append(el('p', 'ekte-obs', `Kontoen har verken USDT eller USDC. Oppsettene handler mot ${lov.length ? lov.join(' eller ') : 'USDC'}: har du pengene i en annen valuta (for eksempel EUR), må du veksle dem hos Binance («Convert» eller «Buy Crypto») først. Trykk så «Oppdater».`));
    }
  }

  // Hva et oppsett gjør akkurat nå, med ord som er sanne også når motoren står.
  function oppsettStatus(o) {
    if (o.foreldet) return { tekst: 'Handler ikke: stemmer ikke med Binance', kl: 'av' };
    if (!S.motor) return { tekst: 'Står: motoren er stoppet', kl: '' };
    if (S.valg.prove) return { tekst: 'Prøvemodus: sender ingen ordre', kl: '' };
    if (S.lagreFeil) return { tekst: 'Kjøper ikke: får ikke lagret', kl: 'av' };
    if (!o.paa) return { tekst: 'Kjøp på pause', kl: 'av' };
    return { tekst: 'Handler', kl: 'paa' };
  }
  // «Eier nå BTC og ETH, med stopp hos Binance. Ser etter kjøp i 5 mynter til.»
  function eierTekst(o) {
    const P = Object.values(o.konto.posisjoner), kjoper = S.motor && o.paa && !o.foreldet && !S.lagreFeil;
    if (!P.length) return kjoper ? 'Eier ingen mynter nå: venter på kjøpssignal.' : 'Eier ingen mynter nå.';
    const uten = P.filter(p => !p.beskyttelse && !p.selg).length, rest = o.mynter.length - P.length;
    return `Eier nå ${liste(P.map(p => b(p.symbol)))}${!uten ? ', med stopp hos Binance' : uten === P.length ? ', uten stopp hos Binance' : `. ${uten} av dem er uten stopp hos Binance`}.` +
      (kjoper && rest > 0 ? ` Ser etter kjøp i ${rest} ${rest === 1 ? 'mynt' : 'mynter'} til.` : '');
  }

  // «Dette kjører nå»: øverst på fanen, så det alltid er lett å se om motoren går, og med hvilke strategier.
  function tegnMotor() {
    const k = $('#ekte-motor'), O = S.T.oppsett, med = O.filter(o => !o.foreldet);
    k.textContent = '';
    const hode = el('div', 'kort-hode');
    const h = el('h2');
    const tittel = S.motor
      ? (S.valg.prove ? 'Motoren går i prøvemodus: sender ingen ordre' : med.length ? `Motoren går: handler med ${med.length} oppsett` : 'Motoren går, men ingen oppsett handler')
      : 'Motoren står: siden handler ikke nå';
    h.append(el('span', 'ekte-prikk' + (S.motor ? ' paa' : '')), document.createTextNode(' ' + tittel));
    hode.append(h);
    const kanStarte = S.koblet && O.length > 0 && S.handel !== false && !!S.cfg;
    hode.append(S.motor ? knapp('Stopp motoren', 'fare', () => stoppMotor()) : (() => {
      const s = knapp('Start motoren', 'hoved', async () => {
        if (!S.valg.prove) {
          const linjer = O.map(o => `${D.stratNavn(o.strategi)}: ${o.mynter.map(b).join(', ')} med ${tall2(o.konto.startkapital)} ${o.konto.valuta}`);
          if (!(await spor({ tittel: 'Starte ekte handel?', tekst: ['Motoren kjøper og selger med ekte penger på Binance-kontoen din så lenge denne siden er åpen:', ...linjer, 'Du kan tape penger. Du kan stoppe motoren når som helst.'], ok: 'Start ekte handel' }))) return;
        }
        startMotor(false);
      });
      s.disabled = !kanStarte;
      return s;
    })());
    k.append(hode);
    const linje = el('p', 'under');
    if (S.motor) linje.append(el('span', null, `Strategiene under kjøper og selger på Binance-kontoen din så lenge denne siden er åpen. Siste runde ${S.sist ? klokke(S.sist.tid) : '–'} · `), Object.assign(el('span'), { id: 'ekte-nedtelling' }));
    else if (S.annenFane) linje.textContent = 'Motoren går allerede i en annen fane eller et annet vindu i denne nettleseren. Den kan bare gå ett sted om gangen.';
    else if (S.handel === false) linje.textContent = 'Nøkkelen har ikke lov til å handle (se «Binance-kontoen» under).';
    else if (kanStarte) linje.textContent = (O.some(o => Object.values(o.konto.posisjoner).some(p => p.beskyttelse)) ? 'Stoppene som ligger hos Binance, gjelder fortsatt, men ingenting nytt kjøpes, og strategiene selger ikke selv. ' : 'Ingenting kjøpes eller selges herfra nå. ') +
      'Trykk «Start motoren» for å sette i gang oppsettene under. Motoren ser da etter signaler hvert minutt og rett etter hvert lysskifte, så lenge denne siden er åpen.';
    else linje.textContent = 'Ingenting kjøpes eller selges herfra nå. Tre steg må til:';
    k.append(linje);
    if (!S.motor && !kanStarte && !S.annenFane && S.handel !== false) {
      // Hva som gjenstår før noe kan handle. «Gjort» står som tekst, ikke bare som farge.
      const ol = el('ol', 'ekte-steg');
      for (const [navn, gjort, tekst] of [
        ['Koble til Binance', S.koblet, S.koblet ? `gjort (nøkkel som slutter på ${S.hale})` : S.kobler ? 'kobler til …' : 'lim inn API-nøkkelen under'],
        ['Lag et oppsett', O.length > 0, O.length ? `gjort (${O.length} oppsett)` : 'velg strategi, mynter og beløp under «Lag et oppsett»'],
        ['Start motoren', false, 'med knappen her oppe, når de to første er gjort']
      ]) {
        const li = el('li', gjort ? 'ferdig' : null);
        li.append(el('b', null, navn + ': '), document.createTextNode((gjort ? '✓ ' : '') + tekst));
        ol.append(li);
      }
      k.append(ol);
    }
    if (O.length) {
      const ul = el('ul', 'ekte-kjorer');
      ul.setAttribute('aria-label', 'Oppsettene og hva de gjør nå');
      for (const o of O) {
        const st = oppsettStatus(o), konto = o.konto, start = konto.startkapital, verdi = o.verdi != null ? o.verdi : start, li = el('li');
        const l1 = el('div', 'ekte-kj-hode');
        l1.append(el('span', 'brikke' + (st.kl ? ' ' + st.kl : ''), st.tekst), D.navnLenke(o.strategi));
        l1.append(knapp('Detaljer', 'liten', () => { const m = document.getElementById('ekte-o-' + o.id); if (m) m.scrollIntoView({ behavior: roligRull(), block: 'start' }); }));
        li.append(l1);
        li.append(el('div', null, `${liste(o.mynter.map(b))} mot ${konto.valuta} hos ${((M.BORSER || {})[o.bors || 'binance'] || { navn: 'Binance' }).navn}`));
        const l3 = el('div');
        l3.append(document.createTextNode(`Satt inn ${D.usd(start)} · verdi nå ${D.usd(verdi)} · `), el('span', D.kl(verdi - start), `${D.usdF(verdi - start)}${start > 0 ? ` (${D.pst(verdi / start - 1)})` : ''}`));
        li.append(l3);
        const neste = S.motor && !o.foreldet ? Math.min(...o.mynter.map(s => ((o.signaler || {})[s] || {}).neste || Infinity)) : Infinity;
        li.append(el('div', 'demp', eierTekst(o) + (isFinite(neste) ? ` Neste lys lukkes ${kortKlokke(neste)}.` : '')));
        ul.append(li);
      }
      k.append(ul);
    }
    const valg = el('div', 'ekte-valg');
    const kryss = (tekst, paa, vedBytte, under) => {
      const l = el('label', 'kryss'), i = el('input');
      i.type = 'checkbox'; i.checked = paa;
      i.addEventListener('change', () => vedBytte(i.checked));
      l.append(i, document.createTextNode(' ' + tekst));
      valg.append(l);
      if (under) valg.append(el('p', 'under', under));
    };
    kryss('Prøvemodus (send ingen ordre)', S.valg.prove, v => {
      S.valg.prove = v; lagreValg();
      if (S.motor) { si('info', v ? 'Prøvemodus slått på: sender ingen ordre.' : 'Prøvemodus slått av: sender ordre igjen.'); lagre(); }
      tegnAlt();
    }, 'I prøvemodus skriver motoren bare i loggen hva den ville kjøpt og solgt. Fint for å se at alt virker før du slipper den løs.');
    if (navigator.wakeLock) kryss('Hold skjermen våken mens motoren går', S.valg.vaaken, v => { S.valg.vaaken = v; lagreValg(); holdVaaken(v && S.motor); },
      'Nyttig på nettbrett og telefon. På PC må du selv sørge for at maskinen ikke går i dvale.');
    k.append(valg);
    tikk();
  }

  function oppsettKort(o) {
    const kort = el('div', 'kort ekte-o');
    kort.id = 'ekte-o-' + o.id;
    const konto = o.konto, start = konto.startkapital, verdi = o.verdi != null ? o.verdi : start;
    const hode = el('div', 'kort-hode');
    const h = el('h2');
    h.append(D.navnLenke(o.strategi));
    hode.append(h);
    const merker = el('div', 'ekte-merker');
    merker.append(el('span', 'brikke', ((M.BORSER || {})[o.bors || 'binance'] || { navn: 'Binance' }).navn), el('span', 'brikke', `${o.mynter.map(b).join(', ')} mot ${konto.valuta}`), el('span', 'brikke' + (oppsettStatus(o).kl ? ' ' + oppsettStatus(o).kl : ''), oppsettStatus(o).tekst));
    hode.append(merker);
    kort.append(hode);
    if (o.foreldet) kort.append(el('p', 'ekte-obs', 'Dette oppsettet stemmer ikke med Binance og handler ikke mer: det er sendt ordre fra det som ikke er lagret her (nettleseren fikk ikke lagret, eller en eldre sikkerhetskopi er hentet inn). ' +
      `Tallene under kan være feil. Se over «Open Orders» og saldoen hos Binance (ordrene fra dette oppsettet har en id som begynner med sk-${o.merke}), avbryt eller selg der det du ikke vil ha stående, og fjern så oppsettet her.`));
    const fl = el('div', 'fliser');
    const P = Object.values(konto.posisjoner), salg = konto.handler.filter(x => x.side === 'selg'), vunnet = salg.filter(x => x.resultat > 0).length;
    D.flis(fl, 'Verdi nå', D.usd(verdi), `satt inn ${D.usd(start)}`);
    D.flis(fl, 'Resultat', D.usdF(verdi - start), start > 0 ? D.pst(verdi / start - 1) : '', D.kl(verdi - start));
    D.flis(fl, 'Ikke i mynter', `${tall2(Math.max(0, konto.saldo[konto.valuta] || 0))} ${konto.valuta}`, `${P.length} av ${o.mynter.length} mynter eies`);
    D.flis(fl, 'Avsluttede handler', String(salg.length), salg.length ? `${vunnet} med gevinst` : 'ingen ennå');
    D.flis(fl, 'Gebyrer betalt', D.usd(konto.gebyrTotalt || 0), `siden ${D.dato(o.start)}`);
    kort.append(fl);

    if (P.length) {
      const avvik = (S.advarsler || []).length > 0;
      const ramme = el('div', 'tabell-ramme'), tab = el('table', 'tabell');
      D.tabell(tab, [
        { navn: 'Mynt', verdi: p => b(p.symbol) },
        { navn: 'Antall', tall: true, verdi: p => D.antall(p.antall) },
        { navn: 'Kjøpt til', tall: true, verdi: p => D.pris(p.inngang) },
        { navn: 'Kurs nå', tall: true, verdi: p => D.pris(kurs(p.symbol)) },
        { navn: 'Verdi', tall: true, verdi: p => (kurs(p.symbol) ? D.usd(p.antall * kurs(p.symbol)) : '–') },
        { navn: 'Resultat', tall: true, verdi: p => (kurs(p.symbol) ? `${D.usdF(p.antall * kurs(p.symbol) - p.kostnad)} (${D.pst(p.antall * kurs(p.symbol) / p.kostnad - 1, 1)})` : '–'), klasse: p => (kurs(p.symbol) ? D.kl(p.antall * kurs(p.symbol) - p.kostnad) : '') },
        { navn: 'Stopp', tall: true, lag: p => {
          const s = el('span', null, D.pris(p.stopp) + (p.mal ? ` · mål ${D.pris(p.mal)}` : ''));
          s.append(el('small', 'ekte-stopp ' + (p.beskyttelse ? 'ok' : 'mangler'), p.selg ? ' · selges' : p.beskyttelse ? ' · ligger hos Binance' : ' · ikke lagt inn ennå'));
          return s;
        } },
        { navn: '', lag: p => {
          const d = el('span', 'ekte-radknapper');
          d.append(knapp('Selg nå', 'liten', async () => {
            if (!(await spor({ tittel: `Selge ${b(p.symbol)} nå?`, tekst: [`Selger ${D.antall(p.antall)} ${b(p.symbol)} til markedskurs og avbryter stoppen hos Binance.`], ok: 'Selg nå', fare: true }))) return;
            endre(async () => { await E.selgAlt(S.T, o, dep(), p.symbol); await hentKonto(); });
          }));
          if (avvik) d.append(knapp('Fjern uten å selge', 'liten', async () => {
            if (!(await spor({ tittel: `Ta ${b(p.symbol)} ut av oppsettet?`, tekst: ['Bruk dette bare når du selv har solgt eller flyttet mynten hos Binance. Stoppen avbrytes, og posisjonen føres ut av oppsettets regnskap uten salg.'], ok: 'Fjern uten å selge', fare: true }))) return;
            endre(async () => { await E.glemPosisjon(S.T, o, p.symbol, dep()); await hentKonto(); });
          }));
          return d;
        } }
      ], P, '');
      ramme.append(tab);
      kort.append(ramme);
    }

    const sig = el('ul', 'ekte-signaler');
    for (const sym of o.mynter) {
      const s = (o.signaler || {})[sym], v = (o.venter || {})[sym], li = el('li');
      li.append(el('b', null, b(sym) + ': '));
      li.append(document.createTextNode(v ? `Venter på svar fra Binance om et ${v.type === 'kjop' ? 'kjøp' : 'salg'}.` : konto.posisjoner[sym] ? `Eies. ${s ? s.status : ''}` : s ? s.status : 'Ikke sjekket ennå.'));
      if (s && s.neste) li.append(el('small', null, ` Neste lys lukkes ${kortKlokke(s.neste)}.`));
      sig.append(li);
    }
    kort.append(sig);

    const rad = el('div', 'knapperad');
    rad.append(knapp(o.paa ? 'Pause kjøp' : 'Fortsett å kjøpe', 'liten', () => endre(async () => {
      o.paa = !o.paa;
      si('info', o.paa ? 'Oppsettet kjøper igjen.' : 'Oppsettet er satt på pause: ingen nye kjøp. Det som eies, passes fortsatt på.', o);
    })));
    rad.append(knapp('Sett inn eller ta ut', 'liten', async () => {
      const ledig = Math.max(0, konto.saldo[konto.valuta] || 0);
      const svar = await spor({
        tittel: `Sett inn eller ta ut ${konto.valuta}`,
        tekst: [`Skriv et beløp med pluss for å sette av mer til oppsettet, eller minus for å ta ut. Oppsettet har ${tall2(ledig)} ${konto.valuta} som ikke står i mynter${fri(konto.valuta) != null ? `, og ${tall2(fri(konto.valuta))} ${konto.valuta} på Binance-kontoen er ikke satt av` : ''}.`,
          'Pengene flyttes ikke hos Binance: dette endrer bare hvor mye av kontoen oppsettet får bruke.'],
        felt: { etikett: `Beløp i ${konto.valuta} (minus for å ta ut)`, verdi: '' }, ok: 'Lagre'
      });
      const x = r2(+String(svar).replace(',', '.'));
      if (svar == null || !x) return;
      endre(async () => {
        const f = fri(konto.valuta);
        if (x > 0 && f != null && x > f + 0.005) throw new Error(`Du kan høyst sette inn ${tall2(f)} ${konto.valuta}: resten av kontoen er satt av til oppsett eller står i mynter.`);
        E.endreBelop(o, x, S.bors ? S.bors.naa() : Date.now());
        oppdaterVerdier();
        E.leggTilKurve(o, S.bors ? S.bors.naa() : Date.now(), o.verdi);
        si('info', x > 0 ? `Satte inn ${tall2(x)} ${konto.valuta} i oppsettet.` : `Tok ut ${tall2(-x)} ${konto.valuta} av oppsettet.`, o);
      });
    }));
    if (P.length) rad.append(knapp('Selg alt', 'liten fare', async () => {
      if (!(await spor({ tittel: 'Selge alt i oppsettet?', tekst: [`Selger ${P.map(p => b(p.symbol)).join(' og ')} til markedskurs og avbryter stoppene hos Binance. Oppsettet settes på pause, så det ikke kjøper igjen med en gang.`], ok: 'Selg alt', fare: true }))) return;
      endre(async () => { o.paa = false; await E.selgAlt(S.T, o, dep()); await hentKonto(); });
    }));
    const fjern = knapp('Fjern oppsettet', 'liten', async () => {
      if (!(await spor({ tittel: 'Fjerne oppsettet?', tekst: [o.foreldet ? 'Oppsettet fjernes herfra uten at noe selges eller avbrytes hos Binance. Mynter og stopp det hadde, står fortsatt der: se over dem selv. Handlene beholdes i tabellen under.'
        : 'Oppsettet fjernes, og pengene det hadde satt av, blir ledige igjen. Handlene beholdes i tabellen under.'], ok: 'Fjern', fare: true }))) return;
      endre(async () => {
        for (const x of konto.handler) S.T.arkiv.push(Object.assign({}, x, { s: o.strategi }));
        if (S.T.arkiv.length > 3000) S.T.arkiv.splice(0, S.T.arkiv.length - 3000);
        S.T.oppsett = S.T.oppsett.filter(x => x !== o);
        si('info', `Fjernet oppsettet ${D.stratNavn(o.strategi)} (${o.mynter.map(b).join(', ')}). Verdi ${D.usd(o.verdi)}, satt inn ${D.usd(start)}.`);
        if (S.saldo) S.advarsler = E.avstem(S.T, S.saldo).advarsler;
        if (!S.T.oppsett.length && S.motor) stoppMotor('Motoren stoppet: det er ingen oppsett igjen.');
      });
    });
    fjern.disabled = !o.foreldet && (P.length > 0 || Object.keys(o.venter || {}).length > 0);
    if (fjern.disabled) fjern.title = 'Selg myntene først';
    rad.append(fjern);
    kort.append(rad);
    // Et foreldet oppsett kan bare fjernes: alt annet ville bygget på et regnskap som ikke stemmer.
    if (o.foreldet) for (const k of kort.querySelectorAll('button')) if (k !== fjern) k.disabled = true;
    return kort;
  }

  function tegnOppsett() {
    const beholder = $('#ekte-oppsett');
    beholder.textContent = '';
    if (!S.T.oppsett.length) { beholder.append(el('p', 'under', 'Du har ingen oppsett ennå. Lag det første under.')); return; }
    for (const o of S.T.oppsett) beholder.append(oppsettKort(o));
  }

  // Endring fra en knapp: bare når motoren ikke går i en annen fane, i kø med rundene, og med lagring og tegning etterpå.
  async function endre(f, utenSjekk) {
    S.handlingFeil = null;
    if (!utenSjekk && await annenFaneHarMotoren()) {
      S.handlingFeil = 'Motoren går i en annen fane. Gjør endringene der, eller stopp motoren først.';
      tegnTopp();
      return;
    }
    try {
      await ko(async () => {
        if (!S.motor && !utenSjekk) { const fersk = les(); if (JSON.stringify(fersk.oppsett.map(o => o.id)) !== JSON.stringify(S.T.oppsett.map(o => o.id))) throw new Error('Oppsettene er endret i en annen fane. Last siden på nytt.'); }
        await f();
        lagre();
      });
    } catch (e) { S.handlingFeil = E.forklar(e); lagre(); }
    oppdaterVerdier();
    tegnAlt();
    varsleHandler();
  }

  // ----- Nytt oppsett -----

  function familier() {
    const ut = new Map();
    for (const id of M.strategiIder()) {
      if (!E.kanHandles(id).ok) continue;
      const s = M.lagStrategi(id);
      if (!ut.has(s.familie)) ut.set(s.familie, { familie: s.familie, navn: s.navn, egen: /^egen-/.test(s.familie), iv: [] });
      ut.get(s.familie).iv.push(s.intervall);
    }
    return [...ut.values()];
  }
  const skjemaId = () => `${S.skjema.familie}-${S.skjema.iv}`;

  function tegnNytt() {
    const k = $('#ekte-nytt'), F = S.skjema, fam = familier();
    if (!fam.some(f => f.familie === F.familie)) F.familie = fam[0].familie;
    const valgt = fam.find(f => f.familie === F.familie);
    if (!valgt.iv.includes(F.iv)) F.iv = valgt.iv.includes('4h') ? '4h' : valgt.iv[valgt.iv.length - 1];
    const valuta = valutaNaa(), par = x => x + valuta, finnes = x => !(S.bors && S.bors.ukjent[par(x)]);
    F.mynter = basiser().filter(x => F.mynter.includes(x) && finnes(x));
    k.textContent = '';
    // Finnes det alt oppsett, er skjemaet lukket til man ber om det: ellers ser det ut som det som kjører.
    const har = S.T.oppsett.length > 0;
    const hode = el('div', 'kort-hode');
    if (har && !F.aapent) {
      hode.append(el('h2', null, 'Flere oppsett?'), Object.assign(knapp('Lag et oppsett til', null, () => { F.aapent = true; tegnNytt(); }), { id: 'ekte-nytt-aapne' }));
      k.append(hode, el('p', 'under', 'Du kan ha flere strategier i gang samtidig, hver med sine mynter og sin del av pengene.'));
      return;
    }
    hode.append(el('h2', null, har ? 'Nytt oppsett' : 'Lag et oppsett'));
    if (har) hode.append(knapp('Lukk', 'liten', () => { F.aapent = false; tegnNytt(); }));
    k.append(hode, el('p', 'under', 'Velg strategi, mynter og beløp. Dette er bare et forslag: ingenting her handler før du har trykket «Lag oppsettet» og startet motoren.'));
    const skjema = el('form', 'ekte-skjema bred');

    // Børs: Binance kan kobles til. Nexo Pro er med i valget, men kan foreløpig bare regnes på (se forklaringen).
    const BORS = M.BORSER || { binance: { navn: 'Binance', taker: 0.001 } };
    if (!BORS[F.bors]) F.bors = 'binance';
    const lbors = el('div', 'ekte-rad');
    lbors.append(el('span', 'ekte-etikett', 'Børs'));
    const segB = el('div', 'segment');
    segB.setAttribute('role', 'group');
    segB.setAttribute('aria-label', 'Børsen oppsettet handler på');
    D.segment(segB, Object.entries(BORS).map(([id, x]) => [id, x.navn]), F.bors, v => { F.bors = v; tegnNytt(); });
    lbors.append(segB);
    lbors.append(el('span', 'under', `Gebyr per handel (markedsordre, laveste trinn): ${Object.values(BORS).map(x => `${x.navn} ${D.nf(2).format(x.taker * 100)} %`).join(', ')}.`));
    if (F.bors !== 'binance') {
      const n = el('div', 'ekte-obs');
      n.append(el('p', null, `${BORS[F.bors].navn} kan ikke kobles til fra denne siden ennå, så oppsettet kan ikke lages.`));
      n.append(el('p', null, 'Nexo tar bare imot ordre som nettkall med egne hoder (X-API-KEY og signatur). Slike kall slipper nettleseren gjennom bare når børsen sier fra om at nettsider får lov, og det gjør ikke Nexo, så langt vi har kunnet se. Adressen i Nexo sin API-dokumentasjon (sist endret i april 2023) svarte heller ikke da dette ble laget, og Nexo har ingen testbørs å prøve mot.'));
      n.append(el('p', null, `Du kan likevel se hva gebyrene betyr: tallene under er regnet med ${BORS[F.bors].navn} sine gebyrer, og bryteren «Børs» under Strategier gjør det samme for alle strategiene.`));
      lbors.append(n);
    }
    skjema.append(lbors);

    const ls = el('label', null, 'Strategi'), sel = el('select');
    for (const [tittel, egen] of [['Våre egne strategier', true], ['Andre strategier', false]]) {
      const g = el('optgroup');
      g.label = tittel;
      for (const f of fam.filter(x => x.egen === egen)) { const o = el('option', null, f.navn); o.value = f.familie; o.selected = f.familie === F.familie; g.append(o); }
      sel.append(g);
    }
    sel.addEventListener('change', () => { F.familie = sel.value; tegnNytt(); });
    ls.append(sel);
    skjema.append(ls);

    const li = el('div', 'ekte-rad');
    li.append(el('span', 'ekte-etikett', 'Hvor ofte den ser etter kjøp (lyslengde)'));
    const seg = el('div', 'segment');
    seg.setAttribute('role', 'group');
    seg.setAttribute('aria-label', 'Lyslengde');
    D.segment(seg, IV.filter(([v]) => valgt.iv.includes(v)), F.iv, v => { F.iv = v; tegnNytt(); });
    li.append(seg);
    skjema.append(li);

    const lv = el('div', 'ekte-rad');
    lv.append(el('span', 'ekte-etikett', 'Handles mot'));
    const segV = el('div', 'segment');
    segV.setAttribute('role', 'group');
    segV.setAttribute('aria-label', 'Valutaen myntene kjøpes og selges mot');
    D.segment(segV, VAL.map(v => [v, v]), valuta, v => { F.valuta = v; F.belop = ''; tegnNytt(); });
    lv.append(segV);
    lv.append(el('span', 'under', S.koblet
      ? `Du har ${VAL.map(v => `${tall2(fri(v) || 0)} ${v}`).join(' og ')} som ikke er satt av.${stengt(valuta) ? ` Binance lar ikke kontoen handle mot ${valuta}.` : ''}`
      : 'Kunder i EØS (også Norge) får ikke handle mot USDT hos Binance, og må bruke USDC.'));
    skjema.append(lv);

    const lm = el('div', 'ekte-rad');
    lm.append(el('span', 'ekte-etikett', 'Mynter'));
    const mb = el('div', 'ekte-mynter');
    for (const x of basiser()) {
      const l = el('label', 'kryss'), i = el('input');
      i.type = 'checkbox'; i.checked = F.mynter.includes(x); i.disabled = !finnes(x); i.value = x;
      i.addEventListener('change', () => { F.mynter = basiser().filter(y => (y === x ? i.checked : F.mynter.includes(y))); skjemaInfo(); });
      l.append(i, document.createTextNode(' ' + x));
      l.title = finnes(x) ? (D.NAVN[x] || x) : `${x} kan ikke handles mot ${valuta} hos Binance`;
      if (!finnes(x)) l.classList.add('av');
      mb.append(l);
    }
    lm.append(mb);
    const mangler = basiser().filter(x => !finnes(x));
    if (mangler.length) lm.append(el('span', 'under', `${mangler.join(', ')} kan ikke handles mot ${valuta} hos Binance.`));
    skjema.append(lm);

    const lb = el('label', null, `Beløp i ${valuta} som oppsettet får bruke`);
    const br = el('span', 'ekte-belop'), inn = el('input');
    inn.type = 'number'; inn.min = '0'; inn.step = '0.01'; inn.inputMode = 'decimal'; inn.value = F.belop; inn.id = 'ekte-belop';
    inn.addEventListener('input', () => { F.belop = inn.value; skjemaInfo(); });
    br.append(inn);
    // Andel av det som er ledig på kontoen og ikke satt av til andre oppsett.
    for (const [navn, andel] of [['25 %', 0.25], ['50 %', 0.5], ['Alt som er ledig', 1]]) {
      br.append(knapp(navn, 'liten', () => { const f = fri(valuta); if (f != null) { F.belop = String(Math.floor(f * andel * 100) / 100); inn.value = F.belop; skjemaInfo(); } }));
    }
    lb.append(br);
    skjema.append(lb);

    skjema.append(Object.assign(el('div', 'ekte-info'), { id: 'ekte-nytt-info' }));
    const lag = el('button', 'knapp hoved', 'Lag oppsettet');
    lag.type = 'submit'; lag.id = 'ekte-lag';
    const rad = el('div', 'knapperad');
    rad.append(lag);
    skjema.append(rad);
    skjema.addEventListener('submit', e => {
      e.preventDefault();
      const valgNaa = { bors: 'binance', strategi: skjemaId(), mynter: F.mynter.map(par), valuta, belop: r2(+String(F.belop).replace(',', '.')) };
      let laget = false;
      // Etterpå: opp til «Dette kjører nå», der det nye oppsettet står og motoren startes.
      const ferdig = () => { if (laget && paaFanen()) $('#ekte-motor').scrollIntoView({ behavior: roligRull(), block: 'start' }); };
      endre(async () => {
        if (F.bors !== 'binance') throw new Error('Bare Binance kan kobles til fra denne siden.');
        if (!S.koblet) throw new Error('Koble til Binance først.');
        if (!S.cfg && !(await hentCfg())) throw new Error(S.cfgFeil);
        await hentKonto();
        const v = E.vurderOppsett(S.T, S.cfg, valgNaa, vurderInfo(valuta));
        if (v.feil.length) throw new Error(v.feil.join(' '));
        const o = E.nyttOppsett(S.T, S.cfg, valgNaa, S.bors.naa());
        si('info', `Nytt oppsett: ${D.stratNavn(o.strategi)} med ${o.mynter.map(b).join(', ')} og ${tall2(o.belop)} ${o.valuta}.${S.motor ? ' Det er med fra neste runde.' : ' Start motoren for å begynne.'}`, o);
        F.belop = '';
        F.aapent = false;
        laget = true;
      }).then(ferdig);
    });
    k.append(skjema);
    skjemaInfo();
  }
  const histNokkel = (id, bors, mynter) => `${id}|${bors && bors !== 'binance' ? bors : ''}|${(mynter || []).join()}`;
  // Tallene fra historikken for strategien og myntene som er valgt (hentes én gang per valg). undefined = ikke spurt
  // ennå, null = hentes, false = finnes ikke.
  function histFor(id, bors) {
    const F = S.skjema, n = histNokkel(id, bors, F.mynter);
    if (F.hist[n] === undefined && D.histTall && F.mynter.length) {
      F.hist[n] = null;
      D.histTall(id, bors, F.mynter.map(x => x + 'USDT')).then(t => { F.hist[n] = t || false; skjemaInfo(); }, () => { F.hist[n] = false; skjemaInfo(); });
    }
    return F.hist[n];
  }

  function skjemaInfo() {
    const boks = $('#ekte-nytt-info');
    if (!boks) return;
    const F = S.skjema, id = skjemaId(), belop = r2(+String(F.belop).replace(',', '.')), valuta = valutaNaa();
    boks.textContent = '';
    const st = M.lagStrategi(id);
    boks.append(el('p', null, `${st.navn} på ${D.IV_NAVN[F.iv]}: motoren vurderer kjøp og salg hver gang et lys på ${D.IV_NAVN[F.iv]} er lukket.`));
    const v = belop > 0 && F.mynter.length && S.cfg ? E.vurderOppsett(S.T, S.cfg, { strategi: id, mynter: F.mynter.map(x => x + valuta), valuta, belop }, vurderInfo(valuta)) : null;
    if (v && v.anslag) {
      const a = v.anslag, n = F.mynter.length;
      boks.append(el('p', null, a.likDel
        ? `Hvert kjøp blir omtrent ${D.usd(a.hoyst)}: oppsettet deles likt på ${n === 1 ? 'den ene mynten' : `de ${n} myntene`}.`
        : `Hvert kjøp blir omtrent ${D.nf(0).format(a.fra)}–${D.nf(0).format(a.til)} USD og høyst ${D.usd(a.hoyst)}: strategien risikerer ${D.nf(1).format(a.risiko * 100)} % av oppsettet per handel, og kjøper mindre når stoppen ligger langt unna. Den eier høyst ${a.plasser} mynter samtidig.`));
    }
    for (const t of (v ? v.feil : [])) boks.append(el('p', 'ekte-feil', t));
    for (const t of (v ? v.advarsler : [])) boks.append(el('p', 'ekte-obs', t));
    if (!F.mynter.length) boks.append(el('p', 'ekte-feil', 'Velg minst én mynt.'));
    const andre = F.bors !== 'binance', BORS = M.BORSER || {};
    const h0 = histFor(id, 'binance'), h = andre ? histFor(id, F.bors) : h0;
    const navn = a => liste(a.map(x => x.replace(/USDT$/, '')));
    const linje = x => `siste 2 år (fra ${D.dato(x['2aar'].fra)}) ${D.pst(x['2aar'].avkastning, 1)}, siste 4 år (fra ${D.dato(x['4aar'].fra)}) ${D.pst(x['4aar'].avkastning, 1)}, største fall de siste 4 årene ${D.nf(1).format(x['4aar'].maksNedgang * 100)} %`;
    const aarene = x => x.aar.map(y => `${y.aar}${y.hittil ? ' hittil' : ''} ${D.pst(y.avkastning, 1)}`).join(', ');
    const hva = x => (x.slag === 'alle' ? `alle ${x.mynter.length} myntene i én konto` : x.slag === 'felles' ? `${navn(x.mynter)} i én konto`
      : `${navn(x.mynter)}, med pengene delt likt og hver mynt handlet for seg`);
    if (h && h['4aar'] && h['2aar']) {
      const t2 = h['2aar'], t4 = h['4aar'];
      boks.append(el('p', 'under', `I historikken (${hva(h)}, 1 000 USD, etter gebyrer${andre ? ` hos ${BORS[F.bors].navn}` : ''}, til ${D.dato(h.til)}): ${linje(h)}.${h.aar.length ? ` Kalenderårene: ${aarene(h)}.` : ''} ` +
        `Kjøp og hold: ${D.pst(t2.refAvkastning, 1)} og ${D.pst(t4.refAvkastning, 1)}. Tallene er etterpåklokskap og ingen garanti.` +
        `${h.slag === 'delt' ? ' Oppsettet ditt får én felles konto for myntene, så dette er det nærmeste historikken har regnet ut.' : ''}${valuta === 'USDC' && !andre ? ' De er regnet på kursene mot USDT, som følger kursene mot USDC tett.' : ''}`));
      if (andre && h0 && h0['4aar'] && h0['2aar']) boks.append(el('p', 'under', `Til sammenligning med Binance sine gebyrer (${D.nf(2).format(BORS.binance.taker * 100)} % per handel): ${linje(h0)}. Kursene er de samme i begge utregningene (fra Binance), så forskjellen er bare gebyret.`));
      if (t4.avkastning < 0 || t2.avkastning < 0) {
        // Periodene sies med datoer: «siste 2 år» er ikke det samme som de to siste kalenderårene, og noen dager fra
        // eller til på starten kan snu fortegnet.
        const minus = [t2.avkastning < 0 ? `de siste 2 årene (${D.dato(t2.fra)}–${D.dato(h.til)}: ${D.pst(t2.avkastning, 1)})` : null, t4.avkastning < 0 ? `de siste 4 årene (${D.dato(t4.fra)}–${D.dato(h.til)}: ${D.pst(t4.avkastning, 1)})` : null].filter(Boolean);
        boks.append(el('p', 'ekte-obs', `I historikken er strategien i minus ${minus.join(' og ')}${andre ? ` med ${BORS[F.bors].navn} sine gebyrer` : ''}.${h.aar.length ? ` Kalenderårene: ${aarene(h)}.` : ''} Resultatet avhenger mye av hvilken dag man starter.`));
      }
    } else if (andre && h === false) {
      boks.append(el('p', 'under', `Tallene med ${BORS[F.bors].navn} sine gebyrer er ikke regnet ut ennå (det skjer i neste nattlige kjøring).`));
    }
    if (!S.koblet) boks.append(el('p', 'under', 'Koble til Binance for å lage oppsettet.'));
    const lag = $('#ekte-lag');
    if (lag) lag.disabled = andre || !S.koblet || !(belop > 0) || !F.mynter.length || !!(v && v.feil.length);
  }

  // ----- Graf, handler og logg -----

  function tegnGraf() {
    if (!window.GRAF) return;
    if (!S.graf) S.graf = window.GRAF.lag($('#graf-ekte'), { hoyde: 240, navn: 'Verdien av oppsettene over tid', yFormat: v => D.nf(2).format(v), tom: 'Ingen oppsett ennå' });
    const O = S.T.oppsett, tider = [...new Set(O.flatMap(o => (o.kurve || []).map(p => p[0]).concat((o.innskudd || []).map(p => p[0]))))].sort((a, c) => a - c);
    // Verdien av et oppsett på et tidspunkt: siste kjente punkt (0 før det ble laget). Satt inn: summen av innskuddene til da.
    const verdi = [], inn = [];
    for (const t of tider) {
      let v = 0, i = 0;
      for (const o of O) {
        let sist = null;
        for (const p of o.kurve || []) { if (p[0] <= t) sist = p[1]; else break; }
        if (sist != null) v += sist;
        for (const p of o.innskudd || []) if (p[0] <= t) i += p[1];
      }
      verdi.push([t, r2(v)]);
      inn.push([t, r2(i)]);
    }
    S.graf.sett({
      serier: [
        { navn: 'Verdi', type: 'linje', farge: '--graf-linje', data: verdi, flate: true, endeTekst: v => D.nf(2).format(v) },
        { navn: 'Satt inn', type: 'linje', farge: '--graf-ref', data: inn, endeTekst: v => D.nf(2).format(v) }
      ],
      referanser: []
    });
  }

  function alleHandler() {
    const ut = [];
    for (const o of S.T.oppsett) for (const h of o.konto.handler) ut.push(Object.assign({}, h, { s: o.strategi }));
    for (const h of S.T.arkiv || []) ut.push(h);
    return ut.sort((a, c) => c.tid - a.tid);
  }
  function tegnHandler() {
    const alle = alleHandler(), salg = alle.filter(h => h.side === 'selg');
    $('#ekte-handler-under').textContent = alle.length
      ? `${alle.length} ordre, ${salg.length} avsluttede handler med samlet resultat ${D.usdF(salg.reduce((s, h) => s + (h.resultat || 0), 0))} etter gebyrer. Nyeste først.`
      : 'Ingen handler ennå.';
    D.tabell($('#tab-ekte-handler'), [
      { navn: 'Tid', verdi: h => D.tid(h.tid) },
      { navn: 'Oppsett', verdi: h => D.stratNavn(h.s) },
      { navn: 'Mynt', verdi: h => b(h.symbol) },
      { navn: 'Handel', verdi: h => (h.side === 'kjop' ? '▲ Kjøp' : '▼ Salg'), klasse: h => (h.side === 'kjop' ? 'kjop' : 'selg') },
      { navn: 'Pris', tall: true, verdi: h => D.pris(h.pris) },
      { navn: 'Antall', tall: true, verdi: h => D.antall(h.antall) },
      { navn: 'Beløp', tall: true, verdi: h => D.usd(h.verdi) },
      { navn: 'Gebyr', tall: true, verdi: h => D.usd(h.gebyr) },
      { navn: 'Resultat', tall: true, verdi: h => (h.resultat != null ? `${D.usdF(h.resultat)} (${D.pst(h.resultatPst, 1)})` : ''), klasse: h => (h.resultat != null ? D.kl(h.resultat) : '') },
      { navn: 'Grunn', verdi: h => h.grunn || '' }
    ], alle.slice(0, S.visHandler), 'Ingen handler ennå.');
    const mer = $('#ekte-handler-mer');
    mer.textContent = '';
    if (alle.length > S.visHandler) mer.append(knapp(`Vis flere (${alle.length - S.visHandler} til)`, 'liten', () => { S.visHandler += 100; tegnHandler(); }));
    $('#ekte-csv').disabled = !alle.length;
  }

  const IKON = { kjop: '▲', selg: '▼', feil: '✕', advarsel: '!', info: '·' };
  function tegnLogg() {
    const ul = $('#ekte-logg'), L = S.T.logg || [];
    ul.textContent = '';
    if (!L.length) ul.append(el('li', 'tom', 'Ingenting ennå.'));
    const navn = id => { const o = S.T.oppsett.find(x => x.id === id); return o ? D.stratNavn(o.strategi) : null; };
    for (const l of L.slice(0, S.visLogg)) {
      const li = el('li', l.type === 'feil' ? 'feil' : l.type === 'advarsel' ? 'advarsel' : null);
      const t = el('time', null, D.tid(l.tid));
      t.dateTime = new Date(l.tid).toISOString();
      const tekst = el('span');
      tekst.append(el('span', 'ikon', IKON[l.type] || '·'));
      const hvem = [navn(l.o), l.sym ? b(l.sym) : null].filter(Boolean).join(' · ');
      if (hvem) tekst.append(el('b', null, hvem + ': '));
      tekst.append(document.createTextNode(l.tekst));
      li.append(t, tekst);
      ul.append(li);
    }
    const mer = $('#ekte-logg-mer');
    mer.textContent = '';
    if (L.length > S.visLogg) mer.append(knapp(`Vis flere (${L.length - S.visLogg} til)`, 'liten', () => { S.visLogg += 100; tegnLogg(); }));
  }

  function tegnKopi() {
    const k = $('#ekte-kopi');
    if (k.childElementCount) return;
    const fil = el('input');
    fil.type = 'file'; fil.accept = 'application/json,.json'; fil.hidden = true;
    k.append(knapp('Last ned sikkerhetskopi', 'liten', () => {
      // Oppsettene, handlene og loggen. Nøklene er aldri med.
      const a = el('a');
      a.href = URL.createObjectURL(new Blob([JSON.stringify(S.T)], { type: 'application/json' }));
      a.download = `ekte-handel-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    }), knapp('Hent inn sikkerhetskopi', 'liten', () => fil.click()), fil);
    k.append(el('p', 'under', 'Sikkerhetskopien inneholder oppsettene, handlene og loggen, aldri nøklene. Bruk den hvis du bytter nettleser eller enhet: uten den vet ikke den nye nettleseren hva oppsettene eier.'));
    fil.addEventListener('change', async () => {
      const f = fil.files && fil.files[0];
      fil.value = '';
      if (!f) return;
      let t;
      try { t = JSON.parse(await f.text()); } catch (e) { t = null; }
      if (!t || t.versjon !== E.VERSJON || !Array.isArray(t.oppsett)) { S.handlingFeil = 'Filen er ikke en sikkerhetskopi fra denne siden.'; tegnTopp(); return; }
      if (!(await spor({ tittel: 'Hente inn sikkerhetskopien?', tekst: [`Den erstatter alt som står her nå (${S.T.oppsett.length} oppsett) med de ${t.oppsett.length} oppsettene i filen. Motoren stoppes.`], ok: 'Hent inn', fare: true }))) return;
      stoppMotor('Motoren stoppet fordi en sikkerhetskopi ble hentet inn.');
      endre(async () => { t.motor = false; t.logg = t.logg || []; t.arkiv = t.arkiv || []; S.T = t; varselHoppOver(); si('info', 'Hentet inn en sikkerhetskopi.'); if (S.koblet) { await E.merkForeldet(S.T, S.bors); await hentKonto(); } });
    });
  }

  // ---------- E-post om handler ----------
  // Siden kan ikke sende e-post selv. Handlene sendes derfor til handelsvarsel.php på webhotellet, som sender e-posten
  // til adressen som er bekreftet fra innboksen. Dit sendes bare handlene og nøkkelen til varselet (laget her, og
  // lagret i denne nettleseren): aldri nøklene til Binance. Motoren venter aldri på e-posten, og en e-post som ikke
  // går, stopper ingen handel. Varselet er ikke med i sikkerhetskopien.

  function varselAdr() {
    if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) {
      try { const a = localStorage.getItem(TEST_VARSEL); if (a) return a; } catch (e) { /* vanlig adresse */ }
    }
    return VARSEL_ADR;
  }
  function lesVarsel() {
    try {
      const v = JSON.parse(localStorage.getItem(VARSEL));
      S.varsel = v && /^[a-f0-9]{64}$/.test(v.nokkel) && typeof v.epost === 'string' ? Object.assign({ bekreftet: false, fra: 0, sendt: {}, sist: null }, v) : null;
    } catch (e) { S.varsel = null; }
  }
  function lagreVarsel() {
    try { if (S.varsel) localStorage.setItem(VARSEL, JSON.stringify(S.varsel)); else localStorage.removeItem(VARSEL); } catch (e) { /* huskes til siden lukkes */ }
  }
  async function varselKall(felt) {
    const svar = await fetch(varselAdr(), { method: 'POST', body: new URLSearchParams(felt), credentials: 'omit', cache: 'no-store', referrerPolicy: 'no-referrer' });
    let j = null;
    try { j = await svar.json(); } catch (e) { /* ikke JSON */ }
    if (!j || typeof j !== 'object') throw new Error(`E-posttjenesten svarte ikke som ventet (HTTP ${svar.status}).`);
    j.status = svar.status;
    return j;
  }
  const varselFeil = e => (e instanceof TypeError ? 'Fikk ikke kontakt med e-posttjenesten.' : (e && e.message) || String(e));
  const handelNokkel = h => `${h.tid}|${h.symbol}|${h.side}|${h.antall}|${h.pris}`;

  async function varselPaa(epost) {
    const U = S.varselUi;
    U.feil = U.melding = null; U.jobber = true; tegnVarsel();
    try {
      const nokkel = (S.varsel && S.varsel.nokkel) || [...crypto.getRandomValues(new Uint8Array(32))].map(x => x.toString(16).padStart(2, '0')).join('');
      const j = await varselKall({ gjor: 'meld', nokkel, epost });
      if (!j.ok) throw new Error(j.feil || 'Klarte ikke å slå på e-post.');
      // Bare handler som gjøres fra nå av, sendes.
      S.varsel = { nokkel, epost, bekreftet: !!j.bekreftet, fra: S.bors ? S.bors.naa() : Date.now(), sendt: {}, sist: null };
      lagreVarsel();
      if (!j.bekreftet) varselVent();
    } catch (e) { U.feil = varselFeil(e); }
    U.jobber = false; tegnVarsel();
  }
  // Er adressen bekreftet (med knappen på siden lenken i e-posten går til)?
  async function varselSjekk(stille) {
    const V = S.varsel, U = S.varselUi;
    if (!V) return;
    try {
      const j = await varselKall({ gjor: 'status', nokkel: V.nokkel });
      if (S.varsel !== V) return;
      if (j.ukjent) { S.varsel = null; U.melding = 'E-postvarselet finnes ikke lenger (det er stoppet med lenken i en e-post, eller aldri bekreftet). Slå det på igjen her hvis du vil ha det.'; }
      else if (j.ok) { V.bekreftet = !!j.bekreftet; if (!stille && !V.bekreftet) U.feil = 'Adressen er ikke bekreftet ennå. Åpne e-posten og trykk «Bekreft» på siden lenken går til.'; else U.feil = null; }
      else if (!stille) U.feil = j.feil || 'Fikk ikke sjekket.';
      lagreVarsel();
      if (S.varsel && S.varsel.bekreftet) { varselVent(false); varsleHandler(); }
    } catch (e) { if (!stille) U.feil = varselFeil(e); }
    if (paaFanen()) tegnVarsel();
  }
  // Mens vi venter på bekreftelsen: spør hvert tiende sekund i inntil 20 minutter (og når fanen hentes fram igjen).
  function varselVent(paa) {
    const U = S.varselUi;
    if (U.sjekk) { clearInterval(U.sjekk); U.sjekk = null; }
    if (paa === false) return;
    const slutt = Date.now() + 20 * 60000;
    U.sjekk = setInterval(() => {
      if (!S.varsel || S.varsel.bekreftet || Date.now() > slutt) return varselVent(false);
      if (!document.hidden) varselSjekk(true);
    }, 10000);
  }
  async function varselAv() {
    const V = S.varsel, U = S.varselUi;
    if (!V) return;
    varselVent(false);
    S.varsel = null; U.feil = null; U.melding = 'E-post om handler er slått av.';
    lagreVarsel(); tegnVarsel();
    try { await varselKall({ gjor: 'stopp', nokkel: V.nokkel }); } catch (e) { U.melding = 'E-post om handler er slått av her. Adressen ble ikke slettet på webhotellet (fikk ikke kontakt): bruk «Stopp varslene» i en av e-postene.'; tegnVarsel(); }
  }
  async function varselProve() {
    const V = S.varsel, U = S.varselUi;
    if (!V) return;
    U.feil = U.melding = null; U.jobber = true; tegnVarsel();
    try {
      const j = await varselKall({ gjor: 'prove', nokkel: V.nokkel });
      if (j.ok) U.melding = `Prøve sendt til ${V.epost}. Kommer den ikke i løpet av et par minutter, se i søppelposten.`;
      else if (j.ukjent || j.bekreftet === false) { U.jobber = false; return varselSjekk(false); }
      else U.feil = j.feil || 'Klarte ikke å sende prøven.';
    } catch (e) { U.feil = varselFeil(e); }
    U.jobber = false; tegnVarsel();
  }
  // Handlene som står her nå, skal det ikke sendes e-post om (brukes når en sikkerhetskopi hentes inn).
  function varselHoppOver() {
    const V = S.varsel;
    if (!V) return;
    for (const h of alleHandler()) if (h.tid > V.fra) V.fra = h.tid;
    V.sendt = {};
    lagreVarsel();
  }
  // Holder listen over sendte handler kort: de eldste glemmes, og «fra» flyttes fram så de aldri vurderes igjen.
  function ryddSendt(V) {
    const n = Object.entries(V.sendt);
    if (n.length <= 600) return;
    n.sort((a, c) => a[1] - c[1]);
    V.fra = Math.max(V.fra, n[n.length - 301][1]);
    V.sendt = Object.fromEntries(n.slice(n.length - 300).filter(([, t]) => t > V.fra));
  }
  // Sender e-post om handlene som er gjort siden sist. Kalles etter hver runde og hver handling, og venter ikke på noe.
  async function varsleHandler() {
    const V = S.varsel, U = S.varselUi;
    if (!V || !V.bekreftet || U.sender || (U.ventTil && Date.now() < U.ventTil)) return;
    const nye = alleHandler().filter(h => h.tid > V.fra && !V.sendt[handelNokkel(h)]).sort((a, c) => a.tid - c.tid).slice(0, 20);
    if (!nye.length) return;
    U.sender = true;
    let ok = false;
    try {
      const O = S.T.oppsett;
      const j = await varselKall({
        gjor: 'send', nokkel: V.nokkel,
        handler: JSON.stringify(nye.map(h => ({
          id: handelNokkel(h), tid: h.tid, side: h.side, mynt: b(h.symbol), valuta: VAL.find(v => h.symbol.endsWith(v)) || 'USDT',
          antall: h.antall, pris: h.pris, verdi: h.verdi, gebyr: h.gebyr, resultat: h.resultat, pst: h.resultatPst, stopp: h.stopp, mal: h.mal,
          strategi: D.stratNavn(h.s), grunn: h.grunn || ''
        }))),
        sum: JSON.stringify({ verdi: r2(O.reduce((s, o) => s + (o.verdi || 0), 0)), inn: r2(O.reduce((s, o) => s + o.konto.startkapital, 0)) })
      });
      if (S.varsel !== V) { U.sender = false; return; }   // slått av mens e-posten ble sendt
      if (j.ok) {
        for (const h of nye) V.sendt[handelNokkel(h)] = h.tid;
        ryddSendt(V);
        if (j.sendt) V.sist = { tid: Date.now(), ok: true, antall: j.sendt };
        U.forsok = 0; U.ventTil = 0; ok = true;
      } else if (j.ukjent) {
        S.varsel = null;
        U.melding = 'E-postvarselet er stoppet med lenken i en e-post. Slå det på igjen her hvis du vil ha det.';
      } else if (j.bekreftet === false) V.bekreftet = false;
      else throw new Error(j.feil || `HTTP ${j.status}`);
    } catch (e) {
      // Prøver igjen om 1, 2, 4 … høyst 30 minutter. Handlene står i tabellen uansett.
      U.forsok += 1;
      U.ventTil = Date.now() + Math.min(30, 2 ** (U.forsok - 1)) * 60000;
      if (S.varsel === V) V.sist = { tid: Date.now(), ok: false, feil: varselFeil(e) };
    }
    U.sender = false;
    lagreVarsel();
    if (paaFanen()) tegnVarsel();
    if (ok) varsleHandler();   // flere enn det som fikk plass i én e-post
  }

  function tegnVarsel() {
    const k = $('#ekte-epost');
    if (!k) return;
    const V = S.varsel, U = S.varselUi;
    k.textContent = '';
    const h = el('h2');
    h.append(el('span', 'ekte-prikk' + (V && V.bekreftet ? ' paa' : '')), document.createTextNode(V && V.bekreftet ? ' E-post når det handles: på' : ' E-post når det handles'));
    k.append(h);
    const meld = (tekst, feil) => { const m = el('div', 'melding' + (feil ? ' feil' : ''), tekst); m.setAttribute('role', feil ? 'alert' : 'status'); k.append(m); };
    if (U.melding) meld(U.melding, false);
    if (U.feil) meld(U.feil, true);
    const rad = el('div', 'knapperad');
    const kn = (tekst, klasse, f) => { const x = knapp(tekst, klasse, f); x.disabled = U.jobber; rad.append(x); return x; };
    if (!V) {
      k.append(el('p', 'under', 'Få en e-post hver gang et oppsett kjøper eller selger, med mynt, kurs, beløp og resultat.'));
      const skjema = el('form', 'ekte-skjema');
      const l = el('label', null, 'E-postadresse'), inn = el('input');
      inn.type = 'email'; inn.required = true; inn.autocomplete = 'email'; inn.maxLength = 190; inn.id = 'ekte-epost-adr';
      l.append(inn);
      const send = el('button', 'knapp hoved', U.jobber ? 'Sender …' : 'Slå på e-post');
      send.type = 'submit'; send.disabled = U.jobber;
      rad.append(send);
      skjema.append(l, rad);
      skjema.addEventListener('submit', e => { e.preventDefault(); const a = inn.value.trim(); if (a) varselPaa(a); });
      k.append(skjema);
      k.append(el('p', 'under', 'Du får først en e-post med en lenke for å bekrefte adressen. Adressen lagres i denne nettleseren og på skuff.no sitt webhotell, som sender e-postene. Dit sendes bare handlene, aldri nøklene til Binance.'));
      return;
    }
    if (!V.bekreftet) {
      k.append(el('p', null, `Vi har sendt en e-post til ${V.epost}. Åpne den, følg lenken og trykk «Bekreft». Da slår varselet seg på her av seg selv.`));
      k.append(el('p', 'under', 'Ser du den ikke etter et par minutter, sjekk søppelposten. Avsenderen er «Trading på skuff.no».'));
      kn('Jeg har bekreftet', 'hoved', () => varselSjekk(false));
      kn('Send e-posten på nytt', null, () => varselPaa(V.epost));
      kn('Avbryt', null, varselAv);
      k.append(rad);
      return;
    }
    k.append(el('p', null, `E-post sendes til ${V.epost} hver gang et oppsett kjøper eller selger.`));
    const sist = V.sist;
    if (sist) k.append(el('p', sist.ok ? 'under' : 'ekte-obs', sist.ok
      ? `Siste e-post sendt ${D.tid(sist.tid)} (${sist.antall} ${sist.antall === 1 ? 'handel' : 'handler'}).`
      : `Siste forsøk (${D.tid(sist.tid)}) gikk ikke: ${sist.feil} Siden prøver igjen av seg selv, og handelen står i tabellen under uansett.`));
    k.append(el('p', 'under', 'E-posten sendes av denne siden mens den er åpen. Slår en stopp inn hos Binance mens siden er lukket, kommer e-posten neste gang du åpner siden. I prøvemodus handles det ikke, og da sendes det ingenting.'));
    kn('Send en prøve', null, varselProve);
    kn('Slå av', null, varselAv);
    k.append(rad);
  }

  // Nedtellingen til neste runde, og en frisk saldo hvert minutt mens fanen vises og motoren står.
  function tikk() {
    if (S.varselUi.ventTil && Date.now() > S.varselUi.ventTil && !S.varselUi.sender) varsleHandler();
    const n = $('#ekte-nedtelling');
    if (n) n.textContent = S.kjorer ? 'kjører nå …' : S.neste ? `neste runde om ${Math.max(0, Math.round((S.neste - Date.now()) / 1000))} s` : '';
    if (S.koblet && !S.motor && !S.kobler && paaFanen() && !document.hidden && Date.now() - S.sistKonto > RUNDE_MS) {
      S.sistKonto = Date.now();
      ko(hentKonto).then(() => { if (paaFanen()) { tegnTopp(); tegnKobling(); tegnMotor(); tegnOppsett(); skjemaInfo(); } }, e => { S.rundeFeil = E.forklar(e); tegnTopp(); });
    }
  }

  async function kobleMedLagret() {
    const v = await nokkelLes();
    S.husket = !!v;
    if (v) await kobleTil(v.nokkel, v.signNokkel, false);
    else tegnAlt();
  }

  function start() {
    D = window.DASH;
    if (!D || !D.krypto) return;
    S.T = les();
    lesValg();
    lesVarsel();
    adresser();
    for (const o of S.T.oppsett) if (o.verdi == null) o.verdi = o.konto.startkapital;
    setInterval(tikk, 1000);
    $('#ekte-csv').addEventListener('click', () => D.lastNedCsv(alleHandler(), 'ekte-handler.csv'));
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) return;
      if (S.varsel && !S.varsel.bekreftet) varselSjekk(true);   // tilbake fra e-postprogrammet
      if (S.motor && S.valg.vaaken) holdVaaken(true);
      // Nettleseren kan ha satt tidtakeren på vent mens fanen var skjult: kjør en runde med en gang.
      if (S.motor && !S.kjorer && S.neste && Date.now() > S.neste + 2000) planlegg(0);
    });
    window.addEventListener('storage', e => {
      if (e.key === VARSEL) { lesVarsel(); if (paaFanen()) tegnVarsel(); return; }
      if (e.key !== LAGER || S.motor) return;
      S.T = les();
      oppdaterVerdier();
      tegnAlt();
    });
    window.addEventListener('beforeunload', e => { if (S.motor && !S.valg.prove) { e.preventDefault(); e.returnValue = ''; } });
    window.addEventListener('pagehide', () => { slippLaas(); });
    // Hentes siden fram igjen fra nettleserens «tilbake»-lager, er låsen sluppet og tilstanden kan være gammel: last på nytt.
    window.addEventListener('pageshow', e => { if (e.persisted) location.reload(); });
    // Innstillingene først, så nøkler som er husket på enheten: koble til med en gang (og start motoren igjen hvis den sto på).
    hentCfg().then(() => kobleMedLagret());
    // E-post om handler: er adressen fortsatt bekreftet, og ble noe ikke sendt sist siden var åpen?
    if (S.varsel) varselSjekk(true).then(() => { if (S.varsel && !S.varsel.bekreftet) varselVent(); });
  }

  window.EKTE_UI = {
    vis() { if (!D) return; S.handlingFeil = null; tegnAlt(); },
    tilstand: () => S,
    rundeNaa: () => kjorRunde()
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else setTimeout(start, 0);
})();
