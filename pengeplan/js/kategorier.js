/* ============================================================
   Kategorier og regler for Pengeplanleggeren

   Hver transaksjon får en kategori ut fra teksten fra banken.
   Reglene leses ovenfra og ned, og den første som passer gjelder,
   så de mest presise står først (Bank Norwegian før Norwegian Air).
   Det man selv endrer på siden, går foran disse reglene.
   ============================================================ */
const KATEGORIER = [
  // id, navn, ikon, slag: utgift | inntekt | sparing | intern, fleks: kan lett kuttes
  { id: "dagligvarer", navn: "Dagligvarer", ikon: "🛒", slag: "utgift", fleks: true },
  { id: "mat_ute", navn: "Restaurant og takeaway", ikon: "🍔", slag: "utgift", fleks: true },
  { id: "kafe", navn: "Kafé og kiosk", ikon: "☕", slag: "utgift", fleks: true },
  { id: "transport", navn: "Bil og transport", ikon: "🚗", slag: "utgift", fleks: false },
  { id: "bolig", navn: "Bolig og lån", ikon: "🏠", slag: "utgift", fleks: false },
  { id: "strom", navn: "Strøm", ikon: "⚡", slag: "utgift", fleks: false },
  { id: "telefon", navn: "Telefon og internett", ikon: "📱", slag: "utgift", fleks: false },
  { id: "abonnement", navn: "Abonnementer", ikon: "📺", slag: "utgift", fleks: true },
  { id: "forsikring", navn: "Forsikring", ikon: "🛡️", slag: "utgift", fleks: false },
  { id: "hjem", navn: "Hus og hjem", ikon: "🛠️", slag: "utgift", fleks: true },
  { id: "klaer", navn: "Klær og sko", ikon: "👕", slag: "utgift", fleks: true },
  { id: "barn", navn: "Barn", ikon: "🧸", slag: "utgift", fleks: false },
  { id: "helse", navn: "Helse og velvære", ikon: "💊", slag: "utgift", fleks: false },
  { id: "fritid", navn: "Trening og fritid", ikon: "🎟️", slag: "utgift", fleks: true },
  { id: "netthandel", navn: "Netthandel", ikon: "📦", slag: "utgift", fleks: true },
  { id: "elektronikk", navn: "Elektronikk", ikon: "💻", slag: "utgift", fleks: true },
  { id: "reise", navn: "Reise", ikon: "✈️", slag: "utgift", fleks: true },
  { id: "alkohol", navn: "Vinmonopolet", ikon: "🍷", slag: "utgift", fleks: true },
  { id: "vipps", navn: "Vipps og betaling til andre", ikon: "💸", slag: "utgift", fleks: true },
  { id: "kontanter", navn: "Kontanter", ikon: "🏧", slag: "utgift", fleks: true },
  { id: "gebyr", navn: "Gebyrer og renter", ikon: "🧾", slag: "utgift", fleks: true },
  { id: "annet", navn: "Annet", ikon: "❓", slag: "utgift", fleks: true },
  { id: "inntekt", navn: "Inntekt", ikon: "💰", slag: "inntekt" },
  { id: "sparing", navn: "Sparing", ikon: "🐷", slag: "sparing" },
  { id: "intern", navn: "Mellom egne kontoer (telles ikke)", ikon: "🔁", slag: "intern" },
  { id: "utelat", navn: "Utelat (telles ikke)", ikon: "🚫", slag: "intern" }
];
const KAT = {};
KATEGORIER.forEach(k => { KAT[k.id] = k; });

