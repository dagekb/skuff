/* ============================================================
   Gitarboka: gitarhalsen med hånd, akkorddiagram og slagfeltet

   Halsen er tegnet slik spilleren ser den når hen kikker ned:
   hodet til venstre, dyp E (streng 6) nærmest seg selv, altså
   nederst, akkurat som i tab. Fingrene kommer fra motsatt side.
   Slagfeltet er sett forfra, med dyp E øverst, slik at «ned»
   faktisk går nedover på skjermen.
   Alt speiles for venstrehendte (BOK.venstre()).

     HALS.lag(el, {fra, til, hand, navn, vedTrykk(s, b)})
       .grep(g, {stegvis, ved})  fingrene går på plass (Promise)
       .finger(s, b, f)          flytter én finger (melodi)
       .sving(s)  .merk([[s, b]])  .blink(s, b, "ja"|"nei")  .slipp()  .stopp()
     DIAGRAM.svg(g, {vis, navn})
     SLAGFELT.lag(el, {hand, vedStreng(s, ned), vedDrag(ned, [strenger])})
       .dra("ned"|"opp", {hvor, luft, ms})  .plukk(["p", "i"], [strenger])
     SLAGRAD.lag(el, monster) .lys(i)
   ============================================================ */
const HB = (() => {   // felles farger og småting for tegningene
  const INK = "#1d1a2f", HUD = "#f2bd8f", HUD2 = "#e2a271";
  const F = { 0: "#fff", 1: "#6cb8ff", 2: "#55d17e", 3: "#ffbe3d", 4: "#ff93c9" };
  const rolig = () => matchMedia("(prefers-reduced-motion:reduce)").matches;
  const n1 = x => Math.round(x * 10) / 10;
  const myk = t => t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
  const venstre = () => !!(window.BOK && BOK.venstre());
  const vent = ms => new Promise(r => setTimeout(r, ms));
  // En finger: et rundt pølseformet omriss fra knoken til tuppen.
  function fingerform(K, T, C, r0, r1) {
    const N = 9, a = [], b = [];
    for (let i = 0; i <= N; i++) {
      const t = i / N, u = 1 - t;
      const x = u * u * K.x + 2 * u * t * C.x + t * t * T.x, y = u * u * K.y + 2 * u * t * C.y + t * t * T.y;
      let dx = 2 * u * (C.x - K.x) + 2 * t * (T.x - C.x), dy = 2 * u * (C.y - K.y) + 2 * t * (T.y - C.y);
      const l = Math.hypot(dx, dy) || 1; dx /= l; dy /= l;
      // Litt tykkere ved leddet midt på
      const r = r0 + (r1 - r0) * t + Math.sin(t * Math.PI) * r1 * .06;
      a.push([x - dy * r, y + dx * r]); b.push([x + dy * r, y - dx * r]);
    }
    const p = q => n1(q[0]) + " " + n1(q[1]);
    return "M" + a.map(p).join("L") + `A${n1(r1)} ${n1(r1)} 0 0 0 ${p(b[N])}L` + b.slice(0, N).reverse().map(p).join("L") + "Z";
  }
  return { INK, HUD, HUD2, F, rolig, n1, myk, venstre, vent, fingerform };
})();

