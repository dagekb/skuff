/* Planen for matte, VG2, kurset R1 (realfagsmatematikk). Formatet står i js/plan.js. Ferdighetene ligger i fag/matte-12.js, matte-12b.js og matte-12c.js.
   Kapitlene med kurs "R1 S1" er felles stoff og vises i begge kursene. Resten av S1 står i plan/matte-12-s1.js. */
plan("matte", 12, {
  kurs: "R1", navn: "R1", sett: ["matte-R1"],
  kort: "Matematikk for realfag: grenseverdier, derivasjon, logaritmer og vektorer. Du lærer å analysere funksjoner grundig, lage modeller av målinger og beskrive bevegelse i planet.",
  laere: [
    "Finne grenseverdier med graf, tabell og regning, og forklare hva de brukes til",
    "Avgjøre om en funksjon er kontinuerlig og deriverbar i et punkt, også når den har delt forskrift",
    "Forklare den deriverte som en grenseverdi, og finne den geometrisk, algebraisk og numerisk",
    "Derivere potenser, røtter, produkter, brøker, sammensatte funksjoner, $e^x$ og $\\ln(x)$",
    "Bruke den deriverte og den andrederiverte til å finne topp-, bunn- og vendepunkter og tangenter",
    "Løse optimeringsproblemer, og kontrollere at svaret er mulig",
    "Regne med potenser og logaritmer, og løse eksponentiallikninger og logaritmelikninger",
    "Finne den omvendte funksjonen, vite når den finnes, og derivere den",
    "Lage eksponentielle og logistiske modeller av datasett, og vurdere hvor langt de holder",
    "Regne med vektorer i planet: lengde, vinkel, skalarprodukt og areal",
    "Beskrive linjer og bevegelse med parameterframstilling, og finne ut om to ting møtes",
    "Finne fart og akselerasjon fra en posisjonsvektor",
    "Gi moteksempler, finne feil i et bevis og bygge opp et enkelt bevis selv"
  ],
  ikke: [
    ["Integrasjon, areal under grafer og omdreiningslegemer", 13],
    ["Trigonometriske funksjoner og vinkler i radianer", 13],
    ["Følger, rekker og rekursive formler", 13],
    ["Vektorer, linjer og plan i rommet", 13],
    ["Kurver med krum parameterframstilling, som sirkler og kuler", 13],
    ["Induksjonsbevis", 13],
    ["Differensiallikninger", 13]
  ],
  kap: [
    { navn: "Grenseverdier", kurs: "R1 S1", om: "Hva nærmer funksjonen seg, og hva kan vi bruke svaret til?", ferd: {
      "m12-grenser-graf": "KM3110 KM3117 KM3141 KM3143", "m12-grenseverdi": "KM3110 KM3117 KM3141 KM3143", "m12-asymptoter": "KM3117 KM3143", "m12-grense-bruk": "KM3110 KM3117 KM3141 KM3143" } },
    { navn: "Kontinuitet", kurs: "R1 S1", om: "Funksjoner med hopp, hull og delt forskrift, og hvor vi møter dem.", ferd: {
      "m12-delt-forskrift": "KM3110 KM3118 KM3142", "m12-trapp": "KM3118 KM3142" } },
    { navn: "Den deriverte", kurs: "R1 S1", om: "Fra gjennomsnittlig til momentan vekstfart, og når den ikke finnes.", ferd: {
      "m12-vekstfart": "KM3110 KM3119 KM3141", "m12-definisjon-derivert": "KM3110 KM3119 KM3141", "m12-deriverbar": "KM3118 KM3119 KM3142" } },
    { navn: "Derivasjonsregler", kurs: "R1 S1", om: "Reglene som gjør at du slipper å regne grenseverdien hver gang.", ferd: {
      "m12-potensregelen": "KM3110 KM3111 KM3141", "m12-kjerneregelen": "KM3110 KM3111 KM3141", "m12-derivere-e-ln": "KM3110 KM3111 KM3141", "m12-produktregelen": "KM3110 KM3111 KM3141", "m12-brokregelen": "KM3110 KM3111 KM3141", "m12-velg-regel": "KM3110 KM3111 KM3141" } },
    { navn: "Potenser og logaritmer", kurs: "R1 S1", om: "Reglene, likningene og hvorfor logaritmer er så nyttige.", ferd: {
      "m12-potensregler": "KM3098 KM3122 KM3134", "m12-logaritmeregler": "KM3098 KM3122 KM3134", "m12-eksponentiallikninger": "KM3098 KM3122", "m12-logaritmelikninger": "KM3098 KM3122", "m12-logaritmer-bruk": "KM3098 KM3134" } },
    { navn: "Funksjonsdrøfting", kurs: "R1 S1", om: "Bruk den deriverte til å forstå hele grafen og finne det beste valget.", ferd: {
      "m12-monotoni": "KM3111", "m12-krumning": "KM3111", "m12-graf-derivert": "KM3111 KM3119", "m12-tangent": "KM3111 KM3119", "m12-optimering": "KM3110 KM3111 KM3139 KM3141" } },
    { navn: "Modeller og datasett", kurs: "R1 S1", om: "Fra målinger til modell, og fra modell til svar du kan stå for.", ferd: {
      "m12-datasett": "KM3113 KM3132", "m12-regresjon": "KM3109 KM3113 KM3132", "m12-eksponentiell-vekst": "KM3109 KM3134", "m12-modell-derivasjon": "KM3114 KM3140" } },
    { navn: "Argumentasjon og bevis", kurs: "R1 S1", om: "Fra «det ser slik ut» til «det må være slik».", ferd: {
      "m12-bevis": "KM3135" } },
    { navn: "Logistisk vekst og numeriske metoder", om: "Vekst med en grense, og den deriverte når du bare har tall eller en datamaskin.", ferd: {
      "m12-logistisk": "KM3109 KM3114", "m12-numerisk-derivasjon": "KM3110 KM3119" } },
    { navn: "Omvendte funksjoner", om: "Bytt om på inn og ut, og se hva som skjer med grafen og den deriverte.", ferd: {
      "m12-omvendte": "KM3116", "m12-omvendt-derivert": "KM3116" } },
    { navn: "Vektorer i planet", om: "Størrelser med både lengde og retning.", ferd: {
      "m12-vektorer": "KM3112", "m12-skalarprodukt": "KM3112", "m12-vektorgeometri": "KM3112" } },
    { navn: "Parameterframstilling og bevegelse", om: "Linjer og baner beskrevet med tiden som variabel.", ferd: {
      "m12-parameterframstilling": "KM3112 KM3115", "m12-linjer-mote": "KM3115", "m12-fart-akselerasjon": "KM3110 KM3112 KM3115" } }
  ]
});
