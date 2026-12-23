/* Planen for samfunnsfag, VG1, kurset Geografi. Formatet står i js/plan.js. Ferdighetene ligger i fag/samfunn-11-geo.js og fag/samfunn-11-geob.js. */
plan("samfunn", 11, {
  kurs: "Geografi", navn: "Geografi", sett: ["samfunn-geo"],
  kort: "Hvordan landskapet er blitt til, hvorfor været og klimaet er som det er, og hvordan folk lever, flytter og bruker naturen.",
  laere: [
    "Lese kart, målestokk og høydekurver, og oppdage hva et kart kan skjule",
    "Bruke kartlag i et digitalt kart til å svare på et spørsmål om et sted",
    "Forklare hvorfor jordskjelv, vulkaner og fjellkjeder finnes der de gjør",
    "Kjenne igjen spor etter elver, isbreer og forvitring i norske landskap",
    "Forklare hvordan trykk, vind og havstrømmer lager vær og klimasoner",
    "Lese klimadiagrammer, befolkningspyramider og statistikk, og vurdere kildene",
    "Gjøre greie for klimaendringer og hvordan samfunn kan tilpasse seg",
    "Forklare hvorfor samme naturhendelse kan ramme to steder helt ulikt",
    "Bruke fødselstall, dødstall og flytting til å forklare hvordan folketall endrer seg",
    "Sammenligne levekår i ulike land uten å tro at alle i et land har det likt",
    "Finne partene i en konflikt om energi eller areal, i Norge, Sápmi og nordområdene",
    "Følge en vare fra råvare til avfall, og vurdere om den er bærekraftig",
    "Planlegge et feltarbeid, måle, og si hvor sikkert resultatet er",
    "Drøfte en sak med argumenter fra flere sider og en begrunnet konklusjon"
  ],
  ikke: [
    ["Hvordan industri, kolonier og verdenshandel ble til, som er en del av historiefaget", 12],
    ["Kald krig, avkolonisering og globalisering etter 1945, også i historie", 13],
    ["Mer om berggrunn, jordskjelv, vær og hav, hvis du velger programfaget geofag", 12],
    ["Mer om byer, næringsliv og regioner, hvis du velger programfaget samfunnsgeografi", 12]
  ],
  kap: [
    { navn: "Kart og digitale verktøy", om: "Hva kart viser, hva de skjuler, og hvordan kartlag kan svare på spørsmål.", ferd: {
      "sf11g-kart": "KM487", "sf11g-gis": "KM487 KM486 KM481" } },
    { navn: "Indre krefter", om: "Plater som beveger seg, jordskjelv, vulkaner og bergartene under oss.", ferd: {
      "sf11g-plater": "KM480", "sf11g-vulkan": "KM480 KM483", "sf11g-berggrunn": "KM480 KM485" } },
    { navn: "Ytre krefter og landskap", om: "Elver, is, frost og vind former landet, og folk bruker det på ulike måter.", ferd: {
      "sf11g-elver": "KM480", "sf11g-is": "KM480", "sf11g-landskap": "KM480 KM481" } },
    { navn: "Vær, klima og katastrofer", om: "Fra trykk og vind til klimasoner, klimaendringer og beredskap.", ferd: {
      "sf11g-vaer": "KM482 KM487", "sf11g-klimasoner": "KM482 KM487", "sf11g-havstrom": "KM482", "sf11g-klimaendring": "KM482 KM485", "sf11g-katastrofe": "KM483 KM482" } },
    { navn: "Befolkning og levekår", om: "Hvor mange vi er, hvorfor folk flytter, og hvor ulikt vi har det.", ferd: {
      "sf11g-befolkning": "KM484 KM487", "sf11g-migrasjon": "KM484", "sf11g-levekar": "KM484 KM487" } },
    { navn: "Ressurser og interesser", om: "Energi, areal og varer: Hvem får nytten, og hvem får ulempen?", ferd: {
      "sf11g-energi": "KM485 KM481", "sf11g-areal": "KM481", "sf11g-ressurs": "KM485" } },
    { navn: "Undersøk selv", om: "Planlegg feltarbeid, mål og spør, og drøft det du finner.", ferd: {
      "sf11g-feltarbeid": "KM486 KM487", "sf11g-drofte": "KM481 KM485 KM483" } }
  ]
});
