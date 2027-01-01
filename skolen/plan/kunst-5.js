/* Kunst og håndverk, 5. trinn. Målene er felles for 5.–7. trinn (KHV01-03). Trinnet begynner på alle målene med det som er nytt etter 4. trinn:
   elektriske verktøy, symaskin, virkemidler i bilder, enkel programmering og utstilling. 6. og 7. trinn går videre. */
plan("kunst", 5, {
  sett: [], mot: "kunst-7", kort: "Verktøy og symaskin, bygge så det står, farge og foto, klær som forteller, og kode som lager mønster.",
  laere: [
    "Bruke elektriske verktøy og symaskin trygt, der du har fått opplæring",
    "Sette sammen tre, forme leire og reparere tøy",
    "Bygge stødig med trekanter, og lage en plan du kan følge",
    "Tegne lys, skygge og kropp, og gi bilder stemning med farger",
    "Se hvordan kunst og foto kan vise følelser og meninger",
    "Fortelle om bunad, gákti og gamle ting, og lage noe eget med inspirasjon fra dem",
    "Lage mønster med programmering",
    "Vise fram både veien og resultatet i en utstilling"
  ],
  ikke: [
    ["Ettpunktsperspektiv, portrett og abstrakt kunst", 6], ["Metall, tekstilfarge og bruer", 6], ["Infografikk, reklame og skrift", 6], ["Animasjon og kunst som reagerer med sensor og lys", 6],
    ["Topunktsperspektiv og bildeanalyse", 7], ["Redigerte bilder og bilder laget med KI", 7], ["Sy klær etter mønster, og mote og klima", 7]
  ],
  uten: {},
  kap: [
    { navn: "I verkstedet", om: "Elverktøy, symaskin, tre og leire. Lær det trygt, og lag det solid.", tegn: ["handverk", "kunst"], ferd: { "kh5-elverktoy": "KM13534", "kh5-symaskin": "KM13534", "kh5-treskjoter": "KM13534", "kh5-leireform": "KM13534" } },
    { navn: "Materialer og reparasjon", om: "Hva tåler materialet, og hvordan får du en ting til å vare lenger?", tegn: ["handverk", "design"], ferd: { "kh5-materialtest": "KM13535", "kh5-reparere": "KM13535" } },
    { navn: "Bygge og planlegge", om: "Fra mange ideer til en plan som virker, og former som står støtt.", tegn: ["design", "kunst"], ferd: { "kh5-trekant": "KM13536", "kh5-ideer": "KM13538", "kh5-planlegge": "KM13537" } },
    { navn: "Tegne, farge og fotografere", om: "Lys og skygge, kropp, fargestemning, følelser i kunst og valg i foto.", tegn: ["kunst", "kunstverk"], ferd: { "kh5-skygge": "KM13539", "kh5-kropp": "KM13539", "kh5-fargestemning": "KM13540", "kh5-folelser": "KM13540", "kh5-foto": "KM13541" } },
    { navn: "Klær, ting og roller", om: "Bunad, gákti, gamle bruksting og hvordan bilder viser jenter og gutter.", tegn: ["design", "kunst", "kunstverk"], ferd: { "kh5-drakter": "KM13542", "kh5-gjenstander": "KM13542", "kh5-roller": "KM13543" } },
    { navn: "Kode og vise fram", om: "La maskinen tegne mønsteret, og lag en utstilling folk husker.", tegn: ["kunst", "design"], ferd: { "kh5-kode": "KM13544", "kh5-utstilling": "KM13545" } }
  ]
});
