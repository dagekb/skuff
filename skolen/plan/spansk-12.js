/* Planen for spansk, VG2. Formatet står i js/plan.js. Målene er kompetansemålene for fremmedspråk nivå II, som gjelder etter VG2. */
plan("spansk", 12, {
  sett: ["spansk-12"],
  kort: "Du lærer å si hva du ville gjort, gjengi hva andre har sagt, og argumentere i tale og skrift. Du leser nyheter, historie og litteratur på spansk, og gjør deg klar til eksamen på nivå II.",
  laere: [
    "Velge mellom konjunktiv og vanlig form, også etter {es:cuando, para que} og {es:aunque}",
    "Si hva du ville gjort hvis noe var annerledes: {es:si tuviera tiempo, viajaría}",
    "Forstå og bruke {es:si lo hubiera sabido …}",
    "Fortelle langt og sammenhengende med alle fortidene",
    "Gjengi hva andre har sagt, spurt om og bedt om",
    "Forstå avisspråk med {es:se vende} og {es:fue construido}",
    "Velge riktig tone i e-poster, søknader og samtaler",
    "Finne og rette feilene nordmenn ofte gjør",
    "Snakke og skrive om migrasjon, likestilling, klima, arbeid, økonomi og urfolk",
    "Lese nyheter og se hvem som forteller, og hvordan",
    "Gjøre rede for borgerkrigen, diktaturene og overgangen til demokrati",
    "Lese dikt og noveller, og presentere film og kunst med egen opplevelse",
    "Diskutere, være uenig og begrunne, også uten å ha forberedt deg",
    "Holde en presentasjon og svare på spørsmål",
    "Skrive artikler, leserinnlegg, noveller og formelle brev",
    "Vite hvordan skriftlig og muntlig eksamen på nivå II foregår"
  ],
  ikke: [],
  kap: [
    { navn: "Konjunktiven i bruk", om: "Når du skal bruke konjunktiv, og når du ikke skal det.", tegn: ["spansk"], ferd: {
      "es12-repaso": "KM12623 KM12620", "es12-cuando": "KM12623 KM12620", "es12-hensikt": "KM12623 KM12622", "es12-sokt": "KM12623 KM12619", "es12-mandato": "KM12619 KM12623" } },
    { navn: "Tenkte situasjoner og fortid", om: "Det som kunne ha skjedd, det som skjedde, og det noen sa.", tegn: ["spansk", "esbilder"], ferd: {
      "es12-subjimp": "KM12623", "es12-hvis": "KM12620 KM12623", "es12-hvishadde": "KM12620 KM12623", "es12-fortider": "KM12620 KM12622", "es12-sagt": "KM12620 KM12623" } },
    { navn: "Tone og stil", om: "Skrive og snakke så det passer til situasjonen.", tegn: ["spansk", "esbilder"], ferd: {
      "es12-pasiva": "KM12621 KM12623", "es12-serestar2": "KM12623 KM12620", "es12-bindeord2": "KM12622 KM12623", "es12-registro": "KM12622 KM12623", "es12-noyaktig": "KM12623 KM12626" } },
    { navn: "Samfunn og aktuelle saker", om: "Det folk diskuterer i Spania, i Latin-Amerika og her.", tegn: ["esbilder", "esverden", "kart"], ferd: {
      "es12-migracion": "KM12620 KM12624", "es12-igualdad": "KM12620 KM12624", "es12-clima": "KM12620 KM12618", "es12-trabajo": "KM12619 KM12622", "es12-economia": "KM12621 KM12624", "es12-pueblos": "KM12624 KM12620", "es12-noticias": "KM12621 KM12626" } },
    { navn: "Historien", om: "Borgerkrig, diktatur, revolusjon og veien til demokrati.", tegn: ["esbilder", "esverden", "kart"], ferd: {
      "es12-republica": "KM12624 KM12621", "es12-transicion": "KM12624 KM12621", "es12-dictaduras": "KM12624 KM12621", "es12-revoluciones": "KM12624 KM12621" } },
    { navn: "Litteratur, film og kunst", om: "Lese, se, tolke og fortelle hva du opplevde.", tegn: ["esbilder", "esverden", "kart"], ferd: {
      "es12-literatura": "KM12625 KM12621", "es12-poesia": "KM12625 KM12621", "es12-cuento": "KM12621 KM12625", "es12-cinearte": "KM12625 KM12620" } },
    { navn: "Klar for eksamen", om: "Lytte, diskutere, presentere, lese og skrive på eksamensnivå.", tegn: ["spansk", "esbilder", "esverden"], ferd: {
      "es12-lytt": "KM12618 KM12626", "es12-debate": "KM12619 KM12620", "es12-presentar": "KM12620 KM12625", "es12-lese": "KM12621 KM12624", "es12-skrive": "KM12622", "es12-bilde": "KM12622 KM12620", "es12-eksamen": "KM12622 KM12626" } }
  ]
});
