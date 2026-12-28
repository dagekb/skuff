/* ============================================================
   Utseendet til Livsplanleggeren, Matplan og Pengeplan

   Fire lysstemninger: morgen, dag, kveld og natt. Valget lagres per
   enhet i localStorage lpl_scene ("auto", som er standard, følger
   klokka) og gjelder bare disse tre sidene; resten av skuff.no
   bruker /tema.js. Eieren ba om stilen 27. desember 2026.

   Seks design (eieren ba om flere å velge mellom samme dag): fjell
   (standard), kyst, hage, nordlys, papir og rolig. Lagres per enhet i
   lpl_design. Fargene ligger i css/design.css.

   Lastes i <head> (i stedet for /tema.js). Setter på <html>:
     data-design  se over
     data-lys   morgen | dag | kveld | natt
     data-tema  lys | mork  (bare natt er mørk)
     klassen «lilla» (navnet er fra det forrige utseendet)
   Fargene ligger i css/lilla.css, som lastes sist, og landskapet
   tegnes av js/scene.js. Knappen med data-temabryter bytter mellom
   lyst og natt, og knapper med data-lysvalg velger selv.
   Knapper med data-designvalg bytter design.
   Hendelsen «lpl-lys» på document sier fra når lyset er byttet, og
   «lpl-design» når designet er det.
   ============================================================ */
(function () {
  var rot = document.documentElement, NOKKEL = "lpl_scene", ALLE = ["morgen", "dag", "kveld", "natt"];
  var DNOKKEL = "lpl_design", DESIGN = ["fjell", "kyst", "hage", "nordlys", "papir", "rolig"];
  // Fargen på statuslinjen: [morgen, dag, kveld, natt]
  var DTOPP = { kyst: ["#bfd9e8", "#9fd4ee", "#7f9cc4", "#071d2b"], hage: ["#cfe0ea", "#a9dcee", "#b0a6cf", "#0f2230"], nordlys: ["#c9bdf0", "#c3b4f2", "#a992e2", "#160d38"],
    papir: ["#f4ecdd", "#f6f0e4", "#f3e2cb", "#211b15"], rolig: ["#f7f5f3", "#f4f5f7", "#f5f1ec", "#121316"] };
  function design() { try { var d = localStorage.getItem(DNOKKEL); return DESIGN.indexOf(d) >= 0 ? d : "fjell"; } catch (e) { return "fjell"; } }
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
    document.querySelectorAll("[data-designvalg]").forEach(function (k) { k.setAttribute("aria-pressed", k.dataset.designvalg === design() ? "true" : "false"); });
  }
  function sett() {
    var l = lys(), nytt = rot.dataset.lys !== l, d = design(), nyttD = rot.dataset.design !== d;
    rot.dataset.design = d;
    rot.dataset.lys = l;
    rot.dataset.tema = l === "natt" ? "mork" : "lys";
    rot.classList.add("lilla");
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.content = DTOPP[d] ? DTOPP[d][ALLE.indexOf(l)] : TOPP[l];
    knapper();
    if (nyttD) document.dispatchEvent(new Event("lpl-design"));
    if (nytt) document.dispatchEvent(new Event("lpl-lys"));
  }
  function velg(v) { try { localStorage.setItem(NOKKEL, v); } catch (x) {} sett(); }
  sett();
  document.addEventListener("click", function (e) {
    var k = e.target.closest && e.target.closest("[data-temabryter],[data-lysvalg],[data-designvalg]");
    if (k && k.dataset.designvalg) { try { localStorage.setItem(DNOKKEL, k.dataset.designvalg); } catch (x) {} return sett(); }
    if (k) velg(k.dataset.lysvalg || (lys() === "natt" ? "dag" : "natt"));
  });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", sett);
  window.addEventListener("storage", function (e) { if (e.key === NOKKEL || e.key === DNOKKEL) sett(); });
  document.addEventListener("visibilitychange", sett);
  setInterval(sett, 60e3);
  window.LYS = { valg: valg, lys: lys, sett: sett, design: design };
})();
