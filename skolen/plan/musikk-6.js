/* Musikk, 6. trinn: andre av tre år på vei mot kompetansemålene etter 7. trinn (MUS01-02). Vekt på å spille i band, å skape selv og å forstå hvordan
   romantikk, jazz, rock og musikk fra mange land henger sammen. Id-ene er faste: endres de, mister eleven stjernene. */
plan("musikk", 6, {
  sett: [], mot: "musikk-7",
  kort: "Du lærer skalaer, besifring, bass og groove, lager rytmer og låter, sampler og mikser, og hører hvordan Chopin, jazzen, rocken og musikk fra hele verden lever videre.",
  laere: [
    "bygge og høre dur, moll og pentaton skala fra ulike grunntoner",
    "finne og høre intervaller fra prim til oktav",
    "lese besifring som Am, D7 og F, og bygge akkordene på et klaviatur",
    "lage en basslinje som passer til akkordene",
    "kjenne igjen og spille groove fra rock, disco, reggae og hiphop",
    "vite hva hver rolle i bandet gjør, og holde sammen i samspill",
    "synge i mikrofon, kor og kanon, og finne en andrestemme",
    "sette sammen kroppsrytmer og improvisere over akkorder",
    "skrive en egen låt med vers, refreng og hook",
    "sample lyd med lov og mikse med volum, panorering, klang og EQ",
    "fortelle om romantikken, jazzen og rocken, og hvor sporene finnes i dag",
    "danse grunntrinn i swing, salsa og cha-cha-cha og vite hvor dansene kommer fra",
    "forklare raga, maqam og skeive takter, og snakke med respekt om musikk fra andre steder",
    "se etter stereotypier i musikk og dans, og undersøke rollene i en musikkvideo",
    "føre logg, gi råd som hjelper, og bruke fagord når du beskriver arbeidet"
  ],
  ikke: [
    ["Lese partitur og transponere en sang", 7],
    ["Akkordrekker og å arrangere for flere instrumenter", 7],
    ["Rap, flow og breaking", 7],
    ["Synth, house og annen elektronisk musikk", 7],
    ["Hele tidslinjen i musikkhistorien, og musikk som kulturarv", 7],
    ["Produsere en ferdig låt og lage lyddesign", 7],
    ["Kjønn og seksualitet i musikk og dans i dybden", 7],
    ["Subkulturer, og musikk og identitet i Sápmi", 7],
    ["Hvordan du tar vare på hørselen", 7]
  ],
  uten: {},
  kap: [
    { navn: "Toner og akkorder", om: "Skalaer, avstander mellom toner og koden bak akkordene.", tegn: ["musikk", "sanger"], ferd: { "mu6-skalaer": "KM13723", "mu6-intervaller": "KM13723", "mu6-besifring": "KM13723" } },
    { navn: "I bandet", om: "Bass, groove, roller og sang som holder sammen.", tegn: ["musikk", "instrumenter", "musikkliv", "sanger"], ferd: { "mu6-bass": "KM13723", "mu6-groove": "KM13721 KM13723", "mu6-band": "KM13723", "mu6-sang": "KM13721 KM13723" } },
    { navn: "Skap noe selv", om: "Kroppsrytmer, improvisasjon, egne låter og en logg som gjør deg bedre.", tegn: ["musikk", "musikkliv", "sanger"], ferd: { "mu6-kroppsrytme": "KM13722", "mu6-improvisasjon": "KM13722", "mu6-laatskriving": "KM13722 KM13728", "mu6-prosess": "KM13729" } },
    { navn: "I studio", om: "Klipp ut lyd, bygg noe nytt, og finn balansen.", tegn: ["musikk", "instrumenter", "musikkliv"], ferd: { "mu6-sampling": "KM13728 KM13725", "mu6-miks": "KM13728" } },
    { navn: "Musikken som formet vår", om: "Fra Chopin til Chuck Berry, og sporene vi hører i dag.", tegn: ["musikk", "musikkliv", "sanger"], ferd: { "mu6-romantikk": "KM13725", "mu6-jazz": "KM13725 KM13721", "mu6-rock": "KM13725 KM13721" } },
    { navn: "Dans, verden og roller", om: "Swing og salsa, skeive takter, og hvem som får hvilke roller.", tegn: ["musikk", "instrumenter", "musikkliv", "sanger"], ferd: { "mu6-danser": "KM13721", "mu6-verden": "KM13721", "mu6-stereotypier": "KM13727", "mu6-video": "KM13727" } }
  ]
});
