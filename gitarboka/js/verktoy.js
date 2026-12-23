/* ============================================================
   Gitarboka: verktøykassa

   VERKTOY.liste: [{id, t, om, ikon, start(el)}]. start bygger
   verktøyet i el og svarer med en funksjon som rydder opp.
   ============================================================ */
const VERKTOY = (() => {
  const { knapp, strengnavn, bland, VISER } = OVELSE;
  const I = (d, f = "#ffd23f") => `<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="29" fill="${f}" stroke="#1d1a2f" stroke-width="3.4"/><g fill="none" stroke="#1d1a2f" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">${d}</g></svg>`;
  const segment = (el, l, valgt, f) => { el.className = "segment"; const vis = v => [...el.children].forEach(b => b.setAttribute("aria-pressed", b.dataset.v === String(v))); l.forEach(([v, t]) => { const b = knapp(t, "", () => { vis(v); f(v); }); b.dataset.v = v; el.append(b); }); vis(valgt); return vis; };

  /* ---------- Stemmeapparatet ---------- */
  const STEMMINGER = {
    standard: { t: "Vanlig", n: ["E2", "A2", "D3", "G3", "B3", "E4"], om: "E A D G H E. Slik er nesten alle gitarer stemt." },
    halv: { t: "Halv tone ned", n: ["Eb2", "Ab2", "Db3", "Gb3", "Bb3", "Eb4"], om: "Alle strengene en halv tone ned. Mykere for fingrene, og litt dypere å synge til." },
    dropd: { t: "Drop D", n: ["D2", "A2", "D3", "G3", "B3", "E4"], om: "Bare den tykkeste strengen går ned til D. Gir en dyp og mektig bass." },
    uke: { t: "Ukulele", n: ["G4", "C4", "E4", "A4"], om: "G C E A, for ukulele. Noen små barnegitarer med fire strenger stemmes også slik." }
  };
  function stem(el) {
    let ved = BOK.innst("stemming") || "standard", laas = null, ferdig = new Set(), okSiden = 0, sist = 0, glatt = null, sisteS = null; if (!STEMMINGER[ved]) ved = "standard";
    const seg = lag("div"), om = lag("p", "sctekst"), skjerm = lag("div", "stemskjerm"), rad = lag("div", "stemstrenger"), mk = lag("div"), info = lag("p", "small"); el.append(seg, om, mk, skjerm, rad, info);
    info.innerHTML = "Trykk på en streng for å høre hvordan den skal klinge. Nåla står rett opp når den stemmer. Er strengen langt unna, viser pila hvilken vei du skal. Ikke stram en streng mer enn en tone over der den skal være, da kan den ryke.";
    const maal = () => STEMMINGER[ved].n.map((x, i, a) => ({ m: LYD.midi(x), navn: LYD.norsk(x.replace(/\d/, "")), nr: a.length - i, v: i < a.length / 2 }));
    // Hode med tre skruer på hver side: de dype strengene har skruen til venstre, sett forfra.
    function tegn(s, cent) {
      const ro = cent === null, stort = !ro && Math.abs(cent) > 50, ok = !ro && Math.abs(cent) <= 5;
      if (sisteTegn.k !== [s && s.nr, ro, stort, ok, cent < 0, ved].join()) {
        sisteTegn.k = [s && s.nr, ro, stort, ok, cent < 0, ved].join();
        skjerm.innerHTML = `<div class="stemnavn${ok ? " ok" : ""}"><b>${s ? s.navn : "?"}</b><span>${s ? (ved === "uke" ? "streng " + s.nr : s.nr === 6 ? "tykkest" : s.nr === 1 ? "tynnest" : "streng " + s.nr) : ""}</span></div><div class="vplass">${VISER(ro ? 0 : cent)}</div><div class="skrueplass">${s ? TEGN.skrue({ side: s.v ? "v" : "h", retning: ro || ok ? "ro" : cent < 0 ? "stram" : "slakk", navn: s.navn }) : TEGN.skrue({ retning: "ro" })}</div><p class="stemraad" role="status"></p>`;
        if (ro) skjerm.querySelector(".viser").classList.add("ro");
      }
      const n = skjerm.querySelector(".naal"); if (n && !ro) n.style.transform = `rotate(${Math.max(-50, Math.min(50, cent)) * .9}deg)`;
      skjerm.querySelector(".stemraad").innerHTML = ro ? (MIK.paa() ? "Spill én streng …" : "Slå på mikrofonen, og spill én streng.") : ok ? "<b class='ja'>✓ Den stemmer!</b>" : `${stort ? "Et godt stykke unna. " : Math.abs(cent) > 20 ? "" : "Nesten! "}<b>${cent < 0 ? "Stram" : "Slakk"}</b> ${Math.abs(cent) > 20 ? "" : "bittelitt "}${cent < 0 ? "↑" : "↓"} <small>${cent > 0 ? "+" : "−"}${Math.abs(Math.round(cent))} cent</small>`;
    }
    const sisteTegn = {};
    function strenger() { rad.innerHTML = ""; maal().forEach(s => { const b = knapp(`<b>${s.navn}</b><small>${s.nr}</small>`, "ststr" + (ferdig.has(s.nr) ? " ok" : "") + (laas === s.nr ? " laast" : ""), () => { laas = laas === s.nr ? null : s.nr; TONE.spill(s.m, { styrke: .85 }); strenger(); glatt = null; tegn(laas ? s : null, null); }); b.setAttribute("aria-label", `Hør streng ${s.navn}`); b.setAttribute("aria-pressed", laas === s.nr); rad.append(b); }); }
    segment(seg, Object.entries(STEMMINGER).map(([k, s]) => [k, s.t]), ved, k => { ved = k; BOK.settInnst("stemming", k); laas = null; ferdig = new Set(); nullst(); });
    function nullst() { om.textContent = STEMMINGER[ved].om; glatt = null; sisteTegn.k = ""; strenger(); tegn(null, null); }
    const mik = MIK.felt(mk, {
      egenTekst: true, paa: () => { sisteTegn.k = ""; tegn(null, null); },
      tone(t) {
        const l = maal(), x = 69 + 12 * Math.log2(t.frekvens / 440), av = s => { const d = x - s.m; return Math.abs(d - 12) < .5 ? d - 12 : d; };   // en sterk overtone høres som oktaven over
        const s = laas ? l.find(q => q.nr === laas) : l.slice().sort((a, b) => Math.abs(av(a)) - Math.abs(av(b)))[0], c = av(s) * 100, na = performance.now();
        if (Math.abs(c) > 700) return;
        glatt = glatt === null || sisteS !== s.nr || t.ny || Math.abs(glatt - c) > 40 ? c : glatt * .7 + c * .3; sisteS = s.nr; sist = na; tegn(s, glatt);
        if (Math.abs(glatt) <= 5) { okSiden = okSiden || na; if (na - okSiden > 700 && !ferdig.has(s.nr)) { ferdig.add(s.nr); strenger(); if (ferdig.size === l.length) { mik.melding("Hele gitaren er stemt! 🎉", "ja"); BOK.konfetti(); } else mik.melding(`${s.navn} stemmer. ${l.length - ferdig.size} igjen.`, "ja"); } } else okSiden = 0;
      }
    }, { tekst: "🎤 Start stemmeapparatet", lav: 60, hoy: 1000, bilder: 2 });
    nullst(); return () => mik.stopp();
  }

  /* ---------- Akkordboka ---------- */
  function akkorder(el, valg) {
    let rot = BOK.innst("akkrot") || "C", type = BOK.innst("akktype") || "dur", v = 0; if (!GREP.NAVN.includes(rot)) rot = "C"; if (!GREP.TYPER[type]) type = "dur";
    if (valg) { const d = GREP.del(valg); if (d) { rot = GREP.NAVN[d.pc]; type = d.type; } }
    const r1 = lag("div", "rotrad"), r2 = lag("div", "typerad"), blad = lag("div", "akkblad"), h0 = lag("div"), kn = lag("div", "acts"), mk = lag("div"); el.append(r1, r2, blad, h0, kn, mk); let h = null, g = null, id = 0;
    const akk = () => rot + GREP.TYPER[type].kort;
    GREP.NAVN.forEach(n => { const b = knapp(GREP.norskRot(n), "", () => { rot = n; v = 0; BOK.settInnst("akkrot", n); vis(); }); b.dataset.n = n; r1.append(b); });
    Object.entries(GREP.TYPER).forEach(([k, t]) => { const b = knapp(t.navn, "", () => { type = k; v = 0; BOK.settInnst("akktype", k); vis(); }); b.dataset.n = k; r2.append(b); });
    const NAVN = { aapen: "Åpent", barre: "Barré", lett: "Lett" };
    async function animer() { const n = ++id; const ok = await h.grep(g, { stegvis: true, pause: 420 }); if (ok && n === id && el.isConnected) SCENER.slaa({ lyd: true }, g, h, null); MIK.stille(1500); }
    function vis() {
      r1.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.n === rot)); r2.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.n === type));
      const l = GREP.varianter(akk()); g = l[v] || l[0]; const kan = BOK.kan(akk()), tn = GREP.toner(akk()).map(x => LYD.norsk(GREP.NAVN[x])); id++;
      const TRINN = { dur: ["grunntone", "stor ters", "kvint"], m: ["grunntone", "liten ters", "kvint"], 7: ["grunntone", "stor ters", "kvint", "liten septim"], maj7: ["grunntone", "stor ters", "kvint", "stor septim"], m7: ["grunntone", "liten ters", "kvint", "liten septim"], sus2: ["grunntone", "sekund", "kvint"], sus4: ["grunntone", "kvart", "kvint"], 5: ["grunntone", "kvint"] }[type];
      blad.innerHTML = `<div class="abd">${DIAGRAM.svg(g, {})}</div><div class="abt"><h3>${GREP.vis(akk())}</h3><p>${GREP.TYPER[type].om}</p><p class="abtoner">${tn.map((t, i) => `<span><b>${t}</b><small>${TRINN[i]}</small></span>`).join("")}</p><p class="small">${g.slag === "barre" ? `Barré i bånd ${g.barre.length ? g.barre[0].b : g.fra + 1}. Kan flyttes langs halsen.` : g.slag === "lett" ? "Et lite grep. Bare de tynneste strengene klinger." : "Åpent grep med løse strenger."}</p><div class="varianter"></div></div>`;
      const va = blad.querySelector(".varianter"); l.forEach((x, i) => { const b = knapp(`${NAVN[x.slag]}${x.slag === "barre" ? ", bånd " + (x.r || "") : ""}`, "bryter", () => { v = i; vis(); animer(); }); b.setAttribute("aria-pressed", x === g); va.append(b); });
      if (h) h.stopp(); h0.innerHTML = ""; h = HALS.lag(h0, { fra: g.fra || 0, til: g.fra ? g.fra + 5 : undefined, vedTrykk(s, b) { TONE.spill(GREP.tone(s, b)); h.sving(s); } }); h.grep(g, { ms: 0 });
      kn.innerHTML = ""; kn.append(knapp("▶ Hør og se", "big teal", () => { LYD.start(); animer(); }), knapp("♪ Tone for tone", "big alt", () => { LYD.start(); const n = ++id; GREP.klang(g).forEach((m, i) => { if (m !== null) { TONE.spill(m, { naar: i * .38, styrke: .65 }); setTimeout(() => n === id && h.sving(6 - i), i * 380); } }); }), knapp(kan ? "★ Du kan denne" : "☆ Jeg kan denne", "big alt" + (kan ? " valgt" : ""), () => { BOK.byttGrep(akk()); vis(); }));
    }
    vis();
    const sj = OVELSE.akkordLytter({ akkord: t => mik.akkord(t) }, () => g, (t, m) => { if (t >= .74 && !m.length) mik.melding(`Det høres ut som ${GREP.vis(akk())}!`, "ja"); else mik.melding(m.length ? `Streng ${m.map(x => strengnavn(x)).join(" og ")} ser ut til å mangle.` : "Jeg er ikke sikker. Slå rolig én gang til.", "nei"); }), mik = MIK.felt(mk, { egenTekst: true, anslag: () => sj(), paa: p => p && mik.melding("Ta grepet, og slå én gang. Jeg hører omtrent om det stemmer.") }, { tekst: "🎤 Sjekk grepet mitt" });
    return () => { id++; h.stopp(); mik.stopp(); };
  }

  /* ---------- Metronomen ---------- */
  function metronom(el) {
    let bpm = Math.min(220, Math.max(40, +BOK.innst("bpm") || 80)), takt = +BOK.innst("mtakt") || 4, deling = 1, m = null, trykk = [], av = 1;
    const skjerm = lag("div", "metro", `<svg viewBox="0 0 200 190" aria-hidden="true"><path d="M58 178L82 22H118L142 178Z" fill="#a86a3d" stroke="var(--line)" stroke-width="5" stroke-linejoin="round"/><path d="M76 118H124L130 158H70Z" fill="#5b3a26" stroke="var(--line)" stroke-width="3"/><g class="pendel"><path d="M100 150V20" stroke="var(--line)" stroke-width="8" stroke-linecap="round"/><path d="M100 150V20" stroke="#f5f6fb" stroke-width="3.5" stroke-linecap="round"/><path class="lodd" d="M86 0h28l-5 22H91Z" fill="#ffd23f" stroke="var(--line)" stroke-width="4" stroke-linejoin="round"/></g></svg><div class="mtall"><b></b><span>slag i minuttet</span><em></em></div>`), prikk = lag("div", "mprikker"), sl = lag("input"), seg = lag("div"), seg2 = lag("div"), kn = lag("div", "acts"), pend = skjerm.querySelector(".pendel"), lodd = skjerm.querySelector(".lodd");
    sl.type = "range"; sl.min = 40; sl.max = 220; sl.setAttribute("aria-label", "Slag i minuttet"); sl.className = "mslider"; const finjuster = lag("div", "mfin"); finjuster.append(knapp("−1", "pill", () => sett(bpm - 1)), sl, knapp("+1", "pill", () => sett(bpm + 1)));
    el.append(skjerm, prikk, finjuster, seg, seg2, kn);
    const ord = b => b < 60 ? "veldig rolig" : b < 80 ? "rolig" : b < 105 ? "som å gå" : b < 130 ? "friskt" : b < 165 ? "fort" : "kjempefort";
    function sett(b) { bpm = Math.max(40, Math.min(220, Math.round(b))); BOK.settInnst("bpm", String(bpm)); vis(); }
    function vis() { skjerm.querySelector(".mtall b").textContent = bpm; skjerm.querySelector("em").textContent = ord(bpm); sl.value = bpm; lodd.setAttribute("transform", `translate(0 ${96 - (220 - bpm) / 180 * 74 - 10})`); prikk.innerHTML = Array.from({ length: takt }, (_, i) => `<i class="${i ? "" : "en"}">${i + 1}</i>`).join(""); }
    function start() { LYD.start(); stopp(); kjor(); knapper(); }
    // Egen løkke, så underdelingene får svakere klikk enn slagene.
    function kjor() { let n = 0, neste = LYD.naa() + .1, gaar = true, t = 0; const r = () => { if (!gaar) return; if (neste < LYD.naa() - .5) neste = LYD.naa() + .05; while (neste < LYD.naa() + .15) { const om = neste - LYD.naa(), s = n % (takt * deling), hel = s % deling === 0; if (hel) LYD.klikk(s === 0, Math.max(0, om)); else TONE.spill(88, { naar: Math.max(0, om), styrke: .14, demp: true, lengde: .06 }); if (hel) setTimeout(() => { if (!gaar) return; [...prikk.children].forEach((x, i) => x.classList.toggle("paa", i === s / deling)); av = -av; pend.style.transition = `transform ${60 / bpm}s cubic-bezier(.45,.05,.55,.95)`; pend.style.transform = `rotate(${av * 24}deg)`; }, Math.max(0, om * 1000)); n++; neste += 60 / (bpm * deling); } t = setTimeout(r, 35); }; r(); m = { stopp() { gaar = false; clearTimeout(t); }, bpm() {} }; }
    function stopp() { if (m) m.stopp(); m = null; pend.style.transform = "rotate(0)"; [...prikk.children].forEach(x => x.classList.remove("paa")); }
    function knapper() { kn.innerHTML = ""; kn.append(knapp(m ? "■ Stopp" : "▶ Start", "big" + (m ? "" : " teal"), () => { if (m) { stopp(); knapper(); } else start(); }), knapp("👆 Bank takten", "big alt", () => { const na = performance.now(); trykk = trykk.filter(x => na - x < 6000 && (!trykk.length || na - trykk[trykk.length - 1] < 2200)); trykk.push(na); if (trykk.length > 2) sett(60000 * (trykk.length - 1) / (na - trykk[0])); })); }
    sl.oninput = () => sett(+sl.value); segment(seg, [[2, "2 slag"], [3, "3 slag"], [4, "4 slag"], [6, "6 slag"]], takt, x => { takt = x; BOK.settInnst("mtakt", String(x)); vis(); if (m) start(); }); segment(seg2, [[1, "Bare slagene"], [2, "Med «og»"], [3, "Tredelt"]], 1, x => { deling = x; if (m) start(); });
    vis(); knapper(); return stopp;
  }

  /* ---------- Øvedagboka ---------- */
  function dagbok(el) {
    const D = BOK.dager(), iso = BOK.iso, min = d => Math.floor((D[d] || 0) / 60), alle = Object.values(D).reduce((a, x) => a + x, 0), kan = BOK.alleGrep(), rek = BOK.rekorder(); let t0 = 0, ur = 0;
    const topp = lag("div", "tallrad", [[min(iso(new Date())), "minutter i dag"], [BOK.rad(), "dager på rad"], [Math.floor(alle / 60), "minutter i alt"], [kan.length, "akkorder du kan"]].map(([n, x]) => `<div><b>${n}</b><span>${x}</span></div>`).join(""));
    const klokke = lag("div", "box oveur", `<h3>Øver du uten skjermen?</h3><p class="small">Start klokka, legg bort telefonen og spill.</p><b class="ur">0:00</b>`), kn = lag("div", "acts"); klokke.append(kn);
    const kl = () => { const s = Math.floor((Date.now() - t0) / 1000); klokke.querySelector(".ur").textContent = Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); return s; };
    const knapper = () => { kn.innerHTML = ""; if (!t0) kn.append(knapp("▶ Start øveklokka", "big teal", () => { t0 = Date.now(); ur = setInterval(kl, 500); BOK.vaaken(true); knapper(); })); else kn.append(knapp("■ Ferdig, skriv det i boka", "big", () => { const s = Math.min(kl(), 7200); clearInterval(ur); t0 = 0; BOK.vaaken(false); BOK.leggTid(s); BOK.visVerktoy("dagbok"); })); };
    // Fem uker, mandag først
    const naa = new Date(), start = new Date(naa.getFullYear(), naa.getMonth(), naa.getDate() - (naa.getDay() + 6) % 7 - 28), kal = lag("div", "box"); let r = "";
    for (let i = 0; i < 35; i++) { const d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i), n = min(iso(d)), fram = d > naa; r += `<div class="dg n${n >= 20 ? 3 : n >= 10 ? 2 : n >= 1 ? 1 : 0}${iso(d) === iso(naa) ? " idag" : ""}${fram ? " fram" : ""}" title="${d.getDate()}.${d.getMonth() + 1}: ${n} minutter"><small>${d.getDate()}.</small>${n ? `<b>${n}</b>` : ""}</div>`; }
    kal.innerHTML = `<h3>De siste fem ukene</h3><div class="kal"><i>ma</i><i>ti</i><i>on</i><i>to</i><i>fr</i><i>lø</i><i>sø</i>${r}</div><p class="small">Tallet er minutter. Fem til ti minutter hver dag er bedre enn en hel time på søndag.</p>`;
    const gb = lag("div", "box", `<h3>Akkorder du kan</h3>${kan.length ? `<div class="kanliste">${kan.map(a => `<button type="button" data-a="${a}">${DIAGRAM.svg(GREP.grep(a), {})}</button>`).join("")}</div>` : `<p class="small">Ingen ennå. De kommer hit når du klarer et grep i leksjonene, eller trykker «Jeg kan denne» i akkordboka.</p>`}`), rb = lag("div", "box", `<h3>Rekorder</h3>${rek.length ? `<ul class="rekliste">${rek.map(([n, v]) => `<li><span>${n}</span><b>${v}</b></li>`).join("")}</ul>` : `<p class="small">Prøv ett-minutts-bytte og rytmespillet, så kommer rekordene hit.</p>`}`);
    gb.addEventListener("click", e => { const b = e.target.closest("[data-a]"); if (b) BOK.gaa("verktoy/akkorder/" + encodeURIComponent(b.dataset.a)); });
    el.append(topp, klokke, kal, gb, rb); knapper(); return () => { clearInterval(ur); if (t0) { BOK.leggTid(Math.min(7200, Math.floor((Date.now() - t0) / 1000))); BOK.vaaken(false); } };
  }

  /* ---------- Ett-minutts-bytte, rytmespillet og gehør ---------- */
  function bytte(el) {
    const l = ["Em", "Am", "C/lett", "G/lett", "D7", "C", "G", "D", "Dm", "A", "E", "F/lett", "F", "B7", "Bm"], nv = x => (x.includes("/lett") ? "lille " : "") + GREP.vis(x.split("/")[0]); let a = BOK.innst("bA") || "Em", b = BOK.innst("bB") || "Am", sek = "60", rydd = null; if (!l.includes(a)) a = "Em"; if (!l.includes(b)) b = "Am";
    const v = lag("div", "byttevalg"), seg = lag("div"), bo = lag("div"); const sel = (k, s0, f) => { const s = lag("select"); s.setAttribute("aria-label", k); s.innerHTML = l.map(x => `<option value="${x}"${x === s0 ? " selected" : ""}>${nv(x)}</option>`).join(""); s.onchange = () => { f(s.value); ny(); }; return s; };
    v.append(sel("Første akkord", a, x => { a = x; BOK.settInnst("bA", x); }), lag("span", "", "⇄"), sel("Andre akkord", b, x => { b = x; BOK.settInnst("bB", x); })); segment(seg, [["30", "30 sekunder"], ["60", "Ett minutt"]], "60", x => { sek = x; ny(); }); el.append(v, seg, bo);
    function ny() { if (rydd) rydd(); if (a === b) { bo.innerHTML = `<p class="sctekst">Velg to forskjellige akkorder.</p>`; rydd = null; return; } rydd = OVELSE.start(bo, { type: "bytte", par: [a, b], sek: +sek, maal: [10, 25] }, { ferdig() {} }); } ny(); return () => rydd && rydd();
  }
  const RYTMER = [["Gå-takt", [1, 1, 1, 1], 72], ["Lange toner", [2, 2, 1, 1, 2], 80], ["Med pauser", [1, -1, 1, -1, 1, 1, 1, -1], 80], ["Og-slag", [1, .5, .5, 1, 1, .5, .5, .5, .5, 1, 1], 76], ["Vals", [1, 1, 1, 2, 1, 1, 1, 1, 3], 100, 3], ["Prikken", [1.5, .5, 1, 1, 1.5, .5, 2], 80], ["Hopp over eneren", [-.5, .5, 1, -.5, .5, 1, .5, .5, .5, .5, 1, 1], 80], ["Rockefot", [.5, .5, -.5, .5, .5, .5, 1, .5, .5, -.5, .5, -.5, .5, 1], 92], ["Racer", [.5, .5, .5, .5, 1, .5, .5, .5, .5, .5, .5, 1, 1], 112]];
  function rytme(el) {
    let i = 0, rydd = null; const v = lag("div", "nivaaer"), bo = lag("div"); el.append(v, bo);
    const vis = () => { v.innerHTML = ""; RYTMER.forEach(([n], k) => { const s = BOK.rekord("rytme-" + k) || 0, b = knapp(`<b>${k + 1}</b><span>${n}</span><small>${"★".repeat(s)}${"☆".repeat(3 - s)}</small>`, "", () => { i = k; ny(); }); b.setAttribute("aria-pressed", k === i); v.append(b); }); };
    function ny() { if (rydd) rydd(); vis(); const [n, m, bpm, takt] = RYTMER[i]; rydd = OVELSE.start(bo, { type: "rytme", m, bpm, takt: takt || 4, runder: m.reduce((a, x) => a + Math.abs(x), 0) > 5 ? 2 : 4, tekst: `<b>${n}</b>. Trykk Start, og slå når klossen treffer streken.` }, { ferdig(s) { BOK.nyRekord("rytme-" + i, s); vis(); if (s === 3) BOK.konfetti(); } }); } ny(); return () => rydd && rydd();
  }
  const SPILL = {
    hoy: { t: "Lysere eller dypere?", om: "Du hører to toner. Gikk det opp eller ned?", ny() { const a = 48 + Math.floor(Math.random() * 14), d = [2, 3, 4, 5, 7, 9][Math.floor(Math.random() * 6)] * (Math.random() < .5 ? -1 : 1); return { lyd: [[a, 0], [a + d, .8]], a: ["Opp ↑", "Ned ↓"], r: d > 0 ? 0 : 1, fast: true, f: d > 0 ? "Ja, den andre var lysere." : "Ja, den andre var dypere." }; } },
    streng: { t: "Hvilken streng?", om: "Du hører en løs streng. Hvilken er det?", ny(n) { const s = 1 + Math.floor(Math.random() * 6), l = bland([1, 2, 3, 4, 5, 6].filter(x => x !== s)).slice(0, n < 3 ? 1 : 2).concat(s).sort((a, b) => b - a); return { lyd: [[GREP.tone(s, 0), 0]], a: l.map(strengnavn), r: l.indexOf(s), fast: true, f: `Ja, det var ${strengnavn(s)}.` }; } },
    dur: { t: "Dur eller moll?", om: "Glad eller trist akkord?", ny() { const m = Math.random() < .5, r = ["C", "D", "E", "G", "A"][Math.floor(Math.random() * 5)]; return { lyd: { akk: r + (m ? "m" : "") }, a: ["Dur (glad)", "Moll (trist)"], r: m ? 1 : 0, fast: true, f: `Det var ${GREP.vis(r + (m ? "m" : ""))}.` }; } },
    akkord: { t: "Hvilken akkord?", om: "Først hører du G, så en akkord til. Hvilken?", ny(n) { const alle = n < 4 ? ["C", "D"] : ["C", "D", "Em"], x = alle[Math.floor(Math.random() * alle.length)]; return { lyd: { akker: ["G", x] }, a: alle, r: alle.indexOf(x), fast: true, f: `Riktig, det var ${x}.` }; } },
    hjem: { t: "Er vi hjemme?", om: "Hør på akkordene. Slutter det hjemme, eller vil det videre?", ny() { const h = Math.random() < .5, r = [["G", "C", "D7"], ["C", "F", "G7"], ["D", "G", "A7"]][Math.floor(Math.random() * 3)]; return { lyd: { akker: h ? [r[0], r[1], r[2], r[0]] : [r[0], r[1], r[0], r[2]] }, a: ["Hjemme", "Vil videre"], r: h ? 0 : 1, fast: true, f: h ? `Ja, ${r[0]} er hjemme.` : `Ja, ${r[2]} vil hjem til ${r[0]}.` }; } }
  };
  function gehor(el) {
    let k = "hoy", rydd = null; const seg = lag("div", "nivaaer to"), bo = lag("div"); el.append(seg, bo);
    const vis = () => { seg.innerHTML = ""; Object.entries({ ...SPILL, herm: { t: "Herm etter meg" } }).forEach(([id, s]) => { const b = knapp(`<span>${s.t}</span><small>${BOK.rekord("gehor-" + id) ? "beste: " + BOK.rekord("gehor-" + id) + (id === "herm" ? " toner" : " av 8") : "ny"}</small>`, "", () => { k = id; ny(); }); b.setAttribute("aria-pressed", id === k); seg.append(b); }); };
    function ny() { if (rydd) rydd(); rydd = null; vis(); bo.innerHTML = ""; if (k === "herm") { rydd = herm(bo, vis); return; } let n = 0, rett = 0, start = true; const s = SPILL[k];
      const runde = () => { if (rydd) rydd(); rydd = null; bo.innerHTML = ""; if (n >= 8) { const nyR = BOK.nyRekord("gehor-" + k, rett); vis(); bo.append(lag("div", "oppgave", `${rett} av 8 på første forsøk!${nyR ? " Ny rekord! 🎉" : ""}`), knapp("↺ Spill igjen", "big teal", ny)); if (rett >= 7) BOK.konfetti(); return; }
        const q = s.ny(n), sp = () => OVELSE.spillLyd(q.lyd), sv = lag("div", "svar"), f = lag("p", "forklaring"); let bom = 0, ferdig = false; f.setAttribute("role", "status"); bo.append(lag("div", "oppgave", s.om), knapp("▶ Hør", "big teal", sp), sv, f, lag("p", "prog", `${n + 1} av 8 · ${rett} riktige`)); if (!start) setTimeout(() => bo.isConnected && sp(), 200); start = false;
        q.a.forEach((t, i) => { const b = knapp(t, "svarknapp", () => { if (ferdig) return; if (i === q.r) { ferdig = true; if (!bom) rett++; n++; b.classList.add("ja"); f.innerHTML = q.f; setTimeout(() => bo.isConnected && runde(), 1300); } else { bom++; b.classList.add("nei"); b.disabled = true; f.textContent = "Hør en gang til."; setTimeout(sp, 350); } }); sv.append(b); }); }; runde(); }
    ny(); return () => rydd && rydd();
  }
  // Herm: siden spiller en liten melodi som vokser, og du trykker den på halsen.
  function herm(el, vedRekord) {
    const T0 = [[2, 0], [2, 1], [2, 3], [1, 0], [1, 1], [1, 3]], opp = lag("div", "oppgave", "Jeg spiller en tone. Trykk den samme på halsen."), h0 = lag("div"), kn = lag("div", "acts"), mk = lag("div"); let l = [], i = 0, venter = true, dod = false; el.append(opp, h0, kn, mk); const h = HALS.lag(h0, { hand: false, navn: true, vedTrykk(s, b) { TONE.spill(GREP.tone(s, b)); h.sving(s); inn(GREP.tone(s, b), s, b); } }); h.merk(T0.map(([s, b]) => [s, b, "ro"]));
    const spill = () => { venter = true; opp.innerHTML = "Hør etter …"; LYD.start(); l.forEach(([s, b], k) => { setTimeout(() => { if (dod) return; TONE.spill(GREP.tone(s, b)); h.sving(s); if (l.length < 3 || k === 0) h.blink(s, b, "ja"); }, 350 + k * 620); }); setTimeout(() => { if (dod) return; venter = false; i = 0; opp.innerHTML = `Din tur! <b>${l.length} ${l.length === 1 ? "tone" : "toner"}</b>`; }, 350 + l.length * 620); };
    const start = () => { l = [T0[Math.floor(Math.random() * 6)]]; kn.innerHTML = ""; kn.append(knapp("▶ Hør igjen", "big alt", () => !venter && spill())); spill(); };
    function inn(m, s, b) { if (venter || !l.length) return; if (m === GREP.tone(...l[i]) || (s === undefined && m % 12 === GREP.tone(...l[i]) % 12)) { h.blink(...l[i], "ja"); i++; if (i >= l.length) { venter = true; opp.innerHTML = "<b class='ja'>✓ Riktig!</b>"; BOK.nyRekord("gehor-herm", l.length); vedRekord(); const f = l[l.length - 1], n = T0.filter(x => x !== f); l.push(n[Math.floor(Math.random() * n.length)]); setTimeout(() => !dod && spill(), 1000); } } else { venter = true; if (s) h.blink(s, b, "nei"); h.blink(...l[i], "ja"); opp.innerHTML = `Det skulle vært <b>${OVELSE.nn(...l[i])}</b>. Du klarte <b>${l.length - 1}</b> på rad!`; l = []; kn.innerHTML = ""; kn.append(knapp("↺ Prøv igjen", "big teal", start)); } }
    let brukt = true; const mik = MIK.felt(mk, { tone(t) { if (t.ny) brukt = false; if (brukt || venter) return; if (t.holdt > 90) { brukt = true; inn(t.midi); } } }); kn.append(knapp("▶ Start", "big teal", start)); return () => { dod = true; h.stopp(); mik.stopp(); };
  }

  /* ---------- Luftgitaren ---------- */
  function luft(el) {
    const l = ["G", "C", "D", "Em", "Am", "E", "A", "Dm", "F", "D7", "G7", "E7", "A7", "B7", "Bm", "E5", "A5"]; let a = "G", demp = false; const rad = lag("div", "rotrad luft"), h0 = lag("div"), f0 = lag("div"), kn = lag("div", "brytere"); el.append(lag("p", "sctekst", "Velg en akkord, og dra fingeren over strengene. Spill hva du vil!"), rad, f0, h0, kn);
    const h = HALS.lag(h0, { til: 4 }), felt0 = () => SLAGFELT.lag(f0, { demp, lav: true, vedStreng(s) { const g = GREP.grep(a); if (g.b[6 - s] === null) return; TONE.spill(GREP.tone(s, g.b[6 - s]), { demp, styrke: .7 }); h.sving(s); } }); let felt = felt0();
    const velg = x => { a = x; const g = GREP.grep(a); felt.akkord(g); h.grep(g, { ms: 220 }); rad.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.n === a)); };
    l.forEach(x => { const b = knapp(GREP.vis(x), "", () => velg(x)); b.dataset.n = x; rad.append(b); }); const db = knapp("Demp med hånda", "bryter", () => { demp = !demp; db.setAttribute("aria-pressed", demp); felt.settDemp(demp); }); db.setAttribute("aria-pressed", false); kn.append(db); velg("G"); return () => { h.stopp(); felt.stopp(); };
  }

  const liste = [
    { id: "stem", t: "Stemmeapparat", om: "Hører på gitaren og viser om du skal stramme eller slakke.", ikon: I('<path d="M14 42A19 19 0 0 1 50 42"/><path d="M32 43L40 22"/><circle cx="32" cy="43" r="3" fill="#1d1a2f"/>', "#7fe08a"), start: stem },
    { id: "akkorder", t: "Akkordbok", om: "Alle vanlige akkorder i alle toneartene, også lette grep.", ikon: I('<path d="M18 17H46M18 17V49M27.3 17V49M36.6 17V49M46 17V49M18 28H46M18 39H46" stroke-width="3"/><circle cx="27.3" cy="33" r="4.5" fill="#1d1a2f"/><circle cx="36.6" cy="23" r="4.5" fill="#1d1a2f"/>', "#6cd0ff"), start: akkorder },
    { id: "metronom", t: "Metronom", om: "Holder takten for deg, fra veldig rolig til kjempefort.", ikon: I('<path d="M22 48L27 16H37L42 48Z"/><path d="M32 42L43 17"/>', "#ffb35c"), start: metronom },
    { id: "bytte", t: "Ett-minutts-bytte", om: "Hvor mange ganger rekker du å bytte?", ikon: I('<path d="M18 26H46L39 19M46 39H18L25 46"/>', "#ff9ac2"), start: bytte },
    { id: "rytme", t: "Rytmespill", om: "Slå i takt i ni nivåer.", ikon: I('<path d="M23 44V20L44 16V40"/><ellipse cx="18.5" cy="44" rx="5" ry="4" fill="#1d1a2f"/><ellipse cx="39.5" cy="40" rx="5" ry="4" fill="#1d1a2f"/>', "#b79bff"), start: rytme },
    { id: "gehor", t: "Gehør", om: "Seks lytteleker: opp eller ned, dur eller moll, og herm etter.", ikon: I('<path d="M23 30C20 14 45 13 44 29 43 38 36 38 36 45 35 51 27 51 26 46"/><path d="M29 30C29 23 38 23 37 30"/>', "#ffd84d"), start: gehor },
    { id: "luft", t: "Luftgitar", om: "Velg en akkord og spill fritt på skjermen.", ikon: I('<path d="M19 18V46M27.5 18V46M36 18V46M44.5 18V46" stroke-width="3"/><path d="M12 24Q32 34 52 24" stroke-width="5"/>', "#5fd8c4"), start: luft },
    { id: "dagbok", t: "Øvedagbok", om: "Minutter, dager på rad og alt du kan.", ikon: I('<path d="M18 16H42Q46 16 46 20V48H22Q18 48 18 44Z"/><path d="M25 26H39M25 34H35"/>', "#ff8f7a"), start: dagbok }
  ];
  return { liste, STEMMINGER, hent: id => liste.find(x => x.id === id) };
})();
if (typeof window !== "undefined") window.VERKTOY = VERKTOY;
