/* ============================================================
   Pianoboka: de andre øvelsene (finne, lese, høre, bygge, lage)

     finn      tangenter som lyser og skal finnes            navn    «Finn F!», uten lys
     utforsk   trykk på mange ulike tangenter                finger  trykk på riktig finger på en tegnet hånd
     quiz      spørsmål med bilder                           hor     hør og velg (HOR er lydgåtene)
     herm      hermegås: hør og spill etter                  les     én note på kortet, finn tangenten
     par       vend kortene og finn parene                   regn    noter som daler ned, trykk før de lander
     akkord    bygg akkorden                                 skala   bygg skalaen tone for tone
     anslag    kort, lang, bundet                            styrke  svakt og sterkt
     pedal     pedalen ned og opp                            lag     lag, ta opp og lagre din egen melodi
   ============================================================ */
(() => {
  const { TYPER, boble, karakter, kls, tilf, bland, esc, rolig, ROS, avspill, taktmotor, omrFor, visning } = OVELSE;
  const { midi, vis: visN, medFarge, og, svart, farge, si, tolk, navn, COL } = MUSIKK;
  const INK = TEGN.INK, KYLLING = () => TEGN.dyr("chick", "#ffd23f"), UGLE = () => TEGN.dyr("owl", "#9b7653");
  const HVOR = { C: "rett til venstre for de svarte tvillingene", D: "midt mellom de svarte tvillingene", E: "rett til høyre for de svarte tvillingene", F: "rett til venstre for de svarte trillingene", G: "mellom de to første trillingene", A: "mellom de to siste trillingene", B: "rett til høyre for de svarte trillingene" };
  const bokst = m => navn(m).replace(/\d/, "");
  const m_ = l => [].concat(typeof l === "string" ? l.split(" ") : l).map(x => midi(x));

  // Et lite utsnitt av pianoet: tvillinggruppa (C, D, E) eller trillinggruppa (F, G, A, B), med tonen i farge.
  function utsnitt(m) {
    const k = kls(m), tri = k >= 5, hv = tri ? [5, 7, 9, 11] : [0, 2, 4], sv = tri ? [6, 8, 10] : [1, 3], w = 17.3, B = 4 + hv.length * w;
    return `<svg viewBox="0 0 ${B} 44" aria-hidden="true">${hv.map((x, i) => `<rect x="${2 + i * w}" y="2" width="${w}" height="40" rx="3" fill="${x === k ? COL[bokst(x + 60)] : "#fff"}" stroke="${INK}" stroke-width="2"/>`).join("")}${sv.map((x, i) => `<rect x="${2 + (i + 1) * w - 5.5}" y="2" width="11" height="24" rx="2" fill="${x === k ? "#ffd23f" : INK}" stroke="${INK}" stroke-width="2"/>`).join("")}</svg>`;
  }
  const prikker = (U, n, i, feil) => { let p = U.felt.querySelector(".prikker"); if (!p) { p = document.createElement("div"); p.className = "prikker"; U.felt.prepend(p); } p.innerHTML = Array.from({ length: n }, (_, k) => `<i class="${k < i ? "ok" : k === i ? "naa" : ""}"></i>`).join(""); };

  /* ---------- Finn tangentene som lyser ---------- */
  TYPER.finn = (U, ov, c) => {
    const omr = ov.omr || ["C3", "B4"], lo = midi(omr[0]), hi = midi(omr[1]);
    const mal = ov.kl ? Array.from({ length: hi - lo + 1 }, (_, i) => lo + i).filter(m => m_(ov.kl.split(" ").map(x => (/\d/.test(x) ? x : x + "4"))).map(kls).includes(kls(m))) : m_(ov.toner), funnet = new Set(); let demo = 0;
    const x = ov.kl && !ov.kl.includes("#") ? ov.kl : null, nv = x ? visN(x + "4") : "";
    const hva = ov.hva || (() => `${nv}-ene som lyser. ${nv} er ${MUSIKK.CNAVN[x]}`), feil = ov.feil || (m => `Det var ${medFarge(m)}. ${nv} er ${MUSIKK.CNAVN[x]}.`), mik = ov.mik || `alle ${nv}-ene`;
    U.si(ov.si, ov.dyr ? KYLLING() : KYLLING()); U.felt.classList.add("finnfelt"); U.klaver({ alle: [lo, hi] }); const k = U.k;
    const bilde = m => (ov.dyr ? (ov.dyr[navn(m)] === "bear" ? TEGN.BJORN() : TEGN.FUGL()) : utsnitt(m));
    const rest = () => mal.filter(m => !funnet.has(m)), tekst = () => (!rest().length ? "Alle funnet!" : LYTT.er() ? `Spill ${mik} på pianoet` : `Trykk på ${hva(rest().map(navn))}`);
    function vis(t, kl) {
      U.felt.innerHTML = `<div class="finnrad">${mal.map(m => `<div class="fb${funnet.has(m) ? " ok" : ""}">${bilde(m)}</div>`).join("")}</div>`; U.prog(`${funnet.size} av ${mal.length} funnet`);
      k.rens("finn", "peker", "hint"); rest().forEach((m, i) => k.merk(m, i ? "finn" : "finn peker")); U.naa(rest().length ? `<span class="fb">${bilde(rest()[0])}</span>` : '<span class="nb2">★</span>', t || tekst(), kl);
    }
    function visMeg() {
      if (demo) { U.avbryt(demo); demo = 0; U.knapp("vis", "hor", "Vis meg"); vis(); return; } const l = rest(); let i = 0; PIANO.start(); U.knapp("vis", "stopp", "Stopp");
      const st = () => { k.rens("finn", "peker", "hint"); if (i >= l.length) { demo = 0; U.knapp("vis", "hor", "Vis meg"); vis(); return; } k.merk(l[i], "hint"); PIANO.spill(l[i], { lengde: .6 }); i++; demo = U.om(850, st); }; st();
    }
    U.o = {
      trykk(m, i) {
        if (demo && !i.mik) { U.avbryt(demo); demo = 0; U.knapp("vis", "hor", "Vis meg"); } if (demo) return; U.igang();
        const lik = mal.filter(x2 => (i.mik ? kls(x2) === kls(m) : x2 === m)), ny = lik.filter(x2 => !funnet.has(x2)).sort((a, b) => Math.abs(a - m) - Math.abs(b - m));
        if (ny.length) { funnet.add(ny[0]); k.merk(ny[0], "found"); if (!rest().length) { vis("Ja! Alle funnet!", "ja"); U.om(500, () => U.ferdig(3)); } else vis(`Ja! ${tekst()}`, "ja"); }
        else if (lik.length) U.naaTekst(`Den har du funnet. ${tekst()}`, "nei"); else { if (!i.mik) k.feil(m); U.naaTekst(`${feil(m, navn(m))} ${tekst()}`, "nei"); }
      },
      venter: rest, opptatt: () => !!demo, mikEndret: () => vis(), _: () => ({ mal: rest() })
    };
    U.knapper([["vis", "hor", "Vis meg", "teal", visMeg, "Vis meg"], U.mikKnapp(), U.ekteKnapp()]); vis();
  };

  /* ---------- «Finn F!», uten lys. Hjelpen kommer etter en bom. ---------- */
  TYPER.navn = (U, ov, c) => {
    const omr = m_(ov.omr || ["C3", "B4"]), toner = m_(ov.toner || "C4 D4 E4 F4 G4 A4 B4"), n = ov.runder || 8; let i = 0, feil = 0, her = 0, l = [], laas = false;
    while (l.length < n) l.push(...bland(toner)); l = l.slice(0, n).filter(Boolean); for (let j = 1; j < l.length; j++) if (l[j] === l[j - 1]) l[j] = toner[(toner.indexOf(l[j]) + 1) % toner.length];
    U.si(ov.si || "Finn tangenten med riktig navn.", KYLLING()); U.felt.classList.add("kortfelt"); U.klaver({ alle: omr }, { navn: ov.navn === true });
    const er = (a, m) => (ov.oktav ? a === m : kls(a) === kls(m));
    function vis() {
      if (i >= n) { U.ferdig(karakter(feil, n)); return; } laas = false; her = 0; const m = l[i]; U.k.rens(); U.felt.innerHTML = `<div class="storbokstav" style="--c:${farge(m)};--tc:${svart(m) ? "#fff" : INK}">${visN(ov.somNavn ? ov.somNavn[i] || m : m)}</div>`; prikker(U, n, i);
      U.naa(boble({ m }), `Finn ${svart(m) ? si(m) : visN(m)}!`, null, "Nå"); U.prog(`${i} av ${n}`); if (ov.les !== false && i) TALE.selv(`Finn ${svart(m) ? si(m) : visN(m)}`);
    }
    const hint = m => (svart(m) ? (ov.hint ? ov.hint(m) : "Den er svart.") : `${visN(m)} bor ${HVOR[bokst(m)]}.`);
    U.o = { trykk(m, x) { if (laas || i >= n) return; U.igang(); if (er(l[i], m)) { laas = true; U.k.rens(); U.k.merk(U.k.finnes(m) ? m : l[i], "found"); U.naaTekst(tilf(ROS), "ja"); i++; U.om(650, vis); } else { feil++; her++; if (!x.mik) U.k.feil(m); U.naaTekst(`Det var ${medFarge(m)}. ${hint(l[i])}`, "nei"); if (her > 1) { const t = Array.from({ length: omr[1] - omr[0] + 1 }, (_, k) => omr[0] + k).filter(y => er(l[i], y)); t.forEach(y => U.k.merk(y, "finn")); } } }, venter: () => (i < n ? [l[i]] : []), _: () => ({ mal: i < n && !laas ? [l[i]] : [] }) };
    U.knapper([["hjelp", "?", "Hjelp meg", "teal", () => { if (i < n) { U.naaTekst(hint(l[i])); Array.from({ length: omr[1] - omr[0] + 1 }, (_, k) => omr[0] + k).filter(y => er(l[i], y)).forEach(y => U.k.merk(y, "finn")); } }, "Hjelp"], U.mikKnapp(), U.ekteKnapp()]); vis();
  };

  /* ---------- Utforsk ---------- */
  TYPER.utforsk = (U, ov, c) => {
    const n = ov.n || 10, brukt = new Set(), omr = m_(ov.omr || ["C3", "B4"]); U.si(ov.si, KYLLING()); U.felt.innerHTML = `<div class="himmel"></div>`; const h = U.felt.firstChild; U.klaver({ alle: omr }, { gli: true });
    const vis = t => { U.naa(`<span class="nb2">${brukt.size}</span>`, t || `Trykk på ${n - brukt.size} tangenter til.`, null, "Utforsk"); U.prog(`${brukt.size} av ${n}`); };
    U.o = { trykk(m) { U.igang(); const p = (m - omr[0]) / (omr[1] - omr[0]), s = document.createElement("span"); s.className = "plopp"; s.style.left = 6 + p * 84 + "%"; s.style.setProperty("--c", farge(m)); s.style.setProperty("--tc", svart(m) ? "#fff" : INK); s.textContent = visN(m); s.style.top = 8 + ((m * 37) % 60) + "%"; h.append(s); while (h.children.length > 26) h.firstChild.remove(); const f = brukt.size; brukt.add(m); if (brukt.size >= n && f < n) { vis("Så mye fin lyd!"); U.om(700, () => U.ferdig(3)); } else if (brukt.size < n) vis(svart(m) ? "En svart tangent! Prøv flere." : p < .35 ? "En lav tone. Prøv flere." : p > .65 ? "En høy tone. Prøv flere." : null); }, venter: () => Array.from({ length: 12 }, (_, i) => 60 + i), _: () => ({ mal: Array.from({ length: 24 }, (_, i) => omr[0] + i).filter(m => !brukt.has(m)) }) };
    U.knapper([U.mikKnapp(), U.ekteKnapp()]); vis();
  };

  /* ---------- Fingertallene ---------- */
  function haender(lys = {}, hvilke = "b") {
    const v = [[172, 104], [131, 48], [94, 32], [57, 43], [22, 78]], h = v.map(([x, y]) => [400 - x, y]), W = hvilke === "b" ? "0 6 400 246" : hvilke === "v" ? "-4 6 210 246" : "194 6 210 246";
    const del = (t, k) => `<g data-hh="${k}">${TEGN.hand(t, k, { lys: lys[k] || [], b: 27 })}${t.map(([x, y], i) => `<path class="treff" data-hand="${k}" data-f="${i + 1}" d="M${x} ${y}L${x + (i ? 94 - x : -34) * (k === "v" ? .28 : 0) + (k === "h" ? (i ? 306 - x : 34) * .28 : 0)} ${y + (i ? 56 : 42)}"/>`).join("")}</g>`;
    return `<svg viewBox="${W}" class="hender">${hvilke !== "h" ? del(v, "v") : ""}${hvilke !== "v" ? del(h, "h") : ""}</svg>`;
  }
  TYPER.finger = (U, ov, c) => {
    const hv = ov.hand || "b", n = ov.runder || 8, NV = ["", "tommelen", "pekefingeren", "langfingeren", "ringfingeren", "lillefingeren"]; let l = [], i = 0, feil = 0, laas = false;
    while (l.length < n) l.push(...bland([1, 2, 3, 4, 5].map(f => ({ f, h: hv === "b" ? tilf(["h", "v"]) : hv })))); l = l.slice(0, n);
    U.si(ov.si || "Trykk på riktig finger.", hv === "v" ? TEGN.BJORN() : TEGN.FUGL()); U.uten("kb", "kbl"); U.felt.classList.add("handfelt"); const tx = q => `finger <b>${q.f}</b>, ${q.h === "h" ? "høyre" : "venstre"} hånd`;
    function vis(lys) { U.felt.innerHTML = haender(lys, hv); prikker(U, n, i); }
    function neste() { if (i >= n) { U.ferdig(karakter(feil, n)); return; } laas = false; vis(); U.naa(`<span class="nb2" style="--c:${l[i].h === "h" ? "#8fcbff" : "#d9ab7c"}">${l[i].f}</span>`, `Trykk på ${tx(l[i])}`, null, "Finn"); if (i) TALE.selv(`Finger ${l[i].f}, ${l[i].h === "h" ? "høyre" : "venstre"} hånd`); }
    U.felt.addEventListener("pointerdown", U.felt._f = e => { const t = e.target.closest("[data-f]"); if (!t || laas) return; const q = l[i], f = +t.dataset.f, h = t.dataset.hand; PIANO.start(); if (f === q.f && h === q.h) { laas = true; PIANO.spill(h === "h" ? [60, 62, 64, 65, 67][f - 1] : [55, 53, 52, 50, 48][f - 1]); vis({ [h]: [f] }); U.naaTekst(`Ja! Finger ${f} er ${NV[f]}.`, "ja"); i++; U.om(900, neste); } else { feil++; U.naaTekst(h !== q.h ? `Det var ${h === "h" ? "høyre" : "venstre"} hånd. Finn ${tx(q)}.` : `Det var finger ${f}. Tommelen er 1. Finn ${tx(q)}.`, "nei"); } });
    U.o = { rydd: () => U.felt.removeEventListener("pointerdown", U.felt._f), _: () => ({ q: laas ? null : l[i] }) }; U.knapper([]); neste();
  };

  /* ---------- Spørsmål med valg ---------- */
  function valgknapper(U, valg, ved) { const d = document.createElement("div"); d.className = "svar" + (valg.some(v => v.b) ? " bilder" : ""); d.dataset.n = valg.length; valg.forEach((v, i) => { const b = document.createElement("button"); b.type = "button"; b.className = "sv"; b.innerHTML = (v.b ? `<span class="svb">${v.b}</span>` : "") + (v.t ? `<span>${v.t}</span>` : ""); b.onclick = () => ved(i, b); d.append(b); }); return d; }
  TYPER.quiz = (U, ov, c) => {
    const q = ov.q; let i = 0, feil = 0, laas = false, naaV = []; U.uten("kb", "kbl"); U.felt.classList.add("quizfelt"); U.si(ov.si || "Hva er riktig?", UGLE());
    const bilde = b => (typeof b === "function" ? b() : b || "");
    function vis() {
      if (i >= q.length) { U.ferdig(karakter(feil, q.length)); return; } laas = false; const x = q[i]; let v = x.v.map((y, k) => ({ ...(typeof y === "string" ? { t: y } : { ...y, b: bilde(y.b) }), ok: k === (x.r || 0) })); if (!x.fast) v = bland(v); naaV = v;
      U.felt.innerHTML = (x.b ? `<div class="qb">${bilde(x.b)}</div>` : ""); U.felt.append(valgknapper(U, v, (k, b) => { if (laas) return; if (v[k].ok) { laas = true; b.classList.add("rett"); PIANO.spill(72, { lengde: .25 }); PIANO.spill(76, { lengde: .3, naar: .12 }); U.naaTekst(x.f || tilf(ROS), "ja"); i++; U.om(x.f ? 1000 + x.f.length * 32 : 800, vis); } else { feil++; b.classList.add("galt"); b.disabled = true; U.naaTekst(x.hint || "Ikke den. Prøv en annen!", "nei"); } }));
      prikker(U, q.length, i); U.naa(`<span class="nb2">?</span>`, x.s, null, `Spørsmål ${i + 1}`); if (x.lyd) { PIANO.start(); U.om(350, x.lyd); } if (i && !x.lyd) TALE.selv(x.s);
      U.knapper([x.lyd ? ["hor", "hor", "Hør igjen", "teal", () => x.lyd(), "Hør"] : null]);
    }
    U.o = { _: () => ({ rett: laas ? null : naaV.findIndex(x => x.ok) }) }; vis();
  };

  /* ---------- Lydgåter ---------- */
  const seq = (l, bpm = 120, o = {}) => { PIANO.start(); let t = 0; const s = 60 / bpm; l.forEach(x => { const [n, d = 1] = [].concat(x); if (n) [].concat(n).forEach(y => PIANO.spill(y, { naar: t * s, lengde: (o.kort ? .12 : d * s * .95), styrke: o.styrke ? (typeof o.styrke === "function" ? o.styrke(t) : o.styrke) : .65 })); t += d; }); return t * s; };
  const smil = (e, f) => `<span class="stort">${e}</span>`, pil = d => `<svg viewBox="0 0 100 60" aria-hidden="true">${d.map((y, i) => `<circle cx="${18 + i * (64 / (d.length - 1))}" cy="${50 - y * 8}" r="8" fill="#ffd23f" stroke="${INK}" stroke-width="3"/>`).join("")}</svg>`;
  const HOR = {
    hoytlavt: () => { const h = tilf([0, 1]), m = h ? 72 + tilf([0, 2, 4, 7]) : 36 + tilf([0, 2, 5, 7]); return { s: "Er tonen lav som bjørnen eller høy som fuglen?", v: [{ b: TEGN.BJORN(), t: "Lav" }, { b: TEGN.FUGL(), t: "Høy" }], r: h, lyd: () => seq([[m, 2]], 100), f: h ? "Ja, en høy fugletone." : "Ja, en lav bjørnetone." }; },
    oppned: () => { const o = tilf([0, 1]), a = 60 + tilf([0, 2, 4]), l = tilf([[0, 2, 4], [0, 2, 4, 5], [0, 4, 7]]).map(x => a + x); if (o) l.reverse(); return { s: "Går tonene opp eller ned?", v: [{ b: pil([0, 2, 4]), t: "Opp" }, { b: pil([4, 2, 0]), t: "Ned" }], r: o, lyd: () => seq(l, 100), f: o ? "Ja, ned trappa." : "Ja, opp trappa." }; },
    tre: () => { const o = tilf([0, 1, 2]), a = 62 + tilf([0, 2, 5]), l = [[a, a + 4], [a, a], [a, a - 4]][o]; return { s: "Den andre tonen: er den høyere, lik eller lavere?", v: [{ b: pil([0, 4]), t: "Høyere" }, { b: pil([2, 2]), t: "Lik" }, { b: pil([4, 0]), t: "Lavere" }], r: o, lyd: () => seq(l, 90), f: ["Høyere, ja!", "Helt like!", "Lavere, ja!"][o] }; },
    skritthopp: () => { const o = tilf([0, 1]), a = tilf([60, 62, 64]), n = o ? { 60: 67, 62: 69, 64: 71 }[a] : { 60: 62, 62: 64, 64: 65 }[a], l = Math.random() < .5 ? [a, n] : [n, a]; return { s: "Er det et lite skritt eller et stort hopp?", v: [{ b: pil([1, 2]), t: "Skritt" }, { b: pil([0, 5]), t: "Hopp" }], r: o, lyd: () => seq(l, 90), f: o ? "Ja, et hopp!" : "Ja, naboer. Et skritt." }; },
    langkort: () => { const o = tilf([0, 1]), m = tilf([60, 64, 67]); return { s: "Er tonen lang eller kort?", v: [{ b: `<svg viewBox="0 0 100 40"><rect x="6" y="10" width="88" height="20" rx="10" fill="#3cc46b" stroke="${INK}" stroke-width="3"/></svg>`, t: "Lang" }, { b: `<svg viewBox="0 0 100 40"><rect x="38" y="10" width="24" height="20" rx="10" fill="#ff9a1f" stroke="${INK}" stroke-width="3"/></svg>`, t: "Kort" }], r: o, lyd: () => seq([[m, 4]], 100, { kort: !!o }), f: o ? "Ja, kort som et hopp." : "Ja, lang og god." }; },
    sterksvak: () => { const o = tilf([0, 1]), m = tilf([60, 62, 64, 67]); return { s: "Er tonen sterk som en løve eller svak som en mus?", v: [{ b: TEGN.dyr("lion", "#ffc23a", "#d9781e"), t: "Sterk" }, { b: TEGN.dyr("mouse", "#c9c3dc"), t: "Svak" }], r: o, lyd: () => seq([[m, 1], [m, 2]], 100, { styrke: o ? .1 : 1 }), f: o ? "Ja, svak som en mus." : "Ja, sterk som en løve!" }; },
    durmoll: () => { const o = tilf([0, 1]), a = tilf([57, 60, 62, 65]), t = o ? 3 : 4; return { s: "Er det dur (lyst) eller moll (mørkt)?", v: [{ b: smil("☀️"), t: "Dur" }, { b: smil("🌧️"), t: "Moll" }], r: o, lyd: () => seq([[a, 1], [a + t, 1], [a + 7, 1], [[a, a + t, a + 7], 3]], 130), f: o ? "Ja, moll. Tonen i midten er lav." : "Ja, dur. Tonen i midten er høy." }; },
    legstac: () => { const o = tilf([0, 1]), l = [60, 62, 64, 65, 67]; return { s: "Er tonene bundet sammen, eller hopper de?", v: [{ b: `<svg viewBox="0 0 100 40"><path d="M8 28Q50 -8 92 28" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/></svg>`, t: "Legato: bundet" }, { b: pil([1, 1, 1, 1]), t: "Staccato: korte" }], r: o, lyd: () => seq(l, 120, { kort: !!o }), f: o ? "Staccato! Korte hopp." : "Legato! Tonene holder hender." }; },
    tempo: () => { const o = tilf([0, 1]); return { s: "Går musikken sakte eller fort?", v: [{ b: smil("🐢"), t: "Sakte" }, { b: smil("🐇"), t: "Fort" }], r: o, lyd: () => seq([60, 64, 67, 64, 65, 62, [60, 2]], o ? 220 : 66), f: o ? "Ja, fort som en hare!" : "Ja, rolig som en skilpadde." }; },
    takt: () => { const o = tilf([0, 1]), l = o ? [48, [[64, 67], 1], [[64, 67], 1], 43, [[62, 65], 1], [[62, 65], 1], 48, [[64, 67], 1], [[64, 67], 1]] : [48, [[64, 67], 1], 43, [[64, 67], 1], 48, [[64, 67], 1], 43, [[64, 67], 1]]; return { s: "Er det en marsj (en-to) eller en vals (en-to-tre)?", v: [{ b: smil("🥁"), t: "Marsj" }, { b: smil("💃"), t: "Vals" }], r: o, lyd: () => seq(l, 150), f: o ? "Ja, en vals. En-to-tre!" : "Ja, en marsj. En-to!" }; },
    enflere: () => { const o = tilf([0, 1]), a = tilf([60, 65, 55]); return { s: "Hører du én tone eller en hel akkord?", v: [{ b: `<svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="13" fill="#ffd23f" stroke="${INK}" stroke-width="3"/></svg>`, t: "Én tone" }, { b: `<svg viewBox="0 0 60 60">${[46, 30, 14].map((y, i) => `<circle cx="30" cy="${y}" r="9" fill="${["#ff4f3b", "#ffd23f", "#2f8cff"][i]}" stroke="${INK}" stroke-width="3"/>`).join("")}</svg>`, t: "Akkord" }], r: o, lyd: () => seq([[o ? [a, a + 4, a + 7] : a, 3]], 100), f: o ? "Ja, tre toner sammen." : "Ja, bare én." }; },
    intervall: ov => { const L = (ov.valg || [["Ters", 4], ["Kvint", 7], ["Oktav", 12]]), o = tilf(L.map((_, i) => i)), a = tilf([60, 62, 57]); return { s: "Hvor stort er hoppet?", v: L.map(([t, h]) => ({ b: pil([0, h / 2.2]), t })), r: o, lyd: () => seq([[a, 1], [a + L[o][1], 1], [[a, a + L[o][1]], 2]], 100), f: `Ja, en ${L[o][0].toLowerCase()}!` }; },
    bytte: ov => { const o = tilf([0, 1]), C = [48, 52, 55], G = [47, 53, 55]; return { s: "Hører du to like akkorder, eller blir den byttet?", v: [{ b: `<span class="ak">C</span><span class="ak">C</span>`, t: "Like" }, { b: `<span class="ak">C</span><span class="ak g">G7</span>`, t: "Byttet" }], r: o, lyd: () => seq([[C, 2], [o ? G : C, 2]], 90), f: o ? "Ja, den ble byttet." : "Ja, den samme to ganger." }; },
    // Hvilken av melodiene (som noter) er det?
    noter: ov => { const l = bland(ov.fra).slice(0, ov.antall || 3), o = tilf(l.map((_, i) => i)); return { s: "Hvilke noter hører du?", v: l.map(h => ({ b: ARK.bilde({ takt: ov.takt || "4/4", [ov.hand || "h"]: h }, { rad: false, finger: false, farger: ov.farger !== false, bokstaver: false, utenTakt: true }) })), r: o, lyd: () => avspill(tolk({ takt: ov.takt || "4/4", [ov.hand || "h"]: l[o] }), { bpm: ov.bpm || 100 }), f: "Ja, det var de!", brei: true }; },
    rytme: ov => { const l = bland(ov.fra).slice(0, 3), o = tilf(l.map((_, i) => i)), P = x => ({ takt: ov.takt || "4/4", h: x.split(" ").map(y => (y[0] === "r" || y === "|" ? y : "B4:" + y)).join(" ") }); return { s: "Hvilken rytme hører du?", v: l.map(x => ({ b: ARK.bilde(P(x), { rytme: true, rad: false, bokstaver: false, farger: false, utenTakt: true, ta: false }) })), r: o, lyd: () => { const p = tolk(P(l[o])); PIANO.start(); p.steg.forEach(s => PIANO.spill(67, { naar: s.t * .6, lengde: s.d * .5 })); }, f: "Ja, den!", brei: true }; },
    // Hvilken sang begynner slik?
    sang: ov => { const l = bland(ov.fra.filter(i => SANGER[i])).slice(0, 3), o = tilf(l.map((_, i) => i)); return { s: "Hvilken sang er det?", v: l.map(i => ({ t: esc(SANGER[i].t) })), r: o, lyd: () => { const P = MUSIKK.utdrag(tolk(SANGER[l[o]]), { til: SANGER[l[o]].opptakt ? 3 : 2 }); return avspill(P, { bpm: SANGER[l[o]].tempo }); }, f: `Ja, ${esc(SANGER[l[o]].t)}!` }; }
  };
  TYPER.hor = (U, ov, c) => {
    const typer = [].concat(ov.sp), n = ov.runder || 7; let i = 0, feil = 0, laas = false, q = null, stopp = null; U.uten("kb", "kbl"); U.felt.classList.add("quizfelt"); U.si(ov.si || "Lytt godt, og velg det du hører.", TEGN.dyr("bunny", "#ffffff"));
    const spill = () => { if (typeof stopp === "function") stopp(); PIANO.stille(); PIANO.start(); stopp = q.lyd(); };
    function vis() {
      if (i >= n) { U.ferdig(karakter(feil, n)); return; } laas = false; q = HOR[typer[i % typer.length]](ov); U.felt.innerHTML = "";
      const d = valgknapper(U, q.v, (k, b) => { if (laas) return; if (k === q.r) { laas = true; b.classList.add("rett"); U.naaTekst(q.f, "ja"); i++; U.om(1250, vis); } else { feil++; b.classList.add("galt"); b.disabled = true; U.naaTekst("Ikke den. Hør en gang til!", "nei"); U.om(500, spill); } }); if (q.brei) d.classList.add("brei"); U.felt.append(d);
      prikker(U, n, i); U.naa(`<span class="nb2">👂</span>`, q.s, null, "Hør!"); U.om(i ? 250 : 600, spill);
    }
    U.o = { stans: () => { if (typeof stopp === "function") stopp(); }, _: () => ({ rett: laas || !q ? null : q.r }) }; U.knapper([["hor", "hor", "Hør igjen", "teal", spill, "Hør igjen"]]); vis();
  };

  /* ---------- Hermegås ---------- */
  TYPER.herm = (U, ov, c) => {
    const hand = ov.hand || "h", toner = (ov.toner || "C4 D4 E4").split(" "), F = ov.fing || {}, runder = ov.fraser ? ov.fraser : (ov.lengder || [2, 2, 3, 3, 4]).map(n => { const l = [tilf(toner)]; while (l.length < n) { const i = toner.indexOf(l[l.length - 1]), k = [i - 1, i + 1, ...(ov.hopp ? [i - 2, i + 2] : [])].filter(x => toner[x]); l.push(toner[tilf(k)]); } return l.join(" "); });
    let nr = 0, cur = 0, feil = 0, her = 0, spiller = null, P, ark; const V = visning(ov, c), bpm = ov.bpm || 84; const alleM = toner.map(midi); if (ov.fraser) ov.fraser.forEach(f => tolk({ takt: ov.takt || "4/4", h: f }).steg.forEach(s => alleM.push(s.toner[0].m)));
    U.si(ov.si || "Hør først. Spill det samme etterpå.", TEGN.dyr("chick", "#ffffff")); U.klaver({ [hand]: [Math.min(...alleM), Math.max(...alleM)] });
    const synlig = () => nr < (ov.vis === undefined ? 1 : ov.vis) || her > 1;
    function ny() { cur = 0; her = 0; const L = runder[nr].split(" "); P = tolk({ takt: ov.fraser ? ov.takt || "4/4" : L.length + "/4", [hand]: ov.fraser ? runder[nr] : L.map(n => n + "@" + (F[n] || 0)).join(" ") }); if (ark) ark.stopp(); ark = ARK.lag(U.felt, P, { ...V, skjul: !synlig(), utenTakt: !ov.fraser }); U.om(nr ? 500 : 700, spill); }
    function spill() { if (spiller) spiller(); PIANO.start(); cur = 0; ark.naa(0); U.k.rens(); U.naa(`<span class="nb2">👂</span>`, "Hør etter!", null, "Hør"); spiller = avspill(P, { bpm, ved: (i, s) => { if (synlig()) { ark.naa(i); s.toner.forEach(x => { U.k.rens("hint"); U.k.merk(x.m, "hint"); U.k.blink(x.m); }); } }, slutt: () => { spiller = null; U.k.rens("hint"); vis(); } }); }
    function vis(t, kl) { ark.naa(cur); U.prog(`${nr + 1} av ${runder.length}`); U.naa(`<span class="nb2">?</span>`, t || `Din tur! ${cur ? "Neste tone." : `Spill ${P.steg.length} toner.`}`, kl, "Din tur"); if (her > 1 && P.steg[cur]) P.steg[cur].toner.forEach(x => U.k.merk(x.m, "want", { f: x.f, h: hand })); }
    U.o = { trykk(m, i) { if (spiller || cur >= P.steg.length) return; const s = P.steg[cur], x = s.toner[0]; if (i.mik ? kls(x.m) === kls(m) : x.m === m) { U.igang(); ark.vis(cur); cur++; U.k.rens("want"); if (cur >= P.steg.length) { ark.naa(cur); U.naaTekst(tilf(ROS), "ja"); nr++; if (nr >= runder.length) U.om(700, () => U.ferdig(karakter(feil, runder.length))); else U.om(800, ny); } else vis(tilf(ROS), "ja"); } else { feil++; her++; if (!i.mik) U.k.feil(m); const hv = m > x.m ? "for høyt" : "for lavt"; U.naaTekst(her > 1 ? `Det var ${medFarge(m)}. Følg tangenten som lyser.` : `Det var ${medFarge(m)}, litt ${hv}. Hør en gang til!`, "nei"); if (her > 1) { P.steg.forEach((_, k) => ark.vis(k)); vis(`Det var ${medFarge(m)}. Følg tangenten som lyser.`, "nei"); } else U.om(900, spill); } }, venter: () => (spiller ? [] : cur < P.steg.length ? [P.steg[cur].toner[0].m] : []), opptatt: () => !!spiller, stans: () => { if (spiller) spiller(); spiller = null; }, _: () => ({ mal: spiller || cur >= P.steg.length ? [] : [P.steg[cur].toner[0].m] }) };
    U.knapper([["hor", "hor", "Hør igjen", "teal", spill, "Hør igjen"], U.mikKnapp(), U.ekteKnapp()]); ny();
  };

  /* ---------- Les noten ---------- */
  TYPER.les = (U, ov, c) => {
    // ov.toner: «C4 D4», ov.noekkel: h | v | b (b = etter tonen), ov.svar: tangent | navn, ov.sek: på tid, uten fast antall
    const toner = ov.toner.split(" "), hv = n => (ov.noekkel && ov.noekkel !== "b" ? ov.noekkel : midi(n) >= 60 ? "h" : "v"), V = visning(ov, c), paaTid = ov.sek || 0, n = paaTid ? 999 : ov.runder || 8; let i = 0, feil = 0, her = 0, rett = 0, laas = false, naa = null, sist = null, vekt = {}, slutt = 0;
    const m = toner.map(midi), om = {}; ["h", "v"].forEach(h => { const l = toner.filter(t => hv(t) === h).map(midi); if (l.length) om[h] = [Math.min(...l), Math.max(...l)]; });
    U.si(ov.si || "Se på noten. Finn tangenten!", UGLE()); U.felt.classList.add("kortfelt"); const navnSvar = ov.svar === "navn"; if (navnSvar) { U.uten("kbl"); U.kbs.innerHTML = ""; } else U.klaver(om, {});
    const kort = (t, o = {}) => ARK.bilde({ takt: "4/4", toneart: ov.toneart || 0, [hv(t)]: t + ":" + (ov.d || 1) }, { rad: false, finger: false, farger: V.farger && !ov.skjulFarge, bokstaver: !!o.bokst, utenTakt: true, utenSlutt: true, luft: 12, ...(ov.system ? { system: true } : {}) });
    function neste() {
      if (paaTid ? performance.now() > slutt : i >= n) { ferdig(); return; } laas = false; her = 0; let v = []; toner.forEach(t => { if (t !== sist || toner.length < 2) for (let k = 0; k < 1 + (vekt[t] || 0) * 2; k++) v.push(t); }); naa = tilf(v); sist = naa; if (U.k) U.k.rens(); vis();
    }
    function vis(o) { U.felt.innerHTML = `<div class="notekort">${kort(naa, o)}</div>`; if (!paaTid) prikker(U, n, i); if (!o) U.naa(`<span class="nb2">?</span>`, navnSvar ? "Hva heter noten?" : "Hvilken tangent er det?", null, "Les noten"); if (paaTid) U.prog(`${rett} riktige`); else U.prog(`${i} av ${n}`); }
    function svar(x, mik) {
      if (laas || !naa || (paaTid && !slutt)) return; const M = midi(naa); U.igang();
      if (mik || navnSvar || ov.oktav === false ? kls(x) === kls(M) : x === M) { laas = true; rett++; if (her) vekt[naa] = (vekt[naa] || 0) + 1; else vekt[naa] = Math.max(0, (vekt[naa] || 0) - 1); if (U.k) U.k.merk(M, "found"); else PIANO.spill(M); vis({ bokst: true }); U.naa(boble({ n: naa, m: M }), `Ja! ${medFarge(naa)}.`, "ja", "Riktig"); i++; U.om(paaTid ? 350 : 800, neste); }
      else { feil++; her++; if (U.k && !mik) U.k.feil(x); const lik = kls(x) === kls(M); U.naaTekst(lik ? `Riktig navn! Men noten er lenger ${M > x ? "opp" : "ned"}. Prøv ${M > x ? "til høyre" : "til venstre"}.` : her > 1 ? `Noten heter ${medFarge(naa)}.` : `Det var ${medFarge(x)}. Noten på kortet ligger ${navnSvar ? "et annet sted" : M > x ? "høyere" : "lavere"}.`, "nei"); if (her > 1 && U.k) U.k.merk(M, "finn peker"); }
    }
    function ferdig() { if (paaTid) { const ny = c.nyRekord && c.nyRekord("noter-" + (ov.navn || "alle"), rett); U.ferdig(3, `${rett} riktige noter på ${paaTid} sekunder!${ny ? " Ny rekord!" : ""}`); } else U.ferdig(karakter(feil, n)); }
    function start() { slutt = performance.now() + paaTid * 1000; const t = () => { const r = Math.ceil((slutt - performance.now()) / 1000); if (r <= 0) { laas = true; ferdig(); return; } U.knapp("start", "⏱️", r + " s"); U.om(250, t); }; U.igang(); neste(); t(); }
    if (navnSvar) { const d = document.createElement("div"); d.className = "navnrad"; [...new Set((ov.navn_ || toner).map(t => visN(t)))].sort((a, b) => "CDEFGAB".indexOf(a[0]) - "CDEFGAB".indexOf(b[0])).forEach(t => { const x = toner.map(midi).find(q => visN(q) === t) || midi(t.replace("♯", "#").replace("♭", "b") + "4"), b = document.createElement("button"); b.type = "button"; b.className = "nb3"; b.style.setProperty("--c", farge(x)); b.textContent = t; b.onclick = () => svar(60 + kls(x), false); d.append(b); }); U.kbs.append(d); }
    U.o = { trykk: (x, q) => svar(x, q.mik), venter: () => (laas || !naa ? [] : [midi(naa)]), _: () => ({ mal: laas || !naa ? [] : [midi(naa)], naa: laas ? null : naa }) };
    U.knapper([paaTid ? ["start", "⏱️", "Start", "teal", () => { if (!slutt) start(); }, "Start"] : ["hjelp", "?", "Hjelp meg", "teal", () => { if (!naa || laas) return; her = 2; U.naaTekst(`Noten heter ${medFarge(naa)}.`); if (U.k) U.k.merk(midi(naa), "finn peker"); }, "Hjelp"], navnSvar ? null : U.mikKnapp(), navnSvar ? null : U.ekteKnapp()]);
    if (paaTid) { U.felt.innerHTML = `<p class="stortall">⏱️ ${paaTid} sekunder</p>`; U.naa(`<span class="nb2">⏱️</span>`, "Hvor mange noter klarer du? Trykk «Start».", null, "Klar?"); } else neste();
  };

  /* ---------- Finn parene (vendekort) ---------- */
  TYPER.par = (U, ov, c) => {
    // ov.par: [[a, b], …] der a og b er html, eller «C4»: noten på arket og navnet
    const hv = n => ov.noekkel || (midi(n) >= 60 ? "h" : "v"), par = ov.par.map(p => (Array.isArray(p) ? p : [ARK.bilde({ takt: "4/4", [hv(p)]: p }, { rad: false, finger: false, farger: ov.farger !== false, bokstaver: false, utenTakt: true, utenSlutt: true, luft: 10 }), `<span class="storbokstav liten" style="--c:${farge(p)};--tc:${svart(p) ? "#fff" : INK}">${visN(p)}</span>`, p]));
    const kort = bland(par.flatMap((p, i) => [{ i, b: p[0], t: p[2] }, { i, b: p[1], t: p[2] }])); let apne = [], funnet = 0, forsok = 0, laas = false; U.uten("kb", "kbl"); U.felt.classList.add("parfelt"); U.si(ov.si || "Snu to kort. Finn noten og navnet som hører sammen.", UGLE());
    U.felt.innerHTML = `<div class="kortbrett" data-n="${kort.length}">${kort.map((k, i) => `<button type="button" class="vk" data-i="${i}" aria-label="Kort ${i + 1}"><span class="vb"></span><span class="vf">${k.b}</span></button>`).join("")}</div>`;
    const vis = (t, kl) => { U.naa(`<span class="nb2">${funnet}</span>`, t, kl, "Par funnet"); };
    U.felt.firstChild.addEventListener("click", e => { const b = e.target.closest(".vk"); if (!b || laas || b.classList.contains("aapen")) return; PIANO.start(); U.igang(); const k = kort[+b.dataset.i]; b.classList.add("aapen"); if (k.t && typeof k.t === "string") PIANO.spill(k.t); apne.push([k, b]); if (apne.length < 2) { vis("Snu ett kort til."); return; } forsok++; const [[p, x], [q, y]] = apne; apne = [];
      if (p.i === q.i) { funnet++; x.classList.add("tatt"); y.classList.add("tatt"); vis(funnet === par.length ? "Alle parene!" : "Ja! De hører sammen.", "ja"); if (funnet === par.length) U.om(900, () => U.ferdig(forsok <= par.length * 2.2 ? 3 : forsok <= par.length * 3.4 ? 2 : 1)); }
      else { laas = true; vis("Ikke et par. Husk hvor de ligger!", "nei"); U.om(1300, () => { x.classList.remove("aapen"); y.classList.remove("aapen"); laas = false; }); } });
    U.o = { _: () => ({ kort, laas }) }; U.knapper([]); vis("Snu to kort.");
  };

  /* ---------- Noter som daler ned ---------- */
  TYPER.regn = (U, ov, c) => {
    const toner = ov.toner.split(" "), n = ov.n || 12, V = visning(ov, c), hv = t => ov.noekkel || (midi(t) >= 60 ? "h" : "v"); let l = [], i = 0, feil = 0, el = null, t0 = 0, raf = 0, pause = false, laas = false; while (l.length < n) l.push(...bland(toner)); l = l.slice(0, n);
    const m = toner.map(midi), o = {}; ["h", "v"].forEach(h => { const x = toner.filter(t => hv(t) === h).map(midi); if (x.length) o[h] = [Math.min(...x), Math.max(...x)]; }); U.si(ov.si || "Fang noten! Trykk på tangenten før den lander.", TEGN.dyr("cat", "#ff9a1f")); U.klaver(o); U.felt.classList.add("regnfelt"); U.felt.innerHTML = `<div class="himmel"></div>`; const h = U.felt.firstChild, varighet = (ov.sek || 9) * 1000;
    function ny() { if (i >= n) { U.ferdig(karakter(feil, n)); return; } laas = false; U.k.rens(); el = document.createElement("div"); el.className = "draape"; el.innerHTML = ov.kort === "navn" ? `<span class="storbokstav liten" style="--c:${farge(l[i])}">${visN(l[i])}</span>` : ARK.bilde({ takt: "4/4", [hv(l[i])]: l[i] }, { rad: false, finger: false, farger: V.farger, bokstaver: false, utenTakt: true, utenSlutt: true, luft: 8 }); el.style.left = 8 + ((i * 29) % 62) + "%"; h.append(el); t0 = performance.now(); U.naa(`<span class="nb2">${i + 1}</span>`, "Trykk på tangenten til noten!", null, "Fang den"); U.prog(`${i} av ${n}`); }
    function runde() { raf = requestAnimationFrame(runde); if (!el || laas) return; const p = Math.min(1, (performance.now() - t0) / varighet), maks = h.clientHeight - el.offsetHeight - 4; el.style.transform = `translateY(${(rolig() ? .4 : p) * Math.max(0, maks)}px)`; if (p >= 1 && !el.dataset.landet) { el.dataset.landet = 1; feil += .5; U.naaTekst(`Den landet! Det er ${medFarge(l[i])}.`, "nei"); U.k.merk(midi(l[i]), "finn peker"); } }
    U.o = { trykk(x, q) { if (laas || !el || i >= n) return; U.igang(); const M = midi(l[i]); if (q.mik ? kls(x) === kls(M) : x === M) { laas = true; el.classList.add("fanget"); const e = el; U.om(350, () => e.remove()); U.naaTekst(tilf(ROS), "ja"); i++; U.om(450, ny); } else { feil++; if (!q.mik) U.k.feil(x); U.naaTekst(`Det var ${medFarge(x)}. Se på noten en gang til!`, "nei"); } }, venter: () => (laas || i >= n ? [] : [midi(l[i])]), rydd: () => cancelAnimationFrame(raf), stans: () => cancelAnimationFrame(raf), _: () => ({ mal: laas || i >= n ? [] : [midi(l[i])] }) };
    U.knapper([["hjelp", "?", "Hjelp meg", "teal", () => { if (i < n) { U.naaTekst(`Det er ${medFarge(l[i])}.`); U.k.merk(midi(l[i]), "finn peker"); } }, "Hjelp"], U.mikKnapp(), U.ekteKnapp()]); ny(); runde();
  };

  /* ---------- Bygg akkorden ---------- */
  TYPER.akkord = (U, ov, c) => {
    // ov.akk: [["C", "C3@5 E3@3 G3@1"], …]  ov.hjelp: false = tangentene lyser ikke
    const hand = ov.hand || "v", V = visning(ov, c), l = ov.akk.map(([n, t]) => ({ n, t: t.split(" ").map(x => { const [a, f] = x.split("@"); return { n: a, m: midi(a), f: +f || 0, h: hand }; }) })); let i = 0, hit = new Set(), feil = 0, her = 0, laas = false; const alleM = l.flatMap(a => a.t.map(x => x.m));
    U.si(ov.si || "Trykk alle tonene i akkorden.", hand === "v" ? TEGN.BJORN() : TEGN.FUGL()); U.klaver({ [hand]: [Math.min(...alleM), Math.max(...alleM)] }); U.felt.classList.add("akkfelt"); const hjelp = () => ov.hjelp !== false || her > 1;
    function vis(t, kl) {
      if (i >= l.length) { U.ferdig(karakter(feil, l.length)); return; } const a = l[i]; U.k.rens("want", "peker"); if (hjelp()) a.t.forEach(x => { if (!hit.has(x.m)) U.k.merk(x.m, "want", { f: x.f, h: hand }); });
      U.felt.innerHTML = `<div class="akknavn">${MUSIKK.visAkkord(a.n)}</div><div class="notekort">${ARK.bilde({ takt: "4/4", toneart: ov.toneart || 0, [hand]: a.t.map(x => x.n + "@" + x.f).join("+") + ":4" }, { rad: false, finger: true, farger: V.farger, bokstaver: V.bokstaver, utenTakt: true, utenSlutt: true, luft: 14 })}</div>`; prikker(U, l.length, i);
      const r = a.t.filter(x => !hit.has(x.m)); U.naa((r.length ? r : a.t).map(boble).join(""), t || `${MUSIKK.visAkkord(a.n)}: ${og(a.t.map(x => visN(x.n)))} samtidig`, kl, "Akkorden"); U.prog(`${i} av ${l.length}`);
    }
    function samlet(mik) { laas = true; const a = l[i]; if (!mik) a.t.forEach((x, k) => PIANO.spill(x.m, { naar: .35 + k * .02, lengde: 1.1, styrke: .55 })); U.naaTekst(`Ja! ${MUSIKK.visAkkord(a.n)}.`, "ja"); U.om(1100, () => { i++; hit.clear(); her = 0; laas = false; U.k.rens(); vis(); }); }
    const spill = () => { if (i < l.length) l[i].t.forEach((x, k) => PIANO.spill(x.m, { naar: k * .28, lengde: 1.6 - k * .28 })); if (i < l.length) l[i].t.forEach(x => PIANO.spill(x.m, { naar: 1.3, lengde: 1.4 })); LYTT.stille(3200); };
    U.o = { trykk(m, q) { if (laas || i >= l.length) return; U.igang(); const a = l[i], tr = a.t.filter(x => (q.mik ? kls(x.m) === kls(m) : x.m === m)); if (tr.length) { tr.forEach(x => { hit.add(x.m); U.k.merk(x.m, "found"); }); if (a.t.every(x => hit.has(x.m))) samlet(q.mik); else { if (q.mik) LYTT.akkordTil(800); vis(`Bra! Nå ${og(a.t.filter(x => !hit.has(x.m)).map(x => (hjelp() ? medFarge(x.n) : "neste tone")))}${hjelp() ? " også" : ""}.`, "ja"); } } else { feil++; her++; U.k.feil(m); vis(`Det var ${medFarge(m)}. ${hjelp() ? `Du trenger ${og(a.t.filter(x => !hit.has(x.m)).map(x => visN(x.n)))}.` : ov.hint || "Hopp over én hvit tangent."}`, "nei"); } }, venter: () => (laas || i >= l.length ? [] : l[i].t.map(x => x.m)), mangler: () => (laas || i >= l.length ? [] : l[i].t.map(x => x.m).filter(m => !hit.has(m))), akkTreff: m => { hit.add(m); U.k.merk(m, "found"); }, akkSamlet: () => samlet(true), akkGlapp: () => { hit.clear(); U.k.rens("found"); vis("Spill alle tonene samtidig.", "nei"); }, _: () => ({ mal: laas || i >= l.length ? [] : l[i].t.map(x => x.m).filter(m => !hit.has(m)) }) };
    U.knapper([["hor", "hor", "Hør akkorden", "teal", spill, "Hør"], U.mikKnapp(), U.ekteKnapp()]); vis();
  };

  /* ---------- Bygg skalaen ---------- */
  const SKALAER = { dur: [2, 2, 1, 2, 2, 2, 1], moll: [2, 1, 2, 2, 1, 2, 2], harm: [2, 1, 2, 2, 1, 3, 1], penta: [2, 2, 3, 2, 3], blues: [3, 2, 1, 1, 3, 2] };
  TYPER.skala = (U, ov, c) => {
    const trinn = SKALAER[ov.slag || "dur"], navnL = ov.toner.split(" "), T = navnL.map(x => { const [a, f] = x.split("@"); return { n: a, m: midi(a), f: +f || 0, h: ov.hand || "h" }; }), V = visning(ov, c); let i = 0, feil = 0, her = 0;
    U.si(ov.si || "Bygg skalaen. Følg oppskriften!", UGLE()); U.klaver({ [ov.hand || "h"]: [T[0].m, T[T.length - 1].m] }); const boks = document.createElement("div"); boks.className = "oppskrift"; U.felt.classList.add("skalafelt"); const a_ = document.createElement("div"); a_.className = "skalaark"; U.felt.append(boks, a_);
    const P = tolk({ takt: "4/4", toneart: ov.toneart || 0, [ov.hand || "h"]: navnL.join(" ") }), ark = ARK.lag(a_, P, { ...V, skjul: true, utenTakt: true, rad: false }); const ord = { 1: "½", 2: "1", 3: "1½" };
    const hva = d => (d === 1 ? "et <b>halvt</b> trinn: rett til naboen" : d === 2 ? "et <b>helt</b> trinn: hopp over én tangent" : "<b>halvannet</b> trinn: hopp over to tangenter");
    function vis(t, kl) { boks.innerHTML = trinn.map((d, k) => `<span class="${k < i - 1 ? "ok" : k === i - 1 ? "naa" : ""}${d === 1 ? " halv" : ""}">${ord[d]}</span>`).join("<i>›</i>"); ark.naa(i); U.prog(`${i} av ${T.length}`); if (i >= T.length) { U.naa('<span class="nb2">★</span>', "Hele skalaen!", "ja"); return; } U.naa(i ? `<span class="nb2">${ord[trinn[i - 1]]}</span>` : boble(T[0]), t || (i ? `Nå ${hva(trinn[i - 1])}.` : `Start på ${medFarge(T[0].n)}.`), kl, "Neste tone"); if (!i || her > 1) U.k.merk(T[i].m, "want", { f: T[i].f, h: T[i].h }); }
    U.o = { trykk(m, q) { if (i >= T.length) return; U.igang(); if (q.mik ? kls(m) === kls(T[i].m) : m === T[i].m) { U.k.rens("want"); U.k.merk(T[i].m, "found"); ark.vis(i); i++; her = 0; vis(); if (i >= T.length) { U.om(700, () => { avspill(P, { bpm: 200, slutt: () => U.ferdig(karakter(feil, T.length)) }); }); } } else { feil++; her++; U.k.feil(m); const d = i ? m - T[i - 1].m : 0; vis(i ? `${d === 1 ? "Det var bare et halvt trinn." : d === 2 ? "Det var et helt trinn." : d <= 0 ? "Vi går oppover, til høyre." : "Det var for langt."} Ta ${hva(trinn[i - 1])}.` : `Det var ${medFarge(m)}. Start på ${medFarge(T[0].n)}.`, "nei"); } }, venter: () => (i < T.length ? [T[i].m] : []), _: () => ({ mal: i < T.length ? [T[i].m] : [] }) };
    U.knapper([["hor", "hor", "Hør skalaen", "teal", () => avspill(P, { bpm: 160 }), "Hør"], ["om", "igjen", "Start på nytt", "alt", () => { i = 0; feil = 0; her = 0; U.k.rens(); vis(); }, "Om igjen"], U.mikKnapp(), U.ekteKnapp()]); vis();
  };

  /* ---------- Kort, lang og bundet ---------- */
  TYPER.anslag = (U, ov, c) => {
    // ov.slag: «k» (kort) og «l» (lang) per tone, eller «b» = bundet til neste. ov.sek: hvor lenge en lang tone skal holdes
    const P = tolk(OVELSE.sangFor(ov)), S = P.steg.map((s, i) => ({ ...s, a: Array.isArray(ov.slag) ? ov.slag[i % ov.slag.length] : ov.slag.length > 1 ? ov.slag[i % ov.slag.length] : ov.slag })), sek = ov.sek || .8, V = visning(ov, c); let i = 0, feil = 0, ned = 0, raf = 0, sluppet = 0;
    U.si(ov.si, ov.dyr || TEGN.dyr("frog", "#3cc46b")); U.klaver(omrFor(P), { minst: .06 }); const ark = ARK.lag(U.felt, P, V), ORD = { k: "kort: trykk og slipp med en gang", l: "lang: hold tangenten nede", b: "bundet: hold til du trykker den neste" };
    const maaler = p => `<span class="hold" style="--p:${Math.round(p * 100)}%"><b></b></span>`;
    function vis(t, kl) { ark.naa(i); U.k.rens("want"); U.prog(`${i} av ${S.length}`); const s = S[i]; if (!s) { U.naa('<span class="nb2">★</span>', "Ferdig!", "ja"); return; } s.toner.forEach(x => U.k.merk(x.m, "want", { f: x.f, h: x.h })); U.naa(s.toner.map(boble).join("") + maaler(0), t || `${visN(s.toner[0].n)}, ${ORD[s.a]}`, kl); }
    const videre = () => { i++; ned = 0; if (i >= S.length) { vis(); U.om(500, () => U.ferdig(karakter(feil, S.length))); } else vis(tilf(ROS), "ja"); };
    const klokke = () => { raf = requestAnimationFrame(klokke); if (!ned) return; const h = U.el.querySelector(".hold"); if (h) h.style.setProperty("--p", Math.min(100, (performance.now() - ned) / (S[i].a === "k" ? 350 : sek * 1000) * 100) + "%"); }; klokke();
    U.o = {
      trykk(m, q) { if (i >= S.length) return; U.igang(); if (q.mik) { if (S[i].toner.some(x => kls(x.m) === kls(m))) videre(); return; } const s = S[i], forrige = S[i - 1];
        if (!s.toner.some(x => x.m === m)) { feil++; U.k.feil(m); U.naaTekst(`Det var ${medFarge(m)}. Prøv ${medFarge(s.toner[0].n)}!`, "nei"); return; }
        if (forrige && forrige.a === "b" && sluppet && performance.now() - sluppet > 140) { feil++; U.naaTekst("Det ble et lite hull mellom tonene. Hold til du trykker neste.", "nei"); sluppet = 0; ned = performance.now(); if (s.a === "b") { videreBundet(); } return; }
        ned = performance.now(); sluppet = 0; if (s.a === "b") videreBundet(); else U.naaTekst(s.a === "k" ? "Slipp!" : "Hold … hold …"); },
      slipp(m) { if (i >= S.length) return; const s = S[i]; if (s.a === "b" || (S[i - 1] && S[i - 1].a === "b" && S[i - 1].toner.some(x => x.m === m) && !ned)) { sluppet = performance.now(); return; } if (!ned || !s.toner.some(x => x.m === m)) return; const h = performance.now() - ned; ned = 0; if (s.a === "k") { if (h <= 350) videre(); else { feil++; vis("Litt for lang. Slipp fort, som på en varm plate!", "nei"); } } else if (h >= sek * 1000) videre(); else { feil++; vis("Litt for kort. Hold til streken er full!", "nei"); } },
      rydd: () => cancelAnimationFrame(raf), venter: () => (i < S.length ? S[i].toner.map(x => x.m) : []), _: () => ({ mal: i < S.length ? S[i].toner.map(x => x.m) : [], a: i < S.length ? S[i].a : null })
    };
    function videreBundet() { i++; ned = 0; if (i >= S.length) { vis(); U.om(700, () => U.ferdig(karakter(feil, S.length))); } else vis(i === 1 ? "Hold! Trykk neste før du slipper." : tilf(ROS), "ja"); }
    U.knapper([["hor", "hor", "Hør", "teal", () => { const s = P.steg; let t = 0; PIANO.start(); s.forEach((x, k) => { x.toner.forEach(y => PIANO.spill(y.m, { naar: t, lengde: S[k].a === "k" ? .12 : .7 * x.d })); t += .7 * x.d; }); }, "Hør"], U.mikKnapp(), U.ekteKnapp()]); vis();
  };

  /* ---------- Svakt og sterkt ---------- */
  const STYRKE = { pp: .12, p: .25, mp: .42, mf: .6, f: .8, ff: 1 }, SNAVN = { p: "piano: svakt", f: "forte: sterkt", mp: "litt svakt", mf: "litt sterkt", opp: "crescendo: litt sterkere enn sist", ned: "diminuendo: litt svakere enn sist" }, SENKEL = { p: "svakt, som en mus", f: "sterkt, som en løve" };
  const styrkeFor = y => Math.max(.1, Math.min(1, .1 + (y - .45) / .5 * .9));
  TYPER.styrke = (U, ov, c) => {
    const P = tolk(OVELSE.sangFor(ov)), S = P.steg.map((s, i) => ({ ...s, a: ov.slag[i % ov.slag.length] })), V = visning(ov, c); let i = 0, feil = 0, sist = 0; U.si(ov.si, ov.dyr || TEGN.dyr("lion", "#ffc23a", "#d9781e")); U.klaver(omrFor(P), { styrke: styrkeFor }); U.kbs.classList.add("styrke"); const ark = ARK.lag(U.felt, P, V);
    function vis(t, kl) { ark.naa(i); U.k.rens("want"); U.prog(`${i} av ${S.length}`); const s = S[i]; if (!s) { U.naa('<span class="nb2">★</span>', "Ferdig!", "ja"); return; } s.toner.forEach(x => U.k.merk(x.m, "want", { f: x.f, h: x.h })); U.naa(s.toner.map(boble).join("") + `<span class="dyn">${ov.enkel ? TEGN.dyr(...(s.a === "p" ? ["mouse", "#c9c3dc"] : ["lion", "#ffc23a", "#d9781e"])) : { opp: "&lt;", ned: "&gt;" }[s.a] || s.a}</span>`, t || `${visN(s.toner[0].n)}, ${(ov.enkel ? SENKEL : SNAVN)[s.a]}`, kl); }
    U.o = { trykk(m, q) { if (i >= S.length) return; U.igang(); const s = S[i]; if (!s.toner.some(x => (q.mik ? kls(x.m) === kls(m) : x.m === m))) { feil++; U.k.feil(m); U.naaTekst(`Det var ${medFarge(m)}. Prøv ${medFarge(s.toner[0].n)}!`, "nei"); return; }
      const v = q.mik ? null : styrkeFor(q.y); let ok = true, t = ""; if (v !== null) { if (s.a === "p") { ok = v <= .5; t = "For sterkt. Trykk høyere opp på tangenten."; } else if (s.a === "f") { ok = v >= .62; t = "For svakt. Trykk helt nederst på tangenten."; } else if (s.a === "opp" && i) { ok = v > sist - .01; t = "Litt sterkere enn sist: lenger ned på tangenten."; } else if (s.a === "ned" && i) { ok = v < sist + .01; t = "Litt svakere enn sist: lenger opp på tangenten."; } }
      if (!ok) { feil++; U.naaTekst(t, "nei"); return; } sist = v === null ? sist : v; i++; if (i >= S.length) { vis(); U.om(500, () => U.ferdig(karakter(feil, S.length))); } else vis(tilf(ROS), "ja"); }, venter: () => (i < S.length ? S[i].toner.map(x => x.m) : []), rydd: () => U.kbs.classList.remove("styrke"), _: () => ({ mal: i < S.length ? S[i].toner.map(x => x.m) : [], a: i < S.length ? S[i].a : null, sist }) };
    let kj = null; U.knapper([["hor", "hor", "Hør", "teal", () => { if (kj) kj(); let v = .3; kj = avspill(P, { bpm: (P.s.tempo || 90), styrke: (x, s) => { const a = S[s.i].a; v = STYRKE[a] || (a === "opp" ? Math.min(1, v + .12) : Math.max(.12, v - .12)); return v; } }); }, "Hør"], U.mikKnapp(), U.ekteKnapp()]); vis();
  };

  /* ---------- Pedalen ---------- */
  TYPER.pedal = (U, ov, c) => {
    // Sangen har ped: [[slag, "ned"|"opp"], …]. Pedalen er en knapp man trykker på.
    const P = tolk(OVELSE.sangFor(ov)), V = visning(ov, c), rek = []; P.steg.forEach(s => { P.s.ped.filter(p => Math.abs(p[0] - s.t) < .01).forEach(p => rek.push({ ped: p[1] })); rek.push({ s }); }); P.s.ped.filter(p => p[0] >= P.slutt - .01).forEach(p => rek.push({ ped: p[1] })); let i = 0, feil = 0; const hit = new Set();
    U.si(ov.si, TEGN.dyr("elephant", "#a9b8d6", "#ffb3cf")); U.klaver(omrFor(P)); const ark = ARK.lag(U.felt, P, V), b = document.createElement("button"); b.type = "button"; b.className = "pedal"; b.innerHTML = `<span></span><b>Pedal</b>`; U.kbs.after(b);
    function vis(t, kl) { const r = rek[i]; U.k.rens("want"); b.classList.toggle("vil", !!(r && r.ped)); if (!r) { ark.naa(P.steg.length); U.naa('<span class="nb2">★</span>', "Ferdig!", "ja"); return; } if (r.ped) { U.naa(`<span class="nb2">${r.ped === "ned" ? "⤓" : "⤒"}</span>`, t || (r.ped === "ned" ? "Trykk pedalen ned" : "Slipp pedalen opp"), kl, "Pedalen"); return; } ark.naa(r.s.i); r.s.toner.forEach(x => { if (!hit.has(x.m)) U.k.merk(x.m, "want", { f: x.f, h: x.h }); }); U.naa(r.s.toner.map(boble).join(""), t || (r.s.toner.length > 1 ? og(r.s.toner.map(x => visN(x.n))) + " samtidig" : medFarge(r.s.toner[0].n)), kl); U.prog(`${r.s.i} av ${P.steg.length}`); }
    const videre = () => { i++; hit.clear(); if (i >= rek.length) { vis(); U.om(1400, () => { PIANO.pedal(false); U.ferdig(karakter(feil, P.steg.length)); }); } else vis(); };
    b.onclick = () => { PIANO.start(); const paa = !PIANO.erPedal(); PIANO.pedal(paa); b.classList.toggle("nede", paa); const r = rek[i]; if (r && r.ped && (r.ped === "ned") === paa) videre(); };
    U.o = { trykk(m, q) { const r = rek[i]; if (!r) return; U.igang(); if (r.ped) { if (q.mik) { while (rek[i] && rek[i].ped) i++; vis(); if (!rek[i]) return videre(); return U.o.trykk(m, q); } U.naaTekst(r.ped === "ned" ? "Først pedalen ned!" : "Slipp pedalen først!", "nei"); return; } const tr = r.s.toner.filter(x => (q.mik ? kls(x.m) === kls(m) : x.m === m)); if (tr.length) { tr.forEach(x => hit.add(x.m)); if (q.mik || r.s.toner.every(x => hit.has(x.m))) videre(); else vis(); } else { feil++; U.k.feil(m); U.naaTekst(`Det var ${medFarge(m)}. Prøv ${og(r.s.toner.filter(x => !hit.has(x.m)).map(x => medFarge(x.n)))}!`, "nei"); } }, venter: () => { const r = rek.slice(i).find(x => x.s); return r ? r.s.toner.map(x => x.m) : []; }, rydd: () => { PIANO.pedal(false); b.remove(); }, _: () => ({ r: rek[i], mal: rek[i] && rek[i].s ? rek[i].s.toner.map(x => x.m).filter(m => !hit.has(m)) : [], knapp: b }) };
    U.knapper([U.mikKnapp(), U.ekteKnapp()]); vis();
  };

  /* ---------- Lag din egen melodi ---------- */
  const KOMP = {
    bordun: { t: "To dype toner", bpm: 72, takter: [[[0, [48, 55], 4]], [[0, [48, 55], 4]]] },
    svart: { t: "Rolig bakgrunn", bpm: 72, takter: [[[0, 42, 2], [2, 49, 2]], [[0, 42, 2], [2, 51, 2]]] },
    pop: { t: "C, Am, F, G", bpm: 80, takter: [[48, 55, 60, 64], [45, 52, 57, 60], [41, 48, 53, 57], [43, 50, 55, 59]].map(a => [[0, a[0], 2], [1, a.slice(1), 1], [2, a[0], 2], [3, a.slice(1), 1]]) },
    vals: { t: "Vals: C, F, G7, C", bpm: 132, L: 3, takter: [[48, 52, 55], [48, 53, 57], [47, 53, 55], [48, 52, 55]].map(a => [[0, a[0], 1], [1, a.slice(1), .5], [2, a.slice(1), .5]]) },
    moll: { t: "Am, Dm, E, Am", bpm: 72, takter: [[45, 52, 57, 60], [50, 53, 57], [40, 52, 56, 59], [45, 52, 57, 60]].map(a => [[0, a[0], 4], [1, a.slice(1), 1], [2, a.slice(1), 1], [3, a.slice(1), 1]]) },
    blues: { t: "Tolv takter blues", bpm: 104, takter: "CCCCFFCCGFCC".split("").map(x => { const g = { C: 36, F: 41, G: 43 }[x]; return [0, 1, 2, 3].flatMap(s => [[s, [g + 12, g + 19 + (s % 2 ? 2 : 0)], .6], [s + 2 / 3, [g + 12, g + 19 + (s % 2 ? 2 : 0)], .3]]); }) }
  };
  function komp(navnet, akk) { const k = akk || KOMP[navnet]; if (!k) return null; PIANO.start(); const spb = 60 / k.bpm; let t = performance.now() + 200, n = 0, id = 0, gaar = true; const L = k.L || 4; (function takt() { if (!gaar) return; const om = (t - performance.now()) / 1000; k.takter[n % k.takter.length].forEach(([s, m, d]) => [].concat(m).forEach(x => PIANO.spill(x, { naar: om + s * spb, lengde: d * spb * .92, styrke: .33 }))); n++; t += L * spb * 1000; id = setTimeout(takt, Math.max(0, t - performance.now() - 180)); })(); return () => { gaar = false; clearTimeout(id); }; }
  // Opptaket som noter: lengdene rundes av etter det vanligste mellomrommet
  function tilNoter(l) { if (!l.length) return null; const d = l.map((x, i) => (i + 1 < l.length ? l[i + 1][1] - x[1] : .6)), s = d.slice().sort((a, b) => a - b), med = Math.max(.15, s[Math.floor(s.length / 2)]); const len = d.map(x => { const q = x / med; return q < .72 ? .5 : q < 1.5 ? 1 : q < 3 ? 2 : 4; }); const hv = l.every(x => x[0] < 60) ? "v" : "h"; return { takt: "4/4", [hv]: l.map((x, i) => navn(x[0]) + ":" + len[i]).join(" "), fri: true }; }
  function visNoter(el, l) { const s = tilNoter(l); if (!s) { el.innerHTML = ""; return; } const P = tolk({ ...s, takt: "4/4" }); [...P.h, ...P.v].forEach(e => { e.takt = 0; }); P.takter = 1; P.L = 1e6; el.innerHTML = `<div class="minenoter">${ARK.bilde(P, { rad: true, finger: false, utenTakt: true, utenSlutt: true })}</div>`; const b = el.firstChild, sv = b.firstChild, vb = sv.viewBox.baseVal; sv.style.height = "100%"; sv.style.width = "auto"; sv.style.aspectRatio = vb.width + "/" + vb.height; b.scrollLeft = 1e6; }
  function spillAv(l, ferdig) { PIANO.start(); const t0 = l.length ? l[0][1] : 0; l.forEach(([m, t, d]) => PIANO.spill(m, { naar: t - t0 + .05, lengde: Math.max(.15, d) })); const slutt = l.length ? l[l.length - 1][1] - t0 + 1 : 0; const id = setTimeout(() => ferdig && ferdig(), slutt * 1000); return () => { clearTimeout(id); PIANO.stille(); }; }
  TYPER.lag = (U, ov, c) => {
    const min = ov.min || 6, god = ov.toner ? m_(ov.toner) : null, omr = m_(ov.omr || ["C4", "B4"]); let l = [], opptak = false, t0 = 0, kp = null, av = null, lagret = false, hort = false; const nede = {};
    U.si(ov.si || `Lag din egen ${ov.komp ? "melodi til bakgrunnen" : "musikk"}.${god ? " Tangentene med prikk passer best." : ""} Trykk «Ta opp» når du er klar.`, TEGN.dyr("fox", "#ff7a2f")); U.klaver(omr[0] < 60 && omr[1] >= 60 ? { alle: omr } : { [omr[0] < 60 ? "v" : "h"]: omr }, {}); U.felt.classList.add("lagfelt"); const merk = () => god && god.forEach(m => U.k.merk(m, "god")); merk();
    const naa_ = (t, kl, lbl) => U.naa(`<span class="nb2">${opptak ? "●" : l.length || "♪"}</span>`, t, kl, lbl || "Lag musikk");
    function tegn() { if (l.length) visNoter(U.felt, l); else U.felt.innerHTML = `<div class="lagtips">${ov.tips ? `<p>${ov.tips}</p>` : ""}</div>`; }
    function knapper() { U.knapper([["opp", opptak ? "■" : "●", opptak ? "Ferdig" : l.length ? "Ta opp på nytt" : "Ta opp", opptak ? "" : l.length ? "alt" : "", ta, opptak ? "Ferdig" : "Ta opp"], l.length && !opptak ? ["av", "hor", av ? "Stopp" : "Spill av", "teal", spill, av ? "Stopp" : "Spill av"] : null, ov.komp ? ["komp", "♫", kp ? "Stopp bakgrunnen" : "Bakgrunn", kp ? "teal" : "alt", () => { if (kp) { kp(); kp = null; } else kp = komp(ov.komp, typeof ov.komp === "object" ? ov.komp : null); knapper(); }, "Bakgrunn"] : null, l.length >= min && !opptak ? ["lagre", "★", lagret ? "Lagret" : "Lagre melodien", lagret ? "alt" : "", lagre, lagret ? "Lagret" : "Lagre"] : null, U.ekteKnapp()]); }
    function ta() { if (opptak) { opptak = false; naa_(l.length < min ? `Du har ${l.length} toner. Ta opp minst ${min}.` : "Så fint! Hør på den, og lagre den.", l.length < min ? "nei" : "ja"); knapper(); return; } if (av) { av(); av = null; } l = []; lagret = false; hort = false; opptak = true; t0 = performance.now(); U.igang(); if (ov.komp && !kp) kp = komp(ov.komp, typeof ov.komp === "object" ? ov.komp : null); tegn(); naa_(`Spill! Trykk «Ferdig» når du er ferdig.`, null, "Tar opp"); knapper(); }
    function spill() { if (av) { av(); av = null; knapper(); return; } hort = true; av = spillAv(l, () => { av = null; knapper(); }); knapper(); }
    function lagre() { if (lagret) { U.ferdig(3); return; } c.modal(`<h2>Hva heter melodien?</h2><input id="mnavn" maxlength="40" value="${esc(ov.navn || "Min melodi")}" aria-label="Navn på melodien">`, [["Lagre", "", m => { const n = (m.querySelector("#mnavn").value || "Min melodi").trim().slice(0, 40); if (c.lagreMelodi({ navn: n, n: l }) === false) return; lagret = true; U.ferdig(3, `«${esc(n)}» ligger under Verktøy → Mine melodier.`); }], ["Avbryt", "alt", () => {}]]); }
    U.o = { trykk(m, q) { if (!opptak) { if (!l.length) naa_("Prøv deg fram! Trykk «Ta opp» når du er klar."); return; } if (l.length >= 200) return; const t = (performance.now() - t0) / 1000; l.push([m, Math.round(t * 1000) / 1000, .4]); nede[m] = l.length - 1; tegn(); naa_(god && !god.includes(m) && !q.mik ? `${medFarge(m)}: prøv gjerne tangentene med prikk.` : `${l.length} toner`, null, "Tar opp"); U.prog(`${l.length} toner`); }, slipp(m) { const i = nede[m]; if (i !== undefined && l[i]) l[i][2] = Math.round(((performance.now() - t0) / 1000 - l[i][1]) * 1000) / 1000; delete nede[m]; }, venter: () => Array.from({ length: 12 }, (_, k) => 60 + k), stans: () => { if (kp) kp(); if (av) av(); kp = av = null; }, _: () => ({ opptak, antall: l.length, min, lagret }) };
    tegn(); knapper(); naa_(ov.start || "Prøv deg fram! Trykk «Ta opp» når du er klar.");
  };

  /* ---------- Velg fire akkorder, og spill over dem ---------- */
  const VALGAKK = { C: [48, 52, 55, 60], Dm: [50, 53, 57], Em: [52, 55, 59], F: [41, 48, 53, 57], G: [43, 50, 55, 59], Am: [45, 52, 57, 60] };
  TYPER.velgakk = (U, ov, c) => {
    const n = Object.keys(VALGAKK), v = ["C", "C", "C", "C"]; let kp = null; const roert = new Set(); U.uten("kb", "kbl"); U.felt.classList.add("velgakk"); U.si(ov.si, TEGN.dyr("fox", "#ff7a2f"));
    const lagKomp = () => ({ bpm: 88, takter: v.map(x => { const a = VALGAKK[x]; return [[0, a[0], 2], [1, a.slice(1), 1], [2, a[0], 2], [3, a.slice(1), 1]]; }) });
    function tegn() { U.felt.innerHTML = `<div class="ruter">${v.map((x, i) => `<button type="button" class="rute" data-i="${i}" aria-label="Akkord ${i + 1}: ${x}. Trykk for å bytte"><small>${i + 1}</small>${x}</button>`).join("")}</div>`; }
    U.felt.addEventListener("click", U.felt._k = e => { const b = e.target.closest(".rute"); if (!b) return; const i = +b.dataset.i; v[i] = n[(n.indexOf(v[i]) + 1) % n.length]; roert.add(i); tegn(); PIANO.start(); VALGAKK[v[i]].forEach(m => PIANO.spill(m, { lengde: 1, styrke: .5 })); U.igang(); knapper(); U.naa(`<span class="nb2">♫</span>`, roert.size < 2 ? "Bytt minst to ruter." : "Hør på akkordene dine. Trykk «Bruk dem» når du er fornøyd.", null, "Velg"); });
    function knapper() { U.knapper([["hor", kp ? "stopp" : "hor", kp ? "Stopp" : "Hør", "teal", () => { if (kp) { kp(); kp = null; } else kp = komp(null, lagKomp()); knapper(); }, kp ? "Stopp" : "Hør"], roert.size > 1 ? ["bruk", "✓", "Bruk dem", "", () => { const k = lagKomp(); if (kp) kp(); kp = null; c.deler([{ type: "lag", komp: k, toner: "C4 D4 E4 F4 G4 A4 B4 C5", omr: ["C4", "C5"], min: 8, navn: "Min egen låt", si: `Bakgrunnen er ${og(v)}. Lag en melodi oppå.`, tips: "Prøv å starte på en tone som er i akkorden." }]); }, "Bruk dem"] : null]); }
    U.o = { stans: () => { if (kp) kp(); kp = null; }, rydd: () => U.felt.removeEventListener("click", U.felt._k), _: () => ({ v }) }; tegn(); knapper(); U.naa(`<span class="nb2">♫</span>`, "Trykk på en rute for å bytte akkord.", null, "Velg");
  };

  /* ---------- Konserten: velg tre sanger, og spill dem ---------- */
  TYPER.konsert = (U, ov, c) => {
    const l = c.sanger(), valgt = []; U.uten("kb", "kbl"); U.felt.classList.add("konsertfelt"); U.si(ov.si, TEGN.dyr("fox", "#ff7a2f"));
    function tegn() { U.felt.innerHTML = `<div class="program">${l.map(s => `<button type="button" data-s="${s.id}" aria-pressed="${valgt.includes(s.id)}"><b>${valgt.includes(s.id) ? valgt.indexOf(s.id) + 1 : "♪"}</b><span>${esc(s.t)}</span></button>`).join("")}</div>`; }
    U.felt.addEventListener("click", U.felt._k = e => { const b = e.target.closest("[data-s]"); if (!b) return; const s = b.dataset.s, i = valgt.indexOf(s), topp = U.felt.scrollTop; if (i >= 0) valgt.splice(i, 1); else if (valgt.length < 3) valgt.push(s); tegn(); U.felt.scrollTop = topp; vis(); });
    function vis() { U.naa(`<span class="nb2">${valgt.length}</span>`, valgt.length < 3 ? `Velg ${3 - valgt.length} ${valgt.length === 2 ? "sang" : "sanger"} til.` : "Programmet er klart. Er du?", null, "Program"); U.knapper([valgt.length === 3 ? ["start", "★", "Start konserten", "", () => c.deler(valgt.map((s, i) => ({ type: "spill", s, konsert: true, si: `Sang ${i + 1} av 3: ${esc(SANGER[s].t)}. Publikum er klart!` })), "konsert"), "Start"] : null, ["ekte", "✓", "Vi holdt konsert på ekte piano", "alt", () => U.ferdig(3), "Ekte konsert"]]); }
    U.o = { rydd: () => U.felt.removeEventListener("click", U.felt._k), _: () => ({ l, valgt }) }; tegn(); vis();
  };

  Object.assign(OVELSE, { HOR, HVOR, KOMP, komp, haender, utsnitt, spillAv, visNoter, seq, SKALAER });
})();
