// Ordene og setningene i Skriveboka. Rene data: legg til eller endre her.
// Et ord skrives «ord bilde». Bildet er en emoji eller #navn på en tegning i bilder.js.
// Hver linje er én leksjon: «id|tittel|ord bilde, ord bilde …». Id-en må aldri endres, for stjernene lagres på den.
// Bildet er valgt så det ikke kan forveksles med et annet ord, og ordet kan alltid høres.
const KAPITLER = [
  // Store bokstaver først (eieren 28. desember 2026: «man begynner med små bokstaver ALTFOR tidlig»). stor: ordene skrives med STORE bokstaver.
  { id: "bokstaver", navn: "Store bokstaver", ikon: "A", farge: "#ffd23f", type: "bokstav", stor: true, om: "Her begynner vi. Se, spor og skriv hver bokstav.", merke: "blyant", forklar: "store",
    leksjoner: [
      "b7|Store og rette|I L T E F H", "b8|Store og skrå|A V M N K Z", "b9|Store og runde|O C G S U J",
      "b10|Store med mage|D P B R Q", "b11|Store Æ, Ø og Å|Æ Ø Å", "b12|De siste store|W X Y"
    ] },
  { id: "korte", navn: "Korte ord", ikon: "🐝", farge: "#ff8a3d", type: "ord", stor: true, om: "Ord med to og tre STORE bokstaver.", merke: "krabbe",
    leksjoner: [
      "k1|Is til kua|is 🍦, ku 🐄, bi 🐝, sol ☀️, bil 🚗, hus 🏠",
      "k2|Mus og ost|mus 🐭, rev 🦊, ost 🧀, bok 📖, tog 🚂, ape 🐒",
      "k3|Sko og ski|sko 👟, ski 🎿, fot 🦶, fly ✈️, hai 🦈, sau 🐑",
      "k4|Ute i skogen|and 🦆, tre 🌳, ris 🍚, ulv 🐺, pil ➡️, lue #lue",
      "k5|I byen|by 🏙️, te 🍵, vei 🛣️, lys 🕯️, pai 🥧, sag 🪚",
      "k6|Smått og godt|kam #kam, gul #gul, bur #bur, sel 🦭, sky ☁️, hav 🌊",
      "k7|Enda flere små|bro 🌉, ark 📄, arm 💪, lim #lim, mur 🧱, ild 🔥"
    ] },
  { id: "lengre", navn: "Lengre ord", ikon: "🐘", farge: "#3bbf5c", type: "ord", stor: true, om: "Fire, fem, seks STORE bokstaver og mer.", merke: "skilpadde",
    leksjoner: [
      "l1|På gården|hest 🐴, gris 🐷, hund 🐶, hane 🐓, due 🕊️, kost 🧹",
      "l2|Under vann|fisk 🐟, frosk 🐸, hval 🐋, reke 🦐, delfin 🐬, svane 🦢",
      "l3|Frukt|eple 🍎, banan 🍌, sitron 🍋, melon 🍉, ananas 🍍, druer 🍇",
      "l4|På tallerkenen|melk 🥛, kake 🎂, taco 🌮, tomat 🍅, salt 🧂, potet 🥔",
      "l5|I dyrehagen|tiger 🐯, panda 🐼, koala 🐨, kamel 🐫, sebra 🦓, elefant 🐘",
      "l6|Små dyr|ugle 🦉, snegl 🐌, larve 🐛, kanin 🐰, ekorn 🐿️, fugl 🐦",
      "l7|I rommet mitt|stol 🪑, lampe #lampe, bord #bord, vindu 🪟, robot 🤖, bamse 🧸",
      "l8|Skoleting|saks ✂️, blyant ✏️, linjal 📏, pensel 🖌️, skole 🏫, brev ✉️",
      "l9|Musikk|gitar 🎸, piano 🎹, fiolin 🎻, trompet 🎺, radio 📻, note 🎵",
      "l10|På tur|telt ⛺, gran 🌲, kart 🗺️, lyn ⚡, regn 🌧️, vulkan 🌋",
      "l11|På hjul og vinger|traktor 🚜, lastebil 🚚, taxi 🚕, helikopter 🚁, ambulanse 🚑, brannbil 🚒",
      "l12|Klær|bukse 👖, genser #genser, veske 👜, caps 🧢, shorts 🩳, kimono 👘",
      "l13|Blomster og trær|blomst 🌼, rose 🌹, tulipan 🌷, kaktus 🌵, palme 🌴, blad 🍁",
      "l14|Skatter|krone 👑, gave 🎁, pokal 🏆, medalje 🥇, magnet 🧲, planet 🪐",
      "l15|Lange ord|dinosaur 🦕, krokodille 🐊, telefon 📱, paraply ☂️, regnbue 🌈, avokado 🥑",
      "l16|Leker og moro|terning 🎲, drage 🐲, klovn 🤡, sirkus 🎪, fest 🎉, karusell 🎠",
      "l17|Nyttige ting|stige 🪜, lupe 🔍, kamera 📷, spade #spade, skrue 🔩, anker ⚓",
      "l18|Folk|bonde 👨‍🌾, lege 👩‍⚕️, politi 👮, heks 🧙‍♀️, baby 👶, detektiv 🕵️",
      "l19|Mer mat|popkorn 🍿, paprika 🫑, gulrot 🥕, agurk 🥒, bacon 🥓, hamburger 🍔"
    ] },
  { id: "smaa", navn: "Små bokstaver", ikon: "a", farge: "#6cc5f5", type: "bokstav", om: "Nå lærer vi de små. De bor i bokstavhuset.", merke: "kraakebolle", forklar: "huset",
    leksjoner: [
      "b1|Runde bokstaver|c o a d g q", "b2|Rette bokstaver|i l t j f k", "b3|Bokstaver med haug|r n m h u y",
      "b4|Mage, slange og skrå|b p e s v z", "b5|Æ, ø og å|æ ø å", "b6|Sjeldne gjester|w x q z"
    ] },
  // Kjente ord en gang til, nå med små bokstaver: først bare bokstaver fra stua, så fra loftet, så fra kjelleren.
  { id: "smaaord", navn: "Ord med små bokstaver", ikon: "🦊", farge: "#a9d34f", type: "ord", om: "Ord du kjenner, med små bokstaver.", merke: "kulefisk",
    leksjoner: [
      "m1|Bare i stua|is 🍦, mus 🐭, rev 🦊, sau 🐑, ris 🍚, vei 🛣️",
      "m2|Opp på loftet|sol ☀️, bil 🚗, hus 🏠, bok 📖, lue #lue, ild 🔥",
      "m3|Ned i kjelleren|tog 🚂, ape 🐒, gul #gul, pil ➡️, sag 🪚, fly ✈️",
      "m4|Dyr igjen|hest 🐴, gris 🐷, hund 🐶, fisk 🐟, ugle 🦉, tiger 🐯",
      "m5|Mat igjen|eple 🍎, banan 🍌, melk 🥛, kake 🎂, tomat 🍅, potet 🥔",
      "m6|Ting igjen|stol 🪑, lampe #lampe, bord #bord, saks ✂️, brev ✉️, robot 🤖"
    ] },
  { id: "dobbel", navn: "Dobbel konsonant", ikon: "🐱", farge: "#ff4f7b", type: "ord", om: "Når lyden før er kort, skriver vi to like.", merke: "tvillingfisk", forklar: "dobbel",
    leksjoner: [
      "d1|Katt med hatt|katt 🐱, hatt 🎩, buss 🚌, egg 🥚, ball #ball, munn 👄",
      "d2|Sopp og sokk|sopp 🍄, sokker 🧦, tann 🦷, kopp #kopp, sekk 🎒, gutt 👦",
      "d3|Høyt til fjells|fjell ⛰️, troll #troll, slott 🏰, flagg #flagg, mann 👨, trapp #trapp",
      "d4|To i midten|pizza 🍕, suppe 🍲, vaffel 🧇, tromme 🥁, hammer 🔨, bille 🪲",
      "d5|Flere i midten|sykkel 🚲, klokke ⏰, bjelle 🔔, bøtte 🪣, jakke 🧥, nisse 🎅",
      "d6|På slutten|rakett 🚀, ballong 🎈, spill 🎮, trikk 🚋, nøtt 🌰, kokk 👨‍🍳",
      "d7|Krafsedyr|rotte 🐀, krabbe 🦀, padde #padde, edderkopp 🕷️, sommerfugl 🦋, flaggermus 🦇",
      "d8|Lange doble|pannekake 🥞, snømann ⛄, puslespill 🧩, lommelykt 🔦, fotball ⚽, brokkoli 🥦",
      "d9|Fest på slottet|prinsesse 👸, spagetti 🍝, muffins 🧁, honning 🍯, batteri 🔋, piggsvin 🦔",
      "d10|Ha på og ta med|votter #votter, briller 👓, dress 🤵, leppestift 💄, lommebok 👛, gaffel #gaffel"
    ] },
  { id: "aeoeaa", navn: "Ord med æ, ø og å", ikon: "Å", farge: "#1fb5a8", type: "ord", om: "De tre siste bokstavene i alfabetet.", merke: "sjostjerne", forklar: "aeoeaa",
    leksjoner: [
      "a1|Øre og øye|øre 👂, øye 👁️, øks 🪓, dør 🚪, løk 🧅, brød 🍞",
      "a2|Båt og bål|båt ⛵, bål #baal, måne 🌙, nål 🪡, lås 🔒, hånd ✋",
      "a3|Søtt og godt|pære 🍐, blåbær 🫐, jordbær 🍓, kirsebær 🍒, smør 🧈, pølse 🌭",
      "a4|Store dyr|løve 🦁, bjørn 🐻, ørn 🦅, høne 🐔, påfugl 🦚, øgle 🦎",
      "a5|Farger|rød #roed, blå #blaa, grå #graa, grønn #groenn, rosa #rosa, lilla #lilla",
      "a6|Ute i været|snø 🌨️, dråpe 💧, fjær 🪶, støvel 👢, såpe 🧼, tråd 🧵",
      "a7|Rare ting|spøkelse 👻, nøkkel 🔑, skøyter ⛸️, kål 🥬, blåhval 🐳, ål #aal",
      "a8|Høyt og lavt|tårn 🗼, skål 🥣, lyspære 💡, søppel 🗑️, smørbrød 🥪, håndball 🤾"
    ] },
  { id: "lyder", navn: "Vanskelige lyder", ikon: "🦒", farge: "#9b6bff", type: "lyd", om: "kj, skj, sj, ng, ai, au og øy.", merke: "sjohest",
    leksjoner: [
      "y1|kj|kjole 👗, kjeks 🍪, kjele #kjele, kjøtt 🥩, kjede 📿, kjegle #kjegle",
      "y2|skj|skje 🥄, skjerf 🧣, skjorte 👔, skjell 🐚, skjegg 🧔, skjold 🛡️",
      "y3|sj|sjiraff 🦒, sjokolade 🍫, sjakk ♟️, sjampo 🧴, sjø #sjoe, stjerne ⭐",
      "y4|ng|ring 💍, seng 🛏️, slange 🐍, konge 🤴, finger ☝️, tunge 👅",
      "y5|mer ng|engel 👼, pingvin 🐧, penger 💵, mango 🥭, vinge #vinge, springvann ⛲",
      "y6|ai og ei|hai 🦈, mais 🌽, pai 🥧, geit 🐐, stein 🪨, bein 🦴",
      "y7|au|sau 🐑, maur 🐜, tau #tau, astronaut 👩‍🚀, dinosaur 🦖, pause ⏸️",
      "y8|øy|øy 🏝️, sløyfe 🎀, fløyte #floeyte, papegøye 🦜, høy #hoey, røyk #roeyk",
      "y9|k og sk før i og y|kirke ⛪, kylling 🐥, kyss 💋, skip 🚢, skilpadde 🐢, kino 🎬",
      "y10|Bokstaver vi ikke hører|hjerte ❤️, hjort 🦌, hval 🐋, hvit #hvit, hjul #hjul, gjerde #gjerde"
    ] },
  { id: "setninger", navn: "Setninger", ikon: "Aa.", farge: "#2f8bff", type: "setning", om: "Stor bokstav, mellomrom og punktum.", merke: "hval", forklar: "setning",
    leksjoner: [
      "s1|Stor bokstav og punktum|storbokstav|1", "s2|Mellomrom|mellomrom|1", "s3|Skriv korte setninger|skriv|1",
      "s4|Ordene har rotet seg|stokk|1", "s5|Ordet som mangler|fyll|2", "s6|Spørsmål|sporsmal|0", "s7|Utrop!|utrop|0",
      "s8|Hør og skriv|diktat|1", "s9|Lengre setninger|skriv|2", "s10|Rydd i setningen|blandet|2", "s11|Lange setninger|skriv|3", "s12|Diktat for mestere|diktat|3"
    ] },
  { id: "tall", navn: "Tallene og klokka", ikon: "123", farge: "#ffb000", type: "tall", om: "Skriv tall, tell og les klokka.", merke: "klokkefisk", forklar: "klokke",
    leksjoner: [
      "t1|Tallene 1 til 5|siffer|12345", "t2|Tallene 6 til 9 og 0|siffer|67890", "t3|Tell og skriv|tell|1-9", "t4|Tell flere|tell|10-15",
      "t5|Tallord til seks|tallord|1-6", "t6|Tallord til tolv|tallord|7-12", "t7|Hør tallet|talldiktat|13-40", "t8|Store tall|talldiktat|41-99",
      "t9|Hele timer|klokke|hel", "t10|Halv|klokke|halv", "t11|Kvart over og kvart på|klokke|kvart", "t12|Klokka med tall|klokke|digital"
    ] }
];

