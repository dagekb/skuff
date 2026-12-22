/* ============================================================
   Før du reiser, og når du kommer hjem

   Livsplanleggeren vet hvilke dager man er borte (LIVSPLAN i
   /livsplanleggeren/js/kalender.js). Er man borte to dager eller mer:

   Før avreise: hva i kjøleskapet går ut mens huset står tomt, hvilke
   middager kan bruke det de kveldene som er igjen, og hva kan fryses.
   Rundt hjemkomst: en kort liste til første middag og frokost, pluss
   basisvarer som mangler, eller en middag som alt ligger i fryseren.

   Handlekurven er en del av den vanlige handlelisten for uken: krysser
   man av her, er varen krysset av der også.
   ============================================================ */
const REISE = (() => {
  const L = LAGER;
  const VARSEL = 5;      // dager før avreise kortet vises
  const LANGT = 45;      // så langt frem letes det etter hjemkomsten

  function borte(d) {
    if (typeof LIVSPLAN === "undefined") return false;
    const uke = state.weeks[ukeKey(mandag(d))], dag = uke && uke.days && uke.days[(d.getDay() + 6) % 7];
    return LIVSPLAN.status(d).borte && !(dag && dag.likevel);
  }

  /* Turen som pågår eller den neste: { fra, til, hjem, dager, erBorte }. null hvis ingen er nær.
     Etter hjemkomst er turen med én dag til, så man kan handle. */
  function tur() {
    const i = L.iDag();
    let fra = null;
    if (borte(i)) { fra = i; while (borte(L.pluss(fra, -1)) && L.dagerTil(L.iso(fra)) > -LANGT) fra = L.pluss(fra, -1); }
    else if (borte(L.pluss(i, -1))) { fra = L.pluss(i, -1); while (borte(L.pluss(fra, -1)) && L.dagerTil(L.iso(fra)) > -LANGT) fra = L.pluss(fra, -1); }
    // Kom man hjem i dag fra en tur på minst to dager, gjelder den. Ellers den neste.
    if (fra) { const t = fyll(fra); if (t && t.dager >= 2) return t; }
    for (let k = 1; k <= VARSEL; k++) {
      const d = L.pluss(i, k);
      if (borte(d) && !borte(L.pluss(d, -1))) { const t = fyll(d); if (t.dager >= 2) return t; k += t.dager; }
    }
    return null;
  }
  function fyll(fra) {
    let til = fra, n = 1;
    while (n < LANGT && borte(L.pluss(til, 1))) { til = L.pluss(til, 1); n++; }
    return { fra, til, hjem: L.pluss(til, 1), dager: n, start: L.dagerTil(L.iso(fra)), igjen: L.dagerTil(L.iso(L.pluss(til, 1))) };
  }

  /* ---------- Før avreise ---------- */

  // Det som går ut før man er hjemme igjen, og som planen ikke bruker før avreise.
  function gaarUt(t) {
    const hjem = L.iso(t.hjem), fra = L.iso(t.fra);
    return state.lager.filter(v => v.sted !== "frys" && v.dato && v.dato < hjem).map(v => {
      const p = v.slag === "vare" && v.ing ? L.planFor(v) : { bruk: [], rest: v.mengde };
      const brukt = p.bruk.filter(b => b.dato < fra).reduce((s, b) => s + b.q, 0);
      return { v, rest: v.mengde - brukt, brukt };
    }).filter(x => !L.null0(x.rest, x.v.enhet) && x.rest > x.v.mengde * 0.2).sort((a, b) => a.v.dato.localeCompare(b.v.dato));
  }

  /* Middager for kveldene som er igjen, valgt én for én: hver ny middag tar det de andre ikke har brukt.
     Kvelder der planen alt bruker det som går ut, får stå. */
  function middager(t, ute) {
    const ut = [], igjen = {};
    ute.forEach(x => { if (x.v.ing && x.v.slag === "vare") igjen[x.v.id] = x.rest; });
    if (!Object.keys(igjen).length) return ut;
    const valgt = new Set();
    for (let k = Math.max(0, t.start - 3); k < t.start; k++) {
      const d = L.pluss(L.iDag(), k), mon = mandag(d), i = (d.getDay() + 6) % 7, uke = state.weeks[ukeKey(mon)], dag = uke && uke.days && uke.days[i];
      if (borte(d) || !dag || L.erLaget(dag, "middag") || L.fraLager(dag, "middag")) continue;
      const per = {};
      state.lager.forEach(v => {
        if (!v.ing || v.slag !== "vare") return;
        if (v.dato && v.sted !== "frys" && v.dato < L.iso(d)) return;      // gått ut før den kvelden
        const fri = igjen[v.id] || 0;
        (per[v.ing] = per[v.ing] || []).push({ mengde: v.mengde, hel: v.mengde, fri, hast: fri > 0 ? 1 : null });
      });
      for (const id in per) per[id].sort((a, b) => b.fri - a.fri);
      const p = PERS(i, mon);
      const l = OPPSKRIFTER.concat(state.custom).filter(r => r.type === "vanlig" && r.slots.includes("middag") && !valgt.has(r.id) && L.lovlig(r))
        .map(r => L.vurder(r, p, per)).filter(x => x.hast >= 9).sort((a, b) => b.poeng - a.poeng);
      if (!l.length) break;
      const x = l[0];
      if (dag.middag === x.r.id) continue;
      valgt.add(x.r.id);
      ingFor(x.r).forEach(([id, q]) => {
        let n = q * p;
        state.lager.forEach(v => { if (v.ing === id && igjen[v.id] > 0 && n > 0 && v.dato >= L.iso(d)) { const tatt = Math.min(igjen[v.id], n); igjen[v.id] -= tatt; n -= tatt; } });
      });
      ut.push({ dato: L.iso(d), x, naa: oppskrift(dag.middag) });
    }
    return ut;
  }

  function forInn(t) {
    const ute = gaarUt(t), m = middager(t, ute), kan = ute.filter(x => LAGER_UI.kanFryses(x.v) && L.dagerTil(x.v.dato) >= 0);
    const reise = `Du er borte fra ${LAGER_UI.dagTekst(L.iso(t.fra))} og er hjemme igjen ${DAGNAVN[(t.hjem.getDay() + 6) % 7].toLowerCase()} ${datoStr(t.hjem)}.`;
    if (!L.iBruk()) return `<p>${reise} Legg det du har i kjøleskapet inn i matlageret, så ser du hva som må brukes opp eller fryses før du drar.</p>
      <div class="tb-knapper"><button class="primar" onclick="LAGER_UI.gaaTil()">🧊 Åpne matlageret</button></div>`;
    if (!ute.length) return `<p>${reise} Ingenting du har lagt inn i matlageret, går ut mens du er borte. ✓</p>`;
    return `<p>${reise} Dette går ut før du er hjemme igjen, og planen bruker det ikke:</p>
      <ul class="vareliste">${ute.map(({ v, rest }) => LAGER_UI.varerad(Object.assign({}, v, { mengde: rest }), () => `${LAGER_UI.kanFryses(v) && L.dagerTil(v.dato) >= 0 ? `<button onclick="LAGER_UI.frys('${v.id}')">❄️ Frys</button>` : ""}<button onclick="LAGER_UI.bruktOpp('${v.id}')">✓ Spist</button>${L.dagerTil(v.dato) < 0 ? `<button onclick="LAGER_UI.kastet('${v.id}')" aria-label="${esc(v.navn)} er kastet">🗑️</button>` : ""}`)).join("")}</ul>
      ${kan.length > 1 ? `<div class="tb-knapper"><button onclick="REISE.frysAlt()">❄️ Frys alt som tåler det (${kan.length})</button></div>` : ""}
      ${m.length ? `<p class="kj-under">Middager før du drar, som bruker det opp</p><ul class="rettliste">${m.map(f => `<li><div class="vl-tekst"><strong>${LAGER_UI.dagTekst(f.dato).replace(/^./, c => c.toUpperCase())}: ${esc(f.x.r.navn)}</strong>
        <span class="liten">${esc(LAGER_UI.redderTekst(f.x))}${f.naa ? `. Bytter ut ${esc(f.naa.navn)}` : ""}</span></div>
        <div class="vl-knapper"><button onclick="visOppskrift('${f.x.r.id}')" aria-label="Se oppskriften">📖</button><button class="primar" onclick="LAGER_UI.leggIPlan('${f.dato}', '${f.x.r.id}', 'middag')">Sett opp</button></div></li>`).join("")}</ul>` : ""}
      ${ute.some(x => !LAGER_UI.kanFryses(x.v) && L.dagerTil(x.v.dato) >= 0) ? `<p class="liten">Resten passer til en matpakke på reisen, eller til en nabo.</p>` : ""}`;
  }
  function frysAlt() {
    const t = tur();
    if (!t) return;
    L.ta();
    const l = gaarUt(t).filter(x => LAGER_UI.kanFryses(x.v) && L.dagerTil(x.v.dato) >= 0);
    l.forEach(x => L.flytt(x.v.id, "frys", x.rest));
    L.ferdig(`${l.length} varer ligger nå i fryseren.`);
  }

  /* ---------- Hjemkomsten ---------- */

  /* Det som trengs den første kvelden og neste morgen. Finnes det en ukeplan, er det den som gjelder. */
  function kurv(t) {
    const d = t.hjem, mon = mandag(d), i = (d.getDay() + 6) % 7, uke = state.weeks[ukeKey(mon)];
    const neste = L.pluss(d, 1), nMon = mandag(neste), nI = (neste.getDay() + 6) % 7, nUke = state.weeks[ukeKey(nMon)];
    const dag = uke && uke.days && uke.days[i], nDag = nUke && nUke.days && nUke.days[nI];
    const middag = dag && !dag.slettet && oppskrift(dag.middag), frokost = nDag && !nDag.slettet && !borte(neste) && oppskrift(nDag.frokost);
    const rest = dag && L.fraLager(dag, "middag");
    const behov = {}, til = {};
    const legg = (r, p, tekst) => ingFor(r).forEach(([id, q]) => { if (L.erKrydder(id)) return; behov[id] = (behov[id] || 0) + q * p; (til[id] = til[id] || new Set()).add(tekst); });
    if (middag && !rest && !L.erLaget(dag, "middag")) legg(middag, PERS(i, mon), "middag");
    if (frokost && !L.erLaget(nDag, "frokost")) legg(frokost, PERS(nI, nMon), "frokost");
    else if (!frokost) { const p = PERS(nI, nMon); [["grovbrod", 2], ["gulost", 2], ["melk", 2]].forEach(([id, q]) => { behov[id] = (behov[id] || 0) + q * p; (til[id] = til[id] || new Set()).add("frokost"); }); }
    for (const id in state.basis) { behov[id] = (behov[id] || 0) + state.basis[id]; (til[id] = til[id] || new Set()).add("basisvare"); }
    const hjem = L.iso(d), rader = [], key = ukeKey(mon), checked = uke && uke.checked || {};
    for (const id in behov) {
      const har = state.lager.filter(v => v.ing === id && v.slag === "vare" && (v.sted === "frys" || !v.dato || v.dato >= hjem || v.uke === key)).reduce((s, v) => s + v.mengde, 0);
      const kjop = Math.max(0, behov[id] - har), k = uke && uke.kjopt && uke.kjopt[id];
      if (L.null0(kjop, INGREDIENSER[id].enhet) && !(checked[id] && k)) continue;
      rader.push({ id, kjop, kjopt: L.null0(kjop, INGREDIENSER[id].enhet), til: [...til[id]] });
    }
    rader.sort((a, b) => (INGREDIENSER[a.id].kat + INGREDIENSER[a.id].navn).localeCompare(INGREDIENSER[b.id].kat + INGREDIENSER[b.id].navn, "nb"));
    return { t, mon, i, dag, middag, rest, frokost, rader };
  }
  function hjemInn(t) {
    const k = kurv(t), frys = L.ferdigmat().filter(v => v.sted === "frys");
    const naar = t.igjen === 0 ? "i dag" : t.igjen === 1 ? "i morgen" : DAGNAVN[(t.hjem.getDay() + 6) % 7].toLowerCase();
    const middag = k.rest ? `Middagen er alt klar: ${esc(k.rest.navn)}.` : k.middag ? `Første middag er <button class="lenkeknapp" onclick="visOppskrift('${k.middag.id}')">${esc(k.middag.navn)}</button>.` : "Det er ikke satt opp noen middag den dagen.";
    return `<p>Du er hjemme ${naar}. ${middag}</p>
      ${frys.length && !k.rest && k.dag ? `<p class="kj-under">Slipp å handle middag: ta noe fra fryseren</p><ul class="vareliste">${frys.slice(0, 3).map(v => LAGER_UI.varerad(v, v => `<button class="primar" onclick="REISE.fraFrys('${v.id}')">Bruk denne</button>`)).join("")}</ul>` : ""}
      ${k.rader.length ? `<p class="kj-under">Hjemkomstkurven</p><ul class="kurv">${k.rader.map(r => `<li class="${r.kjopt ? "krysset" : ""}"><label><input type="checkbox" ${r.kjopt ? "checked" : ""} onchange="REISE.kryss('${r.id}')"><span class="hl-navn">${esc(VARER.rent(r.id))}</span></label>
        <span class="liten">${r.til.join(" og ")}</span><span class="hl-mengde">${r.kjopt ? "" : VARER.mengde(r.kjop, INGREDIENSER[r.id].enhet)}</span></li>`).join("")}</ul>
        <div class="tb-knapper"><button onclick="REISE.del()">📤 Send listen</button>${k.middag || state.weeks[ukeKey(k.mon)] ? `<button onclick="REISE.tilListen()">🛒 Hele handlelisten</button>` : ""}</div>`
        : `<p>Du har alt du trenger til første kveld og morgen. ✓</p>`}`;
  }
  function kryss(id) {
    const t = tur();
    if (!t) return;
    const mon = mandag(t.hjem), key = ukeKey(mon), uke = state.weeks[key];
    const rad = kurv(t).rader.find(r => r.id === id);
    if (!rad) return;
    if (!uke) {
      // Ingen plan for uken ennå: legg varen rett i lageret.
      const sted = L.forslagSted(id);
      L.leggInn({ ing: id, navn: VARER.rent(id), mengde: L.kjopMengde(id, rad.kjop), sted, dato: L.forslagDato(id, sted) });
    } else if (rad.kjopt) {
      const k = uke.kjopt && uke.kjopt[id];
      if (k) { (k.l || []).forEach(L.fjern); delete uke.kjopt[id]; }
      uke.checked[id] = false;
    } else {
      uke.checked = uke.checked || {}; uke.kjopt = uke.kjopt || {};
      // Kjøp nok til hele ukeplanen når varen står på den vanlige listen også.
      const hl = L.handleliste(uke, mon).rader[id], sted = L.forslagSted(id), q = L.kjopMengde(id, Math.max(rad.kjop, hl ? hl.kjop : 0));
      const v = L.leggInn({ ing: id, navn: VARER.rent(id), mengde: q, sted, dato: L.forslagDato(id, sted), uke: key }, { sammen: false });
      const k = uke.kjopt[id] || (uke.kjopt[id] = { m: 0, l: [] });
      k.m = L.rund(k.m + q); k.l.push(v.id);
      uke.checked[id] = true;
    }
    lagre(); render();
  }
  function tekst(t) {
    return "Handle til hjemkomst:\n" + kurv(t).rader.filter(r => !r.kjopt).map(r => `${VARER.rent(r.id)}: ${VARER.mengde(r.kjop, INGREDIENSER[r.id].enhet)}`).join("\n");
  }
  function del() {
    const t = tur();
    if (!t) return;
    const s = tekst(t);
    if (navigator.share) { navigator.share({ text: s }).catch(() => {}); return; }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(s).then(() => visToast("Listen er kopiert."), () => visToast("Fikk ikke kopiert listen."));
    else visToast("Nettleseren kan ikke dele listen.");
  }
  function tilListen() {
    const t = tur();
    if (t) { visMandag = mandag(t.hjem); huskUke(); }
    aktivFane = "handleliste"; state.fane = aktivFane; lagre(); render(); window.scrollTo(0, 0);
  }
  function fraFrys(id) {
    const t = tur(), v = L.finn(id);
    if (!t || !v) return;
    L.ta();
    if (L.settFra(mandag(t.hjem), (t.hjem.getDay() + 6) % 7, "middag", v)) L.ferdig(`${v.navn} er middagen når du kommer hjem.`);
  }

  /* ---------- Radene i kortet øverst i ukeplanen ---------- */

  function rader(rad) {
    const t = tur();
    if (!t) return [];
    if (t.start > 0) {
      const n = L.iBruk() ? gaarUt(t).length : 0;
      return [rad("reise", "🧳", `Du reiser ${LAGER_UI.dagTekst(L.iso(t.fra))}${n ? `: ${n} ${n === 1 ? "vare" : "varer"} må brukes eller fryses` : ""}`, forInn(t), n ? "viktig" : "")];
    }
    if (t.igjen <= 1) return [rad("hjem", "🏠", t.igjen === 0 ? "Velkommen hjem! Her er det du trenger" : "Hjem i morgen: hjemkomstkurven", hjemInn(t), "")];
    return [];
  }

  return { tur, gaarUt, middager, kurv, rader, frysAlt, kryss, del, tilListen, fraFrys };
})();
