/* ============================================================
   Gitarboka: mikrofonen, takten og alle øvelsene

   OVELSE.start(el, ov, c) bygger en øvelse i el og svarer med
   en funksjon som rydder opp. ov.type sier hvilken:
     finn · quiz · dra · rytme · melodi · grep · bytte · sang · stem · lag
   c.ferdig(stjerner) kalles når barnet er i mål.
   Alt kan gjøres på skjermen, uten gitar og uten mikrofon.
   ============================================================ */
const lag = (tag, kl, html) => { const e = document.createElement(tag); if (kl) e.className = kl; if (html !== undefined) e.innerHTML = html; return e; };

/* ---------- Mikrofonen ----------
   Ett felt med knapp, tonen som høres og lydstyrken. Er den slått på én gang, blir den på i neste øvelse også. */
const MIK = (() => {
  let l = null, eier = null, onsket = false;
  const kan = () => !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
  // cb: tone(t), anslag(), paa(sann/usann)
  function felt(el, cb, { tekst = "🎤 Lytt til gitaren", lav, hoy, bilder } = {}) {
    if (!kan()) return { paa: () => false, stopp() {}, melding() {}, akkord: () => null, slaaAv() {} };
    el.classList.add("mikfelt");
    el.innerHTML = `<button type="button" class="pill mikk">${tekst}</button><div class="mikvis" hidden><span class="boble">?</span><p class="mikt">Spill på gitaren …</p><span class="niva"><b></b></span></div>`;
    const k = el.querySelector(".mikk"), v = el.querySelector(".mikvis"), bo = el.querySelector(".boble"), mt = el.querySelector(".mikt"), nb = el.querySelector(".niva b"), jeg = {};
    let hist = [], sisteAnslag = 0, starter = false;
    const melding = (t, kl) => { mt.innerHTML = t; v.classList.remove("ja", "nei"); if (kl) { void v.offsetWidth; v.classList.add(kl); } };
    function hendelse(e) {
      const na = performance.now();
      if (e.slag === "nivaa" && e.styrke > .3 && window.BOK) BOK.aktiv();
      if (e.slag === "nivaa") {
        nb.style.height = Math.round(e.styrke * 100) + "%";
        hist.push([na, e.styrke]); while (hist.length && na - hist[0][0] > 260) hist.shift();
        // Et nytt anslag: lyden blir plutselig mye sterkere.
        if (e.styrke > .3 && na - sisteAnslag > 260 && na > jeg.stille && e.styrke > 1.6 * Math.min(...hist.map(x => x[1])) + .08) { sisteAnslag = na; if (cb.anslag) cb.anslag(); }
      } else if (e.slag === "tone") { if (e.ny) { bo.textContent = LYD.norsk(e.navn); if (!cb.egenTekst) mt.textContent = "Jeg hører " + LYD.uttale(e.navn); } if (cb.tone) cb.tone(e); }
    }
    async function paa() {
      if (starter) return; starter = true; LYD.tiStille(); LYD.start();
      try {
        if (eier && eier !== jeg) eier.av();
        const ny = await LYD.lytt({ ved: hendelse, lav: lav || 72, hoy: hoy || 1000, bilder: bilder || 3 });
        if (jeg.dod) { ny.stopp(); return; }
        l = ny; eier = jeg; onsket = true; jeg.paa = true; jeg.stille = 0; k.classList.add("paa"); k.textContent = "🎤 Lytter (trykk for å stoppe)"; v.hidden = false; melding("Spill på gitaren …"); if (cb.paa) cb.paa(true);
      } catch (e) { onsket = false; v.hidden = false; melding("Fikk ikke bruke mikrofonen. Gi nettleseren lov, eller øv på skjermen. På iPad: Innstillinger › Apper › Safari › Mikrofon."); }
      finally { starter = false; }
    }
    jeg.av = () => { if (!jeg.paa) return; jeg.paa = false; if (l) l.stopp(); l = null; eier = null; k.classList.remove("paa"); k.textContent = tekst; v.hidden = true; if (cb.paa) cb.paa(false); };
    k.onclick = () => { if (jeg.paa) { onsket = false; jeg.av(); } else paa(); };
    if (onsket) paa();
    return { paa: () => !!jeg.paa, melding, akkord: t => l && jeg.paa ? l.akkord(t) : null, slaaAv: () => { onsket = false; jeg.av(); }, stopp() { jeg.dod = true; jeg.av(); }, stille(ms) { jeg.stille = performance.now() + ms; if (l && jeg.paa) l.pause(ms); } };
  }
  return { felt, kan, paa: () => !!(l && eier && eier.paa), av() { if (eier) { onsket = false; eier.av(); } }, stille(ms) { if (l) { l.pause(ms); if (eier) eier.stille = performance.now() + ms; } } };
})();

// Spill en tone fra skjermen. Mikrofonen skal ikke høre den.
const TONE = { spill(m, o = {}) { MIK.stille((o.lengde ? o.lengde * 1000 : 700) + (o.naar || 0) * 1000); return LYD.spill(m, { klang: "gitar", styrke: .7, ...o }); }, akkord(t, o = {}) { MIK.stille(900 + (o.naar || 0) * 1000); LYD.akkord(t, o); } };

/* ---------- Takten ----------
   hend: [{t: slag, lyd(omSek), syn()}] sortert. Lydklokken styrer, så takten holder også når farten endres underveis. */
function MOTOR({ hend, bpm, fart = 1, fra = 0, til, lokke = false, inntelling = 4, tellslag = 1, vedTell, slutt }) {
  LYD.start();
  let gaar = true, tid = null, a0 = LYD.naa() + .15, s0 = fra - inntelling, k = 0, tell = 0; const ventende = new Set();
  const per = () => 60 / (bpm * fart), naar = t => a0 + (t - s0) * per(), nuet = () => s0 + (LYD.naa() - a0) / per();
  const senere = (om, f) => { const id = setTimeout(() => { ventende.delete(id); if (gaar) f(); }, Math.max(0, om * 1000)); ventende.add(id); };
  while (k < hend.length && hend[k].t < fra - .001) k++;
  (function runde() {
    if (!gaar) return;
    const fram = LYD.naa() + .14;
    while (tell * tellslag < inntelling && naar(fra - inntelling + tell * tellslag) < fram) { const om = naar(fra - inntelling + tell * tellslag) - LYD.naa(), n = tell; if (vedTell) { vedTell.lyd(n, Math.max(0, om)); senere(om, () => vedTell.syn(n)); } tell++; }
    for (;;) {
      if (k < hend.length && hend[k].t < til - .001) { const h = hend[k], om = naar(h.t) - LYD.naa(); if (naar(h.t) > fram) break; if (h.lyd) h.lyd(Math.max(0, om)); if (h.syn) senere(om, h.syn); k++; }
      else if (lokke) { if (naar(til) > fram) break; a0 = naar(til); s0 = fra; k = 0; while (k < hend.length && hend[k].t < fra - .001) k++; }
      else { if (naar(til) > fram) break; senere(naar(til) - LYD.naa(), () => { stopp(); if (slutt) slutt(); }); return; }
    }
    tid = setTimeout(runde, 30);
  })();
  function stopp() { gaar = false; clearTimeout(tid); ventende.forEach(clearTimeout); ventende.clear(); }
  return { stopp, slag: nuet, per, fart(f) { const n = nuet(); a0 = LYD.naa(); s0 = n; fart = f; }, lokke(l, f, t) { lokke = l; if (l) { fra = f; til = t; } } };
}

