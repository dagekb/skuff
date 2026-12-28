/* ============================================================
   Autopilot: skjermen (fanen #autopilot)

   Fire visninger: Oversikt (det som kommer), Regler (mine), Bibliotek
   (ferdige regler og pakker) og Logg (hva den har gjort, med angre).
   En regel leses som en setning (regelSetning), og skjemaet for egne
   regler viser setningen og «Dette hadde skjedd de neste 30 dagene»
   mens man velger. Motoren er i autopilot.js.
   ============================================================ */

let apVis = "oversikt";       // oversikt | regler | bibliotek | logg
let apGruppe = 0;             // gruppen som vises i biblioteket
let apSkjema = null;          // regelen som lages eller endres (kopi)
let apLoggAntall = 12;

/* ---------------- Regler som setninger ---------------- */

const apListeTekst = l => l.length > 1 ? l.slice(0, -1).join(", ") + " og " + l[l.length - 1] : l[0] || "";
function apRelTekst(n, substantiv) {      // «Dagen før», «Tre dager etter at»
  const etter = substantiv ? "etter" : "etter at", a = Math.abs(n);
  if (!n) return "Dagen";
  const tid = a === 1 ? "Dagen" : a === 7 ? "En uke" : a === 14 ? "To uker" : stor(apTall(a)) + " dager";
  return tid + " " + (n < 0 ? "før" : etter);
}
function regelNaar(r) {
  const n = r.naar, v = r.vilkar || {}, b = esc(barnNavn()), q = t => `«${esc(t)}»`;
  switch (n.type) {
    case "reise_ut": case "reise_hjem": {
      const ut = n.type === "reise_ut", slag = { jobb: "på jobbreise", ferie: "på ferie", hytte: "til hytta", besok: "på besøk", fly: "med fly" }[v.reisetype];
      const fra = { jobb: "fra jobbreise", ferie: "fra ferie", hytte: "fra hytta", besok: "fra besøk", fly: "med fly" }[v.reisetype];
      const verb = ut ? (n.rel > 0 ? "jeg reiste" : "jeg reiser") : (n.rel > 0 ? "jeg kom hjem" : "jeg kommer hjem");
      const netter = v.minNetter > 0 ? (v.minNetter === 1 ? (ut ? " i minst én natt" : " etter minst én natt") : ut ? ` i minst ${apTall(v.minNetter)} netter` : ` etter minst ${apTall(v.minNetter)} netter`) : "";
      return `${apRelTekst(n.rel)} ${verb} ${ut ? slag || "bort" : fra || ""}`.trim() + netter;
    }
    case "barn_kommer": return `${apRelTekst(n.rel)} ${b} ${n.rel > 0 ? "kom" : "kommer"}`;
    case "barn_drar": return `${apRelTekst(n.rel)} ${b} ${n.rel > 0 ? "dro" : "drar"}`;
    case "barn_siden": return n.n === 1 ? `Den første dagen med ${b}` : `Når ${b} har vært her i ${apTall(n.n)} dager`;
    case "barn_borte": return `Når ${b} har vært borte i ${apFlertall(n.n, "dag", "dager")}`;
    case "ukedag": return `${{ 1: "Hver", 2: "Annenhver", 4: "Hver fjerde" }[n.hver] || "Hver"} ${UKEDAG[n.dag]}`;
    case "datomnd": return n.dag >= 31 ? "Siste dag i måneden" : `Den ${n.dag}. hver måned`;
    case "maaned": return n.mnd.length ? `Når det blir ${apListeTekst(n.mnd.slice().sort((a, c) => a - c).map(m => MAANED[m - 1])).replace(" og ", " eller ")}` : "Når det blir …";
    case "avtale": {
      const burs = /^bursdag/i.test(n.ord || "");
      if (burs) return n.rel ? `${apRelTekst(n.rel, true)} en bursdag` : "På bursdager";
      const med = n.ord ? ` med ordet ${q(n.ord)}` : "";
      return n.rel ? `${apRelTekst(n.rel, true)} en avtale${med}` : `Når jeg har en avtale${med}`;
    }
    case "oppgsiden": return `Når det er ${apFlertall(n.n, "dag", "dager")} siden ${n.tekst ? q(n.tekst) : "oppgaven"} sist ble gjort`;
    case "vaer": return `${apRelTekst(n.rel)} ${AP_VAER[n.vaer].setning}${n.vaer === "varmt" ? ` ${n.grense == null ? 20 : n.grense} grader` : n.vaer === "kaldt" ? ` ${String(n.grense == null ? -10 : n.grense).replace("-", "−")} grader` : ""}`;
    case "matut": return n.n ? `Når matvarer går ut innen ${apFlertall(n.n, "dag", "dager")}` : "Når matvarer går ut i dag";
    case "ingenmatplan": return `På ${UKEDAG[n.dag]}, hvis neste uke mangler matplan`;
  }
  return "";
}
function regelVilkar(r) {
  const v = r.vilkar || {}, b = esc(barnNavn()), ut = [];
  if (v.barn === "her") ut.push(`${b} er her`);
  if (v.barn === "ikke") ut.push(`${b} ikke er her`);
  if (v.hjemme) ut.push("jeg er hjemme");
  if (v.dager === "hverdag") ut.push("det er hverdag");
  if (v.dager === "helg") ut.push("det er helg");
  let t = ut.length ? `, bare når ${apListeTekst(ut)}` : "";
  if (r.naar.type === "vaer" && r.naar.hvile > 1) t += `, ${(AP_HVILE[r.naar.hvile] || `Høyst hver ${r.naar.hvile}. dag`).toLowerCase()}`;
  if (v.ikkeSiste) t += `, men ikke hvis det er gjort de siste ${apTall(v.ikkeSiste)} dagene`;
  return t;
}
function regelGjor(g, r) {
  const hvem = r && r.naar.type === "avtale" && /^bursdag/i.test(r.naar.ord || "") ? "bursdagsbarnet" : "avtalen";
  const t = x => esc(stor(String(x || "…")).replace(/\.$/, "").replace(/\{barnet\}/gi, barnNavn()).replace(/\{varer\}/gi, "varene").replace(/\{avtale\}/gi, hvem).replace(/^avtalen/, "Avtalen").replace(/\{reise\}/gi, "reisen"));
  if (g.type === "oppgave") return `legg til «${t(g.tekst)}»${{ innen: ", med frist den dagen", uke: ", en gang den uken", fri: ", når det passer" }[g.naar] || ""}`;
  if (g.type === "liste") return `start sjekklisten «${t(g.navn)}»${g.barn ? ` sammen med ${esc(barnNavn())}` : ""}`;
  if (g.type === "husk") return `minn meg på: «${t(g.tekst)}»`;
  const x = g.mal || state.rutiner.find(y => y.id === g.rutine);
  return `ta fram rutinen «${x ? esc(x.navn) : "…"}»`;
}
function regelSetning(r) { return `<b>${regelNaar(r)}</b>${regelVilkar(r)}: ${apListeTekst(r.gjor.map(g => regelGjor(g, r)))}.`; }
const regelIkon = r => r.ikon || AP_UTLOSERE[r.naar.type].ikon;

