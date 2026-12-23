/* Planen for naturfag på Påbygging til generell studiekompetanse (VG3). Formatet står i js/plan.js. Ferdighetene ligger i fag/natur-13.js, natur-13b.js og natur-13c.js. */
plan("natur", 13, {
  sett: ["natur-pb"],
  kort: "Naturfag på Påbygging: hvordan kunnskap blir til, bølger og stråling, universet, DNA og evolusjon, klima, bioteknologi og miljøgifter.",
  laere: [
    "Skille mellom hypotese, modell og teori, og vise hvordan ny kunnskap endrer bildet vårt av verden",
    "Lese, endre og lage små programmer i Python som modellerer noe i naturen, og vurdere om modellen er til å stole på",
    "Bruke bølgelikningen, og forklare refleksjon, brytning, bøyning, interferens og dopplereffekt",
    "Plassere strålingstyper i det elektromagnetiske spekteret, og regne med halveringstid og dose",
    "Vurdere påstander om stråling og helse ut fra fakta og kilder",
    "Forklare hvordan mobil, wi-fi, GPS og radio sender informasjon uten ledning",
    "Gjøre rede for big bang og observasjonene som støtter teorien",
    "Forklare hvordan DNA blir til proteiner, og bruke krysningsskjema og slektstavler",
    "Forklare hvordan arv, variasjon og naturlig utvalg fører til evolusjon",
    "Gjøre rede for drivhuseffekten, og for hva klimaendringer gjør med artene",
    "Gi eksempler på bioteknologi, fra insulin til CRISPR, og kjenne hovedtrekkene i norsk lov",
    "Drøfte etiske spørsmål med fakta, verdier og argumenter fra flere sider",
    "Forklare hvorfor miljøgifter hoper seg opp i næringskjeder, og vurdere tiltak"
  ],
  ikke: [],
  uten: {},
  kap: [
    { navn: "Slik blir kunnskap til", om: "Hypoteser, modeller og teorier, og programmer som etterligner naturen.", tegn: ["fysikk", "stoff", "natur"],
      ferd: { "nfp-forskning": "KM13962", "nfp-modeller": "KM13962", "nfp-programmering": "KM13963", "nfp-simulering": "KM13963" } },
    { navn: "Bølger, lyd og lys", om: "Det som er felles for alle bølger, og det som er spesielt for lyd og lys.", tegn: ["bolger"],
      ferd: { "nfp-bolger": "KM13966", "nfp-lyd": "KM13966", "nfp-lys": "KM13966" } },
    { navn: "Stråling", om: "Fra radiobølger til gammastråling, og hva det betyr for helsa.", tegn: ["bolger", "fysikk"],
      ferd: { "nfp-straling": "KM13965", "nfp-ioniserende": "KM13965", "nfp-stralehelse": "KM13965" } },
    { navn: "Trådløs kommunikasjon", om: "Hvordan bilder, tale og tekst blir til bølger og tilbake igjen.", tegn: ["bolger"],
      ferd: { "nfp-tradlos": "KM13970", "nfp-signaler": "KM13970" } },
    { navn: "Universet", om: "Stjernenes liv, lyset de sender ut, og bevisene for big bang.", tegn: ["rom", "bolger", "kjemi"],
      ferd: { "nfp-stjerner": "KM13964", "nfp-bigbang": "KM13964" } },
    { navn: "DNA og arv", om: "Fra oppskriften i cellekjernen til egenskapene du kan se.", tegn: ["celle"],
      ferd: { "nfp-dna": "KM13967", "nfp-protein": "KM13967", "nfp-arv": "KM13967" } },
    { navn: "Evolusjon og klima", om: "Hvordan arter blir til og endrer seg, og hva et varmere klima gjør.", tegn: ["natur", "dyr", "celle", "jord", "fysikk"],
      ferd: { "nfp-evolusjon": "KM13967 KM13971", "nfp-drivhus": "KM13971", "nfp-klima": "KM13971" } },
    { navn: "Bioteknologi", om: "Teknikkene, bruken, lovene og de etiske spørsmålene.", tegn: ["celle"],
      ferd: { "nfp-bioteknologi": "KM13968", "nfp-genredigering": "KM13968", "nfp-etikk": "KM13968" } },
    { navn: "Miljøgifter", om: "Hvordan gift hoper seg opp, og hva vi kan gjøre med det.", tegn: ["natur", "jord"],
      ferd: { "nfp-miljogifter": "KM13969", "nfp-tiltak": "KM13969" } }
  ]
});
