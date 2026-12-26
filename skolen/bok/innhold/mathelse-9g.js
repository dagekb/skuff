/* Mat og helse 9, kapittel 7: Slå opp. Mål, koketider, temperaturer, holdbarhet og bytter */
{
const B9 = BOKER["mathelse-9"], { S, ROD, BLA, GRONN, GUL, ORANSJE, BRUN, GRA, P, C, E, R, G, TX, strek, pil, fig, seri } = B9.v;
/* Skjeer og mål som deler av en desiliter */
const maal = () => fig(640, 168, [["1 krm", 1, 12], ["1 ts", 5, 20], ["1 ss", 15, 30], ["½ dl", 50, 44], ["1 dl", 100, 56]].map(([n, ml, h], i) => { const x = 60 + i * 128, b = h * .95; return P(`M${x - b} ${112 - h * 1.5}H${x + b}L${x + b * .8} 112H${x - b * .8}Z`, "#e8eef4", 2.4) + P(`M${x - b * .95} ${112 - h * 1.25}H${x + b * .95}L${x + b * .8} 112H${x - b * .8}Z`, "#8fc0e2", 0) + TX(x, 138, n, { s: 20 }) + TX(x, 162, `${ml} ml`, { s: 17, v: 500 }); }).join(""), "Fem mål etter størrelse: 1 kryddermål er 1 milliliter, 1 teskje 5, 1 spiseskje 15, en halv desiliter 50 og 1 desiliter 100 milliliter", 640);
/* Termometer med trygge og farlige temperaturer */
const termo = () => { const Y = t => 330 - (t + 20) * 2.5, l = [[75, "75 °C: kylling, farse og rester er trygge", GRONN], [60, "60 °C: varm mat holdes over dette", GRONN], [8, "8 °C: under dette vokser de fleste sakte", BLA], [4, "4 °C: kjøleskapet", BLA], [-18, "−18 °C: fryseren", BLA]], T = { 75: 86, 60: 134, 8: 250, 4: 284, "-18": 326 };
  return fig(640, 372, R(60, 14, 44, 330, "#fff", 22, 2.6) + R(66, 30, 32, Y(60) - 30, "#e58a62", 14, 0) + R(66, Y(60), 32, Y(8) - Y(60), "#f2c14b", 0, 0) + R(66, Y(8), 32, Y(-20) - Y(8), "#9cc7e6", 0, 0) + C(82, 346, 22, "#9cc7e6", 2.6) + l.map(([t, n, f]) => strek(`M100 ${Y(t)}H130L156 ${T[t] - 6}H170`, f, 2.4) + TX(178, T[t], n, { s: 19, a: "start", v: 600 })).join("") + TX(178, 186, "Faresonen: 8–60 °C", { s: 23, a: "start", v: 800, f: ROD }) + TX(178, 212, "Her deler bakterier seg raskt. Høyst to timer.", { s: 18, a: "start", v: 500 }), "Et termometer. Over 75 grader er kylling, farse og rester trygge. Mellom 8 og 60 grader er faresonen. Kjøleskapet er 4 grader og fryseren minus 18", 640); };

B9.mer = [...(B9.mer || []), () => [
{ navn: "Slå opp",
  laer: ["finne mål, tider og temperaturer raskt", "regne om mellom volum, vekt og porsjoner", "bytte ut en råvare uten at retten blir ødelagt", "vite hvor lenge maten holder seg"],
  inn: [`Dette kapitlet er til å bla i. Legg et bokmerke her. Alle tallene er omtrentlige, for en desiliter mel veier mer når du presser det sammen, og en kikert fra i fjor koker saktere enn en fersk. Bruk tallene som start, og sansene til slutt.`],
  del: [
  { navn: "Mål, vekt og porsjoner", km: "KM13635", inn: [
    `### Volum

På norske kjøkken måler vi i desiliter og skjeer. Målene skal være *strøkne*, altså jevnet av med en kniv. Rist ikke målet, og press ikke melet ned. Mål det tørre før det våte, så slipper du å vaske imellom, og mål aldri salt eller krydder rett over gryta. En skål under skjea har reddet mange middager.`,
    { f: maal(), t: "3 ts er 1 ss. 100 ml er 1 dl, og det er litt under 7 ss." },
    `### Hvor mye veier en desiliter?

Vekt er mest nøyaktig, særlig når du baker. Med tabellen kan du regne begge veier.`,
    { tab: [["1 dl", "gram", "1 dl", "gram"], ["hvetemel", "60", "ris", "80"], ["grovt mel", "55", "linser", "80"], ["havregryn", "40", "makaroni", "45"], ["sukker", "90", "revet ost", "40"], ["melis", "60", "rosiner", "60"], ["potetmel", "70", "kakao", "40"], ["maizena", "50", "smør, olje", "90"], ["sirup", "140", "melk, vann", "100"]], t: "1 ss mel er ca. 10 g, sukker 13 g, smør 14 g og salt 18 g." },
    { eks: "En oppskrift sier 350 g hvetemel og 135 g sukker. Du har bare et desilitermål.", los: ["Mel: $350:60\\approx 5,8$ dl. Mål 6 dl, men hold igjen litt til slutt.", "Sukker: $135:90=1,5$ dl.", "Sjekk om det er rimelig: Omtrent fire ganger så mye mel som sukker i desiliter høres riktig ut for en gjærbakst eller et formbrød."] },
    `### Utenlandske oppskrifter

Mange oppskrifter på nettet kommer fra USA. Der måler de i *cups* og regner varme i fahrenheit.`,
    { tab: [["Står det …", "er det …"], ["1 cup", "2,4 dl"], ["½ cup", "1,2 dl"], ["1 tablespoon (tbsp)", "1 ss (15 ml)"], ["1 teaspoon (tsp)", "1 ts (5 ml)"], ["1 ounce (oz)", "28 g"], ["1 pound (lb)", "454 g"], ["350 °F", "ca. 175 °C"], ["400 °F", "ca. 200 °C"], ["450 °F", "ca. 230 °C"]], t: "Regelen: Trekk fra 32, og del på 1,8." },
    { eks: "En amerikansk oppskrift på muffins bruker 1½ cups mel og ¾ cup sukker, og steker på 375 °F.", los: ["Mel: $1,5\\cdot 2,4=3,6$ dl.", "Sukker: $0,75\\cdot 2,4=1,8$ dl.", "Varme: $(375-32):1,8\\approx 190$ °C.", "Amerikanske kaker er ofte søtere enn norske. Prøv med 1,3 dl sukker, og noter hva du endret."] },
    `### Fra fire til flere

Kokken på Kafé Dampen brukte en kaffekopp. Det går like bra som et litermål, så lenge du bruker *samme kopp* til alt. Da blir forholdet mellom varene riktig, og det er forholdet som bestemmer hvordan maten blir. Men skriv ned hvor stor koppen er. Noen kan få bruk for det om femti år.

Finn hvor mange ganger større oppskriften skal bli, og gang alt med det tallet. Fra 4 til 14 porsjoner er det $14:4=3,5$. Tre ting følger ikke helt med:

- **Salt og sterke krydder:** Begynn med litt mindre, og smak til.
- **Væske i gryter:** En stor gryte damper mindre per porsjon. Bruk litt mindre vann.
- **Tid:** Mer mat tar lengre tid å varme opp, men to brett i ovnen skal ikke stekes dobbelt så lenge. Bytt plass på dem halvveis.`,
    { tab: [["Per person", "Hvor mye"], ["ris, linser, couscous (tørr)", "¾ dl (60 g)"], ["pasta (tørr)", "80–100 g"], ["poteter", "2–3 (200 g)"], ["fisk", "125–150 g"], ["kjøttdeig, kylling", "100–125 g"], ["grønnsaker", "150–200 g"], ["suppe som middag", "3–4 dl"]], t: "Regn litt mindre når det er flere retter." },
    `### Grunnoppskrifter du kan ha i hodet`,
    { tab: [["Til fire", "Du trenger"], ["pannekaker", "3 dl mel, 6 dl melk, 3 egg, ½ ts salt"], ["havregrøt", "3 dl gryn, 9 dl vann eller melk, ½ ts salt"], ["ris", "3 dl ris, 6 dl vann, ½ ts salt"], ["hvit saus", "2 ss smør, 3 ss mel, 5 dl melk"], ["dressing", "3 ss olje, 1 ss syre, ½ ts sennep, salt"]], t: "Husk forholdet, ikke tallene: 1 del gryn til 3 deler væske, 1 del ris til 2 deler vann, 3 deler olje til 1 del syre." },
    `### Oppskriftene i boka

Alle er til fire hvis det ikke står noe annet på kortet. Tabellen viser hva hver av dem lærer deg, så du kan velge etter det du vil øve på.`,
    { tab: [["Oppskrift", "Del", "Øver på"], ["Sprø løk, sennepsdressing", "1A", "bruning, emulsjon"], ["Ostesaus, den røde", "1B", "jevning, innkoking"], ["Laks med agurksalat, sei i ovn", "1C", "protein som stivner"], ["Sprø tofu, bønnechili", "1D", "umami uten kjøtt"], ["Eplemuffins", "2A", "å endre én ting"], ["Ris og linser i samme gryte", "2B", "tid og væske"], ["Smuldrepai", "2C", "mørt og sprøtt"], ["Linsesuppe", "3A", "jern og vitamin C"], ["Havregrøt med bær", "3B", "næring på egen hånd"], ["Rotgrønnsaker med kikerter", "3C", "fiber og høy varme"], ["Kald havrekrem", "4A", "frokost uten koking"], ["Halvgrove rundstykker", "4C", "gjær, pris per stykk"], ["Omelett", "5A", "lav varme, rester"], ["Ekte varm kakao", "5B", "å løse stivelse"], ["Halv-og-halv-taco", "5C", "lavere klimaavtrykk"], ["Pasta e fagioli", "5D", "mat fra skapet"], ["Hummus, shakshuka", "6A", "krydder, egg i saus"], ["Jollofris", "6B", "ris i saus"], ["Fisketaco med eplekål", "6C", "steking, råkost"], ["Nummer 14, gáhkku", "6D", "alt på en gang, takkebrød"]] }
  ], oppg: [
    { grad: 1, sp: "Regn om.\n\na) 6 ts til ss\n\nb) 45 ml til ss\n\nc) 2,5 dl til ml\n\nd) 3 krm til ml", svar: "a) 2 ss. b) 3 ss. c) 250 ml. d) 3 ml." },
    { grad: 2, sp: "Hvor mange desiliter er\n\na) 240 g linser\n\nb) 200 g havregryn\n\nc) 180 g smeltet smør?", svar: "a) 3 dl. b) 5 dl. c) 2 dl." },
    { grad: 3, sp: "Pannekakene er til fire. Regn om til 10 personer. Hva gjør du med eggene?", svar: "Gang med 2,5: 7,5 dl mel, 15 dl melk, 7,5 egg og 1¼ ts salt. Bruk 7 eller 8 egg. Med 7 blir røra litt tynnere, med 8 litt stivere." },
    { grad: 4, sp: "En amerikansk oppskrift på fire porsjoner bruker 1 lb kjøttdeig, 2 cups buljong og 1 cup ris. Er forholdet mellom ris og væske rimelig? Hvor mye trenger du til seks?", svar: "2 cups til 1 cup er 2 : 1, som vanlig ris. Til seks ganger du med 1,5: 680 g kjøttdeig, 7,2 dl buljong og 3,6 dl ris." },
    { grad: 5, sp: "Lag en egen tabell med fem matvarer du bruker ofte, der du veier 1 dl tre ganger og finner snittet. Hvor stor er forskjellen mellom den letteste og den tyngste målingen, og hva skyldes den?", svar: "Mel kan slingre med 10–15 g, etter hvor hardt det er pakket, mens vann og sukker nesten ikke slingrer. Det er grunnen til at bakere veier melet." }
  ] },

  { navn: "Tider og temperaturer", km: "KM13635", inn: [
    `### I gryta

Tiden gjelder fra vannet koker *igjen* etter at maten er lagt i.`,
    { tab: [["Kok", "Tid"], ["poteter, middels", "20–25 min"], ["gulrot i skiver", "5–8 min"], ["brokkoli i buketter", "3–4 min"], ["hvit ris", "ca. 20 min"], ["fullkornsris, byggryn", "30–40 min"], ["pasta", "etter pakka, smak 1 min før"], ["egg, smilende", "6–7 min"], ["egg, hardkokt", "ca. 10 min"], ["fiskestykker, trekker", "5–8 min"]], t: "Fisk skal ikke koke, bare trekke i vann som så vidt damper." },
    { tab: [["Belgvekster", "Bløtlegging", "Koking"], ["røde linser", "nei", "15–20 min"], ["grønne og brune linser", "nei", "20–30 min"], ["kikerter", "over natta", "ca. 1 time"], ["kidneybønner", "over natta", "minst 30 min, godt kok"]], t: "Rå kidneybønner er giftige. Hell alltid ut bløtleggingsvannet." },
    `1 dl tørre bønner eller kikerter blir omtrent 2½ dl kokte. En boks på 400 gram gir omtrent 240 gram når du har helt av vannet, og det tilsvarer knapt 1½ dl tørre.

### I ovnen

Varmluft fordeler varmen bedre, så du kan senke temperaturen med 15–20 grader. La ovnen bli ferdig varm før du setter inn maten, bortsett fra når oppskriften sier noe annet.

En ovn viser ofte ti til tjue grader feil. Slik blir du kjent med din: Legg skiver av loff tett på et brett, og stek dem på 200 grader i fem minutter. De brune skivene viser hvor ovnen er varmest. Blir alt brunt før tiden, stiller du den litt lavere neste gang.`,
    { tab: [["Bak eller stek", "Over- og undervarme", "Tid"], ["muffins", "200 °C", "15–18 min"], ["rundstykker", "225 °C", "12–15 min"], ["grovbrød", "200 °C", "40–50 min"], ["rotgrønnsaker i biter", "225 °C", "30–35 min"], ["laksestykker", "180 °C", "12–15 min"], ["kyllinglår", "200 °C", "40–45 min"]], t: "Ovner er ulike. Se på maten fem minutter før tiden er ute." },
    `### I panna

- **Lav varme:** egg, omelett, sauser, løk som skal bli myk og søt.
- **Middels:** pannekaker, fiskekaker, kjøttkaker, fisk.
- **Høy:** kjøttdeig, wok, tynne skiver, alt som skal brunes raskt.

Vent til panna er varm før du har i maten. En dråpe vann skal frese med en gang. Kjøtt og fisk som sitter fast, er som regel ikke ferdig på den siden. Vent litt, så slipper det av seg selv.

Husk **ettervarmen**. Et stykke kjøtt eller en omelett blir varmere en stund etter at du har tatt den av plata. Ta derfor av maten litt *før* den er helt slik du vil ha den, bortsett fra kylling og farse, som alltid skal nå 75 grader.

Smør blir brunt rundt 140–150 grader og svir seg litt over det. Rapsolje tåler mer. Ryker fettet, er det for varmt. Ta panna av plata, og vent. **Tar det fyr, legger du på lokk.** Bruk aldri vann på brennende fett.

### Når er det trygt?`,
    { f: termo(), t: "Bruk steketermometer midt i det tykkeste stykket." },
    { regel: "- **Kylling, farse og rester:** 75 °C hele veien inn.\n- **Hel biff:** Bakteriene sitter utenpå. Brun alle sidene, så kan den være rosa inni.\n- **Fisk:** Saftig ved 50–55 °C. Gravide, små barn og syke bør ha den gjennomstekt.\n- **Avkjøling:** Fra 60 til 10 °C på høyst to timer.\n- **Frosne bær fra utlandet:** Kokes i ett minutt.", navn: "Trygg mat" },
    { eks: "Du har tre liter varm suppe igjen kl. 19.00. Hvordan får du den trygt i kjøleskapet?", los: ["En full gryte er tykk, og midten holder seg varm i mange timer. Den er i faresonen hele natta.", "Fordel suppa i flate bokser, høyst 5 cm dype. Da slipper varmen ut mye fortere.", "Sett boksene i vasken med kaldt vann, og rør noen ganger.", "Når dampen er borte og boksen kjennes lunken, setter du den i kjøleskapet med lokket på gløtt. Merk den med dato."] }
  ], oppg: [
    { grad: 1, sp: "Hvilken temperatur?\n\na) kjøleskap\n\nb) fryser\n\nc) trygg kjernetemperatur for kylling\n\nd) faresonen", svar: "a) 4 °C. b) −18 °C. c) 75 °C. d) 8–60 °C." },
    { grad: 2, sp: "En oppskrift sier 225 °C med over- og undervarme. Hva stiller du inn med varmluft? Når ser du til maten første gang hvis steketiden er 30–35 minutter?", svar: "Omtrent 205–210 °C. Se etter ca. 25 minutter." },
    { grad: 3, sp: "Lag en tidsplan for poteter (25 min), gulrotskiver (7 min), fisk som trekker (8 min) og hvit saus (10 min), slik at alt er klart kl. 16.00.", svar: "15.25: sett over potetene (rundt ti minutter til vannet koker, så 25 minutter). 15.48: start sausen. 15.50: legg i fisken. 15.52: gulrøttene i kokende vann. 16.00: hell av og server. Dekk bordet mens potetene koker." },
    { grad: 4, sp: "Hvorfor kan en biff være rosa inni, men ikke en burger av kjøttdeig?", svar: "Bakteriene sitter på overflaten av kjøttet. På en biff blir overflaten stekt. Når kjøttet males, blandes overflaten inn i hele deigen, så også midten må bli 75 °C." },
    { grad: 5, sp: "To oppskrifter på kyllinglår sier 175 °C i 60 minutter og 225 °C i 30 minutter. Begge kan være riktige. Hva blir ulikt, og hvordan vet du at begge er trygge?", svar: "Lav varme gir jevnere og mørere kjøtt og bløtere skinn. Høy varme gir brunere og sprøere skinn (mer maillard), men større fare for at det er tørt ytterst før midten er varm. Mål i det tykkeste partiet, inntil beinet, i begge tilfeller: 75 °C." }
  ] },

  { navn: "Holdbarhet, bytter og redning", km: "KM13635 KM13636", inn: [
    `### Hvor lenge holder det?

**«Best før»** betyr at maten er best til den datoen, men ofte god lenge etterpå. Se, lukt og smak. **«Siste forbruksdag»** står på mat som kan bli farlig, som fersk kjøttdeig og kylling. Den datoen følger du.`,
    { tab: [["I kjøleskapet, 4 °C", "Omtrent"], ["rester av middag", "2–4 dager"], ["kokt ris", "2–3 dager, kjøl den raskt"], ["rå kjøttdeig, rå fisk", "1–2 dager, eller datoen på pakka"], ["åpnet melk", "ca. en uke"], ["hummus, hjemmelaget", "3–4 dager"], ["egg", "flere uker"], ["ost, hard", "flere uker, skjær vekk litt mugg"]], t: "Er myk ost, brød eller syltetøy muggent, kaster du alt." },
    `**I fryseren** holder maten seg trygg lenge, men smaken blir dårligere. Brød og gryteretter er fine i tre måneder, mager fisk og kjøttdeig i tre til fire. Tin i kjøleskapet, ikke på benken.

**Kokt ris** er et eget kapittel. Den kan inneholde bakterier som tåler koking og lager gift hvis risen står lunken. Ikke la den stå framme.

### Hva kan jeg bytte med?

Spør først hva råvaren *gjør* i oppskriften. Egg i en omelett kan ikke byttes. Egg som binder en kjøttkake, kan.`,
    { tab: [["Mangler du …", "bruk …", "Tenk på"], ["1 egg i bakst", "1 ss malte linfrø + 3 ss vann, eller ½ moset banan", "blir litt tettere"], ["1 dl melk", "1 dl havre- eller soyadrikk", "havre er litt søtere"], ["hvetemel (gluten)", "glutenfri melblanding", "følg oppskriften på posen"], ["smør i bakst", "4/5 så mye rapsolje", "ikke i mørdeig"], ["rømme", "yoghurt naturell", "skiller seg hvis den koker"], ["kjøttdeig", "like mye kokte linser eller bønner", "trenger mer salt og umami"], ["fersk hvitløk, 1 fedd", "¼ ts hvitløkspulver", "ha det i sent"], ["1 ts bakepulver", "¼ ts natron + 1 ts sitronsaft", "stek med en gang"]], t: "Ved allergi leser du ingredienslista på det du bytter til, også." },
    `### Redd middagen`,
    { tab: [["Hva skjedde?", "Hva gjør du?"], ["For salt", "Lag mer uten salt og bland, eller ha i ris, potet, tomat eller fløte."], ["For sterkt", "Ha i yoghurt, kokosmelk eller litt sukker. Vann hjelper lite."], ["For surt", "En klype sukker, eller en klype natron i store gryter."], ["Smaker lite", "Prøv salt først, så syre, så noe med umami."], ["Klumper i sausen", "Visp hardt, eller sil. Neste gang: litt væske om gangen."], ["Sausen skilte seg", "Ta den av varmen, og visp inn en skje kald væske."], ["Svidd i bunnen", "Ikke rør! Hell over i en ny gryte, og la det svidde bli igjen."], ["Klissete ris", "Skyll risen neste gang. I dag: stek den i panna, og kall det stekt ris."]] },
    { eks: "Du har kokt linsesuppe til fire og tatt 2 ts salt i stedet for ½ ts. Regn ut hva som skal til for å redde den.", los: ["Du har fire ganger så mye salt som du skulle.", "Skal styrken bli riktig med mer suppe, trenger du fire ganger så mye suppe: 16 porsjoner. Det er mye.", "Et kompromiss: Lag dobbel mengde uten salt. Da er styrken halvert, og litt sitron og yoghurt gjør resten.", "Frys fire porsjoner. Du har middag en dag du er sliten, og en god grunn til å måle saltet i en skje over en skål, ikke over gryta."] },
    `### Smak til

Når noe mangler, er det nesten alltid én av fem ting. Prøv i denne rekkefølgen, litt om gangen, og smak mellom hver.`,
    { regel: "1. **Salt** får fram de andre smakene.\n2. **Syre:** sitron, eddik, tomat.\n3. **Umami:** soyasaus, moden ost, tomatpuré.\n4. **Sødme:** honning, sukker, stekt løk.\n5. **Noe sprøtt** på toppen.", navn: "Smak, vent, smak igjen" }
  ], oppg: [
    { grad: 1, sp: "Hva gjør du?\n\na) Yoghurten er tre dager over «best før».\n\nb) Kjøttdeigen er én dag over «siste forbruksdag».\n\nc) Det er mugg på én brødskive i posen.", svar: "a) Se, lukt og smak. Er den fin, spiser du den. b) Kast den. c) Kast brødet. Muggen kan ha spredt seg uten at du ser det." },
    { grad: 2, sp: "En kake bruker 250 g smør. Hvor mye rapsolje trenger du i stedet?", svar: "4/5 av 250 g er 200 g. 1 dl olje veier 90 g, så det er ca. 2,2 dl." },
    { grad: 3, sp: "En gjest er allergisk mot egg. Hvilke av disse kan du lage med et bytte, og hvilke bytter du heller ut helt?\n\na) muffins\n\nb) omelett\n\nc) fiskekaker\n\nd) majones", svar: "a) Går fint med linfrø eller banan. b) Lag noe annet, for eksempel stekt tofu. c) Går fint uten egg: litt potetmel binder. d) Kjøp en eggfri, eller lag dressing av yoghurt." },
    { grad: 4, sp: "Hvorfor hjelper ikke et glass vann når gryta er for sterk, mens yoghurt hjelper?", svar: "Det som svir i chili, heter kapsaicin, og det løser seg i fett, ikke i vann. Vannet sprer det bare rundt. Yoghurt har fett og protein som tar med seg stoffet." },
    { grad: 5, sp: "Åpne kjøleskapet hjemme. Sett opp en plan for tre dager der det som må brukes først, blir brukt først, og regn ut omtrent hva du sparer på å ikke kaste det.", svar: "En god plan begynner med rå fisk, kjøttdeig og kokt ris, så rester, og til slutt egg, rotgrønnsaker og ost. Skriv prisen på hver vare og hvor mye som ellers ville blitt kastet. Mange finner fram til mellom 50 og 150 kroner." }
  ] }
  ],
  sam: ["Mål strøkent, og vei når du baker. 1 dl hvetemel er 60 g.", "Gang alle ingrediensene med det samme tallet, men smak til salt og krydder.", "75 °C for kylling, farse og rester. Høyst to timer i faresonen mellom 8 og 60 °C.", "«Best før» er et råd. «Siste forbruksdag» er en grense.", "Spør hva råvaren gjør i retten før du bytter den ut."] }
]];
}
