/* Planen for skriving, 5. trinn. Formatet står i js/plan.js. */
plan("skriving", 5, {
  sett: [], mot: "norsk-7",
  kort: "Her lærer du å skrive ordene riktig, bygge gode setninger og skrive fagtekster, fortellinger og meninger som andre har lyst til å lese.",
  laere: [
    "Vite når et ord skal ha én eller to like konsonanter: *kjenne*, men *kjente*",
    "Skrive skj-lyd, kj-lyd og stumme bokstaver riktig",
    "Vite når ord skal skrives sammen: *fjelltur*, ikke *fjell tur*",
    "Bøye substantiv, adjektiv og verb, også de uregelrette",
    "Kjenne igjen ordklassene, og finne subjekt og verbal i en setning",
    "Sette punktum og komma på riktig sted, og skrive det noen sier, som direkte tale",
    "Velge presise ord i stedet for *gikk* og *sa* hele tida",
    "Bygge en fortelling som blir mer og mer spennende",
    "Skrive en fagtekst med innledning, hoveddel og avslutning",
    "Si hva du mener, og gi grunner som holder",
    "Gi en medelev to stjerner og et ønske, og bruke tilbakemeldinger selv",
    "Skrive på tastatur med alle fingrene"
  ],
  ikke: [
    ["Objekt og adverbial i setningen", 6],
    ["Presens perfektum og preteritum perfektum: *har gjort* og *hadde gjort*", 6],
    ["Språklige bilder som metafor og besjeling", 6],
    ["Skrive små tekster på nynorsk", 7],
    ["Komma sammen med leddsetninger", 6],
    ["Aktiv og passiv", 7],
    ["En lengre argumenterende tekst som svarer på motargumenter, og en kildeliste", 7]
  ],
  uten: {},
  kap: [
    { navn: "Skriv ordene riktig", om: "Doble konsonanter, skj-lyd, stumme bokstaver og sammensatte ord.", ferd: { "s5-enkel-m": "KM14172", "s5-dobbel": "KM14172", "s5-skj": "KM14172", "s5-stumme": "KM14172", "s5-sammensatte-ord": "KM14172", "s5-vanlige-feil": "KM14172" } },
    { navn: "Ordklasser og bøying", om: "Hva slags ord er det, og hvordan forandrer det seg?", ferd: { "s5-ordklasser": "KM14177", "s5-substantiv": "KM14172 KM14177", "s5-adjektiv": "KM14172 KM14177", "s5-svake-verb": "KM14172 KM14177" } },
    { navn: "Setninger og tegn", om: "Punktum, komma, replikker og delene i setningen.", ferd: { "s5-setning": "KM14172", "s5-subjekt-verbal": "KM14177", "s5-komma-1": "KM14172", "s5-direkte-tale": "KM14172" } },
    { navn: "Fortell så leseren ser det", om: "Presise ord og spenning.", ferd: { "s5-ordvalg": "KM14171", "s5-fortelling": "KM14181 KM14172" } },
    { navn: "Fakta og meninger", om: "Fagtekst, gode grunner og leserinnlegg.", ferd: { "s5-fagtekst": "KM14172 KM14181", "s5-mening": "KM14169 KM14181" } },
    { navn: "Skriv og gjør bedre", om: "Tilbakemelding, tastatur og dine egne tekster.", ferd: { "s5-tilbakemelding": "KM14174", "s5-tastatur": "KM14180", "s5-skriv": "KM14181 KM14172 KM14180" } }
  ]
});
