/* Planen for matte, VG1, kurset 1T (teoretisk matematikk). Formatet står i js/plan.js. Ferdighetene ligger i fag/matte-11.js og fag/matte-11b.js.
   Kapitlene med kurs "1P 1T" er felles stoff og vises i begge kursene. */
plan("matte", 11, {
  kurs: "1T", navn: "1T", sett: ["matte-1T"],
  kort: "Teoretisk matematikk for deg som vil videre med realfag: algebra, funksjoner, vekstfart og trigonometri. Du lærer også å bevise, modellere og løse problemer med digitale verktøy.",
  laere: [
    "Regne med potenser, røtter og bokstavuttrykk, og faktorisere med kvadratsetningene",
    "Løse andregradslikninger, likninger med brøk og likningssett, og velge en metode som passer",
    "Løse ulikheter med fortegnslinje, og forklare hvorfor tegnet av og til må snus",
    "Forklare forskjellen på et uttrykk, en likning, en identitet og en funksjon",
    "Dele polynomer på hverandre, og bruke det til å faktorisere og finne nullpunkter",
    "Beskrive grafen til polynomfunksjoner, rasjonale funksjoner, potensfunksjoner og eksponentialfunksjoner",
    "Finne gjennomsnittlig og momentan vekstfart, og forklare hva den deriverte forteller",
    "Bruke derivasjon til å finne topp- og bunnpunkter, tangenter og den beste løsningen på et problem",
    "Lage modeller fra tekst og målinger, og vurdere når de er til å stole på",
    "Bruke sinus, cosinus og tangens i alle trekanter, også når en vinkel er større enn 90°",
    "Forklare hvorfor sinussetningen, cosinussetningen og arealsetningen stemmer",
    "Følge et bevis, finne feil i det og lage enkle bevis selv",
    "Bruke CAS, graftegner, regneark og programmering, og tolke det du får ut"
  ],
  ikke: [
    ["Derivere produkter, brøker, røtter og eksponentialfunksjoner", 12],
    ["Tallet e og naturlige logaritmer", 12],
    ["Grenseverdier og kontinuitet", 12],
    ["Vektorer i planet", 12],
    ["Kombinatorikk og sannsynlighetsfordelinger", 12],
    ["Integrasjon og areal under grafer", 13],
    ["Trigonometriske funksjoner og radianer", 13],
    ["Induksjonsbevis og rekker", 13]
  ],
  kap: [
    { navn: "Tall, potenser og røtter", kurs: "1P 1T", om: "Regnereglene for potenser og røtter, og tall på standardform.", ferd: {
      "m11-potenser": "KM373", "m11-standardform": "KM373", "m11-rotter": "KM373" } },
    { navn: "Prosent og enheter", kurs: "1P 1T", om: "Vekstfaktor, promille og sammensatte enheter.", ferd: {
      "m11-vekstfaktor": "KM324", "m11-promille": "KM324", "m11-enheter": "KM326" } },
    { navn: "Likninger og formler", kurs: "1P 1T", om: "Finn det ukjente tallet, også når det står i en brøk eller i en formel.", ferd: {
      "m11-likninger": "KM12755 KM335" } },
    { navn: "Funksjoner og rette linjer", kurs: "1P 1T", om: "Hva en funksjon er, og hvordan en rett linje beskriver jevn endring.", ferd: {
      "m11-funksjonsbegrep": "KM12768 KM12763 KM322", "m11-lineaer": "KM12757 KM322 KM372" } },
    { navn: "Algebra", om: "Skriv om uttrykk, faktoriser og forkort. Dette bruker du i resten av kurset.", ferd: {
      "m11-kvadratsetninger": "KM12759", "m11-fullstendig": "KM12759", "m11-identitet": "KM12763", "m11-rasjonale": "KM12755" } },
    { navn: "Andregradslikninger og andregradsfunksjoner", om: "Løsningene av likningen er nullpunktene til funksjonen.", ferd: {
      "m11-andregrad": "KM12755 KM12759", "m11-andregrad-graf": "KM12759 KM12768" } },
    { navn: "Likningssett og ulikheter", kurs: "1T 2P", om: "To likninger på en gang, og svar som er hele områder på tallinja.", ferd: {
      "m11-likningssett": "KM12755 KM449", "m11-ulikheter": "KM12755 KM12759 KM449" } },
    { navn: "Polynomer", om: "Tredjegradsfunksjoner, polynomdivisjon og ulikheter av høyere grad.", ferd: {
      "m11-polynom": "KM12768", "m11-polynomdivisjon": "KM12761", "m11-ulikhet-hoyere": "KM12761 KM12755" } },
    { navn: "Flere typer funksjoner", om: "Rasjonale funksjoner, potensfunksjoner og eksponentialfunksjoner, og logaritmer som finner eksponenten.", ferd: {
      "m11-rasjonale-funksjoner": "KM12768 KM12761", "m11-potensfunksjoner": "KM12768 KM12755", "m11-eksponential": "KM12768 KM12757", "m11-logaritmer": "KM12755" } },
    { navn: "Vekstfart og derivasjon", om: "Hvor fort noe endrer seg, akkurat nå og i gjennomsnitt.", ferd: {
      "m11-vekstfart": "KM12758", "m11-derivert-def": "KM12758", "m11-derivasjon": "KM12758", "m11-tangent": "KM12758", "m11-derivert-graf": "KM12758 KM12768", "m11-derivert-praksis": "KM12758 KM12757", "m11-optimering": "KM12757 KM12759 KM12758" } },
    { navn: "Modellering", om: "Lag en modell av en situasjon eller av målinger, og vurder hvor langt den gjelder.", ferd: {
      "m11-formeloppsett": "KM12762 KM12757", "m11-regresjon": "KM12757 KM12762 KM12760", "m11-mattetekst": "KM12760 KM12757" } },
    { navn: "Trigonometri", om: "Lengder, vinkler og areal i alle slags trekanter.", ferd: {
      "m11-trig": "KM12765", "m11-enhetssirkel": "KM12765", "m11-eksakte": "KM12765", "m11-sinussetningen": "KM12765 KM12766", "m11-cosinussetningen": "KM12765 KM12766 KM12767", "m11-trigbevis": "KM12766 KM12764", "m11-trigproblem": "KM12767 KM12765" } },
    { navn: "Bevis og logikk", om: "Hva som følger av hva, og hvordan du viser at noe alltid stemmer.", ferd: {
      "m11-logikk": "KM12764", "m11-bevis": "KM12764" } },
    { navn: "Digitale verktøy og problemløsing", om: "Programmering, CAS og gode strategier når du ikke ser løsningen med en gang.", ferd: {
      "m11-program": "KM12756", "m11-cas": "KM12756 KM12762", "m11-problemlosing": "KM12756" } }
  ]
});
