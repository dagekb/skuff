/* Planen for matte, VG1, kurset 1P (praktisk matematikk). Formatet står i js/plan.js. Ferdighetene ligger i fag/matte-11-1p.js og fag/matte-11-1pb.js.
   Det som 1P og 1T har felles (potenser, standardform, røtter, likninger, lineære funksjoner, vekstfaktor, promille og enheter), ligger i fag/matte-11.js. */
plan("matte", 11, {
  kurs: "1P", navn: "1P", sett: ["matte-1P"],
  kort: "Praktisk matematikk for hverdag og arbeidsliv: prosent, priser, lønn og enheter, formler og regneark, og modeller du lager selv av ekte tall.",
  laere: [
    "Regne med røtter, potenser og tall på standardform, og se hvor store svært store tall egentlig er",
    "Løse alle slags prosentoppgaver, og regne med flere endringer etter hverandre",
    "Forklare forskjellen på prosent, prosentpoeng og promille når du leser nyheter",
    "Sammenligne priser, lønn, valuta og avtaler, og finne ut når det ene lønner seg",
    "Se hvordan svaret endrer seg når du endrer det du har gått ut fra",
    "Kjenne igjen proporsjonale og omvendt proporsjonale størrelser i tekst, tabell og graf",
    "Regne med km/h, kWh, kroner per kilo, tetthet og andre sammensatte enheter",
    "Bruke og snu på formler fra arbeidslivet, og lage dine egne",
    "Finne ut hva som varierer i en situasjon, og lage en regel som alltid virker",
    "Lage formler i et regneark, og oppdage feil i dem",
    "Lese av, tolke og sammenligne grafer til funksjoner",
    "Lage modeller med rette linjer og prosentvis vekst, og finne en modell av målinger",
    "Vurdere når en modell gjelder, og når den ikke lenger er til å stole på",
    "Planlegge, gjennomføre og presentere ditt eget modelleringsprosjekt"
  ],
  ikke: [
    ["Prisindeks, kroneverdi og reallønn", 12],
    ["Lån, avdrag og kredittkort", 12],
    ["Standardavvik, kvartiler og kumulativ frekvens", 12],
    ["Formlikhet, målestokk og arbeidstegninger", 12],
    ["Likningssett og ulikheter i praktiske situasjoner", 12],
    ["Derivasjon og momentan vekstfart", 12]
  ],
  kap: [
    { navn: "Store tall, potenser og røtter", om: "Tall med mange nuller, og hva røtter og potenser brukes til i virkeligheten.", ferd: {
      "m11p-storetall": "KM373 KM326", "m11p-rotter": "KM373 KM335" } },
    { navn: "Prosent i samfunnet", om: "Prosent, prosentpoeng, promille og vekstfaktor i priser og nyheter.", ferd: {
      "m11p-prosent": "KM324", "m11p-nyheter": "KM324 KM325", "m11p-endringer": "KM324 KM330" } },
    { navn: "Priser, lønn og valg", om: "Regn ut hva som lønner seg, og se hva svaret bygger på.", ferd: {
      "m11p-tilbud": "KM328 KM326", "m11p-lonn": "KM328 KM335 KM330", "m11p-valuta": "KM323 KM326", "m11p-premisser": "KM328 KM330" } },
    { navn: "Proporsjonale størrelser", om: "Når det ene dobles, hva skjer med det andre?", ferd: {
      "m11-proporsjonal": "KM323", "m11p-blanding": "KM323", "m11p-omvendt": "KM323 KM322 KM328" } },
    { navn: "Sammensatte måleenheter", om: "Fart, forbruk, tetthet og dosering: enheter som sier noe om hver enkelt.", ferd: {
      "m11p-fart": "KM326", "m11p-forbruk": "KM326 KM335", "m11p-tetthet": "KM326" } },
    { navn: "Variabler, formler og regneark", om: "Finn det som varierer, skriv regelen, og la regnearket gjøre jobben.", ferd: {
      "m11-formler": "KM335 KM329", "m11p-variabler": "KM329 KM335", "m11p-regneark": "KM329 KM372" } },
    { navn: "Funksjoner og modeller", om: "Beskriv virkeligheten med funksjoner, og vurder hvor godt de passer.", ferd: {
      "m11p-avtaler": "KM322 KM328", "m11p-grafer": "KM372 KM322", "m11-modell": "KM330 KM322", "m11p-vekst": "KM322 KM330 KM324", "m11p-regresjon": "KM372 KM330 KM321" } },
    { navn: "Matematikk der du bor", om: "Saker fra lokalmiljøet, diagrammer i mediene og ditt eget prosjekt.", ferd: {
      "m11p-lokalt": "KM325 KM328", "m11p-diagram": "KM325", "m11p-prosjekt": "KM321 KM330 KM325" } }
  ]
});
