/* Musikk, 5. trinn: første av tre år på vei mot kompetansemålene etter 7. trinn (MUS01-02). Alle målene øves på et første nivå, med vekt på å spille selv,
   å kjenne røttene og å ha ord for det man hører. Id-ene er faste: endres de, mister eleven stjernene. */
plan("musikk", 5, {
  sett: [], mot: "musikk-7",
  kort: "Du leser noter og akkorder, prøver piano, gitar og trommer, blir kjent med Vivaldi, Beethoven, Grieg og bluesen, lager egne opptak og finner ord for det du hører.",
  laere: [
    "lese sekstendeler, punkterte toner, kryss, b og fortegnene ved nøkkelen",
    "bygge treklanger og høre forskjell på dur og moll",
    "finne tonene på piano og spille melodi og akkorder sammen",
    "ta grepene Em, Am, C, G og D på gitar og lese grepsbilder",
    "spille et grunnbeat på trommesett og kjenne delene i settet",
    "varme opp stemmen, puste godt og synge tostemt",
    "kjenne igjen springar, halling, reinlender og vals på takt og svikt",
    "øve lurt, være rolig nok på scenen og ta vare på dem du spiller med",
    "fortelle om Vivaldi, Bach, Mozart, Beethoven og Grieg, og hvor vi hører dem i dag",
    "følge de tolv taktene i en blues og vite hvor bluesen kommer fra",
    "lage egne instrumenter, ta opp lyd, klippe og sette sammen loops",
    "bruke fagord om tempo, styrke, form og klang, og forklare hva musikk gjør i en film",
    "dele en musikkopplevelse med andre og respektere at vi har ulik smak"
  ],
  ikke: [
    ["Skalaer og intervaller med navn", 6],
    ["Besifring, bassgang og å spille groove i band", 6],
    ["Improvisere og skrive egne låter", 6],
    ["Sampling og miksing med effekter", 6],
    ["Jazz, rock og pop, og dansene som hører til", 6],
    ["Romantikken og nasjonalromantikken i dybden", 6],
    ["Lese partitur, transponere og arrangere", 7],
    ["Hele tidslinjen i musikkhistorien, og musikk som kulturarv", 7],
    ["Produsere, lyddesign og å skrive en hel omtale", 7]
  ],
  uten: {},
  kap: [
    { navn: "Noter og klang", om: "Raske noter, svarte tangenter og tre toner som blir en akkord.", tegn: ["musikk", "sanger"], ferd: { "mu5-notasjon": "KM13723", "mu5-fortegn": "KM13723", "mu5-akkorder": "KM13723" } },
    { navn: "Spill selv", om: "Kom i gang på piano, gitar og trommesett.", tegn: ["musikk", "instrumenter", "sanger"], ferd: { "mu5-piano": "KM13723", "mu5-gitar": "KM13723", "mu5-trommesett": "KM13723" } },
    { navn: "Stemme, dans og scene", om: "Syng tostemt, dans med svikt og bli klar for scenen.", tegn: ["musikk", "instrumenter", "musikkliv", "sanger"], ferd: { "mu5-sang": "KM13723 KM13721", "mu5-folkedans": "KM13721", "mu5-framforing": "KM13723" } },
    { navn: "Musikk fra fortiden", om: "Fra Vivaldi og Beethoven til Grieg og blues, og sporene vi hører i dag.", tegn: ["musikk", "musikkliv", "sanger"], ferd: { "mu5-klassisk": "KM13725", "mu5-grieg": "KM13725 KM13721", "mu5-blues": "KM13721 KM13725" } },
    { navn: "Skap med lyd", om: "Lag instrumenter av det du har, ta opp, klipp og bygg med loops.", tegn: ["musikk", "instrumenter", "musikkliv"], ferd: { "mu5-lydkilder": "KM13722", "mu5-opptak": "KM13728", "mu5-loops": "KM13728" } },
    { navn: "Lytte og fortelle", om: "Fagord, filmmusikk, opplevelser og musikken som er din.", tegn: ["musikk"], ferd: { "mu5-begreper": "KM13729", "mu5-film": "KM13726 KM13729", "mu5-opplevelse": "KM13726", "mu5-identitet": "KM13724" } }
  ]
});
