/* Plan for naturfag, 2. trinn. Målene «etter 2. trinn» deles med 1. trinn (plan/natur-1.js). */
plan("natur", 2, {
  sett: ["natur-2"],
  kort: "Forsøk og funn, stoffer, livet til dyr og planter, året og været, kroppen og miljøet.",
  laere: [
    "Undre deg, gjette, undersøke og finne ut om du gjettet riktig",
    "Vise andre hva du fant, med tegning, tabell og søyler, og fortelle hvordan du gjorde det",
    "Tenke ut egne oppfinnelser som løser et problem",
    "Beskrive hva ting er laget av, og hvorfor stoffet passer til jobben",
    "Forklare hva som skjer når noe løser seg, smelter eller fryser",
    "Følge et dyr og en plante gjennom livet, og kjenne insekter på kroppen",
    "Forklare hvordan dyr og planter passer til stedet de lever på, og til hverandre",
    "Fortelle om de fire årstidene og de åtte samiske årstidene, og hvorfor året deles ulikt",
    "Lese av termometer, regnmåler og vindfløy, og følge sola og månen på himmelen",
    "Bruke sansene til å finne ut noe, og vite hvordan kroppen vernes mot smitte",
    "Ta miljøvennlige valg og være med på å gjøre noe for naturen der du bor"
  ],
  ikke: [
    ["Enkle maskiner og hvordan kroppen beveger seg", 3],
    ["Hypoteser og rettferdige forsøk med tabeller", 3],
    ["Næringskjeder med energi som går videre", 4],
    ["Partikler: hva alle stoffer er bygd av", 5],
    ["Hvorfor vi har årstider, og hvordan planetene går rundt sola", 5],
    ["Celler", 5]
  ],
  uten: {},
  kap: [
    { navn: "Forsker for en dag", om: "Undre deg, prøv ut, vis fram og finn opp noe", tegn: ["natur", "stoff", "fysikk", "dyr", "jord"], ferd: {
      "nf2-undersoke": "KM13806 KM13807",
      "nf2-presentere": "KM13807 KM13808",
      "nf2-oppfinner": "KM13808"
    } },
    { navn: "Stoffer og ting", om: "Hva ting er laget av, og hva som skjer når vi blander", tegn: ["stoff"], ferd: {
      "nf2-stoffer": "KM13809",
      "nf2-blande": "KM13809 KM13806"
    } },
    { navn: "Liv i utvikling", om: "Fra egg til dyr og fra frø til blomst", tegn: ["dyr", "natur", "jord"], ferd: {
      "nf2-livslop": "KM13810 KM13811",
      "nf2-planteliv": "KM13810 KM13811",
      "nf2-insekter": "KM13810"
    } },
    { navn: "Slik klarer dyrene seg", om: "Dyrene passer til stedet, vinteren og hverandre", tegn: ["dyr", "natur", "jord", "kropp", "bolger"], ferd: {
      "nf2-tilpasset": "KM13810",
      "nf2-overvintre": "KM13811 KM13810",
      "nf2-dyresanser": "KM13813 KM13810"
    } },
    { navn: "Året, været og himmelen", om: "Fire og åtte årstider, været, sola og månen", tegn: ["jord", "natur", "rom", "dyr"], ferd: {
      "nf2-samiskaar": "KM13811",
      "nf2-vaermaaling": "KM13812 KM13811",
      "nf2-himmelen": "KM13812"
    } },
    { navn: "Kroppen din", om: "Sansene, bakterier og hvordan kroppen verner seg", tegn: ["kropp", "jord", "dyr", "natur"], ferd: {
      "nf2-sansebruk": "KM13813",
      "nf2-bakterier": "KM13814",
      "nf2-forsvar": "KM13814"
    } },
    { navn: "Ta vare på naturen", om: "Gode valg hjemme, på skolen og ute", tegn: ["stoff", "jord", "dyr"], ferd: {
      "nf2-miljovalg": "KM13815",
      "nf2-sortering": "KM13815 KM13809"
    } }
  ]
});
