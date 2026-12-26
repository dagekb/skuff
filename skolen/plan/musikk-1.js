/* Læringsportalen Skolen: plan for musikk på 1. trinn. Læreplanen har mål først etter 2. trinn, så her øver vi mot dem. */
plan("musikk", 1, {
  sett: [], mot: "musikk-2",
  kort: "Lytte til lyder, klappe pulsen, lage rytmer, synge, danse og lage lyder til historier.",
  laere: [
    "Høre forskjell på sterkt og svakt, raskt og langsomt, lyst og mørkt, langt og kort.",
    "Finne pulsen i musikken, og klappe, gå og tromme til den.",
    "Herme rytmer med ta og ti-ti, og si og klappe ord.",
    "Kjenne igjen et mønster, fortsette på det og lage mitt eget.",
    "Synge sanger, og kjenne igjen melodien uten ord.",
    "Være med på sangleker og ringleker, og ta med alle.",
    "Danse til musikken, og lage en liten dans.",
    "Vite hva mange instrumenter heter, og kjenne dem igjen på lyden.",
    "Bruke stemmen på mange måter, og ta vare på stemmen og ørene.",
    "Lage lyder til en historie.",
    "Fortelle hva musikken får meg til å tenke på, og godta at andre hører noe annet."
  ],
  ikke: [
    ["Pauser, lange slag (ta-a) og rytmetegn.", 2],
    ["Takt: marsj i to og vals i tre.", 2],
    ["Spille melodier på stavspill.", 2],
    ["Vers og refreng, og deler som er like og ulike.", 2],
    ["Noter på linjer.", 3],
    ["Instrumentfamiliene.", 3],
    ["Joik og samisk musikk.", 3]
  ],
  uten: {},
  kap: [
    { navn: "Lytt og lag lyd", om: "Lyder rundt oss, stemmen, og sterkt, svakt, lyst, mørkt, langt og kort.", tegn: ["musikk", "instrumenter", "musikkliv", "sanger"],
      ferd: { "mu1-lydjakt": "KM13713", "mu1-stemmen": "KM13713 KM13714", "mu1-sterksvak": "KM13714", "mu1-lysmork": "KM13714", "mu1-langkort": "KM13714" } },
    { navn: "Puls og rytme", om: "Finn pulsen, og herm og lag rytmer.", tegn: ["musikk", "instrumenter", "musikkliv", "sanger"],
      ferd: { "mu1-puls": "KM13714", "mu1-tempo": "KM13714", "mu1-ekko": "KM13713 KM13714", "mu1-monster": "KM13713" } },
    { navn: "Syng, lek og dans", om: "Sanger, sangleker og dans til musikken.", tegn: ["musikk", "instrumenter", "musikkliv", "sanger"],
      ferd: { "mu1-sanger": "KM13712", "mu1-sangleker": "KM13712", "mu1-bevegelse": "KM13712 KM13715" } },
    { navn: "Instrumenter og historier", om: "Hvordan instrumentene låter, og hva musikken forteller.", tegn: ["musikk", "instrumenter", "musikkliv"],
      ferd: { "mu1-instrumenter": "KM13714", "mu1-stemning": "KM13715", "mu1-lydfortelling": "KM13713 KM13715" } }
  ]
});
