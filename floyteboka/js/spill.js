/* ============================================================
   Spillene: pust, rytme, gehør, notekort, spørsmål og fri lek

   SPILL.<type>(el, ov, ctx) → { stopp() }   (typene står øverst i bok.js)
   ctx er den samme som i ovelse.js. ferdig(stjerner, ekstra) kalles når det er klart.
   Alle kan fullføres uten mikrofon og uten fløyte.
   ============================================================ */
const SPILL = (() => {
  const { INK, TRE } = TEGN, S3 = `stroke="${INK}" stroke-width="3" stroke-linejoin="round"`;
  const frem = `<div class="frem" role="progressbar" aria-label="Hvor langt du er kommet"><i></i></div>`;
  const klarKnapp = `<button type="button" class="big gul" data-klar>${IKON.hake} Jeg klarte det!</button>`;
  const stjAv = (feil, ant) => feil === 0 ? 3 : feil <= Math.max(1, ant * .25) ? 3 - (feil > 1 || ant < 5 ? 1 : 0) : feil <= ant * .5 ? 2 : 1;
  const toneKnapp = (n, ek = "") => `<button type="button" class="${GREP.morkFarge(n) ? "mork" : ""}" style="--c:${GREP.farge(n)}" data-tone="${n}" aria-label="${GREP.fullt(n)}" ${ek}>${GREP.tekst(n)}${GREP.hoyde(n) ? `<span style="font-size:14px">${GREP.hoyde(n) > 1 ? "høyest" : "høy"}</span>` : ["C", "D"].includes(GREP.tekst(n)) ? `<span style="font-size:14px">lav</span>` : ""}</button>`;
  const prov = b => { b.classList.remove("nei"); void b.offsetWidth; b.classList.add("nei"); };

  /* ---------- Spørsmål med svar ---------- */
  function quiz(el, ov, ctx) {
    let i = 0, feil = 0, sc = null, tid = null, laast = false;
    function tegn() {
      if (sc) { sc.stopp(); sc = null; }
      const q = ov.q[i]; laast = false;
      el.innerHTML = `<div class="oving">${frem}<div class="kort">${q.sc ? `<div class="scene" style="max-width:380px;margin:0 auto 12px"></div>` : ""}<p class="sporsmal">${esc(q.s)}</p><div class="valg">${q.v.map((v, k) => `<button type="button" data-k="${k}">${esc(v)}</button>`).join("")}</div></div></div>`;
      el.querySelector(".frem i").style.width = i / ov.q.length * 100 + "%";
      if (q.sc) {
        sc = SCENE.vis(el.querySelector(".scene"), q.sc[0], q.sc[1], ctx.system);
        // Merket for rett eller feil ville røpet svaret, så det og bunnfargen skjules.
        if (q.sc[1].stille) { el.querySelectorAll(".scene .sv-inn").forEach(x => x.remove()); const r = el.querySelector(".scene rect"); if (r) r.setAttribute("fill", "#dff1ff"); }
      }
      ctx.si(q.s);
    }
    el.onclick = e => {
      const b = e.target.closest("[data-k]"); if (!b || laast) return; LYD.start(); ctx.aktiv();
      if (+b.dataset.k !== ov.q[i].r) { feil++; KLANG.feil(); prov(b); return; }
      laast = true; b.classList.add("ja"); KLANG.bra(); i++;
      tid = setTimeout(() => i < ov.q.length ? tegn() : ctx.ferdig(feil === 0 ? 3 : feil <= 1 ? 2 : 1), 800);
    };
    tegn();
    return { stopp() { clearTimeout(tid); if (sc) sc.stopp(); el.onclick = null; } };
  }

  /* ---------- Finn delene ---------- */
  function finn(el, ov, ctx) {
    const D = [["munn", "munnstykket", "Der blåser du!", [146, 6, 68, 70]], ["vindu", "vinduet", "Der blir lyden til!", [146, 78, 68, 44]], ["midt", "hullene", "Der skal fingrene ligge!", [146, 160, 68, 252]], ["fot", "foten", "Helt nederst!", [140, 420, 80, 126]], ["bak", "tommelhullet", "Det er bak på fløyta!", [6, 26, 116, 136]]];
    const l = bland(D); let i = 0, feil = 0, laast = false, tid = null;
    el.innerHTML = `<div class="oving">${frem}<p class="sporsmal" role="status"></p><div class="stor" style="max-width:420px;width:100%;margin:0 auto"></div></div>`;
    const f = TEGN.floyte(el.querySelector(".stor"), { system: ctx.system, hender: false, luft: false }); f.svg.querySelector(".fi0").remove();
    f.svg.insertAdjacentHTML("beforeend", D.map(d => `<rect data-d="${d[0]}" tabindex="0" role="button" aria-label="${d[1]}" x="${d[3][0]}" y="${d[3][1]}" width="${d[3][2]}" height="${d[3][3]}" rx="16" fill="#ffd23f" fill-opacity="0" style="cursor:pointer"/>`).join(""));
    const spor = () => { laast = false; el.querySelector(".sporsmal").textContent = `Trykk på ${l[i][1]}.`; el.querySelector(".frem i").style.width = i / l.length * 100 + "%"; f.svg.querySelectorAll("[data-d]").forEach(r => { r.setAttribute("fill", "#ffd23f"); r.setAttribute("fill-opacity", 0); }); ctx.si(`Trykk på ${l[i][1]}.`); };
    const svar = e => {
      if (e.type === "keydown" && e.key !== "Enter" && e.key !== " ") return;
      const r = e.target.closest("[data-d]"); if (!r || laast) return; e.preventDefault(); LYD.start(); ctx.aktiv();
      if (r.dataset.d !== l[i][0]) { feil++; KLANG.feil(); r.setAttribute("fill", "#ff4f3b"); r.setAttribute("fill-opacity", .4); setTimeout(() => r.setAttribute("fill-opacity", 0), 450); el.querySelector(".sporsmal").textContent = `Det er ${D.find(d => d[0] === r.dataset.d)[1]}. Finn ${l[i][1]}.`; return; }
      laast = true; r.setAttribute("fill", "#27c06a"); r.setAttribute("fill-opacity", .5); KLANG.bra(); el.querySelector(".sporsmal").textContent = "Ja! " + l[i][2]; i++;
      tid = setTimeout(() => i < l.length ? spor() : ctx.ferdig(feil === 0 ? 3 : feil <= 2 ? 2 : 1), 1150);
    };
    f.svg.addEventListener("click", svar); f.svg.addEventListener("keydown", svar); spor();
    return { stopp() { clearTimeout(tid); } };
  }

  /* ---------- Finn fingeren som lekker ---------- */
  function tett(el, ov, ctx) {
    let i = 0, feil = 0, laast = false, tid = null;
    el.innerHTML = `<div class="oving">${frem}<p class="sporsmal" role="status"></p><div class="stor" style="max-width:420px;width:100%;margin:0 auto"></div><button type="button" class="big alt" data-hoer>${IKON.hoyt} Hør pipet</button></div>`;
    const f = TEGN.floyte(el.querySelector(".stor"), { system: ctx.system }), sp = el.querySelector(".sporsmal");
    const pip = () => { KLANG.spill(ov.l[i][0], { styrke: .2, lengde: .5 }); LYD.spill(KLANG.klingende(ov.l[i][0]) + 19, { klang: "floyte", lengde: .5, styrke: .35 }); };
    f.svg.querySelectorAll(".fi").forEach(x => { x.style.cursor = "pointer"; x.setAttribute("tabindex", 0); x.setAttribute("role", "button"); x.setAttribute("aria-label", x.dataset.f === "0" ? "Tommelen" : "Finger " + x.dataset.f); });
    const spor = () => { laast = false; sp.textContent = "Det piper! Trykk på fingeren som ligger feil."; el.querySelector(".frem i").style.width = i / ov.l.length * 100 + "%"; f.sett(GREP.grep(ov.l[i][0], ctx.system), { farge: "#ff3b30", lekk: ov.l[i][1] }); };
    const svar = e => {
      if (e.type === "keydown" && e.key !== "Enter" && e.key !== " ") return;
      const g = e.target.closest(".fi"); if (!g || laast) return; LYD.start(); ctx.aktiv(); const k = +g.dataset.f, [n, vil] = ov.l[i];
      if (k !== vil) { feil++; pip(); sp.textContent = `${k ? "Finger " + k : "Tommelen"} er ikke problemet. Se etter lufta som slipper ut.`; return; }
      laast = true; f.sett(GREP.grep(n, ctx.system), { farge: GREP.farge(n), blink: [vil] }); KLANG.spill(n, { lengde: 1 }); sp.textContent = `Ja! Nå er hullet tett. Hør den fine tonen ${GREP.uttale(n)}.`; i++;
      tid = setTimeout(() => i < ov.l.length ? spor() : ctx.ferdig(feil <= 1 ? 3 : feil <= 4 ? 2 : 1), 1700);
    };
    f.svg.addEventListener("click", svar); f.svg.addEventListener("keydown", svar); el.querySelector("[data-hoer]").onclick = () => { LYD.start(); if (!laast) pip(); }; spor(); ctx.si("Det piper! Trykk på fingeren som ligger feil.");
    return { stopp() { clearTimeout(tid); } };
  }

  /* ---------- Hvilken fløyte har du? ---------- */
  function system(el, ov, ctx) {
    function tegn() {
      const s = ctx.system;
      el.innerHTML = `<div class="oving"><p class="sporsmal">Se på din egen fløyte. Hvilken ligner mest?</p><div class="scene" style="max-width:560px;margin:0 auto;width:100%"></div>
        <div class="valg">${[["barokk", "Barokk", "Hull 4 er minst. Ofte merket B."], ["tysk", "Tysk", "Hull 5 er minst. Ofte merket G."]].map(([k, t, u]) => `<button type="button" data-s="${k}" class="${s === k ? "ja" : ""}" aria-pressed="${s === k}">${t}<span style="font-size:15px;font-weight:700">${u}</span></button>`).join("")}</div>
        <p class="small" style="text-align:center">Er du usikker? Velg barokk. Hvis F høres sur ut i kapittel 5, bytter du til tysk. Valget står øverst på forsiden.</p><button type="button" class="big gul" data-ok>${IKON.hake} Det stemmer</button></div>`;
      sc = SCENE.vis(el.querySelector(".scene"), "system", {}, s);
    }
    let sc = null; tegn();
    el.onclick = e => { const b = e.target.closest("[data-s]"); if (b) { LYD.start(); KLANG.spill("G4", { lengde: .3 }); ctx.settSystem(b.dataset.s); ctx.system = b.dataset.s; tegn(); } if (e.target.closest("[data-ok]")) ctx.ferdig(3); };
    return { stopp() { if (sc) sc.stopp(); el.onclick = null; } };
  }

  /* ---------- Pustespillet: hold tonen, og seil til øya ---------- */
  function pust(el, ov, ctx) {
    const W = 800, sek = ov.sek; let t = 0, best = 0, mik = null, holder = false, sist = 0, bilde = 0, cent = 0, jevn = [], styrke = 0, forsok = 0, doed = false, ferdigT = 0, sisteLyd = 0, naaTid = performance.now(), sagt = "";
    const mal = ov.n ? `Hold tonen ${GREP.uttale(ov.n)} i ${sek} sekunder` : `Hold en rolig tone i ${sek} sekunder`;
    el.innerHTML = `<div class="oving"><p class="sporsmal">${mal}. Da seiler Pip helt til øya!</p><div class="bane"><svg viewBox="0 0 ${W} 330" font-family="'Baloo 2',system-ui,sans-serif">
      <circle cx="90" cy="62" r="34" fill="#ffd23f"/><g fill="#fff" opacity=".9"><path d="M250 74q8-26 36-20 16-24 40-6 30-4 30 26z"/><path d="M520 54q6-18 26-14 12-16 28-4 22-2 22 18z"/></g>
      <g transform="translate(640 0)"><path d="M0 254Q40 176 90 194 130 206 150 254Z" fill="#ffe2a0" ${S3}/><path d="M70 196q6-52-4-96" fill="none" stroke="#9a6236" stroke-width="11" stroke-linecap="round"/><path d="M66 102q-46-22-62 16 34-16 62-16zM66 102q46-26 64 12-36-14-64-12zM66 100q-22-42-54-28 38 2 54 28zM66 100q20-44 54-32-38 6-54 32z" fill="#3cc46b" ${S3}/><path d="M116 200v-52l34 13-34 13" fill="#ff4f3b" ${S3}/></g>
      <g class="baat"><path class="seil" d="M8-124Q70-92 62-34H8Z" fill="#fff" ${S3}/><path d="M4-132v104" stroke="#9a6236" stroke-width="7" stroke-linecap="round"/><g transform="translate(-54 -86) scale(.58)">${TEGN.FIG.pip()}</g><path d="M-72-32H76Q66 14 40 14H-38Q-64 14-72-32Z" fill="#ff6b3d" ${S3}/><path d="M-68-16H72" stroke="#fff" stroke-width="6"/></g>
      <path class="bl1" d="" fill="#2f8cff" opacity=".55"/>
${Array.from({ length: sek }, (_, i) => `<g class="ms" data-s="${i + 1}" transform="translate(${(110 + 540 * (i + 1) / sek).toFixed(0)} 300)"><circle r="14" fill="#fff" ${S3}/><text y="6" text-anchor="middle" font-size="16" font-weight="800" fill="${INK}">${i + 1}</text></g>`).join("")}<g class="vindpil"></g></svg></div>
      <div class="naa"><div><span class="toneb stort" style="--c:${ov.n ? GREP.farge(ov.n) : "#8fd3ff"}">${ov.n ? GREP.tekst(ov.n) : IKON.hoyt}</span></div><div><div class="meld" role="status">Slå på mikrofonen, eller hold knappen mens du blåser.</div><div class="maler"><i></i></div><div class="maltx"><span>for svakt</span><span>passe</span><span>for hardt</span></div></div></div>
      <div class="rad"><button type="button" class="big" data-mik style="flex:1 1 240px">${IKON.mik} Lytt til fløyta</button><button type="button" class="big alt holdk" style="flex:1 1 240px;touch-action:none;user-select:none;-webkit-user-select:none">${IKON.finger} Hold mens du blåser</button></div>
      <p class="small">${ov.n ? "Ta grepet " + GREP.uttale(ov.n) + ". " : ""}Pust inn med magen først. Blås mykt, som på varm suppe. Du trenger ikke mikrofon: hold knappen inne så lenge du blåser.</p>${klarKnapp}</div>`;
    const q = s => el.querySelector(s), baat = q(".baat"), vann = q(".bl1"), msg = (x, k = "") => { if (sagt === x) return; sagt = x; const m = q(".meld"); m.className = "meld " + k; m.textContent = x; };
    function slutt() {
      ferdigT = 1; let stj;
      if (jevn.length > 20) { const a = jevn.slice(Math.floor(jevn.length * .1)), s = a.reduce((x, y) => x + y, 0) / a.length, av = Math.sqrt(a.reduce((x, y) => x + (y - s) * (y - s), 0) / a.length); stj = av < 14 ? 3 : av < 28 ? 2 : 1; } else stj = forsok <= 2 ? 3 : forsok <= 4 ? 2 : 1;
      KLANG.fanfare(); msg(`Hurra! ${sek} sekunder!`, "ok"); setTimeout(() => { if (!doed) { stans(); ctx.ferdig(stj, { sek }); } }, 1300);
    }
    // Et lite hakk i tonen (under et kvart sekund) skal ikke ødelegge et langt pust.
    const lyder = () => holder || performance.now() - sisteLyd < 260;
    function rute(naa) {
      if (doed) return; const dt = Math.min(.1, (naa - naaTid) / 1000); naaTid = naa;
      if (!ferdigT) {
        if (lyder()) { if (t === 0) forsok++; t += dt; ctx.aktiv(); if (t > best) best = t; if (t >= sek) { t = sek; slutt(); } else if (t > .5) msg(cent > 26 ? "Litt mykere, så båten ikke vipper." : cent < -26 ? "Litt mer luft, så seilet fylles." : ["Fint! Hold den.", "Jevnt og rolig.", "Du er der snart!"][Math.min(2, Math.floor(t / sek * 3))], Math.abs(cent) > 26 ? "nei" : "ok"); }
        else if (t > 0) { if (t > .6 && sist) msg(`Du holdt i ${komma(t)} sekunder. Pust rolig, og prøv igjen.`); t = Math.max(0, t - dt * Math.max(2.4, t * 1.6)); }
      }
      sist = lyder(); if (!sist) { styrke *= .9; cent *= .9; }
      const r = rolig(), x = 110 + 540 * t / sek, uro = r ? 0 : Math.sin(naa / 420) * 5, vip = Math.max(-16, Math.min(16, cent * .32)) + (r ? 0 : Math.sin(naa / 600) * 2);
      baat.setAttribute("transform", `translate(${x.toFixed(1)} ${(244 + uro).toFixed(1)}) rotate(${vip.toFixed(1)})`);
      const fyll = sist ? 1 : .15; q(".seil").setAttribute("d", `M8-124Q${8 + 78 * fyll}-92 ${8 + 58 * (.6 + .4 * fyll)}-34H8Z`);
      const f = r ? 0 : naa / 30 % 80; vann.setAttribute("d", `M${-80 - f} 262${Array.from({ length: 13 }, () => "q20-14 40 0t40 0").join("")}V340H-80Z`);
      q(".vindpil").innerHTML = sist ? [0, 1, 2].map(k => `<path d="M${x - 190 + (r ? 0 : (naa / 6 + k * 34) % 60)} ${120 + k * 26}q14-9 28 0t28 0" fill="none" stroke="#fff" stroke-width="${3 + styrke * 7}" stroke-linecap="round" opacity=".85"/>`).join("") : "";
      el.querySelectorAll(".ms").forEach(m => m.querySelector("circle").setAttribute("fill", +m.dataset.s <= t + .01 ? "#ffd23f" : "#fff"));
      q(".maler i").style.left = Math.max(3, Math.min(97, 50 + cent * 1.15)) + "%";
      bilde = requestAnimationFrame(rute);
    }
    async function slaaPaa() {
      const b = q("[data-mik]"); if (mik) { mik.stopp(); mik = null; ctx.lytter(false); b.innerHTML = `${IKON.mik} Lytt til fløyta`; return; }
      b.disabled = true; msg("Vent litt, jeg slår på ørene …");
      try {
        const m = await OVING.lytter({ ved: e => { if (e.type !== "tone") return; const lik = !ov.n || (LYD.midi(e.n) - LYD.midi(ov.n)) % 12 === 0; if (!lik) { if (t < .2) msg(`Det ble ${GREP.fullt(e.n)}. ${GREP.feil(ov.n, e.n, ctx.system)}`, "nei"); return; } sisteLyd = performance.now(); cent = cent * .6 + e.cent * .4; styrke = Math.min(1, e.styrke); if (t > .3) jevn.push(e.cent); if (t < .1) jevn = []; } });
        if (doed) { m.stopp(); return; } mik = m; ctx.lytter(true); msg("Jeg lytter. Blås når du er klar!"); b.innerHTML = `${IKON.stopp} Slutt å lytte`;
      } catch (e) { msg(OVING.mikFeil(e), "nei"); }
      b.disabled = false;
    }
    const hk = q(".holdk"), ned = e => { e.preventDefault(); LYD.start(); holder = true; styrke = .5; hk.classList.add("gul"); try { hk.setPointerCapture(e.pointerId); } catch (x) {} }, opp = () => { holder = false; hk.classList.remove("gul"); };
    hk.addEventListener("pointerdown", ned); hk.addEventListener("pointerup", opp); hk.addEventListener("pointercancel", opp); hk.addEventListener("contextmenu", e => e.preventDefault()); hk.addEventListener("touchstart", e => e.preventDefault(), { passive: false });
    hk.addEventListener("keydown", e => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); holder = true; } }); hk.addEventListener("keyup", opp); hk.addEventListener("blur", opp);
    q("[data-mik]").onclick = () => { LYD.start(); slaaPaa(); }; q("[data-klar]").onclick = () => ctx.vurder(s => { stans(); ctx.ferdig(s); });
    function stans() { doed = true; cancelAnimationFrame(bilde); if (mik) { mik.stopp(); mik = null; ctx.lytter(false); } }
    bilde = requestAnimationFrame(rute); ctx.si(mal + ". Da seiler Pip helt til øya!");
    return { stopp: stans, _test: () => ({ t, forsok, jevn: jevn.length, best }) };
  }

  /* ---------- Rytmetoget ---------- */
  // Notene ruller mot en strek. Trykk, mellomrom eller «du» i fløyta når de er framme.
  function rytme(el, ov, ctx) {
    const W = 800, STREK = 150, PX = 118; let gaar = false, t0 = 0, sek = 60 / ov.bpm, bilde = 0, sp = null, mik = null, doed = false, ure = [], L = [], poeng = 0;
    const tot = ov.m.reduce((a, d) => a + Math.abs(d), 0);
    { let p = 0; ov.m.forEach(d => { if (d > 0) L.push({ p, d, s: 0 }); p += Math.abs(d); }); }
    const farger = ["#ff6fb5", "#9b5cff", "#2f8cff", "#3cc46b", "#ff9a1f", "#00b8a9"];
    const vogn = (n, i) => { const w = Math.max(38, n.d * PX - 14), hvit = n.d >= 2, prikk = n.d === 3 || n.d === 1.5; return `<g class="vg" data-i="${i}" transform="translate(${(n.p * PX).toFixed(1)} 0)"><rect x="-6" y="96" width="${w}" height="58" rx="14" fill="${farger[i % 6]}" ${S3}/><circle cx="14" cy="160" r="10" fill="${INK}"/><circle cx="${Math.max(30, w - 26)}" cy="160" r="10" fill="${INK}"/><g transform="translate(16 134)"><ellipse rx="11" ry="8.5" transform="rotate(-20)" fill="${hvit ? "#fff" : INK}" stroke="${INK}" stroke-width="3.6"/>${n.d < 4 ? `<path d="M10-3V-62" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>` : ""}${n.d < 1 ? `<path d="M10-62q4 14 14 18 6 6 0 18" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>` : ""}${prikk ? `<circle cx="22" cy="0" r="4" fill="${INK}"/>` : ""}</g><g class="mk"></g></g>`; };
    el.innerHTML = `<div class="oving"><p class="sporsmal" role="status">Trykk på banen når en vogn er ved streken.</p><div class="bane" style="cursor:pointer" tabindex="0" role="button" aria-label="Trykk i takt her"><svg viewBox="0 0 ${W} 250" font-family="'Baloo 2',system-ui,sans-serif"><path d="M0 172H${W}" stroke="#9a6236" stroke-width="9"/><g class="sviller">${Array.from({ length: 16 }, (_, i) => `<path d="M${i * 59} 178v16" stroke="#9a6236" stroke-width="12" stroke-linecap="round"/>`).join("")}</g><g class="tog"><g class="taktstrek"></g>${L.map(vogn).join("")}</g><path d="M${STREK} 26V214" stroke="#ff4f3b" stroke-width="7" stroke-linecap="round"/><g transform="translate(${STREK - 46} 6)"><g class="hopper"><g transform="scale(.6)" transform-origin="50 50">${TEGN.FIG.pip()}</g></g></g><text class="tl" x="${W / 2}" y="140" text-anchor="middle" font-size="110" font-weight="800" fill="#ff6b3d" stroke="#fff" stroke-width="10" paint-order="stroke"></text></svg></div>
      <div class="rad"><button type="button" class="big" data-start style="flex:1 1 200px">${IKON.spill} Kjør toget</button><button type="button" class="big alt" data-hoer style="flex:1 1 200px">${IKON.hoyt} Hør rytmen</button></div>
      <div class="rad"><button type="button" class="pill" data-mik aria-pressed="false">${IKON.mik} Lytt til fløyta</button><label class="glid"><span>Fart</span><input type="range" min="50" max="130" step="5" value="100" aria-label="Fart i prosent"><b style="min-width:3.6em;text-align:right">100 %</b></label></div>
      <p class="small">Si «du» for hver vogn. Med mikrofonen på kan du blåse tonen ${GREP.uttale("B4")} i stedet for å trykke.</p>${klarKnapp}</div>`;
    const q = s => el.querySelector(s), tog = q(".tog"), sp_ = q(".sporsmal"), start0 = -2.2;
    { let u = ""; for (let p = 0; p <= tot + .01; p += ov.takt) u += `<path d="M${p * PX - 26} 60V172" stroke="#1d1a2f" stroke-width="3" opacity=".35"/>`; q(".taktstrek").innerHTML = u; }
    const plass = p => tog.setAttribute("transform", `translate(${(STREK - 16 - p * PX).toFixed(1)} 0)`); plass(start0);
    const merk = (n, i, k) => { n.s = k; const g = q(`.vg[data-i="${i}"]`); g.querySelector(".mk").innerHTML = k === 3 ? `<g transform="translate(-2 24)">${TEGN.stjerne(true, 40)}</g>` : k === 2 ? `<circle cx="18" cy="46" r="13" fill="#7fe0a0" ${S3}/><path d="M12 46l5 5 8-9" fill="none" stroke="${INK}" stroke-width="3.500"/>` : `<circle cx="18" cy="46" r="11" fill="#ffb09c" ${S3}/>`; g.style.opacity = k === 1 ? .5 : 1; };
    function rute() {
      if (!gaar) return; const p = (LYD.naa() - t0) / sek; plass(p);
      L.forEach((n, i) => { if (!n.s && p - n.p > .32 / sek + .02) merk(n, i, 1); });
      const h = q(".hopper"); if (h && !rolig()) h.setAttribute("transform", `translate(0 ${(-Math.abs(Math.sin(Math.max(0, p) * Math.PI)) * 9).toFixed(1)})`);
      ctx.aktiv(); if (p > tot + .4) return slutt(); bilde = requestAnimationFrame(rute);
    }
    function treff(sen = 0) {
      if (!gaar) return; const t = LYD.naa() - t0 - sen; let b = null;
      L.forEach((n, i) => { if (n.s) return; const a = Math.abs(n.p * sek - t); if (a < .3 && (!b || a < b.a)) b = { n, i, a, t: t - n.p * sek }; });
      if (!mik) KLANG.spill("B4", { lengde: b ? Math.min(.9, b.n.d * sek * .8) : .15, styrke: .5 });
      if (!b) { sp_.textContent = "Vent til vogna er ved streken."; return; }
      merk(b.n, b.i, b.a < .13 ? 3 : 2); sp_.textContent = b.a < .13 ? trekk(["Midt i blinken!", "Akkurat!", "Så presis!"]) : b.t < 0 ? "Litt tidlig, men bra." : "Litt sent, men bra.";
    }
    function kjor(hor) {
      stopp(); if (!LYD.start()) return; LYD.tiStille(); L.forEach((n, i) => { n.s = 0; const g = q(`.vg[data-i="${i}"]`); g.querySelector(".mk").innerHTML = ""; g.style.opacity = 1; });
      sek = 60 / ov.bpm / (+q("input").value / 100); const inn = ov.takt * sek; t0 = LYD.naa() + .25 + inn;
      for (let i = 0; i < ov.takt; i++) { LYD.klikk(i === 0, .25 + i * sek); ure.push(setTimeout(() => q(".tl").textContent = i + 1, (.25 + i * sek) * 1000)); }
      ure.push(setTimeout(() => q(".tl").textContent = "", (.25 + inn) * 1000));
      // Med mikrofonen på er det stille, ellers ville den hørt siden og ikke fløyta.
      if (!mik) for (let p = 0; p < tot; p++) LYD.klikk(p % ov.takt === 0, .25 + inn + p * sek);
      if (hor) L.forEach((n, i) => { KLANG.spill("B4", { naar: .25 + inn + n.p * sek, lengde: n.d * sek * .85, styrke: .5 }); ure.push(setTimeout(() => gaar && merk(n, i, 3), (.25 + inn + n.p * sek) * 1000)); });
      gaar = hor ? "hor" : true; q("[data-start]").innerHTML = `${IKON.stopp} Stopp`; sp_.textContent = hor ? "Hør og se." : "Gjør deg klar …"; plass(start0); bilde = requestAnimationFrame(rute);
    }
    function stopp() { gaar = false; cancelAnimationFrame(bilde); ure.forEach(clearTimeout); ure = []; LYD.stopp(); const t = q(".tl"); if (t) { t.textContent = ""; q("[data-start]").innerHTML = `${IKON.spill} Kjør toget`; } }
    function slutt() {
      const hor = gaar === "hor"; stopp(); if (hor) { sp_.textContent = "Nå er det din tur. Trykk på «Kjør toget»."; L.forEach((n, i) => { const g = q(`.vg[data-i="${i}"]`); g.querySelector(".mk").innerHTML = ""; }); plass(start0); return; }
      poeng = L.filter(n => n.s > 1).length / L.length; const p = Math.round(poeng * 100);
      if (poeng >= .5) { ctx.ferdig(poeng >= .9 ? 3 : poeng >= .7 ? 2 : 1, { prosent: p }); stans(); } else { KLANG.feil(); sp_.textContent = `Du traff ${L.filter(n => n.s > 1).length} av ${L.length} vogner. Prøv litt saktere!`; q("input").value = Math.max(50, +q("input").value - 15); q("input").nextElementSibling.textContent = q("input").value + " %"; plass(start0); }
    }
    const trykk = e => { if (gaar !== true) { return; } if (e.cancelable) e.preventDefault(); if (!mik) treff(); };
    const tast = e => { if (e.key === " " && !e.repeat && !/BUTTON|INPUT/.test(e.target.tagName)) { e.preventDefault(); trykk(e); } };
    q(".bane").addEventListener("pointerdown", trykk); q(".bane").addEventListener("touchstart", e => e.preventDefault(), { passive: false }); addEventListener("keydown", tast);
    q("[data-start]").onclick = () => gaar ? (stopp(), plass(start0), sp_.textContent = "Trykk på banen når en vogn er ved streken.") : kjor(false); q("[data-hoer]").onclick = () => { if (mik) slaaMik(); kjor(true); };
    q("input").oninput = e => { e.target.nextElementSibling.textContent = e.target.value + " %"; };
    async function slaaMik() {
      const b = q("[data-mik]"); if (mik) { mik.stopp(); mik = null; ctx.lytter(false); b.setAttribute("aria-pressed", false); return; }
      stopp(); LYD.start(); let sistT = 0;
      // Mikrofonen og tonegjenkjenningen er litt etter det som faktisk skjer (ca. 0,12 s). Det trekkes fra.
      try { const m = await OVING.lytter({ ved: e => { if (e.type !== "tone" || !e.ny || performance.now() - sistT < 110) return; sistT = performance.now(); treff(.12); } }); if (doed) return m.stopp(); mik = m; ctx.lytter(true); b.setAttribute("aria-pressed", true); sp_.textContent = "Jeg lytter. Si «du» i fløyta for hver vogn."; } catch (e) { sp_.textContent = OVING.mikFeil(e); }
    }
    q("[data-mik]").onclick = slaaMik; q("[data-klar]").onclick = () => { stopp(); ctx.vurder(s => { stans(); ctx.ferdig(s); }); };
    function stans() { doed = true; stopp(); removeEventListener("keydown", tast); if (mik) { mik.stopp(); mik = null; ctx.lytter(false); } }
    return { stopp: stans, _test: { L, get t0() { return t0; }, get sek() { return sek; } } };
  }

  /* ---------- Hermegåsa: hør tonene og spill dem ---------- */
  function gehor(el, ov, ctx) {
    const l = [...ov.toner].sort((a, b) => LYD.midi(a) - LYD.midi(b)); let r = 0, rett = 0, feil = 0, denne = 0, fasit = [], i = 0, spiller = false, mik = null, ure = [], doed = false, vent = null, hol = 0, avslort = false;
    el.innerHTML = `<div class="oving">${frem}<div class="kort"><div class="hs" style="max-width:300px;margin:0 auto 4px">${TEGN.figur("pip")}</div><p class="sporsmal" role="status"></p><div class="rad midt rekke" style="margin-bottom:6px"></div></div><div class="valg fb" style="grid-template-columns:repeat(${Math.min(l.length, l.length > 5 ? 4 : 5)},minmax(0,1fr))">${l.map(n => toneKnapp(n)).join("")}</div>
      <div class="rad"><button type="button" class="big" data-hoer style="flex:1 1 200px">${IKON.hoyt} Hør igjen</button><button type="button" class="big alt" data-mik style="flex:1 1 200px">${IKON.mik} Svar med fløyta</button></div>${klarKnapp}</div>`;
    const q = s => el.querySelector(s), si = t => q(".sporsmal").textContent = t; q(".hs svg").style.cssText = "width:110px;display:block;margin:0 auto";
    function visRekke(lys = -1) { q(".rekke").innerHTML = fasit.map((n, k) => { const synlig = k < i || k === 0 || avslort; return `<span class="toneb ${synlig && GREP.morkFarge(n) ? "mork" : ""}" style="width:58px;height:58px;font-size:25px;${synlig ? `--c:${GREP.farge(n)}` : "--c:var(--off);color:var(--ink)"};${k < i ? "outline:4px solid var(--ok)" : ""};${lys === k ? "transform:scale(1.22)" : ""}">${synlig ? GREP.tekst(n) : "?"}</span>`; }).join(""); }
    function ny() {
      denne = 0; i = 0; avslort = false; let s = Math.floor(Math.random() * l.length); fasit = [l[s]];
      while (fasit.length < ov.lengde) { const steg = trekk([-2, -1, -1, 1, 1, 2, 0]); const n = Math.max(0, Math.min(l.length - 1, s + steg)); if (n === s && fasit.length === 1) continue; s = n; fasit.push(l[s]); }
      q(".frem i").style.width = r / ov.runder * 100 + "%"; visRekke();
    }
    function spill() {
      if (spiller) return; LYD.start(); spiller = true; ure.forEach(clearTimeout); ure = []; si("Hør godt etter …"); const tid = .62; if (mik) mik.pause(fasit.length * tid * 1000 + 350);
      fasit.forEach((n, k) => { KLANG.spill(n, { naar: .1 + k * tid, lengde: .52 }); ure.push(setTimeout(() => visRekke(k), (.1 + k * tid) * 1000)); });
      ure.push(setTimeout(() => { spiller = false; visRekke(); si(i ? "Hva kommer nå?" : `Din tur! Den første er ${GREP.uttale(fasit[0])}.`); }, (.1 + fasit.length * tid) * 1000));
    }
    function svar(n, knapp) {
      if (spiller || vent || doed) return; ctx.aktiv();
      const samme = mik && !knapp ? (LYD.midi(n) - LYD.midi(fasit[i])) % 12 === 0 : n === fasit[i];
      if (!samme) { feil++; denne++; if (knapp) prov(knapp); setTimeout(() => knapp && knapp.classList.remove("nei"), 350); const opp = LYD.midi(fasit[i]) > LYD.midi(n); if (denne >= 2) avslort = true; visRekke(); si(avslort ? `Det var ${GREP.uttale(n)}. Nå viser jeg tonene.` : `Det var ${GREP.uttale(n)}. Tonen er ${opp ? "lysere" : "mørkere"}.`); return; }
      i++; visRekke(); if (i < fasit.length) { si("Ja! Hva kommer nå?"); return; }
      rett++; r++; si(trekk(["Helt riktig!", "For noen ører!", "Du hermer som en papegøye!"])); vent = setTimeout(() => { vent = null; if (r >= ov.runder) { stans(); ctx.ferdig(feil <= 1 ? 3 : feil <= ov.runder ? 2 : 1, { rett }); } else { ny(); spill(); } }, 1200);
    }
    el.querySelector(".valg").addEventListener("pointerdown", e => { const b = e.target.closest("[data-tone]"); if (!b || spiller || vent) return; LYD.start(); KLANG.spill(b.dataset.tone, { lengde: .5 }); svar(b.dataset.tone, b); });
    el.querySelector(".valg").addEventListener("keydown", e => { const b = e.target.closest("[data-tone]"); if (b && (e.key === " " || e.key === "Enter")) { e.preventDefault(); LYD.start(); KLANG.spill(b.dataset.tone, { lengde: .5 }); svar(b.dataset.tone, b); } });
    q("[data-hoer]").onclick = spill; q("[data-klar]").onclick = () => ctx.vurder(s => { stans(); ctx.ferdig(s); });
    q("[data-mik]").onclick = async () => {
      LYD.start(); const b = q("[data-mik]"); if (mik) { mik.stopp(); mik = null; ctx.lytter(false); b.innerHTML = `${IKON.mik} Svar med fløyta`; return; } let sistN = null, brukt = false;
      try { const m = await OVING.lytter({ ved: e => { if (e.type === "stille") { sistN = null; hol = 0; brukt = false; return; } if (e.type !== "tone") return; if (e.n !== sistN || e.ny) { sistN = e.n; hol = 0; brukt = false; } hol += e.dt; if (hol > 220 && !brukt) { brukt = true; svar(e.n, null); } } }); if (doed) return m.stopp(); mik = m; ctx.lytter(true); b.innerHTML = `${IKON.stopp} Slutt å lytte`; si(`Jeg lytter. Den første er ${GREP.uttale(fasit[0])}.`); } catch (e) { si(OVING.mikFeil(e)); }
    };
    function stans() { doed = true; ure.forEach(clearTimeout); clearTimeout(vent); if (mik) { mik.stopp(); mik = null; ctx.lytter(false); } }
    ny(); si("Trykk på «Hør tonene», så begynner vi."); q("[data-hoer]").innerHTML = `${IKON.hoyt} Hør tonene`;
    return { stopp: stans, _test: { get fasit() { return fasit; }, get i() { return i; } } };
  }

  /* ---------- Notekort ---------- */
  function kort(el, ov, ctx) {
    const l = ov.toner, typer = ov.slag === "navn" ? ["note-navn"] : ov.slag === "grep" ? ["note-grep", "grep-navn"] : ["note-navn", "grep-navn", "note-grep", "navn-note"]; let r = 0, feil = 0, laast = false, tid = null, forr = null, ark = [];
    function tegn() {
      ark.forEach(a => a.stopp()); ark = []; laast = false; let n; do n = trekk(l); while (n === forr && l.length > 1); forr = n; const t = typer[r % typer.length], [fra, til] = t.split("-");
      // Samme navn i to oktaver gir to riktige svar når navnet er spørsmålet, så da står «lav» og «høy» i teksten.
      const naer = bland(l.filter(x => x !== n && !(til === "navn" && GREP.tekst(x) === GREP.tekst(n) && GREP.hoyde(x) === GREP.hoyde(n)))).sort((a, b) => Math.abs(LYD.midi(a) - LYD.midi(n)) - Math.abs(LYD.midi(b) - LYD.midi(n))), ant = Math.min(3, l.length - 1), valg = bland([n, ...bland(naer.slice(0, 4)).slice(0, ant)]);
      const Q = { note: til === "grep" ? "Hvilket grep er dette?" : "Hva heter denne noten?", grep: "Hvilken tone gir dette grepet?", navn: `Hvor bor ${GREP.fullt(n)}?` }[fra];
      const nb = (x, b) => `<div class="nk" data-n="${x}" style="width:${b}px;max-width:100%"></div>`, fr = { note: nb(n, 230), grep: TEGN.mini(GREP.grep(n, ctx.system), { h: 190, farge: "#ff6b3d" }), navn: `<span class="toneb ${GREP.morkFarge(n) ? "mork" : ""}" style="--c:${GREP.farge(n)}">${GREP.tekst(n)}<small>${GREP.hoyde(n) ? GREP.hoyde(n) > 1 ? "høyest" : "høy" : ["C", "D"].includes(GREP.tekst(n)) ? "lav" : ""}</small></span>` }[fra];
      el.innerHTML = `<div class="oving">${frem}<div class="kort" style="display:grid;justify-items:center;--papir:var(--card)"><p class="sporsmal">${Q}</p><div style="min-height:150px;display:grid;place-items:center">${fr}</div></div><div class="valg ${til === "navn" ? "fb" : ""}" style="grid-template-columns:repeat(${til === "note" ? 2 : valg.length},minmax(0,1fr))">${valg.map(x => til === "navn" ? toneKnapp(x) : `<button type="button" data-tone="${x}" aria-label="Svar">${til === "grep" ? TEGN.mini(GREP.grep(x, ctx.system), { h: 104, farge: "var(--teal)" }) : nb(x, 130)}</button>`).join("")}</div><p class="small hjelp" role="status" style="text-align:center;font-size:17px;min-height:1.5em"></p></div>`;
      el.querySelectorAll(".nk").forEach(b => { ark.push(NOTER.vis(b, { noter: b.dataset.n + ":4", takt: "4/4" }, { bredde: 260 })); SCENE.beskjaer(b, +b.style.width.replace("px", "") > 200 ? 150 : 96, false); });
      el.querySelector(".frem i").style.width = r / ov.runder * 100 + "%";
      el.querySelector(".valg").onclick = e => {
        const b = e.target.closest("[data-tone]"); if (!b || laast) return; LYD.start(); ctx.aktiv();
        if (b.dataset.tone !== n) { feil++; KLANG.feil(); prov(b); el.querySelector(".hjelp").textContent = `Det er ${GREP.fullt(b.dataset.tone)}. ${LYD.midi(n) > LYD.midi(b.dataset.tone) ? "Tonen vi leter etter, er høyere." : "Tonen vi leter etter, er lavere."}`; return; }
        laast = true; b.classList.add("ja"); KLANG.spill(n, { lengde: .7 }); el.querySelector(".hjelp").textContent = `Ja, ${GREP.fullt(n)}! ${GREP.grepTekst(GREP.grep(n, ctx.system))}`; r++;
        tid = setTimeout(() => r < ov.runder ? tegn() : ctx.ferdig(feil <= 1 ? 3 : feil <= ov.runder * .4 ? 2 : 1, { rett: ov.runder - feil }), 1100);
      };
    }
    tegn(); ctx.si(el.querySelector(".sporsmal").textContent);
    return { stopp() { clearTimeout(tid); ark.forEach(a => a.stopp()); }, _test: { get n() { return forr; } } };
  }

  /* ---------- Finn på selv ---------- */
  function impro(el, ov, ctx) {
    const sek = 60 / 88; let gaar = false, tid = null, opptak = [], tOpp = 0, mik = null, ant = 0, sist = null, doed = false, ure = [];
    const pl = ov.toner.map((_, i) => [80 + i * (640 / (ov.toner.length - 1)), i % 2 ? 150 : 215]);
    el.innerHTML = `<div class="oving"><p class="sporsmal" role="status">Trykk på bladene, eller spill på fløyta. Alt passer!</p><div class="bane"><svg viewBox="0 0 800 300" font-family="'Baloo 2',system-ui,sans-serif"><path d="M0 190Q200 172 400 190T800 186V300H0Z" fill="#2f8cff" opacity=".35"/>${ov.toner.map((n, i) => `<g class="blad" data-tone="${n}" tabindex="0" role="button" aria-label="${GREP.fullt(n)}" style="cursor:pointer"><rect x="${pl[i][0] - 70}" y="${pl[i][1] - 80}" width="140" height="150" fill="#fff" fill-opacity="0"/><ellipse cx="${pl[i][0]}" cy="${pl[i][1] + 26}" rx="62" ry="32" fill="${GREP.farge(n)}" ${S3}/><text x="${pl[i][0]}" y="${pl[i][1] + 40}" text-anchor="middle" font-size="38" font-weight="800" fill="${INK}">${GREP.tekst(n)}</text></g>`).join("")}<g class="pp" style="transition:transform .22s cubic-bezier(.3,1.5,.5,1);pointer-events:none" transform="translate(0 0)"><g transform="translate(-34 -62) scale(.68)">${TEGN.FIG.pip()}</g></g><g class="spor"></g></svg></div>
      <div class="rad"><button type="button" class="big" data-band style="flex:1 1 200px">${IKON.spill} Start orkesteret</button><button type="button" class="big alt" data-mik style="flex:1 1 200px">${IKON.mik} Spill på fløyta</button></div>
      <div class="rad"><button type="button" class="big alt" data-hor disabled style="flex:1 1 200px">${IKON.hoyt} Hør det du laget</button><button type="button" class="big gul" data-ferdig disabled style="flex:1 1 200px">${IKON.hake} Ferdig</button></div><p class="small">Ideer: Spill to toner mange ganger. Gå opp en trapp og ned igjen. Lag et spørsmål som slutter høyt, og et svar som slutter på G.</p></div>`;
    const q = s => el.querySelector(s), pp = q(".pp"); const flytt = i => { pp.style.transform = `translate(${pl[i][0]}px,${pl[i][1]}px)`; }; flytt(0);
    function tone(n, lyd) {
      const i = ov.toner.indexOf(n); if (i < 0) return; flytt(i); if (lyd) KLANG.spill(n, { lengde: .55, styrke: .55 }); ctx.aktiv();
      const naa = performance.now(); if (!opptak.length) tOpp = naa; if (naa - tOpp < 90000) opptak.push([n, (naa - tOpp) / 1000]); ant++; if (ant >= 6) q("[data-hor]").disabled = false; if (ant >= 12) q("[data-ferdig]").disabled = false; else q(".sporsmal").textContent = `Fint! Spill ${12 - ant} toner til, så er sangen din klar.`; if (ant === 12) q(".sporsmal").textContent = "Du har laget din egen sang! Spill videre så lenge du vil.";
      const s = q(".spor"), k = document.createElementNS("http://www.w3.org/2000/svg", "circle"); k.setAttribute("cx", 40 + (ant - 1) % 24 * 31); k.setAttribute("cy", 66 - i * 11); k.setAttribute("r", 8); k.setAttribute("fill", GREP.farge(n)); k.setAttribute("stroke", INK); k.setAttribute("stroke-width", 2.5); if ((ant - 1) % 24 === 0) s.innerHTML = ""; s.appendChild(k);
    }
    // Orkesteret: bass på ett, korte akkorder på to, tre og fire.
    function band() {
      if (gaar) { gaar = false; clearTimeout(tid); LYD.stopp(); q("[data-band]").innerHTML = `${IKON.spill} Start orkesteret`; return; } if (!LYD.start()) return; if (mik) { mik.stopp(); mik = null; ctx.lytter(false); q("[data-mik]").innerHTML = `${IKON.mik} Spill på fløyta`; }
      LYD.tiStille(); gaar = true; let t = LYD.naa() + .15, k = 0; q("[data-band]").innerHTML = `${IKON.stopp} Stopp orkesteret`;
      (function runde() { if (!gaar) return; while (t < LYD.naa() + .25) { const a = OVING.akkordToner(ov.akk[Math.floor(k / 4) % ov.akk.length]), om = Math.max(0, t - LYD.naa()); if (k % 4 === 0) LYD.spill(43 + (a[0] + 5) % 12, { klang: "piano", naar: om, lengde: sek * 2, styrke: .42 }); else a.slice(0, 3).forEach(x => LYD.spill(60 + (x + 5) % 12 - 5, { klang: "piano", naar: om, lengde: sek * .5, styrke: .14 })); t += sek; k++; } tid = setTimeout(runde, 60); })();
    }
    const tr = e => { const b = e.target.closest("[data-tone]"); if (!b) return; if (e.type === "keydown" && e.key !== " " && e.key !== "Enter") return; e.preventDefault(); LYD.start(); tone(b.dataset.tone, true); };
    q(".bane").addEventListener("pointerdown", tr); q(".bane").addEventListener("keydown", tr); q(".bane").addEventListener("touchstart", e => e.preventDefault(), { passive: false }); q("[data-band]").onclick = band;
    q("[data-hor]").onclick = () => { LYD.start(); if (mik) { mik.stopp(); mik = null; ctx.lytter(false); q("[data-mik]").innerHTML = `${IKON.mik} Spill på fløyta`; } ure.forEach(clearTimeout); ure = opptak.map(([n, t]) => setTimeout(() => { flytt(ov.toner.indexOf(n)); KLANG.spill(n, { lengde: .5 }); }, t * 1000)); };
    q("[data-mik]").onclick = async () => { LYD.start(); const b = q("[data-mik]"); if (mik) { mik.stopp(); mik = null; ctx.lytter(false); b.innerHTML = `${IKON.mik} Spill på fløyta`; return; } if (gaar) band(); try { const m = await OVING.lytter({ ved: e => { if (e.type === "stille") sist = null; if (e.type !== "tone") return; const t = ov.toner.find(x => (LYD.midi(x) - LYD.midi(e.n)) % 12 === 0); if (t && (t !== sist || e.ny)) { sist = t; tone(t, false); } } }); if (doed) return m.stopp(); mik = m; ctx.lytter(true); b.innerHTML = `${IKON.stopp} Slutt å lytte`; q(".sporsmal").textContent = "Jeg lytter. Spill det du vil med disse fem tonene!"; } catch (e) { q(".sporsmal").textContent = OVING.mikFeil(e); } };
    q("[data-ferdig]").onclick = () => { stans(); ctx.ferdig(3); };
    function stans() { doed = true; gaar = false; clearTimeout(tid); ure.forEach(clearTimeout); LYD.stopp(); if (mik) { mik.stopp(); mik = null; ctx.lytter(false); } }
    return { stopp: stans };
  }
  return { quiz, finn, tett, system, pust, rytme, gehor, kort, impro, toneKnapp };
})();
window.SPILL = SPILL;
