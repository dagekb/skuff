/* Planen for KRLE på 7. trinn. Formatet står i OPPSKRIFT.md, og målene i maal.js (kompetansemålene etter 7. trinn). */
plan("krle", 7, {
  sett: ["krle-7"],
  kort: "På 7. trinn samler vi trådene. Du følger tro og livssyn i Norge gjennom tusen år, også fornorskingen og kampen for religionsfrihet. Du lærer mer om hvordan folk lever med troen sin, og hvorfor to i samme religion kan gjøre det ulikt. Så tenker du som en filosof: Du prøver argumenter, møter kjente tenkere, og bruker dem på vanskelige valg og på klodens framtid.",
  laere: [
    "Fortelle hvordan tro og livssyn i Norge har endret seg fra vikingtiden til i dag",
    "Forklare hva fornorskingen gjorde med samer, kvener og andre minoriteter",
    "Forklare hva religionsfrihet er, og hvor grensen går mellom kritikk og hat",
    "Sammenligne bønn, høytider, mat og regler i flere religioner og livssyn",
    "Vise at det er forskjeller innenfor kristendom, islam og andre tradisjoner",
    "Bruke fagord som ritual, dogme, sekulær og hellig riktig",
    "Bruke tekster, bygninger og ting som kilder til kulturarven",
    "Forklare ulike syn på barndom, familie og samliv, og hvilke rettigheter barn har",
    "Undersøke om et argument holder, og finne vanlige tankefeil",
    "Forklare en tanke fra Sokrates, Aristoteles, Kant, Mill og andre tenkere",
    "Forklare etiske ideer fra blant andre Jesus, Buddha, Guru Nanak og Gandhi",
    "Se på et dilemma fra fire sider: plikten, følgene, hvem du vil være, og den som trenger deg",
    "Snakke om livets store spørsmål, levekår og klodens framtid med gode grunner"
  ],
  ikke: [
    ["Dydsetikk, pliktetikk og konsekvensetikk med teorinavn", 8],
    ["Kant og Mill i dybden", 9],
    ["Nye religiøse bevegelser og religion i mediene", 9],
    ["Hvordan religion har vært med på å endre samfunn i verden", 10]
  ],
  uten: {},
  kap: [
    { navn: "Tro i Norge gjennom tusen år", om: "Fra norrøn tro til mange livssyn, og kampen for friheten til å tro", tegn: ["tro", "kart"], ferd: {
      "kr7-historie": "KM14599 KM14600",
      "kr7-fornorsking": "KM14599 KM14608",
      "kr7-rettigheter": "KM14608" } },
    { navn: "Å leve med en tro eller et livssyn", om: "Hva folk gjør, hvilke regler de følger, og hvorfor de gjør det ulikt", tegn: ["tro"], ferd: {
      "kr7-praksis": "KM14601 KM14609 KM14610",
      "kr7-normer": "KM14601 KM14609 KM14603",
      "kr7-innenfor": "KM14610 KM14607" } },
    { navn: "Ord, tekster og ting", om: "Fagordene, og hva gamle bøker, bygninger og gjenstander kan fortelle", tegn: ["tro"], ferd: {
      "kr7-fagord": "KM14607",
      "kr7-kulturarv": "KM14600 KM14599" } },
    { navn: "Barn og familie", om: "Oppvekst, familier og samliv før og nå", tegn: ["tro"], ferd: {
      "kr7-barndom": "KM14606 KM14608",
      "kr7-samliv": "KM14606" } },
    { navn: "Tenk som en filosof", om: "Argumenter som holder, kjente tenkere og forbilder med gode ideer", tegn: ["tro"], ferd: {
      "kr7-filosofisk": "KM14602",
      "kr7-filosofer": "KM14611 KM14602",
      "kr7-etiskeideer": "KM14603" } },
    { navn: "Store valg og store spørsmål", om: "Dilemmaer, meningen med livet og framtiden for kloden", tegn: ["tro"], ferd: {
      "kr7-dilemmaer": "KM14604 KM14611",
      "kr7-livet": "KM14605",
      "kr7-klode": "KM14605 KM14604",
      "kr7-skriv": "KM14604 KM14602 KM14605" } }
  ]
});
