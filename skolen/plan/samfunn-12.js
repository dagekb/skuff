/* Planen for historie på VG2 (Historie, fellesfag, HIS01-03). Tiden er fram til rundt 1750, men noen ferdigheter følger tråden til i dag der læreplanen ber om det:
   demokrati før og nå, religion og makt, minner, og hvordan fortiden former oss. VG3 tar resten. Formatet står i OPPSKRIFT.md. */
plan("samfunn", 12, {
  sett: ["samfunn-his2"],
  kort: "Historie fram til rundt 1750: kilder, de første rikene, antikken, middelalderen, reformasjonen, slavehandelen og eneveldet.",
  laere: [
    "Bruke kilder som levning og beretning, og vurdere hva de kan svare på",
    "Forklare hvorfor historikere deler inn i perioder, og velge kriterier selv",
    "Gjøre rede for hvordan jordbruk, byer og stater vokste fram, og hva det gjorde med naturen",
    "Sammenligne mulighetene til å delta i Athen og i Norge i dag",
    "Forklare hvordan konger, kirke og adel begrunnet makten, fra føydaltiden til eneveldet",
    "Vurdere årsaker til og følger av store endringer i folketallet, som svartedauden",
    "Se hvordan handel, kolonier og slavehandel knyttet verden sammen, og hvem som betalte prisen",
    "Beskrive kulturmøter rundt Middelhavet, i Norden og i Sápmi",
    "Forklare hva religion har betydd for lover, selvbilde og synet på andre",
    "Undersøke minnesmerker og spørre hvem som blir husket",
    "Skrive en historisk drøfting med problemstilling, belegg og konklusjon"
  ],
  ikke: [
    ["Opplysningstiden, revolusjonene og 1814", 13],
    ["Industrialiseringen og arbeiderbevegelsen", 13],
    ["Fornorskingspolitikken overfor samer og kvener", 13],
    ["Imperialisme, verdenskrigene og holocaust", 13],
    ["Den kalde krigen og avkoloniseringen", 13]
  ],
  uten: {},
  kap: [
    { navn: "Historikerens verktøy", om: "Kilder, spørsmål og perioder.", ferd: {
      "sf12-kilder": "KM880", "sf12-periode": "KM888 KM845" } },
    { navn: "Mat, makt og de første rikene", om: "Fra jegere til bønder, byer og skrift.", ferd: {
      "sf12-jordbruk": "KM881 KM882", "sf12-elvekultur": "KM881 KM883" } },
    { navn: "Antikken", om: "Folkestyre i Athen, imperium i Roma, og demokratiet i dag.", ferd: {
      "sf12-athen": "KM884", "sf12-demokrati": "KM884", "sf12-roma": "KM889 KM886" } },
    { navn: "Middelalderen", om: "Konger, kirke, kulturmøter, pest og handel.", ferd: {
      "sf12-foydal": "KM885 KM883", "sf12-rikssamling": "KM885 KM887 KM889", "sf12-islam": "KM889 KM886", "sf12-svartedauden": "KM882 KM881 KM880", "sf12-handel": "KM883 KM889" } },
    { navn: "En ny tid", om: "Bøker, skip, kolonier, ny tro og sterkere stater.", ferd: {
      "sf12-renessanse": "KM888 KM889", "sf12-oppdagelser": "KM889 KM881 KM882", "sf12-slavehandel": "KM883 KM882 KM887", "sf12-reformasjon": "KM886 KM885", "sf12-enevelde": "KM885 KM883", "sf12-samisk": "KM881 KM883 KM889" } },
    { navn: "Fortiden i oss", om: "Tro, minner og spor, og å skrive historie selv.", ferd: {
      "sf12-tro": "KM886 KM845", "sf12-minner": "KM887 KM880", "sf12-spor": "KM845 KM888", "sf12-drofte": "KM880 KM885 KM882" } }
  ]
});
