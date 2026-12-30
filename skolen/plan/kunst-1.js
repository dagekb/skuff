/* Kunst og håndverk 1. trinn. Målene er etter 2. trinn. Å se for seg framtiden med tegning og skisse (KM13523) ligger på 2. trinn. */
plan("kunst", 1, {
  sett: [], mot: "kunst-2",
  kort: "Farger, former, tegning, leire, tre, tekstil og ekte kunst",
  laere: [
    "Finne, navngi og blande farger, og bruke ulike streker og former",
    "Tegne og male det du ser og det du finner på",
    "Kjenne forskjell på materialer og lage små ting i leire, papir, stoff og tre",
    "Bruke enkle verktøy trygt sammen med en voksen, og rydde etter deg",
    "Bygge med det som ligger i naturen, og kjenne igjen lavvo, gamme og stabbur",
    "Se lenge på kunst, fortelle med bilder og vise fram det du har laget"
  ],
  ikke: [
    ["Fargesirkelen, og farger som blir lysere og mørkere", 2],
    ["Rytme, og mønster der du lager reglene selv", 2],
    ["Fotografere og lage bilder digitalt", 2],
    ["Veve, sy i knapper og sage", 2],
    ["Tegne hvordan noe kan bli i framtiden", 2],
    ["Tegne tredimensjonalt, med skygge", 4]
  ],
  uten: {},
  kap: [
    { navn: "Farger og streker", om: "Finn farger, bland nye, og tegn ulike streker.", tegn: ["kunst", "handverk"], ferd: { "kh1-farger": "KM13518", "kh1-blande": "KM13518", "kh1-streker": "KM13518" } },
    { navn: "Former og mønster", om: "Se former i alt, og lag mønster som gjentar seg.", tegn: ["kunst"], ferd: { "kh1-former": "KM13518 KM13519", "kh1-monster": "KM13518" } },
    { navn: "Tegne og male", om: "Se nøye, begynn med store former, og mal det du ser.", tegn: ["kunst", "handverk"], ferd: { "kh1-tegne": "KM13519", "kh1-male": "KM13519" } },
    { navn: "Kjenn og form", om: "Hvordan kjennes tingene? Og hva kan leira bli til?", tegn: ["kunst", "handverk"], ferd: { "kh1-kjenne": "KM13516", "kh1-leire": "KM13515" } },
    { navn: "Klippe, lime og sy", om: "Papir, saks og lim, og de første stingene.", tegn: ["kunst", "handverk"], ferd: { "kh1-klippe": "KM13515", "kh1-sy": "KM13515" } },
    { navn: "Tre, verktøy og natur", om: "Hva verktøyet gjør, hvordan tre blir glatt, og hytter av pinner.", tegn: ["kunst", "handverk", "design"], ferd: { "kh1-verktoy": "KM13515", "kh1-tre": "KM13515", "kh1-natur": "KM13520" } },
    { navn: "Bilder og fortellinger", om: "Ekte kunst, tegneserier og din egen utstilling.", tegn: ["kunst", "handverk", "design", "kunstverk"], ferd: { "kh1-bilder": "KM13517", "kh1-fortelling": "KM13522", "kh1-visefram": "KM13521" } }
  ]
});
