/* Stjernereisen: planen for naturfag på VG1 yrkesfag. Hvert utdanningsprogram har sitt eget sett med kompetansemål hos Udir, men mange av målene er like. Settet natur-yf har alle de 20 ulike målene. I «om» på ferdighetene står det hvilke programmer de gjelder når det ikke er alle. */
plan("natur", 11, {
  kurs: "Yrkesfag", navn: "Naturfag, yrkesfag", sett: ["natur-yf"],
  kort: "Naturfag fra verkstedet, kjøkkenet, salongen, byggeplassen, sykehjemmet, butikken og gården: trygt arbeid, helse, materialer, energi, stoffer, mikroorganismer, natur og teknologi. De tre første kapitlene er for alle. I resten velger du det som hører til programmet ditt.",
  laere: [
    "lage en problemstilling du kan teste, planlegge undersøkelsen og vurdere hvor sikkert svaret er",
    "vurdere risiko, lese faresymboler og sikkerhetsdatablad, velge verneutstyr og sortere farlig avfall",
    "drøfte spørsmål om helse og livsstil, og skille gode kilder fra reklame og rykter",
    "forklare hva næringsstoffene gjør i kroppen, og hva et variert og bærekraftig kosthold er",
    "utforske teknologi i yrket ditt og vurdere hvor bærekraftig den er",
    "følge et produkt fra råvare til avfall, og foreslå hvordan livsløpet kan bli bedre",
    "kjenne miljøutfordringene i handel og reiseliv, og tiltak som virker",
    "velge materiale og overflatebehandling etter egenskaper, bruk og miljø",
    "forklare hvordan varme flytter seg, og regne på virkningsgrad og energibruk i bygg",
    "regne med spenning, strøm, effekt og energi, og vite hva bare en elektriker kan gjøre",
    "sammenligne vekselstrøm og likestrøm, og måter å lagre og overføre energi på",
    "forklare hva som skjer med stoffer i såpe, hårfarge, mat og blomstervann, og regne på blandinger",
    "forklare hva mikroorganismer betyr for kroppen, og hvordan vi hindrer smitte og matforgiftning",
    "drøfte bruk av areal, og forklare hvordan vi påvirker kretsløpene til karbon, nitrogen og fosfor",
    "forklare lyd, akustikk og elektromagnetisk stråling, og hvordan trådløs teknologi virker"
  ],
  ikke: [["Regning med krefter, bevegelse og kompliserte kretser er i Fysikk 1", 12], ["Regning med stoffmengde, mol og likevekt er i Kjemi 1", 12], ["Celler, økologi og gener i dybden er i Biologi 1 og 2", 12], ["Bølger og kvantefysikk med mer matematikk er i Fysikk 2", 13]],
  kap: [
    { navn: "Jobb trygt og finn svar", om: "Alle programmer: Undersøk, vurder risiko og kom trygt hjem fra jobb", tegn: ["stoff", "celle", "fysikk"], ferd: { "nfy-problemstilling": "KM13892", "nfy-metode": "KM13892", "nfy-risiko": "KM13893", "nfy-kjemikalier": "KM13893" } },
    { navn: "Kropp, helse og mat", om: "Alle programmer: Livsstil, gode kilder og mat som gir energi", tegn: ["kropp"], ferd: { "nfy-helse": "KM13894", "nfy-kilder": "KM13894", "nfy-naring": "KM13895", "nfy-kosthold": "KM13895" } },
    { navn: "Teknologi og bærekraft", om: "Alle programmer: Teknologi i yrket ditt, livsløpet til produkter, handel og reiseliv", tegn: ["jord", "fysikk"], ferd: { "nfy-teknologi": "KM13896", "nfy-berekraft": "KM13896 KM13940 KM13953 KM13954", "nfy-livslop": "KM13940 KM13953", "nfy-reiseliv": "KM13954" } },
    { navn: "Materialer", om: "Bygg- og anleggsteknikk, håndverk, design og produktutvikling, teknologi- og industrifag", tegn: ["stoff", "kjemi"], ferd: { "nfy-materialer": "KM13897", "nfy-overflate": "KM13897" } },
    { navn: "Varme og energi i bygg", om: "Bygg- og anleggsteknikk, og nyttig for elektro", tegn: ["fysikk"], ferd: { "nfy-varme": "KM13898", "nfy-energibygg": "KM13898 KM13904" } },
    { navn: "Elektrisk energi", om: "Elektro og datateknologi, teknologi- og industrifag", tegn: ["bolger", "fysikk", "kjemi"], ferd: { "nfy-effekt": "KM13904", "nfy-belastning": "KM13904", "nfy-stromtyper": "KM13905", "nfy-lagring": "KM13905 KM13933", "nfy-overforing": "KM13933" } },
    { navn: "Stoffer i salong, sykehjem og kjøkken", om: "Helse- og oppvekstfag, frisør og blomster, restaurant- og matfag", tegn: ["kjemi", "stoff", "celle"], ferd: { "nfy-stoffer": "KM13910", "nfy-ph": "KM13910", "nfy-blanding": "KM13910" } },
    { navn: "Mikroorganismer", om: "Helse- og oppvekstfag, restaurant- og matfag", tegn: ["celle", "kropp", "fysikk", "stoff"], ferd: { "nfy-mikroorganismer": "KM13909", "nfy-smittevern": "KM13909", "nfy-mattrygghet": "KM13926", "nfy-gjaering": "KM13926" } },
    { navn: "Gård, skog og hav", om: "Naturbruk: Areal, økosystemer, kretsløp og gjødsling", tegn: ["jord", "natur"], ferd: { "nfy-arealbruk": "KM13918", "nfy-grunnstoffer": "KM13919", "nfy-gjodsling": "KM13919 KM13918" } },
    { navn: "Lyd og trådløst", om: "Informasjonsteknologi og medieproduksjon: Lyd, akustikk, stråling og nett", tegn: ["bolger"], ferd: { "nfy-lyd": "KM13947", "nfy-akustikk": "KM13947", "nfy-straling": "KM13946", "nfy-tradlos": "KM13946" } }
  ]
});
