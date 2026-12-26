/* Mat og helse, 5. trinn: første av tre år på vei mot kompetansemålene etter 7. trinn (MHE01-02). Alle ti målene er med på et første nivå.
   Hvert kapittel lister ferdighetene og målene de øver på. Id-ene er faste: endres de, mister barnet stjernene. */
plan("mathelse", 5, {
  sett: [], mot: "mathelse-7",
  kort: "Du blir en trygg og nysgjerrig kokk: lærer teknikkene, leser oppskrifter, finner smakene, ser gjennom reklamen og henter mat fra gamle dager og hele verden.",
  laere: [
    "holde rått og spiseklart fra hverandre, så ingen blir syke av maten",
    "kutte med trygge grep, koke, steke og bruke ovnen sammen med en voksen",
    "forstå fagordene i en oppskrift og måle og regne om med dl, ss og gram",
    "kjenne igjen de fem grunnsmakene og beskrive hvordan mat kjennes i munnen",
    "fortelle hva karbohidrater, protein, fett og fiber gjør, og hvor de finnes",
    "bruke tallerkenmodellen, brødskalaen og Nøkkelhullet når du velger mat",
    "vite forskjellen på «best før» og «siste forbruksdag», og på reklame og fakta",
    "lage god mat av rester og se hva som kastes og hvorfor",
    "forklare hvorfor tørking og salting virker, med norske og samiske eksempler",
    "lage et måltid fra en annen kultur og gjøre plass til alle rundt bordet"
  ],
  ikke: [
    ["Bake med gjær og forstå hva gluten gjør i deigen", 6],
    ["Vitaminer og mineraler, og lese hele ingredienslisten", 6],
    ["Ta vare på mat med røyking, syrning og sylting", 6],
    ["Regne ut porsjoner med brøk og sammenligne priser per kilo", 6],
    ["Planlegge et helt måltid og velge metode selv", 7],
    ["Klima, dyrevelferd og pris når du velger middag", 7]
  ],
  uten: {},
  kap: [
    { navn: "Trygt og godt på kjøkkenet", om: "Hold rått og spiseklart fra hverandre, og lær å kutte, koke og steke.", tegn: ["mat", "kjokken"], ferd: { "mh5-kryssmitte": "KM13625", "mh5-kniv": "KM13625", "mh5-koke": "KM13625", "mh5-ovn": "KM13625" } },
    { navn: "Oppskriften", om: "Ordene kokken bruker, og hvor mye du skal ha av alt.", tegn: ["mat", "kjokken"], ferd: { "mh5-fagord": "KM13626", "mh5-maal": "KM13626" } },
    { navn: "Smak og munnfølelse", om: "Fem grunnsmaker, og alt det andre du kjenner når du tygger.", tegn: ["mat", "kjokken"], ferd: { "mh5-grunnsmaker": "KM13627", "mh5-tekstur": "KM13634" } },
    { navn: "Mat for kroppen", om: "Hva ulike slags mat gir kroppen, og hvordan de passer sammen på tallerkenen.", tegn: ["mat", "kjokken"], ferd: { "mh5-karbo": "KM13628", "mh5-proteinfett": "KM13628", "mh5-modeller": "KM13629" } },
    { navn: "Smarte valg", om: "Les datoer og merker, se gjennom reklamen, og bruk opp det du har.", tegn: ["mat", "kjokken", "matvei"], ferd: { "mh5-dato": "KM13629", "mh5-reklame": "KM13630", "mh5-rester": "KM13631" } },
    { navn: "Mat fra før og mat fra verden", om: "Tørrfisk, spekemat og reinkjøtt, og måltider fra mange kulturer.", tegn: ["mat", "kjokken", "matvei"], ferd: { "mh5-torking": "KM13632", "mh5-verden": "KM13633" } }
  ]
});
