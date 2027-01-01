// Tegningene ligger i IndexedDB på enheten. Hvert lag lagres som en PNG for seg, så bare det som er endret, skrives på nytt.
// PNG-ene lagres som ArrayBuffer og ikke Blob: eldre utgaver av Safari har mistet Blob-er i IndexedDB.
// Er noen logget inn, lagrer synk.js alt på kontoen også. Hver tegning har en eier («eier», kontoens nummer), og to kontoers tegninger blandes aldri.
// «bare» på en tegning betyr at bare navnet og miniatyren er her: resten ligger på kontoen (tallet er utgaven) og hentes når den åpnes (klar()).
const LAGER = (() => {
  let apning = null;
  const NAVN = "skuff-tegnebrettet";
  const minne = { meta: new Map(), lag: new Map(), logg: new Map() }; // reserve når databasen er stengt (privat vindu)
  let bareMinne = false;

  function db() {
    if (apning) return apning;
    apning = new Promise((ja, nei) => {
      if (!window.indexedDB) { nei(new Error("ingen indexedDB")); return; }
      const r = indexedDB.open(NAVN, 1);
      r.onupgradeneeded = () => { const d = r.result; d.createObjectStore("meta", { keyPath: "id" }); d.createObjectStore("lag"); d.createObjectStore("logg"); };
      r.onsuccess = () => {
        const d = r.result;
        d.onversionchange = () => { d.close(); apning = null; };
        d.onclose = () => { apning = null; };   // iOS kan lukke databasen når siden har ligget i bakgrunnen
        ja(d);
      };
      r.onerror = () => nei(r.error); r.onblocked = () => nei(new Error("blokkert"));
    }).catch(e => { apning = null; bareMinne = true; throw e; });
    return apning;
  }
  // Kjører noe i en transaksjon, og prøver én gang til hvis databasen var lukket
  async function kjor(butikker, modus, gjor, igjen = true) {
    let d;
    try { d = await db(); } catch (e) { const svar = gjor(minneBro()); return typeof svar === "function" ? svar() : svar; }
    try {
      return await new Promise((ja, nei) => {
        const t = d.transaction(butikker, modus); let svar;
        t.oncomplete = () => ja(svar instanceof IDBRequest ? svar.result : typeof svar === "function" ? svar() : undefined);
        t.onerror = () => nei(t.error); t.onabort = () => nei(t.error || new Error("avbrutt"));
        svar = gjor(n => t.objectStore(n));
      });
    } catch (e) {
      if (igjen && e && (e.name === "InvalidStateError" || e.name === "UnknownError")) { try { d.close(); } catch (x) {} apning = null; return kjor(butikker, modus, gjor, false); }
      throw e;
    }
  }
  const iOmraade = (k, r) => k.startsWith(r.fra) && k < r.til;
  function minneBro() {
    return n => ({
      put: (v, k) => { minne[n].set(k === undefined ? v.id : k, v); }, get: k => minne[n].get(k), getAll: r => [...minne[n].entries()].filter(([k]) => !r || iOmraade(k, r)).sort((a, b) => a[0] < b[0] ? -1 : 1).map(e => e[1]),
      delete: k => { if (k && k.fra) { for (const x of [...minne[n].keys()]) if (iOmraade(x, k)) minne[n].delete(x); } else minne[n].delete(k); }
    });
  }
  const omraade = (id, fra = "") => bareMinne ? { fra: id + "/", til: id + "/\uffff" } : IDBKeyRange.bound(id + "/" + fra, id + "/\uffff");
  const nr = i => String(i).padStart(6, "0");

  const ta = (sporring, f) => { if (window.IDBRequest && sporring instanceof IDBRequest) sporring.onsuccess = () => f(sporring.result); else f(sporring); };

  // Hvem tegningene hører til: den som er logget inn, ellers den som var det sist på denne enheten (0 = ingen har vært det)
  const konto = () => window.KONTO ? KONTO.hvem() : les("skuff-konto", {});
  const eier = () => +konto().id || +les("tegnebrett-synk", {}).sist || 0;
  const min = m => !m.eier || m.eier === eier();
  const meld = (hva, id) => { if (typeof TSYNK !== "undefined") TSYNK[hva](id); };

  const pngAv = c => new Promise((ja, nei) => { try { c.toBlob(async b => { if (!b) return nei(new Error("tomt bilde")); try { ja(await b.arrayBuffer()); } catch (e) { nei(e); } }, "image/png"); } catch (e) { nei(e); } });
  const nyId = () => "t" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

  // Lagrer en åpen tegning: bare lagene som er endret, og bare nye steg i loggen
  async function lagre(meta, motor) {
    const skriver = [];
    for (const l of motor.lag) if (l.endret) { l.endret = false; try { skriver.push([l, await pngAv(l.c)]); } catch (e) { l.endret = true; } }
    const fra = Math.min(motor.loggFra, motor.logg.length), nye = motor.logg.slice(fra), tom = motor.loggFra < Infinity;
    motor.loggFra = Infinity;
    Object.assign(meta, { endret: Date.now(), b: motor.b, h: motor.h, papir: motor.papir, aktiv: motor.aktiv, lag: motor.lag.map(l => ({ id: l.id, navn: l.navn, synlig: l.synlig, dekk: l.dekk, laas: l.laas })), steg: motor.logg.length });
    const mini = motor.bilde(480, motor.film ? { bare: 0 } : {}), jpg = await new Promise(j => mini.toBlob(j, "image/jpeg", .82)); mini.width = 0;
    if (jpg) meta.mini = await jpg.arrayBuffer();
    if (!meta.eier) meta.eier = eier();
    const id = meta.id, finnes = new Set(meta.lag.map(l => id + "/" + l.id));
    try {
      await kjor(["meta", "lag", "logg"], "readwrite", b => {
        const L = b("lag"), G = b("logg");
        for (const [l, png] of skriver) if (finnes.has(id + "/" + l.id)) L.put({ png }, id + "/" + l.id);
        if (tom) G.delete(omraade(id, nr(fra)));
        nye.forEach((op, i) => G.put(op, id + "/" + nr(fra + i)));
        b("meta").put(Object.assign({}, meta));
      });
    } catch (e) {
      // Klarte ikke å lagre: merk alt som ulagret igjen, så det prøves på nytt
      for (const [l] of skriver) l.endret = true; motor.loggFra = 0;
      throw e;
    }
    meld("endret", id);
    return meta;
  }
  const lagreMeta = async m => { if (!m.eier) m.eier = eier(); await kjor(["meta"], "readwrite", b => { b("meta").put(Object.assign({}, m)); }); meld("endret", m.id); };
  const hentMeta = id => kjor(["meta"], "readonly", b => b("meta").get(id));
  const metaer = async () => (await kjor(["meta"], "readonly", b => b("meta").getAll()) || []).sort((a, b) => b.endret - a.endret); // også de som hører til andre kontoer
  const alle = async () => (await metaer()).filter(min);
  const hentLag = (id, l) => kjor(["lag"], "readonly", b => b("lag").get(id + "/" + l));
  const hentLogg = id => kjor(["logg"], "readonly", b => b("logg").getAll(omraade(id)));

  function bildeAv(buf, slag = "image/png") {
    return new Promise((ja, nei) => {
      const u = URL.createObjectURL(new Blob([buf], { type: slag })), b = new Image();
      b.onload = () => { ja(b); setTimeout(() => URL.revokeObjectURL(u), 4000); }; b.onerror = () => { URL.revokeObjectURL(u); nei(new Error("bildet kan ikke leses")); };
      b.src = u;
    });
  }
  // Sørger for at hele tegningen er her. Kaster en feil når den må hentes og nettet er borte.
  async function klar(id) {
    const m = await hentMeta(id); if (!m || !m.bare) return m;
    if (typeof TSYNK === "undefined") throw new Error("ligger bare på kontoen");
    await TSYNK.hentHel(id); return hentMeta(id);
  }
  // Fyller en motor med en lagret tegning
  async function hent(id, motorValg = {}) {
    const meta = await klar(id); if (!meta) return null;
    const m = new Motor(Object.assign({ b: meta.b, h: meta.h }, motorValg));
    m.papir = meta.papir || m.papir; m.film = meta.slag === "film";
    for (const l of meta.lag) {
      const nytt = m.nyttLag(l.navn, l.id); if (!nytt) { m.slipp(); throw new Error("ikke plass til alle lagene"); } // ellers ville lagene som mangler, blitt borte neste gang den lagres
      Object.assign(nytt, { synlig: l.synlig, dekk: l.dekk, laas: l.laas, endret: false });
      const p = await hentLag(id, l.id);
      if (p && p.png) { const b = await bildeAv(p.png); nytt.cx.drawImage(b, 0, 0, m.pb, m.ph); nytt.tom = false; }
      m.lag.push(nytt);
    }
    if (!m.lag.length) m.lag.push(m.nyttLag());
    m.aktiv = Math.min(meta.aktiv || 0, m.lag.length - 1);
    m.logg = await hentLogg(id) || []; m.loggFra = Infinity;
    return { meta, motor: m };
  }
  async function slett(id) {
    const meta = await hentMeta(id);
    if (meta && meta.slag === "bok") for (const s of meta.sider) await slett(s.id);
    meld("slettet", id); await fjern(id);
  }
  const fjern = id => kjor(["meta", "lag", "logg"], "readwrite", b => { b("meta").delete(id); b("lag").delete(omraade(id)); b("logg").delete(omraade(id)); }); // bare her, uten å si fra til kontoen
  async function kopier(id, navn, ekstra = {}) {
    const meta = await klar(id); if (!meta) return null;
    const ny = Object.assign({}, meta, { id: nyId(), navn, laget: Date.now(), endret: Date.now() }, ekstra);
    if (meta.slag === "bok") { ny.sider = []; for (const s of meta.sider) { const k = await kopier(s.id, "", { bok: ny.id }); if (k) ny.sider.push({ id: k.id, tekst: s.tekst }); } }
    const lag = [], logg = await hentLogg(id) || [];
    for (const l of meta.lag || []) lag.push([l.id, await hentLag(id, l.id)]);
    await kjor(["meta", "lag", "logg"], "readwrite", b => {
      lag.forEach(([l, p]) => p && b("lag").put(p, ny.id + "/" + l)); logg.forEach((o, i) => b("logg").put(o, ny.id + "/" + nr(i))); b("meta").put(ny);
    });
    meld("endret", ny.id); return ny;
  }
  // Et ferdig bilde av en lagret tegning, uten å åpne den i tegneprogrammet
  async function bilde(meta, maks) {
    const r = await hent(meta.id, { angre: false }); if (!r) return null;
    await klargjorLinjer(r.motor, meta);
    const c = r.motor.bilde(maks); r.motor.slipp();
    return c;
  }
  async function klargjorLinjer(motor, meta) { if (meta.ark && typeof FARGELEGG !== "undefined") motor.strektegning = await FARGELEGG.bilde(meta.ark, motor.pb, motor.ph); }

  // ---------- Sikkerhetskopi: én tegning med alle lag og steg i én fil ----------
  // [lengden på teksten][JSON][alle tabellene etter hverandre]. Tabeller i JSON-en er byttet ut med { $: slag, n: lengde }.
  const TABELL = { ArrayBuffer, Uint8Array, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array, Uint8ClampedArray };
  // Alt om én tegning, lest i samme omgang, så lagene, loggen og resten hører sammen også når noen tegner imens
  const hel = id => kjor(["meta", "lag", "logg"], "readonly", b => {
    const r = { meta: null, lag: [], logg: [] };
    ta(b("meta").get(id), m => { r.meta = m || null; ((m && m.lag) || []).forEach((l, i) => ta(b("lag").get(id + "/" + l.id), p => { r.lag[i] = p ? [l.id, p.png] : null; })); });
    ta(b("logg").getAll(omraade(id)), g => { r.logg = g || []; });
    return () => { r.lag = r.lag.filter(Boolean); return r.meta ? r : null; };
  });
  const rens = m => { const ut = Object.assign({}, m); delete ut.eier; delete ut.bare; return ut; };
  async function pakkUt(id) { const m = await klar(id), r = m && await hel(id); return r && pakk(r); }
  function pakk({ meta, lag, logg }) {
    const biter = [], tekst = JSON.stringify({ meta: rens(meta), lag, logg }, (k, v) => {
      if (!v || typeof v !== "object") return v; const s = v.constructor && v.constructor.name; if (!TABELL[s]) return v;
      const u = s === "ArrayBuffer" ? new Uint8Array(v) : new Uint8Array(v.buffer, v.byteOffset, v.byteLength); biter.push(u); return { $: s, n: u.length };
    });
    const t = new TextEncoder().encode(tekst), ut = new Uint8Array(4 + t.length + biter.reduce((s, b) => s + b.length, 0)); let p = 4 + t.length;
    new DataView(ut.buffer).setUint32(0, t.length, true); ut.set(t, 4); for (const b of biter) { ut.set(b, p); p += b.length; }
    return ut;
  }
  function pakkOpp(u) {
    const n = new DataView(u.buffer, u.byteOffset).getUint32(0, true); let p = 4 + n;
    const les1 = v => { // samme rekkefølge som da filen ble laget
      if (!v || typeof v !== "object") return v;
      if (v.$ && TABELL[v.$]) { const b = u.slice(p, p + v.n).buffer; p += v.n; return v.$ === "ArrayBuffer" ? b : new TABELL[v.$](b); }
      for (const k of Object.keys(v)) v[k] = les1(v[k]); return v;
    };
    const { meta, lag, logg } = les1(JSON.parse(new TextDecoder().decode(u.subarray(4, 4 + n))));
    if (!meta || !/^[a-z0-9]+$/i.test(meta.id)) throw new Error("ugyldig fil");
    if (meta.sider) meta.sider = meta.sider.filter(s => /^[a-z0-9]+$/i.test(s.id));
    return { meta: rens(meta), lag, logg };
  }
  // Bytter ut det som ligger her, i samme omgang. «om» får den gamle og kan si nei. Gir true hvis den ble byttet.
  const leggInn = ({ meta, lag, logg }, om = () => true) => kjor(["meta", "lag", "logg"], "readwrite", b => {
    let ja = false;
    ta(b("meta").get(meta.id), har => {
      ja = !!om(har); if (!ja) return;
      b("lag").delete(omraade(meta.id)); b("logg").delete(omraade(meta.id));
      lag.forEach(([l, png]) => b("lag").put({ png }, meta.id + "/" + l)); logg.forEach((o, i) => b("logg").put(o, meta.id + "/" + nr(i))); b("meta").put(meta);
    });
    return () => ja;
  });
  // Legger en tegning tilbake fra en sikkerhetskopi. Finnes den allerede i en like ny utgave, beholdes den som er her. Gir true hvis noe ble lagt inn.
  async function pakkInn(u) {
    const r = pakkOpp(u); r.meta.eier = eier();
    const ny = await leggInn(r, har => !har || min(har) && har.endret < r.meta.endret); if (ny) meld("endret", r.meta.id); return ny;
  }
  // Endrer noe på en tegning uten å røre resten, også når den er åpen
  const rett = (id, f) => kjor(["meta"], "readwrite", b => { ta(b("meta").get(id), m => { if (m && f(m) !== false) b("meta").put(m); }); });

  async function trygg() { // be om at nettleseren ikke rydder bort tegningene når det blir trangt
    try { if (!navigator.storage) return null; if (navigator.storage.persisted && await navigator.storage.persisted()) return true; return navigator.storage.persist ? await navigator.storage.persist() : null; } catch (e) { return null; }
  }
  async function plass() { try { const e = await navigator.storage.estimate(); return e; } catch (e) { return null; } }

  return { eier, min, metaer, klar, hel, pakk, pakkOpp, leggInn, fjern, rett, rens, nyId, lagre, lagreMeta, hentMeta, alle, hent, slett, kopier, bilde, bildeAv, klargjorLinjer, pakkUt, pakkInn, trygg, plass, get bareMinne() { return bareMinne; } };
})();
