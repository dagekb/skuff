/* Planen for matte på 6. trinn: rekkefølge, kapitler og hvilke kompetansemål hver ferdighet øver på (KV1025, etter 6. trinn).
   Ferdighetene ligger i fag/matte-6.js (tall), fag/matte-6b.js (figurer, symmetri og flytting) og fag/matte-6c.js (areal, sirkel, volum og programmering). */
plan("matte", 6, {
  sett: ["matte-6"],
  kort: "Dette året handler om tall med komma og om figurer. Du lærer å regne sikkert med desimaltall, prosent og brøk, og å måle, tegne, flytte og programmere figurer.",
  laere: [
    "Forklare hva sifrene etter komma er verdt, og plassere desimaltall på tallinja",
    "Sammenligne tall med ulikt antall desimaler, og runde av",
    "Legge sammen, trekke fra, gange og dele med desimaltall, og velge en lur måte å gjøre det på",
    "Lage og løse oppgaver der brøk, desimaltall og prosent er blandet",
    "Kjenne igjen trekanter, firkanter, prismer, pyramider, sylindre, kjegler og kuler, og forklare hva som er likt og ulikt",
    "Brette ut en eske i hodet, og se hvilke tegninger som kan brettes sammen",
    "Finne symmetri i mønstre, og fortsette mønstrene",
    "Speile, dreie og forskyve figurer, både på ruteark og i et koordinatsystem",
    "Regne ut areal og omkrets av rektangler, trekanter, parallellogrammer og sammensatte figurer",
    "Dele opp figurer og gangestykker for å regne lettere, og forklare hvorfor det virker",
    "Måle radius, diameter og omkrets, og forklare hva pi er",
    "Regne ut volum, og velge og gjøre om måleenheter i oppgaver fra virkeligheten",
    "Tegne figurer og mønstre med kode: variabler, løkker, vilkår og funksjoner"
  ],
  ikke: [
    ["Regne pluss og minus med tall under null", 7],
    ["Regne med prosent på flere måter, og bytte raskt mellom brøk, desimaltall og prosent", 7],
    ["Regne ut hvor mange prosent noe har økt eller minket", 7],
    ["Finne arealet av en sirkel", 7],
    ["Regne med vinkler der linjer krysser hverandre, og bevise hvorfor vinkelsummen er 180°", 7],
    ["Trekke sammen uttrykk med bokstaver", 7],
    ["Løse likninger med brøk og parenteser", 8],
    ["Finne formlikhet, og bruke Pytagoras", 9],
    ["Volum og overflate av pyramide, kjegle og kule", 9]
  ],
  uten: {},
  kap: [
    { navn: "Tall med komma", om: "Tideler, hundredeler og tusendeler, og hvor tallene ligger på tallinja.", ferd: { "m6-des-plass": "KM13275", "m6-des-linje": "KM13275", "m6-des-sammenlign": "KM13275", "m6-avrunding": "KM13275 KM13276" } },
    { navn: "Regne med desimaltall", om: "Det samme som med hele tall, men du må passe på kommaet.", ferd: { "m6-des-pluss": "KM13276", "m6-des-ti": "KM13276 KM13275", "m6-desimal": "KM13276", "m6-des-dele": "KM13276" } },
    { navn: "Brøk og prosent", om: "Deler av noe, på mange måter. Priser, salg og oppskrifter.", ferd: { "m6-fellesnevner": "KM13277", "m6-brok-gange": "KM13277", "m6-brok-dele": "KM13277", "m6-prosent": "KM13277", "m6-rabatt": "KM13277", "m6-problem": "KM13277 KM13276" } },
    { navn: "Regneregler, likninger og tabeller", om: "Rekkefølgen, de ukjente tallene, farten og diagrammene.", ferd: { "m6-regnerekke": "", "m6-primtall": "", "m6-likning": "", "m6-fart": "KM13276", "m6-tabell": "" } },
    { navn: "Figurer i planet og i rommet", om: "Hva har figurene felles, og hva skiller dem?", ferd: { "m6-trekanter": "KM13278", "m6-firkanter": "KM13278", "m6-rom": "KM13278", "m6-utbrett": "KM13278" } },
    { navn: "Symmetri og flytting", om: "Speil, drei og forskyv, med og uten koordinatsystem.", ferd: { "m6-symmetri": "KM13283", "m6-koordinat": "KM13284", "m6-flytte": "KM13284 KM13283", "m6-figurflytt": "KM13284 KM13283" } },
    { navn: "Areal og omkrets", om: "Rundt figuren, og hvor mye plass den dekker.", ferd: { "m6-omkrets": "KM13281", "m6-oppdeling": "KM13285 KM13281", "m6-areal": "KM13281 KM13285" } },
    { navn: "Sirkelen", om: "Radius, diameter, omkrets og det merkelige tallet pi.", ferd: { "m6-sirkel": "KM13279 KM13278", "m6-pi": "KM13279 KM13281" } },
    { navn: "Volum og måleenheter", om: "Hvor mye får plass, og hvilken enhet passer?", ferd: { "m6-praktisk": "KM13280 KM13285", "m6-volum": "KM13280" } },
    { navn: "Programmering med figurer", om: "Styr en skilpadde med kode, og lag figurer og mønstre.", ferd: { "m6-skilpadde": "KM13282 KM13278", "m6-kode": "KM13282" } }
  ]
});
