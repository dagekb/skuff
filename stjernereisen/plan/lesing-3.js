/* Planen for lesing på 3. trinn. 3. trinn har ikke egne kompetansemål; målene er dem skolen jobber med fram til og med 4. trinn. */
plan("lesing", 3, {
  sett: [], mot: "norsk-4",
  kort: "Lese med flyt og god stemme, og finne ut hva teksten egentlig forteller.",
  laere: [
    "Lese korte tekster med flyt, og høre hvor det passer med pauser.",
    "Lese replikker slik personene ville sagt dem.",
    "Finne svar som står rett i teksten.",
    "Finne svar som ikke står der, men som du kan tenke deg til.",
    "Gjette hva som kommer til å skje, og se etter spor som viser det.",
    "Kjenne igjen et eventyr på tretallet, starten og slutten.",
    "Finne ut hva et nytt ord betyr av ordene rundt.",
    "Lese oppskrifter, tabeller, plakater og meldinger.",
    "Se hva bildet forteller, og hva teksten forteller.",
    "Velge en bok som passer for deg på biblioteket.",
    "Lese vanlige ord på nynorsk, og høre at folk snakker ulike dialekter."
  ],
  ikke: [
    ["Å lese lengre tekster på nynorsk.", 4],
    ["Å skille fakta fra meninger i aviser og reklame.", 4],
    ["Å sammenligne to tekster om det samme.", 4],
    ["Å finne temaet i dikt og noveller, og forklare virkemidler.", 5],
    ["Å lese svenske og danske tekster.", 5],
    ["Å sjekke om kilder er til å stole på, og bruke flere kilder.", 5]
  ],
  uten: {},
  kap: [
    { navn: "Les med flyt", om: "Stemmen følger tegnene: opp, ned, pause.", ferd: { "l3-flyt": "KM14164", "l3-dialog": "KM14164 KM14158", "l3-dikt": "KM14153 KM14158" } },
    { navn: "Finn og forstå", om: "Noen svar står i teksten. Andre må du tenke deg til.", ferd: { "l3-finn": "KM14164", "l3-mellom": "KM14164", "l3-fortelling": "KM14153 KM14164" } },
    { navn: "Ordlageret", om: "Flere ord gjør alt du leser lettere.", ferd: { "l3-overbegrep": "KM14164", "l3-ord": "KM14164", "l3-tvetydig": "KM14162" } },
    { navn: "Tekster i hverdagen", om: "Oppskrifter, tabeller og plakater: tekster du får bruk for.", ferd: { "l3-oppskrift": "KM14164", "l3-tabell": "KM14164 KM14155" } }
  ]
});
