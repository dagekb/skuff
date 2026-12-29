/* ============================================================
   Pianoboka: konsert for familien (eieren 29. desember 2026)

     KONSERT.lag(el, app)          #konsert: programmet settes sammen
     KONSERT.spill(el, app)        #konsert/spill: scenen, sang for sang, med applaus. Svarer med en funksjon som rydder opp.
     KONSERT.program(el, app)      #konsert/program: plakaten til utskrift
     KONSERT.noter(el, app)        #konsert/noter: notene til alle sangene til utskrift

   Programmet ligger i S.konsert = { l: "id id id", navn, hvem, naar }, bare tekst, så to enheter kan flettes (det som er endret sist, gjelder).
   Sangene spilles som i Sangboka («Vent på meg»), og stjernene teller der.
   ============================================================ */
const KONSERT = (() => {
  const esc = OVELSE.esc, MAKS = 12, STD = "Pianokonsert", tilf = OVELSE.tilf;
  const PUB = [["cat", "#ff9a1f"], ["panda", "#ffffff"], ["frog", "#3cc46b"], ["fox", "#ff7a2f"], ["owl", "#9b7653"], ["pig", "#ffa3c8", "#ff7aa8"], ["dog", "#e0b07a", "#8a5a32"], ["bunny", "#ffffff"], ["mouse", "#c9c3dc"]];
  const liste = app => String(app.S.konsert.l || "").split(" ").filter(id => SANGER[id]).slice(0, MAKS);
  const lagre = (app, l) => app.endre(d => { d.konsert.l = l.join(" "); });
  const felt = (app, k, std = "") => String(app.S.konsert[k] === undefined ? std : app.S.konsert[k]).trim(), navnet = app => felt(app, "navn") || STD, hvem = app => felt(app, "hvem", app.S.name || "");
  // Den utgaven som ble spilt sist, ellers den med flest stjerner, ellers melodien
  function beste(app, grunn) { const v = app.utgaver({ grunn }).map(x => x[0]), S = app.S; return v.slice().sort((a, b) => (S.spilt[b] || 0) - (S.spilt[a] || 0) || (S.sanger[b] || 0) - (S.sanger[a] || 0) || v.indexOf(a) - v.indexOf(b))[0]; }

  /* ---------- Sett sammen programmet ---------- */
  function lag(el, app) {
    let sok = "";
    el.innerHTML = `<h1 class="sidet">Konsert</h1><p class="lead">Velg sanger, og spill dem etter hverandre for familien</p>
      <section class="kort kprog"><h2>Programmet</h2><ol id="kList"></ol><div class="kstart"><a class="big" id="kSpill" href="#konsert/spill">${OVELSE.IKON.hor}<span>Start konserten</span></a><a class="pill" id="kPlakat" href="#konsert/program">${OVELSE.IKON.skriv}<span>Skriv ut plakaten</span></a><a class="pill" id="kNoter" href="#konsert/noter">${OVELSE.IKON.skriv}<span>Skriv ut notene</span></a></div></section>
      <section class="kort"><h2>Legg til sanger</h2><div class="sokb"><input type="search" id="sok" placeholder="Finn en sang" aria-label="Finn en sang å legge til" autocomplete="off" enterkeyhint="search"></div><div id="kValg"></div></section>
      <section class="kort"><h2>Plakaten</h2><div class="kfelt"><label class="fld"><span>Navn på konserten</span><input data-k="navn" maxlength="40" autocomplete="off" placeholder="${STD}" value="${esc(felt(app, "navn"))}"></label><label class="fld"><span>Hvem spiller</span><input data-k="hvem" maxlength="40" autocomplete="off" value="${esc(hvem(app))}"></label><label class="fld"><span>Når og hvor (hvis dere vil)</span><input data-k="naar" maxlength="60" autocomplete="off" placeholder="Søndag klokka 17 i stua" value="${esc(felt(app, "naar"))}"></label></div></section>`;
    const q = s => el.querySelector(s);
    function program() {
      const l = liste(app); q("#kList").innerHTML = l.length ? l.map((id, i) => {
        const s = SANGER[id], ut = app.utgaver(s), t = app.tittel(s.grunn);
        return `<li data-i="${i}"><b class="knr">${i + 1}</b><span class="kt"><b>${esc(t)}</b><select aria-label="Hvordan skal ${esc(t)} spilles?">${ut.map(([u, n]) => `<option value="${u}"${u === id ? " selected" : ""}>${esc(n)}, nivå ${SANGER[u].niva}</option>`).join("")}</select></span><span class="kkn"><button type="button" data-f="-1" aria-label="Flytt ${esc(t)} opp"${i ? "" : " disabled"}>↑</button><button type="button" data-f="1" aria-label="Flytt ${esc(t)} ned"${i < l.length - 1 ? "" : " disabled"}>↓</button><button type="button" data-f="0" aria-label="Ta bort ${esc(t)}">✕</button></span></li>`;
      }).join("") : `<li class="ktom">Ingen sanger ennå. Trykk på en sang under, så kommer den inn her.</li>`;
      for (const i of ["#kSpill", "#kPlakat", "#kNoter"]) q(i).classList.toggle("av", !l.length);
    }
    function valg() {
      const med = new Set(liste(app).map(i => SANGER[i].grunn)), alle = app.sanger(), br = l => l.map(g => `<button type="button" class="kbr" data-g="${g}"${med.has(g) ? " disabled" : ""}><b aria-hidden="true">${med.has(g) ? "✓" : "+"}</b> ${esc(app.tittel(g))}</button>`).join(""), gr = (t, l) => (l.length ? `<h3>${t}</h3><div class="kbrs">${br(l)}</div>` : "");
      const s = sok.trim().toLowerCase(); if (s) { const l = alle.filter(g => (app.tittel(g) + " " + SANGER[app.utgaver({ grunn: g })[0][0]].o).toLowerCase().includes(s)); q("#kValg").innerHTML = l.length ? gr(l.length > 24 ? "De første 24" : "Treff", l.slice(0, 24)) : `<p class="tom">Fant ingen sanger med «${esc(sok)}».</p>`; return; }
      const fav = alle.filter(app.erFav), sist = app.spiltSist(8).map(x => x.grunn).filter(g => !fav.includes(g));
      q("#kValg").innerHTML = gr("Favoritter", fav) + gr("Spilt sist", sist) + (fav.length || sist.length ? "" : `<p class="tom">Søk etter en sang. Sangene du gir hjerte i Sangboka, kommer også her.</p>`);
    }
    const nytt = () => { program(); valg(); };
    q("#kList").addEventListener("click", e => { const b = e.target.closest("[data-f]"); if (!b) return; const l = liste(app), i = +b.closest("li").dataset.i, f = +b.dataset.f; if (!f) l.splice(i, 1); else l.splice(i + f, 0, l.splice(i, 1)[0]); lagre(app, l); nytt(); });
    q("#kList").addEventListener("change", e => { const l = liste(app); l[+e.target.closest("li").dataset.i] = e.target.value; lagre(app, l); });
    q("#kValg").addEventListener("click", e => { const b = e.target.closest("[data-g]"); if (!b) return; const l = liste(app); if (l.length >= MAKS) { app.beskjed(`Programmet er fullt. Det er plass til ${MAKS} sanger.`); return; } lagre(app, [...l, beste(app, b.dataset.g)]); nytt(); });
    q("#sok").oninput = e => { sok = e.target.value; valg(); };
    q(".kfelt").addEventListener("input", e => { const k = e.target.dataset.k; if (k) app.endre(d => { d.konsert[k] = e.target.value; }); });
    el.addEventListener("click", el._kav = e => { const a = e.target.closest(".av"); if (a) { e.preventDefault(); app.beskjed("Legg til en sang først."); } }); nytt();
    return () => el.removeEventListener("click", el._kav);
  }

  /* ---------- Scenen ---------- */
  function spill(el, app) {
    const l = liste(app); if (!l.length) { location.hash = "#konsert"; return null; }
    let i = 0, stopp = null, klapp = null, dod = false; const gjort = new Set(), slutt = () => { if (stopp) stopp(); stopp = null; if (klapp) klapp(); klapp = null; }, T = id => app.tittel(SANGER[id].grunn);
    // En scene med teppe, dyr i salen og en plakat i midten. knapper: [[tekst, klasse, funksjon]]
    function scene(html, knapper, { teppe = false, jubel = false } = {}) {
      slutt(); LYTT.av(); el.innerHTML = `<div class="leksjon kscene${jubel ? " jubel" : ""}${teppe ? " teppe" : ""}"><a class="pill til kut" href="#konsert" aria-label="Avslutt konserten"><b aria-hidden="true">✕</b><span> Avslutt</span></a><i class="kg v"></i><i class="kg h"></i><i class="kkappe"></i><div class="kmidt"><div class="kplak">${html}</div><div class="kknapper"></div></div><div class="kpub" aria-hidden="true">${PUB.map(([k, c, c2], n) => `<span style="--n:${n}">${TEGN.dyr(k, c, c2)}</span>`).join("")}</div></div>`;
      const r = el.querySelector(".kknapper"); knapper.forEach(([t, k, f]) => { const b = document.createElement("button"); b.type = "button"; b.className = "big " + (k || ""); b.innerHTML = t; b.onclick = f; r.append(b); }); if (r.firstChild) r.firstChild.focus({ preventScroll: true });
      if (teppe) requestAnimationFrame(() => requestAnimationFrame(() => { const s = el.querySelector(".kscene"); if (s) s.classList.remove("teppe"); }));
    }
    const punkter = () => `<div class="kpkt" aria-label="${gjort.size} av ${l.length} sanger er spilt">${l.map((_, n) => `<i class="${gjort.has(n) ? "ok" : n === i ? "naa" : ""}"></i>`).join("")}</div>`;
    const hv = hvem(app);
    function start() {
      i = 0; gjort.clear();
      scene(`<h1>${esc(navnet(app))}</h1>${hv ? `<p class="khv">med ${esc(hv)}</p>` : ""}<ol class="kpl">${l.map(id => `<li>${esc(T(id))}</li>`).join("")}</ol>`, [["Start konserten", "", () => { app.vaaken(); neste(); }]], { teppe: true });
      TALE.selv("Velkommen til konserten!"); // aldri navn eller egne ord: noen stemmer sender teksten ut av enheten
    }
    function neste() {
      const id = l[i], s = SANGER[id];
      scene(`<small>Nummer ${i + 1} av ${l.length}</small><h1>${esc(T(id))}</h1><p class="ko">${esc(s.o)}</p>${punkter()}`, [["Spill", "", () => sang(id)], ...(l.length > 1 ? [["Hopp over", "alt", () => videre()]] : [])]);
      TALE.selv(`Nummer ${i + 1}. ${T(id)}.`);
    }
    function sang(id) {
      slutt(); const s = SANGER[id], b = app.ramme(T(id), `${esc(navnet(app))} · nummer ${i + 1} av ${l.length}`, "#konsert"); b.innerHTML = "<div></div>";
      stopp = OVELSE.start(b.firstChild, { type: "spill", s: id, del: -1, si: "Nå er det din tur. Publikum gleder seg!" }, app.ctx(app.barnetsKap(), st => { app.sangFerdig(id, st); gjort.add(i); bravo(); }, { sang: true, kjent: true, igang: () => app.merkSpilt(id) }));
    }
    function bravo() {
      const siste = i >= l.length - 1; if (siste) { finale(); return; }
      scene(`<h1>${tilf(["Bravo!", "Så flott!", "Nydelig!", "Kjempebra!"])}</h1><p class="khv">Publikum klapper. Reis deg og bukk!</p>${punkter()}<p class="ko">Neste er «${esc(T(l[i + 1]))}».</p>`, [["Neste sang", "", videre]], { jubel: true });
      klapp = PIANO.applaus(4.5); app.konfetti(); TALE.selv("Bravo!");
    }
    function videre() { if (i >= l.length - 1) { finale(); return; } i++; neste(); }
    function finale() {
      const n = gjort.size; i = l.length;
      scene(`<div class="kblomst" aria-hidden="true">💐</div><h1>Takk for musikken!</h1><p class="khv">${hv ? esc(hv) + " spilte" : "Du spilte"} ${n} ${n === 1 ? "sang" : "sanger"}. Alle reiser seg og klapper!</p><ol class="kpl">${l.map((id, k) => `<li class="${gjort.has(k) ? "ok" : ""}">${esc(T(id))}</li>`).join("")}</ol>`, [["Ferdig", "", () => { location.hash = "#konsert"; }], ["Spill konserten igjen", "alt", start]], { jubel: n > 0 });
      if (!n) return; klapp = PIANO.applaus(8); app.konfetti(); setTimeout(() => { if (!dod) app.konfetti(); }, 1800); TALE.selv("Bravo! Takk for musikken!");
    }
    start(); return () => { dod = true; slutt(); app.sov(); };
  }

  /* ---------- Utskrift ---------- */
  function plakat(app) {
    const l = liste(app), hv = hvem(app), naar = felt(app, "naar");
    return `<article class="papir plakat"><div class="pinn"><div class="pl${l.length > 7 ? " mange" : l.length < 6 ? " faa" : ""}"><div class="plbilde">${TEGN.forside()}</div><h1>${esc(navnet(app))}</h1>${hv ? `<p class="plhv">med ${esc(hv)}</p>` : ""}${naar ? `<p class="plnaar">${esc(naar)}</p>` : ""}<h2>Program</h2><ol>${l.map(id => { const s = SANGER[id]; return `<li><b>${esc(app.tittel(s.grunn))}</b><small>${esc(s.o)}</small></li>`; }).join("")}</ol></div></div></article>`;
  }
  const ark = noter => (el, app) => { if (!liste(app).length) { location.hash = "#konsert"; return; } UTSKRIFT.vis(el, app, { sanger: noter ? liste(app) : [], forside: noter ? "" : plakat(app), tilbake: "#konsert", navn: `${navnet(app)} – ${noter ? "noter" : "program"}`, fast: true }); };
  return { lag, spill, program: ark(false), noter: ark(true) };
})();
