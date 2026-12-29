/* ============================================================
   Pianoboka: sidene, fremgangen og belønningene

   Adresser: #kart, #l/<leksjon>, #sanger, #sang/<sang>, #skriv/<sang>, #konsert, #konsert/spill, #verktoy, #v/<verktøy>, #album, #voksne

   Fremgangen ligger i localStorage «skuff-pianobok-v1», og /barn/synk.js fletter den mellom enhetene.
   Tall skal bare øke, noe som slettes, merkes ({ slettet: true }), og valg som er tall (fart), lagres som tekst. Feltene:
     p[id] stjerner · med[kapittel] · prem[kapittel] premie · dipl[kapittel] dato · sanger[id] stjerner · rekord[navn]
     fav[sang] oddetall = favoritt (telles opp for hvert trykk, så to enheter kan flettes)
     spilt[utgave] tidspunktet en sang i Sangboka sist ble spilt (de 30 siste, til «Spilt sist»)
     sist[id] dagnummer · siste leksjon · tid[dato][enhet] sekunder · egne[id] melodier · innst valg · name · all · fri
     konsert { l, navn, hvem, naar } programmet (konsert.js), bare tekst
     nullstilt · nv (den nullstillingen denne utgaven kjenner) · fra1 (barnet begynte i den gamle boka med 17 leksjoner)
   Den gamle boka brukte md (kapittelnumre) og rw (premier etter nummer). De holdes ved like for kapittel 1–4, så en enhet
   med gammel side i hurtiglageret fortsatt virker.
   ============================================================ */
