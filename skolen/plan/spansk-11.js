/* Planen for spansk, VG1. Formatet står i js/plan.js. Målene er kompetansemålene for fremmedspråk nivå II, som gjelder etter VG2. */
plan("spansk", 11, {
  mot: "spansk-12", sett: [],
  kort: "Du frisker opp det du kan, og lærer å snakke om framtida, drømmer, ønsker og tvil. Du leser lengre tekster, og blir kjent med mangfoldet i den spansktalende verden.",
  laere: [
    "Bruke nåtid og de tre fortidene riktig, også de uregelrette",
    "Snakke om framtida med {es:futuro}: {es:iré, tendremos, serán las ocho}",
    "Gi råd og være høflig med {es:condicional}: {es:me gustaría, yo que tú iría}",
    "Fortelle hva som hadde skjedd før noe annet: {es:ya había salido}",
    "Lage {es:presente de subjuntivo} og bruke det etter ønsker, følelser og tvil",
    "Si hva noen ikke skal gjøre: {es:no te preocupes}",
    "Sette sammen {es:me lo, te la} og {es:se lo}",
    "Binde setninger sammen med {es:que, quien, lo que, sin embargo} og {es:aunque}",
    "Snakke om hvem du er, helse, skole, reiser, skjermliv og det å flytte hjemmefra",
    "Samtale uten å ha forberedt deg, og redde deg ut når du mangler et ord",
    "Lese nyhetssaker, intervjuer, blogger og fortellinger",
    "Skrive fortellinger, meninger og e-poster med avsnitt og sammenheng",
    "Gjette ord ut fra delene de er laget av, og bruke ordbok, oversetter og KI kritisk",
    "Fortelle om mayaene, aztekerne, inkaene og det som lever videre etter dem",
    "Beskrive og tolke film, bildekunst og arkitektur, og si hva du selv opplevde"
  ],
  ikke: [
    ["Bruke konjunktiv etter {es:cuando, para que} og {es:busco … que}", 12],
    ["Si hva du ville gjort hvis noe var annerledes: {es:si tuviera tiempo, viajaría}", 12],
    ["Gjengi hva andre har sagt: {es:dijo que iba a venir}", 12],
    ["Drøfte samfunnsspørsmål og historie i lengre tekster", 12],
    ["Lese dikt og noveller og tolke virkemidlene", 12]
  ],
  kap: [
    { navn: "Inn igjen i spansken", om: "Alt du lærte på ungdomsskolen, samlet og satt i bruk igjen.", tegn: ["spansk", "esbilder"], ferd: {
      "es11-start": "KM12619 KM12623", "es11-fortid": "KM12620 KM12623", "es11-smaord": "KM12623 KM12622", "es11-uttale": "KM12623 KM12618" } },
    { navn: "Framtid, ønsker og høflighet", om: "Det som skal skje, det du ville gjort, og det som alt hadde skjedd.", tegn: ["spansk", "esbilder"], ferd: {
      "es11-futuro": "KM12620 KM12623", "es11-condicional": "KM12619 KM12623", "es11-siuno": "KM12620 KM12623", "es11-hadde": "KM12620 KM12623" } },
    { navn: "Konjunktiven", om: "Formen spansken bruker når noe er ønsket, følt eller usikkert.", tegn: ["spansk", "esbilder"], ferd: {
      "es11-subjform": "KM12623", "es11-onske": "KM12620 KM12623", "es11-folelse": "KM12620 KM12623", "es11-tvil": "KM12620 KM12623", "es11-ikkegjor": "KM12619 KM12623" } },
    { navn: "Bygge bedre setninger", om: "Små ord og faste uttrykk som får spansken til å henge sammen.", tegn: ["spansk", "esbilder"], ferd: {
      "es11-dobbel": "KM12623 KM12619", "es11-relativ": "KM12623 KM12622", "es11-perifrasis": "KM12623 KM12620", "es11-binde": "KM12622 KM12623", "es11-mengde": "KM12623 KM12619" } },
    { navn: "Liv og samfunn", om: "Ord og meninger om det som angår deg.", tegn: ["spansk", "esbilder", "esverden"], ferd: {
      "es11-identidad": "KM12619 KM12620", "es11-salud": "KM12619 KM12618", "es11-escuela": "KM12620 KM12621", "es11-viajar": "KM12619 KM12620", "es11-pantallas": "KM12620 KM12621", "es11-vivienda": "KM12620 KM12621" } },
    { navn: "Kunne bruke det", om: "Lytte, snakke, lese og skrive, også når du ikke har forberedt deg.", tegn: ["spansk", "esbilder"], ferd: {
      "es11-lytt": "KM12618 KM12626", "es11-samtale": "KM12619 KM12626", "es11-fortelle": "KM12620", "es11-lese": "KM12621 KM12626", "es11-skrive": "KM12622", "es11-laereord": "KM12626 KM12621" } },
    { navn: "Den spansktalende verden", om: "Landene, historien, tradisjonene, filmen og kunsten.", tegn: ["spansk", "esbilder", "esverden", "kart", "kunstverk"], ferd: {
      "es11-hispano": "KM12624 KM12623", "es11-regiones": "KM12624 KM12621", "es11-civilizaciones": "KM12624 KM12621", "es11-fiestas": "KM12624 KM12620", "es11-cine": "KM12625 KM12620", "es11-arte": "KM12625 KM12620" } }
  ]
});
