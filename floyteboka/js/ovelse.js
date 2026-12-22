/* ============================================================
   Øvingen: noter med grep, avspilling, lytting og skjermfløyte

   OVING.sang(el, ov, ctx)   hele øvingssiden for en sang eller duett
   OVING.spiller(sang, valg) spiller sangen i takt (melodi, andrestemme, piano, metronom)
   OVING.lytter({ved, ...})  mikrofonen, regnet om til noterte toner og med stemmingen lært underveis
   OVING.skjerm(el, {ved})   hullene på skjermen; svarer med { vil(grep), stopp() }
   ctx: { system, valg (lagres), lagre(), ferdig(stjerner), si(tekst) }
   Alle svarer med { stopp() }, som må kalles når man går videre.
   ============================================================ */
const OVING = (() => {
  /* ---------- Sangen som tall ---------- */
  function forbered(s) {
    const [t, n] = s.takt.split("/").map(Number), takt = t * 4 / n, slag = n === 8 ? 1.5 : 1, start = s.opptakt ? takt - s.opptakt : 0;
    const legg = tekst => { let p = start; return NOTER.tolk(tekst).map(q => { const x = { i: q.i, n: q.pause ? null : GREP.nk(q.n[0]), d: q.d, p }; p += q.d; return x; }); };
    const mel = legg(s.n), slutt = mel[mel.length - 1].p + mel[mel.length - 1].d;
    const akk = []; if (s.akk) s.akk.split("|").forEach((r, k) => { const a = r.trim().split(/\s+/); a.forEach((x, j) => akk.push({ p: (k + (s.opptakt ? 1 : 0)) * takt + j * takt / a.length, d: takt / a.length, a: x })); });
    return { mel, slutt, takt, slag, start, akk, takter: Math.ceil(slutt / takt - 1e-6), sek: 60 / s.bpm / slag, legg };
  }
  const ROT = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  function akkordToner(a) { const m = /^([A-G])(#|b)?(m)?(7)?$/.exec(a), r = (ROT[m[1]] + (m[2] === "#" ? 1 : m[2] === "b" ? 11 : 0)) % 12; return [r, (r + (m[3] ? 3 : 4)) % 12, (r + 7) % 12].concat(m[4] ? (r + 10) % 12 : []); }
  // Andrestemmen: skrevet for hånd, kanon, eller den nærmeste akkordtonen en ters til en sekst under melodien.
  function andrestemme(s, F, kanon) {
    if (kanon && s.kanon) return F.mel.map(q => ({ ...q, p: q.p + s.kanon }));
    if (s.to) return F.legg(s.to);
    let forr = null;
    return F.mel.map(q => {
      if (!q.n) return q;
      const m = LYD.midi(q.n), ak = F.akk.filter(a => a.p <= q.p + 1e-6).pop(), k = ak ? akkordToner(ak.a) : null; let best = null;
      if (k) for (let x = m - 3; x >= m - 9 && x >= 60; x--) if (k.includes(x % 12)) { const v = Math.abs(x - (forr === null ? m - 5 : forr)); if (best === null || v < best.v) best = { x, v }; }
      forr = best ? best.x : null;
      return { ...q, n: best ? GREP.nk(LYD.navn(best.x)) : null };
    });
  }

  /* ---------- Avspilling ---------- */
  // Lydklokken styrer. Hendelsene legges i køen litt før de skal høres, og merkene på skjermen følger etter.
  function spiller(s, { fart = 1, fra = 0, til = null, loop = false, melodi = true, andre = false, komp = false, metro = true, tell = true, kanon = false, raskere = false, vedNote = () => {}, vedSlag = () => {}, ferdig = () => {} } = {}) {
    if (!LYD.start()) return { stopp() {}, fart() {} };
    const F = forbered(s), ut = andre ? andrestemme(s, F, kanon) : [];
    const slutt = til === null ? Math.max(F.slutt, ...ut.map(q => q.p + q.d)) : til;
    let gaar = true, tid = null; const ure = new Set();
    const senere = (f, om) => { const u = setTimeout(() => { ure.delete(u); if (gaar) f(); }, Math.max(0, om * 1000)); ure.add(u); };
    const kast = [];                                     // hendelsene i en runde: [plass i fjerdedeler, funksjon(om, sek)]
    F.mel.forEach(q => { if (q.p >= fra - 1e-6 && q.p < slutt - 1e-6) kast.push([q.p, (om, sek) => { senere(() => vedNote(q.i), om); if (melodi && q.n) KLANG.spill(q.n, { naar: om, lengde: q.d * sek * .93, styrke: .55 }); }]); });
    ut.forEach(q => { if (q.n && q.p >= fra - 1e-6 && q.p < slutt - 1e-6) kast.push([q.p, (om, sek) => KLANG.spill(q.n, { naar: om, lengde: q.d * sek * .93, styrke: .36 })]); });
    for (let p = Math.ceil(fra / F.slag - 1e-6) * F.slag; p < slutt - 1e-6; p += F.slag) { const en = Math.abs(p / F.takt - Math.round(p / F.takt)) < 1e-6; kast.push([p, om => { if (metro) LYD.klikk(en, om); senere(() => vedSlag(en, p), om); }]); }
    if (komp) F.akk.forEach(a => {
      const t = akkordToner(a.a), bass = 36 + t[0] + (t[0] < 4 ? 12 : 0), kl = t.map(x => 60 + (x + 5) % 12 - 5), st = F.slag === 1.5 ? .5 : 1;
      for (let k = 0; k * st < a.d - 1e-6; k++) { const p = a.p + k * st; if (p < fra - 1e-6 || p >= slutt - 1e-6) continue; const b = st === .5 ? k % 3 === 0 : k === 0; kast.push([p, (om, sek) => b ? LYD.spill(bass, { klang: "piano", naar: om, lengde: sek * st * 1.6, styrke: .4 }) : kl.forEach(x => LYD.spill(x, { klang: "piano", naar: om, lengde: sek * st * .7, styrke: .13 }))]); }
    });
    kast.sort((a, b) => a[0] - b[0]);
    let sek = F.sek / fart, k = 0, t0 = LYD.naa() + .15;
    const tellSlag = Math.round(F.takt / F.slag), foran = tell ? tellSlag * F.slag : 0;
    if (tell) for (let i = 0; i < tellSlag; i++) { const om = .15 + i * F.slag * sek; LYD.klikk(i === 0, om); senere(() => vedSlag(i === 0, null, i + 1, tellSlag), om); }
    let p0 = fra - foran - (fra % F.slag ? F.slag - 0 : 0) * 0;   // plassen som svarer til t0
    (function runde() {
      if (!gaar) return;
      const naa = LYD.naa();
      while (gaar) {
        if (k >= kast.length) {
          const endt = t0 + (slutt - p0) * sek;
          if (naa < endt - .2) break;
          if (!loop) { senere(() => { gaar = false; ferdig(); }, endt - naa + .15); return; }
          t0 = endt; p0 = fra; k = 0;
          if (raskere && sek > F.sek / 1.4) sek /= 1.07;
        }
        const om = t0 + (kast[k][0] - p0) * sek - naa;
        if (om > .22) break;
        if (om > -.4) kast[k][1](Math.max(0, om), sek);
        k++;
      }
      tid = setTimeout(runde, 45);
    })();
    return { stopp() { gaar = false; clearTimeout(tid); ure.forEach(clearTimeout); LYD.stopp(); } };
  }

  /* ---------- Mikrofonen ---------- */
  // Fløyter er sjelden stemt helt likt. «stemt» (cent) lærer hvor høyt eller lavt akkurat denne ligger, av tonene som
  // høres, så pila viser pusten og ikke fløyta. ved får {type: "tone", n, midi, cent, styrke, ny, dt} (n er notert).
  async function lytter({ ved }) {
    let stemt = 0, sist = 0, sistM = null;
    LYD.tiStille();
    const m = await LYD.lytt({ lav: 480, hoy: 2600, bilder: 3, ved: e => {
      if (e.slag !== "tone") { if (e.slag === "stille") sistM = null; ved({ type: e.slag, styrke: e.styrke || 0 }); return; }
      const naa = performance.now(), halv = 69 + 12 * Math.log2(e.frekvens / 440) - stemt / 100, midi = Math.round(halv), cent = (halv - midi) * 100;
      const dt = midi === sistM ? Math.min(120, naa - sist) : 0; sist = naa; sistM = midi;
      stemt = Math.max(-45, Math.min(45, stemt + cent * .02));
      ved({ type: "tone", n: KLANG.notert(midi), midi: midi - 12, cent, styrke: e.styrke, ny: e.ny, dt });
    } });
    return { stopp: () => m.stopp(), pause: ms => m.pause(ms) };
  }
  const mikFeil = e => /ingen mikrofon|ingen lyd/.test(e && e.message) ? "Denne nettleseren har ikke mikrofon. Bruk skjermfløyta, eller spill med." : "Jeg fikk ikke bruke mikrofonen. Be en voksen si ja til mikrofon for siden, eller bruk skjermfløyta.";

  /* ---------- Skjermfløyta ---------- */
  // To måter: «hold» (alle fingrene samtidig, for nettbrett) og «trykk» (hullene står, og man blåser med en knapp).
  function skjerm(el, { system, valg, lagre = () => {}, ved = () => {}, stor = true }) {
    const bred = () => innerWidth >= 700;
    if (!valg.fingre) valg.fingre = bred() && matchMedia("(pointer:coarse)").matches ? "hold" : "trykk";
    const f = Array(8).fill(0), pek = new Map(); let lyd = null, naaTone = null, ventT = null, blaaser = false, vilG = null, FL = null;
    function tegn() {
      const b = bred(), rekke = b ? [[3, 2, 1, 0], [4, 5, 6, 7]] : [[0, 1, 2, 3], [4, 5, 6, 7]], hold = valg.fingre === "hold";
      el.innerHTML = `<div class="oving"><div class="${stor ? "to" : ""}">${stor ? `<div class="stor"></div>` : ""}<div class="oving"><div class="rad"><button type="button" class="pill" data-m="trykk" aria-pressed="${!hold}">Trykk og blås</button><button type="button" class="pill" data-m="hold" aria-pressed="${hold}">Hold fingrene</button><span class="toneb" style="width:56px;height:56px;font-size:23px;margin-left:auto"></span></div>
        <p class="small">${hold ? "Legg fingrene på hullene, alle på likt. Når grepet er riktig, kommer tonen." : "Trykk på hullene som skal dekkes. Hold «Blås» inne for å spille."}</p>${stor ? `<p class="meld si-grep" role="status" style="min-height:3.6em"></p>` : ""}</div></div>
        <div class="pads ${b ? "to2" : ""}">${rekke.map((r, k) => `<div class="hand"><b>${k ? "Høyre hånd" : "Venstre hånd"}</b>${r.map(i => `<div class="pad" role="button" tabindex="0" data-i="${i}" aria-label="${i ? "Hull " + i : "Tommelhullet"}" style="--f:${GREP.FINGRE[i].farge}"><span>${i || "T"}</span>${[0, 6, 7].includes(i) ? `<span class="hv">½</span>` : ""}</div>`).join("")}</div>`).join("")}</div>
        ${hold ? "" : `<button type="button" class="big blas">Blås!</button>`}</div>`;
      if (stor) { FL = TEGN.floyte(el.querySelector(".stor"), { system, luft: false }); }
      vis();
    }
    const grep = () => GREP.fraFingre(f), tone = () => GREP.finn(grep(), system);
    function vis() {
      const n = tone(), T = el.querySelector(".toneb");
      el.querySelectorAll(".pad").forEach(p => { const v = f[+p.dataset.i]; p.classList.toggle("nede", v === 1); p.classList.toggle("halv", v === .5); p.setAttribute("aria-pressed", v ? "true" : "false"); p.classList.toggle("vil", !!vilG && GREP.fingre(vilG)[+p.dataset.i] > 0); });
      T.textContent = n ? GREP.tekst(n) : f.some(Boolean) ? "?" : ""; T.style.setProperty("--c", n ? GREP.farge(n) : "var(--off)"); T.classList.toggle("mork", !!n && GREP.morkFarge(n));
      const G = el.querySelector(".si-grep"); if (G) G.textContent = n ? `Dette er ${GREP.fullt(n)}!` : f.some(Boolean) ? "Det grepet gir ingen ren tone. Prøv et annet!" : "Dekk tommelen og hull 1. Hva får du da?";
      if (FL) FL.sett(grep(), { farge: n ? GREP.farge(n) : "#999", blas: !!lyd });
    }
    function slaaAv() { if (lyd) lyd.stopp(LYD.naa()); lyd = null; if (naaTone) { naaTone = null; ved({ type: "stille" }); } }
    function spillNaa(ny) {
      const n = tone();
      if (n === naaTone && lyd && !ny) return;
      slaaAv();
      if (n) { lyd = KLANG.spill(n, { lengde: 12, styrke: .6 }); naaTone = n; ved({ type: "tone", n, midi: LYD.midi(n), cent: 0, styrke: .6, ny: true, dt: 0 }); }
      else if (blaaser && f.some(Boolean)) ved({ type: "ukjent" });
      vis();
    }
    function endret() {
      vis(); clearTimeout(ventT);
      // Fingrene lander aldri helt på likt. Vent et øyeblikk, så ikke tonene mellom grepene høres.
      if (valg.fingre === "hold") ventT = setTimeout(() => spillNaa(false), 85); else if (blaaser) spillNaa(false);
    }
    const halvSone = (e, p) => { const r = p.getBoundingClientRect(); return p.querySelector(".hv") && e.clientY > r.top + r.height * .66; };
    const ned = e => {
      LYD.start();
      const m = e.target.closest("[data-m]"); if (m) return;
      const bl = e.target.closest(".blas"); if (bl) { e.preventDefault(); blaaser = true; bl.classList.add("paa"); try { bl.setPointerCapture(e.pointerId); } catch (x) {} spillNaa(true); return; }
      const p = e.target.closest(".pad"); if (!p) return;
      e.preventDefault(); const i = +p.dataset.i, v = halvSone(e, p) ? .5 : 1;
      if (valg.fingre === "hold") { pek.set(e.pointerId, i); f[i] = v; } else f[i] = f[i] === v ? 0 : v;
      endret();
    };
    const opp = e => {
      if (blaaser && valg.fingre !== "hold") { const b = el.querySelector(".blas"); if (b && (e.type === "blur" || b.classList.contains("paa")) && !e.target.closest?.(".pad")) { blaaser = false; b.classList.remove("paa"); slaaAv(); vis(); } }
      if (pek.has(e.pointerId)) { const i = pek.get(e.pointerId); pek.delete(e.pointerId); if (![...pek.values()].includes(i)) f[i] = 0; endret(); }
    };
    const klikk = e => { const m = e.target.closest("[data-m]"); if (!m) return; slaaAv(); f.fill(0); pek.clear(); valg.fingre = m.dataset.m; lagre(); tegn(); };
    const tast = e => {
      const p = e.target.closest(".pad"), b = e.target.closest(".blas"); if (e.key !== " " && e.key !== "Enter" || e.repeat) return;
      if (p && e.type === "keydown") { e.preventDefault(); LYD.start(); const i = +p.dataset.i; f[i] = f[i] ? (f[i] === 1 && p.querySelector(".hv") ? .5 : 0) : 1; endret(); }
      if (b) { e.preventDefault(); LYD.start(); blaaser = e.type === "keydown"; b.classList.toggle("paa", blaaser); blaaser ? spillNaa(true) : (slaaAv(), vis()); }
    };
    const stans = e => { if (e.target.closest(".pads,.blas")) e.preventDefault(); };
    let forB = bred(); const str = () => { if (bred() !== forB) { forB = bred(); slaaAv(); pek.clear(); f.fill(0); tegn(); } };
    el.addEventListener("pointerdown", ned); addEventListener("pointerup", opp); addEventListener("pointercancel", opp); el.addEventListener("click", klikk); el.addEventListener("keydown", tast); el.addEventListener("keyup", tast);
    el.addEventListener("touchstart", stans, { passive: false }); el.addEventListener("contextmenu", stans); addEventListener("resize", str);
    tegn();
    return { vil(g) { vilG = g; vis(); }, tone, igjen: () => spillNaa(true), stopp() { clearTimeout(ventT); slaaAv(); el.removeEventListener("pointerdown", ned); removeEventListener("pointerup", opp); removeEventListener("pointercancel", opp); el.removeEventListener("click", klikk); el.removeEventListener("keydown", tast); el.removeEventListener("keyup", tast); el.removeEventListener("touchstart", stans); el.removeEventListener("contextmenu", stans); removeEventListener("resize", str); el.innerHTML = ""; } };
  }

  /* ---------- Noteark med grep under notene ---------- */
  function noteark(el, s, { system, grep = true, navn = true, farger = true, vedTrykk }) {
    let ark = null, bredde = 0; const merker = new Map();
    function tegn() {
      if (ark) ark.stopp();
      bredde = el.clientWidth || 340;
      const skala = bredde > 700 ? 1.25 : bredde > 480 ? 1.12 : 1, noter = NOTER.tolk(s.n);
      // tab: () => [] holder av plass til seks linjer. Linjene byttes ut med små grepsbilder.
      ark = NOTER.vis(el, { noter: s.n, takt: s.takt, opptakt: s.opptakt, toneart: s.toneart, tekst: s.tx }, { bredde, skala, farge: farger ? n => n.n[0] ? GREP.noteFarge(n.n[0]) : null : null, under: navn ? noter.map(q => q.pause ? "" : GREP.tekst(q.n[0])) : null, tab: grep ? () => [] : null, vedTrykk });
      if (grep) settGrep(noter);
      merker.forEach((k, i) => ark.marker(i, k));
    }
    function settGrep(noter) {
      el.querySelectorAll(".linje").forEach(L => {
        const str = [...L.querySelectorAll('path[opacity=".45"]')]; if (!str.length) return;
        const y = +/^M2 ([\d.]+)H/.exec(str[0].getAttribute("d"))[1];
        str.forEach(x => x.remove()); L.querySelectorAll('path[opacity=".7"]').forEach(x => x.remove()); L.querySelectorAll('g[font-size="12"]').forEach(x => x.remove());
        L.querySelectorAll(".nt:not(.pause)").forEach(g => {
          const r = g.querySelector(".treff"), cx = +r.getAttribute("x") + +r.getAttribute("width") / 2, n = noter[+g.dataset.i].n[0], G = GREP.grep(n, system);
          g.insertAdjacentHTML("beforeend", `<g transform="translate(${(cx - 13).toFixed(1)} ${y - 5}) scale(.98)">${TEGN.mini(G, { farge: farger ? GREP.noteFarge(n) : "var(--note)", under: true })}</g>`);
        });
      });
    }
    const str = () => { if (Math.abs((el.clientWidth || 0) - bredde) > 6) tegn(); };
    addEventListener("resize", str); tegn();
    return { marker(i, k) { if (i === null) merker.clear(); else k ? merker.set(i, k) : merker.delete(i); ark.marker(i, k); }, valg(v) { ({ grep = grep, navn = navn, farger = farger } = v); tegn(); }, noter: () => ark.noter, stopp() { removeEventListener("resize", str); ark.stopp(); } };
  }

  /* ---------- Øvingssiden for en sang ---------- */
  function sang(el, ov, ctx) {
    const s = SANG[ov.s], F = forbered(s), duett = ov.type === "duett", V = ctx.valg, sys = ctx.system;
    const st = { fane: "med", fra: 0, a: 1, b: Math.min(2, F.takter), loekke: false, melodi: V.melodi !== false, andre: duett || !!V.andre, komp: V.komp !== false, metro: V.metro !== false };
    let sp = null, mik = null, sk = null, cur = 0, FL = null, doed = false;
    V.fart = V.fart || "80";
    el.innerHTML = `<div class="oving"><div class="faner" role="tablist">${[["med", IKON.note, "Spill med"], ["lytt", IKON.mik, "Lytt til fløyta"], ["skjerm", IKON.finger, "Skjermfløyte"]].map(([k, i, t]) => `<button type="button" class="fanen" role="tab" data-f="${k}">${i}${t}</button>`).join("")}</div>
      <div class="pan"></div><button type="button" class="big flytstopp" data-spill hidden>${IKON.stopp} Stopp</button><div class="ark"><div class="noteplass"></div></div>
      <details class="kort valgboks"><summary>Hva skal vises?</summary><div class="rad" style="margin-top:10px">${[["grep", "Grep"], ["navn", "Navn"], ["farger", "Farger"]].map(([k, t]) => `<button type="button" class="pill" data-v="${k}">${t}</button>`).join("")}</div></details>
      <button type="button" class="big gul" data-klar>${IKON.hake} Jeg klarte det!</button><p class="small" style="text-align:center">${esc(s.o)}${/^Egen/.test(s.o) ? "" : ". Forenklet for blokkfløyte"}.</p></div>`;
    const q = x => el.querySelector(x), pan = q(".pan");
    const ark = noteark(q(".noteplass"), s, { system: sys, grep: V.grep !== false, navn: V.navn !== false, farger: V.farger !== false, vedTrykk: trykkNote });
    const forste = () => F.mel.findIndex(x => x.n);
    function visPiller() { el.querySelectorAll("[data-v]").forEach(b => b.setAttribute("aria-pressed", V[b.dataset.v] !== false)); el.querySelectorAll("[data-f]").forEach(b => b.setAttribute("aria-selected", b.dataset.f === st.fane)); }
    function visGrep(i, blas) { const n = F.mel[i] && F.mel[i].n; if (FL && n) FL.sett(GREP.grep(n, sys), { farge: GREP.farge(n), blas }); }
    function stans() { if (sp) { sp.stopp(); sp = null; } if (mik) { mik.stopp(); mik = null; ctx.lytter(false); } if (sk) { sk.stopp(); sk = null; } FL = null; ark.marker(null); }

    /* -- Spill med -- */
    function panMed() {
      const kn = (k, t) => `<button type="button" class="pill" data-t="${k}" aria-pressed="${st[k]}">${t}</button>`;
      pan.innerHTML = `<div class="to"><div class="stor medfloyte"></div><div class="oving"><div class="rad"><button type="button" class="big" data-spill>${IKON.spill} Spill</button><b class="tell" style="font-size:34px;line-height:1;min-width:1.2em;text-align:center"></b><button type="button" class="pill" data-start hidden>${IKON.igjen} Fra starten</button></div>
        <label class="glid"><span>Fart</span><input type="range" min="40" max="120" step="5" value="${V.fart}" aria-label="Fart i prosent"><b class="fart" style="min-width:3.6em;text-align:right">${V.fart} %</b></label>
        <div class="rad">${kn("melodi", duett ? "Din stemme" : "Melodi")}${kn("andre", duett ? "Den andre stemmen" : "Andrestemme")}${s.akk ? kn("komp", "Piano") : ""}${kn("metro", "Metronom")}${kn("loekke", "Øv på en bit")}</div>
        <div class="kort bit" ${st.loekke ? "" : "hidden"}><div class="rad"><b>Takt</b>${["a", "b"].map((k, i) => `${i ? "<b>til</b>" : ""}<span class="rad" style="gap:4px;flex-wrap:nowrap"><button type="button" class="rund" data-n="${k}-1" aria-label="Mindre">${IKON.minus}</button><b class="t${k}" style="min-width:1.6em;text-align:center;font-size:21px"></b><button type="button" class="rund" data-n="${k}1" aria-label="Mer">${IKON.pluss}</button></span>`).join("")}</div><p class="small">Siden spiller biten om og om igjen, til du stopper.${s.raskere ? " Farten øker litt for hver runde." : ""}</p></div>
        <p class="small">${duett ? "Hør på begge stemmene først. Slå så av din egen, og spill den selv." : "Hør først. Spill så sammen med siden. Trykk på en note for å begynne der."}</p></div></div>`;
      FL = TEGN.floyte(q(".medfloyte"), { system: sys }); visGrep(forste(), false); visBit();
    }
    function visBit() { const a = q(".ta"); if (!a) return; a.textContent = st.a; q(".tb").textContent = st.b; F.mel.forEach(n => { const t = Math.floor(n.p / F.takt + 1e-6) + 1; ark.marker(n.i, st.loekke && (t < st.a || t > st.b) ? "ut" : null); }); }
    function spillStopp() { if (sp) { sp.stopp(); sp = null; } const b = q(".pan [data-spill]"); if (b) b.innerHTML = `${IKON.spill} Spill`; q(".flytstopp").hidden = true; const t = q(".tell"); if (t) t.textContent = ""; if (st.sist !== undefined) ark.marker(st.sist, null); st.sist = undefined; visBit(); }
    function spillStart() {
      LYD.tiStille(); const L = st.loekke; q(".pan [data-spill]").innerHTML = `${IKON.stopp} Stopp`; ctx.aktiv();
      sp = spiller(s, { fart: +V.fart / 100, fra: L ? Math.max(F.start, (st.a - 1) * F.takt) : F.mel[st.fra].p, til: L ? Math.min(F.slutt, st.b * F.takt) : null, loop: L, raskere: L && s.raskere, melodi: st.melodi, andre: st.andre, kanon: !!ov.kanon, komp: st.komp && !!s.akk, metro: st.metro,
        vedNote: i => { if (st.sist !== undefined) ark.marker(st.sist, null); st.sist = i; ark.marker(i, "naa"); visGrep(i, true); ctx.aktiv(); q(".flytstopp").hidden = q(".pan [data-spill]").getBoundingClientRect().bottom > 20; }, vedSlag: (en, p, nr) => { const t = q(".tell"); if (t) t.textContent = nr || ""; }, ferdig: () => { sp = null; if (!doed) spillStopp(); } });
    }
    function trykkNote(i) {
      const n = F.mel[i]; if (!n || !n.n || st.fane !== "med") { if (n && n.n && !mik) KLANG.spill(n.n, { lengde: .8 }); return; }
      const gikk = !!sp; if (gikk) spillStopp(); LYD.start(); KLANG.spill(n.n, { lengde: .8 });
      if (!st.loekke) { ark.marker(st.fra, null); st.fra = i; ark.marker(i, "naa"); st.sist = i; q("[data-start]").hidden = i === 0; } visGrep(i, true);
    }

    /* -- Trinn for trinn: fra mikrofonen eller skjermfløyta -- */
    const T = { bom: new Set(), holdt: 0, feilN: null, feilT: 0, trengerNytt: false, forrige: null, sumC: 0, antC: 0, tid: 0 };
    function neste(i) { while (i < F.mel.length && !F.mel[i].n) i++; return i; }
    function naaPanel(skjermen) {
      return `<div class="naa"><div style="display:flex;align-items:center;gap:12px"><span class="toneb stort"></span><span class="gm" style="color:var(--ink)"></span></div><div><div class="meld" role="status"></div>${skjermen ? "" : `<div class="maler"><i></i></div><div class="maltx"><span>for svakt</span><span>passe</span><span>for hardt</span></div><div class="nivaa" style="margin-top:6px"><i></i></div>`}</div></div>`;
    }
    function meld(t, kl) { const m = q(".meld"); if (m) { m.className = "meld " + (kl || ""); m.innerHTML = `<span>${t}</span>`; } }
    function visMaal() {
      const i = cur; if (i >= F.mel.length) return; const n = F.mel[i].n, b = q(".toneb.stort"), g = GREP.grep(n, sys);
      b.style.setProperty("--c", GREP.farge(n)); b.classList.toggle("mork", GREP.morkFarge(n)); b.innerHTML = `${GREP.tekst(n)}<small>${GREP.hoyde(n) ? GREP.hoyde(n) > 1 ? "høyest" : "høy" : ["C", "D"].includes(GREP.tekst(n)) ? "lav" : ""}</small><svg class="kr" viewBox="0 0 110 110"><circle cx="55" cy="55" r="51" fill="none" stroke="#17a34a" stroke-width="7" stroke-linecap="round" pathLength="100" stroke-dasharray="0 100" style="opacity:0"/></svg>`;
      q(".gm").innerHTML = TEGN.mini(g, { h: 104, farge: GREP.farge(n) });
      // Med fingrene på skjermen må siden stå stille. Da rulles bare notevinduet over hullene.
      if (st.fane === "skjerm") { ark.marker(i, "her"); const A = q(".ark"), nt = A.querySelector(`.nt[data-i="${i}"]`); if (nt) { const a = A.getBoundingClientRect(), l = nt.closest(".linje").getBoundingClientRect(); if (l.top < a.top - 4 || l.bottom > a.bottom + 4) A.scrollTo({ top: A.scrollTop + l.top - a.top - 8, behavior: rolig() ? "auto" : "smooth" }); } } else ark.marker(i, "naa");
      if (sk) sk.vil(g); T.holdt = 0; T.sett = false; T.feilN = null; T.feilT = 0; T.sumC = 0; T.antC = 0;
    }
    function ring(a) { const c = q(".toneb.stort circle"); if (c) c.style.opacity = a > .02 ? 1 : 0; if (c) c.setAttribute("stroke-dasharray", `${Math.min(100, a * 100)} 100`); }
    function godtatt(tekst) {
      const n = F.mel[cur].n, snitt = T.antC ? T.sumC / T.antC : 0; ark.marker(cur, "ok"); ctx.aktiv();
      if (tekst) meld(tekst, "ok"); else if (st.fane === "lytt" && T.antC > 4 && snitt > 20) meld("Riktig! Litt hardt. Blås mykere.", "ok"); else if (st.fane === "lytt" && T.antC > 4 && snitt < -20) meld("Riktig! Litt svakt. Blås litt mer.", "ok"); else meld(trekk(["Bra!", "Fint!", "Ja!", "Der satt den!", "Flott!"]), "ok");
      T.forrige = n; T.trengerNytt = true; T.sistOk = performance.now(); cur = neste(cur + 1);
      if (cur >= F.mel.length) {
        const ant = F.mel.filter(x => x.n).length, a = T.bom.size / ant, stj = a <= .05 ? 3 : a <= .2 ? 2 : 1; KLANG.bra(); setTimeout(() => { if (!doed) { stans(); ctx.ferdig(stj); } }, 650); return;
      }
      visMaal();
    }
    function hendelse(e) {
      if (doed || cur >= F.mel.length) return; const vil = F.mel[cur].n, mikro = st.fane === "lytt";
      if (e.type === "nivaa") { const v = q(".nivaa i"); if (v) v.style.width = Math.min(100, e.styrke * 100) + "%"; return; }
      if (e.type === "ukjent") { meld("Det grepet kjenner jeg ikke. Se på ringene.", "nei"); return; }
      if (e.type === "stille") { T.trengerNytt = false; T.holdt = 0; ring(0); return; }
      const samme = GREP.nk(vil) === e.n, navnLik = (LYD.midi(vil) - LYD.midi(e.n)) % 12 === 0, riktig = samme || navnLik && mikro && !s.okt;
      if (e.ny) T.trengerNytt = T.trengerNytt && !e.ny;
      if (mikro) { const i = q(".maler i"); if (i) i.style.left = Math.max(3, Math.min(97, 50 + e.cent * 1.15)) + "%"; }
      if (riktig) {
        // To like toner på rad: den andre må få sitt eget «du».
        if (T.trengerNytt && T.forrige === vil) return;
        T.trengerNytt = false; T.feilN = null; T.sett = true; T.holdt += e.dt; if (mikro) { T.sumC += e.cent; T.antC++; }
        const krav = mikro ? Math.max(60, Math.min(520, F.mel[cur].d * F.sek * 1000 * .3)) : 0; ring(krav ? T.holdt / krav : 1);
        if (T.holdt >= krav) godtatt(!samme && LYD.midi(e.n) > LYD.midi(vil) ? "Riktig, men den hoppet opp. Blås mykere." : "");
        return;
      }
      const lik = k => GREP.nk(F.mel[k].n) === e.n || !s.okt && (LYD.midi(F.mel[k].n) - LYD.midi(e.n)) % 12 === 0;
      // Like toner på rad: et mykt «du» er lett å ikke høre. Har det gått lang nok tid, og den neste nye tonen kommer, er de godkjent.
      if (mikro && F.mel[cur].n === T.forrige) {
        let k = cur, d = 0; while (k < F.mel.length && F.mel[k].n === T.forrige) { d += F.mel[k].d; k = neste(k + 1); }
        if (k < F.mel.length && lik(k) && performance.now() - T.sistOk > d * F.sek * 1000 * .6) { while (cur < k) { ark.marker(cur, "ok"); cur = neste(cur + 1); } visMaal(); T.trengerNytt = false; hendelse(e); return; }
      }
      // Raske toner: var den riktige tonen der så vidt, og nå kommer den neste, så er den godkjent.
      if (mikro && T.sett) { const k = neste(cur + 1); if (k < F.mel.length && lik(k)) { godtatt(); if (cur < F.mel.length) { T.trengerNytt = false; hendelse(e); } return; } }
      T.holdt = 0; ring(0);
      if (T.forrige === e.n && T.trengerNytt) return;           // den forrige tonen klinger ennå
      if (T.feilN !== e.n) { T.feilN = e.n; T.feilT = 0; } T.feilT += e.dt;
      if (T.feilT >= 230 || !mikro) {
        if (T.sagt === e.n + cur && performance.now() - T.tid < 1500) return; T.sagt = e.n + cur; T.tid = performance.now();
        if (!(T.forrige === e.n)) T.bom.add(cur);
        meld(navnLik ? GREP.feil(vil, e.n, sys) : `Det ble ${GREP.fullt(e.n)}. ${GREP.feil(vil, e.n, sys)}`, "nei");
      }
    }
    function startTrinn() { T.bom.clear(); T.forrige = null; T.trengerNytt = false; cur = neste(0); ark.marker(null); visMaal(); }
    async function panLytt() {
      pan.innerHTML = naaPanel(false) + `<div class="rad" style="margin-top:10px"><button type="button" class="pill" data-hoer>${IKON.hoyt} Hør tonen</button><button type="button" class="pill" data-omigjen>${IKON.igjen} Begynn på nytt</button></div>`;
      startTrinn(); meld("Vent litt, jeg slår på ørene …");
      try { const m = await lytter({ ved: hendelse }); if (doed || st.fane !== "lytt") { m.stopp(); return; } mik = m; ctx.lytter(true); meld(`Spill ${GREP.fullt(F.mel[cur].n)}. Jeg venter på deg.`); }
      catch (e) { if (!doed && st.fane === "lytt") meld(mikFeil(e), "nei"); }
    }
    function panSkjerm() {
      pan.innerHTML = naaPanel(true) + `<div class="skj" style="margin-top:12px"></div>`;
      sk = skjerm(q(".skj"), { system: sys, valg: V, lagre: ctx.lagre, stor: false, ved: e => { const for_ = cur; hendelse(e); if (e.type === "tone" && cur !== for_ && V.fingre === "hold") likTone(for_); } });
      // Notene, grepet og hullene må synes samtidig, ellers må man rulle med fingrene på hullene.
      if (q(".skj").getBoundingClientRect().bottom > innerHeight) q(".ark").scrollIntoView({ block: "start" });
      startTrinn(); meld(`Ta grepet til ${GREP.fullt(F.mel[cur].n)}. Ringene viser hullene.`);
    }
    // Når fingrene holdes og neste tone er lik, sier skjermfløyta «du» selv etter et øyeblikk.
    function likTone() { if (cur < F.mel.length && sk && F.mel[cur].n === T.forrige) setTimeout(() => { if (!doed && sk && sk.tone() === F.mel[cur]?.n) sk.igjen(); }, 330); }

    function byttFane(f) { stans(); st.fane = f; pan.className = "pan " + { med: "medpan", lytt: "lyttpan", skjerm: "skjermpan" }[f]; if (f !== "med") q(".flytstopp").hidden = true; st.fra = 0; st.sist = undefined; visPiller(); f === "med" ? panMed() : f === "lytt" ? panLytt() : panSkjerm(); }
    const klikk = e => {
      const b = e.target.closest("button"); if (!b) return; LYD.start(); const d = b.dataset;
      if (d.f) { if (d.f !== st.fane) byttFane(d.f); }
      else if (d.v) { V[d.v] = V[d.v] === false; ctx.lagre(); visPiller(); ark.valg({ [d.v]: V[d.v] }); }
      else if ("spill" in d) sp ? spillStopp() : spillStart();
      else if ("start" in d) { spillStopp(); ark.marker(st.fra, null); st.fra = 0; b.hidden = true; visGrep(forste(), false); }
      else if (d.t) { st[d.t] = !st[d.t]; if (!duett && ["melodi", "andre", "komp", "metro"].includes(d.t)) { V[d.t] = st[d.t]; ctx.lagre(); } b.setAttribute("aria-pressed", st[d.t]); if (d.t === "loekke") { q(".bit").hidden = !st.loekke; visBit(); } if (sp) { const f = st.sist; spillStopp(); st.fra = !st.loekke && f ? f : 0; spillStart(); st.fra = 0; } }
      else if (d.n) { const k = d.n[0], v = +d.n.slice(1); st[k] = Math.max(1, Math.min(F.takter, st[k] + v)); if (st.a > st.b) k === "a" ? st.b = st.a : st.a = st.b; const g = !!sp; if (g) spillStopp(); visBit(); if (g) spillStart(); }
      else if ("hoer" in d) { if (mik) mik.pause(1000); KLANG.spill(F.mel[cur].n, { lengde: .8 }); }
      else if ("omigjen" in d) { startTrinn(); meld(`Vi begynner på nytt. Spill ${GREP.fullt(F.mel[cur].n)}.`); }
      else if ("klar" in d) { if (sp) spillStopp(); ctx.vurder(stj => { stans(); ctx.ferdig(stj); }); }
    };
    const inn = e => { if (e.target.type === "range") { V.fart = String(e.target.value); q(".fart").textContent = V.fart + " %"; } }, endr = e => { if (e.target.type === "range") { ctx.lagre(); if (sp) { spillStopp(); spillStart(); } } };
    el.addEventListener("click", klikk); el.addEventListener("input", inn); el.addEventListener("change", endr);
    byttFane("med");
    return { stopp() { doed = true; stans(); ark.stopp(); el.removeEventListener("click", klikk); el.removeEventListener("input", inn); el.removeEventListener("change", endr); }, _test: { hendelse, st, T, F, get cur() { return cur; } } };
  }
  return { sang, spiller, lytter, skjerm, noteark, forbered, andrestemme, akkordToner, mikFeil };
})();
window.OVING = OVING;
