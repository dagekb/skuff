/* Plan for mat og helse, 2. trinn. Målene «etter 4. trinn» deles med 1., 3. og 4. trinn, og alle er øvd på når 4. trinn er ferdig. */
plan("mathelse", 2, {
  sett: [], mot: "mathelse-4",
  kort: "Rent kjøkken, mål og teknikker, bildeoppskrifter, smak, frokost, gård, fest og sortering.",
  laere: [
    "Forklare hvorfor vi vasker hendene, og hva bakterier er",
    "Sette maten på rett plass i kjøleskapet, fryseren og skapet",
    "Måle med desiliter, spiseskje og teskje",
    "Røre, vispe, skrelle, rive og dele, trygt og sammen med en voksen",
    "Følge en bildeoppskrift fra start til slutt",
    "Fortelle hvorfor vi smaker ulikt, og snakke vennlig om mat",
    "Sette sammen en frokost, og vite hva kroppen trenger når du er tørst",
    "Si hvilken del av planten vi spiser: rot, stilk, blad, blomst, frukt eller frø",
    "Følge melka og brødet hele veien fra gården til bordet",
    "Fortelle om mat til fest og høytid i flere kulturer",
    "Være med på å lage en god matpause for alle",
    "Ta passe mye mat, bruke rester og sortere i riktig dunk"
  ],
  ikke: [
    ["Bjørneklo og vippegrep når vi skjærer med kniv", 3],
    ["Gjærbakst, og hvorfor deigen hever", 3],
    ["Måle i gram og kilo", 3],
    ["Alle de fem grunnsmakene", 3],
    ["Brødskalaen og hvor grovt et brød er", 3],
    ["Norske råvarer gjennom året", 3],
    ["Alle kostrådene, og hvorfor vi har dem", 4],
    ["Vitaminer og mineraler", 6]
  ],
  uten: {},
  kap: [
    { navn: "Rent og kaldt", om: "Bakterier, håndvask og hvor maten bor", tegn: ["mat", "kjokken"], ferd: {
      "mh2-bakterier": "KM13616",
      "mh2-kjoleskap": "KM13616"
    } },
    { navn: "Kokkens triks", om: "Mål, røre, skrelle, rive og følge bilder", tegn: ["mat", "kjokken"], ferd: {
      "mh2-maal": "KM13621",
      "mh2-teknikker": "KM13621",
      "mh2-bildeoppskrift": "KM13621 KM13619"
    } },
    { navn: "Smak og gode måltider", om: "Smakslek, frokost og noe å drikke", tegn: ["mat", "kjokken", "matvei"], ferd: {
      "mh2-smakslek": "KM13622",
      "mh2-frokost": "KM13623 KM13619",
      "mh2-drikke": "KM13623"
    } },
    { navn: "Fra jord og gård", om: "Delene av planten, melka og brødet", tegn: ["mat", "kjokken", "matvei", "natur"], ferd: {
      "mh2-plantedeler": "KM13617 KM13623",
      "mh2-gaard": "KM13617"
    } },
    { navn: "Sammen rundt bordet", om: "Festmat fra mange kulturer, og matpausen på skolen", tegn: ["mat", "kjokken", "matvei"], ferd: {
      "mh2-festmat": "KM13624",
      "mh2-matpause": "KM13620"
    } },
    { navn: "Ta vare på maten", om: "Passe mye mat, gode rester og riktig dunk", tegn: ["mat", "kjokken", "matvei", "stoff"], ferd: {
      "mh2-takepassemengde": "KM13618",
      "mh2-dunkene": "KM13618"
    } }
  ]
});
