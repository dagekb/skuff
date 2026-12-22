/* ============================================================
   Stjernereisen: stemme, små lyder og forklaringsspilleren

   SI(tekst)            leser høyt (formler og merker blir vanlig tale)
   PLING.riktig() …     små lyder
   FORKLAR(el, steg)    viser en forklaring steg for steg, med animasjon.
     Et steg er { t: tekst, f: figur (SVG/HTML), les: egen tekst til opplesing }.
   ============================================================ */
const VALG = { les: "auto", lyd: true };          // settes av app.js fra innstillingene

const SI = (tekst, ferdig) => {
  if (!window.LYD || !LYD.kanLese) { if (ferdig) ferdig(); return; }
  LYD.les(tale(tekst), { fart: .92, ferdig });
};
const TI = () => { if (window.LYD) LYD.tiStille(); };

const PLING = (() => {
  const toner = (l, { type = "triangle", styrke = .16 } = {}) => {
    if (!VALG.lyd || !window.LYD) return;
    try {
      LYD.start(); const ac = LYD.kontekst(); if (!ac) return; const naa = ac.currentTime + .02;
      l.forEach(([f, t, v]) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = f; g.gain.setValueAtTime(0, naa + t); g.gain.linearRampToValueAtTime(styrke, naa + t + .012); g.gain.exponentialRampToValueAtTime(.0008, naa + t + v); o.connect(g).connect(ac.destination); o.start(naa + t); o.stop(naa + t + v + .05); });
    } catch (e) {}
  };
  return {
    riktig: () => toner([[660, 0, .18], [880, .09, .3]]),
    feil: () => toner([[220, 0, .22], [196, .1, .26]], { type: "sine", styrke: .13 }),
    trykk: () => toner([[520, 0, .06]], { styrke: .05 }),
    stjerne: i => toner([[784 * Math.pow(2, i * 4 / 12), 0, .5], [1568 * Math.pow(2, i * 4 / 12), .05, .4]]),
    fanfare: () => toner([[523, 0, .2], [659, .13, .2], [784, .26, .2], [1047, .39, .6], [784, .39, .6], [659, .39, .6]]),
    laser: () => toner([[1400, 0, .05], [900, .04, .06], [500, .09, .1]], { type: "square", styrke: .05 }),
    smell: () => toner([[90, 0, .3], [70, .05, .35]], { type: "sawtooth", styrke: .1 })
  };
})();

const roBevegelse = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
// Starter animasjonene i en figur på nytt
function spillFigur(boks) { const inn = boks.innerHTML; boks.innerHTML = ""; void boks.offsetWidth; boks.innerHTML = inn; }

function FORKLAR(el, steg, { ferdig, knapp = "Nå prøver jeg!", les = false, tittel = "" } = {}) {
  steg = (Array.isArray(steg) ? steg : [steg]).map(s => typeof s === "string" ? { t: s } : s).filter(Boolean);
  let i = 0, lytter = les && LYD.kanLese;
  el.innerHTML = `<div class="fork">
    ${tittel ? `<p class="fork-tittel">${T(tittel)}</p>` : ""}
    <button class="fork-fig" type="button" aria-label="Spill av animasjonen på nytt"></button>
    <div class="fork-t" aria-live="polite"></div>
    <div class="fork-bunn">
      <button class="rund f-les" type="button" aria-label="Les høyt" title="Les høyt">🔊</button>
      <button class="rund f-bak" type="button" aria-label="Forrige steg" title="Forrige">◀</button>
      <span class="fork-prikker" aria-hidden="true">${steg.length > 1 ? steg.map(() => "<i></i>").join("") : ""}</span>
      <button class="rund f-igjen" type="button" aria-label="Vis på nytt" title="Vis på nytt">↻</button>
      <button class="knapp f-fram" type="button"></button>
    </div></div>`;
  const q = s => el.querySelector(s), fig = q(".fork-fig"), tekst = q(".fork-t"), fram = q(".f-fram"), bak = q(".f-bak"), lk = q(".f-les");
  lk.hidden = !(window.LYD && LYD.kanLese);
  const snakk = () => { if (lytter) SI(steg[i].les || steg[i].t); };
  function vis() {
    const s = steg[i];
    fig.hidden = !s.f; fig.innerHTML = s.f || ""; q(".f-igjen").hidden = !s.f || roBevegelse();
    tekst.innerHTML = T(s.t); tekst.classList.remove("inn"); void tekst.offsetWidth; tekst.classList.add("inn");
    bak.disabled = !i; bak.hidden = steg.length < 2; fram.textContent = i < steg.length - 1 ? "Neste" : knapp; fram.hidden = i === steg.length - 1 && !ferdig;
    el.querySelectorAll(".fork-prikker i").forEach((p, j) => p.classList.toggle("pa", j <= i));
    lk.setAttribute("aria-pressed", lytter); snakk();
  }
  fram.onclick = () => { if (i < steg.length - 1) { i++; PLING.trykk(); vis(); } else { TI(); if (ferdig) ferdig(); } };
  bak.onclick = () => { if (i) { i--; vis(); } };
  q(".f-igjen").onclick = fig.onclick = () => { spillFigur(fig); snakk(); };
  lk.onclick = () => { lytter = !lytter; lk.setAttribute("aria-pressed", lytter); if (lytter) snakk(); else TI(); };
  vis();
  return { fokus: () => fram.focus({ preventScroll: true }) };
}
