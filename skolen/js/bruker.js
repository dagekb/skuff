/* ============================================================
   Skolen er åpen for alle (eieren ba om det 28. desember 2026). Her står det hvor fremdriften ligger, og her lager man bruker.

   Uten bruker ligger alt bare i nettleseren. Med bruker lagres det av /konto.js og /barn/synk.js, som også tar med det man alt har gjort.
   Et element med data-lagring="stor" (forsiden) eller data-lagring="" (øvingen og bokhylla) fylles her. En knapp med data-bruker="ny",
   "inn" eller "velg" åpner skjemaet. /konto.js lastes av pinmur.js på alle sidene og kommer litt etter siden selv.
   ============================================================ */
const BRUKER = (() => {
  const lagret = () => { try { return JSON.parse(localStorage.getItem("skuff-konto")) || {}; } catch (e) { return {}; } }, hvem = () => window.KONTO ? KONTO.hvem() : lagret(), inne = () => !!hvem().id;
  const trygg = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]), knapp = (hva, tekst, k = "") => `<button type="button" class="lagr-kn${k}" data-bruker="${hva}">${tekst}</button>`;
  function inni(stor) {
    if (inne()) return stor ? `<p>Innlogget som <b>${trygg(hvem().navn || "deg")}</b>. Fremdriften lagres på brukeren din.</p><div>${knapp("velg", "Bytt eller logg ut", " svak")}</div>` : "";
    return stor ? `<div class="lagr-t"><h2>Fremdriften din lagres bare i denne nettleseren</h2><p>Alt på Skolen er åpent, og du trenger ikke å logge inn. Men bytter du enhet eller sletter nettleserdata, er fremdriften borte. Vil du ta vare på den, må du lage en bruker.</p></div><div>${knapp("ny", "Lag bruker")}${knapp("inn", "Logg inn", " svak")}</div>`
      : `<p><b>Fremdriften lagres bare i denne nettleseren.</b> Lag en bruker for å ta vare på den.</p><div>${knapp("ny", "Lag bruker")}${knapp("inn", "Logg inn", " svak")}</div>`;
  }
  // Øvingen kan være åpnet i en boks oppå en lærebok. Da er beskjeden alt gitt.
  const tegn = () => document.querySelectorAll("[data-lagring]").forEach(e => { const h = window.top === window ? inni(e.dataset.lagring === "stor") : ""; e.className = "lagr" + (e.dataset.lagring === "stor" ? " stor" : "") + (inne() ? " inne" : ""); e.hidden = !h; if (e.innerHTML !== h) e.innerHTML = h; });
  function aapne(hva) {
    const K = window.KONTO; if (!K) return void (location.href = "/konto/"); if (hva === "velg" && inne()) return K.velger();
    K.stil(); const d = K.el("dialog", "ko-ark"), topp = K.el("header"), h = K.el("h2"), lukk = K.knapp("×", "ko-lukk", () => d.close()), felt = K.el("div"); lukk.setAttribute("aria-label", "Lukk"); h.id = "br-t"; d.setAttribute("aria-labelledby", "br-t"); topp.append(h, lukk); d.append(topp, felt);
    if (hva === "inn" && (K.hvem().kontoer || []).length) { h.textContent = "Logg inn"; K.kontoliste(felt); } // noen har vært innlogget her før
    else K.skjema(felt, K.paaNytt, [], { ny: hva === "ny", ord: "bruker", vist: ny => { h.textContent = ny ? "Lag bruker" : "Logg inn"; }, tekst: "Det du alt har gjort i denne nettleseren, blir med. Er du under 13 år, må en voksen lage brukeren sammen med deg. Brukeren gjelder også ønskelisten på skuff.no." });
    d.onclick = e => { if (e.target === d) d.close(); }; d.onclose = () => d.remove(); document.body.append(d); d.showModal(); const i = felt.querySelector("input"); if (i) i.focus();
  }
  document.addEventListener("click", e => { const b = e.target.closest && e.target.closest("[data-bruker]"); if (b) aapne(b.dataset.bruker); });
  document.addEventListener("konto", tegn); tegn();
  return { tegn, inne, aapne };
})();
