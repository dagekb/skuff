/* Planen for samfunnsfag på 3. trinn. 3. trinn har ikke egne kompetansemål; målene er dem skolen jobber med fram til og med 4. trinn. */
plan("samfunn", 3, {
  sett: [], mot: "samfunn-4",
  kort: "Lese kart, bli kjent med Norge og de første menneskene her, og ta vare på hverandre.",
  laere: [
    "Lese et kart med tegn, ruter og målestokk.",
    "Finne landsdelene i Norge, og kjenne igjen fjord, fjell, dal og vidde.",
    "Finne landene i Norden, med flagg og hovedsteder.",
    "Bruke en tidslinje, og vite hva før Kristus betyr.",
    "Fortelle hvordan folk levde i steinalderen, bronsealderen og jernalderen.",
    "Tenke som en arkeolog, og forstå hva gamle ting kan fortelle.",
    "Søke etter svar, og velge kilder som passer.",
    "Lage gode passord, og spørre før du deler noe om andre.",
    "Ta med andre i fellesskapet, og løse en uenighet sammen.",
    "Vite at kroppen din er din, og hvem som kan hjelpe når noe er galt.",
    "Kjenne til rettighetene alle barn har.",
    "Vite hva kommunen gjør for oss, og lage en enkel plan for pengene."
  ],
  ikke: [
    ["Alle fylkene og mange flere byer i Norge.", 4],
    ["Hvordan vikingene levde og reiste, og livet i middelalderen.", 4],
    ["Samene som urfolk, og samisk kultur før og nå.", 4],
    ["Hva demokrati er, og hvordan kommune, fylke og storting deler på makta.", 4],
    ["Bærekraftig utvikling, og hvordan forbruket vårt virker på naturen.", 4],
    ["Land og hovedsteder i resten av Europa.", 5]
  ],
  uten: {},
  kap: [
    { navn: "Kartet og landet", om: "Fra rutenett til fjorder, fjell og naboland.", ferd: { "sf3-kart": "KM14672", "sf3-landsdeler": "KM14672", "sf3-landskap": "KM14672", "sf3-norden": "" } },
    { navn: "De første i Norge", om: "Stein, bronse og jern, og sporene folk la igjen.", ferd: { "sf3-tid": "KM14669", "sf3-steinalder": "KM14669", "sf3-bronsejern": "KM14669", "sf3-arkeolog": "KM14669 KM14673" } },
    { navn: "Finne ut og være på nett", om: "Gode kilder, sterke passord og respekt for andre.", ferd: { "sf3-kilder": "KM14673", "sf3-passord": "KM14675" } },
    { navn: "Sammen med andre", om: "Høre til, løse uenighet og kjenne grensene og rettighetene sine.", ferd: { "sf3-innafor": "KM14668", "sf3-konflikt": "KM14674", "sf3-kropp": "KM14676", "sf3-rettigheter": "KM14670" } },
    { navn: "Kommunen og pengene", om: "Hvem gjør hva for oss, og hvordan får vi pengene til å rekke?", ferd: { "sf3-kommunen": "KM14678 KM14677", "sf3-penger": "KM14680 KM14679" } }
  ]
});
