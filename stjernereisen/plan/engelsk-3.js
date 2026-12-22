/* Planen for engelsk, 3. trinn. Formatet står i js/plan.js. */
plan("engelsk", 3, {
  sett: [], mot: "engelsk-4",
  kort: "Nå begynner du å bruke engelsk på ordentlig: Du snakker med andre, leser små tekster og skriver egne setninger.",
  laere: [
    "Hilse, presentere deg og svare når noen spør deg om noe",
    "Be om hjelp og være høflig: please, thank you, excuse me, sorry",
    "Spørre med what, who, where, when, why og how",
    "Lydene bak bokstavene: korte vokaler, sh, ch, th, ee og oo",
    "Si, lese og skrive mange ord om familie, skole, mat, klær og vær",
    "Tallene til hundre, dagene, månedene og klokka (hel og halv)",
    "Lage flertall, og vite når det skal være a og an",
    "Bruke am, is og are, og fortelle hva noen kan og ikke kan",
    "Fortelle hvor ting er: in, on, under, behind, between",
    "Sette ordene i riktig rekkefølge i setninger og spørsmål",
    "Forstå små historier, skilt og beskjeder når du leser og lytter",
    "Skrive setninger, kort og små historier på engelsk",
    "Kjenne noen fester, rim og skikker fra engelskspråklige land"
  ],
  ikke: [
    ["Fortelle om det som skjedde i går (was, played, went)", 4],
    ["Quarter past, quarter to og minutter på klokka", 4],
    ["Tallene fra hundre til tusen", 4],
    ["Substantiv, verb og adjektiv på engelsk", 4],
    ["Bruke ordbok og oversetter på en lur måte", 4],
    ["Skrive lengre tekster med avsnitt på engelsk", 6]
  ],
  kap: [
    { navn: "Snakk sammen", om: "Hilse, spørre, svare, være høflig og fortelle hvordan du har det.", ferd: {
      "e3-hilse": "KM13342 KM13341", "e3-hoflig": "KM13341 KM13342", "e3-hjelp": "KM13341", "e3-folelser": "KM13342", "e3-sporreord": "KM13341 KM13342" } },
    { navn: "Lyder og bokstaver", om: "Alfabetet og lydene som gjør at du kan lese nye ord selv.", ferd: {
      "e3-alfabet": "KM13340 KM13343", "e3-lydrett": "KM13347 KM13340", "e3-sh-ch-th": "KM13340 KM13345", "e3-ee-oo": "KM13340 KM13345" } },
    { navn: "Ord rundt deg", om: "Familie, skole og mat, og ord som ligner på norske ord.", ferd: {
      "e3-familie": "KM13342 KM13347", "e3-skole": "KM13342 KM13354", "e3-mat": "KM13342 KM13347", "e3-likord": "KM13346 KM13348" } },
    { navn: "Tall, tid og vær", om: "Tall til hundre, dager, måneder, klokka, klær og vær.", ferd: {
      "e3-tall": "KM13354 KM13345", "e3-kalender": "KM13342 KM13345", "e3-klokka": "KM13342 KM13354", "e3-klar-ver": "KM13342 KM13354" } },
    { navn: "Bygg setninger", om: "Småordene og reglene som holder setningene sammen.", ferd: {
      "e3-flertall": "KM13345", "e3-er": "KM13345", "e3-kan": "KM13345 KM13342", "e3-prep": "KM13341 KM13345", "e3-setning": "KM13345" } },
    { navn: "Lytt, les og skriv", om: "Historier, rim, fester og dine egne tekster.", ferd: {
      "e3-lytt": "KM13354", "e3-les": "KM13349 KM13347 KM13348", "e3-rim": "KM13340 KM13350", "e3-fester": "KM13353 KM13350", "e3-skriv": "KM13352 KM13345" } }
  ]
});
