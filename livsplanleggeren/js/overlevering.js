/* ============================================================
   Overlevering: når barnet kommer og drar

   Kalenderen (LIVSPLAN.status) sier hvilke dager man har barnet. Første
   dag i en periode er «barnet kommer», siste dag er «barnet drar».
   Til hver av dem lages en huskeliste: det som skal være klart hjemme,
   og det som skal med i sekken. Klærne følger værmeldingen.

   state.overlev = {
     faste:   [{ id, t, ved: "kommer" | "drar" | "begge" }]  egne ting, hver gang
     aldri:   [{ k, t }]           ting man har fjernet
     ok:      { "drar-2026-12-27": [nøkler] }                avkrysninger
     notater: [{ id, t, gjort }]   det som skal sies neste gang
   }
   ============================================================ */

function sikreOverlev(st) {
  if (!reObj(st)) return st;
  if (!reObj(st.overlev)) st.overlev = {};
  const o = st.overlev, gammel = iso(pluss(iDag(), -30));
  o.faste = reTing(o.faste, 60);
  o.faste.forEach(f => { if (!["kommer", "drar", "begge"].includes(f.ved)) f.ved = "begge"; });
  o.aldri = (Array.isArray(o.aldri) ? o.aldri : []).filter(a => reObj(a) && typeof a.k === "string").map(a => ({ k: a.k, t: String(a.t || a.k).slice(0, 80) })).slice(-100);
  if (!reObj(o.ok)) o.ok = {};
  for (const k in o.ok) if (!/^(kommer|drar)-\d{4}-\d\d-\d\d$/.test(k) || k.slice(-10) < gammel || !Array.isArray(o.ok[k])) delete o.ok[k];
  o.notater = (Array.isArray(o.notater) ? o.notater : []).filter(n => reObj(n) && typeof n.id === "string" && typeof n.t === "string" && n.t && (!n.gjort || n.gjort >= gammel)).map(n => Object.assign(n, { t: n.t.slice(0, 200) })).slice(-60);
  return st;
}
const migrerUtenOverlev = migrer;
migrer = st => sikreOverlev(migrerUtenOverlev(st));
sikreOverlev(state);

/* ---------------- Når kommer og drar barnet? ---------------- */

