/* Musikk, 8. trinn: første av tre år på vei mot kompetansemålene etter 10. trinn (MUS01-02). Trinnet legger grunnlaget: øve lurt, spille og synge videre,
   stole på gehøret, forstå lyd og musikkprogram, og se musikken i historien og samfunnet. Id-ene er faste: endres de, mister eleven stjernene. */
plan("musikk", 8, {
  sett: [], mot: "musikk-10",
  kort: "Du øver smartere, spiller akkorder på gitar og piano, finner grunntonen på gehør, bygger beats, og følger musikken fra blues og folkemusikk til opphavsrett og bransje.",
  laere: [
    "lage en øvingsplan med mål, korte økter og tilbakemelding",
    "synge trygt gjennom stemmeskiftet og bruke pust, register og klang",
    "spille akkorder på gitar og piano, også med omvendinger og rolige skifter",
    "holde et komp på bass og trommer og låse stortromma til bassen",
    "finne grunntonen og høre hvilke akkorder som skifter",
    "lese og skrive toner, rytmer og besifring når du lager musikk",
    "forklare frekvens, amplitude, overtoner og klangfarge",
    "bruke spor, MIDI og lyd i et musikkprogram og bygge et eget beat",
    "beskrive virkemidler og form med fagord og begrunne det du hører",
    "fortelle hvordan folkemusikk og joik bevares og fornyes",
    "følge veien fra blues til rock, og musikk og dans blant unge fra 1950 til 1980",
    "vite hva du kan bruke av andres musikk, og når du må spørre",
    "ta vare på hørselen og vurdere hvem som har ansvar",
    "kjenne yrkene i musikkbransjen og drøfte hvordan pengene deles"
  ],
  ikke: [
    ["Skrive egne låter fra start til slutt", 9],
    ["Akkordlære med trinn, funksjoner og kvintsirkelen", 9],
    ["Programmere musikk med kode, og lage lyd med syntese", 9],
    ["Sampling, innspilling og miks i dybden", 9],
    ["Improvisasjon i band", 9],
    ["Klassisk musikk, modernisme, hiphop og elektronisk musikk i historien", 9],
    ["Musikk og makt, kjønn i musikken og strømming i dybden", 9],
    ["Planlegge og gjennomføre en hel konsert", 10],
    ["Toneartsskifte og lånte akkorder", 10],
    ["Norsk musikkhistorie og stamtreet over sjangre", 10],
    ["Ytringsfrihet, kulturell appropriasjon og musikk laget med KI", 10]
  ],
  uten: {},
  kap: [
    { navn: "Øve, synge og spille", om: "Øv lurt, bruk stemmen, og kom videre på gitar, piano, bass og trommer.", tegn: ["musikk", "instrumenter", "musikkliv", "sanger"], ferd: { "mu8-ovingsplan": "KM13732", "mu8-stemmen": "KM13730 KM13732", "mu8-gitar": "KM13730 KM13738", "mu8-piano": "KM13730 KM13738", "mu8-bassogtrommer": "KM13730" } },
    { navn: "Noter og gehør", om: "Les og skriv det du hører, og finn grunntonen uten noter.", tegn: ["musikk"], ferd: { "mu8-noter": "KM13738", "mu8-gehor": "KM13738" } },
    { navn: "Lyd og musikkprogram", om: "Hva lyd er, hvordan et musikkprogram virker, og hvordan et beat blir til.", tegn: ["musikk", "instrumenter", "musikkliv", "bolger"], ferd: { "mu8-lydlaere": "KM13731 KM13734", "mu8-musikkprogram": "KM13731", "mu8-beat": "KM13731" } },
    { navn: "Lytte og forstå", om: "Virkemidler, form og ord for det du hører.", tegn: ["musikk", "sanger", "musikkliv"], ferd: { "mu8-virkemidler": "KM13736 KM13734", "mu8-form": "KM13734 KM13736" } },
    { navn: "Tradisjon og historie", om: "Slåtter, joik, blues og ungdomskultur: hvordan musikk og dans lever og forandrer seg.", tegn: ["musikk", "musikkliv", "sanger"], ferd: { "mu8-folkemusikk": "KM13735", "mu8-samisk": "KM13735", "mu8-blues": "KM13733", "mu8-ungdomskultur": "KM13733", "mu8-dans": "KM13730 KM13733" } },
    { navn: "Musikk og samfunn", om: "Hvem eier låta, hvem tar vare på ørene, og hvem får betalt?", tegn: ["musikk", "instrumenter", "musikkliv"], ferd: { "mu8-opphavsrett": "KM13739", "mu8-horsel": "KM13739", "mu8-bransje": "KM13739" } }
  ]
});
