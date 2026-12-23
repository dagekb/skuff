/* Planen for matte, 4. trinn. Formatet står i js/plan.js. Ferdighetene ligger i fag/matte-4.js og fag/matte-4b.js (m4-koordinat hører til planen for 3. trinn). */
plan("matte", 4, {
  sett: ["matte-4"],
  kort: "Dette året handler mye om deling: hva det betyr, og smarte måter å gjøre det på. Du lærer også å gjøre overslag, utforske figurer, måle volum og lage programmer som kan ta valg.",
  laere: [
    "Lese, skrive og sammenligne tall opp til 100 000",
    "Gange store tall ved å dele dem opp",
    "Dele likt, og finne ut hvor mange grupper det blir",
    "Vise en deling med tegning, tallinje, stolpe og regnestykke",
    "Dele på flere måter, og forklare hva du gjør med resten",
    "Bruke at pluss og minus, og ganging og deling, er motsatt av hverandre",
    "Gjøre overslag, og se om et svar kan stemme",
    "Lage regnestykker til fortellinger, og fortellinger til regnestykker",
    "Kjenne igjen og beskrive figurer med vinkler, kanter, hjørner og flater",
    "Finne volum med klosser, og måle med liter og desiliter",
    "Finne mønstre og lage en plan i leker og spill",
    "Lage små programmer med variabler, vilkår og løkker",
    "Regne med tid, og lese rutetabeller"
  ],
  ikke: [
    ["Regne med brøk", 5],
    ["Regne ut hvor sannsynlig noe er", 5],
    ["Gange to tall som begge har flere sifre", 5],
    ["Tall med komma, som 2,5", 5],
    ["Arealet av trekanter, og omkretsen av en sirkel", 6],
    ["Tall under null", 7],
    ["Hvilken rekkefølge du skal regne i når stykket har flere regnetegn", 7],
    ["Prosent", 5]
  ],
  kap: [
    { navn: "Store tall", om: "Tall med mange sifre, og ganging med tiere og hundrere.", ferd: {
      "m4-tall-100000": "", "m4-tiergange": "", "m4-gange-tosifret": "" } },
    { navn: "Hva er deling?", om: "To slags spørsmål, ett regnestykke, og mange måter å vise det på.", ferd: {
      "m4-dele-to-slag": "KM13255", "m4-dele-grupper": "KM13255 KM13256", "m4-dele-vis": "KM13256" } },
    { navn: "Smarte måter å dele på", om: "Del opp, halver eller tenk ganging. Og hva gjør vi med resten?", ferd: {
      "m4-delestrategi": "KM13257", "m4-dele-store": "KM13257", "m4-dele-rest": "KM13255 KM13257" } },
    { navn: "De fire regneartene", om: "Pluss, minus, ganging og deling henger sammen.", ferd: {
      "m4-regnearter": "KM13258", "m4-baklengs": "KM13258" } },
    { navn: "Overslag", om: "Omtrent hvor mye blir det? Og kan svaret stemme?", ferd: {
      "m4-overslag": "KM13259", "m4-rimelig": "KM13259" } },
    { navn: "Fortellinger og regnestykker", om: "Gjør en fortelling om til et regnestykke, og et regnestykke om til en fortelling.", ferd: {
      "m4-fortelling-uttrykk": "KM13260", "m4-uttrykk-fortelling": "KM13260" } },
    { navn: "Figurer", om: "Flate figurer, romfigurer og vinklene i dem.", ferd: {
      "m4-vinkler": "KM13261", "m4-figurer-2d": "KM13261", "m4-figurer-3d": "KM13261", "m4-brett": "KM13261" } },
    { navn: "Volum og måling", om: "Hvor mye er det plass til? Og hvor lang tid tar det?", ferd: {
      "m4-volum-klosser": "KM13264", "m4-volum-liter": "KM13264", "m4-areal-omkrets": "", "m4-tid": "" } },
    { navn: "Mønster og spill", om: "Finn det som gjentar seg, og lag en plan for å vinne.", ferd: {
      "m4-spillmonster": "KM13262", "m4-monster": "KM13262", "m4-spillplan": "KM13262" } },
    { navn: "Programmering", om: "Styr en robot, husk tall i variabler og la programmet ta valg.", ferd: {
      "m4-robot": "KM13263", "m4-variabel": "KM13263", "m4-vilkar": "KM13263" } },
    { navn: "Litt foran: brøk, komma og mer", om: "Dette lærer de fleste på 5.–7. trinn. Her kan du prøve deg allerede nå.", ferd: {
      "m4-likeverdige": "", "m4-sammenligne-brok": "", "m4-brok-pluss": "", "m4-sannsynlighet": "", "m4-desimaltall": "", "m4-desimal-regn": "", "m4-negative": "", "m4-regnerekkefolge": "" } }
  ]
});
