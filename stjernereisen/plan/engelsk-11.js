/* Planen for engelsk på VG1 (studieforberedende). Hvordan den er bygd opp, står i OPPSKRIFT.md. */
plan("engelsk", 11, {
  sett: ["engelsk-vg1"],
  kort: "Akademisk ordforråd, varierte setninger, analyse av tekster og film, argumentasjon og kilder, og hvordan engelsk ble et verdensspråk.",
  laere: [
    "bruke akademiske ord, og velge ord som passer til den du skriver til",
    "bruke faste uttrykk og ordpar som høres naturlige ut",
    "kjenne igjen falske venner og slekten mellom engelsk og norsk",
    "rette de vanligste feilene i grammatikk og tegnsetting, også kommafeller",
    "variere setningene og binde teksten sammen",
    "bruke trykk og uttalemønstre så det er lett å forstå deg",
    "analysere og tolke noveller, dikt, sangtekster, film og spill",
    "sammenligne sakprosatekster og vurdere hvor pålitelige de er",
    "gjengi andres argumenter rettferdig, svare saklig og avsløre tankefeil",
    "bygge avsnitt og essay, skrive formelle og uformelle tekster, og forbedre egne utkast",
    "sitere, parafrasere og oppgi kilder",
    "forklare hvordan engelsk ble et verdensspråk, og hvordan historien preger samfunnene i dag"
  ],
  ikke: [
    ["Bygge om setninger med omvendt ordstilling og utbrytning for å legge trykk på noe", 12],
    ["Sammenligne varianter av engelsk, som skotsk, indisk og australsk engelsk", 12],
    ["Lese og bruke fagtekster fra økonomi, naturvitenskap og jus", 12],
    ["Lese dikt og prosa i lys av de litterære epokene", 13],
    ["Lese Shakespeare i original språkdrakt", 13],
    ["Sammenligne de politiske systemene i USA og Storbritannia i dybden", 13]
  ],
  kap: [
    { navn: "Words", om: "Presise ord, faste uttrykk og riktig tone.", ferd: {
      "e11-akademisk": "KM13407 KM13408",
      "e11-register": "KM13408 KM13418",
      "e11-uttrykk": "KM13408 KM13410",
      "e11-venner": "KM13411 KM13410",
      "e11-ordbok": "KM13416 KM13410 KM13411"
    } },
    { navn: "Sentences", om: "Grammatikk, tegnsetting, variasjon og uttale.", ferd: {
      "e11-grammatikk": "KM13412 KM13419",
      "e11-komma": "KM13412 KM13419",
      "e11-setninger": "KM13408 KM13412",
      "e11-binding": "KM13412 KM13408 KM13407",
      "e11-uttale": "KM13423 KM13416"
    } },
    { navn: "Reading", om: "Noveller, dikt, sakprosa, film, musikk og spill.", ferd: {
      "e11-novelle": "KM13414 KM13413 KM13422",
      "e11-dikt": "KM13414 KM13413 KM13421",
      "e11-sakprosa": "KM13415 KM13413 KM13417",
      "e11-film": "KM13421 KM13413"
    } },
    { navn: "Argue and write", om: "Argumenter, avsnitt, egne tekster og kilder.", ferd: {
      "e11-argument": "KM13409 KM13407",
      "e11-avsnitt": "KM13412 KM13418",
      "e11-tekster": "KM13418 KM13408",
      "e11-rediger": "KM13419 KM13416 KM13410",
      "e11-kilder": "KM13417 KM13415"
    } },
    { navn: "The English-speaking world", om: "Språket, historien og samfunnene.", ferd: {
      "e11-verdensspraak": "KM13420 KM13422 KM13411",
      "e11-historie": "KM13422 KM13420",
      "e11-lytting": "KM13407 KM13409 KM13423"
    } }
  ]
});
