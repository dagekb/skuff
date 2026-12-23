/* Læreplanen for fysikk 2 (VG3). Kompetansemålene står i plan/maal.js (sett "fysikk-2"). Bygger på fysikk 1, men minner om formlene som trengs.
   Usikkerhet kommer først, for den brukes i forsøkene videre. Numerisk regning (KM5120) er med både i kast og i baner. */
plan("fysikk", 13, {
  sett: ["fysikk-2"],
  kort: "Kast, sirkler og baner, felt og induksjon, relativitet og kvantefysikk, med modeller, forsøk og små program",
  laere: [
    "Regne på kast og sirkelbevegelse med vektorer og Newtons lover",
    "Regne ut baner som ikke har noen enkel formel, med små tidssteg i Python",
    "Bruke gravitasjonsloven og energibevaring på planeter, satellitter og romsonder",
    "Regne på krefter, energi og baner i elektriske og magnetiske felt",
    "Finne retninger med høyrehåndsregler og Lenz' lov",
    "Forklare hvordan endring i magnetisk fluks gir spenning, og hvordan generatorer og transformatorer virker",
    "Forklare tidsforlengelse, hvileenergi og krumming av romtiden, og regne på dem",
    "Forklare hva som skiller kvanteobjekter fra vanlige ting, fra fotoelektrisk effekt til sammenfiltring",
    "Kjenne Standardmodellen og se hva internasjonalt forskningssamarbeid har funnet ut",
    "Planlegge og videreutvikle egne forsøk, regne ut usikkerhet og vurdere om resultatet holder"
  ],
  ikke: [],   // VG3 er siste trinn
  uten: {},
  kap: [
    { navn: "Målinger og bevegelse", om: "Usikkerhet, vektorer og kast, med og uten luftmotstand", tegn: ["fysikk"], ferd: {
      "fy2-usikkerhet": "KM5117",
      "fy2-vektorer": "KM5119",
      "fy2-kast": "KM5119",
      "fy2-numerisk": "KM5120"
    } },
    { navn: "Sirkelbevegelse", om: "Hvorfor alt som svinger, har akselerasjon inn mot sentrum", tegn: ["fysikk"], ferd: {
      "fy2-sirkel": "KM5124",
      "fy2-sving": "KM5124"
    } },
    { navn: "Gravitasjon", om: "Fra eplet til planetene: krefter, baner og energi", tegn: ["fysikk"], ferd: {
      "fy2-gravitasjon": "KM5116 KM5138",
      "fy2-satellitter": "KM5116",
      "fy2-unnslipning": "KM5116",
      "fy2-banekode": "KM5120 KM5116"
    } },
    { navn: "Elektriske felt", om: "Krefter og energi rundt ladninger", tegn: ["bolger"], ferd: {
      "fy2-efelt": "KM5138",
      "fy2-potensial": "KM5138"
    } },
    { navn: "Magnetfelt", om: "Krefter på ladninger i fart og på ledninger med strøm", tegn: ["fysikk", "bolger", "rom"], ferd: {
      "fy2-magnetfelt": "KM5138",
      "fy2-partikkelbane": "KM5138",
      "fy2-stromkraft": "KM5138",
      "fy2-feltbruk": "KM5123 KM5138"
    } },
    { navn: "Induksjon", om: "Slik blir bevegelse til strøm", tegn: ["fysikk", "bolger"], ferd: {
      "fy2-fluks": "KM5118",
      "fy2-induksjon": "KM5118 KM5139",
      "fy2-generator": "KM5139",
      "fy2-transformator": "KM5139"
    } },
    { navn: "Relativitet", om: "Når farten er enorm eller gravitasjonen sterk", tegn: ["bolger", "rom"], ferd: {
      "fy2-tid": "KM5122",
      "fy2-energimasse": "KM5122",
      "fy2-generell": "KM5122"
    } },
    { navn: "Kvantefysikk", om: "Lys i pakker, bølger av materie og partiklene alt er laget av", tegn: ["bolger"], ferd: {
      "fy2-foton": "KM5121",
      "fy2-fotoelektrisk": "KM5121",
      "fy2-materiebolger": "KM5121",
      "fy2-usikkerhetsrelasjon": "KM5121",
      "fy2-kvantesystem": "KM5121",
      "fy2-partikler": "KM5115"
    } },
    { navn: "Forskning og prosjekt", om: "Hvordan ny kunnskap blir til, og hvordan du lager din egen", tegn: ["fysikk", "bolger"], ferd: {
      "fy2-forskning": "KM5115",
      "fy2-prosjekt": "KM5123 KM5117"
    } }
  ]
});
