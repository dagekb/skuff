/* Planen for naturfag på 9. trinn. Målene er dem elevene skal nå etter 10. trinn. Noen av dem kom på 8. trinn, og resten kommer på 10. trinn. Formatet står i js/plan.js. */
plan("natur", 9, {
  sett: [], mot: "natur-10",
  kort: "Du regner på strøm, finner ut hva som gjør en syre sur, følger lyden fra høyttaler til øre, ser hvordan arter endrer seg, og lærer hvordan nerver og hormoner styrer kroppen.",
  laere: [
    "Finne feilkilder, regne ut gjennomsnitt og spredning, og vurdere hvor gode data er",
    "Bruke modeller til å forklare noe i naturen, og si hva modellen ikke viser",
    "Lese, rette og lage enkle programmer som simulerer noe i naturen",
    "Forklare hvordan atomer bindes sammen, og hvordan bindingen gir stoffet egenskaper",
    "Skrive reaksjonslikninger for forbrenning og forklare hva fullstendig forbrenning er",
    "Forklare hva syrer og baser er, og bruke pH-skalaen",
    "Kjenne igjen hydrokarboner, alkoholer og andre organiske stoffer",
    "Regne ut strøm, spenning og motstand i serie- og parallellkoblinger",
    "Regne ut effekt, energibruk og strømpris, og si hva som gjør et anlegg trygt",
    "Forklare hvordan magneter og spoler lager strøm, og hvordan en transformator virker",
    "Sammenligne energikilder med fordeler, ulemper og tall",
    "Forklare lyd og lys som bølger, og regne med frekvens, bølgelengde og fart",
    "Forklare hvordan et signal går fra sender til mottaker, og hvordan det kan bli til tall",
    "Bruke naturlig utvalg til å forklare hvorfor det finnes så mange arter",
    "Fortelle hvordan forskerne kom fram til evolusjonsteorien, og hvilke bevis de har",
    "Forklare gener og arv og bruke krysningsskjema",
    "Sammenligne nervesystemet og hormonsystemet",
    "Forklare hva rusmidler, legemidler, doping og miljøgifter gjør med signalene i kroppen",
    "Vite hvordan kroppen, prevensjon og samtykke virker, og hvor du får hjelp"
  ],
  ikke: [
    ["Immunforsvaret, vaksiner og valg som gjelder helsen", 10],
    ["Drivhuseffekten og klimaendringene i dybden", 10],
    ["Hvordan energibruken vår påvirker miljøet, og hvilke valg vi har", 10],
    ["Å planlegge og vurdere et større eget forskningsprosjekt", 10],
    ["Genteknologi og hvordan proteiner blir laget steg for steg", 11],
    ["Mengdeberegning i mol og avanserte kretser", 12]
  ],
  kap: [
    { navn: "Data, modeller og kode", om: "Tallene, bildene og programmene forskerne tenker med.", tegn: ["natur", "stoff", "fysikk"], ferd: { "nf9-analyse": "KM13855", "nf9-modeller": "KM13856", "nf9-programmering": "KM13860" } },
    { navn: "Kjemi", om: "Bindinger, flammer, syrer og stoffene i alt levende.", tegn: ["stoff", "kjemi", "fysikk"], ferd: { "nf9-bindinger": "KM13862", "nf9-forbrenning": "KM13861", "nf9-syrer": "KM13861 KM13862", "nf9-organisk": "KM13862" } },
    { navn: "Strøm og energi", om: "Fra batteri og krets til kraftverk og regning.", tegn: ["bolger", "fysikk", "jord"], ferd: { "nf9-strom": "KM13864", "nf9-kretser": "KM13864", "nf9-effekt": "KM13864", "nf9-induksjon": "KM13864", "nf9-energikilder": "KM13865 KM13864" } },
    { navn: "Bølger og signaler", om: "Lyd, lys og beskjeder som reiser gjennom lufta.", tegn: ["bolger", "kropp"], ferd: { "nf9-lyd": "KM13859", "nf9-lys": "KM13859", "nf9-sender": "KM13859" } },
    { navn: "Livets utvikling", om: "Hvorfor det finnes så mange arter, og hvorfor du ligner på familien.", tegn: ["natur", "celle", "dyr", "jord"], ferd: { "nf9-evolusjon": "KM13866", "nf9-darwin": "KM13866", "nf9-arv": "KM13866" } },
    { navn: "Kroppen styrer seg selv", om: "Nerver, hormoner, rus og seksuell helse.", tegn: ["kropp", "natur"], ferd: { "nf9-nervesystem": "KM13873", "nf9-hormoner": "KM13873", "nf9-rus": "KM13873", "nf9-seksuellhelse": "KM13872" } }
  ]
});
