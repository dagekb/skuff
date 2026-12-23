/* Planen for naturfag på 7. trinn, der målene etter 7. trinn skal være nådd. Formatet står i js/plan.js. */
plan("natur", 7, {
  sett: ["natur-7"],
  kort: "Du gjør dine egne undersøkelser, bruker partikler til å forklare hverdagen, bygger motorer, veier vanskelige valg om naturen, reiser gjennom solsystemet og finner ut hvordan kroppen henger sammen.",
  laere: [
    "Planlegge en undersøkelse med variabler, samle data og lese hva tallene viser",
    "Skille mellom observasjon og slutning, og begrunne det du mener med data og gode kilder",
    "Bruke modeller, og fortelle hva de ikke viser",
    "Bruke partikler til å forklare smelting, koking, lukt og trykk",
    "Skille mellom fysiske og kjemiske endringer, og kjenne igjen tegnene på en reaksjon",
    "Kjenne faremerkene og vite hvordan du bruker stoffer trygt",
    "Forklare hvordan teknologiske systemer virker, og lage noe som passer til dem som skal bruke det",
    "Finne argumenter for og imot når teknologi og natur kommer i konflikt",
    "Forklare elektromagneter, motorer og generatorer, og hvordan vi lager strøm",
    "Sortere arter etter kjennetegn, og forklare hvordan de er avhengige av hverandre",
    "Gi eksempler på mangfoldet i nordområdene og på tiltak som tar vare på det",
    "Fortelle hvordan samisk og annen tradisjonell kunnskap brukes og har bidratt til vitenskapen",
    "Forklare døgn, årstider og månefaser, og sammenligne jorda med andre kloder",
    "Bruke jordplatene til å forklare jordskjelv, vulkaner og fjell, og fortelle hvordan Norge ble til",
    "Forklare hvordan organsystemene i kroppen samarbeider",
    "Snakke om hvordan puberteten kan påvirke kropp, følelser og valg, og vite hvem som kan hjelpe"
  ],
  ikke: [
    ["Atomene, periodesystemet og kjemiske formler", 8],
    ["Fotosyntese og karbonkretsløpet i dybden", 8],
    ["Å regne på strøm, spenning og motstand", 9],
    ["Evolusjon og arv", 9],
    ["Mer om nervesystemet, hormonene, rus og seksuell helse", 9],
    ["Drivhuseffekten og klimaendringene i dybden", 10],
    ["Immunforsvaret og vaksiner", 10]
  ],
  uten: {},
  kap: [
    { navn: "Tenke som en forsker", om: "Data, argumenter og modeller, og menneskene som fant ut av ting før oss.", tegn: ["fysikk", "rom", "natur", "stoff", "jord"], ferd: { "nf7-undersokelse": "KM13833 KM13834", "nf7-argument": "KM13834", "nf7-modeller": "KM13835", "nf7-historie": "KM13837" } },
    { navn: "Stoffer og partikler", om: "Alt er laget av partikler som aldri står stille.", tegn: ["stoff", "celle"], ferd: { "nf7-partikkelmodell": "KM13852 KM13835", "nf7-kjemiskfysisk": "KM13841 KM13852", "nf7-faremerking": "KM13836" } },
    { navn: "Teknologi og strøm", om: "Ting som virker, folk som bruker dem, og valg som ikke har noe fasitsvar.", tegn: ["fysikk", "bolger", "stoff"], ferd: { "nf7-teknologi": "KM13838 KM13840", "nf7-brukerbehov": "KM13839", "nf7-dilemma": "KM13840", "nf7-elmagnet": "KM13842" } },
    { navn: "Livet på jorda", om: "Artene, hvordan de trenger hverandre, og hvordan vi kan ta vare på dem.", tegn: ["natur", "celle", "dyr"], ferd: { "nf7-artsgrupper": "KM13843", "nf7-samspill": "KM13845", "nf7-tiltak": "KM13853", "nf7-nordomraadet": "KM13844", "nf7-tradisjon": "KM13851" } },
    { navn: "Jorda og verdensrommet", om: "Fra årstider og fremmede kloder til platene under føttene dine.", tegn: ["rom", "jord"], ferd: { "nf7-himmellegemer": "KM13847", "nf7-arstider": "KM13846", "nf7-plater": "KM13848", "nf7-norge": "KM13848" } },
    { navn: "Kroppen", om: "Systemene som samarbeider, og tiden da du blir voksen.", tegn: ["kropp"], ferd: { "nf7-organsystemer": "KM13850", "nf7-puberteten": "KM13849" } }
  ]
});
