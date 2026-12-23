/* ============================================================
   Pianoboka: de animerte forklaringene

     SCENER.kjor(el, [navn, valg], { lyd })  -> funksjon som rydder opp
   Hver scene er en funksjon (el, p, c). c.om(ms, f) gjør noe senere, c.lyd er usann mens teksten leses høyt.
   Med «redusert bevegelse» hopper hendene og notene rett dit de skal, uten å gli.

     klaver   { sang: id eller { h, v, … }, til: takter } eller { spill: "C4@1 D4@2", h: "h"|"v", ark, hand: false, buer, tittel, lys, omr, fra: "F4", til: "F#4" }
     hand     fingertallene          linjer   notelinjene og nøklene       ark     noter som hopper på plass
     bolger   lyd som bølger         puls     slagene i takten             verdi   lange og korte noter
     hammer   inni pianoet, pedalen  sitt, rund  kroppen og hånda          symbol  tegn og hva de betyr
     stemning, kile, tempo, blues, hopp, dyr, konsert
   ============================================================ */
const SCENER = (() => {
  const INK = TEGN.INK, SW = `stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`, FONT = `font-family="'Baloo 2',system-ui,sans-serif" font-weight="800"`;
  const { midi, svart, farge, vis: visN, tolk, COL, navn } = MUSIKK;
  const rolig = () => matchMedia("(prefers-reduced-motion:reduce)").matches;
  const lyd = (c, m, o) => { if (c.lyd) PIANO.spill(m, o); };
  const svg = (vb, s, kl = "") => `<svg viewBox="${vb}" class="${kl}" aria-hidden="true">${s}</svg>`;

  /* ---------- Klaveret med hånd ---------- */
  const VW = 40, VH = 150;
  function tangenter(lo, hi, valg = {}) {
    const wh = []; for (let m = lo; m <= hi; m++) if (!svart(m)) wh.push(m);
    const x = m => (svart(m) ? (wh.indexOf(m - 1) + 1) * VW : wh.indexOf(m) * VW + VW / 2), W = wh.length * VW;
    const s = `<rect x="-6" y="-8" width="${W + 12}" height="${VH + 14}" rx="10" fill="${INK}"/>` + wh.map((m, i) => `<g class="sk" data-m="${m}"><rect x="${i * VW + 1}" y="0" width="${VW - 2}" height="${VH}" rx="5" fill="#fff"/><circle cx="${i * VW + VW / 2}" cy="${valg.prikkY || 128}" r="11" fill="${farge(m)}" stroke="${INK}" stroke-width="2"/><text x="${i * VW + VW / 2}" y="${(valg.prikkY || 128) + 5}" font-size="14" text-anchor="middle" fill="${INK}">${visN(m)}</text></g>`).join("")
      + wh.map((m, i) => (i < wh.length - 1 && wh[i + 1] - m === 2 ? `<g class="sk svart" data-m="${m + 1}"><rect x="${(i + 1) * VW - 12}" y="0" width="24" height="92" rx="4" fill="#2b2740" stroke="${INK}" stroke-width="2"/></g>` : "")).join("");
    return { s, x, W, wh };
  }
  const hvitSteg = (m, n) => { const r = n > 0 ? 1 : -1; for (let k = Math.abs(n); k > 0;) { m += r; if (!svart(m)) k--; } return m; };
  // Hvor hver finger er når noen av dem står på bestemte tangenter
  function finger(K, toner, h) {
    const sgn = h === "h" ? 1 : -1, kjent = toner.filter(t => t.f), X = {}; if (!kjent.length) return null; kjent.forEach(t => { X[t.f] = K.x(t.m); });
    const f = Object.keys(X).map(Number).sort((a, b) => a - b); for (let i = 1; i <= 5; i++) if (X[i] === undefined) { const u = f.filter(q => q < i).pop(), o = f.find(q => q > i); X[i] = u && o ? X[u] + (X[o] - X[u]) * (i - u) / (o - u) : u ? X[u] + sgn * VW * (i - u) : X[o] - sgn * VW * (o - i); }
    const Y = [0, 112, 98, 92, 97, 108]; return [1, 2, 3, 4, 5].map(i => { const t = kjent.find(q => q.f === i); return [X[i], t && svart(t.m) ? 72 : Y[i]]; });
  }
  function klaver(el, p, c) {
    const h = p.h || "h", PS = p.sang ? MUSIKK.utdrag(tolk(typeof p.sang === "string" ? SANGER[p.sang] : OVELSE.sangFor(p.sang)), { til: p.til || 2 }) : null, P = PS || (p.spill ? tolk({ takt: p.takt || "4/4", toneart: p.toneart || 0, [h]: p.spill, tempo: p.bpm || 80 }) : null), P2 = PS ? PS : p.v ? tolk({ takt: p.takt || "4/4", toneart: p.toneart || 0, h: p.spill, v: p.v, tempo: p.bpm || 80 }) : P;
    const alle = P2 ? P2.steg.flatMap(s => s.toner.map(t => t.m)) : []; if (p.lys) alle.push(...p.lys.split(" ").map(midi)); if (p.fra) alle.push(midi(p.fra), midi(p.til));
    if (p.hand !== false && P2) P2.steg.forEach(s => s.toner.forEach(t => { if (t.f) { const r = t.h === "h" ? 1 : -1; alle.push(hvitSteg(t.m, r * (5 - t.f)), hvitSteg(t.m, r * (1 - t.f))); } }));   // hele hånden skal være med
    const [lo, hi] = p.omr ? p.omr.map(midi) : KLAVER.omraade(Math.min(...alle), Math.max(...alle)), medHand = p.hand !== false && P2 && P2.steg.some(s => s.toner.some(t => t.f)), K = tangenter(lo, hi, { prikkY: medHand ? 24 + 0 : 128 });
    const topp = p.buer ? -56 : p.tittel || p.fra ? -44 : -14, bunn = medHand ? VH + 116 : VH + 12;
    el.innerHTML = `${p.ark ? '<div class="sc-ark"></div>' : ""}<div class="sc-kb">${svg(`-10 ${topp} ${K.W + 20} ${bunn - topp}`, `<g ${FONT}>${p.tittel ? `<text class="tittel" x="${K.W / 2}" y="-16" font-size="26" text-anchor="middle" fill="currentColor">${p.tittel}</text>` : ""}${K.s}<g class="pynt"></g><g class="ringer"></g><g class="hd"></g></g>`)}</div>`;
    const S = el.querySelector(".sc-kb svg"), hd = S.querySelector(".hd"), pynt = S.querySelector(".pynt"), ringer = S.querySelector(".ringer"), t_ = m => S.querySelector(`.sk[data-m="${m}"]`);
    let ark = null; if (p.ark) ark = ARK.lag(el.querySelector(".sc-ark"), P2, { rad: false, finger: false, skjul: p.skjul !== false, utenTakt: p.utenTakt !== false && !p.takt, maks: 1.9, ...(p.valg || {}) });
    const paa = (m, on) => { const g = t_(m); if (!g) return; const r = g.querySelector("rect"); r.setAttribute("fill", on ? (svart(m) ? "#ffd23f" : COL[navn(m)[0]]) : svart(m) ? "#2b2740" : "#fff"); g.setAttribute("transform", on ? "translate(0 3)" : ""); };
    function ring(m) { if (rolig()) return; const r = document.createElementNS("http://www.w3.org/2000/svg", "circle"); r.setAttribute("cx", K.x(m)); r.setAttribute("cy", svart(m) ? 60 : 110); r.setAttribute("r", 10); r.setAttribute("class", "scring"); r.setAttribute("stroke", svart(m) ? "#ffd23f" : COL[navn(m)[0]]); ringer.append(r); setTimeout(() => r.remove(), 700); }
    const pos = { h: null, v: null }, tw = {}; const tegnHd = lys => { hd.innerHTML = ["v", "h"].map(k => (pos[k] ? TEGN.hand(pos[k].t, k, { lys: (lys && lys[k]) || [], b: 24 }) : "")).join(""); };
    function flytt(k, til, ms, under, ferdig) { const fra = pos[k]; if (!fra || rolig() || !ms) { pos[k] = { t: til, under }; tegnHd(); if (ferdig) ferdig(); return; } const t0 = performance.now(), a = fra.t, nr = (tw[k] = (tw[k] || 0) + 1); (function r() { if (c.dod || nr !== tw[k]) return; const q = Math.min(1, (performance.now() - t0) / ms), e = q * (2 - q); pos[k] = { t: til.map((x, i) => [a[i][0] + (x[0] - a[i][0]) * e, a[i][1] + (x[1] - a[i][1]) * e]), under }; tegnHd(); if (q < 1) requestAnimationFrame(r); else if (ferdig) ferdig(); })(); }
    if (p.buer && P) P.steg.forEach((s, i) => { const n = P.steg[i + 1]; if (!n) return; const a = K.x(s.toner[0].m), b = K.x(n.toner[0].m), d = Math.abs(n.toner[0].m - s.toner[0].m), g = document.createElementNS("http://www.w3.org/2000/svg", "g"); g.setAttribute("class", "bue"); g.innerHTML = `<path d="M${a} -10Q${(a + b) / 2} -42 ${b} -10" fill="none" stroke="${d === 1 ? "#ff4f3b" : "currentColor"}" stroke-width="3"/><text x="${(a + b) / 2}" y="-32" font-size="17" text-anchor="middle" fill="${d === 1 ? "#ff4f3b" : "currentColor"}">${d === 1 ? "½" : d === 3 ? "1½" : "1"}</text>`; g.style.opacity = .15; g.dataset.i = i; pynt.append(g); });
    if (p.fra) { const a = K.x(midi(p.fra)), b = K.x(midi(p.til)), x0 = `<path d="M${a} -6Q${(a + b) / 2} -40 ${b} -6" fill="none" stroke="#ff4f3b" stroke-width="5" stroke-linecap="round"/><path d="M${b - 9} -14L${b} -4 ${b + 8} -15" fill="none" stroke="#ff4f3b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`; const runde = () => { paa(midi(p.fra), true); paa(midi(p.til), false); pynt.innerHTML = ""; lyd(c, p.fra, { lengde: .7 }); ring(midi(p.fra)); c.om(1000, () => { paa(midi(p.fra), false); pynt.innerHTML = x0; paa(midi(p.til), true); lyd(c, p.til, { lengde: 1 }); ring(midi(p.til)); }); }; c.om(300, runde); if (p.gjenta !== false) c.om(3200, runde); return; }
    if (p.lys) { const l = p.lys.split(" ").map(midi), et = p.en !== false; let i = 0; const st = () => { if (et && i < l.length) { paa(l[i], true); ring(l[i]); lyd(c, l[i], { lengde: .5 }); i++; c.om(p.ms || 520, st); } }; if (et) c.om(400, st); else c.om(400, () => l.forEach(m => paa(m, true))); if (!P) return; }
    if (!P2) return;
    const spb = 60 / (p.bpm || 80); let i = 0;
    const settHand = (s, ms, ferdig) => { ["h", "v"].forEach(k => { const t = s.toner.filter(x => x.h === k); if (!t.length || !t.some(x => x.f)) return; const til = finger(K, t, k); if (!til) return; const g = pos[k]; const enkel = t.length === 1 && t[0].f, samme = g && enkel && Math.abs(g.t[t[0].f - 1][0] - K.x(t[0].m)) < 4; if (samme) { const n = g.t.map((x, q) => (q === t[0].f - 1 ? [x[0], til[q][1]] : x)); pos[k] = { t: n }; tegnHd(); return; }
      if (g && enkel && t[0].f === 1 && p.tommel !== false) { const mid = g.t.map((x, q) => (q === 0 ? til[0] : x)); flytt(k, mid, ms * .5, true, () => flytt(k, til, ms * .5, true)); } else flytt(k, til, ms); }); };
    if (medHand) { settHand(P2.steg[0], 0); ["h", "v"].forEach(k => { const f = P2.steg.find(s => s.toner.some(t => t.h === k)); if (f && !pos[k]) settHand({ toner: f.toner.filter(t => t.h === k) }, 0); }); tegnHd(); }
    const neste = () => {
      const s = P2.steg[i]; if (!s) { if (ark) ark.naa(P2.steg.length, 0); if (p.igjen) c.om(900, () => { i = 0; neste(); }); return; } if (ark) { ark.naa(i, 0); ark.vis(i); }
      const lys = { h: [], v: [] }; s.toner.forEach(t => { paa(t.m, true); ring(t.m); lyd(c, t.m, { lengde: t.d * spb * (p.kort ? .3 : .9), styrke: p.styrke ? p.styrke[i % p.styrke.length] : .65 }); if (t.f) lys[t.h].push(t.f); c.om(t.d * spb * (p.kort ? 300 : 900), () => paa(t.m, false)); });
      if (medHand) { ["h", "v"].forEach(k => { if (pos[k] && lys[k].length) pos[k] = { t: pos[k].t.map((q, n) => (lys[k].includes(n + 1) ? [q[0], q[1] + 7] : q)), under: pos[k].under }; }); tegnHd(lys); c.om(Math.min(260, s.d * spb * 500), () => { ["h", "v"].forEach(k => { if (pos[k] && lys[k].length) pos[k] = { t: pos[k].t.map((q, n) => (lys[k].includes(n + 1) ? [q[0], q[1] - 7] : q)) }; }); tegnHd(); const n = P2.steg[i]; if (n) settHand(n, Math.min(420, s.d * spb * 450)); }); }
      if (p.buer) pynt.querySelectorAll(".bue").forEach(b => { b.style.opacity = +b.dataset.i < i ? 1 : .15; });
      i++; c.om(s.d * spb * 1000, neste);
    };
    c.om(p.vent || 550, neste); return () => { if (ark) ark.stopp(); };
  }

  /* ---------- Hender ---------- */
  function hand(el, p, c) { const h = p.h || "b", l = p.lys || [1, 2, 3, 4, 5]; let i = -1; const vis = () => { const f = i < 0 ? [] : [l[i % l.length]]; el.innerHTML = OVELSE.haender({ h: f, v: f }, h); }; vis(); const st = () => { i++; if (i >= l.length * (p.runder || 1)) { i = -1; vis(); return; } vis(); if (h !== "v") lyd(c, [60, 62, 64, 65, 67][l[i % l.length] - 1], { lengde: .4 }); if (h !== "h") lyd(c, [55, 53, 52, 50, 48][l[i % l.length] - 1], { lengde: .4 }); c.om(p.ms || 800, st); }; c.om(500, st); }

  /* ---------- Notelinjene ---------- */
  function linjer(el, p, c) {
    // p.hva: "linjer" | "rom" | "G" | "F" | "C" | "system"
    const y = i => 150 - i * 24, B = 420, st = i => `<path class="li" data-l="${i}" d="M20 ${y(i)}H${B - 20}" stroke="${INK}" stroke-width="3.500"/>`; let s = [0, 1, 2, 3, 4].map(st).join("");
    const GN = ARK.bilde({ takt: "4/4", h: "r:4" }, { rad: false, utenTakt: true, utenSlutt: true });
    el.innerHTML = svg(`0 0 ${B} 210`, `<rect x="2" y="2" width="${B - 4}" height="206" rx="18" fill="#fffdf7" stroke="${INK}" stroke-width="3"/><g ${FONT}>${s}<g class="mer"></g></g>`, "linjer"); const mer = el.querySelector(".mer"), leg = h => { mer.insertAdjacentHTML("beforeend", h); };
    if (p.hva === "linjer") [0, 1, 2, 3, 4].forEach(i => c.om(300 + i * 480, () => { leg(`<g class="inn"><circle cx="${60 + i * 76}" cy="${y(i)}" r="15" fill="${Object.values(COL)[i]}" stroke="${INK}" stroke-width="3"/><text x="${60 + i * 76}" y="${y(i) + 7}" font-size="20" text-anchor="middle" fill="${INK}">${i + 1}</text></g>`); lyd(c, [64, 67, 71, 74, 77][i], { lengde: .4 }); }));
    else if (p.hva === "rom") [0, 1, 2, 3].forEach(i => c.om(300 + i * 480, () => { leg(`<g class="inn"><circle cx="${76 + i * 88}" cy="${y(i) - 12}" r="11.500" fill="${Object.values(COL)[i + 2]}" stroke="${INK}" stroke-width="3"/><text x="${76 + i * 88}" y="${y(i) - 6}" font-size="17" text-anchor="middle" fill="${INK}">${i + 1}</text></g>`); lyd(c, [65, 69, 72, 76][i], { lengde: .4 }); }));
    else {
      const G = p.hva === "G", ln = G ? 1 : 3, f = G ? COL.G : COL.F, n = G ? "G4:1" : "F3:1";
      leg(`<g class="nok">${TEGN.nest(ARK.bilde({ takt: "4/4", [G ? "h" : "v"]: n }, { rad: false, bokstaver: false, farger: true, finger: false, utenTakt: true, utenSlutt: true }).replace(/<path d="M\d+ [\d.]+H[\d.]+" stroke[^>]*>/g, ""), 0, 0, 1)}</g>`); mer.innerHTML = "";
      const gn = G ? `<g transform="translate(74 ${y(1)}) scale(2.4)"><path d="M1.5 4.2C-4.6 6.6-8.4 1.6-6.6-3.4-4.6-8.8 3.4-10.2 8.4-6 14.6-.8 11.6 10 1.6 10.4-9.4 10.8-16 2-14.4-8.4-12.6-19.6 2.6-25.8 6.4-36.4 8.4-42.4 6.6-49.6 3.4-49.6-1-49.6-3-41.4-1.4-31.4L5 14.6C6.2 22.4 2 26.4-2.6 25.6" fill="none" stroke="${INK}" stroke-width="2.7" stroke-linecap="round"/><circle cx="-3" cy="21.8" r="4" fill="${INK}"/></g>` : `<g transform="translate(66 ${y(3)}) scale(2.4)"><path d="M-8 .5C-9-6-4-9.6 1.5-9.5 8-9.4 11-5 10.5 1 9.8 11 1 19-10.5 24" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><circle cx="-5" cy="0" r="4.3" fill="${INK}"/><circle cx="17" cy="-5" r="2.3" fill="${INK}"/><circle cx="17" cy="5" r="2.3" fill="${INK}"/></g>`;
      leg(`<g class="inn">${gn}</g>`); c.om(900, () => { const l = el.querySelector(`.li[data-l="${ln}"]`); l.setAttribute("stroke", f); l.setAttribute("stroke-width", 8); }); c.om(1700, () => { leg(`<g class="inn"><ellipse cx="250" cy="${y(ln)}" rx="18" ry="14" fill="${f}" stroke="${INK}" stroke-width="3"/><text x="250" y="${y(ln) + 7}" font-size="19" text-anchor="middle" fill="${INK}">${G ? "G" : "F"}</text></g>`); lyd(c, G ? 67 : 53, { lengde: 1.2 }); });
    }
  }
  /* ---------- Noter som hopper på plass ---------- */
  function ark(el, p, c) {
    el.innerHTML = '<div class="sc-ark hel"></div>'; const s = { takt: "4/4", tempo: 84, ...p }, P = tolk(s), a = ARK.lag(el.firstChild, P, { rad: false, finger: false, skjul: p.skjul !== false, maks: 2.6, utenTakt: !p.takt, system: p.system, ...(p.valg || {}) }); let i = 0; const spb = 60 / (p.bpm || s.tempo);
    const st = () => { const x = P.steg[i]; if (!x) { a.naa(P.steg.length, 0); return; } a.vis(i); a.naa(i, 0); x.toner.forEach(t => lyd(c, t.m, { lengde: t.d * spb * (s.stak ? .3 : .92), styrke: p.styrke ? p.styrke[i % p.styrke.length] : .65 })); i++; c.om(x.d * spb * 1000, st); }; c.om(500, st); return () => a.stopp();
  }

  /* ---------- Lyd som bølger ---------- */
  function bolger(el, p, c) {
    // p.l: [[tekst, dyr, tone, amplitude 0–1, bølgelengde i piksler, sekunder]]
    el.innerHTML = `<div class="sc-bolger">${p.l.map(([t, d]) => `<div class="bo-rad"><span class="bd">${{ bjorn: TEGN.BJORN(), fugl: TEGN.FUGL(), love: TEGN.dyr("lion", "#ffc23a", "#d9781e"), mus: TEGN.dyr("mouse", "#c9c3dc"), frosk: TEGN.dyr("frog", "#3cc46b") }[d]}</span><svg viewBox="0 0 300 70" preserveAspectRatio="none"><path fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/></svg><b>${t}</b></div>`).join("")}</div>`;
    const st = [...el.querySelectorAll(".bo-rad>svg path")]; let akt = -1, t0 = 0; const tegn = (i, f, til) => { const [, , , a, w] = p.l[i]; let d = "M4 35"; for (let x = 4; x <= Math.max(5, til); x += 3) d += `L${x} ${(35 + Math.sin((x - f) / w * 6.283) * a * 30).toFixed(1)}`; st[i].setAttribute("d", d); };
    p.l.forEach((_, i) => tegn(i, 0, 5)); const neste = () => { akt++; if (akt >= p.l.length) { akt = -1; if (p.igjen !== false && !c.runde2) { c.runde2 = 1; c.om(1200, neste); } return; } const x = p.l[akt]; t0 = performance.now(); el.querySelectorAll(".bo-rad").forEach((r, i) => r.classList.toggle("naa", i === akt)); lyd(c, x[2], { lengde: x[5] || 1, styrke: x[3] }); const i = akt; if (rolig()) tegn(i, 0, Math.min(296, 296 * Math.min(1, (x[5] || 1)))); c.om((x[5] || 1) * 1000 + 700, neste); };
    let raf = 0; if (!rolig()) (function r() { raf = requestAnimationFrame(r); if (akt < 0) return; const t = (performance.now() - t0) / 1000, L = p.l[akt][5] || 1; tegn(akt, t * 90, Math.min(296, 296 * Math.min(t / .25, 1) * Math.min(1, L)) * (t > L ? Math.max(0, 1 - (t - L) / .4) : 1)); })(); c.om(400, neste); return () => cancelAnimationFrame(raf);
  }

  /* ---------- Slagene i takten ---------- */
  function puls(el, p, c) {
    const T = p.takt || 4, n = p.n || T * 2, spb = 60 / (p.bpm || 80), l = p.slag || null; el.innerHTML = `<div class="sc-puls">${Array.from({ length: n }, (_, i) => `${i && i % T === 0 ? '<span class="strek"></span>' : ""}<span class="ps${i % T === 0 ? " en" : ""}${l && !l[i % l.length] ? " tom" : ""}">${l && !l[i % l.length] ? "hysj" : (i % T) + 1}</span>`).join("")}</div>`;
    const s = [...el.querySelectorAll(".ps")]; let i = 0; const st = () => { s.forEach((x, k) => x.classList.toggle("naa", k === i % n)); if (c.lyd) { if (!l || l[i % l.length]) PIANO.tromme(0, i % T === 0 ? .9 : .45); PIANO.klikk(i % T === 0); } i++; if (i < n * (p.runder || 2)) c.om(spb * 1000, st); else c.om(spb * 1000, () => s.forEach(x => x.classList.remove("naa"))); }; c.om(500, st);
  }

  /* ---------- Lange og korte noter: klosser som fylles ---------- */
  function verdi(el, p, c) {
    // p.d: lengdene, negative er pauser
    const spb = 60 / (p.bpm || 76), sum = p.d.reduce((a, x) => a + Math.abs(x), 0), U = 640 / Math.max(4, sum); let x = 0;
    const note = d => { const P = { takt: "4/4", h: d < 0 ? "r:" + -d : "B4:" + d }; return ARK.bilde(P, { rytme: true, rad: false, farger: false, bokstaver: false, utenTakt: true, utenSlutt: true, ta: false, luft: 0 }); };
    el.innerHTML = `<div class="sc-verdi" style="--n:${p.d.length}">${p.d.map((d, i) => { const w = Math.abs(d) * U; x += w; return `<div class="vb" style="flex:${Math.abs(d)} 1 0"><div class="vn">${note(d)}</div><div class="vk${d < 0 ? " pause" : ""}"><i></i><b>${{ .5: "½", 1: "1", 1.5: "1½", 2: "2", 3: "3", 4: "4", .25: "¼", .75: "¾" }[Math.abs(d)] || ""}</b></div><small>${p.ord ? p.ord[i] || "" : ""}</small></div>`; }).join("")}</div>`;
    const b = [...el.querySelectorAll(".vk")]; let i = 0, r = 0; const st = () => { if (i >= p.d.length) { if (++r < (p.runder || 2)) { i = 0; b.forEach(k => k.classList.remove("full")); c.om(900, st); } return; } const d = p.d[i], k = b[i], ms = Math.abs(d) * spb * 1000; k.style.setProperty("--ms", ms + "ms"); void k.offsetWidth; k.classList.add("full"); if (d > 0) lyd(c, p.tone || 67, { lengde: d * spb * .92 }); i++; c.om(ms, st); }; c.om(500, st);
  }

  /* ---------- Inni pianoet ---------- */
  function hammer(el, p, c) {
    el.innerHTML = svg("0 0 420 210", `<rect x="2" y="2" width="416" height="206" rx="18" fill="#f1d9b8" stroke="${INK}" stroke-width="3"/><path class="streng" d="M70 46H390" stroke="#c98b2b" stroke-width="5" fill="none"/><g class="demper"><rect x="250" y="20" width="44" height="20" rx="5" fill="#7a5ad6" ${SW}/><rect x="254" y="38" width="36" height="7" rx="3" fill="#fff" ${SW}/></g><g class="hm"><path d="M150 150L160 74" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path d="M150 150L160 74" stroke="#a86a3d" stroke-width="4.500" stroke-linecap="round"/><ellipse cx="161" cy="70" rx="19" ry="12" fill="#ff4f3b" ${SW}/></g><g class="tg"><rect x="24" y="152" width="250" height="26" rx="6" fill="#fff" ${SW}/><circle cx="50" cy="165" r="8" fill="${COL.C}" stroke="${INK}" stroke-width="2"/></g><path d="M150 180L138 200H162Z" fill="${INK}"/>${p.pedal ? `<g class="pd"><path d="M330 184H392" stroke="${INK}" stroke-width="16" stroke-linecap="round"/><path d="M330 184H392" stroke="#ffcf3f" stroke-width="9" stroke-linecap="round"/></g>` : ""}<text ${FONT} x="205" y="116" font-size="17" text-anchor="middle" fill="${INK}" class="ht"></text>`, "hammer");
    const S = el.firstChild, t = s => { S.querySelector(".ht").textContent = s; }; let n = 0;
    const slag = () => { S.classList.remove("slaa"); void S.getBoundingClientRect(); S.classList.add("slaa"); lyd(c, 60, { lengde: p.pedal && n ? 3 : .8 }); t("Hammeren slår på strengen!"); c.om(p.pedal && n ? 2600 : 1100, () => { S.classList.remove("slaa"); t(p.pedal && n ? "" : "Demperen stopper lyden."); }); };
    if (!p.pedal) { c.om(500, slag); c.om(3000, slag); return; } c.om(400, slag); c.om(2600, () => { n = 1; S.classList.add("ped"); t("Pedalen løfter demperen."); }); c.om(3700, slag); c.om(7000, () => { S.classList.remove("ped"); t("Pedalen opp: stille."); });
  }

  /* ---------- Kroppen og hånda ---------- */
  function pianist(feil) {
    const kr = feil ? `<path d="M96 160Q70 110 118 84" stroke="${INK}" stroke-width="42" stroke-linecap="round" fill="none"/><path d="M96 160Q70 110 118 84" stroke="#ff9a1f" stroke-width="35" stroke-linecap="round" fill="none"/>` : `<path d="M92 160V84" stroke="${INK}" stroke-width="42" stroke-linecap="round"/><path d="M92 160V84" stroke="#3cc46b" stroke-width="35" stroke-linecap="round"/>`;
    const arm = feil ? "M112 100L150 128 176 108" : "M96 104L128 128 172 122", hode = feil ? [98, 26] : [50, 0];
    return `<rect x="168" y="60" width="66" height="150" rx="6" fill="#7a4b2a" ${SW}/><rect x="150" y="122" width="40" height="13" rx="3" fill="#fff" ${SW}/><path d="M176 60h50M178 40l30 16" ${SW} fill="none"/><rect x="58" y="174" width="72" height="13" rx="5" fill="#8a5a32" ${SW}/><path d="M68 188v24M120 188v24" ${SW}/>${kr}<path d="M100 168Q140 162 144 ${feil ? 200 : 186}" stroke="${INK}" stroke-width="22" stroke-linecap="round" fill="none"/><path d="M100 168Q140 162 144 ${feil ? 200 : 186}" stroke="#2f8cff" stroke-width="15" stroke-linecap="round" fill="none"/>${feil ? "" : `<rect x="126" y="196" width="42" height="16" rx="4" fill="#ffcf3f" ${SW}/>`}<path d="${arm}" stroke="${INK}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="${arm}" stroke="#f0b27a" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" fill="none"/><svg x="${hode[0]}" y="${hode[1]}" width="82" height="82" viewBox="0 0 100 100">${TEGN.kropp("fox", "#ff7a2f")}</svg>`;
  }
  const sittBilde = feil => svg("30 -4 212 220", pianist(feil), "sitt");
  function sitt(el, p) { el.innerHTML = p.begge ? `<div class="to"><figure>${sittBilde(true)}<figcaption class="nei">✕ Krum rygg</figcaption></figure><figure>${sittBilde(false)}<figcaption class="ja">✓ Rett rygg</figcaption></figure></div>` : `<div class="en">${sittBilde(!!p.feil)}</div>`; }
  // Hånda fra siden: flat, eller rund som om den holder en ball
  function rundBilde(flat) {
    const { HUD, HUD2, FURE, ERME } = TEGN.hud, st = `stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`, fure = d => `<path d="${d}" fill="none" stroke="${FURE}" stroke-width="1.800" stroke-linecap="round"/>`, negl = d => `<path d="${d}" fill="#fff0e8" stroke="${FURE}" stroke-width="1.500" stroke-linejoin="round"/>`;
    const erme = (y, v) => `<g transform="rotate(${v} 206 ${y})"><rect x="212" y="${y - 23}" width="60" height="46" fill="${ERME.h[0]}" ${st}/><rect x="203" y="${y - 26}" width="13" height="52" rx="6" fill="${ERME.h[1]}" ${st}/></g>`;
    const tangenter = `<rect x="10" y="118" width="220" height="24" rx="5" fill="#fff" ${SW}/><path d="M54 118v24M98 118v24M142 118v24M186 118v24" ${SW}/>`;
    const bak = d => [-20, -10].map((x, i) => `<path d="${d}" transform="translate(${x} ${i ? -1 : 1})" fill="${HUD2}" ${st}/>`).join("");
    if (flat) { const f = "M160 62C132 72 102 88 76 101 66 106 63 112 67 116 73 119 86 117 96 114 118 108 140 104 160 100Z";
      return svg("0 0 240 150", `${tangenter}${bak(f)}<path d="M212 60C192 56 174 57 152 66 124 77 98 91 74 103 65 108 63 113 67 116 73 119 86 117 96 114 118 108 140 104 158 101 178 99 196 98 212 96Z" fill="${HUD}" ${st}/><path d="M96 113C118 107 140 103 158 100 178 98 196 97 211 94L211 86C180 90 130 94 92 107Z" fill="${HUD2}" opacity=".7"/>${negl("M69 111C70 106 77 102 84 99 86 102 84 106 80 109 76 112 71 114 69 111Z")}${fure("M106 90q5 3 5 8M112 87q5 3 5 8M150 70q6 2 8 8")}<path d="M158 97C146 100 136 103 127 107 118 111 119 118 128 118 150 118 176 112 206 97L206 90 158 92Z" fill="${HUD}"/><path d="M158 99C146 101 136 103 127 107 118 111 119 118 128 118 150 118 176 112 204 97" fill="none" ${st}/>${erme(78, 0)}`, "rundhand"); }
    const f = "M150 36C114 36 94 54 87 82 83 97 82 108 86 114 90 119 101 119 103 112 104 100 108 88 117 80 126 73 140 72 150 74Z";
    return svg("0 0 240 150", `${tangenter}${bak(f)}<circle cx="127" cy="97" r="20" fill="#ff4f3b" ${SW}/><path d="M114 90q4 -7 11 -8" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"/><path d="M212 48C192 42 170 34 146 35 114 37 94 55 87 82 83 97 82 108 86 114 90 119 101 119 103 112 104 100 108 88 117 80 126 73 138 72 150 75 170 80 192 88 212 88Z" fill="${HUD}" ${st}/><path d="M103 111C104 100 108 88 117 80 126 73 138 72 150 75 170 80 192 88 211 87L211 78C190 80 172 72 152 66 134 62 118 66 108 78 100 88 97 100 97 114Z" fill="${HUD2}" opacity=".7"/>${negl("M85 99C82 105 82 111 86 113.500 90 114 92 109 92 104 92 100 88 97 85 99Z")}${fure("M94 71q6 0 9 4M97 65q6 0 9 4M131 40q7 2 9 8")}<path d="M166 78C155 80 147 88 142 97 136 107 135 113 139 116 144 119 152 116 155 109 160 101 176 99 203 88L203 80 166 72Z" fill="${HUD}"/><path d="M166 78.500C155 80 147 88 142 97 136 107 135 113 139 116 144 119 152 116 155 109 160 101 176 99 203 88" fill="none" ${st}/>${negl("M139 106C137 111 137 114 140 115 144 115 146 111 147 107 145 104 141 103 139 106Z")}${erme(68, 4)}`, "rundhand");
  }
  function rund(el, p) { el.innerHTML = p.begge ? `<div class="to"><figure>${rundBilde(true)}<figcaption class="nei">✕ Flate fingre</figcaption></figure><figure>${rundBilde(false)}<figcaption class="ja">✓ Som rundt en ball</figcaption></figure></div>` : `<div class="en">${rundBilde(!!p.flat)}</div>`; }

  /* ---------- Tegn og hva de betyr ---------- */
  function symbol(el, p, c) { el.innerHTML = `<div class="sc-symbol" data-n="${p.l.length}">${p.l.map(([s, t]) => `<div class="sy" style="opacity:.12"><span>${s}</span><b>${t}</b></div>`).join("")}</div>`; [...el.querySelectorAll(".sy")].forEach((x, i) => c.om(300 + i * (p.ms || 800), () => { x.style.opacity = 1; x.classList.add("inn"); const t = p.toner && p.toner[i]; if (t) [].concat(t).forEach(m => lyd(c, m, { lengde: .7, styrke: p.styrke ? p.styrke[i] : .65 })); })); }

  /* ---------- Dur og moll ---------- */
  function stemning(el, p, c) {
    const m = p.slag === "moll"; el.innerHTML = svg("0 0 420 190", `<rect width="420" height="190" rx="18" fill="${m ? "#5a6b9a" : "#a8dcff"}"/>${m ? `<g class="sky"><path d="M120 86Q96 84 98 62 104 42 126 46 136 22 164 30 190 30 194 52 218 54 214 76 208 88 190 86Z" fill="#c9d1e6" ${SW}/></g><g class="draaper" stroke="#8fcbff" stroke-width="5" stroke-linecap="round"><path d="M118 104l-6 18M146 104l-6 18M174 104l-6 18M202 104l-6 18M132 134l-6 18M160 134l-6 18M188 134l-6 18"/></g>` : `<g class="sol"><circle cx="150" cy="80" r="36" fill="#ffd23f" ${SW}/>${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<path d="M150 32V18" transform="rotate(${a} 150 80)" ${SW}/>`).join("")}</g>`}<path d="M0 164Q110 140 210 158T420 150V190H0Z" fill="${m ? "#3b4a6b" : "#8ad96b"}"/><g transform="translate(286 62)"><svg width="100" height="100" viewBox="0 0 100 100">${TEGN.kropp(m ? "dog" : "chick", m ? "#a9b8d6" : "#ffd23f", "#6b7ba0")}</svg></g><text ${FONT} x="336" y="46" font-size="30" text-anchor="middle" fill="${m ? "#fff" : INK}">${m ? "Moll" : "Dur"}</text>`, "stemning");
    const t = (p.toner || (m ? "A3 C4 E4" : "C4 E4 G4")).split(" "); t.forEach((x, i) => c.om(400 + i * 420, () => lyd(c, x, { lengde: .5 }))); c.om(400 + t.length * 420 + 100, () => t.forEach(x => lyd(c, x, { lengde: 1.8 })));
  }
  function kile(el, p, c) { const l = [["mouse", "#c9c3dc"], ["bunny", "#fff"], ["dog", "#e0b07a", "#8a5a32"], ["bear", "#b07a4a", "#e8c49a"], ["lion", "#ffc23a", "#d9781e"]], ned = p.ned ? l.slice().reverse() : l, v = [.12, .28, .48, .7, 1], vv = p.ned ? v.slice().reverse() : v, T = p.toner || [60, 62, 64, 65, 67]; el.innerHTML = `<div class="sc-kile"><div class="kd">${ned.map((d, i) => `<span style="--s:${.42 + (p.ned ? 4 - i : i) * .145}">${TEGN.dyr(...d)}</span>`).join("")}</div>${svg("0 0 400 40", p.ned ? `<path d="M10 4L390 20 10 36" fill="none" stroke="currentColor" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>` : `<path d="M390 4L10 20 390 36" fill="none" stroke="currentColor" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>`)}<b>${p.ned ? "Diminuendo: svakere og svakere" : "Crescendo: sterkere og sterkere"}</b></div>`; const s = [...el.querySelectorAll(".kd span")]; s.forEach((x, i) => c.om(500 + i * 560, () => { s.forEach(y => y.classList.toggle("naa", y === x)); lyd(c, T[i], { lengde: .5, styrke: vv[i] }); })); }
  function tempo(el, p, c) { const l = p.l || [["🐢", "Largo", 60], ["🚶", "Andante", 84], ["🐇", "Allegro", 132]]; el.innerHTML = `<div class="sc-tempo">${l.map(([e, t]) => `<div class="tr"><span>${e}</span><b>${t}</b><i></i></div>`).join("")}</div>`; const r = [...el.querySelectorAll(".tr")]; let k = 0; const st = () => { if (k >= l.length) return; r.forEach((x, i) => x.classList.toggle("naa", i === k)); const spb = 60 / l[k][2]; [60, 64, 67, 64, 60, 64, 67, 72].slice(0, 8).forEach((m, i) => c.om(i * spb * 500, () => { lyd(c, m, { lengde: spb * .5 }); r[Math.min(k, l.length - 1)].querySelector("i").style.setProperty("--p", (i + 1) / 8); })); const ms = 8 * spb * 500 + 500; c.om(ms, () => { k++; st(); }); }; c.om(500, st); }

  /* ---------- Bluesen: tolv takter ---------- */
  function blues(el, p, c) { const f = "C C C C F F C C G F C C".split(" "), G = { C: 48, F: 53, G: 55 }; el.innerHTML = `<div class="sc-blues">${f.map((a, i) => `<span class="b${a}"><small>${i + 1}</small>${a}</span>`).join("")}</div>`; const s = [...el.querySelectorAll("span")]; let i = 0; const st = () => { s.forEach((x, k) => x.classList.toggle("naa", k === i)); if (i >= 12) return; const g = G[f[i]]; [0, 4, 7, 4].forEach((d, k) => c.om(k * 210, () => lyd(c, g + d, { lengde: .2 }))); i++; c.om(860, st); }; c.om(400, st); }

  /* ---------- Frosken hopper på tangentene ---------- */
  function hopp(el, p, c) { const t = p.toner.split(" ").map(midi), [lo, hi] = KLAVER.omraade(Math.min(...t), Math.max(...t)), K = tangenter(lo, hi); el.innerHTML = `<div class="sc-kb">${svg(`-10 -92 ${K.W + 20} ${VH + 106}`, `<g ${FONT}>${K.s}<g class="frosk"><svg x="-30" y="-64" width="60" height="60" viewBox="0 0 100 100">${TEGN.kropp("frog", "#3cc46b")}</svg></g></g>`)}</div>`; const f = el.querySelector(".frosk"), paa = (m, on) => { const g = el.querySelector(`.sk[data-m="${m}"]`); if (g) g.querySelector("rect").setAttribute("fill", on ? (svart(m) ? "#ffd23f" : COL[navn(m)[0]]) : svart(m) ? "#2b2740" : "#fff"); }; const sett = (x, y) => f.setAttribute("transform", `translate(${x} ${y})`); let i = 0; sett(K.x(t[0]), 0);
    const st = () => { if (i >= t.length) return; const m = t[i], a = i ? K.x(t[i - 1]) : K.x(m), b = K.x(m), t0 = performance.now(), ms = rolig() ? 0 : 320; (function r() { if (c.dod) return; const q = ms ? Math.min(1, (performance.now() - t0) / ms) : 1; sett(a + (b - a) * q, -Math.sin(q * Math.PI) * (12 + Math.abs(b - a) * .28)); if (q < 1) requestAnimationFrame(r); else { t.forEach(y => paa(y, y === m)); lyd(c, m, { lengde: .6 }); } })(); i++; c.om(p.ms || 850, st); }; c.om(400, st); }

  /* ---------- Fuglen og bjørnen ---------- */
  function dyr(el, p, c) { const F = { fugl: TEGN.FUGL, bjorn: TEGN.BJORN, rev: () => TEGN.dyr("fox", "#ff7a2f"), ugle: () => TEGN.dyr("owl", "#9b7653"), katt: () => TEGN.dyr("cat", "#ff9a1f"), frosk: () => TEGN.dyr("frog", "#3cc46b"), love: () => TEGN.dyr("lion", "#ffc23a", "#d9781e"), mus: () => TEGN.dyr("mouse", "#c9c3dc"), sau: () => TEGN.dyr("sheep", "#f3d9c2", "#fff"), pingvin: () => TEGN.dyr("penguin", "#3d4a78"), panda: () => TEGN.dyr("panda", "#fff") }, l = p.l || ["bjorn", "fugl"]; el.innerHTML = `<div class="sc-dyr">${l.map((d, i) => `<span style="--i:${i}">${F[d]()}</span>`).join("")}${p.stort ? `<b>${p.stort}</b>` : ""}</div>`; let k = 0; (p.toner || "").split(" ").filter(Boolean).forEach((t, i) => c.om(400 + i * (p.ms || 260), () => { t.split("+").forEach(x => lyd(c, x, { lengde: .5 })); const s = el.querySelectorAll(".sc-dyr span"), e = s[k++ % s.length]; e.classList.remove("hopp"); void e.offsetWidth; e.classList.add("hopp"); })); }
  function konsert(el, p, c) { el.innerHTML = `<div class="sc-konsert">${svg("0 0 420 210", `<rect width="420" height="210" rx="18" fill="#3a1d4d"/><path d="M0 0H420V30Q386 52 350 30 314 52 278 30 242 52 210 30 178 52 142 30 106 52 70 30 34 52 0 30Z" fill="#d8322a" ${SW}/><path d="M0 0H52Q60 110 24 178H0ZM420 0H368Q360 110 396 178H420Z" fill="#d8322a" ${SW}/><path d="M24 172H396L420 210H0Z" fill="#b8793f" ${SW}/><ellipse cx="210" cy="176" rx="120" ry="14" fill="#ffe08a" opacity=".55"/><g transform="translate(212 74)"><rect x="0" y="28" width="86" height="70" rx="6" fill="${INK}"/><rect x="-14" y="58" width="30" height="9" rx="3" fill="#fff" ${SW}/><path d="M4 28L62 2 84 28Z" fill="#2b2740" ${SW}/></g><svg x="128" y="66" width="88" height="88" viewBox="0 -8 100 108">${TEGN.kropp("fox", "#ff7a2f") + TEGN.HATT[2]("#fff")}</svg><rect x="146" y="150" width="50" height="10" rx="4" fill="#8a5a32" ${SW}/>`)}<div class="publ">${["bear", "chick", "frog", "bunny", "owl", "pig"].map((d, i) => `<span style="--i:${i}">${TEGN.dyr(d, ["#b07a4a", "#5ab0ff", "#3cc46b", "#fff", "#9b7653", "#ffa3c8"][i], ["#e8c49a", , , , , "#ff7aa8"][i])}</span>`).join("")}</div></div>`; ["C4", "E4", "G4", "C5"].forEach((t, i) => c.om(400 + i * 180, () => lyd(c, t, { lengde: .5 }))); }

  const S = { klaver, hand, linjer, ark, bolger, puls, verdi, hammer, sitt, rund, symbol, stemning, kile, tempo, blues, hopp, dyr, konsert };
  function kjor(el, sc, { lyd: l = true } = {}) {
    const [n, p] = Array.isArray(sc) ? [sc[0], sc[1] || {}] : [sc, {}], tider = new Set(), c = { lyd: l, dod: false, om(ms, f) { const id = setTimeout(() => { tider.delete(id); if (!c.dod) f(); }, ms); tider.add(id); return id; } };
    if (!S[n]) throw new Error("Ukjent scene: " + n);
    el.className = "scene sc-" + n + "-b"; el.innerHTML = ""; const r = S[n](el, p, c);
    return () => { c.dod = true; tider.forEach(clearTimeout); if (typeof r === "function") r(); PIANO.stille(); el.innerHTML = ""; };
  }
  // Et lite bilde av tangentene, der noen er farget
  function mini(lo, hi, lys) { const K = tangenter(midi(lo), midi(hi)), d = document.createElement("div"); d.innerHTML = svg(`-10 -12 ${K.W + 20} ${VH + 24}`, `<g ${FONT}>${K.s}</g>`, "minikb"); lys.map(midi).forEach(m => { const g = d.querySelector(`.sk[data-m="${m}"]`); if (g) g.querySelector("rect").setAttribute("fill", svart(m) ? "#ffd23f" : COL[navn(m)[0]]); }); return d.innerHTML; }
  return { kjor, S, sittBilde, rundBilde, mini };
})();