const APP = (() => {
  const $ = id => document.getElementById(id), side = $("side"), esc = OVELSE.esc, NOKKEL = "skuff-pianobok-v1";
  const obj = o => (o && typeof o === "object" && !Array.isArray(o) ? o : {}), rolig = OVELSE.rolig, tilf = OVELSE.tilf;
  const GAMLE = ["hoyt-lavt", "tvillinger", "finn-c", "tommel", "opp-ned", "varme-boller", "fem-fingre", "lille-lam", "lisa", "bjornetommel", "bjorn-trapp", "bass-boller", "ekko", "snakk", "samtidig", "lam-bass", "ode"];
  const ROS = ["Bra jobba!", "Supert!", "Kjempeflott!", "Du er en stjerne!", "Wow!", "Så flott!", "Nydelig!"];
  const DIPLOM = [["k4", 0, "kan spille piano med to hender"], ["k8", 4, "kan lese noter for begge hender"], ["k13", 8, "kan spille sanger med akkorder"], ["k16", 13, "spiller skalaer, dur og moll med følelse"], ["k20", 16, "er pianist og komponist"]];
  const iso = (d = new Date()) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  const dagNr = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 864e5), datoTekst = () => new Date().toLocaleDateString("nb-NO", { day: "numeric", month: "long", year: "numeric" });
  const enhet = () => { let e = null; try { e = localStorage.getItem("skuff-enhet"); if (!e) { e = Math.random().toString(36).slice(2, 8); localStorage.setItem("skuff-enhet", e); } } catch (x) {} return e || "ukjent"; };

  /* ---------- Lagring ---------- */
  function les() {
    let d = {}; try { d = obj(JSON.parse(localStorage.getItem(NOKKEL))); } catch (e) {}
    for (const k of ["konsert", "p", "med", "prem", "dipl", "tid", "rekord", "sanger", "sist", "egne", "innst", "fav", "spilt"]) d[k] = obj(d[k]);
    d.name = typeof d.name === "string" ? d.name : ""; d.md = Array.isArray(d.md) ? d.md : []; d.rw = Array.isArray(d.rw) ? d.rw.slice(0, 4) : []; while (d.rw.length < 4) d.rw.push("");
    if ((+d.nullstilt || 0) > (+d.nv || 0)) { d.nv = +d.nullstilt; if (d.v) { d.med = {}; d.sanger = {}; d.sist = {}; d.dipl = {}; d.rekord = {}; d.siste = ""; d.fra1 = 0; } }   // en gammel side har nullstilt
    if (!d.v) { d.v = 2; if (GAMLE.some(i => d.p[i] > 0)) d.fra1 = 1; }
    d.md.forEach(i => { if (i >= 0 && i < 4) d.med[BOK.kap[i].id] = 1; });
    d.rw.forEach((t, i) => { const k = BOK.kap[i].id; if (t && d.prem[k] === undefined) d.prem[k] = String(t); });
    if (d.dd && !d.dipl.k4) d.dipl.k4 = String(d.dd);
    return d;
  }
  let S = les();
  const skriv = () => { try { localStorage.setItem(NOKKEL, JSON.stringify(S)); } catch (e) {} };
  // Leses på nytt før hver endring, så to faner ikke skriver over hverandre
  const endre = f => { S = les(); f(S); skriv(); };

  /* ---------- Hvor langt er barnet kommet? Ingenting er låst (eieren 28. desember 2026): alle leksjoner, prøver og sanger kan tas når som helst. ---------- */
  const L = BOK.l, K = BOK.kap, gjort = l => S.p[l.id] > 0, bestatt = k => S.p[k.prove.id] >= 2, ferdigKap = k => k.l.every(gjort);
  const kapNaadd = k => k.nr === 0 || !!S.med[k.id] || !!S.med[K[k.nr - 1].id] || bestatt(K[k.nr - 1]) || k.l.some(l => !l.prove && gjort(l));
  const gammelApen = l => { if (!S.fra1) return false; const i = GAMLE.indexOf(l.id); return i === 0 || (i > 0 && S.p[GAMLE[i - 1]] > 0); };
  const klar = l => !gjort(l) && (!l.prove || l.kap.l.every(x => x.prove || gjort(x)));
  function neste(etter) {
    let i = etter ? etter.i : BOK.id[S.siste] ? BOK.id[S.siste].i : L.reduce((a, l) => (gjort(l) ? l.i : a), -1);
    return L.slice(i + 1).find(klar) || L.find(klar) || null;
  }
  const barnetsKap = () => K.reduce((a, k) => (kapNaadd(k) ? k.nr + 1 : a), 1);
  const stjerner = () => L.reduce((a, l) => a + (S.p[l.id] || 0), 0), antGjort = () => L.filter(gjort).length;
  const NIVAA = [1, 1, 2, 3, 3, 4, 4, 5, 5, 6, 6, 6, 7, 7, 7, 8, 8, 9, 10, 10], nivaa = () => NIVAA[barnetsKap() - 1];
  const merke = l => { const i = GAMLE.indexOf(l.id); return i >= 0 ? TEGN.gammelt(i) : TEGN.klistremerke(l.i); };

  /* ---------- Mynter: tre for hver ny stjerne. Nøkkelen gjør at de bare gis én gang. ---------- */
  function mynter() {
    if (!window.SKATT && typeof SKATT === "undefined") return; let g = {}; try { g = obj(obj(JSON.parse(localStorage.getItem("skuff-skatt-v1"))).gitt); } catch (e) {}
    for (const l of L) for (let i = 1; i <= Math.min(3, S.p[l.id] || 0); i++) if (!g["piano:" + l.id + ":" + i]) SKATT.gi(3, "piano", l.id + ":" + i);
  }

  /* ---------- Beskjeder og bokser ---------- */
  const ov = $("ov0"), ovc = $("ovc"); let lukkOv = null, forFokus = null;
  function modal(html, knapper = [["OK", "", () => {}]], oppsett) {
    forFokus = document.activeElement; ovc.innerHTML = `<div class="ovi">${html}</div><div class="rad"></div>`; const r = ovc.lastChild;
    knapper.forEach(([t, kl, f], i) => { const b = document.createElement("button"); b.type = "button"; b.className = "big " + (kl || ""); b.innerHTML = t; b.dataset.nr = i; b.onclick = () => { if (f && f(ovc) === false) return; lukk(b); }; r.append(b); });
    ov.hidden = false; ovc.scrollTop = 0; lukkOv = ovc.dataset.id = String(Math.random()); if (oppsett) { const inni = ovc.firstChild; oppsett(inni); } const x = ovc.querySelector("input:not([type=checkbox])") || r.querySelector("button"); if (x) x.focus({ preventScroll: true }); return ovc;
  }
  function lukk(b) { if (b && !b.isConnected) return; ov.hidden = true; ovc.innerHTML = ""; if (forFokus && forFokus.isConnected) try { forFokus.focus({ preventScroll: true }); } catch (e) {} }
  ovc.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.tagName === "INPUT" && e.target.type !== "checkbox") { e.preventDefault(); ovc.querySelector(".rad button").click(); } });
  let bt = 0; function beskjed(t) { const b = $("beskjed"); b.textContent = t; b.classList.add("vis"); clearTimeout(bt); bt = setTimeout(() => b.classList.remove("vis"), 3800); }
  function konfetti() { if (rolig()) return; const c = $("conf"), f = Object.values(MUSIKK.COL); for (let i = 0; i < 44; i++) { const s = document.createElement("span"); s.className = "cf"; s.style.cssText = `left:${Math.random() * 100}vw;background:${f[i % f.length]};animation-delay:${(Math.random() * .7).toFixed(2)}s;animation-duration:${(1.8 + Math.random() * 1.4).toFixed(2)}s`; c.append(s); setTimeout(() => s.remove(), 3900); } }

  /* ---------- Øvelogg ---------- */
  let aktiv = Date.now(), ub = 0, ovd = false; ["pointerdown", "keydown"].forEach(h => addEventListener(h, () => { aktiv = Date.now(); }, { passive: true, capture: true }));
  const idag = () => Object.values(obj(S.tid[iso()])).reduce((a, x) => a + (+x || 0), 0);
  setInterval(() => { if (!ovd || document.hidden || Date.now() - aktiv > (LYTT.er() ? 180000 : 60000)) return; ub += 5; if (ub >= 30) lagreTid(); }, 5000);
  function lagreTid() { if (!ub) return; const s = ub; ub = 0; endre(d => { const e = enhet(), i = iso(); d.tid[i] = obj(d.tid[i]); d.tid[i][e] = (+d.tid[i][e] || 0) + s; const n = Object.keys(d.tid).sort(); while (n.length > 400) delete d.tid[n.shift()]; }); if (idag() >= 300 && typeof SKATT !== "undefined") SKATT.gi(3, "piano", "dag-" + iso()); }
  document.addEventListener("visibilitychange", () => { if (document.hidden) lagreTid(); });

  /* ---------- Tegne sidene ---------- */
  let ryddes = null; const aapne = new Set(); let forsteKart = true;
  function rydd() { if (ryddes) { const f = ryddes; ryddes = null; f(); } LYTT.av(); TALE.stopp(); PIANO.stille(); ovd = false; lagreTid(); }
  const stj = (n, maks = 3) => `<span class="ts" aria-label="${n} av ${maks} stjerner">${Array.from({ length: maks }, (_, i) => `<b class="${i < n ? "on" : ""}">★</b>`).join("")}</span>`;
  const IKONTYPE = { spill: "🎹", takt: "⏱️", rytme: "🥁", hor: "👂", herm: "👂", les: "🎼", par: "🃏", regn: "☔", quiz: "❓", lag: "✏️", velgakk: "✏️", akkord: "🎶", skala: "🪜", finn: "🔍", navn: "🔍", utforsk: "✨", finger: "🖐", styrke: "🦁", anslag: "🐸", pedal: "👟", konsert: "🎤" };
  function flis(l, nx) {
    const s = S.p[l.id] || 0, ny = S.fra1 && !s && S.med[l.kap.id] && !GAMLE.includes(l.id);
    return `<a class="tile${l === nx ? " next" : ""}${l.prove ? " prove" : ""}${s ? " gjort" : ""}" href="#l/${l.id}" data-id="${l.id}">${ny ? '<em class="ny">Ny!</em>' : ""}<span class="tn">${s ? merke(l).svg : l.prove ? "★" : l.nr + 1}</span><span class="tt">${esc(l.t.replace(/^Prøve: /, "Prøve: "))}</span><span class="tb"><i aria-hidden="true">${IKONTYPE[l.ov[0].type] || ""}</i>${stj(s)}</span></a>`;
  }
  const kapInnhold = (k, nx) => `<div class="tiles">${k.l.map(l => flis(l, nx)).join("")}</div>`;
  function kart() {
    const nx = neste(), n = antGjort(), kn = nx ? nx.kap : K[K.length - 1]; if (forsteKart) { aapne.add(kn.id); forsteKart = false; }
    side.innerHTML = `<div class="hero"><div><h1>Pianoboka</h1><p class="lead">${S.name ? "til " + esc(S.name) : "Lær piano med fuglen og bjørnen"}</p>
      <div class="stats"><span class="stat"><b>★</b> ${stjerner()}</span><span class="stat">${n} av ${L.length} leksjoner</span></div>
      ${nx ? `<a class="fortsett" href="#l/${nx.id}" style="--cc:${kn.c}"><span class="ft"><small>${n ? "Fortsett her" : "Start her"} · Kapittel ${kn.nr + 1}</small><b>${esc(nx.t)}</b></span><span class="fp">${OVELSE.IKON.hor}</span></a>` : `<a class="fortsett" href="#sanger" style="--cc:#ffcf3f"><span class="ft"><small>Du har gjort hele boka!</small><b>Spill en sang</b></span><span class="fp">${OVELSE.IKON.hor}</span></a>`}
      </div><div class="ha">${TEGN.forside()}</div></div>${dagens(nx)}
      <div class="kapliste">${K.map(k => { const d = k.l.filter(gjort).length; return `<details class="ch" data-k="${k.id}" style="--cc:${k.c}"${aapne.has(k.id) ? " open" : ""}><summary><span class="chm">${TEGN.medalje(S.med[k.id] ? k.mc : "var(--off)", String(k.nr + 1))}</span><span class="cht"><small>Kapittel ${k.nr + 1}</small><h2>${esc(k.t)}</h2><small>${esc(k.u)}</small></span><span class="chn">${d} av ${k.l.length}<i style="--p:${Math.round(d / k.l.length * 100)}%"></i></span></summary><div class="chi">${aapne.has(k.id) ? kapInnhold(k, nx) : ""}</div></details>`; }).join("")}</div>
      <p class="bunn"><a class="pill" href="#voksne">For voksne</a></p>`;
    side.querySelectorAll("details").forEach(d => d.addEventListener("toggle", () => { const k = K.find(x => x.id === d.dataset.k), i = d.querySelector(".chi"); if (d.open) { aapne.add(k.id); if (!i.innerHTML) i.innerHTML = kapInnhold(k, nx); } else { aapne.delete(k.id); i.innerHTML = ""; } }));
  }
  /* Dagens øving: noe man kan godt, noe det er lenge siden sist, og noe nytt */
  function dagensValg(nx) {
    const d = dagNr(), kan = L.filter(l => gjort(l) && !l.prove && ["spill", "takt", "herm", "les", "akkord", "rytme"].includes(l.ov[0].type)); if (kan.length < 3) return null; const iDag = l => S.sist[l.id] === d;
    const alder = l => d - (S.sist[l.id] || d - 200), sanger = kan.filter(l => l.ov[0].type === "spill"), fast = (l, salt) => (l.length ? l[(d * 7 + salt) % l.length] : null);
    const varm = fast(sanger.filter(l => S.p[l.id] >= 2).slice(-14), 1) || fast(sanger, 1), rep = kan.filter(l => l !== varm).sort((a, b) => (iDag(b) - iDag(a)) * 0 + (alder(b) + (3 - S.p[b.id]) * 4) - (alder(a) + (3 - S.p[a.id]) * 4)).find(l => !iDag(l)) || null;
    return { varm, rep, nx, iDag };
  }
  function dagens(nx) {
    const v = dagensValg(nx); if (!v) return ""; const min = Math.floor((idag() + ub) / 60), r = [["Varm opp", v.varm], ["Husker du?", v.rep], ["Noe nytt", v.nx]].filter(x => x[1]);
    return `<section class="kort dagens"><div class="dh"><h2>Dagens øving</h2><span>${min ? min + " min i dag" : "Litt hver dag"}</span></div><div class="dr">${r.map(([t, l]) => `<a href="#l/${l.id}" class="${v.iDag(l) ? "ok" : ""}"><small>${t}</small><b>${esc(l.t)}</b><i>${v.iDag(l) ? "✓" : "›"}</i></a>`).join("")}</div></section>`;
  }

  /* ---------- Leksjonen ---------- */
  function ramme(tittel, over, tilbake, ekstra = "") { side.innerHTML = `<div class="leksjon"><div class="ltopp"><a class="pill til" href="${tilbake}" aria-label="Tilbake"><b aria-hidden="true">←</b><span> Tilbake</span></a><div class="lt"><small>${over}</small><h1>${esc(tittel)}</h1></div><div class="deler" aria-hidden="true"></div>${ekstra}${window.STEMME ? STEMME.knapp() : ""}</div><div class="lbody"></div></div>`; ovd = true; return side.querySelector(".lbody"); }
  const deler = (n, i, kl) => { const d = side.querySelector(".deler"); if (d) d.innerHTML = n > 1 ? Array.from({ length: n }, (_, k) => `<i class="${k < i ? "ok" : k === i ? "naa" : ""}"></i>`).join("") : ""; };
  function ctx(kapNr, ferdig, mer = {}) {
    return { kap: kapNr, get innst() { return S.innst; }, settInnst: (n, v) => endre(d => { d.innst[n] = typeof v === "number" ? String(v) : v; }), modal, ferdig, nyRekord: (n, v) => { const ny = v > (S.rekord[n] || 0); if (ny) endre(d => { d.rekord[n] = v; }); return ny && v > 0; }, lagreMelodi, sanger: kanSanger, deler: () => {}, ...mer };
  }
  function leksjon(id) {
    const l = BOK.id[id]; if (!l) { location.hash = "#kart"; return; }
    let stopp = null, nr = 0, res = [], ov_ = l.ov, slags = ""; const kjent = gjort(l);
    const b = ramme(l.t, `Kapittel ${l.kap.nr + 1}${l.prove ? "" : ` · ${l.nr + 1} av ${l.kap.l.length}`}`, "#kart", l.steg.length ? `<button type="button" class="pill forklar" hidden aria-label="Se forklaringen"><b aria-hidden="true">💡</b><span> Forklaring</span></button>` : ""), fk = side.querySelector(".forklar"); side.firstChild.style.setProperty("--cc", l.kap.c);
    ryddes = () => { if (stopp) stopp(); stopp = null; };
    const bytt = f => { if (stopp) stopp(); stopp = null; b.innerHTML = ""; stopp = f(); };
    if (fk) fk.onclick = () => vis(0);
    function vis(i) { if (fk) fk.hidden = true; deler(l.steg.length, i); bytt(() => forklaring(b, l, i, { kjent, til: k => (k >= l.steg.length ? ovelse() : vis(Math.max(0, k))), ut: ovelse })); }
    function ovelse() {
      if (fk) fk.hidden = false; deler(ov_.length, nr);
      bytt(() => { const boks = document.createElement("div"); b.append(boks); return OVELSE.start(boks, ov_[nr], ctx(l.kap.nr + 1, delFerdig, { kjent, deler: (liste, hva) => { ov_ = liste; nr = 0; res = []; slags = hva || ""; ovelse(); } })); });
    }
    function delFerdig(st, tekst, x) {
      if (x && x.sang) endre(d => { d.sanger[x.sang] = Math.max(d.sanger[x.sang] || 0, st); }); res.push(st);
      if (nr + 1 < ov_.length) { PIANO.fanfare(); modal(`<h2>${tilf(ROS)}</h2>${stor(st)}${tekst ? `<p>${tekst}</p>` : ""}<p>Del ${nr + 1} av ${ov_.length} er ferdig.</p>`, [["Neste del →", "", () => { nr++; ovelse(); }], ["Samme en gang til", "alt", () => { res.pop(); ovelse(); }]]); return; }
      ferdig(l, Math.max(1, Math.round(res.reduce((a, y) => a + y, 0) / res.length)), tekst, () => { nr = 0; res = []; ov_ = l.ov; ovelse(); }, slags);
    }
    if (l.steg.length) vis(0); else ovelse();
  }
  // Ett steg i forklaringen: animasjonen øverst, teksten under. Er stemmen på (/stemme.js), leses teksten først. Ellers starter animasjonen med en gang.
  function forklaring(el, l, i, o) {
    const [tekst, scene, valg] = l.steg[i], siste = i === l.steg.length - 1; el.innerHTML = `<div class="forkl"><div class="scboks"><div></div></div><div class="fsay"><span class="face">${l.kap.nr % 2 ? TEGN.FUGL() : TEGN.BJORN()}</span><p>${tekst}</p>${TALE.kan ? '<button type="button" class="rund les" aria-label="Les høyt">🔊</button>' : ""}</div><div class="fknapper"></div></div>`;
    const boks = el.querySelector(".scboks").firstChild; let stopp = null, dod = false; const spill = lyd => { if (stopp) stopp(); if (dod) return; stopp = SCENER.kjor(boks, [scene, valg], { lyd }); };
    const k = el.querySelector(".fknapper"), knapp = (t, kl, f, navn) => { const b = document.createElement("button"); b.type = "button"; b.className = "big " + kl; b.innerHTML = t; if (navn) b.setAttribute("aria-label", navn); b.onclick = f; k.append(b); return b; };
    if (i) knapp("←", "alt smal", () => o.til(i - 1), "Forrige"); knapp("↻ <span>Vis igjen</span>", "teal igjen", () => { TALE.stopp(); PIANO.start(); spill(true); }, "Vis igjen"); if (o.kjent && !siste) knapp("Rett til øvelsen", "alt", o.ut); knapp(siste ? "Nå spiller vi! →" : "Neste →", "neste", () => { PIANO.start(); o.til(i + 1); });
    const etter = () => { if (!dod) spill(true); }, lb = el.querySelector(".les"); if (lb) lb.onclick = () => { spill(false); TALE.les(tekst, etter); };
    PIANO.start(); if (TALE.selv(tekst, etter)) spill(false); else spill(true);
    return () => { dod = true; if (stopp) stopp(); TALE.stopp(); el.innerHTML = ""; };
  }
  const stor = st => `<div class="wst" aria-label="${st} av 3 stjerner">${[1, 2, 3].map(i => `<b class="${i <= st ? "on" : ""}" style="animation-delay:${(.15 + i * .15).toFixed(2)}s">★</b>`).join("")}</div>`;

  /* ---------- Ferdig: stjerner, klistremerke, medalje og diplom ---------- */
  function ferdig(l, st, tekst, igjen, slags) {
    const for_ = S.p[l.id] || 0, k = l.kap, haddeMed = !!S.med[k.id]; let dipl = null;
    endre(d => { d.p[l.id] = Math.max(d.p[l.id] || 0, st); d.siste = l.id; d.sist[l.id] = dagNr(); if (!d.med[k.id] && k.l.every(x => d.p[x.id] > 0)) { d.med[k.id] = 1; if (k.nr < 4 && !d.md.includes(k.nr)) d.md.push(k.nr); } const x = DIPLOM.find(q => q[0] === k.id); if (x && d.med[k.id] && !d.dipl[k.id] && K.slice(x[1], k.nr + 1).every(y => d.med[y.id])) { d.dipl[k.id] = datoTekst(); if (k.id === "k4") d.dd = d.dipl.k4; dipl = x; } });
    mynter(); PIANO.fanfare(); konfetti(); const m = merke(l), nx = neste(l), nyMed = !haddeMed && S.med[k.id];
    const gaa = h => { if (location.hash === h) rute(); else location.hash = h; }, etter = f => () => { if (nyMed) visMedalje(k, dipl, f); else f(); };
    const topp = slags === "konsert" ? `<div class="wsc"></div><h2>Bravo! Bravo!</h2><p>Publikum reiser seg og klapper!</p>` : `<h2>${l.prove && st < 2 ? "Nesten!" : tilf(ROS)}</h2>`;
    modal(`${topp}${stor(st)}${tekst ? `<p>${tekst}</p>` : ""}${l.prove ? `<p>${st >= 2 ? "<b>Bestått!</b>" : "Øv litt til på kapittelet, og prøv igjen."}</p>` : ""}${!for_ ? `<p class="small">Nytt klistremerke!</p><div class="wsk">${m.svg}</div><p class="wsn">${esc(m.navn)}</p>` : st > for_ ? '<p class="small">Flere stjerner enn sist!</p>' : ""}`,
      [nx && !(l.prove && st < 2) ? [`${nx.kap === k ? "Neste" : "Neste kapittel"} →`, "", etter(() => { aapne.add(nx.kap.id); gaa("#l/" + nx.id); })] : null, [l.prove && st < 2 ? "Prøv igjen" : "En gang til", l.prove && st < 2 ? "" : "alt", etter(igjen)], ["Til boka", "alt", etter(() => gaa("#kart"))]].filter(Boolean));
    const ws = ovc.querySelector(".wsc"); if (ws) SCENER.kjor(ws, ["konsert", {}], { lyd: false });
  }
  function visMedalje(k, dipl, videre) {
    PIANO.fanfare(); konfetti(); const p = S.prem[k.id];
    setTimeout(() => modal(`<div class="wmd">${TEGN.medalje(k.mc, String(k.nr + 1))}</div><h2>${esc(k.m)}!</h2><p>Kapittel ${k.nr + 1}, «${esc(k.t)}», er ferdig.</p>${p ? `<div class="prize"><b>Premie:</b> ${esc(p)}</div><p class="small">Vis dette til en voksen!</p>` : ""}${dipl ? "<p><b>Du har fått diplom!</b> Det ligger i albumet.</p>" : ""}`, [["Hurra!", "", dipl ? () => { location.hash = "#album"; } : videre]]), 0);
  }

  /* ---------- Sangboka ---------- */
  function kanSanger() {
    const id = new Set(Object.keys(S.sanger).filter(i => S.sanger[i] && SANGER[i])); L.forEach(l => { if (gjort(l)) l.ov.forEach(o => { if (o.s && SANGER[o.s]) id.add(o.s); }); });
    if (id.size < 3) SANGER_LISTE.filter(s => s.niva <= 3 && s.h).forEach(s => id.add(s.id)); const best = {}; [...id].forEach(i => { const s = SANGER[i], g = best[s.grunn]; if (!g || s.niva > g.niva) best[s.grunn] = s; }); return Object.values(best).sort((a, b) => a.t.localeCompare(b.t, "nb"));
  }
  // Favoritter (eieren 29. desember 2026): én per sang, uansett hvordan den spilles
  const erFav = g => (S.fav[g] || 0) % 2 === 1, antFav = () => new Set(SANGER_LISTE.filter(s => erFav(s.grunn)).map(s => s.grunn)).size;
  const TERNING = '<svg viewBox="0 0 24 24" aria-hidden="true" class="strek"><rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M8.500 8.500h.01M15.500 8.500h.01M12 12h.01M8.500 15.500h.01M15.500 15.500h.01" stroke-width="3.200"/></svg>';
  const HJERTE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5S3.2 15.2 3.2 8.9A4.7 4.7 0 0 1 12 6.6a4.7 4.7 0 0 1 8.8 2.3c0 6.3-8.8 11.6-8.8 11.6z"/></svg>';
  const favKnapp = (g, t, kl, ord = "") => `<button type="button" class="${kl}" data-fav="${g}" aria-pressed="${erFav(g)}" aria-label="Favoritt: ${esc(t)}">${HJERTE}${ord}</button>`;
  const favTrykk = b => { const g = b.dataset.fav; endre(d => { d.fav[g] = (d.fav[g] || 0) + 1; }); b.setAttribute("aria-pressed", erFav(g)); };
  // «Spilt sist»: den siste utgaven av hver sang, nyeste først
  const merkSpilt = id => endre(d => { d.spilt[id] = Date.now(); Object.entries(d.spilt).sort((a, b) => b[1] - a[1]).slice(30).forEach(([k]) => { delete d.spilt[k]; }); });
  const sangFerdig = (id, st) => { const f = S.sanger[id] || 0; endre(d => { d.sanger[id] = Math.max(f, st); }); merkSpilt(id); };
  const spiltSist = n => { const sett = new Set(); return Object.entries(S.spilt).filter(([i, t]) => SANGER[i] && t > 0).sort((a, b) => b[1] - a[1]).map(([i]) => SANGER[i]).filter(s => !sett.has(s.grunn) && sett.add(s.grunn)).slice(0, n); };
  // Hvor vanskelige sanger barnet spiller: kapitlet i boka, eller sangene som er spilt med to stjerner eller mer (den nest vanskeligste, så ett blaff ikke teller)
  const sangnivaa = () => { const l = Object.keys(S.sanger).filter(i => S.sanger[i] > 1 && SANGER[i]).map(i => SANGER[i].niva).sort((a, b) => b - a); return Math.min(10, Math.max(1, nivaa(), l[1] || 0)); };
  // Måtene en sang kan spilles på (eieren 29. desember 2026). Hver sang har så mange av dem som den har akkorder til, se lag/utgaver.js
  const MAATER = [["melodi", "Melodi (høyre hånd)", "Melodi"], ["venstre", "Venstre hånd", "Venstre hånd"], ["bass", "Med bass", "Med bass"], ["akkord", "Med akkorder", "Med akkorder"], ["full", "To hender", "To hender"]];
  const maate = s => (!s.h ? "venstre" : !s.v ? "melodi" : s.versjon === "melodi" ? "full" : s.versjon), mnr = s => MAATER.findIndex(m => m[0] === maate(s)), versjon = s => (MAATER[mnr(s)] || MAATER[4])[2];
  const tittel = v => v.reduce((k, s) => (s.t.length < k.length ? s.t : k), v[0].t).replace(/ \((?:begynnelsen|begge hender)\)$/, "");
  const knappe = (s, v) => (v.some(x => x !== s && x.t !== s.t && maate(x) === maate(s)) && s.t !== tittel(v) ? s.t.replace(tittel(v), "").replace(/^[ ,(]+|\)$/g, "").replace(/^./, c => c.toUpperCase()) || versjon(s) : versjon(s));
  const NNAVN = ["", "Helt i starten", "Fem toner", "Flere toner", "Litt lenger", "Større hopp", "Litt raskere", "Nå svinger det", "For viderekomne", "Vanskelig", "Mester"], GRAD = ["", "Lett", "Middels", "Vanskelig"], grad = s => (s.niva <= 3 ? 1 : s.niva <= 7 ? 2 : 3);
  // Valgene i Sangboka: måte å spille på (m), grad 1–3 (g), slag (s), og bare sanger som ikke er i leksjonene (nye)
  const SLAG = [["", "Alle"], ["barn", "Barnesanger"], ["norsk", "Norske viser"], ["jul", "Jul"], ["verden", "Fra hele verden"], ["dans", "Dans og jazz"], ["klassisk", "Klassisk"]], vv = { sok: "", m: "", g: "", s: "", nye: false, fav: false, vis: false, ap: {}, y: 0 };
  // Valgene i Sangboka, nivåene som er åpne (ap) og hvor langt ned man var (y), huskes til fanen lukkes, så man kommer tilbake til det samme fra en sang
  try { Object.assign(vv, JSON.parse(sessionStorage.getItem("pianobok-sangbok") || "{}")); } catch (e) {}
  const huskVv = () => { try { sessionStorage.setItem("pianobok-sangbok", JSON.stringify(vv)); } catch (e) {} };
  function sanger() {
    const maks = nivaa(), g = {}; SANGER_LISTE.forEach(s => { (g[s.grunn] = g[s.grunn] || []).push(s); }); const l = Object.values(g).map(v => v.sort((a, b) => a.niva - b.niva)), nye = new Set(l.filter(v => v.every(s => s.bok)).map(v => v[0].grunn));
    const rad = (n, navn, valg, nu) => `<div class="fr"><span id="f-${n}">${navn}</span><div class="seg" role="group" aria-labelledby="f-${n}" data-n="${n}">${valg.map(([v, t]) => `<button type="button" data-v="${v}" aria-pressed="${String(v) === String(nu)}">${t}</button>`).join("")}</div></div>`;
    side.innerHTML = `<h1 class="sidet">Sangboka</h1><p class="lead">${l.length} sanger, og nesten alle kan spilles på fem måter</p><div class="sokrad"><div class="sokb"><input type="search" id="sok" placeholder="Finn en sang" aria-label="Finn en sang" value="${esc(vv.sok)}" enterkeyhint="search" autocomplete="off"><button type="button" id="sokx" aria-label="Tøm søket"${vv.sok ? "" : " hidden"}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg><span>Tøm</span></button></div><div class="sokkn"><button type="button" class="pill favv" id="bFav" aria-pressed="${vv.fav}">${HJERTE}<span>Favoritter</span><b id="nFav"></b></button><button type="button" class="pill" id="bOver">${TERNING}<span>Overrask<i> meg</i></span></button><button type="button" class="pill" id="bFilter" aria-expanded="${!!vv.vis}" aria-controls="sfilter">${OVELSE.IKON.valg}<span>Filtre</span><b id="nFilter"></b></button></div></div><div id="ssist"></div>
      <section class="kort sfilter${vv.vis ? "" : " lukket"}" id="sfilter">${rad("m", "Hvordan", [["", "Alle"], ...MAATER], vv.m)}${rad("g", "Hvor vanskelig", [["", "Alle"], [1, "Lett"], [2, "Middels"], [3, "Vanskelig"]], vv.g)}${rad("s", "Hva slags sang", SLAG, vv.s)}
        <label class="tog"><input type="checkbox" id="bNye"${vv.nye ? " checked" : ""}> Bare sanger som ikke er i leksjonene</label>
        ${rad("vis", "Notene vises som", [["linje", "Én linje som ruller"], ["ark", "Vanlig noteark"]], S.innst.notevis === "ark" ? "ark" : "linje")}<label class="tog" id="tNavn"${S.innst.notevis === "ark" ? "" : " hidden"}><input type="checkbox" id="bNavn"${S.innst.arkNavn === true ? " checked" : ""}> Notenavn (C, D, E …) under notene</label></section><p class="antall" id="santall" role="status"></p><div id="sliste"></div>`;
    // Det barnet spilte sist, øverst så lenge ingen valg er gjort
    const visSist = filter => { const l = filter ? [] : spiltSist(5); $("ssist").innerHTML = l.length ? `<section class="ssist" aria-label="Spilt sist"><h2>Spilt sist</h2><div>${l.map(s => `<a href="#sang/${s.id}"><b>${esc(tittel(g[s.grunn]))}</b><small>${esc(knappe(s, g[s.grunn]))}</small>${S.sanger[s.id] ? stj(S.sanger[s.id]) : ""}</a>`).join("")}</div></section>` : ""; };
    const visAnt = () => { const n = antFav(); $("nFav").textContent = n || ""; };
    const kort = v => `<div class="sang"><div class="sangt"><b>${esc(tittel(g[v[0].grunn]))}</b>${favKnapp(v[0].grunn, tittel(g[v[0].grunn]), "hj")}</div><small>${esc(v[0].o)}</small><div class="sv">${v.slice().sort((a, b) => mnr(a) - mnr(b) || a.niva - b.niva).map(s => `<a href="#sang/${s.id}" data-s="${s.id}"><span>${esc(knappe(s, g[s.grunn]))}</span>${S.sanger[s.id] ? stj(S.sanger[s.id]) : `<small>nivå ${s.niva}</small>`}</a>`).join("")}</div></div>`;
    const passerer = () => { const q = vv.sok.trim().toLowerCase(); return s => (!vv.m || maate(s) === vv.m) && (!vv.g || grad(s) === +vv.g) && (!vv.s || (s.slag || "barn") === vv.s) && (!vv.nye || nye.has(s.grunn)) && (!vv.fav || erFav(s.grunn)) && (!q || (s.t + " " + s.o).toLowerCase().includes(q)); };
    function tegn() {
      const q = vv.sok.trim(), passer = passerer();
      const tr = l.map(v => v.filter(passer)).filter(v => v.length).sort((a, b) => a[0].niva - b[0].niva || a[0].t.localeCompare(b[0].t, "nb")), filter = !!(q || vv.m || vv.g || vv.s || vv.nye || vv.fav), apent = Math.max(1, Math.min(maks, 10)); let forr = 0;
      $("santall").innerHTML = filter ? `<span>${tr.length} ${tr.length === 1 ? "sang" : "sanger"} passer</span><button type="button" id="visalle">Vis alle sangene</button>${vv.fav && antFav() ? '<a class="pill kfra" href="#konsert">Lag konsert</a>' : ""}` : ""; $("sokx").hidden = !vv.sok; visAnt(); visSist(filter); const av = [vv.m, vv.g, vv.s, vv.nye].filter(Boolean).length; $("nFilter").textContent = av || ""; $("bFilter").classList.toggle("paa", !!av); huskVv();
      $("sliste").innerHTML = tr.length && vv.fav ? `<div class="sangl favl">${tr.map(kort).join("")}</div>` : tr.length ? Array.from({ length: 10 }, (_, i) => i + 1).map(n => { const her = tr.filter(v => v[0].niva === n); if (!her.length) return ""; const gr = grad(her[0][0]), topp = gr !== forr ? `<h2 class="gradt">${GRAD[gr]}</h2>` : ""; forr = gr; return `${topp}<details class="ch"${(vv.ap[n] === undefined ? filter || n === apent || (n < apent && n > apent - 2) : vv.ap[n]) ? " open" : ""} data-n="${n}" style="--cc:${K[(n * 2 - 1) % 20].c}"><summary><span class="cht"><small>Nivå ${n}</small><h2>${NNAVN[n]}</h2></span><span class="chn">${her.length} ${her.length === 1 ? "sang" : "sanger"}</span></summary><div class="sangl">${her.map(kort).join("")}</div></details>`; }).join("") : vv.fav && !antFav() ? `<p class="tom">Ingen favoritter ennå. Trykk på hjertet på en sang, så ligger den her neste gang.</p>` : `<p class="tom">Fant ingen ${vv.fav ? "favoritter" : "sanger"}${q ? ` med «${esc(vv.sok)}»` : ""}. Prøv et annet valg.</p>`;
    }
    const nytt = () => { vv.ap = {}; tegn(); }; // nye valg: nivåene åpnes og lukkes på nytt
    tegn(); $("sok").oninput = e => { vv.sok = e.target.value; nytt(); }; $("bNye").onchange = e => { vv.nye = e.target.checked; nytt(); };
    $("sokx").onclick = () => { vv.sok = $("sok").value = ""; nytt(); $("sok").focus(); };
    $("santall").onclick = e => { if (!e.target.closest("#visalle")) return; Object.assign(vv, { sok: "", m: "", g: "", s: "", nye: false, fav: false, ap: {} }); sanger(); };
    $("bFilter").onclick = () => { vv.vis = !vv.vis; $("bFilter").setAttribute("aria-expanded", vv.vis); $("sfilter").classList.toggle("lukket", !vv.vis); huskVv(); };
    // «Overrask meg»: en tilfeldig sang som passer med valgene. Uten valg av vanskelighet, favoritter eller søk: omtrent på nivået barnet er på.
    let forrige = ""; const overrask = () => {
      const n = sangnivaa(), nylig = new Set(spiltSist(5).map(s => s.grunn).concat(forrige)); let l = SANGER_LISTE.filter(passerer()); if (!vv.g && !vv.fav && !vv.sok.trim()) for (const d of [1, 2, 4, 9]) { const m = l.filter(s => s.niva >= n - d && s.niva <= n + Math.min(d, 2)); if (new Set(m.map(s => s.grunn)).size > 5 || d === 9) { l = m.length ? m : l; break; } }
      if (l.some(s => !nylig.has(s.grunn))) l = l.filter(s => !nylig.has(s.grunn)); if (!l.length) { beskjed("Ingen sanger passer med valgene."); return; }
      const gr = [...new Set(l.map(s => s.grunn))], v = gr[Math.floor(Math.random() * gr.length)], u = l.filter(s => s.grunn === v), s = u[Math.floor(Math.random() * u.length)]; forrige = v;
      modal(`<div class="overr">${TEGN.FUGL()}</div><p>Hva med denne?</p><h2>${esc(tittel(g[v]))}</h2><p>${esc(knappe(s, g[v]))} · nivå ${s.niva}</p>`, [["Spill den!", "", () => { location.hash = "#sang/" + s.id; }], ["En annen", "alt", () => { setTimeout(overrask, 0); }], ["Avbryt", "alt", () => {}]]);
    };
    $("bOver").onclick = overrask;
    $("bFav").onclick = () => { vv.fav = !vv.fav; $("bFav").setAttribute("aria-pressed", vv.fav); nytt(); if (vv.fav && $("sliste").getBoundingClientRect().top > innerHeight * .75) $("santall").scrollIntoView({ behavior: rolig() ? "auto" : "smooth" }); };
    $("sliste").addEventListener("click", e => { const h = e.target.closest("[data-fav]"); if (h) { favTrykk(h); visAnt(); return; } const d = e.target.closest("summary") && e.target.closest("details"); if (d) { vv.ap[d.dataset.n] = !d.open; huskVv(); } }); $("bNavn").onchange = e => endre(d => { d.innst.arkNavn = e.target.checked; });
    side.querySelector(".sfilter").onclick = e => { const b = e.target.closest(".seg button"); if (!b) return; const n = b.parentNode.dataset.n; b.parentNode.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b)); if (n === "vis") { endre(d => { d.innst.notevis = b.dataset.v; }); $("tNavn").hidden = b.dataset.v !== "ark"; } else { vv[n] = b.dataset.v; nytt(); } };
  }
  function enSang(id) {
    const s = SANGER[id]; if (!s) { location.hash = "#sanger"; return; }
    const b = ramme(s.t, `${versjon(s)} · ${GRAD[grad(s)]}, nivå ${s.niva}`, "#sanger", favKnapp(s.grunn, s.t, "pill favv", "<span>Favoritt</span>")); let stopp; side.querySelector("[data-fav]").onclick = e => favTrykk(e.currentTarget); ryddes = () => stopp && stopp();
    const start = () => { if (stopp) stopp(); b.innerHTML = "<div></div>"; stopp = OVELSE.start(b.firstChild, { type: "spill", s: id, si: esc(s.o) + (/[.!?]$/.test(s.o) ? "" : ".") }, ctx(barnetsKap(), (st, t) => { sangFerdig(id, st); PIANO.fanfare(); konfetti(); modal(`<h2>${tilf(ROS)}</h2>${stor(st)}${t ? `<p>${t}</p>` : ""}<p>«${esc(s.t)}» er spilt!</p>`, [["Flere sanger", "", () => { location.hash = "#sanger"; }], ["En gang til", "alt", start]]); }, { sang: true, igang: () => merkSpilt(id), skrivUt: () => { location.hash = "#skriv/" + id; } })); };
    start();
  }

  // Alle måtene en sang kan spilles på: [[id, navn]], i samme rekkefølge som på kortet
  const utgaver = s => { const v = SANGER_LISTE.filter(x => x.grunn === s.grunn); return v.sort((a, b) => mnr(a) - mnr(b) || a.niva - b.niva).map(x => [x.id, knappe(x, v)]); };
  function skrivUt(id) { if (!SANGER[id]) { location.hash = "#sanger"; return; } UTSKRIFT.vis(side, api, { sanger: [id], tilbake: "#sang/" + id }); }

  /* ---------- Egne melodier ---------- */
  function lagreMelodi({ navn, n }) { if (Object.values(S.egne).filter(m => !m.slettet).length >= 40) { beskjed("Melodiboka er full. Slett en gammel melodi først."); return false; } endre(d => { d.egne["m" + Date.now().toString(36)] = { navn: String(navn).slice(0, 40), n: n.slice(0, 200), dato: iso() }; }); return true; }

  /* ---------- Albumet ---------- */
  function album() {
    const n = antGjort();
    side.innerHTML = `<h1 class="sidet">Albumet</h1><p class="lead">${Object.keys(S.med).filter(k => S.med[k]).length} av 20 medaljer og ${n} av ${L.length} klistremerker</p>
      ${DIPLOM.filter(d => S.dipl[d[0]]).map(d => `<div class="dip"><div class="art">${TEGN.BJORN()}${TEGN.FUGL()}</div><h2>Diplom</h2><p>${esc(S.name || "Pianisten")} ${d[2]}!</p><small>${esc(S.dipl[d[0]])}</small></div>`).join("")}
      <h2 class="mt">Medaljer</h2><div class="meds">${K.map(k => `<div class="md${S.med[k.id] ? "" : " no"}">${TEGN.medalje(S.med[k.id] ? k.mc : "var(--off)", String(k.nr + 1))}<span>${esc(k.m).replace(/medalje/, "&shy;medalje").replace("-&shy;", "-")}</span></div>`).join("")}</div>
      <h2 class="mt">Klistremerker</h2>${K.map((k, i) => `<details class="ch" data-k="${k.id}" style="--cc:${k.c}"${k.l.some(gjort) && !K.slice(i + 1).some(q => q.l.some(gjort)) || (!n && !i) ? " open" : ""}><summary><span class="cht"><small>Kapittel ${i + 1}</small><h2>${esc(k.t)}</h2></span><span class="chn">${k.l.filter(gjort).length} av ${k.l.length}</span></summary><div class="grid"></div></details>`).join("")}`;
    const fyll = d => { const g = d.querySelector(".grid"); if (!d.open) { g.innerHTML = ""; return; } if (g.innerHTML) return; const k = K.find(x => x.id === d.dataset.k); g.innerHTML = k.l.map(l => { const m = merke(l), har = gjort(l); return `<div class="st${har ? "" : " no"}">${har ? m.svg : '<span class="q">?</span>'}<span>${har ? esc(m.navn) : esc(l.t)}</span></div>`; }).join(""); };
    side.querySelectorAll("details").forEach(d => { fyll(d); d.addEventListener("toggle", () => fyll(d)); });
  }

  /* ---------- For voksne ---------- */
  let voksenTil = 0;
  function voksne() {
    if (Date.now() > voksenTil) {
      side.innerHTML = '<h1 class="sidet">For voksne</h1>'; const a = 4 + Math.floor(Math.random() * 6), b = 3 + Math.floor(Math.random() * 7);
      modal(`<h2>For voksne</h2><p>Hva er ${a} + ${b}?</p><input id="gate" type="number" inputmode="numeric" aria-label="Svar">`, [["OK", "", m => { const g = m.querySelector("#gate"); if (+g.value !== a + b) { g.value = ""; g.classList.remove("bad"); void g.offsetWidth; g.classList.add("bad"); return false; } voksenTil = Date.now() + 3e5; setTimeout(voksne, 0); }], ["Avbryt", "alt", () => { location.hash = "#kart"; }]]); return;
    }
    const dager = Array.from({ length: 14 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - 13 + i); return [iso(d), Math.round(Object.values(obj(S.tid[iso(d)])).reduce((a, x) => a + (+x || 0), 0) / 60), d.toLocaleDateString("nb-NO", { weekday: "short" }).slice(0, 2)]; }), topp = Math.max(10, ...dager.map(d => d[1])), uke = dager.slice(7).reduce((a, d) => a + d[1], 0);
    const bry = (k, t, std) => `<label class="tog"><input type="checkbox" data-in="${k}"${(typeof S.innst[k] === "boolean" ? S.innst[k] : std) ? " checked" : ""}> ${t}</label>`;
    side.innerHTML = `<h1 class="sidet">For voksne</h1>
      <section class="kort"><h2>Barnet</h2><label class="fld"><span>Navn (vises i boka og på diplomet)</span><input id="pName" autocomplete="off" maxlength="40" value="${esc(S.name)}"></label></section>
      <section class="kort"><h2>Stemmen som leser høyt</h2><p>${STEMME.velgknapp()}</p></section>
      <section class="kort"><h2>Øvelogg</h2><p>${uke ? `${uke} minutter de siste sju dagene.` : "Ingen øving registrert den siste uken."} ${antGjort()} av ${L.length} leksjoner er gjort.</p><div class="logg" role="img" aria-label="Minutter øvd per dag de siste 14 dagene: ${dager.map(d => d[1]).join(", ")}">${dager.map(([, m, u]) => `<div><b>${m || ""}</b><i style="height:${Math.round(m / topp * 70) + 2}px"></i><small>${u}</small></div>`).join("")}</div></section>
      <section class="kort"><h2>Premier</h2><p>Skriv en premie for hvert kapittel. Den vises sammen med medaljen når kapittelet er ferdig.</p><div class="prem">${K.map((k, i) => `<label class="fld"><span>${i + 1}. ${esc(k.t)}${S.med[k.id] ? " ✓" : ""}</span><input data-pr="${k.id}" autocomplete="off" maxlength="120" value="${esc(S.prem[k.id] || "")}" placeholder="F.eks. ${esc(k.pr)}"></label>`).join("")}</div></section>
      <section class="kort"><h2>Slik vises notene</h2><p>Notene er med i alle sangene. Fra kapittel 8 er fargeraden av, og fra kapittel 9 er notene svarte. Her kan du bestemme selv.</p>${bry("tast", "Bokstaver på tangentene", true)}<div class="vr"><span>Fargerad, farger og bokstaver i notene</span><div class="seg" id="visn">${[["", "Følg boka"], ["1", "Alltid"], ["0", "Aldri"]].map(([v, t]) => `<button type="button" data-v="${v}" aria-pressed="${v === (S.innst.farger === undefined && S.innst.rad === undefined && S.innst.bokstaver === undefined ? "" : S.innst.farger && S.innst.rad && S.innst.bokstaver ? "1" : S.innst.farger === false && S.innst.rad === false && S.innst.bokstaver === false ? "0" : "x")}">${t}</button>`).join("")}</div></div></section>
      <section class="kort"><h2>Fremgang</h2><p class="small">Alle leksjoner, prøver og sanger er åpne og kan tas når som helst. Kan barnet noe fra før, kan dere begynne med prøven i kapittelet.</p><button type="button" class="pill" id="pReset">Nullstill all fremgang</button><p class="small">Navn, premier og stjerner lagres i nettleseren. Er en voksen logget inn med ønskeliste-brukeren, følger de med til de andre enhetene. Mynter som er tjent, beholdes.</p></section>
      <section class="kort"><h2>Mikrofonen</h2><ul class="tips"><li>Trykk «Lytt til pianoet» i en leksjon, så hører siden på et ekte piano og går videre når riktig tone er spilt. Etterpå lytter den av seg selv i alle øvelsene, til dere trykker «Stopp». Hold enheten nær pianoet.</li><li>Snakk skal ikke telle, men noen som synger akkurat den riktige tonen, kan av og til lure den.</li><li>Spør iPaden om lov hver gang siden åpnes? Trykk på knappen til venstre i adressefeltet i Safari, velg innstillingene for nettstedet, og sett Mikrofon til «Tillat».</li><li>Én tone om gangen går bra. To toner samtidig går som regel bra. Hele akkorder kan den bare høre omtrent, og den kan ta feil.</li><li>Den hører hvilken tone det er (C, D, E …), men ikke om den er høy eller lav på pianoet. Den hører heller ikke hvilken finger som ble brukt.</li><li>I taktøvelser må pianoet være nær. Rytme, styrke, pedal og korte og lange toner sjekkes best på skjermen.</li><li>Lyden lagres eller sendes aldri noe sted.</li><li>Dere kan alltid trykke «Jeg spilte det på ekte piano» og ta stjernene.</li></ul></section>
      <section class="kort"><h2>Råd</h2><ul class="tips"><li>5–10 minutter om dagen er nok. Stopp mens det ennå er gøy.</li><li>Sett fargede klistremerker på de ekte tangentene, så kjenner barnet igjen fargene fra boka:<div class="cols">${["C", "D", "E", "F", "G", "A", "B"].map(x => `<span style="--c:${MUSIKK.COL[x]}">${MUSIKK.vis(x + "4")} ${MUSIKK.CNAVN[x]}</span>`).join("")}</div></li><li>Fingrene har nummer: tommelen er 1 og lillefingeren er 5, på begge hender.</li><li>Hånda skal være rund, som om den holder en liten ball.</li><li>Trykk «Hør» først, og syng gjerne med.</li><li>Kan ikke barnet lese ennå? Slå på stemmen med knappen øverst, så leses forklaringene og oppgavene høyt. Er den av, leses bare det dere trykker 🔊 på.</li><li>Tre stjerner betyr nesten ingen bom. Bom er helt greit, og det går alltid an å prøve igjen.</li><li>Er en sang vanskelig, åpne «Valg»: Ta én hånd om gangen, sakte, eller bare noen takter.</li><li>La øvingen starte med noe barnet kan. «Dagens øving» på forsiden foreslår noe.</li><li>Boka sier B, slik det ofte står på klistremerkene til pianoet. I mange norske notebøker heter den samme tonen H, og da er B den svarte tangenten til venstre for den. Den kaller boka bess (B♭).</li></ul></section>
      <p class="bunn"><a href="/">Til forsiden av skuff.no</a></p>`;
    $("pName").oninput = e => endre(d => { d.name = e.target.value; });
    side.querySelector(".prem").oninput = e => { const k = e.target.dataset.pr; if (k) endre(d => { d.prem[k] = e.target.value; const i = K.findIndex(x => x.id === k); if (i < 4) d.rw[i] = e.target.value; }); };
    side.querySelectorAll("[data-in]").forEach(x => { x.onchange = () => endre(d => { d.innst[x.dataset.in] = x.checked; }); });
    $("visn").onclick = e => { const b = e.target.closest("button"); if (!b) return; endre(d => { for (const k of ["farger", "rad", "bokstaver"]) { if (b.dataset.v === "") delete d.innst[k]; else d.innst[k] = b.dataset.v === "1"; } }); $("visn").querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b)); };
    $("pReset").onclick = () => modal("<h2>Nullstille?</h2><p>Alle stjerner, medaljer, klistremerker og rekorder slettes, på alle enhetene. Navn, premier, favoritter, melodier og øvelogg beholdes.</p>", [["Avbryt", "alt", () => {}], ["Slett fremgangen", "", () => { endre(d => { const n = Date.now(); Object.assign(d, { p: {}, md: [], med: {}, dipl: {}, dd: "", sanger: {}, spilt: {}, sist: {}, siste: "", rekord: {}, fra1: 0, nullstilt: n, nv: n }); }); aapne.clear(); forsteKart = true; beskjed("Fremgangen er nullstilt."); voksne(); }]]);
  }

  /* ---------- Ruter ---------- */
  function rute() {
    if (rute.sist && rute.sist[0] === "sanger" && !/^#sanger\b/.test(location.hash)) { vv.y = scrollY; huskVv(); } // før toppen skjules og siden blir kortere
    rydd(); if (!ov.hidden) lukk(); const [del, id] = decodeURIComponent(location.hash.slice(1)).split("/"), full = ["l", "sang", "v"].includes(del) || del === "konsert" && id === "spill"; document.body.classList.toggle("i-leksjon", full);
    document.querySelectorAll("#meny a").forEach(a => { const p = a.getAttribute("href").slice(1) === (del || "kart"); if (p) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
    const kom = rute.sist; rute.sist = [del, id]; side.className = full ? "full" : "";
    if (del === "l") leksjon(id); else if (del === "sanger") sanger(); else if (del === "sang") enSang(id); else if (del === "skriv") skrivUt(id); else if (del === "konsert") { const x = (KONSERT[id] || KONSERT.lag)(side, api); if (typeof x === "function") ryddes = x; } else if (del === "verktoy") VERKTOY.meny(side, api); else if (del === "v") { const x = VERKTOY.vis(id, api, ramme); if (x) ryddes = x; } else if (del === "album") album(); else if (del === "voksne") voksne(); else kart();
    if (del !== "skriv" && !(del === "konsert" && ["program", "noter"].includes(id))) document.title = del === "l" && BOK.id[id] ? BOK.id[id].t + " – Pianoboka" : "Pianoboka";
    scrollTo(0, del === "sanger" && (!kom || kom[0] === "sang") ? vv.y : 0); if ((!del || del === "kart") && kom && kom[0] === "l" && BOK.id[kom[1]]) { const t = side.querySelector(`[data-id="${CSS.escape(kom[1])}"]`); if (t) t.scrollIntoView({ block: "center" }); }
  }
  // Skjermen skal ikke slukke midt i en konsert
  let vk = null; const sov = () => { if (vk) { const v = vk; vk = null; v.release().catch(() => {}); } }, vaaken = async () => { try { if (!vk && navigator.wakeLock) { vk = await navigator.wakeLock.request("screen"); vk.addEventListener("release", () => { vk = null; }); } } catch (e) {} };
  const api = { utgaver, tittel: g => tittel(SANGER_LISTE.filter(x => x.grunn === g)), sanger: () => [...new Set(SANGER_LISTE.map(x => x.grunn))].sort((a, b) => api.tittel(a).localeCompare(api.tittel(b), "nb")), erFav, spiltSist, merkSpilt, sangFerdig, vaaken, sov, maate: s => knappe(s, SANGER_LISTE.filter(x => x.grunn === s.grunn)), get S() { return S; }, endre, modal, beskjed, konfetti, ctx, ramme, stor, esc, rute, barnetsKap, iso };
  addEventListener("hashchange", rute);
  // Første trykk på siden vekker lyden (iPad krever det)
  ["pointerdown", "pointerup", "touchend", "click"].forEach(h => addEventListener(h, h === "pointerdown" ? () => PIANO.start() : () => PIANO.vekk(), { capture: true, passive: true }));
  // Ingen zoom på nettbrett og mobil. Safari hopper over «user-scalable=no», så klypingen må stoppes her.
  ["gesturestart", "gesturechange", "gestureend"].forEach(h => document.addEventListener(h, e => e.preventDefault(), { passive: false }));
  document.addEventListener("touchmove", e => { if (e.touches.length > 1 && e.cancelable) e.preventDefault(); }, { passive: false });
  // Lang trykking på tangentene skal ikke gi tekstmarkering, forstørrelsesglass eller meny
  document.addEventListener("touchstart", e => { if (e.target.closest && e.target.closest(".kb,.tromme") && e.cancelable) e.preventDefault(); }, { passive: false });
  ["contextmenu", "selectstart"].forEach(h => document.addEventListener(h, e => { if (!(e.target.closest && e.target.closest("input,textarea"))) e.preventDefault(); }));
  skriv(); rute(); mynter();
  // Nye tall fra en annen enhet: tegn forsiden på nytt, men avbryt aldri en leksjon.
  window.SYNK_NYTT = n => { if (!n.includes(NOKKEL)) return; S = les(); skriv(); const d = location.hash.slice(1).split("/")[0]; if (["", "kart", "album", "sanger"].includes(d) && ov.hidden) { const y = scrollY; rute(); scrollTo(0, y); } };
  return Object.assign(api, { _: { neste, gjort, les, L, K, GAMLE, barnetsKap, nivaa } });
})();
