/* Mat og helse 5, kapittel 2: Fra fire til tolv. Dag 7 til 10. Tegnesakene og rammen står i mathelse-5.js. */
{
const { S, P, C, E, R, G, tx, lapp, scene, pil, kol, halv, hode, lokk, lokkrad, storboks, boks, FOLK } = BOKER["mathelse-5"].v;
// Tre rader med fire tallerkener: en strek er mat til fire
const streker = () => scene(620, 236, `<rect width="620" height="236" fill="#eef5f7"/>` + [0, 1, 2].map(i => { const y = 42 + i * 74; return P(`M46 ${y - 24}v48`, "none", 9) + pil(76, y, 128, y, "#7d8aa5", 4) + [0, 1, 2, 3].map(j => G(196 + j * 104, y, 1, E(0, 4, 42, 22, "#fff") + E(0, 4, 28, 13, "#f2f6fb", 1.4) + P("M-16 6C-18 -10 18 -10 16 6Z", ["#ee8a30", "#6bb04f", "#e8b84a"][i], 1.8))).join(""); }).join(""), "Tre streker. Hver strek peker på fire tallerkener, tolv i alt.", 540);
// En øse som heller i litt om gangen, og mel som drikker
const regneark = () => { const k = [["", "A", "B", "C"], ["1", "vare", "4 personer", "12 personer"], ["2", "hvetemel (dl)", "3", "=B2*3"], ["3", "melk (dl)", "6", "=B3*3"], ["4", "egg", "3", "=B4*3"], ["5", "salt (ts)", "0,5", "=B5*3"]], x = [0, 36, 206, 356], b = [36, 170, 150, 150], h = 38; return F.svg(508, 230, k.map((r, i) => r.map((t, j) => R(x[j] + 1, i * h + 1, b[j], h, i && j ? (j === 3 && i > 1 ? "#e4f4e6" : "#fff") : "#dfe5ee", 0, 1.4, "#7d8aa5") + tx(x[j] + (j === 1 && i ? 12 : b[j] / 2), i * h + 25.5, t, { s: 16, v: i === 1 || !i || !j ? 700 : 500, a: j === 1 && i ? "start" : "middle" })).join("")).join(""), { alt: "Et regneark. Kolonne A har varene, B har mengden til fire personer, og C har formler som =B2*3.", maks: 460 }); };
// Målebeger sett rett fra siden og ovenfra
const oye = () => scene(600, 230, `<rect width="600" height="230" fill="#f3f0e6"/>` + `<rect y="196" width="600" height="34" fill="#c08f58"/>` + [0, 300].map((x, i) => G(x, 0, 1, P("M176 60V190H266V60", "#fff", 3) + `<path d="M178 122H264V188H178Z" fill="#8fcbe9"/>` + [1, 2, 3, 4].map(q => P(`M178 ${190 - q * 34}h22`, "none", 2) + (q < 4 ? tx(210, 196 - q * 34, q, { s: 15 }) : "")).join("") + (i ? G(52, 46, 1, C(0, 0, 13, "#fff") + C(4, 4, 5, S, 0)) + P("M66 53L246 122", "none", 2.6, `stroke-dasharray="7 6"`, "#d8432a") : G(52, 122, 1, C(0, 0, 13, "#fff") + C(5, 0, 5, S, 0)) + P("M70 122H176", "none", 2.6, `stroke-dasharray="7 6"`, "#2f8a3e")) + tx(150, 218, i ? "ovenfra: ser ut som mer" : "i øyehøyde: riktig", { s: 15.5, f: "#fff" }))).join("") + P("M300 10V190", "none", 1.6, `stroke-dasharray="6 6"`), "Et øye ser på målebegeret i samme høyde som vannet og leser riktig. Et øye høyere oppe ser på skrå og leser feil.", 560);

BOKER["mathelse-5"].mer = [...(BOKER["mathelse-5"].mer || []), () => [
{ navn: "Fra fire til tolv", f: streker(),
  laer: ["forstå ordene kokker bruker i oppskrifter", "måle med dl, ss, ts og gram, og gjøre om mellom dem", "oppdage når noe er galt i en oppskrift", "regne om en oppskrift til flere eller færre, med hodet og med regneark", "lese det andre merket på lokkene"],
  inn: [
    "Lomvi har kommet seg rundt Stad og seiler nordover i pent vær. Nå skal elevene lage mat uten at Eilif står over skulderen på dem. Han har ei tykk kokebok. Den ligger på en hylle med kant, og alle oppskriftene i den er til **fire** personer.",
    "Om bord er de tolv. Og boka er full av ord som ingen har forklart."
  ],
  del: [
  { navn: "Kokkespråket", ferd: ["mh5-fagord"], km: "KM13626", antall: [2, 1, 1, 2, 1], inn: [
    { les: "Lapp på komfyren, dag 7", av: "Eilif", tekst: "Jeg har styrt i natt og går og legger meg. Lag dette til lunsj:\n\nFres løken. Ha i kålen, og spe med kraft. La det småkoke, jevn med litt mel rørt ut i kaldt vann, og smak til.\n\nVekk meg ikke." },
    "Kerem leser lappen to ganger. «Fres? Som en katt?»",
    "«Eller som en motorsykkel», sier Alva.",
    "De ler så de må sette seg. Men løken ligger der, og klokka går. Oppskrifter er skrevet på et eget språk, der ett ord kan bety en hel setning. Det er ikke for å være vanskelig. Det er fordi kokken har det travelt og bare én hånd ledig.",
    "### Ord om varme",
    "Å **frese** er å steke noe mykt i litt fett på middels varme, uten at det blir brunt. Løken skal bli blank og søt. Noen sier *surre*. Å **brune** er det motsatte: sterk varme, tørr overflate og mørk farge. Samme panne, men to helt ulike smaker.",
    "Å **koke opp** er å varme til det koker. **La det småkoke** betyr at du skrur ned igjen med en gang.",
    { rad: [{ f: F.bildesteg("suppesteg", 2, { nr: false, alt: "Løk freses i en gryte" }), t: "**Frese:** mykt og blankt" }, { f: F.bildesteg("sausesteg", 3, { nr: false, alt: "Melk helles i en gryte, litt om gangen" }), t: "**Spe:** litt om gangen" }, { f: F.bildesteg("kakesteg", 1, { nr: false, alt: "Egg og sukker piskes" }), t: "**Piske:** slå inn luft" }, { f: F.bildesteg("kakesteg", 3, { nr: false, alt: "Mel vendes forsiktig inn i eggedosis" }), t: "**Vende inn:** behold lufta" }] },
    "### Ord om væske",
    "Å **spe** er å helle i væske, *litt om gangen*, mens du rører. Heller du i alt på én gang, svømmer melet rundt i klumper. Å **svelle** er noe annet. Da gjør du ingenting. Melet eller grynene drikker opp væske mens de står i ro, og røra blir tykkere av seg selv.",
    "Å **jevne** er å gjøre en saus eller suppe tykkere. Mel er fullt av **stivelse**. I varm væske sveller de små stivelseskornene, og de tar så stor plass at sausen blir tykk. Men de må slippes fra hverandre først. Derfor rører du melet ut i *kaldt* vann før det går i den varme gryta.",
    { f: F.bilde("jevning", { navn: true }), t: "Rett i varmt vann blir melet til klumper: Utsiden sveller og stenger tørt mel inne." },
    "### Ord om luft",
    "Å **piske** eller **vispe** fort er å slå luft inn i noe. Å **vende inn** er å blande rolig med slikkepott, fra bunnen og opp, så lufta blir værende. Rører du hardt i en luftig eggedosis, sprekker boblene, og kaka blir flat som en lefse.",
    { feil: "Alva rørte melet rett i den varme suppa, fordi det sto «jevn med mel».", rett: "Rør melet ut i litt kaldt vann først, til det er helt glatt. Hell det så i den varme suppa i en tynn stråle mens du rører, og la det småkoke i 5 minutter, så melsmaken forsvinner." },
    "### De små ordene",
    "Komma kan bety mye i en oppskrift. Les disse to linjene sakte:",
    { tab: [["Det står", "Du gjør"], ["1 dl **hakkede** nøtter", "Hakk først, og mål etterpå. Det blir mest nøtter."], ["1 dl nøtter, **hakket**", "Mål først, og hakk etterpå. Det blir færre."], ["smør, **romtemperert**", "Ta smøret ut av kjøleskapet en time før."], ["**en klype** salt", "Det du får mellom to fingre og tommelen."], ["salt **etter smak**", "Du bestemmer. Begynn med litt, for du kan aldri ta det ut igjen."]], t: "Ordene som er lette å hoppe over." },
    { tenk: "I en oppskrift står det: «Vend inn 2 dl pisket krem.» I en annen: «2 dl kremfløte, pisket.» Hvilken av dem gir mest krem i kaka?", svar: "Den andre. Der måler du 2 dl fløte først, og når den piskes, blir den omtrent dobbelt så stor. I den første er det bare 2 dl ferdig krem." },
    "### Les til bunns",
    "Senait har lært det på den harde måten: *Les hele oppskriften før du begynner.* I pannekakeoppskriften står det «la røra svelle i 30 minutter» i steg 3. Oppdager du det når tolv sultne sitter i messa, er det for sent.",
    { eks: "Lunsjen skal på bordet klokka 12.30. Pannekakerøra tar 10 minutter å lage og må svelle i 30. Stekingen av 24 pannekaker tar 50 minutter med to panner. Når må vakta begynne?", los: ["Finn alt som tar tid: $10 + 30 + 50 = 90$ minutter.", "90 minutter er 1 time og 30 minutter.", "Regn bakover fra 12.30: Da er klokka 11.00.", "Legg til ti minutter ekstra, for det er alltid noe. De begynner 10.50. Mens røra sveller, dekker de bord."], navn: "Regn bakover" },
    { f: F.oppskrift({ tittel: "Pannekaker", porsjoner: 4, tid: "75 min", voksen: "ved stekepanna", bilde: F.rett("pannekaker"), ting: [[3, "dl", "hvetemel"], [0.5, "ts", "salt"], [6, "dl", "melk eller havremelk"], [3, "", "egg"], [2, "ss", "olje eller smør til steking"], "På toppen", ["", "", "blåbær, eplebiter eller syltetøy"]], steg: ["**Visp** mel, salt og halvparten av melka til en glatt røre. **Spe** med resten.", "**Visp** inn eggene, ett om gangen.", "La røra **svelle** i 30 minutter. Den skal bli som tykk fløte.", "Varm panna på middels sterk varme, og ha i litt fett. Hell i en **øse** røre, og vipp panna så den dekker bunnen.", "**Snu** når kanten slipper og toppen er tørr, etter 1 til 2 minutter.", "Stek et halvt minutt til. Server varme."], tips: "Den første pannekaka blir ofte rar, for panna er ikke varm nok. Den spiser kokken." }) },
    { rad: [{ f: F.bildesteg("pannekakesteg", 3, { nr: false, alt: "Røra står i en bolle i 30 minutter" }), t: "La røra svelle." }, { f: F.bildesteg("pannekakesteg", 4, { nr: false, alt: "En øse røre helles i panna" }), t: "Én øse, og vipp panna." }, { f: F.bildesteg("pannekakesteg", 5, { nr: false, alt: "Pannekaka snus" }), t: "Snu når toppen er tørr." }] },
    "**Dette lærer pannekakene deg:** Fem fagord på én tallerken. Halvparten av væska først gir en tykk røre der klumpene ikke har noe sted å gjemme seg. Ble de seige og rev i stykker? Da fikk ikke røra svelle lenge nok, eller panna var for kald."
  ], oppg: [
    { grad: 1, sp: "Skriv fagordet.\na) steke løk myk og blank uten farge\nb) slå luft inn i fløte\nc) helle i litt væske om gangen\nd) gjøre en saus tykkere", svar: "a) frese (eller surre)  b) piske  c) spe  d) jevne" },
    { grad: 2, sp: "Er dette *spe* eller *svelle*?\na) Havregrynene blir myke mens de ligger i melk over natta.\nb) Du heller melk i sausen tre ganger.\nc) Røra er blitt tykkere etter en halv time.", svar: "a) svelle  b) spe  c) svelle" },
    { grad: 3, sp: "Skriv lappen fra Eilif på vanlig norsk, så en som aldri har laget mat, forstår hvert ord.", svar: "For eksempel: Stek løken myk i litt olje på middels varme, til den er blank. Ha i kålen. Hell i kraft, litt om gangen. La det koke rolig med små bobler. Rør litt mel ut i kaldt vann, hell det i mens du rører, og kok til suppa er tykkere. Smak, og ha i salt eller pepper hvis det trengs.", linjer: 6 },
    { grad: 4, sp: "En kake med eggedosis ble flat og seig. I oppskriften sto det: «Pisk egg og sukker til det er lyst og luftig. Vend inn melet.» Kokken brukte håndmikser på full fart til melet var borte. Hva gikk galt, og hvorfor?", svar: "Melet skulle vendes inn rolig. Mikseren slo i stykker luftboblene som var pisket inn, og det var de som skulle løfte kaka.", linjer: 3 },
    { grad: 5, sp: "Lag en oppskrift i fem steg på noe enkelt du kan, for eksempel eggerøre eller et smørbrød. Bruk minst tre fagord riktig. Bytt med en annen, som skal strekke under fagordene og forklare dem.", svar: "Sjekk at hvert steg har bare én ting å gjøre, at ingrediensene står i den rekkefølgen de brukes, og at fagordene betyr det du mener.", linjer: 7, bred: true }
  ] },
  { navn: "Vekta som ikke ville stå stille", ferd: ["mh5-maal"], km: "KM13626", antall: [1, 2, 2, 1, 2], inn: [
    "Dag 8 er det bakedag. Sunná setter en bolle på kjøkkenvekta og begynner å helle i mel. Vekta viser 340. Så 390. Så 310. Hun har ikke rørt melet.",
    "«Den er ødelagt», sier Leander.",
    "Det er den ikke. Når skuta løfter seg på en bølge, dyttes bollen hardere ned mot vekta, akkurat som du kjenner deg tung når en heis begynner å gå oppover. Når skuta synker, blir bollen lettere. Vekta måler riktig hele tiden, men tallet hopper.",
    "Derfor gjør de som sjøfolk alltid har gjort: De måler hvor stor *plass* melet tar, i stedet for hvor tungt det er. Til havs bruker de desilitermål. I havn henter de fram vekta.",
    "### To slags mål",
    "**Volum** er hvor stor plass noe tar. Det måler vi i liter, desiliter, spiseskjeer, teskjeer og kryddermål. **Vekt** er hvor tungt noe er. Det måler vi i gram og kilo. Oppskrifter blander dem fritt, så du må kunne begge.",
    { f: F.skjemaal(["1 ss", "1 ts", "1 krm"], { alt: "Tre måleskjeer: 1 spiseskje, 1 teskje og 1 kryddermål" }), t: "1 ss er 15 ml, 1 ts er 5 ml, og 1 krm er 1 ml." },
    { tab: [["Dette", "er det samme som"], ["1 liter (l)", "10 dl = 1 000 ml"], ["1 desiliter (dl)", "100 ml"], ["1 spiseskje (ss)", "3 ts = 15 ml"], ["1 teskje (ts)", "5 ml"], ["1 kryddermål (krm)", "1 ml"], ["1 kilo (kg)", "1 000 g"]], t: "Går du til en mindre enhet, blir tallet større." },
    "### Samme mål, ulik vekt",
    "Fyll et desilitermål med mel og et likt med sukker. Målene er like fulle. Likevel veier sukkeret mye mer. Mellom melkornene er det nemlig **luft**, og luft veier nesten ingenting. Sukkerkornene ligger tettere.",
    { rad: [{ f: F.kjokkenvekt({ g: 60, ting: "mel", alt: "Kjøkkenvekt med mel, 60 gram" }), t: "1 dl hvetemel" }, { f: F.kjokkenvekt({ g: 90, ting: "sukker", alt: "Kjøkkenvekt med sukker, 90 gram" }), t: "1 dl sukker" }, { f: F.kjokkenvekt({ g: 40, ting: "havregryn", alt: "Kjøkkenvekt med havregryn, 40 gram" }), t: "1 dl havregryn" }] },
    { tab: [["1 dl …", "veier omtrent"], ["havregryn, revet ost", "40 g"], ["hvetemel, rosiner", "60 g"], ["ris, tørre linser", "80 g"], ["sukker, olje, smør", "90 g"], ["vann, melk", "100 g"]], t: "Tabellen kan du bruke i alle oppskrifter. Tallene er avrundet." },
    { eks: "Oppskriften sier 360 g hvetemel. Det gynger, og vekta kan ikke brukes. Hvor mange desiliter skal du måle opp?", los: ["1 dl hvetemel veier 60 g.", "Hvor mange ganger går 60 opp i 360? $360 : 60 = 6$.", "Du trenger 6 dl."] },
    { eks: "Du skal ha 2,5 dl melk, men målebegeret viser bare milliliter.", los: ["1 dl er 100 ml.", "$2{,}5 \\cdot 100 = 250$, så du trenger 250 ml.", "Sjekk: ml er en mindre enhet enn dl, så tallet skal bli større. Det stemmer."] },
    "### Slik måler du riktig",
    "Sett målebegeret på en flat benk, og bøy deg ned til streken er i **øyehøyde**. Ser du ovenfra, leser du feil. Tørre ting i skje skal være **strøkne**: Dra ryggen av en kniv over toppen, så det som ligger over kanten, faller av.",
    { f: oye(), t: "Samme beger, samme vann. Det er bare øyet som har flyttet seg." },
    "Når vekta kan brukes, sparer den deg for oppvask. Sett bollen på, og nullstill med **tara**-knappen. Hell i melet. Nullstill igjen, og hell i sukkeret. Alt i samme bolle.",
    { visste: "Fiskebåter har egne sjøvekter. De måler bevegelsen i båten og regner den bort, så fisken veier like mye i storm som i stille vann. Slike vekter koster mye mer enn en vanlig kjøkkenvekt." },
    "### Tenk: Er dette rimelig?",
    "Leander leser høyt for Sunná: «Tre desiliter bakepulver.» Hun ser på ham. Tre desiliter er et helt drikkeglass. Det sto **ts**, ikke **dl**. Den som ser mengden for seg før hun heller, oppdager nesten alle feil.",
    { regel: "Før du heller, spør: Hvor mye er dette, og er det rimelig? Salt måles i ts. Krydder i krm eller ts. Bakepulver i ts. Mel, melk og gryn i dl. Står det noe annet, leser du en gang til.", navn: "Rimelighetssjekken" },
    { f: F.oppskrift({ tittel: "Kefirscones", porsjoner: 12, enhet: "stykker", tid: "30 min", ovn: "230 °C", voksen: "ved ovnen", bilde: F.rett("brod"), ting: [[360, "g", "hvetemel (6 dl)"], [40, "g", "havregryn (1 dl)"], [3, "ts", "bakepulver, strøkne"], [2, "ts", "sukker"], [0.75, "ts", "salt"], [4, "dl", "kefir (eller havredrikk med 1 ss sitronsaft)"]], utstyr: ["vekt eller dl-mål", "målebeger", "bolle", "sleiv", "stekebrett med bakepapir"], steg: ["Sett ovnen på 230 °C over- og undervarme, midterste hylle.", "Mål opp alt det tørre i bollen, og rør det sammen.", "Hell i kefiren, og rør raskt med sleiva. Slutt med en gang det henger sammen. Deigen skal være klissete.", "Legg deigen på brettet med melete hender. Klapp den ut til en rund leiv, 2 cm tykk.", "Skjær den i 12 kakestykker med en melet kniv, uten å dra dem fra hverandre.", "Stek i 12 til 15 minutter, til toppen er gyllenbrun. Avkjøl på rist, og bryt dem fra hverandre."], tips: "Stikk en trepinne i midten. Kommer den tørr ut, er de ferdige." }) },
    "**Dette lærer sconesene deg:** Hvorfor mål betyr noe i bakst. Bakepulver lager gass når det blir vått og varmt, og gassen løfter deigen. For lite gir harde steiner, og for mye gir en bitter smak og en leiv som sprekker. I en suppe kan du slurve litt. I en ovn kan du ikke reparere etterpå."
  ], oppg: [
    { grad: 1, sp: "Gjør om.\na) 2 dl = … ml\nb) 1 l = … dl\nc) 2 ss = … ts\nd) 3 kg = … g", svar: "a) 200 ml  b) 10 dl  c) 6 ts  d) 3 000 g" },
    { grad: 2, sp: "Bruk tabellen over hva 1 dl veier.\na) Hvor mye veier 3 dl havregryn?\nb) Hvor mye veier 2 dl sukker?\nc) Hvor mange dl er 300 g hvetemel?", svar: "a) 3 · 40 = 120 g  b) 2 · 90 = 180 g  c) 300 : 60 = 5 dl" },
    { grad: 3, sp: "Finn feilen i hver linje, og skriv hva det trolig skulle stå.\na) Havregrøt til fire: 3 dl havregryn, 9 dl vann, 5 dl salt\nb) Fiskesuppe til fire: 400 kg torsk\nc) Pannekaker til fire: 3 l hvetemel, 6 dl melk, 3 egg", svar: "a) 0,5 ts salt  b) 400 g torsk  c) 3 dl hvetemel", linjer: 3 },
    { grad: 4, sp: "Du har mistet desilitermålet, men har en spiseskje. Omtrent hvor mange strøkne spiseskjeer er 1 dl? Hvor mye rommer 7 spiseskjeer mer enn 1 dl?", svar: "100 : 15 = 6 og en rest på 10, altså litt over seks og en halv. 7 ss er 105 ml, så det er 5 ml (én teskje) mer enn 1 dl.", linjer: 3 },
    { grad: 5, sp: "Bakepulveret er målt med toppet skje i stedet for strøken. Anta at en toppet teskje rommer dobbelt så mye. Hvor mye bakepulver blir det i sconesene, og hva tror du skjer? Lag et forsøk som kan vise det, der du bare endrer én ting.", svar: "Det blir som 6 strøkne ts i stedet for 3. Sconesene kan heve fort og så falle sammen, og de smaker bittert. Forsøk: Lag en halv oppskrift med strøkne skjeer og en halv med toppete. Hold alt annet likt (mel, kefir, ovn, tid). Mål høyden, og smak.", linjer: 6, bred: true }
  ] },
  { navn: "Merke nummer 2: strekene", km: "KM13626", inn: [
    "Dag 9 legger Lomvi til i Kristiansund. Nå skal det **provianteres**. Det er sjøspråk for å fylle opp med mat. Senait har handlelista, og hun er fortvilet. «Alt i boka er til fire! Hvor mye trenger vi til tolv?»",
    "Tallak teller på fingrene. «Tolv er tre ganger fire. Så det er bare å gange alt med tre.»",
    { eks: "Vaktsuppa til 4 personer har 3 gulrøtter, 1,5 dl pasta, 400 g kylling og 1 l vann. Hvor mye trenger de til 12?", los: ["Finn hvor mange ganger så mange dere er: $12 : 4 = 3$.", "Gang hver mengde med 3: $3 \\cdot 3 = 9$ gulrøtter, $1{,}5 \\cdot 3 = 4{,}5$ dl pasta, $400 \\cdot 3 = 1\\,200$ g kylling, $1 \\cdot 3 = 3$ l vann.", "1 200 g er 1,2 kg. Det er tallet de leter etter i butikken."] },
    "Skal færre spise, går det samme veien ned. Til to personer deler du alt på 2. Til én deler du på 4.",
    "### La maskinen regne",
    "Skal du regne om mange oppskrifter, er et **regneark** en god hjelp. Da skriver du formelen én gang, og maskinen gjør resten. I regnearket under betyr «=B2*3» at tallet i rute B2 skal ganges med 3.",
    { f: regneark(), t: "Regnearket til Senait. Når formelen er skrevet ferdig, viser C2 tallet 9." },
    { tenk: "Hvilke tall står i C3, C4 og C5 når regnearket har regnet ferdig? Er alle svarene rimelige?", svar: "C3: 18 (dl melk). C4: 9 (egg). C5: 1,5 (ts salt). Ja: 18 dl er 1,8 liter melk, og det er rimelig til tolv." },
    "Mange nettsider med oppskrifter har også en knapp der du velger antall personer. Den er grei å ha, men maskinen tenker ikke. Den kan finne på å be deg om 0,75 egg eller «1,33 bokser tomat». Og den ganger bare tall i ingredienslista. Står det «kok i 20 minutter» i teksten, må *du* vite om det skal endres.",
    { tab: [["Dette ganger du", "Dette ganger du **ikke**"], ["mel, melk, grønnsaker, fisk, bønner", "temperaturen i ovnen"], ["egg (rund av til hele)", "koketiden for ris, pasta og poteter"], ["salt og krydder, men ta det siste etter smak", "tykkelsen på bitene"]], t: "Tre ganger så mye mat trenger ikke tre ganger så lang tid. Men en full kjele bruker lengre tid på å komme i kok." },
    "### Er det nok?",
    "«Fire porsjoner» er en gjetning. Den som har heist seil i fire timer, spiser mer enn den som har lest i køya. Ansgar noterer hvor mye som blir igjen hver dag. Er det mye, lager de litt mindre neste gang. Er gryta skrapt tom før alle er mette, lager de mer.",
    { regel: "Mengde ganger **hvor mange ganger så mange** dere er. Rund av til noe som kan måles. Se på svaret og spør: Er det rimelig?", navn: "Slik regner du om" },
    "### Eilif får rett",
    "Mens Tallak ganger med tre, stirrer Senait på boksene de har tatt opp til middagen. Hun har stilt tre like bokser på rad. På hvert lokk er det én strek.",
    { f: lokkrad({ strek: 1, smak: "", del: "protein", dato: "5/29", land: "TR", graa: ["smak", "del", "dato", "land"] }, { strek: 1, smak: "", del: "protein", dato: "5/29", land: "TR", graa: ["smak", "del", "dato", "land"] }, { strek: 1, smak: "", del: "protein", dato: "5/29", land: "TR", graa: ["smak", "del", "dato", "land"] }), t: "Tre bokser, tre streker. Vakta er tolv." },
    "«Vi bruker *alltid* tre av de små boksene», sier hun langsomt. «Og alt i boka er til fire. Én strek … er mat til fire!»",
    "Eilif vasker en kopp svært grundig og sier ingenting. Men han plystrer.",
    { regel: "Én strek på lokket = nok til fire personer.", navn: "Lokkspråket, merke 2" },
    "Den store boksen har **tre** streker. Den er altså kjøpt inn til ett måltid for alle tolv, på én gang.",
    "Samme ettermiddag kommer Eilif tilbake fra byen med en pakke. Den er lang som en arm, surret i strie og tau, og den er tung. Den lukter salt og hav. Han legger den nederst i det kaldeste rommet om bord. «Den lar dere være», sier han. «Til den fjerde juni.»",
    { f: storboks(["strek"], 210), t: "To merker lest: ingen trekant, og tre streker." }
  ], oppg: [
    { grad: 1, sp: "En oppskrift er til 4 personer. Hvor mye trenger du til 8?\na) 2 dl ris\nb) 3 egg\nc) 0,5 ts salt", svar: "Alt ganges med 2. a) 4 dl  b) 6 egg  c) 1 ts" },
    { grad: 2, sp: "Hvor mange personer er det mat til?\na) et lokk med to streker\nb) fem lokk med én strek hver\nc) et lokk med tre streker og to med én strek", svar: "a) 8  b) 20  c) 12 + 4 + 4 = 20" },
    { grad: 3, sp: "Fiskesuppa til 4 har 8 dl vann, 400 g fisk og 1,5 dl fløte. Regn om til 12. Skriv vannet i liter og fisken i kilo.", svar: "Vann: 24 dl = 2,4 l. Fisk: 1 200 g = 1,2 kg. Fløte: 4,5 dl.", linjer: 3 },
    { grad: 4, sp: "En oppskrift er til 4, og dere er 6 hjemme.\na) Hvor mange ganger så mange er dere?\nb) Hva blir 3 dl mel, 2 egg og 400 g fisk?\nc) Oppskriften har 3 egg i stedet. Hva gjør du?", svar: "a) 6 : 4 = 1,5  b) 4,5 dl mel, 3 egg og 600 g fisk  c) 3 · 1,5 = 4,5 egg. Du kan runde av til 4 eller 5, eller visp et egg og bruk omtrent halvparten.", linjer: 3 },
    { grad: 5, sp: "Lag et regneark for kefirsconesene (12 stykker) som viser mengdene til 24 og til 6 stykker. Skriv formlene du bruker. Hva må du passe på når du bare skal lage 6?", svar: "Til 24: gang med 2, for eksempel =B2*2. Til 6: del på 2, for eksempel =B2/2. 6 stykker: 180 g mel, 20 g havregryn, 1,5 ts bakepulver, 1 ts sukker, litt under en halv ts salt (0,375) og 2 dl kefir. Leiven blir mindre, så hold samme tykkelse, og sjekk noen minutter før.", linjer: 6, bred: true }
  ] }
  ],
  sam: ["Fagord sparer plass: frese, brune, spe, svelle, jevne, piske og vende inn har hver sin bestemte betydning.", "Rør melet ut i kaldt vann før du jevner, så blir det ikke klumper.", "Les hele oppskriften først, og regn bakover fra når maten skal være klar.", "1 l = 10 dl, 1 dl = 100 ml, 1 ss = 3 ts = 15 ml, 1 ts = 5 ml, 1 kg = 1 000 g.", "1 dl mel veier omtrent 60 g, 1 dl sukker omtrent 90 g. Spør alltid om mengden er rimelig.", "Regn om ved å gange med hvor mange ganger så mange dere er. Tid og temperatur ganges ikke.", "Én strek på lokket er mat til fire. Den store boksen har tre."],
  samf: storboks(["strek"], 200)
}
]];
}
