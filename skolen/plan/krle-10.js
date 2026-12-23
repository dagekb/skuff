/* Planen for KRLE på 10. trinn. Her skal alle målene etter 10. trinn være dekket, og eleven skal være klar for muntlig eksamen. */
plan("krle", 10, {
  sett: ["krle-10"],
  kort: "Avslutningen av KRLE på ungdomsskolen: bruke fagbegreper presist, sammenligne religioner og livssyn, se dem i historien og i samfunnet i dag, bruke etikk og filosofi på nye spørsmål, vurdere kilder og drøfte muntlig og skriftlig.",
  laere: [
    "Bruke fagbegreper om religion og livssyn presist, og drøfte hva ordene får fram og skjuler.",
    "Sammenligne religioner og livssyn på samme punkt, og vise variasjon innenfor hver av dem.",
    "Kjenne utbredelsen i verden og i Norge, og vite hva tallene måler.",
    "Forklare hvordan religion har vært med på å endre samfunn, og hvordan samfunn har endret religion.",
    "Gjøre rede for samisk religion og andre urfolks religioner, fornorsking, forsoning og retten til hellige steder.",
    "Forklare sentrale ideer i livssynshumanismen, og skille humanist, ateist og agnostiker.",
    "Undersøke praksis utenfor trossamfunnene, som pilegrimsreiser, yoga, nyreligiøsitet og kulturkristendom.",
    "Gjøre rede for ulike syn på kjønn, kropp og seksualitet i religioner og livssyn, og for hva loven sier.",
    "Tolke religiøse motiver, symboler og stereotypier i film, spill, musikk og nyheter.",
    "Sammenligne etiske ideer fra sentrale skikkelser, og bruke Aristoteles, Kant, Mill og andre til å drøfte aktuelle saker.",
    "Reflektere over mening, frihet, lidelse, død og ansvar med hjelp fra ulike tradisjoner.",
    "Drøfte menneskerettigheter, fattigdom og bærekraft, også når rettigheter står mot hverandre.",
    "Kjenne igjen hets, propaganda og press på nettet, og vite hva man kan gjøre og hvor man får hjelp.",
    "Gjengi andres syn rettferdig, håndtere uenighet og avsløre dårlige argumenter.",
    "Velge, sammenligne og vurdere kilder, også svar fra KI.",
    "Bygge et resonnement, drøfte skriftlig og klare en muntlig eksamen."
  ],
  ikke: [
    ["Å analysere religion med ulike teorier og definisjoner, som et eget fag.", 13],
    ["Religion og politikk i dybden, og sekularisering som teori.", 13],
    ["Religionskritikk fra antikken til i dag.", 13],
    ["Diskursetikk, og grundig lesing av filosofiske tekster.", 13]
  ],
  uten: {},
  kap: [
    { navn: "Religioner i verden og i historien", om: "Begreper, sammenligning og religionenes plass i store endringer.", tegn: ["kart", "tro"], ferd: {
      "kr10-begreper": "KM14616",
      "kr10-sammenligne": "KM14612 KM14616",
      "kr10-historie": "KM14623 KM14612",
      "kr10-urfolk": "KM14614 KM14623" } },
    { navn: "Livssyn og religion i dag", om: "Humanisme, nye former for tro, kjønn og seksualitet, og religion på skjermen.", tegn: ["tro"], ferd: {
      "kr10-humanisme": "KM14624 KM14619",
      "kr10-praksis": "KM14613 KM14622",
      "kr10-seksualitet": "KM14615",
      "kr10-populaerkultur": "KM14622 KM14613" } },
    { navn: "Etikk og filosofi", om: "Gamle tanker brukt på nye spørsmål.", tegn: ["tro"], ferd: {
      "kr10-etiskeideer": "KM14625",
      "kr10-filosofi": "KM14626",
      "kr10-livssporsmaal": "KM14619 KM14624" } },
    { navn: "Rettigheter, nett og uenighet", om: "Hvordan lever vi sammen når vi tror og mener ulikt?", tegn: ["tro"], ferd: {
      "kr10-menneskerett": "KM14621 KM14615 KM14625",
      "kr10-nettetikk": "KM14620 KM14626",
      "kr10-perspektiv": "KM14618 KM14620" } },
    { navn: "Kilder, drøfting og eksamen", om: "Finn ut, tenk etter og si det slik at andre forstår.", tegn: ["tro"], ferd: {
      "kr10-kildekritikk": "KM14617",
      "kr10-drofte": "KM14618 KM14614 KM14621",
      "kr10-muntlig": "KM14612 KM14616 KM14617" } }
  ]
});
