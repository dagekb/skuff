/* Planen for biologi 2 på VG3. Bygger på biologi 1 (celler, kroppen, økologi og slektskap), men minner kort om det som trengs.
   bi2-kjikvadrat og bi2-dnaanalyse er lagt til: statistikk på krysninger, og metodene for å lese og sammenligne DNA. */
plan("biologi", 13, {
  sett: ["bio-2"],
  kort: "Hvordan celler skaffer energi, hvordan gener blir til egenskaper, og hvordan arter og økosystemer endrer seg.",
  laere: [
    "Lage en problemstilling og en hypotese som kan prøves, og planlegge forsøk med kontroll og nok gjentak",
    "Bruke gjennomsnitt, standardavvik og kjikvadrattest, og si hvor sikker konklusjonen er",
    "Forklare hvordan enzymer virker, og hvorfor temperatur, pH og hemmere endrer farten",
    "Følge energien gjennom glykolysen, Krebssyklusen og elektrontransportkjeden",
    "Forklare lysreaksjonene og Calvinsyklusen, og hva som begrenser fotosyntesen",
    "Lese DNA, transkribere og oversette med kodontabell, og finne ut hva en mutasjon gjør",
    "Forklare hvordan celler med samme DNA kan bruke ulike gener",
    "Forklare PCR, gelelektroforese, sekvensering, plasmider og CRISPR",
    "Regne på arv med ett og to gener, blodtyper, koblede gener og gener på X-kromosomet",
    "Tolke stamtavler og begrunne hvilken arvegang som passer",
    "Bruke Hardy–Weinberg til å finne andelen bærere og se om en populasjon utvikler seg",
    "Forklare naturlig utvalg, genetisk drift og hvordan nye arter blir til",
    "Undersøke artsmangfold i felt, måle det og forklare hvordan arter er tilpasset",
    "Regne på vekst, bæreevne og merking med gjenfangst",
    "Følge energi, karbon og nitrogen gjennom økosystemer, og forklare hva menneskene endrer",
    "Veie argumenter for og mot i spørsmål om forvaltning, klimatiltak og genteknologi"
  ],
  ikke: [],   // VG3 er siste trinn
  uten: {},
  kap: [
    { navn: "Å forske i biologi", om: "Fra et godt spørsmål til en konklusjon du kan stå for.", tegn: ["natur"], ferd: { "bi2-problemstilling": "KM6291", "bi2-dataanalyse": "KM6291" } },
    { navn: "Energi i cellene", om: "Enzymer, celleånding og fotosyntese: slik holder livet seg i gang.", tegn: ["celle"], ferd: { "bi2-enzymer": "KM6287", "bi2-enzymfart": "KM6287", "bi2-celleaanding": "KM6285", "bi2-fotosyntese": "KM6285", "bi2-faktorer": "KM6285" } },
    { navn: "Fra gen til egenskap", om: "Koden i DNA, og hvordan cellen leser den.", tegn: ["celle"], ferd: { "bi2-dna": "KM6284", "bi2-proteinsyntese": "KM6284", "bi2-mutasjoner": "KM6283", "bi2-genregulering": "KM6284" } },
    { navn: "Genteknologi", om: "Å kopiere, lese og endre DNA, og hva vi bør bruke det til.", tegn: ["celle"], ferd: { "bi2-dnaanalyse": "KM6284 KM6302", "bi2-genteknologi": "KM6284 KM6302", "bi2-etikk": "KM6302" } },
    { navn: "Arv", om: "Krysninger, stamtavler og hvor godt tallene passer.", tegn: ["celle"], ferd: { "bi2-mendel": "KM6283", "bi2-koblede": "KM6283", "bi2-stamtavler": "KM6283", "bi2-kjikvadrat": "KM6291 KM6283" } },
    { navn: "Evolusjon", om: "Hvordan genene i en populasjon endrer seg, og hvordan én art blir til to.", tegn: ["celle", "natur"], ferd: { "bi2-hardyweinberg": "KM6286", "bi2-seleksjon": "KM6286", "bi2-artsdanning": "KM6286" } },
    { navn: "Arter og mangfold", om: "Ut i felt: finne, telle og forstå artene.", tegn: ["dyr", "natur"], ferd: { "bi2-feltarbeid": "KM6289", "bi2-diversitet": "KM6289", "bi2-tilpasning": "KM6289" } },
    { navn: "Populasjoner og forvaltning", om: "Hva som får bestander til å vokse og krympe, og hvem som bestemmer.", tegn: ["natur"], ferd: { "bi2-populasjon": "KM6290", "bi2-interesser": "KM6290" } },
    { navn: "Energi og kretsløp", om: "Sola driver det hele, og atomene går rundt og rundt.", tegn: ["dyr", "jord", "natur"], ferd: { "bi2-energistrom": "KM6288", "bi2-karbon": "KM6288 KM6303", "bi2-nitrogen": "KM6288 KM6303" } }
  ]
});