/* ---------------- Det som kommer ---------------- */

// Hva en regel ville gjort fra i dag og noen dager fram. null = kan ikke vites nå.
function apForhandsvis(r, dager) {
  const h = apHendelser(r, iDag(), pluss(iDag(), dager));
  return h && h.filter(x => x.d >= iso(iDag()) && apVilkarOk(r, x) && !apNyligGjort(r, x)).sort((a, b) => a.d.localeCompare(b.d));
}
function apFremover(dager) {
  const ut = {};
  state.regler.filter(r => r.paa).forEach(r => (apForhandsvis(r, dager) || []).forEach(h => {
    const e = state.autoLogg[h.noekkel];
    if (e && e.hva.every(p => p.s === "angret")) return;
    r.gjor.forEach(g => {
      const p = e && e.hva.find(x => x.a === g.id);
      if (p && p.s === "angret") return;
      const o = p && p.t === "oppgave" && p.id ? finnOppgave(p.id) : null;
      if (p && p.t === "oppgave" && p.s === "aktiv" && !o) return;          // slettet av brukeren
      (ut[h.d] = ut[h.d] || []).push({ ikon: regelIkon(r), type: g.type, inne: !!p, gjort: !!(o && o.gjort), grunn: h.grunn,
        tekst: g.type === "liste" ? apFyll(g.navn, h.ctx) : g.type === "rutine" ? ((state.rutiner.find(x => x.id === g.rutine) || {}).navn || "Rutine") : apFyll(g.tekst, h.ctx) });
    });
  }));
  return ut;
}

/* ---------------- Fanen ---------------- */

function visAutopilot() {
  const paa = state.regler.filter(r => r.paa).length, kn = (k, t) => `<button type="button" role="tab" data-a="apVis" data-v="${k}" aria-selected="${apVis === k}">${t}</button>`;
  if (apSkjema) return apSkjemaKort();
  return `${apHelt(paa)}
    <div class="segvalg ap-faner" role="tablist">${kn("oversikt", "✨ Oversikt")}${kn("regler", `📜 Regler${state.regler.length ? ` <small>${state.regler.length}</small>` : ""}`)}${kn("bibliotek", "📚 Bibliotek")}${kn("logg", "🧾 Logg")}</div>
    ${apVis === "regler" ? apRegler() : apVis === "bibliotek" ? apBibliotek() : apVis === "logg" ? apLoggVis() : apOversikt(paa)}`;
}
FANER.autopilot = visAutopilot;
TITLER.autopilot = "Autopilot";
HANDLING.apVis = b => { apVis = b.dataset.v; render(); };

function apRobot(sover) {
  return `<svg class="ap-robot ${sover ? "sover" : ""}" viewBox="0 0 160 140" aria-hidden="true">
    <ellipse class="ar-skygge" cx="80" cy="132" rx="38" ry="5"/>
    <g class="ar-bane"><circle cx="80" cy="70" r="62"/></g>
    <g class="ar-sat a"><text x="80" y="14" text-anchor="middle">🧳</text></g><g class="ar-sat b"><text x="80" y="14" text-anchor="middle">🍽️</text></g><g class="ar-sat c"><text x="80" y="14" text-anchor="middle">☔</text></g>
    <g class="ar-kropp"><path class="ar-ant" d="M80 34v-10"/><circle class="ar-lys" cx="80" cy="21" r="5"/><rect class="ar-hode" x="46" y="34" width="68" height="52" rx="22"/><rect class="ar-visir" x="55" y="45" width="50" height="29" rx="14"/>
      <g class="ar-oyne"><circle cx="70" cy="59" r="4.6"/><circle cx="90" cy="59" r="4.6"/></g><g class="ar-lukket"><path d="M64 60q6 4 12 0M84 60q6 4 12 0"/></g>
      <path class="ar-arm v" d="M52 98q-14 4-14 16"/><path class="ar-arm h" d="M108 98q14-2 18-16"/><rect class="ar-mage" x="54" y="90" width="52" height="34" rx="16"/><path class="ar-hjerte" d="M80 115c-14-9-7-17 0-11 7-6 14 2 0 11z"/></g>
    <g class="ar-z"><text x="112" y="34">z</text><text x="124" y="22">z</text></g></svg>`;
}
function apHelt(paa) {
  const uke = Object.values(state.autoLogg).filter(e => e.tid > Date.now() - 7 * 864e5).reduce((s, e) => s + e.hva.filter(p => p.s === "aktiv").length, 0);
  const p = state.autoPause;
  return `<section class="kort ap-helt">${apRobot(p || !paa)}<div>
      <h2>${p ? "Autopiloten tar en pause" : paa ? "Autopiloten passer på" : "Hei! Jeg er autopiloten din"}</h2>
      <p class="svak">${p ? "Ingenting nytt blir laget før du slår den på igjen." : paa ? `${stor(apFlertall(paa, "regel", "regler"))} er på. ${uke ? `Den siste uken la jeg inn ${apFlertall(uke, "ting", "ting")} for deg.` : "Jeg sier fra når noe skjer."}` : "Jeg følger med på reisene, barnet, været og maten, og legger inn det som må gjøres. Velg en pakke for å komme i gang."}</p>
      <div class="knapper"><button type="button" class="knapp primar" data-a="apNy">➕ Lag en regel</button>${paa || p ? `<button type="button" class="knapp" data-a="apPause">${p ? "▶️ Slå på igjen" : "⏸️ Ta pause"}</button>` : ""}</div>
    </div></section>`;
}
HANDLING.apPause = () => { state.autoPause = !state.autoPause; if (state.autoPause) { lagre(); render(); visToast("Autopiloten har pause. Det som alt er lagt inn, blir stående."); } else { apKjorNaa(); visToast("Autopiloten er på igjen."); } };

