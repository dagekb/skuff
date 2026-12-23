/* Planen for skriving i førskolen. Førskolen har ikke egne kompetansemål. Målene er de samme som skolen jobber med etter 2. trinn. */
plan("skriving", 0, {
  sett: [], mot: "norsk-2",
  kort: "Lage bokstaver og tall, og skrive de aller første ordene.",
  laere: [
    "Lage mønstre og bokstaver fra venstre mot høyre.",
    "Skrive de store bokstavene.",
    "Skrive de små bokstavene, og vite hvor høye de er.",
    "Skrive tallene fra 0 til 9.",
    "Skrive bokstaven til en lyd du hører.",
    "Høre hvilken bokstav et ord begynner og slutter på.",
    "Dele et ord i lyder, og telle lydene.",
    "Skrive ord med to og tre lyder, som is, ku, sol og rev.",
    "Lage navnelapper med stor bokstav først.",
    "Skrive en liten handleliste."
  ],
  ikke: [
    ["Å skrive hele setninger med mellomrom og punktum.", 1],
    ["Lange ord med mange konsonanter etter hverandre, som blomst.", 1],
    ["Ord som ikke skrives slik de høres ut, som jeg og det.", 1],
    ["Dobbel konsonant, som i katt og ball.", 2],
    ["Å skrive helt riktig. Nå er det fint å skrive slik det høres ut.", 2]
  ],
  uten: {},
  kap: [
    { navn: "Følg strekene", om: "Fingeren lærer veien. Ta det rolig.", ferd: { "s0-monster": "KM14147", "s0-store-rette": "KM14147 KM14144", "s0-store-runde": "KM14147 KM14144", "s0-tall": "KM14147", "s0-smaa-1": "KM14147 KM14144", "s0-smaa-2": "KM14147 KM14144" } },
    { navn: "Lyd og bokstav", om: "Hver lyd du hører, kan skrives.", ferd: { "s0-lyd-bokstav": "KM14145 KM14146", "s0-forste-bokstav": "KM14145 KM14146", "s0-siste-bokstav": "KM14145 KM14146", "s0-stor-liten": "KM14144" } },
    { navn: "De første ordene", om: "Hør lydene, og skriv dem én for én.", ferd: { "s0-hor-lydene": "KM14145", "s0-ord2": "KM14146", "s0-bygg-ord": "KM14146", "s0-spor-ord": "KM14147", "s0-ord3": "KM14146", "s0-forste-ord": "KM14146 KM14147" } },
    { navn: "Skriv til noe", om: "Det vi skriver, kan andre bruke.", ferd: { "s0-navnelapp": "KM14144 KM14147", "s0-liste": "KM14143 KM14152" } }
  ]
});
