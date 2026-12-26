/* Mat og helse, 9. trinn: andre året mot kompetansemålene etter 10. trinn (MHE01-02).
   Hvert kapittel lister ferdighetene og målene de øver på. Id-ene er faste: endres de, mister eleven fremgangen. */
plan("mathelse", 9, {
  sett: [],
  mot: "mathelse-10",
  kort: "Kjemien på kjøkkenet, egne retter, kritisk blikk på påstander om mat, og maten som reiser verden rundt.",
  laere: [
    "forklare hva som skjer når mat blir brun, stivner, tykner eller skiller seg",
    "lage de vanligste grunnsausene og redde en saus som er blitt feil",
    "velge, tilberede og oppbevare fisk, og lage gode retter med planteprotein",
    "forbedre en oppskrift ved å endre én ting om gangen, og sette sammen en meny med flere retter",
    "gjøre greie for vitaminer og mineraler, og hvem som kan trenge ekstra",
    "bruke digitale verktøy til å vurdere variasjonen i et kosthold, og se hva de ikke kan si noe om",
    "drøfte hvordan kosthold kan virke på helsa gjennom mange år",
    "vurdere trender, kosttilskudd, reklame og påvirkere med et kritisk blikk",
    "drøfte forbrukermakt, dyrevelferd og rettferdig handel fra flere sider",
    "regne på og sammenligne klimaavtrykket til råvarer",
    "gjøre greie for hva matsikkerhet er, og hvorfor noen sulter i en verden med nok mat",
    "sammenligne råvarer og metoder fra Midtøsten, Afrika og Amerika, og lage retter derfra",
    "vise hvordan mat forandrer seg når folk flytter, og hvordan den samler ved høytider"
  ],
  ikke: [
    ["Planlegge og lage mat til mange, med risikovurdering", 10],
    ["Fordype seg i avanserte teknikker, og lage et helt måltid på egen hånd", 10],
    ["Kombinere smaker på nye måter, og vurdere kvalitet systematisk", 10],
    ["Vurdere forskning: Når henger to ting sammen, og når er den ene årsaken?", 10],
    ["Helseråd fra kunstig intelligens og andre digitale kilder", 10],
    ["Makt i matkjeden, fra bonde til butikkjede", 10],
    ["Matberedskap i hjemmet og i landet", 10],
    ["Være vertskap for et større måltid", 10]
  ],
  uten: {},
  kap: [
    { navn: "Kjøkkenkjemi", om: "Hva varme, syre og røring gjør med maten, og hvordan du bruker det.", tegn: ["kjokken", "mat", "matvei"], ferd: { "mh9-matkjemi": "KM13635", "mh9-sauser": "KM13635", "mh9-fisk": "KM13635", "mh9-planteprotein": "KM13635 KM13640" } },
    { navn: "Fra idé til måltid", om: "Forbedre en oppskrift som en kokk, og sett sammen retter som passer sammen.", tegn: ["kjokken", "mat"], ferd: { "mh9-utvikle": "KM13636", "mh9-meny": "KM13636" } },
    { navn: "Mat og helse over tid", om: "Vitaminer, mineraler og vaner som virker gjennom et helt liv.", tegn: ["kjokken", "mat"], ferd: { "mh9-vitaminer": "KM13637", "mh9-digitalt": "KM13637", "mh9-sykdom": "KM13637" } },
    { navn: "Påstander, reklame og makt", om: "Hvem vil at du skal tro på dette, og hva kan du gjøre med valgene dine?", tegn: ["kjokken", "mat", "matvei"], ferd: { "mh9-trender": "KM13638", "mh9-medier": "KM13638", "mh9-forbrukermakt": "KM13639" } },
    { navn: "Maten, dyra og kloden", om: "Dyrevelferd, rettferdig handel, klima og sult, med fakta og flere syn.", tegn: ["kjokken", "mat", "matvei", "kart"], ferd: { "mh9-dyrevelferd": "KM13639", "mh9-handel": "KM13639", "mh9-avtrykk": "KM13640", "mh9-matsikkerhet": "KM13640" } },
    { navn: "Kjøkken på reise", om: "Råvarer og retter fra tre verdensdeler, og maten som flyttet med folk.", tegn: ["kjokken", "mat", "matvei", "kart"], ferd: { "mh9-midtosten": "KM13641", "mh9-amerika": "KM13641", "mh9-migrasjon": "KM13641 KM13642", "mh9-hoytider": "KM13642" } }
  ]
});
