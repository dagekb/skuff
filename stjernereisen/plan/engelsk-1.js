/* Planen for engelsk, 1. trinn. Formatet står i js/plan.js. */
plan("engelsk", 1, {
  sett: [], mot: "engelsk-2",
  kort: "I 1. trinn lærer du mange nye ord, du svarer på enkle spørsmål, og du begynner å lese korte engelske ord.",
  laere: [
    "Si hva du heter, hvor gammel du er, og hvordan du har det",
    "Bruke høflige ord som please, thank you og excuse me",
    "Telle til tjue og svare på How many?",
    "Fortelle hva du liker, og hva du ikke liker",
    "Ord for dyr, kroppen, klær, mat, været, hjemmet og skolen",
    "Følge beskjeder på engelsk, også når det er flere etter hverandre",
    "Si at du er sulten, tørst, trøtt eller trenger hjelp",
    "Høre hvilken lyd et engelsk ord begynner og slutter med",
    "Finne ord som rimer, og klappe stavelser",
    "Hva bokstavene heter på engelsk",
    "Trekke lyder sammen og lese ord som cat, dog og sun",
    "Kjenne igjen gamle engelske sanger og rim"
  ],
  ikke: [
    ["Bokstaver som lager én lyd sammen, som sh, ch og th", 2],
    ["Lese små fortellinger på engelsk", 2],
    ["Skrive hele setninger på engelsk", 2],
    ["Ord som in, on, under og behind", 2],
    ["Fortelle om noe som har skjedd før", 3],
    ["Regler for hvordan engelske setninger bygges", 3]
  ],
  kap: [
    { navn: "Hallo, engelsk!", om: "Hilse, være høflig og finne ord som likner på norsk.", ferd: { "e1-hilse": "KM13333 KM13332", "e1-hoflig": "KM13332 KM13333", "e1-samme": "KM13335" } },
    { navn: "Farger, tall og dyr", om: "Spørre og svare om farger og antall, og løse dyregåter.", ferd: { "e1-farger": "KM13332", "e1-tall": "KM13332", "e1-dyr": "KM13336" } },
    { navn: "Meg og dagen min", om: "Ordene du trenger for å fortelle om deg selv og hverdagen din.", ferd: { "e1-kropp": "KM13333", "e1-mat": "KM13333 KM13332", "e1-klaer": "KM13333", "e1-vaer": "KM13333", "e1-hjemme": "KM13333", "e1-skole": "KM13333 KM13332", "e1-ute": "KM13333" } },
    { navn: "Hør og gjør", om: "Følg beskjeder, og si fra når du trenger noe.", ferd: { "e1-instruks": "KM13332", "e1-behov": "KM13333" } },
    { navn: "Lyder og bokstaver", om: "Lytt til lydene, lær bokstavene og les de første ordene.", ferd: { "e1-forste-lyd": "KM13329 KM13330", "e1-rim": "KM13329 KM13331", "e1-stavelser": "KM13329", "e1-abc": "KM13331", "e1-lydord": "KM13330 KM13339", "e1-sanger": "KM13331 KM13337" } }
  ]
});
