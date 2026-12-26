/* Plan for mat og helse, 3. trinn. Målene «etter 4. trinn» deles med 1., 2. og 4. trinn, og alle er øvd på når 4. trinn er ferdig. */
plan("mathelse", 3, {
  sett: [], mot: "mathelse-4",
  kort: "Trygg med kniv og komfyr, mål og gjærbakst, de fem grunnsmakene, grovt brød, matens vei, sortering og mat hos mange folk.",
  laere: [
    "Holde hender, benk og redskap rene, og forklare hvorfor bakteriene ikke liker det",
    "Bruke bjørneklo og vippegrep når du skjærer sammen med en voksen",
    "Måle i dl, ss, ts, gram og kilo, og lese av litermålet riktig",
    "Lese en hel oppskrift og gjøre stegene i riktig rekkefølge",
    "Bake med gjær, og forklare hvorfor deigen hever",
    "Lage suppe fra bunnen av, og få alt ferdig samtidig",
    "Kjenne igjen søtt, surt, salt, bittert og umami",
    "Forklare hvorfor to personer kan smake det samme helt ulikt",
    "Fortelle hva som kjennetegner sunn og variert mat",
    "Bruke brødskalaen til å finne ut hvor grovt et brød er",
    "Foreslå hva som gjør skolemåltidet godt for alle",
    "Følge en råvare fra gård, hav og skog til tallerkenen",
    "Vite når norske råvarer er i sesong, og plukke trygt i naturen",
    "Sortere avfall fra kjøkkenet, og forklare hva det blir til",
    "Fortelle om samisk mat og måltidsskikker flere steder i verden"
  ],
  ikke: [
    ["Hvor varm maten må bli, og hvor varmt kjøleskapet kan være", 4],
    ["Koke, steke, dampe og bake: når passer hva?", 4],
    ["Planlegge og lage et helt måltid selv", 4],
    ["Sukker og tenner", 4],
    ["Regne om hele oppskrifter til flere eller færre", 4],
    ["Næringsstoffene, som karbohydrater og proteiner", 5],
    ["Best før og siste forbruksdag", 5],
    ["Reklame for mat", 5]
  ],
  uten: {},
  kap: [
    { navn: "Rent og trygt på kjøkkenet", om: "Bakterier, trygge vaner og gode knivgrep", tegn: ["kjokken", "mat"], ferd: {
      "mh3-rent": "KM13616",
      "mh3-trygg": "KM13616 KM13621",
      "mh3-grep": "KM13621"
    } },
    { navn: "Mål, les og lag", om: "Mål og vekt, oppskrifter, gjærbakst og suppe", tegn: ["kjokken", "mat", "matvei"], ferd: {
      "mh3-maaling": "KM13621",
      "mh3-lese": "KM13621 KM13619",
      "mh3-baking": "KM13621 KM13619",
      "mh3-suppe": "KM13621 KM13619"
    } },
    { navn: "Smak på maten", om: "Fem grunnsmaker, og hvorfor vi smaker ulikt", tegn: ["mat", "kjokken"], ferd: {
      "mh3-grunnsmaker": "KM13622",
      "mh3-ulik": "KM13622"
    } },
    { navn: "Mat som gir krefter", om: "Variert mat, grovt brød og en god matpause", tegn: ["mat", "kjokken", "matvei"], ferd: {
      "mh3-kostraad": "KM13623",
      "mh3-grovt": "KM13623",
      "mh3-skolemat": "KM13620"
    } },
    { navn: "Fra råvare til måltid", om: "Matens vei, sesong, sanking og sortering", tegn: ["matvei", "mat", "kjokken"], ferd: {
      "mh3-kjede": "KM13617",
      "mh3-sesong": "KM13617",
      "mh3-sanking": "KM13617",
      "mh3-avfall": "KM13618"
    } },
    { navn: "Mat og folk", om: "Samisk mat og måltider i hele verden", tegn: ["matvei", "mat", "kjokken"], ferd: {
      "mh3-samisk": "KM13624",
      "mh3-spisemaater": "KM13624"
    } }
  ]
});
