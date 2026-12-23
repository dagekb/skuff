/* Planen for matte, VG2, kurset S1 (samfunnsfaglig matematikk). Formatet står i js/plan.js. Ferdighetene ligger i fag/matte-12.js, matte-12b.js og matte-12c.js.
   Her står bare det som er eget for S1. Felles stoff med R1 (grenseverdier, derivasjon, logaritmer, drøfting og modeller) står i plan/matte-12-r1.js med kurs "R1 S1". */
plan("matte", 12, {
  kurs: "S1", navn: "S1", sett: ["matte-S1"],
  kort: "Matematikk for samfunnsfag og økonomi: derivasjon, logaritmer, kombinatorikk og sannsynlighet. Du lærer å finne det beste valget, analysere tall fra samfunnet og regne på tilfeldigheter.",
  laere: [
    "Finne grenseverdier, og avgjøre om en funksjon er kontinuerlig",
    "Forklare forskjellen på gjennomsnittlig og momentan vekstfart, og derivere de vanligste funksjonene",
    "Bruke derivasjon til å drøfte funksjoner, og til å finne størst overskudd, lavest kostnad og beste pris",
    "Regne med potenser og logaritmer, og bruke dem på renter, priser og befolkning",
    "Lage modeller av datasett fra samfunnet, og vurdere om de er til å stole på",
    "Telle antall muligheter med og uten rekkefølge, og med og uten tilbakelegging",
    "Bruke kombinatorikk til å finne sannsynligheter",
    "Regne med betinget sannsynlighet, og oppdatere en sannsynlighet når du får vite mer",
    "Sette opp fordelingen til en stokastisk variabel, og finne hva du kan vente i det lange løp",
    "Bruke binomisk og hypergeometrisk fordeling, og velge den som passer",
    "Simulere tilfeldige forsøk i Python, og vurdere hvor sikkert svaret er",
    "Skrive resonnementer og enkle bevis kort og presist med symboler"
  ],
  ikke: [
    ["Varians og standardavvik til en stokastisk variabel", 13],
    ["Normalfordeling og sentralgrensesetningen", 13],
    ["Hypotesetesting og konfidensintervall", 13],
    ["Følger, rekker og nåverdi", 13],
    ["Integrasjon og areal under grafer", 13],
    ["Logistisk vekst", 13]
  ],
  kap: [
    { navn: "Økonomi og optimering", om: "Kostnad, inntekt og pris: Hva er det beste valget?", ferd: {
      "m12-kostnad-inntekt": "KM3139 KM3141", "m12-pris": "KM3139", "m12-okonomi-optimering": "KM3139", "m12-ettersporsel": "KM3132 KM3139 KM3140" } },
    { navn: "Tall fra samfunnet", om: "Renter, priser, lønn og befolkning, med potenser, logaritmer og datasett.", ferd: {
      "m12-renter-vekst": "KM3122 KM3134", "m12-samfunn": "KM3132 KM3140 KM3141" } },
    { navn: "Kombinatorikk", om: "Hvor mange muligheter finnes det?", ferd: {
      "m12-kombinatorikk": "KM3138", "m12-ordnede": "KM3138", "m12-uordnede": "KM3138", "m12-komb-sannsynlighet": "KM3133 KM3138" } },
    { navn: "Sannsynlighet og stokastiske variabler", om: "Når du vet litt mer, og når tilfeldigheten bestemmer et tall.", ferd: {
      "m12-betinget": "KM3133", "m12-stokastisk": "KM3133 KM3137", "m12-forventningsverdi": "KM3133 KM3137" } },
    { navn: "Binomisk og hypergeometrisk fordeling", om: "To modeller for «hvor mange av», og når du skal bruke hver av dem.", ferd: {
      "m12-binomisk": "KM3136", "m12-binomisk-bruk": "KM3133 KM3136", "m12-hypergeometrisk": "KM3133 KM3136", "m12-velg-fordeling": "KM3133 KM3136" } },
    { navn: "Simulering", om: "La datamaskinen gjøre forsøket tusenvis av ganger.", ferd: {
      "m12-simulering": "KM3137", "m12-simuler-fordeling": "KM3136 KM3137" } },
    { navn: "Symbolspråk", om: "Skriv kort, presist og riktig.", ferd: {
      "m12-symbolsprak": "KM3135" } }
  ]
});
