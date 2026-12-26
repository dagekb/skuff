/* Planen for mat og helse på 1. trinn. Målene «etter 4. trinn» deles med 2., 3. og 4. trinn (plan/mathelse-4.js). */
plan("mathelse", 1, {
  sett: [],
  mot: "mathelse-4",
  kort: "Rene hender, trygt på kjøkkenet, mat i alle farger, smak og sanser, hyggelige måltider og hvor maten kommer fra.",
  laere: [
    "Vaske hendene som en kokk, og vite når det trengs.",
    "Gjøre meg klar for å lage mat: hår, ermer, ringer, forkle og hender.",
    "Kjenne igjen redskapene på kjøkkenet og vite hva de brukes til.",
    "Se hva som er varmt og skarpt, og vite når en voksen må være med.",
    "Kjenne navn på mange matvarer og sortere dem i grupper.",
    "Spise mange farger, og vite hva «fem om dagen» betyr.",
    "Kjenne smakene søtt, surt, salt og bittert.",
    "Bruke alle sansene når jeg smaker, og godta at vi liker ulike ting.",
    "Vite hva som er lurt å ha i matpakka, og hvordan vi får en fin matpause.",
    "Dekke bordet og være med på et hyggelig måltid.",
    "Vite at folk spiser på ulike måter, og at alle måtene er like bra.",
    "Fortelle hvor melk, egg, brød, fisk og grønnsaker kommer fra.",
    "Sortere matavfall, papir, plast, glass og metall etter maten."
  ],
  ikke: [
    ["Hva bakterier trenger for å vokse, og hvor i kjøleskapet maten skal ligge.", 2],
    ["Måle med dl, ss og ts.", 2],
    ["Følge en hel bildeoppskrift og øve på å røre, skrelle og rive.", 2],
    ["Hvilken del av planten vi spiser: rot, stilk, blad eller frø.", 2],
    ["Mat vi spiser på fest i ulike kulturer.", 2],
    ["Kutte trygt med kniv: bjørneklo og vippegrep.", 3],
    ["Den femte smaken, umami.", 3],
    ["Brødskalaen og de vanlige rådene om mat.", 3],
    ["Lese en oppskrift og velge rekkefølgen selv.", 4]
  ],
  uten: {},
  kap: [
    { navn: "Klar for kjøkkenet", om: "Rene hender, riktig redskap og trygge vaner.", tegn: ["mat", "kjokken"], ferd: {
      "mh1-haandvask": "KM13616",
      "mh1-kledd": "KM13616",
      "mh1-redskap": "KM13621",
      "mh1-trygt": "KM13616 KM13621" } },
    { navn: "Mat vi kjenner", om: "Navn, grupper og alle regnbuens farger.", tegn: ["mat", "kjokken", "matvei"], ferd: {
      "mh1-matvarer": "KM13617",
      "mh1-grupper": "KM13623",
      "mh1-regnbue": "KM13623" } },
    { navn: "Smak og sanser", om: "Smak, lukt, se, hør og kjenn på maten.", tegn: ["mat", "kjokken"], ferd: {
      "mh1-smaker": "KM13622",
      "mh1-sansene": "KM13622" } },
    { navn: "Vi spiser sammen", om: "Matpakka, et dekket bord og hyggelige måltider.", tegn: ["mat", "kjokken", "matvei"], ferd: {
      "mh1-matpakke": "KM13620 KM13623",
      "mh1-dekkebord": "KM13619",
      "mh1-sammen": "KM13619 KM13624" } },
    { navn: "Matens reise", om: "Fra jorda, dyret og havet til bordet, og hva vi gjør med restene.", tegn: ["mat", "kjokken", "matvei", "dyr"], ferd: {
      "mh1-hvorfra": "KM13617",
      "mh1-sortere": "KM13618" } }
  ]
});
