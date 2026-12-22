/* Planen for lesing i førskolen. Målsettet er tomt: førskolen har ikke egne kompetansemål. Målene er de samme som skolen jobber med etter 2. trinn. */
plan("lesing", 0, {
  sett: [], mot: "norsk-2",
  kort: "Leke med lyder, rim og bokstaver, og lese de aller første ordene.",
  laere: [
    "Klappe ord i biter, og sette bitene sammen igjen.",
    "Høre om ord rimer, og gjøre ferdig små vers.",
    "Høre den første, den siste og den midterste lyden i et ord.",
    "Kjenne igjen store og små bokstaver.",
    "Vite hvilken lyd bokstavene har.",
    "Lese ord med to og tre lyder, som is, ku, sol og bil.",
    "Lese to og tre ord på rad.",
    "Høre på en fortelling, og fortelle hva som skjer først og sist.",
    "Bruke ord som over, under, størst og minst.",
    "Snakke om hvordan noen har det."
  ],
  ikke: [
    ["Å lese hele setninger og små fortellinger på egen hånd.", 1],
    ["Ord med flere konsonanter etter hverandre, som brød og stjerne.", 1],
    ["Lyder som skrives med flere bokstaver, som skj, kj og ng.", 2],
    ["Å lese fort. Nå er det lurt å lese sakte.", 2],
    ["Å lese faktabøker og finne svar i dem.", 2]
  ],
  uten: {},
  kap: [
    { navn: "Lytt og lek", om: "Ord kan klappes, deles og rimes.", ferd: { "l0-navn": "KM14148", "l0-stavelser": "KM14145", "l0-robot": "KM14145 KM14146", "l0-rim": "KM14145", "l0-vers": "KM14145 KM14139", "l0-toord": "KM14148 KM14145" } },
    { navn: "Lydene i ordet", om: "Hvert ord er en rekke med lyder. Kan du høre dem?", ferd: { "l0-forste-lyd": "KM14145", "l0-siste-lyd": "KM14145", "l0-midt": "KM14145 KM14146" } },
    { navn: "Bokstaver", om: "Hver lyd har sin egen tegning.", ferd: { "l0-store": "KM14144", "l0-lyd-bokstav": "KM14145 KM14146", "l0-smaa": "KM14144", "l0-stor-liten": "KM14144", "l0-likt-ord": "KM14140" } },
    { navn: "De første ordene", om: "Lydene holder hverandre i hånda. Nå leser du!", ferd: { "l0-les2": "KM14146", "l0-les3": "KM14146", "l0-bytt": "KM14146 KM14145", "l0-lesto": "KM14146 KM14140" } },
    { navn: "Ord og mening", om: "Ord for hvor ting er, og for hvordan vi har det.", ferd: { "l0-gjor": "KM14142", "l0-motsatt": "KM14148", "l0-gaate": "KM14148 KM14139", "l0-folelser": "KM14149 KM14142" } },
    { navn: "Hør og fortell", om: "En fortelling har en start, en midte og en slutt.", ferd: { "l0-historie": "KM14143", "l0-hor": "KM14139" } }
  ]
});
