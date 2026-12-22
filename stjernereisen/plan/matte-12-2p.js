/* Planen for matte, VG2, kurset 2P (praktisk matematikk). Formatet står i js/plan.js. Ferdighetene ligger i fag/matte-12-2p.js og fag/matte-12-2pb.js.
   Fem av dem heter m11-… fordi de først ble laget for VG1. Etter læreplanen hører de til her, og id-ene er beholdt så ingen mister stjerner. */
plan("matte", 12, {
  kurs: "2P", navn: "2P", sett: ["matte-2P"],
  kort: "Praktisk matematikk for et voksenliv: modeller som vokser, lønn og skatt, lån og kredittkort, statistikk i mediene og mål på tegninger.",
  laere: [
    "Lage modeller med vekstfaktor, både framover og bakover i tid, og regne dem ut steg for steg i regneark",
    "Vurdere når en modell gjelder, og når den ikke lenger er til å stole på",
    "Regne ut timelønn, overtid, skatt og det du får utbetalt",
    "Bruke prisindeks og kroneverdi til å finne ut om lønna er blitt mer verdt",
    "Sammenligne lån, og se hva renter, gebyrer og nedbetalingstid gjør med prisen",
    "Forklare hva det koster å la kredittkortgjeld stå, og sette opp et budsjett",
    "Løse likninger, likningssett og ulikheter på flere måter, og forklare hvorfor måten virker",
    "Finne gjennomsnitt, median, kvartiler og standardavvik, og velge det målet som passer",
    "Regne med frekvenser og grupperte data, og lese histogram og boksplott",
    "Rydde i et datasett, analysere det og presentere det du finner",
    "Avsløre misvisende diagrammer, skjeve utvalg og overskrifter som sier for mye",
    "Bruke formlikhet og målestokk til å finne lengder, arealer og volum",
    "Lese en arbeidstegning, og regne ut hvor mye materiale som trengs",
    "Følge et enkelt program linje for linje, og finne feilen når det ikke virker",
    "Repetisjon fra ungdomsskolen: finne mønsteret i figurtall og lage en formel"
  ],
  ikke: [
    ["Rekker som gir terminbeløpet på et lån direkte", 13],
    ["Integraler og areal under en graf", 13],
    ["Normalfordeling og hypotesetesting", 13],
    ["Logistisk vekst, der veksten bremser mot en grense", 13]
  ],
  kap: [
    { navn: "Vekst og modeller", om: "Når noe endrer seg med prosent, og hvor langt du kan stole på modellen.", ferd: {
      "m12p-vekst": "KM447", "m12p-modell": "KM447", "m12p-steg": "KM447", "m12p-gyldighet": "KM447" } },
    { navn: "Lønn, priser og kroneverdi", om: "Fra bruttolønn til det du kan kjøpe for pengene.", ferd: {
      "m12p-lonn": "KM448", "m12p-skatt": "KM448 KM450", "m11-indeks": "KM448 KM447", "m12p-kroneverdi": "KM448" } },
    { navn: "Lån, sparing og kredittkort", om: "Hva det koster å låne, og hvilke valg som er lure.", ferd: {
      "m11-laan": "KM450", "m11-kreditt": "KM450 KM447", "m12p-laanevalg": "KM450" } },
    { navn: "Likninger og ulikheter", om: "Finn det ukjente med regning, graf eller prøving.", ferd: {
      "m12p-likninger": "KM449", "m12p-likningssett": "KM449", "m12p-ulikheter": "KM449" } },
    { navn: "Midten og spredningen", om: "Beskriv mange tall med noen få, og velg de riktige.", ferd: {
      "m12p-sentralmaal": "KM452", "m12p-spredning": "KM452", "m12p-gruppert": "KM452 KM451", "m12p-velgmaal": "KM452" } },
    { navn: "Data fra lokalsamfunn og medier", om: "Samle, rydde, analysere og gjennomskue tall.", ferd: {
      "m12p-kumulativ": "KM451", "m12p-utvalg": "KM451", "m12p-datasett": "KM451 KM452", "m12p-medier": "KM451 KM452" } },
    { navn: "Formlikhet og målestokk", om: "Tegninger, kart, modeller og det du ikke kan måle direkte.", ferd: {
      "m11-malestokk": "KM453", "m12p-formlikhet": "KM453", "m11-geometri": "KM453", "m12p-tegning": "KM453" } },
    { navn: "Mønstre og programmering", om: "La et program gjøre regningen. Figurtall er repetisjon fra ungdomsskolen, og god trening i å lage formler.", ferd: {
      "m12p-figurtall": "", "m12p-kode": "KM447" } }
  ]
});