const HALS = (() => {
  const { INK, HUD, HUD2, F, rolig, n1, myk, fingerform } = HB;
  const TYKK = [0, 1.5, 1.9, 2.4, 3, 3.7, 4.5];

  function lag(el, valg = {}) {
    let W, H, m, G;                       // bredde, høyde, speiling og mål
    const sv = {}, merker = []; let fingre = {}, apne = null, gaar = true, raf = 0, tween = null, kapo = valg.kapo || 0;
    let grepNaa = null, vrange = [];
    const bred = (valg.bredde || el.clientWidth || 600) >= 520, fra0 = valg.fra || 0, til0 = valg.til || (fra0 ? fra0 + (bred ? 6 : 5) : bred ? 5 : 4);
    let fra = fra0, til = til0;
    el.classList.add("hals");

    function bygg() {
      W = Math.max(280, Math.min(900, valg.bredde || el.clientWidth || 600));
      const liten = W < 520, sp = valg.tett ? 20 : liten ? 27 : 34, pad = liten ? 16 : 20, hh = valg.hand === false ? 10 : liten ? 92 : 122;
      const nut = liten ? 48 : 66;
      G = { liten, sp, pad, hh, nut, topp: hh, bunn: hh + pad * 2 + sp * 5, r: liten ? 11 : 14 };
      H = G.bunn + 26;
      const spv = HB.venstre(); m = x => spv ? W - x : x;
      const tot = 1 - 2 ** (-(til - fra + .3) / 12);
      G.X = b => nut + (W - nut) * (1 - 2 ** (-(b - fra) / 12)) / tot;
      G.Y = s => G.topp + pad + (s - 1) * sp;
      // Tuppen skal ligge tett ved båndstaven, men ikke oppå den.
      G.T = b => b <= fra ? nut - (liten ? 16 : 22) : G.X(b) - Math.min((G.X(b) - G.X(b - 1)) * .3, liten ? 17 : 24);
      const rekt = (x, y, w, h, a) => `<rect x="${n1(m(x) - (spv ? w : 0))}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}" ${a}/>`;
      let u = "";
      const hodeX = fra ? 0 : nut - (liten ? 10 : 12);
      if (!fra) u += rekt(-6, G.topp - 4, hodeX + 8, G.bunn - G.topp + 8, `fill="#a86a3d" stroke="${INK}" stroke-width="3" rx="6"`);
      u += rekt(fra ? -6 : hodeX, G.topp, W - (fra ? -6 : hodeX) + 10, G.bunn - G.topp, `fill="#5b3a26" stroke="${INK}" stroke-width="3"`);
      u += rekt(fra ? -6 : hodeX, G.topp + 4, W + 10, (G.bunn - G.topp) * .35, `fill="#fff" opacity=".05"`);
      for (let b = fra + 1; b <= til + 1; b++) {
        const mid = (G.X(b) + G.X(b - 1)) / 2, my = (G.topp + G.bunn) / 2;
        if ([3, 5, 7, 9, 15].includes(b)) u += `<circle cx="${n1(m(mid))}" cy="${my}" r="${liten ? 6 : 8}" fill="#e9dcc6" opacity=".85"/>`;
        if (b === 12) u += `<circle cx="${n1(m(mid))}" cy="${my - sp}" r="6" fill="#e9dcc6"/><circle cx="${n1(m(mid))}" cy="${my + sp}" r="6" fill="#e9dcc6"/>`;
        if (b <= til) u += `<text x="${n1(m(mid))}" y="${G.bunn + 19}" font-size="${liten ? 13 : 15}" font-weight="700" text-anchor="middle" fill="var(--soft)">${b}</text>`;
        const x = m(G.X(b)); if (b <= til) u += `<path d="M${n1(x)} ${G.topp + 1.5}V${G.bunn - 1.5}" stroke="#2c1a10" stroke-width="6"/><path d="M${n1(x)} ${G.topp + 1.5}V${G.bunn - 1.5}" stroke="#d9d9e2" stroke-width="3.4"/>`;
      }
      if (!fra) u += rekt(hodeX, G.topp - 2, liten ? 9 : 11, G.bunn - G.topp + 4, `fill="#fff7e6" stroke="${INK}" stroke-width="2.5" rx="2"`);
      else u += `<path d="M${n1(m(nut))} ${G.topp + 1.5}V${G.bunn - 1.5}" stroke="#d9d9e2" stroke-width="3.4"/>`;
      u += `<g class="h-streng"></g><g class="h-merk"></g><g class="h-navn"></g><g class="h-kapo"></g><g class="h-hand"></g><g class="h-prikk"></g><g class="h-blink"></g>`;
      el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" width="100%" style="display:block;touch-action:${valg.vedTrykk ? "pan-y" : "auto"}" role="img" aria-label="Gitarhals sett ovenfra" font-family="'Baloo 2',system-ui,sans-serif">${u}</svg>`;
      G.svg = el.firstChild;
      for (const k of ["merk", "streng", "navn", "kapo", "hand", "prikk", "blink"]) G[k] = G.svg.querySelector(".h-" + k);
      let st = ""; for (let s = 6; s >= 1; s--) st += `<path class="s-bolge" data-s="${s}" fill="#fff" opacity="0"/><path class="s-linje" data-s="${s}" fill="none" stroke="${s > 3 ? "#d8b378" : "#eef0f6"}" stroke-width="${TYKK[s] * (liten ? .8 : 1)}"/>`;
      G.streng.innerHTML = st;
      if (valg.vedTrykk) {   // brede usynlige felt å treffe
        const t = document.createElementNS("http://www.w3.org/2000/svg", "rect");
        for (const [k, v] of Object.entries({ x: 0, y: G.topp - 6, width: W, height: G.bunn - G.topp + 14, fill: "transparent", style: "touch-action:none;cursor:pointer" })) t.setAttribute(k, v);
        G.svg.appendChild(t); t.addEventListener("pointerdown", trykk);
      }
      if (valg.hand !== false) {
        let h = "";
        [4, 3, 2, 1].forEach(n => { h += `<g class="fg" data-f="${n}"><path class="fi" fill="${HUD}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/><path class="fl" fill="none" stroke="${HUD2}" stroke-width="2.2" stroke-linecap="round"/></g>`; });
        // Håndryggen ligger over knokene uten strek nederst, så fingrene vokser ut av den.
        h += `<path class="palm" fill="${HUD}"/><path class="palmk" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/><path class="erme" fill="#1fb5a8" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>`;
        [1, 2, 3, 4].forEach(n => { h += `<g class="kn" data-f="${n}"><circle r="${liten ? 8.5 : 10.5}" fill="${F[n]}" stroke="${INK}" stroke-width="2"/><text y="${liten ? 4.4 : 5.2}" font-size="${liten ? 12.5 : 15}" font-weight="800" text-anchor="middle" fill="${INK}">${n}</text></g>`; });
        G.hand.innerHTML = h;
      }
      if (kapo) tegnKapo();
      navneskilt(); tegnMerker(); tegnStrenger(0); tegnHand(); 
    }

    function navneskilt() {
      let u = ""; const n = ["E", "H", "G", "D", "A", "E"];
      for (let s = 1; s <= 6; s++) {
        const y = G.Y(s), x = m(G.liten ? 15 : 20), til = apne ? apne[6 - s] : undefined;
        if (valg.navn !== false) u += `<g class="nskilt" data-s="${s}"><circle cx="${x}" cy="${y}" r="${G.liten ? 11 : 13}" fill="#fff7e6" stroke="${INK}" stroke-width="2"/><text x="${x}" y="${y + (G.liten ? 4.8 : 5.6)}" font-size="${G.liten ? 13.5 : 16}" font-weight="800" text-anchor="middle" fill="${INK}">${n[s - 1]}</text></g>`;
        // Kryss: strengen skal ikke klinge
        if (til === null) { const kx = m(G.nut + (G.liten ? 13 : 18)), r = G.liten ? 5.5 : 7; u += `<path d="M${kx - r} ${y - r}l${2 * r} ${2 * r}m0 ${-2 * r}l${-2 * r} ${2 * r}" stroke="#ff4f3b" stroke-width="4" stroke-linecap="round"/>`; }
      }
      G.navn.innerHTML = u;
    }
    function tegnKapo() {
      const b = kapo - 0, x = m(G.T(b)), w = G.liten ? 15 : 20;
      G.kapo.innerHTML = `<rect x="${x - w / 2}" y="${G.topp - 14}" width="${w}" height="${G.bunn - G.topp + 24}" rx="7" fill="#8f63e8" stroke="${INK}" stroke-width="3"/><rect x="${x - w / 2 + 4}" y="${G.topp - 6}" width="4" height="${G.bunn - G.topp}" rx="2" fill="#fff" opacity=".45"/>`;
    }
    function tegnMerker() {
      G.merk.innerHTML = merker.map(([s, b, kl, tekst]) => `<g class="mk ${kl || "vil"}"><circle cx="${n1(m(G.T(b)))}" cy="${G.Y(s)}" r="${G.r + 2}"/>${tekst ? `<text x="${n1(m(G.T(b)))}" y="${G.Y(s) + 5}" font-size="14" font-weight="800" text-anchor="middle">${tekst}</text>` : ""}</g>`).join("");
    }

    /* ---------- Strengene ---------- */
    // Der strengen begynner å svinge: ved fingeren som holder den nede, ved kapoen eller ved salen.
    function baandPaa(s) {
      let b = kapo;
      for (const n in fingre) { const f = fingre[n]; if (f.ned > .5 && f.s && (f.barre ? s <= f.s && s >= f.til : f.s === s)) b = Math.max(b, f.b); }
      return b;
    }
    function tegnStrenger(tid) {
      let aktiv = false;
      for (let s = 1; s <= 6; s++) {
        const y = G.Y(s), L = G.streng.querySelector(`.s-linje[data-s="${s}"]`), B = G.streng.querySelector(`.s-bolge[data-s="${s}"]`), q = sv[s];
        const x0 = -8, alder = q ? (tid - q.t0) / 1000 : 9;
        if (!q || alder > q.varer) { if (q) delete sv[s]; L.setAttribute("d", `M${m(x0)} ${y}H${m(W + 8)}`); B.setAttribute("opacity", 0); continue; }
        aktiv = true;
        const bb = q.b, xs = bb > fra ? G.X(bb) : fra ? x0 : G.nut, brolengde = W * 1.7 - xs, a = q.a * Math.exp(-alder * (q.demp ? 9 : 2.1)) * (G.liten ? 5.5 : 7.5);
        const f = Math.sin(alder * Math.PI * 2 * 11), N = 10, opp = [], ned = [], mid = [];
        for (let i = 0; i <= N; i++) { const x = xs + (W + 8 - xs) * i / N, form = Math.sin(Math.PI * (x - xs) / brolengde) * a; mid.push(n1(m(x)) + " " + n1(y + form * f)); opp.push(n1(m(x)) + " " + n1(y - form)); ned.unshift(n1(m(x)) + " " + n1(y + form)); }
        L.setAttribute("d", `M${m(x0)} ${y}L${mid.join("L")}`);
        B.setAttribute("d", `M${opp.join("L")}L${ned.join("L")}Z`); B.setAttribute("opacity", n1(Math.min(.4, a / 12) * 10) / 10);
      }
      return aktiv;
    }

    /* ---------- Hånda ---------- */
    const hviler = n => ({ x: null, y: null, ned: 0, s: 0, b: 0, n });
    function maal(f) {   // hvor tuppen skal være
      if (!f || !f.s) return null;
      return { x: G.T(f.b) + (f.dx || 0) * (G.liten ? 15 : 21), y: G.Y(f.s) + (f.barre ? G.r * .3 : 0) };
    }
    const avst = () => G.liten ? 30 : 41;
    function haandplass(fg) {   // midten av hånda, så hver finger får kortest mulig vei
      const x = []; for (let n = 1; n <= 4; n++) { const p = maal(fg[n]); if (p) x.push(p.x - (n - 2.5) * avst()); }
      const min = G.nut + avst() * 1.7;
      const bar = Object.values(fg).find(f => f && f.barre); if (bar && fg[1] === bar) return maal(bar).x + avst() * 1.5;
      if (!x.length) return Math.max(min, G.T(Math.max(fra + 1, (valg.pos || fra + 1))) + avst() * 1.5);
      return Math.max(min - avst() * .8, Math.min(W - avst() * 1.6, x.reduce((a, b) => a + b, 0) / x.length));
    }
    let stilling = null;   // { cx, 1: {x, y, ned}, … } det som vises akkurat nå
    function stillingFor(fg) {
      const cx = haandplass(fg), ut = { cx };
      for (let n = 1; n <= 4; n++) { const p = maal(fg[n]), kx = cx + (n - 2.5) * avst(); ut[n] = p ? { x: p.x, y: p.y, ned: 1, til: fg[n].barre ? G.Y(fg[n].til) : null } : { x: kx + (n - 2.5) * 3, y: G.topp + 2, ned: 0, til: null }; }
      return ut;
    }
    function tegnHand() {
      if (valg.hand === false) { G.prikk.innerHTML = ""; for (let n = 1; n <= 4; n++) { const f = fingre[n]; if (f && f.s) prikk(n, maal(f), f); } return; }
      if (!stilling) stilling = stillingFor(fingre);
      const S = stilling, ky = G.topp - G.hh * .36, r0 = G.liten ? 14 : 19, r1 = G.liten ? 10.5 : 14;
      const ks = [0]; for (let n = 1; n <= 4; n++) ks[n] = { x: S.cx + (n - 2.5) * avst(), y: ky + [0, 5, 0, 1, 7][n] };
      for (let n = 1; n <= 4; n++) {
        const K = ks[n], T = S[n], Tm = { x: m(T.x), y: T.y - (T.loft || 0) }, Km = { x: m(K.x), y: K.y };
        // En barréfinger ligger rett over strengene, de andre bøyer seg ned mot tuppen.
        const C = T.til !== null && T.til !== undefined ? { x: Tm.x, y: G.topp - 4 } : { x: Km.x + (Tm.x - Km.x) * .3, y: Km.y + (Tm.y - Km.y) * .62 };
        const g = G.hand.querySelector(`.fg[data-f="${n}"]`);
        g.querySelector(".fi").setAttribute("d", HB.venstre() ? fingerform(Km, Tm, C, r0, r1) : fingerform(Km, Tm, C, r0, r1));
        const lx = Km.x + (Tm.x - Km.x) * .5, ly = Km.y + (Tm.y - Km.y) * .52;
        g.querySelector(".fl").setAttribute("d", `M${n1(lx - 6)} ${n1(ly)}q6 4 12 0`);
        G.hand.querySelector(`.kn[data-f="${n}"]`).setAttribute("transform", `translate(${n1(Km.x)} ${n1(Km.y + 2)})`);
      }
      const a = ks[1], b = ks[4], w = G.liten ? 21 : 29, vx = S.cx;
      const p = (x, y) => n1(m(x)) + " " + n1(y);
      const vk = `C${p(a.x - r0 - 3, a.y - 18)} ${p(vx - w * 2.1, -2)} ${p(vx - w * 1.7, -20)}`, hk = `C${p(b.x + r0 + 3, b.y - 18)} ${p(vx + w * 2.1, -2)} ${p(vx + w * 1.7, -20)}`;
      G.hand.querySelector(".palm").setAttribute("d", `M${p(a.x - r0 + .5, a.y + 5)}${vk}L${p(vx + w * 1.7, -20)}C${p(vx + w * 2.1, -2)} ${p(b.x + r0 + 3, b.y - 18)} ${p(b.x + r0 - .5, b.y + 5)}Z`);
      G.hand.querySelector(".palmk").setAttribute("d", `M${p(a.x - r0, a.y + 4)}${vk}M${p(b.x + r0, b.y + 4)}${hk}`);
      G.hand.querySelector(".erme").setAttribute("d", `M${p(vx - w * 2.1, -20)}L${p(vx - w * 1.95, G.hh * .1)}Q${p(vx, G.hh * .2)} ${p(vx + w * 1.95, G.hh * .1)}L${p(vx + w * 2.1, -20)}Z`);
      G.prikk.innerHTML = "";
      for (let n = 1; n <= 4; n++) if (S[n].ned > .25) prikk(n, S[n], S[n]);
    }
    function prikk(n, p, f) {
      const x = n1(m(p.x)), y = n1(p.y), r = G.r * (.75 + .25 * Math.min(1, p.ned === undefined ? 1 : p.ned));
      const til = f.til === undefined || f.til === null ? null : typeof f.til === "number" && f.til <= 6 && f.barre ? G.Y(f.til) : f.til;
      let u = "";
      if (til !== null) u += `<path d="M${x} ${n1(til)}V${y}" stroke="${INK}" stroke-width="${G.r * 1.5 + 5}" stroke-linecap="round"/><path d="M${x} ${n1(til)}V${y}" stroke="${F[n]}" stroke-width="${G.r * 1.5}" stroke-linecap="round"/>`;
      u += `<circle cx="${x}" cy="${y}" r="${n1(r)}" fill="${F[n]}" stroke="${INK}" stroke-width="2.6"/><text x="${x}" y="${n1(y + r * .42)}" font-size="${n1(r * 1.25)}" font-weight="800" text-anchor="middle" fill="${INK}">${n}</text>`;
      G.prikk.insertAdjacentHTML("beforeend", u);
    }
    function runde(tid) {
      raf = 0; if (!gaar) return;
      let mer = false;
      if (tween) {
        const t = Math.min(1, (tid - tween.t0) / tween.ms), e = myk(t);
        const A = tween.a, B = tween.b, S = { cx: A.cx + (B.cx - A.cx) * e };
        for (let n = 1; n <= 4; n++) {
          const flytt = Math.hypot(A[n].x - B[n].x, A[n].y - B[n].y) > 3;
          // Fingeren løfter seg litt på veien, og prikken kommer når den lander.
          S[n] = { x: A[n].x + (B[n].x - A[n].x) * e, y: A[n].y + (B[n].y - A[n].y) * e, ned: flytt ? (B[n].ned ? Math.max(0, (t - .75) * 4) : 0) : B[n].ned, loft: flytt ? Math.sin(t * Math.PI) * 7 : 0, til: t > .9 || !flytt ? B[n].til : null };
        }
        stilling = S; tegnHand();
        if (t >= 1) { const f = tween.ferdig; stilling = tween.b; tween = null; tegnHand(); f(); } else mer = true;
      }
      if (tegnStrenger(tid)) mer = true;
      if (mer) puls();
    }
    function puls() { if (!raf && gaar) raf = requestAnimationFrame(runde); }

    /* ---------- Det andre bruker ---------- */
    // fg: {1: {s, b, barre, til, dx}, …}
    function flytt(fg, ms = 380) {
      return new Promise(ferdig => {
        if (tween) { const f = tween.ferdig; tween = null; f(); }
        fingre = {}; for (const n in fg) fingre[n] = { ...fg[n], ned: 1 };
        const b = stillingFor(fingre);
        if (rolig() || ms <= 0 || valg.hand === false) { stilling = b; tegnHand(); ferdig(); return; }
        if (!stilling) stilling = stillingFor({});
        tween = { a: stilling, b, t0: performance.now(), ms, ferdig }; puls();
      });
    }
    // Fingre i samme bånd må dele plassen: den laveste fingeren litt bak, den høyeste tettest ved staven.
    function grepTilFingre(g) {
      const fg = {}; g.fingre.forEach(f => { fg[f.f] = { s: f.s, b: f.b, barre: f.barre, til: f.til }; });
      const pr = {}; g.fingre.filter(f => !f.barre).forEach(f => (pr[f.b] = pr[f.b] || []).push(f.f));
      for (const b in pr) { const l = pr[b].sort(); l.forEach((n, i) => { fg[n].dx = (i - (l.length - 1)) * 1 + (l.length > 1 ? .25 : 0); }); }
      return fg;
    }
    async function grep(g, { stegvis = false, ved, pause = 420, ms } = {}) {
      const nr = (grep.nr = (grep.nr || 0) + 1);
      grepNaa = g; apne = g.b;
      if (g.fra !== fra && !valg.fra) { fra = g.fra; til = g.fra ? g.fra + 5 : Math.max(til0, ...g.b.map(x => x || 0)); stilling = null; tween = null; fingre = {}; bygg(); }
      else navneskilt();
      const alle = grepTilFingre(g);
      if (!stegvis) { await flytt(alle, ms === undefined ? 420 : ms); return nr === grep.nr; }
      const naa = {}; await flytt({}, 260);
      for (const f of g.fingre) {
        if (nr !== grep.nr || !gaar) return false;
        naa[f.f] = alle[f.f]; if (ved) ved(f);
        await flytt(naa, 520); blink(f.s, f.b, "ned"); await HB.vent(rolig() ? 200 : pause);
      }
      return nr === grep.nr && gaar;
    }
    function finger(s, b, f, ms = 170) { grep.nr = (grep.nr || 0) + 1; return flytt(b ? { [f || 1]: { s, b } } : {}, ms); }
    function sving(s, { baand, styrke = 1, demp } = {}) { sv[s] = { t0: performance.now(), a: styrke, varer: demp ? .5 : 2.2, b: baand === undefined ? baandPaa(s) : baand + (baand ? 0 : kapo), demp }; if (!rolig()) puls(); else { G.streng.querySelector(`.s-linje[data-s="${s}"]`).setAttribute("opacity", 1); blink(s, baandPaa(s), "ned"); delete sv[s]; } }
    function merk(l) { merker.length = 0; (l || []).forEach(x => merker.push(x)); tegnMerker(); }
    function blink(s, b, kl) {
      const c = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      for (const [k, v] of Object.entries({ cx: n1(m(G.T(b))), cy: G.Y(s), r: G.r + 3, class: "blink " + kl })) c.setAttribute(k, v);
      G.blink.appendChild(c); setTimeout(() => c.remove(), 650);
    }
    function trykk(e) {
      e.preventDefault();
      const r = G.svg.getBoundingClientRect(), k = W / r.width; let x = (e.clientX - r.left) * k; const y = (e.clientY - r.top) * k; if (HB.venstre()) x = W - x;
      const s = Math.max(1, Math.min(6, Math.round((y - G.topp - G.pad) / G.sp) + 1));
      let b = fra; if (x > G.nut) { b = fra + 1; while (b < til && x > G.X(b)) b++; } else b = 0;
      valg.vedTrykk(s, b);
    }
    let sisteB = 0; const ro = valg.bredde || !window.ResizeObserver ? null : new ResizeObserver(() => { if (el.clientWidth && Math.abs(el.clientWidth - sisteB) > 3) { sisteB = el.clientWidth; stilling = null; if (tween) { const f = tween.ferdig; tween = null; f(); } bygg(); } });
    sisteB = el.clientWidth; bygg(); if (ro) ro.observe(el);
    return {
      el, grep, finger, sving, merk, blink, flytt,
      slipp: ms => { grep.nr = (grep.nr || 0) + 1; apne = null; navneskilt(); return flytt({}, ms === undefined ? 260 : ms); },
      apne: b => { apne = b; navneskilt(); },
      omraade: (f, t) => { if (f === fra && t === til) return; fra = f; til = t; stilling = null; tween = null; fingre = {}; bygg(); },
      settKapo: k => { kapo = k; G.kapo.innerHTML = ""; if (k) tegnKapo(); },
      baand: () => ({ fra, til }),
      plass: (s, b) => { const r = G.svg.getBoundingClientRect(), k = r.width / W; return { x: r.left + m(G.T(b)) * k, y: r.top + G.Y(s) * k }; },
      stopp() { gaar = false; grep.nr = (grep.nr || 0) + 1; cancelAnimationFrame(raf); if (tween) { const f = tween.ferdig; tween = null; f(); } if (ro) ro.disconnect(); }
    };
  }
  return { lag };
})();

