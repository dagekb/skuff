/* Planen for naturfag på 1. trinn. Målene «etter 2. trinn» deles med 2. trinn (plan/natur-2.js). */
plan("natur", 1, {
  sett: [],
  mot: "natur-2",
  kort: "Sansene og kroppen, dyr og spor, ting og stoffer, årstider, vær, sol og måne, og hvordan vi tar vare på naturen.",
  laere: [
    "Fortelle hvilke sanser vi har, og bruke dem når jeg undersøker noe.",
    "Vite hva kroppsdelene heter, og hva hjertet, lungene, hjernen og skjelettet gjør.",
    "Pusse tennene riktig, og vite hvorfor det kan bli hull.",
    "Forstå hvordan smitte sprer seg, og hvorfor vi vasker hendene.",
    "Stille spørsmål, gjette, prøve og vise andre hva jeg fant ut.",
    "Kjenne igjen vanlige dyr og planter, og vite hvor de bor.",
    "Finne ut hvem som har laget et spor.",
    "Fortelle om ting er harde, myke, tunge, glatte eller gjennomsiktige, og hva de er laget av.",
    "Sortere ting på flere måter.",
    "Kjenne igjen årstidene og se hva som endrer seg i naturen.",
    "Måle og tegne været.",
    "Vite hvorfor det blir dag og natt, og se at månen ser ulik ut.",
    "Få ideer til oppfinnelser, prøve dem og gjøre dem bedre.",
    "Sortere søppel og ta vare på naturen."
  ],
  ikke: [
    ["Navnene på de åtte samiske årstidene.", 2],
    ["Mer om bakterier, virus og vaksiner.", 2],
    ["Blande stoffer og se hva som skjer.", 2],
    ["Hvordan en larve blir til en sommerfugl.", 2],
    ["Hvordan planter vokser fra frø.", 2],
    ["Hvorfor året har årstider.", 5]
  ],
  uten: {},
  kap: [
    { navn: "Kroppen og sansene", om: "Bli kjent med din egen kropp.", tegn: ["dyr", "kropp"], ferd: {
      "nf1-sanser": "KM13813",
      "nf1-kroppen": "",
      "nf1-tenner": "",
      "nf1-sykdom": "KM13814" } },
    { navn: "Ute i naturen", om: "Lur på ting, og finn dyr, planter og spor.", tegn: ["dyr", "natur"], ferd: {
      "nf1-undre": "KM13806 KM13807",
      "nf1-naeromraadet": "KM13810",
      "nf1-spor": "KM13810" } },
    { navn: "Ting og stoffer", om: "Kjenn, prøv og sorter.", tegn: ["dyr", "natur", "stoff"], ferd: {
      "nf1-egenskaper": "KM13809",
      "nf1-sortere": "KM13809" } },
    { navn: "Året, været og himmelen", om: "Følg med på alt som forandrer seg.", tegn: ["dyr", "natur", "jord", "rom"], ferd: {
      "nf1-arstider": "KM13811",
      "nf1-vaer": "KM13807 KM13812",
      "nf1-solmaane": "KM13812" } },
    { navn: "Finne opp og ta vare på", om: "Få gode ideer, og vær snill mot naturen.", tegn: ["dyr", "natur", "stoff", "jord", "fysikk"], ferd: {
      "nf1-oppfinnelser": "KM13808",
      "nf1-miljo": "KM13815" } }
  ]
});
