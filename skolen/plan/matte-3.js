/* Planen for matte, 3. trinn. Formatet står i js/plan.js. Ferdighetene ligger i fag/matte-3.js og fag/matte-3b.js (og m4-koordinat i fag/matte-4.js). */
plan("matte", 3, {
  sett: ["matte-3"],
  kort: "Dette året handler mye om ganging: hva det er, hvordan du kan tegne det, og lure måter å regne på. Du lærer også å finne areal, holde ting i balanse og sette punkter i et koordinatsystem.",
  laere: [
    "Legge sammen og trekke fra med store tall, og velge en lur måte å gjøre det på",
    "Bruke pluss til å sjekke et minusstykke",
    "Forklare hva 4 · 6 betyr, og vise det med grupper, rader, tabell og tegning",
    "Doble og halvere tall i hodet",
    "Kunne gangetabellen fra 1 til 10",
    "Bytte om, slå sammen og dele opp gangestykker, så de blir lettere",
    "Dele likt, og bruke ganging for å finne svaret",
    "Lage dine egne regnefortellinger med pluss, minus, ganging og deling",
    "Bruke tegnene =, < og > riktig, også når det står regnestykker på begge sider",
    "Finne ut hva som mangler for at en vekt skal være i balanse",
    "Finne arealet av en flate med ruter og kvadratcentimeter",
    "Lese av og sette punkter som (3, 2) i et koordinatsystem",
    "Følge og lage regler og oppskrifter i spill på et rutebrett",
    "Lese klokka og finne ut hvor lang tid noe tar"
  ],
  ikke: [
    ["Dele på flere måter, og dele når det blir en rest", 4],
    ["Gange og dele større tall, som 6 · 47 og 84 : 6", 4],
    ["Gjøre overslag og regne ut volum", 4],
    ["Lage små programmer med løkker og vilkår", 4],
    ["Regne med brøk, og finne brøk på tallinja", 5],
    ["Tall med komma, som 2,5", 5],
    ["Arealet av trekanter", 6],
    ["Tall under null", 7]
  ],
  kap: [
    { navn: "Tall til 1000", om: "Hundrere, tiere og enere, og hvor tallene ligger på tallinja.", ferd: {
      "m3-tall-1000": "", "m3-avrunding": "" } },
    { navn: "Pluss og minus", om: "Lure måter å regne på, og hvordan pluss og minus henger sammen.", ferd: {
      "m3-hoderegning": "KM13243 KM13244", "m3-pluss-minus-familie": "KM13244", "m3-lur-maate": "KM13243", "m3-oppstilling-pluss": "KM13243 KM13244", "m3-oppstilling-minus": "KM13243 KM13244", "m3-lag-problem": "KM13243" } },
    { navn: "Likt, ulikt og i balanse", om: "Hva betyr egentlig =, < og >? Og når står en vekt rett?", ferd: {
      "m3-likhet": "KM13249 KM13250", "m3-ulikhet": "KM13249", "m3-likevekt": "KM13250 KM13249" } },
    { navn: "Hva er ganging?", om: "Like grupper, rader, tabeller og tegninger. Og det dobbelte av alt mulig.", ferd: {
      "m3-gange-grupper": "KM13245 KM13247", "m3-gange-rader": "KM13245 KM13247", "m3-gange-vis": "KM13247", "m3-dobling": "KM13254" } },
    { navn: "Gangetabellen", om: "Ta én tabell om gangen, og bruk dem du kan, til å finne de nye.", ferd: {
      "m3-gange-2-5-10": "KM13245 KM13254", "m3-gange-3-4": "KM13245 KM13254", "m3-gange-6-7": "KM13248", "m3-gange-8-9": "KM13248 KM13254" } },
    { navn: "Lure regler for ganging", om: "Bytt om, slå sammen og del opp, uten at svaret endrer seg.", ferd: {
      "m3-gange-bytt": "KM13248", "m3-gange-del-opp": "KM13248" } },
    { navn: "Ganging og deling", om: "Del likt, og lag fortellinger av regnestykkene.", ferd: {
      "m3-dele-likt": "KM13246", "m3-gange-dele": "KM13246", "m3-gange-problem": "KM13246", "m3-fortelling": "KM13246 KM13243" } },
    { navn: "Areal og omkrets", om: "Hvor mye plass tar en flate, og hvor langt er det rundt?", ferd: {
      "m3-areal": "KM13253", "m3-areal-cm": "KM13253", "m3-omkrets": "" } },
    { navn: "Koordinatsystemet", om: "Finn punkter, let etter skatter og følg reglene i spill.", ferd: {
      "m3-koordinat": "KM13251", "m4-koordinat": "KM13251", "m3-koordinat-vei": "KM13252 KM13251", "m3-koordinat-spill": "KM13252 KM13251" } },
    { navn: "Klokka, vekt og diagram", om: "Nyttige ting du bruker hver dag.", ferd: {
      "m3-klokka": "", "m3-masse-volum": "", "m3-diagram": "" } },
    { navn: "Litt foran: brøk", om: "Dette lærer de fleste på 5. trinn. Her kan du prøve deg allerede nå.", ferd: {
      "m3-brok-hel": "", "m3-brok-mengde": "" } }
  ]
});
