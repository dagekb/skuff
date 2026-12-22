/* ============================================================
   Matlageret på skjermen: fanen «Lager», dialogene, kortet øverst i
   ukeplanen og bitene i handlelisten og oppskriftene.

   Regnestykkene ligger i lager.js. Alt som er skrevet av brukeren
   (navn på varer) går gjennom esc() før det settes inn i siden.
   ============================================================ */
const LAGER_UI = (() => {
  const SLOTVALG = { middag: "🍽️ Middag", kvelds: "🌙 Lunsj og kvelds", frokost: "🌅 Frokost", smoothie: "🥤 Smoothie", dessert: "🍰 Dessert" };
  // Vises som hurtigknapper til man har brukt lageret en stund. Da er det ens egne vaner som teller.
  const VANLIGE = ["melk", "egg", "grovbrod", "gulost", "smor", "kjottdeig", "kyllingfilet", "laksefilet", "gulrot", "potet", "lok", "banan", "tomat", "agurk", "yoghurt", "pasta"];
  const BASISFORSLAG = { melk: 3, egg: 4, grovbrod: 4, smor: 5, gulost: 8, lok: 1, hvitlok: 2, pasta: 200, ris: 2, hermtomat: 1, olivenolje: 3, havregryn: 3 };

  let stedFilter = "alle", rettFilter = "middag", rettAntall = 4;
  const apne = new Set(), lukkede = new Set();   // det man selv har åpnet og lukket
  let slapp = null;       // kalles når dialogen lukkes (kameraet slås av)

  const L = LAGER;
  function $(id) { return document.getElementById(id); }
  function modal(html, vedLukk) {
    lukket();
    $("modal-innhold").innerHTML = html;
    $("modal-overlay").hidden = false;
    $("modal-overlay").scrollTop = 0;
    slapp = vedLukk || null;
  }
  function lukket() { if (slapp) { const f = slapp; slapp = null; f(); } }

  /* ---------- Tekst ---------- */

  function dagTekst(iso) {
    const n = L.dagerTil(iso);
    if (n === 0) return "i dag";
    if (n === 1) return "i morgen";
    if (n === -1) return "i går";
    const d = L.fraIso(iso);
    return n > 1 && n < 7 ? DAGNAVN[(d.getDay() + 6) % 7].toLowerCase() : datoStr(d);
  }
  function datoTekst(v) {
    if (!v.dato) return "uten dato";
    const n = L.dagerTil(v.dato);
    if (v.sted === "frys") return n < 0 ? "bør brukes snart" : n <= 60 ? `god til ${datoStr(L.fraIso(v.dato))}` : `god i ca. ${Math.round(n / 30)} mnd`;
    if (n < 0) return n === -1 ? "gikk ut i går" : `gikk ut ${datoStr(L.fraIso(v.dato))}`;
    return n === 0 ? "går ut i dag" : n === 1 ? "går ut i morgen" : n < 14 ? `${n} dager igjen` : `til ${datoStr(L.fraIso(v.dato))}`;
  }
  function grad(v) {
    if (!v.dato) return "ro";
    const n = L.dagerTil(v.dato);
    if (v.sted === "frys") return n < 0 ? "snart" : "ro";
    return n < 0 ? "ute" : n <= 1 ? "haster" : n <= L.SNART ? "snart" : "ok";
  }
  function bilde(v) {
    const b = v.ing && typeof MATBILDER !== "undefined" && MATBILDER[v.ing];
    const emoji = v.slag !== "vare" ? "🍲" : v.ing ? KATEGORI_EMOJI[INGREDIENSER[v.ing].kat] || "🍽️" : "📦";
    return b && v.slag === "vare" ? `<span class="lv-bilde"><img src="${b[0]}" alt="" loading="lazy" onerror="this.parentElement.textContent='${emoji}'"></span>` : `<span class="lv-bilde">${emoji}</span>`;
  }
  function navneliste(ids, maks) {
    const n = ids.map(id => VARER.rent(id).toLowerCase());
    return n.length > maks ? n.slice(0, maks).join(", ") + ` og ${n.length - maks} til` : n.length > 1 ? n.slice(0, -1).join(", ") + " og " + n[n.length - 1] : n[0] || "";
  }
  function manglerTekst(m) {
    if (!m.length) return "du har alt";
    return (m.length <= 3 ? "mangler bare " : "mangler ") + navneliste(m.map(x => x.id), 4);
  }

  /* ---------- Biter til de andre visningene ---------- */

  function vurder(r, pers) { return L.vurder(r, pers || PERS(), L.perVare(state.lager, L.iDag())); }
  function harLinje(r, pers) {
    if (!L.iBruk()) return "";
    const x = vurder(r, pers), tot = ingFor(r).filter(([id]) => INGREDIENSER[id] && !L.erKrydder(id)).length;
    if (x.andel <= 0) return "";
    return `<span class="har-linje ${x.mangler.length ? "" : "alt"}">🧊 ${x.mangler.length ? `Har ${tot - x.mangler.length} av ${tot} varer, ${esc(manglerTekst(x.mangler))}` : "Du har alt du trenger"}</span>`;
  }
  function ingMerke(id, q) {
    if (!L.iBruk()) return "";
    const har = state.lager.filter(v => v.ing === id && v.slag === "vare").reduce((s, v) => s + v.mengde, 0);
    if (!har) return "";
    const enhet = INGREDIENSER[id].enhet, nok = L.null0(q - har, enhet);
    return `<span class="ing-har ${nok ? "nok" : ""}" title="Ligger i matlageret">${nok ? "✓ har" : "har " + VARER.mengde(har, enhet)}</span>`;
  }

  // Under et måltid i ukeplanen: hva som må kjøpes, og hva som må opp av fryseren.
  function maaltidLinje(i, slot) {
    if (!L.iBruk() || L.erForbi(visMandag)) return "";
    const dato = dagDato(visMandag, i);
    if (dato < L.iDag()) return "";
    const m = L.sim(visMandag, 0).maaltid[L.iso(dato) + "|" + slot] || (L.erNaaUke(visMandag) ? L.simFram().maaltid[L.iso(dato) + "|" + slot] : null);
    if (!m) return "";
    const viktig = m.filter(x => !L.erKrydder(x.id)), mangler = viktig.filter(x => !L.null0(x.mangler, INGREDIENSER[x.id].enhet));
    if (mangler.length === viktig.length) return "";
    return `<p class="m-lager ${mangler.length ? "" : "alt"}">🧊 ${mangler.length ? "Mangler " + esc(navneliste(mangler.map(x => x.id), 3)) : "Har alt"}</p>`;
  }

  function ferdigMaaltid(i, slot, r, rester, laget) {
    const v = rester && L.finn(rester.id), navn = r ? r.navn : rester ? rester.navn : "";
    return `
      <div class="maaltid ${laget ? "er-laget" : "er-rest"}">
        <div class="m-topp">
          <span class="m-slot">${laget ? "✅" : v && v.sted === "frys" ? "❄️" : "🍲"} ${SLOTNAVN[slot]}</span>
          <span class="m-pris">${laget ? (rester ? "Spist" : "Laget") : "Alt laget"}</span>
        </div>
        ${r ? `<button class="m-navn" onclick="visOppskrift('${r.id}', ${i}, '${slot}')">${esc(navn)}</button>` : `<p class="m-navn">${esc(navn)}</p>`}
        ${!laget ? `<p class="m-lager ${v ? "alt" : ""}">${v ? `${v.sted === "frys" ? "❄️ Ligger i fryseren" : "🧊 Ligger i kjøleskapet"}: ${VARER.mengde(v.mengde, v.enhet)}, ${esc(datoTekst(v))}` : "⚠️ Finnes ikke i matlageret lenger"}</p>` : ""}
        <div class="m-knapper">
          ${laget ? `<button onclick="LAGER_UI.angreLaget(${i}, '${slot}')">↩️ Angre</button>`
            : `<button onclick="LAGER_UI.spis(${i}, '${slot}')">✓ Spist</button><button onclick="visBytt(${i}, '${slot}')">🔄 Bytt</button>`}
        </div>
      </div>`;
  }
  function spis(i, slot) {
    L.ta();
    const uke = hentUke(ukeKey(visMandag)), f = uke.days[i].fra[slot];
    L.laget({ mon: visMandag, i, slot, rett: f.rett, lag: PERS(i), rest: 0 });
    L.ferdig(`«${f.navn}» er trukket fra lageret.`);
  }
  function angreLaget(i, slot) {
    L.angreLaget(visMandag, i, slot);
    lagre(); render();
    visToast("Måltidet er ikke merket som laget lenger, og varene er lagt tilbake.");
  }

  // I «Bytt»: rester først, så retter som bruker det som er i lageret.
  function byttDel(i, slot) {
    const rester = L.ferdigmat();
    const slag = slot === "dessert" ? "dessert" : slot;
    const retter = L.ranger(slag, 3, PERS(i)).filter(x => x.andel >= 0.4 || x.hast > 0);
    if (!rester.length && !retter.length) return "";
    return `${rester.length && slot !== "dessert" ? `<h3 class="forslag-tittel">🍲 Ferdig mat du har:</h3><div class="forslagliste">${rester.slice(0, 4).map(v => `
      <button class="forslag-kort" onclick="LAGER_UI.settRest('${v.id}', ${i}, '${slot}')">
        <span class="fk-navn">${v.sted === "frys" ? "❄️" : "🍲"} ${esc(v.navn)}</span>
        <span class="fk-meta"><span class="fk-dekning">${VARER.mengde(v.mengde, v.enhet)}</span><span class="fk-dekning">${esc(datoTekst(v))}</span></span>
      </button>`).join("")}</div>` : ""}
      ${retter.length ? `<h3 class="forslag-tittel">🧊 Bruker det du har:</h3><div class="forslagliste">${retter.map(x => `
      <button class="forslag-kort" onclick="velgByttRett('${x.r.id}')">
        <span class="fk-navn">${TYPEIKON[x.r.type]} ${esc(x.r.navn)}</span>
        <span class="fk-ing">${esc(redderTekst(x))}</span>
      </button>`).join("")}</div>` : ""}`;
  }
  function redderTekst(x) {
    if (!x.redder.length) return manglerTekst(x.mangler).replace(/^./, c => c.toUpperCase());
    // Det man bruker opp, men må ha mer av, nevnes for seg.
    const mer = x.mangler.filter(m => x.redder.includes(m.id)), annet = x.mangler.filter(m => !x.redder.includes(m.id));
    return `Bruker opp ${navneliste(x.redder, 3)}` + (!x.mangler.length ? ", du har alt" : annet.length ? ", " + manglerTekst(annet) : "") + (mer.length ? `. Trenger litt mer ${navneliste(mer.map(m => m.id), 2)}` : "");
  }
  function settRest(id, i, slot) {
    const v = L.finn(id);
    if (!v || !L.settFra(visMandag, i, slot, v)) return;
    lagre(); render(); lukkModal();
    visToast(`${v.navn} er satt opp ${DAGNAVN[i].toLowerCase()}.`);
  }

  /* ---------- Laget ---------- */

  let lg = null;
  function visLaget(i, slot) {
    const uke = hentUke(ukeKey(visMandag)), id = uke && uke.days[i] && uke.days[i][slot];
    if (id) visLagetRett(id, { i, slot });
  }
  // k: { i, slot, mon, pers }. Uten i er retten laget utenom planen.
  function visLagetRett(id, k) {
    k = k || {};
    const mon = k.mon || visMandag, spiser = PERS(k.i === undefined ? (L.iDag().getDay() + 6) % 7 : k.i, k.i === undefined ? mandag(L.iDag()) : mon);
    lg = { id, i: k.i, slot: k.slot, mon, spiser: k.i === undefined && k.pers ? k.pers : spiser, lag: k.pers || spiser, sted: "kjol", rest: null };
    tegnLaget();
  }
  function tegnLaget() {
    const r = oppskrift(lg.id), rest = lg.rest === null ? Math.max(0, lg.lag - lg.spiser) : lg.rest;
    const trekk = ingFor(r).map(([id, q]) => {
      const har = state.lager.filter(v => v.ing === id && v.slag === "vare").reduce((s, v) => s + v.mengde, 0), e = INGREDIENSER[id];
      return e ? { id, navn: VARER.rent(id), q: q * lg.lag, har, enhet: e.enhet } : null;
    }).filter(Boolean);
    const treff = trekk.filter(t => t.har > 0);
    const teller = (navn, felt, verdi, min, enhet) => `<div class="lg-rad"><span>${navn}</span><div class="teller">
      <button onclick="LAGER_UI.lgEndre('${felt}', -0.5)" aria-label="Mindre" ${verdi <= min ? "disabled" : ""}>−</button>
      <output>${VARER.tall(verdi)}${enhet ? " " + enhet : ""}</output>
      <button onclick="LAGER_UI.lgEndre('${felt}', 0.5)" aria-label="Mer">+</button></div></div>`;
    modal(`
      <h2>✓ «${esc(r.navn)}» er laget</h2>
      ${teller("Porsjoner du laget", "lag", lg.lag, 0.5)}
      ${teller("Porsjoner til overs", "rest", rest, 0)}
      ${rest > 0 ? `<div class="lg-rad"><span>Restene skal i</span><div class="typevalg-gruppe">
        ${["kjol", "frys"].map(s => `<button class="valgchip ${lg.sted === s ? "valgt" : ""}" onclick="LAGER_UI.lgSted('${s}')">${L.STEDIKON[s]} ${L.STEDER[s]}</button>`).join("")}</div></div>
        <p class="liten">Rester holder seg i ${L.REST_DAGER} dager i kjøleskapet og omtrent ${Math.round(L.FRYS_DAGER / 30)} måneder i fryseren. Kjøl dem ned så fort du kan.</p>` : ""}
      <div class="li-boks">
        <h3>🧊 Trekkes fra matlageret</h3>
        ${treff.length ? `<ul class="enkel-liste">${treff.map(t => `<li><span>${esc(t.navn)}</span><span class="liten">${t.har < t.q && !L.null0(t.q - t.har, t.enhet) ? `bruker opp de siste ${VARER.mengde(t.har, t.enhet)}` : `${VARER.mengde(t.q, t.enhet)} av ${VARER.mengde(t.har, t.enhet)}`}</span></li>`).join("")}</ul>`
          : `<p class="liten">Ingen av ingrediensene ligger i matlageret, så ingenting trekkes fra.</p>`}
      </div>
      <div class="modal-knapper">
        <button onclick="lukkModal()">Avbryt</button>
        <button class="primar" onclick="LAGER_UI.lgFerdig()">✓ Ferdig</button>
      </div>`);
  }
  function lgEndre(felt, d) {
    if (felt === "lag") { lg.lag = Math.max(0.5, Math.min(40, lg.lag + d)); lg.rest = null; }
    else lg.rest = Math.max(0, Math.min(lg.lag, (lg.rest === null ? Math.max(0, lg.lag - lg.spiser) : lg.rest) + d));
    tegnLaget();
  }
  function lgSted(s) { lg.sted = s; tegnLaget(); }
  function lgFerdig() {
    const rest = lg.rest === null ? Math.max(0, lg.lag - lg.spiser) : lg.rest, r = oppskrift(lg.id);
    L.ta();
    L.laget({ mon: lg.mon, i: lg.i, slot: lg.slot, rett: lg.id, lag: lg.lag, rest, sted: lg.sted });
    lukkModal();
    L.ferdig(rest > 0 ? `Bra! ${VARER.mengde(rest, "porsjon")} er lagt i ${lg.sted === "frys" ? "fryseren" : "kjøleskapet"}.` : `Bra! «${r.navn}» er merket som laget.`);
  }

  /* ---------- Legg en rett i planen ---------- */

  let lpValg = null;
  function visLeggIPlan(id, slot) {
    const r = oppskrift(id);
    if (!r) return;
    if (!slot || !r.slots.includes(slot)) slot = r.slots.includes("middag") && r.type === "vanlig" ? "middag" : r.slots[0];
    lpValg = { id, slot };
    const slots = r.type === "dessert" ? ["dessert"] : SLOTS.filter(s => r.slots.includes(s));
    modal(`<h2>📅 Når skal dere ha «${esc(r.navn)}»?</h2>
      ${slots.length > 1 ? `<div class="typevalg-gruppe">${slots.map(s => `<button class="valgchip ${s === slot ? "valgt" : ""}" onclick="LAGER_UI.visLeggIPlan('${id}', '${s}')">${SLOTNAVN[s]}</button>`).join("")}</div>` : ""}
      <div class="dagvalg">${dagknapper((dato, dag) => {
        const f = L.fraLager(dag, slot), naa = oppskrift(dag[slot]);
        return { gjor: `LAGER_UI.leggIPlan('${L.iso(dato)}')`, under: f ? f.navn : naa ? naa.navn : "ingenting ennå", av: !!L.erLaget(dag, slot) };
      })}</div>
      <p class="liten">Det som står der fra før, byttes ut.</p>
      <div class="modal-knapper"><button onclick="lukkModal()">Avbryt</button></div>`);
  }
  // Dagene fremover det finnes en plan for (inntil ni).
  function dagknapper(f) {
    let ut = "";
    for (let k = 0; k < 9; k++) {
      const d = L.pluss(L.iDag(), k), mon = mandag(d), i = (d.getDay() + 6) % 7, uke = state.weeks[ukeKey(mon)], dag = uke && uke.days[i];
      if (!dag || !dagAktiv(i, mon)) continue;
      const x = f(d, dag);
      if (x.av) continue;
      ut += `<button onclick="${x.gjor}"><strong>${k === 0 ? "I dag" : k === 1 ? "I morgen" : DAGNAVN[i] + " " + d.getDate() + "."}</strong><span class="liten">${esc(x.under)}</span></button>`;
    }
    return ut || `<p>Det er ingen ukeplan å legge den i. Lag uken først.</p>`;
  }
  function leggIPlan(iso, id, slot) {
    id = id || lpValg.id; slot = slot || lpValg.slot;
    const d = L.fraIso(iso), mon = mandag(d), i = (d.getDay() + 6) % 7, uke = state.weeks[ukeKey(mon)];
    if (!uke) return;
    L.ta();
    const dag = uke.days[i];
    delete dag.slettet;
    if (dag.fra) delete dag.fra[slot];
    if (dag.laget) delete dag.laget[slot];
    dag[slot] = id;
    lukkModal();
    L.ferdig(`«${oppskrift(id).navn}» er satt opp ${dagTekst(iso)}.`);
  }

  /* ---------- Handlelisten ---------- */

  function listetopp(hl) {
    if (L.erForbi(visMandag)) return "";
    const rader = Object.values(hl.rader).filter(r => INGREDIENSER[r.id]), igjen = rader.filter(r => !r.krysset && r.kjop > 0).length;
    if (!L.iBruk()) return `<p class="hl-tips">🧊 Kryss av mens du handler, så havner varene i <button class="lenkeknapp" onclick="LAGER_UI.gaaTil()">matlageret</button>, og neste liste trekker fra det du alt har.</p>`;
    return `<section class="hl-valg">
      <button class="valgchip ${hl.trekkFra ? "valgt" : ""}" aria-pressed="${hl.trekkFra}" onclick="LAGER_UI.sett('lagerTrekk', ${!hl.trekkFra})">🧊 Trekk fra det jeg har</button>
      ${L.erNaaUke(visMandag) ? `<div class="delt" role="group" aria-label="Hvilke dager listen gjelder">
        ${[["idag", "Fra i dag"], ["uke", "Hele uken"]].map(([v, n]) => `<button class="valgchip ${L.handleFra(visMandag) === v ? "valgt" : ""}" onclick="LAGER_UI.sett('handleFra', '${v}')">${n}</button>`).join("")}</div>` : ""}
      ${igjen ? `<button class="alt-kjopt" onclick="LAGER_UI.altKjopt()">✓ Alt er kjøpt (${igjen})</button>` : ""}
    </section>`;
  }
  function altKjopt() {
    const uke = hentUke(ukeKey(visMandag));
    if (!uke) return;
    L.ta();
    const rader = L.handleliste(uke, visMandag).rader;
    let n = 0;
    for (const id in rader) if (INGREDIENSER[id] && !rader[id].krysset && rader[id].kjop > 0) { L.kryss(id, uke, visMandag); L.tomCache(); n++; }
    L.ferdig(L.innst("lagerInn") ? `${n} varer er lagt i matlageret.` : `${n} varer er krysset av.`);
  }
  function radInfo(rad) {
    const e = rad.ing.enhet, ut = [];
    if (rad.krysset) {
      const ligger = rad.kjopt ? (rad.kjopt.l || []).map(L.finn).filter(Boolean).reduce((s, v) => s + v.mengde, 0) : 0;
      return ligger ? `<span class="hl-info ok">✓ ${VARER.mengde(ligger, e)} ligger i lageret</span>` : "";
    }
    if (rad.har > 0) ut.push(`har ${VARER.mengde(rad.har, e)}, kjøp ${VARER.mengde(rad.kjop, e)}`);
    if (rad.basis > 0) ut.push("📌 basisvare under minimum");
    return ut.length ? `<span class="hl-info">${ut.join(" · ")}</span>` : "";
  }
  function harAltBoks(rader) {
    if (!rader.length) return "";
    rader.sort((a, b) => a.ing.navn.localeCompare(b.ing.navn, "nb"));
    return `<details class="hl-gruppe hl-har" ${apne.has("haralt") ? "open" : ""} ontoggle="LAGER_UI.husk('haralt', this.open)">
      <summary>✓ Har fra før (${rader.length})</summary>
      <ul>${rader.map(r => `<li><span class="hl-navn">${esc(VARER.rent(r.id))}</span><span class="hl-mengde">trenger ${VARER.mengde(r.behov, r.ing.enhet)}</span>
        <button onclick="LAGER_UI.harIkke('${r.id}')">Har ikke</button></li>`).join("")}</ul>
      <p class="liten">Stemmer det ikke? «Har ikke» fjerner varen fra lageret, og den kommer på listen.</p>
    </details>`;
  }
  function harIkke(id) {
    L.ta();
    state.lager = state.lager.filter(v => v.ing !== id || v.slag !== "vare");
    L.ferdig(`${VARER.rent(id)} er fjernet fra lageret og står på handlelisten.`);
  }

  /* ---------- Kortet øverst i ukeplanen ---------- */

  let forste = "";      // den viktigste raden i kortet står åpen fra starten
  function husk(navn, paa) { if (paa) { apne.add(navn); lukkede.delete(navn); } else { apne.delete(navn); if (navn === forste) lukkede.add(navn); } }
  function rad(navn, ikon, tittel, inn, klasse) {
    if (!forste && /^(reise|hjem|snart)$/.test(navn)) forste = navn;
    return `<details class="kj-rad ${klasse || ""}" ${apne.has(navn) || navn === forste && !lukkede.has(navn) ? "open" : ""} ontoggle="LAGER_UI.husk('${navn}', this.open)">
      <summary><span class="kj-ikon" aria-hidden="true">${ikon}</span><span class="kj-tittel">${tittel}</span></summary><div class="kj-inn">${inn}</div></details>`;
  }

  function ukekort() {
    // Kortet handler om dagene som kommer, så det vises på denne uken og den neste.
    const naa = mandag(L.iDag()), diff = L.dagerTil(L.iso(visMandag), naa);
    if (diff !== 0 && diff !== 7) return "";
    forste = "";
    const rader = REISE.rader(rad);
    const t = L.tining();
    if (t.length) rader.push(rad("tining", "❄️", tiningTittel(t), `<ul class="vareliste">${t.map(x => `<li>${bilde(x.v)}<div class="vl-tekst"><strong>${esc(x.v.navn)}</strong>
      <span class="liten">${VARER.mengde(x.q, x.v.enhet)} til ${SLOTNAVN[x.slot].toLowerCase()} ${x.k ? "i morgen" : "i dag"}</span></div>
      <button onclick="LAGER_UI.tatOpp('${x.v.id}', ${x.q})">✓ Tatt opp</button></li>`).join("")}</ul>
      <p class="liten">Tin i kjøleskapet, helst over natten. «Tatt opp» flytter maten til kjøleskapet i lageret.</p>`));
    const s = L.snart();
    if (s.length) rader.push(rad("snart", "⏳", snartTittel(s), snartInn(s), s.some(v => !L.planFor(v).bruk.length) ? "viktig" : ""));
    const u = L.uavklart();
    if (u.length) rader.push(rad("uavklart", "🍽️", u.length === 1 ? `Ble maten ${dagTekst(L.iso(u[0].dato))} spist?` : `Ble maten de siste ${u.length} dagene spist?`,
      `<ul class="vareliste">${u.map(x => {
        const dag = state.weeks[ukeKey(x.mon)].days[x.i];
        return `<li><div class="vl-tekst"><strong>${DAGNAVN[x.i]}</strong><span class="liten">${esc(x.slots.map(sl => { const f = L.fraLager(dag, sl); return f ? f.navn : oppskrift(dag[sl]).navn; }).join(" · "))}</span></div>
        <div class="vl-knapper"><button class="primar" onclick="LAGER_UI.avklar('${L.iso(x.mon)}', ${x.i}, true)">✓ Ja, alt</button><button onclick="LAGER_UI.avklar('${L.iso(x.mon)}', ${x.i}, false)">Nei</button></div></li>`;
      }).join("")}</ul><p class="liten">«Ja, alt» trekker ingrediensene fra matlageret. Ble bare noe laget, trykker du «✓ Laget» på måltidet i stedet, og så «Nei» her.</p>`));
    const b = barnSporsmal();
    if (b) rader.push(b);
    if (!rader.length) {
      if (L.iBruk() || state.settings.lagerTips === false) return "";
      return `<section class="kjokken tips"><p>🧊 <strong>Matlageret</strong> holder styr på hva du har, så handlelisten trekker det fra og maten blir brukt før den går ut.</p>
        <div class="tb-knapper"><button class="primar" onclick="LAGER_UI.gaaTil()">Kom i gang</button><button onclick="LAGER_UI.sett('lagerTips', false)">Ikke nå</button></div></section>`;
    }
    return `<section class="kjokken" aria-label="På kjøkkenet nå">${rader.join("")}</section>`;
  }
  function tiningTittel(t) {
    const iDag = t.filter(x => x.k === 0), l = iDag.length ? iDag : t;
    return `Ta opp av fryseren ${iDag.length ? "nå" : "til i morgen"}: ${esc(l.map(x => x.v.navn.toLowerCase()).slice(0, 3).join(", "))}`;
  }
  function snartTittel(s) {
    const n = s.length, forste = s[0];
    return n === 1 ? `${esc(forste.navn)} ${datoTekst(forste)}` : `${n} varer går ut snart`;
  }
  function planTekst(v) {
    const p = L.planFor(v);
    if (!p.bruk.length) return { ok: false, tekst: "ikke i planen" };
    const b = p.bruk[0], r = oppskrift(b.rett), etter = v.dato && b.dato > v.dato;
    if (etter) return { ok: false, tekst: `brukes først ${dagTekst(b.dato)}` };
    return { ok: L.null0(p.rest, v.enhet) || p.rest < v.mengde * 0.25, tekst: `brukes ${dagTekst(b.dato)} (${r ? r.navn : ""})${L.null0(p.rest, v.enhet) ? "" : `, ${VARER.mengde(p.rest, v.enhet)} blir igjen`}` };
  }
  function varerad(v, knapper) {
    const pl = v.slag === "vare" && v.ing ? planTekst(v) : null;
    return `<li>${bilde(v)}<div class="vl-tekst"><button class="bar vl-navn" onclick="LAGER_UI.visVare('${v.id}')">${esc(v.navn)}</button>
      <span class="liten"><span class="ferskt ${grad(v)}">${datoTekst(v)}</span> · ${VARER.mengde(v.mengde, v.enhet)}</span>
      ${pl ? `<span class="liten ${pl.ok ? "plan-ok" : "plan-nei"}">${pl.ok ? "✓ " : ""}${esc(pl.tekst)}</span>` : ""}</div>
      <div class="vl-knapper">${knapper(v, pl)}</div></li>`;
  }
  function kanFryses(v) { return v.slag !== "vare" || !v.ing || VARER.for(v.ing).frys > 0; }
  function snartInn(s) {
    const forslag = L.ranger("middag", 12).filter(x => x.redder.length).slice(0, 3);
    return `<ul class="vareliste">${s.slice(0, 3).map(v => varerad(v, (v, pl) => `${kanFryses(v) && !(pl && pl.ok) && L.dagerTil(v.dato) >= 0 ? `<button onclick="LAGER_UI.frys('${v.id}')">❄️ Frys</button>` : ""}
      <button onclick="LAGER_UI.bruktOpp('${v.id}')">✓ Spist</button><button onclick="LAGER_UI.kastet('${v.id}')" aria-label="${esc(v.navn)} er kastet">🗑️</button>`)).join("")}</ul>
      ${s.length > 3 ? `<button class="lenkeknapp" onclick="LAGER_UI.gaaTil()">${s.length === 4 ? "Se den siste" : `Se de ${s.length - 3} andre`} i matlageret</button>` : ""}
      ${forslag.length ? `<p class="kj-under">Middager som bruker det opp</p><ul class="rettliste">${forslag.map(x => rettrad(x, "middag")).join("")}</ul>` : ""}
      ${s.some(v => L.dagerTil(v.dato) < 0) ? `<p class="liten">«Best før» betyr ofte «god etter»: se, lukt og smak. «Siste forbruksdag» på kjøtt og fisk er en grense, og da skal maten kastes.</p>` : ""}`;
  }
  function rettrad(x, slot) {
    return `<li><div class="vl-tekst"><button class="bar vl-navn" onclick="visOppskrift('${x.r.id}')">${esc(x.r.navn)}</button><span class="liten">${esc(redderTekst(x))}</span></div>
      <div class="vl-knapper"><button onclick="LAGER_UI.visLeggIPlan('${x.r.id}', '${slot}')">📅 Planlegg</button></div></li>`;
  }
  function barnSporsmal() {
    if (state.settings.barnTillegg !== null || typeof LIVSPLAN === "undefined") return "";
    let n = 0, navn = "";
    for (let k = 0; k < 14; k++) { const s = LIVSPLAN.status(L.pluss(L.iDag(), k)); if (s.barn && !s.borte) { n++; navn = s.navn; } }
    if (!n) return "";
    return rad("barn", "👧", `Skal mengdene økes når ${esc(navn)} er her?`, `<p>Livsplanleggeren sier at ${esc(navn)} er her ${n} av de neste 14 dagene. Nå regnes alle dager for ${fmtPersoner()} ${PERS() === 1 ? "person" : "personer"}.</p>
      <div class="tb-knapper"><button class="primar" onclick="settBarnTillegg(0.5)">Ja, + 0,5</button><button onclick="settBarnTillegg(1)">Ja, + 1</button><button onclick="settBarnTillegg(0)">Nei, tallet stemmer</button></div>`);
  }
  function tatOpp(id, q) {
    L.ta();
    const v = L.flytt(id, "kjol", q);
    if (v) L.ferdig(`${v.navn} ligger nå i kjøleskapet.`);
  }
  function frys(id) {
    L.ta();
    const v = L.flytt(id, "frys");
    if (v) L.ferdig(`${v.navn} ligger nå i fryseren og ${datoTekst(v).replace(/^god/, "er god")}.`);
  }
  function bruktOpp(id) { const v = L.finn(id); if (!v) return; L.ta(); L.fjern(id); lukkModal(); L.ferdig(`${v.navn} er brukt opp.`); }
  function kastet(id) { const v = L.finn(id); if (!v) return; L.ta(); L.kast(id); lukkModal(); L.ferdig(`${v.navn} er kastet.`); }
  function avklar(monIso, i, spist) {
    L.ta();
    L.avklar(L.fraIso(monIso), i, spist);
    L.ferdig(spist ? "Ingrediensene er trukket fra matlageret." : "Greit, ingenting er trukket fra.");
  }

  /* ---------- Fanen ---------- */

  function gaaTil() { aktivFane = "lager"; state.fane = "lager"; lagre(); render(); window.scrollTo(0, 0); }

  function hurtig() {
    const teller = state.lagerOfte || {};
    const egne = Object.keys(teller).filter(id => INGREDIENSER[id]).sort((a, b) => teller[b] - teller[a]);
    return [...new Set(egne.slice(0, 10).concat(VANLIGE))].slice(0, 14);
  }
  function tellOpp(ing) { if (ing) { state.lagerOfte = state.lagerOfte || {}; state.lagerOfte[ing] = (state.lagerOfte[ing] || 0) + 1; } }

  function renderLager() {
    const alle = state.lager, ant = s => alle.filter(v => v.sted === s).length, sv = L.svinn(30);
    const steder = stedFilter === "alle" ? ["kjol", "frys", "skap"] : [stedFilter];
    app.innerHTML = `
    <section class="lager">
      <div class="flate lager-inn">
        <form onsubmit="event.preventDefault(); LAGER_UI.leggTilTekst()">
          <input id="lager-sok" type="text" autocomplete="off" autocapitalize="sentences" enterkeyhint="done" placeholder="Legg til: melk, 400 g kjøttdeig …" aria-label="Legg til en vare"
            oninput="LAGER_UI.skriv()" onkeydown="LAGER_UI.tast(event)" role="combobox" aria-expanded="false" aria-controls="lager-forslag">
          <button class="primar" type="submit">Legg til</button>
        </form>
        <div id="lager-forslag" role="listbox" hidden></div>
        <div class="lager-knapper">
          <button onclick="STREKKODE.start()">📷 Skann strekkode</button>
          <button onclick="LAGER_UI.visMange()">📝 Mange på en gang</button>
        </div>
        <div class="hurtig" aria-label="Vanlige varer">${hurtig().map(id => `<button class="valgchip" onclick="LAGER_UI.leggTil('${id}')">+ ${esc(VARER.rent(id))}</button>`).join("")}</div>
      </div>
      ${forklaring(!alle.length)}
      ${alle.length ? `
      <div class="stedvalg" role="group" aria-label="Vis">
        <button class="valgchip ${stedFilter === "alle" ? "valgt" : ""}" onclick="LAGER_UI.velgSted('alle')">Alt <span class="chip-antall">${alle.length}</span></button>
        ${["kjol", "frys", "skap"].map(s => `<button class="valgchip ${stedFilter === s ? "valgt" : ""}" onclick="LAGER_UI.velgSted('${s}')">${L.STEDIKON[s]} ${L.STEDER[s]} <span class="chip-antall">${ant(s)}</span></button>`).join("")}
      </div>
      <div class="hyller ${stedFilter === "alle" ? "" : "en"}">${steder.map(hylle).join("")}</div>
      ${brukOpp()}` : ""}
      ${basisBoks()}
      ${sv.antall ? `<p class="svinn">🗑️ Kastet de siste 30 dagene: ${sv.antall} ${sv.antall === 1 ? "vare" : "varer"}${sv.kr ? `, omtrent ${sv.kr} kr` : ""}</p>` : ""}
    </section>`;
  }

  function hylle(sted) {
    const l = state.lager.filter(v => v.sted === sted).sort((a, b) => (a.dato || "9999").localeCompare(b.dato || "9999") || a.navn.localeCompare(b.navn, "nb"));
    return `<section class="hylle ${sted}">
      <h3><span aria-hidden="true">${L.STEDIKON[sted]}</span> ${L.STEDER[sted]}</h3>
      ${l.length ? `<ul>${l.map(v => {
        const n = v.dato ? L.dagerTil(v.dato) : null, hel = v.dato ? Math.max(1, Math.round((L.fraIso(v.dato) - L.fraIso(v.lagt)) / 864e5)) : 0;
        const pst = n === null ? 0 : Math.max(4, Math.min(100, Math.round(n / hel * 100)));
        return `<li class="${grad(v)}"><button class="bar lv" onclick="LAGER_UI.visVare('${v.id}')">
          ${bilde(v)}<span class="lv-tekst"><span class="lv-navn">${esc(v.navn)}${v.aapnet ? ` <span class="lv-aapnet">åpnet</span>` : ""}</span>
          <span class="liten">${VARER.mengde(v.mengde, v.enhet)} · <span class="ferskt ${grad(v)}">${datoTekst(v)}</span></span>
          ${v.dato ? `<span class="lv-maaler" aria-hidden="true"><i class="${grad(v)}" style="width:${pst}%"></i></span>` : ""}</span></button>
          <button class="lv-brukt" onclick="LAGER_UI.bruktOpp('${v.id}')" title="Brukt opp" aria-label="${esc(v.navn)} er brukt opp">✓</button></li>`;
      }).join("")}</ul>` : `<p class="liten hylle-tom">Tomt her.</p>`}
    </section>`;
  }

  function brukOpp() {
    const l = L.ranger(rettFilter, 24);
    return `<section class="flate bruk-opp"><h2>🥘 Lag noe av det du har</h2>
      <p class="liten">Rettene er sortert etter hvor mye av lageret de bruker. Det som snart går ut, teller mest. Krydder regnes som noe du har.</p>
      <div class="typevalg-gruppe">${Object.keys(SLOTVALG).map(s => `<button class="valgchip ${rettFilter === s ? "valgt" : ""}" onclick="LAGER_UI.velgRetter('${s}')">${SLOTVALG[s]}</button>`).join("")}</div>
      ${l.length ? `<div class="rettkort-rutenett">${l.slice(0, rettAntall).map(x => {
        const tot = ingFor(x.r).filter(([id]) => INGREDIENSER[id] && !L.erKrydder(id)).length, har = tot - x.mangler.length, o = 2 * Math.PI * 17;
        return `<article class="rettkort">
          <svg class="ring" viewBox="0 0 42 42" role="img" aria-label="Har ${har} av ${tot} varer"><circle cx="21" cy="21" r="17"/><circle class="fyll" cx="21" cy="21" r="17" stroke-dasharray="${(o * har / tot).toFixed(1)} ${o.toFixed(1)}" transform="rotate(-90 21 21)"/><text x="21" y="25.5" text-anchor="middle">${har}/${tot}</text></svg>
          <div><button class="bar rk-navn" onclick="visOppskrift('${x.r.id}')">${esc(x.r.navn)}</button>
          ${x.redder.length ? `<p class="rk-redder">⏳ Bruker opp ${esc(navneliste(x.redder, 3))}</p>` : ""}
          <p class="liten">${esc(manglerTekst(x.mangler.filter(m => !x.redder.includes(m.id))).replace(/^du har alt$/, x.mangler.length ? "Trenger litt mer enn du har" : "Du har alt").replace(/^./, c => c.toUpperCase()))}</p></div>
          <div class="rk-knapper"><button onclick="LAGER_UI.visLeggIPlan('${x.r.id}', '${SLOTS.includes(rettFilter) ? rettFilter : "frokost"}')">📅 Planlegg</button><button onclick="KOKK.start('${x.r.id}', KOKK.finnMaaltid('${x.r.id}'))">👩‍🍳 Lag nå</button></div>
        </article>`;
      }).join("")}</div>
      ${l.length > rettAntall ? `<button class="vis-flere" onclick="LAGER_UI.flereRetter()">Vis flere</button>` : ""}` : `<p>Fant ingen retter som passer til det du har. Legg inn flere varer, eller velg et annet måltid.</p>`}
    </section>`;
  }

  // Animasjonen viser runden: handle, lager, middag og rester. Prikken følger veien.
  function forklaring(aapen) {
    return `<details class="flate lager-hjelp" ${aapen || apne.has("hjelp") ? "open" : ""} ontoggle="LAGER_UI.husk('hjelp', this.open)"><summary>Slik virker matlageret</summary>
      <svg class="runde" viewBox="0 0 320 132" role="img" aria-label="Handleliste, lager, middag og rester i en runde">
        <path id="runde-vei" class="runde-vei" d="M40 44 H280 V92 H40 Z"/>
        ${[[40, "🛒", "Du krysser av"], [160, "🧊", "Lageret fylles"], [280, "👩‍🍳", "Du lager mat"]].map(([x, i, t], n) => `<g class="runde-punkt" style="--n:${n}"><circle cx="${x}" cy="44" r="21"/><text x="${x}" y="51" text-anchor="middle" class="runde-ikon">${i}</text><text x="${x}" y="14" text-anchor="middle">${t}</text></g>`).join("")}
        <g class="runde-punkt" style="--n:3"><circle cx="160" cy="92" r="21"/><text x="160" y="99" text-anchor="middle" class="runde-ikon">🍲</text><text x="160" y="127" text-anchor="middle">Rester og mangler tilbake til listen</text></g>
        <circle class="runde-prikk" r="6"><animateMotion dur="9s" repeatCount="indefinite" path="M40 44 H280 V92 H40 Z"/></circle>
      </svg>
      <ol><li><strong>Handle:</strong> Det du krysser av i handlelisten, legges hit av seg selv.</li>
        <li><strong>Lag mat:</strong> «✓ Laget» på et måltid trekker fra ingrediensene, og tar vare på restene.</li>
        <li><strong>Neste gang:</strong> Handlelisten viser bare det du mangler, og ukeplanen velger først det som snart går ut.</li></ol>
      <p class="liten">Holdbarhet og pakkestørrelser er anslag. Datoen på pakken gjelder alltid, og du kan rette alt ved å trykke på varen.</p></details>`;
  }

  function basisBoks() {
    const ids = Object.keys(state.basis).sort((a, b) => INGREDIENSER[a].navn.localeCompare(INGREDIENSER[b].navn, "nb"));
    const har = id => state.lager.filter(v => v.ing === id && v.slag === "vare").reduce((s, v) => s + v.mengde, 0);
    return `<section class="flate basis"><h2>📌 Basisvarer</h2>
      <p class="liten">Det du alltid vil ha hjemme. Blir det mindre igjen enn dette når ukens mat er laget, kommer varen på handlelisten av seg selv.</p>
      ${ids.length ? `<ul class="basisliste">${ids.map(id => {
        const e = INGREDIENSER[id].enhet, h = har(id), lite = h < state.basis[id];
        return `<li><span class="bl-navn">${esc(VARER.rent(id))}<span class="liten ${lite ? "plan-nei" : ""}">har ${h ? VARER.mengde(h, e) : "ingen"}</span></span>
          <div class="teller"><button onclick="LAGER_UI.basis('${id}', -1)" aria-label="Mindre ${esc(VARER.rent(id))}">−</button><output>${VARER.mengde(state.basis[id], e)}</output><button onclick="LAGER_UI.basis('${id}', 1)" aria-label="Mer ${esc(VARER.rent(id))}">+</button></div>
          <button class="lv-brukt" onclick="LAGER_UI.basis('${id}', 0)" aria-label="Fjern ${esc(VARER.rent(id))} fra basisvarene">✕</button></li>`;
      }).join("")}</ul>` : ""}
      <div class="basis-ny"><select onchange="LAGER_UI.basisNy(this.value)" aria-label="Legg til basisvare"><option value="">Legg til en basisvare …</option>
        ${Object.keys(INGREDIENSER).filter(id => !state.basis[id]).sort((a, b) => INGREDIENSER[a].navn.localeCompare(INGREDIENSER[b].navn, "nb")).map(id => `<option value="${id}">${esc(VARER.rent(id))}</option>`).join("")}</select>
        ${ids.length ? "" : `<button onclick="LAGER_UI.basisForslag()">✨ Start med en vanlig liste</button>`}</div>
    </section>`;
  }
  function basis(id, d) {
    const e = INGREDIENSER[id].enhet;
    if (!d) delete state.basis[id];
    else {
      const t = VARER.trinn({ enhet: e, mengde: state.basis[id] });
      const n = L.rund(state.basis[id] + d * t);
      if (n <= 0) return;
      state.basis[id] = n;
    }
    lagre(); render();
  }
  function basisNy(id) { if (!INGREDIENSER[id]) return; const v = VARER.for(id), e = INGREDIENSER[id].enhet; state.basis[id] = BASISFORSLAG[id] || (e === "stk" || e === "boks" || e === "pakke" ? 1 : L.rund(Math.ceil(v.pakke / 4))); lagre(); render(); }
  function basisForslag() { Object.assign(state.basis, BASISFORSLAG); lagre(); render(); }

  function velgSted(s) { stedFilter = s; render(); }
  function velgRetter(s) { rettFilter = s; rettAntall = 4; render(); }
  function flereRetter() { rettAntall += 6; render(); }
  function sett(felt, verdi) { state.settings[felt] = verdi; lagre(); render(); }

  /* ---------- Legge inn ---------- */

  function skriv() {
    const felt = $("lager-sok"), boks = $("lager-forslag"), t = VARER.tolk(felt.value);
    const ids = t ? VARER.sok(t.navn && !t.ing ? t.navn : felt.value.replace(/^[\d.,]+\s*(kg|g|l|dl|stk|pk|x)?\s+/i, ""), 6) : [];
    if (t && t.ing && !ids.includes(t.ing)) ids.unshift(t.ing);
    boks.hidden = !ids.length;
    felt.setAttribute("aria-expanded", String(!!ids.length));
    boks.innerHTML = ids.map(id => {
      const m = mengdeFor(id, t), s = L.forslagSted(id);
      return `<button type="button" role="option" class="bar lf" onclick="LAGER_UI.leggTil('${id}', true)">${bilde({ ing: id, slag: "vare" })}<span>${esc(VARER.rent(id))}</span><span class="liten">${VARER.mengde(m, INGREDIENSER[id].enhet)} · ${L.STEDIKON[s]}</span></button>`;
    }).join("");
  }
  // Skrev man «3 dl» og velger et forslag, skal det være 3 dl av akkurat den varen.
  function mengdeFor(id, t) {
    if (t && t.ing === id) return t.mengde;
    const m = /^(\d+(?:[.,]\d+)?)\s*(kg|g|l|liter|dl|stk|pk|x)?\s/i.exec($("lager-sok") ? $("lager-sok").value : "");
    const q = m && VARER.tilEnhet(id, parseFloat(m[1].replace(",", ".")), m[2] || "");
    return q > 0 ? L.rund(q) : VARER.for(id).pakke;
  }
  function tast(e) {
    if (e.key === "Escape") { $("lager-forslag").hidden = true; e.stopPropagation(); }
    if (e.key === "ArrowDown") { const f = $("lager-forslag").querySelector("button"); if (f) { e.preventDefault(); f.focus(); } }
  }
  function leggTil(id, fraFelt) {
    const felt = $("lager-sok"), sted = L.forslagSted(id), q = fraFelt ? mengdeFor(id, VARER.tolk(felt.value)) : VARER.for(id).pakke;
    leggInnVare({ ing: id, navn: VARER.rent(id), mengde: q, sted, dato: L.forslagDato(id, sted) });
    if (fraFelt && $("lager-sok")) $("lager-sok").focus();
  }
  function leggInnVare(v) {
    const lagt = L.leggInn(v);
    if (!lagt) return null;
    tellOpp(lagt.ing);
    lagre(); render();
    visToast(`${L.STEDIKON[lagt.sted]} ${lagt.navn}: ${VARER.mengde(lagt.mengde, lagt.enhet)}, ${datoTekst(lagt)}`, "Endre", () => visVare(lagt.id));
    return lagt;
  }
  function leggTilTekst() {
    const t = VARER.tolk($("lager-sok").value);
    if (!t) { $("lager-sok").focus(); return; }
    if (t.ing) {
      const sted = L.forslagSted(t.ing);
      leggInnVare({ ing: t.ing, navn: t.navn, mengde: t.mengde, sted, dato: L.forslagDato(t.ing, sted) });
      if ($("lager-sok")) $("lager-sok").focus();
    } else visNy(t);   // ukjent vare: spør hvor den ligger og hvor lenge den holder
  }

  function visMange() {
    modal(`<h2>📝 Legg inn mange på en gang</h2>
      <p>Skriv én vare per linje. Mengden kan stå før eller etter navnet.</p>
      <textarea id="mange-tekst" rows="8" placeholder="2 l melk&#10;400 g kjøttdeig&#10;egg 12&#10;brød&#10;3 porsjoner lasagne" oninput="LAGER_UI.mangeVis()"></textarea>
      <div id="mange-ut"></div>
      <div class="modal-knapper"><button onclick="lukkModal()">Avbryt</button><button class="primar" id="mange-knapp" onclick="LAGER_UI.mangeInn()" disabled>Legg inn</button></div>`);
    $("mange-tekst").focus();
  }
  function mangeListe() {
    return $("mange-tekst").value.split("\n").map(VARER.tolk).filter(Boolean).map(t => {
      const porsjon = !t.ing && t.enhet === "porsjon", sted = porsjon ? "frys" : t.ing ? L.forslagSted(t.ing) : "skap", slag = porsjon ? "porsjon" : "vare";
      return { ing: t.ing, navn: t.navn, mengde: t.mengde, enhet: t.enhet, sted, slag, dato: t.ing || porsjon ? L.forslagDato(t.ing, sted, slag) : null };
    });
  }
  function mangeVis() {
    const l = mangeListe();
    $("mange-ut").innerHTML = l.length ? `<ul class="enkel-liste">${l.map(v => `<li><span>${L.STEDIKON[v.sted]} ${esc(v.navn)}${v.ing || v.slag !== "vare" ? "" : ` <span class="liten">(egen vare)</span>`}</span><span class="liten">${VARER.mengde(v.mengde, v.enhet)}, ${datoTekst(v)}</span></li>`).join("")}</ul>` : "";
    $("mange-knapp").disabled = !l.length;
    $("mange-knapp").textContent = l.length ? `Legg inn ${l.length} ${l.length === 1 ? "vare" : "varer"}` : "Legg inn";
  }
  function mangeInn() {
    const l = mangeListe();
    L.ta();
    l.forEach(v => { const x = L.leggInn(v); if (x) tellOpp(x.ing); });
    lukkModal();
    L.ferdig(`${l.length} ${l.length === 1 ? "vare" : "varer"} er lagt i matlageret.`);
  }

  /* ---------- Én vare ---------- */

  let ut = null;       // det som redigeres
  function visVare(id) {
    const v = L.finn(id);
    if (!v) return;
    ut = Object.assign({}, v, { gammel: true, forslag: false });
    tegnVare();
  }
  function visNy(t, etter) {
    const sted = t.sted || (t.ing ? L.forslagSted(t.ing) : t.enhet === "porsjon" ? "frys" : "kjol"), slag = t.enhet === "porsjon" ? "porsjon" : "vare";
    ut = { ing: t.ing || null, navn: t.navn || "", mengde: t.mengde || 1, enhet: t.enhet || "stk", sted, slag, rett: null, aapnet: false, ean: t.ean || null, ukjent: !!t.ukjent, etter: etter || null,
      dato: t.ing || slag === "porsjon" ? L.forslagDato(t.ing, sted, slag) : null, forslag: true };
    tegnVare();
  }
  function les() {
    // Feltene leses før dialogen tegnes på nytt, så det man skrev ikke blir borte.
    if ($("lv-navn")) ut.navn = $("lv-navn").value.trim();
    if ($("lv-mengde")) { const q = parseFloat($("lv-mengde").value.replace(",", ".")); if (q > 0) ut.mengde = q; }
  }
  function tegnVare() {
    const v = ut, vare = v.slag === "vare", ing = v.ing && INGREDIENSER[v.ing], k = VARER.for(v.ing);
    const dager = v.sted === "frys" ? [30, 90, 180] : v.sted === "skap" ? [5, 30, 180] : [2, 4, 7, 14];
    const hint = v.ean && !ing ? "Koble varen til en matvare, så handlelisten og oppskriftene kan regne med den."
      : v.sted === "frys" && ing && !k.frys ? `${VARER.rent(v.ing)} blir sjelden god etter frysing.`
      : v.forslag && v.dato ? "Datoen er et anslag. Se på pakken." : "";
    modal(`<h2>${v.gammel ? esc(v.navn) : "Legg i matlageret"}</h2>
      ${v.ukjent ? `<p>Fant ikke strekkoden. Skriv hva det er, så husker MatPlan den til neste gang.</p>` : ""}
      <label class="lv-felt">Navn<input id="lv-navn" type="text" maxlength="80" value="${esc(v.navn)}"></label>
      ${vare ? `<label class="lv-felt">Regnes som<select onchange="LAGER_UI.vareIng(this.value)"><option value="">Egen vare (ikke i oppskriftene)</option>
        ${Object.keys(INGREDIENSER).sort((a, b) => INGREDIENSER[a].navn.localeCompare(INGREDIENSER[b].navn, "nb")).map(id => `<option value="${id}" ${id === v.ing ? "selected" : ""}>${esc(INGREDIENSER[id].navn)}</option>`).join("")}</select></label>` : ""}
      <div class="lv-felt"><span>Mengde</span><div class="teller bred">
        <button onclick="LAGER_UI.vareMengde(-1)" aria-label="Mindre">−</button>
        <input id="lv-mengde" type="text" inputmode="decimal" value="${VARER.tall(v.mengde)}" aria-label="Mengde">
        ${ing || !vare ? `<span class="enhet">${esc(v.enhet)}</span>` : `<select aria-label="Enhet" onchange="LAGER_UI.vareFelt('enhet', this.value)">${["stk", "g", "kg", "dl", "liter", "pakke", "boks", "pose", "flaske", "porsjon"].concat(["stk", "g", "kg", "dl", "liter", "pakke", "boks", "pose", "flaske", "porsjon"].includes(v.enhet) ? [] : [v.enhet]).map(e => `<option ${e === v.enhet ? "selected" : ""}>${esc(e)}</option>`).join("")}</select>`}
        <button onclick="LAGER_UI.vareMengde(1)" aria-label="Mer">+</button></div></div>
      <div class="lv-felt"><span>Hvor ligger det?</span><div class="typevalg-gruppe">${["kjol", "frys", "skap"].map(s => `<button class="valgchip ${v.sted === s ? "valgt" : ""}" onclick="LAGER_UI.vareSted('${s}')">${L.STEDIKON[s]} ${L.STEDER[s]}</button>`).join("")}</div></div>
      <div class="lv-felt"><span>Best før eller bruk innen</span><div class="datovalg"><input type="date" id="lv-dato" value="${v.dato || ""}" onchange="LAGER_UI.vareDato(this.value)" aria-label="Dato">
        ${dager.map(n => `<button class="valgchip ${v.dato === L.isoPluss(n) ? "valgt" : ""}" onclick="LAGER_UI.vareDato('${L.isoPluss(n)}')">${n >= 30 ? n / 30 + " mnd" : n + " dager"}</button>`).join("")}
        <button class="valgchip ${v.dato ? "" : "valgt"}" onclick="LAGER_UI.vareDato('')">Uten dato</button></div>
        ${hint ? `<p class="liten">${esc(hint)}</p>` : ""}</div>
      ${vare && v.sted !== "frys" && k.aapnet ? `<label class="typevalg ${v.aapnet ? "valgt" : ""}"><input type="checkbox" ${v.aapnet ? "checked" : ""} onchange="LAGER_UI.vareAapnet(this.checked)"> ${v.aapnet ? "✓ Pakken er åpnet" : "Pakken er åpnet"}</label>
        <p class="liten">Åpnet ${VARER.rent(v.ing).toLowerCase()} holder seg vanligvis i omtrent ${k.aapnet} ${k.aapnet === 1 ? "dag" : "dager"}.</p>` : ""}
      ${v.gammel ? `<div class="lv-slutt"><button onclick="LAGER_UI.bruktOpp('${v.id}')">✓ Brukt opp</button><button onclick="LAGER_UI.kastet('${v.id}')">🗑️ Kastet</button></div>` : ""}
      <div class="modal-knapper"><button onclick="LAGER_UI.vareAvbryt()">Avbryt</button><button class="primar" onclick="LAGER_UI.vareLagre()">${v.gammel ? "Lagre" : "Legg i lageret"}</button></div>`);
  }
  function vareFelt(f, x) { les(); ut[f] = x; tegnVare(); }
  function vareIng(id) {
    les();
    const var0 = ut.ing;
    ut.ing = INGREDIENSER[id] ? id : null;
    if (ut.ing) {
      const m = VARER.tilEnhet(id, ut.mengde, ut.enhet);
      ut.enhet = INGREDIENSER[id].enhet;
      ut.mengde = m > 0 && !var0 && ut.enhet !== "stk" ? L.rund(m) : VARER.for(id).pakke;
      if (!ut.gammel) { ut.sted = L.forslagSted(id); ut.dato = L.forslagDato(id, ut.sted); }
      if (!ut.navn) ut.navn = VARER.rent(id);
    }
    tegnVare();
  }
  function vareMengde(d) { les(); const t = VARER.trinn(ut), n = L.rund(ut.mengde + d * t); if (n > 0) ut.mengde = n; else if (d < 0) ut.mengde = Math.max(0.5, L.rund(ut.mengde / 2)); tegnVare(); }
  function vareSted(s) {
    les();
    if (s !== ut.sted) {
      ut.sted = s;
      ut.dato = L.forslagDato(ut.ing, s, ut.slag);
      ut.forslag = true;
      if (s === "frys") ut.aapnet = false;
    }
    tegnVare();
  }
  function vareDato(d) { les(); ut.dato = d || null; ut.forslag = false; tegnVare(); }
  function vareAapnet(paa) {
    les();
    ut.aapnet = paa ? L.iso(L.iDag()) : false;
    const ny = L.isoPluss(VARER.for(ut.ing).aapnet);
    if (paa && (!ut.dato || ut.dato > ny)) { ut.dato = ny; ut.forslag = true; }
    tegnVare();
  }
  function vareAvbryt() { const e = ut && ut.etter; lukkModal(); if (e) e(null); }
  function vareLagre() {
    les();
    if (!ut.navn) { visToast("Skriv et navn på varen."); $("lv-navn").focus(); return; }
    const v = ut, felt = { ing: v.ing, navn: v.navn, mengde: v.mengde, enhet: v.enhet, sted: v.sted, dato: v.dato, aapnet: v.aapnet, slag: v.slag, rett: v.rett };
    if (v.ean) STREKKODE.laer(v.ean, v);
    if (v.gammel) {
      const i = state.lager.findIndex(x => x.id === v.id);
      if (i >= 0) state.lager[i] = L.vask(Object.assign({}, state.lager[i], felt)) || state.lager[i];
      lukkModal(); lagre(); render();
      visToast("Lagret.");
    } else {
      const etter = v.etter;
      lukkModal();
      const ny = leggInnVare(felt);
      if (etter) etter(ny);
    }
  }

  /* ---------- Innstillinger og oppstart ---------- */

  function innstillingsboks() {
    const valg = (felt, navn, tekst) => `<label class="bryter"><input type="checkbox" ${L.innst(felt) ? "checked" : ""} onchange="LAGER_UI.sett('${felt}', this.checked)"><span><strong>${navn}</strong><span class="liten">${tekst}</span></span></label>`;
    return `<div class="inn-boks"><h3>🧊 Matlageret</h3>
      ${valg("lagerInn", "Avkryssede varer går i lageret", "Det du krysser av i handlelisten, legges inn med anslått holdbarhet.")}
      ${valg("lagerPakker", "Regn hele pakker", "Trenger du 6 dl melk, legges det inn en hel liter.")}
      ${valg("lagerTrekk", "Trekk fra det jeg har", "Handlelisten viser bare det som mangler, og basisvarer under minimum.")}
      ${valg("lagerForst", "Bruk opp først", "Nye ukeplaner velger retter som bruker det som snart går ut, før tilbudene.")}
      ${valg("lagerAuto", "Regn maten som spist når dagen er over", "Da slipper du å svare. Ingrediensene trekkes fra av seg selv neste gang du åpner Matplan.")}
    </div>`;
  }
  // Kalles én gang når planen er hentet fra databasen.
  function oppstart() {
    if (!L.innst("lagerAuto")) return;
    const u = L.uavklart();
    if (!u.length) return;
    L.ta();
    u.forEach(x => L.avklar(x.mon, x.i, true));
    lagre();
    visToast(u.length === 1 ? `Maten fra ${dagTekst(L.iso(u[0].dato))} er regnet som spist.` : `Maten fra ${u.length} dager er regnet som spist.`, "Angre", L.angre);   // siden tegnes av app.js rett etterpå
  }

  return {
    lukket, modal, bilde, datoTekst, dagTekst, grad, navneliste, manglerTekst, redderTekst, varerad, kanFryses, dagknapper, rettrad,
    harLinje, ingMerke, maaltidLinje, ferdigMaaltid, spis, angreLaget, byttDel, settRest,
    visLaget, visLagetRett, lgEndre, lgSted, lgFerdig, visLeggIPlan, leggIPlan,
    listetopp, altKjopt, radInfo, harAltBoks, harIkke, husk, ukekort, tatOpp, frys, bruktOpp, kastet, avklar,
    gaaTil, renderLager, velgSted, velgRetter, flereRetter, sett, basis, basisNy, basisForslag,
    skriv, tast, leggTil, leggTilTekst, visMange, mangeVis, mangeInn,
    visVare, visNy, vareFelt, vareIng, vareMengde, vareSted, vareDato, vareAapnet, vareAvbryt, vareLagre, innstillingsboks, oppstart
  };
})();
