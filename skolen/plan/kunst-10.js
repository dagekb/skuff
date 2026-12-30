/* Planen for kunst og håndverk på 10. trinn (KHV01-03). Målene etter 10. trinn er delt mellom 8., 9. og 10. trinn, og settet prøves her, siden trinnet avslutter grunnskolen.
   Faget har standpunktkarakter, men ikke eksamen. Dette trinnet setter alt sammen: finne et ekte problem og bygge en løsning som er prøvd av andre, velge materialer og tegnemåte med grunner,
   tegne steder og bygg for flere enn seg selv, lese kunst som sier ifra, og lage noe eget som kan forklares og forsvares. Id-ene er faste: endres de, mister eleven fremgangen. */
plan("kunst", 10, {
  sett: ["kunst-10"],
  kort: "Gå hele veien fra behov til ferdig løsning, bygg og tegn for ekte brukere, lag kunst om noe som angår deg, og lær å vurdere og forsvare valgene dine.",
  laere: [
    "finne ut hva folk faktisk trenger, og skrive et problem så det kan løses",
    "bygge prototyper som svarer på ett spørsmål om gangen, og bruke det testene viser",
    "velge tegnemåte og målestokk etter hvem som skal lese tegningen",
    "bygge modeller i papp, leire og på skjerm, og vite hva hver av dem er god til",
    "velge materiale etter krav, levetid og reparasjon, og regne på forbruk og svinn",
    "kjenne igjen godt håndverk, sette toleranser og rette feil der de oppstår",
    "finne årsaken til en skade og velge en reparasjon som holder",
    "bruke 3D-skriver, laserkutter og broderimaskin i en hel arbeidsflyt, fra prøvebit til ferdig del",
    "tegne et sted eller et bygg der ulike behov og interesser er veid mot hverandre",
    "forklare hvordan et hus tåler vann, vind og varmetap, og hvordan utslippene kan bli mindre",
    "lese hvordan steder og klær forteller om tilhørighet, og bruke egne referanser i eget arbeid",
    "plassere kunst i tid, og undersøke hvem som fikk plass i fortellingen",
    "forklare hvordan samiske kunstnere har brukt kunst i kampen for land, språk og rettigheter",
    "lage et kunstverk om en utfordring i din egen samtid",
    "avsløre hvordan bilder overtaler, og eksperimentere planmessig med egne uttrykk",
    "planlegge en opplevelse med rom, lys, lyd eller VR som er trygg og åpen for alle",
    "bruke opphavsrett, samtykke og regler for KI når du viser og deler",
    "fordype deg, dokumentere valgene dine, presentere dem og vurdere arbeid etter kriterier"
  ],
  ikke: [
    ["Tegneprogram, arbeidstegninger og beregninger slik fagfolk bruker dem i bygg og teknikk", 11],
    ["Kunst, design og arkitektur som eget programområde, med egen eksamen og mappe", 11],
    ["Mønsterkonstruksjon og søm av plagg etter mål på et yrkesfaglig nivå", 11],
    ["Kunsthistorie i dybden, med teori og kilder på flere språk", 12],
    ["Starte en ungdomsbedrift med budsjett, regnskap og aksjer", 12]
  ],
  uten: {},
  kap: [
    { navn: "Fra behov til løsning", om: "Finn et ekte problem, tegn det så andre forstår, og bygg noe som kan prøves.", tegn: ["design", "kunst"], ferd: { "kh10-problem": "KM13548", "kh10-prototype": "KM13548", "kh10-visualisere": "KM13550", "kh10-modellere": "KM13550" } },
    { navn: "Materialer og verksted", om: "Velg riktig materiale, gjør det skikkelig, reparer, og bruk maskinene med plan.", tegn: ["handverk", "design", "kunst"], ferd: { "kh10-materialvalg": "KM13547", "kh10-kvalitet": "KM13546", "kh10-reparasjon": "KM13547", "kh10-digitalt": "KM13546 KM13549" } },
    { navn: "Bygg, sted og klær", om: "Hus og byrom for flere enn én, hus som tåler været, og tilhørighet i steder og klær.", tegn: ["design", "kunst", "kunstverk"], ferd: { "kh10-arkitektur": "KM13555", "kh10-klimabygg": "KM13555", "kh10-sted": "KM13552", "kh10-mote": "KM13552" } },
    { navn: "Kunst og samfunn", om: "Kunst i sin tid, samisk kunst og kamp, og ditt eget verk om noe som angår deg.", tegn: ["kunstverk", "kunst", "design"], ferd: { "kh10-kunsthistorie": "KM13553 KM13552", "kh10-samisk": "KM13553", "kh10-samtid": "KM13553" } },
    { navn: "Bilder og opplevelser", om: "Overtalelse i bilder, planlagte eksperimenter, rom med lys og lyd, og regler for deling.", tegn: ["kunst", "design", "kunstverk"], ferd: { "kh10-virkemidler": "KM13554", "kh10-eksperiment": "KM13554", "kh10-opplevelse": "KM13549", "kh10-rettigheter": "KM13549 KM13554" } },
    { navn: "Eget arbeid", om: "Fordyp deg, ta vare på prosessen, vis fram, og vurder med grunner.", tegn: ["kunst", "design", "handverk", "kunstverk"], ferd: { "kh10-fordypning": "KM13551", "kh10-prosessbok": "KM13551", "kh10-presentere": "KM13551", "kh10-vurdere": "KM13548 KM13551" } }
  ]
});
