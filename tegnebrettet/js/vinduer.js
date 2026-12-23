// Kortene og vinduene i tegningen: pensel, farger, blanding, lag, papir, speil, valg og «Ferdig».
const VINDU = (() => {
  const seg = (navn, liste, na) => `<div class="seg" role="group" data-seg="${navn}">${liste.map(([v, t]) => `<button type="button" data-v="${v}" aria-pressed="${String(v) === String(na)}">${t}</button>`).join("")}</div>`;
  const glider = (id, tekst, min, maks, v, vis) => `<label class="gl"><span>${tekst}<output id="${id}-v">${vis}</output></span><input type="range" id="${id}" min="${min}" max="${maks}" step="1" value="${v}"></label>`;

  // ---------- Penselkortet ----------
  let forhand = null;
  function kort() {
    const v = INNST.verktoy, p = TEGN.pensel(v), alt = INNST.modus === "alt", e = $("penselkort"), s = TEGN.str(), [a, b] = TEGN.STRUTVALG(v);
    const navn = VERKTOY.find(x => x[0] === v)[1];
    let h = `<div class="pk-topp"><b>${navn}</b><button type="button" class="rund liten" data-les aria-label="Les høyt">${IKONER.svg("les")}</button><button type="button" class="rund liten" data-lukk aria-label="Lukk">${IKONER.svg("lukk")}</button></div><p class="hj">${esc(VERKTOY_HJELP[v].replace(/^[^.]+\. /, ""))}</p>`;
    if (p && !p.stempel) h += `<canvas class="forhand" width="600" height="190" aria-hidden="true"></canvas>`;
    if (v === "stempel") h += `<div class="stempler">${STEMPLER.liste.map(id => `<button type="button" data-st="${id}" aria-pressed="${id === INNST.stempel}" aria-label="${STEMPLER.navn(id)}">${STEMPLER.svg(id, INNST.farge)}</button>`).join("")}</div>`;
    if (v === "form") h += `<div class="former">${Object.entries(FORMER.navn).map(([id, n]) => `<button type="button" data-form="${id}" aria-pressed="${id === INNST.form}">${formIkon(id)}<span>${n}</span></button>`).join("")}</div>` + seg("formFyll", [["false", "Omriss"], ["true", "Fylt"]], INNST.formFyll);
    if (v === "visk") h += seg("viskMyk", [["false", "Hard"], ["true", "Myk"]], INNST.viskMyk);
    if (v === "fyll") h += `<p class="hj"><b>Tett hull i streken</b></p>` + seg("tett", [[0, "Av"], [1, "Små"], [2, "Store"]], INNST.tett) + (alt ? glider("g-tol", "Fyll også lignende farger", 5, 120, INNST.tol, INNST.tol) : "");
    if (v !== "fyll" && v !== "hent") h += glider("g-str", v === "stempel" || v === "tekst" ? "Størrelse" : "Tykkelse", 0, 100, Math.round(Math.log(s / a) / Math.log(b / a) * 100), s);
    if (v !== "visk" && v !== "hent" && v !== "stempel") h += glider("g-dekk", "Dekkevne", 10, 100, Math.round((INNST.dekk[v] || 1) * 100), Math.round((INNST.dekk[v] || 1) * 100) + " %");
    if (alt && p && !p.stempel && v !== "visk") h += glider("g-stab", "Jevn strek", 0, 90, Math.round((INNST.stab[v] == null ? p.stab : INNST.stab[v]) * 100), Math.round((INNST.stab[v] == null ? p.stab : INNST.stab[v]) * 100) + " %");
    e.innerHTML = h; kortForhand();
  }
  const formIkon = id => { const p = { linje: "M8 40L40 8", firkant: "M8 9H40V39H8Z", sirkel: "M24 7A17 17 0 1 1 23.9 7Z", trekant: "M24 7L42 40H6Z", stjerne: "M24 5L29 18L43 19L32 28L36 42L24 34L12 42L16 28L5 19L19 18Z", hjerte: "M24 42C6 30 4 20 6 14C9 5 21 5 24 15C27 5 39 5 42 14C44 20 42 30 24 42Z" }[id]; return `<svg class="ik" viewBox="0 0 48 48" fill="${id === "linje" ? "none" : INNST.formFyll ? INNST.farge : "none"}" stroke="${INNST.formFyll && id !== "linje" ? "currentColor" : INNST.farge}" stroke-width="${INNST.formFyll ? 3 : 4}" stroke-linejoin="round" stroke-linecap="round"><path d="${p}"/></svg>`; };
  function kortForhand() {
    const c = $("penselkort").querySelector("canvas"); if (!c) return;
    const v = INNST.verktoy, p = TEGN.pensel(v); if (!p) return;
    if (!forhand) { forhand = new Motor({ b: 600, h: 190, angre: false }); forhand.lag.push(forhand.nyttLag("f")); }
    const m = forhand; m.papir = { slag: "hvit", farge: TEGN.m ? TEGN.m.papir.farge : "#ffffff" };
    m.na.cx.setTransform(1, 0, 0, 1, 0, 0); m.na.cx.clearRect(0, 0, 600, 190);
    if (p.visk) { m.na.cx.fillStyle = INNST.farge; m.na.cx.fillRect(0, 40, 600, 110); }
    const s = m.begynn({ pensel: v, farge: INNST.farge, str: TEGN.str(v), dekk: p.visk ? 1 : INNST.dekk[v] || 1, stab: 0, fro: 5, trykk: true, myk: INNST.viskMyk });
    for (let i = 0; i <= 60; i++) { const u = i / 60; s.legg(60 + u * 480, 95 + Math.sin(u * Math.PI * 2) * 42, .25 + .6 * Math.sin(u * Math.PI), 0, 8); }
    m.avslutt(); m.logg = []; m.samle(c.getContext("2d"));
  }
  function kortHendelser() {
    const e = $("penselkort");
    e.addEventListener("input", x => {
      const t = x.target, v = INNST.verktoy, [a, b] = TEGN.STRUTVALG(v), ut = $(t.id + "-v");
      if (t.id === "g-str") { const s = Math.round(a * Math.pow(b / a, t.value / 100)); TEGN.settStr(s); ut.textContent = s; TEGN.tegnFarger(); }
      if (t.id === "g-dekk") { INNST.dekk[v] = t.value / 100; ut.textContent = t.value + " %"; }
      if (t.id === "g-stab") { INNST.stab[v] = t.value / 100; ut.textContent = t.value + " %"; }
      if (t.id === "g-tol") { INNST.tol = +t.value; ut.textContent = t.value; }
      lagreInnst(); kortForhand();
    });
    e.addEventListener("click", x => {
      const st = x.target.closest("[data-st]"), f = x.target.closest("[data-form]"), s = x.target.closest("[data-seg] button");
      if (x.target.closest("[data-lukk]")) { TEGN.lukkKort(); return; }
      if (x.target.closest("[data-les]")) { TALE.si(VERKTOY_HJELP[INNST.verktoy]); return; }
      if (st) { INNST.stempel = st.dataset.st; STEMPLER.gjorKlar(INNST.stempel, INNST.farge); LYD.stempel(); lagreInnst(); e.querySelectorAll("[data-st]").forEach(q => q.setAttribute("aria-pressed", q === st)); TEGN.tegnVerktoy(); }
      if (f) { INNST.form = f.dataset.form; LYD.trykk(); lagreInnst(); kort(); }
      if (s) { const n = s.parentNode.dataset.seg, v = s.dataset.v; INNST[n] = v === "true" ? true : v === "false" ? false : +v; lagreInnst(); LYD.trykk(); kort(); }
    });
  }

  // ---------- Fargehjulet ----------
  const hsv = (h, s, v) => { const f = n => { const k = (n + h / 60) % 6; return v - v * s * Math.max(0, Math.min(k, 4 - k, 1)); }; return PENSLER.hex(f(5) * 255, f(3) * 255, f(1) * 255); };
  function tilHsv(x) { const [r, g, b] = PENSLER.rgb(x).map(v => v / 255), M = Math.max(r, g, b), m = Math.min(r, g, b), d = M - m; let h = 0; if (d) { if (M === r) h = ((g - b) / d + 6) % 6; else if (M === g) h = (b - r) / d + 2; else h = (r - g) / d + 4; } return [h * 60, M ? d / M : 0, M]; }
  function hjul() {
    let [h, s, v] = tilHsv(INNST.farge);
    const d = dialog("Fargehjul", `<div class="hjul"><div class="ringen"><i class="tomme" id="h-ring"></i></div><div class="ruta"><i class="tomme" id="h-rute"></i></div></div>
      <div class="hj-rad"><i class="proeve"></i><b class="hj-navn"></b><button type="button" class="rund liten" id="hj-les" aria-label="Les høyt">${IKONER.svg("les")}</button></div><button type="button" class="knapp gronn" id="hj-bruk">Bruk fargen</button>`, { kl: "liten", les: "Dra rundt i ringen for å velge farge. Dra i ruta for å gjøre den lysere eller mørkere." });
    const H = d.querySelector(".hjul"), ring = d.querySelector(".ringen"), rute = d.querySelector(".ruta"); let hva = null;
    const vis = () => {
      const f = hsv(h, s, v), r = H.clientWidth / 2, R = r * .87, a = (h - 90) * Math.PI / 180;
      rute.style.setProperty("--h", `hsl(${h} 100% 50%)`); $("h-ring").style.cssText = `left:${r + Math.cos(a) * R}px;top:${r + Math.sin(a) * R}px;background:hsl(${h} 100% 50%)`;
      $("h-rute").style.cssText = `left:${s * 100}%;top:${(1 - v) * 100}%;background:${f}`; d.querySelector(".proeve").style.background = f; d.querySelector(".hj-navn").textContent = fargenavn(f);
    };
    const velg = e => {
      const r = H.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
      if (hva === "ring") h = (Math.atan2(y, x) * 180 / Math.PI + 450) % 360; else { const q = rute.getBoundingClientRect(); s = klem((e.clientX - q.left) / q.width, 0, 1); v = 1 - klem((e.clientY - q.top) / q.height, 0, 1); }
      vis();
    };
    H.addEventListener("pointerdown", e => { hva = Math.hypot(e.clientX - H.getBoundingClientRect().left - H.clientWidth / 2, e.clientY - H.getBoundingClientRect().top - H.clientWidth / 2) > H.clientWidth * .37 ? "ring" : "rute"; try { H.setPointerCapture(e.pointerId); } catch (x) {} velg(e); });
    H.addEventListener("pointermove", e => { if (hva) velg(e); }); H.addEventListener("pointerup", () => { hva = null; }); H.addEventListener("pointercancel", () => { hva = null; });
    H.addEventListener("touchmove", e => e.cancelable && e.preventDefault(), { passive: false });
    d.querySelector("#hj-les").onclick = () => TALE.si(fargenavn(hsv(h, s, v)));
    d.querySelector("#hj-bruk").onclick = () => { TEGN.velgFarge(hsv(h, s, v)); d.lukk(); };
    vis(); requestAnimationFrame(vis);
  }

  // ---------- Bland to farger ----------
  // Maling blander seg ved at hver farge tar bort lys. Derfor blir gul og blå grønn, og ikke grå som på en skjerm.
  // Datamaskinen blander lys (rød + grønn = gul). Barnet blander maling. Derfor regnes fargene om til rød, gul og blå
  // maling (og svart), blandes der, og regnes tilbake. Hjørnene er det barnet kjenner fra malekoppen.
  const MALING = [[1, 1, 1], [.93, .16, .14], [1, .84, .12], [1, .53, .1], [.16, .42, .93], [.55, .3, .84], [.2, .7, .3], [.46, .29, .17]]; // bit 1 rød, bit 2 gul, bit 4 blå
  const tilLys = ([r, g, b, s]) => [0, 1, 2].map(i => { let u = 0; for (let h = 0; h < 8; h++) u += MALING[h][i] * (h & 1 ? r : 1 - r) * (h & 2 ? g : 1 - g) * (h & 4 ? b : 1 - b); return u * (1 - s * .93); });
  const malingAv = new Map();
  function tilMaling(hex) {
    if (malingAv.has(hex)) return malingAv.get(hex);
    const M = PENSLER.rgb(hex).map(x => x / 255), feil = p => { const u = tilLys(p); return (u[0] - M[0]) ** 2 + (u[1] - M[1]) ** 2 + (u[2] - M[2]) ** 2 + .004 * (p[3] + Math.min(p[0], p[1], p[2])); };
    let best = [0, 0, 0, 0], f = feil(best);
    const prov = p => { const e = feil(p); if (e < f) { f = e; best = p; return true; } return false; };
    for (let r = 0; r <= 4; r++) for (let g = 0; g <= 4; g++) for (let b = 0; b <= 4; b++) for (let s = 0; s <= 4; s++) prov([r / 4, g / 4, b / 4, s / 4]);
    for (let d = .125; d > .004; d /= 2) for (let n = 0, bedre = true; bedre && n < 12; n++) { bedre = false; for (let i = 0; i < 4; i++) for (const v of [d, -d]) { const p = best.slice(); p[i] = klem(p[i] + v, 0, 1); if (prov(p)) bedre = true; } }
    const u = tilLys(best), ut = { p: best, rest: M.map((x, i) => x - u[i]) }; if (malingAv.size > 200) malingAv.clear(); malingAv.set(hex, ut); return ut;
  }
  function blandMaling(a, b, t = .5) {
    const A = tilMaling(a), B = tilMaling(b), l = (x, y) => x + (y - x) * t, p = A.p.map((x, i) => l(x, B.p[i]));
    // To sterke farger gir en sterk farge, ikke en utvannet
    const mest = Math.max(p[0], p[1], p[2]), skal = l(Math.max(...A.p.slice(0, 3)), Math.max(...B.p.slice(0, 3))); if (mest > .01) for (let i = 0; i < 3; i++) p[i] = Math.min(1, p[i] * skal / mest);
    return PENSLER.hex(...tilLys(p).map((x, i) => klem(x + l(A.rest[i], B.rest[i]), 0, 1) * 255));
  }
  function bland() {
    let a = "#ffd21f", b = INNST.farge === "#ffd21f" ? "#2b6be8" : INNST.farge, na = 0, t = 50, rort = false;
    const d = dialog("Bland farger", `<div class="blande"><button type="button" class="bolle" data-b="0"><i></i><span></span></button><b class="pl">+</b><button type="button" class="bolle" data-b="1"><i></i><span></span></button></div>
      <div class="gryte" aria-hidden="true"><i class="d1"></i><i class="d2"></i><i class="d3"></i></div><p class="blir" role="status"></p>
      <label class="gl"><span>Hvor mye av hver?</span><input type="range" id="bl-t" min="10" max="90" value="50"></label>
      <div class="pal liten">${PALETT.map(([h, n]) => `<button type="button" class="fg" data-f="${h}" style="--f:${h}" aria-label="${n}"></button>`).join("")}</div>
      <div class="rad"><button type="button" class="knapp alt" id="bl-igjen">${IKONER.svg("igjen")}<span>Rør om</span></button><button type="button" class="knapp gronn" id="bl-bruk">Bruk fargen</button></div>`, { les: "Velg to farger. Rør om, og se hva de blir." });
    const ut = () => blandMaling(a, b, t / 100), g = d.querySelector(".gryte");
    function vis(ror) {
      const [k0, k1] = d.querySelectorAll(".bolle"); k0.style.setProperty("--f", a); k1.style.setProperty("--f", b); k0.setAttribute("aria-pressed", na === 0); k1.setAttribute("aria-pressed", na === 1);
      k0.lastChild.textContent = fargenavn(a); k1.lastChild.textContent = fargenavn(b);
      g.style.setProperty("--a", a); g.style.setProperty("--b", b); g.style.setProperty("--c", ut()); g.style.setProperty("--t", t / 100);
      d.querySelector(".blir").innerHTML = `${esc(fargenavn(a))} + ${esc(fargenavn(b))} = <b>${esc(fargenavn(ut()))}</b>`;
      if (ror) { g.classList.remove("ror"); void g.offsetWidth; g.classList.add("ror"); LYD.plopp(); clearTimeout(d._t); d._t = setTimeout(() => STEMME.paa() && TALE.si(`${fargenavn(a)} og ${fargenavn(b)} blir ${fargenavn(ut())}`), 900); }
    }
    d.addEventListener("click", e => {
      const k = e.target.closest(".bolle"), f = e.target.closest("[data-f]");
      if (k) { na = +k.dataset.b; vis(); }
      if (f) { if (na) b = f.dataset.f; else a = f.dataset.f; na ^= 1; rort = true; vis(true); }
      if (e.target.closest("#bl-igjen")) vis(true);
      if (e.target.closest("#bl-bruk")) { TEGN.velgFarge(ut()); d.lukk(); }
    });
    d.querySelector("#bl-t").addEventListener("input", e => { t = +e.target.value; vis(); });
    vis(); g.classList.add("ror");
  }

  // ---------- Lag ----------
  function lag() {
    const m = TEGN.m;
    const d = dialog("Lag", `<p class="hj">Lag er som gjennomsiktige ark oppå hverandre. Tegn bakgrunnen på ett og figuren på et annet, så ødelegger du ikke noe.</p><div class="lagliste"></div>
      <div class="rad"><button type="button" class="knapp gronn" id="lag-ny">${IKONER.svg("pluss")}<span>Nytt lag</span></button><label class="knapp alt">${IKONER.svg("bilde")}<span>Hent et bilde</span><input type="file" accept="image/*" id="lag-bilde" class="skjult-felt"></label></div>`, { kl: "bred", les: "Lag er som gjennomsiktige ark oppå hverandre.", lukket: () => TEGN.visLag() });
    const L = d.querySelector(".lagliste");
    function vis() {
      L.innerHTML = m.lag.map((l, i) => `<div class="lagrad ${i === m.aktiv ? "na" : ""}" data-i="${i}"><button type="button" class="lag-mini" data-g="velg" aria-label="Tegn på ${esc(l.navn)}" aria-pressed="${i === m.aktiv}"></button>
        <div class="lag-midt"><div class="lag-navn"><button type="button" data-g="navn">${esc(l.navn)}</button>${i === m.aktiv ? `<small>Du tegner her</small>` : ""}</div><label class="gl"><input type="range" min="5" max="100" value="${Math.round(l.dekk * 100)}" aria-label="Dekkevne for ${esc(l.navn)}"></label></div>
        <div class="lag-kn">${kn("syn", l.synlig ? "oye" : "oyeav", l.synlig ? "Skjul" : "Vis")}${kn("laas", l.laas ? "laas" : "laasopp", l.laas ? "Lås opp" : "Lås")}${kn("opp", "opp", "Flytt opp", i === m.lag.length - 1)}${kn("ned", "ned", "Flytt ned", i === 0)}${kn("slaa", "slaa", "Slå sammen med laget under", i === 0)}${kn("slett", "slett", "Slett laget", m.lag.length < 2)}</div></div>`).reverse().join("");
      L.querySelectorAll(".lag-mini").forEach(b => { const i = +b.closest("[data-i]").dataset.i, c = m.bilde(120, { bare: i, linjer: false }); b.append(c); });
      d.querySelector("#lag-ny").disabled = m.lag.length >= m.maksLag;
    }
    const kn = (g, ik, t, av) => `<button type="button" class="rund liten" data-g="${g}" aria-label="${t}" title="${t}" ${av ? "disabled" : ""}>${IKONER.svg(ik)}</button>`;
    L.addEventListener("click", async e => {
      const b = e.target.closest("[data-g]"); if (!b) return; const i = +b.closest("[data-i]").dataset.i, l = m.lag[i], g = b.dataset.g; LYD.trykk();
      if (g === "velg") { m.aktiv = i; TEGN.visLag(); }
      if (g === "syn") m.sett(i, "synlig", !l.synlig); if (g === "laas") m.sett(i, "laas", !l.laas);
      if (g === "opp") m.flyttLag(i, i + 1); if (g === "ned") m.flyttLag(i, i - 1); if (g === "slaa") m.slaaSammen(i); if (g === "slett") m.fjernLag(i);
      if (g === "navn") { const n = await spoerNavn("Navn på laget", l.navn); if (n) m.sett(i, "navn", n); }
      vis();
    });
    L.addEventListener("input", e => { const r = e.target.closest("[data-i]"); if (r && e.target.type === "range") m.sett(+r.dataset.i, "dekk", e.target.value / 100); });
    d.querySelector("#lag-ny").onclick = () => { if (!m.leggTilLag()) brod("Det er ikke plass til flere lag", "lag"); LYD.plopp(); vis(); };
    d.querySelector("#lag-bilde").onchange = async e => { const f = e.target.files[0]; if (!f) return; await hentBilde(f); vis(); };
    vis();
  }
  async function hentBilde(fil) {
    const m = TEGN.m; if (m.lag.length >= m.maksLag) { brod("Det er ikke plass til flere lag", "lag"); return; }
    try { const b = await LAGER.bildeAv(await fil.arrayBuffer(), fil.type || "image/jpeg"); m.leggBilde(b, "Bilde"); brod("Bildet ligger på et eget lag", "bilde"); } catch (e) { LYD.nei(); brod("Bildet kunne ikke åpnes", "bilde"); }
  }

  // ---------- Papir og speil ----------
  function papir() {
    const m = TEGN.m;
    const d = dialog("Papir", `<div class="papirer"></div><h3>Farge</h3><div class="pal papirfarger"></div>`, { les: "Velg papir. Skrivelinjer er fine når du vil skrive ord." });
    const vis = () => {
      d.querySelector(".papirer").innerHTML = Object.entries(PAPIR.slag).map(([id, n]) => `<button type="button" data-p="${id}" aria-pressed="${id === m.papir.slag}"><canvas width="150" height="104"></canvas><span>${n}</span></button>`).join("");
      d.querySelectorAll("[data-p]").forEach(b => PAPIR.tegn(b.firstChild.getContext("2d"), { slag: b.dataset.p, farge: m.papir.farge }, 150, 104, .22));
      d.querySelector(".papirfarger").innerHTML = PAPIR.farger.map(([h, n]) => `<button type="button" class="fg" data-pf="${h}" style="--f:${h}" aria-pressed="${h === m.papir.farge}" aria-label="${n}"></button>`).join("");
    };
    d.addEventListener("click", e => { const p = e.target.closest("[data-p]"), f = e.target.closest("[data-pf]"); if (!p && !f) return; LYD.trykk(); m.settPapir({ slag: p ? p.dataset.p : m.papir.slag, farge: f ? f.dataset.pf : m.papir.farge }); TEGN.visPapir(); vis(); });
    vis();
  }
  function speil() {
    const prov = n => { const m = PENSLER.speil(n, 50, 50); return `<svg viewBox="0 0 100 100" fill="none" stroke-width="5" stroke-linecap="round">${m.map((M, i) => `<path d="M57 42Q74 34 70 14M62 28Q72 30 80 24" stroke="${["#ff4f3b", "#8a4fd8", "#1fb5a8", "#ffa01f"][n ? i % 4 : 0]}" transform="matrix(${M.map(v => v.toFixed(3)).join(" ")})"/>`).join("")}</svg>`; };
    const d = dialog("Speil", `<p class="hj">Det du tegner, blir speilet. Med 6 eller 8 blir det en mandala.</p><div class="speiler">${[[0, "Av"], [2, "2"], [4, "4"], [6, "6"], [8, "8"]].map(([n, t]) => `<button type="button" data-n="${n}" aria-pressed="${n === TEGN.sym}">${prov(n)}<span>${t}</span></button>`).join("")}</div>`, { les: "Det du tegner, blir speilet. Med seks eller åtte blir det en mandala." });
    d.addEventListener("click", e => { const b = e.target.closest("[data-n]"); if (b) { TEGN.settSpeil(+b.dataset.n); LYD.fin(); d.lukk(); } });
  }

  // ---------- Mer ----------
  function mer() {
    const T = TEGN.T, m = T.motor, f = m.film, k = (id, ik, t) => `<button type="button" data-m="${id}">${IKONER.svg(ik)}<span>${t}</span></button>`;
    const d = dialog("Mer", `<div class="merliste">${k("navn", "navn", "Gi navn")}${k("papir", "papir", "Papir")}${f ? "" : k("spill", "spill", "Se hvordan du tegnet")}${f ? "" : k("lag", "lag", "Lag")}${T.meta.ark ? k("speil", "speil", "Speil") : ""}${f ? "" : k("bilde", "bilde", "Hent et bilde")}${k("lagre", "del", "Lagre bildet")}${k("tom", "tom", "Tomt ark")}${k("lyd", INNST.lyd ? "les" : "lydav", INNST.lyd ? "Lyd er på" : "Lyd er av")}${k("valg", "innst", "Valg")}</div><h3>Verktøy</h3>${seg("modus", [["enkel", "Enkel"], ["alt", "Alt"]], INNST.modus)}<input type="file" accept="image/*" class="skjult-felt" id="mer-bilde">`, { kl: "liten" });
    d.addEventListener("click", async e => {
      const s = e.target.closest("[data-seg] button"); if (s) { INNST.modus = s.dataset.v; if (INNST.modus === "enkel" && !VERKTOY.find(x => x[0] === INNST.verktoy)[2]) INNST.verktoy = "tusj"; lagreInnst(); LYD.trykk(); TEGN.tegnVerktoy(); TEGN.tegnTopp(); TEGN.tegnFarger(); d.lukk(); return; }
      const b = e.target.closest("[data-m]"); if (!b) return; const v = b.dataset.m; LYD.trykk();
      if (v === "bilde") { $("mer-bilde").click(); return; }
      if (v === "lyd") { INNST.lyd = !INNST.lyd; lagreInnst(); LYD.trykk(); b.innerHTML = IKONER.svg(INNST.lyd ? "les" : "lydav") + `<span>${INNST.lyd ? "Lyd er på" : "Lyd er av"}</span>`; return; }
      d.lukk();
      if (v === "navn") { const n = await spoerNavn("Hva heter tegningen?", T.meta.navn); if (n != null && TEGN.T === T) { T.meta.navn = n; T.meta.behold = true; await LAGER.lagre(T.meta, m); TEGN.tegnTopp(); } }
      if (v === "papir") papir(); if (v === "lag") lag(); if (v === "speil") speil(); if (v === "valg") valg(); if (v === "spill") AVSPILL.vis(); if (v === "lagre") lagreBilde();
      if (v === "tom") { if (!TEGN.kanTegne()) return; if (await sporsmaal("Tomt ark?", m.lag.length > 1 && !f ? "Det du har tegnet på dette laget, blir borte. Du kan angre." : "Det du har tegnet, blir borte. Du kan angre.", "Ja, tøm", "Nei")) { m.tomLag(m.aktiv); LYD.bla(); } }
    });
    d.querySelector("#mer-bilde").onchange = async e => { const f0 = e.target.files[0]; d.lukk(); if (f0) await hentBilde(f0); };
  }
  function lagreBilde() {
    const T = TEGN.T, mini = T.motor.bilde(520);
    EKSPORT.delDialog("Lagre bildet", T.meta.navn || T.meta.oppdrag || "Tegning", async () => { const c = T.motor.bilde(0), b = await EKSPORT.blobAv(c); c.width = 0; return b; }, { bilde: mini });
  }

  // ---------- Valg ----------
  function valg() {
    const rad = (t, u, s) => `<div class="valg"><div><b>${t}</b><small>${u}</small></div>${s}</div>`;
    const d = dialog("Valg", rad("Verktøy", "«Enkel» har de viktigste. «Alt» har flere pensler, former, ord og lag.", seg("modus", [["enkel", "Enkel"], ["alt", "Alt"]], INNST.modus)) +
      rad("Hvor er verktøyene?", "Velg høyre hvis du tegner med venstre hånd.", seg("side", [["v", "Venstre"], ["h", "Høyre"]], INNST.side)) +
      rad("Hva gjør én finger?", INNST.penn ? "Du har brukt penn her. Med «Automatisk» tegner bare pennen, og fingrene flytter arket. Da gjør det ikke noe om hånda hviler på skjermen." : "Med «Automatisk» tegner fingeren til en penn blir brukt. Etterpå tegner bare pennen, så hånda kan hvile på skjermen.", seg("finger", [["auto", "Automatisk"], ["tegn", "Tegner"], ["flytt", "Flytter"]], INNST.finger)) +
      rad("Pene former", "Tegn en ring eller en strek, og hold stille på slutten. Da blir den helt jevn.", seg("holdForm", [["true", "På"], ["false", "Av"]], INNST.holdForm)) +
      rad("Lyd", "Små lyder når du tegner og trykker.", seg("lyd", [["true", "På"], ["false", "Av"]], INNST.lyd)) +
      `<h3>Fingertriks</h3><ul class="triks"><li><b>To fingre</b> på arket: dra, zoom og drei.</li><li><b>Trykk med to fingre:</b> angre.</li><li><b>Trykk med tre fingre:</b> gjør om.</li><li><b>Hold fingeren stille</b> på en farge i tegningen: hent fargen.</li><li><b>Hold fingeren på en farge</b> i paletten: hør hva den heter.</li><li><b>Trykk på penselen en gang til:</b> velg tykkelse.</li></ul>`, {});
    d.addEventListener("click", e => {
      const s = e.target.closest("[data-seg] button"); if (!s) return; const n = s.parentNode.dataset.seg, v = s.dataset.v; INNST[n] = v === "true" ? true : v === "false" ? false : v;
      if (n === "modus" && v === "enkel" && !VERKTOY.find(x => x[0] === INNST.verktoy)[2]) INNST.verktoy = "tusj";
      lagreInnst(); LYD.trykk(); s.parentNode.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b === s)); side(); if (TEGN.T) { TEGN.tegnVerktoy(); TEGN.tegnTopp(); TEGN.tegnFarger(); }
    });
  }
  const side = () => $("s-tegn").classList.toggle("hoyre", INNST.side === "h");

  // ---------- Ferdig ----------
  async function ferdig() {
    const T = TEGN.T, m = T.motor, meta = T.meta;
    if (meta.bok) { await BOK.tilbake(meta); return; }
    if (m.film) { FILM.spill(); return; }
    const nok = m.logg.filter(o => o.t === "strek" || o.t === "fyll" || o.t === "form").length;
    if (!nok) { brod("Tegn litt først!", "blyant"); LYD.nei(); return; }
    TEGN.lagreNaa();
    let mynt = 0;
    const helt = meta.leksjon && LEKSJON.helt && nok >= LEKSJONER.find(l => l.id === meta.leksjon).steg.length; // alle stegene, og minst én strek for hvert
    if (helt) mynt = LEKSJON.fullfort(meta.leksjon);
    if (meta.dagens && nok >= 4) mynt = belonn(5, "oppdrag-" + meta.dagens);
    LYD.hurra();
    const ros = trekk(["Så fint!", "Wow!", "Kjempebra!", "For en tegning!", "Dette er kunst!"]);
    const d = dialog(ros, `<div class="del-bilde"></div>${helt || meta.dagens ? `<p class="midt"><b>${helt ? "Du klarte hele tegningen!" : "Dagens oppdrag er gjort!"}</b></p>` : ""}<div class="merliste">
      <button type="button" data-f="spill">${IKONER.svg("spill")}<span>Se hvordan du tegnet</span></button><button type="button" data-f="lagre">${IKONER.svg("del")}<span>Lagre bildet</span></button>
      <button type="button" data-f="mer">${IKONER.svg("blyant")}<span>Tegn mer</span></button><button type="button" data-f="hjem">${IKONER.svg("galleri")}<span>Mine tegninger</span></button></div>`, { kl: "liten" });
    d.querySelector(".del-bilde").append(m.bilde(560)); konfetti();
    d.addEventListener("click", e => { const b = e.target.closest("[data-f]"); if (!b) return; d.lukk(); const v = b.dataset.f; if (v === "spill") AVSPILL.vis(); if (v === "lagre") lagreBilde(); if (v === "hjem") location.hash = "#galleri"; });
    return mynt;
  }
  return { kort, kortForhand, kortHendelser, hjul, bland, blandMaling, lag, papir, speil, mer, valg, side, ferdig, lagreBilde };
})();
