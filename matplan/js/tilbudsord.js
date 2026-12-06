/* ============================================================
   Kobler varenavn fra tilbudene (skuff.no/tilbud) til matvarene
   i MatPlan. Brukes av både matplanleggeren og tilbudssiden.

   Hver matvare har et mønster som må passe med navnet på tilbudet,
   og et mønster for det som IKKE skal regnes med (kjøttdeigsaus er
   ikke kjøttdeig). \b betyr ordgrense, også ved æøå.
   Krydder og basisvarer er ikke med: de gir ikke gode middagsforslag.
   ============================================================ */
(function () {
  'use strict';

  // Kategoriene på tilbudssiden som er mat. Bleier og såpe skal aldri bli middag.
  var MAT = ['Frukt og grønt', 'Brød og bakervarer', 'Kjøtt og kylling', 'Fisk og skalldyr', 'Middag', 'Middagstilbehør',
    'Meieri og egg', 'Ost', 'Pålegg og frokost', 'Drikke', 'Snacks og godteri', 'Baking og kjeks', 'Dessert og is'];

  // Ord som nesten alltid betyr at varen er bearbeidet til noe annet enn råvaren.
  var FERDIG = 'chips|snacks|potetgull|smoothie|juice|saft|brus|is\\b|iskrem|kake|kjeks|yoghurt|skyr|dressing|dip\\b|saus|suppe|' +
    'pizza|pai\\b|salsa|sandwich|fløtepotet|fylte|findus kaptein|barnemat|grøt|mos\\b|syltetøy|marmelade|sjokolade|godteri|bar\\b|müsli|granola|krydder\\b|smak\\b|hund|katt';

  // [id, navn, mønster, ikke, ekstra]
  // ekstra.ferdigOk: ikke bruk FERDIG-listen. ekstra.palegg: kan være pålegg (ellers telles ikke pålegg for kjøtt og fisk).
  var LISTE = [
    /* ---------- Frukt og grønt ---------- */
    ['banan', 'Banan', '\\bbanan(er)?\\b', 'chips|brød|muffins'],
    ['eple', 'Eple', '\\bepler?\\b', 'most|cider|eddik|mos|kanel'],
    ['appelsin', 'Appelsin', '\\bappelsin(er)?\\b', ''],
    ['sitron', 'Sitron', '\\bsitron(er)?\\b', 'vann|te\\b|pepper|gress|melisse|timian|jasmin'],
    ['lime', 'Lime', '\\blimer?\\b', 'vann|blad|limet'],
    ['mango', 'Mango', '\\bmango\\b', 'chutney|papaya|pasjon|lassi'],
    ['ananas', 'Ananas', '\\bananas\\b', ''],
    ['blabaer', 'Blåbær', '\\bblåbær\\b', 'muffins|suppe|acai'],
    ['jordbaer', 'Jordbær', '\\bjordbær\\b', 'muffins|suppe'],
    ['bringebaer', 'Bringebær', '\\bbringebær\\b', 'muffins|suppe'],
    ['avokado', 'Avokado', '\\bavo[ck]adoe?r?\\b', 'guacamole|olje'],
    ['spinat', 'Spinat', '\\b(baby)?spinat\\b', 'tortilla|wrap|lasagne|pannekake'],
    ['gronnkal', 'Grønnkål', '\\bgrønnkål\\b', ''],
    ['salat', 'Salat', '\\b(hjerte|isberg|romano|crispi|frillice|hode|ruccola)?salat(hode|miks|blanding)?\\b|\\bhjertesalat\\b|\\bisbergsalat\\b', 'kylling|pasta|potet|reke|tunfisk|egg|skinke|italiensk|waldorf|frukt|coleslaw|agurk|rødbet|sild|majones|skagen|tzatziki|nudel|couscous|bønne|linse|ferdig'],
    ['ruccola', 'Ruccola', '\\bruc?cola\\b', 'pesto'],
    ['tomat', 'Tomat', '\\btomat(er)?\\b', 'cherry|cocktail|mini|snack|plomme|ketchup|ketsjup|pur[eéè]|hermetisk|knust|hakket|passata|soltørk|pesto|i tomat|boks|tomatsild|bønner'],
    ['cherrytomat', 'Cherrytomater', 'cherry ?tomat|cocktailtomat|minitomat|snacktomat|plommetomat|piccolo', 'soltørk|pesto|hermetisk|knust|hakket'],
    ['agurk', 'Agurk', '\\b(slange)?agurk(er)?\\b', 'sylte|salat|majones|tzatziki|vann|skiver|skivede|snack'],
    ['paprika', 'Paprika', '\\bpaprika\\b', 'pulver|røkt paprika|grillet|marinert|sylte|ajvar|krem'],
    ['gulrot', 'Gulrot', '\\bgulr(ot|øtter)\\b', 'kake|ingefær'],
    ['brokkoli', 'Brokkoli', '\\bbrok(k)?ol(i|li)(topper|ni)?\\b', ''],
    ['blomkal', 'Blomkål', '\\bblomkål(buketter)?\\b', 'ris\\b|grateng'],
    ['lok', 'Løk', '\\b(gul |kepa)?løk\\b', 'rød|vår|purre|hvit|sjalott|stekt|ristet|sylte|ringer|perleløk'],
    ['rodlok', 'Rødløk', '\\brødløk\\b|\\bløk rød\\b', 'sylte|stekt|ristet'],
    ['hvitlok', 'Hvitløk', '\\bhvitløk\\b', 'smør|baguette|brød|pulver|granulert|olje|majones|aioli'],
    ['varlok', 'Vårløk', '\\bvårløk\\b', ''],
    ['squash', 'Squash', '\\bsquash\\b|\\bzucchini\\b', 'lemon|orange|drikk'],
    ['sopp', 'Sjampinjong', 'sjampinjong|champignon|\\b(aroma|brun |kastanje)?sopp\\b', 'stuing|stuet|pizza|risotto|tørket|hermetisk'],
    ['potet', 'Potet', '\\b(mandel|bake|delikatesse|ny|salat|morene|perle|mandel )?potet(er)?\\b|\\bpotet mandel\\b', 'gull|mos|stappe|båter|grateng|fløte|pommes|lompe|lefse|rösti|rosti|wedges|kroketter|strå|salat\\b|ovnsbakte|krydret|ferdig|tørket'],
    ['sotpotet', 'Søtpotet', '\\bsøtpotet(er)?\\b', 'fries|pommes|båter|crisps'],
    ['rodbete', 'Rødbete', '\\brødbet(e|er)\\b', 'salat|skivede|syltede|sylte|skiver'],
    ['erter', 'Erter', '\\b(grønne |sukker)?erter\\b', 'kikert|wasabi|gule erter|ertestuing|stuede'],
    ['mais', 'Mais', '\\b(sukker)?mais\\b|\\bmaiskolber?\\b', 'tortilla|mel\\b|nachos|ringer|stivelse|popcorn|chips|snack|cornflakes|grøt|kylling'],
    ['ingefaer', 'Ingefær', '\\bingefær\\b', 'shot|øl|te\\b|drikk|syltet|sylte|kjeks|pepperkake|gulrot'],
    ['persille', 'Persille', '\\bpersille\\b', 'smør|tørket'],
    ['basilikum', 'Basilikum', '\\bbasilikum\\b', 'pesto|tørket|tomat'],
    ['koriander', 'Koriander', '\\bkoriander\\b', 'frø|malt|tørket'],
    ['oliven', 'Oliven', '\\boliven\\b', 'olje|oil'],
    ['kal', 'Hodekål', '\\b(hode|kvit|hvit|spiss)?kål\\b', 'rød|grønn|blom|rosen|kina|sur|rot\\b|kålrot|kålrabi|stuet|salat|coleslaw|pak choi'],
    ['kalrot', 'Kålrot', '\\bkålrot\\b', 'stappe|mos'],
    ['purre', 'Purre', '\\bpurre(løk)?\\b', ''],

    /* ---------- Meieri og egg ---------- */
    ['egg', 'Egg', '\\begg\\b', 'nudler|pasta|påske|mandel|marsipan|sjoko|lakris|nog|likør|røre|hvite|plomme|kinder|salat|kokt egg|vafler|tagliatelle'],
    ['melk', 'Melk', '\\b(lett|hel|skummet|ekstra ?lett|mager|fersk|h-)?melk\\b', 'sjoko|kakao|havre|soya|mandel|kokos|ris|kondens|pulver|drikk|kaffe|is\\b|smoothie|sjokolade|kjeks|laktosefri sjoko'],
    ['havremelk', 'Havremelk', '\\bhavre ?(drikk|melk)\\b|\\boatly\\b', 'sjokolade|caramel|karamell|vanilje|kaffe|is\\b|yoghurt|havregurt|fraiche|matlaging|creme', { ferdigOk: true }],
    ['yoghurt', 'Yoghurt naturell', '\\byoghurt\\b.*\\bnaturell\\b|\\bnaturell\\b.*\\byoghurt\\b', 'gresk|vanilje|bær|frukt|müsli', { ferdigOk: true }],
    ['greskyoghurt', 'Gresk yoghurt', '\\bgresk yoghurt\\b|\\byoghurt gresk\\b|\\bgreek\\b', 'caramel|karamell|honning|vanilje|bær|pekan|sitron|mango|jordbær|blåbær|gourmet|kokos|pasjon', { ferdigOk: true }],
    ['kesam', 'Kesam/cottage cheese', '\\bkesam\\b|\\bcottage ?cheese\\b|\\bcottage\\b', 'vanilje|bær|sitron|jordbær|blåbær|mango|kake|pasjon'],
    ['romme', 'Rømme', '\\b(lett|seter|mager|lett ?)?rømme\\b', 'dressing|dip|kolle|grøt|vafler|løk|chips|snacks|krydder'],
    ['flote', 'Matfløte', '\\b(mat|lett|koke|matlagings)fløte\\b|\\bfløte til matlaging\\b', 'saus|gratinert|pulver|krem|kaffe'],
    ['kremflote', 'Kremfløte', '\\b(krem|piske)fløte\\b', 'saus|pulver|spray'],
    ['smor', 'Smør', '\\b(meieri|seter|tine |usaltet |kuvert)?smør\\b', 'peanøtt|nøtte|smørbrød|hvitløk|krydder|smørdeig|smørbar|bremykt|brelett|plante|vegansk|mandel|cashew|kakao|kjeks|kringle|boller'],
    ['gulost', 'Gulost', 'gulost|norvegia|jarlsberg|ridder|nøkkelost|sveitser|hvitost|\\bgouda\\b|\\bedamer\\b|\\bgräddost\\b|\\bgraddost\\b|\\bpresidentost\\b', 'brunost|smøreost|kremost|pizza|nacho|chips|kjeks|fløtemysost|snack|crackers|burger', { palegg: true }],
    ['fetaost', 'Fetaost', '\\bfeta(ost)?\\b|\\bsalatost\\b|\\bapetina\\b', 'pai|pizza|tortilla|olivenmiks|oliven', { palegg: true }],
    ['mozzarella', 'Mozzarella', '\\bmozzarella\\b', 'pizza|sticks|snack|panert'],
    ['parmesan', 'Parmesan', '\\bparmesan\\b|\\bparmigiano\\b|\\bgrana padano\\b', 'chips|kjeks|crackers|snack|pesto|saus'],
    ['brunost', 'Brunost', '\\bbrunost\\b|\\bgudbrandsdal|\\bgeitost\\b|\\bfløtemysost\\b|\\bg35\\b', 'prim|smøre', { palegg: true }],
    ['iskrem', 'Vaniljeis', '\\bvanilje ?is\\b|\\bis\\b.*\\bvanilje\\b|\\bvaniljeiskrem\\b', 'saus|sjokolade', { ferdigOk: true }],
    ['vaniljesaus', 'Vaniljesaus', '\\bvaniljesaus\\b', '', { ferdigOk: true }],

    /* ---------- Kjøtt og fisk ---------- */
    ['kyllingfilet', 'Kyllingfilet', '\\bkylling ?(bryst|filet|fileter|strimler|innerfilet)\\b|\\bkyllingfilet\\b', 'skive|skivet|pålegg|tynn|røkt|nugget|panert|burger|kebab|pølse|lår'],
    ['kyllinglar', 'Kyllinglår', '\\bkylling ?(lår|klubber|lårfilet|overlår)\\b|\\blårfilet\\b', 'skive|pålegg|panert|nugget'],
    ['kjottdeig', 'Kjøttdeig', '\\b(storfe|svine|kylling)?kjøttdeig\\b|\\bdeig av storfe\\b|\\bstorfedeig\\b', 'karbonade|vegetar|vegansk|plante|kjøttdeigsaus|lasagne|taco ?saus|boller|pizza|form\\b|tortilla|ferdig'],
    ['karbonadedeig', 'Karbonadedeig', '\\bkarbonade ?deig\\b', 'ferdig|stekt|burger'],
    ['svinekotelett', 'Svinekotelett', '\\b(svine|nakke|svine ?nakke)?kotelett(er)?\\b', 'lam|ferdig'],
    ['bacon', 'Bacon', '\\bbacon\\b', 'chips|snack|krydder|smak|potetgull|baconost|dip|crisp|smørbar|salat|burger|pizza|vegetar'],
    ['skinke', 'Kokt skinke', '\\b(kokt |hamburger|tynnskåret )?skinke\\b', 'speke|parma|serrano|prosc|jule|svor|ribbe|pizza|røkt skinke|skinkeost|ost\\b|salat|pai|kokt skinke ferdig', { palegg: true }],
    ['spekeskinke', 'Spekeskinke', '\\bspekeskinke\\b|\\bserrano\\b|\\bprosciutto\\b|\\bparmaskinke\\b|\\bfenalår\\b|\\bjamon\\b', 'pizza|chips|snack', { palegg: true }],
    ['polser', 'Grillpølser', '\\b(grill|wiener|kjøtt|frankfurter|jule|bratwurst|middags|vossa|rull)?pølser?\\b|\\bchorizo\\b|\\bbratwurst\\b', 'brød|lompe|salami|servelat|pålegg|vegetar|vegansk|plante|snack|chips|pølsemix|cocktailpølse|pizza|skiver'],
    ['laksefilet', 'Laksefilet', '\\blaks(e)?(filet|fileter|stykker|snadder|loins|porsjon(er)?)?\\b', 'røkt|røyk|gravet|gravlaks|kaviar|pålegg|postei|burger|kaker|sushi|salat|smørepålegg|tomat|hermetisk|sild|rogn|skiver|tynn|pinner|panert|ferdig|tilbehør|ingefær|einer|varmrøkt'],
    ['roykelaks', 'Røkelaks', '\\brø[yk]?kelaks\\b|\\brøkt laks\\b|\\bgravlaks\\b|\\bgravet laks\\b|\\blaks\\b.*\\b(røkt|gravet)\\b', 'kaviar|postei|salat|smørepålegg|pizza', { palegg: true }],
    ['torskefilet', 'Torskefilet', '\\b(torsk|skrei)(efilet|filet|eloins|eloin|ebiter|stykker|esnadder)?\\b|\\bloins av torsk\\b', 'rogn|lever|tung|kake|burger|panert|pinner|klipp|bacala|lutefisk|grateng|boller|tørrfisk|ferdig'],
    ['seifilet', 'Seifilet', '\\bsei(filet|fileter|biter|loins)?\\b', 'kake|burger|panert|pinner|ferdig'],
    ['orretfilet', 'Ørretfilet', '\\børret(filet|fileter|stykker|loins)?\\b|\\brøye\\b', 'røkt|røyk|gravet|kaviar|rogn|pålegg|skiver'],
    ['kveite', 'Kveitefilet', '\\bkveite(filet|stykker|loins)?\\b', 'røkt'],
    ['tunfisk', 'Tunfisk (boks)', '\\btunfisk\\b', 'salat|postei|pizza|sushi|pålegg|biff|steak|olje og'],
    ['makrell', 'Makrell i tomat', '\\bmakrell(filet|fileter)? i tomat\\b|\\bmakrell\\b.*\\btomat\\b', 'røkt|pålegg|postei', { palegg: true }],
    ['reker', 'Reker', '\\b(pillede |kokte |hele |nordiske |ishavs|kald|tropiske |kokte pillede )?reker\\b', 'salat|chips|snack|cocktail|skagen|kongereker|tigerreker|scampi|smørepålegg|majones|ost\\b|pålegg|wok|ferdig'],
    ['scampi', 'Scampi', '\\bscampi\\b|\\bkongereker\\b|\\btigerreker\\b|\\bgambas\\b', 'ferdig|panert|wok'],
    ['fiskekaker', 'Fiskekaker', '\\bfiskekaker?\\b', '', { ferdigOk: true }],
    ['fiskeboller', 'Fiskeboller', '\\bfiskeboller?\\b', '', { ferdigOk: true }],
    ['kaviar', 'Kaviar', '\\bkaviar\\b', 'laks|rogn|egg', { palegg: true }],
    ['leverpostei', 'Leverpostei', '\\b(lever)?postei\\b', 'reke|tunfisk|sopp|kylling|vegetar|vegansk|bacon', { palegg: true }],
    ['lammekjott', 'Lammekjøtt', '\\blam(me)?(kjøtt|stek|lår|skank|gryte|filet|biter|strimler|koteletter|kotelett|carré|racks)?\\b|\\bfårikål(kjøtt)?\\b|\\bfår\\b', 'pinne|pølse|burger|kebab|ferdig|kjøttdeig|deig|spekepølse|pålegg'],
    ['svinekjott', 'Svinekjøtt', '\\bsvine(kjøtt|strimler|filet|nakke|biff|kam|indrefilet|mørbrad|gryte|kjøtt strimlet)\\b|\\bnakkefilet\\b|\\bsvin (strimlet|i strimler|gryteskåret)\\b|\\bsvinesnitsel\\b', 'kotelett|ribbe|bacon|pølse|skinke|kjøttdeig|deig|pålegg|ferdig|panert'],
    ['storfekjott', 'Storfekjøtt', '\\bstorfe(kjøtt|strimler|biff|gryte)?\\b|\\b(flat|okse|roast ?)biff\\b|\\boksekjøtt\\b|\\bhøyrygg\\b|\\bgrytekjøtt\\b|\\bbiffstrimler\\b|\\bstrimlet biff\\b|\\bsnitsel\\b', 'deig|mørbrad|indrefilet|ytrefilet|entrec|burger|kebab|pålegg|karbonade|skiv|kraft|buljong|fond|saus|chips|kalkun|kylling|svin|lam|vegetar|ferdig|pølse|tynnskåret'],
    ['kalkunfilet', 'Kalkunfilet', '\\bkalkun ?(filet|bryst|innerfilet|strimler)\\b', 'skive|pålegg|tynn|røkt'],
    ['indrefilet', 'Indrefilet av storfe', '\\b(storfe ?|okse ?)?indrefilet\\b|\\bmørbrad\\b', 'svin|kylling|lam|kalkun|pålegg|hjort|rein|elg'],
    ['ytrefilet', 'Ytrefilet av storfe', '\\b(storfe ?|okse ?)?ytrefilet\\b', 'svin|lam|pålegg|hjort|rein|elg'],
    ['entrecote', 'Entrecôte', '\\bentrec[oô]te\\b', ''],
    ['ribbe', 'Svineribbe', '\\b(svine|tynn|tykk)?ribbe\\b', 'pinne|lam|spare|barbecue|ferdig|kokt|grillribbe|stekt|varm|kald'],
    ['sild', 'Sild på glass', '\\b(krydder|tomat|sennep|løk)?sild\\b', 'salat|kaker', { palegg: true, ferdigOk: true }],

    /* ---------- Brød ---------- */
    ['grovbrod', 'Grovbrød', '\\b(grov|kneipp|fiber|korn|bonde|helkorn|frø|rug)brød\\b', 'pølse|hamburger|burger|pita|naan|knekke|lomper'],
    ['knekkebrod', 'Knekkebrød', '\\bknekkebrød\\b', ''],
    ['tortilla', 'Tortilla/lefse', '\\btortilla(lefser|er|s)?\\b|\\bwraps?\\b|\\bhvetetortilla\\b', 'chips|nacho|krydder|pizza|ferdig|kebab|gyros|cheese', { ferdigOk: true }],
    ['pita', 'Pitabrød', '\\bpita(brød)?\\b', 'chips|krydder'],
    ['burgerbrod', 'Hamburgerbrød', '\\b(hamburger|burger|brioche ?burger)brød\\b|\\bburgerbrød\\b|\\bbrioche ?bun', ''],
    ['pizzabunn', 'Pizzabunn', '\\bpizzabunn(er)?\\b|\\bpizzadeig\\b', '', { ferdigOk: true }],
    ['polsebrod', 'Pølsebrød', '\\bpølsebrød\\b|\\blomper?\\b', 'chips'],

    /* ---------- Tørrvarer ---------- */
    ['ris', 'Ris', '\\b(jasmin|basmati|parboiled|langkornet|sushi)?ris\\b|\\bjasmin ?ris\\b|\\bbasmati\\b', 'kaker|grøt|papir|nudler|melk|kjeks|crisp|pudding|krem|chips|à la|a la|fullkorn|brun ris|blomkål|riskaker|snack|ris i pose ferdig'],
    ['fullkornsris', 'Fullkornsris', '\\bfullkornsris\\b|\\bbrun ris\\b|\\bris\\b.*\\bfullkorn\\b', 'kaker|chips'],
    ['pasta', 'Pasta', '\\b(pasta|spaghetti|penne|fusilli|fusilloni|tagliatelle|makaroni|farfalle|linguine|lasagneplater|rigatoni|tortiglioni|conchiglie|casarecce|fettuccine|orzo|pappardelle)\\b', 'saus|salat|tortellini|ravioli|fylt|ferdig|varm|arrabbiata|pesto|fullkorn|grov|glutenfri|bolognese|carbonara|matboks|kopp'],
    ['fullkornspasta', 'Fullkornspasta', '\\bfullkorn(spasta|sspaghetti|smakaroni)?\\b.*\\b(pasta|spaghetti|penne|makaroni|fusilli)\\b|\\bfullkornspasta\\b|\\bgrov pasta\\b', 'saus|salat|fylt'],
    ['nudler', 'Nudler', '\\b(egg|ris|udon|wok)?nudler\\b|\\bramen\\b|\\budon\\b|\\bmr\\.? ?lee\\b', 'snack|chips|salat|suppe ferdig'],
    ['couscous', 'Couscous', '\\bcouscous\\b', 'salat'],
    ['bulgur', 'Bulgur', '\\bbulgur\\b', 'salat'],
    ['quinoa', 'Quinoa', '\\bquinoa\\b', 'chips|bar|knekke|salat|kjeks|crisp'],
    ['linser', 'Røde linser', '\\b(røde |grønne |beluga)?linser\\b', 'chips|snack|pasta|salat'],
    ['kikerter', 'Kikerter', '\\bkikert(er)?\\b', 'hummus|chips|pasta|snack|salat'],
    ['bonner', 'Bønner (boks)', '\\b(kidney|svarte |sorte |pinto|borlotti|hvite )?bønner\\b|\\bkidneybønner\\b', 'grønne|asparges|brekk|kaffe|kakao|vanilje|bakte|baked|edamame|soya|salat|chips|sukker|gele|i tomatsaus|smør'],
    ['hermtomat', 'Hermetiske tomater', '\\b(hakkede|knuste|hele|hermetiske|flådde) tomater\\b|\\btomater (hakket|knust|i boks|hermetisk)\\b|\\bpassata\\b|\\bhakket tomat\\b', 'saus|soltørk|med basilikum og'],
    ['tomatpure', 'Tomatpuré', '\\btomatpur[eéè]\\b|\\btomatkonsentrat\\b', ''],
    ['kokosmelk', 'Kokosmelk', '\\bkokos ?melk\\b|\\bcoconut milk\\b|\\bkokoskrem\\b', 'drikk|drink|barista|sjokolade|is\\b|yoghurt|havre'],
    ['peanottsmor', 'Peanøttsmør', '\\bpeanøttsmør\\b|\\bpeanut butter\\b', 'sjokolade|kjeks|bar\\b|kopper'],
    ['mandler', 'Mandler', '\\bmandler\\b|\\bmandelflak\\b|\\bmandelmel\\b', 'sjokolade|marsipan|melk|drikk|egg|kake|potet|masse|saltet|ristet|honning|chili|wasabi'],
    ['valnotter', 'Valnøtter', '\\bvalnøtt(er|kjerner)?\\b', 'sjokolade|brød|kake'],
    ['cashew', 'Cashewnøtter', '\\bcashew(nøtter|kjerner)?\\b', 'sjokolade|saltet|ristet|chili|honning|wasabi|smør'],
    ['havregryn', 'Havregryn', '\\bhavregryn\\b', 'kjeks|bar|müsli|grøt|knekke'],
    ['granola', 'Granola/müsli', '\\bgranola\\b|\\bm[uü]esli\\b|\\bmüsli\\b', 'bar\\b|yoghurt|kopp', { ferdigOk: true }],
    ['honning', 'Honning', '\\bhonning\\b', 'yoghurt|pekan|bar|müsli|granola|sennep|dressing|kjeks|gresk|nøtter|ristet|skinke|kylling|loff|brød|chili|glasert|sesam'],
    ['kakao', 'Kakaopulver', '\\bkakao(pulver)?\\b', 'melk|drikk|instant|oboy|o\'boy|nibs|smør|bønner|sjokolade|kjeks|kake'],
    ['appelsinjuice', 'Appelsinjuice', '\\bappelsin ?juice\\b', 'shot|smoothie|brus', { ferdigOk: true }],
    ['eplejuice', 'Eplejuice', '\\beple ?juice\\b|\\beplemost\\b', 'shot|smoothie|brus|cider', { ferdigOk: true }],
    ['soyasaus', 'Soyasaus', '\\bsoya ?saus\\b|\\bsoy sauce\\b|\\bkikkoman\\b', '', { ferdigOk: true }],
    ['olivenolje', 'Olivenolje', '\\boliven ?olje\\b|\\bolive oil\\b|\\bextra virgin\\b', 'spray|i olivenolje|med olivenolje|tunfisk|sardiner|soltørk|oliven i'],
    ['majones', 'Majones', '\\bmaj?on(n)?es\\b|\\bmayo\\b', 'salat|reke|sennep|skagen|chili|hvitløk|aioli|dressing', { ferdigOk: true }],
    ['pesto', 'Grønn pesto', '\\b(grønn |genovese )?pesto( genovese| alla genovese| verde)?\\b', 'rosso|rød|tomat|soltørk|chips|kylling|pasta|snack', { ferdigOk: true }],
    ['karripasta', 'Rød karripasta', '\\b(rød |red )?(karri|curry) ?pasta\\b|\\bcurry paste\\b', '', { ferdigOk: true }],
    ['tacokrydder', 'Tacokrydder', '\\btaco ?krydder(miks|blanding)?\\b|\\btaco seasoning\\b|\\btaco spice\\b', '', { ferdigOk: true }],
    ['tyttebar', 'Tyttebærsyltetøy', '\\btyttebær\\b', 'saft|juice|vin|ost|smoothie', { ferdigOk: true }],
    ['sjokolade', 'Kokesjokolade', '\\bkokesjokolade\\b|\\bblokksjokolade\\b|\\bbakesjokolade\\b', '', { ferdigOk: true }],
    ['buljong', 'Buljong', '\\bbuljong(terning(er)?)?\\b|\\b(kylling|grønnsak|storfe|fisk|okse|kalv)?kraft\\b|\\bfond\\b', 'suppe|saus|sjokolade', { ferdigOk: true }]
  ];

  var BOKSTAV = 'a-zæøåéèöäüâ0-9';
  // JavaScript regner ikke æ, ø og å som bokstaver i «\b». Samme løsning som i tilbud/kategorier.js.
  function lagRe(kilde) {
    if (!kilde) return null;
    return new RegExp(kilde.replace(/\\b/g, function (m, i, hele) {
      var neste = hele[i + 2];
      var foran = neste && /[a-zæøå(\\]/i.test(neste) && !/[a-zæøå)]/i.test(hele[i - 1] || '');
      return foran ? '(?<![' + BOKSTAV + '])' : '(?![' + BOKSTAV + '])';
    }), 'i');
  }
  var FERDIG_RE = lagRe(FERDIG);
  var REGLER = LISTE.map(function (r) {
    var ekstra = r[4] || {};
    return { id: r[0], navn: r[1], ja: lagRe(r[2]), nei: lagRe(r[3]), ferdigOk: !!ekstra.ferdigOk, palegg: !!ekstra.palegg };
  });
  var KJOTT_OG_FISK = /^(kyllingfilet|kyllinglar|kjottdeig|karbonadedeig|svinekotelett|bacon|polser|laksefilet|torskefilet|seifilet|orretfilet|kveite|reker|scampi|lammekjott|svinekjott|storfekjott|kalkunfilet|indrefilet|ytrefilet|entrecote|ribbe)$/;

  var KUN = {
    'Drikke': ['melk', 'havremelk', 'appelsinjuice', 'eplejuice'],
    'Dessert og is': ['iskrem', 'vaniljesaus'],
    'Brød og bakervarer': ['grovbrod', 'knekkebrod', 'tortilla', 'pita', 'burgerbrod', 'pizzabunn', 'polsebrod'],
    'Snacks og godteri': [],
    'Baking og kjeks': ['mandler', 'valnotter', 'cashew', 'sjokolade', 'kakao', 'havregryn', 'honning', 'kokosmelk']
  };
  var PALEGG_OK = ['granola', 'havregryn', 'honning', 'majones', 'peanottsmor', 'knekkebrod', 'tyttebar', 'egg'];

  function enkel(s) { return ' ' + String(s || '').toLowerCase().replace(/ /g, ' ').replace(/\s+/g, ' ') + ' '; }

  // Hvilke matvarer i MatPlan et tilbud kan brukes som. Oftest én, noen ganger ingen.
  function finn(tittel, kat) {
    if (kat && MAT.indexOf(kat) === -1) return [];
    var s = enkel(tittel), ut = [];
    for (var i = 0; i < REGLER.length; i++) {
      var r = REGLER[i];
      if (!r.ja.test(s)) continue;
      if (r.nei && r.nei.test(s)) continue;
      if (!r.ferdigOk && FERDIG_RE.test(s)) continue;
      // I noen kategorier gir bare enkelte matvarer mening: Fanta Sitron er ikke sitron, gelé med jordbærsmak er ikke jordbær.
      if (kat && KUN[kat] && KUN[kat].indexOf(r.id) === -1) continue;
      // Pålegg er ikke middagsråvarer: kyllingpålegg er ikke kyllingfilet, og «Tomat&jalapeno» er ikke tomat.
      if (kat === 'Pålegg og frokost' && !r.palegg && PALEGG_OK.indexOf(r.id) === -1) continue;
      ut.push(r.id);
    }
    // Det mest presise vinner: «kokte reker» er reker, ikke scampi; «karbonadedeig» er ikke kjøttdeig.
    if (ut.indexOf('roykelaks') !== -1) ut = ut.filter(function (id) { return id !== 'laksefilet'; });
    if (ut.indexOf('cherrytomat') !== -1) ut = ut.filter(function (id) { return id !== 'tomat'; });
    if (ut.indexOf('hermtomat') !== -1) ut = ut.filter(function (id) { return id !== 'tomat'; });
    if (ut.indexOf('fullkornsris') !== -1) ut = ut.filter(function (id) { return id !== 'ris'; });
    if (ut.indexOf('fullkornspasta') !== -1) ut = ut.filter(function (id) { return id !== 'pasta'; });
    if (ut.indexOf('kremflote') !== -1) ut = ut.filter(function (id) { return id !== 'flote'; });
    if (ut.indexOf('rodlok') !== -1) ut = ut.filter(function (id) { return id !== 'lok'; });
    return ut.slice(0, 2);
  }

  var NAVN = {};
  REGLER.forEach(function (r) { NAVN[r.id] = r.navn; });

  // Matvarer som er hovedvaren i minst to middager i MatPlan. Tilbudssiden lenker bare til disse.
  var MIDDAG = ('salat tomat paprika brokkoli blomkal sopp potet sotpotet erter kalrot purre egg flote fetaost mozzarella parmesan ' +
    'kyllingfilet kyllinglar kjottdeig karbonadedeig svinekotelett bacon skinke spekeskinke polser laksefilet roykelaks torskefilet ' +
    'seifilet orretfilet kveite tunfisk makrell reker scampi fiskekaker fiskeboller lammekjott svinekjott storfekjott kalkunfilet ' +
    'indrefilet ytrefilet entrecote ribbe tortilla pizzabunn linser kikerter bonner hermtomat kokosmelk').split(' ');

  var api = { finn: finn, navn: NAVN, MAT: MAT, MIDDAG: MIDDAG };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else window.TILBUDSORD = api;
})();