const OVELSE = (() => {
  const klar = f => String(f).replace(".", ",");
  const stj = (feil, antall) => feil <= Math.max(1, antall * .06) ? 3 : feil <= Math.max(3, antall * .22) ? 2 : 1;
  const bl = l => { const a = l.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const nn = (s, b = 0) => LYD.norsk(GREP.tone(s, b));
  const strengnavn = s => s === 6 ? "dyp E (tykkest)" : s === 1 ? "lys E (tynnest)" : nn(s);
  const T = {};

  // «Spill nå»-raden, som i Pianoboka
  function naarad(el) {
    el.className = "spillnaa"; el.innerHTML = `<div class="nk"><span class="nn"></span><div><div class="lbl">Spill nå</div><div class="txt"></div></div></div><div class="mikplass"></div>`;
    const nk = el.firstChild, b = nk.querySelector(".nn"), t = nk.querySelector(".txt"), lb = nk.querySelector(".lbl");
    return { mik: el.lastChild, sett(boble, tekst, kl, merke) { b.innerHTML = boble; t.innerHTML = tekst; lb.textContent = merke || "Spill nå"; nk.classList.remove("ja", "nei"); if (kl) { void nk.offsetWidth; nk.classList.add(kl); } } };
  }
  const boble = (tekst, f) => `<span class="boble${f ? " f" + f : ""}">${tekst}${f ? `<i>${f}</i>` : ""}</span>`;
  function knapp(tekst, kl, f) { const b = lag("button", kl, tekst); b.type = "button"; b.onclick = f; return b; }

  // Et lite stykke tab med ett tall
  const minitab = (s, b) => `<svg class="minitab" viewBox="0 0 120 92" role="img" aria-label="Tab: linje ${s} ovenfra, tallet ${b}"><g stroke="currentColor" stroke-width="2">${[0, 1, 2, 3, 4, 5].map(i => `<path d="M6 ${12 + i * 14}H114"/>`).join("")}</g><circle cx="60" cy="${12 + (s - 1) * 14}" r="11" fill="#ffd23f" stroke="#1d1a2f" stroke-width="2.4"/><text x="60" y="${17.5 + (s - 1) * 14}" font-size="16" font-weight="800" text-anchor="middle" fill="#1d1a2f" font-family="'Baloo 2',sans-serif">${b}</text></svg>`;

  /* ---------- Finn: deler, strenger, steder på halsen og fingre ---------- */
  T.finn = (el, ov, c) => {
    const opp = lag("div", "oppgave"), flate = lag("div", "finnflate"), pr = lag("p", "prog"), mk = lag("div"); el.append(opp, flate, pr, mk);
    let l, h = null, k = 0, feil = 0, mik = null, laast = false;
    const D = TEGN.DELER;
    if (ov.hva === "del") l = bl(ov.liste || Object.keys(D)).map(x => ({ id: x, sp: `Trykk på <b>${D[x].navn}</b>` }));
    else if (ov.hva === "finger" || ov.hva === "pima") l = bl((ov.hva === "pima" ? ["p", "i", "m", "a"] : ["1", "2", "3", "4"]).flatMap(x => [x, x])).map(x => ({ id: x, sp: { 1: "Finger <b>1</b>, pekefingeren", 2: "Finger <b>2</b>, langfingeren", 3: "Finger <b>3</b>, ringfingeren", 4: "Finger <b>4</b>, lillefingeren", p: "<b>p</b>, tommelen", i: "<b>i</b>, pekefingeren", m: "<b>m</b>, langfingeren", a: "<b>a</b>, ringfingeren" }[x] }));
    else if (ov.hva === "streng") { const a = bl([6, 5, 4, 3, 2, 1]), b = bl([6, 5, 4, 3, 2, 1]); l = a.concat(b[0] === a[5] ? b.reverse() : b).slice(0, ov.n || 8).map(s => ({ s, b: 0, sp: `Finn streng <b>${strengnavn(s)}</b>` })); }
    else if (ov.hva === "tab") l = bl(ov.steder).map(([s, b]) => ({ s, b, sp: `Trykk der taben viser ${minitab(s, b)}` }));
    else if (ov.navnTone) l = bl(ov.steder).map(([s, b]) => ({ s, b, sp: `Finn tonen <b>${nn(s, b)}</b> på streng <b>${strengnavn(s)}</b>` }));
    else l = bl(ov.steder).map(([s, b]) => ({ s, b, sp: `Streng <b>${strengnavn(s)}</b>, bånd <b>${b || "0 (løs)"}</b>` }));
    const paaHals = l[0].s !== undefined;
    function vis() {
      laast = false; pr.textContent = `${k} av ${l.length} funnet`;
      if (k >= l.length) { opp.innerHTML = "Alt er funnet! ★"; if (h) h.merk([]); c.ferdig(stj(feil, l.length)); return; }
      opp.innerHTML = l[k].sp;
    }
    const riktig = (s, b) => { laast = true; if (h) { h.blink(s, b, "ja"); h.sving(s); } k++; opp.classList.remove("nei"); setTimeout(vis, 420); };
    function gal(t) { feil++; opp.classList.remove("nei"); void opp.offsetWidth; opp.classList.add("nei"); opp.innerHTML = `${t} ${l[k].sp}`; if (h && feil % 3 === 0) { h.merk([[l[k].s, l[k].b, "vil"]]); setTimeout(() => h.merk([]), 1600); } }
    if (paaHals) {
      h = HALS.lag(flate, { hand: false, til: ov.til, navn: ov.navn, vedTrykk(s, b) {
        if (laast || k >= l.length) return; const q = l[k]; TONE.spill(GREP.tone(s, ov.hva === "streng" ? 0 : b)); h.sving(s);
        if (s === q.s && (ov.hva === "streng" || b === q.b)) riktig(s, q.b); else { h.blink(s, b, "nei"); gal(ov.hva === "streng" ? `Det var ${strengnavn(s)}.` : `Det var streng ${nn(s)}, bånd ${b}.`); }
      } });
      let brukt = true;
      mik = MIK.felt(mk, { tone(t) { if (laast || k >= l.length) return; const q = l[k], vil = GREP.tone(q.s, q.b); if (t.ny) brukt = false; if (brukt) return; if (t.midi === vil || (t.midi % 12 === vil % 12 && ov.hva !== "streng")) { brukt = true; riktig(q.s, q.b); } else if (t.holdt > 180) { brukt = true; gal(`Jeg hørte ${LYD.norsk(t.navn)}.`); } } });
    } else {
      const teg = lys => { flate.innerHTML = ov.hva === "del" ? TEGN.gitar({ lys }) : `<div class="haand">${TEGN.hand({ sett: ov.hva === "pima" ? "pima" : "tall", lys })}</div>`; if (ov.hva !== "del") flate.querySelectorAll(".fnavn text").forEach(t => { t.textContent = k < l.length && !lys.length ? "?" : t.textContent; }); };
      teg([]);
      flate.addEventListener("click", e => { const q = e.target.closest("[data-del],[data-f]"); if (!q || laast || k >= l.length) return; const id = q.dataset.del || q.dataset.f; LYD.start(); if (id === l[k].id) { teg([id]); TONE.spill("E4", { styrke: .5 }); TONE.spill("G4", { naar: .1, styrke: .5 }); laast = true; k++; setTimeout(() => { vis(); teg([]); }, 600); } else { TONE.spill("E2", { demp: true }); gal(ov.hva === "del" ? `Det var ${D[id] ? D[id].navn : "noe annet"}.` : "Nesten!"); } });
    }
    vis();
    return () => { if (h) h.stopp(); if (mik) mik.stopp(); };
  };

  /* ---------- Spørsmål, med bilde og lyd ---------- */
  T.quiz = (el, ov, c) => {
    const l = ov.bland === false ? ov.sp : bl(ov.sp); let k = 0, feil = 0, scene = null;
    const vis = () => {
      if (scene) { scene(); scene = null; } el.innerHTML = "";
      if (k >= l.length) { el.append(lag("div", "oppgave", "Ferdig! ★")); c.ferdig(stj(feil, l.length + 1)); return; }
      const q = l[k], bilde = lag("div", "quizbilde"), svar = lag("div", "svar"), f = lag("p", "forklaring"); f.setAttribute("role", "status");
      el.append(lag("div", "oppgave", q.q));
      if (q.scene) { el.append(bilde); scene = SCENER.kjor(bilde, q.scene, {}); }
      if (q.lyd) { const sp = () => spillLyd(q.lyd); el.append(knapp("▶ Hør igjen", "big teal", sp)); setTimeout(sp, 250); }
      el.append(svar, f, lag("p", "prog", `${k + 1} av ${l.length}`)); let ferdig = false;
      const valg = q.a.map((t, i) => ({ t, r: i === (q.r || 0) }));
      (q.fast ? valg : bl(valg)).forEach(v => { const b = knapp(v.t, "svarknapp", () => { if (ferdig) return; if (v.r) { ferdig = true; b.classList.add("ja"); f.innerHTML = q.f || "Riktig!"; const n = knapp("Neste →", "big", () => { k++; vis(); }); el.append(n); n.focus({ preventScroll: true }); n.scrollIntoView({ block: "nearest" }); } else { feil++; b.classList.add("nei"); b.disabled = true; f.innerHTML = q.hint || "Prøv en gang til!"; } }); svar.append(b); });
    };
    vis(); return () => { if (scene) scene(); };
  };
  // lyd: [[tone, omSek], …] eller {akk: "Am"} eller {akker: ["G", "C"]}
  function spillLyd(l) { LYD.stopp(); if (l.akk) TONE.akkord(GREP.klang(GREP.grep(l.akk)), { spre: .03 }); else if (l.akker) l.akker.forEach((a, i) => TONE.akkord(GREP.klang(GREP.grep(a)), { naar: i * 1.1, lengde: 1 })); else l.forEach(([t, om]) => TONE.spill(t, { naar: om || 0 })); }

  /* ---------- Dra over strengene ---------- */
  T.dra = (el, ov, c) => {
    const l = ov.l || ["ned", "ned", "ned", "ned"], opp = lag("div", "oppgave"), f = lag("div"), pr = lag("div", "prikker"), mk = lag("div"), g = GREP.grep(ov.navn || "Em"), t = GREP.klang(g); el.append(opp, f, pr, mk);
    let k = 0, sist = 0, feil = 0; const felt = SLAGFELT.lag(f, { demp: ov.demp, vedStreng(s) { TONE.spill(t[6 - s], { demp: ov.demp }); }, vedDrag(ned, st) { if (st.length < (ov.demp ? 2 : 3)) { vis("Dra over flere strenger."); return; } tell(ned); } }); felt.akkord(g);
    const vis = m => { pr.innerHTML = l.map((x, i) => `<i class="${i < k ? "paa" : i === k ? "naa" : ""}">${x === "ned" ? "↓" : "↑"}</i>`).join(""); opp.innerHTML = m || (k >= l.length ? "Fint! ★" : `Dra <b>${l[k] === "ned" ? "nedover ↓" : "oppover ↑"}</b> over strengene`); };
    function tell(ned) { if (k >= l.length || performance.now() - sist < 160) return; sist = performance.now(); if ((l[k] === "ned") !== ned) { feil++; vis(`Den gikk ${ned ? "ned" : "opp"}. Nå skal den ${l[k] === "ned" ? "ned ↓" : "opp ↑"}`); return; } k++; vis(); if (k >= l.length) c.ferdig(stj(feil, l.length)); }
    const mik = MIK.felt(mk, { egenTekst: true, anslag() { felt.dra(l[Math.min(k, l.length - 1)]); mik.melding("Jeg hørte et slag!", "ja"); tell(l[k] === "ned"); } });
    vis(); return () => { felt.stopp(); mik.stopp(); };
  };

  /* ---------- Rytmespillet: slå når klossen er ved streken ---------- */
  T.rytme = (el, ov, c) => {
    // ov.m: lengder (minus = pause), ov.bpm, ov.takt, ov.runder
    const takt = ov.takt || 4, l = []; let t = 0; for (let r = 0; r < (ov.runder || 2); r++) ov.m.forEach(x => { l.push({ t, d: Math.abs(x), p: x < 0 }); t += Math.abs(x); });
    const sum = t, vil = l.filter(x => !x.p), bane = lag("div", "bane"), pad = lag("button", "slagpad", "<b>Slå!</b><span>Trykk i takt</span>"), info = lag("p", "sctekst", ov.tekst || "Trykk <b>Start</b>. Slå når klossen treffer streken."), kn = lag("div", "acts"), mk = lag("div"); pad.type = "button"; el.append(info, bane, pad, kn, mk);
    let mot = null, raf = 0, treff = 0, bom = 0, dod = false;
    bane.innerHTML = `<div class="blokker"></div><i class="mal"></i><b class="telling"></b>`; const bk = bane.querySelector(".blokker"), tl = bane.querySelector(".telling"), PX = () => Math.max(46, Math.min(92, bane.clientWidth / 7.2));
    const tegn = slag => { const w = PX(), x0 = bane.clientWidth * .2, sg = HB.venstre() ? 1 : 1; bk.style.transform = `translateX(${x0 - slag * w * sg}px)`; };
    const bygg = () => { const w = PX(); bk.innerHTML = l.map((q, i) => `<span class="bl${q.p ? " pause" : ""}${q.kl ? " " + q.kl : ""}" data-i="${i}" style="left:${q.t * w}px;width:${q.d * w - 5}px">${q.p ? "hvil" : ""}</span>`).join("") + Array.from({ length: Math.ceil(sum / takt) + 1 }, (_, i) => `<em style="left:${i * takt * w - 4}px"></em>`).join(""); };
    const start = () => {
      if (mot) mot.stopp(); l.forEach(q => { q.kl = ""; }); treff = bom = 0; bygg(); kn.hidden = true; info.innerHTML = "Hør på tellingen …";
      const h = []; for (let i = 0; i < sum; i++) h.push({ t: i, lyd: om => { if (!MIK.paa()) LYD.klikk(i % takt === 0, om); }, syn: () => { tl.textContent = i % takt + 1; bane.classList.toggle("tung", i % takt === 0); } });
      mot = MOTOR({ hend: h, bpm: ov.bpm || 76, til: sum + .6, inntelling: takt, vedTell: { lyd: (n, om) => { if (!MIK.paa()) LYD.klikk(n === 0, om); }, syn: n => { tl.textContent = n + 1; } }, slutt });
      const r = () => { if (dod || !mot) return; const s = mot.slag(); tegn(s); l.forEach((q, i) => { if (!q.p && !q.kl && s > q.t + .45) { q.kl = "borte"; bk.children[i].classList.add("borte"); } }); raf = requestAnimationFrame(r); }; cancelAnimationFrame(raf); r();
    };
    function slaa() {
      if (!mot) { start(); return; } const s = mot.slag() - (MIK.paa() ? .06 : .02), v = Math.min(.42, .24 / mot.per()); pad.classList.remove("puff"); void pad.offsetWidth; pad.classList.add("puff"); TONE.spill(ov.tone || "E4", { lengde: .25, styrke: .5 });
      const q = vil.filter(x => !x.kl && Math.abs(x.t - s) < v).sort((a, b) => Math.abs(a.t - s) - Math.abs(b.t - s))[0];
      if (q) { const av = Math.abs(q.t - s) * mot.per(); q.kl = av < .09 ? "perfekt" : "bra"; treff++; bk.children[l.indexOf(q)].classList.add(q.kl); info.innerHTML = av < .09 ? "<b class='ja'>Midt på!</b>" : s < q.t ? "Litt tidlig" : "Litt sent"; } else if (s > -.4) { bom++; info.innerHTML = "<b class='nei'>Der var det ingen kloss</b>"; }
    }
    function slutt() { mot = null; cancelAnimationFrame(raf); const a = (treff - bom * .5) / vil.length; info.innerHTML = `Du traff <b>${treff} av ${vil.length}</b>${bom ? ` og slo ${bom} ekstra` : ""}.`; kn.hidden = false; kn.innerHTML = ""; kn.append(knapp("↺ En gang til", "big alt", start)); if (c.resultat) c.resultat(treff, vil.length, bom); if (treff) c.ferdig(a >= .8 ? 3 : a >= .5 ? 2 : 1); }
    pad.addEventListener("pointerdown", e => { e.preventDefault(); slaa(); }); pad.addEventListener("keydown", e => { if ((e.key === " " || e.key === "Enter") && !e.repeat) { e.preventDefault(); slaa(); } });
    kn.append(knapp("▶ Start", "big teal", start)); bygg(); tegn(0);
    const mik = MIK.felt(mk, { egenTekst: true, anslag() { mik.melding("Slag!", "ja"); if (mot) { const g = TONE.spill; TONE.spill = () => null; try { slaa(); } finally { TONE.spill = g; } } }, paa: p => { if (p) info.innerHTML = "Jeg lytter. Metronomen blinker i stedet for å klikke."; } });
    return () => { dod = true; if (mot) mot.stopp(); cancelAnimationFrame(raf); mik.stopp(); };
  };

  /* ---------- Felles for «Spill med»: fart, metronom, løkke ---------- */
  function styring(el, { harAkk, harMel, takter, endret }) {
    const st = { fart: +(BOK.innst("fart") || 80), met: BOK.innst("met") !== false, mel: BOK.innst("mel") !== false, akk: BOK.innst("akk") !== false, lokke: false, fra: 1, til: Math.min(2, takter) };
    el.className = "styring";
    el.innerHTML = `<label class="fart"><span>Fart <b></b></span><input type="range" min="40" max="120" step="5" value="${st.fart}" aria-label="Fart i prosent"></label><div class="brytere">${[["met", "Metronom"], harMel && ["mel", "Melodi"], harAkk && ["akk", "Akkorder"], takter > 2 && ["lokke", "Løkke"]].filter(Boolean).map(([k, t]) => `<button type="button" class="bryter" data-k="${k}" aria-pressed="false">${t}</button>`).join("")}</div><div class="lokkevalg" hidden><span>Øv på takt</span><span class="ltall"><button type="button" data-l="fra-" aria-label="Start én takt før">−</button><b class="lf"></b><button type="button" data-l="fra+" aria-label="Start én takt senere">+</button></span><span>til</span><span class="ltall"><button type="button" data-l="til-" aria-label="Slutt én takt før">−</button><b class="lt"></b><button type="button" data-l="til+" aria-label="Slutt én takt senere">+</button></span></div>`;
    const vis = () => { el.querySelector(".fart b").textContent = st.fart + " %"; el.querySelectorAll(".bryter").forEach(b => b.setAttribute("aria-pressed", !!st[b.dataset.k])); el.querySelector(".lokkevalg").hidden = !st.lokke; el.querySelector(".lf").textContent = st.fra; el.querySelector(".lt").textContent = st.til; };
    el.querySelector("input").addEventListener("input", e => { st.fart = +e.target.value; BOK.settInnst("fart", String(st.fart)); vis(); endret("fart"); });
    el.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; if (b.dataset.k) { const k = b.dataset.k; st[k] = !st[k]; if (k !== "lokke") BOK.settInnst(k, st[k]); vis(); endret(k); } else if (b.dataset.l) { const [k, d] = [b.dataset.l.slice(0, 3), b.dataset.l.endsWith("+") ? 1 : -1]; st[k] = Math.max(1, Math.min(takter, st[k] + d)); if (st.fra > st.til) { if (k === "fra") st.til = st.fra; else st.fra = st.til; } vis(); endret("lokke"); } });
    vis(); return { st, vis };
  }
  // Segmentknapp: to måter å øve på
  /* Smal skjerm: alt under hverandre i den rekkefølgen det står. Bred skjerm: venstre og høyre spalte (stil.css). */
  function spalter(el, topp, alle, hoyre) {
    const v = lag("div", "kol"), h = lag("div", "kol"); el.classList.add("spalter");
    alle.forEach((x, i) => { x.style.order = i + 1; (hoyre.includes(x) ? h : v).append(x); }); el.append(...topp, v, h);
  }
  // Mens det spilles: notene øverst på skjermen og stoppknappen festet nederst
  function spiller(el, paa, foran) { el.classList.toggle("itakt", !!paa); if (paa && foran.getBoundingClientRect().top < 0 || paa && el.getBoundingClientRect().bottom > innerHeight) foran.scrollIntoView({ block: "start", behavior: HB.rolig() ? "auto" : "smooth" }); }
  function valgrad(el, l, valgt, f) { el.className = "segment"; el.setAttribute("role", "tablist"); l.forEach(([k, t]) => { const b = knapp(t, "", () => { [...el.children].forEach(x => x.setAttribute("aria-selected", x === b)); f(k); }); b.setAttribute("role", "tab"); b.setAttribute("aria-selected", k === valgt); el.append(b); }); }
  // Ingen fasit å måle mot: barnet sier selv hvordan det gikk.
  function selv(el, f) { el.innerHTML = ""; el.className = "selv"; el.append(lag("p", "", "<b>Hvordan gikk det?</b>")); const r = lag("div", "svar"); [["★ Jeg øver ennå", 1], ["★★ Nesten!", 2], ["★★★ Jeg klarte det!", 3]].forEach(([t, n]) => r.append(knapp(t, "svarknapp", () => f(n)))); el.append(r); el.scrollIntoView({ block: "nearest", behavior: HB.rolig() ? "auto" : "smooth" }); }

  function fingreFor(plass, pos) {   // [[streng, bånd]] → {finger: {s, b}}
    const p = plass.filter(x => x[1] > 0).sort((a, b) => a[1] - b[1] || b[0] - a[0]), ut = {}; if (!p.length) return ut;
    if (p.length === 1) { ut[GREP.finger(p[0][1], pos)] = { s: p[0][0], b: p[0][1] }; return ut; }
    let f = 0, f0 = 0; p.forEach(([s, b], i) => { f = i ? Math.min(4, Math.max(f + 1, f0 + b - p[0][1])) : (f0 = pos ? GREP.finger(b, pos) : 1); ut[f] = { s, b }; }); return ut;
  }

  /* ---------- Melodi: steg for steg, eller spill med i takt ---------- */
  T.melodi = (el, ov, c) => {
    const s = SANGER.hent(ov.sang), arp = !!s.arp, seg = lag("div"), ark = lag("div", "ark papir"), naaE = lag("div"), felt0 = lag("div"), hals0 = lag("div"), pr = lag("p", "prog"), styr = lag("div"), kn = lag("div", "acts"), selvE = lag("div");
    spalter(el, [seg], [ark, naaE, pr, felt0, hals0, styr, kn, selvE], [felt0, hals0, kn]);
    const maks = Math.max(...s.hend.flatMap(h => h.plass.map(p => p[1]))), N = s.hend.length, spilles = s.hend.filter(h => !h.pause);
    const h = HALS.lag(hals0, { fra: s.pos ? s.pos - 1 : 0, til: s.pos ? s.pos + 4 : maks > 4 ? Math.min(7, maks) : undefined, vedTrykk: arp ? undefined : (st, b) => { TONE.spill(GREP.tone(st, b)); h.sving(st, { baand: b }); inn(GREP.tone(st, b), "skjerm", st, b); } });
    const felt = arp ? SLAGFELT.lag(felt0, { hand: "fingre", vedStreng(st) { const g = grepVed(modus === "steg" ? cur : naaI); if (g.b[6 - st] === null) return; const m = GREP.tone(st, g.b[6 - st]); TONE.spill(m); h.sving(st); inn(m, "skjerm", st, g.b[6 - st]); } }) : null;
    const nt = NOTER.vis(ark, { noter: s.noter, takt: s.takt, toneart: s.toneart, opptakt: s.opptakt, tekst: s.tekst }, { oktav: 1, navn: true, under: s.plukk || (s.buer ? s.hend.map((q, i) => i && !q.pause && !s.hend[i - 1].pause && q.d <= .5 && s.hend[i - 1].d <= .5 && q.plass[0][0] === s.hend[i - 1].plass[0][0] && (s.buer === "h" ? q.plass[0][1] > s.hend[i - 1].plass[0][1] : q.plass[0][1] < s.hend[i - 1].plass[0][1]) ? s.buer : "") : undefined), tab: n => s.hend[n.i].plass, farge: n => { const f = Object.keys(fingreFor(s.hend[n.i].plass, s.pos))[0]; return arp ? null : f ? `var(--f${f})` : null; }, vedTrykk: i => { if (modus === "steg" && !demo) { cur = i; vis(); } else if (st.st.lokke) { const tk = Math.max(1, Math.min(s.takter, 1 + Math.floor((s.hend[i].t - s.opptakt) / s.taktlengde + .001))); if (Math.abs(tk - st.st.fra) <= Math.abs(tk - st.st.til) && tk < st.st.til) st.st.fra = tk; else st.st.til = tk; if (st.st.fra > st.st.til) st.st.fra = st.st.til; st.vis(); endret("lokke"); } } });
    const rad = naarad(naaE); let modus = "steg", cur = 0, feil = 0, forsok = 0, mot = null, naaI = 0, treff = new Set(), brukt = false, demo = false, sistPc = -1, egne = 0, ferdigSagt = false;
    const grepVed = i => { const t = s.hend[Math.max(0, Math.min(N - 1, i))].t, a = s.akkorder.find(q => t >= q.t - .001 && t < q.t + q.d - .001) || s.akkorder[0]; return GREP.grep(a.a); };
    // Noten som skal spilles. Bare notevinduet ruller, aldri siden: da blir halsen liggende i ro. («her» hindrer rullingen i noter.js.)
    function markNaa(i) {
      nt.marker(i, "naa her"); const g = ark.querySelector(`.nt[data-i="${i}"]`); if (!g || ark.scrollHeight < ark.clientHeight + 4) return;
      const a = ark.getBoundingClientRect(), r = g.getBoundingClientRect(), y = r.top - a.top; if (y < 0 || y + Math.min(r.height, a.height - 12) > a.height) ark.scrollTo({ top: ark.scrollTop + y - 8, behavior: HB.rolig() ? "auto" : "smooth" });
    }
    let sisteGrep = null;
    function vishaand(i, ms) { if (arp) { const g = grepVed(i); if (g !== sisteGrep) { sisteGrep = g; h.grep(g, { ms: 300 }); felt.akkord(g); } } else { const f = fingreFor(s.hend[i].plass, s.pos); h.flytt(f, ms === undefined ? 200 : ms); } }
    const tekstFor = q => { if (arp) return `${[...q.plukk].map(x => `<b>${x}</b>`).join(" + ")} på streng ${q.plass.map(p => nn(p[0])).join(" + ")}`; const [st, b] = q.plass[0]; return q.plass.length > 1 ? q.plass.map(p => `streng ${nn(p[0])} ${p[1] ? "bånd " + p[1] : "løs"}`).join(" og ") : `Streng <b>${nn(st)}</b>${st === 6 ? " (tykk)" : st === 1 ? " (tynn)" : ""}, ${b ? `bånd <b>${b}</b>, finger ${GREP.finger(b, s.pos)}` : "<b>løs</b>"}`; };
    function vis(melding, kl) {
      while (cur < N && s.hend[cur].pause) { nt.marker(cur, "gjort"); cur++; }
      s.hend.forEach((q, i) => i === cur ? markNaa(i) : nt.marker(i, i < cur ? "gjort" : ""));
      pr.textContent = `${spilles.filter(q => q.i < cur).length} av ${spilles.length} toner`;
      if (cur >= N) { rad.sett(boble("★"), "Ferdig!"); h.merk([]); h.slipp(); return; }
      const q = s.hend[cur]; vishaand(cur); if (!arp) h.merk(q.plass.map(p => [p[0], p[1], "vil"]));
      const f = arp ? 0 : +Object.keys(fingreFor(q.plass, s.pos))[0] || 0;
      rad.sett(q.toner.map((t, i) => boble(LYD.norsk(t), i ? 0 : f)).join(""), melding || tekstFor(q), kl);
    }
    function videre(kl) { h.blink(...s.hend[cur].plass[0], "ja"); s.hend[cur].plass.forEach(p => h.sving(p[0], { baand: p[1] })); if (arp) felt.plukk([...s.hend[cur].plukk], s.hend[cur].plass.map(p => p[0])); sistPc = LYD.midi(s.hend[cur].toner[0]) % 12; cur++; forsok = 0; vis(undefined, kl); if (cur >= N && !ferdigSagt) { ferdigSagt = true; setTimeout(() => c.ferdig(stj(feil, spilles.length)), 550); } }
    // En tone inn, fra skjermen eller mikrofonen
    function inn(m, fra, st, b) {
      if (demo) return true;
      if (modus === "med") { innTakt(m, fra); return true; }
      if (cur >= N) return true; const q = s.hend[cur], vil = q.toner.map(LYD.midi);
      const ok = fra === "skjerm" ? vil.includes(m) : vil.some(v => v % 12 === m % 12);
      if (ok) { if (fra === "mik" && vil.length > 1 && forsok < 2) { const a = mik.akkord(q.toner); if (a && a.mangler.length && a.treff < .6) { forsok++; rad.sett(q.toner.map(t => boble(LYD.norsk(t))).join(""), `Fint! Prøv å treffe ${vil.length === 2 ? "begge" : "alle"} strengene samtidig.`); return true; } } videre(); return true; }
      if (fra === "mik" && m % 12 === sistPc) return false;   // den forrige tonen klinger fortsatt
      feil++; if (st !== undefined) h.blink(st, b, "nei"); nt.marker(cur, "naa feil"); rad.sett(q.toner.map(t => boble(LYD.norsk(t))).join(""), `Det var <b>${LYD.norsk(m)}</b>. Prøv ${tekstFor(q).replace(/^Streng/, "streng")}`, "nei"); return true;
    }
    let mikBrukt = true;
    const mik = MIK.felt(rad.mik, { tone(t) { if (t.ny) mikBrukt = false; if (mikBrukt) return; const vil = modus === "steg" ? cur < N && s.hend[cur].toner.some(x => LYD.midi(x) % 12 === t.midi % 12) : true; if (vil) { mikBrukt = true; inn(t.midi, "mik"); } else if (t.holdt > 150) { mikBrukt = true; inn(t.midi, "mik"); } }, paa: () => { if (mot) stoppMed(); } });

    /* Spill med */
    const st = styring(styr, { harMel: true, harAkk: !!s.akkorder && !arp, takter: s.takter, endret }); styr.hidden = true;
    function endret(k) { if (k === "fart" && mot) mot.fart(st.st.fart / 100); if (k === "lokke") { merkLokke(); if (mot) { stoppMed(); startMed(); } } }
    const lokkegrenser = () => st.st.lokke ? [s.opptakt + (st.st.fra - 1) * s.taktlengde, Math.min(s.lengde, s.opptakt + st.st.til * s.taktlengde)] : [0, s.lengde];
    function merkLokke() { const [a, b] = lokkegrenser(); s.hend.forEach((q, i) => nt.marker(i, st.st.lokke && q.t >= a - .001 && q.t < b - .001 ? "lokke" : "")); }
    function innTakt(m, fra) {
      if (!mot) return; brukt = true; const sl = mot.slag() - (fra === "mik" ? .09 / mot.per() : .02), v = Math.min(.55, .3 / mot.per());
      const q = s.hend.filter(x => !x.pause && !treff.has(x.i) && Math.abs(x.t - sl) < v && x.toner.some(t => fra === "skjerm" ? LYD.midi(t) === m : LYD.midi(t) % 12 === m % 12)).sort((a, b) => Math.abs(a.t - sl) - Math.abs(b.t - sl))[0];
      if (q) { treff.add(q.i); nt.marker(q.i, "truffet"); q.plass.forEach(p => h.blink(p[0], p[1], "ja")); }
    }
    function startMed(somDemo) {
      LYD.start(); selvE.innerHTML = ""; selvE.className = ""; demo = !!somDemo; treff = new Set(); brukt = false; nt.marker(null); merkLokke(); h.merk([]); ferdigSagt = false;
      const [fra, til] = somDemo ? [0, s.lengde] : lokkegrenser(), O = st.st, stille = () => MIK.paa() && !somDemo, hend = [];
      s.hend.forEach((q, i) => { hend.push({ t: Math.max(fra, q.t - .12), syn: () => { if (!q.pause) vishaand(i, 120); } }); hend.push({ t: q.t, lyd: om => { if (!q.pause && (O.mel || somDemo) && !stille()) q.toner.forEach(t => TONE.spill(t, { naar: om, styrke: .62 })); }, syn: () => { naaI = i; if (i && !treff.has(i - 1)) nt.marker(i - 1, "gjort" + (O.lokke ? " lokke" : "")); markNaa(i); if (!q.pause) { q.plass.forEach(p => h.sving(p[0], { baand: p[1] })); if (arp) felt.plukk([...q.plukk], q.plass.map(p => p[0])); rad.sett(q.toner.map(t => boble(LYD.norsk(t))).join(""), tekstFor(q)); } else rad.sett(boble("–"), "Stille …"); } }); });
      if (s.akkorder && !arp) s.akkorder.forEach(a => hend.push({ t: a.t, lyd: om => { if (O.akk && !stille()) TONE.akkord(GREP.klang(GREP.grep(a.a)), { naar: om, styrke: .2, lengde: a.d * 60 / (s.tempo * O.fart / 100) }); } }));
      const kl = s.takt === "6/8" ? 1.5 : s.takt === "3/8" ? .5 : 1; for (let t = s.opptakt % s.taktlengde ? s.opptakt - Math.floor(s.opptakt / kl) * kl : 0; t < s.lengde - .001; t += kl) { const tt = t; hend.push({ t: tt, lyd: om => { if (O.met && !stille() && !somDemo) LYD.klikk(Math.abs((tt - s.opptakt + s.taktlengde * 9) % s.taktlengde) < .001, om); }, syn: () => ark.classList.toggle("takt") }); }
      hend.sort((a, b) => a.t - b.t);
      const inn0 = somDemo ? 0 : s.opptakt && fra === 0 ? s.taktlengde * (s.taktlengde < 2 ? 2 : 1) - (s.opptakt % s.taktlengde) + (s.opptakt > s.taktlengde / 2 ? s.taktlengde : 0) * 0 : s.taktlengde * (s.taktlengde < 2 ? 2 : 1);
      mot = MOTOR({ hend, bpm: s.tempo, fart: O.fart / 100, fra, til, lokke: O.lokke && !somDemo, inntelling: Math.max(0, inn0), tellslag: kl, vedTell: { lyd: (n, om) => { if (!MIK.paa()) LYD.klikk(n === 0, om); }, syn: n => rad.sett(boble(n + 1), "Gjør deg klar …", "", "Telling") }, slutt() { mot = null; const varDemo = demo; demo = false; knapper(); if (varDemo) { if (modus === "steg") vis(); else { nt.marker(null); rad.sett(boble("♪"), "Nå er det din tur!"); } return; } slutt(); } });
      knapper();
    }
    function slutt() {
      const n = spilles.length; pr.textContent = "";
      if (brukt) { const a = treff.size / n; spilles.forEach(q => nt.marker(q.i, treff.has(q.i) ? "truffet" : "borte")); rad.sett(boble("★"), `Du traff <b>${treff.size} av ${n}</b> toner.`); if (treff.size) c.ferdig(a >= .8 ? 3 : a >= .5 ? 2 : 1); }
      else { rad.sett(boble("♪"), "Ferdig!"); selv(selvE, x => { selvE.innerHTML = ""; selvE.className = ""; c.ferdig(x); }); }
    }
    function stoppMed() { if (mot) mot.stopp(); mot = null; demo = false; LYD.stopp(); knapper(); nt.marker(null); if (modus === "steg") vis(); else { merkLokke(); rad.sett(boble("♪"), "Trykk ▶ for å starte."); } }
    function knapper() {
      kn.innerHTML = ""; spiller(el, mot, ark);
      if (mot) kn.append(knapp("■ Stopp", "big", stoppMed));
      else if (modus === "steg") kn.append(knapp("▶ Hør den først", "big teal", () => startMed(true)), knapp("↺ Start på nytt", "big alt", () => { cur = 0; feil = 0; ferdigSagt = false; vis(); }));
      else kn.append(knapp("▶ Spill med", "big teal", () => startMed()), knapp("🔈 Bare hør", "big alt", () => startMed(true)));
      if (!mot) kn.append(knapp("Jeg spilte den på gitaren min", "big alt", () => c.ferdig(3)));
    }
    valgrad(seg, [["steg", "Steg for steg"], ["med", "Spill med i takt"]], "steg", k => { if (mot) { mot.stopp(); mot = null; demo = false; LYD.stopp(); } modus = k; styr.hidden = k !== "med"; selvE.innerHTML = ""; selvE.className = ""; pr.hidden = k !== "steg"; nt.marker(null); h.merk([]); cur = 0; feil = 0; ferdigSagt = false; knapper(); if (k === "steg") vis(); else { merkLokke(); rad.sett(boble("♪"), "Trykk ▶. Først telles det, så følger du den gule markøren."); } });
    knapper(); vis();
    return () => { if (mot) mot.stopp(); mik.stopp(); h.stopp(); if (felt) felt.stopp(); nt.stopp(); LYD.stopp(); };
  };

  /* ---------- Akkordlytting ----------
     Omtrentlig: flere strenger gir de samme overtonene, så «mangler» betyr «ser ut til å mangle». */
  function akkordLytter(mik, faaGrep, svar) {
    let id = 0;
    return () => {
      const n = ++id, g = faaGrep(); if (!g) return; const maal = [];
      [170, 300, 430].forEach(ms => setTimeout(() => { if (n !== id) return; const a = mik.akkord(GREP.klang(g).filter(x => x !== null)); if (a) maal.push(a); if (ms === 430 && maal.length) { maal.sort((x, y) => y.treff - x.treff); const b = maal[0]; if (b.stille) return; const st = b.mangler.length ? strengerSomMangler(g, b.mangler) : []; svar(b.treff, st, b, g); } }, ms));
    };
  }
  const strengerSomMangler = (g, m) => [6, 5, 4, 3, 2, 1].filter(s => g.b[6 - s] !== null && m.includes(LYD.navn(GREP.tone(s, g.b[6 - s])).replace(/-?\d/, "")));

  /* ---------- Grep: sett fingrene, slå på strengene ---------- */
  T.grep = (el, ov, c) => {
    const l = ov.grep, topp = lag("div", "greptopp"), opp = lag("div", "oppgave"), h0 = lag("div"), f0 = lag("div"), mk = lag("div"), kn = lag("div", "acts"), pr = lag("div", "prikker"); spalter(el, [], [topp, opp, h0, f0, pr, mk, kn], [h0, f0]);
    let k = 0, g, satt, feil = 0, fase = "", rent = new Set(), prov = 0, laast = false;
    const h = HALS.lag(h0, { til: ov.til, vedTrykk(s, b) {
      if (fase !== "sett" || laast) { TONE.spill(GREP.tone(s, b)); h.sving(s); return; }
      const q = g.fingre.find(f => !satt[f.f] && f.b === b && (f.barre ? s <= f.s && s >= f.til : f.s === s));
      if (q) { satt[q.f] = q; TONE.spill(GREP.tone(q.s, q.b), { styrke: .5 }); flytt(); h.blink(q.s, q.b, "ja"); tegnDia(); if (Object.keys(satt).length === g.fingre.length) klar(); else be(); }
      else { feil++; h.blink(s, b, "nei"); TONE.spill(GREP.tone(s, b), { demp: true, styrke: .4 }); be(`Der er det ingen finger.`); if (feil % 2 === 0) vis1(); }
    } });
    const felt = SLAGFELT.lag(f0, { lav: true, vedStreng(s) { if (g.b[6 - s] === null) return; const holdt = fase !== "sett"; TONE.spill(GREP.tone(s, holdt ? g.b[6 - s] : 0)); h.sving(s); if (fase === "rent") sjekkRent(s); }, vedDrag(ned, st) { if (fase === "slaa" && st.length >= 2) neste("Det klinger!"); } });
    // Vis fingrene som er satt, med samme plassering som i hele grepet.
    function flytt() { const del = { ...g, fingre: g.fingre.filter(f => satt[f.f]) }; return h.grep(del, { ms: 260 }); }
    const tegnDia = () => { const a = g.fingre.filter(f => satt[f.f]).concat(g.fingre.filter(f => !satt[f.f])); topp.querySelector(".tegning").innerHTML = DIAGRAM.svg(g, {}); topp.querySelectorAll(".d-f").forEach((x, i) => x.classList.toggle("satt", !!satt[g.fingre[i].f])); return a; };
    const vis1 = () => { const q = g.fingre.find(f => !satt[f.f]); if (q) { h.merk([[q.s, q.b, "vil", q.f]]); setTimeout(() => h.merk([]), 1500); } };
    function be(m) { const q = g.fingre.find(f => !satt[f.f]); if (q) opp.innerHTML = `${m ? m + " " : ""}Finger <b class="fing f${q.f}">${q.f}</b>: ${q.barre ? `legg den over strengene i <b>bånd ${q.b}</b>` : `<b>streng ${strengnavn(q.s)}</b>, <b>bånd ${q.b}</b>`}`; }
    function klar() { if (ov.enOgEn) { fase = "rent"; rent = new Set(); opp.innerHTML = "Hør på <b>én streng om gangen</b>. Klinger alle?"; } else { fase = "slaa"; opp.innerHTML = `Dra over strengene og hør <b>${GREP.vis(l[k].split("/")[0])}</b>!`; } prikk(); }
    function sjekkRent(s) { rent.add(s); const vil = g.b.map((x, i) => x === null ? 0 : 6 - i).filter(Boolean); prikk(); if (vil.every(x => rent.has(x))) neste("Alle strengene klinger!"); }
    function prikk() { pr.innerHTML = fase === "rent" ? g.b.map((x, i) => x === null ? "" : `<i class="${rent.has(6 - i) ? "paa" : ""}">${nn(6 - i)}</i>`).join("") : l.length > 1 ? l.map((x, i) => `<i class="${i < k ? "paa" : i === k ? "naa" : ""}">${GREP.vis(x.split("/")[0])}</i>`).join("") : ""; }
    function neste(m) { if (laast) return; laast = true; opp.innerHTML = `<b class="ja">✓ ${m}</b>`; BOK.kanGrep(l[k].split("/")[0]); setTimeout(() => { k++; if (k >= l.length) { pr.innerHTML = ""; c.ferdig(stj(feil, l.reduce((a, x) => a + GREP.grep(x).fingre.length, 0) + 1)); } else ny(); }, 900); }
    function ny() {
      laast = false; g = GREP.grep(l[k]); satt = {}; prov = 0; felt.akkord(g); h.merk([]);
      topp.innerHTML = `<div class="tegning"></div><div><p class="small">Grep ${k + 1} av ${l.length}</p><h3>${GREP.vis(l[k].split("/")[0])}</h3><p class="small">${GREP.TYPER[GREP.del(g.akk).type].om}</p></div>`; topp.lastChild.append(knapp("▶ Vis meg", "pill", async () => { if (laast) return; laast = true; const nr = k; fase = "vis"; await h.grep(g, { stegvis: true }); if (nr !== k || !el.isConnected) return; SCENER.slaa({ lyd: true }, g, h, felt); MIK.stille(1500); setTimeout(() => { if (nr !== k || !el.isConnected) return; laast = false; satt = {}; flytt(); tegnDia(); fase = "sett"; if (g.fingre.length) be("Nå du!"); else klar(); }, 1300); }));
      tegnDia(); flytt(); if (g.fingre.length) { fase = "sett"; be(); } else klar(); prikk();
    }
    let rBrukt = true;
    const sjekk = akkordLytter({ akkord: t => mik.akkord(t) }, () => laast ? null : g, (treff, mangler) => {
      if (laast || ov.enOgEn && fase === "rent") return; prov++;
      if (treff >= .74 && !mangler.length) { satt = Object.fromEntries(g.fingre.map(f => [f.f, f])); flytt(); tegnDia(); mik.melding("Det høres riktig ut!", "ja"); neste("Det klinger!"); }
      else if (mangler.length && treff > .3) { mik.melding(`Nesten! ${mangler.length === 1 ? `Streng ${strengnavn(mangler[0])} ser` : `Strengene ${mangler.map(x => nn(x)).join(" og ")} ser`} ut til å mangle. ${mangler.some(x => g.b[6 - x]) ? "Trykk hardere, tett ved båndstaven." : "Kanskje en finger er borti? Rund fingrene."}`, "nei"); mangler.forEach(s => h.blink(s, g.b[6 - s] || 0, "nei")); }
      else mik.melding(prov > 2 ? "Jeg er ikke sikker. Høres det fint ut for deg, kan du gå videre." : `Jeg hørte ikke hele akkorden. Slå rolig én gang over strengene.`, "nei");
    });
    const mik = MIK.felt(mk, { egenTekst: true, anslag: () => sjekk(), tone(t) { if (fase !== "rent" || laast) return; if (t.ny) rBrukt = false; if (rBrukt) return; const s = [6, 5, 4, 3, 2, 1].find(x => g.b[6 - x] !== null && !rent.has(x) && GREP.tone(x, g.b[6 - x]) === t.midi); if (s) { rBrukt = true; h.sving(s); mik.melding(`Streng ${strengnavn(s)} klinger!`, "ja"); sjekkRent(s); } }, paa: p => { if (p) mik.melding(ov.enOgEn ? "Ta grepet, og spill én streng om gangen." : "Ta grepet, og slå rolig én gang. Jeg hører omtrent om det stemmer."); } });
    kn.append(knapp("Jeg klarte det på gitaren min", "big alt", () => { l.forEach(x => BOK.kanGrep(x.split("/")[0])); c.ferdig(3); }));
    ny(); return () => { h.stopp(); felt.stopp(); mik.stopp(); };
  };

  /* ---------- Ett minutts bytte ---------- */
  T.bytte = (el, ov, c) => {
    const [A, B] = ov.par, ga = GREP.grep(A), gb = GREP.grep(B), sek = ov.sek || 60, id = [A, B].map(x => x.split("/")[0]).sort().join("-") + (sek === 60 ? "" : "-" + sek);
    const par = lag("div", "byttepar"), h0 = lag("div"), rad = lag("div", "bytteinfo"), pad = lag("button", "slagpad", "<b>Byttet!</b><span>Trykk hver gang grepet sitter</span>"), kn = lag("div", "acts"), mk = lag("div"), info = lag("p", "sctekst", ov.tekst || "Ta grepene på gitaren (eller i lufta). Trykk på knappen hver gang du har byttet."); pad.type = "button";
    par.innerHTML = `<div class="paa">${DIAGRAM.svg(ga, {})}</div><span>⇄</span><div>${DIAGRAM.svg(gb, {})}</div>`; rad.innerHTML = `<div><b class="ur">${sek}</b><span>sekunder</span></div><div><b class="ant">0</b><span>bytter</span></div><div><b class="rek">${BOK.rekord(id) || "–"}</b><span>rekord</span></div>`;
    spalter(el, [], [info, par, h0, rad, pad, kn, mk], [h0, par]); const h = HALS.lag(h0, { til: ov.til }), maal = ov.maal || [4, 10]; let n = 0, gaar = false, slutt = 0, ur = 0, sist = 0; h.grep(ga, { ms: 0 });
    const naa = () => n % 2 ? gb : ga, u = rad.querySelector(".ur"), an = rad.querySelector(".ant");
    function bytt() { if (performance.now() - sist < 380) return; sist = performance.now(); if (!gaar) { start(); return; } n++; an.textContent = n; an.classList.remove("puff"); void an.offsetWidth; an.classList.add("puff"); vis(); if (!MIK.paa()) TONE.akkord(GREP.klang(n % 2 ? ga : gb), { styrke: .35, lengde: .7 }); }
    function vis() { const d = par.querySelectorAll("div"); d[0].classList.toggle("paa", !(n % 2)); d[1].classList.toggle("paa", !!(n % 2)); h.grep(naa(), { ms: 260 }); }
    function start() { LYD.start(); n = 0; an.textContent = 0; gaar = true; slutt = performance.now() + sek * 1000; kn.hidden = true; info.innerHTML = "I gang! Rolig og riktig først."; vis(); clearInterval(ur); ur = setInterval(() => { const r = Math.max(0, Math.ceil((slutt - performance.now()) / 1000)); u.textContent = r; if (r <= 3 && r > 0 && u.dataset.r !== String(r)) LYD.klikk(false); u.dataset.r = r; if (!r) ferdig(); }, 100); }
    function ferdig() { clearInterval(ur); gaar = false; u.textContent = sek; const ny = BOK.nyRekord(id, n); rad.querySelector(".rek").textContent = BOK.rekord(id) || "–"; info.innerHTML = `<b>${n} bytter!</b> ${ny && n ? "Ny rekord! 🎉" : `Rekorden er ${BOK.rekord(id)}.`}`; kn.hidden = false; kn.firstChild.textContent = "↺ En gang til"; if (n) c.ferdig(n >= maal[1] ? 3 : n >= maal[0] ? 2 : 1, { tekst: `${n} bytter på ${sek} sekunder` }); }
    pad.addEventListener("pointerdown", e => { e.preventDefault(); bytt(); }); pad.addEventListener("keydown", e => { if ((e.key === " " || e.key === "Enter") && !e.repeat) { e.preventDefault(); bytt(); } });
    kn.append(knapp(`▶ Start (${sek} sekunder)`, "big teal", start), knapp("Jeg klarte det på gitaren min", "big alt", () => c.ferdig(3)));
    const mik = MIK.felt(mk, { egenTekst: true, anslag: () => sj(), paa: p => p && mik.melding("Slå én gang for hver akkord, så teller jeg byttene.") }), sj = akkordLytter({ akkord: t => mik.akkord(t) }, () => gaar ? naa() : null, (t, m, a, g) => { if (gaar && g === naa() && t >= .6) { mik.melding(`${GREP.vis(g.akk)} ✓`, "ja"); bytt(); } else if (gaar) mik.melding(`Venter på ${GREP.vis(naa().akk)} …`); });
    return () => { clearInterval(ur); h.stopp(); mik.stopp(); };
  };

  /* ---------- Akkorder i takt: slagmønstre og sanger ---------- */
  T.sang = (el, ov, c) => {
    const s = ov.sang ? SANGER.hent(ov.sang) : null, takt = s ? s.takt : ov.takt || "4/4", tl = SANGER.taktlengde({ takt }), op = s ? s.opptakt : 0; let akk = s ? s.akkorder : [];
    if (!s) { let t = 0; ov.akk.split(" ").forEach(x => { const [a, d] = x.split(":"), q = d ? +d : tl; akk.push({ a, t, d: q, takt: Math.floor(t / tl + .001) }); t += q; }); }
    // ov.lett: bruk de små grepene der de finnes
    const gr = a => GREP.grep(ov.grep && ov.grep[a] || (ov.lett && GREP.LETTE[a] ? a + "/lett" : a)), mo = SANGER.monster(ov.monster || (s ? s.monster : "fire")), tempo = ov.tempo || (s ? s.tempo : 80), slutt0 = akk[akk.length - 1].t + akk[akk.length - 1].d, takter = Math.max(...akk.map(a => a.takt)) + 1, harMel = !!(s && s.hend), kapo = ov.kapo || 0;
    const seg = lag("div"), chart = lag("div", "akkordark"), naaE = lag("div", "akknaa"), h0 = lag("div"), pil0 = lag("div"), f0 = lag("div"), info = lag("p", "sctekst"), styr = lag("div"), kn = lag("div", "acts"), selvE = lag("div"), mk = lag("div"); spalter(el, [seg], [chart, naaE, h0, pil0, f0, info, styr, kn, selvE, mk], [h0, pil0, f0, info]);
    const tekstt = s && s.taktTekst; if (tekstt && tekstt.some(x => x)) chart.classList.add("medtekst");
    chart.innerHTML = (tekstt && tekstt[0] ? `<div class="tk opp"><b>&nbsp;</b><span>${tekstt[0]}</span></div>` : "") + Array.from({ length: takter }, (_, i) => `<div class="tk" data-t="${i}"><b>${akk.filter(a => a.takt === i).map(a => `<em data-a="${akk.indexOf(a)}" style="flex:${a.d}">${GREP.vis(a.a)}</em>`).join("")}</b>${tekstt ? `<span>${(tekstt[i + 1] || "").trim() || "&nbsp;"}</span>` : ""}</div>`).join("");
    const maks = Math.max(...akk.map(a => { const g = gr(a.a); return g.fra ? 0 : Math.max(...g.b.map(x => x || 0)); })), h = HALS.lag(h0, { til: maks > 4 ? maks : undefined, kapo }), rad = SLAGRAD.lag(pil0, mo);
    let modus = "steg", cur = 0, mot = null, treff = new Set(), brukt = false, egen = false, demo = false, sagt = false, sisteG = null;
    const klang = g => GREP.klang(g, { kapo });
    const felt = SLAGFELT.lag(f0, { demp: mo.id === "demp", lav: true, vedStreng(st) { const g = gr(akk[Math.min(cur, akk.length - 1)].a); if (g.b[6 - st] === null) return; TONE.spill(GREP.tone(st, g.b[6 - st], { kapo }), { demp: mo.id === "demp", styrke: .55 }); h.sving(st); if (mot && !demo && !egen) { egen = true; innTakt("skjerm"); } else if (mot && !demo && performance.now() - sistInn > 110) innTakt("skjerm"); }, vedDrag(ned, st) { if (modus === "steg" && !mot && st.length > 1) stegvidere(); } });
    let sistInn = 0;
    function visAkk(i, ms) {
      cur = i; const a = akk[i], n = akk[i + 1], g = gr(a.a); if (g !== sisteG) { sisteG = g; h.grep(g, { ms: ms === undefined ? 300 : ms }); felt.akkord(g); }
      chart.querySelectorAll("em").forEach((e, k) => { e.classList.toggle("naa", k === i); e.classList.toggle("gjort", k < i); }); chart.querySelectorAll(".tk").forEach(e => e.classList.toggle("naa", +e.dataset.t === a.takt));
      const t = chart.querySelector(`.tk[data-t="${a.takt}"]`); if (t && chart.scrollHeight > chart.clientHeight + 4) chart.scrollTo({ top: t.offsetTop - chart.clientHeight / 3, behavior: HB.rolig() ? "auto" : "smooth" });
      naaE.innerHTML = `<div class="nd"><small>Nå</small>${DIAGRAM.svg(g, {})}</div>${n ? `<div class="nd neste"><small>Neste</small>${DIAGRAM.svg(gr(n.a), {})}</div>` : ""}`;
    }
    function stegvidere() { if (sagt) return; if (cur + 1 >= akk.length) { sagt = true; info.innerHTML = "<b class='ja'>Du kom gjennom hele!</b> Prøv «Spill med i takt» også."; setTimeout(() => c.ferdig(3), 500); return; } visAkk(cur + 1); }
    const st = styring(styr, { harMel, harAkk: true, takter, endret }); styr.hidden = true;
    const grenser = () => st.st.lokke ? [op + (st.st.fra - 1) * tl, op + st.st.til * tl] : [0, slutt0];
    function endret(k) { if (k === "fart" && mot) mot.fart(st.st.fart / 100); if (k === "lokke") { chart.querySelectorAll(".tk").forEach(e => e.classList.toggle("lokke", st.st.lokke && +e.dataset.t + 1 >= st.st.fra && +e.dataset.t + 1 <= st.st.til)); if (mot) { stopp(); start(); } } }
    let slagliste = [];
    function innTakt(fra) { if (!mot) return; sistInn = performance.now(); brukt = true; const sl = mot.slag() - (fra === "mik" ? .07 / mot.per() : .02), v = Math.min(.3, .2 / mot.per()), q = slagliste.filter(x => !treff.has(x) && Math.abs(x - sl) < v).sort((a, b) => Math.abs(a - sl) - Math.abs(b - sl))[0]; if (q !== undefined) { treff.add(q); pil0.classList.remove("puff"); void pil0.offsetWidth; pil0.classList.add("puff"); info.innerHTML = `<b class="ja">${treff.size} i takt</b>`; } }
    function start(somDemo) {
      LYD.start(); demo = !!somDemo; egen = false; brukt = false; treff = new Set(); selvE.innerHTML = ""; selvE.className = ""; sagt = false; info.innerHTML = "";
      const [fra, til] = somDemo ? [0, slutt0] : grenser(), O = st.st, hend = [], stille = () => MIK.paa() && !somDemo; slagliste = [];
      if (harMel) s.hend.forEach(q => { if (!q.pause) hend.push({ t: q.t, lyd: om => { if (O.mel && !stille()) q.toner.forEach(t => TONE.spill(LYD.midi(t) + kapo, { naar: om, styrke: .55 })); } }); });
      akk.forEach((a, i) => hend.push({ t: Math.max(0, a.t - .15), syn: () => visAkk(i, 220) }));
      for (let t0 = op; t0 < slutt0 - .001; t0 += tl) mo.slag.forEach(q => { const t = t0 + q.t; if (t >= slutt0 - .001) return; const a = akk.find(x => t >= x.t - .001 && t < x.t + x.d - .001), g = gr(a.a); if (q.r && !(q.luft && 0)) { slagliste.push(t); } hend.push({ t, lyd: om => { if (q.r && (O.akk || somDemo) && !egen && !stille()) { const kl = klang(g).map((m, i) => ({ m, s: 6 - i })).filter(x => x.m !== null); let l = q.hvor === "bass" ? kl.slice(0, 1) : q.hvor === "lyse" ? kl.filter(x => x.s <= 4).slice(-3) : q.demp ? kl.filter(x => x.s >= 4) : q.r === "opp" ? kl.filter(x => x.s <= 4) : kl; if (!l.length) l = kl; TONE.akkord(l.map(x => x.m), { ned: q.r === "ned", naar: om, styrke: (q.trykk ? .42 : .3) * (harMel ? .7 : 1), demp: q.demp || q.dod }); } }, syn: () => { rad.lys(q.i); if (egen) return; if (q.r) { felt.dra(q.r, { hvor: q.hvor, demp: q.demp || q.dod }).forEach(x => h.sving(x, { demp: q.demp || q.dod })); } else felt.dra(q.luft, { luft: true, ms: 160 }); } }); });
      const kl = takt === "6/8" ? 1.5 : 1; for (let t = op % kl; t < slutt0 - .001; t += kl) { const tt = t; hend.push({ t, lyd: om => { if (O.met && !stille() && !somDemo) LYD.klikk(Math.abs((tt - op + tl * 9) % tl) < .001, om); }, syn: () => chart.classList.toggle("takt") }); }
      hend.sort((a, b) => a.t - b.t); const it = somDemo ? 0 : op && fra === 0 ? (op >= tl - 1 ? tl * 2 - op - tl : tl - op) + (op >= tl - 1 ? tl : 0) : tl;
      visAkk(akk.findIndex(a => a.t + a.d > fra + .001));
      mot = MOTOR({ hend, bpm: tempo, fart: O.fart / 100, fra, til, lokke: O.lokke && !somDemo, inntelling: it, tellslag: kl, vedTell: { lyd: (n, om) => { if (!MIK.paa()) LYD.klikk(n === 0, om); }, syn: n => { info.innerHTML = `<b class="stor">${n + 1}</b>`; } }, slutt() { mot = null; rad.lys(-1); const d = demo; demo = false; knapper(); if (d) { info.innerHTML = "Nå er det din tur!"; visAkk(0); return; } ferdig(); } }); knapper();
    }
    function ferdig() { if (brukt && treff.size > 1) { const a = treff.size / slagliste.length; info.innerHTML = `<b>${treff.size} av ${slagliste.length}</b> slag i takt.`; c.ferdig(a >= .6 ? 3 : a >= .3 ? 2 : 1); } else selv(selvE, n => { selvE.innerHTML = ""; selvE.className = ""; c.ferdig(n); }); }
    function stopp() { if (mot) mot.stopp(); mot = null; demo = false; rad.lys(-1); LYD.stopp(); knapper(); }
    function knapper() { kn.innerHTML = ""; spiller(el, mot, chart); if (mot) { kn.append(knapp("■ Stopp", "big", stopp)); return; } if (modus === "steg") kn.append(knapp("▶ Hør først", "big teal", () => start(true)), knapp("↺ Start på nytt", "big alt", () => { sagt = false; sisteG = null; visAkk(0); info.innerHTML = tips; })); else kn.append(knapp("▶ Spill med", "big teal", () => start())); kn.append(knapp("Jeg spilte det på gitaren min", "big alt", () => { akk.forEach(a => BOK.kanGrep(a.a)); c.ferdig(3); })); }
    const tips = "Slå én gang for hver akkord. Hånda viser neste grep.", mik = MIK.felt(mk, { egenTekst: true, anslag() { if (mot) innTakt("mik"); else sj(); }, paa: p => { if (p) mik.melding(modus === "steg" ? "Ta grepet og slå én gang." : "Jeg teller slagene dine. Takten blinker, og jeg spiller ikke med."); if (mot) stopp(); } });
    const sj = akkordLytter({ akkord: t => mik.akkord(t) }, () => modus === "steg" && !mot && !sagt ? gr(akk[cur].a) : null, (t, m, a, g) => { if (g !== gr(akk[cur].a)) return; if (t >= .6) { mik.melding(`${GREP.vis(g.akk)} ✓`, "ja"); stegvidere(); } else mik.melding(m.length ? `Streng ${m.map(x => nn(x)).join(" og ")} ser ut til å mangle. Prøv igjen, eller dra på skjermen.` : `Var det ${GREP.vis(g.akk)}? Prøv igjen, eller dra på skjermen.`, "nei"); });
    valgrad(seg, [["steg", "Steg for steg"], ["med", "Spill med i takt"]], "steg", k => { if (mot) stopp(); modus = k; styr.hidden = k !== "med"; pil0.classList.toggle("bort", k !== "med"); sisteG = null; sagt = false; visAkk(0); selvE.innerHTML = ""; selvE.className = ""; info.innerHTML = k === "steg" ? tips : `Mønster: <b>${mo.navn}</b>. ${mo.si}`; endret("lokke"); knapper(); });
    pil0.classList.add("bort"); info.innerHTML = tips; knapper(); visAkk(0, 0);
    return () => { if (mot) mot.stopp(); mik.stopp(); h.stopp(); felt.stopp(); LYD.stopp(); };
  };

  /* ---------- Stemme på skjermen: vri skruen til tonen stemmer ---------- */
  T.stem = (el, ov, c) => {
    const l = ov.l || bl([6, 5, 4, 3, 2, 1]).slice(0, 3), opp = lag("div", "oppgave"), rad = lag("div", "stemrad"), kn = lag("div", "acts"), pr = lag("p", "prog"), ekte = lag("div", "acts"); el.append(opp, rad, kn, pr, ekte); let k = 0, cent = 0, feil = 0, holdt = 0, laast = false;
    const ny = () => { laast = false; if (k >= l.length) { opp.innerHTML = "Alle er stemt! ★"; kn.innerHTML = ""; pr.textContent = ""; c.ferdig(feil <= 3 ? 3 : feil <= 7 ? 2 : 1); return; } cent = (Math.random() < .5 ? -1 : 1) * (22 + Math.round(Math.random() * 28)); pr.textContent = `Streng ${k + 1} av ${l.length}`; opp.innerHTML = `Streng <b>${strengnavn(l[k])}</b> er ${cent < 0 ? "for lav" : "for høy"}. ${cent < 0 ? "Stram" : "Slakk"} den!`; tegn("ro"); hor(); };
    const hor = () => TONE.spill(GREP.tone(l[k], 0) + cent / 100, { styrke: .8 });
    function tegn(r) { rad.innerHTML = `<div class="skrueboks">${TEGN.skrue({ side: (l[k] >= 4) ? "v" : "h", retning: r, navn: nn(l[k]) })}</div>${VISER(cent)}`; }
    function vri(d) { if (laast) return; LYD.start(); LYD.stopp(); if ((cent < 0) !== (d > 0)) feil++; cent = Math.max(-60, Math.min(60, cent + d * (Math.abs(cent) > 14 ? 8 : 5))); tegn(d > 0 ? "stram" : "slakk"); hor(); if (Math.abs(cent) <= 4) { laast = true; opp.innerHTML = `<b class="ja">✓ ${nn(l[k])} stemmer!</b>`; k++; setTimeout(ny, 1100); } else opp.innerHTML = cent < 0 ? "Litt for lav. <b>Stram</b> mer." : "Litt for høy. <b>Slakk</b> litt."; }
    kn.append(knapp("↓ Slakk", "big alt", () => vri(-1)), knapp("↑ Stram", "big teal", () => vri(1)), knapp("▶ Hør", "big alt", () => { LYD.stopp(); hor(); }));
    ekte.append(knapp("🎸 Stem den ekte gitaren", "big alt", () => BOK.gaa("verktoy/stem")), knapp("Gitaren min er stemt", "big alt", () => c.ferdig(3)));
    setTimeout(() => el.isConnected && ny(), 0); return () => {};
  };
  // Viser med nål: −50 til +50 cent
  function VISER(cent, navn) { const v = Math.max(-50, Math.min(50, cent)) * .9, ok = Math.abs(cent) <= 5; return `<svg class="viser${ok ? " ok" : ""}" viewBox="0 0 260 150" role="img" aria-label="${ok ? "Stemmer" : cent < 0 ? "For lav" : "For høy"}" font-family="'Baloo 2',system-ui,sans-serif"><path d="M24 128A106 106 0 0 1 236 128" fill="none" stroke="var(--line)" stroke-width="22" stroke-linecap="round"/><path d="M24 128A106 106 0 0 1 236 128" fill="none" stroke="var(--off)" stroke-width="15" stroke-linecap="round"/><path d="M114 23A106 106 0 0 1 146 23" fill="none" stroke="#1fb5a8" stroke-width="15"/>${[-50, -25, 25, 50].map(c => { const a = (c * .9 - 90) * Math.PI / 180; return `<path d="M${130 + 84 * Math.cos(a)} ${128 + 84 * Math.sin(a)}L${130 + 94 * Math.cos(a)} ${128 + 94 * Math.sin(a)}" stroke="currentColor" stroke-width="3"/>`; }).join("")}<g class="naal" style="transform:rotate(${v}deg);transform-origin:130px 128px"><path d="M126 128L130 34 134 128Z" fill="${ok ? "#1fb5a8" : "#ff4f3b"}" stroke="var(--line)" stroke-width="2.4" stroke-linejoin="round"/></g><circle cx="130" cy="128" r="10" fill="var(--line)"/><text x="22" y="98" font-size="26" font-weight="800" fill="currentColor">♭</text><text x="224" y="98" font-size="26" font-weight="800" fill="currentColor">♯</text>${navn ? "" : ""}</svg>`; }

  /* ---------- Lag din egen sang ---------- */
  T.lag = (el, ov, c) => {
    const eg = BOK.egenSang(), valg = ov.valg || ["G", "C", "D7", "Em", "Am", "D"], rek = eg.akk ? eg.akk.split(" ").slice(0, 8) : ["", "", "", ""]; let mon = eg.monster || "fire", felt1 = null, i0 = 0;
    const tit = lag("label", "fld", "<span>Hva heter sangen?</span>"), inp = lag("input"); inp.maxLength = 40; inp.value = eg.navn || ""; inp.placeholder = "Min sang"; tit.append(inp); const rute = lag("div", "ruter"), pal = lag("div", "palett"), mo = lag("div", "brytere"), kn = lag("div", "acts"), ov0 = lag("div"); el.append(tit, lag("p", "sctekst", "Trykk på en rute, og velg en akkord. Slutt gjerne på den samme som du begynte med."), rute, pal, mo, kn, ov0);
    const lagre = () => BOK.settEgenSang({ navn: inp.value.trim(), akk: rek.map(x => x || "-").join(" "), monster: mon }); rek.forEach((x, i) => { if (x === "-") rek[i] = ""; });
    const vis = () => { rute.innerHTML = ""; rek.forEach((a, i) => { const b = knapp(a ? GREP.vis(a) : "+", "rute" + (i === i0 ? " naa" : ""), () => { i0 = i; vis(); }); rute.append(b); }); pal.innerHTML = ""; valg.forEach(a => pal.append(knapp(GREP.vis(a), "pill", () => { LYD.start(); TONE.akkord(GREP.klang(GREP.grep(a))); rek[i0] = a; i0 = (i0 + 1) % rek.length; lagre(); vis(); }))); mo.innerHTML = ""; ["fire", "aattedeler", "ned-ned-opp", "leirbaal"].forEach(m => { const b = knapp(SANGER.MONSTER[m].navn, "bryter", () => { mon = m; lagre(); vis(); }); b.setAttribute("aria-pressed", m === mon); mo.append(b); }); kn.innerHTML = ""; kn.append(knapp(rek.length === 4 ? "+ Fire takter til" : "− Bare fire takter", "big alt", () => { if (rek.length === 4) rek.push("", "", "", ""); else rek.length = 4; i0 = Math.min(i0, rek.length - 1); vis(); }), knapp("▶ Spill sangen min", "big teal", spill)); };
    function spill() { const a = rek.filter(Boolean); if (a.length < 2) { rute.classList.remove("nei"); void rute.offsetWidth; rute.classList.add("nei"); return; } lagre(); if (felt1) felt1(); ov0.innerHTML = ""; const boks = lag("div", "undersang"); ov0.append(boks); felt1 = T.sang(boks, { akk: a.concat(a).join(" "), monster: mon, tempo: 88 }, { ferdig: () => c.ferdig(3) }); boks.scrollIntoView({ block: "start", behavior: HB.rolig() ? "auto" : "smooth" }); }
    inp.addEventListener("input", lagre); vis(); return () => { if (felt1) felt1(); };
  };

  function start(el, ov, c) { el.innerHTML = ""; el.className = "ovelse ov-" + ov.type;
    let borte = false; const ut = T[ov.type](el, ov, { ...c, ferdig(...x) { if (!borte) c.ferdig(...x); } }) || (() => {});   // forlatt øvelse sier ikke fra
    return () => { borte = true; ut(); }; }
  return { start, VISER, T, stj, bland: bl, spillLyd, akkordLytter, strengnavn, nn, knapp, klar };
})();
if (typeof window !== "undefined") Object.assign(window, { MIK, TONE, MOTOR, OVELSE, lag });
