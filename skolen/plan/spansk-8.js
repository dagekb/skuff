/* Spansk, 8. trinn: det første året på nivå I (fremmedspråk, FSP01-03).
   Målene er kompetansemålene etter 10. trinn (spansk-10): 8. trinn er begynnelsen på veien dit. */
plan("spansk", 8, {
  sett: [], mot: "spansk-10",
  kort: "Fra det aller første ordet til korte samtaler, tekster og meldinger på spansk.",
  laere: [
    "Hilse, presentere deg og stille enkle spørsmål",
    "Uttale spansk, også ñ, ll, j og rullende r",
    "Tall til hundre, klokka, dager, måneder og bursdager",
    "Snakke om familie, utseende, skole, fritid og mat",
    "El og la, flertall og adjektiv som passer til ordet",
    "Verb i nåtid, og forskjellen på ser, tener og estar i vanlige uttrykk",
    "Si hva du liker og ikke liker med me gusta",
    "Lese, lytte til og skrive korte tekster",
    "Lære gloser smart, og kjenne igjen falske venner",
    "Finne de spansktalende landene på kartet, og fortelle om fester og høytider"
  ],
  ikke: [["Uregelmessige verb som poder, querer og ir i alle former", 9], ["Refleksive verb, som levantarse", 9], ["Hva du skal gjøre: ir a + verb", 9], ["Når du bruker ser, og når du bruker estar", 9], ["Fortid", 10], ["Å begrunne meninger i lengre tekster", 10]],
  kap: [
    { navn: "Første møte", om: "Hei, hvem er du, og hvordan sies det?", tegn: ["spansk", "esbilder"], ferd: {
      "es8-hilse": "KM12610 KM12614", "es8-lyder": "KM12609 KM12614", "es8-alfabet": "KM12609 KM12614", "es8-navn": "KM12610 KM12611", "es8-snakk": "KM12611 KM12614" } },
    { navn: "Tall og tid", om: "Fra null til hundre, dager, måneder og klokka.", tegn: ["spansk", "esbilder"], ferd: {
      "es8-tall": "KM12609 KM12610", "es8-dato": "KM12610 KM12613", "es8-klokka": "KM12609 KM12610" } },
    { navn: "Folk og dyr", om: "Familien, utseendet og dyrene.", tegn: ["spansk", "esbilder"], ferd: {
      "es8-familie": "KM12611 KM12612", "es8-utseende": "KM12611 KM12613", "es8-farger": "KM12609 KM12613" } },
    { navn: "Skole og fritid", om: "Timeplanen, sekken og det du gjør etterpå.", tegn: ["spansk", "esbilder"], ferd: {
      "es8-skole": "KM12610 KM12616", "es8-fritid": "KM12610 KM12611" } },
    { navn: "Mat og drikke", om: "Fra frukten i butikken til bordet på kafeen.", tegn: ["spansk", "esbilder"], ferd: {
      "es8-mat": "KM12612 KM12616", "es8-kafe": "KM12609 KM12610" } },
    { navn: "Slik virker språket", om: "Kjønn, flertall, verb, spørsmål og nektelse.", tegn: ["spansk", "esbilder"], ferd: {
      "es8-kjonn": "KM12614", "es8-flertall": "KM12614", "es8-adjektiv": "KM12613 KM12614", "es8-ser": "KM12613 KM12614", "es8-ar": "KM12614", "es8-erir": "KM12614", "es8-gustar": "KM12610 KM12614", "es8-spor": "KM12610 KM12614" } },
    { navn: "Lese, lytte og skrive", om: "Korte tekster og lydopptak, dine egne tekster og gode vaner.", tegn: ["spansk"], ferd: {
      "es8-lytt": "KM12609", "es8-lese": "KM12612 KM12616", "es8-skrive": "KM12613", "es8-strategi": "KM12612 KM12615" } },
    { navn: "Der de snakker spansk", om: "Tjue land, fire språk i Spania og fester gjennom hele året.", tegn: ["esbilder", "kart"], ferd: {
      "es8-land": "KM12616", "es8-spania": "KM12616 KM12617", "es8-fester": "KM12612 KM12616 KM12617" } }
  ]
});