function apOversikt(paa) {
  const f = apFremover(14), dager = Object.keys(f).sort();
  let html = paa ? "" : apPakker();
  html += `<section class="kort"><h2>🔭 De neste to ukene</h2>
    ${!paa ? `<p class="svak">Slå på en pakke eller en regel, så ser du her hva som kommer til å skje.</p>` : dager.length ? `<ol class="ap-tid">${dager.map(d => `<li class="${d === iso(iDag()) ? "idag" : ""}"><div class="at-dag"><b>${stor(dagTekst(fraIso(d)))}</b>${LIVSPLAN.dagerMellom(iDag(), fraIso(d)) < 7 ? `<small>${kortDato(fraIso(d))}</small>` : ""}${apDagMerker(d)}</div>
      <ul>${f[d].map(x => `<li class="${x.gjort ? "gjort" : ""}"><span aria-hidden="true">${esc(x.ikon)}</span><div><b>${esc(stor(x.tekst))}</b><small>${apTypeIkon(x.type)} ${esc(x.grunn)}${x.gjort ? " · gjort ✓" : x.inne ? " · lagt inn" : ""}</small></div></li>`).join("")}</ul></li>`).join("")}</ol>`
      : `<p class="svak">Ingenting på vei akkurat nå. Reglene venter på at noe skjer i kalenderen, været eller matlageret.</p>`}
    ${paa && vaer.status !== "ok" && state.regler.some(r => r.paa && r.naar.type === "vaer") ? `<p class="tips">Værreglene trenger et sted. <button type="button" class="lenkeknapp" data-a="fane" data-fane="innst">Velg sted</button></p>` : ""}</section>
  ${apPasser()}
  ${paa ? apPakker() : ""}
  <details class="kort ap-hjelp"><summary><h2>💬 Slik virker autopiloten</h2></summary><ul class="enkel">
    <li>👀 <b>Den følger med.</b> Hver gang du åpner siden eller endrer kalenderen, ser den på reglene dine.</li>
    <li>✅ <b>Den lager helt vanlige oppgaver.</b> De havner i planen din, og du kan endre, flytte og slette dem.</li>
    <li>🧳 <b>Flytter du en reise, flytter alt med.</b> Avlyser du den, forsvinner det også. Det du selv har endret, lar den være.</li>
    <li>🙅 <b>Sletter du noe, kommer det ikke tilbake.</b> Og samme ting lages aldri to ganger.</li>
    <li>🧾 <b>Alt står i loggen,</b> med grunnen, og kan angres.</li></ul></details>`;
  return html;
}
function apDagMerker(d) { const st = LIVSPLAN.status(fraIso(d), state); return st.borte || st.barn || st.besok ? `<i>${st.borte ? "🧳" : ""}${st.barn ? "👧" : ""}${st.besok ? "☕" : ""}</i>` : ""; }

// Regler fra biblioteket som hadde slått til snart med kalenderen slik den er.
function apProeve(m) { return { id: "proeve-" + m.id, fra: iso(iDag()), naar: m.naar, vilkar: m.vilkar, gjor: m.gjor, ikon: m.ikon }; }
function apPasser() {
  const har = new Set(state.regler.map(r => r.mal)), ut = [];
  APBANK.forEach(g => g.regler.forEach(m => {
    if (har.has(m.id) || !AP_UTLOSERE[m.naar.type].rel) return;
    const h = apForhandsvis(apProeve(m), 14);
    if (h && h.length) ut.push({ m, h: h[0] });
  }));
  if (!ut.length) return "";
  // Litt fra hver type, det nærmeste først.
  const sett = {}, valgt = ut.sort((a, b) => a.h.d.localeCompare(b.h.d)).filter(x => (sett[x.m.naar.type] = (sett[x.m.naar.type] || 0) + 1) <= 2).slice(0, 5);
  return `<section class="kort"><h2>💡 Passer for deg nå</h2><p class="svak liten">Disse hadde slått til snart, med kalenderen og været slik det er.</p>
    <ul class="ap-bank">${valgt.map(({ m, h }) => apBankRad(m, `${stor(dagTekst(fraIso(h.d)))}: ${esc(h.grunn)}`)).join("")}</ul></section>`;
}

function apPakker() {
  return `<section class="kort"><h2>🎁 Kom i gang</h2><p class="svak liten">En pakke er flere regler på én gang. Du kan slå av enkeltregler etterpå.</p>
    <div class="ap-pakker">${APPAKKER.map(p => {
      const n = p.regler.filter(id => state.regler.some(r => r.mal === id && r.paa)).length, alle = n === p.regler.length;
      return `<article class="ap-pakke ${alle ? "paa" : ""}"><h3><span aria-hidden="true">${p.ikon}</span> ${p.navn}</h3><p>${p.tekst}</p>
        <details><summary>${p.regler.length} regler${n && !alle ? `, ${n} er på` : ""}</summary><ul>${p.regler.map(id => { const m = apBankRegel(id); return `<li>${m.ikon} ${esc(m.navn)}</li>`; }).join("")}</ul></details>
        <button type="button" class="knapp ${alle ? "" : "primar"}" data-a="apPakke" data-id="${p.id}" data-paa="${alle ? 0 : 1}">${alle ? "✓ På. Slå av" : n ? "Slå på resten" : "Slå på"}</button></article>`;
    }).join("")}</div></section>`;
}
HANDLING.apPakke = b => {
  const p = APPAKKER.find(x => x.id === b.dataset.id);
  if (!p) return;
  if (b.dataset.paa === "1") {
    const kort = b.closest(".ap-pakke");
    p.regler.forEach(id => { const r = state.regler.find(x => x.mal === id); if (!r || !r.paa) apSlaPaa(id); });
    apKonfetti(kort, 18);
    const res = apKjorNaa();
    visToast(`${p.ikon} «${p.navn}» er på.${res.laget.length ? ` ${stor(apFlertall(res.laget.length, "ting", "ting"))} er alt lagt inn.` : ""}`);
  } else {
    p.regler.forEach(id => { const r = state.regler.find(x => x.mal === id); if (r && r.paa) { r.paa = false; apTrekkRegel(r); } });
    apKjorNaa(); visToast(`«${p.navn}» er slått av.`);
  }
};

