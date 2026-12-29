/* ============================================================
   Pianoboka: øvelsene (rammen, og det å spille noter)

     OVELSE.start(el, ov, c)  -> funksjon som rydder opp
       ov  øvelsen fra bok.js: { type, … }. Typene ligger i TYPER, her og i leker.js.
       c   { ferdig(stjerner, tekst), modal(html, knapper), kap, innst, settInnst(n, v), nyRekord(n, v) }
   Alle øvelser har samme ramme: forklaring, notefelt, «Spill nå», tangenter og knapper. Ingenting av det må rulles fram.
   ============================================================ */
const OVELSE = (() => {
  const { midi, vis: visN, medFarge, og, svart, farge, tolk, utdrag } = MUSIKK;
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const TYPER = {}, ROS = ["Ja!", "Flott!", "Så fint!", "Akkurat!", "Bra!"];
  const kls = m => ((m % 12) + 12) % 12, tilf = l => l[Math.floor(Math.random() * l.length)];
  const bland = l => { const a = l.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const karakter = (feil, n) => (feil <= Math.max(1, Math.round(n * .08)) ? 3 : feil <= Math.max(3, Math.round(n * .3)) ? 2 : 1);
  const rolig = () => matchMedia("(prefers-reduced-motion:reduce)").matches;
  // En boble med tonenavn, farge og finger. h: hånda, som gir farge på fingertallet.
  const boble = x => `<span class="nb2${svart(x.m) ? " blk" : ""}" style="--c:${farge(x.n || x.m)}">${visN(x.n || x.m)}${x.f ? `<i class="fi-${x.h || "h"}">${x.f}</i>` : ""}</span>`;
  const IKON = {
    hor: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4l13 8-13 8Z"/></svg>`, stopp: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6h12v12H6Z"/></svg>`,
    igjen: `<svg viewBox="0 0 24 24" aria-hidden="true" class="strek"><path d="M5 9a8 8 0 1 1-1 6M5 3v6h6"/></svg>`, mik: `<svg viewBox="0 0 24 24" aria-hidden="true" class="strek"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>`,
    ekte: `<svg viewBox="0 0 24 24" aria-hidden="true" class="strek"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M9 5v14M15 5v14M9 5v8M15 5v8" /></svg>`, tast: `<svg viewBox="0 0 24 24" aria-hidden="true" class="strek"><rect x="3" y="6" width="18" height="13" rx="2"/><path d="M8 6v7M12 6v7M16 6v7"/></svg>`, skjul: `<svg viewBox="0 0 24 24" aria-hidden="true" class="strek"><rect x="3" y="6" width="18" height="13" rx="2"/><path d="M8 6v7M12 6v7M16 6v7M3 21 21 3"/></svg>`,
    valg: `<svg viewBox="0 0 24 24" aria-hidden="true" class="strek"><path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.500"/><circle cx="9" cy="17" r="2.500"/></svg>`,
    storre: `<svg viewBox="0 0 24 24" aria-hidden="true" class="strek"><path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"/></svg>`, mindre: `<svg viewBox="0 0 24 24" aria-hidden="true" class="strek"><path d="M20 10h-6V4M4 14h6v6M14 10l7-7M10 14l-7 7"/></svg>`,
    blad: `<svg viewBox="0 0 24 24" aria-hidden="true" class="strek"><rect x="4" y="2.500" width="16" height="19" rx="2"/><path d="M7.500 7h9M7.500 10h9M7.500 14.500h9M7.500 17.500h9"/></svg>`, skriv: `<svg viewBox="0 0 24 24" aria-hidden="true" class="strek"><path d="M7 8V3h10v5M7 17H4V9.500a1.500 1.500 0 0 1 1.500-1.500h13A1.500 1.500 0 0 1 20 9.500V17h-3M7 14h10v7H7Z"/></svg>`,
    linje: `<svg viewBox="0 0 24 24" aria-hidden="true" class="strek"><path d="M2 9h17M2 12h17M2 15h17M17 6l5 6-5 6"/></svg>`
  };

  /* ---------- Rammen ---------- */
  function ramme(el, ov, c) {
    el.innerHTML = `<div class="ov-say"><span class="face"></span><p></p><button type="button" class="rund les" aria-label="Les høyt" title="Les høyt">🔊</button></div>
      <div class="felt"></div>
      <div class="naa"><button type="button" class="nk naaNk" title="Trykk for å høre teksten"><span class="nn"></span><span class="nt2"><span class="lbl">Spill nå</span><span class="txt"></span></span></button>
        <button type="button" class="nk mikNk" hidden aria-live="polite"><span class="nn mikB"></span><span class="nt2"><span class="lbl">Jeg hører</span><span class="txt mikT"></span></span><span class="dom" aria-hidden="true"></span><span class="niva"><b></b></span></button></div>
      <div class="kbl"><span class="kbv"></span><span class="hv" role="group" aria-label="Hvilke hender"></span><span class="prog"></span><span class="kbh"></span></div>
      <div class="kbs"></div><div class="acts"></div>`;
    const q = s => el.querySelector(s), U = { el, felt: q(".felt"), kbs: q(".kbs"), acts: q(".acts"), hv: q(".hv"), k: null, o: null, dod: false, tider: new Set() };
    q(".les").hidden = !TALE.kan; let sagt = "";
    U.si = (t, dyr) => { sagt = t; q(".ov-say p").innerHTML = t; if (dyr) q(".face").innerHTML = dyr; };
    q(".les").onclick = () => TALE.les(sagt);
    const nk = q(".naaNk");
    nk.onclick = () => TALE.les(q(".naaNk .txt").textContent);
    U.naa = (b, t, kl, lbl) => { nk.classList.remove("ja", "nei"); if (kl) { void nk.offsetWidth; nk.classList.add(kl); } q(".nn").innerHTML = b || ""; q(".naaNk .txt").innerHTML = t; q(".naaNk .lbl").textContent = lbl || "Spill nå"; if (kl === "nei" && !U.stum) TALE.selv(t); };
    U.naaTekst = (t, kl) => { nk.classList.remove("ja", "nei"); if (kl) { void nk.offsetWidth; nk.classList.add(kl); } q(".naaNk .txt").innerHTML = t; if (kl === "nei" && !U.stum) TALE.selv(t); };
    U.prog = t => { q(".prog").textContent = t; };
    U.uten = (...l) => l.forEach(x => { const e = { naa: ".naa", kb: ".kbs", kbl: ".kbl", say: ".ov-say" }[x]; q(e).hidden = true; });
    U.om = (ms, f) => { const id = setTimeout(() => { U.tider.delete(id); if (!U.dod) f(); }, ms); U.tider.add(id); return id; };
    U.avbryt = id => { clearTimeout(id); U.tider.delete(id); };
    U.igang = () => { if (el.classList.contains("igang")) return; el.classList.add("igang"); if (c.igang) c.igang(); };
    // Klaveret. Lyden kommer her, så øvelsene bare trenger å se på hva som ble trykket.
    U.klaver = (omr, valg = {}) => {
      if (U.k) U.k.stopp(); el.classList.toggle("harkb", true);
      q(".kbv").innerHTML = omr.v || omr.alle || omr.lavt ? TEGN.BJORN() + "<b>Lavt</b>" : ""; q(".kbh").innerHTML = omr.h || omr.alle || omr.hoyt ? "<b>Høyt</b>" + TEGN.FUGL() : "";
      U.k = KLAVER.vis(U.kbs, omr, {
        navn: c.innst.tast !== false, ...valg,
        ved: (m, i) => { LYTT.stille(700); const st = valg.styrke ? valg.styrke(i.y) : .72; PIANO.ned(m, st); U.k.blink(m, i.h); if (valg.ned) valg.ned(m, i); else if (U.o && U.o.trykk) U.o.trykk(m, i); },
        slipp: m => { PIANO.opp(m, valg.minst); if (U.o && U.o.slipp) U.o.slipp(m); }
      });
      return U.k;
    };
    U.knapper = l => { U.acts.innerHTML = ""; l.filter(Boolean).forEach(([id, ik, t, kl, f, kort]) => { const b = document.createElement("button"); b.type = "button"; b.className = "big " + (kl || "alt"); b.dataset.k = id; b.innerHTML = (IKON[ik] || ik || "") + `<span class="lang">${t}</span>${kort ? `<span class="kort">${kort}</span>` : ""}`; if (!kort) b.classList.add("en"); b.onclick = f; U.acts.append(b); }); skjulPiano(); mikStart(); };
    U.knapp = (id, ik, t) => { const b = U.acts.querySelector(`[data-k="${id}"]`); if (b) { b.innerHTML = (IKON[ik] || ik || "") + `<span class="lang">${t}</span><span class="kort">${t}</span>`; } return b; };
    /* Mikrofonen */
    U.mikKnapp = () => (LYTT.finnes ? ["mik", "mik", "Lytt til pianoet", "alt mik", U.mik, "Lytt"] : null);
    U.mik = async () => {
      if (LYTT.er()) { LYTT.vil(false); LYTT.slukk(); mikVisning(false); return; }
      const ok = await LYTT.paa(U.mikMal()); if (U.dod || !ok) return; LYTT.vil(true); mikVisning(true);
    };
    // Har noen slått på lyttingen én gang, begynner øvelsene å lytte selv
    let proevd = false;
    async function mikStart() {
      if (!U.acts.querySelector('[data-k="mik"]')) return; if (LYTT.er()) { mikKnappen(true); return; } if (proevd || !LYTT.finnes || !LYTT.vil()) return; proevd = true;
      const ok = await LYTT.paa({ ...U.mikMal(), feil: () => {} }); if (ok && !U.dod) mikVisning(true);
    }
    // Feltet «Jeg hører»: tonene som ble hørt, stort og i sin egen farge, med ✓ eller ✕. Blir svakere når det er en stund siden.
    let hort = [], hortTid = 0; const uten = () => el.classList.contains("utenpiano"), mk = q(".mikNk");
    function visHort(m, ok, med) {
      hort = med ? [...hort.filter(x => x !== m), m] : [m]; mk.classList.remove("rett", "gal", "gammel", "venter"); void mk.offsetWidth; mk.classList.add("hort"); if (ok !== undefined) mk.classList.add(ok ? "rett" : "gal");
      mk.style.setProperty("--hc", farge(hort[hort.length - 1])); q(".mikB").innerHTML = hort.map(x => boble({ m: x })).join(""); q(".mikNk .lbl").textContent = "Jeg hører"; q(".mikT").textContent = og(hort.map(medFarge));
      U.avbryt(hortTid); hortTid = U.om(2600, () => { mk.classList.add("gammel"); q(".mikNk .lbl").textContent = "Sist hørte jeg"; });
    }
    function mikKnappen(paa) {
      const b = U.acts.querySelector('[data-k="mik"]'); if (b) { b.classList.toggle("paa", paa); U.knapp("mik", "mik", paa ? "Lytter … Stopp" : "Lytt til pianoet"); b.querySelector(".kort").textContent = paa ? "Stopp" : "Lytt"; }
    }
    function mikVisning(paa) {
      mikKnappen(paa); tomtFelt(paa); if (U.o && U.o.mikEndret) U.o.mikEndret(paa);
    }
    function tomtFelt(paa) {
      mk.hidden = !paa && !uten(); mk.classList.remove("rett", "gal", "gammel", "hort"); mk.classList.toggle("venter", !paa); U.avbryt(hortTid); hort = []; q(".mikB").innerHTML = `<span class="nb2 mikN">${paa ? "?" : IKON.mik}</span>`; q(".mikNk .lbl").textContent = "Jeg hører"; q(".mikT").textContent = paa ? "Spill på pianoet …" : "Trykk her, så lytter jeg";
    }
    mk.onclick = () => { if (!LYTT.er()) U.mik(); };
    /* Skjul pianoet på skjermen når man spiller på et ekte. Bare i øvelser som kan lytte, og valget huskes. */
    function skjulPiano(lagre) {
      const kn = U.acts.querySelector('[data-k="mik"]'), skjul = !!kn && c.innst.skjulPiano === true; el.classList.toggle("utenpiano", skjul); if (!kn) return;
      let b = U.acts.querySelector('[data-k="skjul"]'); if (!b) { b = document.createElement("button"); b.type = "button"; b.className = "big alt"; b.dataset.k = "skjul"; kn.after(b); b.onclick = () => { c.settInnst("skjulPiano", c.innst.skjulPiano !== true); skjulPiano(true); }; }
      b.innerHTML = (skjul ? IKON.tast : IKON.skjul) + `<span class="lang">${skjul ? "Vis" : "Skjul"} pianoet</span><span class="kort">${skjul ? "Vis" : "Skjul"}</span>`;
      if (skjul && lagre && !LYTT.er()) U.mik(); if (!LYTT.er()) tomtFelt(false); else mk.hidden = false;
    }
    U.mikMal = () => ({
      lever: () => !U.dod,
      riktig: m => !!(U.o && U.o.venter && U.o.venter().some(x => kls(x) === kls(m))), tone: m => { if (U.o && U.o.trykk) U.o.trykk(m, { mik: true }); },
      venter: () => (U.o && U.o.venter ? [...U.o.venter()] : []),
      mangler: () => (U.o && U.o.mangler ? U.o.mangler() : []), treff: m => { visHort(m, true, true); U.o.akkTreff(m); }, samlet: () => U.o.akkSamlet(), glapp: () => U.o.akkGlapp(),
      opptatt: () => !!(U.o && U.o.opptatt && U.o.opptatt()), nivaa: p => { q(".niva b").style.height = p + "%"; },
      feil: t => { mk.hidden = false; q(".mikT").textContent = t; },
      vis: m => { visHort(m, U.o && U.o.venter ? U.o.venter().some(x => kls(x) === kls(m)) : undefined); if (U.k) { U.k.rens("heard"); const t = U.k.naermest(m); if (t) { t.classList.add("heard"); setTimeout(() => t.classList.remove("heard"), 900); } } }
    });
    U.ekteKnapp = () => ["ekte", "ekte", "Jeg spilte det på ekte piano", "alt", () => { if (U.o && U.o.ekte) U.o.ekte(); else U.ferdig(3); }, "Ekte piano"];
    let slutt = false;
    U.ferdig = (st, t, x) => { if (slutt || U.dod) return; slutt = true; if (U.o && U.o.stans) U.o.stans(); c.ferdig(Math.max(1, Math.min(3, st)), t, x); };
    U.igjenKlar = () => { slutt = false; };
    return U;
  }

  /* ---------- Avspilling: siden spiller sangen selv ---------- */
  const sving = (P, t) => (P.s && P.s.swing && Math.abs(t % 1 - .5) < .01 ? t + 1 / 6 : t);
  function avspill(P, { bpm, ved, slutt, styrke, bare } = {}) {
    PIANO.start(); const spb = 60 / (bpm || 90), t0 = performance.now() + 120; let i = 0, id = 0, gaar = true;
    const steg = () => {
      if (!gaar) return;
      if (i >= P.steg.length) { id = setTimeout(() => { if (gaar) { gaar = false; if (slutt) slutt(); } }, Math.max(0, t0 + P.slutt * spb * 1000 - performance.now()) + 150); return; }
      const s = P.steg[i], om = t0 + sving(P, s.t) * spb * 1000 - performance.now();
      id = setTimeout(() => {
        if (!gaar) return; if (ved) ved(i, s);
        s.toner.forEach(x => { if (!bare || x.h === bare) PIANO.spill(x.m, { lengde: x.d * spb * (P.s.stak ? .35 : .96), styrke: styrke ? styrke(x, s) : x.h === "v" && P.h.length ? .5 : .68 }); }); i++; steg();
      }, Math.max(0, om));
    };
    steg(); return () => { gaar = false; clearTimeout(id); };
  }
  /* ---------- Klokka for å spille i takt ----------
     tid(slag) kalles for hvert bilde (negativt under opptellingen), slag(nr i takten, erOpptelling) for hvert metronomslag. */
  function taktmotor(P, { bpm, tid, slag, slutt, lyd = true, hale = .6 }) {
    PIANO.start(); const spb = 60 / bpm, sl = P.slagN === 8 ? (P.slagT % 3 === 0 ? 1.5 : .5) : 4 / P.slagN, nS = Math.round(P.L / sl);
    let pre = P.L - (P.op || 0); while (pre / sl < 3) pre += P.L; const t0 = performance.now() + 250; let raf = 0, gaar = true, neste = -pre;
    (function runde() {
      if (!gaar) return; const b = (performance.now() - t0) / 1000 / spb - pre;
      while (neste < b + .13 / spb && neste < P.slutt - .01) { const om = (neste - b) * spb, i = ((Math.round((neste - (P.op || 0)) / sl) % nS) + nS) % nS, opp = neste < -.001; if (lyd) PIANO.klikk(i === 0, om); if (slag) { const ii = i; setTimeout(() => gaar && slag(ii, opp), Math.max(0, om * 1000)); } neste += sl; }
      tid(b); if (b > P.slutt + hale / spb) { gaar = false; slutt(); return; }
      raf = requestAnimationFrame(runde);
    })();
    return () => { gaar = false; cancelAnimationFrame(raf); };
  }

  // Sangen i en øvelse: fra sanger.js (ov.s), eller skrevet rett i leksjonen (ov.h / ov.v)
  function sangFor(ov) {
    if (ov.s) { const s = SANGER[ov.s] || (ov.reserve && SANGER[ov.reserve]); if (s) return s; if (!ov.h && !ov.v) throw new Error("Mangler sang " + ov.s); }
    return { takt: "4/4", tempo: 84, toneart: 0, opptakt: 0, mel: ov.h ? "h" : "v", ...ov };
  }
  // Hva som vises, etter hvor langt i boka man er. Barnet kan endre det under «Valg».
  function visning(ov, c) {
    const k = c.kap || 1, i = c.innst, v = ov.vis || {}, velg = (n, std) => (typeof i[n] === "boolean" ? i[n] : v[n] !== undefined ? v[n] : std);
    return { rad: velg("rad", k < 8), bokstaver: velg("bokstaver", k < 8), farger: velg("farger", k < 9), finger: velg("finger", true), ord: true, akk: true, utenTakt: k < 2 };
  }
  const omrFor = P => { const o = {}; for (const h of ["h", "v"]) { const l = P[h].flatMap(e => e.toner.map(x => x.m)); if (l.length) o[h] = [Math.min(...l), Math.max(...l)]; } return o; };

  /* ---------- Spill notene ----------
     Vent på meg: siden går ikke videre før riktig tone er spilt. I takt: metronomen går, og siden sier fra om det er tidlig eller sent. */
  TYPER.spill = (U, ov, c) => {
    const sang = sangFor(ov), P0 = tolk(sang), to = P0.h.length > 0 && P0.v.length > 0, antDel = P0.takter - (P0.op ? 1 : 0), prDel = ov.prDel || (antDel <= 24 ? 4 : 8), deler = antDel > (ov.prDel ? ov.prDel : 9) ? Math.ceil(antDel / prDel) : 1;
    let hender = to ? ov.hender || "b" : P0.h.length ? "h" : "v", modus = ov.modus || "vent", fart = +c.innst.fart || ov.fart || .8, lang = deler > 1 && P0.steg.length > 72 && !c.kjent && modus === "vent", del = deler < 2 ? -1 : ov.del !== undefined ? ov.del : lang ? 0 : -1, delValgt = false;
    let P, ark, cur = 0, hit = new Set(), bom = 0, bomHer = 0, demo = null, motor = null, takt = null; const gjortDel = new Set(), V = visning(ov, c), alt = ov.hender || "b";
    // Vanlig noteark med mange linjer, eller én linje som ruller. Sangene i Sangboka og øvelsene i leksjonene husker hvert sitt valg.
    const VK = c.sang ? "notevis" : "notevisL", bi = (k, std) => (typeof c.innst[k] === "boolean" ? c.innst[k] : std); let blad = c.innst[VK] === "ark"; if (blad && ov.del === undefined) { del = -1; lang = false; }
    const bladvalg = () => ({ farger: bi("arkFarger", false), navn: bi("arkNavn", false), ord: bi("arkOrd", true), finger: V.finger, tittel: ov.s ? sang.t : "", opphav: sang.o, tempo: sang.tempo, vers: del < 0 ? sang.vers : null });
    const settBlad = v => { blad = v; if (v && !delValgt && !gjortDel.size) del = -1; // et noteark viser hele sangen
      c.settInnst(VK, v ? "ark" : "linje"); bygg(); };
    const bpm = () => Math.max(30, (sang.tempo || 84) * fart);
    const heltP = () => utdrag(P0, delGrense());
    const delGrense = () => (del < 0 ? {} : { fra: del * prDel + (P0.op && del ? 1 : 0), til: (del + 1) * prDel + (P0.op ? 1 : 0) });
    // En lang sang øves i deler første gang
    U.si((ov.si || (modus === "takt" ? "Spill i takt med metronomen. Vi teller først." : "Spill notene som lyser.")) + (lang && ov.del === undefined ? " Vi tar én del om gangen." : ""), to || hender === "h" ? TEGN.FUGL() : TEGN.BJORN());
    const omr0 = omrFor(P0); U.klaver(omr0);
    function bygg() {
      stans(); P = utdrag(P0, { hender, ...delGrense() }); if (ark) ark.stopp();
      U.el.classList.toggle("bladvis", blad);
      ark = (blad ? ARK.blad : ARK.lag)(U.felt, P, { ...V, ...(blad ? bladvalg() : {}), vedTrykk: i => { const s = P.steg[i]; if (!s || motor) return; LYTT.stille(700); s.toner.forEach(x => { PIANO.spill(x.m, { lengde: .7 }); U.k.blink(x.m, x.h); }); } });
      storArk(); tegnHender(); restart();
    }
    // «Stort ark»: tangentene og feltet «Spill nå» viker, så notearket får nesten hele skjermen. Mikrofonen kan fortsatt lytte.
    function storArk() {
      const stort = blad && bi("arkStort", false); U.el.classList.toggle("storark", stort); if (!blad) return; const r = document.createElement("div"); r.className = "storrad";
      r.innerHTML = `<button type="button" class="storkn">${stort ? IKON.mindre : IKON.storre}<span>${stort ? "Vis tangentene" : "Stort ark"}</span></button>`; U.felt.prepend(r); r.firstChild.onclick = e => { e.stopPropagation(); c.settInnst("arkStort", !stort); r.remove(); storArk(); ark.bygg(); };
    }
    function tegnHender() {
      tegnHv(); const kn = (t, kort, navn, paa, f, kl) => { const b = document.createElement("button"); b.type = "button"; b.className = "arkkn" + (kl ? " " + kl : ""); b.innerHTML = `${t}<span class="lang">${kort}</span>`; b.setAttribute("aria-label", navn); b.title = navn; if (paa !== null) b.setAttribute("aria-pressed", paa); b.onclick = f; U.hv.append(b); };
      kn(blad ? IKON.linje : IKON.blad, blad ? "Én linje" : "Noteark", blad ? "Vis notene på én linje" : "Vis hele sangen som et vanlig noteark", null, () => settBlad(!blad));
      if (blad) kn('<b class="cde">CDE</b>', "Notenavn", "Notenavn under notene", bi("arkNavn", false), () => { c.settInnst("arkNavn", !bi("arkNavn", false)); bygg(); });
      if (c.skrivUt) kn(IKON.skriv, "Skriv ut", "Skriv ut notearket", null, c.skrivUt, "bred");   // på små skjermer ligger den bare under «Valg»
    }
    function tegnHv() {
      U.hv.innerHTML = ""; if (to) [["v", "Venstre hånd", TEGN.BJORN()], ["h", "Høyre hånd", TEGN.FUGL()], ["b", "Begge hender", TEGN.BJORN() + TEGN.FUGL()]].forEach(([k, t, b]) => { const x = document.createElement("button"); x.type = "button"; x.innerHTML = b; x.title = t; x.setAttribute("aria-label", t); x.setAttribute("aria-pressed", k === hender); x.onclick = () => { hender = k; bygg(); }; U.hv.append(x); });
      if (deler < 2) return; const d = document.createElement("button"); d.type = "button"; d.className = "delkn"; d.innerHTML = `${del < 0 ? "Hele" : `Del ${del + 1} av ${deler}`} <span aria-hidden="true">▾</span>`; d.setAttribute("aria-label", `Velg del. Nå: ${del < 0 ? "hele sangen" : `del ${del + 1} av ${deler}`}`); d.setAttribute("aria-pressed", del >= 0); U.hv.append(d);
      d.onclick = () => { stans(); c.modal(`<h2>Hva vil du øve på?</h2>`, [["Hele sangen", del < 0 ? "" : "alt", () => { del = -1; delValgt = true; bygg(); }], ...Array.from({ length: deler }, (_, i) => [`Del ${i + 1}${gjortDel.has(i) ? " ✓" : ""}`, i === del ? "" : "alt", () => { del = i; delValgt = true; bygg(); }])], m => m.classList.add("delvalg")); };
    }
    function restart() { stans(); cur = 0; hit.clear(); bom = 0; bomHer = 0; U.igjenKlar(); if (modus === "takt") taktKlar(); else vis(); }
    const naaT = s => s.toner.length > 1 ? (s.toner.length > 2 ? og(s.toner.map(x => visN(x.n))) : og(s.toner.map(x => medFarge(x.n)))) + " samtidig" : `${medFarge(s.toner[0].n)}${s.toner[0].f ? `, finger ${s.toner[0].f}` : ""}, ${s.toner[0].h === "v" ? "venstre" : "høyre"} hånd`;
    function lys(s) { U.k.rens("want", "peker"); if (!s) return; s.toner.forEach(x => U.k.merk(x.m, "want", { f: x.f, h: x.h })); U.k.folg(s.toner); }
    function vis(t, kl) {
      const s = P.steg[cur]; ark.naa(cur); lys(s); U.prog(`${Math.min(cur, P.steg.length)} av ${P.steg.length}`);
      if (!s) { U.naa('<span class="nb2">★</span>', t || "Ferdig!", kl); return; }
      U.naa(s.toner.map(boble).join(""), t || naaT(s), kl);
    }
    /* Vent på meg */
    function treff(m, mik) {
      const s = P.steg[cur], tr = s.toner.filter(x => (mik ? kls(x.m) === kls(m) : x.m === m)); if (!tr.length) return false;
      tr.forEach(x => hit.add(x.m)); if (mik && s.toner.length > 1 && !s.toner.every(x => hit.has(x.m))) LYTT.akkordTil(650);
      stegFerdig(mik); return true;
    }
    function stegFerdig(mik) {
      const s = P.steg[cur], igjen = s.toner.filter(x => !hit.has(x.m));
      if (igjen.length) { U.naaTekst(`Bra! Nå ${og(igjen.map(x => (igjen.length > 2 ? visN(x.n) : medFarge(x.n))))} også, samtidig.`); return; }
      if (cur === 0) U.igang(); if (to && hender !== "b" && !mik && !LYTT.er() && c.innst.folge !== false) folge(s);
      cur++; hit.clear(); bomHer = 0; vis(undefined, mik ? "ja" : undefined); if (cur >= P.steg.length) U.om(450, () => slutt(karakter(bom, P.steg.length)));
    }
    // Øver man én hånd, spiller siden den andre stille med
    function folge(s) { const t0 = tilHelTid(s.t), t1 = tilHelTid(cur + 1 < P.steg.length ? P.steg[cur + 1].t : P.slutt), spb = 60 / bpm(); (hender === "h" ? P0.v : P0.h).forEach(e => { if (!e.pause && e.t >= t0 - .001 && e.t < t1 - .001) e.toner.forEach(x => PIANO.spill(x.m, { naar: (e.t - t0) * spb, lengde: Math.min(2, e.d * spb), styrke: .34 })); }); }
    const tilHelTid = t => { const f = delGrense().fra || 0; return t + (f <= 0 ? 0 : P0.op ? P0.op + (f - 1) * P0.L : f * P0.L); };
    function feil(m, mik) {
      const s = P.steg[cur], sm = s.toner.find(x => kls(x.m) === kls(m)); bom++; bomHer++; U.k.feil(m); ark.feil(cur);
      const til = og(s.toner.filter(x => !hit.has(x.m)).map(x => (s.toner.length > 2 ? visN(x.n) : medFarge(x.n))));
      U.naaTekst(sm && !mik ? `Det var ${medFarge(m)}, men ikke den. Prøv ${visN(sm.n)} lenger til ${sm.m > m ? "høyre" : "venstre"}.` : `Det var ${medFarge(m)}. Prøv ${til}!`, "nei");
      if (bomHer > 2) s.toner.forEach(x => U.k.merk(x.m, "peker", { h: x.h, f: x.f }));
    }
    /* I takt */
    function taktKlar() { ark.naa(0); lys(P.steg[0]); U.prog(""); U.naa(P.steg[0].toner.map(boble).join(""), "Trykk på «Start». Vi teller, og så begynner du her.", null, "Først"); U.knapp("start", "hor", "Start"); }
    function startTakt() {
      if (motor) { stans(); taktKlar(); return; } stans(); U.igjenKlar(); U.igang(); U.stum = true; TALE.stopp(); const spb = 60 / bpm(), mikr = LYTT.er() ? .13 : 0, w = Math.max(.17, Math.min(.32, .42 * spb)) + mikr / 2; let nr = -1;
      takt = P.steg.map(s => ({ t: sving(P, s.t), s, hit: new Set(), ok: false, brukt: false, avvik: 0 })); takt.w = w / spb; takt.mikr = mikr / spb; U.knapp("start", "stopp", "Stopp");
      motor = taktmotor(P, { bpm: bpm(), lyd: c.innst.klikk !== false,
        tid: b => { takt.b = b; ark.tid(b); let n = takt.findIndex(x => !x.brukt); while (n >= 0 && b > takt[n].t + takt.w + takt.mikr) { takt[n].brukt = true; if (!takt[n].ok) { ark.feil(n); U.naaTekst("Den glapp. Bare fortsett!", "nei"); } n = takt.findIndex(x => !x.brukt); } if (n < 0) n = P.steg.length; if (n !== nr) { nr = n; ark.naa(n); lys(P.steg[n]); if (P.steg[n]) U.naa(P.steg[n].toner.map(boble).join(""), b < 0 ? "Gjør deg klar …" : naaT(P.steg[n]).split(",")[0]); } },
        slag: (i, opp) => { U.el.classList.toggle("slag", true); U.om(90, () => U.el.classList.remove("slag")); if (opp) U.naa(`<span class="nb2 tell">${i + 1}</span>`, "Vi teller … gjør deg klar!", null, "Vent"); },
        slutt: () => { motor = null; U.stum = false; ark.tid(null); const ok = takt.filter(x => x.ok).length, p = ok / takt.length; U.knapp("start", "hor", "Start"); lys(null);
          if (p < .4) { c.modal(`<h2>God øving!</h2><p>Du traff ${ok} av ${takt.length}. Vi prøver litt saktere.</p>`, [["Prøv saktere", "", () => { fart = Math.max(.5, fart - .2); c.settInnst("fart", fart); taktKlar(); startTakt(); }], ["Øv uten takt først", "alt", () => { modus = "vent"; knapper(); restart(); }]]); return; }
          slutt(p >= .85 ? 3 : p >= .65 ? 2 : 1, `Du traff ${ok} av ${takt.length} i takt.`); } });
    }
    function taktTrykk(m, mik) {
      if (!motor) { U.naaTekst("Trykk på «Start» når du er klar.", null); return; } const b = takt.b - (mik ? takt.mikr : 0); let best = null;
      takt.forEach(x => { if (x.ok || Math.abs(b - x.t) > takt.w) return; const n = x.s.toner.find(y => !x.hit.has(y.m) && (mik ? kls(y.m) === kls(m) : y.m === m)); if (n && (!best || Math.abs(b - x.t) < Math.abs(b - best.x.t))) best = { x, n }; });
      if (best) { const x = best.x; x.hit.add(best.n.m); if (mik) x.s.toner.forEach(y => x.hit.add(y.m)); if (x.s.toner.every(y => x.hit.has(y.m))) { x.ok = true; x.brukt = true; x.avvik = b - x.t; const a = Math.abs(x.avvik) / takt.w; U.naaTekst(a < .45 ? tilf(["Midt på!", "Perfekt!", "Akkurat!"]) : x.avvik < 0 ? "Bra! Litt tidlig." : "Bra! Litt sent.", "ja"); ark.naa(takt.findIndex(y => !y.brukt) < 0 ? P.steg.length : takt.findIndex(y => !y.brukt)); } return; }
      const nest = takt.filter(x => !x.ok).sort((p, q) => Math.abs(p.t - b) - Math.abs(q.t - b))[0]; if (!nest) return;
      if (nest.s.toner.some(y => kls(y.m) === kls(m))) U.naaTekst(b < nest.t ? "Vent litt til!" : "Litt for sent. Bare fortsett!", "nei"); else { U.k.feil(m); U.naaTekst(`Det var ${medFarge(m)}. Bare fortsett!`, "nei"); }
    }
    /* Når sangen er ferdig */
    function slutt(st, t) {
      LYTT.akkordTil(0); const del_ = del >= 0, hand = to && hender !== alt;
      if (del_) gjortDel.add(del); if (!del_ && !hand) { U.ferdig(st, t, { sang: ov.s }); return; }
      if (del_ && gjortDel.size === deler) { U.ferdig(Math.min(2, st), "Du har øvd på alle delene!", { sang: ov.s }); return; }
      if (hand && !del_ && gjortDel.has(hender)) { U.ferdig(1, "Nå kan du prøve med begge hender!", { sang: ov.s }); return; }
      if (hand) gjortDel.add(hender); PIANO.fanfare();
      c.modal(`<h2>${tilf(ROS)}</h2><p>${del_ ? `Del ${del + 1} av ${deler} sitter!` : `${hender === "h" ? "Høyre" : "Venstre"} hånd kan det nå!`}</p>`, del_
        ? [[del + 1 < deler ? "Neste del →" : "Første del →", "", () => { del = (del + 1) % deler; bygg(); }], ["Hele sangen", "alt", () => { del = -1; bygg(); }], ["Samme del igjen", "alt", () => restart()]]
        : [["Begge hender →", "", () => { hender = "b"; bygg(); }], [hender === "h" ? "Prøv venstre hånd" : "Prøv høyre hånd", "alt", () => { hender = hender === "h" ? "v" : "h"; bygg(); }], ["Ta det som ferdig", "alt", () => U.ferdig(1, "", { sang: ov.s })]]);
    }
    function stans() { if (demo) { demo(); demo = null; U.knapp("hor", "hor", "Hør"); } if (motor) { motor(); motor = null; ark.tid(null); U.knapp("start", "hor", "Start"); } U.stum = false; PIANO.stille(); }
    function hor() {
      if (demo) { stans(); restart(); return; } stans(); hit.clear(); const PP = to && hender !== "b" ? P : heltP(); if (PP !== P) { /* begge hender */ }
      demo = avspill(P, { bpm: bpm(), ved: (i, s) => { ark.naa(i); lys(s); s.toner.forEach(x => U.k.blink(x.m, x.h)); U.naa(s.toner.map(boble).join(""), naaT(s), null, "Hør og se"); }, slutt: () => { demo = null; U.knapp("hor", "hor", "Hør"); restart(); } }); U.knapp("hor", "stopp", "Stopp");
    }
    function knapper() {
      U.knapper([modus === "takt" ? ["start", "hor", "Start", "teal", startTakt, "Start"] : null, ["hor", "hor", "Hør", modus === "takt" ? "alt" : "teal", hor, "Hør"], modus === "takt" ? null : ["igjen", "igjen", "Start på nytt", "alt", () => restart(), "Om igjen"], U.mikKnapp(), ["valg", "valg", "Valg", "alt", valg, "Valg"], U.ekteKnapp()]);
    }
    /* Valgene: hender, deler, fart, takt og hva som vises */
    function valg() {
      stans(); const seg = (n, l, v) => `<div class="vr"><span>${n}</span><div class="seg">${l.map(([k, t]) => `<button type="button" data-n="${n}" data-v="${k}" aria-pressed="${String(k) === String(v)}">${t}</button>`).join("")}</div></div>`;
      const bry = (k, t, p) => `<label class="tog"><input type="checkbox" data-b="${k}"${p ? " checked" : ""}> ${t}</label>`;
      c.modal(`<h2>Valg</h2><div class="valg">${to ? seg("Hender", [["v", "Venstre"], ["h", "Høyre"], ["b", "Begge"]], hender) : ""}${deler > 1 ? seg("Øv på", [[-1, "Alt"], ...Array.from({ length: deler }, (_, i) => [i, "Del " + (i + 1)])], del) : ""}${seg("Fart", [[.6, "Sakte"], [.8, "Litt sakte"], [1, "Vanlig"]], fart)}${seg("Slik øver du", [["vent", "Vent på meg"], ["takt", "I takt"]], modus)}${seg("Notene", [["linje", "Én linje"], ["ark", "Vanlig noteark"]], blad ? "ark" : "linje")}
        <div class="vb"><span class="vlinje"${blad ? " hidden" : ""}>${bry("rad", "Fargerad under notene", V.rad)}${bry("farger", "Farger i notene", V.farger)}${bry("bokstaver", "Bokstaver i notene", V.bokstaver)}</span><span class="vark"${blad ? "" : " hidden"}>${bry("arkNavn", "Notenavn under notene", bi("arkNavn", false))}${bry("arkOrd", "Teksten til sangen", bi("arkOrd", true))}${bry("arkFarger", "Farger i notene", bi("arkFarger", false))}</span>${bry("finger", "Fingertall", V.finger)}${bry("tast", "Bokstaver på tangentene", c.innst.tast !== false)}${to ? bry("folge", "Siden spiller den andre hånda", c.innst.folge !== false) : ""}</div></div>`, [["Ferdig", "", () => { knapper(); bygg(); }], ...(c.skrivUt ? [["Skriv ut notene", "alt", c.skrivUt]] : [])],
        m => { m.addEventListener("click", e => { const b = e.target.closest(".seg button"); if (!b) return; b.parentNode.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b)); const v = b.dataset.v; if (b.dataset.n === "Hender") hender = v; if (b.dataset.n === "Øv på") del = +v; if (b.dataset.n === "Fart") { fart = +v; c.settInnst("fart", fart); } if (b.dataset.n === "Slik øver du") modus = v; if (b.dataset.n === "Notene") { blad = v === "ark"; c.settInnst(VK, v); m.querySelector(".vlinje").hidden = blad; m.querySelector(".vark").hidden = !blad; } });
          m.addEventListener("change", e => { const k = e.target.dataset.b; if (!k) return; const p = e.target.checked; c.settInnst(k, p); if (k in V) V[k] = p; if (k === "tast") U.kbs.classList.toggle("utennavn", !p); }); });
    }
    U.o = {
      trykk(m, i) { if (motor || modus === "takt") { taktTrykk(m, i.mik); return; } if (demo) { if (i.mik) return; return; } if (cur >= P.steg.length) return; if (!treff(m, i.mik)) feil(m, i.mik); },
      venter: () => (demo ? [] : motor ? takt.filter(x => !x.ok && Math.abs(x.t - takt.b) < takt.w * 1.4).flatMap(x => x.s.toner.map(y => y.m)) : cur < P.steg.length ? P.steg[cur].toner.map(x => x.m) : []),
      mangler: () => (motor || demo || cur >= P.steg.length ? [] : P.steg[cur].toner.map(x => x.m).filter(m => !hit.has(m))),
      akkTreff: m => hit.add(m), akkSamlet: () => stegFerdig(true), akkGlapp: () => { hit.clear(); if (cur < P.steg.length) U.naaTekst(`Spill ${og(P.steg[cur].toner.map(x => visN(x.n)))} samtidig.`, "nei"); }, opptatt: () => !!demo,
      stans, ekte: () => { stans(); U.ferdig(3, "", { sang: ov.s }); }, _: () => ({ P, cur, modus, hender, del, deler, bpm: bpm(), motor: !!motor, takt })
    };
    knapper(); bygg();
  };
  TYPER.takt = (U, ov, c) => TYPER.spill(U, { ...ov, modus: "takt" }, c);

  /* ---------- Rytme: klapp på trommen ---------- */
  TYPER.rytme = (U, ov, c) => {
    // ov.m: flere rytmer etter hverandre, «1 1 2 | .5 .5 1 r:1 1»
    const l = [].concat(ov.m).map(m => tolk({ takt: ov.takt || "4/4", swing: ov.swing, h: m.split(/\s+/).map(x => (x === "|" || x[0] === "r" ? x : "B4:" + x)).join(" ") })); let nr = 0, P, ark, motor = null, demo = null, res = [], sl = null;
    const bpm = ov.bpm || 76; U.uten("kbl"); U.kbs.innerHTML = `<button type="button" class="tromme" aria-label="Tromme">${TROMME}<span>Trykk her!</span></button>`; const tr = U.kbs.firstChild;
    U.si(ov.si || "Hør først. Trykk på trommen når notene kommer.", TEGN.dyr("frog", "#3cc46b"));
    const bilde = (t, tx, lbl, kl) => U.naa(`<span class="nb2 tell">${t}</span>`, tx, kl, lbl);
    function ny() { P = l[nr]; if (ark) ark.stopp(); ark = ARK.lag(U.felt, P, { rytme: true, farger: false, bokstaver: false, rad: false, finger: false }); ark.naa(0); bilde("🥁", `Rytme ${nr + 1} av ${l.length}. Trykk «Hør» eller «Start».`, "Klar?"); }
    function stans() { if (motor) { motor(); motor = null; ark.tid(null); } if (demo) { demo(); demo = null; } U.knapp("hor", "hor", "Hør"); U.knapp("start", "hor", "Start"); }
    function hor() { if (demo) { stans(); ark.naa(0); return; } stans(); PIANO.start(); const s = new Set(); U.knapp("hor", "stopp", "Stopp"); demo = taktmotor(P, { bpm, slag: (i, o) => bilde(i + 1, o ? "Hør etter …" : "Tell med!", "Hør"), tid: b => { ark.tid(b); P.steg.forEach((x, i) => { if (!s.has(i) && b >= sving(P, x.t) - .02) { s.add(i); ark.naa(i); PIANO.tromme(); dunk(); } }); }, slutt: () => { demo = null; ark.tid(null); ark.naa(0); U.knapp("hor", "hor", "Hør"); bilde("🥁", "Nå er det din tur! Trykk «Start».", "Klar?"); } }); }
    const dunk = () => { tr.classList.remove("slaa"); void tr.offsetWidth; tr.classList.add("slaa"); };
    function start() {
      if (motor) { stans(); ny(); return; } stans(); U.igjenKlar(); U.igang(); U.stum = true; TALE.stopp(); U.knapp("start", "stopp", "Stopp"); const spb = 60 / bpm, w = Math.max(.15, Math.min(.26, .4 * spb)) / spb; sl = P.steg.map(x => ({ t: sving(P, x.t), ok: false, brukt: false })); sl.b = -9; sl.w = w; sl.ekstra = 0;
      motor = taktmotor(P, { bpm, lyd: true, slag: (i, o) => bilde(i + 1, o ? "Gjør deg klar …" : "", o ? "Vent" : "Trykk!"), tid: b => { sl.b = b; ark.tid(b); sl.forEach((x, i) => { if (!x.brukt && b > x.t + w) { x.brukt = true; if (!x.ok) ark.feil(i); } }); const n = sl.findIndex(x => !x.brukt); ark.naa(n < 0 ? P.steg.length : n); },
        slutt: () => { motor = null; U.stum = false; ark.tid(null); U.knapp("start", "hor", "Start"); const p = Math.max(0, sl.filter(x => x.ok).length - sl.ekstra * .5) / sl.length;
          if (p < .5) { bilde("↺", "Nesten! Hør en gang til, og prøv på nytt.", "Prøv igjen", "nei"); ark.naa(0); res.forsok = (res.forsok || 0) + 1; if (res.forsok < 3) return; }
          res.push(Math.max(.35, p)); res.forsok = 0; if (++nr < l.length) { PIANO.spill(72, { lengde: .3 }); ny(); bilde("★", `Fint! Her er rytme ${nr + 1} av ${l.length}.`, "Neste", "ja"); } else { const s = res.reduce((a, x) => a + x, 0) / res.length; U.ferdig(s >= .85 ? 3 : s >= .62 ? 2 : 1); } } });
    }
    function slaa() {
      PIANO.tromme(); dunk(); if (!motor) return; const b = sl.b, x = sl.filter(y => !y.ok && Math.abs(y.t - b) <= sl.w).sort((p, q) => Math.abs(p.t - b) - Math.abs(q.t - b))[0];
      if (x) { x.ok = true; x.brukt = true; const a = (b - x.t) / sl.w; U.naaTekst(Math.abs(a) < .5 ? "Midt på!" : a < 0 ? "Litt tidlig" : "Litt sent", "ja"); } else if (b > -sl.w) { sl.ekstra++; U.naaTekst("Hysj, der var det stille.", "nei"); }
    }
    tr.addEventListener("pointerdown", e => { e.preventDefault(); slaa(); }); const tast = e => { if (e.key === " " && !e.repeat && !document.querySelector(".ov:not([hidden])")) { e.preventDefault(); slaa(); } }; addEventListener("keydown", tast);
    U.knapper([["start", "hor", "Start", "teal", start, "Start"], ["hor", "hor", "Hør", "alt", hor, "Hør"], ["ekte", "✓", "Jeg klappet den selv", "alt", () => { stans(); U.ferdig(3); }, "Klappet"]]); ny();
    U.o = { stans, slaa, rydd: () => removeEventListener("keydown", tast), _: () => ({ P, nr, motor: !!motor, sl, bpm }) };
  };
  const TROMME = `<svg viewBox="0 0 120 80" aria-hidden="true"><path d="M12 26V56Q60 88 108 56V26" fill="#ff4f3b" stroke="#1d1a2f" stroke-width="4" stroke-linejoin="round"/><path d="M14 34L32 68 50 42 70 42 88 68 106 34" fill="none" stroke="#ffd23f" stroke-width="4"/><ellipse class="skinn" cx="60" cy="26" rx="48" ry="17" fill="#fffdf7" stroke="#1d1a2f" stroke-width="4"/></svg>`;

  function start(el, ov, c) {
    el.className = "ov-ramme ov-" + ov.type; el.innerHTML = ""; const U = ramme(el, ov, c);
    if (!TYPER[ov.type]) throw new Error("Ukjent øvelse: " + ov.type);
    TYPER[ov.type](U, ov, c); start.U = U; TALE.selv(el.querySelector(".ov-say p").innerHTML);
    return () => { U.dod = true; U.tider.forEach(clearTimeout); LYTT.av(); if (U.o) { if (U.o.stans) U.o.stans(); if (U.o.rydd) U.o.rydd(); } if (U.k) U.k.stopp(); PIANO.stille(); TALE.stopp(); el.innerHTML = ""; el.className = ""; };
  }
  return { start, TYPER, ramme, avspill, taktmotor, boble, karakter, kls, tilf, bland, esc, rolig, sangFor, visning, omrFor, ROS, IKON, sving };
})();
