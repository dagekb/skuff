/* Planen for skriving på 2. trinn. Sammen med 1. trinn og med lesing dekker den målene etter 2. trinn. */
plan("skriving", 2, {
  sett: ["norsk-2"],
  mot: "norsk-2",
  kort: "Du lærer de lure skrivemåtene, binder setninger sammen og lager egne tekster: kort, tegneserier og boktips.",
  laere: [
    "Høre om en vokal er lang eller kort.",
    "Skrive to like konsonanter når vokalen er kort, som i takk.",
    "Skrive ord med sj, skj, kj og ng.",
    "Huske stumme bokstaver, som i hund, farlig og hval.",
    "Skrive sammensatte ord i ett: snømann og fotball.",
    "Velge mellom en, ei og et, og skrive ord i flertall.",
    "Skrive navn med stor bokstav.",
    "Velge mellom punktum, spørsmålstegn og utropstegn.",
    "Skille mellom og og å.",
    "Binde setninger sammen med og, men, så og fordi.",
    "Vite at vi ofte sier ord på en annen måte enn vi skriver dem.",
    "Finne og rette feil i en tekst.",
    "Beskrive noe, så den som leser, ser det for seg.",
    "Skrive lister, kort, tegneserier, boktips og små fortellinger."
  ],
  ikke: [
    ["Å skrive om det som har skjedd, med riktig fortid: løp, sang og gikk.", 3],
    ["Å bøye ord i alle former: hund, hunden, hunder, hundene.", 3],
    ["Da og når.", 3],
    ["Komma når du ramser opp.", 3],
    ["Å dele en tekst i avsnitt.", 3],
    ["Å skrive på nynorsk.", 6]
  ],
  uten: {},
  kap: [
    { navn: "Lange og korte vokaler", om: "Én bokstav fra eller til kan gi et helt annet ord. Hør på vokalen!", ferd: {
      "s2-lang-kort": "KM14145 KM14146",
      "s2-dobbel": "KM14146 KM14148",
      "s2-tak-takk": "KM14148 KM14146" } },
    { navn: "Lure lyder", om: "Noen lyder har mange skrivemåter, og noen bokstaver er helt stille.", ferd: {
      "s2-sj": "KM14146 KM14145",
      "s2-kj": "KM14146 KM14145",
      "s2-ng": "KM14146 KM14145",
      "s2-stum-d": "KM14150 KM14146",
      "s2-stum-g": "KM14150 KM14146",
      "s2-stum-h": "KM14150 KM14146" } },
    { navn: "Ord som henger sammen", om: "Lim ord sammen, gjør dem til mange, og finn ut hva som skal ha stor bokstav.", ferd: {
      "s2-sammensatt": "KM14148",
      "s2-kjonn": "KM14148",
      "s2-flertall": "KM14148",
      "s2-navn": "KM14144" } },
    { navn: "Setninger", om: "Nå skal ordene bli til setninger som andre kan lese og forstå.", ferd: {
      "s2-tegn": "KM14144",
      "s2-og-aa": "KM14148 KM14150",
      "s2-tale": "KM14150",
      "s2-skrivav": "KM14147 KM14144",
      "s2-diktat": "KM14147 KM14144",
      "s2-bindeord": "KM14142 KM14143",
      "s2-finn-feil": "KM14147 KM14146" } },
    { navn: "Lag tekster", om: "Skriv til noen du er glad i, lag en tegneserie, eller finn på en helt ny historie.", ferd: {
      "s2-beskriv": "KM14143 KM14148",
      "s2-kort": "KM14147 KM14143",
      "s2-tegneserie": "KM14152 KM14144",
      "s2-tre-setninger": "KM14143 KM14147",
      "s2-boktips": "KM14151 KM14141 KM14142" } }
  ]
});