function apBryter(paa, handling, id, navn) { return `<button type="button" class="ap-bryter" role="switch" aria-checked="${paa}" data-a="${handling}" data-id="${esc(id)}" aria-label="${esc(navn)}"><i></i></button>`; }
function apBankRad(m, under) {
  const r = state.regler.find(x => x.mal === m.id);
  return `<li><span class="ap-ikon" aria-hidden="true">${m.ikon}</span><div><b>${esc(m.navn)}</b><small>${under || regelSetning(m)}</small></div>${apBryter(!!(r && r.paa), "apBank", m.id, m.navn)}</li>`;
}
HANDLING.apBank = b => {
  const r = state.regler.find(x => x.mal === b.dataset.id), m = apBankRegel(b.dataset.id);
  if (r && r.paa) { r.paa = false; apTrekkRegel(r); apKjorNaa(); visToast("Regelen er slått av."); return; }
  if (!apSlaPaa(b.dataset.id)) { visToast("Du har så mange regler som det er plass til. Slett noen først."); return; }
  const res = apKjorNaa();
  visToast(`${m.ikon} Regelen er på.${res.laget.length ? ` La inn «${res.laget[0].tekst}»${res.laget.length > 1 ? " med mer" : ""}.` : ""}`);
};

function apBibliotek() {
  const g = APBANK[apGruppe] || APBANK[0];
  return `<div class="ap-grupper" role="group" aria-label="Grupper">${APBANK.map((x, i) => { const n = x.regler.filter(m => state.regler.some(r => r.mal === m.id && r.paa)).length;
      return `<button type="button" class="ap-valg" data-a="apGruppe" data-i="${i}" aria-pressed="${x === g}">${x.ikon} ${x.navn}${n ? ` <small>${n}</small>` : ""}</button>`; }).join("")}</div>
    <section class="kort"><h2>${g.ikon} ${g.navn}</h2><ul class="ap-bank">${g.regler.map(m => apBankRad(m)).join("")}</ul></section>
    <p class="svak liten">Slår du på en regel, kan du endre den under Regler etterpå.</p>`;
}
HANDLING.apGruppe = b => { apGruppe = +b.dataset.i; render(); };

function apRegler() {
  if (!state.regler.length) return `<section class="kort ap-tomt"><p class="ov-stor" aria-hidden="true">📜</p><h2>Ingen regler ennå</h2><p class="svak">Slå på noen fra biblioteket, eller lag din egen. En regel er en setning: «Dagen før jeg reiser bort: legg til tømme kjøleskapet».</p>
    <div class="knapper"><button type="button" class="knapp primar" data-a="apNy">➕ Lag en regel</button><button type="button" class="knapp" data-a="apVis" data-v="bibliotek">📚 Åpne biblioteket</button></div></section>`;
  const grupper = {};
  state.regler.forEach(r => { const g = AP_UTLOSERE[r.naar.type].gruppe; (grupper[g] = grupper[g] || []).push(r); });
  return Object.entries(grupper).map(([g, l]) => `<section class="kort"><h2>${esc(g === "Barnet" ? stor(barnNavn()) : g)}</h2><ul class="ap-regler">${l.map(r => {
    const f = r.paa ? apForhandsvis(r, 45) : null;
    return `<li class="${r.paa ? "" : "av"}"><span class="ap-ikon" aria-hidden="true">${esc(regelIkon(r))}</span><div><p>${regelSetning(r)}</p>
      <small>${!r.paa ? "Slått av" : f === null ? (r.naar.type === "vaer" ? "Venter på værmeldingen" : "Følger med") : f.length ? "Neste gang: " + dagTekst(fraIso(f[0].d)) : "Venter på at det skjer"}</small>
      <span class="ap-knapper"><button type="button" class="lenkeknapp" data-a="apEndre" data-id="${esc(r.id)}">✏️ Endre</button><button type="button" class="lenkeknapp" data-a="apSlett" data-id="${esc(r.id)}">Slett</button></span></div>${apBryter(r.paa, "apAvPaa", r.id, r.navn || "Regel")}</li>`; }).join("")}</ul></section>`).join("");
}
const apFinnRegel = id => state.regler.find(r => r.id === id);
HANDLING.apAvPaa = b => {
  const r = apFinnRegel(b.dataset.id);
  if (!r) return;
  r.paa = !r.paa;
  if (r.paa) r.fra = iso(iDag()); else apTrekkRegel(r);
  apKjorNaa(); visToast(r.paa ? "Regelen er på." : "Regelen er av. Det den hadde lagt inn framover, er tatt bort.");
};
HANDLING.apSlett = b => {
  const r = apFinnRegel(b.dataset.id);
  if (!r || !confirm("Slette regelen? Det den har lagt inn framover og som du ikke har rørt, tas bort.")) return;
  apTrekkRegel(r);
  state.regler = state.regler.filter(x => x !== r);
  apKjorNaa(); visToast("Regelen er slettet.");
};

/* ---------------- Loggen ---------------- */

