/* ============================================================
   Noter og tabulatur som SVG (Gitarboka og Fløyteboka)

   NOTER.vis(el, sang, valg) tegner noter som brytes over flere
   linjer etter bredden, og svarer med { marker(i, klasse), antall,
   noter, tegnPaaNytt(), stopp() }. Hver note har klassen «nt» og
   data-i, så de kan lyse mens det spilles.

   sang.noter er en tekst: tone:lengde, med lengden i slag (1 = fjerdedel).
     "G4 G4 A4:2 | r:1 F#4:.5 C5:1.5"
     r = pause. «|» er valgfri og overses (taktstrekene settes av taktarten).
     "C3+E3+G3" = flere toner samtidig.
   sang.takt "4/4", sang.opptakt (slag før første taktstrek),
   sang.toneart: antall faste fortegn (1 = F♯, 2 = F♯ C♯, -1 = B♭ …),
   sang.tekst: én stavelse per note som ikke er pause ("_" = ingen).
   valg: { bredde, skala, under: [tekst under hver note], farge: f(note, i),
           oktav: 1 for gitar og -1 for blokkfløyte (de noteres en oktav høyere/lavere enn de klinger),
           navn: true (tonenavn i notehodet), tab: f(note) -> [[streng, bånd]], vedTrykk(i) }
   ============================================================ */
