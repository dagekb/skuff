/* Planen for mat og helse på 6. trinn. Formatet står i OPPSKRIFT.md, og målene i maal.js (kompetansemålene etter 7. trinn). */
plan("mathelse", 6, {
  sett: [], mot: "mathelse-7",
  kort: "På 6. trinn blir du trygg ved komfyren: du koker, damper, steker og baker, lager saus og suppe, og regner om oppskrifter. Du finner ut hva vitaminer og mineraler gjør, leser pakker som en detektiv og ser triksene i reklame. Til slutt tar du vare på mat slik folk har gjort i hundrevis av år, og lager retter fra Sápmi og resten av verden.",
  laere: [
    "Hindre at bakterier sprer seg, og kjøle ned og varme opp mat trygt",
    "Velge mellom koking, damping, steking og baking, og vite når maten er ferdig",
    "Lage gjærdeig, og forklare hva gjær, gluten og heving gjør",
    "Jevne en saus og bygge opp en suppe med god smak",
    "Regne om en oppskrift til flere eller færre, og finne kiloprisen",
    "Bruke opp rester, og forstå forskjellen på «best før» og «siste forbruksdag»",
    "Fortelle hvorfor folk liker ulik mat, og hvordan smaken din kan endre seg",
    "Legge opp mat så den ser god ut, med farge, høyde og form",
    "Forklare hva vitamin A, B12, C, D og folat gjør, og hvor du finner dem",
    "Forklare hva jern, kalsium og jod gjør, og hva som hjelper opptaket",
    "Lese ingredienslista og næringsinnholdet, og regne ut mengden i en porsjon",
    "Lage mat som er trygg for en som har allergi, intoleranse eller cøliaki",
    "Sammenligne varer på nettet, og sjekke hvem som står bak tallene",
    "Finne triksene i en reklame, og vite hvilke regler som beskytter deg",
    "Forklare hvorfor tørking, salting, røyking, sylting, syrning og frysing virker",
    "Fortelle om samisk mat, og hvordan mat blir tatt vare på i Sápmi",
    "Lage retter fra ulike matkulturer, og fortelle hvorfor det er godt å spise sammen"
  ],
  ikke: [
    ["Planlegge et helt måltid der alt blir ferdig samtidig", 7],
    ["Sette sammen maten for hele dagen etter kostrådene", 7],
    ["Miljø, dyrevelferd og folk som arbeider med maten, når vi velger varer", 7],
    ["Vurdere kilder om kosthold, og hva kostrådene bygger på", 8],
    ["Kjemien i maten, som emulsjoner og karamellisering", 9]
  ],
  uten: {},
  kap: [
    { navn: "Varme og trygghet", om: "Trygt kjøkken, koking og steking, gjærbakst, sauser og supper", tegn: ["kjokken", "mat"], ferd: { "mh6-trygg": "KM13625", "mh6-varme": "KM13625", "mh6-bakst": "KM13625", "mh6-saus": "KM13625" } },
    { navn: "Regne og handle", om: "Porsjoner, kilopris og hvordan vi bruker opp maten", tegn: ["kjokken", "mat", "matvei"], ferd: { "mh6-porsjoner": "KM13626", "mh6-pris": "KM13626 KM13631", "mh6-matsvinn": "KM13631" } },
    { navn: "Smak og tallerken", om: "Hvorfor vi liker ulike ting, og hvordan mat blir fin å se på", tegn: ["kjokken", "mat"], ferd: { "mh6-liker": "KM13627", "mh6-anretning": "KM13634" } },
    { navn: "Vitaminer og mineraler", om: "De små stoffene kroppen trenger, og maten de finnes i", tegn: ["kjokken", "mat"], ferd: { "mh6-vitaminer": "KM13628", "mh6-mineraler": "KM13628" } },
    { navn: "Pakker og reklame", om: "Ingredienser, allergi, kloke sammenligninger og triksene i reklamen", tegn: ["kjokken", "mat", "matvei"], ferd: { "mh6-ingredienser": "KM13629", "mh6-allergi": "KM13629 KM13633", "mh6-sammenligne": "KM13630", "mh6-triks": "KM13630" } },
    { navn: "Tradisjoner og matkulturer", om: "Ta vare på mat før og nå, samisk mat og retter fra hele verden", tegn: ["kjokken", "mat", "matvei"], ferd: { "mh6-roking": "KM13632", "mh6-sylting": "KM13632", "mh6-samisk": "KM13632 KM13633", "mh6-kulturer": "KM13633" } }
  ]
});