function apStatusTekst(p) {
  if (p.s === "trukket") return "tatt bort, grunnen falt bort";
  if (p.s === "angret") return "angret";
  if (p.s === "fantes") return "sto på lista fra før";
  if (p.s === "utgatt") return "dagen gikk";
  if (p.t === "oppgave") { const o = finnOppgave(p.id); return !o ? "ryddet bort av deg" : o.ferdig || o.gjort ? "gjort ✓" : "i planen"; }
  if (p.t === "liste") { const l = state.sjekklister.find(x => x.id === p.id); return !l ? "ferdig" : l.ferdig ? "gjort ✓" : `${l.punkter.filter(x => x.ok).length} av ${l.punkter.length}`; }
  return p.t === "husk" ? "påminnelse" : "rutine";
}
function apLoggVis() {
  const alle = Object.entries(state.autoLogg).sort((a, b) => (b[1].tid || 0) - (a[1].tid || 0) || b[1].d.localeCompare(a[1].d)), idag = iso(iDag());
  if (!alle.length) return `<section class="kort ap-tomt"><p class="ov-stor" aria-hidden="true">🧾</p><h2>Loggen er tom</h2><p class="svak">Alt autopiloten gjør, står her med grunnen, og kan angres.</p></section>`;
  return `<section class="kort"><h2>🧾 Hva autopiloten har gjort</h2><p class="svak liten">Det nyeste først. Angrer du noe, kommer det ikke tilbake av seg selv.</p>
    <ul class="ap-logg">${alle.slice(0, apLoggAntall).map(([k, e]) => {
      const kanAngre = e.hva.some(p => p.s === "aktiv" && (p.t === "oppgave" ? (o => o && !o.ferdig && !o.gjort)(finnOppgave(p.id)) : p.t === "liste" ? state.sjekklister.some(l => l.id === p.id && !l.ferdig) : (p.til || p.d || "") >= idag));
      const kanGjore = !kanAngre && e.d >= idag && e.hva.some(p => p.s === "angret") && !!apFinnRegel(e.r);
      return `<li><span class="ap-ikon" aria-hidden="true">${esc(e.i)}</span><div><b>${esc(e.n || "Regel")}</b><small>${esc(e.grunn)} · for ${dagTekst(fraIso(e.d))}</small>
        <ul>${e.hva.map(p => `<li class="s-${p.s}">${apTypeIkon(p.t)} ${esc(stor(p.tekst || ""))} <span>${apStatusTekst(p)}</span></li>`).join("")}</ul></div>
        ${kanAngre ? `<button type="button" class="knapp liten-knapp" data-a="apAngre" data-k="${esc(k)}">↩ Angre</button>` : kanGjore ? `<button type="button" class="knapp liten-knapp" data-a="apGjorOm" data-k="${esc(k)}">Gjør om</button>` : ""}</li>`; }).join("")}</ul>
    ${alle.length > apLoggAntall ? `<button type="button" class="lenkeknapp" data-a="apMerLogg">Vis flere (${alle.length - apLoggAntall})</button>` : ""}</section>`;
}
HANDLING.apMerLogg = () => { apLoggAntall += 30; render(); };
HANDLING.apAngre = b => { const n = apAngre(b.dataset.k); apKjorNaa(); visToast(n ? "Angret. Det kommer ikke tilbake." : "Det var ingenting igjen å angre."); };
HANDLING.apGjorOm = b => { apGjorOm(b.dataset.k); apKjorNaa(); visToast("Lagt inn igjen."); };

/* ---------------- Skjemaet for egne regler ---------------- */

const AP_START = {
  reise_ut: { rel: -1 }, reise_hjem: { rel: 0 }, barn_kommer: { rel: -1 }, barn_drar: { rel: -1 }, barn_siden: { n: 3 }, barn_borte: { n: 3 }, ukedag: { dag: 0, hver: 1 }, datomnd: { dag: 1 },
  maaned: { mnd: [] }, avtale: { ord: "", rel: -1 }, oppgsiden: { tekst: "", n: 30 }, vaer: { vaer: "frost", rel: -1, hvile: 3 }, matut: { n: 2 }, ingenmatplan: { dag: 6 }
};
const apNyGjor = type => ({ oppgave: { type, tekst: "", sted: "inne", str: "halv", naar: "dag", viktig: false }, liste: { type, navn: "", punkter: [], barn: false, dager: 1 }, husk: { type, tekst: "", ikon: "🔔", dager: 1 }, rutine: { type, rutine: (state.rutiner[0] || {}).id || "" } }[type]);

HANDLING.apNy = () => {
  apSkjema = { id: "", navn: "", ikon: "", paa: true, fra: iso(iDag()), naar: Object.assign({ type: "reise_ut" }, AP_START.reise_ut), vilkar: {}, gjor: [Object.assign({ id: "a0" }, apNyGjor("oppgave"))] };
  if (aktivFane === "autopilot") render(); else byttFane("autopilot");
  window.scrollTo(0, 0);
};
HANDLING.apEndre = b => { const r = apFinnRegel(b.dataset.id); if (!r) return; apSkjema = apKopi(r); render(); window.scrollTo(0, 0); };
HANDLING.apAvbryt = () => { apSkjema = null; render(); window.scrollTo(0, 0); };

const apVelg = (sti, valg, verdi, tall) => `<select class="felt" data-ap="${sti}" ${tall ? 'data-tall="1"' : ""}>${valg.map(([v, t]) => `<option value="${esc(v)}" ${String(v) === String(verdi == null ? "" : verdi) ? "selected" : ""}>${esc(t)}</option>`).join("")}</select>`;
const apRelValg = (verdi, substantiv) => { const l = [-14, -10, -7, -5, -4, -3, -2, -1, 0, 1, 2, 3, 7, 14]; if (!l.includes(verdi)) l.push(verdi); return l.sort((a, b) => a - b).map(n => [n, n || !substantiv ? apRelTekst(n, substantiv) : "Samme dag som"]); };
const apTallValg = (l, verdi, f) => (l.includes(verdi) ? l : l.concat(verdi).sort((a, b) => a - b)).map(n => [n, f(n)]);

