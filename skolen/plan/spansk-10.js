/* Planen for spansk, 10. trinn. Formatet står i js/plan.js. Målene er kompetansemålene for fremmedspråk nivå I, som gjelder etter 10. trinn. */
plan("spansk", 10, {
  sett: ["spansk-10"],
  kort: "Du lærer å fortelle om det som har skjedd, si hva du mener, skrive og lese lengre tekster, og kjenne historien og kulturen i den spansktalende verden. Til slutt er du klar for muntlig eksamen.",
  laere: [
    "Fortelle om noe som skjedde, med {es:indefinido}: {es:fui, comí, tuve}",
    "Beskrive hvordan ting var før, med {es:imperfecto}: {es:era, tenía, vivíamos}",
    "Si hva du har gjort, med {es:perfecto}: {es:he visto, hemos comido}",
    "Velge riktig fortid når du forteller en historie",
    "Bruke {es:lo, la, le} og de andre små ordene i stedet for å gjenta deg",
    "Si hva du mener, være enig eller uenig og begrunne det",
    "Gi råd og beskjeder, og velge mellom {es:por} og {es:para}",
    "Binde setningene sammen og sette aksentene riktig",
    "Snakke om reiser, vennskap, medier, miljø, jobb og drømmer",
    "Forstå tydelig tale og delta i samtaler, også når du mangler et ord",
    "Lese fortellinger, artikler, skilt, menyer og rutetabeller",
    "Skrive fortellinger, meninger, meldinger og høflige e-poster",
    "Bruke ordbok, oversetter og andre språk du kan, med kritisk blikk",
    "Fortelle om al-Andalus, aztekerne, inkaene, kolonitida og frigjøringen",
    "Presentere kunst, litteratur, film og musikk, og sammenligne hverdagen i ulike land med din egen"
  ],
  ikke: [
    ["Bruke konjunktiv ({es:subjuntivo}) fritt, som i {es:quiero que vengas}", 11],
    ["Fortelle hva som ville ha skjedd, med {es:condicional} og {es:pluscuamperfecto}", 12],
    ["Drøfte samfunnsspørsmål i lengre tekster på spansk", 12],
    ["Lese hele romaner og analysere litteratur på spansk", 13]
  ],
  kap: [
    { navn: "Fortelle om det som har skjedd", om: "Tre fortider, når du bruker hver av dem, og ordene som viser når noe skjedde.", tegn: ["spansk", "esbilder"], ferd: {
      "es10-indefinido": "KM12614 KM12611", "es10-indefuregel": "KM12614 KM12611", "es10-imperfecto": "KM12614 KM12611", "es10-perfecto": "KM12614 KM12611", "es10-velgtid": "KM12614 KM12613", "es10-tidsuttrykk": "KM12614 KM12613" } },
    { navn: "Mer å si noe med", om: "Små ord, meninger, råd, bindeord og aksenter.", tegn: ["esbilder"], ferd: {
      "es10-objekt": "KM12614 KM12613", "es10-mening": "KM12611 KM12610", "es10-imperativo": "KM12614 KM12610", "es10-porpara": "KM12614 KM12613", "es10-bindeord": "KM12613 KM12614", "es10-aksent": "KM12614 KM12613", "es10-drommer": "KM12611 KM12614" } },
    { navn: "Temaer", om: "Ordene du trenger når samtalen handler om noe.", tegn: ["spansk", "esbilder"], ferd: {
      "es10-reise": "KM12610 KM12611", "es10-venner": "KM12610 KM12611", "es10-medier": "KM12611 KM12612", "es10-miljo": "KM12611 KM12612", "es10-jobb": "KM12610 KM12611" } },
    { navn: "Kunne bruke det", om: "Lytte, snakke, lese og skrive, og klare seg når ordene stopper.", tegn: ["spansk", "esbilder"], ferd: {
      "es10-lytt": "KM12609 KM12615", "es10-samtale": "KM12610 KM12609 KM12615", "es10-fortelle": "KM12611 KM12617", "es10-lese": "KM12612 KM12616", "es10-autentisk": "KM12612 KM12616", "es10-skrive": "KM12613 KM12617", "es10-melding": "KM12613 KM12612", "es10-eksamen": "KM12610 KM12611 KM12615", "es10-verktoy": "KM12615 KM12614" } },
    { navn: "Den spansktalende verden", om: "Historien, kunsten, språkene og hverdagen i Spania og Latin-Amerika.", tegn: ["esbilder", "kart"], ferd: {
      "es10-historie": "KM12616 KM12612", "es10-kunst": "KM12617 KM12611", "es10-kultur": "KM12617 KM12612", "es10-sprakene": "KM12616 KM12615", "es10-samfunn": "KM12616 KM12612" } }
  ]
});
