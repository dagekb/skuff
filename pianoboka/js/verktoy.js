/* ============================================================
   Pianoboka: verktøyene (#verktoy og #v/<navn>)

   VERKTOY.meny(el, app) tegner oversikten, VERKTOY.vis(navn, app, ramme) åpner ett verktøy og svarer med en
   funksjon som rydder opp. Noen verktøy er øvelser fra boka uten stjerner (LEKER).
   ============================================================ */
const VERKTOY = (() => {
  const esc = OVELSE.esc;
  const alleH = "C4 D4 E4 F4 G4 A4 B4 C5", alleV = "G2 A2 B2 C3 D3 E3 F3 G3 A3 B3";
  const LEKER = {
    fri: ["🎹", "Fri spilling", "Stort piano. Spill, ta opp og lagre.", () => ({ type: "lag", omr: innerWidth > 1300 ? ["C2", "B5"] : innerWidth > 720 ? ["C3", "B5"] : ["C3", "B4"], min: 4, navn: "Min melodi", si: "Spill akkurat det du vil. Trykk «Ta opp» for å ta vare på det.", tips: "Alle tangentene er dine!", start: "Spill i vei!" })],
    noter: ["🎼", "Notejakten", "Hvor mange noter klarer du?", null],
    ore: ["👂", "Øreleken", "Høyt, lavt, lyst, mørkt, opp og ned", k => ({ type: "hor", sp: ["hoytlavt", "oppned", "langkort", ...(k > 10 ? ["tre", "skritthopp", "intervall"] : ["tre"]), ...(k > 11 ? ["enflere", "bytte"] : []), ...(k > 14 ? ["durmoll", "legstac"] : [])], runder: 10 })],
    herm: ["🪿", "Hermegåsa", "Hør og spill det samme", k => ({ type: "herm", toner: k > 1 ? "C4 D4 E4 F4 G4" : "C4 D4 E4", hopp: k > 10, lengder: k > 10 ? [3, 4, 4, 5, 5, 6] : [2, 3, 3, 4, 4], vis: 0, vis_: 0 })]
  };
  const EGNE = { metronom: ["⏱️", "Metronomen", "Tikker jevnt mens du øver"], akkorder: ["🎶", "Akkordboka", "Finn grepet for alle akkordene"], mine: ["💾", "Mine melodier", "Det du har laget selv"], konsert: ["🎪", "Konsert", "Spill flere sanger for familien, med applaus"], laer: ["🎤", "Lær siden pianoet ditt", "Så den hører akkurat ditt piano bedre"] };
  function meny(el, app) {
    const n = Object.values(app.S.egne).filter(m => !m.slettet).length;
    el.innerHTML = `<h1 class="sidet">Verktøy</h1><p class="lead">Lek, øv og finn på</p><div class="verk">${["fri", "konsert", "laer", "metronom", "akkorder", "noter", "ore", "herm", "mine"].map((k, i) => { const [e, t, u] = LEKER[k] || EGNE[k]; return `<a href="${k === "konsert" ? "#konsert" : "#v/" + k}" style="--cc:${BOK.kap[i + 1].c}"><span>${e}</span><b>${t}</b><small>${k === "mine" ? (n ? `${n} ${n === 1 ? "melodi" : "melodier"}` : u) : k === "noter" && rek(app) ? `Rekord: ${rek(app)} noter` : u}</small></a>`; }).join("")}</div>`;
  }
  const rek = app => Math.max(0, ...Object.keys(app.S.rekord).filter(k => k.startsWith("noter-")).map(k => app.S.rekord[k]));

  function vis(navn, app, ramme) {
    const v = LEKER[navn] || EGNE[navn]; if (!v) { location.hash = "#verktoy"; return null; } if (navn === "konsert") { location.replace("#konsert"); return null; }
    const b = ramme(v[1], "Verktøy", "#verktoy"); if (EGNE[navn]) { const boks = document.createElement("div"); boks.className = "verktoy v-" + navn; b.append(boks); return { metronom, akkorder, mine, laer }[navn](boks, app); }
    let stopp = null; const kap = app.barnetsKap();
    const kjor = ov => { if (stopp) stopp(); b.innerHTML = "<div></div>"; stopp = OVELSE.start(b.firstChild, ov, app.ctx(kap, (st, t) => { PIANO.fanfare(); app.konfetti(); app.modal(`<h2>Så bra!</h2>${ov.sek ? "" : app.stor(st)}${t ? `<p>${t}</p>` : ""}`, [["En gang til", "", () => kjor(ov)], ["Ferdig", "alt", () => { location.hash = "#verktoy"; }]]); })); };
    if (navn === "noter") noteValg(b, app, kjor); else kjor(v[3](kap));
    return () => { if (stopp) stopp(); };
  }
  /* Notejakten: velg nøkkel og tid */
  function noteValg(b, app, kjor) {
    let n = app.barnetsKap() > 6 ? "b" : "h", s = 60; const N = { h: ["Fuglen (G)", alleH], v: ["Bjørnen (F)", alleV], b: ["Begge", "C3 D3 E3 F3 G3 A3 B3 C4 D4 E4 F4 G4 A4 B4 C5"] }, boks = document.createElement("div"); boks.className = "verktoy v-noter"; b.append(boks);
    const tegn = () => { const r = app.S.rekord[`noter-${n}${s}`] || 0; boks.innerHTML = `<div class="kort"><div class="vr"><span>Hvem leser?</span><div class="seg">${Object.keys(N).map(k => `<button type="button" data-n="${k}" aria-pressed="${k === n}">${N[k][0]}</button>`).join("")}</div></div><div class="vr"><span>Hvor lenge?</span><div class="seg">${[30, 60, 120].map(k => `<button type="button" data-s="${k}" aria-pressed="${k === s}">${k} s</button>`).join("")}</div></div><p class="rekord">${r ? `Rekorden din: <b>${r}</b> noter` : "Ingen rekord ennå. Bli den første!"}</p><button type="button" class="big" data-go>Klar!</button></div>`; };
    boks.onclick = e => { const k = e.target.closest("button"); if (!k) return; if (k.dataset.n) n = k.dataset.n; else if (k.dataset.s) s = +k.dataset.s; else { PIANO.start(); kjor({ type: "les", noekkel: n, toner: N[n][1], sek: s, navn: n + s, si: "Trykk «Start», og finn så mange noter du kan.", vis: { bokstaver: false } }); return; } tegn(); }; tegn();
  }

  /* ---------- Lær siden pianoet ditt: hver tone spilles fem ganger, fra svakt til hardt (barn spiller med svært ulik styrke), og LYTT merker seg klangen i hvert anslag ---------- */
  function laer(el, app) {
    const TONER = { h: [60, 62, 64, 65, 67, 69, 71, 72], v: [48, 50, 52, 53, 55, 57, 59] }, STYRKE = ["svakt", "svakt", "vanlig", "vanlig", "hardt"], GANGER = STYRKE.length; let l = TONER.h, i = -1, k = null, dod = false, vent = 0;
    const kan = () => new Set(Object.keys(LYTT.laert()).filter(m => LYTT.laert()[m].n >= 1).map(m => m % 12)), hvite = () => [0, 2, 4, 5, 7, 9, 11].filter(x => kan().has(x));
    const stopp = () => { clearTimeout(vent); LYTT.laer(null); LYTT.av(); };
    function start(tekst = "") {
      stopp(); i = -1; k = null; const n = hvite();
      el.innerHTML = `<div class="kort laerkort"><h2>Lær siden pianoet ditt</h2><p>Hvert piano og hvert rom har sin egen klang. Spill hver tone fem ganger på det ekte pianoet: først svakt, så vanlig og til slutt hardt. Da merker siden seg hvordan akkurat dine tangenter høres ut, også når styrken varierer.</p><p>Sett enheten der den pleier å stå, og prøv å ha det stille rundt deg. Det tar omtrent to minutter.</p>${tekst}
        <p class="laerstatus">${n.length ? `Siden kjenner nå: ${n.map(x => `<b style="--c:${MUSIKK.farge(60 + x)}">${esc(MUSIKK.vis(60 + x))}</b>`).join(" ")}` : "Siden har ikke lært noen toner ennå."}</p>
        <div class="laerrad"><button type="button" class="big" data-k="h">${n.length ? "Lær tonene på nytt" : "Start"}</button><button type="button" class="big alt" data-k="v">Dype toner (bjørnen)</button>${n.length ? '<button type="button" class="big alt" data-k="glem">Glem alt</button>' : ""}</div><p class="liten">Det siden lærer, ligger bare på denne enheten. Lyden lagres ikke. Siden lærer også litt av hver tone den hører i øvelsene.</p></div>`;
    }
    async function gaa(hva) {
      l = TONER[hva]; el.innerHTML = `<div class="kort laerkort"><p class="lbl">Spill denne på pianoet ditt</p><div class="laertone"></div><p class="laerprikk" aria-live="polite"></p><p class="laertekst"></p></div><div class="kbs"></div><div class="laerrad"><button type="button" class="big alt" data-k="hopp">Hopp over</button><button type="button" class="big alt" data-k="stopp">Stopp</button></div>`;
      k = KLAVER.vis(el.querySelector(".kbs"), { alle: hva === "h" ? [60, 76] : [48, 64] }, {}); const ok = await LYTT.paa({ lever: () => !dod, riktig: () => true, tone() {}, feil: t => { if (!dod) start(`<p class="laerfeil">${esc(t)}</p>`); } });
      if (dod) { stopp(); return; } if (ok) { LYTT.vil(true); i = 0; vis(); }
    }
    function vis() {
      if (i >= l.length) { stopp(); app.konfetti(); PIANO.fanfare(); start('<p class="laerbra">Ferdig! Nå kjenner siden pianoet ditt bedre.</p>'); return; }
      const m = l[i], p = n => { el.querySelector(".laerprikk").innerHTML = Array.from({ length: GANGER }, (_, x) => `<i class="${STYRKE[x]}${x < n ? " paa" : x === n ? " naa" : ""}"></i>`).join(""); el.querySelector(".laerprikk").setAttribute("aria-label", `${n} av ${GANGER}`); if (n < GANGER) el.querySelector(".laertekst").innerHTML = `Spill <b>${STYRKE[n]}</b>, og slipp tangenten etterpå`; };
      el.querySelector(".laertone").innerHTML = `<b style="--c:${MUSIKK.farge(m)}">${esc(MUSIKK.vis(m))}</b>`; p(0); k.rens(); k.merk(m, "want"); k.folg([m]);
      LYTT.laer(m, n => { p(n); k.blink(m); if (n >= GANGER) { LYTT.laer(null); el.querySelector(".laertekst").textContent = "Flott, den kan jeg nå!"; clearTimeout(vent); vent = setTimeout(() => { if (!dod && i >= 0) { i++; vis(); } }, 900); } });
    }
    el.onclick = e => {
      const b = e.target.closest("button"); if (!b) return; const h = b.dataset.k; PIANO.start(); if (h === "h" || h === "v") gaa(h); else if (h === "stopp") start(); else if (h === "hopp") { if (i >= 0) { clearTimeout(vent); i++; vis(); } }
      else if (h === "glem") app.modal("<h2>Glemme pianoet?</h2><p>Da begynner siden på nytt med å lære hvordan pianoet ditt høres ut.</p>", [["Glem alt", "", () => { LYTT.glem(); start(); }], ["Avbryt", "alt", () => {}]]);
    };
    if (LYTT.finnes) start(); else el.innerHTML = '<div class="kort laerkort"><p>Denne nettleseren gir ikke siden lov til å bruke mikrofonen.</p></div>'; return () => { dod = true; stopp(); };
  }

  /* ---------- Metronom ---------- */
  function metronom(el, app) {
    let bpm = +app.S.innst.mbpm || 80, takt = 4, gaar = false, id = 0, nesteT = 0, i = 0, trykk = [];
    el.innerHTML = `<div class="kort"><div class="mprikker" aria-hidden="true"></div><p class="mtall"><b></b> slag i minuttet</p><p class="mord"></p><div class="mrad"><button type="button" class="big alt" data-d="-1" aria-label="Saktere">−</button><input type="range" min="40" max="200" step="1" aria-label="Fart"><button type="button" class="big alt" data-d="1" aria-label="Fortere">+</button></div><div class="seg">${[2, 3, 4, 6].map(t => `<button type="button" data-t="${t}" aria-pressed="${t === takt}">${t}/${t === 6 ? 8 : 4}</button>`).join("")}</div><div class="rad"><button type="button" class="big teal" data-k="start">Start</button><button type="button" class="big alt" data-k="tapp">Trykk pulsen</button></div></div>`;
    const q = s => el.querySelector(s), r = q("input"), ORD = [[66, "Largo: bredt og sakte"], [76, "Adagio: rolig"], [108, "Andante: som å gå"], [120, "Moderato: passe fort"], [168, "Allegro: raskt"], [999, "Presto: kjempefort"]];
    const vis = () => { q(".mtall b").textContent = bpm; r.value = bpm; q(".mord").textContent = ORD.find(o => bpm <= o[0])[1]; }, prikker = () => { q(".mprikker").innerHTML = Array.from({ length: takt }, (_, k) => `<i class="${k ? "" : "en"}"></i>`).join(""); };
    const sett = n => { bpm = Math.max(40, Math.min(200, Math.round(n))); vis(); };
    function plan() { if (!gaar) return; const n = performance.now(); while (nesteT < n + 160) { const om = Math.max(0, nesteT - n), k = i % takt; PIANO.klikk(k === 0 || (takt === 6 && k === 3), om / 1000); setTimeout(() => { if (gaar) q(".mprikker").querySelectorAll("i").forEach((x, j) => x.classList.toggle("naa", j === k)); }, om); nesteT += 60000 / bpm; i++; } id = setTimeout(plan, 50); }
    const av = () => { gaar = false; clearTimeout(id); const s = q('[data-k="start"]'); if (s) { s.textContent = "Start"; q(".mprikker").querySelectorAll("i").forEach(x => x.classList.remove("naa")); } };
    el.onclick = e => { const b = e.target.closest("button"); if (!b) return; PIANO.start(); if (b.dataset.d) sett(bpm + +b.dataset.d * 2); else if (b.dataset.t) { takt = +b.dataset.t; i = 0; el.querySelectorAll("[data-t]").forEach(x => x.setAttribute("aria-pressed", x === b)); prikker(); } else if (b.dataset.k === "tapp") { const t = performance.now(); trykk = trykk.filter(x => t - x < 2500); trykk.push(t); if (trykk.length > 2) { const l = trykk.slice(-6); sett(60000 * (l.length - 1) / (l[l.length - 1] - l[0])); } PIANO.tromme(0, .5); } else if (gaar) av(); else { gaar = true; i = 0; nesteT = performance.now() + 100; b.textContent = "Stopp"; plan(); } };
    r.oninput = () => sett(+r.value); prikker(); vis(); return () => { av(); app.endre(d => { d.innst.mbpm = String(bpm); }); };
  }

  /* ---------- Akkordboka ---------- */
  const ROT = { C: "C", "C#": "Ciss", D: "D", Eb: "Ess", E: "E", F: "F", "F#": "Fiss", G: "G", Ab: "Ass", A: "A", Bb: "Bess", B: "B" }, SLAG = [["", "Dur"], ["m", "Moll"], ["7", "Sju"], ["m7", "Moll sju"], ["maj7", "Maj sju"], ["sus4", "Sus fire"]], TRINN = { "": [0, 2, 4], m: [0, 2, 4], 7: [0, 2, 4, 6], m7: [0, 2, 4, 6], maj7: [0, 2, 4, 6], sus4: [0, 3, 4] };
  // Stavingen: tersen skal hete to bokstaver over grunntonen, og så videre. Er det dobbelt fortegn, brukes det enkle navnet.
  function stav(rot, slag) { const B = "CDEFGAB", HT = [0, 2, 4, 5, 7, 9, 11], a = MUSIKK.akkord(rot + slag), r = MUSIKK.midi(rot + "4"), i0 = B.indexOf(rot[0]); return a.kl.map((k, j) => { const m = r + ((k - a.kl[0]) + 12) % 12, i = i0 + TRINN[slag][j], o = 4 + Math.floor(i / 7), grunn = (o + 1) * 12 + HT[i % 7], d = m - grunn; return { m, n: Math.abs(d) < 2 ? B[i % 7] + (d === 1 ? "#" : d === -1 ? "b" : "") + o : MUSIKK.navn(m) }; }); }
  function akkorder(el) {
    let rot = "C", slag = ""; el.innerHTML = `<div class="ahode"><div class="akknavn"></div><div class="notekort"></div></div><p class="atoner"></p><div class="kbs"></div><div class="arot">${Object.keys(ROT).map(r => `<button type="button" data-r="${r}">${MUSIKK.visAkkord(r)}</button>`).join("")}</div><div class="arot slag">${SLAG.map(([s, t]) => `<button type="button" data-s="${s}">${t}</button>`).join("")}</div><div class="rad"><button type="button" class="big teal" data-k="hor">Hør akkorden</button><button type="button" class="big alt" data-k="brutt">Én og én</button></div>`;
    const kb = el.querySelector(".kbs"), k = KLAVER.vis(kb, { alle: innerWidth < 560 ? [60, 76] : [60, 83] }, { ved: m => { PIANO.ned(m, .7); k.blink(m); }, slipp: m => PIANO.opp(m) }); let t = [];
    const FING = { 3: [1, 3, 5], 4: [1, 2, 3, 5] };
    function vis(spill) { t = stav(rot, slag); if (innerWidth < 560 && t[t.length - 1].m > 76) t = t.map(x => ({ m: x.m - 12, n: x.n })); t = t.map(x => (x.m < 60 ? { m: x.m + 12, n: MUSIKK.navn(x.m + 12), s: x.n } : x)).sort((a, b) => a.m - b.m); el.querySelector(".akknavn").textContent = MUSIKK.visAkkord(rot + slag).replace(/sus4/, "sus4"); el.querySelector(".atoner").innerHTML = MUSIKK.og(t.map(x => MUSIKK.vis(x.s || x.n))); k.rens(); t.forEach((x, i) => k.merk(x.m, "want", { f: FING[t.length][i], h: "h" })); k.folg(t.map(x => x.m)); el.querySelector(".notekort").innerHTML = ARK.bilde({ takt: "4/4", h: t.map(x => (x.s ? x.s.replace(/\d$/, d => +d + 1) : x.n)).join("+") + ":4" }, { rad: false, finger: false, bokstaver: false, farger: true, utenTakt: true, utenSlutt: true, luft: 16 }); el.querySelectorAll("[data-r]").forEach(b => b.setAttribute("aria-pressed", b.dataset.r === rot)); el.querySelectorAll("[data-s]").forEach(b => b.setAttribute("aria-pressed", b.dataset.s === slag)); if (spill) hor(); }
    const hor = brutt => { PIANO.stille(); PIANO.start(); t.forEach((x, i) => PIANO.spill(x.m, { naar: brutt ? i * .3 : i * .012, lengde: 1.8 })); };
    const f = e => { const b = e.target.closest("button"); if (!b) return; if (b.dataset.r !== undefined) { rot = b.dataset.r; vis(true); } else if (b.dataset.s !== undefined) { slag = b.dataset.s; vis(true); } else hor(b.dataset.k === "brutt"); };
    el.addEventListener("click", f); vis(false); return () => k.stopp();
  }

  /* ---------- Mine melodier ---------- */
  function mine(el, app) {
    let av = null; const stopp = () => { if (av) av(); av = null; };
    function tegn() { const l = Object.entries(app.S.egne).filter(([, m]) => !m.slettet && Array.isArray(m.n)).sort((a, b) => (a[0] < b[0] ? 1 : -1)); el.innerHTML = l.length ? l.map(([id, m]) => `<section class="kort minm" data-id="${id}"><div class="mh"><b>${esc(m.navn)}</b><small>${m.n.length} toner${m.dato ? " · " + new Date(m.dato + "T12:00").toLocaleDateString("nb-NO", { day: "numeric", month: "long" }) : ""}</small></div><div class="mn"></div><div class="rad"><button type="button" class="big teal" data-k="spill">Spill av</button><button type="button" class="big alt" data-k="navn">Gi nytt navn</button><button type="button" class="big alt" data-k="slett">Slett</button></div></section>`).join("") : `<section class="kort tomt"><div class="tomt-d">${TEGN.dyr("fox", "#ff7a2f")}</div><h2>Ingen melodier ennå</h2><p>Lag en i «Fri spilling», eller i leksjonene der du finner på selv.</p><a class="big" href="#v/fri">Lag en melodi</a></section>`; l.forEach(([id, m]) => OVELSE.visNoter(el.querySelector(`[data-id="${id}"] .mn`), m.n)); el.querySelectorAll(".minenoter").forEach(x => { x.scrollLeft = 0; }); }
    el.addEventListener("click", e => { const b = e.target.closest("[data-k]"); if (!b) return; const id = b.closest("[data-id]").dataset.id, m = app.S.egne[id]; if (b.dataset.k === "spill") { const paa = b.textContent === "Stopp"; stopp(); el.querySelectorAll('[data-k="spill"]').forEach(x => { x.textContent = "Spill av"; }); if (paa) return; b.textContent = "Stopp"; av = OVELSE.spillAv(m.n, () => { b.textContent = "Spill av"; av = null; }); } else if (b.dataset.k === "navn") app.modal(`<h2>Nytt navn</h2><input maxlength="40" aria-label="Navn" value="${esc(m.navn)}">`, [["Lagre", "", o => { const n = o.querySelector("input").value.trim().slice(0, 40); if (!n) return false; app.endre(d => { d.egne[id].navn = n; }); tegn(); }], ["Avbryt", "alt", () => {}]]); else app.modal(`<h2>Slette «${esc(m.navn)}»?</h2>`, [["Behold", "alt", () => {}], ["Slett", "", () => { stopp(); app.endre(d => { d.egne[id] = { slettet: true, navn: "", n: [], dato: "" }; }); tegn(); }]]); });
    tegn(); return stopp;
  }
  return { meny, vis, stav, LEKER };
})();
