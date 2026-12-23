/* Planen for lesing på 2. trinn. Sammen med 1. trinn og med skriving dekker den målene etter 2. trinn. */
plan("lesing", 2, {
  sett: ["norsk-2"],
  mot: "norsk-2",
  kort: "Du leser lengre ord og hele tekster på egen hånd: fortellinger, fakta, dikt og beskjeder, også på nynorsk.",
  laere: [
    "Lese lange og sammensatte ord ved å dele dem opp.",
    "Høre når det skal være dobbel konsonant.",
    "Lese ord med sj, skj, kj, ng og stumme bokstaver.",
    "Kjenne ord som betyr det samme eller det motsatte.",
    "Forstå gåter, vitser og uttrykk som ikke betyr akkurat det de sier.",
    "Lese fortellinger, og svare på spørsmål om dem.",
    "Lære noe nytt av faktatekster.",
    "Finne det du leter etter på lapper, skilt og plakater.",
    "Lese dikt, finne rimene og kjenne stemningen.",
    "Lese korte tekster på nynorsk.",
    "Vite at vi snakker ulike dialekter, men skriver bokmål eller nynorsk.",
    "Finne og låne bøker på biblioteket.",
    "Velge ord som gjør andre glade, lytte til andre og si hvorfor du mener noe."
  ],
  ikke: [
    ["Å lese mellom linjene i lengre fortellinger.", 3],
    ["Å lese tabeller.", 3],
    ["Ord som er skrevet likt, men betyr ulike ting.", 3],
    ["Ordtak og eldre uttrykk.", 4],
    ["Å sammenligne to tekster om det samme.", 4],
    ["Nynorsk bøying og grammatikk.", 7]
  ],
  uten: {},
  kap: [
    { navn: "Ordjakt", om: "Lange ord er bare korte ord og biter på rad. Finn bitene!", ferd: {
      "l2-sammensatte": "KM14148 KM14146",
      "l2-stavelser": "KM14145 KM14146",
      "l2-dobbel": "KM14145 KM14146" } },
    { navn: "Rare lyder", om: "Noen lyder skrives med to og tre bokstaver, og noen bokstaver sier ingenting.", ferd: {
      "l2-sj": "KM14146 KM14145",
      "l2-kj": "KM14146 KM14145",
      "l2-ng": "KM14146 KM14145",
      "l2-stum": "KM14146 KM14150" } },
    { navn: "Ord og betydning", om: "Jo flere ord du kan, jo mer forstår du. Og jo morsommere blir det!", ferd: {
      "l2-motsatt": "KM14148",
      "l2-samme": "KM14148",
      "l2-uttrykk": "KM14148 KM14140",
      "l2-gaater": "KM14148 KM14140",
      "l2-vits": "KM14148 KM14139" } },
    { navn: "Les og forstå", om: "Lag bilder i hodet mens du leser. Stopp når noe høres rart ut.", ferd: {
      "l2-rare": "KM14140",
      "l2-hvem": "KM14140",
      "l2-rekkefolge": "KM14140 KM14143",
      "l2-beskjed": "KM14140 KM14139",
      "l2-fortelling": "KM14139 KM14140",
      "l2-fakta": "KM14139 KM14140" } },
    { navn: "Bøker og dikt", om: "Finn ei bok du har lyst på, og la ordene synge.", ferd: {
      "l2-bibliotek": "KM14151 KM14140",
      "l2-dikt": "KM14139 KM14141 KM14145" } },
    { navn: "Mange måter å si det på", om: "Vi snakker og skriver ulikt i Norge. Det er en skatt!", ferd: {
      "l2-dialekt": "KM14150",
      "l2-nynorsk": "KM14139 KM14150",
      "l2-nn-tekst": "KM14139 KM14140" } },
    { navn: "Ord mellom oss", om: "Det du sier, betyr noe for andre. Og alle skal få snakke ferdig.", ferd: {
      "l2-ordkraft": "KM14149 KM14142",
      "l2-samtale": "KM14142 KM14149" } }
  ]
});