/* ---------- Akkorddiagram ----------
   Slik det står i alle gitarbøker: halsen på høykant, dyp E til venstre (til høyre for venstrehendte). */
const DIAGRAM = (() => {
  const { INK, F } = HB;
  // vis: hvor mange av fingrene som er satt ned (undefined = alle)
  function svg(g, { vis, navn = true, navnetekst, liten } = {}) {
    const sp = 22, dy = 26, x0 = 30, y0 = navn ? 58 : 32, B = 4, W = 172, H = y0 + B * dy + 14, sv = HB.venstre();
    const X = s => sv ? x0 + (s - 1) * sp : x0 + (6 - s) * sp, fra = g.fra;
    let u = "";
    if (navn) u += `<text x="${x0 + sp * 2.5}" y="25" font-size="26" font-weight="800" text-anchor="middle" fill="currentColor">${navnetekst || GREP.vis(g.akk)}</text>`;
    for (let k = 0; k <= B; k++) u += `<path d="M${x0} ${y0 + k * dy}H${x0 + sp * 5}" stroke="currentColor" stroke-width="${!k && !fra ? 6 : 2}" stroke-linecap="round" class="d-b"/>`;
    for (let s = 1; s <= 6; s++) u += `<path class="d-s" data-s="${s}" d="M${X(s)} ${y0}V${y0 + B * dy}" stroke="currentColor" stroke-width="${1.2 + s * .3}"/>`;
    if (fra) u += `<text x="${sv ? x0 + sp * 5 + 20 : x0 - 20}" y="${y0 + dy * .66}" font-size="15" font-weight="800" text-anchor="middle" fill="currentColor">${fra + 1}</text>`;
    g.b.forEach((b, i) => {
      const s = 6 - i, x = X(s), y = y0 - 13;
      if (b === null) u += `<path d="M${x - 5} ${y - 5}l10 10m0-10l-10 10" stroke="#ff4f3b" stroke-width="3.2" stroke-linecap="round" class="d-o"/>`;
      else if (b === 0) u += `<circle cx="${x}" cy="${y}" r="5.4" fill="none" stroke="#1fb5a8" stroke-width="3" class="d-o"/>`;
    });
    const Y = b => y0 + (b - fra - .5) * dy;
    g.fingre.forEach((f, k) => {
      if (vis !== undefined && k >= vis) return;
      const ny = vis !== undefined && k === vis - 1;
      let q = "";
      if (f.barre) q += `<path d="M${X(f.s)} ${Y(f.b)}H${X(f.til)}" stroke="${INK}" stroke-width="20" stroke-linecap="round"/><path d="M${X(f.s)} ${Y(f.b)}H${X(f.til)}" stroke="${F[f.f]}" stroke-width="16" stroke-linecap="round"/><text x="${(X(f.s) + X(f.til)) / 2}" y="${Y(f.b) + 5.4}" font-size="15" font-weight="800" text-anchor="middle" fill="${INK}">${f.f}</text>`;
      else q += `<circle cx="${X(f.s)}" cy="${Y(f.b)}" r="10" fill="${F[f.f]}" stroke="${INK}" stroke-width="2.4"/><text x="${X(f.s)}" y="${Y(f.b) + 5.4}" font-size="15" font-weight="800" text-anchor="middle" fill="${INK}">${f.f}</text>`;
      u += `<g class="d-f${ny ? " ny" : ""}">${q}</g>`;
    });
    return `<svg class="diagram" viewBox="${liten ? 0 : 0} 0 ${W} ${H}" role="img" aria-label="${navn ? "Grepet " : ""}${navnetekst || GREP.vis(g.akk)}" font-family="'Baloo 2',system-ui,sans-serif">${u}</svg>`;
  }
  return { svg };
})();

