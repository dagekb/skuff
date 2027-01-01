/* ============================================================
   Den felles kontoen på skuff.no

   Lastes av pinmur.js på alle sidene, og av /konto/ og /slektstre/ direkte. Brukeren er den samme som på
   ønskelisten. Tjenesten er webhotell/onskeliste/brukerkonto.php (konto, tilgang, resultater) og lager.php (app=spill).

   1. Hvem er dette? Svaret lagres som «skuff-konto», og pinmur.js bruker det til å slippe inn eller stenge.
   2. Spillene lagres på brukeren: alt i localStorage som passer med SPILL. Lærespillene for barn har sin egen
      fletting (barn/synk.js). Bytter man bruker på en enhet, legges den forriges spill til side.
   3. Resultatene fra ferdige spill huskes på brukeren: window.KONTO?.resultat("sjakk", "Vant …", {…}).
   4. Flere kontoer kan være pålogget på samme enhet, og KONTO.velger() bytter mellom dem. Under 18 år: se «skjult» i svaret fra tjenesten.
   5. Profiler: en voksen kan lage konto selv på barnas sider, og profiler til seg selv og barna på /konto/#profiler. En profil er en egen
      bruker for alt som lagres, men har ikke eget passord. «av» er sidene den voksne har slått av.
   Besøk, tid og trykk registreres IKKE. Alt her er til for at folk skal finne igjen det de gjorde sist.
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
  const NAVN = { spill: "Spill", voksenspill: "Spill 18+", barn: "Barnas side", skolen: "Skolen", skriveboka: "Skriveboka", tegnebrettet: "Tegnebrettet", oppskrifter: "Barnas kokebok", pianoboka: "Pianoboka", gitarboka: "Gitarboka", floyteboka: "Fløyteboka",
    bokstaver: "Bokstaver", tilbud: "Tilbud", kino: "Kino og teater", livsplanleggeren: "Livsplanleggeren", matplan: "Matplan", pengeplan: "Pengeplan", huset: "Huset", slektstre: "Slektstre", trading: "Trading" };
  // Barnas sider er åpne for alle voksne med konto, og profilene deres. Må være lik KO_BARNA og KO_FIGURER i app/konto.php.
  const BARNA = ["spill", "barn", "skolen", "skriveboka", "tegnebrettet", "oppskrifter", "pianoboka", "gitarboka", "floyteboka", "bokstaver"];
  const FIGURER = { rev: "🦊", bamse: "🐻", kanin: "🐰", katt: "🐱", hund: "🐶", love: "🦁", ape: "🐵", panda: "🐼", gris: "🐷", pingvin: "🐧", enhjorning: "🦄", dino: "🦖", drage: "🐲", blekksprut: "🐙", robot: "🤖", hjerte: "❤️" };
  const el = (tagg, klasse, tekst) => { const e = document.createElement(tagg); if (klasse) e.className = klasse; if (tekst != null) e.textContent = tekst; return e; };

  // Rydder etter den første utgaven, som førte logg.
  ["skuff-enhet-id", "skuff-konto-sett", "skuff-logg-ko"].forEach(k => sett(k));

  const som = () => meg.id ? "&som=" + meg.id : ""; // hvem siden tror den lagrer for. Tjenesten sier nei hvis noen har byttet i en annen fane.
  async function kall(gjor, data) {
    let r; try { r = await fetch(API + "?gjor=" + gjor + (data ? som() : ""), { credentials: "include", cache: "no-store", ...(data ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) } : {}) }); } catch (e) { throw Error("Fikk ikke kontakt. Sjekk nettet og prøv igjen."); }
    const d = await r.json().catch(() => null); if (!d || !d.ok) throw Object.assign(Error(d && d.feil || "Noe gikk galt. Prøv igjen."), { passord: !!(d && d.passord) }); return d;
  }

  /* ---------- hvem er dette? ---------- */
  const KO = "skuff-resultat-ko"; let meg = lesJ("skuff-konto", {}), runde = 0;
  // Resultater som ikke er sendt ennå, ligger per bruker, så de aldri havner hos den neste.
  function hentKo(id) { let m = lesJ(KO, {}); if (Array.isArray(m)) m = {}; const u = id && m[id] || []; delete m[id]; sett(KO, Object.keys(m).length ? JSON.stringify(m) : null); return u; }
  function gjemKo() { if (!meg.id) return; const alt = ko; hentKo(meg.id); if (alt.length) sett(KO, JSON.stringify({ ...lesJ(KO, {}), [meg.id]: alt })); }
  let ko = hentKo(meg.id);
  function husk(d) {
    const id = d.innlogget ? d.id : 0; if (id !== (meg.id || 0)) { gjemKo(); ko = hentKo(id); if (meg.under18) sett("skuff_pin"); try { ["skuff-spill-lastet", "skuff-synk-lastet"].forEach(k => sessionStorage.removeItem(k)); } catch (e) { } } // etter en på under 18 må pinkoden tastes på nytt
    meg = { id, navn: d.navn || "", status: d.status || "", admin: !!d.admin, eier: !!d.eier, omraader: d.omraader || [], mangler: !!d.mangler, under18: !!d.under18, voksen: !!d.voksen, skjult: d.skjult || [], av: d.av || [], profil: !!d.profil, figur: d.figur || "", bedt: !!d.bedt, bare: !!d.innlogget && !d.admin && (d.omraader || []).every(o => BARNA.includes(o)), kontoer: d.kontoer || [], pin: d.pin !== undefined ? d.pin : meg.pin };
    sett("skuff-konto", JSON.stringify(meg)); if (id) byttBruker(id); document.dispatchEvent(new Event("konto"));
  }
  // Har noen byttet konto i en annen fane, starter denne på nytt. Det siden har i minnet, hører til den forrige og skal ikke lagres.
  // Ikke på Trading: der kan det gå ekte handel, og ingenting av det lagres på kontoen.
  function paaNytt() { try { Storage.prototype.setItem = () => { }; } catch (e) { } location.reload(); }
  function gaaTil(sti) { try { Storage.prototype.setItem = () => { }; } catch (e) { } location.href = sti; }
  function sjekkByttet() { const d = lesJ("skuff-konto"); if (PAA && d && OMR !== "trading" && (d.id || 0) !== (meg.id || 0)) paaNytt(); }
  // Slapp vi inn på feil grunnlag, eller har tilgangen endret seg, lastes siden på nytt. Høyst fire ganger på 15 sekunder, så det aldri går i ring.
  function vurder() {
    if (!MUR) return false; const ny = MUR.avgjor(), inne = MUR.inne; if (inne(ny) === inne(MUR.svar)) { if (ny !== MUR.svar && !inne(ny)) { MUR.svar = ny; visMur(); } return false; }
    let sist = []; try { sist = JSON.parse(sessionStorage.getItem("skuff-konto-lastet") || "[]").filter(t => Date.now() - t < 15000); sessionStorage.setItem("skuff-konto-lastet", JSON.stringify([...sist, Date.now()])); } catch (e) { } if (sist.length > 3) return false; location.reload(); return true;
  }

  /* ---------- skjemaene for å logge inn og lage konto, på muren og på /konto/ ---------- */
  const STIL = `.ko{text-align:left;font:17px/1.45 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}.ko form{display:grid;gap:12px;margin:0}.ko label{display:grid;gap:4px;font-size:15px;font-weight:600}
.ko input{width:100%;box-sizing:border-box;min-height:48px;padding:10px 12px;border:1px solid var(--pm-dempet,var(--muted));border-radius:10px;background:var(--pm-kort,var(--card));color:var(--pm-fg,var(--fg));font:inherit;font-size:17px;font-weight:400;user-select:text;-webkit-user-select:text}
.ko .ko-kn{min-height:48px;width:100%;padding:10px 16px;border:1px solid var(--pm-knapp,var(--knapp));border-radius:10px;background:var(--pm-knapp,var(--knapp));color:var(--pm-paa,var(--paa));font:inherit;font-weight:700;cursor:pointer}.ko .ko-kn:disabled{opacity:.6}
.ko .ko-kn.lys{background:none;color:var(--pm-fg,var(--fg));border-color:var(--pm-dempet,var(--muted))}.ko .ko-lenker{display:flex;flex-wrap:wrap;justify-content:center;gap:4px 18px;margin-top:10px}
.ko .ko-l{min-height:44px;padding:0 4px;display:inline-flex;align-items:center;border:0;background:none;color:var(--pm-fg,var(--fg));font:inherit;font-weight:600;text-decoration:underline;text-underline-offset:3px;cursor:pointer}
.ko .ko-feil{margin:0;min-height:0;color:var(--pm-feil,var(--feil));font-weight:600}.ko .ko-feil:empty{display:none}.ko .ko-to{display:grid;grid-template-columns:1fr 1fr;gap:10px}.ko .ko-to>*{min-width:0}.ko .ko-t{margin:0 0 14px;color:var(--pm-fg,var(--fg));text-align:center}
.ko .ko-liten{margin:14px 0 0;font-size:14px;color:var(--pm-dempet,var(--muted));text-align:center}.ko :focus-visible{outline:3px solid var(--pm-aksent,var(--accent));outline-offset:2px}
.ko input[type=date]{-webkit-appearance:none;appearance:none;display:block;text-align:left}.ko input::-webkit-date-and-time-value{text-align:left}
.ko-kontoer{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:minmax(0,1fr);gap:8px}.ko-kontoer form{margin:10px 0 6px}
.ko .ko-konto{width:100%;min-height:56px;display:flex;align-items:center;gap:12px;padding:8px 14px 8px 10px;border:1px solid var(--pm-linje,var(--line));border-radius:12px;background:var(--pm-kort,var(--card));color:var(--pm-fg,var(--fg));font:inherit;text-align:left;cursor:pointer}
.ko .ko-konto:hover{border-color:var(--pm-dempet,var(--muted))}.ko .ko-konto[aria-current]{border-color:var(--pm-aksent,var(--accent));box-shadow:inset 0 0 0 1px var(--pm-aksent,var(--accent));cursor:default}
.ko-konto i{flex:none;width:38px;height:38px;border-radius:50%;display:grid;place-items:center;background:var(--pm-linje,var(--line));font-style:normal;font-weight:700}.ko-konto b{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ko-konto small{flex:none;font-size:14px;color:var(--pm-dempet,var(--muted))}.ko-konto i.fig{font-size:24px;line-height:1}
.ko-fam{list-style:none;margin:0 0 14px;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(104px,1fr));gap:10px}.ko-fam li{min-width:0}.ko-famform:empty{display:none}.ko-famform{margin:0 0 14px}
.ko .ko-hode{width:100%;height:100%;min-height:124px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;padding:10px 6px;border:1px solid var(--pm-linje,var(--line));border-radius:16px;background:var(--pm-kort,var(--card));color:var(--pm-fg,var(--fg));font:inherit;cursor:pointer}.ko .ko-hode:hover{border-color:var(--pm-dempet,var(--muted))}
.ko-hode i{width:64px;height:64px;border-radius:50%;display:grid;place-items:center;background:var(--pm-linje,var(--line));font-style:normal;font-weight:700;font-size:26px;line-height:1}.ko-hode i.fig{font-size:38px}.ko-hode b{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:16px}.ko-hode small{font-size:13px;color:var(--pm-dempet,var(--muted))}
.ko .ko-hode[aria-current]{border-color:var(--pm-aksent,var(--accent));box-shadow:inset 0 0 0 1px var(--pm-aksent,var(--accent));cursor:default}.ko .ko-ny{margin-top:12px}.ko .ko-liten a{color:inherit}
.ko-ark{box-sizing:border-box;width:min(400px,calc(100% - 32px));max-height:calc(100dvh - 48px);overflow-y:auto;margin:auto;padding:20px;border:1px solid var(--pm-linje,var(--line));border-radius:16px;background:var(--pm-bg,var(--bg));color:var(--pm-fg,var(--fg));box-shadow:0 12px 40px rgba(0,0,0,.25);animation:none;transform:none;font:17px/1.45 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;text-align:left}.ko-ark::backdrop{backdrop-filter:none;background:rgba(20,15,10,.55)}
.ko-ark h2{margin:0;padding:0;font:700 20px/1.3 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;letter-spacing:-.01em;text-transform:none;color:inherit}.ko-ark header{display:flex;justify-content:space-between;align-items:center;margin:0 0 12px;padding:0}.ko-ark .ko-kontoer,.ko-ark li{margin:0;padding:0}.ko-ark .ko-lukk{width:44px;height:44px;margin:-6px -8px -6px 0;border:0;border-radius:50%;background:none;color:inherit;font-size:24px;line-height:1;cursor:pointer}`;
  let harStil = false; const stil = () => { if (harStil) return; harStil = true; const s = el("style"); s.textContent = STIL; document.head.append(s); };
  const knapp = (tekst, klasse, gjor) => { const b = el("button", klasse, tekst); b.type = "button"; b.onclick = gjor; return b; };
  // tegner «Logg inn» i sted, og bytter til «Lag konto» og tilbake. ferdig(svaret, ny). valg: { ny: true begynner med ny konto, ord: «bruker» i stedet for «konto», tekst: linja under,
  // vist: f(ny) når skjemaet er tegnet, topp: f(ny) gir teksten over, stor: «Lag konto» som en stor knapp }
  function skjema(sted, ferdig, mer = [], valg = {}) {
    stil(); let ny = !!valg.ny; const ord = valg.ord || "konto"; const felt = (navn, tekst, type, auto) => { const l = el("label", "", tekst), i = el("input"); i.name = navn; i.type = type; i.autocomplete = auto; i.required = true; i.maxLength = 190; if (type === "text" && navn === "epost") { i.autocapitalize = "none"; i.spellcheck = false; i.inputMode = "email"; } l.append(i); return l; };
    const tegn = fokus => {
      const f = el("form"), feil = el("p", "ko-feil"), kn = el("button", "ko-kn", ny ? "Lag " + ord : "Logg inn"); feil.setAttribute("role", "alert");
      if (ny) { const to = el("div", "ko-to"); to.append(felt("fornavn", "Fornavn", "text", "given-name"), felt("etternavn", "Etternavn", "text", "family-name")); f.append(to, felt("epost", "E-post", "email", "email"), datofelt(), felt("passord", "Passord, minst 8 tegn", "password", "new-password")); f.passord.minLength = 8; }
      else f.append(felt("epost", "E-post eller brukernavn", "text", "username"), felt("passord", "Passord", "password", "current-password"));
      f.append(feil, kn); f.onsubmit = async e => { e.preventDefault(); feil.textContent = ""; kn.disabled = true; kn.textContent = "Et øyeblikk …"; try { await lever(); const d = await kall(ny ? "ny" : "inn", { ...Object.fromEntries(new FormData(f)), omraade: OMR }); runde++; husk(d); ferdig(d, ny); } catch (x) { feil.textContent = x.message; kn.disabled = false; kn.textContent = ny ? "Lag " + ord : "Logg inn"; } };
      const l = el("div", "ko-lenker"), bytte = knapp(ny ? "Jeg har en " + ord : "Lag " + ord, valg.stor && !ny ? "ko-kn lys ko-ny" : "ko-l", () => { ny = !ny; tegn(true); }); if (!valg.stor || ny) l.append(bytte); if (!ny) { const g = el("a", "ko-l", "Glemt passord?"); g.href = ROT + "/glemtpassord/?til=konto"; l.append(g); } for (const m of mer) l.append(m());
      sted.classList.add("ko"); const under = el("p", "ko-liten", valg.tekst || "Kontoen gjelder hele skuff.no og ønskelisten, og husker spillene dine til neste gang."); if (ny) { const p = el("a", "", "Hva vi lagrer"); p.href = ROT + "/personvern/"; under.append(" ", p); } sted.replaceChildren(...(valg.topp ? [el("p", "ko-t", valg.topp(ny))] : []), f, ...(valg.stor && !ny ? [bytte] : []), l, under); if (valg.vist) valg.vist(ny); if (fokus) f.querySelector("input").focus();
    }; tegn(false);
  }

  /* ---------- fødselsdatoen ---------- */
  function datofelt() { const l = el("label", "", "Fødselsdato"), i = el("input"); i.name = "fodt"; i.type = "date"; i.autocomplete = "bday"; i.required = true; i.min = new Date().getFullYear() - 119 + "-01-01"; i.max = new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10); l.append(i); return l; }
  function fodtskjema(ferdig) {
    stil(); const f = el("form"), feil = el("p", "ko-feil"), kn = el("button", "ko-kn", "Lagre"); feil.setAttribute("role", "alert"); f.append(datofelt(), feil, kn);
    f.onsubmit = async e => { e.preventDefault(); feil.textContent = ""; kn.disabled = true; try { const d = await kall("fodt", { fodt: f.fodt.value }); husk(d); ferdig(d); } catch (x) { feil.textContent = x.message; kn.disabled = false; } }; return f;
  }

  /* ---------- flere kontoer på samme enhet ---------- */
  const lever = () => Promise.all([sendSpill(true), tomKo(true), window.SYNK && /^(ok|feil)$/.test(SYNK.status()) ? Promise.race([SYNK.oppdater(), new Promise(r => setTimeout(r, 2500))]) : 0]).catch(() => { }); // det siste til den som er inne, før noen andre tar over
  async function bytt(id, passord) { await lever(); const d = await kall("bytt", passord ? { id, passord } : { id }); runde++; husk(d); OMR === "konto" && d.profil && d.under18 ? gaaTil(d.av.includes("barn") ? "/" : "/barn/") : paaNytt(); }
  const hode = k => { const i = el("i", FIGURER[k.figur] ? "fig" : "", FIGURER[k.figur] || (k.navn || "?").trim()[0].toUpperCase()); i.setAttribute("aria-hidden", "true"); return i; };
  // Passordet til den voksne, når noen under 18 vil bytte til en voksen
  function passordskjema(k) {
    const f = el("form"), lb = el("label", "", "Passordet til " + (k.passord || k.navn)), i = el("input"), fe = el("p", "ko-feil"), kn = el("button", "ko-kn", "Bytt til " + k.navn); i.type = "password"; i.name = "passord"; i.autocomplete = "current-password"; i.required = true; fe.setAttribute("role", "alert"); lb.append(i); f.append(lb, fe, kn);
    f.onsubmit = async e => { e.preventDefault(); fe.textContent = ""; kn.disabled = true; try { await bytt(k.id, i.value); } catch (x) { fe.textContent = x.message; kn.disabled = false; i.select(); } }; return f;
  }
  // Kontoen og profilene som store knapper med dyr. velg: den som er i bruk, kan også trykkes («Hvem er det?» rett etter innlogging)
  function familie(velg) {
    const alle = (meg.kontoer || []).filter(k => k.familie); if (!alle.length) return null; const ul = el("ul", "ko-fam"), fo = el("div", "ko-famform"), feil = el("p", "ko-feil"); feil.setAttribute("role", "alert");
    for (const k of [meg, ...alle].sort((a, b) => a.profil - b.profil || a.id - b.id)) {
      const li = el("li"), b = knapp("", "ko-hode", null), naa = k.id === meg.id, sm = el("small", "", naa && !velg ? "I bruk nå" : k.laast ? "Passord" : ""); b.append(hode(k), el("b", "", k.navn), ...(sm.textContent ? [sm] : [])); li.append(b); ul.append(li); if (naa) { if (velg) b.onclick = paaNytt; else b.setAttribute("aria-current", "true"); continue; }
      const spor = () => { const f = passordskjema(k); fo.replaceChildren(f); f.querySelector("input").focus(); };
      b.onclick = async () => { feil.textContent = ""; fo.replaceChildren(); if (k.laast) return spor(); b.disabled = true; try { await bytt(k.id); } catch (x) { b.disabled = false; if (x.passord) spor(); else feil.textContent = x.message; } };
    } return [ul, feil, fo];
  }
  // Rett etter innlogging på en låst side: hvem i familien er det som sitter her?
  function etterInn(sted) { return (d, ny) => { if (ny && BARNA.includes(OMR) && d.voksen) return gaaTil("/konto/#profiler"); const f = familie(true); if (!f) return paaNytt(); sted.replaceChildren(el("p", "ko-t", "Hvem er det som skal bruke siden?"), ...f); }; }
  function kontoliste(sted, mer = []) { // hvem som er pålogget her. mer: flere lenker under listen
    stil(); const ul = el("ul", "ko-kontoer"), feil = el("p", "ko-feil"), l = el("div", "ko-lenker"); feil.setAttribute("role", "alert");
    const rad = (k, naa) => {
      const li = el("li"), b = knapp("", "ko-konto", null); b.append(hode(k), el("b", "", k.navn), el("small", "", naa ? "I bruk nå" : k.laast ? "Passord" : "")); li.append(b); if (naa) { b.setAttribute("aria-current", "true"); return li; }
      const spor = () => { // en voksen konto, åpnet fra en på under 18
        if (li.children[1]) return li.children[1].remove(); ul.querySelectorAll("form").forEach(x => x.remove()); const f = passordskjema(k); li.append(f); f.querySelector("input").focus();
      };
      b.onclick = async () => { feil.textContent = ""; if (k.laast) return spor(); b.disabled = true; b.lastChild.textContent = "Bytter …"; try { await bytt(k.id); } catch (x) { b.disabled = false; b.lastChild.textContent = ""; if (x.passord) spor(); else feil.textContent = x.message; } }; return li;
    };
    const fam = meg.id ? familie() : null, barn = meg.profil && meg.under18; if (meg.id && !fam) ul.append(rad(meg, true)); ul.append(...(meg.kontoer || []).filter(k => !fam || !k.familie).map(k => rad(k)));
    if (!barn) l.append(knapp(meg.id ? "Legg til konto" : "Bruk en annen konto", "ko-l", () => { skjema(sted, paaNytt, [() => knapp("Avbryt", "ko-l", () => kontoliste(sted, mer))]); sted.querySelector("input").focus(); })); for (const m of mer) l.append(m());
    sted.classList.add("ko"); sted.replaceChildren(...(fam || []), ...(ul.firstChild ? [ul] : []), feil, l);
  }
  function velger() { // åpnes fra navnet på forsiden og kontosiden, og fra låsen
    stil(); const d = el("dialog", "ko-ark"), h = el("header"), lukk = knapp("×", "ko-lukk", () => d.close()), inni = el("div"), ut = alle => async () => { try { if (await loggUt(alle)) paaNytt(); } catch (e) { inni.querySelector(".ko-feil").textContent = e.message; } }; const fam = (meg.kontoer || []).some(k => k.familie), barn = meg.profil && meg.under18, tittel = fam ? "Hvem er det?" : "Bytt konto", lenke = (t, sti) => () => { const a = el("a", "ko-l", t); a.href = sti; return a; }; lukk.setAttribute("aria-label", "Lukk"); d.setAttribute("aria-label", tittel); h.append(el("h2", "", tittel), lukk);
    // Et barn kan bytte profil, men ikke logge ut: da måtte den voksne ha logget inn på nytt
    kontoliste(inni, [...(OMR === "konto" || MUR && MUR.boks ? [] : [lenke("Min konto", "/konto/")]), ...(meg.voksen && !meg.profil && OMR !== "konto" ? [lenke(fam ? "Profiler" : "Lag profiler til barna", "/konto/#profiler")] : []), ...(barn ? [] : [() => knapp("Logg ut", "ko-l", ut(false)), ...((meg.kontoer || []).some(k => !k.familie) ? [() => knapp("Logg ut alle", "ko-l", ut(true))] : [])])]);
    d.append(h, inni); d.onclick = e => { if (e.target === d) d.close(); }; d.onclose = () => d.remove(); (document.getElementById("pinmur") || document.body).append(d); d.showModal();
  }

  /* ---------- muren (pinmur.js lager den, her fylles den) ---------- */
  async function loggUt(alle) {
    await lever(); if (["livsplan_sky", "matplan_sky", "penger_sky"].some(k => (lesJ(k, {}) || {}).ulagret) && !confirm("Noen endringer i Livsplanleggeren er ikke lagret ennå, og blir borte. Logge ut likevel?")) return false;
    const d = await kall("ut", alle ? { alle: true } : {}); runde++; ["livsplan_v1", "livsplan_sky", "livsplan_vaer", "matplan_v1", "matplan_sky", "penger_v1", "penger_sky", "lpl_merke", "lpl_monster", "lpl_laast", "lpl_laas_feil", "lpl_varsling", "lpl_inn"].forEach(k => sett(k)); husk({ innlogget: false, kontoer: d.kontoer }); return true;
  }
  function visMur() {
    if (!MUR || !MUR.boks) return; stil(); const b = MUR.boks, s = MUR.svar, p = MUR.pin && meg.pin !== false, pinl = () => knapp("Bruk pinkode", "ko-l", () => MUR.visPin()), byttk = () => knapp(meg.profil ? "Bytt profil" : "Bytt konto", "ko-l", velger), tilBarn = BARNA.includes(OMR) || meg.bare || meg.profil && meg.under18, hjem = klasse => tilBarn && !MUR.kan("barn") ? "" : knapp(tilBarn ? "Til Barnas side" : "Til forsiden", klasse || "ko-l", () => { location.href = tilBarn ? "/barn/" : "/"; });
    MUR.visKonto(); b.className = "pm-konto ko";
    const barna = BARNA.includes(OMR);
    if (s === "inn") return (meg.kontoer || []).length ? kontoliste(b, p ? [pinl] : []) : skjema(b, etterInn(b), p ? [pinl] : [], !barna ? {} : { stor: true, tekst: "Kontoen er gratis og uten reklame.",
      topp: ny => ny ? "En voksen lager kontoen. Etterpå lager du en profil til hvert barn, og bestemmer hva hver av dem skal ha tilgang til." : "Her kan barna leke, lære, tegne og spille. En voksen lager en gratis konto, og en profil til hvert barn." });
    const t = el("p", "ko-t"), l = el("div", "ko-lenker"), kn = [];
    if (s === "fodt") { t.textContent = `Hei, ${meg.navn}! Når er du født?`; const f = fodtskjema(paaNytt); f.insertBefore(el("p", "ko-liten", "Noen sider er bare for dem over 18 år. Du kan ikke endre datoen selv etterpå."), f.lastChild); l.append(byttk()); return b.replaceChildren(t, f, l); }
    if (s === "ung") { t.textContent = `${NAVN[OMR] || "Denne siden"} er bare for dem over 18 år.`; l.append(hjem(), byttk()); return b.replaceChildren(t, l); }
    if (s === "av") { t.textContent = `${NAVN[OMR] || "Denne siden"} er slått av for ${meg.navn}. Den voksne kan slå det på igjen på kontosiden.`; l.append(hjem(), byttk()); return b.replaceChildren(t, l); }
    if (s === "venter" && barna && meg.under18) { t.textContent = `Hei, ${meg.navn}! Be en voksen lage en konto her. Da kan de lage en profil til deg.`; l.append(...(p ? [pinl()] : []), byttk()); return b.replaceChildren(t, l); }
    if (s === "nekt" && meg.bare) { t.textContent = `Hei, ${meg.navn}! Kontoen din gjelder for Barnas side.`; l.append(byttk()); return b.replaceChildren(t, hjem("ko-kn"), l); } // de som lager konto selv, slipper ikke inn på resten av skuff.no
    if (s === "nekt" && meg.profil) { t.textContent = `${NAVN[OMR] || "Denne siden"} er ikke med i kontoen deres.`; l.append(hjem(), byttk()); return b.replaceChildren(t, l); }
    if (s === "nekt") { t.textContent = `Hei, ${meg.navn}! Du har ikke tilgang til ${NAVN[OMR] || "denne siden"}.`; const be = knapp("Be om tilgang", "ko-kn", async () => { be.disabled = true; try { await kall("be", { omraade: OMR }); be.textContent = "Eieren har fått beskjed"; } catch (e) { be.disabled = false; be.textContent = e.message; } }); kn.push(be); l.append(hjem()); }
    else if (s === "sperret") t.textContent = "Kontoen din er stengt for skuff.no. Snakk med eieren hvis det er feil.";
    else { t.textContent = meg.eier ? `Hei, ${meg.navn}! Bekreft at adressen er din, så får du adminrettigheter.` : `Hei, ${meg.navn}! Eieren må slippe deg inn først. Vi har sagt fra.`; if (meg.eier) kn.push(knapp("Gå til kontoen min", "ko-kn", () => { location.href = "/konto/"; })); else { if (meg.status === "ny") kall("be", {}).catch(() => { }); kn.push(knapp("Sjekk igjen", "ko-kn", () => location.reload())); } if (p) l.append(pinl()); }
    l.append(byttk()); b.replaceChildren(t, ...kn, l);
  }

  /* ---------- resultatene ---------- */
  let sender = false;
  // Det som skal sendes, ligger i minnet. Uten nett legges det i nettleseren til neste gang. Tas ut av køen før det sendes, så ingenting kommer to ganger.
  async function tomKo(slutt) {
    if (!PAA || !meg.id || !ko.length || sender && !slutt) return; if (slutt && navigator.onLine === false) return void gjemKo(); sender = true; const del = ko.splice(0, 40), naa = Date.now(), hvem = meg.id; let bra = false;
    try { const r = await fetch(API + "?gjor=resultat" + som(), { method: "POST", credentials: "include", keepalive: !!slutt, headers: { "Content-Type": "text/plain" }, body: JSON.stringify({ resultater: del.map(({ t, ...h }) => ({ ...h, alder: Math.max(0, Math.round((naa - t) / 1000)) })) }) }); bra = r.ok || r.status === 400; } catch (e) { }
    sender = false; if (bra && hvem === meg.id && hent(KO)) gjemKo(); if (!bra && hvem === meg.id) { ko = [...del, ...ko].slice(-300); if (slutt) gjemKo(); }
  }
  // id: gjør at et parti som allerede er meldt, ikke meldes igjen når siden lastes på nytt
  function resultat(spill, tekst, data, id) {
    if (!PAA || !meg.id) return; if (id) { const k = sum(meg.id + "|" + spill + "|" + id); let sett_ = lesJ("skuff-resultat-sett", []); if (!Array.isArray(sett_)) sett_ = []; if (sett_.includes(k)) return; sett("skuff-resultat-sett", JSON.stringify([...sett_, k].slice(-40))); }
    ko.push({ tekst: String(tekst || "").slice(0, 200), side: location.pathname, t: Date.now(), data: { spill, ...data } }); setTimeout(tomKo, 300);
  }

  /* ---------- spillene lagres på brukeren ---------- */
  const SPILL = /^(skuff-(sjakk-v1|sjakk-rom|mine-v1|mine-rom|fjell-v1|puslespill-paagar|skrivebok-mine-v1|skrivebok-verk-v1|boker-v1|oppskrifter-v1|tegnebrettet)|spill-meg|imp-(brukt|poeng|set)|(hva|panto|reak|sou|skatt|dans|gruppe|par)-set|(gruppe|par)-egne|tilbud-(handleliste|kjeder|slag|sorter)|kino-(alder|barn|sted|visning)|(kjent|mest|sou|v)-spillere|mest-poeng|panto-lag|v-(bombe|konge|sod|18|krydret)|tegnebrett-(innst|leksjoner|dagens|emne|nivaa)|sr-stil|skolen-trinn|huset-(innst|kval)|slekt-bok-\w+|skuff-bok-[a-z0-9-]+)$/;
  const BARN = ["skuff-skatt-v1", "skuff-stjernereisen-v1", "skuff-skrivebok-v1", "skuff-pianobok-v1", "skuff-gitarbok-v1", "skuff-floytebok-v1", "skuff-mindag-v1", "skuff-puslespill-v1", "skuff-flagg-v1", "skuff-matte-v1", "skuff-reven-v1", "skuff-vende-v1", "skuff-is-v1", "skuff-let-v1"]; // flettes av barn/synk.js. Må være lik NOKLER der, ellers følger tallene med til den neste på enheten
  // Lærebøkene leser lageret på nytt for hver endring, så det andre enheter har skrevet, kan legges inn også mens noen leser
  const LEVENDE = /^skuff-(bok-[a-z0-9-]+|boker-v1)$/, meld = l => l.length && document.dispatchEvent(new CustomEvent("konto-hentet", { detail: l }));
  const META = "skuff-spill-synk", sum = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = (h * 33 ^ s.charCodeAt(i)) >>> 0; return h + "." + s.length; };
  const spillnokler = () => { const u = []; try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (SPILL.test(k)) u.push(k); } } catch (e) { } return u; };
  let meta = null, rort = false, spillopptatt = false, sistSendt = 0; const lesMeta = () => { const m = lesJ(META, {}); return { bruker: m.bruker || 0, versjon: m.versjon || 0, ufullt: !!m.ufullt, sum: m.sum || {}, tid: m.tid || {} }; }, skrivMeta = () => sett(META, JSON.stringify(meta));
  const endret = k => { const t = hent(k); return t !== null && t.length < 700000 && meta.sum[k] !== sum(t); };

  // En annen bruker på samme enhet: det som ligger her, hører til den forrige. Det legges til side og kommer tilbake når de logger inn igjen.
  function byttBruker(id) {
    let byttet = false; if (!PAA) return; const GR = [[META, spillnokler, 0], ["skuff-synk", () => BARN, 0], ["livsplan_sky", () => ["livsplan_v1", "livsplan_vaer", "lpl_merke", "lpl_monster", "lpl_laast", "lpl_laas_feil"], 1], ["matplan_sky", () => ["matplan_v1"], 1], ["penger_sky", () => ["penger_v1"], 1]];
    for (const [m, nokler, privat] of GR) {
      const gml = lesJ(m, {}), eier = +gml.bruker || 0; const gjemt = "skuff-gjemt-" + id + "-" + m, tilbake = () => { const mine = lesJ(gjemt); if (!mine) return; Object.entries(mine).forEach(([k, v]) => hent(k) === null && sett(k, v)); sett(gjemt); byttet = true; };
      if (!eier) tilbake(); if (!eier || eier === id) continue; const alle = [m, ...nokler()].filter(k => hent(k) !== null), pakke = {}; let ta = privat && !gml.ulagret ? alle.filter(k => /^lpl_(monster|laast|laas_feil)$/.test(k)) : alle; // skjermlåsen finnes bare her, planene ligger på brukeren
      if (m === META) { meta = lesMeta(); ta = alle.filter(k => k !== m && endret(k)); if (ta.length) pakke[m] = JSON.stringify({ bruker: eier, versjon: -1 }); } // resten ligger alt på brukeren, og hentes derfra
      for (const k of ta) if (k !== m || !pakke[m]) pakke[k] = hent(k); if (ta.length && !sett("skuff-gjemt-" + eier + "-" + m, JSON.stringify(pakke))) continue; byttet = true; alle.forEach(k => sett(k)); tilbake();
    }
    if (byttet) { meta = lesMeta(); if (MUR && MUR.inne(MUR.svar)) paaNytt(); }
  }
  // Merker og sted i lærebøkene (skolen/bok/merker.js): for hvert merke og hver bok vinner det som er endret sist. Slettede merker ligger igjen med x: 1
  function flettBok(k, her, der) {
    let a, b; try { a = JSON.parse(her); b = JSON.parse(der); } catch (e) { return her; } const nyest = (x, y) => !x || y && (y.t || 0) > (x.t || 0) ? y : x;
    if (k !== "skuff-boker-v1") { if (!Array.isArray(a)) return der; if (!Array.isArray(b)) return her; const m = {}; for (const x of [...a, ...b]) if (x && x.id) m[x.id] = nyest(m[x.id], x); return JSON.stringify(Object.values(m).sort((x, y) => x.id < y.id ? -1 : 1)); }
    if (!a || typeof a !== "object") return der; if (!b || typeof b !== "object") return her; const sted = {}; for (const i of [...new Set([...Object.keys(a.sted || {}), ...Object.keys(b.sted || {})])].sort()) sted[i] = nyest((a.sted || {})[i], (b.sted || {})[i]); if (!a.lest && !b.lest) return JSON.stringify({ ...b, ...a, sted });
    // Det som er lest på to enheter, legges sammen. Er boka startet på nytt på den ene, gjelder det
    const lest = {}, sum = (x = "", y = "") => { let u = ""; for (let i = 0; i < Math.max(x.length, y.length); i++) u += ((parseInt(x[i], 16) || 0) | (parseInt(y[i], 16) || 0)).toString(16); return u; };
    for (const i of [...new Set([...Object.keys(a.lest || {}), ...Object.keys(b.lest || {})])].sort()) { const x = (a.lest || {})[i], y = (b.lest || {})[i], n = (x && x.n || 0) - (y && y.n || 0); lest[i] = !y || x && n > 0 ? x : !x || n < 0 ? y : { n: x.n || 0, k: Array.from({ length: Math.max((x.k || []).length, (y.k || []).length) }, (_, j) => sum((x.k || [])[j], (y.k || [])[j])) }; }
    return JSON.stringify({ ...b, ...a, sted, lest });
  }
  // Begge er endret siden sist. Rekorder og rom slås sammen, ellers vinner det som er her nå.
  function flett(k, her, der) {
    if (LEVENDE.test(k)) return flettBok(k, her, der); let a, b; try { a = JSON.parse(her); b = JSON.parse(der); } catch (e) { return her; } const obj = v => v && typeof v === "object" && !Array.isArray(v);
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
      const body = JSON.stringify({ versjon: fra.versjon, data: { v: 1, deler } }), r = await fetch(LAGER + "&gjor=lagre" + som(), { method: "POST", credentials: "include", cache: "no-store", headers: { "Content-Type": "application/json" }, body, keepalive: document.visibilityState === "hidden" && body.length < 60000 }), d = await r.json().catch(() => ({}));
      if (r.status === 409 && !igjen) { sendSpill.sist = null; meta.versjon = -1; return await sendSpill(true, true); } if (!r.ok || !d.ok) { sistSendt = Date.now() + 3e5; return; }
      const nytt = []; for (const k in ut) {
        if (skriv[k] && LEVENDE.test(k)) { const n = hent(k), f = n === null ? skriv[k] : flett(k, n, skriv[k]); if (f !== n && sett(k, f)) nytt.push(k); meta.sum[k] = sum(skriv[k]); meta.tid[k] = naa; continue; }
        // Er noen midt i et spill, røres ikke lageret deres. Tiden settes ikke, så det som ble slått sammen, hentes eller slås sammen på nytt neste gang
        if (skriv[k] && !rort) sett(k, skriv[k]); meta.sum[k] = sum(skriv[k] && rort ? hent(k) || "" : ut[k]); if (!(skriv[k] && rort)) meta.tid[k] = naa; } meld(nytt); meta.versjon = d.versjon; meta.ufullt = Object.keys(deler).some(k => SPILL.test(k) && deler[k].tid !== meta.tid[k]); sendSpill.sist = { versjon: d.versjon, deler }; skrivMeta(); document.dispatchEvent(new Event("konto-lagret"));
    } catch (e) { } finally { spillopptatt = false; }
  }
  async function hentNytt(versjon) { // når siden åpnes: er det noe nyere på brukeren enn det som ligger her?
    meta = lesMeta(); if (!meta.bruker) meta.bruker = meg.id; if (meta.bruker !== meg.id) return; if (versjon && (versjon !== meta.versjon || meta.ufullt)) {
      try {
        const fra = await hentSpill(), nytt = [], levende = []; meta.ufullt = false; sendSpill.sist = fra; for (const [k, d] of Object.entries(fra.deler)) { if (!SPILL.test(k) || typeof d.data !== "string" || d.tid === meta.tid[k] && hent(k) !== null) continue; const t = hent(k); if (t === d.data) { meta.sum[k] = sum(t); meta.tid[k] = d.tid; continue; } if (LEVENDE.test(k)) { const f = t === null ? d.data : flett(k, t, d.data); if (f !== t && !sett(k, f)) continue; meta.sum[k] = sum(d.data); meta.tid[k] = d.tid; if (f !== t) levende.push(k); continue; } if (t !== null && meta.sum[k] !== undefined && endret(k)) continue; if (rort) { meta.ufullt = true; continue; } // i gang: tas neste gang siden åpnes
          const ny = t !== null && meta.sum[k] === undefined ? flett(k, d.data, t) : d.data; if (!sett(k, ny)) continue; meta.sum[k] = sum(d.data); meta.tid[k] = d.tid; if (ny !== t) nytt.push(k); }
        meta.versjon = fra.versjon; skrivMeta(); meld(levende); let sist = 0; try { sist = +sessionStorage.getItem("skuff-spill-lastet") || 0; if (nytt.length && Date.now() - sist > 20000 && OMR !== "konto") { sessionStorage.setItem("skuff-spill-lastet", Date.now()); location.reload(); return; } } catch (e) { }
      } catch (e) { return; }
    } skrivMeta(); sendSpill(true);
  }

  /* ---------- forsiden viser bare det man har tilgang til ---------- */
  function forside() {
    document.querySelectorAll("[data-konto-navn]").forEach(e => { e.textContent = meg.id ? meg.navn || "Konto" : "Logg inn"; const a = e.closest("a"); if (a) { a.toggleAttribute("data-inne", !!meg.id); a.onclick = meg.id && PAA ? v => { v.preventDefault(); velger(); } : null; meg.id ? a.setAttribute("aria-haspopup", "dialog") : a.removeAttribute("aria-haspopup"); } });
    if (OMR !== "" || !meg.id || !MUR) return; const alt = meg.status !== "aktiv" || meg.admin || meg.omraader.includes("alt"), skjult = meg.skjult || [], av = meg.av || [];
    document.querySelectorAll('main li a[href^="/"]').forEach(a => { const o = MUR.omraadeFor(a.getAttribute("href")); a.parentElement.hidden = !!o && o !== "konto" && (av.includes(o) || !MUR.aapne.includes(o) && (skjult.includes(o) || !alt && !meg.omraader.includes(o))); });
  }
  async function start() {
    if (MUR && PAA) MUR.vedVis = visMur; const klar = () => { forside(); if (PAA && MUR && MUR.boks) visMur(); }; if (document.readyState === "loading") addEventListener("DOMContentLoaded", klar); else klar(); if (!PAA) return;
    for (const h of ["pointerdown", "keydown"]) addEventListener(h, () => { rort = true; }, { once: true, capture: true });
    const ut = () => { tomKo(true); sendSpill(true); }; document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") ut(); else sjekkByttet(); }); addEventListener("pagehide", () => tomKo(true)); addEventListener("online", () => tomKo());
    addEventListener("storage", e => { if (e.key === "skuff-konto" || e.key === null) sjekkByttet(); }); addEventListener("pageshow", e => { if (e.persisted) sjekkByttet(); });
    setInterval(() => { if (document.visibilityState === "visible") { sendSpill(); tomKo(); } }, 5000);
    try { const r = runde, for_ = JSON.stringify(meg.kontoer || []), d = await kall("hvem"); if (r !== runde) return; husk(d); if (vurder()) return; forside(); if (MUR && MUR.boks && MUR.svar === "inn" && for_ !== JSON.stringify(meg.kontoer) && !MUR.boks.contains(document.activeElement)) visMur(); if (meg.id && (!MUR || MUR.inne(MUR.svar))) hentNytt(d.spill); tomKo(); } catch (e) { }
  }
  start();
  return { API, NAVN, BARNA, FIGURER, hode, bytt, kall, skjema, kontoliste, velger, datofelt, fodtskjema, paaNytt, loggUt, hvem: () => meg, husk, el, knapp, stil, AAPNE: MUR ? MUR.aapne : ["skolen"], lagreNaa: () => sendSpill(true), resultat };
})();
