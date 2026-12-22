// Visningen av arket (flytt, zoom og drei) og alt som kommer fra finger, penn og mus.
// Arket er vanlige lerreter oppå hverandre som flyttes med CSS transform. Da koster det ingenting å zoome, og streken tegnes bare én gang.
const SYN = (() => {
  let flate, ark, B = 100, H = 100, rute = { left: 0, top: 0, width: 100, height: 100 };
  const v = { s: 1, a: 0, x: 0, y: 0 };          // skala, vinkel og flytting
  const pek = new Map();                          // fingre, penn og mus som er nede nå
  let modus = null, start = null, kall = {}, mellomrom = false, tilpasset = true, forrigeT = 0;
  const ENHET = 2; // papirmål per CSS-piksel i arket: arket er halvparten så stort som lerretet, så iPad ikke lager enorme flater

  const sett = () => { ark.style.transform = `translate(${v.x}px,${v.y}px) rotate(${v.a}rad) scale(${v.s})`; kall.vedSyn && kall.vedSyn(v, tilpasset); };
  // Skjerm -> papirets mål
  function til(cx, cy) {
    const x = cx - rute.left - v.x, y = cy - rute.top - v.y, c = Math.cos(-v.a), d = Math.sin(-v.a);
    return [(x * c - y * d) / v.s * ENHET, (x * d + y * c) / v.s * ENHET];
  }
  // Papirets mål -> skjerm (i forhold til flaten)
  function fra(px, py) { const x = px / ENHET * v.s, y = py / ENHET * v.s, c = Math.cos(v.a), d = Math.sin(v.a); return [x * c - y * d + v.x, x * d + y * c + v.y]; }
  const passer = () => Math.min((rute.width - 20) / B, (rute.height - 20) / H);
  function tilpass(myk) {
    v.s = passer(); v.a = 0; v.x = (rute.width - B * v.s) / 2; v.y = (rute.height - H * v.s) / 2; tilpasset = true;
    if (myk && !rolig()) { ark.classList.add("myk"); setTimeout(() => ark.classList.remove("myk"), 260); }
    sett();
  }
  function mal() { const r = flate.getBoundingClientRect(); rute = { left: r.left, top: r.top, width: r.width, height: r.height }; }
  // Ved ny størrelse på vinduet eller når iPaden snus: midten av det man ser, blir værende i midten
  function nyStorrelse() {
    if (!flate || !flate.offsetWidth) return;
    const m = til(rute.left + rute.width / 2, rute.top + rute.height / 2), for_ = passer(), g = rute; mal();
    if (g.width === rute.width && g.height === rute.height) return;
    // Snus iPaden midt i en strek, avsluttes streken der den er, så den ikke hopper
    if (modus === "strek") { modus = null; start = null; kall.slutt(null); }
    if (tilpasset) { tilpass(); return; }
    v.s *= passer() / for_; const p = fra(m[0], m[1]); v.x += rute.width / 2 - p[0]; v.y += rute.height / 2 - p[1]; sett();
  }
  function zoomOm(cx, cy, k, dv = 0) {
    const x = cx - rute.left, y = cy - rute.top, ny = Math.max(passer() * .35, Math.min(16, v.s * k)); k = ny / v.s;
    const c = Math.cos(dv), d = Math.sin(dv), rx = v.x - x, ry = v.y - y;
    v.x = x + (rx * c - ry * d) * k; v.y = y + (rx * d + ry * c) * k; v.s = ny; v.a += dv; tilpasset = false; sett();
  }

  // ---------- Peking ----------
  function hendelse(e) {
    // Trykk og helning. Safari gir altitudeAngle, andre gir tiltX og tiltY.
    let t = 0;
    if (e.pointerType === "pen") {
      if (e.altitudeAngle != null) t = 1 - e.altitudeAngle / (Math.PI / 2);
      else if (e.tiltX || e.tiltY) t = Math.min(1, Math.hypot(e.tiltX, e.tiltY) / 90);
      t = klem((t - .42) / .4, 0, 1); // vanlig skrivestilling skal ikke telle som skyggelegging
    }
    const p = e.pointerType === "pen" ? klem(e.pressure || .02, .02, 1) : .5;
    const [x, y] = til(e.clientX, e.clientY);
    return { x, y, p, t, tid: e.timeStamp, cx: e.clientX, cy: e.clientY };
  }
  const fingre = () => [...pek.values()].filter(p => p.type === "touch" && !p.haand);
  const tegnerFinger = () => INNST.finger === "tegn" || (INNST.finger === "auto" && !INNST.penn);

  function ned(e) {
    if (e.target.closest && e.target.closest(".over-ark")) return;   // knapper og håndtak oppå arket
    if (e.pointerType === "mouse" && e.button === 2) return;
    try { flate.setPointerCapture(e.pointerId); } catch (x) {}
    const p = { id: e.pointerId, type: e.pointerType, x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, t0: performance.now(), haand: e.pointerType === "touch" && Math.max(e.width || 0, e.height || 0) > 90 };
    if (e.pointerType === "pen") {
      if (!INNST.penn) { INNST.penn = true; lagreInnst(); kall.vedPenn && kall.vedPenn(); }
      // Håndflaten lå kanskje på skjermen først: angre det den rakk å gjøre
      if (modus === "strek") kall.avbryt();
      if ((modus === "flytt" || modus === "to") && start) { Object.assign(v, start.v); tilpasset = start.tilpasset; sett(); }
      for (const q of pek.values()) q.haand = true;
      pek.set(p.id, p); modus = "strek"; begynnStrek(e, p); return;
    }
    pek.set(p.id, p);
    if (e.pointerType === "mouse") {
      if (e.button === 1 || mellomrom) { modus = "flytt"; begynnFlytt(); return; }
      modus = "strek"; begynnStrek(e, p); return;
    }
    // Finger
    if (modus === "strek") {
      const s = pek.get(start.id);
      if (s && s.type === "pen") { p.haand = true; return; }          // pennen tegner, resten er håndflate
      const kort = Math.hypot(s.x - s.x0, s.y - s.y0) < 26 && performance.now() - s.t0 < 450;
      if (!kort) { p.haand = true; return; }                           // midt i en strek: ikke la en ekstra finger ødelegge
      kall.avbryt(); modus = "to"; begynnTo(); return;
    }
    if (p.haand) return;
    const n = fingre().length;
    if (n >= 2) { if (modus !== "to") modus = "to"; begynnTo(n); return; }
    if (tegnerFinger()) { modus = "strek"; begynnStrek(e, p); } else { modus = "flytt"; begynnFlytt(); }
  }
  function begynnStrek(e, p) { start = { id: p.id }; forrigeT = e.timeStamp; kall.begynn(hendelse(e), e); }
  function begynnFlytt() { const f = [...pek.values()].find(p => !p.haand); start = { v: Object.assign({}, v), tilpasset, x: f.x, y: f.y, id: f.id, t0: performance.now(), n: 1 }; }
  function begynnTo() {
    const f = fingre(), a = f[0], b = f[1], gammel = start && start.tapp;
    start = { v: Object.assign({}, v), tilpasset, a: a.id, b: b.id, sist: par(a, b), tapp: gammel || { t0: Math.min(a.t0, b.t0), n: 0, flyttet: 0 } };
    start.tapp.n = Math.max(start.tapp.n, f.length);
  }
  const par = (a, b) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, d: Math.max(20, Math.hypot(a.x - b.x, a.y - b.y)), v: Math.atan2(b.y - a.y, b.x - a.x) });

  function flytt(e) {
    const p = pek.get(e.pointerId);
    if (!p) { kall.svev && e.pointerType !== "touch" && kall.svev(e.clientX - rute.left, e.clientY - rute.top); return; }
    p.x = e.clientX; p.y = e.clientY;
    if (p.haand) return;
    if (modus === "strek" && start.id === p.id) {
      let ev = [];
      try { ev = e.getCoalescedEvents ? e.getCoalescedEvents() : []; } catch (x) {}
      if (!ev.length) ev = [e];
      const pkt = ev.map(q => { const h = hendelse(q); h.dt = Math.max(1, h.tid - forrigeT); forrigeT = h.tid; return h; });
      let spaa = [];
      try { spaa = e.getPredictedEvents ? e.getPredictedEvents().slice(0, 2).map(hendelse) : []; } catch (x) {}
      kall.flytt(pkt, spaa);
      kall.svev && e.pointerType !== "touch" && kall.svev(e.clientX - rute.left, e.clientY - rute.top);
    } else if (modus === "flytt" && start.id === p.id) {
      v.x = start.v.x + p.x - start.x; v.y = start.v.y + p.y - start.y;
      if (Math.hypot(p.x - start.x, p.y - start.y) > 4) { tilpasset = false; sett(); }
    } else if (modus === "to") {
      const a = pek.get(start.a), b = pek.get(start.b); if (!a || !b) return;
      const n = par(a, b), s = start.sist, t = start.tapp;
      t.flyttet = Math.max(t.flyttet, Math.hypot(p.x - p.x0, p.y - p.y0));
      if (t.flyttet < 9) return;      // kan ennå være et trykk med to fingre
      let dv = n.v - s.v; if (dv > Math.PI) dv -= Math.PI * 2; if (dv < -Math.PI) dv += Math.PI * 2;
      v.x += n.x - s.x; v.y += n.y - s.y; zoomOm(n.x, n.y, n.d / s.d, dv); start.sist = n;
    }
  }
  function opp(e, avbrutt) {
    const p = pek.get(e.pointerId); if (!p) return;
    pek.delete(e.pointerId);
    if (modus === "strek" && start && start.id === p.id) {
      modus = null;
      // iOS avbryter berøringer den tror er håndflaten, og når en systembevegelse tar over
      if (avbrutt && p.type === "touch" && performance.now() - p.t0 < 350) kall.avbryt();
      else { if (!avbrutt) { const h = hendelse(e); h.dt = Math.max(1, h.tid - forrigeT); h.p = null; kall.slutt(h); } else kall.slutt(null); }
      start = null; return;
    }
    if (modus === "to") {
      const t = start.tapp;
      if (fingre().length < 2) {
        const kort = performance.now() - t.t0 < 380 && t.flyttet < 14 && !avbrutt;
        if (kort) { modus = "venter"; if (!fingre().length) ferdigTapp(t); else start = { tapp: t }; }
        else { rett(); modus = fingre().length ? "venter" : null; start = null; }
      } else begynnTo();
      return;
    }
    if (modus === "venter") { if (!fingre().length) { if (start && start.tapp && performance.now() - start.tapp.t0 < 480) ferdigTapp(start.tapp); modus = null; start = null; } return; }
    if (modus === "flytt" && start && start.id === p.id) { modus = null; start = null; }
    if (!pek.size) { modus = null; start = null; }
  }
  function ferdigTapp(t) { modus = null; start = null; if (t.n === 2) kall.angre(); else if (t.n >= 3) kall.gjenta(); }
  // Nesten rett? Da rettes arket opp.
  function rett() {
    const k = Math.PI / 2, n = Math.round(v.a / k) * k;
    if (Math.abs(v.a - n) < .12 && v.a !== n) { const d = n - v.a; ark.classList.add("myk"); setTimeout(() => ark.classList.remove("myk"), 260); zoomOm(rute.left + rute.width / 2, rute.top + rute.height / 2, 1, d); v.a = n === Math.PI * 2 || n === -Math.PI * 2 ? 0 : n; sett(); }
  }
  function hjul(e) {
    e.preventDefault();
    if (e.ctrlKey || (e.deltaX === 0 && Math.abs(e.deltaY) >= 40)) zoomOm(e.clientX, e.clientY, Math.exp(-klem(e.deltaY, -120, 120) * (e.ctrlKey ? .01 : .0022)));
    else { v.x -= e.deltaX; v.y -= e.deltaY; tilpasset = false; sett(); }
  }

  function start_(f, a, k) {
    flate = f; ark = a; kall = k;
    f.addEventListener("pointerdown", ned); f.addEventListener("pointermove", flytt);
    f.addEventListener("pointerup", e => opp(e, false)); f.addEventListener("pointercancel", e => opp(e, true));
    f.addEventListener("pointerleave", e => { if (!pek.has(e.pointerId)) kall.svev && kall.svev(null); });
    f.addEventListener("wheel", hjul, { passive: false });
    // iOS: hindrer rulling, forstørrelsesglass, dobbelttrykk-zoom, tilbake-sveip fra kanten og at «Skriv med pennen» stjeler streker
    const stopp = e => { if (e.cancelable && !(e.target.closest && e.target.closest(".over-ark"))) e.preventDefault(); };
    for (const n of ["touchstart", "touchmove", "touchend"]) f.addEventListener(n, stopp, { passive: false });
    for (const n of ["contextmenu", "selectstart", "dragstart", "dblclick"]) f.addEventListener(n, e => e.preventDefault());
    for (const n of ["gesturestart", "gesturechange", "gestureend"]) document.addEventListener(n, e => { if (document.body.classList.contains("i-tegning")) e.preventDefault(); }, { passive: false });
    document.addEventListener("keydown", e => { if (e.code === "Space" && !/INPUT|TEXTAREA|BUTTON/.test(e.target.tagName) && flate.offsetWidth) { mellomrom = true; flate.classList.add("flytter"); e.preventDefault(); } });
    document.addEventListener("keyup", e => { if (e.code === "Space") { mellomrom = false; flate.classList.remove("flytter"); } });
    addEventListener("blur", () => { mellomrom = false; });
    if (window.ResizeObserver) new ResizeObserver(nyStorrelse).observe(f);
    addEventListener("resize", nyStorrelse); addEventListener("scroll", () => { if (flate.offsetWidth) mal(); });
  }
  function nyttArk(b, h) { B = b / ENHET; H = h / ENHET; ark.style.width = B + "px"; ark.style.height = H + "px"; mal(); tilpass(); }
  // Når siden mister fokus midt i en strek
  function slipp() { if (modus === "strek") kall.slutt(null); pek.clear(); modus = null; start = null; }

  return { start: start_, nyttArk, tilpass, til, fra, zoomOm, slipp, ENHET, get v() { return v; }, get rute() { return rute; }, get tilpasset() { return tilpasset; }, nyStorrelse, midt: () => [rute.left + rute.width / 2, rute.top + rute.height / 2] };
})();
