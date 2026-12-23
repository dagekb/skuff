/* Planen for samfunnskunnskap på VG1 (fellesfaget samfunnskunnskap, SAK01-01). Den andre kursplanen på dette trinnet er Geografi. Historie kommer på VG2 og VG3.
   Alle ferdighetene ligger i fag/samfunn-11-sk.js (kapittel 1 til 3) og fag/samfunn-11-skb.js (kapittel 4 til 7). Formatet står i js/plan.js.
   Tall og lovregler er sjekket i desember 2026. Dette bør ses over når lovene endres: arbeidsmiljøloven, straffeloven, angrerettloven, stemmerett og aldersgrenser. */
plan("samfunn", 11, {
  kurs: "Samfunnskunnskap", navn: "Samfunnskunnskap", sett: ["samfunn-sk"],
  kort: "Hvordan samfunnet virker, og hvordan du kan mene noe om det: kilder og argumenter, identitet og grenser, penger, ulikhet, arbeidsliv, demokrati, makt og menneskerettigheter.",
  laere: [
    "Lage en problemstilling, velge metode og vurdere om en undersøkelse er til å stole på",
    "Kjenne igjen gode og dårlige argumenter, og legge fram syn du selv ikke deler",
    "Forklare hovedtankene i liberalisme, konservatisme, sosialisme og andre ideologier uten å ta parti",
    "Skrive en drøfting med flere syn og en konklusjon som bygger på det du har vist",
    "Forklare hvordan familie, venner, skole og medier former identiteten og selvbildet",
    "Vite hva samtykke betyr, hva loven sier om kropp og grenser, og hvem som kan hjelpe",
    "Holde orden på lån, renter, budsjett og rettigheter som forbruker",
    "Forklare hva styringsrenten er, hva som skjer i opp- og nedgangstider, og hva statsbudsjettet går til",
    "Se hvem som tjener på dataene dine, og hvordan de kan brukes og misbrukes",
    "Lese statistikk om ulikhet, og forklare hvordan ulikhet og utenforskap henger sammen",
    "Fortelle om majoritet og minoriteter i Norge og Sápmi uten stereotypier",
    "Kjenne grensene for ytringsfriheten og tiltak mot rasisme og hat",
    "Forklare den nordiske modellen og hva som utfordrer den",
    "Kjenne rettighetene dine på jobb",
    "Sammenligne politiske systemer og se ulike former for makt",
    "Forklare hva menneskerettighetene bygger på, og kjenne igjen brudd",
    "Undersøke en konflikt og hvem den rammer, og vurdere vekst mot livskvalitet og natur"
  ],
  ikke: [
    ["Hvordan de første byene, rikene og eneveldet vokste fram", 12],
    ["Demokratiet i antikken, sammenlignet med i dag", 12],
    ["Reformasjonen, kolonitiden og slavehandelen", 12],
    ["Opplysningstiden, revolusjonene og Grunnloven i 1814", 13],
    ["Fornorskingspolitikken i et langt historisk perspektiv", 13],
    ["Verdenskrigene, holocaust og den kalde krigen", 13]
  ],
  uten: {},
  kap: [
    { navn: "Undersøke og argumentere", om: "Metoder, kilder, argumenter og ideologier: verktøyene du trenger i resten av faget.", ferd: {
      "sf11s-metode": "KM464", "sf11s-argument": "KM464 KM476", "sf11s-ideologi": "KM476", "sf11s-drofting": "KM464 KM476 KM478" } },
    { navn: "Identitet, kropp og grenser", om: "Hvordan vi blir den vi er, hva samtykke betyr, og hva loven verner.", ferd: {
      "sf11s-sosialisering": "KM466", "sf11s-ungdom": "KM466 KM469 KM474", "sf11s-grenser": "KM468", "sf11s-lov": "KM468" } },
    { navn: "Penger, forbruk og data", om: "Økonomien din, det du kjøper, og sporene du legger igjen.", ferd: {
      "sf11s-privatokonomi": "KM469", "sf11s-forbruk": "KM469 KM474 KM479", "sf11s-spor": "KM474" } },
    { navn: "Likt og ulikt", om: "Forskjeller, fellesskap, kultur i Norge og Sápmi, og grensene for hva man kan si.", ferd: {
      "sf11s-ulikhet": "KM467", "sf11s-utenfor": "KM467 KM477", "sf11s-kultur": "KM465", "sf11s-sapmi": "KM465 KM472", "sf11s-ytring": "KM477" } },
    { navn: "Arbeid og velferd", om: "Den nordiske modellen, rettigheter på jobb og hva landet skal leve av.", ferd: {
      "sf11s-modell": "KM475", "sf11s-arbeidsliv": "KM475 KM473", "sf11s-naering": "KM473" } },
    { navn: "Demokrati og makt", om: "Valg, medborgerskap, styresett i andre land og hvem som egentlig bestemmer.", ferd: {
      "sf11s-styresett": "KM470", "sf11s-land": "KM470 KM471", "sf11s-makt": "KM471" } },
    { navn: "Rettigheter, konflikter og framtid", om: "Menneskerettigheter, uenighet i liten og stor skala, og hva som er et godt liv.", ferd: {
      "sf11s-menneskerett": "KM472", "sf11s-konflikt": "KM478", "sf11s-vekst": "KM479" } }
  ]
});