// Egne kategorier (state.egneKat). slag: utgift (forbruk), utlegg (penger man får igjen,
// telles ikke som forbruk) eller inntekt. byggKategorier() setter dem inn i listen.
const GRUNNKATEGORIER = KATEGORIER.slice();
const EGEN_SLAG = {
  utgift: { navn: "Forbruk", tekst: "Telles med i det du bruker, som de andre kategoriene." },
  utlegg: { navn: "Utlegg", tekst: "Penger du legger ut og får igjen, f.eks. for jobben. Telles ikke som forbruk. Merk også tilbakebetalingen med samme kategori, så ser du hva du har til gode." },
  inntekt: { navn: "Inntekt", tekst: "Penger inn, f.eks. salg eller ekstrajobb." }
};
// Disse kan få nytt navn, men ikke fjernes (de trengs i utregningene).
const FASTE_KAT = ["annet", "inntekt", "sparing", "intern", "utelat"];
// endring: { id: { navn, ikon, skjult } } for de innebygde kategoriene.
function byggKategorier(egne, endring) {
  endring = endring || {};
  const e = (egne || []).map(k => ({ id: k.id, navn: k.navn, ikon: k.ikon || "🏷️", slag: k.slag, fleks: true, egen: true }));
  const grunn = GRUNNKATEGORIER.filter(k => !(endring[k.id] && endring[k.id].skjult && !FASTE_KAT.includes(k.id)))
    .map(k => endring[k.id] ? { ...k, navn: endring[k.id].navn || k.navn, ikon: endring[k.id].ikon || k.ikon } : k);
  const g = id => grunn.find(k => k.id === id);
  // Utgiftene i alfabetisk rekkefølge med «Annet» sist, så inntekt, utlegg, sparing og «Mellom egne kontoer».
  const abc = l => l.sort((a, b) => a.navn.localeCompare(b.navn, "nb"));
  const liste = abc(grunn.filter(k => k.slag === "utgift" && k.id !== "annet").concat(e.filter(k => k.slag === "utgift")))
    .concat([g("annet"), g("inntekt")], abc(e.filter(k => k.slag === "inntekt")), abc(e.filter(k => k.slag === "utlegg")), [g("sparing"), g("intern"), g("utelat")]);
  KATEGORIER.length = 0;
  liste.forEach(k => KATEGORIER.push(k));
  Object.keys(KAT).forEach(k => delete KAT[k]);
  KATEGORIER.forEach(k => { KAT[k.id] = k; });
}

