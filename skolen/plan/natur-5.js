/* Planen for naturfag på 5. trinn. Målene er dem elevene skal nå etter 7. trinn, og resten av dem kommer på 6. og 7. trinn. */
plan("natur", 5, {
  sett: [], mot: "natur-7",
  kort: "Du tenker som en forsker, ser for deg partiklene i alt rundt deg, finner ut hvorfor vi har årstider, og følger maten og lufta gjennom kroppen.",
  laere: [
    "Finne variablene i et forsøk og gjøre det rettferdig",
    "Skille mellom det du observerer og det du slutter, og lese tabeller og diagrammer",
    "Bruke partikkelmodellen til å forklare faste stoffer, væsker og gasser",
    "Forklare hva som skjer når et stoff smelter, fryser, koker eller kondenserer",
    "Lese faremerkene hjemme og vite hva du gjør hvis noe går galt",
    "Forklare hva en celle er, og se forskjell på planteceller og dyreceller",
    "Dele dyr og planter inn i hovedgrupper etter kjennetegnene deres",
    "Forklare hvordan planter lager sin egen mat, og hvorfor de ikke spiser jord",
    "Følge en plante fra blomst og pollinering til frø og ny spire",
    "Lese et næringsnett og finne ut hva som skjer når en art blir borte",
    "Forklare hvorfor vi har døgn og årstider",
    "Plassere planetene i solsystemet og sammenligne dem",
    "Forklare hvordan magneter trekker og skyver, og hvordan et kompass virker",
    "Forklare hva som må til for at strømmen skal gå i en krets, og hvorfor den ikke blir brukt opp",
    "Følge maten gjennom fordøyelsen, og fortelle hvordan hjertet og lungene samarbeider",
    "Forklare hvordan sansene, nervene og hjernen lar deg oppleve verden",
    "Finne et behov, bygge en prototype, teste den og gjøre den bedre"
  ],
  ikke: [
    ["Kjemiske reaksjoner, og hvordan nye stoffer blir til", 6],
    ["Månefaser, formørkelser og flo og fjære", 6],
    ["Hvordan fjell og landskap blir formet", 6],
    ["Strøm hjemme, og hvor mye energi ting bruker", 6],
    ["Hjernen, nervene og puberteten", 6],
    ["Elektromagneter og motorer", 7],
    ["Atomer og periodesystemet", 8]
  ],
  uten: {},
  kap: [
    { navn: "Forske som en forsker", om: "Rettferdige forsøk, gode øyne og slutninger som holder.", tegn: ["dyr", "fysikk"], ferd: { "nf5-variabler": "KM13833", "nf5-observasjon": "KM13834" } },
    { navn: "Stoffer og partikler", om: "Det du ikke kan se, forklarer det du ser.", tegn: ["stoff", "celle"], ferd: { "nf5-partikler": "KM13835 KM13852", "nf5-faser": "KM13841 KM13852", "nf5-faremerker": "KM13836" } },
    { navn: "Livet i naturen", om: "Fra den minste cellen til hele næringsnettet.", tegn: ["celle", "dyr", "natur"], ferd: { "nf5-celler": "", "nf5-grupper": "KM13843", "nf5-planter": "KM13843", "nf5-blomster": "KM13843", "nf5-naeringsnett": "KM13845" } },
    { navn: "Jorda og verdensrommet", om: "En kule som snurrer, heller og suser rundt en stjerne.", tegn: ["rom"], ferd: { "nf5-dogn": "KM13846", "nf5-arstider": "KM13846", "nf5-solsystemet": "KM13847" } },
    { navn: "Magneter og strøm", om: "Krefter du ikke ser, men kan kjenne og bruke.", tegn: ["bolger", "stoff"], ferd: { "nf5-magneter": "KM13842", "nf5-strom": "KM13842" } },
    { navn: "Kroppen", om: "Maten, pusten, pulsen og sansene dine.", tegn: ["kropp"], ferd: { "nf5-fordoyelse": "KM13850", "nf5-hjerteoglunger": "KM13850", "nf5-sansene": "" } },
    { navn: "Lage noe selv", om: "Fra et problem til en ting som virker.", tegn: ["fysikk", "stoff"], ferd: { "nf5-design": "KM13839" } }
  ]
});
