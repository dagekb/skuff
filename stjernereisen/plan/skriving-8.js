/* Skriving, 8. trinn. Rettskriving og grammatikk på begge målformene, og tekster med tydelig hensikt.
   Kompetansemålene er satt etter 10. trinn. Kodene på hver ferdighet viser hvilke mål den bygger mot. */
plan("skriving", 8, {
  sett: [], mot: "norsk-10",
  kort: "Skrive riktig på bokmål og nynorsk, kjenne grammatikken og lage noveller, fagartikler og leserinnlegg.",
  laere: [
    "Bruke kolon, semikolon, tankestrek og hermetegn riktig",
    "Vite når ord skal skrives i ett, i to eller med bindestrek",
    "Skrive vanlige fremmedord, og vite hva de betyr",
    "Bøye sterke og svake verb, og velge riktig form etter *har* og *skulle*",
    "La adjektivet rette seg etter substantivet",
    "Finne ordklassene og setningsleddene i en setning",
    "Binde setninger sammen så teksten henger godt sammen",
    "Bygge opp en fagartikkel, en novelle og et leserinnlegg",
    "Bruke nynorske pronomen, spørreord og småord",
    "Bøye substantiv, verb og adjektiv på nynorsk",
    "Skrive hele setninger og korte tekster på nynorsk"
  ],
  ikke: [
    ["Alle kommareglene samlet, og variere med leddsetninger", 9],
    ["Drøfte en sak fra flere sider", 9],
    ["Bruke sitater og vise til kilder", 9],
    ["Hvorfor Norge har to skriftspråk", 9],
    ["Retorikk og debatt", 10],
    ["Skrive lange tekster under tidspress, slik man gjør på eksamen", 10]
  ],
  uten: {},
  kap: [
    { navn: "Rettskriving", om: "Tegn, sammensatte ord og ord det er lett å stave feil.", ferd: {
      "s8-tegnsetting": "KM14191", "s8-ordskilling": "KM14191", "s8-fremmedord": "KM14191 KM14186"
    } },
    { navn: "Grammatikk", om: "Slik er språket satt sammen.", ferd: {
      "s8-ordklasser": "KM14194", "s8-setningsledd": "KM14194", "s8-sterke-svake": "KM14191 KM14194", "s8-partisipp": "KM14191", "s8-samsvar": "KM14191"
    } },
    { navn: "Nynorsk: ordene", om: "Pronomen, substantiv, verb og adjektiv.", ferd: {
      "s8-nynorsk-pronomen": "KM14191", "s8-nynorsk-substantiv": "KM14191 KM14194", "s8-nynorsk-svake": "KM14191 KM14194", "s8-nynorsk-3": "KM14191 KM14194"
    } },
    { navn: "Skrive tekster", om: "Fra gode setninger til hele tekster.", ferd: {
      "s8-tekstbinding": "KM14191 KM14194", "s8-fagartikkel": "KM14188 KM14186", "s8-innlegg": "KM14188 KM14186", "s8-novelle": "KM14188 KM14187", "s8-skriv": "KM14188 KM14187"
    } },
    { navn: "Skrive nynorsk", om: "Fra bokmål til nynorsk, og egne tekster.", ferd: {
      "s8-oversette": "KM14191", "s8-nynorsk-setning": "KM14191", "s8-nynorsk-skriv": "KM14191 KM14188"
    } }
  ]
});
