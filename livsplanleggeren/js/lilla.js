/* ============================================================
   Utseendet til Livsplanleggeren, Matplan og Pengeplan

   Fire lysstemninger: morgen, dag, kveld og natt. Valget lagres per
   enhet i localStorage lpl_scene ("auto", som er standard, følger
   klokka) og gjelder bare disse tre sidene; resten av skuff.no
   bruker /tema.js. Eieren ba om stilen 27. desember 2026.

   Lastes i <head> (i stedet for /tema.js). Setter på <html>:
     data-lys   morgen | dag | kveld | natt
     data-tema  lys | mork  (bare natt er mørk)
     klassen «lilla» (navnet er fra det forrige utseendet)
   Fargene ligger i css/lilla.css, som lastes sist, og landskapet
   tegnes av js/scene.js. Knappen med data-temabryter bytter mellom
   lyst og natt, og knapper med data-lysvalg velger selv.
   Hendelsen «lpl-lys» på document sier fra når lyset er byttet.
   ============================================================ */
(function () {
  var rot = document.documentElement, NOKKEL = "lpl_scene", ALLE = ["morgen", "dag", "kveld", "natt"];
  var TOPP = { morgen: "#e9d9e6", dag: "#bfdcf3", kveld: "#f0b9a4", natt: "#1b2150" };
  function valg() { try { var v = localStorage.getItem(NOKKEL); return ALLE.indexOf(v) >= 0 ? v : "auto"; } catch (e) { return "auto"; } }
  function lys() {
    var v = valg(), t = new Date().getHours();
    return v !== "auto" ? v : t < 5 || t >= 21 ? "natt" : t < 10 ? "morgen" : t < 17 ? "dag" : "kveld";
  }
  function knapper() {
    var natt = lys() === "natt", v = valg();
    document.querySelectorAll("[data-temabryter]").forEach(function (k) {
      k.hidden = false;
      k.setAttribute("aria-pressed", natt ? "true" : "false");
      k.setAttribute("aria-label", natt ? "Bytt til lyst" : "Bytt til natt");
      k.title = k.getAttribute("aria-label");
    });
    document.querySelectorAll("[data-lysvalg]").forEach(function (k) { k.setAttribute("aria-pressed", k.dataset.lysvalg === v ? "true" : "false"); });
  }
  function sett() {
    var l = lys(), nytt = rot.dataset.lys !== l;
    rot.dataset.lys = l;
    rot.dataset.tema = l === "natt" ? "mork" : "lys";
    rot.classList.add("lilla");
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.content = TOPP[l];
    knapper();
    if (nytt) document.dispatchEvent(new Event("lpl-lys"));
  }
  function velg(v) { try { localStorage.setItem(NOKKEL, v); } catch (x) {} sett(); }
  sett();
  document.addEventListener("click", function (e) {
    var k = e.target.closest && e.target.closest("[data-temabryter],[data-lysvalg]");
    if (k) velg(k.dataset.lysvalg || (lys() === "natt" ? "dag" : "natt"));
  });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", sett);
  window.addEventListener("storage", function (e) { if (e.key === NOKKEL) sett(); });
  document.addEventListener("visibilitychange", sett);
  setInterval(sett, 60e3);
  window.LYS = { valg: valg, lys: lys, sett: sett };
})();
