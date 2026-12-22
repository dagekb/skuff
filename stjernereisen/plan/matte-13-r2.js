/* Planen for matte, VG3, kurset R2 (realfagsmatematikk). Formatet står i js/plan.js. Ferdighetene ligger i fag/matte-13.js, matte-13b.js, matte-13c.js og matte-13d.js.
   Stoffet som R2 har felles med S2 (rekker, integralet, numeriske metoder og modeller), står her med kurs "R2 S2". Resten av S2 står i plan/matte-13-s2.js. */
plan("matte", 13, {
  kurs: "R2", navn: "R2", sett: ["matte-R2"],
  kort: "Matematikk for realfag: rekker, bevis, integraler, svingninger og vektorer i rommet. Du lærer å regne på areal, volum og bevegelse, og å begrunne at det du gjør, er riktig.",
  laere: [
    "Finne formler for aritmetiske og geometriske rekker, og avgjøre når en uendelig rekke har en sum",
    "Beskrive en følge rekursivt, og la et program regne ut leddene",
    "Forstå bevis, lage dine egne og bruke induksjon",
    "Forklare hva et integral er, og hvorfor antiderivasjon gir areal",
    "Integrere med substitusjon, delvis integrasjon og delbrøkoppspalting",
    "Regne ut areal, volum av omdreiningslegemer og lengden av en kurve",
    "Skrive programmer som finner integraler og nullpunkter, og vurdere hvor nøyaktige de er",
    "Bruke radianer og trigonometriske identiteter, og løse trigonometriske likninger",
    "Lage modeller av det som svinger, som tidevann, dagslengde og lyd",
    "Regne med vektorer, linjer, plan og kuler i rommet",
    "Beskrive en bevegelse med en parameterframstilling, og finne fart og akselerasjon",
    "Lage modeller av virkelige datasett, og bruke derivasjon og integrasjon til å tolke dem"
  ],
  ikke: [],
  uten: {},
  kap: [
    { navn: "Følger og rekker", om: "Mønstre som fortsetter: Finn formelen, summen og grensen.", kurs: "R2 S2", ferd: {
      "m13-aritmetiske": "KM3106 KM3131", "m13-geometriske": "KM3106 KM3131", "m13-summetegn": "KM3106 KM3131", "m13-uendelige": "KM3106 KM3131", "m13-rekker-praksis": "KM3106 KM3131", "m13-rekursjon": "KM3105 KM3130" } },
    { navn: "Bevis", om: "Vis at noe alltid er sant, også for tall du aldri har prøvd.", ferd: {
      "m13-bevis": "KM3099", "m13-induksjon": "KM3099 KM3106", "m13-bevis-selv": "KM3099" } },
    { navn: "Integralet", om: "Fra en sum av smale rektangler til en regel som gir svaret med en gang.", kurs: "R2 S2", ferd: {
      "m13-rektangelsum": "KM3102 KM3101 KM3126", "m13-antiderivasjon": "KM3100 KM3125", "m13-bestemt-integral": "KM3100 KM3125 KM3126", "m13-fundamental": "KM3100 KM3102 KM3125", "m13-areal": "KM3120 KM3126 KM3129", "m13-samlet": "KM3102 KM3120 KM3126 KM3129" } },
    { navn: "Integrasjonsmetoder", om: "Tre knep som gjør vanskelige integraler lette.", ferd: {
      "m13-substitusjon": "KM3120", "m13-delvis": "KM3120", "m13-delbrok": "KM3120" } },
    { navn: "Volum og buelengde", om: "Drei en graf rundt en akse, og regn ut hvor mye formen rommer.", ferd: {
      "m13-volum": "KM3120", "m13-buelengde": "KM3120 KM3101" } },
    { navn: "Numeriske metoder og kode", om: "Når vanlig regning ikke strekker til, gjør datamaskinen jobben.", kurs: "R2 S2", ferd: {
      "m13-numerisk-integral": "KM3101 KM3102 KM3126", "m13-halvering": "", "m13-newton": "KM3105 KM3130" } },
    { navn: "Trigonometriske funksjoner", om: "Radianer, identiteter, likninger og alt som svinger.", ferd: {
      "m13-radianer": "KM3104", "m13-trigidentiteter": "KM3104 KM3099", "m13-triglikninger": "KM3104", "m13-derivere-trig": "KM3104 KM3120", "m13-harmonisk": "KM3104", "m13-trigmodell": "KM3104 KM3121 KM3103" } },
    { navn: "Vektorer i rommet", om: "Punkter, linjer, plan og kuler i tre dimensjoner.", ferd: {
      "m13-romvektorer": "KM3108", "m13-vektorprodukt": "KM3108", "m13-linjer": "KM3108 KM3107", "m13-plan": "KM3108", "m13-avstander": "KM3108", "m13-kuler": "KM3108" } },
    { navn: "Kurver og bevegelse", om: "Hvor er du, hvor fort går det, og hvordan endrer farten seg?", ferd: {
      "m13-kurver": "KM3107", "m13-fart": "KM3107" } },
    { navn: "Modeller og datasett", om: "Finn en funksjon som passer til tallene, og bruk den med omtanke.", kurs: "R2 S2", ferd: {
      "m13-modeller": "KM3121 KM3127", "m13-eksponentiell": "KM3121 KM3127", "m13-logistisk": "KM3121 KM3127", "m13-datasett": "KM3121 KM3103 KM3127", "m13-analyse": "KM3103 KM3120 KM3129" } }
  ]
});
