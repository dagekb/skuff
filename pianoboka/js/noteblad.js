/* ============================================================
   Pianoboka: vanlig noteark, med mange linjer nedover siden

     const a = ARK.blad(el, MUSIKK.tolk(sang), valg)
   Samme svar som ARK.lag (naa, feil, vis, tid, valg, bygg, i, stopp), så øvelsene ikke merker forskjell.
   valg: farger, finger, navn (navnet på noten under systemet), ord (sangteksten), akk, tittel, opphav, tempo, vers (resten av teksten),
         vedTrykk(steg)

   Taktene fordeles på linjer slik at de blir omtrent like fulle, og hver linje strekkes til hele bredden. Hver linje tegnes av
   tegn() i noteark.js. Stegene har samme nummer som i hele sangen.

     ARK.papir(MUSIKK.tolk(sang), valg, bredde) gir det samme som HTML til utskrift (utskrift.js)
   ============================================================ */
ARK.blad = (() => {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const rolig = () => matchMedia("(prefers-reduced-motion:reduce)").matches;

  // Takt a til b (ikke med b) som et eget stykke. Tonene er delt ved taktstrekene på forhånd.
  function linje(P, a, b) {
    const t0 = a <= 0 ? 0 : P.op ? P.op + (a - 1) * P.L : a * P.L, R = MUSIKK.rund, inne = l => l.filter(e => e.takt >= a && e.takt < b).map(e => ({ ...e, t: R(e.t - t0), takt: e.takt - a, fra: e.fra === undefined ? undefined : R(e.fra - t0), delt: true }));
    const h = inne(P.h), v = inne(P.v), slutt = R([...h, ...v].reduce((m, e) => Math.max(m, e.t + e.d), 0)), s = { ...P.s }, i = t => t >= t0 - .01 && t < t0 + slutt - .01;
    for (const k of ["dyn", "ped"]) if (s[k]) s[k] = s[k].filter(q => i(q[0])).map(([t, x]) => [R(t - t0), x]);
    for (const k of ["kile", "bue"]) if (s[k]) s[k] = s[k].filter(q => i(q[0])).map(([x, y, z]) => [R(x - t0), Math.min(slutt, R(y - t0)), z]);
    if (Array.isArray(s.stak)) s.stak = s.stak.filter(i).map(t => R(t - t0));
    return { ...P, s, h, v, op: a <= 0 ? P.op : 0, slutt, takter: b - a, fra: (P.fra || 0) + a, t0, steg: [] };
  }
  // Fordeler taktene: minst mulig ujevne linjer. bredder: naturlig bredde per takt, plass(nr) er bredden på linjen.
  function fordel(bredder, plass) {
    const n = bredder.length, best = Array(n + 1).fill(Infinity), forr = Array(n + 1).fill(0); best[0] = 0;
    for (let b = 1; b <= n; b++) for (let a = b - 1, sum = 0; a >= 0; a--) {
      sum += bredder[a]; const p = plass(a), f = sum / p; if (f > 1.08 && b - a > 1) break;
      const siste = b === n, pris = best[a] + (f > 1 ? (f - 1) * 6 : siste ? (1 - f) ** 2 * .25 : (1 - f) ** 2) + .02; if (pris < best[b]) { best[b] = pris; forr[b] = a; }
    }
    const ut = []; for (let b = n; b > 0; b = forr[b]) ut.unshift([forr[b], b]); return ut;
  }

  // Sangen med tonene delt ved taktstrekene
  function klargjor(P0) {
    const P = { ...P0, h: P0.h.flatMap(e => ARK.delTakt(e, P0)), v: P0.v.flatMap(e => ARK.delTakt(e, P0)) }, nr = new Map(P0.steg.map(s => [s.t, s.i]));
    for (const e of [...P.h, ...P.v]) e.si = e.pause ? undefined : nr.get(e.bind ? e.fra : e.t); P.takter = 1 + Math.max(0, ...P.h.map(e => e.takt), ...P.v.map(e => e.takt)); return P;
  }
  // Linjene når arket er B bredt: [{ a, b, P, t }]
  function sett(P, P0, o, B) {
    const alt = ARK.tegn({ ...P, h: P.h.map(e => ({ ...e, delt: true })), v: P.v.map(e => ({ ...e, delt: true })), steg: P0.steg }, o), bredder = alt.streker.map((x, i) => x - (i ? alt.streker[i - 1] : 0));
    const rom = a => B - alt.fb + (a ? 18 : 0) - 10, deler = fordel(bredder, rom);
    return deler.map(([a, b], i) => {
      const siste = i === deler.length - 1, sum = bredder.slice(a, b).reduce((x, y) => x + y, 0), Q = linje(P, a, b), full = !siste || sum > rom(a) * .72 || deler.length === 1 && sum > rom(a) * .5;
      const t = ARK.tegn(Q, { ...o, utenTakt: i > 0, linjeslutt: !siste, bredde: full ? rom(a) + 6 : Math.min(rom(a), sum * 1.18) }); return { a, b, P: Q, t };
    });
  }
  // Det som står inni SVG-en til linje i, med taktnummer foran alle unntatt den første
  const innhold = (P, l, i) => { const t = l.t; return `${t.fast}${i ? `<text x="${t.hender.length > 1 ? 10 : 3}" y="${t.mål[t.hender[0]].y - 7}" font-size="11" fill="#1d1a2f" opacity=".65">${(P.fra || 0) + l.a + (P.op ? 0 : 1)}</text>` : ""}<g transform="translate(${t.fb} 0)">${t.ut}</g>`; };
  const oppsett = v => ({ rad: false, bokstaver: false, farger: !!v.farger, finger: v.finger !== false, navn: !!v.navn, ord: v.ord !== false, akk: v.akk !== false, linje: true });
  const versene = v => (v.vers && v.vers.length && v.ord !== false ? v.vers.map(([n, t]) => `<p><b>${n}.</b> ${esc(t).replace(/\n/g, "<br>")}</p>`).join("") : "");

  /* Til utskrift: linjene som SVG som følger bredden på papiret. B er hvor mange enheter som går på bredden (notelinjene er 40 høye). */
  ARK.papir = (P0, valg = {}, B = 820) => {
    const P = klargjor(P0), L = sett(P, P0, oppsett(valg), B), v = versene(valg);
    return L.map((l, i) => { const w = l.t.fb + l.t.W; return `<div class="plinje"><svg viewBox="0 0 ${w} ${l.t.H}" style="width:${Math.min(100, w / B * 100).toFixed(2)}%" ${ARK.FONT} role="img" aria-label="Linje ${i + 1}">${innhold(P, l, i)}</svg></div>`; }).join("") + (v ? `<div class="pvers">${v}</div>` : "");
  };

  return function blad(el, P0, valg = {}) {
    const P = klargjor(P0);
    let S = 1, L = [], els = [], bj = [], naaI = -1, ferdigTil = 0, tidPaa = false, forrige = -1, rid = 0;
    el.classList.add("ark", "blad"); el.classList.toggle("ark-to", !!(P.h.length && P.v.length)); el.innerHTML = '<div class="bladark"></div>'; const side = el.firstChild;
    const plassen = t => L.findIndex((l, i) => t < l.P.t0 + l.P.slutt - .005 || i === L.length - 1);
    function bygg() {
      const W = Math.max(260, el.clientWidth - 26); S = W >= 1300 ? 1.3 : W >= 900 ? 1.18 : W >= 620 ? 1.06 : W >= 480 ? .92 : .8; L = sett(P, P0, oppsett(valg), W / S);
      const hode = valg.tittel ? `<header class="bladhode"><h2>${esc(valg.tittel)}</h2>${valg.opphav ? `<p class="bo1">${esc(valg.opphav)}</p>` : ""}${valg.tempo ? `<p class="bo2"><b>♩</b> = ${Math.round(valg.tempo)}</p>` : ""}</header>` : "", v = versene(valg);
      side.innerHTML = hode + L.map((l, i) => { const t = l.t; return `<div class="linje" data-l="${i}"><div class="ark-naa" hidden></div><div class="ark-tid" hidden></div><svg viewBox="0 0 ${t.fb + t.W} ${t.H}" width="${(t.fb + t.W) * S}" height="${t.H * S}" ${ARK.FONT} role="img" aria-label="Linje ${i + 1}">${innhold(P, l, i)}</svg></div>`; }).join("") + (v ? `<div class="bladvers">${v}</div>` : "");
      L.forEach((l, i) => { l.el = side.querySelector(`[data-l="${i}"]`); l.boks = l.el.children[0]; l.strek = l.el.children[1]; });
      els = P0.steg.map(() => []); side.querySelectorAll(".nt[data-i]").forEach(g => { const e = els[+g.dataset.i]; if (e) e.push(g); }); bj = [...side.querySelectorAll(".bjelke")]; forrige = -1;
      if (naaI >= 0) marker(true);
    }
    const stoppRull = () => { cancelAnimationFrame(rid); rid = 0; };
    function rull(px, straks) {
      stoppRull(); px = Math.max(0, Math.min(px, el.scrollHeight - el.clientHeight)); const fra = el.scrollTop, vei = px - fra; if (straks || rolig() || Math.abs(vei) < 2) { el.scrollTop = px; return; }
      const t0 = performance.now(); (function steg() { const p = Math.min(1, (performance.now() - t0) / 380); el.scrollTop = fra + vei * (1 - (1 - p) ** 3); rid = p < 1 ? requestAnimationFrame(steg) : 0; })();
    }
    // Linjen man er på, og helst den neste, skal være synlig. Arket flytter seg bare når man bytter linje.
    function tilLinje(i, straks) {
      if (i === forrige) return; forrige = i; const l = L[i].el, n = L[i + 1] && L[i + 1].el, topp = l.offsetTop, bunn = n ? n.offsetTop + n.offsetHeight : topp + l.offsetHeight, H = el.clientHeight;
      if (!i) { rull(topp + l.offsetHeight <= H ? 0 : topp - 6, straks); return; } if (topp >= el.scrollTop && bunn <= el.scrollTop + H && !straks) return; rull(topp - 6, straks);
    }
    function marker(straks) {
      els.forEach((l, i) => l.forEach(g => { g.classList.toggle("gjort", i < ferdigTil && i !== naaI); g.classList.toggle("naa", i === naaI); })); bj.forEach(b => b.classList.toggle("gjort", b.dataset.i.split(" ").every(i => +i < ferdigTil)));
      const s = P0.steg[naaI], j = s ? plassen(s.t) : -1; L.forEach((l, i) => { l.boks.hidden = i !== j; }); if (j < 0) return;
      const l = L[j], b = 32 * S, x = (l.t.fb + l.t.kx.get(MUSIKK.rund(s.t - l.P.t0))) * S; l.boks.style.width = b + "px"; l.boks.style.transform = `translateX(${x - b / 2}px)`; if (!tidPaa) tilLinje(j, straks);
    }
    function naa(i, ferdig = i) { naaI = i; ferdigTil = ferdig; marker(); }
    function feil(i) { (els[i] || []).forEach(g => { g.classList.remove("bad"); void g.getBoundingClientRect(); g.classList.add("bad"); }); }
    function tid(slag) {
      tidPaa = slag !== null; if (!tidPaa) { L.forEach(l => { l.strek.hidden = true; }); return; } const t = Math.max(0, Math.min(P0.slutt, slag)), j = plassen(t), l = L[j]; L.forEach((q, i) => { q.strek.hidden = i !== j; });
      l.strek.style.transform = `translateX(${(l.t.fb + l.t.xt(Math.min(l.P.slutt, t - l.P.t0))) * S}px)`; tilLinje(j);
    }
    const klikk = e => { const g = e.target.closest(".nt[data-i]"); if (g && valg.vedTrykk && g.dataset.i !== "undefined") valg.vedTrykk(+g.dataset.i, g.dataset.h); }, H = ["pointerdown", "wheel", "touchstart"]; el.addEventListener("click", klikk); H.forEach(h => el.addEventListener(h, stoppRull, { passive: true }));
    let fw = el.clientWidth, fh = el.clientHeight; const ro = window.ResizeObserver ? new ResizeObserver(() => { if (!el.clientWidth || !el.isConnected) return; if (Math.abs(el.clientWidth - fw) > 3) { fw = el.clientWidth; bygg(); } else if (Math.abs(el.clientHeight - fh) > 3) { fh = el.clientHeight; forrige = -1; if (naaI >= 0) marker(true); } }) : null;
    bygg(); if (ro) ro.observe(el); el.scrollTop = 0; el.scrollLeft = 0;
    return { naa, feil, vis() {}, tid, bygg, valg: v => { Object.assign(valg, v); bygg(); }, i: () => naaI, linjer: () => L.length, stopp() { stoppRull(); if (ro) ro.disconnect(); el.removeEventListener("click", klikk); H.forEach(h => el.removeEventListener(h, stoppRull)); el.classList.remove("ark", "ark-to", "blad"); el.innerHTML = ""; } };
  };
})();
