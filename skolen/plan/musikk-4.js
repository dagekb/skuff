/* Planen for musikk på 4. trinn. Her nås kompetansemålene «etter 4. trinn» (MUS01-02), som 3. trinn har begynt på.
   Id-ene er faste: endres de, mister barnet stjernene. */
plan("musikk", 4, {
  sett: ["musikk-4"],
  kort: "Les melodier i en hel oktav, spill ukulele, blokkfløyte og trommer, syng i kanon, dans, bygg egne låter i lag, og finn ord for det du hører.",
  laere: [
    "Lese og spille melodier med tonene fra C til høy C.",
    "Ta grepene C, Am, F og G på ukulele, og bytte mellom dem.",
    "Spille tonene H, A, G, E og D på blokkfløyte.",
    "Spille en grunnbeat med basstromme, skarptromme og hi-hat.",
    "Følge en dirigent, telle takter og spille min egen stemme sammen med andre.",
    "Synge i kanon med to eller flere grupper.",
    "Danse rekkedans, reinlender og linjedans, og forklare trinnene til andre.",
    "Fortelle om hardingfele, slåtter, samisk musikk og musikk fra flere land.",
    "Kjenne igjen formene ABA og rondo, og finne vers og refreng.",
    "Lage en låt i lag med rytme, bass, akkorder og melodi, også på skjerm.",
    "Planlegge, øve smart, gi gode råd og fortelle hvordan låta ble til.",
    "Fylle ut et lytteskjema, og skille mellom det alle kan høre og det jeg mener.",
    "Høre forskjell på dur og moll.",
    "Forklare hva musikk gjør på fest, i film, på kamp og i sorg, og hvorfor sanger betyr noe for oss."
  ],
  ikke: [
    ["Sekstendeler, punkterte noter, kryss og b ved nøkkelen.", 5],
    ["Akkorder på piano og gitar, og å synge tostemt.", 5],
    ["Å ta opp og klippe egne lyder, og å kjenne til flere komponister.", 5],
    ["Å improvisere, og å spille bass i band.", 6],
    ["Skalaer og intervaller med navn.", 6]
  ],
  uten: {},
  kap: [
    { navn: "Les og spill", om: "En hel oktav på notelinjene, ukulele, blokkfløyte og trommer.", tegn: ["musikk", "instrumenter", "musikkliv"],
      ferd: { "mu4-lese": "KM13718", "mu4-ukulele": "KM13718", "mu4-blokkfloyte": "KM13718", "mu4-trommer": "KM13718 KM13717" } },
    { navn: "Spill sammen", om: "Følg dirigenten, tell takter og syng i kanon.", tegn: ["musikk", "instrumenter", "sanger"],
      ferd: { "mu4-samspill": "KM13718", "mu4-kanon": "KM13718 KM13716" } },
    { navn: "Sang, dans og musikk fra mange steder", om: "Dansetrinn, feler, joik og rytmer fra hele verden.", tegn: ["musikk", "instrumenter", "musikkliv", "sanger"],
      ferd: { "mu4-danser": "KM13716", "mu4-folkemusikk": "KM13716", "mu4-samisk": "KM13716", "mu4-verden": "KM13716" } },
    { navn: "Lag din egen musikk", om: "Form, lag på lag, musikk på skjerm og veien fra idé til konsert.", tegn: ["musikk", "musikkliv", "sanger"],
      ferd: { "mu4-form": "KM13717 KM13719", "mu4-lagelaat": "KM13717", "mu4-digitalt": "KM13717", "mu4-prosess": "KM13717 KM13719" } },
    { navn: "Lytt og forstå", om: "Vær lyttedetektiv, hør dur og moll, og finn ut hva musikk gjør med oss.", tegn: ["musikk", "instrumenter", "musikkliv", "sanger"],
      ferd: { "mu4-lytteskjema": "KM13719", "mu4-durmoll": "KM13719", "mu4-sammenhenger": "KM13720", "mu4-mening": "KM13720" } }
  ]
});
