/* Planen for engelsk, 5. trinn. Formatet står i js/plan.js. */
plan("engelsk", 5, {
  sett: [], mot: "engelsk-7",
  kort: "Her lærer du ordene og setningene du trenger i hverdagen: fortelle om deg selv, spørre andre, lese korte tekster og skrive dine egne.",
  laere: [
    "Bruke ord om skole, familie og venner, fritid, mat, klokka og datoer",
    "Si hva som skjer hver dag og hva som skjer akkurat nå ({en:I play} og {en:I am playing})",
    "Fortelle hva du gjorde i går med verb som slutter på {en:-ed}, og med {en:was} og {en:were}",
    "Stille spørsmål og si nei med {en:do}, {en:does} og {en:don't}",
    "Bruke flertall, små ord som {en:he, him, his} og {en:in, on, at}, og finne den som gjør noe i setningen",
    "Starte en samtale, svare og stille spørsmål tilbake, og være høflig",
    "Lytte etter det viktigste i beskjeder og korte samtaler",
    "Lese fortellinger og faktatekster, og finne svar i teksten og mellom linjene",
    "Skrive meldinger, e-poster og små fortellinger, og lese gjennom før du er ferdig",
    "Bruke ordbok, og kjenne igjen engelske ord som likner på norske, og «falske venner»",
    "Fortelle litt om land der folk snakker engelsk, og hvor du selv møter engelsk"
  ],
  ikke: [
    ["Uregelrette verb i fortid, som {en:went} og {en:bought}", 6],
    ["Fortelle om framtiden med {en:going to} og {en:will}", 6],
    ["Gradbøying: {en:bigger, the biggest, more exciting}", 6],
    ["{en:some} og {en:any}, {en:much} og {en:many}, og genitiv med apostrof", 6],
    ["{en:I have seen} (presens perfektum)", 7],
    ["Vurdere om en nettside er til å stole på, på engelsk", 6],
    ["Skrive tekster der du argumenterer for en mening, i flere avsnitt", 7]
  ],
  kap: [
    { navn: "Ord fra hverdagen", om: "Skole, venner, fritid, mat og klokka.", ferd: { "e5-skole": "KM13357 KM13368", "e5-venner": "KM13357 KM13370", "e5-fritid": "KM13357 KM13368", "e5-mat": "KM13357 KM13358", "e5-tid": "KM13357 KM13361" } },
    { navn: "Verb og setninger", om: "Nå, hver dag og i går. Spørre og si nei.", ferd: { "e5-presens": "KM13370 KM13360", "e5-ing": "KM13370 KM13360", "e5-do": "KM13370 KM13360", "e5-fortid": "KM13370 KM13360" } },
    { navn: "Ordene i setningen", om: "Flertall, pronomen, preposisjoner og hvem som gjør hva.", ferd: { "e5-flertall": "KM13370 KM13360", "e5-pronomen": "KM13370", "e5-preposisjoner": "KM13370", "e5-ledd": "KM13370 KM13360" } },
    { navn: "Snakke og lytte", om: "Samtaler, beskjeder og lydene i engelsk.", ferd: { "e5-samtale": "KM13358 KM13357", "e5-lytt": "KM13356", "e5-lyder": "KM13355" } },
    { navn: "Lese og skrive", om: "Fortellinger, fakta, rettskriving og egne tekster.", ferd: { "e5-lesing": "KM13363 KM13362", "e5-fakta": "KM13363 KM13362", "e5-staving": "KM13360", "e5-skriv": "KM13366 KM13367" } },
    { navn: "Språk og verden", om: "Ord i slekt, ordbok, land og engelsken rundt deg.", ferd: { "e5-ordslekt": "KM13361 KM13359", "e5-ordbok": "KM13364 KM13359", "e5-land": "KM13369", "e5-hverdag": "KM13368 KM13359" } }
  ]
});
