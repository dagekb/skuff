/* ============================================================
   Pianoboka: notearket, med fargeraden rett under notene

   Høyre hånd (h) står i G-nøkkel, venstre (v) i F-nøkkel, og begge sammen i et dobbelt system med klamme. Fargeboblene
   ligger i samme tegning som notene, rett under hver sin note, så de to aldri kan komme i utakt.

     const a = ARK.lag(el, MUSIKK.tolk(sang), valg)
     a.naa(i)       steget man er på (kolonnen lyser), og arket følger med. a.naa(0) er helt til venstre.
     a.feil(i), a.vis(i) (viser en skjult note), a.tid(slag) (flytter streken i takt), a.x(i), a.stopp()
     ARK.bilde(P, valg)     samme tegning som én SVG, til kort og forklaringer
   valg: farger, bokstaver, finger, rad, ord, akk (akkordnavn), rytme (én linje), skjul (notene er «?» til de er spilt),
         vedTrykk(steg), maks (største forstørrelse), navn (navnet på noten under systemet)
   Vanlig noteark med mange linjer ligger i js/noteblad.js og bruker tegn() herfra, én gang per linje (bredde, linje, linjeslutt).

   Trinn telles fra C0 (C4 = 28). G-nøkkel: E4 = 30 er nederste linje. F-nøkkel: G2 = 18 er nederste linje.
   ============================================================ */