// [kategori, mønster]. Mønstrene testes mot teksten i store bokstaver.
const REGLER = [
  ["intern", /BANK ?NORWEGIAN|NORWEGIAN FINANS|TRUMF ?VISA|KREDITTKORT|INNBETALING|BETALING MOTTATT|TAKK FOR (INN)?BETALING|EGEN KONTO|MELLOM EGNE|OVERFØRING MELLOM|NEDBETALING KORT|FAKTURA KORT/],
  ["sparing", /SPAREKONTO|\bBSU\b|FONDSSPAR|AKSJESPAR|FOND\b|SPAREAVTALE|\bIPS\b|NORDNET|FIRI\b|KRON\b/],
  ["inntekt", /\bLØNN\b|\bLONN\b|\bNAV\b|BARNETRYGD|KONTANTSTØTTE|FERIEPENGER|SKATTEOPPGJØR|SKATT TILBAKE|TILBAKEBETALT SKATT|BIDRAG FRA|PENSJON/],
  ["gebyr", /GEBYR|\bRENTER?\b|ÅRSAVGIFT|PURRING|PURREGEBYR|INKASSO|OVERTREKK|KONTOHOLD|TERMINGEBYR|VALUTAPÅSLAG/],
  ["kontanter", /MINIBANK|KONTANTUTTAK|\bATM\b|BANKOMAT|UTTAK KONTANT/],
  ["alkohol", /VINMONOPOLET/],
  ["reise", /NORWEGIAN AIR|\bSAS\b|WIDERØE|WIDEROE|RYANAIR|\bFLYR\b|AIRBNB|BOOKING\.COM|HOTELS\.COM|\bHOTEL|SCANDIC|THON HOTEL|CLARION|STRAWBERRY|COLOR LINE|FJORD LINE|HURTIGRUTEN|\bHERTZ\b|\bSIXT\b|FLYTOGET|AVINOR|\bTAXI|\bUBER\b|\bBOLT\b/],
  ["mat_ute", /FOODORA|\bWOLT\b|JUST ?EAT|MCDONALD|BURGER KING|MAX BURGER|PEPPES|DOLLY DIMPLE|\bEGON\b|PIZZABAKER|SUBWAY|\bKFC\b|SUSHI|RESTAURANT|\bREST\b|GRILL|KEBAB|PIZZA|\bTHAI|BISTRO|\bPUB\b|\bBAR\b|TACO|BRASSERIE|SPISERI|BURGER/],
  ["kafe", /STARBUCKS|ESPRESSO ?HOUSE|KAFFEBRENNERIET|BAKERI|\bBAKER|NARVESEN|7-ELEVEN|7 ELEVEN|DELI DE LUCA|\bMIX\b|KIOSK|\bKAFE|\bCAFE|KAFFE|BAKEHUS|BAKST/],
  ["transport", /CIRCLE ?K|\bESSO\b|\bSHELL\b|UNO-?X|\bYX\b|\bST1\b|AUTOPASS|FJELLINJEN|BOMPENG|\bBOM\b|\bFERDE\b|SKYSS|KOLUMBUS|\bRUTER\b|\bATB\b|\bVY\b|NOR-WAY|FJORD1|NORLED|BOREAL|TORGHATTEN|FERJE|PARKERING|EASYPARK|APCOA|ONEPARK|\bAIMO\b|BILVASK|MEKONOMEN|VERKSTED|\bDEKK|VIANOR|STATENS VEGVESEN|SUPERCHARGER|FORTUM CHARGE|\bMER\b|RECHARGE|LADING|EU-KONTROLL|BILLAKK|BILDELER/],
  ["strom", /FJORDKRAFT|TIBBER|\bLYSE\b|NORGESENERGI|\bSFE\b|SOGN OG FJORDANE ENERGI|NETTLEIE|\bELVIA\b|\bBKK\b|\bKRAFT\b|STRØM|STROM|ENERGI\b|SKAGERAK|\bNETT AS\b|FRAMNETT|EIDSIVA|HAFSLUND/],
  ["telefon", /TELENOR|TELIA|\bICE\b|TALKMORE|ONECALL|CHILI ?MOBIL|MYCALL|ALTIBOX|\bGET\b|NEXTGENTEL|BREDBÅND|BREDBAND|GLOBALCONNECT|FIBER|\bLYNET\b/],
  ["abonnement", /NETFLIX|SPOTIFY|\bHBO|\bMAX\.COM|\bMAX\b.*STREAM|VIAPLAY|DISNEY|APPLE\.COM|APPLE COM|ITUNES|YOUTUBE|GOOGLE ?(ONE|PLAY|STORAGE)|STORYTEL|BOOKBEAT|TV ?2 ?PLAY|\bTV 2\b|ADOBE|MICROSOFT|XBOX|PLAYSTATION|NINTENDO|AMAZON PRIME|PRIME ?VIDEO|AUDIBLE|CHATGPT|OPENAI|ANTHROPIC|CLAUDE\.AI|DROPBOX|ICLOUD|SKYSHOWTIME|PATREON|AFTENPOSTEN|\bVG\b|SCHIBSTED|AMEDIA|DAGBLADET|BERGENS TIDENDE|NRK|STRIMTV|ALLENTE/],
  ["forsikring", /GJENSIDIGE|IF SKADE|IF FORSIKRING|\bTRYG\b|FREMTIND|STOREBRAND|FRENDE|\bKLP\b|\bINSR\b|FORSIKRING|ECONOR|ENIRO FORSIKRING|DIREKTE FORSIKRING|SPAREBANK 1 FORSIKRING/],
  ["bolig", /HUSLEIE|KOMMUNE|KOMMUNALE|EIENDOMSSKATT|BORETTSLAG|SAMEIE|\bLÅN\b|AVDRAG|\bOBOS\b|RENOVASJON|FELLESKOSTNAD|BOLIGLÅN|USBL|HUSBANKEN/],
  ["barn", /BR[ -]?LEKER|LEKEKASSEN|BABYSHOP|JOLLYROOM|BARNEHAGE|\bSFO\b|\bAKS\b|LEKER\b|POLARN|NAME IT|BARNEKLÆR|BARNAS/],
  ["hjem", /\bIKEA\b|\bJYSK\b|CLAS OHLSON|JERNIA|\bJULA\b|BILTEMA|OBS BYGG|MAXBO|BYGGMAX|XL-?BYGG|MONTER|OPTIMERA|EUROPRIS|\bNILLE\b|RUSTA|KREMMERHUSET|KITCH.?N|TILBORDS|SØSTRENE GRENE|SOSTRENE GRENE|PLANTASJEN|HAGELAND|MEGAFLIS|FARGERIKE|FLYING TIGER|LAMPEHUSET|SKEIDAR|BOHUS|FAGMØBLER|COOP BYGG|BYGGERN|BLOMSTER|INTERFLORA/],
  ["klaer", /\bH ?& ?M\b|\bHM\b|CUBUS|DRESSMANN|BIK ?BOK|VERO MODA|KAPPAHL|LINDEX|ZALANDO|BOOZT|SKOPUNKTEN|NILSON|EUROSKO|JACK ?& ?JONES|CARLINGS|\bVOLT\b|WEEKDAY|BRANDOS|NELLY|DINSKO|SKORINGEN|URBAN|BJÖRN BORG|BJORN BORG|MOLO|STAYHARD|HELLY HANSEN|BERGANS|NORRØNA|NORRONA/],
  ["helse", /APOTEK|\bVITUS\b|\bBOOTS\b|\bLEGE|TANNLEGE|FYSIO|OPTIKER|SYNSAM|SPECSAVERS|BRILLE|KIROPRAKTOR|FRISØR|FRISOR|\bHÅR\b|NEGLE|\bKICKS\b|\bVITA\b|\bLYKO\b|BLIVAKKER|LEGEVAKT|HELSE|KLINIKK|PSYKOLOG/],
  ["fritid", /\bSATS\b|\bEVO\b|ELIXIA|\b3T\b|STAMINA|ACTIC|\bXXL\b|G-SPORT|INTERSPORT|SPORT 1|ANTON SPORT|\bKINO|NORDISK FILM|ODEON|TICKETMASTER|BILLETTSERVICE|TIKKIO|BILLETTO|CHECKIN\.NO|MUSEUM|BADELAND|SVØMMEHALL|SKISENTER|ALPIN|GOLF|BOWLING|LEKELAND|DYREBUTIKK|MUSTI|DYREKLINIKK|ARK BOKHANDEL|NORLI|\bADLIBRIS|BOKHANDEL|STEAM ?GAMES|STEAMPOWERED/],
  ["elektronikk", /KOMPLETT|ELKJØP|ELKJOP|\bPOWER\b|NETONNET|PROSHOP|KJELL ?& ?CO|APPLE STORE|ELECTROLUX|EXPERT\b|DUSTIN|MULTICOM|SAMSUNG|DATAKJEDEN|\bDELL\b|LENOVO/],
  ["netthandel", /AMAZON|\bTEMU\b|SHEIN|ALIEXPRESS|\bWISH\b|\bCDON\b|\bETSY\b|\bEBAY\b|\bFINN\b|\bTISE\b|PAYPAL|KLARNA|LIGHTINTHEBOX|WISH\.COM/],
  ["dagligvarer", /\bKIWI\b|\bREMA\b|\bMENY\b|\bCOOP\b|\bEXTRA\b|\bSPAR\b|\bJOKER\b|BUNNPRIS|\bPRIX\b|\bMEGA\b|\bODA\b|NÆRBUTIKKEN|NAERBUTIKKEN|MATKROKEN|\bOBS\b|\bLIDL\b|\bICA\b|MATBUTIKK|DAGLIGVARE|FRUKT|\bMATHALL|BRØD ?& ?MAT/],
  ["vipps", /\bVIPPS\b|MOBILOVERFØRING|OVERFØRING TIL|STRAKSBETALING/]
];

