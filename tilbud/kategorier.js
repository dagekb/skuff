// Deler varene inn i kategorier.
//
// Meny, Spar og Joker oppgir kategori selv (i adressen til varen). Coop gjør ikke det, så der brukes
// først det vi har lært om samme strekkode fra de andre kjedene, og ellers ord i varenavnet.
// Ordlistene er ikke fullstendige: varer som ikke treffer noe, havner i «Annet».
'use strict';

const KATEGORIER = [
  'Frukt og grønt', 'Brød og bakervarer', 'Kjøtt og kylling', 'Fisk og skalldyr', 'Middag', 'Middagstilbehør',
  'Meieri og egg', 'Ost', 'Pålegg og frokost', 'Drikke', 'Snacks og godteri', 'Baking og kjeks', 'Dessert og is',
  'Barn', 'Hygiene og helse', 'Hus og hjem', 'Dyr', 'Blomster og planter', 'Annet',
];

// Første regel som passer, vinner. Rekkefølgen er valgt slik at «bakeartikler» ikke blir «bakeri».
const SLUGER = [
  [/frukt|gront/, 'Frukt og grønt'],
  [/bakeartikler|bakevarer|kjeks/, 'Baking og kjeks'],
  [/brod|bakeri/, 'Brød og bakervarer'],
  [/kjott|kylling|fjaerkre/, 'Kjøtt og kylling'],
  [/fisk|skalldyr/, 'Fisk og skalldyr'],
  [/middagstilbehor/, 'Middagstilbehør'],
  [/middag/, 'Middag'],
  [/meieri/, 'Meieri og egg'],
  [/^ost$/, 'Ost'],
  [/palegg|frokost/, 'Pålegg og frokost'],
  [/drikke/, 'Drikke'],
  [/snacks|godteri|kiosk/, 'Snacks og godteri'],
  [/dessert|iskrem/, 'Dessert og is'],
  [/barn/, 'Barn'],
  [/hygiene|helse|personlige|apotek/, 'Hygiene og helse'],
  [/hus|hjem/, 'Hus og hjem'],
  [/dyr/, 'Dyr'],
  [/blomster|planter/, 'Blomster og planter'],
];

function fraSlug(slug) {
  const s = String(slug || '').toLowerCase();
  for (const [re, kat] of SLUGER) if (re.test(s)) return kat;
  return 'Annet';
}