const ARK = (() => {
  const INK = "#1d1a2f", KRYSS = ["F", "C", "G", "D", "A", "E", "B"], BESS = ["B", "E", "A", "D", "G", "C", "F"];
  const FORTEGN = { h: { k: [38, 35, 39, 36, 33, 37, 34], b: [34, 37, 33, 36, 32, 35, 31] }, v: { k: [24, 21, 25, 22, 19, 23, 20], b: [20, 23, 19, 22, 18, 21, 17] } };
  const BUNN = { h: 30, v: 18 };   // trinnet på nederste linje
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const { COL, trinn, vis: visN } = MUSIKK, er = (a, b) => Math.abs(a - b) < .02;
  // G-nøkkelen, tegnet rundt G-linjen i (0,0). F-nøkkelen, tegnet rundt F-linjen.
  const GN = `<path d="M1.5 4.2C-4.6 6.6-8.4 1.6-6.6-3.4-4.6-8.8 3.4-10.2 8.4-6 14.6-.8 11.6 10 1.6 10.4-9.4 10.8-16 2-14.4-8.4-12.6-19.6 2.6-25.8 6.4-36.4 8.4-42.4 6.6-49.6 3.4-49.6-1-49.6-3-41.4-1.4-31.4L5 14.6C6.2 22.4 2 26.4-2.6 25.6" fill="none" stroke="${INK}" stroke-width="2.7" stroke-linecap="round"/><circle cx="-3" cy="21.8" r="4" fill="${INK}"/>`;
  const FN = `<path d="M-8 .5C-9-6-4-9.6 1.500-9.500 8-9.400 11-5 10.500 1 9.800 11 1 19-10.500 24" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><circle cx="-5" cy="0" r="4.300" fill="${INK}"/><circle cx="17" cy="-5" r="2.300" fill="${INK}"/><circle cx="17" cy="5" r="2.300" fill="${INK}"/>`;

  // Lengden som notetegn: { hode: "hel"|"halv"|"full", hals, flagg, prikk }
  function verdi(d) {
    const V = [[6, "hel", 0, 1], [4, "hel", 0, 0], [3, "halv", 0, 1], [2, "halv", 0, 0], [1.5, "full", 0, 1], [1, "full", 0, 0], [.75, "full", 1, 1], [.5, "full", 1, 0], [.375, "full", 2, 1], [.25, "full", 2, 0], [.125, "full", 3, 0], [1 / 3, "full", 1, 0], [2 / 3, "full", 0, 0], [1 / 6, "full", 2, 0]];
    const v = V.find(x => er(x[0], d)); return v ? { hode: v[1], hals: v[1] !== "hel", flagg: v[2], prikk: v[3], ok: true } : { hode: d >= 4 ? "hel" : d >= 2 ? "halv" : "full", hals: d < 4, flagg: d < 1 ? 1 : 0, prikk: 0, ok: false };
  }
  // Lengder som ikke finnes som én note (2,5 slag og slikt), deles i to med bindebue mellom. I 6/8 deles de ved de store slagene.
  function delOpp(e, P) {
    if (verdi(e.d).ok) return [e]; const inn = (e.t - (P.op ? P.op - P.L : 0)) % P.L, tre = P.slagN === 8 && P.slagT % 3 === 0; let a = 0;
    if (tre) { const til = 1.5 - inn % 1.5; a = [3, 1.5].find(x => er(til, 1.5) && x < e.d && verdi(e.d - x).ok) || (til < e.d && verdi(til).ok && verdi(e.d - til).ok ? til : 0); }
    if (!a) a = (e.pause && !er(inn % 1, 0) ? [.5, .25, 1] : [4, 3, 2, 1.5, 1, .5]).find(x => x < e.d && verdi(e.d - x).ok); if (!a) return [e];
    return [{ ...e, d: a, hele: e.d }, { ...e, t: MUSIKK.rund(e.t + a), d: e.d - a, bind: true, ord: "", fra: e.t }];
  }
  // En tone som varer over taktstreken, skrives som to noter med bindebue. Den andre har «bind» og «fra» (der tonen begynte).
  function delTakt(e, P) {
    const st = k => (k <= 0 ? 0 : P.op ? P.op + (k - 1) * P.L : k * P.L), ut = []; let t = e.t, d = e.d, k = e.takt;
    while (t + d > st(k + 1) + .02 && ut.length < 12) { const a = MUSIKK.rund(st(k + 1) - t); ut.push(ut.length ? { ...e, t, d: a, takt: k, bind: true, ord: "", fra: e.t, over: true } : { ...e, d: a, hele: e.d, over: true }); t = MUSIKK.rund(st(k + 1)); d = MUSIKK.rund(d - a); k++; }
    ut.push(ut.length ? { ...e, t, d, takt: k, bind: !e.pause, ord: "", fra: e.t } : e); return ut;
  }
  function pause(x, y, d) {   // y = midtlinjen
    if (d >= 4) return `<rect x="${x - 7}" y="${y - 10}" width="14" height="5.500" fill="${INK}"/>`;
    if (d >= 2) return `<rect x="${x - 7}" y="${y - 5.5}" width="14" height="5.500" fill="${INK}"/>` + (er(d, 3) ? `<circle cx="${x + 12}" cy="${y - 5}" r="2" fill="${INK}"/>` : "");
    if (d >= 1) return `<path d="M${x - 3} ${y - 14}l7 8-5 7 6 8c-6-3-10 0-5 6" fill="none" stroke="${INK}" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/>` + (er(d, 1.5) ? `<circle cx="${x + 10}" cy="${y - 5}" r="2" fill="${INK}"/>` : "");
    const en = (px, py) => `<circle cx="${px - 3}" cy="${py - 5}" r="2.700" fill="${INK}"/><path d="M${px - 3} ${py - 4}q6 1 8-3" fill="none" stroke="${INK}" stroke-width="2"/>`;
    return en(x, y) + `<path d="M${x + 5} ${y - 7}l-5 ${d < .4 ? 25 : 17}" stroke="${INK}" stroke-width="2"/>` + (d < .4 ? en(x - 2.5, y + 9) : "") + (er(d, .75) ? `<circle cx="${x + 10}" cy="${y - 5}" r="2" fill="${INK}"/>` : "");
  }

  function tegn(P, valg) {
    const v = { farger: true, bokstaver: true, finger: true, rad: true, ord: true, ...valg }, ry = !!v.rytme, L = P.L;
    const hender = ry ? ["h"] : v.system ? ["h", "v"] : [P.h.length ? "h" : null, P.v.length ? "v" : null].filter(Boolean); if (!hender.length) hender.push("h");
    const fort = ry ? 0 : (P.s && P.s.toneart) || 0, faste = {};
    (fort > 0 ? KRYSS.slice(0, fort) : BESS.slice(0, -fort)).forEach(b => { faste[b] = fort > 0 ? "#" : "b"; });
    const steg = new Map(P.steg.map(s => [s.t, s.i])), del = e => (ry || e.delt ? [e] : delTakt(e, P)).flatMap(x => delOpp(x, P)), ev = { h: P.h.flatMap(del), v: P.v.flatMap(del) }, akkord = {}; let harOrd = false;
    for (const h of hender) akkord[h] = Math.max(1, ...ev[h].map(e => e.toner.length));
    // Trinn, fortegn og retning på halsen
    for (const h of hender) {
      let takt = -1, loep = {};
      for (const e of ev[h]) {
        if (e.takt !== takt) { takt = e.takt; loep = {}; }
        if (e.ord) harOrd = true;
        e.v = verdi(e.d); e.i = e.si !== undefined ? e.si : steg.get(e.bind ? e.fra : e.t);
        e.q = e.toner.map(x => { const p = ry ? 34 : trinn(x.n), d = MUSIKK.del(x.n), gj = loep[p] !== undefined ? loep[p] : faste[d.b] || ""; let f = ""; if (!ry && gj !== d.f) { loep[p] = d.f; f = d.f || "n"; } return { x, p, f, b: d.b }; });
        if (e.pause) continue;
        const ps = e.q.map(q => q.p), mid = BUNN[h] + 4; e.hoy = Math.max(...ps); e.lav = Math.min(...ps);
        e.opp = ry || (e.hoy + e.lav) / 2 < mid; e.sek = e.q.some((q, i) => i && q.p - e.q[i - 1].p === 1); e.fort = e.q.filter(q => q.f).length;
      }
    }
    const B = v.bokstaver ? 1 : 0, rx = B ? 7.8 : 6.7, ryy = B ? 6.1 : 5;
    /* ---- Vannrett: én kolonne for hvert tidspunkt i hver takt ---- */
    const antT = Math.max(1, P.takter, ...hender.flatMap(h => ev[h].map(e => e.takt + 1))), takter = Array.from({ length: antT }, () => new Set());
    for (const h of hender) for (const e of ev[h]) takter[e.takt] && takter[e.takt].add(e.t);
    const kx = new Map(), streker = [], luft = v.luft === undefined ? 6 : v.luft; const start = k => k <= 0 ? 0 : P.op ? P.op + (k - 1) * L : k * L;
    const paa = (h, t) => ev[h].find(e => e.t === t);
    const forsteK = [], kol = takter.map((s, k) => {
      const ts = [...s].sort((a, b) => a - b), slutt = Math.min(P.slutt, start(k + 1));
      return ts.map((t, i) => {
        const d = (i + 1 < ts.length ? ts[i + 1] : slutt) - t, es = hender.map(h => paa(h, t)).filter(Boolean);
        const f = Math.max(0, ...es.map(e => e.fort || 0)), sek = es.some(e => e.sek), foran = (f ? 11 + (f > 1 ? 7 : 0) : 0) + (sek ? 4 : 0);
        const ord = Math.max(0, ...es.map(e => (v.ord && e.ord ? e.ord.length * 7.4 + 8 : 0))), bas = 25 + 15 * Math.log2(1 + Math.max(.2, d) * 2) - (d < .5 ? 4 : 0);
        return { t, w: Math.max(bas + foran + (sek ? 8 : 0), ord), inn: foran + (ord > bas + foran ? ord / 2 - 6 : 14) };
      });
    });
    // På et noteark med flere linjer strekkes takten så linjen fyller bredden (v.bredde)
    const sumW = kol.flat().reduce((a, q) => a + q.w, 0), strekk = v.bredde ? Math.max(.8, (v.bredde - luft - 4 - antT * 12) / sumW) : 1; let x = luft;
    kol.forEach(l => { x += 8; forsteK.push(x); l.forEach(q => { kx.set(q.t, x + q.inn); x += q.w * strekk; }); x += 4; streker.push(x); });
    const W = x + 4, tider = [...kx.keys()].sort((a, b) => a - b);
    const xt = t => { if (kx.has(t)) return kx.get(t); let i = 0; while (i < tider.length && tider[i] < t) i++; const a = i ? tider[i - 1] : 0, b = i < tider.length ? tider[i] : P.slutt, xa = i ? kx.get(a) : 6, xb = i < tider.length ? kx.get(b) : W - 4; return b > a ? xa + (xb - xa) * (t - a) / (b - a) : xb; };
    const slagL = P.slagN === 8 && P.slagT % 3 === 0 ? 1.5 : 1, bjelker = {};
    // Bjelker: åttedeler i samme slag henger sammen. q.ry = høyden målt fra trinn 0.
    for (const h of hender) {
      const gr = new Map(), grupper = []; let g = null; const y0 = p => -p * 5;
      ev[h].forEach(e => { const inn = e.t - start(e.takt) + (P.op && e.takt === 0 ? L - P.op : 0), s = Math.floor(inn / slagL + .001); if (!e.pause && e.v.flagg && g && g.s === s && g.k === e.takt) g.e.push(e); else { g = !e.pause && e.v.flagg ? { s, k: e.takt, e: [e] } : null; if (g) grupper.push(g); } });
      grupper.forEach(q => { if (q.e.length < 2) return; q.opp = ry || q.e.reduce((s, e) => s + e.hoy + e.lav, 0) / q.e.length / 2 < BUNN[h] + 4; const ys = q.e.map(e => (q.opp ? y0(e.hoy) - 30 : y0(e.lav) + 30)); q.ry = q.opp ? Math.min(...ys) : Math.max(...ys); q.e.forEach(e => { gr.set(e, q); e.opp = q.opp; }); });
      bjelker[h] = { gr, grupper };
    }
    /* ---- Loddrett ---- */
    const mål = {}; let y = 5;
    const akk = v.akk && P.s && P.s.akk ? String(P.s.akk).split("|").map(s => s.trim().split(/\s+/).filter(Boolean)) : null;
    if (akk) { mål.akk = y + 14; y += 20; }
    for (const h of hender) {
      const bu = BUNN[h], alle = ev[h].filter(e => !e.pause), yy = p => 40 - (p - bu) * 5;
      const bj = bjelker[h].grupper.filter(q => q.e.length > 1).map(q => ({ o: q.opp, y: 40 + bu * 5 + q.ry }));
      const bue = P.s && P.s.bue && h === hender[0] ? 11 : 0, topp = -bue + Math.min(h === "h" ? (akk ? -14 : -21) : -2, ...alle.map(e => (e.v.hals && e.opp ? Math.min(yy(e.hoy) - 34, 4) : yy(e.hoy) - 8)), ...bj.map(q => q.y - 3)), bunn = Math.max(h === "h" && hender.length > 1 ? 57 : 42, ...alle.map(e => (e.v.hals && !e.opp ? Math.max(yy(e.lav) + 34, 36) : yy(e.lav) + 8)), ...bj.map(q => q.y + 3));
      const fing = v.finger && !v.rad && alle.some(e => e.toner.some(q => q.f)), fh = fing ? 13 * akkord[h] : 0, m = mål[h] = {};
      if (h === "h" && fing) { m.f = y; y += fh; }
      m.y = y + (ry ? 34 : -topp) + 2; y = m.y + (ry ? 44 : bunn) + 4;
      if (h === "v" && fing) { m.f = y; y += fh; }
      if (v.rad && !ry) { m.rb = 27; m.r = y + 2; y += (m.rb + 3) * akkord[h] + 3; }
      if (v.navn && !v.rad && !ry) { m.navn = y + 13; y += 15 * akkord[h] + 3; }
      if (v.ord && ev[h].some(e => e.ord)) { m.ord = y + 12; y += 17; }
      if (h === hender[0] && P.s && (P.s.dyn || P.s.kile)) { m.dyn = y + 13; y += 18; }
      if (h === hender[hender.length - 1] && P.s && P.s.ped) { m.ped = y + 13; y += 18; }
      if (ry && v.ta !== false) { m.ta = y + 12; y += 17; }
      if (h === "h" && hender.length > 1) y += 5;
    }
    const H = Math.max(y + 3, ry ? 0 : mål[hender[hender.length - 1]].y + (hender[hender.length - 1] === "h" ? 60 : 44));
    const Y = (h, p) => mål[h].y + 40 - (p - BUNN[h]) * 5;
    /* ---- Den faste delen til venstre: nøkkel, fortegn og taktart ---- */
    const fb = ry ? 24 : 40 + Math.abs(fort) * 8.5 + (fort ? 6 : 0) + (v.linje && v.utenTakt ? 2 : 20) + (hender.length > 1 ? 8 : 0), x0 = hender.length > 1 ? 11 : 3; let fast = "";
    const linjer = (h, a, b) => (ry ? [2] : [0, 1, 2, 3, 4]).map(k => `<path d="M${a} ${mål[h].y + k * 10}H${b}" stroke="${INK}" stroke-width="1.100" opacity=".7"/>`).join("");
    for (const h of hender) {
      const m = mål[h]; fast += linjer(h, x0, fb);
      if (!ry) {
        fast += h === "h" ? `<g transform="translate(${x0 + 16} ${m.y + 30})">${GN}</g>` : `<g transform="translate(${x0 + 12} ${m.y + 10})">${FN}</g>`;
        const f = FORTEGN[h][fort > 0 ? "k" : "b"];
        for (let k = 0; k < Math.abs(fort); k++) fast += `<text x="${x0 + 37 + k * 8.5}" y="${Y(h, f[k]) + (fort > 0 ? 6.3 : 4.8)}" font-size="19" text-anchor="middle" fill="${INK}">${fort > 0 ? "♯" : "♭"}</text>`;
      }
      const tx = ry ? 12 : x0 + 41 + Math.abs(fort) * 8.5 + (fort ? 6 : 0);
      if (!v.utenTakt) fast += `<g font-size="24" font-weight="800" text-anchor="middle" fill="${INK}"><text x="${tx}" y="${m.y + 18.5}">${P.slagT}</text><text x="${tx}" y="${m.y + 38.5}">${P.slagN}</text></g>`;
    }
    if (hender.length > 1) {
      const a = mål.h.y, b = mål.v.y + 40, c = (a + b) / 2;
      fast += `<path d="M9 ${a}C2 ${a + 8} 8 ${c - 14} 1.500 ${c} 8 ${c + 14} 2 ${b - 8} 9 ${b}" fill="none" stroke="${INK}" stroke-width="2.600"/><path d="M${x0} ${a}V${b}" stroke="${INK}" stroke-width="1.600"/>`;
    }
    /* ---- Notene ---- */
    let ut = hender.map(h => linjer(h, 0, W)).join("");
    const fraY = mål[hender[0]].y, til = hender[hender.length - 1], tilY = mål[til].y + 40;
    streker.forEach((sx, k) => {
      const s = k === streker.length - 1 && !v.utenSlutt && !v.linjeslutt;
      const [a, b] = ry ? [fraY + 4, fraY + 36] : [fraY, tilY];
      if (k < streker.length - 1 || s || v.linjeslutt) ut += s ? `<path d="M${sx - 5} ${a}V${b}" stroke="${INK}" stroke-width="1.500"/><path d="M${sx} ${a}V${b}" stroke="${INK}" stroke-width="4"/>` : `<path d="M${sx} ${a}V${b}" stroke="${INK}" stroke-width="1.500"/>`;
    });
    // Uttrykk: dyn [[slag, "p"]], kile [[fra, til, "opp"|"ned"]], bue [[fra, til]], ped [[slag, "ned"|"opp"]]
    const X = P.s || {}, mh = mål[hender[0]];
    (X.dyn || []).forEach(([t, a]) => { ut += `<text x="${xt(t) - 4}" y="${mh.dyn}" font-size="18" font-weight="800" font-style="italic" font-family="Georgia,serif" fill="${INK}">${a}</text>`; });
    (X.kile || []).forEach(([a, b, r]) => { const xa = xt(a) + 10, xb = xt(b) - 6, c = mh.dyn - 5, [o, u] = r === "opp" ? [0, 6] : [6, 0]; ut += `<path d="M${xa} ${c - o}L${xb} ${c - u}M${xa} ${c + o}L${xb} ${c + u}" stroke="${INK}" stroke-width="2" stroke-linecap="round" fill="none"/>`; });
    (X.bue || []).forEach(([a, b]) => { const h = hender[0], l = ev[h].filter(e => !e.pause && e.t >= a && e.t <= b); if (!l.length) return; const xa = xt(a), xb = xt(l[l.length - 1].t), yb = Math.min(...l.map(e => (e.v.hals && e.opp ? Y(h, e.hoy) - 34 : Y(h, e.hoy) - 9))) - 2; ut += `<path d="M${xa} ${yb}Q${(xa + xb) / 2} ${yb - 11} ${xb} ${yb}Q${(xa + xb) / 2} ${yb - 7.5} ${xa} ${yb}Z" fill="${INK}" stroke="${INK}" stroke-width="1"/>`; });
    (X.ped || []).forEach(([t, a]) => { const m = mål[hender[hender.length - 1]]; ut += a === "ned" ? `<text x="${xt(t) - 8}" y="${m.ped}" font-size="15" font-weight="800" font-style="italic" font-family="Georgia,serif" fill="${INK}">Ped.</text>` : `<text x="${xt(t) - (X.ped.some(q => q[0] === t && q[1] === "ned") ? 27 : 8)}" y="${m.ped + 3}" font-size="18" fill="${INK}">✱</text>`; });
    if (akk) takter.forEach((_, k) => { const nr = (P.fra || 0) + k - (P.s.opptakt ? 1 : 0), a = nr >= 0 ? akk[nr] : null; if (!a) return; let t = start(k); a.forEach(x => { const [n, d] = x.split(":"), t0 = t; t += d ? +d : L / a.length; if (n === "N") return; ut += `<text class="akk" x="${xt(MUSIKK.rund(t0)) - 9}" y="${mål.akk}" font-size="16" font-weight="800" fill="#7a1fd0">${esc(MUSIKK.visAkkord(n))}</text>`; }); });
    for (const h of hender) {
      const m = mål[h];
      const { gr, grupper } = bjelker[h];
      grupper.forEach(q => { if (q.e.length > 1) q.y = Y(h, 0) + q.ry; });
      for (const e of ev[h]) {
        const cx = kx.get(e.t); let s = "";
        if (e.pause) { const hele = e.d >= L - .01 && takter[e.takt] && takter[e.takt].size && e.t === start(e.takt), px = hele ? (forsteK[e.takt] + streker[e.takt]) / 2 : cx; ut += `<g class="nt pause">${pause(px, m.y + 20, hele && !ry ? 4 : e.d)}${m.ta ? `<text x="${cx}" y="${m.ta}" font-size="13" font-weight="700" text-anchor="middle" fill="${INK}" opacity=".6">hysj</text>` : ""}</g>`; continue; }
        const q = gr.get(e), opp = e.opp, sgn = opp ? 1 : -1;
        // To nabotoner i samme akkord må stå på hver sin side av halsen
        let sist = null; const rekke = opp ? e.q : e.q.slice().reverse(); rekke.forEach(n => { n.dx = sist && !sist.dx && Math.abs(sist.p - n.p) === 1 ? sgn * (rx * 2 - 1.2) : 0; sist = n; });
        if (!ry) { const bu = BUNN[h]; for (let p = bu - 2; p >= e.lav; p -= 2) s += `<path d="M${cx - rx - 5} ${Y(h, p)}h${rx * 2 + 10}" stroke="${INK}" stroke-width="1.500"/>`; for (let p = bu + 10; p <= e.hoy; p += 2) s += `<path d="M${cx - rx - 5} ${Y(h, p)}h${rx * 2 + 10}" stroke="${INK}" stroke-width="1.500"/>`; }
        if (e.v.hals) {
          const hx = cx + sgn * (rx - .8), y1 = Y(h, opp ? e.lav : e.hoy) - sgn * 1.5, y2 = q ? q.y : Y(h, opp ? e.hoy : e.lav) - sgn * 31; e.hx = hx;
          s += `<path d="M${hx} ${y1}V${y2}" stroke="${INK}" stroke-width="1.900"/>`;
          if (!q) for (let f = 0; f < e.v.flagg; f++) { const fy = y2 + f * 8 * sgn; s += `<path d="M${hx} ${fy}C${hx + 1} ${fy + 8 * sgn} ${hx + 10} ${fy + 9 * sgn} ${hx + 7} ${fy + 22 * sgn}C${hx + 8} ${fy + 14 * sgn} ${hx + 3} ${fy + 11 * sgn} ${hx} ${fy + 10 * sgn}z" fill="${INK}"/>`; }
        }
        let fx = 0;
        e.q.forEach(n => {
          const nx = cx + n.dx, ny = ry ? m.y + 20 : Y(h, n.p), full = e.v.hode === "full", c = v.farger && !ry ? COL[n.b] : null, skra = e.v.hode === "hel" ? "" : ` transform="rotate(-16 ${nx} ${ny})"`, a = e.v.hode === "hel" ? rx + .9 : rx;
          // Halve og hele noter er åpne: notelinjen skal synes gjennom dem
          s += full ? `<ellipse class="hode" cx="${nx}" cy="${ny}" rx="${a}" ry="${ryy}"${skra} fill="${c || INK}" stroke="${INK}" stroke-width="1.500"/>`
            : c ? `<ellipse class="hode" cx="${nx}" cy="${ny}" rx="${a - .6}" ry="${ryy - .6}"${skra} fill="none" pointer-events="all" stroke="${INK}" stroke-width="5.400"/><ellipse cx="${nx}" cy="${ny}" rx="${a - .6}" ry="${ryy - .6}"${skra} fill="none" stroke="${c}" stroke-width="3"/>`
              : `<ellipse class="hode" cx="${nx}" cy="${ny}" rx="${a - .8}" ry="${ryy - .8}"${skra} fill="none" pointer-events="all" stroke="${INK}" stroke-width="2.700"/>`;
          if (B && !ry) s += `<text x="${nx}" y="${ny + 3.5}" font-size="${full ? 10 : 8.6}" font-weight="800" text-anchor="middle" fill="${full && !c ? "#fff" : INK}"${full ? "" : ` stroke="#fffdf7" stroke-width="2.200" paint-order="stroke"`}>${visN(n.x.n)[0]}</text>`;
          if (n.f) { s += `<text x="${cx - rx - 7 - (fx % 2) * 8}" y="${ny + (n.f === "b" ? 4.8 : 6.300)}" font-size="19" text-anchor="middle" fill="${INK}">${n.f === "#" ? "♯" : n.f === "b" ? "♭" : "♮"}</text>`; fx++; }
          if (X.stak && (X.stak === true || X.stak.includes(e.t)) && n === e.q[opp ? 0 : e.q.length - 1]) s += `<circle cx="${cx}" cy="${ny + (opp ? 11 : -11)}" r="2.300" fill="${INK}"/>`;
          if (e.v.prikk) s += `<circle cx="${cx + rx + 5 + (e.sek && opp ? rx * 2 : 0)}" cy="${ny - (!ry && (n.p - BUNN[h]) % 2 === 0 ? 5 : 0)}" r="2.200" fill="${INK}"/>`;
        });
        if (m.f !== undefined) e.q.slice().reverse().forEach((n, i) => { if (n.x.f && !e.bind) s += `<text x="${cx}" y="${m.f + 11 + i * 13}" font-size="13" font-weight="800" text-anchor="middle" fill="${INK}">${n.x.f}</text>`; });
        let boble = "";
        if (e.bind && !e.pause) { const xa = kx.has(e.fra) ? kx.get(e.fra) : cx - 30; e.q.forEach((n, i) => { const o = e.q.length > 1 ? (i ? -1 : 1) : opp ? 1 : -1, ny = (ry ? m.y + 20 : Y(h, n.p)) + o * (ryy + 3); s += `<path class="bind" d="M${xa + 4} ${ny}Q${(xa + cx) / 2} ${ny + o * 9} ${cx - 4} ${ny}Q${(xa + cx) / 2} ${ny + o * 5.5} ${xa + 4} ${ny}Z" fill="${INK}" stroke="${INK}" stroke-width="1"/>`; }); }
        // Holdes tonen over til neste linje på notearket, begynner buen her og fortsetter der
        if (v.linjeslutt && e.over && e.takt === antT - 1 && !e.pause) e.q.forEach((n, i) => { const o = e.q.length > 1 ? (i ? -1 : 1) : opp ? 1 : -1, ny = Y(h, n.p) + o * (ryy + 3); s += `<path d="M${cx + 4} ${ny}Q${(cx + W) / 2} ${ny + o * 8} ${W - 2} ${ny + o * 3}" fill="none" stroke="${INK}" stroke-width="1.700"/>`; });
        if (m.navn !== undefined && !e.bind) e.q.slice().reverse().forEach((n, i) => { boble += `<text x="${cx}" y="${m.navn + i * 15}" font-size="14.500" font-weight="800" text-anchor="middle" fill="${INK}">${visN(n.x.n)}</text>`; });
        if (m.r !== undefined && !e.bind) {
          const bx = cx - 14, bw = Math.max(27, xt(MUSIKK.rund(e.t + (e.hele || e.d))) - 14 - bx - 4);
          e.q.slice().reverse().forEach((n, i) => {
            const by = m.r + i * (m.rb + 3), sv = MUSIKK.svart(n.x.m), midt = Math.min(bx + bw / 2, bx + 30);
            boble += `<g class="bo"><rect class="syn" x="${bx}" y="${by}" width="${bw}" height="${m.rb}" rx="13.500" fill="${MUSIKK.farge(n.x.n)}" stroke="${INK}" stroke-width="2.200"/><rect class="gj" x="${bx}" y="${by}" width="${bw}" height="${m.rb}" rx="13.500" fill="#e6e2ee" stroke="${INK}" stroke-width="2" stroke-dasharray="4 3"/><text class="syn" x="${midt}" y="${by + 19.500}" font-size="16.500" font-weight="800" text-anchor="middle" fill="${sv ? "#fff" : INK}">${visN(n.x.n)}</text><text class="gj" x="${midt}" y="${by + 19.500}" font-size="16.500" font-weight="800" text-anchor="middle" fill="${INK}">?</text>${v.finger && n.x.f ? `<g class="syn"><circle cx="${bx + bw - 2}" cy="${by + 2.500}" r="7.600" fill="#fff" stroke="${INK}" stroke-width="1.500"/><text x="${bx + bw - 2}" y="${by + 6.500}" font-size="11" font-weight="800" text-anchor="middle" fill="${INK}">${n.x.f}</text></g>` : ""}</g>`;
          });
        }
        if (m.ord && e.ord) boble += `<text class="ord" x="${cx}" y="${m.ord}" font-size="13.500" font-weight="700" text-anchor="middle" fill="${INK}">${esc(e.ord)}</text>`;
        if (m.ta && !e.bind) boble += `<text x="${cx}" y="${m.ta}" font-size="13.500" font-weight="800" text-anchor="middle" fill="${INK}">${e.d >= 4 ? "ta-a-a-a" : e.d >= 3 ? "ta-a-a" : e.d >= 2 ? "ta-a" : e.d >= 1.4 ? "ta-m" : e.d >= .9 ? "ta" : e.d >= .7 ? "tim" : e.d > .3 ? "ti" : "ri"}</text>`;
        const kk = kx.get(e.t); ut += `<g class="nt" data-i="${e.i}" data-h="${h}"><rect x="${kk - 16}" y="${m.y - 14}" width="32" height="68" fill="transparent"/><g class="syn">${s}</g>${boble}</g>`;
      }
      grupper.filter(q => q.e.length > 1).forEach(q => {
        const a = q.e[0].hx, b = q.e[q.e.length - 1].hx, r = q.opp ? 1 : -1; let s = `<path d="M${a - .9} ${q.y}H${b + .9}v${5 * r}H${a - .9}z" fill="${INK}"/>`;
        q.e.forEach((e, k) => { if (e.v.flagg < 2) return; const n = q.e[k + 1], f = q.e[k - 1], til2 = n && n.v.flagg > 1 ? n.hx : f && f.v.flagg > 1 ? null : k ? e.hx - 8 : e.hx + 8; if (til2 === null) return; s += `<path d="M${Math.min(e.hx, til2)} ${q.y + 8 * r}H${Math.max(e.hx, til2)}v${4.5 * r}H${Math.min(e.hx, til2)}z" fill="${INK}"/>`; });
        if (q.e.every(e => er(e.d, 1 / 3))) s += `<text x="${(a + b) / 2}" y="${q.y - (r > 0 ? 3 : -12)}" font-size="12" font-weight="800" text-anchor="middle" font-style="italic" fill="${INK}">3</text>`;
        ut += `<g class="bjelke" data-i="${q.e.map(e => e.i).join(" ")}">${s}</g>`;
      });
    }
    return { fast, ut, W, H, fb, kx, xt, mål, hender, streker };
  }

  const FONT = `font-family="'Baloo 2',system-ui,sans-serif"`;
  // Hele tegningen som én SVG: til notekort og forklaringer
  function bilde(P, valg = {}) {
    if (P.h === undefined || typeof P.h === "string" || typeof P.v === "string") P = MUSIKK.tolk(P);
    const t = tegn(P, valg); return `<svg class="arkbilde" viewBox="0 0 ${t.fb + t.W} ${t.H}" ${FONT} role="img" aria-label="${esc(valg.tekst || "Noter")}">${t.fast}<g transform="translate(${t.fb} 0)">${t.ut}</g></svg>`;
  }

  const rolig = () => matchMedia("(prefers-reduced-motion:reduce)").matches;
  function lag(el, P, valg = {}) {
    let t, S = 1, naaI = -1, ferdigTil = 0, tidPaa = false; const vist = new Set();
    el.classList.add("ark"); el.classList.toggle("ark-to", !!(valg.system || (P.h.length && P.v.length))); el.innerHTML = `<div class="ark-fast"></div><div class="ark-noter"><div class="ark-naa" hidden></div><div class="ark-tid" hidden></div><div class="ark-svg"></div></div>`;
    const fast = el.children[0], inn = el.children[1], boks = inn.children[0], strek = inn.children[1], flate = inn.children[2];
    function bygg() {
      t = tegn(P, valg); const H = el.clientHeight > 40 ? el.clientHeight - 10 : 200, W = el.clientWidth || 360;
      // På små skjermer blir et ark med to hender uleselig smått med fargerader. Da vises bare notearket (tangentene har fargene).
      if (valg.rad !== false && P.h.length && P.v.length && H / t.H < .62) t = tegn(P, { ...valg, rad: false });
      S = Math.max(.45, Math.min(H / t.H, (W - 8) / (t.fb + 200), valg.maks || 2.3)); if (t.fb * S + t.W * S < W - 20 && valg.fyll !== false) S = Math.min(H / t.H, valg.maks || 2.3, (W - 16) / (t.fb + t.W));
      const hh = t.H * S;
      fast.innerHTML = `<svg viewBox="0 0 ${t.fb} ${t.H}" width="${t.fb * S}" height="${hh}" ${FONT} aria-hidden="true">${t.fast}</svg>`;
      flate.innerHTML = `<svg viewBox="0 0 ${t.W} ${t.H}" width="${t.W * S}" height="${hh}" ${FONT} role="img" aria-label="Noter">${t.ut}</svg>`; inn.style.width = t.W * S + "px";
      els = P.steg.map(() => []); flate.querySelectorAll(".nt[data-i]").forEach(g => { const e = els[+g.dataset.i]; if (e) e.push(g); });
      bj = [...flate.querySelectorAll(".bjelke")];
      if (valg.skjul) els.forEach((l, i) => { if (!vist.has(i)) l.forEach(g => g.classList.add("skjult")); }); bj.forEach(b => b.classList.toggle("skjult", !!valg.skjul && !b.dataset.i.split(" ").every(i => vist.has(+i))));
      if (naaI >= 0) marker(true);
    }
    let els = [], bj = [];
    const x = i => t.kx.get(P.steg[Math.max(0, Math.min(P.steg.length - 1, i))].t) * S;
    // Rullingen styres her, ikke av nettleseren: en myk rulling som er i gang, kunne ellers dra et nytt ark bort fra starten.
    let rid = 0; const stoppRull = () => { cancelAnimationFrame(rid); rid = 0; };
    function rull(px, straks) {
      stoppRull(); px = Math.max(0, Math.min(px, el.scrollWidth - el.clientWidth)); const fra = el.scrollLeft, vei = px - fra;
      if (px < 1 || straks || rolig() || Math.abs(vei) < 2) { el.scrollLeft = px; return; }
      const t0 = performance.now(); (function steg() { const p = Math.min(1, (performance.now() - t0) / 280); el.scrollLeft = fra + vei * (1 - (1 - p) ** 3); rid = p < 1 ? requestAnimationFrame(steg) : 0; })();
    }
    function marker(straks) {
      els.forEach((l, i) => l.forEach(g => { g.classList.toggle("gjort", i < ferdigTil && i !== naaI); g.classList.toggle("naa", i === naaI); }));
      bj.forEach(b => b.classList.toggle("gjort", b.dataset.i.split(" ").every(i => +i < ferdigTil)));
      const pa = naaI >= 0 && naaI < P.steg.length; boks.hidden = !pa; if (!pa) return;
      const px = x(naaI), b = 36 * S; boks.style.width = b + "px"; boks.style.transform = `translateX(${px - b / 2}px)`; if (!tidPaa) rull(naaI ? px - (el.clientWidth - t.fb * S) * .3 : 0, straks);
    }
    function naa(i, ferdig = i) { naaI = i; ferdigTil = ferdig; marker(); if (i >= P.steg.length) boks.hidden = true; }
    function feil(i) { (els[i] || []).forEach(g => { g.classList.remove("bad"); void g.getBoundingClientRect(); g.classList.add("bad"); }); }
    function visNote(i) { vist.add(i); (els[i] || []).forEach(g => g.classList.remove("skjult")); bj.forEach(b => { if (b.dataset.i.split(" ").every(k => vist.has(+k))) b.classList.remove("skjult"); }); }
    // Streken som følger takten. slag kan være negativt (opptelling).
    function tid(slag) {
      tidPaa = slag !== null; strek.hidden = !tidPaa; if (!tidPaa) return; const px = t.xt(Math.max(0, Math.min(P.slutt, slag))) * S; strek.style.transform = `translateX(${px}px)`;
      stoppRull(); const synlig = el.clientWidth - t.fb * S, maal = Math.max(0, px - synlig * .35); if (rolig()) { if (px - el.scrollLeft > synlig * .8 || px < el.scrollLeft) el.scrollLeft = maal; } else el.scrollLeft = maal;
    }
    const klikk = e => { const g = e.target.closest(".nt[data-i]"); if (g && valg.vedTrykk) valg.vedTrykk(+g.dataset.i, g.dataset.h); }; el.addEventListener("click", klikk); ["pointerdown", "wheel", "touchstart"].forEach(h => el.addEventListener(h, stoppRull, { passive: true }));
    let fw = el.clientWidth, fh = el.clientHeight; const ro = window.ResizeObserver ? new ResizeObserver(() => { if (!el.clientWidth || !el.isConnected) return; if (Math.abs(el.clientWidth - fw) > 3 || Math.abs(el.clientHeight - fh) > 3) { fw = el.clientWidth; fh = el.clientHeight; bygg(); } }) : null;
    bygg(); if (ro) ro.observe(el); el.scrollLeft = 0;
    return { naa, feil, vis: visNote, tid, x, bygg, valg: v => { Object.assign(valg, v); bygg(); }, i: () => naaI, stopp() { stoppRull(); if (ro) ro.disconnect(); el.removeEventListener("click", klikk); ["pointerdown", "wheel", "touchstart"].forEach(h => el.removeEventListener(h, stoppRull)); el.classList.remove("ark", "ark-to"); el.innerHTML = ""; } };
  }
  return { lag, bilde, verdi, tegn, delTakt, BUNN, FONT };
})();
