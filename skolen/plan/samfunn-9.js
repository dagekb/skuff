/* Planen for samfunnsfag 9. trinn. Kompetansemålene etter 10. trinn deles mellom 8., 9. og 10. trinn. Dette trinnet har unionsoppløsningen, verdenskrigene, holocaust, fornorskingen, minoritetene, rettigheter, velferd, ressurser, mangfold og medier. Formatet står i OPPSKRIFT.md. */
plan("samfunn", 9, {
  sett: [], mot: "samfunn-10",
  kort: "1905, verdenskrigene, holocaust, fornorskingen, menneskerettigheter, velferdsstaten og mediene.",
  laere: [
    "Forklare hvordan Norge fikk parlamentarisme, allmenn stemmerett og full selvstendighet",
    "Forklare hvorfor det ble to verdenskriger, hva de førte til, og hva som kunne ha gjort konfliktene mindre sannsynlige",
    "Se hvordan et demokrati kan falle, og kjenne igjen propaganda",
    "Forstå hvordan holocaust kunne skje, også i Norge, og hvordan folkemord kan forebygges",
    "Gjøre greie for fornorskingen av samer og kvener, uretten mot de nasjonale minoritetene og følgene i dag",
    "Vise hvordan menneskerettigheter og internasjonale avtaler påvirker lover og liv i Norge",
    "Beskrive hvordan velferdsstaten ble til, og hvordan naturressursene har formet landet",
    "Drøfte muligheter og utfordringer ved mangfold på en saklig måte",
    "Vurdere kilder, medier og algoritmer, og se hvordan fortellinger om fortiden påvirker oss"
  ],
  ikke: [
    ["den kalde krigen, avkolonisering og apartheid", 10],
    ["terror og folkemord etter 1990", 10],
    ["valg, partier og maktfordeling i Norge i dag", 10],
    ["EU, NATO og samarbeid mellom land", 10],
    ["klimaendringer og klimapolitikk", 10],
    ["lønn, skatt og lån i din egen økonomi", 10]
  ],
  kap: [
    { navn: "Ny nasjon i en urolig verden", om: "Norge blir selvstendig i 1905, stormaktene går til krig i 1914, og Russland får revolusjon i 1917.", ferd: { "sf9-1905": "KM14714 KM14716", "sf9-forste": "KM14699", "sf9-russland": "KM14699 KM14714" } },
    { navn: "Fra krise til verdenskrig", om: "Hvordan økonomisk krise og propaganda banet vei for diktatur, og hvordan krigen rammet verden og Norge.", ferd: { "sf9-mellomkrig": "KM14699 KM14700", "sf9-andre": "KM14699 KM14702", "sf9-okkupasjon": "KM14699" } },
    { navn: "Urett vi må kjenne til", om: "Holocaust, fornorskingen og behandlingen av de nasjonale minoritetene, og kampen for å bli hørt.", ferd: { "sf9-holocaust": "KM14705", "sf9-fornorsking": "KM14706 KM14714", "sf9-minoriteter": "KM14706 KM14703" } },
    { navn: "Rettigheter og velferd", om: "Hva staten skylder deg, hvordan vi betaler for fellesskapet, og hva naturressursene har betydd.", ferd: { "sf9-fn": "KM14703", "sf9-velferd": "KM14716", "sf9-ressurser": "KM14702 KM14708" } },
    { navn: "Samfunnet nå", om: "Mangfold, digital debatt og hvordan fortellinger om fortiden påvirker oss.", ferd: { "sf9-mangfold": "KM14707", "sf9-medier": "KM14713 KM14701", "sf9-historiebruk": "KM14700" } }
  ]
});