/* ---------- Slagfeltet: strengene over lydhullet, sett forfra ---------- */
const SLAGFELT = (() => {
  const { INK, HUD, HUD2, F, rolig, n1, fingerform } = HB;
  const PF = { p: "#c9a2ff", i: F[1], m: F[2], a: F[3] };
  const TYKK = [0, 1.6, 2, 2.6, 3.2, 4, 4.8];
  const PLEKTER = `M0 15C-11 0-13-11-9-15-5-18 5-18 9-15 13-11 11 0 0 15Z`;

  function lag(el, valg = {}) {
    let W, H, m, G, gaar = true, raf = 0, demp = !!valg.demp;
    const sv = {}; let plekt = { y: 0, x: 0, luft: 0 }, bev = null, fing = {}, naaAkk = null;
    el.classList.add("slagfelt");
    function bygg() {
      W = Math.max(280, Math.min(900, valg.bredde || el.clientWidth || 600));
      const liten = W < 520, sp = valg.lav ? 19 : liten ? 24 : 28, pad = valg.lav ? 24 : liten ? 28 : 32; H = pad * 2 + sp * 5;
      const spv = HB.venstre(); m = x => spv ? W - x : x;
      G = { liten, sp, pad, Y: s => pad + (6 - s) * sp, px: W * .52, bro: W * .13, hull: W * .7 };
      if (demp) G.px = G.bro + 134 * (liten ? .9 : 1.05);
      const cy = H / 2, R = H * .5;
      let u = `<rect x="1.5" y="1.5" width="${W - 3}" height="${H - 3}" rx="18" fill="#e7a857" stroke="${INK}" stroke-width="3"/><g clip-path="url(#k${lag.nr = (lag.nr || 0) + 1})">`;
      for (let i = 0; i < 6; i++) u += `<path d="M0 ${H * (i + .5) / 6 + 4}q${W / 4} ${i % 2 ? 9 : -9} ${W / 2} 0t${W / 2} 0" stroke="#c98a3d" stroke-width="1.6" fill="none" opacity=".5"/>`;
      u += `<circle cx="${m(G.hull)}" cy="${cy}" r="${R + 11}" fill="#7a4a27"/><circle cx="${m(G.hull)}" cy="${cy}" r="${R + 5}" fill="none" stroke="#f3cf97" stroke-width="3" stroke-dasharray="7 6"/><circle cx="${m(G.hull)}" cy="${cy}" r="${R - 3}" fill="#2a1a12"/>`;
      u += `<rect x="${m(G.bro) - 15}" y="${G.Y(6) - 13}" width="30" height="${sp * 5 + 26}" rx="8" fill="#5b3a26" stroke="${INK}" stroke-width="2.6"/><rect x="${m(G.bro + 7) - 3}" y="${G.Y(6) - 9}" width="6" height="${sp * 5 + 18}" rx="3" fill="#fff7e6"/></g>`;
      u += `<clipPath id="k${lag.nr}"><rect x="3" y="3" width="${W - 6}" height="${H - 6}" rx="16"/></clipPath>`;
      const n = ["E", "H", "G", "D", "A", "E"];
      u += `<g class="s-str"></g>`;
      for (let s = 1; s <= 6; s++) u += `<g class="s-navn" data-s="${s}"><circle cx="${m(W - 17)}" cy="${G.Y(s)}" r="${valg.lav ? 8.5 : 10.5}" fill="#fff7e6" stroke="${INK}" stroke-width="2"/><text x="${m(W - 17)}" y="${G.Y(s) + 4.6}" font-size="13" font-weight="800" text-anchor="middle" fill="${INK}">${n[s - 1]}</text></g>`;
      u += `<g class="s-hand"></g>`;
      el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" width="100%" style="display:block;touch-action:${valg.vedStreng ? "none" : "auto"}" role="img" aria-label="Strengene sett forfra" font-family="'Baloo 2',system-ui,sans-serif">${u}</svg>`;
      G.svg = el.firstChild; G.str = G.svg.querySelector(".s-str"); G.hand = G.svg.querySelector(".s-hand"); 
      let st = ""; for (let s = 1; s <= 6; s++) st += `<path class="b" data-s="${s}" fill="#fff" opacity="0"/><path class="l" data-s="${s}" fill="none" stroke="${s > 3 ? "#8a5a22" : "#5b5f73"}" stroke-width="${TYKK[s] + 1.6}"/><path class="l2" data-s="${s}" fill="none" stroke="${s > 3 ? "#e8c186" : "#f5f6fb"}" stroke-width="${TYKK[s]}"/>`;
      G.str.innerHTML = st;
      if (valg.vedStreng) koble();
      plekt = { x: G.px, y: G.Y(6) - G.sp * .75, luft: 0 };
      for (const k of "pima") fing[k] = { s: { p: 5, i: 3, m: 2, a: 1 }[k], dy: 0 };
      tegnStr(0); tegnHand(); aktive();
    }
    function aktive() { for (let s = 1; s <= 6; s++) { const av = naaAkk && naaAkk.b[6 - s] === null; G.str.querySelectorAll(`[data-s="${s}"]`).forEach(p => p.style.opacity = av && !p.classList.contains("b") ? .3 : ""); } }
    function tegnStr(tid) {
      let akt = false;
      for (let s = 1; s <= 6; s++) {
        const y = G.Y(s), q = sv[s], x0 = G.bro + 7, x1 = W + 6, al = q ? (tid - q.t0) / 1000 : 9;
        const B = G.str.querySelector(`.b[data-s="${s}"]`), L = G.str.querySelector(`.l[data-s="${s}"]`), L2 = G.str.querySelector(`.l2[data-s="${s}"]`);
        if (!q || al > q.varer) { delete sv[s]; const d = `M${m(x0)} ${y}H${m(x1)}`; L.setAttribute("d", d); L2.setAttribute("d", d); B.setAttribute("opacity", 0); continue; }
        akt = true;
        const a = q.a * Math.exp(-al * (q.demp ? 9 : 2.1)) * G.sp * .3, f = Math.sin(al * Math.PI * 22), lang = (x1 - x0) * 1.5, N = 10, mid = [], o = [], ne = [];
        for (let i = 0; i <= N; i++) { const x = x0 + (x1 - x0) * i / N, v = Math.sin(Math.PI * (x - x0) / lang) * a; mid.push(n1(m(x)) + " " + n1(y + v * f)); o.push(n1(m(x)) + " " + n1(y - v)); ne.unshift(n1(m(x)) + " " + n1(y + v)); }
        L.setAttribute("d", "M" + mid.join("L")); L2.setAttribute("d", "M" + mid.join("L")); B.setAttribute("d", "M" + o.join("L") + "L" + ne.join("L") + "Z"); B.setAttribute("opacity", n1(Math.min(.55, a / 9) * 10) / 10);
      }
      return akt;
    }
    function tegnHand() {
      const hk = valg.hand === undefined ? "plekter" : valg.hand, sg = HB.venstre() ? -1 : 1, k = G.liten ? .9 : 1.05;
      if (!hk) { G.hand.innerHTML = ""; return; }
      if (hk === "plekter") {
        const l = plekt.luft, x = m(plekt.x - l * 10), y = plekt.y;
        // Hånda ligger bak plekteret, så strengene fortsatt synes.
        G.hand.innerHTML = `<g transform="translate(${n1(x)} ${n1(y)}) scale(${n1(sg * k * (1 + l * .08) * 100) / 100} ${n1(k * (1 + l * .08) * 100) / 100}) rotate(${n1((plekt.y - H / 2) / H * 16)})" opacity="${l ? .72 : 1}">
          <path d="M-170-70L-104-44-112 8-176-16Z" fill="#ff7a5c" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>
          ${demp ? `<path d="M-112-34C-140-26-160 0-154 34-150 62-128 70-112 52-96 34-84 20-76 4Z" fill="${HUD}" stroke="${INK}" stroke-width="2.8"/><path d="M-140 4q-6 20 4 40" fill="none" stroke="${HUD2}" stroke-width="2.4" stroke-linecap="round"/>` : ""}
          <path d="M-110-46C-86-52-58-46-40-32-30-24-32-6-40 6-54 22-84 22-104 12-116 6-120-40-110-46Z" fill="${HUD}" stroke="${INK}" stroke-width="2.8"/>
          <path d="M-58 14C-66 24-82 26-90 20M-46 6C-52 16-64 20-72 17" fill="none" stroke="${HUD2}" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M-48 2C-34 10-14 6-6-4-2-10-8-16-16-14L-44-16Z" fill="${HUD}" stroke="${INK}" stroke-width="2.6"/>
          <path d="${PLEKTER}" fill="#ff4f3b" stroke="${INK}" stroke-width="2.6"/>
          <path d="M-62-34C-44-40-16-30-3-18 4-10-2-2-12-5-26-10-44-14-56-14Z" fill="${HUD}" stroke="${INK}" stroke-width="2.6"/><path d="M-10-14q5 1 6 6" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/></g>`;
        return;
      }
      // Fingerspill: tommelen på de dype strengene, tre fingre på hver sin tynne streng.
      const hx = G.px - (G.liten ? 74 : 96), hy = H * .52, r = G.liten ? 9.5 : 12, xx = { p: G.px + (G.liten ? 34 : 44), i: G.px + 14, m: G.px - 4, a: G.px - (G.liten ? 20 : 26) };
      let u = `<path d="M${m(hx - 64)} ${hy - 66}L${m(hx - 10)} ${hy - 40}L${m(hx - 14)} ${hy + 27}L${m(hx - 84)} ${hy + 6}Z" fill="${HUD}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/><path d="M${m(hx - 190)} -30L${m(hx - 62)} -30L${m(hx - 44)} ${hy - 60}L${m(hx - 66)} ${hy + 14}Z" fill="#ff7a5c" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>`;
      for (const k2 of ["a", "m", "i", "p"]) {
        const f = fing[k2], y = G.Y(f.s) + f.dy, K = { x: m(hx + { p: -4, i: 2, m: -8, a: -20 }[k2]), y: hy + { p: -26, i: -4, m: 8, a: 14 }[k2] }, T = { x: m(xx[k2]), y };
        const C = { x: (K.x + T.x) / 2, y: k2 === "p" ? Math.min(K.y, y) - 4 : Math.max(K.y, y) * .55 + Math.min(K.y, y) * .45 };
        u += `<path d="${fingerform(K, T, C, r * 1.12, r * .92)}" fill="${HUD}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="${T.x}" cy="${n1(y)}" r="${r}" fill="${PF[k2]}" stroke="${INK}" stroke-width="2.4"/><text x="${T.x}" y="${n1(y + r * .42)}" font-size="${r * 1.35}" font-weight="800" text-anchor="middle" fill="${INK}">${k2}</text>`;
      }
      u += `<path d="M${m(hx - 30)} ${hy - 44}Q${m(hx + 10)} ${hy - 36} ${m(hx + 5)} ${hy - 12}Q${m(hx + 8)} ${hy + 18} ${m(hx - 14)} ${hy + 27}" fill="${HUD}"/>`;
      G.hand.innerHTML = u;
    }
    function runde(tid) {
      raf = 0; if (!gaar) return; let mer = false;
      if (bev) {
        const t = Math.min(1, (tid - bev.t0) / bev.ms); plekt.y = bev.a + (bev.b - bev.a) * t; plekt.luft = bev.luft ? Math.sin(t * Math.PI) : 0;
        bev.kryss = bev.kryss.filter(([s, y]) => { const forbi = bev.b > bev.a ? plekt.y >= y : plekt.y <= y; if (forbi) sett(s, bev); return !forbi; });
        tegnHand(); if (t >= 1) bev = null; else mer = true;
      }
      let fm = false; for (const k in fing) { const f = fing[k]; if (f.t0 !== undefined) { const t = (tid - f.t0) / 240; if (t >= 1) { delete f.t0; f.dy = 0; } else { f.dy = Math.sin(t * Math.PI) * (k === "p" ? 9 : -9); mer = true; } fm = true; } } if (fm) tegnHand();
      if (tegnStr(tid)) mer = true;
      if (mer) puls();
    }
    function puls() { if (!raf && gaar) raf = requestAnimationFrame(runde); }
    const sett = (s, o = {}) => { sv[s] = { t0: performance.now(), a: o.styrke || 1, varer: o.demp || demp ? .5 : 2.2, demp: o.demp || demp }; if (rolig()) { delete sv[s]; const e = G.svg.querySelector(`.s-navn[data-s="${s}"]`); e.classList.add("paa"); setTimeout(() => e.classList.remove("paa"), 300); } };
    // Hvilke strenger et slag treffer
    function strengerFor(hvor) {
      let l = [6, 5, 4, 3, 2, 1].filter(s => !naaAkk || naaAkk.b[6 - s] !== null);
      if (hvor === "bass") l = l.slice(0, 1); else if (hvor === "lyse") l = l.filter(s => s <= 4).slice(-3); else if (demp) l = l.filter(s => s >= 4);
      return l;
    }
    function dra(ret, { hvor = "alle", luft = false, ms = 130, demp: d } = {}) {
      const ned = ret === "ned", l = luft ? [] : strengerFor(hvor), hy = s => G.Y(s);
      const a = ned ? (l.length && hvor !== "alle" ? hy(l[0]) - G.sp * .6 : hy(6) - G.sp * .75) : hy(1) + G.sp * .75, b = ned ? (hvor === "bass" && l.length ? hy(l[0]) + G.sp * .6 : demp ? hy(4) + G.sp * .5 : hy(1) + G.sp * .75) : (hvor === "lyse" || (!luft && ret === "opp")) ? hy(4) - G.sp * .4 : hy(6) - G.sp * .75;
      // Oppslaget tar bare de tynneste strengene, slik man gjør på gitar.
      const tr = ned || demp ? l : l.filter(s => s <= 4);
      if (rolig()) { tr.forEach(s => sett(s)); plekt.y = b; tegnHand(); return tr; }
      bev = { a, b, t0: performance.now(), ms, luft, demp: d, kryss: tr.map(s => [s, hy(s)]) }; puls(); return tr;
    }
    function plukk(fg, st) { fg.forEach((k, i) => { fing[k].s = st[i]; fing[k].t0 = performance.now(); sett(st[i]); }); if (rolig()) { for (const k of fg) delete fing[k].t0; tegnHand(); } else puls(); }

    /* Fingeren over strengene på skjermen */
    function koble() {
      let sist = null, tatt = [], ret = 0;
      const y = e => (e.clientY - G.svg.getBoundingClientRect().top) * H / G.svg.getBoundingClientRect().height, xk = e => { let x = (e.clientX - G.svg.getBoundingClientRect().left) * W / G.svg.getBoundingClientRect().width; return HB.venstre() ? W - x : x; };
      const slutt = () => { if (tatt.length > 1 && valg.vedDrag) valg.vedDrag(ret > 0, tatt); tatt = []; };
      const treff = (s, ned) => { if (naaAkk && naaAkk.b[6 - s] === null) return; sett(s); puls(); tatt.push(s); valg.vedStreng(s, ned); };
      G.svg.addEventListener("pointerdown", e => {
        e.preventDefault(); try { G.svg.setPointerCapture(e.pointerId); } catch (x) {}
        sist = y(e); ret = 0; tatt = []; const s = Math.round(6 - (sist - G.pad) / G.sp);
        if (s >= 1 && s <= 6 && Math.abs(G.Y(s) - sist) < G.sp * .42) treff(s, true);
        plekt.x = Math.max(W * .35, Math.min(W * .8, xk(e))); plekt.y = sist; bev = null; tegnHand();
      });
      G.svg.addEventListener("pointermove", e => {
        if (sist === null) return;
        const n = y(e), r = Math.sign(n - sist); if (!r) return;
        if (ret && r !== ret && Math.abs(n - sist) > 1) slutt(); ret = r;
        const l = [1, 2, 3, 4, 5, 6].filter(s => { const q = G.Y(s); return r > 0 ? q > sist && q <= n : q < sist && q >= n; }).sort((a, b) => r > 0 ? b - a : a - b);
        l.forEach(s => treff(s, r > 0)); sist = n; plekt.y = n; plekt.x = Math.max(W * .35, Math.min(W * .8, xk(e))); tegnHand();
      });
      const opp = () => { if (sist !== null) { slutt(); sist = null; } };
      G.svg.addEventListener("pointerup", opp); G.svg.addEventListener("pointercancel", opp); ["mousedown", "dragstart"].forEach(t => G.svg.addEventListener(t, e => e.preventDefault()));
    }
    let sb = 0; const ro = valg.bredde || !window.ResizeObserver ? null : new ResizeObserver(() => { if (el.clientWidth && Math.abs(el.clientWidth - sb) > 3) { sb = el.clientWidth; bev = null; bygg(); } });
    sb = el.clientWidth; bygg(); if (ro) ro.observe(el);
    return { el, dra, plukk, sett: s => { sett(s); puls(); }, strengerFor, akkord(g) { naaAkk = g; aktive(); }, settDemp(d) { if (d !== demp) { demp = d; bev = null; bygg(); } }, stopp() { gaar = false; cancelAnimationFrame(raf); if (ro) ro.disconnect(); } };
  }
  return { lag };
})();