// Setningene. «nivå|setning|bilde». Nivå 1 er korte, 3 er lange. Spørsmål og utrop kjennes på tegnet til slutt.
const SETNINGER = `
1|Katten sover.|🐱
1|Hunden løper.|🐶
1|Solen skinner.|☀️
1|Jeg har en ball.|#ball
1|Mor leser.|📖
1|Vi er ute.|🌳
1|Bilen er rød.|🚗
1|Musa spiser ost.|🐭
1|Far lager mat.|🍲
1|Fisken svømmer.|🐟
1|Jeg ser en rev.|🦊
1|Kua sier mø.|🐄
1|Det er min bok.|📖
1|Vi har en båt.|⛵
1|Isen er kald.|🍦
1|Bamsen er myk.|🧸
1|Egget er hvitt.|🥚
1|Månen er rund.|🌕
1|Jeg kan lese.|📚
1|Du er snill.|❤️
1|Toget kjører.|🚂
1|Bien er flink.|🐝
1|Det regner nå.|🌧️
1|Kaken er god.|🎂
1|Vi går på ski.|🎿
1|Ugla er våken.|🦉
1|Grisen er rosa.|🐷
1|Jeg liker is.|🍦
1|Reven er lur.|🦊
1|Bussen er full.|🚌
2|Katten ligger i sofaen.|🐱
2|Vi skal på tur i dag.|🎒
2|Jeg tegner en stor drage.|🐲
2|Hesten spiser gress og høy.|🐴
2|Det er snø på fjellet.|⛰️
2|Mormor baker boller til oss.|👵
2|Frosken hopper ut i vannet.|🐸
2|Jeg har på meg gul lue.|#lue
2|Vi ser en film sammen.|🍿
2|Det bor et ekorn i treet.|🐿️
2|Hunden min heter Bamse.|🐶
2|Farfar har en rød traktor.|🚜
2|Jeg fikk et brev i dag.|✉️
2|Vi plukker blåbær i skogen.|🫐
2|Kaninen har lange ører.|🐰
2|Bestefar spiller gitar for oss.|🎸
2|Snømannen har nese av gulrot.|⛄
2|Jeg pusser tennene hver kveld.|🪥
2|Vi tenner lys når det er mørkt.|🕯️
2|Elefanten er større enn musa.|🐘
2|Det ligger en gave på bordet.|🎁
2|Pingvinen kan ikke fly.|🐧
2|Jeg skriver med blå blyant.|✏️
2|Sneglen har huset på ryggen.|🐌
2|Regnbuen har mange farger.|🌈
2|Vi bygger en hytte av greiner.|🌲
2|Sjørøveren leter etter skatten.|🏴‍☠️
2|Jeg hører en fugl som synger.|🐦
2|Traktoren kjører på jordet.|🚜
2|Krabben går sidelengs.|🦀
3|I natt drømte jeg at jeg kunne fly.|🌙
3|Vi tok bussen til byen og spiste is.|🚌
3|Når det regner, hopper vi i dammene.|☔
3|Jeg har en venn som er flink til å tegne.|🖍️
3|På lørdag skal vi bade i sjøen.|🏖️
3|Katten gjemte seg under den store senga.|🐱
3|Hvis du er stille, kan du høre bekken.|🏞️
3|Bjørnen sover i hiet hele vinteren.|🐻
3|Vi lagde et stort slott av sand på stranda.|🏰
3|Jeg vant i spillet, men det var veldig jevnt.|🎲
3|Raketten fløy forbi månen og helt til Mars.|🚀
3|Læreren leste en spennende bok for klassen.|📖
3|Hunden bjeffet fordi noen banket på døra.|🐶
3|Etter skolen lekte vi gjemsel i hagen.|🌳
3|Trollet var stort, men det var ganske snilt.|#troll
3|Jeg la en lapp i flasken og kastet den på havet.|🌊
3|Bestemor strikker votter som er varme og myke.|🧶
3|Det snør så mye at vi ikke ser huset.|❄️
3|Blekkspruten har åtte armer og tre hjerter.|🐙
3|Først spiste vi pizza, og så danset vi.|🍕
3|Musa bor i en liten hule bak komfyren.|🐭
3|Vi fant et skjell som var hvitt og blankt.|🐚
1|Er du sulten?|🍽️
1|Hvor er katten?|🐱
1|Hva heter du?|👋
1|Kan du svømme?|🏊
2|Har du sett boka mi?|📖
2|Skal vi leke sammen?|🎲
2|Hvorfor er himmelen blå?|☁️
2|Når kommer bussen?|🚌
2|Hvem bor i det huset?|🏠
2|Liker du pannekaker?|🥞
1|Se på meg!|👀
1|Hurra for deg!|🎉
1|Vent på meg!|🏃
1|Å, så fint!|🌸
2|Nå er det jul!|🎄
2|Pass på isen!|⛸️
2|Der kommer brannbilen!|🚒
2|Vi vant kampen!|🏆
2|For en stor kake!|🎂
2|Ikke mat bjørnen!|🐻
`.trim().split("\n").map(l => { const [n, t, b] = l.split("|"); return { n: +n, t, b, s: t.endsWith("?") ? "?" : t.endsWith("!") ? "!" : "." }; });

