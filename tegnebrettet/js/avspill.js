// Viser hvordan tegningen ble til, strek for strek. Loggen spilles av i en egen, mindre motor.
const AVSPILL = (() => {
  let d = null;
  // Kjører loggen litt om gangen. Gir tilbake hvor mye som er tegnet, så farten blir jevn.
  function* kjor(m, logg) {
    for (const op of logg) {
      const l = op.lag && m.finn(op.lag); if (l) m.aktiv = m.lag.indexOf(l);
      if (op.t === "strek") {
        const s = m.begynn({ pensel: op.pensel, farge: op.farge, str: op.str, dekk: op.dekk, stab: op.stab, sym: op.sym, fro: op.fro, trykk: op.trykk, myk: op.myk, stempel: op.stempel, inne: op.inne });
        const p = op.p; let n = 0;
        for (let i = 0; i < p.length; i += 5) { s.legg(p[i] / 8, p[i + 1] / 8, p[i + 2] / 1000, p[i + 3] / 1000, p[i + 4]); if (++n % 3 === 0) { s.vis(); yield 3; } }
        s.vis(); m.avslutt(); yield 6;
      } else if (op.t === "fyll") {
        const k = m.skala, M = PAKK.maskeUt(op.m, op.b * op.h), x = Math.floor(op.x * k), y = Math.floor(op.y * k), b = Math.min(m.pb - x, Math.ceil(op.b * k)), h = Math.min(m.ph - y, Math.ceil(op.h * k)), u = new Uint8Array(Math.max(1, b * h));
        for (let r = 0; r < h; r++) for (let c = 0; c < b; c++) { const X = Math.floor((c + x + .5) / k) - op.x, Y = Math.floor((r + y + .5) / k) - op.y; if (X >= 0 && Y >= 0 && X < op.b && Y < op.h && M[Y * op.b + X]) u[r * b + c] = 1; }
        if (u.includes(1)) m.fyllMaske({ x, y, b, h, maske: u, kant: op.kant }, op.farge, op.dekk, op.lag);
        yield 25;
      } else if (op.t === "form") { for (let i = 1; i <= 8; i++) { const u = i / 8; m.tegnForm(Object.assign({}, op, { x1: op.x0 + (op.x1 - op.x0) * u, y1: op.y0 + (op.y1 - op.y0) * u })); yield 3; } m.fest(Object.assign({}, op)); yield 6; }
      else if (op.t === "tekst") { m.tegnTekst(op); m.fest(Object.assign({}, op)); yield 25; }
      else if (op.t === "nytt") { const l = m.nyttLag(op.navn, op.id); m.lag.splice(op.plass, 0, l); m.aktiv = op.plass; yield 1; }
      else if (op.t === "bort") { const i = m.lag.findIndex(l => l.id === op.id); if (i >= 0 && m.lag.length > 1) m.fjernLag(i); yield 4; }
      else if (op.t === "flytt") { if (m.lag[op.fra] && m.lag[op.til]) m.flyttLag(op.fra, op.til); yield 4; }
      else if (op.t === "slaa") { const i = m.lag.findIndex(l => l.id === op.id); if (i > 0) m.slaaSammen(i); yield 2; }
      else if (op.t === "sett") { const l = m.finn(op.id); if (l) l[op.felt] = op.v; yield 2; }
      else if (op.t === "tom") { const l = m.finn(op.id); if (l) { l.cx.setTransform(1, 0, 0, 1, 0, 0); l.cx.clearRect(0, 0, m.pb, m.ph); } yield 12; }
      else if (op.t === "papir") { m.papir = op.p; yield 8; }
    }
  }
  const mengde = logg => logg.reduce((s, o) => s + (o.t === "strek" ? o.p.length / 5 + 6 : 25), 0);
  async function lagMotor(T, maks) {
    const src = T.motor, m = new Motor({ b: src.b, h: src.h, skala: Math.min(1, maks / Math.max(src.b, src.h)), angre: false, maksLag: 99 });
    m.papir = T.meta.papir0 || { slag: "hvit", farge: "#ffffff" }; m.lag.push(m.nyttLag("Lag 1", "l1")); m.strektegning = src.strektegning;
    const st = new Map(); for (const o of src.logg) if (o.t === "strek" && o.stempel) st.set(o.stempel + o.farge, o);
    for (const o of st.values()) await STEMPLER.gjorKlar(o.stempel, o.farge);
    return m;
  }

  async function vis() {
    const T = TEGN.T; if (!T) return;
    if (!T.motor.logg.length) { brod("Tegn litt først!", "blyant"); return; }
    const m = await lagMotor(T, erTelefon() ? 800 : 1180), alt = mengde(T.motor.logg), slutt = T.motor.bilde(Math.max(m.pb, m.ph));
    let gen = null, gjort = 0, rest = 0, gaar = true, fart = 1, sist = 0, ferdig = false, rf = 0, opptak = false;
    d = dialog("Slik ble den til", `<canvas class="avsp" width="${m.pb}" height="${m.ph}"></canvas><div class="framdrift"><i></i></div>
      <div class="rad spillrad"><button type="button" class="rund" id="av-spill" aria-label="Spill eller stopp">${IKONER.svg("pause")}</button><button type="button" class="rund" id="av-igjen" aria-label="Fra starten">${IKONER.svg("igjen")}</button>
      <div class="seg" role="group" aria-label="Fart">${[[.5, "Sakte"], [1, "Vanlig"], [3, "Fort"]].map(([v, t]) => `<button type="button" data-fart="${v}" aria-pressed="${v === 1}">${t}</button>`).join("")}</div>
      ${EKSPORT.videoSlag() ? `<button type="button" class="knapp alt" id="av-lagre">${IKONER.svg("film")}<span>Lagre film</span></button>` : ""}</div>`, { kl: "bred", lukket: () => { cancelAnimationFrame(rf); d = null; m.slipp(); slutt.width = 0; } });
    const c = d.querySelector("canvas"), cx = c.getContext("2d"), fr = d.querySelector(".framdrift i"), kn = d.querySelector("#av-spill");
    // En liten tegning skal ikke være over på et blunk, og en stor skal ikke vare evig
    const varighet = klem(alt / 160, 5, 26);
    const start = () => { m.avbryt(); m.lag.forEach(l => { l.c.width = 0; }); m.lag = [m.nyttLag("Lag 1", "l1")]; m.aktiv = 0; m.papir = T.meta.papir0 || { slag: "hvit", farge: "#ffffff" }; m.logg = []; m.tomStrek(true); gen = kjor(m, T.motor.logg); gjort = 0; rest = 0; ferdig = false; };
    const ikon = () => { kn.innerHTML = IKONER.svg(gaar && !ferdig ? "pause" : "spill"); };
    const maal = () => { if (ferdig) { cx.setTransform(1, 0, 0, 1, 0, 0); cx.globalAlpha = 1; cx.drawImage(slutt, 0, 0, c.width, c.height); } else m.samle(cx, { medStrek: true }); fr.style.width = Math.min(100, gjort / alt * 100) + "%"; };
    function steg(naa) {
      if (!d) return; rf = requestAnimationFrame(steg);
      const dt = Math.min(60, naa - sist); sist = naa;
      if (!gaar || ferdig || !gen) return;
      // Det som ble tegnet for mye i forrige bilde, trekkes fra nå, så farten blir den vi vil ha
      rest = Math.min(rest, 0) + alt / varighet * fart * dt / 1000; const t0 = performance.now();
      while (rest > 0 && performance.now() - t0 < 24) { const r = gen.next(); if (r.done) { ferdig = true; ikon(); break; } rest -= r.value; gjort += r.value; }
      maal();
    }
    d.addEventListener("click", async e => {
      if (opptak) return;
      const f = e.target.closest("[data-fart]");
      if (f) { fart = +f.dataset.fart; d.querySelectorAll("[data-fart]").forEach(b => b.setAttribute("aria-pressed", b === f)); }
      if (e.target.closest("#av-spill")) { if (ferdig) { start(); gaar = true; } else gaar = !gaar; ikon(); }
      if (e.target.closest("#av-igjen")) { start(); gaar = true; ikon(); }
      if (e.target.closest("#av-lagre")) {
        opptak = true; const kl = e.target.closest("#av-lagre"); kl.disabled = true; kl.querySelector("span").textContent = "Tar opp …";
        start(); gaar = true; fart = 1.6; ikon();
        const blob = await EKSPORT.video(c, async () => { while (!ferdig && d) await vent(120); await vent(1200); }); opptak = false;
        if (!d) return; d.lukk(); EKSPORT.delDialog("Filmen er klar", (T.meta.navn || "Tegning") + " film", async () => blob, { tekst: erIOS() ? "Trykk på knappen, og velg «Arkiver video»." : "Filen lagres på enheten din." });
      }
    });
    start(); sist = performance.now(); rf = requestAnimationFrame(steg); d.test = () => ({ ferdig, gjort, alt });
  }
  return { vis, stopp() { d && d.lukk(); }, get gaar() { return !!d; }, kjor, lagMotor };
})();
