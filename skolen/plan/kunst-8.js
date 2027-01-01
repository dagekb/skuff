/* Kunst og håndverk, 8. trinn: første året mot kompetansemålene etter 10. trinn (KHV01-03).
   Hvert kapittel lister ferdighetene og målene de øver på. Id-ene er faste: endres de, mister eleven fremgangen. */
plan("kunst", 8, {
  sett: [],
  mot: "kunst-10",
  kort: "Velg materiale og verktøy med vilje, tegn så andre kan bygge etter det, og se hvorfor bilder, klær og hus ble som de ble.",
  laere: [
    "velge verktøy og maskin til jobben, og forklare hva som gjør arbeidet trygt",
    "bruke egenskapene til tre, leire og tekstil når du former og sammenføyer",
    "vurdere hvor lenge en ting varer, og hva som er best av å reparere, bruke om igjen og kjøpe nytt",
    "arbeide steg for steg i en designprosess, og teste funksjon før du pynter",
    "lese og lage arbeidstegninger med riktig målestokk, linjer og mål",
    "bygge former i et 3D-program, og vite hva en 3D-skriver klarer",
    "tegne det du ser med omriss, proporsjoner og skygge",
    "blande farger i maling, og bruke lyshet og kontrast med vilje",
    "bruke utsnitt, lys og komposisjon i egne bilder, og se hva valgene gjør med den som ser på",
    "planlegge trykk i flere farger, og forklare forskjellen på høytrykk, dyptrykk og silketrykk",
    "kjenne igjen de viktigste retningene i modernismen, og diskutere hva kunst kan være",
    "vurdere gatekunst: teknikk, budskap, sted og lov",
    "forklare hva klær og merker kan fortelle, og bruke mønstre fra andre med respekt",
    "forklare hvorfor husene ble ulike på kysten, i innlandet og i Sápmi",
    "kartlegge et uterom og foreslå noe som gjør det bedre for flere"
  ],
  ikke: [
    ["Metall, plast, laserkutter og digitalt broderi", 9],
    ["Rom og gate i perspektiv", 9],
    ["Film og levende bilder", 9],
    ["Skandinavisk design og redesign", 9],
    ["Samisk samtidskunst og kunst som protest", 9],
    ["Byrom og universell utforming i dybden", 9],
    ["Kunstig intelligens i skapende arbeid", 9],
    ["Hele veien fra behov til ferdig prototype", 10],
    ["Hus som tåler klimaet, og bygg med lite utslipp", 10],
    ["Opphavsrett når du deler egne og andres verk", 10],
    ["Kunst i kamp og krig", 10]
  ],
  uten: {},
  kap: [
    { navn: "Materialer og verksted", om: "Riktig verktøy, sterke skjøter og ting som varer lenge.", tegn: ["handverk", "design", "kunst"], ferd: { "kh8-verktoy": "KM13547", "kh8-tre": "KM13546", "kh8-keramikk": "KM13546", "kh8-tekstil": "KM13546", "kh8-livslop": "KM13547" } },
    { navn: "Design og arbeidstegning", om: "Fra et problem til en løsning andre kan bygge etter tegningen din.", tegn: ["design", "handverk", "kunst"], ferd: { "kh8-designprosess": "KM13548", "kh8-funksjon": "KM13548", "kh8-arbeidstegning": "KM13550", "kh8-cad": "KM13550 KM13549" } },
    { navn: "Se og tegne", om: "Tegn det du ser, bland fargen du vil ha, og bestem hvor blikket går.", tegn: ["kunst", "kunstverk", "handverk"], ferd: { "kh8-frihand": "KM13550", "kh8-farge": "KM13554", "kh8-komposisjon": "KM13554", "kh8-foto": "KM13554 KM13549" } },
    { navn: "Trykk og kunst", om: "Bilder som kan trykkes mange ganger, kunst som brøt reglene, og kunst ute på veggen.", tegn: ["kunst", "handverk", "kunstverk", "design"], ferd: { "kh8-grafikk": "KM13551 KM13546", "kh8-modernismen": "KM13553 KM13554", "kh8-gatekunst": "KM13553" } },
    { navn: "Kultur og sted", om: "Hva klær, merker og hus forteller, og hvordan et sted kan bli bedre.", tegn: ["kunst", "kunstverk", "design"], ferd: { "kh8-identitet": "KM13552", "kh8-byggeskikk": "KM13552", "kh8-stedet": "KM13555" } }
  ]
});
