/* Plan for mat og helse, 4. trinn. Alle kompetansemålene «etter 4. trinn» i MHE01-02 er øvd på når trinnet er ferdig. */
plan("mathelse", 4, {
  sett: ["mathelse-4"],
  kort: "Riktige temperaturer, koke, steke og bake, planlegge et helt måltid, smak, sukker og tenner, matkjeder, lokal mat, matsvinn og måltider hos mange folk.",
  laere: [
    "Holde kjøkkenet rent, og forklare hvordan bakterier flytter seg",
    "Bruke steketermometer, og vite hvor varm og hvor kald maten skal være",
    "Velge riktig redskap og riktig mål til jobben",
    "Gjøre om mellom desiliter, liter, spiseskjeer og teskjeer, og doble og halvere oppskrifter",
    "Velge om maten skal kokes, stekes, dampes eller bakes, og forklare hvorfor",
    "Regne ut når du må begynne, så alt blir ferdig samtidig",
    "Planlegge og lage et enkelt måltid sammen med en voksen",
    "Forklare hvordan tunga, nesa og hjernen lager smak, og hvorfor vi smaker ulikt",
    "Redde en rett som er blitt for salt, for sur eller for tynn på smak",
    "Forklare kostrådene, og sette sammen en dag med variert mat",
    "Finne ut hvor mye sukker det er i drikke, og hva det gjør med tennene",
    "Foreslå hva som gjør skolemåltidet bra for kroppen og for vennskapet",
    "Presentere leddene i en matkjede, og lage mat av råvarer fra stedet der du bor",
    "Sortere avfall, forklare hva det blir til, og kaste mindre mat",
    "Dekke bordet, ta imot gjester og få alle med i praten",
    "Fortelle om norske og samiske måltider og om fester i flere kulturer",
    "Forklare hva det er verdt å spise sammen"
  ],
  ikke: [
    ["Kryssmitte: å hindre at bakterier flytter seg fra rå mat til ferdig mat, steg for steg", 5],
    ["Kutteteknikker som å strimle, terne og finhakke", 5],
    ["Karbohydrater, proteiner og fett", 5],
    ["Tallerkenmodellen og matsirkelen", 5],
    ["Reklame for mat", 5],
    ["Lage saus og bake større gjærbakst selv", 6],
    ["Vitaminer og mineraler", 6],
    ["Sylting og røyking", 6],
    ["Lage en arbeidsplan for en hel gruppe", 7]
  ],
  uten: {},
  kap: [
    { navn: "Trygt og rent", om: "Hygiene, bakterier og riktige temperaturer", tegn: ["kjokken", "mat"], ferd: {
      "mh4-hygiene": "KM13616",
      "mh4-temperatur": "KM13616"
    } },
    { navn: "Kokken på jobb", om: "Redskap, mål, koking, steking og et helt måltid", tegn: ["kjokken", "mat", "matvei"], ferd: {
      "mh4-velge": "KM13621",
      "mh4-omregning": "KM13621",
      "mh4-kokeogsteke": "KM13621",
      "mh4-planlegge": "KM13621 KM13619",
      "mh4-maaltid": "KM13619 KM13621"
    } },
    { navn: "Smak", om: "Hvorfor vi smaker ulikt, og hvordan du smaker til maten", tegn: ["kjokken", "mat"], ferd: {
      "mh4-tunga": "KM13622",
      "mh4-justere": "KM13622"
    } },
    { navn: "Mat som gjør godt", om: "Kostråd, variert mat, sukker, tenner og skolemåltidet", tegn: ["kjokken", "mat", "matvei", "kropp"], ferd: {
      "mh4-sunn": "KM13623",
      "mh4-variert": "KM13623",
      "mh4-sukker": "KM13623",
      "mh4-skolemaaltidet": "KM13620 KM13623"
    } },
    { navn: "Fra jord og hav til bordet", om: "Matkjeder, lokal mat, matsvinn og sortering", tegn: ["kjokken", "mat", "matvei", "stoff"], ferd: {
      "mh4-produksjon": "KM13617",
      "mh4-lokalt": "KM13617",
      "mh4-svinn": "KM13618",
      "mh4-sortering": "KM13618"
    } },
    { navn: "Rundt bordet", om: "Trivelig ramme, norsk, samisk og mat fra mange land", tegn: ["kjokken", "mat", "matvei"], ferd: {
      "mh4-ramme": "KM13619 KM13620",
      "mh4-norsk": "KM13624",
      "mh4-samisk": "KM13624",
      "mh4-verden": "KM13624",
      "mh4-verdien": "KM13624 KM13620"
    } }
  ]
});
