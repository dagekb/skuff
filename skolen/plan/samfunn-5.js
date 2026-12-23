/* Planen for samfunnsfag på 5. trinn. Målene er dem elevene skal nå etter 7. trinn, og resten av dem kommer på 6. og 7. trinn. */
plan("samfunn", 5, {
  sett: [], mot: "samfunn-7",
  kort: "Du reiser gjennom Europa, møter de første bøndene, byene og rikene, og finner ut hvordan mennesker kan leve godt sammen.",
  laere: [
    "Finne landene i Europa på kartet, og kjenne hovedsteder og flagg",
    "Bruke breddegrader, lengdegrader og målestokk",
    "Forklare hvordan fjell, elver, hav og klima virker inn på livet til folk i Europa",
    "Regne med år før og etter Kristus, og lese en tidslinje",
    "Se forskjell på førstehåndskilder og andrehåndskilder, og sammenligne to kilder om det samme",
    "Forklare hvorfor alt forandret seg da mennesker begynte å dyrke jorda",
    "Fortelle om byene, skriften og lovene i Mesopotamia og Egypt",
    "Fortelle hvordan demokratiet i Aten virket, hvem som var utestengt, og sammenligne med Norge i dag",
    "Lese romertall, og finne spor etter Romerriket i språk og byer",
    "Forklare hva som er forskjellen på en lov, en regel og en norm, og hva som skjer når de blir brutt",
    "Finne årsaken til en konflikt, og foreslå en løsning begge kan leve med",
    "Forklare hva mangfold og likeverd betyr, og hvordan alle kan høre til og være seg selv",
    "Vite når du må spørre før du deler noe, og gjennomskue lureri på nettet",
    "Kjenne igjen reklame og triksene i den, og planlegge hvordan du bruker pengene dine",
    "Vite hva som skjer i puberteten, at du bestemmer over kroppen din, og hvem som kan hjelpe",
    "Skrive hva du mener med gode grunner, og vise at du forstår dem som er uenige"
  ],
  ikke: [
    ["Land og hovedsteder i Afrika, Asia og Amerika", 6],
    ["Middelalderen i Europa og de store oppdagelsesreisene", 6],
    ["1814, Grunnloven og hvordan flere fikk stemmerett", 6],
    ["Lage din egen spørreundersøkelse og vise resultatet i et diagram", 6],
    ["Industri, utvandring og andre verdenskrig", 7],
    ["Historien og rettighetene til samene og de nasjonale minoritetene", 7],
    ["Hvordan algoritmer velger hva du ser på nettet", 7]
  ],
  uten: {},
  kap: [
    { navn: "Oppdag Europa", om: "Land, byer, flagg og natur, og hvordan du finner fram på kartet.", ferd: { "sf5-europa": "KM14688", "sf5-hovedsteder": "KM14688", "sf5-gradnett": "KM14688", "sf5-europanatur": "KM14688" } },
    { navn: "Detektiv i fortiden", om: "Årstall som teller bakover, og spor etter dem som levde før oss.", ferd: { "sf5-tid": "", "sf5-kilder": "KM14686" } },
    { navn: "De første bøndene og byene", om: "Fra jakt til åker, og videre til byer med skrift, lover og pyramider.", ferd: { "sf5-jordbruk": "KM14685", "sf5-elver": "KM14685 KM14697" } },
    { navn: "Hellas og Roma", om: "De første som stemte over lovene, og et rike rundt et helt hav.", ferd: { "sf5-hellas": "KM14695 KM14697", "sf5-roma": "KM14697" } },
    { navn: "Sammen med andre", om: "Lover, konflikter, mangfold og vennskap, også på skjermen.", ferd: { "sf5-regler": "KM14696", "sf5-konflikt": "KM14682", "sf5-mangfold": "KM14683", "sf5-nett": "KM14693", "sf5-drofte": "KM14682 KM14693 KM14696" } },
    { navn: "Deg selv og valgene dine", om: "Reklame og penger, kroppen som forandrer seg, og grensene dine.", ferd: { "sf5-reklame": "KM14691", "sf5-pubertet": "KM14694" } }
  ]
});
