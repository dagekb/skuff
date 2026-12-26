/* Planen for mat og helse på 10. trinn (MHE01-03). Målene etter 10. trinn er delt mellom 8., 9. og 10. trinn, og settet prøves her, siden trinnet avslutter grunnskolen.
   Faget har standpunktkarakter, men ikke eksamen. Dette trinnet setter alt sammen: planlegge og lede et måltid, forbedre oppskrifter på egen hånd, lese forskning og påstander kritisk,
   veie klima, natur og beredskap mot hverandre, og fortelle noe med maten. Id-ene er faste: endres de, mister eleven stjernene. */
plan("mathelse", 10, {
  sett: ["mathelse-10"],
  kort: "Du leder kjøkkenet selv, forbedrer oppskrifter i flere runder, sjekker kostråd fra nettet, veier klima mot beredskap og lager et måltid som forteller noe.",
  laere: [
    "Planlegge et måltid for mange: skalere oppskrifter, lage innkjøpsliste og tidsplan, og fordele ansvar",
    "Finne farene i en oppskrift, også allergener, og velge tiltak som gjør maten trygg",
    "Velge metode etter råvaren, forstå hvorfor noe gikk galt, og redde det",
    "Lage bærekraftig hverdagsmat som er god, rask og rimelig",
    "Vurdere kvaliteten på mat med sansene, og teste den slik at navnet på pakken ikke lurer deg",
    "Kombinere smaker, forbedre en oppskrift i flere runder, og sette sammen og legge opp en meny",
    "Drøfte hva kostholdet betyr for helsa, og hva annet som også spiller inn",
    "Bruke digitale verktøy til å vurdere variasjon i et kosthold, og vite hva verktøyene ikke kan svare på",
    "Velge varer ut fra innhold, pris per kilo og behov, og gjennomskue triksene i butikken",
    "Skille mellom samvariasjon og årsak, og vurdere påstander, helseråd og svar fra KI",
    "Vurdere informasjon om matproduksjon kritisk, og drøfte hva forbrukere, butikker og politikere kan påvirke",
    "Sammenligne klimaavtrykk, og forklare hvordan matvalg henger sammen med jord, vann, natur og matsikkerhet",
    "Lage mat fra norsk, samisk og andre kulturer, og sammenligne råvarer, metoder og historien bak",
    "Vise med et måltid hvordan mat kan uttrykke identitet og skape fellesskap"
  ],
  ikke: [
    ["Hvordan kroppen bryter ned og bruker næringsstoffene, med kjemien bak", 11],
    ["Lage egne undersøkelser med problemstilling og metode, og vurdere hvor pålitelige de er", 11],
    ["Handel, tollavtaler og landbrukspolitikk i samfunnskunnskap og geografi", 11],
    ["Fermentering, konservering og matproduksjon som yrkesfag", 11],
    ["Enzymer og energiomsetning i cellene i biologi", 13]
  ],
  uten: {},
  kap: [
    { navn: "Planlegge og lage", om: "Mat til mange, trygge valg, riktige metoder og hverdagsmat som holder.", tegn: ["kjokken", "mat", "matvei"], ferd: { "mh10-stort": "KM13635", "mh10-risiko": "KM13635", "mh10-mestre": "KM13635", "mh10-middag": "KM13635 KM13640" } },
    { navn: "Smak og kvalitet", om: "Vurder med sansene, kombiner smaker, forbedre i runder og sett sammen menyer.", tegn: ["kjokken", "mat"], ferd: { "mh10-kvalitet": "KM13636", "mh10-smakskombinasjoner": "KM13636", "mh10-forbedre": "KM13636", "mh10-menyer": "KM13636" } },
    { navn: "Mat, helse og valg", om: "Hva maten kan gjøre for helsa, digitale verktøy, handling og påstander.", tegn: ["kjokken", "mat", "matvei"], ferd: { "mh10-kosthold": "KM13637", "mh10-eget": "KM13637", "mh10-velge": "KM13637", "mh10-paastander": "KM13638" } },
    { navn: "Kritisk blikk", om: "Forskning, helseråd fra nettet og KI, informasjon om matproduksjon og forbrukermakt.", tegn: ["kjokken", "mat", "matvei"], ferd: { "mh10-forskning": "KM13638", "mh10-helseraad": "KM13638", "mh10-informasjon": "KM13639", "mh10-makt": "KM13639" } },
    { navn: "Mat og klode", om: "Klimaavtrykk, jord, vann og natur, og mat nok når noe går galt.", tegn: ["kjokken", "mat", "matvei"], ferd: { "mh10-klimaavtrykk": "KM13640", "mh10-miljo": "KM13640", "mh10-beredskap": "KM13640" } },
    { navn: "Mat og kultur", om: "Norsk og samisk mat, metoder og råvarer på reise, og måltider som forteller noe.", tegn: ["kjokken", "mat", "matvei", "kart"], ferd: { "mh10-norsk": "KM13641", "mh10-metoder": "KM13641", "mh10-verden": "KM13641", "mh10-identitet": "KM13642", "mh10-vertskap": "KM13642" } }
  ]
});
