// Tegningene på kontoen, så de er på alle enhetene der den samme kontoen er logget inn (eieren ba om det 31. desember 2026).
// Tjenesten er webhotell/onskeliste/tegninger.php. Lageret på enheten (lager.js) er fortsatt det siden tegner fra, og alt virker uten nett.
//
// localStorage «tegnebrett-synk-<konto>» = { rev, full, t: { <tegning>: { v, h, slett, stor } } }: v er utgaven på kontoen, h er stempelet den hadde her da de var
// like, og slett at den er slettet her, men ikke der ennå. Er stempelet et annet nå, er den endret her. «tegnebrett-synk» = { sist } er kontoen som sist var her.
//
// Regler som ikke må brytes: ingenting overskrives uten at begge er like eller bare den ene er endret. Er tegningen endret to steder, beholdes begge, og den som
// var her, blir en kopi. Det som er slettet ett sted og endret et annet, slettes ikke. Tegningen som er åpen, byttes bare ut når ingenting er gjort med den.
const TSYNK = (() => {
  const BIT = 1e6, MAKS = 60e6, NOKKEL = "tegnebrett-synk", naa = { s: "", lagrer: 0, henter: 0, brukt: 0, maks: 1e9, store: 0 };
  let paa = false, gaar = null, tid = 0, forfall = Infinity, feilet = 0, skitten = true;
  const sendt = new Map(), nektet = new Map(), slettede = new Set(), K = () => { try { return window.KONTO || parent.KONTO || null; } catch (e) { return null; } }; // puslespillet laster disse filene i en ramme
  const hvem = () => +(K() ? K().hvem() : les("skuff-konto", {})).id || 0;
  const feil = slag => Object.assign(new Error(slag), { slag });

  // ---------- Det siden husker om hver tegning ----------
  const lesT = id => { const s = les(NOKKEL + "-" + id, null); return s && s.t ? s : { rev: 0, t: {} }; };
  const endreT = (id, f) => { const s = lesT(id); f(s); skriv(NOKKEL + "-" + id, s); };
  // Halve emojier gjør teksten ugyldig, så de byttes ut
  const tekstAv = m => { const o = LAGER.rens(m); delete o.mini; return JSON.stringify(o, (k, v) => typeof v === "string" ? v.replace(/[\ud800-\udbff][\udc00-\udfff]|[\ud800-\udfff]/g, x => x.length > 1 ? x : "\ufffd") : v); };
  function stempel(m) { // for en bok teller ikke tidspunktet, for det endres også når boka bare leses
    const t = tekstAv(m.slag === "bok" ? Object.assign({}, m, { endret: 0 }) : m); let a = 0xdeadbeef, b = 0x41c6ce57;
    for (let i = 0; i < t.length; i++) { const c = t.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); }
    a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909); b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
    return ((b >>> 0) * 4294967296 + (a >>> 0)).toString(36);
  }

  // ---------- Tjenesten ----------
  async function rot() { for (let i = 0; !K() && i < 24; i++) await vent(250); return (K() ? K().API : "https://onskeliste.skuff.no/brukerkonto.php").replace(/brukerkonto\.php$/, "tegninger.php"); }
  // Gir { s: status, d: svaret }. Kaster «nett», «ute» (logget ut), «ingen» (ikke tilgang) eller «server».
  async function kall(id, gjor, q = "", valg = {}, { raa = false, maks = 60000 } = {}) {
    const adr = `${await rot()}?gjor=${gjor}&som=${id}${q}`, stopp = new AbortController(), t = setTimeout(() => stopp.abort(), maks); let r, d;
    try { r = await fetch(adr, Object.assign({ credentials: "include", cache: "no-store", signal: stopp.signal }, valg)); d = raa && r.ok ? await r.arrayBuffer() : await r.json().catch(() => null); }
    catch (e) { throw feil("nett"); } finally { clearTimeout(t); }
    if (r.status === 401) throw feil("ute"); if (r.status === 403) throw feil("ingen"); if (r.status === 429 || r.status >= 500 || !d) throw feil("server");
    return { s: r.status, d };
  }
  const post = (id, gjor, tekst) => kall(id, gjor, "", { method: "POST", headers: { "Content-Type": "application/json" }, body: tekst });
  const hentMini = async (id, d) => { const r = await kall(id, "mini", "&id=" + d.id + "&v=" + d.v, {}, { raa: true }); return r.s === 200 ? r.d : null; };
  const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join("");
  const b64 = b => { const u = new Uint8Array(b); let s = ""; for (let i = 0; i < u.length; i += 8190) s += btoa(String.fromCharCode.apply(null, u.subarray(i, i + 8190))); return s; };

  // ---------- Er tegningen åpen? ----------
  const apen = id => (typeof TEGN !== "undefined" && TEGN.T && TEGN.T.meta.id === id) ? "tegning" : (typeof BOK !== "undefined" && location.hash === "#bok/" + id) ? "bok" : "";
  const kanByttes = (id, urort) => { const a = apen(id); return !a || urort && (a === "bok" ? !BOK.skriver : TEGN.urort); };

  // ---------- En runde: hent det som er nytt på kontoen, si fra om det som er slettet, og send det som er nytt her ----------
  async function runde() {
    const id = hvem(); if (!id) return sett("av");
    if (les(NOKKEL, {}).sist !== id) skriv(NOKKEL, { sist: id });
    let st = lesT(id); const lokale = new Map();
    const lesInn = async () => { lokale.clear(); for (const m of await LAGER.metaer()) lokale.set(m.id, m); };
    if (skitten) { // er noe borte her uten at noen har slettet det (nettleseren har ryddet), hentes alt på nytt
      await lesInn(); const borte = Object.keys(st.t).filter(x => !st.t[x].slett && !lokale.has(x));
      if (borte.length) { endreT(id, s => { for (const x of borte) delete s.t[x]; s.full = 1; }); st = lesT(id); }
    }
    let full = st.full, svar = (await kall(id, "liste", "&siden=" + (full ? 0 : st.rev))).d;
    if (!svar.innlogget) throw feil("ute"); if (!svar.tilgang) throw feil("ingen");
    if (!full && svar.rev < st.rev) { full = 1; svar = (await kall(id, "liste", "&siden=0")).d; }   // tjenesten er satt tilbake til en eldre kopi
    if (full) { const der = new Set(svar.tegninger.map(d => d.id)), borte = Object.keys(st.t).filter(x => st.t[x].v && !der.has(x)); if (borte.length) { endreT(id, s => { for (const x of borte) delete s.t[x]; }); st = lesT(id); skitten = true; } }
    naa.brukt = svar.brukt; naa.maks = svar.maks;
    if (!lokale.size && (svar.tegninger.length || skitten)) await lesInn();

    // --- Hent
    let nytt = 0, galt = 0; const hoppet = new Set(), nye = [], glem = x => endreT(id, s => { delete s.t[x]; }), husk = (x, v, h) => endreT(id, s => { s.t[x] = Object.assign({ v, h }, s.t[x] && s.t[x].slett ? { slett: 1 } : null); });
    // Bytter ut det som er her, med det som er på kontoen, hvis ingen har endret det i mellomtiden (h er stempelet det skal ha, null = finnes ikke)
    // Går det galt med én tegning, skal ikke det stoppe de andre
    async function bytt(d, l, h) { try { await bytt1(d, l, h); } catch (e) { if (/^(nett|ute|ingen)$/.test(e.slag)) throw e; console.error(d.id, e); galt++; hoppet.add(d.id); } }
    async function bytt1(d, l, h) {
      const om = har => har ? h !== null && stempel(har) === h : h === null; let r;
      if (d.meta.slag === "bok") r = { meta: Object.assign({}, d.meta, { sider: (d.meta.sider || []).filter(s => /^[a-z0-9]+$/.test(s.id)) }), lag: [], logg: [] };
      else if (!l || l.bare) { r = { meta: Object.assign({}, d.meta, { bare: d.v }), lag: [], logg: [] }; const m = await hentMini(id, d); if (m) r.meta.mini = m; }
      else { const p = await kall(id, "hent", `&id=${d.id}&v=${d.v}`, {}, { raa: true, maks: 300000 }); if (p.s !== 200) { hoppet.add(d.id); return; } r = LAGER.pakkOpp(new Uint8Array(p.d)); }
      r.meta.eier = id; const legg = () => LAGER.leggInn(r, om); let ok;
      if (apen(d.id) === "tegning") { if (!TEGN.urort) { hoppet.add(d.id); return; } ok = await SIDER.iKo(() => TEGN.byttUt(d.id, legg)); } else ok = await legg();
      if (ok) { husk(d.id, d.v, stempel(r.meta)); nytt++; if (apen(d.id) === "bok") await SIDER.iKo(() => BOK.rediger(d.id)); } else hoppet.add(d.id);
    }
    for (const d of svar.tegninger) {
      const l = lokale.get(d.id), k = st.t[d.id]; if (l && l.eier && l.eier !== id || !d.slettet && (!d.meta || d.meta.id !== d.id)) continue;
      const h = l ? stempel(l) : null, urort = l && k && k.h === h;
      if (d.slettet) {
        if (!l) glem(d.id); else if (!urort) husk(d.id, d.v, ""); else if (apen(d.id)) hoppet.add(d.id); else { await LAGER.fjern(d.id); glem(d.id); nytt++; }
      } else if (k && k.slett) { if (k.v !== d.v) { glem(d.id); nye.push(d); } }   // slettet her, men tegnet videre et annet sted: den kommer tilbake
      else if (!l) nye.push(d);
      else if (stempel(d.meta) === h) { if (l.bare && l.bare !== d.v) await LAGER.rett(d.id, m => { if (!m.bare) return false; m.bare = d.v; }); if (!k || k.v !== d.v || k.h !== h) husk(d.id, d.v, h); }
      else if (k && k.v === d.v && !l.bare) continue;                               // bare endret her
      else if (!kanByttes(d.id, urort)) hoppet.add(d.id);                           // ordnes når den er lukket
      else {
        if (!urort && !l.bare) { await LAGER.kopier(d.id, ((l.navn || l.oppdrag || "Tegning") + " (kopi)").slice(0, 60), l.bok ? { bok: undefined, slag: "tegning" } : {}); if (paa) brod("Endret to steder. Begge er tatt vare på.", "kopi"); }
        await bytt(d, l, h);
      }
    }
    naa.henter = nye.length; if (nye.length) sett("henter");
    while (nye.length) { await Promise.all(nye.splice(0, 4).map(d => bytt(d, null, null))); naa.henter = nye.length; vis(); if (nytt >= 12) { nytt = 0; frisk(); } }
    if (!hoppet.size) endreT(id, s => { s.rev = Math.max(full ? 0 : s.rev, svar.rev); if (full) delete s.full; });
    if (nytt) frisk();

    // --- Slett
    st = lesT(id);
    for (const x of Object.keys(st.t)) if (st.t[x].slett) { const r = await post(id, "slett", JSON.stringify({ id: x, kjent: st.t[x].v })); endreT(id, s => { delete s.t[x]; if (r.s === 409) { s.full = 1; snart(1000); } }); }

    // --- Send
    if (skitten || svar.tegninger.length) {
      skitten = hoppet.size > 0; await lesInn(); st = lesT(id);
      for (const m of lokale.values()) if (!m.eier) { m.eier = id; await LAGER.rett(m.id, x => { if (x.eier) return false; x.eier = id; }); }  // fra før noen var logget inn
      const skal = [...lokale.values()].filter(m => m.eier === id && !m.bare && !hoppet.has(m.id) && (m.mini || m.steg || m.slag === "bok") && (!st.t[m.id] || st.t[m.id].h !== stempel(m) && !st.t[m.id].slett));
      naa.store = 0;
      for (let i = 0; i < skal.length; i++) {
        const m = skal[i]; naa.lagrer = skal.length - i;
        if (apen(m.id) === "tegning" && document.visibilityState !== "hidden" && (TEGN.tegner || Date.now() - (sendt.get(m.id) || 0) < 120000)) { skitten = true; snart(TEGN.tegner ? 5000 : 40000); continue; } // ikke hele tiden mens noen tegner
        sett("lagrer");
        try { await send(id, m.id); } catch (e) { if (e.slag && e.slag !== "tull") throw e; console.error(m.id, e); const n = nektet.get(m.id) || { h: "", n: 0 }, s = stempel(m); nektet.set(m.id, { h: s, n: n.h === s ? n.n + 1 : 1 }); if (nektet.get(m.id).n < 3) galt++; else naa.store++; }
      }
      naa.lagrer = 0;
    }
    if (galt) throw feil("server");
    feilet = 0; sett(skitten ? "snart" : naa.store ? "stor" : "ok");
  }
  async function send(id, x) {
    const r = await LAGER.hel(x); if (!r) return; const h = stempel(r.meta), k = lesT(id).t[x];
    if (k && k.stor === h || nektet.has(x) && nektet.get(x).h === h && nektet.get(x).n > 2) { naa.store++; return; } // for stor, eller tre forsøk som ikke gikk
    const u = LAGER.pakk(r), stor = () => { naa.store++; endreT(id, s => { s.t[x] = Object.assign(s.t[x] || { v: 0, h: "" }, { stor: h }); }); }; if (u.length > MAKS) return stor();
    const opp = hex(crypto.getRandomValues(new Uint8Array(16))), sjekk = hex(await crypto.subtle.digest("SHA-256", u));
    for (let p = 0, igjen = 1; p < u.length;) {
      let b; try { b = await kall(id, "bit", `&opp=${opp}&fra=${p}`, { method: "POST", headers: { "Content-Type": "application/octet-stream" }, body: u.subarray(p, p + BIT) }, { maks: 90000 }); } catch (e) { if (e.slag !== "nett" || !igjen--) throw e; await vent(1500); continue; }
      if (b.s === 413 && b.d.stor) return stor(); if (b.s === 413) throw feil("full"); if (b.s !== 200) throw feil("server"); p += BIT; igjen = 1;
    }
    const f = await post(id, "ferdig", `{"id":${JSON.stringify(x)},"opp":"${opp}","n":${u.length},"sjekk":"${sjekk}","kjent":${k ? k.v : 0},"mini":"${r.meta.mini ? b64(r.meta.mini) : ""}","meta":${tekstAv(r.meta)}}`);
    if (f.s === 409) { endreT(id, s => { if (f.d.slettet) s.t[x] = { v: f.d.v, h: "" }; else s.full = 1; }); skitten = true; return snart(500); }  // noen andre kom først: se hva de gjorde, og prøv igjen
    if (f.s === 413) throw feil("full"); if (f.s !== 200) throw feil("tull");
    naa.brukt = f.d.brukt; sendt.set(x, Date.now()); const borte = slettede.has(x); // slettet mens den ble sendt
    endreT(id, s => { s.t[x] = Object.assign({ v: f.d.v, h }, borte || s.t[x] && s.t[x].slett ? { slett: 1 } : null); }); if (borte) snart(500);
  }

  // Én runde om gangen, også når siden er åpen i to faner
  function kjor() {
    if (gaar) return gaar;
    clearTimeout(tid); forfall = Infinity;
    const en = async () => { try { await runde(); } catch (e) { naa.lagrer = naa.henter = 0; skitten = true; const s = e && e.slag; if (!s) console.error(e); sett(s || "server"); if (s !== "ute" && s !== "ingen") snart([15000, 60000, 240000][Math.min(feilet++, 2)]); } };
    gaar = (navigator.locks ? navigator.locks.request(NOKKEL, { ifAvailable: true }, l => l ? en() : void snart(12000)) : en()).catch(() => {}).then(() => { gaar = null; if (forfall < Infinity) planlegg(); });
    return gaar;
  }
  function planlegg() { clearTimeout(tid); tid = setTimeout(kjor, Math.max(0, forfall - Date.now())); }
  function snart(ms) { if (!paa) return; forfall = Math.min(forfall, Date.now() + ms); if (!gaar) planlegg(); }

  // ---------- Kalles fra lageret ----------
  const venter = () => { skitten = true; if (/^(ok|stor)$/.test(naa.s)) sett("snart"); }; // «Alt er lagret» skal aldri stå der når noe gjenstår
  function endret(x) { venter(); snart(document.visibilityState === "hidden" ? 0 : apen(x) === "tegning" ? 15000 : 1200); }
  function slettet(x) { slettede.add(x); venter(); const id = LAGER.eier(); if (id && lesT(id).t[x]) endreT(id, s => { s.t[x].slett = 1; }); snart(1200); }
  // Henter resten av en tegning der bare miniatyren er her
  const paaVei = new Map();
  function hentHel(x) { if (!paaVei.has(x)) paaVei.set(x, hentHel1(x).finally(() => paaVei.delete(x))); return paaVei.get(x); }
  async function hentHel1(x) {
    for (let i = 0; i < 3; i++) {
      const m = await LAGER.hentMeta(x); if (!m || !m.bare) return;
      const r = await kall(m.eier, "hent", `&id=${x}&v=${m.bare}`, {}, { raa: true, maks: 300000 });
      if (r.s === 200) { const p = LAGER.pakkOpp(new Uint8Array(r.d)); p.meta.eier = m.eier; if (await LAGER.leggInn(p, har => !!har && har.bare === m.bare)) return; }
      else if (paa) { endreT(m.eier, s => { s.full = 1; }); await Promise.race([kjor(), vent(20000)]); } // den er endret eller slettet et annet sted
    }
    const m = await LAGER.hentMeta(x); if (m && m.bare) throw feil("server");
  }

  // ---------- Det brukeren ser ----------
  const flere = (n, en, fl) => n === 1 ? en : n + " " + fl;
  const tekst = () => ({
    ok: "Alt er lagret på kontoen", snart: "Lagrer på kontoen …", lagrer: `Lagrer på kontoen … ${flere(naa.lagrer, "én", "")} igjen`, henter: `Henter fra kontoen … ${flere(naa.henter, "én", "")} igjen`, nett: "Uten nett nå. Alt lagres på kontoen senere.", server: "Fikk ikke lagret på kontoen. Prøver igjen snart.",
    full: "Kontoen er full. Slett noen tegninger, så lagres resten.", stor: `Lagret på kontoen, unntatt ${flere(naa.store, "én som er for stor eller ikke lot seg sende", "som er for store eller ikke lot seg sende")}`, ute: "Lagret bare på denne enheten. Logg inn på nytt for å lagre på kontoen."
  })[naa.s] || (naa.s || !hvem() ? "Lagret bare på denne enheten" : "Kobler til kontoen …");
  function vis() { document.querySelectorAll("[data-synk]").forEach(e => { const t = tekst().replace(/ {2,}/g, " "); if (e.textContent !== t) e.textContent = t; }); }
  function sett(s) { if (s !== naa.s) { naa.s = s; document.querySelectorAll("[data-synk]").forEach(e => { e.dataset.synk = s; }); } vis(); }
  const frisk = () => { if (paa) SIDER.oppfrisk(); };

  function start() {
    paa = true; snart(0);
    let sist = hvem(); document.addEventListener("konto", () => { skitten = true; snart(0); if (hvem() !== sist) { sist = hvem(); frisk(); } });
    addEventListener("online", () => { feilet = 0; snart(500); });
    document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") { feilet = 0; snart(300); } });
    // Oftere når man ser på tegningene enn når noen tegner
    let nr = 0; setInterval(() => { if (document.visibilityState === "visible" && hvem() && (++nr % 4 === 0 || !TEGN.T)) snart(0); }, 30000);
  }
  return { start, kjor: () => { skitten = true; feilet = 0; return kjor(); }, endret, slettet, hentHel, tekst, naa, stempel, get paaKonto() { return !!hvem() && !/^(av|ute|ingen)$/.test(naa.s); } };
})();
