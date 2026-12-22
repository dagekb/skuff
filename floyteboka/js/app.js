/* ============================================================
   Fløyteboka: forsiden, leksjonene, verktøyene og lagringen

   Adressene: #  (forsiden)   #l/<leksjon>   #s/<sang>   #v/<verktøy>
   Lagres i localStorage «skuff-floytebok-v1». barn/synk.js slår sammen to
   enheter ved å ta det høyeste tallet, så alt som er fremgang, er tall som
   bare øker. Tid øves per enhet (ovd[dato][enhet] = sekunder), så ingenting
   telles to ganger. Innstillinger er tekst eller sant/usant.
   ============================================================ */
(() => {
  const KEY = "skuff-floytebok-v1", $ = s => document.querySelector(s), rot = $("#rot");
  const obj = o => o && typeof o === "object" && !Array.isArray(o) ? o : {};
  let S = les(), stopp = null, lytter = false, side = "", ventMedalje = -1;

  function les() {
    let d = {}; try { d = obj(JSON.parse(localStorage.getItem(KEY))); } catch (e) {}
    ["p", "medalje", "premier", "ovd", "best", "vis"].forEach(k => d[k] = obj(d[k]));
    if (d.system !== "tysk") d.system = "barokk";
    return d;
  }
  // En annen fane kan ha lagret i mellomtiden. Fremgangen flettes, så ingen stjerner går tapt.
  function lagre() {
    const f = les();
    if ((+f.nullstilt || 0) <= (+S.nullstilt || 0) && (+f.nullstilt || 0) === (+S.nullstilt || 0)) {
      for (const k of ["p", "medalje", "best"]) for (const i in f[k]) S[k][i] = Math.max(+S[k][i] || 0, +f[k][i] || 0);
      for (const d in f.ovd) { S.ovd[d] = obj(S.ovd[d]); for (const e in f.ovd[d]) S.ovd[d][e] = Math.max(+S.ovd[d][e] || 0, +f.ovd[d][e] || 0); }
    }
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
  }
  const iso = (d = new Date()) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  function enhet() { let e = null; try { e = localStorage.getItem("skuff-enhet"); if (!e) { e = Math.random().toString(36).slice(2, 8); localStorage.setItem("skuff-enhet", e); } } catch (x) {} return e || "denne"; }
  const gi = (n, k) => { try { return SKATT.gi(n, "floyte", k); } catch (e) { return 0; } };

  /* ---------- Tiden man øver ---------- */
  let sistA = 0, ulagret = 0;
  function aktiv() {
    const n = Date.now(), d = n - sistA; sistA = n; if (d <= 0 || d > 25000) return;
    const k = iso(), o = S.ovd[k] = obj(S.ovd[k]), e = enhet(); o[e] = (+o[e] || 0) + d / 1000; ulagret += d;
    if (ulagret > 8000) { ulagret = 0; o[e] = Math.round(o[e]); lagre(); dagsmynter(); }
  }
  const sekDag = k => Object.values(obj(S.ovd[k])).reduce((s, x) => s + (+x || 0), 0);
  const dagsmynter = () => { if (sekDag(iso()) >= 600) gi(3, "dag:" + iso()); };
  function rekke() { let n = 0; const d = new Date(); if (sekDag(iso(d)) < 60) d.setDate(d.getDate() - 1); while (sekDag(iso(d)) >= 60) { n++; d.setDate(d.getDate() - 1); } return n; }

  /* ---------- Fremgang ---------- */
  const st = id => Math.min(3, +S.p[id] || 0), apen = i => i === 0 || S.alle === true || st(BOK.alle[i].id) > 0 || st(BOK.alle[i - 1].id) > 0;
  const kapFerdig = k => BOK.kap[k].l.every(l => st(l.id) > 0), antFerdig = () => BOK.alle.filter(l => st(l.id)).length, neste = () => { const i = BOK.alle.findIndex(l => !st(l.id)); return i < 0 ? BOK.alle.length - 1 : i; };
  const sangLeksjon = {}; BOK.alle.forEach(l => { if (l.ov.s && !sangLeksjon[l.ov.s]) sangLeksjon[l.ov.s] = l; });
  // Tonene barnet har møtt. Voksne som har låst opp alt, får alle fra boka.
  const kan = () => { let m = 0; BOK.alle.forEach((l, i) => { if (st(l.id)) m = i; }); const t = BOK.laert(S.alle === true ? BOK.alle.length - 1 : m); return (t.length >= 3 ? t : ["B4", "A4", "G4"]).sort((a, b) => LYD.midi(a) - LYD.midi(b)); };

  /* ---------- Opplesing ---------- */
  const auto = () => S.vis.les !== false;
  function si(t, tving) { if (lytter || !LYD.kanLese) return; if (tving || auto()) LYD.les(String(t).replace(/«|»/g, "").replace(/♯/g, "iss")); }

  function kontekst(ferdig) {
    return { system: S.system, valg: S.vis, lagre, aktiv, ferdig, si: t => si(t), vurder, lytter(paa) { lytter = paa; if (paa) LYD.tiStille(); }, settSystem(s) { S.system = s === "tysk" ? "tysk" : "barokk"; lagre(); } };
  }

  /* ---------- Dialog ---------- */
  let dlgF = null, forFokus = null;
  function dialog(html, valg = {}) {
    lukk(); forFokus = document.activeElement;
    const o = document.createElement("div"); o.className = "ov"; o.innerHTML = `<div class="ovc" role="dialog" aria-modal="true">${html}</div>`; document.body.appendChild(o);
    // Svaret kan selv åpne en ny dialog. Da er det den som skal bli stående.
    dlgF = o; const svar = f => { if ((!f || f() !== false) && dlgF === o) lukk(); };
    o.addEventListener("click", e => { const b = e.target.closest("[data-d]"); if (b) { const f = valg[b.dataset.d]; if (f !== undefined) svar(f); } else if (e.target === o && valg.nei !== undefined) { lukk(); if (valg.nei) valg.nei(); } });
    o.addEventListener("keydown", e => { if (e.key === "Escape" && valg.nei !== undefined) { lukk(); if (valg.nei) valg.nei(); } if (e.key === "Enter" && e.target.tagName === "INPUT" && valg.ok) svar(valg.ok); if (e.key === "Tab") { const l = [...o.querySelectorAll("button,input,a")]; if (!l.length) return; if (e.shiftKey && document.activeElement === l[0]) { e.preventDefault(); l[l.length - 1].focus(); } else if (!e.shiftKey && document.activeElement === l[l.length - 1]) { e.preventDefault(); l[0].focus(); } } });
    const f = o.querySelector("input") || o.querySelector(".big") || o.querySelector("button"); if (f) f.focus({ preventScroll: true }); return o;
  }
  function lukk() { if (dlgF) { dlgF.remove(); dlgF = null; if (forFokus && document.contains(forFokus)) forFokus.focus({ preventScroll: true }); } }
  function konfetti() { if (rolig()) return; for (let i = 0; i < 44; i++) { const s = document.createElement("i"); s.className = "cf"; s.style.cssText = `left:${Math.random() * 100}vw;background:${TEGN.KFARGE[i % 11]};animation-delay:${Math.random() * .6}s;animation-duration:${1.8 + Math.random() * 1.4}s`; document.body.appendChild(s); setTimeout(() => s.remove(), 3900); } }
  // «Jeg klarte det»: barnet sier selv hvordan det gikk.
  function vurder(cb) {
    dialog(`<h2>Hvordan gikk det?</h2><div class="fjes">${["Jeg øver mer", "Ganske bra", "Kjempebra!"].map((t, i) => `<button type="button" data-d="v${i}">${GLAD(i)}${t}</button>`).join("")}</div><button type="button" class="pill" data-d="nei">Spill litt til</button>`, { v0: () => cb(1), v1: () => cb(2), v2: () => cb(3), nei: null });
    si("Hvordan gikk det?");
  }

  /* ---------- Rammen rundt hver side ---------- */
  function rens() { if (stopp) { const f = stopp; stopp = null; try { f(); } catch (e) { console.error(e); } } lytter = false; LYD.tiStille(); LYD.stopp(); lukk(); if (ulagret) { ulagret = 0; lagre(); } }
  const topp = (t, ek = "") => `<div class="lh"><a class="rund" href="#" aria-label="Til boka">${IKON.tilbake}</a><h2>${t}</h2>${ek}</div>`;
  const lesKnapp = () => LYD.kanLese ? `<button type="button" class="rund" data-les aria-label="Les høyt">${IKON.hoyt}</button>` : "";
  function lesSiden() { const e = [...rot.querySelectorAll(".sporsmal,.meld,.si p,p.small")].find(x => x.offsetParent && x.textContent.trim()); if (e) si(e.textContent, true); }

  /* ---------- Forsiden ---------- */
  const VIK = {
    sanger: `<rect x="8" y="6" width="34" height="38" rx="6" fill="#ff6fb5" stroke="#1d1a2f" stroke-width="3"/><path d="M14 6v38" stroke="#1d1a2f" stroke-width="3"/><path d="M24 32V17l12-3v14" fill="none" stroke="#fff" stroke-width="3.500"/><circle cx="21" cy="32" r="4" fill="#fff"/><circle cx="33" cy="28" r="4" fill="#fff"/>`,
    grep: `<path d="M20 4h10l2 40H18z" fill="#fff3da" stroke="#1d1a2f" stroke-width="3" stroke-linejoin="round"/>${[12, 18, 24, 31, 37].map((y, i) => `<circle cx="25" cy="${y}" r="2.600" fill="${i < 3 ? "#ff4f3b" : "#fff"}" stroke="#1d1a2f" stroke-width="1.800"/>`).join("")}`,
    skjerm: `<rect x="5" y="8" width="40" height="32" rx="6" fill="#4aa3ff" stroke="#1d1a2f" stroke-width="3"/>${[[14, 18], [25, 18], [36, 18], [14, 30], [25, 30], [36, 30]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="4" fill="${i % 2 ? "#ffd23f" : "#1d1a2f"}"/>`).join("")}`,
    hva: `<rect x="17" y="4" width="16" height="25" rx="8" fill="#3cc46b" stroke="#1d1a2f" stroke-width="3"/><path d="M10 22a15 15 0 0 0 30 0M25 37v8M17 45h16" fill="none" stroke="currentColor" stroke-width="3.500" stroke-linecap="round"/>`,
    kort: `<rect x="6" y="10" width="24" height="32" rx="5" fill="#fff" stroke="#1d1a2f" stroke-width="3" transform="rotate(-10 18 26)"/><rect x="20" y="8" width="24" height="32" rx="5" fill="#ffd23f" stroke="#1d1a2f" stroke-width="3" transform="rotate(8 32 24)"/><circle cx="29" cy="29" r="4" fill="#1d1a2f"/><path d="M33 29V15" stroke="#1d1a2f" stroke-width="3"/>`,
    gehor: `<path d="M16 34q-4-8-4-14a13 13 0 0 1 26 0q0 8-7 12-3 3-4 8-2 6-7 5-4-1-4-7" fill="#f6c7a0" stroke="#1d1a2f" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M19 21a6 6 0 0 1 12 0q0 4-4 6" fill="none" stroke="#1d1a2f" stroke-width="3" stroke-linecap="round"/>`,
    pust: `<path d="M27 4q18 8 15 24H27zM23 8q-14 8-14 20h14z" fill="#fff" stroke="#1d1a2f" stroke-width="3" stroke-linejoin="round"/><path d="M5 32h40q-5 12-14 12H18Q9 44 5 32z" fill="#ff6b3d" stroke="#1d1a2f" stroke-width="3" stroke-linejoin="round"/>`,
    rytme: `<path d="M6 14h26v20H6zM32 20h9l4 7v7H32z" fill="#9b5cff" stroke="#1d1a2f" stroke-width="3" stroke-linejoin="round"/><circle cx="14" cy="38" r="5" fill="#ffd23f" stroke="#1d1a2f" stroke-width="3"/><circle cx="35" cy="38" r="5" fill="#ffd23f" stroke="#1d1a2f" stroke-width="3"/>`,
    metronom: `<path d="M18 5h14l9 39H9z" fill="#c46a1b" stroke="#1d1a2f" stroke-width="3" stroke-linejoin="round"/><path d="M25 38L36 12" stroke="#fff" stroke-width="3.500" stroke-linecap="round"/><circle cx="32" cy="21" r="4" fill="#ffd23f" stroke="#1d1a2f" stroke-width="2.500"/>`,
    dagbok: `<rect x="6" y="9" width="38" height="35" rx="6" fill="#fff" stroke="#1d1a2f" stroke-width="3"/><path d="M6 19h38" stroke="#1d1a2f" stroke-width="3"/><path d="M6 15a6 6 0 0 1 6-6h26a6 6 0 0 1 6 6v4H6z" fill="#ff4f3b" stroke="#1d1a2f" stroke-width="3"/><path d="M16 31l6 6 12-12" fill="none" stroke="#17a34a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`,
    samling: `<circle cx="25" cy="25" r="20" fill="#ffd23f" stroke="#1d1a2f" stroke-width="3"/><path d="M25 12l4 8 9 1-6.500 6 1.600 9L25 32l-8.100 4 1.600-9L12 21l9-1z" fill="#fff" stroke="#1d1a2f" stroke-width="2.500" stroke-linejoin="round"/>`
  };
  const vik = k => `<svg viewBox="0 0 50 50" aria-hidden="true">${VIK[k]}</svg>`;
  const VERKTOY = [["sanger", "Sangbok"], ["grep", "Grepstabell"], ["skjerm", "Skjermfløyte"], ["hva", "Hva spiller jeg?"], ["kort", "Notekort"], ["gehor", "Hermegåsa"], ["pust", "Pustespill"], ["rytme", "Rytmetoget"], ["metronom", "Metronom"], ["dagbok", "Øvedagbok"], ["samling", "Min samling"]];
  function helten() {
    const n = (x, y, c, d) => `<g class="sv sv-hopp" style="animation-delay:${d}s"><ellipse cx="${x}" cy="${y}" rx="10" ry="8" transform="rotate(-20 ${x} ${y})" fill="${c}" stroke="#1d1a2f" stroke-width="3"/><path d="M${x + 9} ${y - 4}v-30q11 2 11 13" fill="none" stroke="#1d1a2f" stroke-width="3.600"/></g>`;
    return `<svg viewBox="0 0 400 290" aria-hidden="true"><rect x="4" y="4" width="392" height="282" rx="34" fill="#cdeeff" stroke="#1d1a2f" stroke-width="4"/><clipPath id="hl"><rect x="6" y="6" width="388" height="278" rx="32"/></clipPath><g clip-path="url(#hl)"><circle cx="338" cy="58" r="30" fill="#ffd23f"/><path d="M0 226Q100 184 210 220T400 206V300H0Z" fill="#8fdc9b"/><path d="M0 256Q130 222 250 252T400 244V300H0Z" fill="#6cc97f"/><g transform="translate(98 24) scale(1.02)">${TEGN.barn(null)}</g>${SCENE.fig("pip", 14, 150, 1.02, "sv-hopp")}${SCENE.fig("damp", 276, 134, 1.24)}</g>${n(60, 80, "#ff4f3b", 0)}${n(98, 48, "#9b5cff", .2)}${n(300, 116, "#ff6fb5", .4)}</svg>`;
  }
  function forside() {
    const i = neste(), l = BOK.alle[i], alt = antFerdig() === BOK.alle.length, stj = BOK.alle.reduce((s, x) => s + st(x.id), 0), r = rekke();
    rot.innerHTML = `<div class="hero"><div><h1>Fløyteboka</h1><p class="lead">${S.navn ? esc(S.navn) + " lærer" : "Lær"} blokkfløyte med Pip og Damp</p>
      <div class="stats"><span class="stat" title="Stjerner">${TEGN.stjerne(true, 22)} ${stj}</span><span class="stat" title="Leksjoner">${antFerdig()} av ${BOK.alle.length}</span>${r > 1 ? `<span class="stat">${r} dager på rad</span>` : ""}<span class="stat" id="mynt"></span></div>
      <div class="rad"><a class="big" href="#l/${l.id}">${IKON.spill} ${alt ? "Spill finalen igjen" : antFerdig() ? "Fortsett" : "Begynn her"}</a><button type="button" class="big alt" data-voksne>For voksne</button></div>
      ${alt ? "" : `<p class="small" style="margin-top:10px">Neste: <b>${l.t}</b></p>`}
      <div class="rad minf" style="margin-top:14px" role="group" aria-label="Hvilken fløyte"><b>Min fløyte:</b>${["barokk", "tysk"].map(s => `<button type="button" class="pill" data-sys="${s}" aria-pressed="${S.system === s}">${s === "tysk" ? "Tysk (G)" : "Barokk (B)"}</button>`).join("")}<a class="pill" href="#l/k1-system" aria-label="Hva er forskjellen på barokk og tysk?" style="text-decoration:none">?</a></div></div>
      <div class="kunst">${helten()}</div></div>
      <div class="verk">${VERKTOY.map(([k, t]) => `<a class="vk" href="#v/${k}" style="text-decoration:none;color:var(--ink)">${vik(k)}<span>${t}</span></a>`).join("")}</div>
      ${BOK.kap.map((k, ki) => `<section class="kap" style="--kf:${TEGN.KFARGE[ki]}"><div class="kaph">${TEGN.medalje(ki, !!S.medalje[ki])}<div><h2>${ki + 1}. ${k.t}</h2><p class="small">${k.u}${S.premier[ki] ? ` · Premie: ${esc(S.premier[ki])}` : ""}</p></div></div><div class="tiles">${k.l.map(l => {
        const a = apen(l.i), s = st(l.id), n = (l.lar || [])[0];
        return `<button type="button" class="tile ${a ? "" : "laast"} ${l.i === i && !alt ? "neste" : ""}" data-l="${l.i}" aria-label="${l.t}${a ? s ? `, ${s} stjerner` : "" : ", låst"}"><span class="tn">${!a ? IKON.laas : n ? GREP.tekst(n) : l.li + 1}</span><span class="tt">${l.t.replace("genstem", "gen&shy;stem")}</span><span class="ts">${[1, 2, 3].map(x => TEGN.stjerne(x <= s, 19)).join("")}</span></button>`;
      }).join("")}</div></section>`).join("")}
      <p class="small" style="text-align:center">Lyden fra mikrofonen blir på denne enheten. Den lagres ikke og sendes ikke noe sted.</p>`;
    try { SKATT.vis($("#mynt")); } catch (e) { $("#mynt").remove(); }
  }
  rot.addEventListener("click", e => {
    const t = e.target.closest("[data-l]"); if (t) { LYD.start(); const i = +t.dataset.l; if (!apen(i)) { t.classList.remove("bad"); void t.offsetWidth; t.classList.add("bad"); si("Den er låst ennå. Gjør den forrige først."); return; } location.hash = "l/" + BOK.alle[i].id; return; }
    const s = e.target.closest("[data-sys]"); if (s) { S.system = s.dataset.sys; lagre(); vis(); return; }
    if (e.target.closest("[data-voksne]")) return port(); if (e.target.closest("[data-les]")) { LYD.start(); return lesSiden(); }
    if (e.target.closest("[data-auto]")) { S.vis.les = !auto(); lagre(); const b = e.target.closest("[data-auto]"); b.setAttribute("aria-pressed", auto()); if (!auto()) LYD.tiStille(); }
  });
  document.addEventListener("click", e => { if (e.target.closest("a.big,.tile,.vk")) LYD.start(); }, true);

  /* ---------- En leksjon: steg, øving og stjerner ---------- */
  function leksjon(l) {
    let k = 0, sc = null;
    const slutt = () => { if (sc) { sc.stopp(); sc = null; } };
    function steg() {
      slutt(); const [n, p, t] = l.steg[k], tekst = typeof t === "function" ? t(S.system) : t; aktiv();
      rot.innerHTML = `<div class="steg">${topp(l.t, LYD.kanLese ? `<button type="button" class="pill" data-auto aria-pressed="${auto()}">Les for meg</button>` : "")}<div class="sc2"><div class="scene"></div><div><div class="si">${TEGN.figur(k % 2 ? "damp" : "pip")}<p aria-live="polite">${tekst}</p>${lesKnapp()}</div>
        <div class="rad midt" data-lydrad hidden><button type="button" class="big alt" data-lyd>${IKON.spill} Hør</button></div><div class="prikker" aria-label="Steg ${k + 1} av ${l.steg.length}">${l.steg.map((_, i) => `<i class="${i === k ? "paa" : i < k ? "gjort" : ""}"></i>`).join("")}</div>
        <div class="nav">${k ? `<button type="button" class="big alt" data-til="-1">${IKON.tilbake} Tilbake</button>` : `<button type="button" class="big alt" data-til="99">Hopp til øvingen</button>`}<button type="button" class="big" data-til="1">${k === l.steg.length - 1 ? "Nå øver vi!" : "Videre"} ${IKON.frem}</button></div></div></div></div>`;
      sc = SCENE.vis($(".scene"), n, p, S.system);
      if (sc.lyd) { $("[data-lydrad]").hidden = false; $("[data-lyd]").onclick = () => { LYD.start(); LYD.tiStille(); LYD.stopp(); aktiv(); sc.lyd(); }; }
      rot.querySelectorAll("[data-til]").forEach(b => b.onclick = () => { LYD.start(); LYD.stopp(); k += +b.dataset.til; if (k >= l.steg.length) { slutt(); oving(l); } else { steg(); scrollTo(0, 0); } });
      si(tekst);
    }
    stopp = slutt; steg();
  }
  function oving(l) {
    LYD.tiStille(); scrollTo(0, 0);
    rot.innerHTML = `${topp(l.t, `${lesKnapp()}<button type="button" class="rund" data-steg aria-label="Se forklaringen igjen">?</button>`)}<div class="ovplass"></div>`;
    const ctx = kontekst((stj, ek) => ferdig(l, stj, ek)), ov = l.ov, f = ov.type === "sang" || ov.type === "duett" ? OVING.sang : SPILL[ov.type];
    const o = f($(".ovplass"), ov, ctx); stopp = () => o.stopp(); window.FLOYTE_OVING = o;
    $("[data-steg]").onclick = () => { rens(); leksjon(l); };
  }
  function ferdig(l, stj, ek = {}) {
    aktiv(); const for_ = st(l.id), ny = !for_, plass = l.i; let m = 0;
    S.p[l.id] = Math.max(for_, stj); if (ek.sek) S.best.pust = Math.max(+S.best.pust || 0, ek.sek); if (ek.prosent) S.best.rytme = Math.max(+S.best.rytme || 0, ek.prosent);
    if (ny) m += gi(5, "leksjon:" + l.id); for (let i = 1; i <= stj; i++) m += gi(1, `stjerne:${l.id}:${i}`);
    if (kapFerdig(l.ki) && !S.medalje[l.ki]) { S.medalje[l.ki] = 1; ventMedalje = l.ki; m += gi(10, "medalje:" + l.ki); }
    if (antFerdig() === BOK.alle.length && !S.diplom) S.diplom = new Date().toLocaleDateString("nb-NO", { day: "numeric", month: "long", year: "numeric" });
    lagre(); KLANG.fanfare(); konfetti();
    const n = BOK.alle[plass + 1], ros = trekk(["Bravo!", "Så flott!", "Hurra!", "Kjempefint!", "For en fløytist!"]), til = f => () => { if (ventMedalje >= 0) { const k = ventMedalje; ventMedalje = -1; medalje(k, f); return false; } f(); };
    dialog(`<h2>${ros}</h2><div class="sterk">${[1, 2, 3].map(i => TEGN.stjerne(i <= stj, 62)).join("")}</div>${ny ? `<p style="font-weight:700">Nytt klistremerke!</p>${TEGN.dyr(l.i)}<p style="font-size:21px;font-weight:800">${TEGN.dyrNavn(l.i)}</p>` : stj > for_ ? `<p style="font-weight:700">Ny rekord på denne!</p>` : ""}${m ? `<p class="stat">+${m} mynter</p>` : ""}
      <div class="rad midt">${n ? `<button type="button" class="big" data-d="neste">Neste ${IKON.frem}</button>` : ""}<button type="button" class="big alt" data-d="igjen">${IKON.igjen} Igjen</button><button type="button" class="big alt" data-d="hjem">Til boka</button></div>`,
      { neste: til(() => { lukk(); gaaTil("l/" + n.id); }), igjen: til(() => { lukk(); rens(); oving(l); }), hjem: til(() => { lukk(); gaaTil(""); }) });
    si(ros);
  }
  function medalje(k, f) {
    KLANG.fanfare(); konfetti(); const siste = antFerdig() === BOK.alle.length;
    dialog(`${TEGN.medalje(k)}<h2>Medalje!</h2><p>Kapittel ${k + 1}, «${BOK.kap[k].t}», er ferdig.</p>${S.premier[k] ? `<div class="premie">Premie: ${esc(S.premier[k])}</div><p class="small">Vis dette til en voksen!</p>` : ""}${siste ? `<p><b>Du har fått diplom!</b> Det ligger i «Min samling».</p>` : ""}<button type="button" class="big" data-d="ok">Hurra!</button>`, { ok: () => { if (siste) { lukk(); gaaTil("v/samling"); } else f(); } });
    si(`Medalje! Kapittel ${k + 1} er ferdig.`);
  }
  const gaaTil = h => { if (location.hash.slice(1) === h) vis(); else location.hash = h; };

  /* ---------- Verktøyene ---------- */
  const V = {};
  V.sanger = () => {
    const l = Object.keys(sangLeksjon).map(s => ({ s, l: sangLeksjon[s], egen: /^Egen/.test(SANG[s].o) }));
    const tegn = q => { const rad = x => { const a = apen(x.l.i), n = st(x.l.id); return `<a class="lr ${a ? "" : "laast"}" ${a ? `href="#s/${x.s}"` : 'aria-disabled="true"'} style="--kf:${TEGN.KFARGE[x.l.ki]};text-decoration:none;color:var(--ink)"><span class="nr">${a ? x.l.ki + 1 : IKON.laas}</span><span style="flex:1">${esc(SANG[x.s].t)}<small>${esc(SANG[x.s].o)}</small></span><span class="ts">${n ? TEGN.stjerne(true, 19) + n : ""}</span></a>`; }; $(".sl").innerHTML = `<h3 style="margin:14px 0 8px">Sanger og stykker</h3><div class="liste">${l.filter(x => !x.egen).map(rad).join("")}</div><h3 style="margin:18px 0 8px">Øvelser</h3><div class="liste">${l.filter(x => x.egen).map(rad).join("")}</div>`; };
    rot.innerHTML = topp("Sangbok") + `<p class="small">${l.filter(x => !x.egen).length} sanger og ${l.filter(x => x.egen).length} øvelser. En sang låses opp når du kommer til den i boka. Tallet viser kapittelet.</p><div class="sl"></div>`; tegn();
  };
  V.grep = () => {
    let n = kan()[kan().length - 1], mot = null, modus = false, fl = null, sc = null, alt = null, trT = null;
    rot.innerHTML = topp("Grepstabell") + `<div class="rad" style="margin-bottom:12px"><b>Fløyte:</b>${["barokk", "tysk"].map(s => `<button type="button" class="pill" data-s="${s}">${s === "tysk" ? "Tysk" : "Barokk"}</button>`).join("")}<button type="button" class="pill" data-over aria-pressed="false">Vis overgang mellom to</button></div><div class="to"><div class="stor"></div><div class="det"></div></div><div class="gtab" style="margin-top:16px"></div><p class="small" style="margin-top:12px">Fylt hull er dekket. Halvt fylt betyr en liten åpning med tommelen, eller bare det ene av de to små hullene. T er tommelhullet bak.</p>`;
    const sys = () => S.system;
    function tabell() { $(".gtab").innerHTML = GREP.TONER.map(x => `<button type="button" class="gk" data-n="${x}" aria-pressed="${x === n || x === mot}" aria-label="${GREP.fullt(x)}"><b class="${GREP.morkFarge(x) ? "mork" : ""}" style="--c:${GREP.farge(x)}">${GREP.tekst(x)}</b>${TEGN.mini(GREP.grep(x, sys()), { h: 84, farge: GREP.farge(x) })}<i>${GREP.hoyde(x) ? GREP.hoyde(x) > 1 ? "høyest" : "høy" : ["C", "C♯", "D", "E♭"].includes(GREP.tekst(x)) ? "lav" : "&nbsp;"}</i></button>`).join(""); rot.querySelectorAll("[data-s]").forEach(b => b.setAttribute("aria-pressed", b.dataset.s === sys())); $("[data-over]").setAttribute("aria-pressed", modus); }
    function detalj() {
      if (sc) { sc.stopp(); sc = null; } if (alt) { alt.stopp(); alt = null; } const s = $(".stor"), d = $(".det");
      if (mot) { sc = SCENE.vis(s, "bytte", { a: n, b: mot }, sys()); d.innerHTML = `<div class="kort"><h2>${GREP.fullt(n)} til ${GREP.fullt(mot)}</h2><p style="margin:8px 0 12px;font-weight:700">Disse fingrene flytter seg: ${GREP.endringTekst(GREP.grep(n, sys()), GREP.grep(mot, sys()))}</p><div class="rad"><button type="button" class="big" data-lyd>${IKON.spill} Hør</button><button type="button" class="big alt" data-en>Vis bare ${GREP.uttale(n)}</button></div></div>`; $("[data-lyd]").onclick = () => { LYD.start(); LYD.stopp(); sc.lyd(); }; $("[data-en]").onclick = () => { mot = null; modus = false; oppd(); }; return; }
      fl = TEGN.floyte(s, { system: sys() }); fl.sett(GREP.grep(n, sys()), { farge: GREP.farge(n) });
      const A = GREP.alternativer(n, sys()), T = GREP.triller(sys()).filter(t => t.a === n);
      d.innerHTML = `<div class="kort"><div class="rad" style="flex-wrap:nowrap"><h2 style="flex:1">${GREP.fullt(n).replace(/^./, c => c.toUpperCase())}</h2><div class="no" style="width:150px;--papir:var(--card)"></div></div><p style="margin:6px 0 12px;font-weight:700">${GREP.grepTekst(GREP.grep(n, sys()))}</p><div class="rad"><button type="button" class="big" data-lyd>${IKON.spill} Hør</button>${lesKnapp()}</div>${GREP.grep(n, "barokk").join("") !== GREP.grep(n, "tysk").join("") ? `<p class="small" style="margin-top:12px"><b>Denne er ulik</b> på barokk og tysk fløyte. Du ser grepet for ${sys()}.</p>` : ""}${A.length ? `<h3 style="margin:14px 0 6px">Andre grep</h3><div class="rad">${A.map((a, i) => `<button type="button" class="gk" data-alt="${i}" style="min-width:74px">${TEGN.mini(a.grep, { h: 70, farge: GREP.farge(n) })}</button><p class="small" style="flex:1 1 150px">${esc(a.tekst)}</p>`).join("")}</div>` : ""}${T.length ? `<h3 style="margin:14px 0 6px">Trille</h3><div class="rad">${T.map((t, i) => `<button type="button" class="pill" data-trille="${i}">${GREP.uttale(t.a)} og ${GREP.uttale(t.b)}: finger ${t.f}</button>`).join("")}</div><p class="small" style="margin-top:6px">En trille er to toner som bytter fort. Her flytter bare én finger seg.</p>` : ""}</div>`;
      alt = NOTER.vis($(".no"), { noter: n + ":4", takt: "4/4" }, { bredde: 260 }); SCENE.beskjaer($(".no"), 84, false);
      $("[data-lyd]").onclick = () => { LYD.start(); LYD.stopp(); KLANG.spill(n, { lengde: 1.4 }); fl.sett(GREP.grep(n, sys()), { farge: GREP.farge(n) }); };
      d.querySelectorAll("[data-alt]").forEach(b => b.onclick = () => { LYD.start(); KLANG.spill(n, { lengde: 1 }); fl.sett(A[+b.dataset.alt].grep, { farge: GREP.farge(n) }); });
      d.querySelectorAll("[data-trille]").forEach(b => b.onclick = () => {
        const t = T[+b.dataset.trille]; LYD.start(); LYD.stopp(); clearInterval(trT); let k = 0;
        for (let i = 0; i < 14; i++) KLANG.spill(i % 2 ? t.b : t.a, { naar: i * .13, lengde: i === 13 ? .6 : .15, styrke: .5 });
        trT = setInterval(() => { if (k++ >= 14 || !fl.svg.isConnected) return clearInterval(trT); fl.sett(k % 2 ? t.ga : t.gb, { farge: GREP.farge(k % 2 ? t.a : t.b), blink: [t.f] }); }, 130);
      });
      d.querySelector("[data-les]")?.addEventListener("click", e => { e.stopPropagation(); si(`${GREP.fullt(n)}. ${GREP.grepTekst(GREP.grep(n, sys()))}`, true); });
    }
    function oppd() { tabell(); detalj(); }
    const k = e => { const g = e.target.closest(".gtab [data-n]"), s = e.target.closest("[data-s]"); if (g) { LYD.start(); aktiv(); if (modus && g.dataset.n !== n) mot = g.dataset.n; else { n = g.dataset.n; mot = null; LYD.stopp(); KLANG.spill(n, { lengde: .9 }); } oppd(); if (innerWidth < 760) $(".stor").scrollIntoView({ block: "start", behavior: rolig() ? "auto" : "smooth" }); } if (s) { S.system = s.dataset.s; lagre(); oppd(); } if (e.target.closest("[data-over]")) { modus = !modus; if (!modus) mot = null; oppd(); if (modus) $(".det").insertAdjacentHTML("afterbegin", `<p class="premie" style="margin-bottom:10px">Trykk på en annen tone i tabellen, så ser du hva som flytter seg fra ${GREP.uttale(n)}.</p>`); } };
    rot.addEventListener("click", k); oppd(); return () => { clearInterval(trT); rot.removeEventListener("click", k); if (sc) sc.stopp(); if (alt) alt.stopp(); };
  };
  V.skjerm = () => {
    rot.innerHTML = topp("Skjermfløyte") + `<div class="skj"></div>`; const o = OVING.skjerm($(".skj"), { system: S.system, valg: S.vis, lagre, ved: aktiv }); return () => o.stopp();
  };
  V.hva = () => {
    let mik = null, doed = false, fl = null;
    rot.innerHTML = topp("Hva spiller jeg?") + `<div class="to"><div class="stor"></div><div class="oving"><div class="naa"><span class="toneb stort" style="--c:var(--off)">?</span><div><div class="meld" role="status">Trykk på knappen, og spill en tone.</div><div class="maler"><i></i></div><div class="maltx"><span>for lav</span><span>passe</span><span>for høy</span></div></div></div><button type="button" class="big" data-mik>${IKON.mik} Lytt til fløyta</button><p class="small">Siden viser tonen den hører, og grepet som hører til. Pila viser pusten: blåser du hardt, går den mot høyre. Siden lærer hvor høyt fløyta di ligger etter noen toner.</p><div class="ark" hidden><div class="no"></div></div></div></div>`;
    fl = TEGN.floyte($(".stor"), { system: S.system }); fl.sett(GREP.grep("G4", S.system), { blas: false }); let ark = null, sist = null;
    const visN = e => { const b = $(".toneb"); $(".maler i").style.left = Math.max(3, Math.min(97, 50 + e.cent * 1.15)) + "%"; $(".meld").textContent = Math.abs(e.cent) < 22 ? "Fin og ren!" : e.cent > 0 ? "Litt høy. Blås mykere." : "Litt lav. Blås litt mer."; if (e.n === sist) return; sist = e.n; const n = GREP.TONER.includes(e.n) ? e.n : null; b.textContent = GREP.tekst(e.n); b.style.setProperty("--c", GREP.farge(e.n)); b.classList.toggle("mork", GREP.morkFarge(e.n)); if (n) { fl.sett(GREP.grep(n, S.system), { farge: GREP.farge(n) }); if (ark) ark.stopp(); $(".ark").hidden = false; ark = NOTER.vis($(".no"), { noter: n + ":4", takt: "4/4" }, { bredde: 260, under: [GREP.tekst(n)] }); SCENE.beskjaer($(".no"), 170, false); } };
    $("[data-mik]").onclick = async () => { LYD.start(); const b = $("[data-mik]"); if (mik) { mik.stopp(); mik = null; lytter = false; b.innerHTML = `${IKON.mik} Lytt til fløyta`; return; } try { const m = await OVING.lytter({ ved: e => { if (e.type === "tone") { aktiv(); visN(e); } } }); if (doed) return m.stopp(); mik = m; lytter = true; LYD.tiStille(); b.innerHTML = `${IKON.stopp} Slutt å lytte`; $(".meld").textContent = "Jeg lytter …"; } catch (e) { $(".meld").textContent = OVING.mikFeil(e); } };
    return () => { doed = true; if (mik) mik.stopp(); if (ark) ark.stopp(); };
  };

  // Spillene kan også spilles fritt, med egne valg.
  function fritt(navn, tittel, bilde, velg, lag, etter) {
    let o = null, sc = null;
    const start = () => {
      if (o) { o.stopp(); o = null; } if (sc) sc.stopp(); rot.innerHTML = topp(tittel, lesKnapp()) + `<div class="scene" style="max-width:460px;margin:0 auto 14px"></div><p class="small sporsmal" style="font-size:19px">${bilde[2]}</p><div class="kort valgkort">${velg()}<button type="button" class="big" data-kjor style="width:100%">${IKON.spill} Start</button></div>`;
      sc = SCENE.vis($(".scene"), bilde[0], bilde[1], S.system);
      rot.querySelectorAll("[data-felt]").forEach(b => b.onclick = () => { LYD.start(); S.vis[b.dataset.felt] = b.dataset.verdi; lagre(); rot.querySelectorAll(`[data-felt="${b.dataset.felt}"]`).forEach(x => x.setAttribute("aria-pressed", x === b)); });
      $("[data-kjor]").onclick = () => { LYD.start(); LYD.tiStille(); sc.stopp(); sc = null; const ov = lag(); rot.innerHTML = topp(tittel, lesKnapp()) + `<div class="ovplass"></div>`; o = SPILL[ov.type]($(".ovplass"), ov, kontekst((stj, ek) => { o.stopp(); o = null; const rek = etter ? etter(ek || {}, ov) : ""; const m = gi(1, `spill:${navn}:${iso()}`); lagre(); KLANG.fanfare(); konfetti(); dialog(`<h2>Bra jobbet!</h2><div class="sterk">${[1, 2, 3].map(i => TEGN.stjerne(i <= stj, 58)).join("")}</div>${rek ? `<p style="font-weight:700">${rek}</p>` : ""}${m ? `<p class="stat">+${m} mynt</p>` : ""}<div class="rad midt"><button type="button" class="big" data-d="mer">En gang til</button><button type="button" class="big alt" data-d="hjem">Til boka</button></div>`, { mer: () => { lukk(); start(); }, hjem: () => { lukk(); gaaTil(""); } }); })); window.FLOYTE_OVING = o; };
    };
    start(); return () => { if (sc) sc.stopp(); if (o) o.stopp(); };
  }
  const velger = (felt, t, l, std) => { let v = S.vis[felt]; if (!l.some(x => x[0] === v)) v = S.vis[felt] = std; return `<p style="font-weight:800;margin-bottom:6px">${t}</p><div class="rad" style="margin-bottom:16px">${l.map(([k, n]) => `<button type="button" class="pill" data-felt="${felt}" data-verdi="${k}" aria-pressed="${v === k}">${n}</button>`).join("")}</div>`; };
  const SETT = { tre: ["G, A og H", ["G4", "A4", "B4"]], fem: ["Fem toner", ["G4", "A4", "B4", "C5", "D5"]], lave: ["De lave", ["C4", "D4", "E4", "F4", "G4"]], cdur: ["C-dur", ["C4", "D4", "E4", "F4", "G4", "A4", "B4", "C5"]], hoye: ["De høye", ["C5", "D5", "E5", "F5", "G5", "A5", "B5", "C6"]], alle: ["Alt jeg kan", null] };
  const settene = () => { const k = kan(); return Object.entries(SETT).filter(([, [, t]]) => !t || t.every(x => k.includes(x))).map(([i, [n]]) => [i, n]); }, toneneI = f => SETT[S.vis[f]][1] || kan();
  V.kort = () => fritt("kort", "Notekort", ["kort", { n: ["G4", "A4", "B4"] }, "Finn noten, navnet og grepet som hører sammen."], () => velger("kortSett", "Hvilke toner?", settene(), "tre") + velger("kortSlag", "Hva vil du øve på?", [["begge", "Litt av alt"], ["navn", "Navnene"], ["grep", "Grepene"]], "begge"), () => ({ type: "kort", toner: toneneI("kortSett"), slag: S.vis.kortSlag, runder: 10 }), ek => { if (ek.rett === undefined) return ""; const f = +S.best.kort || 0; S.best.kort = Math.max(f, ek.rett); return `${Math.max(0, ek.rett)} av 10 på første forsøk.${ek.rett > f ? " Ny rekord!" : ""}`; });
  V.gehor = () => fritt("gehor", "Hermegåsa", ["gehor", { n: ["G4", "A4", "B4"] }, "Pip spiller noen toner. Så er det din tur."], () => velger("gehSett", "Hvilke toner?", settene(), "tre") + velger("gehL", "Hvor mange toner?", [["2", "To"], ["3", "Tre"], ["4", "Fire"], ["5", "Fem"]], "2"), () => ({ type: "gehor", toner: toneneI("gehSett"), lengde: +S.vis.gehL, runder: 5 }), () => "");
  V.pust = () => fritt("pust", "Pustespill", ["pust", { t: "inn" }, "Hold tonen jevn, så seiler Pip til øya."], () => velger("pustT", "Hvilken tone?", [["alle", "Hva som helst"], ...["B4", "A4", "G4", "E4", "C4"].filter(n => kan().includes(n)).map(n => [n, GREP.uttale(n)])], "alle") + velger("pustS", "Hvor lenge?", [["3", "3 sekunder"], ["5", "5"], ["8", "8"], ["10", "10"], ["15", "15"]], "5") + (S.best.pust ? `<p class="premie" style="margin-bottom:14px">Rekorden din er ${S.best.pust} sekunder.</p>` : ""), () => ({ type: "pust", sek: +S.vis.pustS, n: S.vis.pustT === "alle" ? null : S.vis.pustT }), (ek) => { if (!ek.sek) return ""; const f = +S.best.pust || 0; S.best.pust = Math.max(f, ek.sek); return ek.sek > f ? `Ny rekord: ${ek.sek} sekunder!` : `Du holdt i ${ek.sek} sekunder.`; });
  const RYT = { lett: [[1, 1, 1, 1], [2, 2], [1, 1, 2], [2, 1, 1], [4]], middels: [[1, .5, .5, 1, 1], [.5, .5, 1, 2], [1, -1, 1, 1], [.5, .5, .5, .5, 2], [1, 1, .5, .5, 1], [2, 1, -1]], rask: [[1.5, .5, 1, 1], [.5, .5, .5, .5, 1, 1], [1.5, .5, 2], [1, .5, .5, 1.5, .5], [-1, 1, .5, .5, 1], [.5, 1, .5, 2]] };
  V.rytme = () => fritt("rytme", "Rytmetoget", ["takt", { t: 4 }, "Trykk eller blås når vognene er ved streken."], () => velger("rytN", "Hvor vanskelig?", [["lett", "Lett"], ["middels", "Middels"], ["rask", "Vrient"]], "lett") + (S.best.rytme ? `<p class="premie" style="margin-bottom:14px">Rekorden din er ${S.best.rytme} %.</p>` : ""), () => { const l = RYT[S.vis.rytN]; return { type: "rytme", takt: 4, bpm: { lett: 80, middels: 84, rask: 92 }[S.vis.rytN], m: [...trekk(l.filter(x => x[0] > 0)), ...trekk(l), ...trekk(l), ...trekk(l), ...trekk(l), 4] }; }, ek => { if (ek.prosent === undefined) return ""; const f = +S.best.rytme || 0; S.best.rytme = Math.max(f, ek.prosent); return `Du traff ${ek.prosent} %.${ek.prosent > f ? " Ny rekord!" : ""}`; });

  V.metronom = () => {
    let m = null, bpm = Math.max(40, Math.min(200, +S.vis.bpm || 80)), slag = +S.vis.slag || 4, tr = [], hoyre = false;
    const NAVN = [[60, "Largo", "veldig sakte"], [76, "Adagio", "sakte og rolig"], [108, "Andante", "som når du går"], [120, "Moderato", "midt på treet"], [168, "Allegro", "raskt og glad"], [999, "Presto", "kjempefort"]];
    rot.innerHTML = topp("Metronom") + `<div class="to"><div class="stor" style="background:var(--bakrute)"><svg viewBox="0 0 300 300" aria-hidden="true"><path d="M110 40H190L236 276H64Z" fill="#c46a1b" stroke="#1d1a2f" stroke-width="4" stroke-linejoin="round"/><path d="M124 58H176L206 232H94Z" fill="#fff3da" stroke="#1d1a2f" stroke-width="3" stroke-linejoin="round"/>${Array.from({ length: 8 }, (_, i) => `<path d="M${142 - i} ${78 + i * 18}h${16 + i * 2}" stroke="#1d1a2f" stroke-width="2.500"/>`).join("")}<g class="pd" style="transform-origin:150px 232px"><path d="M150 232V44" stroke="#1d1a2f" stroke-width="6" stroke-linecap="round"/><path class="lodd" d="M134 0h32l-6 24h-20z" fill="#ff4f3b" stroke="#1d1a2f" stroke-width="3" stroke-linejoin="round"/></g><path d="M80 232H220L228 276H72Z" fill="#9a4f12" stroke="#1d1a2f" stroke-width="4" stroke-linejoin="round"/></svg></div>
      <div class="oving"><div class="rad midt prk"></div><p class="sporsmal"><span class="bp" style="font-size:56px;line-height:1"></span><br><span class="nv" style="font-size:18px"></span></p><div class="rad" style="flex-wrap:nowrap"><button type="button" class="rund" data-b="-1" aria-label="Saktere">${IKON.minus}</button><input type="range" min="40" max="200" aria-label="Slag i minuttet"><button type="button" class="rund" data-b="1" aria-label="Fortere">${IKON.pluss}</button></div>
      <div class="rad"><b>Slag i takten:</b>${[2, 3, 4, 6].map(n => `<button type="button" class="pill" data-n="${n}">${n}</button>`).join("")}</div><div class="rad"><button type="button" class="big" data-go style="flex:1 1 160px"></button><button type="button" class="big alt" data-tapp style="flex:1 1 160px">Trykk i takt</button></div><p class="small">Metronomen teller for deg. Den første i takten er lysest. «Trykk i takt»: trykk fire ganger i farten du vil ha.</p></div></div>`;
    const oppd = () => { $(".bp").textContent = bpm; const n = NAVN.find(x => bpm < x[0]) || NAVN[5]; $(".nv").textContent = `${n[1]}: ${n[2]}`; $("input[type=range]").value = bpm; $(".lodd").setAttribute("transform", `translate(0 ${60 + (bpm - 40) / 160 * 116})`); $(".prk").innerHTML = Array.from({ length: slag }, (_, i) => `<span class="toneb" style="width:${i ? 40 : 52}px;height:${i ? 40 : 52}px;font-size:20px;--c:var(--off);color:var(--ink)">${i + 1}</span>`).join(""); rot.querySelectorAll("[data-n]").forEach(b => b.setAttribute("aria-pressed", +b.dataset.n === slag)); $("[data-go]").innerHTML = m ? `${IKON.stopp} Stopp` : `${IKON.spill} Start`; S.vis.bpm = String(bpm); S.vis.slag = String(slag); };
    const stans = () => { if (m) { m.stopp(); m = null; } $(".pd").style.cssText = "transform-origin:150px 232px"; };
    const start = () => { stans(); m = LYD.metronom({ bpm, slag, ved: s => { hoyre = !hoyre; const p = $(".pd"); if (!p) return; aktiv(); if (!rolig()) { p.style.transition = `transform ${60 / bpm}s ease-in-out`; p.style.transform = `rotate(${hoyre ? 22 : -22}deg)`; } rot.querySelectorAll(".prk .toneb").forEach((x, i) => { x.style.setProperty("--c", i === s ? i ? "#ffd23f" : "#ff6b3d" : "var(--off)"); x.style.color = i === s ? "#1d1a2f" : "var(--ink)"; }); } }); oppd(); };
    const settBpm = b => { bpm = Math.max(40, Math.min(200, Math.round(b))); if (m) m.bpm(bpm); oppd(); };
    $("input[type=range]").oninput = e => settBpm(+e.target.value); $("input[type=range]").onchange = lagre;
    $("[data-go]").onclick = () => { LYD.start(); LYD.tiStille(); if (m) { stans(); oppd(); } else start(); lagre(); };
    $("[data-tapp]").onclick = () => { LYD.start(); const n = performance.now(); if (tr.length && n - tr[tr.length - 1] > 2000) tr = []; tr.push(n); tr = tr.slice(-5); if (!m) LYD.klikk(tr.length === 1); if (tr.length > 2) { settBpm(60000 / ((tr[tr.length - 1] - tr[0]) / (tr.length - 1))); lagre(); } };
    rot.querySelectorAll("[data-b]").forEach(b => b.onclick = () => { settBpm(bpm + +b.dataset.b); lagre(); }); rot.querySelectorAll("[data-n]").forEach(b => b.onclick = () => { LYD.start(); slag = +b.dataset.n; const g = !!m; if (g) start(); else oppd(); lagre(); });
    oppd(); return () => { if (m) m.stopp(); };
  };

  V.dagbok = () => {
    let forsk = 0;
    const tegn = () => {
      const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() + forsk); const y = d.getFullYear(), mnd = d.getMonth(), ant = new Date(y, mnd + 1, 0).getDate(), hopp = (d.getDay() + 6) % 7, i = iso(); let sum = 0, ruter = "";
      for (let k = 1; k <= ant; k++) { const id = iso(new Date(y, mnd, k)), min = Math.floor(sekDag(id) / 60); sum += min; ruter += `<div class="kd ${min >= 20 ? "p3" : min >= 10 ? "p2" : min >= 1 ? "p1" : ""} ${id === i ? "idag" : ""} ${id > i ? "fram" : ""}" aria-label="${k}.: ${min} minutter"><span>${k}</span>${min ? `<small>${min} min</small>` : ""}</div>`; }
      const tot = Object.keys(S.ovd).reduce((s, k) => s + sekDag(k), 0), dager = Object.keys(S.ovd).filter(k => sekDag(k) >= 60).length;
      rot.innerHTML = topp("Øvedagbok", lesKnapp()) + `<div class="stats"><span class="stat">I dag: ${Math.floor(sekDag(i) / 60)} min</span><span class="stat">${rekke()} ${rekke() === 1 ? "dag" : "dager"} på rad</span><span class="stat">${dager} ${dager === 1 ? "dag" : "dager"} i alt</span><span class="stat">${Math.floor(tot / 3600) ? Math.floor(tot / 3600) + " t " : ""}${Math.floor(tot % 3600 / 60)} min i alt</span></div>
        <div class="kort"><div class="lh"><button type="button" class="rund" data-m="-1" aria-label="Forrige måned">${IKON.tilbake}</button><h2 style="text-align:center">${d.toLocaleDateString("nb-NO", { month: "long", year: "numeric" }).replace(/^./, c => c.toUpperCase())}</h2><button type="button" class="rund" data-m="1" aria-label="Neste måned" ${forsk >= 0 ? "disabled style='opacity:.3'" : ""}>${IKON.frem}</button></div><div class="kal" style="margin-bottom:6px;text-align:center;font-weight:800">${["ma", "ti", "on", "to", "fr", "lø", "sø"].map(x => `<span>${x}</span>`).join("")}</div><div class="kal">${"<span></span>".repeat(hopp)}${ruter}</div><p class="small" style="margin-top:10px">${sum} minutter denne måneden. Gul dag er 20 minutter eller mer. Tiden i boka telles av seg selv.</p></div>
        <div class="kort"><h3>Øvde du uten skjermen?</h3><p class="small" style="margin:4px 0 10px">Skriv det opp her. Ti minutter på en dag gir tre mynter.</p><div class="rad">${[5, 10, 15, 20].map(n => `<button type="button" class="big alt" data-min="${n}">${n} min</button>`).join("")}</div></div>`;
      rot.querySelectorAll("[data-m]").forEach(b => b.onclick = () => { forsk = Math.min(0, forsk + +b.dataset.m); tegn(); });
      rot.querySelectorAll("[data-min]").forEach(b => b.onclick = () => dialog(`<h2>${b.dataset.min} minutter i dag?</h2><p>Øvde du på fløyta uten skjermen?</p><div class="rad midt"><button type="button" class="big" data-d="ok">Ja!</button><button type="button" class="big alt" data-d="nei">Nei, angre</button></div>`, { ok: () => { const o = S.ovd[i] = obj(S.ovd[i]), e = enhet() + "-uten"; o[e] = Math.min(10800, (+o[e] || 0) + b.dataset.min * 60); lagre(); dagsmynter(); LYD.start(); KLANG.bra(); lukk(); tegn(); }, nei: null }));
    };
    tegn();
  };

  V.samling = () => {
    const f = antFerdig(), alt = f === BOK.alle.length;
    rot.innerHTML = topp("Min samling") + `${S.diplom ? `<div class="diplom"><p style="font-weight:800;letter-spacing:.12em">DIPLOM</p><h1 style="font-size:clamp(30px,6vw,46px);margin:6px 0">${S.navn ? esc(S.navn) : "Fløytisten"}</h1><p style="font-size:20px;font-weight:700">har spilt seg gjennom hele Fløyteboka,<br>fra den første H-en til to oktaver.</p><div style="display:flex;justify-content:center;gap:16px;margin:12px 0">${TEGN.figur("pip").replace("<svg", '<svg width="86" height="86"')}${TEGN.medalje(10)}${TEGN.figur("damp").replace("<svg", '<svg width="86" height="86"')}</div><p style="font-weight:700">${esc(S.diplom)}</p><p>Pip og Damp</p></div><div class="rad midt ikkeskriv" style="margin:12px 0 18px"><button type="button" class="big" data-skriv>Skriv ut diplomet</button></div>` : `<p class="premie ikkeskriv" style="margin-bottom:14px">${f} av ${BOK.alle.length} klistremerker. Når boka er full, får du diplom!</p>`}
      <div class="ikkeskriv"><h2 style="margin:6px 0 10px">Medaljer</h2><div class="medaljer">${BOK.kap.map((k, i) => `<div>${TEGN.medalje(i, !!S.medalje[i])}${k.t}${S.medalje[i] && S.premier[i] ? `<br><span class="small">${esc(S.premier[i])}</span>` : ""}</div>`).join("")}</div><h2 style="margin:20px 0 10px">Klistremerker</h2><div class="album">${BOK.alle.map(l => `<div class="km ${st(l.id) ? "" : "mangler"}">${TEGN.dyr(l.i)}${st(l.id) ? TEGN.dyrNavn(l.i) : "?"}</div>`).join("")}</div></div>`;
    const b = $("[data-skriv]"); if (b) b.onclick = () => print();
  };

  /* ---------- For voksne ---------- */
  let sluppetInn = false;
  function port() {
    const a = 4 + Math.floor(Math.random() * 6), b = 3 + Math.floor(Math.random() * 7);
    dialog(`<h2>For voksne</h2><p>Hva er ${a} + ${b}?</p><input id="gate" type="number" inputmode="numeric" aria-label="Svar"><div class="rad midt"><button type="button" class="big" data-d="ok">OK</button><button type="button" class="big alt" data-d="nei">Avbryt</button></div>`, { ok: () => { const g = $("#gate"); if (+g.value === a + b) { sluppetInn = true; lukk(); gaaTil("v/voksne"); return; } g.value = ""; g.classList.remove("bad"); void g.offsetWidth; g.classList.add("bad"); return false; }, nei: null });
  }
  V.voksne = () => {
    if (!sluppetInn) { gaaTil(""); setTimeout(port, 60); return; }
    let arm = false;
    rot.innerHTML = topp("For voksne") + `<div class="kort"><label class="felt">Navn (vises på forsiden og diplomet)<input id="fNavn" maxlength="30" autocomplete="off" value="${esc(S.navn || "")}"></label>
      <p style="font-weight:700;margin-bottom:6px">Hvilken fløyte?</p><div class="rad">${["barokk", "tysk"].map(s => `<button type="button" class="pill" data-s="${s}" aria-pressed="${S.system === s}">${s === "tysk" ? "Tysk (G)" : "Barokk, engelsk (B)"}</button>`).join("")}</div><p class="small" style="margin:8px 0 12px">Tell hullene foran, ovenfra. Er hull 4 mindre enn hull 5, er fløyta barokk. Er hull 5 minst, er den tysk. Forskjellen er bare noen få grep, mest F og Fiss.</p>
      <label class="hake"><input type="checkbox" id="fAlle" ${S.alle === true ? "checked" : ""}> Lås opp alle leksjonene</label></div>
      <div class="kort"><h3>Premier</h3><p class="small" style="margin:4px 0 12px">Skriv inn en premie for hvert kapittel, om du vil. Den vises på forsiden, og når medaljen er tatt.</p>${BOK.kap.map((k, i) => `<label class="felt">${i + 1}. ${k.t}<input data-pr="${i}" maxlength="60" autocomplete="off" placeholder="For eksempel: velge fredagsfilm" value="${esc(S.premier[i] || "")}"></label>`).join("")}</div>
      <div class="kort"><h3>Godt å vite</h3><ul style="margin:8px 0 0;padding-left:20px;display:grid;gap:8px"><li>Barnet kan bruke en ekte fløyte med mikrofonen, spille sammen med siden, eller bruke skjermfløyta. Alt kan også fullføres med «Jeg klarte det».</li><li>Bruker dere mikrofonen: sett nettbrettet en halv meter unna, og skru av annen musikk. Lyden lagres ikke og sendes ikke noe sted.</li><li>Ikke alle fløyter er stemt helt likt. Siden lærer det underveis, så pila viser pusten og ikke fløyta.</li><li>Skal barnet holde mange fingre på skjermfløyta på iPad, bør dere slå av fleringersbevegelsene: Innstillinger, så «Multitasking og bevegelser». Ellers kan iPaden bytte app.</li><li>Litt hver dag er bedre enn mye på en gang. Fem til ti minutter er nok.</li><li>Mynter: 5 for en ny leksjon, 1 for hver ny stjerne, 10 for en medalje og 3 for ti minutter øving på en dag. De brukes på Barnas side.</li></ul></div>
      <div class="kort"><h3>Begynn på nytt</h3><p class="small" style="margin:4px 0 12px">Sletter stjerner, klistremerker, medaljer og øvedagboka. Navn, premier og myntene beholdes.</p><button type="button" class="big alt" data-null>Nullstill fremgangen</button></div><p class="small" style="text-align:center"><a href="/">Til forsiden av skuff.no</a></p>`;
    $("#fNavn").oninput = e => { S.navn = e.target.value.slice(0, 30); lagre(); }; $("#fAlle").onchange = e => { S.alle = e.target.checked; lagre(); };
    rot.querySelectorAll("[data-pr]").forEach(x => x.oninput = () => { S.premier[x.dataset.pr] = x.value.slice(0, 60); lagre(); });
    rot.querySelectorAll("[data-s]").forEach(b => b.onclick = () => { S.system = b.dataset.s; lagre(); rot.querySelectorAll("[data-s]").forEach(x => x.setAttribute("aria-pressed", x === b)); });
    $("[data-null]").onclick = e => { if (!arm) { arm = true; e.target.textContent = "Trykk en gang til for å slette"; setTimeout(() => { arm = false; if (document.contains(e.target)) e.target.textContent = "Nullstill fremgangen"; }, 5000); return; } S = { navn: S.navn || "", system: S.system, premier: S.premier, vis: S.vis, alle: S.alle === true, p: {}, medalje: {}, ovd: {}, best: {}, diplom: "", nullstilt: Date.now() }; lagre(); arm = false; e.target.textContent = "Fremgangen er nullstilt"; e.target.disabled = true; };
  };

  /* ---------- Adressene ---------- */
  function vis() {
    rens(); const [a, b] = location.hash.slice(1).split("/"); side = a || "hjem"; document.body.dataset.side = side; scrollTo(0, 0);
    if (a === "l") { const l = BOK.alle.find(x => x.id === b); if (l && (apen(l.i) || l.id === "k1-system")) { document.title = l.t + " – Fløyteboka"; return leksjon(l); } return gaaTil(""); }
    if (a === "s") { const l = Object.hasOwn(sangLeksjon, b || "") && sangLeksjon[b]; if (l && apen(l.i)) { document.title = SANG[b].t + " – Fløyteboka"; return oving(l); } return gaaTil("v/sanger"); }
    if (a === "v" && Object.hasOwn(V, b || "")) { document.title = "Fløyteboka"; const f = V[b](); if (typeof f === "function") stopp = f; return; }
    document.title = "Fløyteboka"; forside();
  }
  addEventListener("hashchange", vis);
  // Går man ut av appen, skal ikke mikrofonen stå på og ikke tonen henge.
  document.addEventListener("visibilitychange", () => { if (document.hidden) { lagre(); LYD.tiStille(); } }); addEventListener("pagehide", () => { rens(); });
  addEventListener("pageshow", e => { if (e.persisted) vis(); });
  addEventListener("storage", e => { if (e.key === KEY) { S = les(); if (side === "hjem") vis(); } });
  // Nye tall fra en annen enhet: tegn forsiden på nytt, men avbryt aldri en leksjon.
  window.SYNK_NYTT = n => { if (n.includes(KEY)) S = les(); if (side === "hjem" && !dlgF) vis(); };
  vis();
})();
