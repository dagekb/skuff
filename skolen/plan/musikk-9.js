// Planen for musikk på 9. trinn. Hvilke kompetansemål etter 10. trinn hver ferdighet øver på.
// 8., 9. og 10. trinn deler målene. På 9. trinn ligger tyngden på å lage musikk (akkorder, melodi, låter, lyd og kode) og på musikk som speil av historien.
plan("musikk", 9, {
  sett: [],
  mot: "musikk-10",
  kort: "Akkorder, låtskriving, lyd og kode, musikkhistorie og musikk i samfunnet.",
  laere: [
    "forklare trinn og funksjon i en akkordrekke, og finne fram i kvintsirkelen",
    "bygge en melodi av motiver, og lage en hook som sitter",
    "skrive en låt med vers, refreng og bro, og få ord og rytme til å passe sammen",
    "arrangere en låt for flere instrumenter, så alle får plass",
    "spille sammen med andre, holde pulsen og lytte underveis",
    "improvisere over en akkordrekke",
    "lage egne lyder med bølgeform, filter og omhyllingskurve",
    "bruke kode til å lage rytmer og melodier",
    "sample på en lovlig og kreativ måte",
    "ta opp og mikse lyd, og velge riktig mikrofon",
    "kjenne igjen barokk, klassisisme, romantikk, modernisme og minimalisme",
    "fortelle hvordan hiphop og elektronisk dansemusikk oppsto",
    "gi eksempler på hvordan tradisjoner fornyes i flere land",
    "analysere musikk i film og i låter du kjenner",
    "drøfte hvordan musikk brukes av dem som har makt, og av dem som gjør motstand",
    "bruke tall kritisk når du undersøker kjønn, penger og algoritmer i musikken"
  ],
  ikke: [
    ["planlegge og gjennomføre et større prosjekt eller en konsert", 10],
    ["skifte toneart og bruke lånte akkorder", 10],
    ["lage besifringsark, tabulatur og grafisk notasjon", 10],
    ["gjøre en miks ferdig til utgivelse (mastring)", 10],
    ["norsk musikkhistorie og arbeidet med å ta vare på den", 10],
    ["samisk musikk i kampen for språk og rettigheter", 10],
    ["drøfte kulturelt lån, plagiat og musikk laget av kunstig intelligens", 10]
  ],
  uten: {},
  kap: [
    { navn: "Lag en låt", om: "Akkorder, melodi, tekst og arrangement", tegn: ["musikk", "musikkliv", "sanger"], ferd: { "mu9-akkordlaere": "KM13738", "mu9-melodilaere": "KM13738 KM13737", "mu9-laatskriving": "KM13737 KM13738", "mu9-arrangement": "KM13737 KM13734" } },
    { navn: "Spill sammen", om: "Samspill, improvisasjon og rytmer fra flere land", tegn: ["musikk", "musikkliv"], ferd: { "mu9-samspill": "KM13732", "mu9-improvisasjon": "KM13730", "mu9-tradisjoner": "KM13735 KM13730" } },
    { navn: "Lyd og kode", om: "Form lyden, programmer, sampl og ta opp", tegn: ["instrumenter", "musikk", "musikkliv"], ferd: { "mu9-syntese": "KM13731", "mu9-kode": "KM13731", "mu9-sampling": "KM13731 KM13739", "mu9-innspilling": "KM13731" } },
    { navn: "Musikk gjennom tidene", om: "Fra barokk til klubbmusikk", tegn: ["musikk", "musikkliv", "sanger"], ferd: { "mu9-klassisk": "KM13733", "mu9-modernisme": "KM13733 KM13736", "mu9-hiphop": "KM13733 KM13739", "mu9-elektronisk": "KM13733" } },
    { navn: "Lytte og forstå", om: "Musikk i film og analyse av låter", tegn: ["musikk", "musikkliv", "sanger"], ferd: { "mu9-filmmusikk": "KM13736", "mu9-analyse": "KM13734 KM13736" } },
    { navn: "Musikk i samfunnet", om: "Makt, kjønn, penger og algoritmer", tegn: ["musikk", "musikkliv", "sanger"], ferd: { "mu9-makt": "KM13733 KM13739", "mu9-kjonn": "KM13739 KM13733", "mu9-stromming": "KM13739" } }
  ]
});
