/* Planen for engelsk, førskole. Formatet står i js/plan.js. */
plan("engelsk", 0, {
  sett: [], mot: "engelsk-2",
  kort: "Her møter du engelsk for første gang. Du lytter, ser på bilder, gjør bevegelser og lærer de første ordene. Du trenger ikke kunne lese.",
  laere: [
    "Si hei, ha det, takk og god natt på engelsk",
    "Kjenne igjen fargene når du hører dem",
    "Telle til ti på engelsk",
    "Si hva dyrene heter, og hva de «sier» på engelsk",
    "Peke på nese, hånd, mage og andre deler av kroppen",
    "Si hvem som er i familien",
    "Kjenne igjen ord for mat, drikke og leker",
    "Gjøre det du hører: hopp, klapp, sett deg, stopp",
    "Fortelle at du er glad, lei deg, trøtt eller sulten",
    "Høre at mange engelske ord likner på norske"
  ],
  ikke: [
    ["Telle til tjue på engelsk", 1],
    ["Si hva du heter, og spørre hva andre heter", 1],
    ["Alfabetet og bokstavlydene på engelsk", 1],
    ["Lese korte engelske ord", 1],
    ["Lese og skrive hele setninger på engelsk", 2],
    ["Lese små engelske fortellinger", 2]
  ],
  kap: [
    { navn: "Hello!", om: "De første ordene: hilse, takke og fortelle hvordan du har det.", ferd: { "e0-hei": "KM13332", "e0-likt": "KM13335", "e0-folelser": "KM13333" } },
    { navn: "Farger og tall", om: "Farger, tall til ti og ord som er motsatt av hverandre.", ferd: { "e0-farger": "KM13333", "e0-tall": "KM13333", "e0-stor": "KM13333" } },
    { navn: "Dyr og mennesker", om: "Dyrene, familien og kroppen.", ferd: { "e0-dyr": "KM13333", "e0-dyrelyder": "KM13335 KM13337", "e0-familie": "KM13333", "e0-kroppen": "KM13332 KM13333" } },
    { navn: "Mat, lek og bevegelse", om: "Ord du trenger når du spiser, leker og beveger deg.", ferd: { "e0-mat": "KM13332 KM13333", "e0-leker": "KM13333", "e0-bevegelse": "KM13332" } }
  ]
});
