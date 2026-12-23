/* Planen for naturfag, VG1 studieforberedende. Formatet står i js/plan.js. Ferdighetene ligger i fag/natur-11-sf.js, natur-11-sfb.js og natur-11-sfc.js. */
plan("natur", 11, {
  kurs: "Studieforberedende", navn: "Studieforberedende", sett: ["natur-vg1"],
  kort: "Bølger og stråling, universet, kjemi med karbon, mat og helse, gener og evolusjon, og bioteknologi med etikk.",
  laere: [
    "Finne en problemstilling som kan undersøkes, og velge en metode som passer",
    "Regne med gjennomsnitt og usikkerhet, og si hva dataene egentlig viser",
    "Vurdere risiko og velge vernetiltak før et forsøk, og behandle avfallet riktig",
    "Lese, endre og skrive små programmer som modellerer noe i naturen",
    "Bruke bølgelikningen, og forklare hvordan lyd og lys oppfører seg",
    "Forklare hvordan mobil, wifi, radio og fiber sender informasjon",
    "Skille mellom ikke-ioniserende og ioniserende stråling, og regne med halveringstid og dose",
    "Gjøre rede for bevisene for big bang og for hvordan stjerner lever og dør",
    "Bruke bindinger til å forklare hvorfor stoffer har ulike egenskaper",
    "Kjenne igjen karbonforbindelser og følge karbonet i kretsløpet",
    "Forklare hvordan miljøgifter hoper seg opp, og hvilke råd som gjelder",
    "Gjøre rede for næringsstoffene og drøfte variert mat for helse og miljø",
    "Vurdere om et helseråd er til å stole på",
    "Forklare hvordan DNA blir til proteiner, og bruke krysningsskjema",
    "Forklare evolusjon med arv, variasjon og utvalg, og se hva klimaet gjør med artene",
    "Drøfte bruk av bioteknologi med fakta, verdier og argumenter fra flere sider"
  ],
  ikke: [
    ["Bevegelse, krefter og energi med mer regning, hvis du velger fysikk", 12],
    ["Stoffmengde, syrer og likevekter, hvis du velger kjemi", 12],
    ["Cellen, kroppen og økosystemene i dybden, hvis du velger biologi", 12],
    ["Relativitetsteori og kvantefysikk, hvis du velger fysikk 2", 13],
    ["Organiske reaksjoner og analyse, hvis du velger kjemi 2", 13],
    ["Mer om genteknologi og evolusjon, hvis du velger biologi 2", 13]
  ],
  kap: [
    { navn: "Forskerens verktøy", om: "Problemstillinger, data, sikkerhet og modeller du kan programmere.", tegn: ["stoff", "fysikk", "natur"], ferd: {
      "nfs-forskning": "KM13876 KM13878", "nfs-data": "KM13876", "nfs-risiko": "KM13877", "nfs-modellering": "KM13879" } },
    { navn: "Bølger og kommunikasjon", om: "Hva bølger er, hvordan vi hører, og hvordan en melding når fram uten ledning.", tegn: ["bolger"], ferd: {
      "nfs-bolger": "KM13883", "nfs-lyd": "KM13883", "nfs-kommunikasjon": "KM13890" } },
    { navn: "Stråling", om: "Fra radiobølger til gammastråling: Hva er farlig, hvor mye, og hvorfor?", tegn: ["bolger", "fysikk", "jord"], ferd: {
      "nfs-stralingem": "KM13882 KM13890", "nfs-ioniserende": "KM13882 KM13879", "nfs-dose": "KM13882" } },
    { navn: "Universet", om: "Hvordan vi vet at universet utvider seg, og hvor grunnstoffene i kroppen kommer fra.", tegn: ["rom"], ferd: {
      "nfs-bigbang": "KM13887 KM13878", "nfs-stjerner": "KM13887" } },
    { navn: "Bindinger og karbon", om: "Hvorfor stoffer er som de er, og hvorfor karbon er i alt som lever.", tegn: ["stoff", "kjemi", "jord"], ferd: {
      "nfs-bindinger": "KM13880", "nfs-egenskaper": "KM13880 KM13877", "nfs-organisk": "KM13881", "nfs-karbon": "KM13881" } },
    { navn: "Mat, helse og miljø", om: "Næringsstoffer, miljøgifter og helseråd: Hva vet vi, og hvem kan du stole på?", tegn: ["natur", "kropp", "kjemi", "celle"], ferd: {
      "nfs-miljogifter": "KM13886", "nfs-naring": "KM13888 KM13886", "nfs-helse": "KM13889 KM13888", "nfs-kilder": "KM13889" } },
    { navn: "Gener og evolusjon", om: "Fra baser i DNA til egenskaper, arter og livet i et klima som endrer seg.", tegn: ["celle", "natur", "dyr", "jord"], ferd: {
      "nfs-dna": "KM13884", "nfs-arv": "KM13884", "nfs-evolusjon": "KM13884 KM13891 KM13878", "nfs-klima": "KM13891 KM13879" } },
    { navn: "Bioteknologi", om: "Verktøyene som leser og endrer gener, og spørsmålene de gir oss.", tegn: ["celle"], ferd: {
      "nfs-bioteknologi": "KM13885", "nfs-etikk": "KM13885" } }
  ]
});
