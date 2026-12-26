/* Planen for musikk på 10. trinn. Her skal alle kompetansemålene etter 10. trinn (MUS01-03) være dekket. Faget har standpunktkarakter, men ikke eksamen.
   8. og 9. trinn har øvd på de samme målene. 10. trinn samler trådene: større prosjekter, dypere drøfting og egne valg. Id-ene er faste. */
plan("musikk", 10, {
  sett: ["musikk-10"],
  kort: "Avslutningen av musikk på ungdomsskolen: planlegge og framføre en konsert, skape og produsere egen musikk, notere det du hører, kjenne norsk, samisk og internasjonal musikkhistorie, og drøfte ytringsfrihet, eierskap og kunstig intelligens.",
  laere: [
    "Planlegge en konsert fra idé til gjennomføring, med roller, øvingsplan, setliste og tidsbruk.",
    "Framføre et variert repertoar, takle nerver og finne tilbake når noe går galt.",
    "Bygge en koreografi med motiv, formasjon og kanon som henger sammen med musikken.",
    "Bruke septimakkorder, lånte akkorder, basslinjer og toneartsskifter.",
    "Skrive ned det du hører, og velge mellom noter, besifring, tabulatur og grafisk notasjon.",
    "Produsere en låt fra skisse til ferdig form, og mikse og mastre med balanse, plass og styrke.",
    "Lage lydkunst av hverdagslyder, tilfeldighet og regler.",
    "Begrunne valgene i en skapende prosess med fagbegreper, og vurdere om de virket.",
    "Gjøre rede for hvordan musikk har vært med på å forme bildet av Norge.",
    "Gjøre rede for samisk musikk, fornorsking, språk og rettigheter, og vise respekt for joiken.",
    "Drøfte hvordan musikktradisjoner bevares og fornyes, og hvem som bestemmer over dem.",
    "Lytte til hele verk og forklare hvordan virkemidlene former opplevelsen.",
    "Følge sjangrene fra arbeidssanger til hiphop og house, og se dem i lys av samfunnet rundt.",
    "Forklare hvordan protestsanger virker, og lage musikk om noe i din egen tid.",
    "Skille mellom sensur, redaksjonelle valg og boikott, og vite hva loven sier om hatefulle ytringer.",
    "Drøfte plagiat, sampling, kulturell appropriering og musikk laget med kunstig intelligens.",
    "Se hvordan musikk brukes til å påvirke oss i reklame, butikker og sosiale medier.",
    "Vurdere påstander om musikk, minner og helse, og skille forskning fra myter.",
    "Formidle en musikkopplevelse så presist at andre får lyst til å lytte."
  ],
  ikke: [
    ["Funksjonsharmonikk i dybden, firstemt sats og større arrangementer (på musikklinja).", 11],
    ["Musikkhistorie som eget fag, med verkanalyse av hele epoker (på musikklinja).", 12],
    ["Hovedinstrument, ensembleledelse og større konsertprosjekter (på musikklinja).", 12],
    ["Fordypning i komposisjon og musikkproduksjon med egne eksamener (på musikklinja).", 13]
  ],
  uten: {},
  kap: [
    { navn: "Fra plan til scene", om: "Planlegg, øv og framfør for et ekte publikum.", tegn: ["musikk", "musikkliv", "sanger"], ferd: {
      "mu10-prosjekt": "KM13732",
      "mu10-framforing": "KM13732 KM13730",
      "mu10-repertoar": "KM13730",
      "mu10-koreografi": "KM13730 KM13737" } },
    { navn: "Skape og produsere", om: "Harmonikk, notasjon, produksjon og lydkunst, med valg du kan begrunne.", tegn: ["musikk", "musikkliv"], ferd: {
      "mu10-harmonikk": "KM13738 KM13734",
      "mu10-notasjon": "KM13738",
      "mu10-produksjon": "KM13731 KM13737",
      "mu10-miks": "KM13731",
      "mu10-lydkunst": "KM13731 KM13737",
      "mu10-valg": "KM13737 KM13734" } },
    { navn: "Norge, Sápmi og levende tradisjon", om: "Hvem forteller vi at vi er, og hvem fører musikken videre?", tegn: ["kart", "musikk", "musikkliv", "sanger"], ferd: {
      "mu10-norsk": "KM13735 KM13733",
      "mu10-samisk": "KM13735 KM13733",
      "mu10-bevaring": "KM13735" } },
    { navn: "Verk, sjangre og historie", om: "Fra store verk til sanger som endret noe, og musikk om vår egen tid.", tegn: ["kart", "musikk", "sanger"], ferd: {
      "mu10-verk": "KM13736",
      "mu10-sjangre": "KM13733",
      "mu10-protest": "KM13733",
      "mu10-samtid": "KM13733 KM13737" } },
    { navn: "Ytring, eierskap og makt", om: "Ytringsfrihet, lån og tyveri, kunstig intelligens og reklame.", tegn: ["musikk"], ferd: {
      "mu10-ytring": "KM13739",
      "mu10-laan": "KM13739",
      "mu10-ki": "KM13739 KM13731",
      "mu10-marked": "KM13739" } },
    { navn: "Musikk, helse og formidling", om: "Hva musikk gjør med oss, og hvordan vi får andre til å høre.", tegn: ["musikk"], ferd: {
      "mu10-identitet": "KM13739",
      "mu10-formidle": "KM13736 KM13734" } }
  ]
});