function apNaarFelt(n) {
  const b = barnNavn(), rel = s => apVelg("naar.rel", apRelValg(n.rel, s), n.rel, 1), dag = v => apVelg("naar.dag", [1, 2, 3, 4, 5, 6, 0].map(d => [d, UKEDAG[d]]), v, 1);
  const o = t => `<span>${esc(t)}</span>`;
  switch (n.type) {
    case "reise_ut": return rel() + o("jeg reiser bort");
    case "reise_hjem": return rel() + o("jeg kommer hjem");
    case "barn_kommer": return rel() + o(b + " kommer");
    case "barn_drar": return rel() + o(b + " drar");
    case "barn_siden": return o(`${stor(b)} har vært her i`) + apVelg("naar.n", apTallValg([1, 2, 3, 4, 5, 6, 7, 10, 14], n.n, x => apFlertall(x, "dag", "dager")), n.n, 1);
    case "barn_borte": return o(`${stor(b)} har vært borte i`) + apVelg("naar.n", apTallValg([1, 2, 3, 4, 5, 6, 7, 10, 14], n.n, x => apFlertall(x, "dag", "dager")), n.n, 1);
    case "ukedag": return apVelg("naar.hver", [[1, "Hver"], [2, "Annenhver"], [4, "Hver fjerde"]], n.hver, 1) + dag(n.dag);
    case "datomnd": return o("Den") + apVelg("naar.dag", Array.from({ length: 31 }, (_, i) => [i + 1, i === 30 ? "siste dagen" : i + 1 + "."]), n.dag, 1) + o("hver måned");
    case "maaned": return `<div class="ap-mnd">${MAANED.map((m, i) => `<button type="button" class="ap-valg" data-a="apMnd" data-i="${i + 1}" aria-pressed="${n.mnd.includes(i + 1)}">${m.slice(0, 3)}</button>`).join("")}</div>`;
    case "avtale": return rel(true) + o("en avtale med ordet") + `<input class="felt" data-ap="naar.ord" maxlength="40" value="${esc(n.ord)}" placeholder="f.eks. «trening»" aria-label="Ord i avtalen">`;
    case "oppgsiden": return `<input class="felt bred" data-ap="naar.tekst" maxlength="60" value="${esc(n.tekst)}" placeholder="Oppgaven, f.eks. «Vaske bilen»" aria-label="Oppgaven" list="ap-oppgaver"><datalist id="ap-oppgaver">${[...new Set(state.oppgaver.map(x => x.tekst).concat(state.logg.map(x => x.t)))].slice(-60).map(t => `<option value="${esc(t)}">`).join("")}</datalist>` + o("er ikke gjort på") + apVelg("naar.n", apTallValg([7, 14, 21, 30, 45, 60, 90, 180, 365], n.n, x => apFlertall(x, "dag", "dager")), n.n, 1);
    case "vaer": return apVelg("naar.rel", [[-1, "Dagen før"], [0, "Samme dag"]], n.rel, 1) + `<div class="ap-mnd">${Object.entries(AP_VAER).map(([k, v]) => `<button type="button" class="ap-valg" data-a="apVaerValg" data-v="${k}" aria-pressed="${n.vaer === k}">${v.ikon} ${v.navn}</button>`).join("")}</div>`
      + (n.vaer === "varmt" ? o("Over") + apVelg("naar.grense", apTallValg([15, 18, 20, 23, 25, 28], n.grense == null ? 20 : n.grense, x => x + " grader"), n.grense == null ? 20 : n.grense, 1) : n.vaer === "kaldt" ? o("Under") + apVelg("naar.grense", apTallValg([-20, -15, -10, -5], n.grense == null ? -10 : n.grense, x => "−" + -x + " grader"), n.grense == null ? -10 : n.grense, 1) : "")
      + apVelg("naar.hvile", Object.entries(AP_HVILE), n.hvile, 1);
    case "matut": return o("Noe i matlageret går ut") + apVelg("naar.n", apTallValg([0, 1, 2, 3, 5, 7], n.n, x => x ? "innen " + apFlertall(x, "dag", "dager") : "i dag"), n.n, 1);
    case "ingenmatplan": return o("Neste uke har ingen matplan på") + dag(n.dag);
  }
  return "";
}
function apVilkarFelt(r) {
  const v = r.vilkar, b = barnNavn(), x = (n, verdi, t) => `<button type="button" class="ap-valg" data-a="apVilkar" data-n="${n}" data-v="${verdi}" aria-pressed="${String(v[n] || "") === String(verdi)}">${esc(t)}</button>`;
  const reise = /^reise/.test(r.naar.type), oppg = r.gjor.some(g => g.type === "oppgave");
  return `<div class="ap-valgrad">${x("barn", "her", `👧 ${stor(b)} er her`)}${x("barn", "ikke", `🙋 ${stor(b)} er ikke her`)}${reise ? "" : x("hjemme", true, "🏠 Jeg er hjemme")}${x("dager", "hverdag", "💼 Hverdag")}${x("dager", "helg", "🌞 Helg")}</div>
    ${reise ? `<div class="ap-linje"><span>Turen er minst</span>${apVelg("vilkar.minNetter", [["", "en dagstur"], ...[1, 2, 3, 4, 5, 7, 10].map(n => [n, apFlertall(n, "natt", "netter")])], v.minNetter, 1)}<span>og av typen</span>${apVelg("vilkar.reisetype", [["", "alle slag"], ["jobb", "jobbreise"], ["ferie", "ferie"], ["hytte", "hyttetur"], ["besok", "besøk"], ["fly", "flyreise"]], v.reisetype)}</div>` : ""}
    ${oppg ? `<div class="ap-linje"><span>Ikke hvis den er gjort de siste</span>${apVelg("vilkar.ikkeSiste", [["", "– (spiller ingen rolle)"], ...[3, 5, 7, 10, 14, 30].map(n => [n, apTall(n) + " dagene"])], v.ikkeSiste, 1)}</div>` : ""}`;
}
function apGjorFelt(g, i, antall) {
  const p = `gjor.${i}.`, x = (n, verdi, t) => `<button type="button" class="ap-valg" data-a="apGjorValg" data-i="${i}" data-n="${n}" data-v="${verdi}" aria-pressed="${String(g[n])  === String(verdi)}">${t}</button>`;
  const topp = `<div class="ap-gjor-topp"><b>${{ oppgave: "✅ Legg til en oppgave", liste: "📋 Start en sjekkliste", husk: "🔔 Minn meg på noe", rutine: "🌅 Ta fram en rutine" }[g.type]}</b>${antall > 1 ? `<button type="button" class="hl-x" data-a="apGjorBort" data-i="${i}" aria-label="Fjern">✕</button>` : ""}</div>`;
  const dager = `<div class="ap-linje"><span>Vises i</span>${apVelg(p + "dager", apTallValg([1, 2, 3, 5, 7, 14], g.dager, n => apFlertall(n, "dag", "dager")), g.dager, 1)}</div>`;
  if (g.type === "oppgave") return `<div class="ap-gjor">${topp}<input class="felt" data-ap="${p}tekst" maxlength="120" value="${esc(g.tekst)}" placeholder="F.eks. «Tømme kjøleskapet»" aria-label="Oppgaven">
    <div class="ap-valgrad">${x("sted", "inne", "🏠 Inne")}${x("sted", "ute", "🌳 Ute")}${x("viktig", true, "⭐ Viktig")}</div>
    <div class="ap-linje">${apVelg(p + "str", Object.keys(STORRELSE).map(k => [k, STORRELSE[k].navn]), g.str)}${apVelg(p + "naar", Object.entries(AP_NAAR_GJORT), g.naar)}</div></div>`;
  if (g.type === "liste") return `<div class="ap-gjor">${topp}<input class="felt" data-ap="${p}navn" maxlength="60" value="${esc(g.navn)}" placeholder="Navn, f.eks. «Klar for tur»" aria-label="Navn på sjekklisten">
    <textarea class="felt" data-ap="${p}punkter" rows="4" placeholder="Ett punkt per linje. Du kan starte med en emoji.">${esc(g.punkter.join("\n"))}</textarea>
    <div class="ap-valgrad">${x("barn", true, `👧 Sammen med ${esc(barnNavn())}`)}</div>${dager}</div>`;
  if (g.type === "husk") return `<div class="ap-gjor">${topp}<input class="felt" data-ap="${p}tekst" maxlength="120" value="${esc(g.tekst)}" placeholder="F.eks. «Lad powerbanken»" aria-label="Påminnelsen">${dager}</div>`;
  return `<div class="ap-gjor">${topp}${state.rutiner.length ? apVelg(p + "rutine", state.rutiner.map(r => [r.id, `${r.ikon || "⭐"} ${r.navn}`]), g.rutine) + `<p class="svak liten">Rutinen vises på «I dag» den dagen, også om den ellers gjelder andre dager.</p>` : `<p class="svak">Du har ingen rutiner ennå. <button type="button" class="lenkeknapp" data-a="fane" data-fane="rutiner">Lag en rutine</button></p>`}</div>`;
}
function apSkjemaKort() {
  const r = apSkjema, typer = {};
  Object.entries(AP_UTLOSERE).forEach(([k, u]) => { (typer[u.gruppe] = typer[u.gruppe] || []).push([k, u]); });
  const navn = u => u.navn.replace("Barnet", stor(barnNavn()));
  return `<div class="ap-skjema" id="ap-skjema">
    <section class="kort ap-setning" aria-live="polite"><p class="ap-liten">${r.id ? "Regelen din" : "Den nye regelen"}</p><p id="ap-setning">${regelSetning(r)}</p></section>
    <section class="kort"><h2><span class="ap-nr">1</span> Når …</h2>
      ${Object.entries(typer).map(([g, l]) => `<p class="ap-liten">${esc(g === "Barnet" ? stor(barnNavn()) : g)}</p><div class="ap-valgrad">${l.map(([k, u]) => `<button type="button" class="ap-valg" data-a="apType" data-v="${k}" aria-pressed="${r.naar.type === k}">${u.ikon} ${esc(navn(u))}</button>`).join("")}</div>`).join("")}
      <div class="ap-linje ap-naar">${apNaarFelt(r.naar)}</div></section>
    <section class="kort"><h2><span class="ap-nr">2</span> Bare hvis … <small class="svak">valgfritt</small></h2>${apVilkarFelt(r)}</section>
    <section class="kort"><h2><span class="ap-nr">3</span> … så</h2>${r.gjor.map((g, i) => apGjorFelt(g, i, r.gjor.length)).join("")}
      ${r.gjor.length < 6 ? `<p class="ap-liten">Legg til mer</p><div class="ap-valgrad">${[["oppgave", "✅ Oppgave"], ["liste", "📋 Sjekkliste"], ["husk", "🔔 Påminnelse"], ["rutine", "🌅 Rutine"]].map(([k, t]) => `<button type="button" class="ap-valg" data-a="apGjorNy" data-v="${k}">${t}</button>`).join("")}</div>` : ""}
      ${/^barn|avtale/.test(r.naar.type) || r.naar.type === "matut" ? `<p class="svak liten">Skriv <b>{barnet}</b>${r.naar.type === "avtale" ? " eller <b>{avtale}</b>" : r.naar.type === "matut" ? " eller <b>{varer}</b>" : ""} i teksten, så settes riktig navn inn.</p>` : ""}</section>
    <section class="kort"><h2>🔮 Dette hadde skjedd de neste 30 dagene</h2><div id="ap-prove">${apProveVis()}</div></section>
    <div class="ap-bunn"><button type="button" class="knapp" data-a="apAvbryt">Avbryt</button><button type="button" class="knapp primar" data-a="apLagre">${r.id ? "Lagre endringen" : "✨ Slå på regelen"}</button></div>
  </div>`;
}
function apProveVis() {
  const r = Object.assign({}, apSkjema, { id: "proeve" }), t = r.naar.type;
  if (t === "maaned" && !r.naar.mnd.length) return `<p class="svak">Velg minst én måned.</p>`;
  if (t === "oppgsiden" && !r.naar.tekst.trim()) return `<p class="svak">Skriv hvilken oppgave det gjelder.</p>`;
  const h = apForhandsvis(r, 30);
  if (h === null) return `<p class="svak">${t === "vaer" ? (state.innst.sted ? "Værmeldingen er ikke hentet ennå." : "Velg sted under Innstillinger først, så ser jeg på værmeldingen.") : t === "matut" ? "Matlageret er ikke tilgjengelig akkurat nå." : "Det kan jeg ikke se akkurat nå."}</p>`;
  if (!h.length) return `<p class="svak">${{ vaer: "Ingenting i værmeldingen passer nå. Regelen følger med videre.", matut: "Ingenting i matlageret går ut så snart. Legg inn varer i Matplan, så følger regelen med.", ingenmatplan: "Neste uke har alt en matplan. Regelen sier fra når den mangler." }[t] || "Ingenting i kalenderen passer de neste 30 dagene. Regelen er klar når det skjer."}</p>`;
  return `<ul class="ap-prove">${h.slice(0, 8).map(x => `<li><b>${stor(UKEDAG_KORT[fraIso(x.d).getDay()])} ${kortDato(fraIso(x.d))}</b><span>${esc(x.grunn)}</span></li>`).join("")}</ul>${h.length > 8 ? `<p class="svak liten">… og ${h.length - 8} ganger til.</p>` : ""}${t === "vaer" ? `<p class="svak liten">Værmeldingen rekker rundt to uker fram.</p>` : ""}`;
}
function apSkjemaLevende() {
  const s = document.getElementById("ap-setning"), p = document.getElementById("ap-prove");
  if (s) s.innerHTML = regelSetning(apSkjema);
  if (p) p.innerHTML = apProveVis();
}
// Feltene i skjemaet: data-ap er stien i regelen («naar.rel», «gjor.0.tekst»).
["input", "change"].forEach(t => document.getElementById("app").addEventListener(t, e => {
  const el = e.target, sti = el.dataset && el.dataset.ap;
  if (!sti || !apSkjema) return;
  const d = sti.split("."), siste = d.pop(), maal = d.reduce((o, k) => o && o[k], apSkjema);
  if (!maal) return;
  let v = el.value;
  if (siste === "punkter") v = v.split("\n").map(x => x.trim()).filter(Boolean).slice(0, 30);
  else if (el.dataset.tall) v = v === "" ? undefined : +v;
  if (v === undefined || (d[0] === "vilkar" && v === "")) delete maal[siste]; else maal[siste] = v;
  apSkjemaLevende();
}));
HANDLING.apType = b => { if (apSkjema.naar.type === b.dataset.v) return; apSkjema.naar = Object.assign({ type: b.dataset.v }, apKopi(AP_START[b.dataset.v])); if (!/^reise/.test(b.dataset.v)) { delete apSkjema.vilkar.minNetter; delete apSkjema.vilkar.reisetype; } else delete apSkjema.vilkar.hjemme; render(); };
HANDLING.apMnd = b => { const m = apSkjema.naar.mnd, n = +b.dataset.i; apSkjema.naar.mnd = m.includes(n) ? m.filter(x => x !== n) : m.concat(n); b.setAttribute("aria-pressed", apSkjema.naar.mnd.includes(n)); apSkjemaLevende(); };
HANDLING.apVaerValg = b => { apSkjema.naar.vaer = b.dataset.v; delete apSkjema.naar.grense; render(); };
HANDLING.apVilkar = b => { const v = apSkjema.vilkar, n = b.dataset.n, ny = b.dataset.v === "true" ? true : b.dataset.v; if (v[n] === ny) delete v[n]; else v[n] = ny; b.closest(".ap-valgrad").querySelectorAll(`[data-n="${n}"]`).forEach(x => x.setAttribute("aria-pressed", String(v[n] || "") === x.dataset.v)); apSkjemaLevende(); };
HANDLING.apGjorValg = b => { const g = apSkjema.gjor[+b.dataset.i], n = b.dataset.n; if (b.dataset.v === "true") g[n] = !g[n]; else g[n] = b.dataset.v; b.closest(".ap-valgrad").querySelectorAll(`[data-n="${n}"]`).forEach(x => x.setAttribute("aria-pressed", String(g[n]) === x.dataset.v)); apSkjemaLevende(); };
HANDLING.apGjorNy = b => { apSkjema.gjor.push(Object.assign({ id: "b" + nyId() }, apNyGjor(b.dataset.v))); render(); const l = document.querySelectorAll(".ap-gjor"), f = l[l.length - 1].querySelector(".felt"); if (f) f.focus(); };
HANDLING.apGjorBort = b => { apSkjema.gjor.splice(+b.dataset.i, 1); render(); };
HANDLING.apLagre = () => {
  const r = apSkjema, feil = (t, sel) => { visToast(t); const f = document.querySelector(sel); if (f) { f.scrollIntoView({ block: "center", behavior: apRolig() ? "auto" : "smooth" }); f.focus({ preventScroll: true }); } };
  if (r.naar.type === "maaned" && !r.naar.mnd.length) return feil("Velg minst én måned.", ".ap-mnd button");
  if (r.naar.type === "oppgsiden" && !r.naar.tekst.trim()) return feil("Skriv hvilken oppgave det gjelder.", '[data-ap="naar.tekst"]');
  for (let i = 0; i < r.gjor.length; i++) {
    const g = r.gjor[i];
    if ((g.type === "oppgave" || g.type === "husk") && !g.tekst.trim()) return feil(g.type === "oppgave" ? "Skriv hva oppgaven er." : "Skriv hva du vil minnes på.", `[data-ap="gjor.${i}.tekst"]`);
    if (g.type === "liste" && !g.navn.trim()) return feil("Gi sjekklisten et navn.", `[data-ap="gjor.${i}.navn"]`);
    if (g.type === "liste" && !g.punkter.length) return feil("Skriv minst ett punkt på sjekklisten.", `[data-ap="gjor.${i}.punkter"]`);
    if (g.type === "rutine" && !state.rutiner.some(x => x.id === g.rutine)) return feil("Velg en rutine, eller fjern den fra regelen.", `[data-ap="gjor.${i}.rutine"]`);
  }
  const likhet = x => JSON.stringify([x.naar, x.vilkar, x.gjor.map(g => Object.assign({}, g, { id: 0 }))]);
  const lik = state.regler.find(x => x.id !== r.id && likhet(x) === likhet(apVaskRegel(apKopi(Object.assign({}, r, { id: r.id || "ny" })))));
  if (lik) { visToast("Du har alt en helt lik regel."); return; }
  if (!r.id && state.regler.length >= AP_MAKS_REGLER) { visToast("Du har så mange regler som det er plass til. Slett noen først."); return; }
  const g0 = r.gjor[0], navn = (g0.tekst || g0.navn || (state.rutiner.find(x => x.id === g0.rutine) || {}).navn || "").trim();
  if (!r.mal || !r.navn) r.navn = stor(navn).slice(0, 60);
  if (r.id) {
    const n = state.regler.findIndex(x => x.id === r.id);
    // Det regelen alt hadde lagt inn og ingen har rørt, lages på nytt med de nye valgene.
    if (n >= 0) { apTrekkRegel(state.regler[n], true); state.regler[n] = apVaskRegel(r); }
  } else { r.id = "e-" + nyId(); r.fra = iso(iDag()); state.regler.push(apVaskRegel(r)); }
  apSkjema = null; apVis = "regler";
  const res = apKjorNaa();
  window.scrollTo(0, 0);
  apKonfetti(document.querySelector(".ap-robot"), 18);
  visToast(res.laget.length ? `✨ Regelen er på, og la inn «${res.laget[0].tekst}».` : "✨ Regelen er på.");
};
