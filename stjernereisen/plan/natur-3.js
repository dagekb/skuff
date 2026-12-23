/* Planen for naturfag på 3. trinn. 3. trinn har ikke egne kompetansemål; målene er dem skolen jobber med fram til og med 4. trinn. */
plan("natur", 3, {
  sett: [], mot: "natur-4",
  kort: "Du tenker som en forsker, finner ut hvordan ting virker, og blir kjent med skogen, fjæra, dyrene og din egen kropp.",
  laere: [
    "Stille spørsmål, lage en hypotese og prøve den på en rettferdig måte.",
    "Lese og lage tabeller og søylediagrammer, og si hva tallene forteller.",
    "Forklare hvorfor vi bruker modeller, og hva som er annerledes i virkeligheten.",
    "Kjenne igjen de seks enkle maskinene, og finne ut når en dumphuske er i balanse.",
    "Vite hva som løser seg i vann, og skille stoffer fra hverandre igjen.",
    "Sammenligne fart, og regne ut hvor langt noen kommer.",
    "Lese av et termometer, også når det er kuldegrader.",
    "Vite hva energi er, og følge energien gjennom en kjede.",
    "Kjenne igjen planter og dyr i skogen og i fjæra, og vite hva de lever av.",
    "Høste bær, sopp og fisk på en trygg måte, uten å ta for mye.",
    "Fortelle hvordan vannet går i et kretsløp.",
    "Forklare hvordan dyr er tilpasset stedet de bor på.",
    "Vite hva dyr trenger for å ha det godt hos oss.",
    "Fortelle om dinosaurene, og hvorfor noen arter dør ut.",
    "Finne de viktigste knoklene og musklene, og vite hva de gjør.",
    "Forklare hvordan huden beskytter kroppen."
  ],
  ikke: [
    ["Forsøk du planlegger helt selv, med hypotese, målinger og rapport.", 4],
    ["Stoffer som reagerer og blir til noe helt nytt, som rust.", 4],
    ["Hvordan et barn blir til.", 4],
    ["Kjønn, kropp og grenser.", 4],
    ["Partikler, og hvorfor stoffer smelter og koker.", 5],
    ["Magneter og strøm i en krets.", 5],
    ["Planetene i solsystemet.", 5]
  ],
  uten: {},
  kap: [
    { navn: "Tenk som en forsker", om: "Spørsmål, målinger og modeller.", tegn: ["rom", "kropp"], ferd: { "nf3-hypotese": "KM13816", "nf3-tabell": "KM13817", "nf3-modell": "KM13818" } },
    { navn: "Maskiner og blandinger", om: "Vekt på dumphuska, og salt som blir borte i vann.", tegn: ["fysikk", "stoff"], ferd: { "nf3-maskiner": "KM13820", "nf3-blandinger": "KM13822" } },
    { navn: "Fart, temperatur og energi", om: "Ting vi kan måle, og energien bak.", tegn: ["fysikk"], ferd: { "nf3-fart": "KM13823", "nf3-temperatur": "KM13823", "nf3-energi": "KM13824" } },
    { navn: "Ute i naturen", om: "Skogen, fjæra, maten vi høster og vannet som reiser.", tegn: ["natur", "dyr", "jord"], ferd: { "nf3-skogen": "KM13819 KM13825", "nf3-fjaera": "KM13825", "nf3-hoste": "KM13827", "nf3-vannet": "KM13828" } },
    { navn: "Dyrene", om: "Tilpasset stedet, godt stell og arter som ble borte.", tegn: ["dyr", "natur", "jord"], ferd: { "nf3-tilpasning": "KM13825", "nf3-dyrevelferd": "KM13826", "nf3-dinosaurer": "KM13825" } },
    { navn: "Kroppen din", om: "Knokler, muskler og hud.", tegn: ["kropp", "dyr"], ferd: { "nf3-skjelett": "KM13831", "nf3-muskler": "KM13831", "nf3-huden": "KM13830" } }
  ]
});
