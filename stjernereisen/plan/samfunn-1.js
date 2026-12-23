/* Planen for samfunnsfag på 1. trinn. Målene «etter 2. trinn» deles med 2. trinn (plan/samfunn-2.js). */
plan("samfunn", 1, {
  sett: [],
  mot: "samfunn-2",
  kort: "Følelser og grenser, venner og familier, trygg skolevei og nett, kart, natur, fester og livet da besteforeldrene var små.",
  laere: [
    "Kjenne igjen følelser i ansiktet og i kroppen, og finne ut hva som hjelper.",
    "Vite at kroppen er min, si ja og nei, og høre når andre sier stopp.",
    "Være en god venn, si unnskyld og ta med den som er alene.",
    "Forstå at vi kan være uenige, og finne en løsning som er rettferdig.",
    "Vite at familier er ulike, og kjenne ord som mormor, farfar, tante og fetter.",
    "Kjenne noen rettigheter som alle barn har.",
    "Vite når vi ringer 110, 112 og 113, og hvem jeg kan snakke med når noe er vondt.",
    "Lese vanlige trafikkskilt og finne det tryggeste stedet å gå over veien.",
    "Være grei på nett, og spørre før jeg deler bilder.",
    "Lese et kart over et rom og en skolevei.",
    "Se hva som er natur, og hva mennesker har laget.",
    "Sortere søppel, reparere og bruke ting om igjen.",
    "Fortelle om høytider som feires i Norge, og hva som er likt i alle fester.",
    "Finne ut hvordan det var å være barn da besteforeldrene var små."
  ],
  ikke: [
    ["Himmelretningene: nord, sør, øst og vest.", 2],
    ["Kart over Norge og verden.", 2],
    ["Mer om samene og andre folk i Norge.", 2],
    ["Hvordan vi kan være med og bestemme på skolen.", 2],
    ["Hvordan det vi kjøper, påvirker folk i andre land.", 2],
    ["Fylkene i Norge.", 4]
  ],
  uten: {},
  kap: [
    { navn: "Meg og kroppen min", om: "Følelser, kropp og grenser. Du er bra som du er!", ferd: {
      "sf1-folelser": "KM14727",
      "sf1-kropp": "KM14727",
      "sf1-grenser": "KM14727" } },
    { navn: "Venner og familie", om: "Vi er ulike, og vi har det best sammen.", ferd: {
      "sf1-venner": "KM14722",
      "sf1-uenig": "KM14721 KM14722",
      "sf1-familier": "KM14728" } },
    { navn: "Trygg hver dag", om: "Rettigheter, hjelp, trafikk og nett.", ferd: {
      "sf1-rettigheter": "KM14724",
      "sf1-hjelp": "KM14724",
      "sf1-trafikk": "KM14718",
      "sf1-skjerm": "KM14726" } },
    { navn: "Stedet der jeg bor", om: "Les kart, og se på naturen og alt vi har bygd.", ferd: {
      "sf1-kart": "KM14718",
      "sf1-laget": "KM14719",
      "sf1-soppel": "KM14723" } },
    { navn: "Fest og gamle dager", om: "Hva feirer vi? Og hvordan var det å være barn før?", ferd: {
      "sf1-hoytid": "KM14728",
      "sf1-besteforeldre": "KM14720" } }
  ]
});
