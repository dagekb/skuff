/* Planen for lesing på 4. trinn: kompetansemålene etter 4. trinn i norsk, sammen med skriving på 4. trinn og begge fagene på 3. trinn. */
plan("lesing", 4, {
  sett: ["norsk-4"],
  kort: "Lese fortellinger, fagtekster og aviser, og tenke over hva de egentlig sier.",
  laere: ["a", "b", "c", "d"],
  ikke: [["a", 5], ["b", 5], ["c", 5]],
  uten: {},
  kap: [
    { navn: "Fortellinger", om: "Bli kjent med folk som ikke finnes.", ferd: { "l4-fortelling": "KM14153 KM14164", "l4-person": "KM14164", "l4-fabel": "KM14153" } },
    { navn: "Fakta og nyheter", om: "Tekster som forteller noe om verden.", ferd: { "l4-fagtekst": "KM14164", "l4-avis": "KM14153 KM14164", "l4-bruk": "KM14164" } },
    { navn: "Tenk over teksten", om: "Hva er det viktigste? Hvem har skrevet det, og hvorfor?", ferd: { "l4-hovedtanke": "KM14164", "l4-arsak": "KM14164", "l4-sammenlign": "KM14164", "l4-fakta": "KM14163", "l4-kilde": "KM14163" } },
    { navn: "Ord og uttrykk", om: "Når ord betyr noe annet enn de sier.", ferd: { "l4-ordtak": "KM14162 KM14168" } }
  ]
});
