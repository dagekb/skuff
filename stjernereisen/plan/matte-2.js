/* Matte, 2. trinn. Målene er de som gjelder etter 2. trinn (MAT01-05). De er delt mellom 1. og 2. trinn. */
plan("matte", 2, {
  sett: ["matte-2"],
  kort: "I andre klasse regner du med tosifrede tall og finner lure måter å gjøre det på. Du begynner å gange og dele, bruker linjal, vekt, klokke og kalender, og lager programmer og oppskrifter som andre kan følge.",
  laere: [
    "Jeg vet at 47 er 4 tiere og 7 enere, og jeg kan veksle en tier i ti enere.",
    "Jeg kan vise det samme tallet med siffer, ord, penger og tegning.",
    "Jeg kan telle med hopp på 2, 5 og 10 fra hvilket som helst tall og forklare mønsteret.",
    "Jeg kan plassere tall på tallinja og regne ved å hoppe på den.",
    "Jeg kan regne pluss og minus med tall opp til 100.",
    "Jeg vet at = betyr like mye på begge sider, også når det står 5 + 3 = 6 + 2.",
    "Jeg kan bytte plass på tallene i pluss og velge hvilke tall jeg legger sammen først.",
    "Jeg kan lage en regnefortelling, og jeg kan finne regnestykket i en fortelling.",
    "Jeg kan si om et tall er et partall eller et oddetall, og hvorfor.",
    "Jeg kan dele ting i like grupper og finne halvparten og fjerdeparten.",
    "Jeg kan sortere tall og former etter egenskaper, og forklare regelen min.",
    "Jeg kan måle i centimeter og meter, og veie i gram og kilogram.",
    "Jeg kan lese kvart over, halv og kvart på, både med visere og på en digital klokke.",
    "Jeg kan finne en dato i kalenderen og regne ut hvor lenge det er til noe.",
    "Jeg kan følge og lage et program eller en oppskrift, og finne feilen når det ikke virker."
  ],
  ikke: [
    ["Tallene fra 100 til 1000", 3],
    ["Sette tallene under hverandre når du regner pluss og minus", 3],
    ["Hele den lille gangetabellen", 3],
    ["Klokka på minuttet, som 7 minutter over 4", 3],
    ["Omkrets og areal", 3],
    ["Regne med desimaltall", 5],
    ["Regne med negative tall", 7]
  ],
  kap: [
    { navn: "Tiere, enere og tallinja", om: "Bygg tallene til 100, og finn ut hvor de bor på tallinja.", ferd: { "m2-tiere-enere": "KM13232", "m2-tall-mater": "KM13241 KM13232", "m2-veksle": "KM13232 KM13241", "m2-tallinje": "KM13233" } },
    { navn: "Mønster i tallene", om: "Tell med hopp, og let etter mønster i partall, oddetall og hundrekartet.", ferd: { "m2-hopp": "KM13230 KM13233", "m2-hundrekart": "KM13230 KM13229", "m2-partall": "KM13231", "m2-sortere-tall": "KM13228 KM13231" } },
    { navn: "Pluss og minus til 100", om: "Regn med tosifrede tall, og hopp på tallinja.", ferd: { "m2-pluss": "KM13234 KM13232", "m2-minus": "KM13234 KM13232", "m2-hopp-regne": "KM13233 KM13234" } },
    { navn: "Lure måter å regne på", om: "Bytt plass, velg rekkefølge, og hold vekta rett.", ferd: { "m2-likhet": "KM13242", "m2-ukjent": "KM13242 KM13234", "m2-bytte": "KM13235", "m2-tre-tall": "KM13235" } },
    { navn: "Regnefortellinger", om: "Finn regnestykket i fortellingen, og lag dine egne.", ferd: { "m2-tekst": "KM13234", "m2-lag-oppgave": "KM13234 KM13241", "m2-penger": "KM13234 KM13241" } },
    { navn: "Like grupper og deling", om: "Den første gangingen, rettferdig deling og halvparten.", ferd: { "m2-grupper": "KM13241 KM13229", "m2-dele": "KM13234 KM13228", "m2-halv-fjerdedel": "KM13241 KM13229" } },
    { navn: "Mønster og former", om: "Finn biten som gjentar seg, tegn former, og sorter dem på flere måter.", ferd: { "m2-monster": "KM13236", "m2-figurer": "KM13237 KM13228", "m2-tegne-figur": "KM13237", "m2-symmetri": "KM13237", "m2-diagram": "KM13228 KM13241" } },
    { navn: "Måling", om: "Mål med skritt, linjal og vekt.", ferd: { "m2-enheter": "KM13240", "m2-cm-m": "KM13240", "m2-vekt": "KM13240" } },
    { navn: "Klokka og kalenderen", om: "Les klokker med visere og tall, og finn dager og datoer.", ferd: { "m2-klokka": "KM13238", "m2-digital": "KM13238", "m2-kalender": "KM13238", "m2-kalenderark": "KM13238" } },
    { navn: "Instruksjoner og regler", om: "Programmer en robot, følg oppskrifter, og finn regelen.", ferd: { "m2-robot": "KM13239", "m2-oppskrift": "KM13239 KM13229" } }
  ]
});
