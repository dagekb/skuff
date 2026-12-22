/* Planen for lesing på 1. trinn. Målene er de samme som skolen jobber med etter 2. trinn. */
plan("lesing", 1, {
  sett: [],
  mot: "norsk-2",
  kort: "Du går fra å trekke sammen lyder til å lese setninger og korte fortellinger på egen hånd.",
  laere: [
    "Trekke sammen lyder, så ordet kommer fram.",
    "Høre om vokalen er lang eller kort.",
    "Lese to vokaler i ett: ei, øy og au.",
    "Kjenne igjen små ord med en gang: jeg, det, er, og.",
    "Lese lange ord ved å dele dem opp.",
    "Lese en setning og vite hva den betyr.",
    "Gjøre det som står i en beskjed.",
    "Lese korte fortellinger og svare på spørsmål.",
    "Finne ut hvem, hva, hvor, når og hvorfor.",
    "Lese vers som rimer.",
    "Lese om følelser, og finne ord som gjør andre glade.",
    "Lære noe nytt av en faktatekst."
  ],
  ikke: [
    ["Lyder som skrives med flere bokstaver: sj, skj, kj og ng.", 2],
    ["Stumme bokstaver, som i gjerde og hjul.", 2],
    ["Tekster på nynorsk.", 2],
    ["Lengre fortellinger med flere deler.", 2],
    ["Å lese mellom linjene i en lang tekst.", 3],
    ["Å lese tabeller og oppskrifter.", 3]
  ],
  uten: {},
  kap: [
    { navn: "Lyder og bokstaver", om: "Lydene er klossene vi bygger ord av. Kan du dem, kan du lese alt.", ferd: {
      "l1-vokaler": "KM14145 KM14146",
      "l1-trekk": "KM14146 KM14145",
      "l1-bytt": "KM14145 KM14146",
      "l1-lang-kort": "KM14145",
      "l1-diftong": "KM14146 KM14145" } },
    { navn: "Les ord", om: "Korte ord, små ord og lange ord. Snart ser du hele ordet på én gang.", ferd: {
      "l1-korte": "KM14146",
      "l1-smaaord": "KM14146 KM14140",
      "l1-rim": "KM14145",
      "l1-to-kons": "KM14146",
      "l1-lengre": "KM14146 KM14145",
      "l1-sammensatt": "KM14148 KM14146" } },
    { navn: "Les setninger", om: "Når ord står sammen, forteller de noe. Les hele setningen før du svarer.", ferd: {
      "l1-setning": "KM14140",
      "l1-gjor": "KM14140",
      "l1-fyll": "KM14140 KM14148",
      "l1-janei": "KM14140",
      "l1-tull": "KM14140",
      "l1-finnhvem": "KM14140 KM14143" } },
    { navn: "Små fortellinger", om: "Hvem er med? Hva skjer? Og hvordan går det til slutt?", ferd: {
      "l1-hvem": "KM14140 KM14148",
      "l1-sporreord": "KM14140",
      "l1-rekkefolge": "KM14140",
      "l1-fortelling": "KM14139 KM14140" } },
    { navn: "Vers, følelser og fakta", om: "Tekster kan være morsomme, varme og fulle av ting du ikke visste.", ferd: {
      "l1-vers": "KM14145 KM14139 KM14141",
      "l1-folelser": "KM14149 KM14148",
      "l1-fakta": "KM14139 KM14140" } }
  ]
});
