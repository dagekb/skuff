/* Plan for kunst og håndverk, 3. trinn. Målene «etter 4. trinn» deles med 4. trinn: her er den første halvdelen
   (materialer, enkle teknikker, dybde i bilder, bygninger og symboler), og 4. trinn går videre med lengre arbeider. */
plan("kunst", 3, {
  sett: [],
  mot: "kunst-4",
  kort: "Tre, leire, tekstil, bilder med dybde, hus, symboler og kunst fra hele verden",
  laere: [
    "Spikke trygt, og vite hva du gjør når kniven er i bruk",
    "Sette sammen tre med lim, spiker og andre løsninger",
    "Forme en skål i leire med tommel, pølser og plater, og feste delene",
    "Sy for hånd med forsting, attersting og kastesting",
    "Hekle med fingrene, og lage luftmasker med heklenål",
    "Tove ull i såpe og vann, og vite hvorfor ulla tover seg",
    "Kjenne igjen materialer fra naturen og hva de passer til",
    "Fortelle om håndverk fra Norge og andre land, og om samisk duodji",
    "Tegne dybde med overlapping, og med ting som blir mindre når de er langt borte",
    "Velge utsnitt når du tegner og fotograferer",
    "Forklare hvorfor hus er laget ulikt, og tegne forslag til nye",
    "Tolke symboler, og lage dine egne",
    "Se på kunst fra flere verdensdeler, og vise den på skjerm",
    "Gå fra idé til skisse, prøve og ferdig ting",
    "Reparere, bruke om igjen og lære det bort",
    "Lage en utstilling som andre har lyst til å se"
  ],
  ikke: [
    ["Måle, sage og bore delene til en ting av tre", 4],
    ["Tegne hus ovenfra, som en plantegning", 4],
    ["Endre bilder digitalt", 4],
    ["Sy på symaskin", 5],
    ["Tegne perspektiv med forsvinningspunkt", 6]
  ],
  uten: {},
  kap: [
    { navn: "Tre og leire", om: "Spikk, bygg og form.", tegn: ["handverk", "kunst"], ferd: { "kh3-spikke": "KM13524", "kh3-sammen": "KM13524", "kh3-leire": "KM13524" } },
    { navn: "Nål, garn og ull", om: "Sy, hekle og tove.", tegn: ["handverk", "kunst"], ferd: { "kh3-sting": "KM13524", "kh3-hekle": "KM13524", "kh3-toving": "KM13524 KM13526" } },
    { navn: "Fra naturen", om: "Materialer og håndverk.", tegn: ["handverk", "design", "kunst"], ferd: { "kh3-materialer": "KM13526", "kh3-tradisjon": "KM13526", "kh3-duodji": "KM13526" } },
    { navn: "Bilder med dybde", om: "Foran, bak, nær og langt borte.", tegn: ["kunst"], ferd: { "kh3-overlapping": "KM13530", "kh3-forminskning": "KM13530", "kh3-utsnitt": "KM13531" } },
    { navn: "Hus, tegn og verden", om: "Bygninger, symboler og kunst.", tegn: ["design", "kunst", "kunstverk"], ferd: { "kh3-bygninger": "KM13528", "kh3-symboler": "KM13529", "kh3-verden": "KM13532" } },
    { navn: "Ideer, gjenbruk og utstilling", om: "Finn på, ta vare på og vis fram.", tegn: ["design", "kunst"], ferd: { "kh3-prosess": "KM13525", "kh3-gjenbruk": "KM13527", "kh3-visefram": "KM13533" } }
  ]
});
