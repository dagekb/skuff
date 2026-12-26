/* Planen for musikk på 3. trinn. Målene «etter 4. trinn» deles med 4. trinn. */
plan("musikk", 3, {
  sett: [], mot: "musikk-4",
  kort: "Rytmer og toner på notelinjer, spille på stavspill, sanger og danser fra Norge, Sápmi og verden, lage egen musikk, og snakke om det du hører.",
  laere: [
    "Lese og klappe rytmer med ta, ti-ti, ta-a og ta-a-a-a, og telle riktig i pausene.",
    "Kjenne forskjell på to, tre og fire slag i takten.",
    "Vite hva notelinjer og G-nøkkel er, og lese tonene fra C til A.",
    "Spille små melodier på stavspill og piano, både etter noter og etter gehør.",
    "Synge med god pust og klar stemme, og holde tonen sammen med andre.",
    "Kjenne igjen norske folkeviser og sanger fra andre land, og vite hvor de kommer fra.",
    "Vite hva joik er, og hvem som joiker.",
    "Kjenne trinnene i en ringdans, og danse sammen med andre.",
    "Lage ostinat, små melodier og en beat, og fortelle hvordan jeg gjorde det.",
    "Sortere instrumenter i familier, og høre forskjell på dem.",
    "Beskrive musikk med ordene tempo, styrke og klang.",
    "Fortelle hvorfor vi har vuggesanger, marsjer og arbeidssanger."
  ],
  ikke: [
    ["Melodier i en hel oktav, og å spille på ukulele og blokkfløyte.", 4],
    ["Å synge i kanon og å spille sammen etter en dirigent.", 4],
    ["Å kjenne igjen formene ABA og rondo.", 4],
    ["Å lage en hel låt med flere spor.", 4],
    ["Dur og moll.", 4],
    ["Punkterte noter, kryss, b og akkorder.", 5]
  ],
  uten: {},
  kap: [
    { navn: "Rytmen i noter", om: "Lange og korte noter, pauser og takter.", tegn: ["musikk", "sanger"],
      ferd: { "mu3-noteverdier": "KM13718", "mu3-pauser": "KM13718", "mu3-taktart": "KM13718" } },
    { navn: "Toner på linjer", om: "Fem linjer, en G-nøkkel og tonene fra C til A.", tegn: ["musikk", "sanger"],
      ferd: { "mu3-notelinjer": "KM13718", "mu3-toner": "KM13718", "mu3-lese": "KM13718" } },
    { navn: "Spille og synge", om: "Stavspill, å spille etter gehør, og stemmen din.", tegn: ["musikk", "sanger", "instrumenter", "musikkliv"],
      ferd: { "mu3-stavspill": "KM13718", "mu3-gehor": "KM13718", "mu3-sang": "KM13716 KM13718" } },
    { navn: "Sanger og danser", om: "Folkeviser, sanger fra verden, samisk musikk og ringdans.", tegn: ["musikk", "sanger", "musikkliv"],
      ferd: { "mu3-norskesanger": "KM13716", "mu3-verdenssanger": "KM13716", "mu3-samisk": "KM13716", "mu3-ringdans": "KM13716" } },
    { navn: "Lag din egen musikk", om: "Mønstre som gjentas, egne melodier og din egen beat.", tegn: ["musikk", "instrumenter", "musikkliv"],
      ferd: { "mu3-ostinat": "KM13717", "mu3-komponere": "KM13717", "mu3-beat": "KM13717" } },
    { navn: "Lytte og snakke om musikk", om: "Hvem spiller, hvordan låter det, og hva bruker vi musikken til?", tegn: ["musikk", "instrumenter", "musikkliv", "sanger"],
      ferd: { "mu3-familier": "KM13719", "mu3-virkemidler": "KM13719", "mu3-hvorfor": "KM13720" } }
  ]
});
