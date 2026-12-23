/* Planen for lesing på 4. trinn: kompetansemålene etter 4. trinn i norsk, sammen med skriving på 4. trinn og begge fagene på 3. trinn. */
plan("lesing", 4, {
  sett: ["norsk-4"],
  kort: "Lese fortellinger, fagtekster, aviser og reklame, og tenke over hva de egentlig sier.",
  laere: [
    "Lese lengre fortellinger med flyt, og forklare hvorfor personene gjør som de gjør.",
    "Finne moralen i en fabel og det viktigste i et eventyr fra et annet land.",
    "Finne bilder, gjentakelser og lydord i dikt og sanger.",
    "Lese et skuespill, og vite hva som skal sies og hva som skal vises.",
    "Velge bok etter sjanger, bakside og andres omtaler.",
    "Finne hovedtanken i en fagtekst, og skille den fra detaljene.",
    "Bruke lesetriks før, under og etter at du leser.",
    "Skille fakta fra meninger, og sjekke hvem som har skrevet noe.",
    "Oppdage lokkeord og liten skrift i reklame.",
    "Lese kart, diagrammer, tidslinjer og bruksanvisninger.",
    "Forstå vanlige uttrykk, og høre forskjell på sur, sint og rasende.",
    "Lese korte tekster på nynorsk.",
    "Fortelle om noen av språkene og dialektene i Norge, og om ord som har reist."
  ],
  ikke: [
    ["Å lese svenske og danske tekster.", 6],
    ["Å lese romaner og noveller og forklare virkemidlene i dem.", 7],
    ["Å finne og sammenligne mange kilder til en egen fagtekst.", 7],
    ["Å skrive egne tekster på sidemålet.", 7],
    ["Å forklare hvordan reklame og sosiale medier påvirker oss.", 7],
    ["Å lese norrøne sagaer og eldre norsk litteratur.", 10]
  ],
  uten: {},
  kap: [
    { navn: "Fortellinger", om: "Heiser som går sidelengs, lure edderkopper og folk du kan kjenne deg igjen i.", ferd: { "l4-fortelling": "KM14153 KM14164", "l4-person": "KM14164", "l4-fabel": "KM14153", "l4-verden": "KM14153" } },
    { navn: "Tenk over teksten", om: "Hva er det viktigste? Hvem har skrevet det, og hvorfor?", ferd: { "l4-strategi": "KM14164", "l4-hovedtanke": "KM14164", "l4-arsak": "KM14164", "l4-sammenlign": "KM14164 KM14155", "l4-fakta": "KM14163", "l4-kilde": "KM14163" } },
    { navn: "Fakta og nyheter", om: "Tekster som forteller noe om verden, eller vil ha deg til å gjøre noe.", ferd: { "l4-fagtekst": "KM14153 KM14164", "l4-avis": "KM14164 KM14163", "l4-bruk": "KM14164 KM14155", "l4-diagram": "KM14155", "l4-reklame": "KM14163 KM14160" } },
    { navn: "Dikt, teater og bøker", om: "Les med hodet, stemmen og hjertet.", ferd: { "l4-dikt": "KM14153 KM14162", "l4-teater": "KM14158 KM14153", "l4-bok": "KM14166" } },
    { navn: "Ord og uttrykk", om: "Når ord betyr noe annet enn de sier.", ferd: { "l4-ordtak": "KM14162", "l4-nyanser": "KM14162 KM14160" } },
    { navn: "Språk og språkbruk", om: "Nynorsk, samisk, tegnspråk og dialekter.", ferd: { "l4-nynorsk": "KM14153 KM14161", "l4-spraak": "KM14165 KM14168" } }
  ]
});
