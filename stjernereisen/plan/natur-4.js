/* Planen for naturfag på 4. trinn. Målene er dem elevene skal nå etter 4. trinn. */
plan("natur", 4, {
  sett: ["natur-4"],
  kort: "Du forsker på ordentlig, finner ut hvordan ting virker og endrer seg, følger vannet rundt jorda og blir kjent med din egen kropp.",
  laere: [
    "Lage en hypotese og planlegge et rettferdig forsøk",
    "Samle målinger i en tabell, tegne diagram og finne ut hva tallene forteller",
    "Forklare hva en modell viser, og hva som er annerledes i virkeligheten",
    "Forklare hvordan delene i en sykkel og en robot virker sammen",
    "Lese en kravspesifikasjon, og lage, teste og forbedre et produkt",
    "Se forskjell på når stoffer bare blandes, og når det blir et helt nytt stoff",
    "Lese av fart og temperatur, og koble dem til energi",
    "Følge energien fra sola gjennom en energikjede",
    "Forklare vannets kretsløp, og hvorfor alt liv trenger vann",
    "Kjenne igjen planter som er i slekt, og se hvordan planter er tilpasset stedet de vokser på",
    "Forklare hvorfor noen arter dør ut, og hva som kan redde andre",
    "Vurdere hvordan vi kan bruke naturen uten å bruke den opp",
    "Vite hva dyr trenger for å ha det godt hos oss",
    "Forklare hvordan muskler, skjelett og ledd gir bevegelse",
    "Beskrive kroppens ytre forsvar, og hvordan vi hjelper det",
    "Snakke om fysisk og psykisk helse, og vite hvem som kan hjelpe",
    "Vite hvordan et barn blir til, og hvordan det vokser før fødselen",
    "Snakke med respekt om kropp, kjønn og grenser"
  ],
  ikke: [
    ["Partikler, og hvorfor stoffer smelter og koker", 5],
    ["Næringsnett og hele grupper av dyr og planter", 5],
    ["Puberteten og det som skjer da", 5],
    ["Strømkretser og elektromagneter", 6],
    ["Hvordan fjell og landskap blir formet", 6],
    ["Celler og immunforsvaret inni kroppen", 8]
  ],
  uten: {},
  kap: [
    { navn: "Forske og finne svar", om: "Hypoteser, målinger og modeller.", tegn: ["kropp", "rom", "stoff"], ferd: { "nf4-forsok": "KM13816 KM13817", "nf4-data": "KM13817 KM13816", "nf4-modeller": "KM13818" } },
    { navn: "Teknologi som virker", om: "Deler som samarbeider, og produkter du lager selv.", tegn: ["fysikk"], ferd: { "nf4-systemer": "KM13820", "nf4-kravspek": "KM13821 KM13820", "nf4-lage": "KM13821 KM13820" } },
    { navn: "Stoffer og energi", om: "Rust, bobler, fart, varme og energi på reise.", tegn: ["fysikk", "stoff"], ferd: { "nf4-reaksjoner": "KM13822", "nf4-fartogenergi": "KM13823 KM13824", "nf4-energikjeder": "KM13824 KM13823" } },
    { navn: "Vannet på jorda", om: "Dråpen som aldri slutter å reise.", tegn: ["jord", "rom", "natur"], ferd: { "nf4-kretslop": "KM13828 KM13818", "nf4-livogvann": "KM13828 KM13827" } },
    { navn: "Arter og naturen rundt oss", om: "Plantefamilier, arter som ble borte, og bruk av naturen.", tegn: ["natur", "dyr", "jord"], ferd: { "nf4-planteslekt": "KM13825", "nf4-utdodd": "KM13825", "nf4-barekraft": "KM13819 KM13827", "nf4-husdyr": "KM13826" } },
    { navn: "Kroppen beveger og beskytter seg", om: "Muskler, skjelett og kroppens eget forsvar.", tegn: ["kropp"], ferd: { "nf4-bevegelse": "KM13831", "nf4-forsvar": "KM13830" } },
    { navn: "Helse, familie og kropp", om: "Ha det godt, hvordan et barn blir til, og kroppen din som er din.", tegn: ["kropp"], ferd: { "nf4-helse": "KM13832", "nf4-trivsel": "KM13832", "nf4-forplantning": "KM13829", "nf4-kjonn": "KM13829" } }
  ]
});
