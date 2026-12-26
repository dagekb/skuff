/* Mat og helse, 8. trinn: første året mot kompetansemålene etter 10. trinn (MHE01-02).
   Hvert kapittel lister ferdighetene og målene de øver på. Id-ene er faste: endres de, mister eleven fremgangen. */
plan("mathelse", 8, {
  sett: [],
  mot: "mathelse-10",
  kort: "Arbeid trygt og planlagt på kjøkkenet, forstå hvorfor maten blir som den blir, og se maten i et større bilde.",
  laere: [
    "lage en tidsplan for et måltid og fordele oppgaver mellom flere",
    "forklare hvordan bakterier smitter og vokser, og bruke temperaturene som gjør maten trygg",
    "velge, bruke og stelle kniver, maskiner og annet kjøkkenutstyr",
    "velge varmemetode ut fra råvaren og forklare hva varmen gjør med maten",
    "bake med gjær og bakepulver, og finne ut hva som gikk galt når bakverket ikke ble som det skulle",
    "smake til med salt, syre, sødme, fett og umami, og vurdere kvaliteten på råvarer",
    "gjøre greie for hva karbohydrater, protein, fett og fiber gjør i kroppen",
    "forklare hva kostrådene bygger på, og bruke dem i vanlige måltider",
    "vurdere påstander om mat: Hvem sier det, hvordan vet de det, og hva vil de?",
    "gjøre greie for jordbruk, fiske og oppdrett i Norge, med gode argumenter fra flere sider",
    "regne på klimaavtrykk og matsvinn og foreslå tiltak som virker",
    "sammenligne råvarer og metoder i norsk mat, samisk mat og mat fra flere land i Asia",
    "vise hvordan mat uttrykker identitet, tro og fellesskap, og planlegge så alle kan være med"
  ],
  ikke: [
    ["Kjemien bak bruning, emulsjoner og stivelse, og de store grunnsausene", 9],
    ["Lage en meny med flere retter, og utvikle egne oppskrifter", 9],
    ["Vitaminer og mineraler i dybden, og hvem som trenger ekstra", 9],
    ["Dietter, kosttilskudd og påvirkere", 9],
    ["Dyrevelferd, rettferdig handel og matsikkerhet i verden", 9],
    ["Mat fra Midtøsten, Afrika og Amerika", 9],
    ["Planlegge og lage mat til mange, med risikovurdering", 10],
    ["Vurdere forskning: Når henger to ting sammen, og når er den ene årsaken?", 10],
    ["Matberedskap, og å være vertskap for et større måltid", 10]
  ],
  uten: {},
  kap: [
    { navn: "Kjøkkenet som arbeidsplass", om: "Tidsplan, trygg mat, riktig utstyr og varmen som forandrer råvarene.", tegn: ["kjokken", "mat"], ferd: { "mh8-planlegge": "KM13635", "mh8-bakterier": "KM13635", "mh8-redskap": "KM13635", "mh8-varmemetoder": "KM13635", "mh8-deiger": "KM13635" } },
    { navn: "Smak og kvalitet", om: "Smak til som en kokk, og se forskjell på gode og dårlige råvarer.", tegn: ["kjokken", "mat", "matvei"], ferd: { "mh8-smakstil": "KM13636", "mh8-kvalitet": "KM13636" } },
    { navn: "Mat og helse", om: "Hva næringsstoffene gjør, hva kostrådene bygger på, og hvem du kan stole på.", tegn: ["kjokken", "mat", "matvei"], ferd: { "mh8-energigivende": "KM13637", "mh8-raad": "KM13637", "mh8-kilder": "KM13638" } },
    { navn: "Fra hav og jord", om: "Hva Norge kan dyrke, fange og ale opp, og hva folk er uenige om.", tegn: ["kjokken", "mat", "matvei"], ferd: { "mh8-landbruk": "KM13639", "mh8-havet": "KM13639" } },
    { navn: "Klima og svinn", om: "Avtrykket av det vi spiser, og maten som aldri blir spist.", tegn: ["kjokken", "mat", "matvei"], ferd: { "mh8-klima": "KM13640", "mh8-svinn": "KM13640" } },
    { navn: "Mat og kultur", om: "Norsk og samisk mat, råvarer og metoder fra Asia, og hva maten sier om oss.", tegn: ["kjokken", "mat", "matvei", "kart"], ferd: { "mh8-norsk": "KM13641", "mh8-samisk": "KM13641", "mh8-asia": "KM13641", "mh8-identitet": "KM13642" } }
  ]
});
