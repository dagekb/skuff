/* Planen for matte, 8. trinn. Formatet står i js/plan.js. Ferdighetene ligger i fag/matte-8.js, fag/matte-8b.js og fag/matte-8c.js. */
plan("matte", 8, {
  sett: ["matte-8"],
  kort: "Dette året går du fra å regne med tall til å regne med bokstaver. Du lærer å lage uttrykk, løse likninger og ulikheter, vise sammenhenger med grafer og skrive små programmer.",
  laere: [
    "Bruke regnelovene til å regne smartere, både i hodet og på papir",
    "Regne med potenser og kvadratrøtter, og forklare hvorfor reglene virker",
    "Skrive svært store og svært små tall på standardform",
    "Dele tall opp i primtall, og bruke det når du regner med brøk",
    "Finne mønstre i tall og figurer, og lage en formel for figur nummer n",
    "Lage, forenkle og forklare regneuttrykk med bokstaver",
    "Løse likninger med x på begge sider, med parenteser og med brøk",
    "Lage en likning av en tekst, og vurdere om svaret gir mening",
    "Løse ulikheter, og vise løsningen på en tallinje",
    "Vise den samme funksjonen med tekst, tabell, graf og formel",
    "Bruke rette linjer til å sammenlikne priser og avtaler",
    "Lage, teste og rette små programmer i Python med løkker, vilkår og funksjoner",
    "Regne med prosent og prosentpoeng, vinkler, areal, sannsynlighet og gjennomsnitt"
  ],
  ikke: [
    ["Pytagoras og andre sammenhenger mellom sidene i en trekant", 9],
    ["Formlikhet og kongruens", 9],
    ["Overflate og volum av sylinder, kjegle og kule", 9],
    ["Simulere terningkast og andre tilfeldige forsøk med programmering", 9],
    ["Kvadratsetningene", 10],
    ["Likningssett med to ukjente", 10],
    ["Andregradsfunksjoner og eksponentiell vekst", 10],
    ["Renter på sparing, lån og kredittkjøp", 10]
  ],
  kap: [
    { navn: "Regnelover og strategier", om: "Regn med negative tall, og bruk regnelovene til å gjøre vanskelige stykker lette.", ferd: {
      "m8-negative": "", "m8-regnelover": "KM13303", "m8-distributiv": "KM13303" } },
    { navn: "Potenser og kvadratrøtter", om: "Gjentatt ganging, veien tilbake og tall med mange nuller.", ferd: {
      "m8-potensbegrep": "KM13297", "m8-potenser": "KM13297", "m8-standardform": "KM13297", "m8-kvadratrot": "KM13297" } },
    { navn: "Faktorer og brøk", om: "Del tallene opp i primtall, og bruk det til å regne med brøk.", ferd: {
      "m8-primfaktor": "KM13298", "m8-sffmfm": "KM13298", "m8-brok": "KM13298", "m8-brokfaktor": "KM13298" } },
    { navn: "Mønstre", om: "Finn regelen, si den med ord og skriv den med bokstaver.", ferd: {
      "m8-tallfolger": "KM13299", "m8-figurmonster": "KM13299", "m8-generalisere": "KM13299" } },
    { navn: "Regneuttrykk og formler", om: "Bokstaver, tall og hva de betyr i virkeligheten.", ferd: {
      "m8-lageuttrykk": "KM13301", "m8-uttrykk": "KM13301 KM13303", "m8-formler": "KM13301" } },
    { navn: "Likninger", om: "Finn det ukjente tallet, og vurder om svaret kan stemme.", ferd: {
      "m8-likninger": "KM13304", "m8-likning-parentes": "KM13304", "m8-likning-tekst": "KM13304 KM13301" } },
    { navn: "Ulikheter", om: "Når mange tall passer på en gang.", ferd: {
      "m8-ulikhet": "KM13305", "m8-ulikhet-los": "KM13305" } },
    { navn: "Funksjoner", om: "Situasjon, tabell, graf og formel, og veien mellom dem.", ferd: {
      "m8-funksjon": "KM13302 KM13306", "m8-linear": "KM13306", "m8-stigning": "KM13302 KM13306", "m8-representasjoner": "KM13306", "m8-sammenlikne": "KM13302 KM13306 KM13305" } },
    { navn: "Programmering", om: "Lag algoritmer i Python, test dem og gjør dem bedre.", ferd: {
      "m8-prog-lokker": "KM13300", "m8-prog-vilkar": "KM13300", "m8-prog-funksjon": "KM13300 KM13306", "m8-prog-feil": "KM13300" } },
    { navn: "Prosent", om: "Del, hel og endring i prosent.", ferd: { "m8-prosent": "" } },
    { navn: "Vinkler og areal", om: "Regn ut vinkler og areal av figurer.", ferd: { "m8-vinkler": "", "m8-areal": "" } },
    { navn: "Sannsynlighet og statistikk", om: "Sjanser, gjennomsnitt og diagrammer.", ferd: { "m8-sannsynlighet": "", "m8-statistikk": "" } }
  ]
});
