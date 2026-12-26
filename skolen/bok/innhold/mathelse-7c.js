/* Mat og helse 7, kapittel 3: Maten du går på (onsdag). Rammen, tallene og tegnesakene står i mathelse-7.js. */
{
const { S, NATT, SNO, VARM, ROD, GRONN, BLA, ORA, P, C, E, R, G, TX, strek, pil, fig, inn, seri, flate, klipp, byste, hode, FOLK, fjell, tavle, blaatall } = BOKER["mathelse-7"].v;
// En skiløper sett fra siden, på vei mot høyre
const loper = (n, x, y, s = 1) => G(x, y, s, strek("M-34 62H38C42 62 44 60 45 57", "#b8323a", 4) + strek("M-26 58H34C38 58 40 56 41 53", "#7e2027", 3.4) + P("M-7 18L-18 38L-14 58H-4L-6 40L4 24ZM4 20L15 36L20 56H30L25 34L12 16Z", "#2b3f66", 2.2) + P("M-12 -8C-14 6 -12 18 -8 24H12C15 14 14 0 10 -8Z", FOLK[n].gen, 2.2) + P("M-13 -6H-25C-29 4 -28 14 -24 18H-11Z", "#8a5a33", 2.2) + strek("M6 0L24 10L30 4", S, 9) + strek("M6 0L24 10L30 4", FOLK[n].gen, 5) + strek("M30 4L14 58M32 5L40 57", "#5b6677", 2.4) + G(3, -23, .62, hode(n)));
const skitur = () => fig(640, 300, klipp(`<rect width="640" height="300" rx="14"/>`, flate(0, 0, 640, 300, ["#7fb4e3", "#dcecf8"]) + C(548, 52, 24, "#ffe08a", 0) + fjell(640, 186, "#7e95b8", "#a9bcd6") + P("M0 176C160 150 330 196 640 162V300H0Z", SNO, 0) + strek("M0 252C200 226 420 262 640 228M0 262C200 236 420 272 640 238", "#c5d5e6", 3) + P("M40 178L56 130L72 178ZM580 170L596 118L612 170ZM100 186L112 150L124 186Z", "#35614f", 2) + P("M48 154L56 130L64 154ZM588 144L596 118L604 144ZM106 168L112 150L118 168Z", "#fff", 1.6) + loper("ylva", 110, 186, .98) + loper("emre", 226, 192, .98) + loper("kaia", 342, 193, .98) + loper("biret", 456, 188, .98) + loper("sander", 560, 178, .98)), "Fem elever går på ski på rad i sola, med fjell bak", 600);
// Hvem gir hva: matvaregrupper til venstre, stoffer til høyre
const gir = l => fig(640, l.length * 62 + 20, flate(0, 0, 640, l.length * 62 + 20, ["#fdf7ea", "#f4ead2"], 12) + l.map(([m, navn, st], i) => { const y = 12 + i * 62; let x = 236, rad = 0; return (i ? strek(`M14 ${y - 2}H626`, "#e0d2b2", 1.6) : "") + m.map((q, k) => inn(F.mat(q, { b: 120, skygge: false }), 12 + k * 42, y + 3, 56, 47)).join("") + TX(226, y + 24, navn, { s: 17, a: "end" }) + st.map(([t, f]) => { const b = 22 + t.length * 9.6; if (x + b > 630) { x = 236; rad = 1; } const ut = R(x, y + (rad ? 30 : 5), b, 25, f, 12, 1.8) + TX(x + b / 2, y + (rad ? 48 : 23), t, { s: 16, v: 600 }); x += b + 8; return ut; }).join(""); }).join(""), "Oversikt over matvaregrupper og stoffene de er gode kilder til", 640);
const STOFF = { karbo: ["karbohydrat", "#f7dfa4"], protein: ["protein", "#f3b9ab"], fiber: ["fiber", "#cfe0b4"], fett: ["umettet fett", "#ffe9a8"], jern: ["jern", "#e0b8a0"], kalsium: ["kalsium", "#dfe8f5"], c: ["vitamin C", "#ffcf9a"], d: ["vitamin D", "#fff0a0"], jod: ["jod", "#bfe0ea"], omega: ["omega-3", "#b9d4ef"], b12: ["vitamin B12", "#e6c8dc"], folat: ["folat", "#c4e2c0"] };
const grupper = () => gir([[["knekkebrod", "potet"], "korn og\npotet", ["karbo", "fiber", "jern"]], [["brokkoli", "paprika"], "grønnsaker,\nfrukt, bær", ["c", "fiber", "folat"]], [["linser", "kikerter"], "belg-\nvekster", ["protein", "fiber", "jern", "folat"]], [["torsk", "laks"], "fisk", ["protein", "jod", "d", "omega", "b12"]], [["melk", "hvitost"], "melk\nog ost", ["protein", "kalsium", "jod", "b12"]], [["egg", "kyllinglar"], "egg\nog kjøtt", ["protein", "b12", "jern"]], [["rapsolje", "solsikkefro"], "olje, frø,\nnøtter", ["fett"]]].map(([a, b, c]) => [a, b, c.map(k => STOFF[k])]));
// Tallerkenen onsdag kveld, urørt torsdag morgen
const urort = () => fig(640, 260, flate(0, 0, 640, 260, ["#16264a", "#3a5a8c"], 14) + seri(34, i => C((i * 83.1 + 20) % 640, (i * 37.9 + 9) % 150, i % 4 ? 1.4 : 2.2, "#fff", 0)) + strek("M20 96C120 40 200 120 320 66C430 20 520 96 620 44", "#7be0b0", 20, 'opacity=".34"') + strek("M10 76C120 26 210 98 330 46C440 6 530 74 630 26", "#b7f2cf", 7, 'opacity=".5"') + R(0, 196, 640, 64, "#8d6a45", 0, 0) + R(0, 190, 640, 14, "#a9835a", 0, 2) + G(320, 176, 1, E(0, 16, 128, 22, "#fdfdfb", 2.6) + E(0, 14, 112, 17, "none", 4, "#3a6fb4") + inn(F.mat("kyllinglar", { b: 120, skygge: false }), -70, -52, 86, 72) + inn(F.mat("potet", { b: 120, skygge: false }), 4, -34, 58, 48) + inn(F.mat("gulrot", { b: 120, skygge: false }), 44, -26, 54, 44)) + R(520, 212, 104, 36, "#fff", 6, 2) + TX(572, 236, "−14 °C", { s: 20 }), "Tallerkenen med kylling og poteter står urørt. Utenfor er det stjerneklart med nordlys og fjorten kuldegrader", 560);
Object.assign(BOKER["mathelse-7"].v, { STOFF, gir });

BOKER["mathelse-7"].mer = [...(BOKER["mathelse-7"].mer || []), () => [
{ navn: "Maten du går på", f: skitur(),
  laer: ["koble matvaregruppene til stoffene kroppen trenger", "finne erstatninger når noen ikke kan spise en matvare", "forklare hvorfor noe metter lenge og noe bare en liten stund", "bruke tallerkenmodellen og kostrådene til å vurdere en meny"],
  inn: [`Onsdag er det sol. Hele 7A skal på ski over eidet, åtte kilometer med pølsebål i midten for dem som vil ha det, og fylte lefser til alle.

Kaia har skrevet tre ord på tavla før frokost: *yoghurt, krem, smør*. Yoghurten var i sausen. Kremen og smøret var i bondepikene. Alt det andre er spist opp, to netter på rad.

«Hva har de til felles?» spør hun.

«At de er gode?» sier Emre.

«At de er laget av **melk**.»

Torgeir slutter å røre i kaffen. I flokken på førti er det en jente som er allergisk mot melk. Han har laget egen mat til henne hver dag. Det har ikke falt ham inn at det kunne gjelde den førtiførste også.

Kaia skriver «kanskje» med store bokstaver, og setter to streker under. Så bestemmer laget seg for en prøve: Kveldens porsjon skal være helt uten melk. Blir den spist opp, er de nærmere et svar.`],
  del: [
  { navn: "Sju grupper, mange stoffer", ferd: ["mh7-naring"], km: "KM13628", antall: [1, 1, 1, 1, 1], inn: [
    `Kan man droppe melk helt? Ja. Men melk og ost har noe med seg, og det må komme fra et annet sted. For å finne ut hvor, må du vite hva slags mat som gir hva.

Kroppen din er bygd av det du spiser. Noe går til **energi** (karbohydrater og fett), noe til **byggesteiner** (protein), og noe trengs bare i bitte små mengder for at alt skal virke (**vitaminer** og **mineraler**). Matvarer som ligner på hverandre, gir ofte de samme stoffene. Derfor deler vi dem i **matvaregrupper**.`,
    { f: grupper(), t: "Gode kilder i hver gruppe. Ingen gruppe har alt." },
    `Se nedover listen. Protein står i fire grupper. Vitamin C står bare i én. Det er hele grunnen til rådet om å spise **variert**: Når du bytter mellom mange matvarer, tetter de hullene for hverandre. Du trenger ikke regne på det hver dag.

Innenfor gruppene er det også forskjeller. Torsk er full av jod, men har lite vitamin D. Laks har mye av begge vitaminene D og B12, og fett av den typen hjernen har god bruk for. Jern finnes i fullkorn, men mye mindre i fint mel, for det meste av jernet sitter i skallet.`,
    { tab: [["Når noen ikke spiser …", "mister de særlig …", "Det kan de hente fra …"], ["melk og ost", "kalsium, jod", "plantedrikk som er tilsatt kalsium og jod, hvit fisk, grønnkål, brokkoli"], ["fisk", "jod, vitamin D, omega-3", "melk, egg, tran eller tilskudd, rapsolje, valnøtter"], ["kjøtt", "jern, vitamin B12", "linser, bønner, fullkorn, egg, melk"], ["gluten", "fiber fra hvete og rug", "glutenfri havre, bokhvete, potet, bønner"]], t: "Den som må kutte ut en hel gruppe, bør få hjelp av helsesykepleier eller lege." },
    `### To som er bedre sammen

Noen stoffer hjelper hverandre:

- **Vitamin C og jern.** Jernet i linser, bønner og korn er vanskelig for kroppen å ta opp. Får det selskap av vitamin C i samme måltid, går det mye lettere.
- **Vitamin D og kalsium.** Uten vitamin D klarer ikke kroppen å bruke kalsiumet til å bygge bein. På Skarvøra står sola for lavt om vinteren til at huden kan lage vitaminet selv. Da er fet fisk og tran ekstra nyttig.`,
    { eks: "En porsjon dal har omtrent 150 g kokte linser. Kokte linser har 2,4 mg jern og 9 g fiber per 100 g. Hvor mye får du?", los: ["150 g er 1,5 ganger 100 g.", "Jern: 1,5 · 2,4 = **3,6 mg**. Fiber: 1,5 · 9 = **13,5 g**.", "Saften fra en kvart sitron eller litt rå paprika ved siden av gjør at mer av jernet kommer fram dit det skal."], navn: "Eksempel: fra 100 gram til en porsjon" },
    { feil: "Mange tror at protein bare finnes i kjøtt.", rett: "Linser, bønner, fisk, egg, melk og til og med brød har protein. Planter har ofte litt lite av noen av byggesteinene, men bønner og korn mangler litt av *ulike* ting. Spiser du begge deler i løpet av dagen, som linser med ris, er det i orden." },
    { visste: "Tallene om næringsstoffer i denne boka er fra Matvaretabellen, som Mattilsynet har ansvaret for. Den ligger åpent på nettet, og der kan du slå opp rundt to tusen matvarer." },
    { f: F.oppskrift({ tittel: "Dal med spinat og sitron", tid: "35 min", voksen: "ved komfyren", bilde: F.rett("dal", { b: 190, alt: "En skål med gul linsegryte" }), ting: [[3, "dl", "røde linser"], [8, "dl", "vann"], [1, "stk.", "løk"], [2, "fedd", "hvitløk"], [2, "ss", "rapsolje"], [1, "ts", "spisskummen"], [1, "ts", "gurkemeie"], [1, "ts", "salt"], [150, "g", "frossen spinat"], [1, "stk.", "sitron"], "Ved siden av", [3, "dl", "ris"]], utstyr: ["to kjeler", "stekepanne", "sil"], steg: ["Skyll linsene. Kok dem i vannet med gurkemeien i 15–20 minutter, til de faller sammen. Sett på risen i den andre kjelen.", "Hakk løk og hvitløk. Fres løken i oljen i 6 minutter, til den så vidt blir gyllen.", "Ha i hvitløk og spisskummen, og rør i 1 minutt til det dufter.", "Hell innholdet i panna over linsene. Rør inn spinat og salt, og la det koke i 3 minutter.", "Klem i saften av en halv sitron, og smak. Server resten i båter."], tips: "Vil du ha den mildere, rører du inn litt yoghurt, eller kokosmelk hvis noen ikke tåler melk." }) },
    "**Slik vet du at den er ferdig:** Den renner sakte av skjea, omtrent som tynn grøt.\n\n**Dette lærer dalen deg:** Krydder våkner i varmt fett. Hell den duftende oljen over til slutt, slik mange i India og Pakistan gjør. Og du har akkurat satt sammen jern og vitamin C."
  ], oppg: [
    { grad: 1, sp: "Finn minst to matvaregrupper som er gode kilder til hvert stoff.\na) protein\nb) fiber\nc) jod", svar: "a) belgvekster, fisk, melk og ost, egg og kjøtt  b) fullkorn, grønnsaker, belgvekster  c) fisk (særlig hvit fisk), melk og ost" },
    { grad: 2, sp: "Rød paprika har 126 mg vitamin C per 100 g. Appelsin har 54 mg.\na) Hvor mye får du i 50 g paprika?\nb) Hvor mye får du i en appelsin på 150 g?", svar: "a) 0,5 · 126 = 63 mg  b) 1,5 · 54 = 81 mg" },
    { grad: 3, sp: "Hvorfor er sitron på dalen mer enn smak? Forklar med ordene *jern* og *vitamin C*.", svar: "Linsene har jern, men kroppen tar dårlig opp jern fra planter. Vitamin C i sitronen gjør at mer av jernet tas opp når de spises i samme måltid.", linjer: 3 },
    { grad: 4, sp: "Lag tre påleggsforslag til en som er allergisk mot melk. Minst ett skal gi kalsium eller jod.", svar: "For eksempel: makrell i tomat (jod, vitamin D, omega-3), hummus med paprika (protein, vitamin C), egg og kaviar (jod, protein). Et glass plantedrikk som er tilsatt kalsium og jod, dekker mer av det melken pleier å gi. Husk margarin uten melk.", linjer: 4 },
    { grad: 5, sp: "«Hvis jeg finner den sunneste matvaren, trenger jeg bare å spise den.» Bruk tegningen av matvaregruppene til å forklare hvorfor det ikke går.", svar: "Ingen gruppe har alle stoffene. Laks har for eksempel mye protein, vitamin D, jod og omega-3, men ikke fiber eller karbohydrat, og nesten ikke vitamin C. Paprika har mye vitamin C, men svært lite protein. Derfor må vi spise variert.", linjer: 4 }
  ] },
  { navn: "Åtte kilometer på ski", ferd: ["mh7-kroppen"], km: "KM13628", antall: [1, 1, 1, 1, 1], inn: [
    `Etter fem kilometer blir Ylva sittende på en stein. Hun har ikke vondt noe sted. Hun er bare tom.

«Hva spiste du til frokost?» spør Øyvind.

«Et glass saft. Jeg var ikke sulten.» Hun nøler. «Jeg sov dårlig. Klokka litt over halv fem ble jeg vekket av et gult lys som gikk rundt og rundt i taket. Og så skrapte det, som om noen dro et skap bortover et gulv.»

«Du drømte», sier Sander.

«Jeg satt oppe i senga.»

Øyvind gir henne en turbar. Et kvarter senere går hun først i sporet.

### Fra munn til muskel

Karbohydratene i maten blir til **glukose**, som er sukkeret kroppen bruker som drivstoff. Glukosen går fra tynntarmen til blodet, og blodet frakter den til musklene og hjernen. Mengden som er i blodet akkurat nå, kalles **blodsukker**. Hjernen alene bruker omtrent en femdel av energien din, også når du sitter stille.

Saft og loff blir fort til glukose. Blodsukkeret går opp, og så går det ned igjen. Et måltid med **fiber**, **protein** og litt **fett** tas opp saktere. Da varer det lenger. Det er derfor havregrøt holder deg gående til lunsj, mens et glass saft er borte før andre time.`,
    { sim: "blodsukkermat", o: { mat: "grovt", fiber: "ja" }, tid: 60, t: "Blodsukkeret etter et måltid med grovt brød, grønt og bønner. Den stiplete streken er fint brød alene. En forenklet modell." },
    { tab: [["Kroppen din trenger …", "til …", "Det finner du i …"], ["karbohydrater", "energi til muskler og hjerne", "brød, gryn, ris, pasta, potet, frukt"], ["protein", "å bygge og reparere muskler, hud og hår", "fisk, egg, bønner, melk, kjøtt"], ["fett", "energi, hjernen og å ta opp noen vitaminer", "fet fisk, nøtter, frø, oljer"], ["jern", "å frakte oksygen i blodet", "fullkorn, linser, kjøtt, leverpostei"], ["kalsium", "bein og tenner", "melk, ost, tilsatt plantedrikk"], ["fiber", "tarmen og bakteriene der", "fullkorn, bønner, grønnsaker, frukt"], ["vann", "nesten alt", "springen"]], t: "Ingen av dem jobber alene." },
    `### Bakteriene som spiser rester

Fiber blir ikke tatt opp i tynntarmen. Den går videre til tykktarmen, og der venter **tarmfloraen**: mange tusen milliarder bakterier. For dem er fiber middag. Når de har nok å gjøre, trives de, og magen din også. Spiser du plutselig mye mer fiber enn du pleier, må du drikke mer vann og gi dem noen dager til å venne seg til det. Ellers blir det mye luft.

### Vann, også når det er kaldt

På ski svetter du under jakka, og du puster ut vann i hvert åndedrag. Det er den hvite skyen foran munnen. Likevel kjenner mange mindre tørste i kulde. Ta noen slurker hver gang dere stopper. Vann holder. Har du spist en vanlig frokost, trenger du ikke noen egen sportsdrikk på en tur som denne.`,
    { feil: "Mange tror at en energidrikk gir energi på en annen måte enn mat.", rett: "Energien er vanlig sukker, ofte 55–60 gram i en halvliter. Det som er annerledes, er koffeinen. Den gjør deg ikke uthvilt, men den kan gi hjertebank, uro og dårlig søvn. Fra 2026 er det forbudt å selge energidrikk til barn under 16 år i Norge." },
    `### Når skal du spise?

*Når* du spiser, betyr også noe. En stor middag rett før en løpetur ligger som en stein i magen, for da må blodet hjelpe både tarmen og beina. Spiser du ingenting på fem timer, har du lite å gå på. Øyvind har gått på ski med sjuendeklasser i tolv år, og dette er planen hans:`,
    { tab: [["Når", "Hva", "For eksempel"], ["2–3 timer før", "et ordentlig måltid", "havregrøt med bær, eller grovt brød med egg"], ["rett før", "noe lite, hvis du er sulten", "en banan"], ["hver time ute", "litt mat, og vann *før* du blir tørst", "en halv turbar og noen slurker"], ["midtveis", "lunsj med alt", "fylt lefse med bønner og kål"], ["etterpå", "karbohydrater og protein", "middag, eller brød og melk"]].map(r => r.map(x => x.replace(/\*/g, ""))), t: "Kroppen sier ofte fra selv. Er du sulten, så spis." },
    { snakk: "Når på skoledagen har du mest energi, og når er det tyngst? Hva kan det komme av, bortsett fra maten? Tenk på søvn, lys, lyd og frisk luft." },
    { f: F.oppskrift({ tittel: "Turbarer uten nøtter", porsjoner: 12, enhet: "barer", tid: "15 min + 25 min i ovnen", ovn: "175 °C", voksen: "ved ovnen", ting: [[2, "stk.", "modne bananer"], [1, "stk.", "egg"], [2, "ss", "rapsolje"], [4, "dl", "havregryn"], [1, "dl", "solsikkefrø"], [1, "dl", "rosiner"], [1, "ts", "kanel"], [0.25, "ts", "salt"]], utstyr: ["bolle", "gaffel", "form på ca. 20 x 20 cm", "bakepapir"], steg: ["Sett ovnen på 175 grader. Kle formen med bakepapir.", "Mos bananene med gaffelen. Rør inn egg og olje.", "Bland inn alt det tørre, og la røra hvile i 10 minutter, så gryna suger til seg væske.", "Trykk røra ut i formen med våte hender, omtrent halvannen centimeter tykt.", "Stek i 25 minutter. Avkjøl **helt** før du skjærer 12 barer."].map(x => x.replace(/\*/g, "")), tips: "Holder i fire dager i kjøleskapet og i to måneder i fryseren." }) },
    "**Slik vet du at de er ferdige:** Kantene er gylne, og midten gir ikke etter når du trykker lett.\n\n**Dette lærer turbarene deg:** Bananen gjør tre jobber. Den søter, limer og gir karbohydrater. Smuldrer de? Da skar du dem før de var kalde. Bruk glutenfrie gryn, så kan Kaia også få."
  ], oppg: [
    { grad: 1, sp: "Hva er stoffet mest kjent for å gjøre?\na) jern\nb) kalsium\nc) protein\nd) fiber", svar: "a) Hjelpe blodet å frakte oksygen  b) Bygge bein og tenner  c) Bygge og reparere kroppen  d) Holde tarmen og bakteriene der i gang" },
    { grad: 2, sp: "En porsjon havregrøt er laget av 0,75 dl havregryn. 1 dl veier 40 g, og havregryn har 12 g fiber per 100 g. Hvor mye fiber er det i porsjonen?", svar: "0,75 · 40 = 30 g gryn. 30 % av 12 g = 3,6 g fiber." },
    { grad: 3, sp: "Forklar Ylva hvorfor hun ble tom etter fem kilometer. Foreslå en frokost som hadde holdt hele turen, og si hva hver ting i den gjør.", svar: "Et glass saft gir glukose som er brukt opp fort, og hun hadde ikke annet å gå på. For eksempel havregrøt med rosiner og et glass melk, eller grovt brød med egg og gulrot: karbohydrater til energi, fiber og protein som gjør at det varer, og vann eller melk mot tørsten.", linjer: 4 },
    { grad: 4, sp: "Lag en pakkeliste med mat og drikke for åtte kilometer på ski for deg. Skriv en grunn bak hver ting. Ta hensyn til at det er sju kuldegrader.", svar: "For eksempel: fylt lefse med bønner og kål (karbohydrat, protein, fiber), turbar (rask og litt langsom energi), klementin (vitamin C, men den kan fryse, så ha den innerst i sekken), vann i termos så det ikke fryser. Mat som kan spises med votter på, er lurt.", linjer: 6 },
    { grad: 5, sp: "En reklame sier: «Vår bar gir varig energi i ti timer!» Hvilke tall på pakken ville du sett etter for å vurdere påstanden? Hva gjør påstanden vanskelig å tro på?", svar: "Se på energi, sukkerarter, fiber og protein per 100 g, og på hvor mye en bar veier. Mye fiber og protein og lite sukker gjør at den varer lenger. Men en liten bar har ikke nok energi til ti timer, og hvor lenge den varer, kommer an på hva du gjør, og på hva du ellers har spist. «Varig energi» er ikke noe som kan måles på en enkel måte.", linjer: 4 }
  ] },
  { navn: "Passer uka sammen?", ferd: ["mh7-kosthold"], km: "KM13629", antall: [1, 1, 1, 1, 1], inn: [
    `Biret har klistret hele ukas meny på kjøleskapet. Hun står og ser på den med hodet på skakke.

«Vi har regnet ut om det er *nok*», sier hun. «Men er det *bra*?»

Det spørsmålet har forskere brukt mange tiår på. Svaret deres er blitt til **kostrådene** fra Helsedirektoratet. De er råd, ikke lover, og de handler om hva du spiser i løpet av uker og måneder, ikke om ett måltid.`,
    { tab: [["Kostrådene, kort sagt", "På Skarvøra denne uka"], ["1 Variert mat, mest fra planter, og spis med glede", "suppe, dal, bønnelefser, kål, rot"], ["2 Frukt, bær eller grønnsaker til alle måltider", "gulrot og eple framme hele dagen"], ["3 Grovt brød og fullkorn flere ganger om dagen", "rundstykker, knekkebrød, havregryn"], ["4 Oftere fisk, bønner og linser enn rødt kjøtt, og lite bearbeidet kjøtt", "torsk, linser, bønner, kylling"], ["5 Melk og meieriprodukter hver dag, helst med mindre fett", "melk, yoghurt, plantedrikk"], ["6 Begrens godteri, snacks og søte bakevarer", "bondepiker på tirsdag"], ["7 Drikk vann", "to mugger på hvert bord"]], t: "Rådene gjelder fra du er to år, men mengdene i gram er skrevet for voksne." },
    `### To modeller, to oppgaver

En **kostmodell** er et bilde som gjør rådene lettere å bruke. **Tallerkenmodellen** viser *ett måltid*: halve tallerkenen er grønnsaker, frukt eller bær, en firedel er korn eller poteter, og en firedel er fisk, bønner, egg eller kjøtt. **Matsirkelen** viser *alt du spiser* på en dag eller en uke. Jo større del av sirkelen en gruppe har, jo mer av den bør du spise.`,
    { rad: [{ f: F.bilde("tallerken"), t: "Tallerkenmodellen: ett måltid." }, { f: F.bilde("matsirkel"), t: "Matsirkelen: hele uka." }] },
    `Mange retter ser ikke ut som en delt tallerken. Da deler du dem opp i hodet. Mandagssuppa har gulrot og tomat (grønt), linser (protein) og et rundstykke ved siden av (korn). Den går rett inn i modellen. Pasta med ketchup mangler både det grønne og proteinet. Et par never frosne erter og en boks makrell i tomat retter på begge deler.`,
    { eks: "Kveldens tallerken har 1 kyllinglår, 200 g poteter, 75 g gulrot og 60 g kålrot. Følger den modellen?", los: ["Protein: ja, kyllinglåret. Korn og potet: ja, potetene.", "Grønt: 75 + 60 = 135 g. Potetene regnes ikke med til det grønne.", "Halve tallerkenen skulle vært grønn, så det mangler litt.", "Laget setter en stor bolle kålsalat på bordet. 80 g av den gir 135 + 80 = **215 g** grønt, og da er det mer grønt enn potet."], navn: "Eksempel: hva mangler på onsdag?" },
    { feil: "Mange tror at mat er enten sunn eller usunn.", rett: "Det kommer an på hvor mye, hvor ofte og sammen med hva. En vaffel på lørdag forandrer ingenting. Vafler hver dag i stedet for brød gjør det. Se på uka, ikke på vaffelen." },
    `### Er rådene like for alle?

Nei. Den som er allergisk mot melk, kan ikke følge råd 5 slik det står, og må finne kalsium og jod andre steder. En vegetarianer henter protein fra bønner og egg. Folk i andre land har andre modeller, med andre bilder. Går du dem etter i sømmene, er de likevel ganske enige: mye fra planter, mye fullkorn, vann i glasset, og ikke så mye sukker og salt.

Noen av rådene er også bra for naturen. Linser og bønner gir lite klimagass, og det kommer vi tilbake til i kapittel 5.

På kjøleskapet har noen hengt opp en lapp ved siden av menyen. Den er fra en av de tre som var innom i går. Det er oppskriften på fiskekakene hun lager når det er småfisk igjen etter dagens fangst. Laget rekker dem ikke denne uka, men kanskje du gjør det?`,
    { f: F.oppskrift({ tittel: "Fiskekaker fra fiskemottaket", tid: "35 min", voksen: "ved komfyren og med foodprosessoren", bilde: F.rett("fiskekaker", { b: 190, alt: "Fiskekaker på en tallerken" }), ting: [[500, "g", "sei eller hyse uten skinn og bein"], [1, "ts", "salt"], [1, "stk.", "egg"], [2, "ss", "potetmel"], [1.5, "dl", "kald melk eller havredrikk"], [0.5, "stk.", "løk, finhakket"], [2, "ss", "hakket gressløk"], [2, "ss", "rapsolje til steking"]], utstyr: ["foodprosessor", "stekepanne", "spiseskje"], steg: ["Fisken skal være helt kald. Skjær den i biter, og kjør den med saltet i ett minutt, til den blir seig.", "Ha i egg og potetmel. Hell i melken litt etter litt mens maskinen går.", "Rør inn løk og gressløk med en skje.", "Varm oljen på middels varme. Form 12 kaker med en våt skje, og legg dem i panna.", "Stek i 3–4 minutter på hver side."], tips: "Server med poteter og kålsalat. Frosne kaker holder seg i tre måneder." }) },
    "**Slik vet du at de er ferdige:** De er gylne, faste når du trykker på dem, og hvite helt inn. Fiskefarse er malt, så her skal termometeret vise 75 grader i midten.\n\n**Dette lærer fiskekakene deg:** Saltet skal i *først*. Det løser opp noe av proteinet i fisken, så farsen blir seig og holder på vannet. Har du det i til slutt, faller kakene fra hverandre.",
    `### Torsdag klokka 06.40

Alle fem er oppe. Kaia åpner døra til bislaget.

Tallerkenen står i kjøleskapet, akkurat der hun satte den. Kyllingen, potetene, kålsalaten uten en dråpe melk: Alt er der. Ingen har rørt den.

Ute er det helt stille. Himmelen har vært klar hele natta, det er fjorten kuldegrader, og sporene etter gårsdagens ski ligger fortsatt over gårdsplassen.

«Så det *var* ikke melken», sier Emre.

«Eller», sier Ylva langsomt, «så kom det ingen.»`,
    { f: urort(), t: "Tredje natt: urørt." }
  ], oppg: [
    { grad: 1, sp: "Hvilken modell bruker du?\na) Du skal sette sammen kveldens middag.\nb) Du vil se om uka har nok fullkorn.\nc) Du lurer på om du har spist for lite grønt i dag.", svar: "a) Tallerkenmodellen  b) Matsirkelen (eller kostrådene)  c) Matsirkelen" },
    { grad: 2, sp: "Del disse rettene opp i grønt, korn eller potet og protein. Hva mangler?\na) pannekaker med syltetøy\nb) dal med ris\nc) laks med poteter og brokkoli", svar: "a) Korn (mel) og litt protein (egg, melk). Det grønne mangler, for eksempel en suppe før eller bær og gulrot ved siden av.  b) Korn (ris), protein (linser) og litt grønt (spinat). Mer grønt er bra.  c) Alt er med." },
    { grad: 3, sp: "Fra du er ti år, er rådet minst fem porsjoner frukt, bær og grønnsaker om dagen. Én porsjon er omtrent 100 g.\na) Hvor mange kilo trenger 40 personer på én dag?\nb) Middagen dekker 150 g hver. Hvor mye må de andre måltidene gi til sammen?", svar: "a) 40 · 500 g = 20 000 g = 20 kg  b) 500 − 150 = 350 g hver, altså 14 kg til alle" },
    { grad: 4, sp: "Skriv ned hva du kunne tenke deg å servere til middag fire dager på rad. Sjekk planen mot kostrådene 1 til 4, og forandre én ting.", svar: "Se etter fisk minst én av dagene, bønner eller linser minst én dag, noe grønt hver dag og fullkorn der det passer. En liten endring kan være fullkornsris i stedet for hvit ris, eller en gulrot til tacoen.", linjer: 6 },
    { grad: 5, sp: "«Kostrådene passer ikke for meg, for jeg er allergisk mot melk.» Hva er riktig i dette, og hva er ikke riktig? Skriv et vennlig svar.", svar: "Det er riktig at råd 5 ikke kan følges slik det står. Men de andre rådene passer like godt: variert, mye grønt, fullkorn, fisk, bønner og vann. Kalsium og jod kan komme fra plantedrikk som er tilsatt begge deler, fra fisk og fra grønne grønnsaker. En helsesykepleier eller lege kan hjelpe med å se om noe mangler.", linjer: 4 }
  ] }
  ],
  sam: ["Ingen matvaregruppe har alle stoffene. Derfor lønner det seg å variere.", "Vitamin C hjelper jernet, og vitamin D hjelper kalsiumet.", "Fiber og protein gjør at energien varer lenger. Bakteriene i tarmen lever av fiber.", "Tallerkenmodellen viser ett måltid. Matsirkelen og kostrådene viser hele uka.", "Den som ikke tåler en matvare, må hente stoffene et annet sted."],
  samf: tavle(3)
}
]];
}
