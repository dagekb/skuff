/* ============================================================
   Temaene til Livsplanleggeren, Matplan og Pengeplan

   To temaer: «lilla» (mørk glass-stil, standard) og «lys» (varm,
   lys stil med hvite kort og sorte knapper). Valget lagres per
   enhet i localStorage lpl_tema ("lys" eller "lilla") og gjelder
   bare disse tre sidene; resten av skuff.no bruker /tema.js.

   Lastes i <head> (i stedet for /tema.js). Setter data-tema
   ("mork" eller "lys", så de mørke/lyse variantene av alt brukes)
   og klassen «lilla». Fargene ligger i css/lilla.css, som lastes
   sist. Knappen med data-temabryter bytter tema.
   ============================================================ */
(function () {
  var rot = document.documentElement, NOKKEL = "lpl_tema";
  function erLys() { try { return localStorage.getItem(NOKKEL) === "lys"; } catch (e) { return false; } }
  function farge() {
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.content = erLys() ? "#f3f0eb" : "#1a1430";
  }
  function knapper() {
    var lys = erLys();
    document.querySelectorAll("[data-temabryter]").forEach(function (k) {
      k.hidden = false;
      k.setAttribute("aria-pressed", lys ? "false" : "true");
      k.setAttribute("aria-label", lys ? "Bytt til lilla tema" : "Bytt til lyst tema");
      k.title = k.getAttribute("aria-label");
    });
  }
  function sett() {
    rot.dataset.tema = erLys() ? "lys" : "mork";
    rot.classList.add("lilla");
    farge(); knapper();
  }
  sett();
  document.addEventListener("click", function (e) {
    if (!e.target.closest || !e.target.closest("[data-temabryter]")) return;
    try { localStorage.setItem(NOKKEL, erLys() ? "lilla" : "lys"); } catch (x) {}
    sett();
  });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", sett); else sett();
  window.addEventListener("storage", function (e) { if (e.key === NOKKEL) sett(); });
})();
