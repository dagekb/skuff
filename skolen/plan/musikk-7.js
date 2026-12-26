/* Læringsportalen Skolen: plan for musikk på 7. trinn. Læreplanen har mål etter 7. trinn, så her skal alle være dekket. */
plan("musikk", 7, {
  sett: ["musikk-7"],
  kort: "Partitur, akkordrekker og samspill, hiphop og elektronisk musikk, egne arrangementer, analyse, dans og musikk og identitet.",
  laere: [
    "Lese et enkelt partitur med flere stemmer, tegn og gjentakelser.",
    "Bruke akkordrekker, og høre når grunnakkorden kommer hjem.",
    "Flytte en melodi og en akkordrekke til en ny toneart.",
    "Øve inn musikk, alene og i gruppe, og spille og synge i flere stemmer.",
    "Plassere musikk på en tidslinje fra middelalderen til i dag, og høre hvordan fortiden lever i dagens musikk.",
    "Lage beat, rim og breakingtrinn, og fortelle hvordan hiphopen ble til.",
    "Vite hvordan elektronisk musikk er bygget opp, fra synth til drop.",
    "Arrangere en melodi, lage lyddesign og produsere i et musikkprogram.",
    "Beskrive og analysere musikk med fagbegreper, og skrive en god omtale.",
    "Lage en koreografi ut fra formen i musikken.",
    "Undersøke hvordan kjønn, kjønnsroller og seksualitet vises i musikk og dans, og lage noe som utfordrer stereotypier.",
    "Tenke over hva musikk betyr for identitet og fellesskap, også i Sápmi.",
    "Ta vare på hørselen."
  ],
  ikke: [
    ["Stemmeskiftet, sangteknikk og ulike måter å bruke stemmen på.", 8],
    ["Omvendinger av akkorder.", 8],
    ["Frekvens i hertz og overtoner.", 8],
    ["Opphavsrett og penger i musikkbransjen.", 8],
    ["Ungdomskulturene fra 1950 til 1980.", 8],
    ["Kvintsirkelen og funksjonene til akkordene.", 9],
    ["Bygge egne synthlyder.", 9],
    ["Mastring av ferdige låter.", 10],
    ["Kunstig intelligens i musikk.", 10]
  ],
  uten: {},
  kap: [
    { navn: "Les og spill sammen", om: "Partitur, akkordrekker, toneart, samspill og flerstemt sang.", tegn: ["musikk", "instrumenter", "musikkliv", "sanger"],
      ferd: { "mu7-partitur": "KM13723", "mu7-akkordrekker": "KM13723", "mu7-transponere": "KM13723", "mu7-samspill": "KM13723", "mu7-sang": "KM13721 KM13723" } },
    { navn: "Fra fortid til nåtid", om: "Tidslinja, arven i dagens musikk, hiphop og elektronisk musikk.", tegn: ["musikk", "instrumenter", "musikkliv", "sanger"],
      ferd: { "mu7-tidslinje": "KM13725", "mu7-arv": "KM13725", "mu7-hiphop": "KM13721 KM13725", "mu7-elektronisk": "KM13721 KM13728" } },
    { navn: "Skap egen musikk", om: "Arrangere, lage lyddesign og produsere.", tegn: ["instrumenter", "musikk", "musikkliv", "sanger"],
      ferd: { "mu7-arrangere": "KM13722 KM13723", "mu7-lyddesign": "KM13722 KM13728", "mu7-produsere": "KM13722 KM13728" } },
    { navn: "Lytt og fortell", om: "Analyser musikk med fagord, og skriv om det du hører.", tegn: ["musikk", "musikkliv", "sanger"],
      ferd: { "mu7-analyse": "KM13729", "mu7-omtale": "KM13726 KM13729" } },
    { navn: "Dans, roller og scene", om: "Koreografi, kjønnsroller i musikk og dans, og å snu på forventningene.", tegn: ["musikk", "instrumenter", "musikkliv", "sanger"],
      ferd: { "mu7-koreografi": "KM13721 KM13722", "mu7-roller": "KM13727", "mu7-utfordre": "KM13727" } },
    { navn: "Musikk og mennesker", om: "Identitet, samisk musikk og hørselen.", tegn: ["musikk", "instrumenter", "musikkliv", "sanger"],
      ferd: { "mu7-subkulturer": "KM13724", "mu7-sapmi": "KM13721 KM13724", "mu7-horsel": "KM13726" } }
  ]
});
