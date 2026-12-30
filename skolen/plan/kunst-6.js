/* Kunst og håndverk, 6. trinn. Målene er felles for 5.–7. trinn (KHV01-02). Trinnet bygger videre på 5. trinn med ettpunktsperspektiv, portrett, abstrakt kunst,
   metall og tekstilfarge, bruer, infografikk, reklame og skrift, duodji, og animasjon og kunst som reagerer. 7. trinn går videre med bildeanalyse, topunktsperspektiv og KI-bilder. */
plan("kunst", 6, {
  sett: [], mot: "kunst-7", kort: "Tegne rom og ansikter, abstrakt kunst, skrift og reklame, metall og batikk, bruer, duodji, animasjon og sensorer.",
  laere: [
    "Tegne rom og gater med ett forsvinningspunkt, og tegne portrett",
    "Bruke kontraster, farger og symboler så bildet sier det du vil",
    "Forstå hva abstrakt kunst er, og lage din egen",
    "Lage skrift, plakat og infografikk som er lett å forstå, og gjennomskue reklame",
    "Forme metalltråd, farge stoff og bygge bruer som bærer",
    "Fortelle om duodji i dag, og bruke gamle mønstre på en ny og respektfull måte",
    "Vurdere hvor lenge en ting varer, og løse et designoppdrag for en annen",
    "Lage animasjon, modeller og kunst som reagerer på lys og berøring",
    "Se når bilder viser alle i en gruppe som like"
  ],
  ikke: [
    ["Topunktsperspektiv", 7], ["Bildeanalyse i fire steg", 7], ["Redigerte bilder og bilder laget med KI", 7], ["Sy klær etter mønster", 7], ["Mote og klima", 7], ["Være kurator for en utstilling", 7], ["Lage en hel kampanje", 7],
    ["Kjønn, kropp og reklame i dybden", 8]
  ],
  uten: {},
  kap: [
    { navn: "Tegne rom og ansikt", om: "Få en flate til å se dyp ut, bruk kontraster, og fang et uttrykk.", tegn: ["kunst", "kunstverk"], ferd: { "kh6-ettpunkt": "KM13539", "kh6-kontraster": "KM13539 KM13541", "kh6-portrett": "KM13539" } },
    { navn: "Kunst som sier noe", om: "Bilder uten ting, tegn med mening og bilder av folk.", tegn: ["kunst", "kunstverk", "design"], ferd: { "kh6-abstrakt": "KM13540", "kh6-symboler": "KM13540", "kh6-stereotypier": "KM13543" } },
    { navn: "Skrift, tall og reklame", om: "Bilder som skal forklare, varsle eller selge.", tegn: ["kunst", "kunstverk"], ferd: { "kh6-skrift": "KM13541", "kh6-infografikk": "KM13541", "kh6-reklame": "KM13541" } },
    { navn: "Metall, farge og bruer", om: "Bøy tråd, farg stoff, og finn ut hva som bærer mest.", tegn: ["handverk", "design", "kunst"], ferd: { "kh6-metall": "KM13534", "kh6-tekstilfarge": "KM13534", "kh6-bruer": "KM13536" } },
    { navn: "Tradisjon og levetid", om: "Duodji, gamle mønstre i nye ting, og hva som får en ting til å vare.", tegn: ["design", "handverk", "kunst", "kunstverk"], ferd: { "kh6-duodji": "KM13542", "kh6-kulturarv": "KM13542", "kh6-levetid": "KM13535" } },
    { navn: "Design, film og kode", om: "Løs et oppdrag, bygg en modell, og få bilder til å bevege seg og svare.", tegn: ["design", "kunst"], ferd: { "kh6-designoppdrag": "KM13538", "kh6-modell": "KM13537", "kh6-animasjon": "KM13544 KM13537", "kh6-interaktiv": "KM13544" } }
  ]
});
