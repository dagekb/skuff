/* Læringsportalen Skolen: plan for musikk på 2. trinn. Læreplanen har mål etter 2. trinn, og her er alle med. */
plan("musikk", 2, {
  sett: ["musikk-2"],
  kort: "Lese og klappe rytmer, spille små melodier, høre form, klang og styrke, synge, leke og danse, og fortelle om musikken.",
  laere: [
    "Lese, klappe og lage rytmer med ta, ti-ti, ta-a og pause.",
    "Høre om musikken går i to eller i tre, og kjenne hvilket slag som er tyngst.",
    "Høre om tonene går opp, ned eller blir på samme sted, og spille små melodier.",
    "Gå opp og ned på tonetrappa fra C til G.",
    "Høre når musikken blir sterkere, svakere, eller skifter brått.",
    "Kjenne igjen deler som er like og ulike, og finne vers og refreng.",
    "Høre forskjell på tre, metall, skinn, strenger og luft.",
    "Spille sammen: melodi, bordun og rytme på likt.",
    "Synge flere sanger og kjenne dem igjen på melodien.",
    "Være med på sangleker og danser, og lære bort en regel.",
    "Lage en liten melodi og en trommerytme, og svare når musikken spør.",
    "Fortelle hva musikken ligner på og hva den får meg til å føle, og si hvorfor."
  ],
  ikke: [
    ["Notelinjer, G-nøkkel og hva notene heter.", 3],
    ["Noteverdiene med navn, som halvnote og fjerdedelsnote.", 3],
    ["Forte og piano, med tegnene f og p.", 3],
    ["Å lage beat med lydspor, og ostinat.", 3],
    ["Joik og samisk musikk.", 3],
    ["Å spille ukulele og blokkfløyte.", 4],
    ["Kanon, der vi synger det samme, men begynner hver for oss.", 4],
    ["Dur og moll.", 4]
  ],
  uten: {},
  kap: [
    { navn: "Rytmer og takt", om: "Klapp, les og lag rytmer, og hør om vi teller til to eller til tre.", tegn: ["musikk", "instrumenter", "musikkliv", "sanger"],
      ferd: { "mu2-rytmer": "KM13714", "mu2-takt": "KM13714", "mu2-trommerytme": "KM13713 KM13714" } },
    { navn: "Toner og melodi", om: "Opp og ned på tonetrappa, og små melodier du spiller og lager selv.", tegn: ["musikk", "instrumenter", "musikkliv", "sanger"],
      ferd: { "mu2-melodi": "KM13714", "mu2-tonetrapp": "KM13714", "mu2-sammen": "KM13712 KM13714", "mu2-lagmelodi": "KM13713" } },
    { navn: "Hvordan musikken høres ut", om: "Sterkt og svakt, ulik klang, og deler som kommer igjen.", tegn: ["musikk", "instrumenter", "musikkliv", "sanger"],
      ferd: { "mu2-dynamikk": "KM13714", "mu2-klang": "KM13714", "mu2-form": "KM13714" } },
    { navn: "Syng, lek og dans", om: "Sanger, sangleker og danser vi gjør sammen.", tegn: ["musikk", "musikkliv", "sanger"],
      ferd: { "mu2-sanger": "KM13712", "mu2-sangleker": "KM13712", "mu2-danser": "KM13712" } },
    { navn: "Fortell med musikk", om: "La musikken spørre og svare, og finn ord for det du hører.", tegn: ["musikk", "instrumenter", "sanger"],
      ferd: { "mu2-svar": "KM13713", "mu2-musikkbilder": "KM13715", "mu2-ord": "KM13714 KM13715" } }
  ]
});
