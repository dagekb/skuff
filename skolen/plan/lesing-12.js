/* Plan for lesing på VG2 (norsk). Kompetansemålene deles med skriving.
   «Språkpolitikk etter 1900» ble laget til VG3, men hører til målet om språksituasjonen i Norge, som er på VG2. */
plan("lesing", 12, {
  sett: ["norsk-vg2"],
  kort: "Litteratur fra norrøn tid til 1850, og hvordan norsk ble til og fikk to skriftspråk.",
  laere: [
    "Lese sagaer og eddadikt i oversettelse og forstå verdiene bak dem",
    "Sammenligne norrøne tekster med tekster fra vår tid",
    "Forklare hva som er typisk for eventyr, sagn og folkeviser",
    "Kjenne igjen renessanse, barokk, opplysningstid og romantikk",
    "Lese korte utdrag av Holberg, Welhaven, Wergeland, Aasen og Vinje i original",
    "Se hvordan nasjonalromantikken laget et bilde av Norge, og hvem som ble utelatt",
    "Sammenligne en gammel og en ny tekst punkt for punkt",
    "Finne ut hvilken situasjon en tale eller en artikkel svarte på",
    "Bruke belegg fra teksten og kunnskap om tida i en faglig diskusjon",
    "Forklare hvordan norrønt ble til norsk",
    "Beskrive forskjellene på norsk, svensk og dansk med riktige fagord",
    "Forklare hvorfor Norge har både bokmål og nynorsk"
  ],
  ikke: [
    ["Realisme, naturalisme og nyromantikk etter 1870", 13],
    ["Modernisme og samtidslitteratur", 13],
    ["Dialekter i dag, og hvordan talespråket endrer seg", 13],
    ["Analyse av film, tegneserier og andre sammensatte tekster", 13],
    ["Å lese faglitteratur og bruke den som kilde", 13]
  ],
  uten: {},
  kap: [
    { navn: "Norrøn tid og middelalder", om: "Sagaer, eddadikt, eventyr og folkeviser.", ferd: {
      "l12-norron": "KM14215 KM14220", "l12-norron-les": "KM14215", "l12-norron-sammenlign": "KM14215", "l12-folkediktning": "KM14217 KM14215" } },
    { navn: "1500 til 1850", om: "Fra Petter Dass til Wergeland, også i original.", ferd: {
      "l12-1500-1800": "KM14216", "l12-holberg": "KM14216", "l12-originaltekst": "KM14216 KM14217", "l12-eldre-tekst": "KM14216" } },
    { navn: "Romantikken", om: "Natur, følelser og leting etter det norske.", ferd: {
      "l12-romantikk": "KM14217", "l12-nasjonalromantikk": "KM14217", "l12-da-og-na": "KM14217 KM14216" } },
    { navn: "Språk i Norden", om: "Slik ble norsk til, og slik skiller det seg fra naboene.", ferd: {
      "l12-sprakhistorie": "KM14220 KM14223", "l12-fra-norront": "KM14220", "l12-nordisk": "KM14220" } },
    { navn: "To skriftspråk", om: "Hvorfor vi har bokmål og nynorsk.", ferd: {
      "l12-sprakdebatt": "KM14223", "l13-sprakpolitikk": "KM14223" } },
    { navn: "Sakprosa og samtale", om: "Tekster som ville endre noe, og gode faglige diskusjoner.", ferd: {
      "l12-situasjon": "KM14222 KM14218", "l12-sakprosa": "KM14222", "l12-fagsamtale": "KM14218 KM14219" } }
  ]
});