// Butikkene i NorgesGruppen, der Trumf gir bonus.
const TRUMF_BUTIKK = /\bKIWI\b|\bMENY\b|\bSPAR\b|\bJOKER\b|NÆRBUTIKKEN|NAERBUTIKKEN|\bODA\b/;

// Ord og tall som skal bort når navnet på stedet finnes ut fra teksten.
const STOY = [
  /(^|\s)(VISA|MASTERCARD|VAREKJØP|VARE|KJØP|KORTKJØP|BETALING|RESERVERT|RESERVASJON|BETALT|DEBET|VARER|KORT|NETTKJØP|APPLE ?PAY|GOOGLE ?PAY|DATO|TID|AS|ASA|AB|NORGE|NORWAY|NO|FRA|TIL|OVERFØRING|OVERFORING|STRAKSOVERFØRING)(?=[\s:]|$)/g,
  /\b(VIPPS|PAYPAL|SUMUP|ZETTLE|IZ|NETS|SQ|KLARNA|STRIPE)\s?\*\s?/g,
  /\*+\d+/g,
  /\b(NOK|EUR|USD|SEK|DKK|GBP)\s?[\d.,]+/g,
  /\bKURS:?\s?[\d.,]+/g,
  /\d{1,2}[./]\d{1,2}([./]\d{2,4})?/g,
  /\b\d{2}:\d{2}\b/g,
  /\b[A-ZÆØÅ]*\d[A-ZÆØÅ\d]*\b/g,
  /\d+/g,
  /[*#_]+/g
];

// «REMA 1000 SENTRUM 12.11 KORT *1234» -> «Rema»
function stedFra(tekst) {
  let t = " " + String(tekst || "").toUpperCase() + " ";
  if (/7-?ELEVEN/.test(t)) return "7-Eleven";
  for (let i = 0; i < 2; i++) STOY.forEach(r => { t = t.replace(r, " "); });
  t = t.replace(/[^A-ZÆØÅÄÖÜ0-9&'.\- ]/g, " ").replace(/\s+/g, " ").trim();
  if (!t) return "Ukjent";
  const ord = t.split(" ").map(o => o.replace(/^[^A-ZÆØÅÄÖÜ]+|[^A-ZÆØÅÄÖÜ&]+$/g, "")).filter(Boolean).slice(0, 2);
  return ord.map(o => o.charAt(0) + o.slice(1).toLowerCase()).join(" ") || "Ukjent";
}
function stedNokkel(tekst) { return stedFra(tekst).toUpperCase(); }

// Kategorien fra reglene over, eller null hvis ingen regel kjenner teksten igjen.
function regelFor(tekst, belop) {
  const t = " " + String(tekst || "").toUpperCase() + " ";
  for (const [kat, re] of REGLER) {
    if (!re.test(t)) continue;
    if (kat === "inntekt" && belop < 0) continue;
    if (kat === "gebyr" && belop > 0) return "inntekt";   // renter man får
    return kat;
  }
  return null;
}
// Kategori fra reglene. Positive beløp som ikke passer noen regel er inntekt på en konto og innbetaling på et kort.
function autoKategori(tekst, belop, kildeType) {
  const r = regelFor(tekst, belop);
  if (r) return r;
  if (belop > 0) return kildeType === "kort" ? "intern" : "inntekt";
  return "annet";
}
