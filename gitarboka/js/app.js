/* ============================================================
   Gitarboka: boka selv. Sider, fremgang, belønning og voksensiden

   Adressene: #bok, #leksjon/<id>, #sanger, #sang/<id>/<melodi|akkorder>,
   #verktoy, #verktoy/<id>, #album og #voksne.
   Alt lagres i localStorage «skuff-gitarbok-v1». Fremgang er tall
   som bare øker, så to enheter kan slås sammen av /barn/synk.js:
     p {leksjon: stjerner}, sanger {sang: stjerner}, rekord {navn: tall},
     tid {dato: sekunder}, grep {akkord: oddetall = kan den},
     navn, premier {kapittel: tekst}, egen {navn, akk, monster}, innst {…}
   ============================================================ */
const BOK = (() => {
  const NOKKEL = "skuff-gitarbok-v1", $ = id => document.getElementById(id), { knapp } = OVELSE;
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const obj = o => o && typeof o === "object" && !Array.isArray(o) ? o : {};
  let S = les(), rydd = null, siste = 0, voksen = false, laasSkjerm = null;

  function les() {
    let d = {}; try { d = obj(JSON.parse(localStorage.getItem(NOKKEL))); } catch (e) {}
    for (const k of ["p", "sanger", "rekord", "tid", "grep", "premier", "egen", "innst"]) d[k] = obj(d[k]);
    d.navn = typeof d.navn === "string" ? d.navn : ""; return d;
  }
  function lagre() { try { localStorage.setItem(NOKKEL, JSON.stringify(S)); } catch (e) {} }
  window.SYNK_NYTT = n => { if (!n.includes(NOKKEL)) return; S = les(); if (["bok", "album", "sanger"].includes(del()[0])) rute(); };
  window.addEventListener("storage", e => { if (e.key === NOKKEL) { S = les(); if (["bok", "album", "sanger"].includes(del()[0])) rute(); } });

  /* ---------- Fremgang ---------- */
  const stj = id => Math.max(0, Math.min(3, +S.p[id] || 0));
  const apen = i => !!S.innst.alt || i <= 0 || stj(LEKSJONER[i].id) > 0 || stj(LEKSJONER[i - 1].id) > 0;
  const kapFerdig = k => k.l.every(l => stj(l.id) > 0);
  const neste = () => LEKSJONER.find(l => !stj(l.id)) || null;
  const sumStj = () => LEKSJONER.reduce((a, l) => a + stj(l.id), 0);
  const gi = (n, k) => window.SKATT ? SKATT.gi(n, "gitar", k) : 0;
  const iso = d => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  function rad() { const d = new Date(); if (!(S.tid[iso(d)] >= 60)) d.setDate(d.getDate() - 1); let n = 0; while (S.tid[iso(d)] >= 60) { n++; d.setDate(d.getDate() - 1); } return n; }
  function leggTid(s) { const k = iso(new Date()), for_ = +S.tid[k] || 0; S.tid[k] = Math.round(for_ + s); if (for_ < 300 && S.tid[k] >= 300) gi(3, "dag-" + k); lagre(); }
  // Tiden teller mens en leksjon, en sang eller et verktøy er åpent og noen faktisk gjør noe.
  let samlet = 0; setInterval(() => { if (document.hidden || !["leksjon", "sang", "verktoy"].includes(del()[0]) || del()[1] === "dagbok" || Date.now() - siste > 60000) return; samlet += 5; if (samlet >= 15) { leggTid(samlet); samlet = 0; } }, 5000);
  const aktiv = () => { siste = Date.now(); };
  ["pointerdown", "keydown"].forEach(t => document.addEventListener(t, aktiv, { passive: true }));
  const nyRekord = (k, n) => { const f = +S.rekord[k] || 0; if (n <= f) return false; S.rekord[k] = n; lagre(); return true; };
  const kan = a => (+S.grep[a] || 0) % 2 === 1;
  function sangFerdig(id, n) { const f = +S.sanger[id] || 0; if (n > f) { S.sanger[id] = n; lagre(); } if (!f) return gi(2, "sang-" + id); return 0; }

  /* ---------- Tekst som leses høyt ---------- */
  const tale = t => String(t).replace(/<small>.*?<\/small>/g, "").replace(/<[^>]*>/g, " ").replace(/\b([A-H])m7\b/g, "$1 moll sju").replace(/\b([A-H])m\b/g, "$1 moll").replace(/\b([A-H])7\b/g, "$1 sju").replace(/\b([EAGD])5\b/g, "$1 fem").replace(/½/g, "halv").replace(/♯/g, "iss").replace(/→|⇄/g, ", så ").replace(/[★☆✓✕▶↺♪🎉↑↓🎤🎸]/gu, "").replace(/\s+/g, " ").trim();
  let taleNr = 0;
  function si(t, ferdig) {
    const nr = ++taleNr; let brukt = false; const f = () => { if (brukt || nr !== taleNr) return; brukt = true; if (ferdig) ferdig(); };
    if (MIK.paa()) MIK.av();
    if (!LYD.kanLese) { f(); return; } const s = tale(t); LYD.les(s, { ferdig: f }); if (ferdig) setTimeout(f, 2200 + s.length * 95);   // noen nettlesere sier aldri fra når de er ferdige
  }
  const tist = () => { taleNr++; LYD.tiStille(); };

  /* ---------- Rute ---------- */
  const del = () => { const d = decodeURIComponent(location.hash.slice(1) || "bok").split("/"); return SIDER[d[0]] ? d : ["bok"]; };
  const gaa = h => { if (location.hash === "#" + h) rute(); else location.hash = h; };
  function rute() {
    if (rydd) { try { rydd(); } catch (e) { console.error(e); } rydd = null; } tist(); LYD.stopp(); lukk(); vaaken(false);
    const d = del(); if (d[0] === "voksne" && !voksen) { port(); d[0] = "bok"; }
    const v = $("side"); v.innerHTML = ""; v.className = "side s-" + d[0]; document.body.dataset.side = d[0];
    document.querySelectorAll("#meny a").forEach(a => a.setAttribute("aria-current", ({ leksjon: "bok", sang: "sanger" }[d[0]] || d[0]) === a.hash.slice(1) ? "page" : "false"));
    rydd = SIDER[d[0]](v, ...d.slice(1)) || null; window.scrollTo(0, 0);
    if (S.innst.start !== true) velkommen();
  }
  const topp = (tilbake, tekst, liten, tittel, ekstra = "") => `<div class="bar"><a class="pill" href="#${tilbake}">← ${tekst}</a><div class="bt"><p class="small">${liten}</p><h2>${tittel}</h2></div>${STEMME.knapp("ikon bareliten")}${ekstra}</div>`;
  const stjerner = n => `<span class="ts" role="img" aria-label="${n} av 3 stjerner">${[1, 2, 3].map(i => `<b class="${i <= n ? "on" : ""}">★</b>`).join("")}</span>`;

  const SIDER = {
    /* ---------- Boka ---------- */
    bok(v) {
      const n = neste(), kapN = n ? n.kap : KAPITLER.length - 1, mynt = window.SKATT ? SKATT.MYNT : "";
      v.innerHTML = `<div class="hero"><div><h1>Gitarboka</h1><p class="lead">${S.navn ? `Hei, ${esc(S.navn)}! ` : ""}${n ? (sumStj() ? "Klar for mer?" : "Lær å spille gitar, helt fra starten.") : "Du har klart hele boka!"}</p>
        <div class="stats"><span class="stat">★ <b>${sumStj()}</b></span><span class="stat" id="mynter">${mynt}</span>${rad() > 1 ? `<span class="stat">🔥 <b>${rad()}</b> dager på rad</span>` : ""}</div>
        ${n ? `<a class="big fortsett" href="#leksjon/${n.id}"><span>${sumStj() ? "Fortsett" : "Start her"}<small>${n.t}</small></span> ▶</a>` : `<a class="big fortsett" href="#album"><span>Se diplomet<small>Hele boka er ferdig</small></span> ▶</a>`}</div>
        <div class="heroart">${TEGN.spiller({ pynt: ["hatt", "solbriller", "blomst", "krone"][Math.min(3, Math.floor(LEKSJONER.filter(l => stj(l.id)).length / 25))] })}</div></div>
        <div class="kaps">${KAPITLER.map((k, i) => { const g = k.l.filter(l => stj(l.id)).length, f = g === k.l.length; return `<details class="ch${f ? " ferdig" : ""}" style="--cc:${k.f}"${i === kapN ? " open" : ""}><summary><span class="chm">${TEGN.figur(...k.dyr)}</span><span class="cht"><small>Kapittel ${i + 1}</small><b>${k.t}</b><span class="small">${k.om}</span><span class="chp" role="img" aria-label="${g} av ${k.l.length} leksjoner"><i style="width:${g / k.l.length * 100}%"></i></span></span><span class="chmed">${f ? TEGN.medalje("#ffcf3f") : `<b>${g}/${k.l.length}</b>`}</span></summary>${S.premier[k.id] ? `<p class="premielinje">🎁 Premie: <b>${esc(S.premier[k.id])}</b></p>` : ""}<div class="tiles">${k.l.map(l => { const a = apen(l.i), s = stj(l.id); return `<a class="tile${a ? "" : " locked"}${l === n && a ? " next" : ""}" href="#leksjon/${l.id}" data-i="${l.i}"${a ? "" : ' aria-disabled="true"'}><span class="tn">${a ? (s ? TEGN.merke(l.i).svg : l.nr) : TEGN.LAAS}</span><span class="tt">${l.t}</span>${stjerner(s)}</a>`; }).join("")}</div></details>`; }).join("")}</div>
        <p class="bunn"><a href="#voksne">For voksne</a> · <a href="/barn/">Barnas side</a></p>`;
      if (window.SKATT) SKATT.vis($("mynter"));
      v.querySelectorAll(".tile.locked").forEach(t => t.addEventListener("click", e => { e.preventDefault(); t.classList.remove("bad"); void t.offsetWidth; t.classList.add("bad"); beskjed("Ta leksjonen før denne først."); }));
    },

    /* ---------- En leksjon ---------- */
    leksjon(v, id) {
      const l = LEKSJONER.find(x => x.id === id); if (!l || !apen(l.i)) { gaa("bok"); return; }
      const k = KAPITLER[l.kap], ov = [].concat(l.ov); let st = 0, scene = null, ovR = null, res = [];
      v.style.setProperty("--cc", k.f);
      v.innerHTML = topp("bok", "Boka", `Kapittel ${l.kap + 1} · leksjon ${l.nr}`, l.t, `<button type="button" class="rund" id="lesnaa" aria-label="Les høyt" title="Les høyt">🔊</button>`) + `<ol class="stegprikker" aria-label="Steg">${l.steg.map((_, i) => `<li><button type="button" data-s="${i}" aria-label="Forklaring ${i + 1}"></button></li>`).join("")}${ov.map((_, i) => `<li class="ovp"><button type="button" data-s="${l.steg.length + i}" aria-label="Øvelse${ov.length > 1 ? " " + (i + 1) : ""}">♪</button></li>`).join("")}</ol><div id="innhold"></div>`;
      const inn = $("innhold"), pr = v.querySelectorAll(".stegprikker button");
      const stoppAlt = () => { if (scene) scene(); if (ovR) ovR(); scene = ovR = null; tist(); };
      function vis(n, bruker) {
        stoppAlt(); st = n; pr.forEach((b, i) => { b.setAttribute("aria-current", i === n ? "step" : "false"); b.classList.toggle("gjort", i < n); });
        if (n < l.steg.length) steg(n, bruker); else ove(n - l.steg.length);
        if (bruker) v.querySelector(".stegprikker").scrollIntoView({ block: "start", behavior: HB.rolig() ? "auto" : "smooth" });
      }
      function steg(n, bruker) {
        const [t, sc] = l.steg[n], figd = k.dyr; inn.className = "forklar";
        inn.innerHTML = `<div class="scene" id="scene"></div><div class="say"><span class="face">${TEGN.figur(figd[0], figd[1], figd[2])}</span><p>${t}</p></div><div class="acts stegknapper"></div>`;
        const a = inn.querySelector(".acts"), sp = lyd => { if (scene) scene(); scene = SCENER.kjor($("scene"), sc, { lyd }); };
        if (n) a.append(knapp("←", "big alt smal", () => vis(n - 1, true))); a.append(knapp("↺ Vis igjen", "big alt", () => { tist(); LYD.start(); sp(true); }), knapp(n === l.steg.length - 1 ? "Nå vil jeg prøve! →" : "Neste →", "big", () => { LYD.start(); vis(n + 1, true); }));
        if (a.firstChild.textContent === "←") a.firstChild.setAttribute("aria-label", "Forrige");
        // Stemmen først, så bildet med lyd. Første side leses når barnet har trykket på noe (nettleseren krever det).
        const lest = STEMME.paa() && LYD.kanLese && (bruker || navigator.userActivation && navigator.userActivation.hasBeenActive);
        if (lest) { sp(false); si(t, () => { if (st === n && inn.isConnected && $("scene")) sp(true); }); } else sp(!!LYD.kontekst() || !!bruker);
      }
      function ove(n) {
        inn.className = "ovedel"; inn.innerHTML = `<p class="ovtittel${ov.length > 1 ? "" : " en"}">${ov.length > 1 ? `Øvelse ${n + 1} av ${ov.length}` : "Nå øver vi!"}</p><div id="ov"></div>`; let ferdig = false;
        ovR = OVELSE.start($("ov"), ov[n], { ferdig(s, x) {
          if (ferdig) return; ferdig = true; res[n] = s; if (ov[n].sang) sangFerdig(ov[n].sang, s);
          if (n + 1 < ov.length) modal(`<div class="wst">${[1, 2, 3].map(i => `<b class="${i <= s ? "on" : ""}">★</b>`).join("")}</div><h2>Første del er ferdig!</h2><p>Én øvelse til.</p><div class="row"></div>`, [["Videre →", "", () => vis(st + 1, true)]]);
          else seier(l, Math.max(1, Math.round(res.filter(Boolean).reduce((a, x2) => a + x2, 0) / Math.max(1, res.filter(Boolean).length))), x, () => vis(st));
        } });
      }
      $("lesnaa").onclick = () => lesSide(inn); v.querySelector(".stegprikker").addEventListener("click", e => { const b = e.target.closest("button"); if (b) { LYD.start(); vis(+b.dataset.s, true); } });
      vaaken(true); vis(0, false); return stoppAlt;
    },

    /* ---------- Sangboka ---------- */
    sanger(v) {
      const JUL = ["jingle", "enebaer", "glade-jul", "tannen", "ojul"], NV = ["", "Lett", "Litt vanskelig", "Vanskelig", "For de tøffe"]; let f = S.innst.filter || "alle";
      v.innerHTML = `<div class="sidetopp"><h1>Sangboka</h1><p class="lead">Alle sangene i boka. Spill melodien, akkordene eller begge deler.</p></div><div class="brytere" id="filtre"></div><div class="sangliste" id="sl"></div>`;
      const filtre = [["alle", "Alle"], ["1", "Lett"], ["2", "Litt vanskelig"], ["3", "Vanskelig"], ["jul", "Jul 🎄"], ["egne", "Laget til boka"]]; const L = SANGER.alt();
      const vis = () => { $("filtre").innerHTML = ""; filtre.forEach(([k, t]) => { const b = knapp(t, "bryter", () => { f = k; settInnst("filter", k); vis(); }); b.setAttribute("aria-pressed", k === f); $("filtre").append(b); });
        const egen = S.egen.akk && S.egen.akk.split(" ").filter(x => x !== "-").length > 1 && (f === "alle" || f === "egne") ? `<a class="sk egen" href="#leksjon/egen-sang"><span class="skn">✎</span><span><b>${esc(S.egen.navn || "Min sang")}</b><small>Laget av deg</small></span></a>` : "";
        $("sl").innerHTML = egen + L.filter(s => f === "egne" ? s.ov : s.ov ? false : f === "alle" || (f === "jul" ? JUL.includes(s.id) : f === "3" ? s.niv >= 3 : String(s.niv) === f)).sort((a, b) => a.niv - b.niv).map(s => { const h = SANGER.hent(s.id); return `<div class="sk"><span class="skn" title="${NV[s.niv]}">${"●".repeat(s.niv)}</span><span><b>${s.t}</b><small>${h.akkordnavn ? h.akkordnavn.map(GREP.vis).join(" · ") : "Bare melodi"}</small></span>${stjerner(+S.sanger[s.id] || 0)}<span class="skk">${h.hend ? `<a class="pill" href="#sang/${s.id}/melodi">${s.arp ? "Fingerspill" : "Melodi"}</a>` : ""}${h.akkorder && !s.arp ? `<a class="pill" href="#sang/${s.id}/akkorder">Akkorder</a>` : ""}</span></div>`; }).join(""); }; vis();
    },
    sang(v, id, del1) {
      const s = SANGER.hent(id); if (!s) { gaa("sanger"); return; } const mel = !!s.hend, akk = !!s.akkorder && !s.arp, m = del1 === "akkorder" && akk ? "akkorder" : mel ? "melodi" : "akkorder"; let r = null;
      v.innerHTML = topp("sanger", "Sangboka", `${s.takt}-takt · ${s.akkordnavn ? s.akkordnavn.map(GREP.vis).join(", ") : "melodi"}`, s.t, `<button type="button" class="rund" id="lesnaa" aria-label="Les høyt" title="Les høyt">🔊</button>`) + (mel && akk ? `<div class="segment"><a href="#sang/${id}/melodi" aria-current="${m === "melodi" ? "page" : "false"}">Melodi</a><a href="#sang/${id}/akkorder" aria-current="${m === "akkorder" ? "page" : "false"}">Akkorder</a></div>` : "") + `<div class="valgrad" id="vr"></div><div id="ov"></div><p class="small opphav">${esc(s.opph)}</p>`;
      const o = { lett: S.innst.lett !== undefined ? !!S.innst.lett : !stj("store-g"), monster: s.monster, kapo: 0 };
      const ny = () => { if (r) r(); r = OVELSE.start($("ov"), m === "melodi" ? { type: "melodi", sang: id } : { type: "sang", sang: id, lett: o.lett, monster: o.monster, kapo: o.kapo }, { ferdig(n) { const f = +S.sanger[id] || 0; sangFerdig(id, n); konfetti(); modal(`<div class="wst">${[1, 2, 3].map(i => `<b class="${i <= n ? "on" : ""}">★</b>`).join("")}</div><h2>${esc(s.t)}</h2><p>${f ? (n > f ? "Ny rekord!" : "Fint spilt!") : "En ny sang på plakaten din!"}</p><div class="row"></div>`, [["En gang til", "alt", ny], ["Sangboka", "", () => gaa("sanger")]]); } }); };
      if (m === "akkorder") {
        const vr = $("vr"), harLett = s.akkordnavn.some(a => GREP.LETTE[a]);
        if (harLett) { const b = knapp("Små grep", "bryter", () => { o.lett = !o.lett; settInnst("lett", o.lett); b.setAttribute("aria-pressed", o.lett); ny(); }); b.setAttribute("aria-pressed", o.lett); vr.append(b); }
        const sm = lag("label", "velg", "<span>Slag</span>"), se = lag("select"), tl = s.taktlengde; Object.entries(SANGER.MONSTER).filter(([k, x]) => x.takt === tl && (tl !== 3 || (k === "seks-atte") === (s.takt === "6/8"))).forEach(([k, x]) => { const op = lag("option", "", x.navn); op.value = k; op.selected = k === o.monster; se.append(op); }); se.onchange = () => { o.monster = se.value; ny(); }; sm.append(se); if (se.options.length > 1) vr.append(sm);
        const km = lag("label", "velg", "<span>Kapo</span>"), ke = lag("select"); for (let i = 0; i <= 5; i++) { const op = lag("option", "", i ? "Bånd " + i : "Uten"); op.value = i; ke.append(op); } ke.onchange = () => { o.kapo = +ke.value; ny(); }; km.append(ke); vr.append(km);
      }
      $("lesnaa").onclick = () => lesSide(v); vaaken(true); ny(); return () => r && r();
    },

    /* ---------- Verktøykassa ---------- */
    verktoy(v, id, valg) {
      const x = id && VERKTOY.hent(id);
      if (!x) { v.innerHTML = `<div class="sidetopp"><h1>Verktøykassa</h1><p class="lead">Alt du trenger ved siden av gitaren.</p></div><div class="vgrid">${VERKTOY.liste.map(q => `<a class="vk" href="#verktoy/${q.id}">${q.ikon}<span><b>${q.t}</b><small>${q.om}</small></span></a>`).join("")}</div>`; return; }
      v.innerHTML = topp("verktoy", "Verktøy", "Verktøykassa", x.t, `<button type="button" class="rund" id="lesnaa" aria-label="Les høyt" title="Les høyt">🔊</button>`) + `<div id="vt" class="verktoy v-${x.id}"></div>`; $("lesnaa").onclick = () => lesSide($("vt")); if (x.id !== "dagbok") vaaken(true); return x.start($("vt"), valg);
    },

    /* ---------- Albumet: medaljer, klistremerker, plakat og diplom ---------- */
    album(v) {
      const har = LEKSJONER.filter(l => stj(l.id)), alle = har.length === LEKSJONER.length, laert = SANGER.alt().filter(s => +S.sanger[s.id] > 0 && (!s.ov || (!s.noter && !s.arp && s.id !== "runde-em"))), egen = S.egen.akk && S.egen.navn;
      v.innerHTML = `<div class="sidetopp"><h1>Albumet</h1><p class="lead">${har.length} av ${LEKSJONER.length} klistremerker</p></div>
        <h2 class="ht">Medaljer</h2><div class="meds">${KAPITLER.map((k, i) => `<div class="md${kapFerdig(k) ? "" : " no"}">${TEGN.medalje(kapFerdig(k) ? k.f : "var(--off)")}<b>${k.t}</b>${S.premier[k.id] ? `<small>🎁 ${esc(S.premier[k.id])}</small>` : ""}</div>`).join("")}</div>
        <h2 class="ht">Konsertplakaten</h2><div id="plakat"></div>
        ${alle ? `<h2 class="ht">Diplomet</h2><div id="diplom"></div>` : ""}
        <h2 class="ht">Klistremerker</h2><div class="grid">${LEKSJONER.map(l => { const m = TEGN.merke(l.i); return stj(l.id) ? `<div class="stk">${m.svg}<span>${m.navn}</span></div>` : `<div class="stk no"><span class="q">?</span><span>${l.t}</span></div>`; }).join("")}</div>`;
      const p = $("plakat"), sanger = laert.map(s => s.t).concat(egen ? [S.egen.navn] : []);
      if (sanger.length < 3) p.innerHTML = `<div class="box plvent"><p><b>Lær ${3 - sanger.length === 1 ? "én sang" : (3 - sanger.length === 2 ? "to sanger" : "tre sanger")} til, så får du din egen konsertplakat!</b></p><p class="small">Du kan ${sanger.length} av 3. Sangene finner du i sangboka.</p><a class="big teal" href="#sanger">Til sangboka</a></div>`;
      else {
        p.innerHTML = `<div class="plvalg"><label class="fld"><span>Hvor er konserten?</span><input id="plSted" maxlength="40" placeholder="I stua"></label><label class="fld"><span>Når er den?</span><input id="plTid" maxlength="40" placeholder="Søndag klokka 17"></label></div><div class="plakat utskrift" id="pl"></div><div class="acts" id="plk"></div>`;
        const teg = () => { const n = sanger.slice(-10); $("pl").innerHTML = `<div class="plstr"></div><p class="plover">Stor konsert med</p><h3>${esc(S.navn || "Gitaristen")}</h3><div class="plfig">${TEGN.figur("bjorn", "#b07a4a", "#e8c49a", "solbriller")}<div>${TEGN.spiller({ pynt: "hatt" })}</div>${TEGN.figur("katt", "#ffb347", null, "sloyfe")}</div><ul class="${n.length > 6 ? "to" : ""}">${n.map(x => `<li>${esc(x)}</li>`).join("")}</ul><p class="plsted">${esc(S.innst.sted || "I stua")} · ${esc(S.innst.naar || "snart")}</p><p class="plinn">Gratis inngang. Ta med en klem!</p>`; };
        $("plSted").value = S.innst.sted || ""; $("plTid").value = S.innst.naar || ""; $("plSted").oninput = e => { settInnst("sted", e.target.value); teg(); }; $("plTid").oninput = e => { settInnst("naar", e.target.value); teg(); }; teg(); $("plk").append(knapp("🖨 Skriv ut plakaten", "big alt", () => skrivUt("plakat")));
      }
      if (alle) { $("diplom").innerHTML = `<div class="dip utskrift"><div class="dipart">${TEGN.medalje("#ffcf3f")}${TEGN.REV("krone")}${TEGN.medalje("#ffcf3f")}</div><h3>Diplom</h3><p class="dn">${esc(S.navn || "Gitaristen")}</p><p>har fullført hele Gitarboka: ${LEKSJONER.length} leksjoner og ${sumStj()} stjerner.</p><p class="small">${new Date().toLocaleDateString("nb-NO", { day: "numeric", month: "long", year: "numeric" })}</p></div><div class="acts" id="dipk"></div>`; $("dipk").append(knapp("🖨 Skriv ut diplomet", "big alt", () => skrivUt("diplom"))); }
    },

    /* ---------- For voksne ---------- */
    voksne(v) {
      const min = Math.floor(Object.values(S.tid).reduce((a, x) => a + (+x || 0), 0) / 60), n = LEKSJONER.filter(l => stj(l.id)).length;
      v.innerHTML = topp("bok", "Boka", "Innstillinger og tips", "For voksne") + `
        <div class="box"><h3>Fremgang</h3><p>${n} av ${LEKSJONER.length} leksjoner, ${sumStj()} stjerner, ${min} minutter øving og ${alleGrep().length} akkorder.</p><label class="tog"><input type="checkbox" id="vAlt"> Lås opp alle leksjonene</label><p class="small">Fint for deg som kan litt fra før. Stjernene blir som de er.</p></div>
        <div class="box"><h3>Den som spiller</h3><label class="fld"><span>Navn (vises i boka, på plakaten og på diplomet)</span><input id="vNavn" maxlength="30" autocomplete="off"></label><label class="tog"><input type="checkbox" id="vVenstre"> Venstrehendt (alle tegningene speiles)</label><div class="fld"><span>Stemmen som leser høyt. Er den av, leser den bare når noen trykker på 🔊. Valget gjelder alle sidene på denne enheten.</span>${STEMME.knapp()} ${STEMME.velgknapp()}</div></div>
        <div class="box"><h3>Premier</h3><p class="small">Skriv en premie for hvert kapittel. Den vises i boka og sammen med medaljen.</p>${KAPITLER.map((k, i) => `<label class="fld"><span>${i + 1}. ${k.t}</span><input data-p="${k.id}" maxlength="60" placeholder="For eksempel: velge fredagsfilmen"></label>`).join("")}</div>
        <div class="box"><h3>Tips</h3><ul class="tips">
          <li><b>Riktig størrelse:</b> 5–6 år passer ofte til en ½-gitar, 7–9 år til en ¾. Nylonstrenger er mykest for fingrene. Da bruker man like gjerne tommelen som plekter.</li>
          <li><b>Stem gitaren først,</b> hver gang. Stemmeapparatet i verktøykassa hører hvilken streng det er. Nye strenger må stemmes ofte de første dagene.</li>
          <li><b>Fem til ti minutter</b> hver dag er nok. Stopp mens det ennå er gøy. Fingertuppene blir ømme de første ukene, og det går over.</li>
          <li><b>Små grep:</b> C, G, G7 og Am har små varianter på tre og fire strenger. De er ekte akkorder, og går over i de store i kapittel 8.</li>
          <li><b>Tegningene:</b> Halsen vises slik den som spiller ser den, med den tykkeste strengen nederst, som i tab. Når du slår på strengene på skjermen, er gitaren sett forfra, så «ned» går nedover.</li>
          <li><b>Mikrofonen</b> kjenner igjen enkelttoner godt når det er stille rundt. For akkorder er den omtrentlig: Strengene deler mange overtoner, så «mangler» betyr «ser ut til å mangle». Barnet kan alltid gå videre selv. Lyden lagres eller sendes aldri.</li>
          <li><b>Uten gitar</b> kan alt gjøres på skjermen. Bruk luftgitaren og rytmespillet i bilen.</li>
          <li><b>Stjerner:</b> tre når det nesten ikke er feil, men én stjerne er nok til å gå videre. Hver ny leksjon gir 5 mynter i skattkista, og hver stjerne gir 1.</li>
          <li>På norsk heter den sjuende tonen <b>H</b>. I engelske sangbøker står det B.</li></ul></div>
        <div class="box"><h3>Start på nytt</h3><p class="small">Sletter stjerner, rekorder, dagbok og innstillinger i Gitarboka. Myntene i skattkista beholdes.</p><button type="button" class="pill" id="vNull">Nullstill Gitarboka</button><p class="small">Alt lagres i denne nettleseren. Er en voksen logget inn på Livsplanleggeren, følger fremgangen med til de andre enhetene.</p></div>
        <p class="bunn"><a href="/">Til forsiden av skuff.no</a></p>`;
      $("vAlt").checked = !!S.innst.alt; $("vVenstre").checked = !!S.innst.venstre; $("vNavn").value = S.navn;
      $("vAlt").onchange = e => settInnst("alt", e.target.checked); $("vVenstre").onchange = e => settInnst("venstre", e.target.checked); $("vNavn").oninput = e => { S.navn = e.target.value.trim(); lagre(); };
      v.querySelectorAll("[data-p]").forEach(i => { i.value = S.premier[i.dataset.p] || ""; i.oninput = () => { S.premier[i.dataset.p] = i.value.trim(); lagre(); }; });
      let steg = 0; $("vNull").onclick = e => { if (!steg) { steg = 1; e.target.textContent = "Trykk en gang til for å slette alt"; e.target.classList.add("fare"); setTimeout(() => { if (e.target.isConnected && steg) { steg = 0; e.target.textContent = "Nullstill Gitarboka"; e.target.classList.remove("fare"); } }, 5000); return; } localStorage.setItem(NOKKEL, JSON.stringify({ nullstilt: Date.now(), innst: { start: true, venstre: !!S.innst.venstre } })); S = les(); beskjed("Gitarboka er nullstilt."); gaa("bok"); };
    }
  };

  // Leser det som står på siden akkurat nå: oppgaven, eller forklaringen
  function lesSide(el) { const q = [...el.querySelectorAll(".say p, .oppgave, .spillnaa .txt, .sctekst, .nd small, .svarknapp, .stemraad")].filter(x => x.offsetParent && x.textContent.trim()); if (q.length) si(q.map(x => x.innerHTML).join(". ")); }

  /* ---------- Seier ---------- */
  function seier(l, n, ekstra, igjen) {
    const f = stj(l.id), k = KAPITLER[l.kap], varFerdig = kapFerdig(k); let m = 0; if (n > f) S.p[l.id] = n; lagre();
    if (!f) m += gi(5, "leks-" + l.id); for (let i = f + 1; i <= n; i++) m += gi(1, "stj-" + l.id + "-" + i);
    const kap = !varFerdig && kapFerdig(k); if (kap) m += gi(15, "medalje-" + k.id); const alt = kap && LEKSJONER.every(x => stj(x.id)); if (alt) m += gi(50, "diplom");
    const nx = LEKSJONER[l.i + 1], mk = TEGN.merke(l.i); konfetti(kap ? 90 : 45); [0, 4, 7, 12].forEach((x, i) => TONE.spill(55 + x, { naar: .1 + i * .13, styrke: .55 }));
    modal(`<div class="wst" aria-label="${n} av 3 stjerner">${[1, 2, 3].map(i => `<b class="${i <= n ? "on" : ""}">★</b>`).join("")}</div><h2>${["Bra jobba!", "Kjempefint!", "Fantastisk!"][n - 1]}</h2>${ekstra && ekstra.tekst ? `<p>${ekstra.tekst}</p>` : ""}
      ${!f ? `<div class="wsk">${mk.svg}</div><p>Nytt klistremerke: <b>${mk.navn}</b></p>` : n > f ? "<p>Flere stjerner enn sist!</p>" : ""}
      ${kap ? `<div class="wmd">${TEGN.medalje(k.f)}</div><p><b>Medalje for kapittel ${l.kap + 1}!</b></p>${S.premier[k.id] ? `<p class="prize">🎁 Premie: <b>${esc(S.premier[k.id])}</b></p>` : ""}` : ""}${alt ? "<p><b>Du har klart hele boka! Diplomet ligger i albumet.</b></p>" : ""}<div class="row"></div>`,
      [["En gang til", "alt", igjen], alt ? ["Se diplomet", "", () => gaa("album")] : nx ? ["Neste leksjon →", "", () => gaa("leksjon/" + nx.id)] : ["Til boka", "", () => gaa("bok")], alt || nx ? ["Boka", "alt", () => gaa("bok")] : null].filter(Boolean));
  }

  /* ---------- Dialog, beskjed og konfetti ---------- */
  let forFokus = null;
  function modal(h, kn, { lukkbar = false } = {}) {
    const o = $("ov0"), c = $("ovc"); forFokus = document.activeElement; c.innerHTML = h; let r = c.querySelector(".row"); if (!r) { r = lag("div", "row"); c.append(r); }
    kn.forEach(([t, kl, f]) => r.append(knapp(t, "big " + kl, () => { if (f && f() === false) return; if (o.dataset.nr === nr) lukk(); }))); const nr = String(Math.random()); o.dataset.nr = nr; o.dataset.lukkbar = lukkbar ? 1 : ""; o.hidden = false; const p = r.querySelector(".big:not(.alt)") || r.querySelector("button"), i = c.querySelector("input"); if (i || p) (i || p).focus({ preventScroll: true }); c.scrollTop = 0;
  }
  function lukk() { const o = $("ov0"); if (o.hidden) return; o.hidden = true; $("ovc").innerHTML = ""; if (forFokus && forFokus.isConnected) forFokus.focus({ preventScroll: true }); }
  function beskjed(t) { const b = $("beskjed"); b.textContent = t; b.classList.remove("paa"); void b.offsetWidth; b.classList.add("paa"); }
  function konfetti(n = 45) { if (HB.rolig()) return; const c = $("conf"), F = ["#ff4f3b", "#ffd23f", "#1fb5a8", "#2f8cff", "#ff93c9", "#8f63e8"]; for (let i = 0; i < n; i++) { const e = lag("i", "cf"); e.style.cssText = `left:${Math.random() * 100}%;background:${F[i % 6]};animation-delay:${Math.random() * .6}s;rotate:${Math.random() * 180}deg`; c.append(e); setTimeout(() => e.remove(), 3400); } }
  function skrivUt(k) { document.body.dataset.print = k; window.print(); setTimeout(() => delete document.body.dataset.print, 800); }
  async function vaaken(p) { try { if (p && "wakeLock" in navigator && !laasSkjerm) laasSkjerm = await navigator.wakeLock.request("screen"); else if (!p && laasSkjerm) { laasSkjerm.release(); laasSkjerm = null; } } catch (e) { laasSkjerm = null; } }
  document.addEventListener("visibilitychange", () => { if (document.hidden) { MIK.av(); laasSkjerm = null; tist(); } else if (["leksjon", "sang", "verktoy"].includes(del()[0])) vaaken(true); });

  function port() {
    const a = 6 + Math.floor(Math.random() * 7), b = 5 + Math.floor(Math.random() * 8);
    modal(`<h2>For voksne</h2><p>Hva er ${a} · ${b}?</p><input id="gate" type="text" inputmode="numeric" pattern="[0-9]*" autocomplete="off" aria-label="Svar">`, [["OK", "", () => { const g = $("gate"); if (+g.value === a * b) { voksen = true; setTimeout(() => gaa("voksne"), 0); return; } g.value = ""; g.classList.remove("bad"); void g.offsetWidth; g.classList.add("bad"); g.focus(); return false; }], ["Avbryt", "alt", () => { if (location.hash === "#voksne") location.hash = "bok"; }]], { lukkbar: true });
  }
  // Første gang: hvilken vei skal gitaren vende?
  function velkommen() {
    const for_ = S.innst.venstre; S.innst.venstre = false; const h = TEGN.spiller({}); S.innst.venstre = true; const vv = TEGN.spiller({}); S.innst.venstre = for_;
    modal(`<h2>Velkommen til Gitarboka!</h2><p>Hvilken hånd tegner du med?</p><div class="handvalg"><button type="button" data-h="0">${h}<b>Høyre</b></button><button type="button" data-h="1">${vv}<b>Venstre</b></button></div><p class="small">Alle tegningene snus riktig vei. Mange venstrehendte spiller likevel som høyrehendte. Dette kan endres under «For voksne».</p>`, []);
    $("ovc").querySelectorAll("[data-h]").forEach(b => { b.onclick = () => { S.innst.venstre = b.dataset.h === "1"; S.innst.start = true; lagre(); LYD.start(); lukk(); rute(); }; }); $("ovc").querySelector("[data-h]").focus({ preventScroll: true });
  }

  const settInnst = (k, x) => { if (S.innst[k] === x) return; S.innst[k] = x; lagre(); };
  const alleGrep = () => Object.keys(S.grep).filter(a => kan(a) && GREP.grep(a));
  const PARNAVN = k => k.split("-").slice(0, 2).map(GREP.vis).join(" ⇄ ") + (k.endsWith("-30") ? " (30 sekunder)" : " (ett minutt)");
  function rekorder() { const RT = i => "Rytme, nivå " + (+i + 1), GH = { hoy: "Lysere eller dypere", streng: "Hvilken streng", dur: "Dur eller moll", akkord: "Hvilken akkord", hjem: "Er vi hjemme", herm: "Herm etter meg" }; return Object.entries(S.rekord).filter(([, n]) => +n > 0).map(([k, n]) => k.startsWith("rytme-") ? [RT(k.slice(6)), "★".repeat(Math.min(3, +n))] : k.startsWith("gehor-") ? [GH[k.slice(6)] || "Gehør", k === "gehor-herm" ? n + " toner" : n + " av 8"] : [esc(PARNAVN(k)), (+n) + " bytter"]).sort((a, b) => a[0].localeCompare(b[0], "nb")); }

  function start() {
    $("ov0").addEventListener("keydown", e => {
      if (e.key === "Escape" && $("ov0").dataset.lukkbar) { lukk(); if (location.hash === "#voksne") location.hash = "bok"; }
      if (e.key === "Enter" && e.target.id === "gate") $("ovc").querySelector(".big").click();
      if (e.key === "Tab") { const f = [...$("ovc").querySelectorAll("button,input")]; if (!f.length) return; const i = f.indexOf(document.activeElement); if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); } }
    });
    window.addEventListener("hashchange", rute); rute();
  }
  return {
    start, venstre: () => !!S.innst.venstre, innst: k => S.innst[k], settInnst, gaa, aktiv, konfetti, iso, rad, leggTid, vaaken, kan, alleGrep, nyRekord, rekorder,
    kanGrep(a) { if (!kan(a)) { S.grep[a] = (+S.grep[a] || 0) + 1; lagre(); } }, byttGrep(a) { S.grep[a] = (+S.grep[a] || 0) + 1; lagre(); },
    rekord: k => +S.rekord[k] || 0, dager: () => S.tid, visVerktoy: id => gaa("verktoy/" + id),
    egenSang: () => ({ ...S.egen }), settEgenSang(e) { S.egen = e; lagre(); }
  };
})();
window.BOK = BOK;
BOK.start();
