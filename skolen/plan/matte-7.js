/* Planen for matte på 7. trinn: rekkefølge, kapitler og hvilke kompetansemål hver ferdighet øver på (KV1026, etter 7. trinn).
   Ferdighetene ligger i fag/matte-7.js og fag/matte-7b.js. */
plan("matte", 7, {
  sett: ["matte-7"],
  kort: "Dette året går tallene under null, og du blir god i prosent. Du løser likninger og ulikheter, regner med alle slags brøker, finner ut hva tall og diagrammer egentlig forteller, og lar et program lete i data for deg.",
  laere: [
    "Regne pluss, minus, gange og dele med negative tall, og bruke dem om temperatur, gjeld og høyde",
    "Vite hva du skal regne ut først når det er parenteser, potenser og flere regnearter",
    "Lage ett samlet regneuttrykk av en situasjon, og regne det ut",
    "Regne med brøker med ulike nevnere og med blandede tall, også å gange og dele dem",
    "Velge smarte måter å regne på i hodet med brøk, desimaltall og prosent, og forklare hvorfor de virker",
    "Vise prosent på mange måter, og bytte mellom brøk, desimaltall og prosent",
    "Finne delen, helheten eller prosenten, og regne ut hva noe koster etter en økning eller et avslag",
    "Løse likninger ved å prøve, regne baklengs eller gjøre det samme på begge sider, og sjekke om svaret passer",
    "Lage en likning av en tekst, og bruke den til å løse problemet",
    "Løse ulikheter, og vise alle løsningene på en tallinje",
    "Samle, sortere og telle opp data, og velge et diagram som passer",
    "Finne gjennomsnitt, median og typetall, og velge det tallet som forteller mest",
    "Gjøre overslag, sammenligne priser og tilbud, og vurdere om et budsjett eller et svar kan stemme",
    "Lese og lage små programmer som går gjennom lister og tabeller og finner svar i dataene"
  ],
  ikke: [
    ["Regneregler for potenser, og kvadratrøtter", 8],
    ["Store og små tall på standardform", 8],
    ["Likninger med brøk og flere parenteser", 8],
    ["Grafer og formler for rette linjer", 8],
    ["Pytagoras og andre sammenhenger mellom sidene i en trekant", 9],
    ["Overflaten av en sylinder, og volum av kjegle og kule", 9],
    ["Rente over mange år, og hva kredittkjøp koster", 10]
  ],
  uten: {},
  kap: [
    { navn: "Negative tall", om: "Tall under null, i virkeligheten og på tallinja.", ferd: {
      "m7-minus-ekte": "KM13292", "m7-minus-linja": "KM13292", "m7-negative": "KM13292" } },
    { navn: "Regnerekkefølge og uttrykk", om: "Hva skal regnes først, og hvordan skriver du et helt problem som ett regnestykke?", ferd: {
      "m7-potens": "KM13287", "m7-rekkefolge": "KM13287", "m7-regneuttrykk": "KM13287", "m7-uttrykk": "KM13287" } },
    { navn: "Brøk og desimaltall", om: "Alle fire regneartene, på papir og med smarte veier i hodet.", ferd: {
      "m7-brok-pm": "KM13288", "m7-brok-gd": "KM13288", "m7-desimal": "KM13288", "m7-hoderegning": "KM13288" } },
    { navn: "Prosent", om: "Se prosenten, bytt til brøk og desimaltall, og regn med den.", ferd: {
      "m7-prosent-vis": "KM13286", "m7-omregning": "KM13286", "m7-prosent": "KM13286 KM13288", "m7-endring": "KM13288 KM13295" } },
    { navn: "Likninger", om: "Finn det ukjente tallet, og vis at det passer.", ferd: {
      "m7-likning-prov": "KM13291", "m7-likning": "KM13291 KM13294", "m7-likning-lag": "KM13294 KM13291" } },
    { navn: "Ulikheter", om: "Når mange tall passer på en gang.", ferd: {
      "m7-ulikhet-linje": "KM13296", "m7-ulikhet-los": "KM13296" } },
    { navn: "Statistikk", om: "Samle data, finn tallene som forteller mest, og se gjennom diagrammer som lurer.", ferd: {
      "m7-logge": "KM13290", "m7-statistikk": "KM13289", "m7-sentralmaal": "KM13289", "m7-diagram": "KM13290" } },
    { navn: "Økonomi", om: "Overslag, budsjett, tilbud, rente og valuta.", ferd: {
      "m7-overslag": "KM13295", "m7-enhetspris": "KM13295", "m7-okonomi": "KM13295" } },
    { navn: "Programmering med data", om: "La et program lete, telle og regne i lister og tabeller.", ferd: {
      "m7-kode-liste": "KM13293", "m7-kode-data": "KM13293 KM13290" } },
    { navn: "Forhold og målestokk", om: "Når to ting hører sammen og vokser i takt.", ferd: {
      "m7-forhold": "", "m7-maalestokk": "", "m7-proporsjonal": "" } },
    { navn: "Vinkler, sirkler og volum", om: "Finn vinkler, og regn ut sirkler, esker og sylindere.", ferd: {
      "m7-vinkelsum": "", "m7-parallelle": "", "m7-sirkel": "", "m7-volum": "" } },
    { navn: "Sjanse", om: "Når noe skjer to ganger etter hverandre.", ferd: { "m7-sannsynlighet": "" } }
  ]
});
