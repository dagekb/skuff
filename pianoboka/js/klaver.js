/* ============================================================
   Pianoboka: tangentene

     const k = KLAVER.vis(el, { h: [60, 67], v: [48, 55] }, { ved(m, info), slipp(m), navn, gli })
     k.merk(m, "want", { f: 3, h: "h" })   tangenten lyser, med fingertall
     k.rens("want", "hint")                k.blink(m), k.feil(m), k.folg([m, …]), k.tast(m, h)
   Området utvides til hele grupper av tangenter (C–E og F–B), så de svarte alltid står som tvillinger og trillinger.
   Er skjermen smal og det trengs to hender, får fuglen og bjørnen hvert sitt klaver, det ene over det andre.
   ============================================================ */
const KLAVER = (() => {
  const { svart, navn, farge, vis: visN } = MUSIKK;
  const hvite = (a, b) => { let n = 0; for (let m = a; m <= b; m++) if (!svart(m)) n++; return n; };
  // Ned til nærmeste C eller F, opp til nærmeste E eller B, og minst så mange hvite.
  function omraade(min, maks, minst = 7) {
    let a = min, b = maks; while (![0, 5].includes(a % 12)) a--; while (![4, 11].includes(b % 12)) b++;
    while (hvite(a, b) < minst) { if ((b + 1) % 12 === 0 || b % 12 === 4) b += b % 12 === 4 ? 7 : 5; else b += 5; }
    return [a, Math.min(108, b)];
  }
  function brett(lo, hi, h) {
    const wh = []; for (let m = lo; m <= hi; m++) if (!svart(m)) wh.push(m);
    let s = wh.map(m => `<div class="kw${m === 60 ? " midt" : ""}" data-m="${m}" style="--c:${farge(m)}"><span class="dot">${visN(m)}</span></div>`).join("");
    wh.forEach((m, i) => { if (i < wh.length - 1 && wh[i + 1] - m === 2) s += `<div class="kk" data-m="${m + 1}" style="--p:${i + 1}"></div>`; });
    const d = document.createElement("div"); d.className = "kb" + (h ? " kb-" + h : ""); d.dataset.h = h || ""; d.style.setProperty("--n", wh.length);
    d.innerHTML = `<div class="kin">${s}</div>`; d._lo = lo; d._hi = hi; d._n = wh.length; d._wh = wh;
    return d;
  }
  function vis(el, omr, valg = {}) {
    const o = {}; for (const h of ["h", "v"]) if (omr[h]) o[h] = omr[h];
    const alle = omr.alle || omraade(Math.min(...Object.values(o).map(x => x[0])), Math.max(...Object.values(o).map(x => x[1])), valg.minst || 7);
    let bretter = [], delt = null; const merker = new Map();
    function bygg() {
      const W = el.clientWidth || 360, n = hvite(...alle), skal = !!(!omr.alle && o.h && o.v && n > 14 && W / n < 30);
      if (skal === delt) return; delt = skal;
      el.innerHTML = ""; el.classList.toggle("delt", skal);
      bretter = skal ? [brett(...omraade(...o.h), "h"), brett(...omraade(...o.v), "v")] : [brett(...alle, "")];
      bretter.forEach(b => el.append(b));
      if (skal) bretter.forEach((b, i) => { const s = document.createElement("span"); s.className = "kbm"; s.innerHTML = i ? TEGN.BJORN() : TEGN.FUGL(); b.append(s); });
      merker.forEach((x, k) => sett(k, x));
    }
    const tast = (m, h) => { let f = null; for (const b of bretter) { const t = b.querySelector(`[data-m="${m}"]`); if (t && (!f || b.dataset.h === h)) f = t; } return f; };
    // Samme tone i nærmeste oktav som vises (for toner fra et ekte piano)
    const naermest = m => { if (tast(m)) return tast(m); let f = null, d = 99; for (const b of bretter) for (const t of b.querySelectorAll("[data-m]")) { const x = +t.dataset.m; if ((x - m) % 12 === 0 && Math.abs(x - m) < d) { d = Math.abs(x - m); f = t; } } return f; };
    function sett(k, x) { const t = tast(x.m, x.h); if (!t) return; t.classList.add(...x.kl.split(" ")); if (x.f !== undefined) t.dataset.f = x.f || ""; if (x.h) t.dataset.h = x.h; }
    function merk(m, kl, { f, h } = {}) { const x = { m, kl, f, h }; merker.set(m + kl + (h || ""), x); sett("", x); }
    function rens(...kl) { for (const [k, x] of [...merker]) if (!kl.length || kl.some(q => x.kl.split(" ").includes(q))) merker.delete(k); el.querySelectorAll("[data-m]").forEach(t => { t.classList.remove(...(kl.length ? kl : ["want", "hint", "finn", "peker", "found", "heard", "holdt"])); if (!t.classList.contains("want")) { delete t.dataset.f; delete t.dataset.h; } }); }
    function blink(m, h) { const t = tast(m, h) || naermest(m); if (!t) return; t.classList.add("down"); setTimeout(() => t.classList.remove("down"), 190); }
    function feil(m) { const t = tast(m); if (!t) return; t.classList.remove("bad"); void t.offsetWidth; t.classList.add("bad"); clearTimeout(t._bad); t._bad = setTimeout(() => t.classList.remove("bad"), 450); }
    // Er klaveret bredere enn skjermen, flyttes det så tangentene det gjelder, er midt i. ms: toner som tall eller { m, h }.
    function folg(ms) {
      for (const b of bretter) {
        const kin = b.firstChild, mine = ms.filter(x => x.m === undefined || !x.h || bretter.length < 2 || x.h === b.dataset.h).map(x => (x.m === undefined ? x : x.m)).filter(m => b.querySelector(`[data-m="${m}"]`)); const over = kin.scrollWidth - b.clientWidth + 12;
        if (over < 14) kin.style.transform = ""; if (!mine.length) { flyttMerke(b, []); continue; }
        const xs = mine.map(m => { const t = b.querySelector(`[data-m="${m}"]`); return t.offsetLeft + t.offsetWidth / 2; }), mid = (Math.min(...xs) + Math.max(...xs)) / 2;
        const flytt = over < 14 ? 0 : Math.round(Math.max(0, Math.min(over, mid - b.clientWidth / 2))); if (flytt || over >= 14) kin.style.transform = `translateX(${-flytt}px)`;
        flyttMerke(b, xs.map(x => x - flytt));
      }
    }
    // Fuglen eller bjørnen på klaviaturet viker for tangenten som skal spilles
    function flyttMerke(b, xs) { const s = b.querySelector(".kbm"); if (!s) return; const v = xs.some(x => x < 52), h = xs.some(x => x > b.clientWidth - 64); s.classList.toggle("til-h", v && !h); s.classList.toggle("vekk", v && h); }
    /* Trykk: flere fingre samtidig */
    const pekere = new Map();
    const hvor = (t, y) => { const r = t.getBoundingClientRect(); return Math.max(0, Math.min(1, (y - r.top) / r.height)); };
    const slipp = id => { const q = pekere.get(id); if (!q) return; pekere.delete(id); if (![...pekere.values()].some(x => x.t === q.t)) q.t.classList.remove("holdes"); if (valg.slipp) valg.slipp(q.m); };
    const ned = (id, t, y) => { const m = +t.dataset.m; pekere.set(id, { m, t }); t.classList.add("holdes"); if (valg.ved) valg.ved(m, { y: hvor(t, y), h: t.closest(".kb").dataset.h || null }); };
    const pd = e => { const t = e.target.closest && e.target.closest("[data-m]"); if (!t) return; e.preventDefault(); try { t.releasePointerCapture(e.pointerId); } catch (x) {} slipp(e.pointerId); ned(e.pointerId, t, e.clientY); };
    const pm = e => { if (!valg.gli || !pekere.has(e.pointerId)) return; const x = document.elementFromPoint(e.clientX, e.clientY), t = x && x.closest && x.closest("[data-m]"); if (t && el.contains(t) && t !== pekere.get(e.pointerId).t) { slipp(e.pointerId); ned(e.pointerId, t, e.clientY); } };
    const pu = e => slipp(e.pointerId);
    el.addEventListener("pointerdown", pd); addEventListener("pointermove", pm); addEventListener("pointerup", pu); addEventListener("pointercancel", pu);
    el.classList.toggle("utennavn", valg.navn === false);
    bygg(); const ro = window.ResizeObserver ? new ResizeObserver(() => bygg()) : null; if (ro) ro.observe(el);
    return { merk, rens, blink, feil, folg, tast, naermest, omr: alle, finnes: m => !!tast(m), delt: () => delt, sett: v => Object.assign(valg, v),
      stopp() { if (ro) ro.disconnect(); el.removeEventListener("pointerdown", pd); removeEventListener("pointermove", pm); removeEventListener("pointerup", pu); removeEventListener("pointercancel", pu); [...pekere.keys()].forEach(slipp); el.innerHTML = ""; el.className = el.className.replace(/\b(delt|utennavn)\b/g, ""); } };
  }
  return { vis, omraade, hvite };
})();
