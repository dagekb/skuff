/* Mat og helse, 7. trinn: siste året før kompetansemålene etter 7. trinn skal være nådd (MHE01-02).
   Hvert kapittel lister ferdighetene og målene de øver på. Id-ene er faste: endres de, mister barnet stjernene. */
plan("mathelse", 7, {
  sett: ["mathelse-7"],
  kort: "Hele måltidet, fra plan til bord: lag mat som smaker, varer og passer for alle.",
  laere: [
    "planlegge et helt måltid, så alt er ferdig, trygt og varmt til samme tid",
    "velge riktig redskap, teknikk og metode, og regne om oppskrifter til flere eller færre",
    "smake til en rett med grunnsmakene, teste mat med sansene og legge den fint opp",
    "forklare hvilke matgrupper som gir hvilke næringsstoffer, og bruke kostrådene",
    "lese merker og pakninger, sammenligne varer og se hva reklamen prøver på",
    "bruke rester og råvarer smart og tenke på miljø, dyr, pris og folk når du velger",
    "forklare hvordan mat ble og blir tatt vare på i norsk og samisk mattradisjon",
    "lage et måltid fra en annen matkultur og gjøre plass til alle rundt bordet"
  ],
  ikke: [
    ["Lage tidsplan for flere retter og flere som jobber på hver sin stasjon", 8],
    ["Forstå faresonen, smitteveier og matforgiftning i dybden", 8],
    ["Vurdere kilder og finne ut hva kostrådene bygger på", 8],
    ["Kjemien i maten, som gluten, emulsjoner og karamellisering", 9],
    ["Lover for markedsføring, og hvordan forbrukere påvirker hva som selges", 9]
  ],
  uten: {},
  kap: [
    { navn: "Planlegg og lag maten", om: "Arbeidsplan, trygge rutiner, riktig metode og nok mat til alle.", tegn: ["mat", "kjokken"], ferd: { "mh7-arbeidsplan": "KM13625 KM13626", "mh7-tryggmat": "KM13625", "mh7-metoder": "KM13625", "mh7-porsjoner": "KM13626" } },
    { navn: "Smak og utseende", om: "Rett opp smaken, test med alle sansene, og legg opp mat som frister.", tegn: ["mat", "kjokken", "matvei"], ferd: { "mh7-balanse": "KM13627", "mh7-smaking": "KM13634", "mh7-anrette": "KM13634", "mh7-preferanser": "KM13627" } },
    { navn: "Mat kroppen har bruk for", om: "Matgrupper og næringsstoffer, kroppen i hverdagen og kostrådene i praksis.", tegn: ["mat", "kjokken", "matvei"], ferd: { "mh7-naring": "KM13628", "mh7-kroppen": "KM13628", "mh7-kosthold": "KM13629" } },
    { navn: "Varer og reklame", om: "Les merker og pakninger, sammenlign på nettet, og se gjennom reklamen.", tegn: ["mat", "matvei"], ferd: { "mh7-merking": "KM13629", "mh7-produkt": "KM13630", "mh7-reklame": "KM13630" } },
    { navn: "Kloke matvalg", om: "Klima, sesong og pris, og hvordan du bruker opp det du har.", tegn: ["mat", "kjokken", "matvei"], ferd: { "mh7-barekraftig": "KM13625 KM13629", "mh7-forbruk": "KM13631", "mh7-rester": "KM13631" } },
    { navn: "Tradisjoner og fellesskap", om: "Norske og samiske måter å ta vare på mat, og måltider fra mange kulturer.", tegn: ["mat", "kjokken", "matvei"], ferd: { "mh7-konservering": "KM13632", "mh7-raavarer": "KM13632", "mh7-kulturer": "KM13633", "mh7-fellesskap": "KM13633" } }
  ]
});