// Små ord uten bilde som ofte brukes. De hjelper tavla å lese det barnet skriver selv.
const SMAAORD = ("jeg du han hun vi dere de den det en ei et og i på til fra med av for om er var har hadde kan kunne skal skulle vil ville må får fikk ikke ja nei hei hallo ha takk glad lei sint redd snill fin god godt stor liten " +
  "store små ny gammel rask kald varm så nå da der her hvor hva hvem når hvorfor hvordan min mitt mine din ditt dine sin sitt sine meg deg seg oss dem hans hennes vår alle noen mange litt mye mer mest bare også men eller at som hvis fordi " +
  "mamma pappa mor far bror søster mormor morfar farmor farfar bestemor bestefar tante onkel kusine fetter venn venner baby barn familie navn kjære hilsen klem elsker liker leker leke lese skrive tegne spise sove løpe hoppe gå se høre " +
  "danse synge bade svømme spille kjøpe lage hjelpe tenke ønsker meg ønske seg jul julaften nisse gave gaver bursdag år dag dager natt morgen kveld uke skole hjemme ute inne lego dukke spill sykkel bil båt ball brød ost egg melk smør " +
  "vann saft juice kjøtt fisk pølse taco pizza ris pasta suppe eple banan pære druer agurk tomat gulrot løk potet mel sukker salt såpe is godteri sjokolade kjeks yoghurt syltetøy blå rød gul grønn svart hvit rosa lilla brun grå oransje " +
  "null en to tre fire fem seks sju åtte ni ti elleve tolv mandag tirsdag onsdag torsdag fredag lørdag søndag vinter vår sommer høst snø regn sol vind det dette disse gang ganger først etterpå veldig kjempe gøy morsom morsomt best bra " +
  "drage prins prinsesse konge dronning troll heks slott skog hus dør skatt sjørøver romskip superhelt hest hund katt kanin mus fugl ko ku gris sau høne").split(" ");