/* ---------- Pilene for et slagmønster ---------- */
const SLAGRAD = (() => {
  const pil = ned => `<svg viewBox="0 0 24 40" aria-hidden="true"><path d="${ned ? "M12 3V33M3 24L12 35 21 24" : "M12 37V7M3 16L12 5 21 16"}" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  function lag(el, mo) {
    const seks = mo.id === "seks-atte";
    el.className = "slagrad"; el.style.setProperty("--n", mo.slag.length);
    el.innerHTML = mo.slag.map((s, i) => `<div class="sl${s.r ? "" : " luft"}${s.trykk ? " trykk" : ""}${s.demp ? " demp" : ""}" data-i="${i}">${s.dod ? '<b class="tsj">✕</b>' : pil((s.r || s.luft) === "ned")}<i>${s.hvor === "bass" ? "bass" : s.demp ? "demp" : ""}</i><span>${seks ? i + 1 : i % 2 ? "og" : i / 2 + 1}</span></div>`).join("");
    const c = [...el.children];
    return { lys(i) { c.forEach((x, k) => x.classList.toggle("paa", k === i)); } };
  }
  return { lag };
})();
if (typeof window !== "undefined") Object.assign(window, { HB, HALS, DIAGRAM, SLAGFELT, SLAGRAD });
