/* ============================================================
   Den felles kontoen på skuff.no

   Lastes av pinmur.js på alle sidene, og av /konto/ og /slektstre/ direkte. Brukeren er den samme som på
   ønskelisten. Tjenesten er webhotell/onskeliste/brukerkonto.php (konto, tilgang, logg) og lager.php (app=spill).

   1. Hvem er dette? Svaret lagres som «skuff-konto», og pinmur.js bruker det til å slippe inn eller stenge.
   2. Spillene lagres på brukeren: alt i localStorage som passer med SPILL. Lærespillene for barn har sin egen
      fletting (barn/synk.js). Bytter man bruker på en enhet, legges den forriges spill til side.
   3. Loggen: besøk, tid, trykk og resultater. Spill sier fra selv: window.KONTO?.resultat("sjakk", "Vant …", {…}).
      Det man skriver, logges aldri, og på PRIVAT logges bare besøkene.
   ============================================================ */
window.KONTO = (() => {
  "use strict";
  const EGEN = /(^|\.)skuff\.no$/.test(location.hostname);
  const hent = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const sett = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); return true; } catch (e) { return false; } };
  const lesJ = (k, d = null) => { try { return JSON.parse(hent(k)) || d; } catch (e) { return d; } };
  const PAA = EGEN || hent("skuff-konto-lokal") === "1";   // lokalt må tjenesten kjøre på port 8099, og bryteren være satt
  const ROT = EGEN ? "https://onskeliste.skuff.no" : "http://" + location.hostname + ":8099", API = ROT + "/brukerkonto.php", LAGER = ROT + "/lager.php?app=spill";
  const MUR = window.PINMUR || null, OMR = MUR ? MUR.omraade : location.pathname.split("/")[1] || "";
  const NAVN = { spill: "Spill", voksenspill: "Spill 18+", barn: "Barnas side", skolen: "Skolen", skriveboka: "Skriveboka", tegnebrettet: "Tegnebrettet", pianoboka: "Pianoboka", gitarboka: "Gitarboka", floyteboka: "Fløyteboka",
    bokstaver: "Bokstaver", tilbud: "Tilbud", livsplanleggeren: "Livsplanleggeren", matplan: "Matplan", pengeplan: "Pengeplan", huset: "Huset", slektstre: "Slektstre", trading: "Trading" };
  const PRIVAT = ["livsplanleggeren", "matplan", "pengeplan", "slektstre", "trading", "voksenspill", "konto"];
  const el = (tagg, klasse, tekst) => { const e = document.createElement(tagg); if (klasse) e.className = klasse; if (tekst != null) e.textContent = tekst; return e; };

  let enhet = hent("skuff-enhet-id"); if (!/^[a-f0-9]{16}$/.test(enhet || "")) { enhet = Array.from(crypto.getRandomValues(new Uint8Array(8)), b => b.toString(16).padStart(2, "0")).join(""); if (PAA) sett("skuff-enhet-id", enhet); }

  async function kall(gjor, data) {
    let r; try { r = await fetch(API + "?gjor=" + gjor, { credentials: "include", cache: "no-store", ...(data ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) } : {}) }); } catch (e) { throw Error("Fikk ikke kontakt. Sjekk nettet og prøv igjen."); }
    const d = await r.json().catch(() => null); if (!d || !d.ok) throw Error(d && d.feil || "Noe gikk galt. Prøv igjen."); return d;
  }

  /* ---------- hvem er dette? ---------- */
  const KO = "skuff-logg-ko"; let meg = lesJ("skuff-konto", {}), ko = lesJ(KO, []);
  function husk(d) {
    if ((d.innlogget ? d.id : 0) !== (meg.id || 0)) ko = []; // det den forrige gjorde, skal ikke stå på den nye
    meg = { id: d.innlogget ? d.id : 0, navn: d.navn || "", status: d.status || "", admin: !!d.admin, eier: !!d.eier, omraader: d.omraader || [], pin: d.pin !== undefined ? d.pin : meg.pin };
    sett("skuff-konto", JSON.stringify(meg)); if (meg.id) byttBruker(meg.id); document.dispatchEvent(new Event("konto"));
  }
  // Slapp vi inn på feil grunnlag, eller har tilgangen endret seg, lastes siden på nytt. Høyst fire ganger på 15 sekunder, så det aldri går i ring.
  function vurder() {
    if (!MUR) return false; const ny = MUR.avgjor(), inne = s => s === "ok" || s === "egen"; if (inne(ny) === inne(MUR.svar)) { if (ny !== MUR.svar && !inne(ny)) { MUR.svar = ny; visMur(); } return false; }
    let sist = []; try { sist = JSON.parse(sessionStorage.getItem("skuff-konto-lastet") || "[]").filter(t => Date.now() - t < 15000); sessionStorage.setItem("skuff-konto-lastet", JSON.stringify([...sist, Date.now()])); } catch (e) { } if (sist.length > 3) return false; location.reload(); return true;
  }

  /* ---------- skjemaene for å logge inn og lage konto, på muren og på /konto/ ---------- */
  const STIL = `.ko{text-align:left;font:17px/1.45 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}.ko form{display:grid;gap:12px;margin:0}.ko label{display:grid;gap:4px;font-size:15px;font-weight:600}
.ko input{width:100%;box-sizing:border-box;min-height:48px;padding:10px 12px;border:1px solid var(--pm-dempet,var(--muted));border-radius:10px;background:var(--pm-kort,var(--card));color:var(--pm-fg,var(--fg));font:inherit;font-size:17px;font-weight:400;user-select:text;-webkit-user-select:text}
.ko .ko-kn{min-height:48px;width:100%;padding:10px 16px;border:1px solid var(--pm-knapp,var(--knapp));border-radius:10px;background:var(--pm-knapp,var(--knapp));color:var(--pm-paa,var(--paa));font:inherit;font-weight:700;cursor:pointer}.ko .ko-kn:disabled{opacity:.6}
.ko .ko-kn.lys{background:none;color:var(--pm-fg,var(--fg));border-color:var(--pm-dempet,var(--muted))}.ko .ko-lenker{display:flex;flex-wrap:wrap;justify-content:center;gap:4px 18px;margin-top:10px}
.ko .ko-l{min-height:44px;padding:0 4px;display:inline-flex;align-items:center;border:0;background:none;color:var(--pm-fg,var(--fg));font:inherit;font-weight:600;text-decoration:underline;text-underline-offset:3px;cursor:pointer}
.ko .ko-feil{margin:0;min-height:0;color:var(--pm-feil,var(--feil));font-weight:600}.ko .ko-feil:empty{display:none}.ko .ko-to{display:grid;grid-template-columns:1fr 1fr;gap:10px}.ko .ko-to>*{min-width:0}.ko .ko-t{margin:0 0 14px;color:var(--pm-fg,var(--fg));text-align:center}
.ko .ko-liten{margin:14px 0 0;font-size:14px;color:var(--pm-dempet,var(--muted));text-align:center}.ko :focus-visible,.ko-varsel :focus-visible{outline:3px solid var(--pm-aksent,var(--accent));outline-offset:2px}
.ko-varsel{position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:2147483000;max-width:560px;margin:0 auto;padding:14px 16px;border-radius:12px;background:#2b2622;color:#fffdf9;font:16px/1.4 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;display:flex;flex-wrap:wrap;gap:10px 14px;align-items:center;--pm-aksent:#f0b08d}
.ko-varsel p{margin:0;flex:1 1 260px}.ko-varsel a,.ko-varsel button{min-height:44px;padding:0 16px;display:inline-flex;align-items:center;border-radius:10px;border:1px solid #fffdf9;background:none;color:#fffdf9;font:inherit;font-weight:700;text-decoration:none;cursor:pointer}.ko-varsel a{background:#fffdf9;color:#2b2622}`;
  let harStil = false; const stil = () => { if (harStil) return; harStil = true; const s = el("style"); s.textContent = STIL; document.head.append(s); };
  const knapp = (tekst, klasse, gjor) => { const b = el("button", klasse, tekst); b.type = "button"; b.onclick = gjor; return b; };
  function skjema(sted, ferdig, mer = []) { // tegner «Logg inn» i sted, og bytter til «Lag konto» og tilbake
    stil(); let ny = false; const felt = (navn, tekst, type, auto) => { const l = el("label", "", tekst), i = el("input"); i.name = navn; i.type = type; i.autocomplete = auto; i.required = true; i.maxLength = 190; if (type === "text" && navn === "epost") { i.autocapitalize = "none"; i.spellcheck = false; i.inputMode = "email"; } l.append(i); return l; };
    const tegn = fokus => {
      const f = el("form"), feil = el("p", "ko-feil"), kn = el("button", "ko-kn", ny ? "Lag konto" : "Logg inn"); feil.setAttribute("role", "alert");
      if (ny) { const to = el("div", "ko-to"); to.append(felt("fornavn", "Fornavn", "text", "given-name"), felt("etternavn", "Etternavn", "text", "family-name")); f.append(to, felt("epost", "E-post", "email", "email"), felt("passord", "Passord, minst 8 tegn", "password", "new-password")); f.passord.minLength = 8; }
      else f.append(felt("epost", "E-post eller brukernavn", "text", "username"), felt("passord", "Passord", "password", "current-password"));
      f.append(feil, kn); f.onsubmit = async e => { e.preventDefault(); feil.textContent = ""; kn.disabled = true; kn.textContent = "Et øyeblikk …"; try { const d = await kall(ny ? "ny" : "inn", { ...Object.fromEntries(new FormData(f)), enhet }); husk(d); ferdig(d); } catch (x) { feil.textContent = x.message; kn.disabled = false; kn.textContent = ny ? "Lag konto" : "Logg inn"; } };
      const l = el("div", "ko-lenker"); l.append(knapp(ny ? "Jeg har en konto" : "Lag konto", "ko-l", () => { ny = !ny; tegn(true); })); if (!ny) { const g = el("a", "ko-l", "Glemt passord?"); g.href = ROT + "/glemtpassord/?til=konto"; l.append(g); } for (const m of mer) l.append(m());
      sted.classList.add("ko"); sted.replaceChildren(f, l, el("p", "ko-liten", "Kontoen gjelder hele skuff.no og ønskelisten. Det du gjør her, blir logget, og eieren kan se det.")); if (fokus) f.querySelector("input").focus();
    }; tegn(false);
  }

  /* ---------- muren (pinmur.js lager den, her fylles den) ---------- */
  async function loggUt() {
    await Promise.all([sendSpill(true), tomKo(true)]).catch(() => { }); if (["livsplan_sky", "matplan_sky", "penger_sky"].some(k => (lesJ(k, {}) || {}).ulagret) && !confirm("Noen endringer i Livsplanleggeren er ikke lagret ennå, og blir borte. Logge ut likevel?")) return false;
    await kall("ut", {}); ["livsplan_v1", "livsplan_sky", "livsplan_vaer", "matplan_v1", "matplan_sky", "penger_v1", "penger_sky", "lpl_merke", "lpl_monster", "lpl_laast", "lpl_laas_feil", "lpl_varsling", "lpl_inn"].forEach(k => sett(k)); husk({ innlogget: false }); return true;
  }
  function visMur() {
    if (!MUR || !MUR.boks) return; stil(); const b = MUR.boks, s = MUR.svar, p = MUR.pin && meg.pin !== false, pinl = () => knapp("Bruk pinkode", "ko-l", () => MUR.visPin()), byttk = () => knapp("Bytt konto", "ko-l", async () => { if (await loggUt().catch(() => false)) location.reload(); });
    MUR.visKonto(); b.className = "pm-konto ko";
    if (s === "inn") return skjema(b, () => { if (!vurder()) { MUR.svar = MUR.avgjor(); visMur(); } }, p ? [pinl] : []);
    const t = el("p", "ko-t"), l = el("div", "ko-lenker"), kn = [];
    if (s === "nekt") { t.textContent = `Hei, ${meg.navn}! Du har ikke tilgang til ${NAVN[OMR] || "denne siden"}.`; const be = knapp("Be om tilgang", "ko-kn", async () => { be.disabled = true; try { await kall("be", { omraade: OMR }); be.textContent = "Eieren har fått beskjed"; } catch (e) { be.disabled = false; be.textContent = e.message; } }); kn.push(be); const f = el("a", "ko-l", "Til forsiden"); f.href = "/"; l.append(f); }
    else if (s === "sperret") t.textContent = "Kontoen din er stengt for skuff.no. Snakk med eieren hvis det er feil.";
    else { t.textContent = meg.eier ? `Hei, ${meg.navn}! Bekreft at adressen er din, så får du adminrettigheter.` : `Hei, ${meg.navn}! Eieren må slippe deg inn først. Vi har sagt fra.`; if (meg.eier) kn.push(knapp("Gå til kontoen min", "ko-kn", () => { location.href = "/konto/"; })); else { if (meg.status === "ny") kall("be", {}).catch(() => { }); kn.push(knapp("Sjekk igjen", "ko-kn", () => location.reload())); } if (p) l.append(pinl()); }
    l.append(byttk()); b.replaceChildren(t, ...kn, l);
  }

  /* ---------- loggen ---------- */
  let besok = 0, synlig = 0, siden = document.visibilityState === "visible" ? Date.now() : 0, sender = false; if (!Array.isArray(ko)) ko = []; sett(KO);
  const sekunder = () => Math.round((synlig + (siden ? Date.now() - siden : 0)) / 1000);
  function logg(type, tekst, data) { if (!PAA) return; ko.push({ type, tekst: String(tekst || "").slice(0, 200), side: location.pathname, t: Date.now(), ...(data ? { data } : {}) }); if (ko.length > 300) ko = ko.slice(-300); if (type === "resultat") setTimeout(tomKo, 300); }
  // Det som skal sendes, ligger i minnet. Uten nett legges det i nettleseren til neste gang. Tas ut av køen før det sendes, så ingenting kommer to ganger.
  async function tomKo(slutt) {
    if (!PAA || sender && !slutt || !ko.length && !besok) return; if (slutt && navigator.onLine === false) return void sett(KO, JSON.stringify(ko)); sender = true; const del = ko.splice(0, 40), naa = Date.now(), hvem = meg.id; let bra = false;
    try { const r = await fetch(API + "?gjor=logg", { method: "POST", credentials: "include", keepalive: !!slutt, headers: { "Content-Type": "text/plain" }, body: JSON.stringify({ enhet, besok: besok || undefined, sek: sekunder(), hendelser: del.map(({ t, ...h }) => ({ ...h, alder: Math.max(0, Math.round((naa - t) / 1000)) })) }) }); bra = r.ok || r.status === 400; } catch (e) { }
    sender = false; if (!bra && hvem === meg.id) { ko = [...del, ...ko].slice(-300); if (slutt) sett(KO, JSON.stringify(ko)); }
  }
  function trykk(e) {
    const b = e.target.closest && e.target.closest("button,a[href],[role=button],summary"); if (!b || !meg.id || b.closest("#pinmur,.ko,.ko-varsel") || b.parentElement && b.parentElement.children.length > 40) return;
    const t = (b.textContent.trim() || b.getAttribute("aria-label") || "").replace(/\s+/g, " "); if (/\p{L}{2}|\d/u.test(t)) logg("trykk", t.slice(0, 60));
  }

  /* ---------- spillene lagres på brukeren ---------- */
  const SPILL = /^(skuff-(sjakk-v1|sjakk-rom|mine-v1|mine-rom|fjell-v1|puslespill-paagar|skrivebok-mine-v1|skrivebok-verk-v1|boker-v1|tegnebrettet)|spill-meg|imp-(brukt|poeng|set)|(hva|panto|reak|sou|skatt|dans|gruppe|par)-set|(kjent|mest|sou|v)-spillere|mest-poeng|panto-lag|v-(bombe|konge|sod|18|krydret)|tegnebrett-(innst|leksjoner|dagens|emne|nivaa)|sr-stil|skolen-trinn|huset-(innst|kval)|slekt-bok-\w+)$/;
  const BARN = ["skuff-skatt-v1", "skuff-stjernereisen-v1", "skuff-skrivebok-v1", "skuff-pianobok-v1", "skuff-gitarbok-v1", "skuff-floytebok-v1", "skuff-mindag-v1", "skuff-puslespill-v1", "skuff-flagg-v1", "skuff-matte-v1"]; // flettes av barn/synk.js
  const META = "skuff-spill-synk", sum = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = (h * 33 ^ s.charCodeAt(i)) >>> 0; return h + "." + s.length; };
  const spillnokler = () => { const u = []; try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (SPILL.test(k)) u.push(k); } } catch (e) { } return u; };
  let meta = null, rort = false, spillopptatt = false, sistSendt = 0; const lesMeta = () => { const m = lesJ(META, {}); return { bruker: m.bruker || 0, versjon: m.versjon || 0, ufullt: !!m.ufullt, sum: m.sum || {}, tid: m.tid || {} }; }, skrivMeta = () => sett(META, JSON.stringify(meta));
  const endret = k => { const t = hent(k); return t !== null && t.length < 700000 && meta.sum[k] !== sum(t); };

  // En annen bruker på samme enhet: det som ligger her, hører til den forrige. Det legges til side og kommer tilbake når de logger inn igjen.
  function byttBruker(id) {
    let byttet = false; if (!PAA) return; const GR = [[META, spillnokler, 0], ["skuff-synk", () => BARN, 0], ["livsplan_sky", () => ["livsplan_v1", "livsplan_vaer", "lpl_merke", "lpl_monster", "lpl_laast", "lpl_laas_feil"], 1], ["matplan_sky", () => ["matplan_v1"], 1], ["penger_sky", () => ["penger_v1"], 1]];
    for (const [m, nokler, privat] of GR) {
      const gml = lesJ(m, {}), eier = +gml.bruker || 0; const gjemt = "skuff-gjemt-" + id + "-" + m, tilbake = () => { const mine = lesJ(gjemt); if (!mine) return; Object.entries(mine).forEach(([k, v]) => hent(k) === null && sett(k, v)); sett(gjemt); byttet = true; };
      if (!eier) tilbake(); if (!eier || eier === id) continue; const alle = [m, ...nokler()].filter(k => hent(k) !== null), pakke = {}; let ta = privat && !gml.ulagret ? [] : alle;
      if (m === META) { meta = lesMeta(); ta = alle.filter(k => k !== m && endret(k)); if (ta.length) pakke[m] = JSON.stringify({ bruker: eier, versjon: -1 }); } // resten ligger alt på brukeren, og hentes derfra
      for (const k of ta) if (k !== m || !pakke[m]) pakke[k] = hent(k); if (ta.length && !sett("skuff-gjemt-" + eier + "-" + m, JSON.stringify(pakke))) continue; byttet = true; alle.forEach(k => sett(k)); tilbake();
    }
    if (byttet) { meta = lesMeta(); if (MUR && (MUR.svar === "ok" || MUR.svar === "egen")) location.reload(); }
  }
  // Begge er endret siden sist. Rekorder og rom slås sammen, ellers vinner det som er her nå.
  function flett(k, her, der) {
    let a, b; try { a = JSON.parse(her); b = JSON.parse(der); } catch (e) { return her; } const obj = v => v && typeof v === "object" && !Array.isArray(v);
    if (Array.isArray(a) && Array.isArray(b) && [...a, ...b].every(x => obj(x) && x.id != null)) return JSON.stringify([...a, ...b.filter(x => !a.some(y => y.id === x.id))]); if (!obj(a) || !obj(b)) return her; const ut = { ...b, ...a };
    if (k === "skuff-fjell-v1" && a.v === b.v) { ut.rek = { ...b.rek, ...a.rek }; for (const i in b.rek || {}) if (a.rek && a.rek[i] && b.rek[i].t < a.rek[i].t) ut.rek[i] = b.rek[i]; ut.venner = { ...b.venner, ...a.venner }; }
    if (/-rom$/.test(k)) for (const i in b) if (a[i] && b[i].t > a[i].t) ut[i] = b[i]; return JSON.stringify(ut);
  }
  async function hentSpill() { const r = await fetch(LAGER + "&gjor=hent", { credentials: "include", cache: "no-store" }), d = await r.json(); if (!d.ok || !d.innlogget || d.bruker !== meg.id) throw Error("ikke innlogget"); return { versjon: d.versjon, deler: d.data && d.data.deler || {} }; }
  async function sendSpill(tving, igjen) {
    if (!PAA || !meg.id || !meta || meta.bruker !== meg.id || spillopptatt && !igjen) return; const nye = spillnokler().filter(endret); if (!nye.length || !tving && Date.now() - sistSendt < 10000) return; spillopptatt = true; sistSendt = Date.now();
    try {
      const fra = sendSpill.sist && sendSpill.sist.versjon === meta.versjon ? sendSpill.sist : await hentSpill(), deler = { ...fra.deler }, naa = Date.now(), ut = {}, skriv = {};
      for (const k of nye) { let t = hent(k); if (deler[k] && deler[k].tid !== meta.tid[k]) { const f = flett(k, t, deler[k].data); if (f !== t) { t = f; skriv[k] = f; } } deler[k] = { tid: naa, data: t }; ut[k] = t; }
      const body = JSON.stringify({ versjon: fra.versjon, data: { v: 1, deler } }), r = await fetch(LAGER + "&gjor=lagre", { method: "POST", credentials: "include", cache: "no-store", headers: { "Content-Type": "application/json" }, body, keepalive: document.visibilityState === "hidden" && body.length < 60000 }), d = await r.json().catch(() => ({}));
      if (r.status === 409 && !igjen) { sendSpill.sist = null; meta.versjon = -1; return await sendSpill(true, true); } if (!r.ok || !d.ok) { sistSendt = Date.now() + 3e5; return; }
      for (const k in ut) { if (skriv[k] && !rort) sett(k, skriv[k]); meta.sum[k] = sum(skriv[k] && rort ? hent(k) || "" : ut[k]); meta.tid[k] = naa; } meta.versjon = d.versjon; meta.ufullt = Object.keys(deler).some(k => SPILL.test(k) && deler[k].tid !== meta.tid[k]); sendSpill.sist = { versjon: d.versjon, deler }; skrivMeta(); document.dispatchEvent(new Event("konto-lagret"));
      const hva = [...new Set(nye.map(k => k.replace(/^skuff-|-v\d$/g, "")))].join(", "); if (!sendSpill.sagt) { sendSpill.sagt = true; logg("lagret", hva); }
    } catch (e) { } finally { spillopptatt = false; }
  }
  async function hentNytt(versjon) { // når siden åpnes: er det noe nyere på brukeren enn det som ligger her?
    meta = lesMeta(); if (!meta.bruker) meta.bruker = meg.id; if (meta.bruker !== meg.id) return; if (versjon && (versjon !== meta.versjon || meta.ufullt)) {
      try {
        const fra = await hentSpill(), nytt = []; meta.ufullt = false; sendSpill.sist = fra; for (const [k, d] of Object.entries(fra.deler)) { if (!SPILL.test(k) || typeof d.data !== "string" || d.tid === meta.tid[k] && hent(k) !== null) continue; const t = hent(k); if (t === d.data) { meta.sum[k] = sum(t); meta.tid[k] = d.tid; continue; } if (t !== null && meta.sum[k] !== undefined && endret(k)) continue; if (rort) { meta.ufullt = true; continue; } // i gang: tas neste gang siden åpnes
          const ny = t !== null && meta.sum[k] === undefined ? flett(k, d.data, t) : d.data; if (!sett(k, ny)) continue; meta.sum[k] = sum(d.data); meta.tid[k] = d.tid; if (ny !== t) nytt.push(k); }
        meta.versjon = fra.versjon; skrivMeta(); let sist = 0; try { sist = +sessionStorage.getItem("skuff-spill-lastet") || 0; if (nytt.length && Date.now() - sist > 20000 && OMR !== "konto") { sessionStorage.setItem("skuff-spill-lastet", Date.now()); location.reload(); return; } } catch (e) { }
      } catch (e) { return; }
    } skrivMeta(); sendSpill(true);
  }

  /* ---------- forsiden viser bare det man har tilgang til ---------- */
  function forside() {
    document.querySelectorAll("[data-konto-navn]").forEach(e => { e.textContent = meg.id ? meg.navn || "Konto" : "Logg inn"; }); if (OMR !== "" || !meg.id || meg.status !== "aktiv" || meg.admin || meg.omraader.includes("alt") || !MUR) return;
    document.querySelectorAll('main li a[href^="/"]').forEach(a => { const o = MUR.omraadeFor(a.getAttribute("href")); a.parentElement.hidden = !!o && o !== "konto" && !meg.omraader.includes(o); });
  }
  function varsel() { // sier fra én gang per enhet at det finnes kontoer, og at det logges
    if (meg.id || hent("skuff-konto-sett") || !MUR || !/^(ok|egen)$/.test(MUR.svar) || !["/", "/spill/", "/tilbud/", "/bokstaver/", "/skolen/"].includes(location.pathname)) return; stil(); const v = el("div", "ko-varsel"); v.setAttribute("role", "region"); v.setAttribute("aria-label", "Om konto og logg"); const a = el("a", "", "Logg inn"), b = knapp("Ikke nå", "", () => { sett("skuff-konto-sett", "1"); v.remove(); }); a.href = "/konto/"; a.onclick = () => sett("skuff-konto-sett", "1"); v.append(el("p", "", "skuff.no har fått kontoer. Logg inn, så følger spillene deg på alle enheter. Det som skjer her, blir logget, og eieren kan se det."), a, b); document.body.append(v);
  }

  // id: gjør at et parti som allerede er meldt, ikke meldes igjen når siden lastes på nytt
  function resultat(spill, tekst, data, id) {
    if (!PAA) return; if (id) { const k = sum(spill + "|" + id); let sett_ = lesJ("skuff-resultat-sett", []); if (!Array.isArray(sett_)) sett_ = []; if (sett_.includes(k)) return; sett("skuff-resultat-sett", JSON.stringify([...sett_, k].slice(-40))); }
    logg("resultat", tekst, { spill, ...data });
  }

  async function start() {
    if (MUR && PAA) MUR.vedVis = visMur; const klar = () => { forside(); if (PAA && MUR && MUR.boks) visMur(); }; if (document.readyState === "loading") addEventListener("DOMContentLoaded", klar); else klar(); if (!PAA) return;
    for (const h of ["pointerdown", "keydown"]) addEventListener(h, () => { rort = true; }, { once: true, capture: true }); if (!PRIVAT.includes(OMR)) document.addEventListener("click", trykk, true); addEventListener("error", e => { if (e.message) logg("feil", e.message + (e.filename ? " (" + e.filename.split("/").slice(3).join("/").split("?")[0] + ":" + e.lineno + ")" : "")); });
    document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") { siden = Date.now(); return; } if (siden) { synlig += Date.now() - siden; siden = 0; } tomKo(true); sendSpill(true); }); addEventListener("pagehide", () => tomKo(true)); setInterval(() => { if (document.visibilityState === "visible") sendSpill(); }, 5000); setInterval(() => { if (document.visibilityState === "visible") tomKo(); }, 30000);
    try { const v = MUR ? MUR.svar : "", d = await kall("hvem&side=" + encodeURIComponent(location.pathname) + "&enhet=" + enhet + "&via=" + (v === "ok" ? "pin" : v === "egen" ? "spillkode" : MUR ? "" : "aapen") + (MUR && !/^(ok|egen)$/.test(v) ? "&laast=1" : "")); besok = d.besok || 0; husk(d); if (vurder()) return; forside(); if (meg.id && (!MUR || /^(ok|egen)$/.test(MUR.svar))) hentNytt(d.spill); varsel(); } catch (e) { }
  }
  start();
  return { API, NAVN, enhet, kall, skjema, loggUt, logg, hvem: () => meg, husk, el, knapp, lagreNaa: () => sendSpill(true), resultat };
})();