// «ord bilde, ord bilde» -> [{ord, bilde}]
const leksjonsord = d => d.split(",").map(x => { const t = x.trim(), i = t.indexOf(" "); return { ord: t.slice(0, i), bilde: t.slice(i + 1).trim() }; });
KAPITLER.forEach((k, ki) => {
  k.nr = ki;
  k.leksjoner = k.leksjoner.map((l, i) => {
    const [id, tittel, d, ekstra] = l.split("|"), ut = { id, tittel, nr: i, kap: k };
    if (k.type === "ord" || k.type === "lyd") ut.ord = leksjonsord(d);
    else if (k.type === "bokstav") ut.tegn = d.split(" ");
    else { ut.type = d; ut.arg = ekstra; }
    return ut;
  });
});
// Alle ord med bilde, hvert ord én gang.
const ORDBOK = {};
KAPITLER.forEach(k => k.leksjoner.forEach(l => (l.ord || []).forEach(o => { if (!ORDBOK[o.ord]) ORDBOK[o.ord] = Object.assign({ kap: k.id, lek: l.id }, o); })));
const ORDLISTE = [...new Set(Object.keys(ORDBOK).concat(SMAAORD))];
if (typeof module !== "undefined") module.exports = { KAPITLER, SETNINGER, ORDBOK, ORDLISTE };
