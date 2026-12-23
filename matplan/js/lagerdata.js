/* ============================================================
   Matlageret for de andre sidene

   Andre sider på skuff.no (Livsplanleggeren) kan laste denne filen for
   å se hva som ligger i kjøleskap, fryser og skap. Den leser bare
   planen til Matplan fra nettleseren (localStorage, matplan_v1, feltet
   «lager»), endrer aldri noe, og tåler at alt mangler.

     LAGERDATA.les()              alt i lageret, det som går ut først, øverst
     LAGERDATA.utloper("2026-12-24")   det som går ut til og med datoen
     LAGERDATA.frysemiddager()    ferdig middagsmat i fryseren (porsjoner og rester)

   Hver rad er { id, navn, mengde, enhet, sted, dato, slag, dagerIgjen }.
   sted: "kjol" | "frys" | "skap", slag: "vare" | "rest" | "porsjon".
   dato og dagerIgjen er null når varen ikke har noen dato.
   dagerIgjen er 0 på selve datoen og negativ når den er passert.
   ============================================================ */
var LAGERDATA = (function () {
  var NOKKEL = "matplan_v1";
  var DATO = /^\d{4}-\d\d-\d\d$/;

  function tid(iso) { return new Date(iso + "T00:00:00").getTime(); }
  function idag() { var d = new Date(); d.setHours(0, 0, 0, 0); return d.getTime(); }

  function les() {
    var liste = [];
    try {
      var st = JSON.parse(localStorage.getItem(NOKKEL));
      if (st && Array.isArray(st.lager)) liste = st.lager;
    } catch (e) { return []; }
    var naa = idag();
    return liste.filter(function (v) { return v && typeof v === "object" && Number(v.mengde) > 0; }).map(function (v) {
      var dato = DATO.test(v.dato || "") ? v.dato : null;
      return {
        id: String(v.id), navn: String(v.navn || ""), mengde: Number(v.mengde), enhet: String(v.enhet || "stk"),
        sted: v.sted === "frys" || v.sted === "skap" ? v.sted : "kjol",
        dato: dato, slag: v.slag === "rest" || v.slag === "porsjon" ? v.slag : "vare",
        dagerIgjen: dato ? Math.round((tid(dato) - naa) / 864e5) : null
      };
    }).sort(function (a, b) {
      return (a.dato || "9999").localeCompare(b.dato || "9999") || a.navn.localeCompare(b.navn, "nb");
    });
  }

  function utloper(tilOgMedIso) {
    if (!DATO.test(tilOgMedIso || "")) return [];
    return les().filter(function (v) { return v.dato && v.dato <= tilOgMedIso; });
  }

  function frysemiddager() {
    return les().filter(function (v) { return v.sted === "frys" && v.slag !== "vare"; });
  }

  return { les: les, utloper: utloper, frysemiddager: frysemiddager };
})();
if (typeof module !== "undefined" && module.exports) module.exports = LAGERDATA;
