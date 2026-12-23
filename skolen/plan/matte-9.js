/* Planen for matte, 9. trinn. Formatet står i js/plan.js. Ferdighetene ligger i fag/matte-9.js, fag/matte-9b.js og fag/matte-9c.js. */
plan("matte", 9, {
  sett: ["matte-9"],
  kort: "Dette året handler mye om figurer og data. Du lærer formlikhet, Pytagoras, volum og overflate, og du lærer å se når tall og diagrammer lurer deg. Du regner på sjanser og lar datamaskinen kaste terningen. Til slutt får du en forsmak på algebraen, funksjonene og økonomien på 10. trinn.",
  laere: [
    "Regne med sammensatte enheter som km/t, kr/kg, g/cm³ og liter per mil, og gjøre om mellom dem",
    "Beskrive trekanter, firkanter og andre figurer med egenskapene deres",
    "Forklare hva formlik og kongruent betyr, og finne ukjente sider med forholdstall og målestokk",
    "Bruke Pytagoras til å finne avstander du ikke kan måle direkte",
    "Avgjøre om tre lengder kan bli en trekant, og om den er rettvinklet",
    "Regne ut og forklare formlene for overflate og volum av prisme, sylinder, pyramide, kjegle og kule",
    "Forklare hva som skjer med areal og volum når lengdene endres, med tall og med bokstaver",
    "Finne gjennomsnitt, median, typetall, variasjonsbredde og kvartilbredde, og velge det som passer",
    "Lese boksplott og sammenlikne grupper",
    "Avsløre misvisende diagrammer og skjeve undersøkelser, og skille prosent fra prosentpoeng",
    "Vise hvordan de samme tallene kan brukes til å støtte ulike syn",
    "Regne ut sannsynlighet i spill og i statistikk, med valgtre og krysstabell",
    "Simulere tilfeldige forsøk i Python og rette programmer som svarer feil",
    "Få en forsmak på 10. trinn: kvadratsetninger, likningssett, rette linjer, vekstfaktor, sparing og lån"
  ],
  ikke: [
    ["Mer om kvadratsetninger, likningssett, modeller, sparing og lån, som du bare får en forsmak på i år", 10],
    ["Bevise med bokstaver at noe alltid stemmer", 10],
    ["Andregradsfunksjoner, brøkfunksjoner og eksponentialfunksjoner", 10],
    ["Budsjett i regneark og skatt av lønn", 10],
    ["Sinus, cosinus og tangens i trekanter", 11],
    ["Standardavvik som mål på spredning", 12]
  ],
  kap: [
    { navn: "Sammensatte måleenheter", om: "Fart, tetthet, literpris og andre mål som er satt sammen av to.", ferd: {
      "m9-enheter": "KM13316", "m9-omgjoring": "KM13316", "m9-pris": "KM13316" } },
    { navn: "Figurer, formlikhet og målestokk", om: "Hva som kjennetegner figurene, og når to figurer har samme form.", ferd: {
      "m9-figurer": "KM13308", "m9-kongruens": "KM13308", "m9-formlikhet": "KM13308 KM13317", "m9-malestokk": "KM13317 KM13308" } },
    { navn: "Trekanter og Pytagoras", om: "Sammenhengen mellom sidene, og hva du kan bruke den til.", ferd: {
      "m9-trekant-sider": "KM13307", "m9-pytagoras": "KM13317 KM13307", "m9-pytagoras-praksis": "KM13317", "m9-spesielle": "KM13307 KM13317" } },
    { navn: "Overflate og volum", om: "Formlene for romfigurer, og hvorfor de er slik.", ferd: {
      "m9-prisme": "KM13310", "m9-volum": "KM13310", "m9-overflate": "KM13310", "m9-overflate-spiss": "KM13310" } },
    { navn: "Hva skjer hvis vi endrer?", om: "Dobbelt så lang side, men hvor mye større areal og volum?", ferd: {
      "m9-endre-areal": "KM13309 KM13308", "m9-endre-volum": "KM13309 KM13310", "m9-fast-omkrets": "KM13309" } },
    { navn: "Beskriv data", om: "Hva er vanlig, og hvor stor er spredningen?", ferd: {
      "m9-sentralmaal": "KM13313", "m9-spredning": "KM13313", "m9-boksplott": "KM13313 KM13312" } },
    { navn: "Statistikk i mediene", om: "Se hva tallene sier, hva de skjuler, og hvem som har valgt dem.", ferd: {
      "m9-utvalg": "KM13312", "m9-misvisende": "KM13312 KM13314", "m9-synspunkt": "KM13314 KM13312" } },
    { navn: "Sannsynlighet", om: "Regn ut sjanser i spill og i virkeligheten.", ferd: {
      "m9-sannsyn": "KM13315", "m9-kombinatorikk": "KM13315", "m9-valgtre": "KM13315", "m9-krysstabell": "KM13315", "m9-store-tall": "KM13315 KM13311" } },
    { navn: "Simulering", om: "Bruk Python til å gjøre et forsøk tusenvis av ganger.", ferd: {
      "m9-simulering": "KM13311", "m9-simulering-feil": "KM13311 KM13315" } },
    { navn: "Algebra på vei mot 10. trinn", om: "En forsmak på 10. trinn: parenteser, kvadratsetninger, faktorisering og likningssett. Ulikhetene er repetisjon fra 8. trinn.", ferd: {
      "m9-parenteser": "", "m9-kvadratsetninger": "", "m9-faktorisering": "", "m9-likningssett": "", "m9-ulikheter": "" } },
    { navn: "Funksjoner på vei mot 10. trinn", om: "En forsmak på 10. trinn: stigningstall og enkle modeller med de rette linjene du kjenner fra 8. trinn.", ferd: {
      "m9-proporsjonal": "", "m9-stigningstall": "", "m9-modeller": "" } },
    { navn: "Penger på vei mot 10. trinn", om: "En forsmak på 10. trinn: vekstfaktor, renter, sparing og lån.", ferd: { "m9-vekstfaktor": "", "m9-laan": "" } }
  ]
});
