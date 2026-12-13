/* ============================================================
   Lilla tema for Livsplanleggeren, Matplan og Pengeplan.

   De tre sidene har alltid den mørke, lilla «glass»-stilen fra
   dashbordet. Lastes i <head> rett etter /tema.js. Sidene får
   data-tema="mork" (så de mørke variantene av alt brukes) og
   klassen «lilla»; selve fargene ligger i css/lilla.css, som
   lastes sist. Valget lagres ikke, så resten av skuff.no
   beholder lyst/mørkt slik det er valgt der.
   ============================================================ */
(function () {
  var rot = document.documentElement;
  function sett() { rot.dataset.tema = "mork"; rot.classList.add("lilla"); }
  function farge() { var m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = "#1a1430"; }
  sett();
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", farge); else farge();
  window.addEventListener("storage", function (e) { if (e.key === "tema") setTimeout(function () { sett(); farge(); }, 0); });
})();
