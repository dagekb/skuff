/* Planen for matte på 5. trinn: rekkefølge, kapitler og hvilke kompetansemål hver ferdighet øver på (KV1024, etter 5. trinn). */
plan("matte", 5, {
  sett: ["matte-5"],
  kort: "Dette er brøkåret. Du lærer hva en brøk er, og hvordan du regner med den. Du lærer også likninger, regneark, sjanse, tid og programmering.",
  laere: [
    "Bruke brøk som del av en hel, del av en mengde, deling og et tall på tallinja",
    "Oversette mellom tegning, tekst, tall og situasjon",
    "Utvide, forkorte og sammenligne brøker, og bytte mellom uekte brøk og blandet tall",
    "Legge sammen og trekke fra brøker, gange brøk med hele tall og finne en brøkdel av et tall",
    "Lage og løse tekstoppgaver med brøk",
    "Se sammenhengen mellom brøk, desimaltall og prosent",
    "Velge gode regnestrategier med store tall, i hodet og på papir, og forklare hva du tenker",
    "Løse likninger og teste om løsningen stemmer",
    "Regne ut sjansen for noe i spill, og se om et spill er rettferdig",
    "Bruke formler i regneark, og lage budsjett og regnskap",
    "Regne ut hvor lenge noe varer, lese rutetabeller og regne med dager og tidssoner",
    "Lage programmer med variabler, vilkår og løkker, og finne feil i dem",
    "Øve på mer som er nyttig å kunne: tall under null, vinkler, omkrets og areal, måleenheter og gjennomsnitt"
  ],
  ikke: [
    ["Gange og dele brøk med brøk", 6],
    ["Regne med desimaltall i gange- og delestykker med flere desimaler", 6],
    ["Regne ut prosent av alle slags tall, og hva noe koster med rabatt", 6],
    ["Regne ut hvor mange prosent noe har økt eller minket", 7],
    ["Regne pluss og minus med negative tall", 7],
    ["Volum og overflate av figurer", 6],
    ["Likninger med brøk og parenteser", 8]
  ],
  uten: {},
  kap: [
    { navn: "Hele tall og strategier", ferd: { "m5-store-tall": "KM13268", "m5-hode": "KM13268", "m5-gange": "KM13268", "m5-dele": "KM13268", "m5-skriftlig": "KM13268", "m5-negative": "" } },
    { navn: "Hva er en brøk?", ferd: { "m5-brok-del": "KM13266 KM13267", "m5-brok-mengde": "KM13266 KM13267", "m5-brok-divisjon": "KM13266 KM13269", "m5-brok-tallinje": "KM13266 KM13267", "m5-brok-oversett": "KM13267 KM13269" } },
    { navn: "Like store brøker", ferd: { "m5-utvide": "KM13268 KM13267", "m5-blandet": "KM13266 KM13267", "m5-sammenlign": "KM13268 KM13266" } },
    { navn: "Regne med brøk", ferd: { "m5-brok-pluss": "KM13268 KM13269", "m5-brok-gange": "KM13268 KM13269", "m5-brok-av": "KM13268 KM13269", "m5-brok-tekst": "KM13269 KM13267" } },
    { navn: "Brøk, desimaltall og prosent", ferd: { "m5-prosent": "KM13265", "m5-bdp": "KM13265 KM13267", "m5-desimal": "KM13268 KM13265" } },
    { navn: "Likninger og ukjente tall", ferd: { "m5-ukjent": "KM13274", "m5-likning": "KM13274", "m5-variabler": "KM13274" } },
    { navn: "Sjanse, spill og data", ferd: { "m5-sjanse": "KM13270", "m5-spill": "KM13270", "m5-snitt": "" } },
    { navn: "Penger i regneark", ferd: { "m5-regneark": "KM13271", "m5-budsjett": "KM13271" } },
    { navn: "Tid", ferd: { "m5-tid": "KM13273", "m5-rute": "KM13273" } },
    { navn: "Programmering", ferd: { "m5-kode": "KM13272", "m5-kode-vilkar": "KM13272", "m5-kode-bygg": "KM13272" } },
    { navn: "Figurer og mål", ferd: { "m5-vinkler": "", "m5-sammensatt": "", "m5-maaleenheter": "" } }
  ]
});
