/* Planen for naturfag i førskolen. Målsettet er tomt: førskolen har ikke egne kompetansemål. Målene er de samme som skolen jobber med etter 2. trinn. */
plan("natur", 0, {
  sett: [], mot: "natur-2",
  kort: "Undre deg over kroppen, dyrene, plantene, været og stjernene, og prøv hva som flyter og smelter.",
  laere: [
    "Bruke de fem sansene, og vite hvilken del av kroppen som ser, hører, lukter, smaker og kjenner.",
    "Navnet på delene av kroppen, og hva vi bruker dem til.",
    "Hva som gjør kroppen godt: mat, vann, søvn, lek og rene hender.",
    "Kjenne igjen mange dyr, se hva som er likt og ulikt, og vite hvem som er fugl, fisk og insekt.",
    "Hva dyrungene heter, og hvordan et egg blir til en kylling, en frosk eller en sommerfugl.",
    "Hvilke lyder dyrene og naturen lager.",
    "Delene på en plante, og hva et frø trenger for å vokse.",
    "Hvor dyrene bor, og hvorfor de trives akkurat der.",
    "Hva som skjer i naturen om vinteren, våren, sommeren og høsten.",
    "Kjenne igjen været, og velge klær som passer.",
    "Hvorfor det blir dag og natt, og hva vi kan se på himmelen.",
    "Sortere ting etter hvordan de ser ut og kjennes.",
    "Gjette og prøve hva som flyter, og hva en magnet trekker til seg.",
    "At is, vann og damp er det samme stoffet."
  ],
  ikke: [
    ["Skjelettet, musklene og organene inni kroppen.", 1],
    ["Å bruke sansene til å undersøke og skrive ned det du finner.", 1],
    ["Navnet på flere planter og dyr i Norge.", 2],
    ["Næringskjeder: hvem spiser hvem?", 3],
    ["Månens faser og planetene.", 2],
    ["Hvorfor ting flyter eller synker.", 4],
    ["Hvordan vannet går i kretsløp i naturen.", 4]
  ],
  uten: {},
  kap: [
    { navn: "Kroppen min", om: "Se, hør og kjenn, og ta godt vare på kroppen.", tegn: ["kropp"], ferd: { "nf0-sanser": "KM13813", "nf0-kropp": "KM13813", "nf0-sunt": "KM13814" } },
    { navn: "Dyrene", om: "Store og små, med pels, fjær og skjell.", tegn: ["dyr", "natur"], ferd: { "nf0-dyr": "KM13806", "nf0-dyrunger": "KM13806", "nf0-lyder": "KM13813" } },
    { navn: "Ute i naturen", om: "Fra et lite frø til en stor skog full av liv.", tegn: ["dyr", "natur"], ferd: { "nf0-planter": "KM13810", "nf0-hvabor": "KM13810" } },
    { navn: "Året og været", om: "Snø og sol, regnbuer og lauv som faller.", tegn: ["jord", "natur", "dyr"], ferd: { "nf0-arstider": "KM13811", "nf0-vaer": "KM13812" } },
    { navn: "Sol, måne og stjerner", om: "Se opp! Hva er det som lyser?", tegn: ["rom"], ferd: { "nf0-dagnatt": "KM13812" } },
    { navn: "Prøv og se", om: "Gjett først, og prøv etterpå, slik forskere gjør.", tegn: ["stoff"], ferd: { "nf0-sorter": "KM13809", "nf0-flyter": "KM13806 KM13809", "nf0-magnet": "KM13809", "nf0-varmtkaldt": "KM13809" } }
  ]
});
