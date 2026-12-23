/* Planen for samfunnsfag i førskolen. Målsettet er tomt: førskolen har ikke egne kompetansemål. Målene er de samme som skolen jobber med etter 2. trinn. */
plan("samfunn", 0, {
  sett: [], mot: "samfunn-2",
  kort: "Bli kjent med følelser, familier, folk som hjelper oss, naturen og landet vi bor i.",
  laere: [
    "Kjenne igjen følelser hos deg selv og andre, og vite hva som kan hjelpe.",
    "Være en god venn: dele, trøste, bytte på og si unnskyld.",
    "Vite at familier er ulike, og hvem som er hvem i en familie.",
    "Se hvordan vi vokser fra baby til gammel, og hvordan det var før i tida.",
    "Vite hva folk gjør på jobb, og hvorfor vi trenger hverandre.",
    "Si fra til en trygg voksen når noe er galt.",
    "Være trygg i trafikken med refleks, hjelm, belte og gangfelt.",
    "Følge en sti og finne fram på et enkelt kart.",
    "Kjenne igjen fjell, hav, skog, by og bondegård, og vite hvem som bor der.",
    "Kjenne årstidene og noen av dagene vi feirer.",
    "Sortere søppel og bruke ting om igjen.",
    "Kjenne igjen Norges flagg, samenes flagg og Norge på kartet."
  ],
  ikke: [
    ["Nødnumrene, og hvordan vi ringer til brannvesen, politi og ambulanse.", 1],
    ["Mer om kroppen din, grenser og å si stopp.", 1],
    ["Hva naturen har lagd selv, og hva folk har lagd.", 1],
    ["Himmelretningene, verdensdelene og havene.", 2],
    ["Rettighetene alle barn har.", 1],
    ["Hvordan vi bestemmer ting sammen.", 2],
    ["Landsdelene i Norge og landene i Norden.", 3]
  ],
  uten: {},
  kap: [
    { navn: "Meg og vennene mine", om: "Hvordan har du det? Og hvordan har de andre det?", ferd: { "sf0-folelser": "KM14727", "sf0-venner": "KM14722 KM14721" } },
    { navn: "Familien og livet", om: "Hvem du hører sammen med, og hvordan vi vokser.", ferd: { "sf0-familie": "KM14728", "sf0-vokse": "KM14720" } },
    { navn: "Folk som hjelper oss", om: "Noen baker, noen kjører buss, og noen passer på deg.", ferd: { "sf0-yrker": "", "sf0-hjelp": "KM14724 KM14727" } },
    { navn: "Ut på tur", om: "Trygt over veien og riktig vei på kartet.", ferd: { "sf0-trafikk": "", "sf0-hvor": "KM14718" } },
    { navn: "Naturen og året", om: "Fjell og hav, vinter og sommer, og hvordan vi tar vare på alt sammen.", ferd: { "sf0-natur": "KM14719", "sf0-aar": "KM14728", "sf0-soppel": "KM14723" } },
    { navn: "Landet vårt", om: "Flagget, kartet og ting vi kjenner fra Norge.", ferd: { "sf0-norge": "KM14718 KM14728" } }
  ]
});
