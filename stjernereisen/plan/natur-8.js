/* Planen for naturfag på 8. trinn. Målene er dem elevene skal nå etter 10. trinn, og resten av dem kommer på 9. og 10. trinn. Formatet står i js/plan.js. */
plan("natur", 8, {
  sett: [], mot: "natur-10",
  kort: "Du arbeider som en forsker, finner ut hva alt er bygd av, balanserer reaksjoner, ser inn i cellene og følger energien gjennom både maskiner, økosystemer og jordplater.",
  laere: [
    "Lage en hypotese, finne variablene og planlegge et forsøk der bare én ting endres",
    "Regne ut gjennomsnitt, lese grafer og vurdere hvor sikre målingene er",
    "Vurdere risiko i et forsøk og vite hva du gjør hvis noe går galt",
    "Regne ut massetetthet og forklare hvorfor noe flyter",
    "Skille mellom rene stoffer og blandinger, og velge en måte å skille stoffer på",
    "Forklare hvordan et atom er bygd, og hva en atommodell viser og ikke viser",
    "Bruke periodesystemet til å finne ut hvordan et grunnstoff oppfører seg",
    "Forklare hvorfor atomer binder seg til hverandre, og lese kjemiske formler",
    "Kjenne igjen en kjemisk reaksjon og balansere enkle reaksjonslikninger",
    "Bruke loven om massebevaring til å forklare og regne ut hvor stoffene blir av",
    "Bruke mikroskop, regne ut forstørrelse og gjøre om mellom millimeter og mikrometer",
    "Sammenligne celler hos dyr, planter, sopp og bakterier, og forklare hvordan formen passer til oppgaven",
    "Forklare hvordan levende og ikke-levende faktorer virker sammen i et økosystem",
    "Forklare fotosyntese og celleånding, og følge karbonet gjennom kretsløpet",
    "Gi eksempler på samisk kunnskap om naturen og hvordan den brukes i forvaltning",
    "Følge energien gjennom en energikjede og regne ut virkningsgrad",
    "Forklare de tre måtene varme sprer seg på, og forskjellen på varme og temperatur",
    "Bruke Newtons lover og regne på fart, strekning og tid",
    "Forklare hvordan jordplatene beveger seg, og hvilke observasjoner som viser det",
    "Forklare hvordan et system med sender og mottaker virker, og hva digitale signaler er"
  ],
  ikke: [
    ["Syrer og baser, organiske stoffer og ulike typer forbrenning", 9],
    ["Hvordan vi regner på strøm, spenning og motstand, og hvordan strøm blir laget", 9],
    ["Evolusjon og arv", 9],
    ["Nervesystemet, hormonene, rus og seksuell helse", 9],
    ["Å programmere modeller av noe i naturen", 9],
    ["Drivhuseffekten og klimaendringene i dybden", 10],
    ["Valg som gjelder kropp og helse, og forskning på for eksempel vaksiner", 10],
    ["Miljøet når vi bruker energi, og dilemmaer om naturen", 10]
  ],
  kap: [
    { navn: "Arbeide som en forsker", om: "Variabler, målinger, usikkerhet og sikkerhet.", tegn: ["fysikk", "stoff"], ferd: { "nf8-metode": "KM13854", "nf8-data": "KM13855 KM13854", "nf8-risiko": "KM13857" } },
    { navn: "Stoffene rundt oss", om: "Fra tetthet og blandinger til atomene og systemet deres.", tegn: ["stoff", "fysikk"], ferd: { "nf8-tetthet": "", "nf8-blandinger": "", "nf8-atomer": "KM13862 KM13856", "nf8-periodesystem": "KM13862", "nf8-forbindelser": "KM13862" } },
    { navn: "Kjemiske reaksjoner", om: "Atomene bytter plass, men ingen blir borte.", tegn: ["stoff"], ferd: { "nf8-reaksjoner": "KM13861", "nf8-formler": "KM13861", "nf8-massebevaring": "KM13861" } },
    { navn: "Celler", om: "Den minste delen av alt som lever.", tegn: ["celle"], ferd: { "nf8-mikroskop": "KM13867", "nf8-celler": "KM13867" } },
    { navn: "Økosystemet", om: "Livet, lufta og jorda henger sammen.", tegn: ["natur", "dyr", "jord"], ferd: { "nf8-okosystem": "KM13868 KM13856", "nf8-fotosyntese": "KM13870", "nf8-karbon": "KM13870 KM13868", "nf8-samisk": "KM13869" } },
    { navn: "Energi og krefter", om: "Hva som får ting til å skje, og hvor energien blir av.", tegn: ["fysikk"], ferd: { "nf8-energi": "KM13864", "nf8-varme": "KM13864", "nf8-krefter": "" } },
    { navn: "Jorda", om: "Kontinentene flytter seg under føttene dine.", tegn: ["jord"], ferd: { "nf8-plater": "KM13871" } },
    { navn: "Teknologi", om: "Signaler, sensorer og maskiner som bestemmer.", tegn: ["bolger", "fysikk"], ferd: { "nf8-teknologi": "KM13859" } }
  ]
});