const NOTER = (() => {
  const TRINN = { C: 0, D: 1, E: 2, F: 3, G: 4, A: 5, B: 6 };
  const KRYSS = ["F", "C", "G", "D", "A", "E", "B"], BESS = ["B", "E", "A", "D", "G", "C", "F"];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  function tolk(tekst) {
    return String(tekst).trim().split(/\s+/).filter(t => t && t !== "|").map((t, i) => {
      const [a, d] = t.split(":"), v = d === undefined ? 1 : +d;
      return { i, n: a === "r" ? [] : a.split("+"), d: v > 0 ? v : 1, pause: a === "r" };
    });
  }
  // Trinn over C0: hvert trinn er en halv linjeavstand på notearket.
  const trinnI = (n, okt) => { const m = /^([A-G])(#|b)?(\d)$/.exec(n); return { p: (+m[3] + okt) * 7 + TRINN[m[1]], b: m[1], f: m[2] || "" }; };

  // G-nøkkelen, tegnet rundt G-linjen i (0,0) med linjeavstand 10.
  const NOKKEL = `<path d="M1.5 4.2C-4.6 6.6-8.4 1.6-6.6-3.4-4.6-8.8 3.4-10.2 8.4-6 14.6-.8 11.6 10 1.6 10.4-9.4 10.8-16 2-14.4-8.4-12.6-19.6 2.6-25.8 6.4-36.4 8.4-42.4 6.6-49.6 3.4-49.6-1-49.6-3-41.4-1.4-31.4L5 14.6C6.2 22.4 2 26.4-2.6 25.6" fill="none" stroke="currentColor" stroke-width="2.7" stroke-linecap="round"/><circle cx="-3" cy="21.8" r="4" fill="currentColor"/>`;

  const hode = (x, y, d, kl) => d >= 4 ? `<ellipse class="${kl}" cx="${x}" cy="${y}" rx="7.4" ry="4.9" fill="none" stroke="currentColor" stroke-width="3"/>`
    : `<ellipse class="${kl}" cx="${x}" cy="${y}" rx="6.5" ry="4.8" transform="rotate(-20 ${x} ${y})" ${d >= 2 ? `fill="none" stroke="currentColor" stroke-width="2.6"` : `fill="currentColor"`}/>`;
  function pauseTegn(x, y, d) {   // y = midtlinjen
    if (d >= 4) return `<rect x="${x - 7}" y="${y - 10}" width="14" height="5.5" fill="currentColor"/>`;
    if (d >= 2) return `<rect x="${x - 7}" y="${y - 5.5}" width="14" height="5.5" fill="currentColor"/>`;
    if (d >= 1) return `<path d="M${x - 3} ${y - 14}l7 8-5 7 6 8c-6-3-10 0-5 6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`;
    return `<circle cx="${x - 3}" cy="${y - 5}" r="2.7" fill="currentColor"/><path d="M${x - 3} ${y - 4}q6 1 8-3l-5 17" fill="none" stroke="currentColor" stroke-width="2"/>`;
  }
  const prikket = d => [6, 3, 1.5, .75].some(x => Math.abs(d - x) < .01);

  function vis(el, sang, valg = {}) {
    const noter = tolk(sang.noter), [tT, tN] = (sang.takt || "4/4").split("/").map(Number), taktLengde = tT * 4 / tN;
    const fort = sang.toneart || 0, faste = {};
    (fort > 0 ? KRYSS.slice(0, fort) : BESS.slice(0, -fort)).forEach(b => { faste[b] = fort > 0 ? "#" : "b"; });
    const stavelser = (sang.tekst ? String(sang.tekst).trim().split(/\s+/) : []);
    // Takter: hvilke noter som hører sammen
    const takter = [[]]; let pos = sang.opptakt ? taktLengde - sang.opptakt : 0, ti = 0;
    noter.forEach(n => {
      n.start = pos;
      if (!n.pause) { const s = stavelser[ti++]; n.ord = s && s !== "_" ? s : ""; }
      takter[takter.length - 1].push(n);
      pos += n.d;
      if (pos >= taktLengde - .001) { pos -= taktLengde; takter.push([]); }
    });
    if (!takter[takter.length - 1].length) takter.pop();

    const harTekst = noter.some(n => n.ord), under = valg.under, tab = valg.tab, trinn = n => trinnI(n, valg.oktav || 0);
    function tegn() {
      const S = valg.skala || 1, W = Math.max(260, (valg.bredde || el.clientWidth || 600)) / S;
      const start = 40 + Math.abs(fort) * 9, takttegn = 22;
      // Bredden hver note får: lange noter får mer plass, og ordene under skal ikke kollidere.
      const br = n => Math.max(26 + 13 * Math.log2(1 + n.d * 2), n.ord ? n.ord.length * 7.6 + 12 : 0, under && under[n.i] ? String(under[n.i]).length * 8 + 10 : 0);
      const tb = takter.map(t => t.reduce((s, n) => s + br(n), 0) + 12);
      const linjer = []; let nl = { t: [], w: start + takttegn };
      takter.forEach((t, k) => {
        if (nl.t.length && nl.w + tb[k] > W - 6) { linjer.push(nl); nl = { t: [], w: start }; }
        nl.t.push(k); nl.w += tb[k];
      });
      linjer.push(nl);
      // Plass over og under etter hvor høyt og lavt tonene går
      const alleP = noter.flatMap(n => n.n.map(x => trinn(x).p)), topp = Math.max(38, ...alleP), bunn = Math.min(30, ...alleP);
      const over = 24 + Math.max(0, topp - 38) * 5, nedre = 14 + Math.max(0, 30 - bunn) * 5 + 14;
      const noteH = over + 40 + nedre, tabH = tab ? 78 : 0, tekstH = (harTekst ? 24 : 0) + (under ? 24 : 0), H = noteH + tabH + tekstH + 10;
      let ut = "";
      linjer.forEach((L, li) => {
        const y0 = li * H + over, y = p => y0 + 40 - (p - 30) * 5;   // p 30 = E4, nederste linje
        const siste = li === linjer.length - 1, naturlig = L.w, plass = W - 4;
        const strekk = siste && naturlig < plass * .7 ? 1 : (plass - start - (li ? 0 : takttegn)) / (naturlig - start - (li ? 0 : takttegn));
        const xSlutt = strekk === 1 ? naturlig : plass;
        ut += `<g class="linje" color="var(--note, currentColor)">`;
        for (let k = 0; k < 5; k++) ut += `<path d="M2 ${y0 + k * 10}H${xSlutt}" stroke="currentColor" stroke-width="1" opacity=".55"/>`;
        ut += `<g transform="translate(18 ${y0 + 30})">${NOKKEL}</g>`;
        const plassKryss = [38, 35, 39, 36, 33, 37, 34], plassBess = [34, 37, 33, 36, 32, 35, 31];
        for (let k = 0; k < Math.abs(fort); k++) ut += `<text x="${38 + k * 9}" y="${y(fort > 0 ? plassKryss[k] : plassBess[k]) + 6}" font-size="19" fill="currentColor" text-anchor="middle">${fort > 0 ? "♯" : "♭"}</text>`;
        let x = start;
        if (!li) { ut += `<g font-size="25" font-weight="800" fill="currentColor" text-anchor="middle"><text x="${x + 7}" y="${y0 + 19}">${tT}</text><text x="${x + 7}" y="${y0 + 39}">${tN}</text></g>`; x += takttegn; }
        const tabY = y0 + 40 + nedre + 4;
        if (tab) { for (let k = 0; k < 6; k++) ut += `<path d="M2 ${tabY + k * 12}H${xSlutt}" stroke="currentColor" stroke-width="1" opacity=".45"/>`; ut += `<g font-size="12" font-weight="800" fill="currentColor" text-anchor="middle" opacity=".8"><text x="13" y="${tabY + 19}">T</text><text x="13" y="${tabY + 34}">A</text><text x="13" y="${tabY + 49}">B</text></g>`; }
        L.t.forEach((tk, tnr) => {
          const t = takter[tk], loepende = {};
          x += 6 * strekk;
          // Åttedeler innenfor samme slag får felles bjelke
          const grupper = []; let g = null;
          t.forEach(n => {
            const slagL = tN === 8 ? 1.5 : 1;
            const kan = !n.pause && n.d < 1, s = Math.floor(n.start / slagL + .001);
            if (kan && g && g.s === s) g.n.push(n); else { g = kan ? { s, n: [n] } : null; if (g) grupper.push(g); }
          });
          t.forEach(n => {
            const w = br(n) * strekk, cx = x + w / 2; n.x = cx;
            const farge = valg.farge ? valg.farge(n, n.i) : null;
            ut += `<g class="nt${n.pause ? " pause" : ""}" data-i="${n.i}"${farge ? ` style="color:${farge}"` : ""}><rect class="treff" x="${x}" y="${y0 - over + 2}" width="${w}" height="${H - 8}" rx="8" fill="transparent"/>`;
            if (n.pause) ut += pauseTegn(cx, y0 + 20, n.d);
            else {
              const ps = n.n.map(trinn), hoy = Math.max(...ps.map(q => q.p)), lav = Math.min(...ps.map(q => q.p));
              n.opp = (hoy + lav) / 2 < 34; n.hoy = hoy; n.lav = lav;
              for (let p = 28; p >= lav; p -= 2) ut += `<path d="M${cx - 11} ${y(p)}h22" stroke="var(--note, currentColor)" stroke-width="1.4"/>`;
              for (let p = 40; p <= hoy; p += 2) ut += `<path d="M${cx - 11} ${y(p)}h22" stroke="var(--note, currentColor)" stroke-width="1.4"/>`;
              ps.forEach((q, qi) => {
                ut += hode(cx, y(q.p), n.d, "hode");
                const gj = loepende[q.p] !== undefined ? loepende[q.p] : faste[q.b] || "";
                if (gj !== q.f) { loepende[q.p] = q.f; ut += `<text x="${cx - 15}" y="${y(q.p) + 6.5}" font-size="19" fill="currentColor" text-anchor="middle">${q.f === "#" ? "♯" : q.f === "b" ? "♭" : "♮"}</text>`; }
                if (prikket(n.d)) ut += `<circle cx="${cx + 11.5}" cy="${y(q.p) - (q.p % 2 ? 0 : 5)}" r="2.1" fill="currentColor"/>`;
                if (valg.navn && n.d < 2) ut += `<text x="${cx}" y="${y(q.p) + 3.3}" font-size="8.6" font-weight="800" text-anchor="middle" fill="var(--papir, #fff)">${esc(window.LYD ? LYD.norsk(n.n[qi]).replace(/[♯♭]/, "") : n.n[qi].replace(/\d/, ""))}</text>`;
              });
            }
            if (tab && !n.pause) tab(n).forEach(([s, b]) => { const yy = tabY + (s - 1) * 12; ut += `<rect x="${cx - 7 - (b > 9 ? 4 : 0)}" y="${yy - 7}" width="${14 + (b > 9 ? 8 : 0)}" height="14" fill="var(--papir, #fff)"/><text x="${cx}" y="${yy + 5}" font-size="14" font-weight="800" text-anchor="middle" fill="currentColor">${b}</text>`; });
            let ty = y0 + 40 + nedre + tabH + 10;
            if (under) { if (under[n.i]) ut += `<text class="under" x="${cx}" y="${ty}" font-size="15" font-weight="800" text-anchor="middle" fill="currentColor">${esc(under[n.i])}</text>`; ty += 24; }
            if (n.ord) ut += `<text class="ord" x="${cx}" y="${ty}" font-size="14" text-anchor="middle" fill="var(--note, currentColor)">${esc(n.ord)}</text>`;
            ut += `</g>`;
            x += w;
          });
          // Halser, bjelker og flagg
          const iBjelke = new Map(); grupper.forEach(q => { if (q.n.length > 1) q.n.forEach(n => iBjelke.set(n, q)); });
          grupper.filter(q => q.n.length > 1).forEach(q => { const snitt = q.n.reduce((s, n) => s + n.hoy + n.lav, 0) / q.n.length / 2; q.opp = snitt < 34; const ys = q.n.map(n => q.opp ? y(n.hoy) - 32 : y(n.lav) + 32); q.y = q.opp ? Math.min(...ys) : Math.max(...ys); });
          t.forEach(n => {
            if (n.pause || n.d >= 4) return;
            const q = iBjelke.get(n), opp = q ? q.opp : n.opp, hx = n.x + (opp ? 6 : -6), y1 = opp ? y(n.lav) : y(n.hoy), y2 = q ? q.y : opp ? y(n.hoy) - 32 : y(n.lav) + 32;
            n.hx = hx;
            ut += `<path class="hals" d="M${hx} ${y1 + (opp ? -1.5 : 1.5)}V${y2}" stroke="currentColor" stroke-width="1.8"/>`;
            // Flagget krummer alltid mot notehodet
            if (!q && n.d < 1) { const r = opp ? 1 : -1; for (let f = 0; f < (n.d < .5 ? 2 : 1); f++) { const fy = y2 + f * 8 * r; ut += `<path d="M${hx} ${fy}C${hx + 1} ${fy + 8 * r} ${hx + 10} ${fy + 9 * r} ${hx + 7} ${fy + 22 * r}C${hx + 8} ${fy + 14 * r} ${hx + 3} ${fy + 11 * r} ${hx} ${fy + 10 * r}z" fill="currentColor"/>`; } }
          });
          grupper.filter(q => q.n.length > 1).forEach(q => {
            const a = q.n[0].hx, b = q.n[q.n.length - 1].hx, r = q.opp ? 1 : -1;
            ut += `<path d="M${a - .9} ${q.y}H${b + .9}v${5 * r}H${a - .9}z" fill="currentColor"/>`;
            q.n.forEach((n, k) => { if (n.d >= .5) return; const v = q.n[k + 1] && q.n[k + 1].d < .5 ? q.n[k + 1].hx : k ? n.hx - 8 : n.hx + 8; ut += `<path d="M${Math.min(n.hx, v)} ${q.y + 8 * r}H${Math.max(n.hx, v)}v${4.5 * r}H${Math.min(n.hx, v)}z" fill="currentColor"/>`; });
          });
          x += 6 * strekk;
          const slutt = siste && tnr === L.t.length - 1, sx = tnr === L.t.length - 1 ? xSlutt : x;
          ut += slutt ? `<path d="M${sx - 6} ${y0}v40" stroke="currentColor" stroke-width="1.5"/><path d="M${sx - 1.5} ${y0}v40" stroke="currentColor" stroke-width="4"/>` : `<path d="M${sx} ${y0}v40" stroke="currentColor" stroke-width="1.5"/>`;
          if (tab) ut += `<path d="M${sx - (slutt ? 1 : 0)} ${tabY}v60" stroke="currentColor" stroke-width="${slutt ? 3 : 1.3}" opacity=".7"/>`;
        });
        ut += `</g>`;
      });
      const hoyde = linjer.length * H;
      el.innerHTML = `<svg class="noteark" viewBox="0 0 ${W} ${hoyde}" width="100%" style="display:block;max-width:${W * S}px" font-family="'Baloo 2',system-ui,sans-serif" role="img" aria-label="Noter">${ut}</svg>`;
      merket.forEach((kl, i) => sett(i, kl));
    }
    const merket = new Map();
    const finn = i => el.querySelector(`.nt[data-i="${i}"]`);
    function sett(i, kl) { const g = finn(i); if (g) g.setAttribute("class", g.getAttribute("class").replace(/ m-\S+/g, "") + (kl ? " " + kl.split(" ").map(k => "m-" + k).join(" ") : "")); }
    // marker(i, "naa") gir klassen m-naa på noten. marker(null) fjerner alle.
    function marker(i, kl) {
      if (i === null) { [...merket.keys()].forEach(k => sett(k, "")); merket.clear(); return; }
      if (kl) merket.set(i, kl); else merket.delete(i);
      sett(i, kl);
      if (kl === "naa") { const g = finn(i); if (g && g.scrollIntoView) { const r = g.getBoundingClientRect(); if (r.top < 70 || r.bottom > innerHeight - 40) g.scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" }); } }
    }
    const trykk = e => { const g = e.target.closest(".nt"); if (g && valg.vedTrykk) valg.vedTrykk(+g.dataset.i); };
    el.addEventListener("click", trykk);
    let forrigeB = 0; const ro = valg.bredde || !window.ResizeObserver ? null : new ResizeObserver(() => { if (Math.abs(el.clientWidth - forrigeB) > 4) { forrigeB = el.clientWidth; tegn(); } });
    forrigeB = el.clientWidth; tegn(); if (ro) ro.observe(el);
    return { marker, antall: noter.length, noter, tegnPaaNytt: tegn, stopp() { if (ro) ro.disconnect(); el.removeEventListener("click", trykk); } };
  }
  return { vis, tolk };
})();
window.NOTER = NOTER;
