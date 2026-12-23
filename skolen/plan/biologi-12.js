/* Planen for biologi 1 på VG2. Elevene har hatt naturfag på VG1, men alt som trengs av celler og kropp, blir forklart fra bunnen av.
   bi1-nyrer og bi1-formering er lagt til: vann- og saltbalanse, og forplantning hos planter og dyr, hører med til livsprosessene i KM6301. */
plan("biologi", 12, {
  sett: ["bio-1"],
  kort: "Cellene, kroppen, plantene, sykdom og forsvar, og naturen rundt oss.",
  laere: [
    "Planlegge en undersøkelse med variabel, kontroll og nok målinger, og finne feilkildene",
    "Regne ut gjennomsnitt, median, prosent og standardavvik, og si hva tallene kan fortelle",
    "Dele organismer inn i grupper, lese slektstrær og forklare hva DNA kan vise om slektskap",
    "Forklare hvordan delene i cellen, membranen og signaler mellom celler virker",
    "Forklare mitose, meiose og hvordan delingen blir regulert, og hva som går galt ved kreft",
    "Følge blodet, lufta, maten og vannet gjennom kroppen, og forklare hvorfor organene er bygd som de er",
    "Sammenligne hvordan fisk, insekter, fugler og pattedyr løser de samme oppgavene",
    "Forklare vanntransport, fotosyntese, hormoner og formering hos planter",
    "Forklare hvordan et nervesignal oppstår, og hvordan det går fra celle til celle",
    "Forklare hvordan hormoner og tilbakekobling holder kroppen i balanse, og hvordan livsstil virker inn",
    "Skille mellom virus og bakterier, og forklare hvordan immunforsvaret og vaksiner virker",
    "Forklare hvorfor bakterier blir resistente mot antibiotika, og hva som bremser det",
    "Bruke abiotiske og biotiske faktorer til å forklare hvilke arter som lever på et sted",
    "Drøfte hvorfor naturmangfold er verdifullt, hva som truer det, og hvordan naturen kan forvaltes"
  ],
  ikke: [
    ["Celleåndingen og fotosyntesen trinn for trinn", 13],
    ["Hvordan gener leses og oversettes til proteiner", 13],
    ["Krysninger, stamtavler og koblede gener", 13],
    ["Genteknologi, PCR og CRISPR", 13],
    ["Naturlig utvalg og Hardy–Weinberg med regning", 13]
  ],
  uten: {},
  kap: [
    { navn: "Biologens arbeidsmåte", om: "Fra spørsmål til data og en konklusjon som holder.", tegn: ["natur"], ferd: { "bi1-undersokelse": "KM6282", "bi1-statistikk": "KM6282" } },
    { navn: "Livets mangfold", om: "Hvordan artene er delt inn, og hvordan de er i slekt.", tegn: ["natur", "dyr"], ferd: { "bi1-taksonomi": "KM6296", "bi1-slektskap": "KM6296" } },
    { navn: "Cellen", om: "Delene i cellen, membranen og signalene mellom cellene.", tegn: ["celle"], ferd: { "bi1-celler": "KM6300", "bi1-membran": "KM6300", "bi1-signaler": "KM6300" } },
    { navn: "Celledeling", om: "Fra én celle til to like, eller til kjønnsceller, og hva som skjer når styringen svikter.", tegn: ["celle"], ferd: { "bi1-celledeling": "KM6299", "bi1-meiose": "KM6299", "bi1-kreft": "KM6299" } },
    { navn: "Organer og livsprosesser", om: "Blod, luft, mat og vann på vei gjennom kroppen, hos oss og hos andre dyr.", tegn: ["celle", "kropp", "dyr", "natur"], ferd: { "bi1-vev": "KM6301", "bi1-sirkulasjon": "KM6301", "bi1-gassutveksling": "KM6301", "bi1-fordoyelse": "KM6301", "bi1-nyrer": "KM6301 KM6292", "bi1-dyresammenligning": "KM6301" } },
    { navn: "Planter og formering", om: "Hvordan planter lever, og hvordan nytt liv blir til.", tegn: ["natur", "kropp"], ferd: { "bi1-plantefysiologi": "KM6301", "bi1-formering": "KM6301" } },
    { navn: "Styring og balanse", om: "Nerver, hormoner og et indre miljø som holder seg stabilt.", tegn: ["kropp"], ferd: { "bi1-nerver": "KM6301", "bi1-hormoner": "KM6292", "bi1-homeostase": "KM6292", "bi1-livsstil": "KM6292" } },
    { navn: "Sykdom og forsvar", om: "Virus, bakterier, immunforsvaret, vaksiner og antibiotika.", tegn: ["celle", "kropp"], ferd: { "bi1-virus": "KM6297", "bi1-bakterier": "KM6297 KM6294", "bi1-immun": "KM6297 KM6295", "bi1-vaksiner": "KM6295", "bi1-antibiotika": "KM6294" } },
    { navn: "Økologi og forvaltning", om: "Hvem lever hvor, hvorfor, og hvordan vi tar vare på det.", tegn: ["natur", "dyr", "jord"], ferd: { "bi1-okosystem": "KM6298", "bi1-mangfold": "KM6298 KM6293", "bi1-forvaltning": "KM6293" } }
  ]
});