// Alle overleveringer fra i dag og 60 dager fram: [{ type, dato, per }]
function ovHendelser() {
  const idag = iso(iDag()), slutt = iso(pluss(iDag(), 60)), ut = [];
  apBarnPerioder().forEach(p => {
    if (!p.aapenStart && p.fra >= idag && p.fra <= slutt) ut.push({ type: "kommer", dato: p.fra, per: p });
    if (!p.aapenSlutt && p.til >= idag && p.til <= slutt) ut.push({ type: "drar", dato: p.til, per: p });
  });
  return ut.sort((a, b) => a.dato.localeCompare(b.dato) || (a.type === "kommer" ? -1 : 1));
}
const ovNokkel = h => h.type + "-" + h.dato;
// Avkrysningene. Ble dagen flyttet litt i kalenderen, følger de med til den nye dagen.
function ovAvkrysset(h) {
  const ok = state.overlev.ok, k = ovNokkel(h);
  if (ok[k]) return ok[k];
  const finnes = new Set(ovHendelser().map(ovNokkel));
  const gml = Object.keys(ok).find(x => x.startsWith(h.type + "-") && !finnes.has(x) && x.slice(-10) >= iso(iDag()) && Math.abs(LIVSPLAN.dagerMellom(fraIso(x.slice(-10)), fraIso(h.dato))) <= 4);
  return gml ? ok[gml] : [];
}
function ovVaer(h) {
  if (vaer.status !== "ok") return [];
  const fra = fraIso(h.dato), ut = [];
  for (let i = h.type === "drar" ? 1 : 0; i < 6; i++) { const d = pluss(fra, i), v = vaerFor(d); if (v && v.maks != null) ut.push({ d, v }); }
  return ut;
}
function ovListe(h) {
  const b = klaerBehov(ovVaer(h), fraIso(h.dato)), n = LIVSPLAN.dagerMellom(fraIso(h.per.fra), fraIso(h.per.til)) + 1, l = [];
  const leggTil = (k, t) => l.push({ k, t });
  if (h.type === "kommer") {
    leggTil("k-rom", "🛏️ Rommet er klart, med rent sengetøy"); leggTil("k-frokost", "🥣 Frokost og pålegg " + barnNavn() + " liker");
    leggTil("k-middag", "🍝 En enkel middag den første kvelden"); leggTil("k-klaer", "🧦 Rene klær og undertøy" + (n > 1 ? ` til ${apFlertall(n, "dag", "dager")}` : ""));
    leggTil("k-tann", "🪥 Tannbørste og tannkrem"); leggTil("k-medisin", "💊 Medisinene som trengs, er i huset");
    if (b.regn) leggTil("k-regn", "☔ Regntøy og støvler som passer"); if (b.frost) leggTil("k-ull", "🧣 Ull, lue og votter"); if (b.varmt) leggTil("k-sol", "🧢 Solhatt og solkrem");
    leggTil("k-ukeplan", "📝 Jeg vet hva som skjer på skolen eller i barnehagen"); leggTil("k-kos", "🎈 Noe hyggelig å finne på sammen");
  } else {
    leggTil("d-sekk", "🎒 Sekken, med bøker og beskjeder"); leggTil("d-gym", "👟 Gymtøy og innesko"); leggTil("d-klaer", "👕 Rene klær som hører til der");
    leggTil("d-kosedyr", "🧸 Kosedyret"); leggTil("d-lader", "🔌 Nettbrett eller telefon, og laderen"); leggTil("d-medisin", "💊 Medisiner"); leggTil("d-flaske", "🥤 Matboks og drikkeflaske");
    if (b.regn) leggTil("d-regn", "☔ Regntøy og støvler"); if (b.frost) leggTil("d-ull", "🧣 Ull, lue og votter"); if (b.sno) leggTil("d-dress", "🧥 Vinterdress eller varm jakke"); if (b.varmt) leggTil("d-sol", "🧢 Solhatt og badetøy");
  }
  const aldri = new Set(state.overlev.aldri.map(a => a.k)), ok = ovAvkrysset(h);
  return l.filter(r => !aldri.has(r.k)).concat(state.overlev.faste.filter(f => f.ved === "begge" || f.ved === h.type).map(f => ({ k: "e-" + f.id, t: f.t })))
    .map(r => Object.assign(r, { ok: ok.includes(r.k) }));
}
const ovTittel = h => h.type === "kommer" ? `Klar til ${barnNavn()} kommer` : "Dette skal med";
const ovFerdigTekst = h => h.type === "kommer" ? `💛 Alt er klart til ${barnNavn()}!` : "🎒 Sekken er pakket!";

/* ---------------- Fanen Overlevering ---------------- */

let ovValgt = "";      // nøkkelen til overleveringen som vises

