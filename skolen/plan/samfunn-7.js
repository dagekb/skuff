/* Planen for samfunnsfag, 7. trinn. Formatet står i js/plan.js. */
plan("samfunn", 7, {
  sett: ["samfunn-7"],
  kort: "Du blir kjent med hele kloden, følger Norge fra husmannsplass og fabrikk til okkupasjon og fred, og finner ut hvem som bestemmer i dag. Og så lærer du å grave i kilder og undersøke ting selv.",
  laere: [
    "Finne land, hovedsteder og flagg i alle verdensdeler, og fortelle om Arktis og Antarktis",
    "Forklare hvorfor levekår er så ulike i verden, og lese tall om helse, skole og byer",
    "Forklare hvorfor klimaet endrer seg, og foreslå hva du, kommunen og landene kan gjøre",
    "Vurdere om noe er bra for både natur, mennesker og økonomi",
    "Fortelle hvordan maskinene forandret livet på 1800-tallet, og hvorfor så mange reiste til Amerika",
    "Fortelle om Norge under andre verdenskrig, og snakke om hvordan konflikter kan bli mindre",
    "Forklare hva FN gjør, og sammenligne hvordan menneskerettighetene blir fulgt",
    "Skille mellom demokrati og diktatur, og vite hva Stortinget, regjeringen og domstolene gjør",
    "Forklare hvorfor vi har lover, regler og normer, og hva som kan skje når noen bryter dem",
    "Fortelle om samenes og de nasjonale minoritetenes historie, og hvilke rettigheter de har i dag",
    "Kjenne igjen fordommer og diskriminering, og foreslå hva som kan gjøres",
    "Snakke om identitet, grenser og samtykke, og vite hvem som kan hjelpe",
    "Forstå hvordan algoritmer velger hva du ser, og bruke god dømmekraft på nett",
    "Sammenligne kilder som sier ulike ting, og lage en egen undersøkelse"
  ],
  ikke: [
    ["Opplysningstiden og de store revolusjonene i USA og Frankrike", 8],
    ["Hvilke digitale spor du legger igjen, og hva de kan brukes til", 8],
    ["Første verdenskrig og mellomkrigstiden", 9],
    ["Holocaust og andre folkemord mer grundig", 9],
    ["Den kalde krigen og verden etter 1945", 10],
    ["EU, NATO og hva de politiske partiene står for", 10],
    ["Skatt, lån og din egen økonomi som ung voksen", 10]
  ],
  kap: [
    { navn: "Hele kloden", om: "Land på kartet, og hvordan folk har det i ulike deler av verden.", ferd: { "sf7-verden": "KM14688", "sf7-levekar": "KM14688 KM14685" } },
    { navn: "Jorda vi deler", om: "Klima, bærekraft og hva vi kan få til sammen.", ferd: { "sf7-klima": "KM14692", "sf7-baerekraft": "KM14692" } },
    { navn: "Da Norge ble moderne", om: "Fabrikker, jernbane og den store reisen til Amerika.", ferd: { "sf7-industri": "KM14685", "sf7-utvandring": "KM14685" } },
    { navn: "Krig og fred", om: "Norge under andre verdenskrig, og landene som gikk sammen etterpå.", ferd: { "sf7-krigen": "KM14682", "sf7-fn": "KM14689 KM14692" } },
    { navn: "Hvem bestemmer?", om: "Folkestyre, Stortinget og lovene vi lever med.", ferd: { "sf7-styresett": "KM14695", "sf7-stortinget": "KM14695 KM14696", "sf7-lov": "KM14696" } },
    { navn: "Alle som er Norge", om: "Samene, de nasjonale minoritetene, og kampen for like rettigheter.", ferd: { "sf7-samer": "KM14690", "sf7-minoriteter": "KM14690 KM14684", "sf7-likestilling": "KM14684 KM14689" } },
    { navn: "Du og de andre", om: "Identitet, grenser og livet på nett.", ferd: { "sf7-identitet": "KM14694 KM14683", "sf7-grenser": "KM14694", "sf7-algoritmer": "KM14693 KM14691" } },
    { navn: "Undersøk selv", om: "Se hva kilder vil, og finn svar på egne spørsmål.", ferd: { "sf7-kilder": "KM14686 KM14687", "sf7-presenter": "KM14681 KM14687" } }
  ]
});
