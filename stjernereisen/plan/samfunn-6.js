/* Planen for samfunnsfag, 6. trinn. Formatet står i js/plan.js. */
plan("samfunn", 6, {
  sett: [], mot: "samfunn-7",
  kort: "Du reiser til Afrika, Asia og Amerika, møter riddere, handelsmenn og oppdagere, og følger Norge fram til demokratiet. Så undersøker du nyheter, penger og rettigheter i dag.",
  laere: [
    "Finne land, byer, elver og fjell i Afrika, Asia og Amerika på kartet",
    "Forklare hvorfor klimaet er ulikt rundt i verden, og hva det gjør med livet til folk",
    "Plassere hendelser på en tidslinje og regne med århundrer",
    "Fortelle om livet i Europa i middelalderen, svartedauden og byene",
    "Forklare hvordan varer og ideer reiste langs Silkeveien og fra den islamske verden",
    "Forklare hva de store sjøreisene førte til, og hva slavehandelen gjorde med mennesker",
    "Fortelle hvorfor Norge var i union med Danmark, og hva som skjedde på Eidsvoll i 1814",
    "Forklare hvordan flere og flere fikk stemmerett, og hvem som kjempet for den",
    "Lage en undersøkelse, lese diagrammer og oppdage når et diagram lurer deg",
    "Skille mellom fakta, meninger og reklame i nyheter og sosiale medier",
    "Lage et budsjett og forklare hvordan reklame og press kan påvirke deg",
    "Forklare hva likeverd er, og foreslå hva vi kan gjøre mot fordommer, rasisme og diskriminering",
    "Sammenligne hvordan menneskerettighetene blir tatt vare på i ulike land, før og nå",
    "Skrive en kort rapport, et innspill og en drøfting med gode grunner"
  ],
  ikke: [
    ["Land og hovedsteder i hele verden, Oseania og områdene ved polene", 7],
    ["Fabrikkene, utvandringen til Amerika og andre verdenskrig i Norge", 7],
    ["Historien og rettighetene til samene og de nasjonale minoritetene", 7],
    ["Hvordan Stortinget og regjeringen arbeider, og hva FN gjør", 7],
    ["Bærekraft og klimaendringer", 7],
    ["Hvordan algoritmer velger hva du ser på nettet", 7],
    ["Opplysningstiden og revolusjonene i USA og Frankrike", 8]
  ],
  uten: {},
  kap: [
    { navn: "Verden på kartet", om: "Tre store verdensdeler, og hvorfor det er varmt, kaldt, vått og tørt.", ferd: { "sf6-afrika": "KM14688", "sf6-asia": "KM14688", "sf6-amerika": "KM14688", "sf6-klimasoner": "KM14688" } },
    { navn: "Middelalderen og møtene", om: "Fra borger og byer til karavaner og skip over havet.", ferd: { "sf6-tid": "KM14685", "sf6-middelalder": "KM14685", "sf6-motested": "KM14697", "sf6-oppdagelser": "KM14697" } },
    { navn: "Norge blir et demokrati", om: "Fra kongen i København til at alle voksne kan stemme.", ferd: { "sf6-union": "KM14695", "sf6-1814": "KM14695", "sf6-stemmerett": "KM14695" } },
    { navn: "Undersøk, nyheter og penger", om: "Finn ut ting selv, og bli vanskelig å lure.", ferd: { "sf6-undersok": "KM14681", "sf6-nyheter": "KM14687", "sf6-okonomi": "KM14691" } },
    { navn: "Like mye verdt", om: "Fordommer, rettigheter og hva du selv kan gjøre.", ferd: { "sf6-likeverd": "KM14684", "sf6-menneskerett": "KM14689", "sf6-skriv": "KM14681 KM14684 KM14687 KM14689" } }
  ]
});