function visOverlevering() {
  const alle = ovHendelser();
  if (!alle.length) return ovNavnTips() + `<section class="kort ov-tomt"><p class="ov-stor" aria-hidden="true">🏠 ⇄ 🏡</p><h2>Når kommer ${esc(barnNavn())}?</h2>
    <p class="svak">Merk dagene med ${esc(barnNavn())} i kalenderen, eller sett opp en fast ordning (annenhver uke eller faste dager). Da kommer huskelistene av seg selv, dagen før og samme dag.</p>
    <div class="knapper"><button type="button" class="knapp primar" data-a="fane" data-fane="kalender">📅 Åpne kalenderen</button></div></section>${ovNotater()}`;
  const h = alle.find(x => ovNokkel(x) === ovValgt) || alle[0], v = ovVaer(h);
  const avt = h.type === "kommer" ? ovAvtaler(h.per) : [];
  return ovNavnTips() + `
    <section class="kort"><h2>Dagene med ${esc(barnNavn())}</h2>${ovStripe()}
      <div class="ov-valg" role="tablist">${alle.slice(0, 6).map(x => { const l = ovListe(x), n = l.filter(r => r.ok).length; return `<button type="button" role="tab" class="ov-knapp ${x.type}" data-a="ovVelg" data-k="${ovNokkel(x)}" aria-selected="${x === h}">
        <i>${x.type === "kommer" ? "👋" : "🎒"}</i><b>${x.type === "kommer" ? "Kommer" : "Drar"}</b><small>${ovNaar(x)}</small><span class="ov-mini"><i style="width:${l.length ? Math.round(n / l.length * 100) : 0}%"></i></span></button>`; }).join("")}</div>
      <p class="svak liten">«Drar» er den siste dagen ${esc(barnNavn())} er merket hos deg i kalenderen.</p></section>
    ${ovKort(h, true)}
    ${avt.length ? `<section class="kort"><h2>📌 Mens ${esc(barnNavn())} er her</h2><ul class="enkel">${avt.map(({ a, d }) => `<li>${stor(UKEDAG_KORT[d.getDay()])} ${kortDato(d)}: ${avtaleLinje(a, d)}</li>`).join("")}</ul></section>` : ""}
    ${v.length ? `<section class="kort"><h2>${h.type === "drar" ? "Været de neste dagene" : "Været når " + esc(barnNavn()) + " er her"}</h2><div class="re-vaer">${v.map(({ d, v }) => `<span title="${vaerOrd(v.kode)}"><small>${UKEDAG_KORT[d.getDay()]}</small><i>${vaerIkon(v.kode)}</i><b>${grader(v.maks)}</b><small>${grader(v.min)}</small></span>`).join("")}</div><p class="svak liten">Klærne på lista følger værmeldingen der du bor.</p></section>` : ""}
    ${ovNotater()}`;
}
FANER.overlevering = visOverlevering;
TITLER.overlevering = "Overlevering";
HANDLING.ovVelg = b => { ovValgt = b.dataset.k; render(); };

function ovNavnTips() { return state.innst.barn.trim() ? "" : `<p class="tips">Skriv inn navnet på barnet under <button type="button" class="lenkeknapp" data-a="fane" data-fane="innst">Innstillinger</button>, så blir listene personlige. Navnet vises bare for deg.</p>`; }
function ovNaar(h) { return stor(dagTekst(fraIso(h.dato))); }
function ovAvtaler(per) {
  if (typeof avtalerFor !== "function") return [];
  const ut = [];
  for (let d = fraIso(per.fra); iso(d) <= per.til && ut.length < 12; d = pluss(d, 1)) avtalerFor(d).forEach(a => ut.push({ a, d: new Date(d) }));
  return ut;
}
// Fire uker som små ruter: hos meg, ikke hos meg, og når jeg er borte.
function ovStripe() {
  const start = mandagFor(iDag()), idag = iso(iDag());
  return `<div class="ov-stripe" role="img" aria-label="De neste fire ukene">${["m", "t", "o", "t", "f", "l", "s"].map(x => `<small>${x}</small>`).join("")}${Array.from({ length: 28 }, (_, i) => {
    const d = pluss(start, i), st = LIVSPLAN.status(d, state), f = LIVSPLAN.status(pluss(d, -1), state).barn, e = LIVSPLAN.status(pluss(d, 1), state).barn;
    return `<span class="${st.barn ? "barn" : ""} ${st.barn && !f ? "start" : ""} ${st.barn && !e ? "slutt" : ""} ${st.borte ? "borte" : ""} ${iso(d) === idag ? "idag" : ""} ${iso(d) < idag ? "forbi" : ""}">${st.borte ? "🧳" : d.getDate()}</span>`;
  }).join("")}</div>
  <p class="ov-forklar"><span><i class="barn"></i>${esc(stor(barnNavn()))} er her</span><span>🧳 Du er borte</span></p>`;
}

