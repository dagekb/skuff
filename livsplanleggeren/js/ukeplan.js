/* ============================================================
   «✨ Planlegg uken for meg»

   Ett trykk: autopiloten kjøres for hele uken, oppgavene fordeles
   (lagPlan), og uken vises ferdig på én skjerm, dag for dag. Det er
   samme uke og samme merke (state.gjennomgang) som ukesgjennomgangen i
   mer.js. Knappen ligger på «I dag», i «Uke» og i påminnelsen.
   ============================================================ */

let upDialog = null, upTimere = [], upNye = [], upMandag = "";

function planleggKnapp(ekstra) {
  const uke = gjennomgangUke(), ferdig = state.gjennomgang === iso(uke);
  return `<button type="button" class="up-knapp ${ekstra || ""}" data-a="planleggUken"><span class="up-stjerne" aria-hidden="true">✨</span><span><b>Planlegg uken for meg</b><small>${ferdig ? `Uke ${ukeNr(uke)} er planlagt. Trykk for å se den.` : `Uke ${ukeNr(uke)}, ferdig på ti sekunder`}</small></span></button>`;
}

HANDLING.planleggUken = () => {
  const mandag = gjennomgangUke(), sondag = pluss(mandag, 6), idag = iDag();
  upMandag = iso(mandag);
  let res = { laget: [], endret: false }, hvorfor = "";
  if (state.autoPause) hvorfor = "Autopiloten har pause.";
  else if (!state.regler.some(r => r.paa)) hvorfor = "Autopiloten har ingen regler ennå.";
  else if (!apTryggNaa()) hvorfor = "Autopiloten venter til dataene er hentet.";
  else {
    res = apKjor(iso(sondag));
    apSist = apSignatur();
    if (res.endret) lagre();
  }
  upNye = res.laget.filter(p => p.d >= upMandag && p.d <= iso(sondag));
  render();
  upApne(mandag, idag, hvorfor);
};

function upApne(mandag, idag, hvorfor) {
  if (!upDialog) {
    upDialog = document.createElement("dialog");
    upDialog.className = "fdialog up-dialog";
    upDialog.setAttribute("aria-labelledby", "up-tittel");
    document.body.appendChild(upDialog);
    upDialog.addEventListener("click", e => {
      if (e.target === upDialog) { upDialog.close(); return; }
      const b = e.target.closest("[data-up]");
      if (b) upKlikk(b);
    });
    upDialog.addEventListener("close", () => { upTimere.forEach(clearTimeout); document.documentElement.classList.remove("fd-aapen"); });
  }
  upTimere.forEach(clearTimeout); upTimere = [];
  const plan = lagPlan(), sondag = iso(pluss(mandag, 6));
  const dager = plan.dager.filter(dg => dg.iso >= iso(mandag) && dg.iso <= sondag);
  const barn = dager.filter(d => d.st.barn).length, borte = dager.filter(d => d.st.borte).length, besok = dager.filter(d => d.st.besok).length, avt = dager.reduce((s, d) => s + avtalerFor(d.d).length, 0), oppg = dager.reduce((s, d) => s + d.oppg.length, 0);
  const mp = matplan(), harMat = !!(mp && mp.weeks && mp.weeks[ukeNokkel(mandag)]);
  const steg = [
    ["📅", "Kalenderen", [barn ? `${apFlertall(barn, "dag", "dager")} med ${barnNavn()}` : "", borte ? `borte ${apFlertall(borte, "dag", "dager")}` : "", besok ? `besøk ${apFlertall(besok, "dag", "dager")}` : ""].filter(Boolean).join(", ") || "hjemme hele uken"],
    ["📌", "Avtalene", avt ? apFlertall(avt, "avtale", "avtaler") : "ingen avtaler"],
    ["✨", "Autopiloten", hvorfor || (upNye.length ? `${apFlertall(upNye.length, "ny ting", "nye ting")} lagt inn` : "alt var på plass fra før")],
    ["✅", "Oppgavene", oppg ? `${apFlertall(oppg, "oppgave", "oppgaver")} fordelt` : "ingen oppgaver denne uken"],
    ["🍽️", "Maten", harMat ? "matplanen er klar" : "matplanen mangler"]
  ];
  const rad = upRaad(dager, plan, mandag);
  const maks = Math.max(60, ...dager.map(d => d.oppg.reduce((s, x) => s + minutter(x.o), 0) + avtaleMinutter(d.d)));
  upDialog.innerHTML = `<div class="fd-boks">
    <div class="fd-topp"><h2 id="up-tittel">✨ Uke ${ukeNr(mandag)}</h2><button type="button" class="ikon" data-up="lukk" aria-label="Lukk" autofocus>✕</button></div>
    <div class="up-inn">
      <ol class="up-steg">${steg.map(([i, t, u]) => `<li><span class="up-hake" aria-hidden="true"><i>${i}</i><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span><b>${t}</b><small>${esc(u)}</small></li>`).join("")}</ol>
      <div class="up-dager">${dager.map((dg, i) => upDag(dg, i, maks)).join("")}</div>
      <div class="up-slutt">
        ${!harMat ? `<div class="up-mat"><div><b>🍽️ Matplanen for uke ${ukeNr(mandag)} mangler</b><small>Matplan lager middager for hele uken, og hopper over dagene du er borte.</small></div><a class="knapp primar" href="/matplan/?uke=${iso(mandag)}">Lag matplan</a></div>` : ""}
        ${upNye.length ? `<h3>Nytt fra autopiloten</h3><ul class="enkel up-nye">${upNye.map(p => `<li><span>${apTypeIkon(p.t)} ${esc(p.tekst)} <small class="svak">${stor(dagTekst(fraIso(p.d)))}</small></span></li>`).join("")}</ul><p class="svak liten">Angre enkeltting under Autopilot.</p>` : ""}
        ${rad.length ? `<h3>Verdt å se på</h3><ul class="up-raad">${rad.map(r => `<li><span aria-hidden="true">${r[0]}</span><div>${r[1]}</div></li>`).join("")}</ul>` : `<p class="tips">💜 Ingenting krasjer. Uken ser fin ut!</p>`}
      </div>
    </div>
    <div class="fd-bunn up-bunn"><button type="button" class="knapp" data-up="juster">Juster dagene</button><button type="button" class="knapp primar" data-up="ferdig">✓ Uke ${ukeNr(mandag)} er planlagt</button></div>
  </div>`;
  document.documentElement.classList.add("fd-aapen");
  if (!upDialog.open) upDialog.showModal();
  lastMat(); upMiddager(0);
  const stegEl = [...upDialog.querySelectorAll(".up-steg li")], dagEl = [...upDialog.querySelectorAll(".up-dag")], slutt = upDialog.querySelector(".up-slutt");
  if (apRolig()) { stegEl.concat(dagEl, slutt).forEach(e => e.classList.add("vis")); return; }
  let t = 150;
  const om = (ms, f) => upTimere.push(setTimeout(f, ms));
  stegEl.forEach(e => { om(t, () => e.classList.add("vis")); t += 340; });
  dagEl.forEach(e => { om(t, () => e.classList.add("vis")); t += 110; });
  om(t + 150, () => slutt.classList.add("vis"));
}
const apTypeIkon = t => ({ oppgave: "✅", liste: "📋", husk: "🔔", rutine: "🌅" }[t] || "✨");

