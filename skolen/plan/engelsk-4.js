/* Planen for engelsk, 4. trinn. Formatet står i js/plan.js. */
plan("engelsk", 4, {
  sett: ["engelsk-4"],
  kort: "Nå klarer du deg på engelsk! Du kjøper noe i butikken, forteller hva du gjorde i går, leser ordentlige tekster og skriver dine egne.",
  laere: [
    "Holde i gang en samtale, og vite hva som passer å svare",
    "Klare deg i butikken, på kafé og når du skal finne veien",
    "Skrive e-poster og meldinger, og bruke nettet trygt og lurt",
    "Stum e, bokstaver som ikke høres, og ord som høres like ut",
    "Mange flere ord om hjem, fritid, kropp, yrker og natur",
    "Tall til tusen, datoer og klokka med minutter",
    "Kjenne igjen substantiv, verb, adjektiv og pronomen i tekster",
    "Bruke -s, -ing og fortid: she plays, she is playing, she played, og noen vanlige verb som blir helt annerledes: went, saw, had",
    "Fortelle hvem som eier noe (my, your, Ella's), og lage spørsmål og nektelser",
    "Sammenligne dyr og ting med korte ord: bigger, the biggest",
    "Bruke ordbok, og velge den riktige betydningen av et ord",
    "Forstå ukjente ord ved hjelp av ordene rundt",
    "Lese fortellinger, fakta, menyer, programmer og e-poster",
    "Skrive små tekster om deg selv, meningene dine og historier du finner på",
    "Fortelle om livet i engelskspråklige land og i Norge, og om ord som er felles for mange språk"
  ],
  ikke: [
    ["Dele en lengre tekst inn i avsnitt på engelsk", 6],
    ["Har gjort: I have seen, she has eaten", 7],
    ["Setningsledd: subjekt, verbal og objekt på engelsk", 6],
    ["Mange flere uregelmessige verb i fortid (told, felt, broke)", 6],
    ["Fortelle om planer og framtid med going to og will", 6],
    ["Eieform når eierne er flere: the girls' room", 6],
    ["Sammenligne med more og most: more exciting", 6],
    ["Vurdere om en nettside på engelsk er til å stole på", 6],
    ["Mer om urfolk og historie i landene der de snakker engelsk", 7],
    ["Skrive tekster der du argumenterer for en mening, i flere avsnitt", 7]
  ],
  kap: [
    { navn: "Snakk sammen", om: "Samtaler, butikk og kafé, finne veien og skrive til hverandre på nettet.", ferd: {
      "e4-samtale": "KM13342 KM13341", "e4-butikk": "KM13341 KM13342", "e4-vei": "KM13341 KM13354", "e4-nett": "KM13351 KM13342 KM13349" } },
    { navn: "Lyd og stavemåte", om: "Hvorfor staves ordene slik? Mønstre, stumme bokstaver og ord du møter overalt.", ferd: {
      "e4-stum-e": "KM13340 KM13345", "e4-lydhus": "KM13340 KM13345", "e4-lumske": "KM13340 KM13345", "e4-vanlige-ord": "KM13347 KM13345" } },
    { navn: "Ord rundt deg", om: "Hjemmet, fritida, kroppen, yrkene og naturen.", ferd: {
      "e4-hjem": "KM13342 KM13347", "e4-fritid": "KM13342", "e4-helse": "KM13342 KM13341", "e4-yrker": "KM13342 KM13348", "e4-natur": "KM13347 KM13345" } },
    { navn: "Tall og tid", om: "Tall til tusen, datoer, klokka og timeplaner.", ferd: {
      "e4-tall": "KM13354 KM13345", "e4-klokka": "KM13342 KM13354" } },
    { navn: "Slik er språket bygd", om: "Ordklassene og reglene som gjør at setningene dine blir riktige.", ferd: {
      "e4-ordklasser": "KM13344", "e4-ordjakt": "KM13344 KM13349", "e4-har-s": "KM13345", "e4-ing": "KM13345", "e4-fortid": "KM13345", "e4-eie": "KM13345 KM13341", "e4-sporsmal": "KM13345 KM13341" } },
    { navn: "Finn ut og forstå", om: "Ordboka, ukjente ord, fortellinger, fakta og lytting.", ferd: {
      "e4-ordbok": "KM13343 KM13351 KM13344", "e4-sammenheng": "KM13348", "e4-les": "KM13349 KM13348 KM13350", "e4-fakta": "KM13349 KM13347 KM13348", "e4-lytt": "KM13354 KM13342" } },
    { navn: "Verden og deg", om: "Land og skikker, ord på reise og dine egne tekster.", ferd: {
      "e4-land": "KM13353 KM13350", "e4-ordreise": "KM13346", "e4-skriv": "KM13352 KM13345" } }
  ]
});
