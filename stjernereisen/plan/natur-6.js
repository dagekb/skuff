/* Planen for naturfag på 6. trinn. Målene er dem elevene skal nå etter 7. trinn. Formatet står i js/plan.js. */
plan("natur", 6, {
  sett: [], mot: "natur-7",
  kort: "Du forsker skikkelig, finner ut hvordan nye stoffer blir til, følger månen og isbreene, bygger strømkretser og blir bedre kjent med hjernen og kroppen din.",
  laere: [
    "Lage en hypotese og et forsøk der du bare endrer én variabel",
    "Skille mellom det du observerer og det du slutter, og finne feilkilder",
    "Kjenne igjen en kjemisk reaksjon og fortelle hva som skjer med stoffene",
    "Se forskjell på grunnstoffer, kjemiske forbindelser og blandinger, og på surt og basisk",
    "Plassere arter i riktig hovedgruppe og bruke en bestemmelsesnøkkel",
    "Forklare hvordan sopp og bakterier lever, og når de er nyttige eller farlige",
    "Forklare hvorfor biologisk mangfold er viktig, og hva du kan gjøre for det der du bor",
    "Fortelle om livet i nordområdene og om kunnskapen til samene og andre som bor der",
    "Forklare månefaser, formørkelser og flo og fjære",
    "Forklare hvorfor det kan være liv på jorda, og sammenligne med andre kloder",
    "Beskrive jordas lag, tre slags bergarter og hvordan is, vann og vulkaner former landskapet",
    "Bygge og tegne enkle strømkretser og vite hvordan man bruker strøm trygt",
    "Følge energien i hverdagen og regne på hvor mye strøm ting bruker",
    "Lese, rette og lage programmer med løkker, vilkår og sensorer",
    "Forklare hvordan hjernen og nervene styrer kroppen",
    "Vite hva som skjer i puberteten, og hvem du kan snakke med",
    "Gi eksempler på forskere og på kunnskap som har forandret seg"
  ],
  ikke: [
    ["Jordplatene, og hvordan fjellkjeder og havbunn blir til", 7],
    ["Faremerkene på kjemikalier", 7],
    ["Elektromagneter og motorer", 7],
    ["Hvordan organsystemene i kroppen virker sammen", 7],
    ["Fornybar energi og dilemmaer med ny teknologi", 7],
    ["Atomer, periodesystemet og kjemiske formler", 8],
    ["Evolusjon og naturlig utvalg", 9]
  ],
  uten: {},
  kap: [
    { navn: "Forske og finne svar", om: "Gode hypoteser, rettferdige forsøk og feil som lurer deg.", tegn: ["fysikk", "stoff"], ferd: { "nf6-hypotese": "KM13833", "nf6-feilkilder": "KM13834 KM13833" } },
    { navn: "Stoffer som forandrer seg", om: "Bobler, rust, flammer og stoffene hjemme hos deg.", tegn: ["stoff"], ferd: { "nf6-reaksjoner": "KM13841", "nf6-kjemi": "KM13841" } },
    { navn: "Alt som lever", om: "Livets slektstre, sopp og bakterier, og hvorfor vi trenger dem alle.", tegn: ["natur", "dyr", "celle", "jord"], ferd: { "nf6-systematikk": "KM13843", "nf6-sopp": "KM13843", "nf6-mangfold": "KM13853", "nf6-nordomraadene": "KM13844 KM13851" } },
    { navn: "Månen og jorda", om: "Fra månefaser til vulkaner, isbreer og fjorder.", tegn: ["rom", "jord"], ferd: { "nf6-mane": "KM13846", "nf6-jordliv": "KM13847", "nf6-geologi": "KM13848", "nf6-landskap": "KM13848" } },
    { navn: "Strøm og energi", om: "Kretser som virker, og energien du bruker hver dag.", tegn: ["bolger", "fysikk"], ferd: { "nf6-elektrisitet": "KM13842", "nf6-energibruk": "KM13842" } },
    { navn: "Programmer og roboter", om: "Få en maskin til å gjøre akkurat det du mener.", tegn: ["fysikk"], ferd: { "nf6-programmering": "KM13838" } },
    { navn: "Hjernen og kroppen", om: "Nervene som styrer deg, og kroppen som blir voksen.", tegn: ["kropp"], ferd: { "nf6-nerver": "KM13850", "nf6-pubertet": "KM13849" } },
    { navn: "Forskerne bak kunnskapen", om: "Nysgjerrige mennesker fra hele verden som forandret det vi vet.", tegn: ["rom", "jord"], ferd: { "nf6-forskere": "KM13837 KM13851" } }
  ]
});