function ovKort(h, full) {
  const l = ovListe(h), n = l.filter(r => r.ok).length, alt = l.length > 0 && n === l.length, k = ovNokkel(h);
  const notat = state.overlev.notater.filter(x => !x.gjort), aldri = state.overlev.aldri.filter(a => a.k.startsWith(h.type[0] + "-"));
  return `<section class="kort ov-kort ${h.type}"><div class="ov-hode">${ovFigur(h.type)}<div><h2>${esc(ovTittel(h))} <span class="sl-teller">${n}/${l.length}</span></h2>
      <p class="svak liten">${esc(stor(barnNavn()))} ${h.type === "kommer" ? "kommer" : "drar"} ${dagTekst(fraIso(h.dato))}.</p></div></div>
    <ul class="hl-liste">${l.map(r => hlRad(r, "ovOk", k, full ? "ovFjern" : "")).join("")}</ul>
    <p class="sl-bra" ${alt ? "" : "hidden"}>${esc(ovFerdigTekst(h))}</p>
    ${!full && notat.length ? `<h3 class="r-h3">💬 Husk å si</h3><ul class="hl-liste">${notat.map(x => hlRad({ k: x.id, t: x.t, ok: false }, "ovNotatOk", "n")).join("")}</ul>` : ""}
    ${full ? `<form id="ovegen" class="sok-rad re-egen"><input class="felt" name="t" maxlength="80" placeholder="F.eks. 🎻 Fiolinen" aria-label="Egen ting på lista"><button type="submit" class="knapp">➕ Legg til</button></form>
      <p class="svak liten">Det du legger til, kommer med hver gang ${esc(barnNavn())} ${h.type === "kommer" ? "kommer" : "drar"}.</p>
      ${aldri.length ? `<details class="re-aldri"><summary>Ting du har fjernet (${aldri.length})</summary><div class="forslag">${aldri.map(a => `<button type="button" data-a="ovHent" data-k="${esc(a.k)}">↩ ${esc(a.t)}</button>`).join("")}</div></details>` : ""}
      <div class="knapper"><button type="button" class="knapp" data-a="ovDel" data-id="${k}">📤 Del lista som tekst</button></div>`
      : `<div class="knapper"><button type="button" class="knapp liten-knapp" data-a="ovApne" data-k="${k}">Endre lista</button></div>`}
  </section>`;
}
// To hus og et lite barn som går over broen mellom dem.
function ovFigur(type) {
  return `<svg class="ov-figur ${type}" viewBox="0 0 120 64" aria-hidden="true"><path class="of-bakke" d="M4 56h112"/><path class="of-hus" d="M8 56V34l13-11 13 11v22z"/><path class="of-dor" d="M17 56V44h8v12z"/><path class="of-hus to" d="M86 56V34l13-11 13 11v22z"/><path class="of-dor" d="M95 56V44h8v12z"/>
    <path class="of-sti" d="M36 56q24-10 48 0"/><g class="of-barn"><circle cx="0" cy="-19" r="5"/><path d="M0-14v9M0-5l-3 7M0-5l3 7M0-11l5 4"/><rect x="-8" y="-14" width="6" height="8" rx="2" class="of-sekk"/></g></svg>`;
}

