/* Planen for naturfag på 10. trinn. Målene etter 10. trinn er delt mellom 8., 9. og 10. trinn, og settet prøves her, siden trinnet avslutter grunnskolen. Dette trinnet har forsøk og forskning, stoffer og reaksjoner, energi og miljø, klima, genteknologi, naturmangfold, jordas og universets historie, helse, immunforsvar og teknologi. Formatet står i js/plan.js. */
plan("natur", 10, {
  sett: ["natur-10"],
  kort: "Du lager egne forsøk, regner på energi og klima, tar stilling til genteknologi og vindkraft, leser lyset fra stjernene og finner ut hvorfor vaksiner virker.",
  laere: [
    "Planlegge og gjennomføre et eget forsøk, vurdere risikoen og si hvor sikkert svaret er",
    "Vurdere kvaliteten på data, tabeller og grafer, også når noen prøver å lure deg",
    "Forklare hvorfor forskere stoler på noen modeller og resultater mer enn på andre",
    "Bruke atommodellen og periodesystemet til å forutsi hvordan stoffer reagerer",
    "Balansere reaksjonslikninger og regne på masse før og etter en reaksjon",
    "Regne ut energi, effekt og virkningsgrad, og forklare hva energikvalitet er",
    "Drøfte hvordan ulike energikilder påvirker klima, natur og mennesker",
    "Forklare drivhuseffekten og hvordan vi vet at mennesker endrer klimaet",
    "Følge karbon og nitrogen gjennom kretsløpene og regne på hvor mye som flyttes",
    "Sammenligne ulike celler, og forklare veien fra gen til protein",
    "Forklare hvordan genteknologi virker, og drøfte når den bør brukes",
    "Drøfte dilemmaer om naturressurser og tap av artsmangfold, og ta med samisk kunnskap",
    "Fortelle hvordan jorda har utviklet seg, og regne på plater, alder og jordskjelv",
    "Forklare hvordan lyset fra stjerner og galakser forteller hva de er laget av, og hvordan de beveger seg",
    "Sammenligne nerver og hormoner, og forklare hva legemidler, rusmidler og miljøgifter gjør med signalene",
    "Drøfte spørsmål om prevensjon, abort og fosterdiagnostikk, og skille fakta fra verdier",
    "Forklare hvordan immunforsvaret og vaksiner beskytter både deg og andre",
    "Planlegge et system som måler, sender og tar imot, og bruke kode til å utforske naturen"
  ],
  ikke: [
    ["Ioniserende stråling, og hvordan den måles og brukes i medisin", 11],
    ["Bevisene for big bang, og hvordan stjerner lever og dør", 11],
    ["Karbonforbindelsene i maten, og hvordan kroppen bruker dem", 11],
    ["Lover og etikk om bioteknologi i dybden", 11],
    ["Å regne med stoffmengde (mol) i kjemiske reaksjoner", 12],
    ["Bevegelse og krefter med mer regning", 12],
    ["Cellen, kroppen og økosystemene i dybden", 12]
  ],
  uten: {},
  kap: [
    { navn: "Slik blir kunnskap til", om: "Egne forsøk, gode data, modeller og hvordan forskning blir til noe vi kan stole på.", tegn: ["fysikk", "stoff", "natur", "rom", "celle"], ferd: { "nf10-forsok": "KM13854 KM13857", "nf10-kvalitet": "KM13855", "nf10-modellbruk": "KM13856", "nf10-forskning": "KM13858" } },
    { navn: "Stoffer og reaksjoner", om: "Periodesystemet som verktøy, og reaksjoner du kan balansere og regne på.", tegn: ["stoff", "kjemi", "fysikk"], ferd: { "nf10-grunnstoffer": "KM13862 KM13856", "nf10-reaksjoner": "KM13861" } },
    { navn: "Energi", om: "Hva energien er god for, hvor mye som går tapt, og hva den koster naturen.", tegn: ["fysikk", "kjemi", "jord"], ferd: { "nf10-energikvalitet": "KM13864", "nf10-energiregning": "KM13864", "nf10-energimiljo": "KM13865" } },
    { navn: "Klima og kretsløp", om: "Hvorfor jorda blir varmere, hvordan vi vet det, og hvor stoffene tar veien.", tegn: ["jord", "natur", "dyr", "fysikk"], ferd: { "nf10-drivhus": "KM13863", "nf10-klima": "KM13863 KM13855", "nf10-kretslop": "KM13868 KM13870" } },
    { navn: "Liv i utvikling", om: "Fra celle og gen til arter, naturvalg og kunnskap som har gått i arv.", tegn: ["celle", "natur", "jord"], ferd: { "nf10-celletyper": "KM13867", "nf10-gener": "KM13866", "nf10-genteknologi": "KM13858", "nf10-mangfold": "KM13866 KM13875", "nf10-dilemma": "KM13875 KM13869", "nf10-tradisjonell": "KM13869" } },
    { navn: "Jorda og universet", om: "To lange historier, lest i stein og i lys.", tegn: ["jord", "rom", "kjemi"], ferd: { "nf10-platetektonikk": "KM13871", "nf10-universet": "KM13856 KM13858" } },
    { navn: "Kropp og helse", om: "Signaler, vanskelige valg og et forsvar som husker.", tegn: ["kropp", "celle"], ferd: { "nf10-signaler": "KM13873", "nf10-helsevalg": "KM13872", "nf10-immunforsvar": "KM13874", "nf10-vaksiner": "KM13874" } },
    { navn: "Teknologi", om: "Systemer som sender og tar imot, og programmer som utforsker naturen.", tegn: ["bolger", "fysikk", "natur"], ferd: { "nf10-signalteknologi": "KM13859", "nf10-programmer": "KM13860" } }
  ]
});
