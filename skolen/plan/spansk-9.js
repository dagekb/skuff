/* Spansk, 9. trinn: det andre året på nivå I (fremmedspråk, FSP01-03).
   Målene er kompetansemålene etter 10. trinn (spansk-10): 9. trinn er midt på veien dit. */
plan("spansk", 9, {
  sett: [], mot: "spansk-10",
  kort: "Klar deg i hverdagen, i byen og på restaurant, og fortell hva du skal gjøre og hva som skjer akkurat nå.",
  laere: [
    "Fortelle om dagen din, hjemmet og hva du må hjelpe til med",
    "Spørre om veien, kjøpe billetter og klær, og forstå store tall",
    "Bestille på restaurant, og si hva som er galt med maten eller med deg selv",
    "Snakke om været, og avtale, takke ja og si nei",
    "Bøye verb som skifter vokal, refleksive verb og de vanligste uregelmessige",
    "Fortelle hva du skal gjøre med ir a, og hva du holder på med nå",
    "Velge mellom ser, estar og hay",
    "Si hvem som eier noe, og sammenlikne",
    "Holde en samtale i gang selv om du mangler ord",
    "Lese og skrive brev, meldinger og korte artikler",
    "Finne fram i Latin-Amerika, og fortelle om Mexico, musikk og mat"
  ],
  ikke: [["Fortelle om noe som har skjedd (fortid)", 10], ["De korte ordene for den, det og dem (lo, la, los, las)", 10], ["Gi råd og ordre i alle former (imperativ)", 10], ["Begrunne meninger i lengre tekster og på muntlig eksamen", 10], ["Historien til Spania og Latin-Amerika, og kunst og litteratur", 10]],
  kap: [
    { navn: "Hverdagen", om: "Dagen din, rommene hjemme og hvem som tar oppvasken.", tegn: ["spansk", "esbilder"], ferd: {
      "es9-dagen": "KM12610 KM12611", "es9-hus": "KM12611 KM12612", "es9-hjelpe": "KM12610 KM12613" } },
    { navn: "Ute i byen", om: "Finne fram, reise, handle og betale.", tegn: ["spansk", "esbilder"], ferd: {
      "es9-by": "KM12610 KM12611", "es9-vei": "KM12609 KM12610", "es9-transport": "KM12609 KM12612", "es9-klaer": "KM12610 KM12613", "es9-pris": "KM12609 KM12610" } },
    { navn: "Mat og helse", om: "Hos kelneren og hos legen.", tegn: ["spansk", "esbilder"], ferd: {
      "es9-restaurant": "KM12610 KM12612 KM12616", "es9-kropp": "KM12610 KM12611" } },
    { navn: "Vær og fritid", om: "Hva slags vær det er, og hva dere skal finne på.", tegn: ["spansk", "esbilder"], ferd: {
      "es9-vaer": "KM12609 KM12612", "es9-planer": "KM12610 KM12613" } },
    { navn: "Slik virker språket", om: "Verbene du trenger mest, og ordene som blandes oftest.", tegn: ["spansk", "esbilder"], ferd: {
      "es9-vokalskifte": "KM12614", "es9-uregel": "KM12614", "es9-refleksiv": "KM12611 KM12614", "es9-framtid": "KM12613 KM12614", "es9-gerundio": "KM12611 KM12614", "es9-serestar": "KM12614 KM12615", "es9-hay": "KM12614", "es9-eie": "KM12614", "es9-sammenlign": "KM12613 KM12614" } },
    { navn: "Lese, lytte, snakke og skrive", om: "Hele tekster og samtaler, og triks for når du står fast.", tegn: ["spansk", "esbilder"], ferd: {
      "es9-lytt": "KM12609 KM12615", "es9-samtale": "KM12610 KM12615", "es9-snakk": "KM12610 KM12611", "es9-lese": "KM12612 KM12615", "es9-skrive": "KM12613 KM12615" } },
    { navn: "Der de snakker spansk", om: "Naturen, historien, musikken og maten.", tegn: ["spansk", "esbilder", "kart", "musikkliv"], ferd: {
      "es9-latin": "KM12612 KM12616", "es9-mexico": "KM12612 KM12616 KM12617", "es9-musikk": "KM12612 KM12617", "es9-matkultur": "KM12612 KM12616" } }
  ]
});