HANDLING.ovApne = b => { ovValgt = b.dataset.k; byttFane("overlevering"); };
function ovFinn(k) { return ovHendelser().find(h => ovNokkel(h) === k); }
HANDLING.ovOk = b => {
  const h = ovFinn(b.dataset.id), k = b.dataset.k;
  if (!h) return;
  const ok = ovAvkrysset(h), paa = !ok.includes(k);
  state.overlev.ok[ovNokkel(h)] = paa ? ok.concat(k) : ok.filter(x => x !== k);
  lagre(); hlSett(b, paa);
  const l = ovListe(h), n = l.filter(r => r.ok).length, kort = b.closest(".ov-kort");
  kort.querySelector(".sl-teller").textContent = n + "/" + l.length;
  kort.querySelector(".sl-bra").hidden = n !== l.length;
  document.querySelectorAll(`.ov-knapp[data-k="${ovNokkel(h)}"] .ov-mini i`).forEach(e => { e.style.width = Math.round(n / l.length * 100) + "%"; });
  if (paa && n === l.length) { apKonfetti(kort); visToast(ovFerdigTekst(h)); }
};
HANDLING.ovFjern = b => {
  const h = ovFinn(b.dataset.id), k = b.dataset.k, r = h && ovListe(h).find(x => x.k === k);
  if (!r) return;
  if (k.startsWith("e-")) { const f = state.overlev.faste.find(x => "e-" + x.id === k); if (f && !confirm(`Fjerne «${f.t}» fra lista for godt?`)) return; state.overlev.faste = state.overlev.faste.filter(x => x !== f); }
  else state.overlev.aldri.push({ k, t: r.t });
  lagre(); render(); visToast(k.startsWith("e-") ? "Fjernet." : "Fjernet, også til neste gang. Du finner den under lista om du angrer.");
};
HANDLING.ovHent = b => { state.overlev.aldri = state.overlev.aldri.filter(a => a.k !== b.dataset.k); lagre(); render(); };
SKJEMA.ovegen = form => {
  const t = form.t.value.trim().slice(0, 80), alle = ovHendelser(), h = alle.find(x => ovNokkel(x) === ovValgt) || alle[0];
  if (!t || !h) return;
  state.overlev.faste.push({ id: nyId(), t, ved: h.type });
  lagre(); render(); visToast(`«${t}» er med på lista hver gang.`);
  const f = document.querySelector("#ovegen input"); if (f) f.focus();
};
HANDLING.ovDel = b => {
  const h = ovFinn(b.dataset.id);
  if (!h) return;
  const notat = state.overlev.notater.filter(x => !x.gjort);
  const tekst = `${ovTittel(h)} (${apDato(fraIso(h.dato))})\n` + ovListe(h).map(r => (r.ok ? "✓ " : "– ") + r.t).join("\n") + (notat.length ? "\n\nHusk:\n" + notat.map(x => "– " + x.t).join("\n") : "");
  if (navigator.share) navigator.share({ text: tekst }).catch(() => {});
  else if (navigator.clipboard) navigator.clipboard.writeText(tekst).then(() => visToast("Lista er kopiert. Lim den inn i en melding."), () => visToast("Fikk ikke kopiert lista."));
  else visToast("Nettleseren kan ikke dele tekst.");
};

/* ---------------- Notater til neste overlevering ---------------- */

function ovNotater() {
  const l = state.overlev.notater, aapne = l.filter(n => !n.gjort), ferdige = l.filter(n => n.gjort);
  return `<section class="kort ov-notater"><h2>💬 Til neste overlevering</h2>
    <p class="svak liten">Skriv ned det du vil si fra om eller spørre om, mens du husker det. Det dukker opp på «I dag» når det er tid.</p>
    ${aapne.length ? `<ul class="hl-liste">${aapne.map(n => hlRad({ k: n.id, t: n.t, ok: false }, "ovNotatOk", "n", "ovNotatSlett")).join("")}</ul>` : ""}
    <form id="ovnotat" class="sok-rad"><input class="felt" name="t" maxlength="200" placeholder="F.eks. «Nye vintersko»" aria-label="Nytt notat"><button type="submit" class="knapp">➕ Legg til</button></form>
    ${ferdige.length ? `<details class="re-aldri"><summary>Sagt fra om (${ferdige.length})</summary><ul class="enkel">${ferdige.slice(-15).reverse().map(n => `<li>✓ ${esc(n.t)} <span class="svak">${dagTekst(fraIso(n.gjort))}</span></li>`).join("")}</ul></details>` : ""}</section>`;
}
SKJEMA.ovnotat = form => {
  const t = form.t.value.trim().slice(0, 200);
  if (!t) return;
  state.overlev.notater.push({ id: nyId(), t, gjort: "" });
  lagre(); render(); visToast("Notatet er lagret.");
};
HANDLING.ovNotatOk = b => {
  const n = state.overlev.notater.find(x => x.id === b.dataset.k);
  if (!n) return;
  n.gjort = n.gjort ? "" : iso(iDag());
  lagre(); hlSett(b, !!n.gjort);
  if (n.gjort) visToast("Sagt fra. Fint!");
};
HANDLING.ovNotatSlett = b => { state.overlev.notater = state.overlev.notater.filter(x => x.id !== b.dataset.k); lagre(); render(); };

/* ---------------- På «I dag»: dagen før og samme dag ---------------- */

function overleveringKort() {
  const grense = iso(pluss(iDag(), 1));
  return ovHendelser().filter(h => h.dato <= grense).slice(0, 2).map(h => ovKort(h, false)).join("");
}
