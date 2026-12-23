/* Planen for KRLE på 5. trinn. Formatet står i OPPSKRIFT.md, og målene i maal.js (kompetansemålene etter 7. trinn). */
plan("krle", 5, {
  sett: [], mot: "krle-7",
  kort: "5. trinn er det første av tre mot målene etter 7. trinn. Her går vi grundigere inn i religionene: tro, tekster, etikk, praksis og mangfold. Vi begynner med hvordan Norge ble kristent, og med kristendommen, og går videre til islam, jødedom og buddhisme. Så lærer du å bruke tekster og ting som kilder, fagord som monoteisme og livssyn, og verktøyene til filosofene. Sokrates viser hvordan man spør, og du øver på å begrunne i dilemmaer.",
  laere: [
    "Fortelle hvordan Norge ble kristent, og hvilke kilder vi har",
    "Forklare hva mange kristne tror på, og hva som skjer i en gudstjeneste",
    "Forklare hva de ti bud og nestekjærlighet betyr i kristen etikk",
    "Forklare de fem søylene i islam og hva Koranen er",
    "Forklare hva Toraen, pakten og sabbaten betyr i jødedommen",
    "Forklare de fire edle sannhetene og den åttedelte veien i buddhismen",
    "Bruke hellige tekster, kunst og gjenstander som kilder",
    "Sammenligne en fortelling som finnes i flere religioner",
    "Bruke fagord som monoteisme, ateist, ritual, hellig og livssyn riktig",
    "Sammenligne hvordan folk markerer fødsel, det å bli stor, bryllup og død",
    "Skille mellom påstand og begrunnelse, og finne moteksempler",
    "Forklare hvem Sokrates var, og bruke spørsmålene hans selv",
    "Se et dilemma fra flere sider og si hva et argument bygger på"
  ],
  ikke: [
    ["Reformasjonen og hvordan Norge ble luthersk", 6],
    ["Samisk religion og de nasjonale minoritetene", 6],
    ["Hinduismen, sikhismen og humanismen grundig", 6],
    ["Ulike kristne kirker og retninger i de andre religionene", 6],
    ["Aristoteles og dygdene", 6],
    ["Menneskerettighetene og religionsfriheten i dybden", 7],
    ["De fire etiske retningene med navn og filosofer", 8]
  ],
  uten: {},
  kap: [
    { navn: "Kristendommen", om: "Kristningen av Norge, troen, høytidene og nestekjærligheten", tegn: ["tro", "kart"], ferd: {
      "kr5-norgekristnes": "KM14599",
      "kr5-kristendom": "KM14601",
      "kr5-kristenetikk": "KM14601" } },
    { navn: "Tre verdensreligioner", om: "Islam, jødedom og buddhisme fra innsiden", tegn: ["tro", "kart"], ferd: {
      "kr5-islam": "KM14609",
      "kr5-jodedom": "KM14609",
      "kr5-buddhisme": "KM14609" } },
    { navn: "Kilder, fagord og livets dager", om: "Å lese tekster og ting, og ordene du trenger", tegn: ["tro"], ferd: {
      "kr5-tekster": "KM14600",
      "kr5-begreper": "KM14607",
      "kr5-overgang": "KM14601 KM14609" } },
    { navn: "Filosofi og etikk", om: "Verktøyene, Sokrates og de vanskelige valgene", tegn: ["tro"], ferd: {
      "kr5-tenke": "KM14602",
      "kr5-sokrates": "KM14611",
      "kr5-dilemma": "KM14604" } }
  ]
});