// Ord i varenavnet. Første regel som passer, vinner, så de mest entydige ordene står først:
// «kaffe» før «ost» (Skånerost), «sild» før «rømme», «kjøttboller» før «boller», «marsipankake» før «marsipan».
const ORD = [
  ['Barn', /bleie|libero|pampers|barnemat|smokk|våtserviett|tåteflaske|morsmelk/],
  ['Dyr', /hundemat|kattemat|kattesand|whiskas|pedigree|\bhund|\bkatt/],
  ['Hygiene og helse', /sjampo|shampoo|balsam|håndsåpe|dusjsåpe|tannkrem|tannbørste|deodorant|roll-on|\bbind\b|tampong|truseinnlegg|make ?up|mascara|barber|l'oreal|elvital|nivea|colgate|zendium|vitamin|plaster|solkrem|bodylotion|munnskyll|hårfarge|casting creme|hårpleie/],
  ['Hus og hjem', /toalettpapir|tørkerull|torky|oppvask|vaskemiddel|vaskepulver|skyllemiddel|\bomo\b|zalo|\bjif\b|\bsun\b|stearinlys|telys|kubbelys|lyspære|batteri|serviett|bærepose|frysepose|avfallspose|lynlåspose|søppel|aluminiumsfolie|bakepapir|plastfolie|rengjøring|klut|svamp|fyrstikk/],
  ['Blomster og planter', /svibel|juletre|julestjerne|bukett|mosekrans|barkrans|dørkrans|adventskrans|tulipan|\broser\b|potteplante|amaryllis/],
  // «Gartner» er merket på fersk frukt og grønt hos Kiwi, Meny, Spar og Joker.
  ['Frukt og grønt', /\bgartner\b|betemiks|rotmiks/],
  ['Drikke', /vørterøl|brus|cola|pepsi|juice|\bsaft|farris|mineralvann|\bøl\b|kaffe|skånerost|zoégas|zoegas|friele|evergood|kapsel|\bte\b|\biste\b|energidrikk|red bull|smoothie|clausthaler|munkholm|limonade|eplemost|presset|alkoholfri|aass|ringnes|hansa|\bsolo\b|fanta|sprite|mozell|gløgg|monster|tonic|schweppes|ginger beer|sjokolademelk|\d+ ?x ?0,33/],
  ['Fisk og skalldyr', /laks|torsk|\bsei\b|reker|fiskekake|fiskepudding|fiskeboller|fiskepinner|fiskegrateng|sild|makrell|ørret|lutefisk|rakfisk|kveite|krabbe|crabstick|skalldyr|kamskjell|piggvar|steinbit|sjømat|tunfisk|\bfisk/],
  ['Middag', /pizza|pytt i panne|gratinert|ferdigrett|juletallerken/],
  ['Dessert og is', /vaniljesaus|iskrem|diplom-?is|\bis\b|pudding|riskrem|dessert|marsipankake|marsipanblokk|bløtkake|sjokoladesaus|karamellsaus|sorbet|moltekrem|piano/],
  // Må stå før meieri: «fløtesaus» og «fløtepotet» er ikke fløte.
  ['Middagstilbehør', /sauser\b|\bsaus\b|stuing|stappe\b|fløtepotet|pariseragurk|sylteagurk/],
  ['Baking og kjeks', /\bsukker\b|hvetemel|\bmel\b|strøsukker|farin|melis|perlesukker|gjær|kjeks|glasur|bakepulver|natron|kakemiks|bakemiks|brownies|baking|pepperkake|sirup|vaniljesukker|kokosmasse|rosiner|mandler|kokesjokolade|dronningsjokolade|bakesjokolade|kakestrø|gelé|gele\b/],
  ['Snacks og godteri', /sjokolade|freia|nidar|smash|bamsemums|potetgull|chips|nøtter|peanøtter|cashew|drops|lakris|godteri|seigmenn|stratos|marsipan|twist|pastill|tyggi|popcorn|proteinbar|snacks|smågodt|karameller|kvikk lunsj|haribo|maarud|sørlands|ostepop|julegodt|kinder|toffifee|brynild|ahlgrens|lindt|ferrero|cloetta|bridgeblanding|cheez doodles|dadler/],
  ['Ost', /brunost|fløtemys|selbu blå|blåmuggost|\bost\b|ost\b|norvegia|jarlsberg|gulost|kremost|cheddar|mozzarella|parmesan|fetaost|camembert|\bbrie\b|philadelphia|edamer|castello|apetina/],
  ['Meieri og egg', /melk\b|fløte|rømme|yoghurt|go'? ?morgen|\bsmør|margarin|\begg\b|kesam|cottage|skyr|kvarg|melange|bremykt|crème fraîche|creme fraiche|kefir|biola|havredrikk|mandeldrikk|soyadrikk/],
  ['Pålegg og frokost', /postei|syltetøy|sylte\b|julestek|salami|salame|prosciutto|skinke|serrano|korv|pålegg|kaviar|majones|havregryn|havregull|müsli|musli|cornflakes|frokostblanding|knekkebrød|nugatti|honning|peanøttsmør|ribberull|lammerull|rullepølse|spekepølse|servelat|\bprim\b/],
  ['Middag', /suppe|gryte|lasagne|nudler|grøt\b|\bgrøt(?!ris)|pasta\b|ravioli|spaghetti|tortellini|\bpai\b|vårrull|kebab|\bwok|lapskaus|fårikål|ovnsrett|curry/],
  ['Kjøtt og kylling', /kjøttdeig|karbonadedeig|medister|ribbe|pinnekjøtt|pølse|biff|svin|lammelår|\blam\b|kylling|kalkun|bacon|karbonade|burger|kotelett|\band\b|kjøttkake|kjøttboller|storfekjøtt|entrecôte|indrefilet|ytrefilet|sylteflesk|svineknoke|fenalår|reinsdyr|\belg|hjort/],
  ['Brød og bakervarer', /brød|bread|rundstykke|morgenstykke|lompe|lefse|baguett|boller|smultring|wienerbakst|spandauer|berliner|ciabatta|croissant|kringle|julekake|familiebriks|hatting|schär/],
  ['Middagstilbehør', /saus|ketchup|sennep|salsa|krydder|\bpepper\b|olivenolje|rapsolje|\bolje|dressing|surkål|rødkål|buljong|tortilla|taco|tex-?mex|\bris\b|grøtris|jasminris|basmati|couscous|eddik|pesto|\bmais\b|bønner|erter|tyttebær|remulade|aioli|potetmos|rødbet|agurker i skiver|cornichon|syltede|ingefær|potteter/],
  ['Frukt og grønt', /klementin|appelsin|\beple|banan|agurk|tomat|potet|kål|gulrot|gulrøtter|løk\b|salat|drue|paprika|sitron|avokado|bær\b|mango|purre|\bsopp|brokkoli|pære\b|ananas|melon|squash|spinat|hvitløk|pastinakk|granateple|kaki|svisker|fersken|urter|persille|gressløk|grønnsaker/],
];

// JavaScript regner ikke æ, ø og å som bokstaver i «\b». Uten dette ville «te» treffe i «fløte».
const BOKSTAV = 'a-zæøåéèöäü0-9';
const REGLER = ORD.map(([kat, re]) => [kat, new RegExp(re.source.replace(/\\b/g, (m, i, hele) => {
  // «\b» foran et ord blir «ikke bokstav før», bak et ord «ikke bokstav etter».
  const neste = hele[i + 2];
  return neste && /[a-zæøå(\\]/i.test(neste) && !/[a-zæøå)]/i.test(hele[i - 1] || '') ? `(?<![${BOKSTAV}])` : `(?![${BOKSTAV}])`;
}))]);

function ettNavn(navn) {
  // «uten sukker» og «u/sukker» skal ikke gjøre en brus til en bakevare.
  const s = ' ' + String(navn || '').toLowerCase().replace(/uten (tilsatt )?sukker|u\/sukker/g, ' ') + ' ';
  for (const [kat, re] of REGLER) if (re.test(s)) return kat;
  return null;
}

// Coop har en overskrift for tilbudet («Toro supper/sauser») og et navn på selve varen. Varenavnet er mest presist.
function fraNavn(vare, overskrift) {
  return (vare && ettNavn(vare)) || (overskrift && ettNavn(overskrift)) || 'Annet';
}

module.exports = { KATEGORIER, fraSlug, fraNavn };
