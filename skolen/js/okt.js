/* ============================================================
   Stjernereisen: øktene

   startOkt(v) kjører en rekke oppgaver. v:
     { tittel, farge, antall, neste() -> {f, n} | null, svart(x, ok), ferdig(res), intro, prove, vetIkke,
       del()      hvor langt man er (0–1), ellers antall besvarte av v.antall
       nokNaa()   sant når økta skal slutte, også midt i en tekst med flere spørsmål
       grad       vises øverst }
   Nederst: oppdrag, dagens reise, prøven på en grad, startprøven og hurtigtreningen.
   ============================================================ */
function lagOppgave(f, n) {   // -> liste med oppgaver (en tekst med spørsmål gir flere)
  SIMTRINN = f.trinn;
  for (let i = 0; i < 6; i++) try { const o = f.oppgave(n, tilfeldig()); const feil = sjekkOppgave(o); if (feil.length) { console.warn(f.id, feil); continue; } return Array.isArray(o.deler) ? o.deler.map((d, k) => ({ ...(o.passasje.sprak ? { sprak: o.passasje.sprak } : {}), ...d, passasje: o.passasje, forst: !k })) : [o]; } catch (e) { console.warn(f.id, e); }
  return null;
}
const gradPrikker = g => `<span class="niv" title="${GRADER[g - 1].navn}: grad ${g} av 5" aria-label="Grad ${g} av 5">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= g ? "pa" : ""}"></i>`).join("")}</span>`;

function startOkt(v) {
  document.body.classList.add("i-okt"); let ko = [], nr = 0, rett = 0, paaRad = 0, stoppet = false, naa = null, ctrl = null, forsok = 0, nesten = 0, laast = false, forrige = ""; const sett = new Set();
  app.innerHTML = `<div class="okt" style="--f:${v.farge}"><header class="ohode"><button class="rund" id="o-ut" type="button" aria-label="Avslutt">✕</button><div class="fremdrift" role="progressbar" aria-label="Fremdrift"><i></i></div>${STEMME.knapp("ikon")}<button class="rund" id="o-fork" type="button" aria-label="Se forklaringen" title="Forklaring">${KNT("bok")}</button></header><p class="otittel"></p><div class="ofelt"></div><footer class="ofot"></footer></div>`;
  const felt = $(".ofelt"), fot = $(".ofot"), strek = $(".fremdrift i"), rull = e => e.scrollIntoView({ block: "nearest", behavior: roBevegelse() ? "auto" : "smooth" });
  const fremdrift = () => { strek.style.width = klem(v.del ? v.del() : v.antall ? nr / v.antall : Math.min(.92, nr * .07), 0, 1) * 100 + "%"; };
  $("#o-ut").onclick = () => { if (nr === 0) return v.tilbake !== undefined ? gaa(v.tilbake) : gaa(""); const d = boks(`<div class="midt"><h2>Vil du avslutte?</h2><p>${v.prove ? "Prøven må tas på nytt neste gang." : "Det du har klart så langt, er lagret."}</p><div class="fbkn"><button class="knapp" id="b-nei">Fortsett</button><button class="knapp lys" id="b-ja">Avslutt</button></div></div>`); d.querySelector("#b-nei").onclick = () => $("#boks").close(); d.querySelector("#b-ja").onclick = () => { $("#boks").close(); gaa(v.tilbake || ""); }; };
  $("#o-fork").onclick = () => { if (naa) visForklaring(naa.f, { knapp: "Tilbake til oppgaven" }); };
  $("#o-fork").hidden = !!v.prove;
  const tast = e => { if ($("#boks").open || !naa) return; const i = e.target; if (e.key === "Enter") { if (i.tagName === "BUTTON" && !laast && i.closest(".ofelt")) return; const k = fot.querySelector(".hoved:not(:disabled)"); if (k) { e.preventDefault(); k.click(); } } else if (ctrl && ctrl.tast && !laast && !/INPUT|TEXTAREA/.test(i.tagName) && !e.metaKey && !e.ctrlKey) ctrl.tast(e.key); };
  document.addEventListener("keydown", tast);
  okt = { stopp() { stoppet = true; document.removeEventListener("keydown", tast); } };

  async function neste() {
    if (stoppet) return; TI(); laast = false; forsok = nesten = 0; ctrl = null;
    if (v.antall && nr >= v.antall || v.nokNaa && v.nokNaa()) ko = [];
    if (!ko.length) {
      let g = null, l = null;
      for (let i = 0; i < 12 && !l; i++) {
        g = v.antall && nr >= v.antall ? null : v.neste(nr, rett); if (!g) break;
        if (!erHentet(g.f)) {
          const vent = setTimeout(() => { if (!stoppet) { felt.innerHTML = `<p class="lys midt">Henter oppgavene …</p>`; fot.innerHTML = ""; } }, 250);
          try { await hentFor(g.f); } catch (e) { clearTimeout(vent); if (stoppet) return; naa = null; felt.innerHTML = `<div class="kort">${nettfeil()}</div>`; fot.className = "ofot"; fot.innerHTML = `<div class="fotinn"><button class="knapp hoved" type="button">Prøv igjen</button></div>`; fot.querySelector(".hoved").onclick = neste; return; }
          clearTimeout(vent); if (stoppet) return; if (!erHentet(g.f)) continue;
        } else if (g.f.krever) try { await hentFor(g.f); } catch (e) {}
        if (stoppet) return;
        for (let k = 0; k < 8; k++) { l = lagOppgave(g.f, g.n); if (!l) break; const n = JSON.stringify([l[0].sp, l[0].svar, l[0].tekst, l[0].lyd, l[0].hor, l[0].fig && l[0].fig.length, l[0].passasje && l[0].passasje.tittel]); if (!sett.has(n) || k === 7) { sett.add(n); break; } }
      }
      if (!g || !l) { naa = null; return v.ferdig({ nr, rett }); }
      if (v.maksDeler) l = l.slice(0, v.maksDeler);
      ko = l.map(o => ({ ...g, o: { trinn: g.f.trinn, fag: g.f.fag, minus: g.f.minus, ...o } }));
    }
    naa = ko.shift(); const nyF = !v.prove && naa.f.id !== forrige && !provd(naa.f) && v.forklarNye !== false, igjen = !nyF && !v.prove && paaRad >= 3 && (!naa.o.passasje || naa.o.forst); forrige = naa.f.id;
    fremdrift(); if (v.farger) $(".okt").style.setProperty("--f", farge(naa.f.fag));
    $(".otittel").innerHTML = `<span>${T(v.tittel || naa.f.navn)}</span>` + (v.grad || v.farger ? gradPrikker(naa.n) : "") + (v.teller ? `<small>${v.teller()}</small>` : "");
    if (nyF || igjen) { if (igjen) paaRad = 0; fot.innerHTML = ""; felt.innerHTML = `<div class="kort nyf"><span class="merkel">${nyF ? "Nytt" : "Vi ser på det en gang til"}</span><div></div></div>`; FORKLAR(felt.querySelector(".nyf div"), forklaringFor(naa.f), { les: lesNaa(), ferdig: vis }); scrollTo(0, 0); } else vis();
  }
  // De yngste kan ikke alltid lese svarene i matte: da leses de også, i den rekkefølgen de står
  function valgLest(o, f) {
    const l = [...(o.valg || []), ...(o.riktige || []), ...(o.feil || []), o.svar].filter(x => x !== undefined);
    if (f.fag !== "matte" || f.trinn > 2 || !/^(valg|flervalg)$/.test(o.type) || !l.every(x => typeof x === "string" && !/[${}\\]/.test(x)) || !l.some(x => /\p{L}{2}/u.test(x))) return undefined;
    return () => { if (!stoppet && naa && naa.o === o && !laast) SI([...felt.querySelectorAll(".valgk")].map(b => b.textContent.trim()).filter(Boolean).join(". ")); };
  }
  function vis() {
    if (stoppet) return; const o = naa.o, f = naa.f, lang = /^e[ns]$/.test(o.sprak || "") ? ` lang="${o.sprak}"` : "", ps = o.passasje, kanLes = LYD.kanLese, spansk = /\{es:/.test(o.lyd || ""), kanHoere = kanLes && (!spansk || harStemme("es")); TI();
    felt.innerHTML = `${ps ? `<details class="passasje kort" open><summary${ps.sprak ? ` lang="${ps.sprak}"` : ""}>${escT(ps.tittel || "Les teksten")}</summary><div class="ptekst"${ps.sprak ? ` lang="${ps.sprak}"` : ""}>${ps.fig || ""}${String(ps.tekst).split(/\n\s*\n/).map(a => `<p>${T(a)}</p>`).join("")}</div>${kanLes && (ps.sprak ? /^e[ns]$/.test(ps.sprak) && harStemme(ps.sprak) : f.trinn <= 7) ? `<button class="bytt" id="o-lesp" type="button">${KNT("lyd")} Les teksten for meg</button>` : ""}</details>` : ""}
      <div class="opg"><div class="sprad">${kanLes ? `<button class="rund liten" id="o-les" type="button" aria-label="Les oppgaven høyt">${KNT("lyd")}</button>` : ""}<h2 class="sp">${T(o.sp)}</h2></div>${o.lyd ? `${kanHoere ? `<button class="lydkn" id="o-lyd" type="button">${KNT("lyd")} <span>Hør</span></button>${spansk ? `<button class="lydkn sakte" id="o-sakte" type="button">Hør sakte</button>` : ""}` : spansk && kanLes ? `<p class="liten">Denne enheten har ingen spansk stemme, så du får lese teksten i stedet.</p>` : ""}${o.lydtekst ? kanHoere ? `<button class="bytt" id="o-vislyd" type="button">Jeg kan ikke høre nå</button>` : `<p class="lydtekst">${T(o.lydtekst)}</p>` : ""}` : ""}${o.hor ? `<div class="ohor">${Array.isArray(o.hor) ? F.lyder(o.hor, { navn: o.hornavn }) : F.lyd(o.hor, { t: o.hornavn || "Hør", sakte: o.sakte })}<button class="bytt" id="o-vishor" type="button">Jeg kan ikke høre nå</button></div>` : o.type === "taktslag" && o.skjul && o.hortekst ? `<div class="ohor"><button class="bytt" id="o-vishor" type="button">Jeg kan ikke høre nå</button></div>` : ""}${o.fig ? `<div class="ofig">${o.fig}</div>` : ""}<div class="svar"${lang}></div></div><div class="etter" aria-live="polite"></div>`;
    felt.classList.remove("inn"); void felt.offsetWidth; felt.classList.add("inn"); $(".okt").classList.toggle("todelt", !!ps);
    const l = $("#o-les"), ly = $("#o-lyd"), lp = $("#o-lesp"), vl = $("#o-vislyd"), vh = $("#o-vishor"); if (vh) vh.onclick = () => { vh.outerHTML = `<p class="lydtekst">${T(o.hortekst)}</p>`; }; if (l) l.onclick = () => SI(o.les || o.sp, valgLest(o, f)); if (ly) ly.onclick = () => SI(o.lyd); const ls = $("#o-sakte"); if (ls) ls.onclick = () => SI(o.lyd, null, false, .65); if (lp) lp.onclick = () => SI(ps.tekst, null, ps.sprak); if (vl) vl.onclick = () => { vl.outerHTML = `<p class="lydtekst">${T(o.lydtekst)}</p>`; };
    const auto = lesNaa() && !ps; if (o.lyd) { if (auto) SI(o.les || o.sp, () => { if (!stoppet && naa && naa.o === o && !laast) SI(o.lyd); }); } else if (auto) SI(o.les || o.sp, valgLest(o, f));
    const fl = felt.querySelector(".svar"); let klar = false;
    const api = { endret: () => { if (!ctrl || laast) return; klar = ctrl.klar(); const b = fot.querySelector(".hoved"); if (b) b.disabled = !klar; }, svar: () => svar(), sjekk: () => { if (ctrl && ctrl.klar() && !laast) svar(); } };
    ctrl = null; const c = TYPER[o.type].bygg(fl, o, api); ctrl = c;
    fot.className = "ofot"; fot.innerHTML = `<div class="fotinn">${o.hint && !v.prove ? `<button class="knapp lys" id="o-hint" type="button">${KNT("hint")} Hint</button>` : ""}${v.vetIkke ? `<button class="knapp lys" id="o-vet" type="button">Vet ikke</button>` : ""}${c.straks ? "" : `<button class="knapp hoved" type="button" disabled>${TYPER[o.type].fri ? "Ferdig" : "Sjekk"}</button>`}</div>`;
    const hb = $("#o-hint"), hv = fot.querySelector(".hoved"), vi = $("#o-vet"); if (hb) hb.onclick = () => { hb.disabled = true; hintet(); }; if (hv) hv.onclick = () => svar(); if (vi) vi.onclick = () => dom(false); api.endret(); if (!ps || o.forst) scrollTo(0, 0);
    else { const op = felt.querySelector(".opg"); if (op && innerWidth < 1000) op.scrollIntoView({ block: "start", behavior: "auto" }); }
  }
  function hintet() { const e = felt.querySelector(".etter"); e.innerHTML = `<div class="hint">${KNT("hint")} ${T(naa.o.hint)}</div>`; if (lesNaa()) SI(naa.o.hint); rull(e); }
  function svar() {
    if (laast || !ctrl) return; const r = ctrl.sjekk(), o = naa.o; if (TYPER[o.type].fri) { const t = Date.now().toString(36); S.tekster[t] = { t: r.tekst.slice(0, 6000), sp: tale(o.sp).slice(0, 200), d: DAG(), f: naa.f.id }; lagre(); return dom(true); }
    if (r.ok) return dom(true, r);
    if (r.nesten && ++nesten < 4) { PLING.feil(); return melding(r.melding); }
    if (v.prove) return dom(false, r);
    forsok++; if (forsok === 1) { PLING.feil(); if (ctrl.feil) ctrl.feil(); const m = hvisFor(o.hvis, r.gitt) || r.melding, tr = O("trost"); melding(m || o.hint || tr[nr % tr.length], m && o.hint); api_endre(); const s = felt.querySelector(".svar"); s.classList.remove("rist"); void s.offsetWidth; s.classList.add("rist"); if (ctrl.straks && felt.querySelectorAll(".valgk:not(:disabled)").length < 2) dom(false, r); return; }
    dom(false, r);
  }
  const api_endre = () => { const b = fot.querySelector(".hoved"); if (b && ctrl) b.disabled = !ctrl.klar(); };
  function melding(t, hint) { const e = felt.querySelector(".etter"); e.innerHTML = `<div class="hint feil">${T(t)}${hint ? `<br><small>${KNT("hint")} ${T(hint)}</small>` : ""}</div>`; if (lesNaa()) SI(t); rull(e); }
  function dom(ok, r) {
    laast = true; TI(); const o = naa.o, forste = ok && forsok === 0 && !(r && r.hjelp); if (ctrl.laas) ctrl.laas(ok); nr++; if (forste) { rett++; paaRad = 0; } else paaRad++;
    if (v.svart) v.svart(naa, forste); if (o.glose) noterGlose(o.glose, forste); lagre(); if (forste && !v.prove) mynterFor();
    fremdrift(); if (v.teller) { const s = $(".otittel small"); if (s) s.textContent = v.teller(); }
    const e = felt.querySelector(".etter"), fri = TYPER[o.type].fri, ros = O("ros");
    if (ok) { PLING.riktig(); if (STIL !== "ren") gnist(felt.querySelector(".svar")); e.innerHTML = fri ? `<div class="kort eks"><b>Teksten er lagret under «Tekstene».</b><p>Slik kan den også skrives:</p><p class="sitat">${T(o.eksempel)}</p></div>` : ""; }
    else { PLING.feil(); e.innerHTML = `<div class="kort fasit"><p class="fasitl"><b>Riktig svar:</b> <span${/^e[ns]$/.test(o.sprak || "") ? ` lang="${o.sprak}"` : ""}>${TYPER[o.type].fasit(o)}</span></p>${v.prove === "stille" ? "" : `<div class="forkl"></div>`}</div>`; const k = e.querySelector(".forkl"); if (k && o.losning) FORKLAR(k, o.losning, { les: lesNaa() }); }
    if (v.stille) e.innerHTML = "";
    fot.className = "ofot " + (ok ? "ok" : "ikke"); fot.innerHTML = `<div class="fotinn"><b>${v.stille ? "Takk!" : ok ? (forste ? ros[(nr * 7) % ros.length] : O("rettet")) : O("losning")}</b>${ok && o.losning && !v.prove && !fri ? `<button class="knapp lys" id="o-hvf" type="button">Hvorfor?</button>` : ""}<button class="knapp hoved" type="button">Neste</button></div>`;
    const h = $("#o-hvf"); if (h) h.onclick = () => { h.disabled = true; e.innerHTML = `<div class="kort fasit"><div class="forkl"></div></div>`; FORKLAR(e.querySelector(".forkl"), o.losning, { les: lesNaa() }); rull(e); };
    fot.querySelector(".hoved").onclick = neste; if (!ok) requestAnimationFrame(() => rull(e));
  }
  if (v.intro) { felt.innerHTML = `<div class="kort nyf"><div></div></div>`; $(".otittel").innerHTML = T(v.tittel); FORKLAR(felt.querySelector(".nyf div"), [v.intro], { les: STEMME.paa(), knapp: "Start", ferdig: neste }); } else neste();
}

function gnist(el) { if (!el || roBevegelse()) return; const r = el.getBoundingClientRect(), b = E("div", "gnist"); b.style.left = r.left + r.width / 2 + "px"; b.style.top = Math.min(innerHeight - 160, r.top + r.height / 2) + "px"; for (let i = 0; i < 14; i++) { const s = E("i"); s.style.cssText = `--x:${Math.round(Math.cos(i / 14 * 6.28) * (60 + Math.random() * 90))}px;--y:${Math.round(Math.sin(i / 14 * 6.28) * (60 + Math.random() * 90))}px;background:${FARGE[FREK[i % 8]]}`; b.append(s); } document.body.append(b); setTimeout(() => b.remove(), 900); }
function slutt({ tittel, fig = "", tekst = "", stj, mynt = 0, knapper = [], fest = true, under = "" }) {
  document.body.classList.add("i-okt"); app.innerHTML = `<div class="kort sluttk">${STIL === "ren" ? "" : fig}<h1>${T(tittel)}</h1>${stj ? `<div class="sstj" role="img" aria-label="${stj.naa} av 5 oppdrag er ferdig">${[1, 2, 3, 4, 5].map(i => `<span class="${i === stj.ny ? "ny" : ""}">${STJERNE(i <= stj.naa, STIL === "ren" ? 30 : 48)}</span>`).join("")}</div>` : ""}<p>${T(tekst)}</p>${under}${mynt && STIL !== "ren" ? `<p class="smynt">${SKATT.MYNT} +${mynt} mynter</p>` : ""}<div class="fbkn">${knapper.map(([n, h], i) => `<a class="knapp${i ? " lys" : " stor"}" href="#${h}">${T(n)}</a>`).join("")}</div></div>`;
  scrollTo(0, 0); toppen(); app.querySelectorAll(".fbkn a").forEach(a => a.onclick = e => { if (a.getAttribute("href") === location.hash || a.getAttribute("href") === "#" && !location.hash) { e.preventDefault(); rute(); } });
  if (stj && stj.ny) setTimeout(() => PLING.stjerne(stj.ny - 1), 250); else if (fest) PLING.fanfare();
}

/* ---------- Et oppdrag: én ferdighet på én grad, til det er nok riktige svar ---------- */
function ov(id, g) {
  const f = FERD[id]; if (!f) return gaa(""); const F0 = FAG[f.fag], sted = `planet/${f.trinn}/${f.fag}`;
  if (!(g >= 1 && g <= 5)) g = [1, 2, 3, 4, 5].find(i => !klart(f, i)) || 5;
  const fra = klart(f, g), n = per(f), mest = fra ? n : Math.max(6, Math.round(n * 1.6)); let svart = 0, rett = 0, nyFerdig = false; S.sist = id + "," + g; lagre(); const nok = () => nyFerdig || svart >= mest;
  startOkt({
    tittel: f.navn, farge: farge(F0.id), grad: g, tilbake: `${sted}/${g}`, neste: () => nok() ? null : { f, n: g }, nokNaa: nok,
    del: () => fra ? svart / n : riktige(f, g) / n, teller: () => fra ? `${svart} av ${n}` : `${riktige(f, g)} av ${n}`,
    svart(x, ok) { svart++; if (ok) rett++; if (noter(f, ok, fra ? 0 : g)) nyFerdig = true; },
    ferdig() {
      const l = omraade(f.fag, f.trinn), i = l.indexOf(f), nesteF = [...l.slice(i + 1), ...l.slice(0, i)].find(x => !klart(x, g)), hard = g < 5 && !klart(f, g + 1), naa = antStj(f), G = GRADER[g - 1], tilbake = ["Til " + (STIL === "lek" ? "planeten" : "oversikten"), `${sted}/${g}`];
      if (nyFerdig || fra) repeter(id, rett >= svart * .6); const m = nyFerdig ? mynter(4 + g, id + ":o" + g) : 0; lagre(); const o = omr(f.fag, f.trinn), alle = o.g[g] >= o.av, kn = [];
      if (!nyFerdig && !fra) return slutt({ tittel: STIL === "ren" ? "Pause" : "Godt jobbet!", fest: false, stj: { naa }, tekst: `${riktige(f, g)} av ${n} er klare. ${rett < svart / 2 ? "Dette er vanskelig, og det er helt greit. Se på forklaringen en gang til før du fortsetter." : "Det du har klart, er lagret."}`, knapper: [["Fortsett", `ov/${id}/${g}`], ...(nesteF ? [["Prøv noe annet: " + nesteF.navn, `ov/${nesteF.id}/${g}`]] : []), tilbake] });
      if (alle && !bestaatt(f.fag, f.trinn, g)) kn.push([`Ta ${O("prove").toLowerCase()}`, `prove/${f.fag}/${f.trinn}/${g}`]); else if (nesteF) kn.push(["Neste: " + nesteF.navn, `ov/${nesteF.id}/${g}`]);
      if (hard) kn.push([`Vanskeligere: ${GRADER[g].navn}`, `ov/${id}/${g + 1}`]); kn.push(tilbake);
      slutt({ tittel: fra ? "Fint repetert" : naa === 5 ? "Alle fem gradene er klare!" : `${G.navn}: ferdig!`, stj: { naa, ny: fra ? 0 : g }, mynt: m, tekst: fra ? `${rett} av ${svart} var riktige på første forsøk.` : `Du har klart ${n} oppgaver i **${f.navn}** på grad ${g}. ${alle ? `Nå er hele grad ${g} ferdig i ${fagLite(f.fag, f.trinn)} på ${O("sted")(f.trinn)}!` : `${tall(o.g[g])} av ${tall(o.av)} oppgaver på denne graden er gjort.`}`, knapper: kn });
    }
  });
}

/* ---------- Dagens reise ----------  det som er på tide å repetere, blandet med neste oppdrag i hvert fag */
function dagensListe() {
  const d = DAG(), rep = FERDIGHETER.filter(f => S.p[f.id] && S.p[f.id].h && antStj(f) > 0 && !f.lang && H(f.id).neste <= d).sort((a, b) => H(a.id).neste - H(b.id).neste).slice(0, 4);
  const alle = mineFag().filter(x => S.innst["uten-" + x] !== true && (!VALGFAG.includes(x) || Object.keys(S.p).some(id => FERD[id] && FERD[id].fag === x && provd(FERD[id])))), fag = alle.map((_, i) => alle[(i + d) % alle.length]), nye = [], brukt = {};   // et nytt fag først hver dag, så alle kommer med når det er mange
  for (let i = 0; nye.length + rep.length < 12 && i < 24; i++) { const x = fag[i % fag.length], b = brukt[x] = brukt[x] || [], n = nesteOppdrag(x, her(x), [...b, ...omraade(x, her(x)).filter(f => f.lang || per(f) < 5).map(f => f.id)]); if (!n) continue; b.push(n.f.id); nye.push({ f: n.f, n: n.g }); if (!provd(n.f) && nye.length + rep.length < 12) nye.push({ f: n.f, n: n.g }); }
  const gamle = rep.map(f => ({ f, n: antStj(f), rep: true })), ut = []; while (nye.length || gamle.length) { if (nye.length) { ut.push(nye.shift()); if (nye.length && nye[0].f === ut[ut.length - 1].f) ut.push(nye.shift()); } if (gamle.length) ut.push(gamle.shift()); }
  return ut;
}
function reise() {
  const d = DAG(), l = dagensListe(), nye = []; if (!l.length) return gaa(""); hentFor(l.map(x => x.f)).catch(() => {});
  startOkt({
    tittel: "", farge: farge("matte"), farger: true, antall: l.length, neste: i => l[i] || null, tilbake: "",
    svart(x, ok) { if (x.rep) { noter(x.f, ok, 0); repeter(x.f.id, ok); } else if (noter(x.f, ok, x.n)) { nye.push(x); repeter(x.f.id, true); mynter(4 + x.n, x.f.id + ":o" + x.n); } },
    ferdig({ nr, rett }) { const m = mynter(10, "reise-" + d); S.reiser = (S.reiser || 0) + 1; lagre(); const s = dagerPaaRad(); slutt({ tittel: O("dagensFerdig"), fig: rakettSvg(S.rakett, { s: 150, figur: figurInni() }), mynt: m, tekst: `Du fikk ${rett} av ${nr} riktige på første forsøk.` + (nye.length ? ` ${nye.length === 1 ? "Ett oppdrag" : tallord(nye.length)[0].toUpperCase() + tallord(nye.length).slice(1) + " oppdrag"} ble ferdig underveis.` : "") + (s > 1 ? ` Du har øvd ${tallord(s)} dager på rad.` : ""), knapper: [[O("tilHjem"), ""], ["En økt til", "reise"]] }); }
  });
}

/* ---------- Prøven på en grad ----------  Ti oppgaver fra hele trinnet. Åtte riktige er bestått. Grad 3 gir Planetmester. */
function mesterproven(fag, t, g) {
  if (!FAG[fag] || !TRINN[t] || !omraade(fag, t).length) return gaa(""); g = klem(g || 3, 1, 5); const l0 = omraade(fag, t).filter(f => !f.uprovd && per(f) >= 5), l = tilfeldig().bland(l0), v = vesen(t, fag), F0 = FAG[fag], G = GRADER[g - 1], ren = STIL === "ren"; hentFor(l0).catch(() => {});
  const mestertekst = ren ? "Klarer du åtte, er graden bestått." : g === 3 ? `Klarer du åtte, blir du Planetmester, og ${mester(fag, t) ? v.navn + " blir stolt" : "en ny venn blir med på reisen"}.` : g < 5 ? "Klarer du åtte, er prøven bestått." : "Dette er den vanskeligste prøven på hele trinnet.";
  startOkt({
    tittel: `${O("prove")}: ${G.navn}`, farge: farge(F0.id), grad: g, antall: 10, prove: true, tilbake: `planet/${t}/${fag}/${g}`, neste: i => ({ f: l[i % l.length], n: g }), svart(x, ok) { noter(x.f, ok, 0); },
    intro: { t: `Ti oppgaver i ${fagLite(fag, t)} fra hele ${O("sted")(t)}, på grad ${g}. Du får ett forsøk på hver, uten hint. ${mestertekst} Du kan prøve så mange ganger du vil.`, f: ren ? "" : g === 3 ? vesenSvg(t, fag, { s: 130, skygge: !mester(fag, t) }) : planetSvg(t, { s: 120 }) },
    ferdig({ nr, rett }) {
      if (rett >= nr * .8 - .01) {
        const n0 = nk2(fag, t), ny = !bestaatt(fag, t, g); for (let i = 1; i <= g; i++) S.prover[n0 + ":" + i] = S.prover[n0 + ":" + i] || DAG(); let m = mynter(10 + g * 5, `prove:${n0}:${g}`), alle = false;
        if (g >= 3 && !S.mestre[n0]) { S.mestre[n0] = DAG(); m += mynter(25, "mester:" + fag + t); } if (g >= 3) { alle = FAGLISTE.every(f => mester(f, t) || !omraade(f, t).length); if (alle) m += mynter(50, "planet:" + t); } lagre();
        slutt({ tittel: ren ? `Bestått: ${G.navn}` : g === 3 ? "Du er Planetmester!" : g === 5 ? "Du klarte den vanskeligste!" : "Prøven er bestått!", fig: `<div class="hopp">${g === 3 ? vesenSvg(t, fag, { s: 150 }) : planetSvg(t, { s: 140 })}</div>`, mynt: m, tekst: `${rett} av ${nr} riktige. ` + (g === 3 && ny && !ren ? `**${v.navn}** blir med på reisen! ` : "") + (g < 5 ? `Neste grad er ${GRADER[g].navn}.` : ""), knapper: [...(alle && !ren ? [["Se diplomet", "diplom/" + t]] : []), g < 5 ? ["Videre til " + GRADER[g].navn, `planet/${t}/${fag}/${g + 1}`] : [O("tilHjem"), ""], ...(g >= 3 && t < 13 && omraade(fag, t + 1).length ? [["Til " + O("sted")(t + 1), `planet/${t + 1}/${fag}`]] : [])] });
      } else slutt({ tittel: rett >= 5 ? "Så nær!" : "Ikke denne gangen", fest: false, fig: planetSvg(t, { s: 120 }), tekst: `Du fikk ${rett} av ${nr}. Du trenger ${Math.ceil(nr * .8)}. Øv litt på oppdragene i ${G.navn}, og prøv igjen.`, knapper: [["Til oppdragene", `planet/${t}/${fag}/${g}`], ["Prøv igjen", `prove/${fag}/${t}/${g}`]] });
    }
  });
}

/* ---------- Startprøven ----------  Tre oppgaver per trinn. Går det bra, prøver vi neste trinn. */
function plassering(fag) {
  if (!FAG[fag]) return gaa(""); const F0 = FAG[fag], ren = STIL === "ren";
  const med = TRINN.map((_, i) => i).filter(i => omraade(fag, i).length); if (!med.length) return gaa("");   // ikke alle fag finnes på alle trinn
  let plass = Math.max(0, med.filter(i => i <= Math.min(startTrinn(fag), 12)).length - 1), t = med[plass], rett = 0, nr = 0, opp = null; const brukt = new Set(), godt = () => nr > 0 && rett >= nr * .6;   // 2 av 3, 3 av 4: en tekst kan ha to spørsmål
  const ferdig = til => { til = klem(til, 0, 13); settStart(fag, til); lagre(); slutt({ tittel: ren ? "Startpunktet er satt" : "Startplaneten er funnet!", fig: planetSvg(til, { s: 150 }), tekst: `I ${fagLite(fag, til)} starter du på **${O("sted")(til)}**${O("stedU")(til) ? ` (${O("stedU")(til)})` : ""}.`, knapper: [["Begynn her", `planet/${til}/${fag}`], [O("tilHjem"), ""]] }); };
  startOkt({
    tittel: "Finn riktig start: " + F0.navn, farge: farge(F0.id), antall: 0, prove: true, vetIkke: true, maksDeler: 2, tilbake: "",
    intro: { t: `Nå får du noen oppgaver i ${fagLite(fag, 0)}. De blir vanskeligere og vanskeligere, så det er helt meningen at du skal støte på noe du ikke kan. Trykk på «Vet ikke» når du er usikker.`, f: ren ? "" : rakettSvg(S.rakett, { s: 120 }) },
    neste() {
      if (nr >= 3) { if (godt()) { if (opp === false) return null; opp = true; plass++; } else { if (opp === true) return null; opp = false; if (!plass) return null; plass--; } nr = 0; rett = 0; if (plass >= med.length) { plass = med.length - 1; return null; } t = med[plass]; }
      const l = omraade(fag, t).filter(f => !f.uprovd && !f.lang && !(FAG[fag].id === "matte" && t < 11 && !f.maal.length && PLAN["matte-" + t] && PLAN["matte-" + t].sett.length)); if (!l.length) return null; const ny = l.filter(f => !brukt.has(f.id)), f = tilfeldig().av(ny.length ? ny : l); brukt.add(f.id); return { f, n: 3 };
    },
    svart(x, ok) { nr++; if (ok) rett++; }, ferdig: () => ferdig(opp === false && godt() ? med[Math.min(plass + 1, med.length - 1)] : t)
  });
}

/* ---------- Hurtigtrening ----------  f.rask(r, n) -> { q, svar, feil: [tre] }. Meteorregn for de yngre, tidsstrek for de eldre. */
function meteor(id) {
  const f = FERD[id]; if (!f || !f.rask) return gaa(""); document.body.classList.add("i-okt"); const F0 = FAG[f.fag], ren = STIL === "ren"; let liv = 3, poeng = 0, q = null, y = 0, sist = 0, ute = false, raf = 0, venter = false, forrige = "";
  app.innerHTML = `<div class="okt meteor${ren ? " rolig" : ""}" style="--f:${farge(F0.id)}"><header class="ohode"><button class="rund" id="o-ut" type="button" aria-label="Avslutt">✕</button><b class="mpoeng">0</b><span class="mliv" aria-label="Liv"></span></header><div class="himmel">${ren ? `<div class="mtid"><i></i></div><div class="met1"></div>` : `<div class="met1"></div><div class="mrak">${rakettSvg(S.rakett, { s: 84, figur: figurInni() })}</div><div class="mbak"></div>`}</div><div class="mvalg"></div></div>`;
  const him = $(".himmel"), me = $(".met1"), vl = $(".mvalg"), tid = $(".mtid i"); $("#o-ut").onclick = () => gaa(`planet/${f.trinn}/${f.fag}`);
  const tegnLiv = () => { $(".mliv").innerHTML = [1, 2, 3].map(i => `<span class="${i <= liv ? "" : "borte"}">${ren ? "●" : "❤️"}</span>`).join(""); $(".mpoeng").textContent = poeng; };
  const fart = () => 1 / Math.max(3.2, (f.sekunder || 11) - poeng * .22);
  function ny() { if (ute) return; for (let i = 0; i < 8; i++) { q = f.rask(tilfeldig(), klem(1 + Math.floor(poeng / 6), 1, 5)); if (JSON.stringify(q.q) !== forrige) break; } forrige = JSON.stringify(q.q); venter = false; y = 0; me.className = "met1"; if (!ren) me.style.left = 12 + Math.random() * 46 + "%"; me.innerHTML = `<span>${visBit(q.q)}</span>`; const l = stokk([q.svar, ...q.feil]); vl.innerHTML = ""; l.forEach(x => { const b = E("button", "valgk", visBit(x)); b.onclick = () => velg(b, x); vl.append(b); }); if (q.lyd) SI(q.lyd); }
  function velg(b, x) { if (venter || ute) return; if (nk(x) === nk(q.svar)) { venter = true; poeng++; PLING.laser(); me.classList.add("sprengt"); b.classList.add("riktig"); noter(f, true, 0); if (poeng % 5 === 0) mynterFor(); tegnLiv(); setTimeout(ny, 420); } else { b.classList.add("feil"); b.disabled = true; treff(); } }
  function treff() { liv--; noter(f, false, 0); PLING.smell(); him.classList.remove("rist"); void him.offsetWidth; him.classList.add("rist"); tegnLiv(); if (liv <= 0) return over(); if (y >= 1) { venter = true; [...vl.children].forEach(b => b.disabled = true); const i = [...vl.children].find(b => b.innerHTML === visBit(q.svar)); if (i) i.classList.add("riktig"); me.classList.add("sprengt"); setTimeout(ny, 1300); } }
  function ramme(t) { if (ute) return; const dt = Math.min(.05, (t - (sist || t)) / 1000); sist = t; if (!venter && !document.hidden && !$("#boks").open) { y += dt * fart(); if (ren) tid.style.width = (1 - y) * 100 + "%"; else me.style.top = `calc(${y * 100}% - ${y * 130}px)`; if (y >= 1) { y = 1; treff(); } } raf = requestAnimationFrame(ramme); }
  function over() { ute = true; cancelAnimationFrame(raf); const p = skrivP(id), rekord = poeng > (p.m || 0); p.m = Math.max(p.m || 0, poeng); lagre(); let m = 0; [10, 20, 30].forEach(g => { if (poeng >= g) m += mynter(5, id + ":m" + g); }); setTimeout(() => slutt({ tittel: rekord && poeng ? "Ny rekord!" : ren ? "Ferdig" : "Bra skutt!", fig: rakettSvg(S.rakett, { s: 130 }), mynt: m, tekst: `${ren ? `Du fikk **${poeng}** riktige.` : `Du stoppet **${poeng}** meteorer.`} Rekorden din er ${p.m}. Det siste svaret var ${tale(typeof q.q === "string" ? q.q : "")} → **${typeof q.svar === "object" ? q.svar.t || "" : q.svar}**.`, knapper: [["En gang til", "meteor/" + id], ["Tilbake", `planet/${f.trinn}/${f.fag}`]] }), 600); }
  const tast = e => { const i = "1234".indexOf(e.key); if (i >= 0 && vl.children[i]) vl.children[i].click(); }; document.addEventListener("keydown", tast); okt = { stopp() { ute = true; cancelAnimationFrame(raf); document.removeEventListener("keydown", tast); } };
  const o0 = okt; tegnLiv(); const x = boks(`<div class="midt"><h2>${ren ? "" : "☄️ "}${O("hurtig")}</h2><p>${T(f.navn)}</p><p>${ren ? "Svar før tiden går ut. Det går fortere og fortere, og du kan bomme tre ganger." : "Skyt ned meteorene med riktig svar før de treffer raketten. Det går fortere og fortere, og du har tre liv."}</p><button class="knapp stor" id="m-start" disabled>Klar!</button></div>`);
  $("#boks").addEventListener("close", () => { if (okt === o0 && !ute && !raf) { if (typeof f.rask !== "function") return gaa(`planet/${f.trinn}/${f.fag}`); ny(); raf = requestAnimationFrame(ramme); } }, { once: true }); x.querySelector("#m-start").onclick = () => { LYD.start(); $("#boks").close(); };
  hentFor(f).then(() => { const b = $("#m-start"); if (b) b.disabled = false; }).catch(() => { x.innerHTML = nettfeil(); });
}