function upDag(dg, i, maks) {
  const avt = avtalerFor(dg.d), min = dg.oppg.reduce((s, x) => s + minutter(x.o), 0), am = avtaleMinutter(dg.d);
  const husk = apPaminnelser(dg.iso).filter(h => !i || h.fra === dg.iso), lister = aktiveLister(dg.iso).filter(l => l.fra === dg.iso);
  const rutiner = state.autoRutiner[dg.iso] || [];
  const punkt = [
    ...avt.map(a => avtaleLinje(a, dg.d)),
    ...dg.oppg.map(({ o }) => `${o.sted === "ute" ? "🌳" : "🏠"} ${esc(o.tekst)}`),
    ...lister.map(l => `📋 ${esc(l.navn)}`),
    ...husk.map(h => `${esc(h.ikon)} ${esc(h.tekst)}`),
    ...rutiner.map(id => { const r = state.rutiner.find(x => x.id === id); return r ? `${esc(r.ikon || "🌅")} ${esc(r.navn)}` : ""; }).filter(Boolean)
  ];
  return `<article class="up-dag ${dg.st.barn ? "barn" : ""} ${fri(dg.st) ? "borte" : ""}">
    <header><b>${stor(UKEDAG[dg.d.getDay()])}</b><small>${kortDato(dg.d)}</small><span>${dg.st.borte ? "🧳" : ""}${dg.st.barn ? "👧" : ""}${dg.st.besok ? "☕" : ""}${dg.v ? ` ${vaerIkon(dg.v.kode)} ${grader(dg.v.maks)}` : ""}</span></header>
    <div class="up-stolpe" title="${tidTekst(am)} avtaler, ${tidTekst(min)} oppgaver" aria-hidden="true"><i class="avt" style="width:${Math.round(am / maks * 100)}%"></i><i style="width:${Math.round(min / maks * 100)}%"></i></div>
    ${punkt.length ? `<ul>${punkt.map(p => `<li>${p}</li>`).join("")}</ul>` : `<p class="svak">${dg.st.borte ? "Borte, ingenting å gjøre hjemme" : dg.st.besok ? "Besøk, ingen oppgaver" : "Fri for planer"}</p>`}
    <p class="up-middag" data-dag="${dg.iso}"></p>
  </article>`;
}
// Middagene fra Matplan fylles inn når oppskriftene er lastet.
function upMiddager(n) {
  if (!upDialog || n > 20) return;
  if (mat.status !== "klar") { if (mat.status !== "feil") upTimere.push(setTimeout(() => upMiddager(n + 1), 400)); return; }
  const mp = matplan();
  upDialog.querySelectorAll(".up-middag").forEach(p => {
    const f = matplanDag(fraIso(p.dataset.dag), mp), r = f ? middagFraMatplan(f.dag, mp) : null;
    if (r) p.textContent = "🍽️ " + r.navn;
  });
}
// Ting som ikke går opp, eller som er lurt å vite om.
function upRaad(dager, plan, mandag) {
  const ut = [], navn = dg => UKEDAG[dg.d.getDay()], liste = l => l.length > 1 ? l.slice(0, -1).join(", ") + " og " + l[l.length - 1] : l[0];
  const reiser = reiserNaa().filter(x => x.til >= dager[0].iso && x.fra <= dager[dager.length - 1].iso);
  // Første og siste dag på en reise overlapper ofte med barnet uten at noe er galt.
  const krasj = dager.filter(dg => dg.st.borte && dg.st.barn && !reiser.some(x => dg.iso >= x.fra && dg.iso <= x.til && (x.barn !== null || (reiseNetter(x) && (dg.iso === x.fra || dg.iso === x.til)))));
  if (krasj.length) ut.push(["👧", `Du er borte og har ${esc(barnNavn())} ${liste(krasj.map(navn))}. Er ${esc(barnNavn())} med på turen? Si fra under <a href="#reise" data-up="lenke">Reise</a>, eller rett kalenderen.`]);
  const avtB = dager.filter(dg => dg.st.borte).flatMap(dg => avtalerFor(dg.d).filter(a => a.type !== "bursdag").map(a => `${esc(a.tittel)} ${navn(dg)}`));
  if (avtB.length) ut.push(["📌", `Avtaler mens du er borte: ${liste(avtB)}.`]);
  const fulle = dager.filter(dg => { const min = dg.oppg.reduce((s, x) => s + minutter(x.o), 0); return !fri(dg.st) && min > dg.kap * 1.3 && min - dg.kap >= 30; });
  if (fulle.length) ut.push(["⏳", `${stor(liste(fulle.map(navn)))} er litt full. Flytt noe om du kan.`]);
  const haster = plan.venter.filter(v => v.o.frist && v.o.frist <= dager[dager.length - 1].iso);
  if (haster.length) ut.push(["⚠️", `Fikk ikke plass før fristen: ${liste(haster.slice(0, 4).map(v => esc(v.o.tekst)))}.`]);
  reiser.filter(x => x.fra >= dager[0].iso).forEach(x => { const p = pakkStatus(x); ut.push([reiseIkon(x), `${esc(reiseNavn(x))}: du drar ${UKEDAG[fraIso(x.fra).getDay()]}. ${p.andel >= 1 ? "Kofferten er pakket." : `<a href="#reise" data-up="lenke">Pakklista er klar</a> (${p.ok} av ${p.av}).`}`]); });
  ovHendelser().filter(h => h.dato >= dager[0].iso && h.dato <= dager[dager.length - 1].iso).slice(0, 2).forEach(h => ut.push([h.type === "kommer" ? "👋" : "🎒", `${esc(stor(barnNavn()))} ${h.type === "kommer" ? "kommer" : "drar"} ${UKEDAG[fraIso(h.dato).getDay()]}. <a href="#overlevering" data-up="lenke">Se lista</a>.`]));
  const rolige = dager.filter(dg => !fri(dg.st) && !dg.oppg.length && !avtalerFor(dg.d).length);
  if (rolige.length && ut.length < 6) ut.push(["🛋️", `${stor(liste(rolige.map(navn)))} er helt fri. Hold gjerne av litt tid til deg selv.`]);
  return ut;
}
function upKlikk(b) {
  const v = b.dataset.up;
  if (v === "lukk" || v === "lenke") upDialog.close();          // lenkene går videre av seg selv
  if (v === "juster") { upDialog.close(); byttFane("uke"); }
  if (v === "ferdig") {
    apKonfetti(upDialog.querySelector(".up-stolpe") || b);
    upDialog.close();
    HANDLING.gjFerdig({ dataset: { uke: upMandag } });
  }
}
