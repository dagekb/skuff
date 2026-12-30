/* Kunst og håndverk, 7. trinn: siste året mot kompetansemålene etter 7. trinn (KHV01-03), som er felles for 5.–7. trinn.
   Her settes det sammen: rom med to forsvinningspunkter, bildeanalyse i fire steg, redigerte og KI-lagde bilder, kunst gjennom tidene, sying etter mønster, klær og klima, og en hel utstilling. */
plan("kunst", 7, {
  sett: ["kunst-7"], kort: "Bildeanalyse, KI-bilder, kunst gjennom tidene, sy etter mønster, bygge så det bærer, klær og klima, kode og egen utstilling.",
  laere: [
    "Tegne hus og ting med to forsvinningspunkter, og bruke lys og skygge så rommet virker dypt",
    "Analysere et bilde i fire steg, fra det du ser til det du mener og kan begrunne",
    "Oppdage når bilder er redigert eller laget med KI, og vite hvilke regler som gjelder",
    "Belyse et tema med foto, plakat eller infografikk som er ærlig",
    "Plassere kunst i tid, og vite hvorfor så mange kvinner ble utelatt",
    "Lage bilder med egne følelser og meninger, og bilder som utfordrer stereotypier",
    "Velge lim, skruer, søm eller lodding etter materialet, og sy etter mønster",
    "Bygge, teste og reparere, og velge klær som varer lenge",
    "Hente ideer fra kulturarv med respekt, og dokumentere hele veien fra idé til ferdig ting",
    "Programmere bilder som svarer på det du gjør, og lage en utstilling som viser både prosess og produkt"
  ],
  ikke: [
    ["Arbeidstegning med alle linjetyper, og 3D-program", 8], ["Eksponering med lukkertid og blender", 8], ["Modernismen i dybden", 8], ["Gatekunst", 8], ["Trykk i flere farger", 8], ["Byggeskikk rundt om i landet", 8],
    ["Film og levende bilder", 9], ["Samisk samtidskunst og protest", 9], ["KI som verktøy i skapende arbeid", 9], ["Opphavsrett i dybden", 10]
  ],
  uten: {},
  kap: [
    { navn: "Rom, lys og dybde", om: "Hus fra hjørnet, og lys som gjør flaten dyp.", tegn: ["kunst", "kunstverk"], ferd: { "kh7-topunkt": "KM13539", "kh7-rom": "KM13539" } },
    { navn: "Bilder som påvirker", om: "Les bilder nøye, gjennomskue dem, og lag dine egne om noe som betyr noe.", tegn: ["design", "kunst", "kunstverk"], ferd: { "kh7-bildeanalyse": "KM13541", "kh7-bildeliv": "KM13541", "kh7-kampanje": "KM13541 KM13537" } },
    { navn: "Kunst, tid og mennesker", om: "Hva kunst kan uttrykke, når den ble laget, og hvem som ble glemt.", tegn: ["design", "kunst", "kunstverk"], ferd: { "kh7-uttrykk": "KM13540", "kh7-tidslinje": "KM13540", "kh7-kvinner": "KM13543", "kh7-utfordre": "KM13543 KM13540" } },
    { navn: "Sett sammen og bygg", om: "Riktig metode for materialet, plagg etter mønster, og ting som bærer.", tegn: ["handverk", "design", "kunst"], ferd: { "kh7-sammenfoye": "KM13534", "kh7-monsterdeler": "KM13534 KM13537", "kh7-baere": "KM13536" } },
    { navn: "Ting som varer", om: "Reparer, velg klær med omtanke, og lag noe nytt med røtter.", tegn: ["handverk", "design", "kunst"], ferd: { "kh7-reparasjon": "KM13535", "kh7-klar": "KM13542 KM13535", "kh7-produkt": "KM13542 KM13538" } },
    { navn: "Fra idé til utstilling", om: "Løs problemer underveis, få bilder til å svare, og vis fram alt sammen.", tegn: ["design", "kunst", "kunstverk"], ferd: { "kh7-prosess": "KM13538 KM13537", "kh7-program": "KM13544", "kh7-kuratere": "KM13545 KM13537" } }
  ]
});
