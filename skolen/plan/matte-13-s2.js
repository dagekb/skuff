/* Planen for matte, VG3, kurset S2 (samfunnsfaglig matematikk). Formatet står i js/plan.js. Ferdighetene ligger i fag/matte-13c.js og matte-13d.js.
   Her står bare det som er eget for S2. Felles stoff med R2 (rekker, integralet, numeriske metoder og modeller) står i plan/matte-13-r2.js med kurs "R2 S2". */
plan("matte", 13, {
  kurs: "S2", navn: "S2", sett: ["matte-S2"],
  kort: "Matematikk for samfunnsfag og økonomi: rekker og lån, integraler, vekst, grensekostnader og statistikk. Du lærer å regne på penger over tid, og å vurdere hva tall fra virkeligheten egentlig forteller.",
  laere: [
    "Finne formler for aritmetiske og geometriske rekker, og bruke dem på sparing og lån",
    "Regne ut nåverdi, og sammenligne penger som kommer til ulik tid",
    "Følge et lån år for år med rekursjon og Python",
    "Forklare hva et integral er, og bruke det til å finne en samlet mengde",
    "Finne grensekostnad og grenseinntekt, og bruke dem til å finne størst overskudd",
    "Lage eksponentielle og logistiske modeller av virkelige datasett, og vurdere hvor langt de holder",
    "Finne forventningsverdi, varians og standardavvik, og forklare hva de betyr",
    "Velge riktig fordeling, og simulere den med et program",
    "Regne med normalfordelingen, både framlengs og baklengs",
    "Forklare hvorfor summer og gjennomsnitt blir normalfordelte",
    "Oppgi et anslag med feilmargin",
    "Gjennomføre en hypotesetest, og si hva den kan og ikke kan fortelle"
  ],
  ikke: [],
  uten: {},
  kap: [
    { navn: "Nåverdi, sparing og lån", om: "Hva er penger i framtiden verdt i dag, og hva koster et lån?", ferd: {
      "m13-naverdi": "KM3131", "m13-laan": "KM3131", "m13-nedbetaling": "KM3130 KM3131" } },
    { navn: "Kostnad, inntekt og overskudd", om: "Hva koster én enhet til, og når lønner det seg å stoppe?", ferd: {
      "m13-grensekostnad": "KM3128 KM3129", "m13-overskudd": "KM3128 KM3129", "m13-samlet-kostnad": "KM3128 KM3125 KM3126" } },
    { navn: "Stokastiske variabler", om: "Tall som tilfeldigheten bestemmer: snittet i det lange løp, og spredningen rundt det.", ferd: {
      "m13-stokastisk": "KM3145", "m13-varians": "KM3145", "m13-sum-variabler": "KM3145" } },
    { navn: "Fordelinger og simulering", om: "Velg en modell for tilfeldigheten, og la datamaskinen prøve den.", ferd: {
      "m13-fordelinger": "KM3124", "m13-simuler": "KM3124", "m13-tetthet": "KM3124 KM3126" } },
    { navn: "Normalfordelingen", om: "Klokkekurven, og hvorfor den dukker opp overalt.", ferd: {
      "m13-normalfordeling": "KM3123 KM3124", "m13-normal-praksis": "KM3123 KM3124", "m13-sentralgrense": "KM3123", "m13-konfidens": "KM3123" } },
    { navn: "Hypotesetesting", om: "Er forskjellen ekte, eller var det bare flaks?", ferd: {
      "m13-hypotesetest": "KM3144", "m13-snitt-test": "KM3144 KM3123", "m13-testkritikk": "KM3144" } }
  ]
});
