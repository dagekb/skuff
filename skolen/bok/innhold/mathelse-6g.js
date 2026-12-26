/* Mat og helse 6, kapittel 7 «Åpner igjen lørdag» (8.–10. oktober 2026). Rammen, folkene, datoene og sporene står øverst i mathelse-6.js.
   7B er det eneste stedet løsningen står. Bakerastma er en virkelig yrkessykdom, beskrevet av legen Bernardino Ramazzini i 1700. De fleste som har den, tåler å spise brød.
   Regnskapet: 96 skoleboller à 15, 16 brød à 50, 40 poser knekkebrød à 30, 75 makroner à 10, 48 kakebiter à 15 og 60 kopper suppe à 25 = 6410 kr. Råvarer 2140 kr. Overskudd 4270 kr. */
{
const { S, P, C, E, R, G, TX, strek, pil, fig, inn, seri, flate, klipp, byste, tidslist, O, HAND } = BOKER["mathelse-6"].v;
// Luftveiene inne i lungene: åpne og trange
const luftveier = () => { const lunge = (x, trang) => { const w = trang ? 5 : 13, f = trang ? "#f2b5a8" : "#f7cfc6"; return P(`M${x - 12} 60C${x - 46} 44 ${x - 84} 96 ${x - 82} 160C${x - 70} 184 ${x - 30} 172 ${x - 14} 152ZM${x + 12} 60C${x + 46} 44 ${x + 84} 96 ${x + 82} 160C${x + 70} 184 ${x + 30} 172 ${x + 14} 152Z`, f, 2.6) + strek(`M${x} 22V84M${x} 84C${x - 18} 96 ${x - 34} 104 ${x - 44} 132M${x} 84C${x + 18} 96 ${x + 34} 104 ${x + 44} 132M${x - 32} 108L${x - 62} 118M${x + 32} 108L${x + 62} 118`, "#8f3c34", w + 5) + strek(`M${x} 22V84M${x} 84C${x - 18} 96 ${x - 34} 104 ${x - 44} 132M${x} 84C${x + 18} 96 ${x + 34} 104 ${x + 44} 132M${x - 32} 108L${x - 62} 118M${x + 32} 108L${x + 62} 118`, "#eef8ff", w); };
  return fig(600, 230, R(0, 0, 290, 230, "#eaf4ee", 10, 0) + R(310, 0, 290, 230, "#fdeee6", 10, 0) + lunge(145, 0) + lunge(455, 1) + seri(26, i => C(330 + (i * 53) % 250, 14 + (i * 31) % 64, 1.6 + i % 3 * .7, "#fff", 1, "#b9a27a")) + TX(145, 214, "Lufta går lett", { s: 17 }) + TX(455, 214, "Trangt: tungt å puste", { s: 17 }), "To tegninger av lunger. Til venstre er luftveiene vide. Til høyre er det støv i lufta, og luftveiene er trange.", 580); };
// Baksiden av skiltet, med det klassen skrev
const bakside = () => fig(520, 250, flate(0, 0, 520, 250, ["#f3e7cf", "#e6d3ad"], 12) + strek("M190 62L260 18L330 62", "#7a5a34", 3) + R(60, 60, 400, 168, "#d9bf8f", 8, 3.4, "#7a5a34") + seri(5, i => strek(`M72 ${88 + i * 32}H448`, "#c9ab76", 1.4)) + TX(260, 108, "Hver uke mente han det.", { ...HAND, s: 27 }) + TX(260, 144, "Skiltet sa ikke at det var slutt.", { ...HAND, s: 25 }) + TX(260, 180, "Det sa at han håpet.", { ...HAND, s: 27 }) + TX(260, 212, "6B, lørdag 10. oktober 2026", { s: 15, v: 500, f: "#6b4a24" }), "Baksiden av skiltet, der klassen har skrevet for hånd.", 480);
const nyttskilt = () => fig(520, 250, flate(0, 0, 520, 250, ["#2f625a", "#3f7a70"], 12) + strek("M180 62L260 18L340 62", "#e8d3a0", 3) + C(260, 18, 5, "#e8d3a0", 2) + R(70, 60, 380, 160, "#fbf2dc", 8, 3.6, "#7a5a34") + TX(260, 114, "Åpent i dag", { s: 42, serif: true, f: "#5b3a1c" }) + TX(260, 156, "og siste lørdag i hver måned", { s: 22, serif: true, v: 400, f: "#5b3a1c" }) + TX(260, 194, "Alt bakes uten mel.", { s: 21, serif: true, f: "#5b3a1c" }), "Et nytt skilt: Åpent i dag og siste lørdag i hver måned. Alt bakes uten mel.", 480);

(BOKER["mathelse-6"].mer = BOKER["mathelse-6"].mer || []).push(() => [
/* ================= 7 ÅPNER IGJEN LØRDAG ================= */
{ navn: "Åpner igjen lørdag", laer: ["lage en arbeidsplan ved å regne baklengs", "bruke alt du kan om trygg mat, mengder og merking på én gang", "slå opp mål, vekt, temperatur og holdbarhet"],
  inn: [
    `Torsdag 8. oktober er det to dager igjen. På kjøkkenbenken i bakeriet ligger ei liste med alt som skal være klart lørdag klokka ti. Den er lang. Bastian leser den, setter seg, og leser den en gang til.

– Det går ikke, sier han.

– Ikke hvis vi begynner øverst, sier Yosef. – Vi må begynne *nederst*.`
  ],
  del: [
  { navn: "Klokka går baklengs", ferd: [], km: "KM13625 KM13626 KM13629", antall: 0, inn: [
    `Kokker planlegger baklengs. De starter med når maten skal være ferdig, og regner seg bakover til når de må begynne.

1. Skriv ned når alt skal stå på bordet.
2. Finn ut hvor lang tid hver ting tar. Ta med heving, avkjøling og oppvask.
3. Trekk fra. Da får du klokkeslettet du må starte.
4. Se hva som krasjer: to ting som skal ha den samme ovnen, eller to jobber til den samme personen.`,
    { eks: "Suppa skal stå klar klokka 10.00 på lørdag. Den skal koke i 20 minutter, og det tar 25 minutter å få den store gryta til å koke opp. Grønnsakene tar 30 minutter å skjære. Når må de begynne?", los: ["30 + 25 + 20 = 75 minutter, altså 1 time og 15 minutter.", "Legg til 15 minutter til det uventede: 1 time og 30 minutter.", "10.00 − 1.30 = **8.30**."], navn: "Eksempel: regn deg bakover" },
    `### Tre bestemmelser

Klassen tar tre valg før de skriver planen. De bygger på alt de har lært siden august.

**Den tryggeste maten først.** Frøknekkebrødet uten hvete bakes torsdag, før noen har åpnet en melpose. Det pakkes i tette poser og merkes.

**Alt med mel på fredag.** Det er Rima som insisterer. – Fredag klokka tre skal det siste melet *ut* av huset, sier hun. – Så vasker vi. Med våt klut. Ingen koster! Og så står vinduene åpne i natt.

– For dem som har cøliaki, sier Vanja.

– For alle, sier Rima.

**Bare melfri baking på lørdag.** Da lager de det som er best helt ferskt, og som ikke trenger mel i det hele tatt.`,
    { tab: [["Fredag 9. oktober", "Hva"], ["8.00", "Vaske hender. Veie opp til fire bolledeiger."], ["8.45", "Koke vaniljekrem, og kjøle den fort."], ["9.45", "Trille 96 boller. Etterheve."], ["10.30", "Steke boller: 8 brett, 3 om gangen."], ["11.30", "Steke 16 Hjørnebrød. Deigen har stått kaldt siden torsdag."], ["12.45", "Steke tre sjokoladekaker."], ["14.00", "Pakke og merke. Skolebollene i kjølerommet: Kremen har egg og melk."], ["15.00", "Alt mel ut. Våtvask av benker, hyller og gulv."], ["16.00", "Vinduene opp. Lufte til i morgen."]], t: "Fredagens plan." },
    { f: tidslist([["skjære", 30, "#cfe8c6"], ["koke opp", 25, "#f7d9a4"], ["koke", 20, "#f3b08e"], ["i reserve", 15, "#e3e7ee"]], 8 * 60 + 30), stor: true, t: "Lørdag morgen: suppa." },
    `### Alt på plass

Før de begynner, setter de fram alt som trengs, ferdig veid og målt. Franske kokker kaller det *mise en place*, som betyr «satt på plass». Det høres ut som ekstra arbeid. Det er det motsatte. Du oppdager at det mangler egg *før* smøret er smeltet, og ikke etterpå.`,
    { regel: "**Hender:** Vask før start, etter rått kjøtt og egg, etter do og etter søppel.\n\n**Syk?** Har du kastet opp eller hatt diaré, blir du hjemme til det har gått to døgn siden sist.\n\n**Kaldt og varmt:** Kremboller under 4 grader til de selges. Suppa over 60 hele dagen.\n\n**Klyper:** Ingen tar mat og penger med samme hånd.\n\n**Skilt:** Ingen vare uten skilt.", navn: "Sjekklista på døra" },
    { f: F.bilde("handvask", { navn: true }), t: "Tjue sekunder med såpe. Tommelen og fingertuppene blir oftest glemt." },
    { eks: "Blir det penger til leirskolen? Regn ut hva klassen kan selge for.", los: ["96 skoleboller à 15 kr = 1440 kr. 16 brød à 50 kr = 800 kr.", "40 poser knekkebrød à 30 kr = 1200 kr. 75 kokosmakroner à 10 kr = 750 kr.", "48 kakebiter à 15 kr = 720 kr. 60 kopper suppe à 25 kr = 1500 kr.", "Sum: 6410 kr. Råvarene kostet 2140 kr. Overskuddet blir **4270 kr** hvis alt blir solgt."], navn: "Eksempel: regnskapet" },
    `Klokka fem på fredag er det blankt overalt. Det lukter grønnsåpe, akkurat som den første dagen. Frøydis ser på de våte gulvene, på de åpne vinduene og til slutt på Rima.

– Du har funnet det ut, sier hun.

Rima svarer ikke. Hun kjenner etter at konvolutten ligger i sekken.`
  ], oppg: [
    { grad: 1, sp: "Hvorfor blir frøknekkebrødet bakt først av alt?", svar: "Det skal være trygt for dem som har cøliaki. Da må det lages før det er hvetemel i rommet." },
    { grad: 2, sp: "Middagen skal være klar klokka 17.30. Potetene trenger 25 minutter, og det tar 10 minutter å få vannet til å koke. Når må kjelen på?", svar: "10 + 25 = 35 minutter før: 16.55." },
    { grad: 3, sp: "Hvorfor vil Rima at de skal bruke våt klut og ikke kost?", svar: "Kosten virvler opp det fine melstøvet, så det blir hengende i lufta. En våt klut fanger det." },
    { grad: 4, sp: "Lag en baklengsplan for ovnslaksen i 4A. Maten skal være på bordet klokka 18.00. Skriv klokkeslett for minst fem steg.", linjer: 6, svar: "For eksempel: 18.00 servere. 17.40 laksen inn (10–15 minutter), og grønnkålen med de siste 5 minuttene. 17.30 skjære laksen og røre sausen. 17.25 kjelen med poteter koker (skal koke 20 minutter til 17.45, og holde seg varme). 17.15 vaske poteter, sette dem på, og sette på ovnen. Planen er god når poteter og fisk er ferdige omtrent samtidig." },
    { grad: 5, sp: "På lørdagen blir bare 60 av 96 skoleboller og 40 av 60 kopper suppe solgt. Resten selges ut. a) Hva blir overskuddet nå? b) Lag en plan for bollene og suppa som er igjen.", linjer: 5, svar: "a) 36 boller · 15 = 540 kr mindre, og 20 kopper · 25 = 500 kr mindre. 4270 − 1040 = 3230 kr. b) Boller med krem må stå kaldt og spises samme dag eller dagen etter. De kan selges billigere mot slutten av dagen eller gis bort. Suppa kjøles fort i små bokser og fryses, eller settes i kjøleskapet og spises innen 2–4 dager." }
  ] },
  { navn: "Skiltet i døra", ferd: [], km: "KM13629", antall: 0, inn: [
    `Lørdag 10. oktober 2026, klokka 9.15. Det står alt sju personer på fortauet. Magnor er den første. Tolle står litt for seg selv, på den andre siden av gata, med hendene i lommene.

Rima legger konvolutten på bakebordet. Hun lar Bastian åpne den, for han har ventet lengst. På arket står det tre ord og ett navn:

> *Mel. Støv. Lunger.*
>
> *Tolle.*

Det blir helt stille.

– Kassaboka, sier Yosef sakte. – Han kjøpte mindre og mindre mel.

– Han var frisk da han var på ferie, sier Vanja.

– Og han står *ute*, sier Márjá. – På alle bildene. Og nå også.

De går over gata sammen, alle tjuefire. Rima går først.

– Hva heter du egentlig, Tolle? spør hun.

Han ser på dem lenge. Så ser han på skiltet.

– Torolf, sier han. – Torolf Vang.`,
    `### Det melet gjorde

– Det begynte høsten 1995, forteller han. – Jeg våknet av at jeg hostet. På jobben ble det trangt i brystet, som om noen satt på det. Søndagene var bra. Jeg trodde jeg manglet noe, så jeg tok tran, C-vitamin og jern. Så var jeg hos søsteren min i tre uker og løp til båten uten å hoste. Klokka fire den første dagen tilbake åpnet jeg en melsekk. Klokka seks satt jeg på trappa og fikk ikke puste.

Legen hadde et navn på det: **bakerastma**.`,
    { f: luftveier(), stor: true, t: "Når en med bakerastma puster inn melstøv, trekker luftveiene seg sammen." },
    `Mel er malt så fint at det svever. Hver gang en baker åpner en sekk eller strør mel på bordet, puster hen inn litt av det. Hos noen begynner **immunforsvaret** etter mange år å tro at proteinene i melstøvet er farlige. Da blir luftveiene trange. Det er den samme feilen som ved matallergi, men her kommer proteinet inn gjennom *lungene* og ikke gjennom magen.`,
    { visste: "Sykdommen er gammel. I 1700 skrev den italienske legen Bernardino Ramazzini en bok om sykdommer folk fikk av jobben sin. Der fortalte han om bakere som ble tungpustet av melstøvet. I dag har bakerier avsug, lokk på eltemaskinene og regler for hvor mye støv det kan være i lufta, og mange bakere bruker maske når de tømmer sekker." },
    `– Men du spiser jo brød! sier Bastian.

– Hver dag, sier Tolle. – Brød støver ikke.

Slik er det for de fleste med bakerastma. Rima og Tolle går begge ut når melposen åpnes, men de har *hver sin* grunn:`,
    { tab: [["", "Rima", "Tolle"], ["Det heter", "cøliaki", "bakerastma"], ["Problemet er", "gluten i magen og tarmen", "melstøv i lungene"], ["Brødskive?", "nei", "ja"], ["Åpen melpose?", "helst ikke, det legger seg på lepper og mat", "nei"], ["Glutenfritt melstøv?", "ja", "vet ikke, best å la være"]], t: "To mennesker, to grunner." },
    `### Hvorfor skiltet ble hengende

– Hvorfor sa du ikke bare at det var stengt? spør Vanja. – For godt?

Tolle drar litt i jakka.

– Fordi jeg mente det. Jeg skulle bare være hjemme til lørdag og bli bra. Da lørdagen kom, var jeg ikke bra. Men jeg tenkte at neste lørdag … Så mente jeg den. Og den neste. I januar begynte jeg som vaktmester på skolen, og jeg tenkte fortsatt på lørdag. Så lenge skiltet hang der, var det ikke slutt.

Han har vasket bakeriet to ganger i året siden. Alltid bakdøra inn, alltid med våt klut. Han har smurt låsen. Men skiltet har han aldri klart å ta ned.

– Og byen? spør Márjá.

– De forsto det nok. Ingen har spurt på tretti år. Det var pent av dem. Men det ble litt stille, også.`,
    { tab: [["Sporet", "Hva det betydde"], ["Han solgte mer, men kjøpte mindre mel", "Han bakte det som ikke støvet: kokos, mandler, poteter"], ["Han sto ute på alle bildene", "Der fikk han puste"], ["Han sluttet å plystre", "Han hadde ikke luft til det"], ["Tran, C-vitamin og jern hjalp ikke", "Han manglet ikke noe. Han fikk for mye av noe"], ["Frisk i ferien, syk etter to timer på jobb", "Det var noe i bakeriet"], ["To skiver brød med ost", "Det var støvet, ikke brødet"]], t: "Alle sporene på én gang. Hvor mange så du?" },
    { tenk: "Se på gjetningen du skrev i kapittel 5. Hva hadde du rett i? Hvilket spor ledet deg nærmest, og hvilket lurte deg?", linjer: 3, svar: "Alle svar er riktige som viser til sporene. Mange blir lurt av at bakeren tok vitaminer, og tenker at han manglet noe." },
    `### Klokka ti

– Vi vasket i går, sier Rima. – Med våt klut. Det har luftet i hele natt, og det er ikke mel i huset. Ikke et gram.

– Jeg vet det, sier Tolle. – Jeg sto her og så på.

– Så da kan du komme inn.

Han går over gata. Ved døra stopper han, løfter skiltet av kroken og blir stående med det i hendene. Merket etter det er helt lyst i treverket. Så gir han skiltet til Vanja, som har den peneste skrifta.`,
    { f: bakside(), t: "Baksiden av skiltet." },
    `Inne henger det et forkle på en krok. Han knyter det bak på ryggen uten å se. Han legger hånda på Bjørnen, slik en klapper en gammel hund, og vrir på bryteren til venstre.

– Tre egg, sier han. – Har vi kokos?`,
    O({ tittel: "Torolfs kokosmakroner", porsjoner: 25, enhet: "makroner", tid: "35 min", ovn: "175 grader", voksen: "ved ovnen", bilde: F.mat("egg", { b: 130 }), ting: [[3, "", "egg"], [1.5, "dl", "sukker"], [250, "g", "kokosmasse"], [1, "ts", "vaniljesukker"], [1, "krm", "salt"]], utstyr: ["bolle", "visp", "sleiv", "to skjeer", "stekebrett", "bakepapir", "rist"], steg: ["Sett ovnen på 175 grader. Legg bakepapir på brettet.", "Visp egg, sukker, vaniljesukker og salt i ett minutt. Det skal bare være blandet og ikke luftig.", "Rør inn kokosen. La blandingen stå i **15 minutter**. Kokosen må drikke seg mett.", "Form topper med to skjeer. Trykk dem litt sammen, så de ikke raser.", "Stek midt i ovnen i 12–14 minutter, til tuppene er gyllenbrune.", "La dem ligge på brettet i 5 minutter. Flytt dem så over på rist."], tips: "Uten mel, melk og nøtter, men med egg. «Hopper du over de femten minuttene, flyter de utover og blir til pannekaker», sier Torolf. Holder i en uke i en tett boks." }),
    `**Tørre?** Da sto de for lenge. De skal være sprø utenpå og myke inni, og de blir fastere når de kjølner. **Flate?** Kokosen fikk ikke tid til å suge.

Klokka er 10.00. Yosef slår opp døra. Det første brettet kommer ut av ovnen akkurat da, og lukten går rett ut på fortauet.

– Der, sier Magnor. – *Der* er lørdagen.

Klokka 14.20 er det tomt for boller. Klokka 14.45 er det tomt for suppe. Folk blir stående likevel. Solvår har tatt på seg forkle uten at noen ba om det, og bak disken får Bastian endelig lov til å ha dårlig tid.

Når den siste kunden er gått, setter de seg på gulvet foran Bjørnen med hver sin makron. Ingen sier noe på en stund.

Da hører de det. Det kommer fra bakerommet, over lyden av vann i vasken. Det er litt rustent til å begynne med.

Noen plystrer.`,
    { f: nyttskilt(), t: "Skiltet som henger der nå." }
  ], oppg: [
    { grad: 1, sp: "Hvorfor kan Tolle spise brød, men ikke være i rommet når melposen åpnes?", linjer: 2, svar: "Det er melstøvet i lufta lungene hans reagerer på. Brødet er bakt og støver ikke." },
    { grad: 3, sp: "Forklar forskjellen på cøliaki og bakerastma. Bruk ordene gluten, støv, tarm og lunger.", linjer: 3, svar: "Ved cøliaki fører gluten i maten til at kroppen skader sin egen tarm. Ved bakerastma reagerer immunforsvaret på melstøv som pustes inn, og luftveiene i lungene blir trange." },
    { grad: 4, sp: "Bakeren prøvde tran, så C-vitamin, så jern. Han merket ingen forskjell. Hvilket forsøk, som han gjorde uten å mene det, ga det beste svaret? Hvorfor?", linjer: 3, svar: "Ferien. Han var borte fra bakeriet i tre uker uten å ta noe, og ble bra. Så kom han tilbake, og ble syk på to timer. Da var det én ting som var forskjellig: om han var i bakeriet eller ikke." },
    { grad: 5, sp: "Du skal starte et bakeri. Skriv fem ting du ville gjort for at de som jobber der, skal ha frisk luft, og for at alle kundene skal kunne stole på maten.", linjer: 7, svar: "For eksempel: avsug over eltemaskinen og lokk på den, tømme sekker rolig, bruke maske, våtvask i stedet for kost, egen plass og eget utstyr til glutenfri bakst, skilt med allergener på alle varer, og faste rutiner for temperatur og hender. En god plan sier både hva og hvorfor." }
  ] },
  { navn: "Slå opp", ferd: [], km: "KM13625 KM13626", antall: 0, inn: [
    `Disse sidene er laget for å ligge åpne på kjøkkenbenken. Få gjerne melflekker på dem.

### Mål`,
    { rad: [{ tab: [["Mål", "Er det samme som"], ["1 krm", "1 ml"], ["1 ts", "5 ml"], ["1 ss", "15 ml = 3 ts"], ["½ dl", "50 ml ≈ 3 ss"], ["1 dl", "100 ml"], ["1 liter", "10 dl"]] }, { tab: [["Mål", "Er det samme som"], ["1 kg", "1000 g"], ["1 hg", "100 g"], ["1 pakke tørrgjær", "1 pakke fersk (50 g)"], ["½ egg", "≈ 2 ss sammenvispet"], ["1 fedd hvitløk", "≈ 1 ts hakket"], ["1 klype", "det du får mellom to fingre"]] }] },
    `### Hva veier én desiliter?`,
    { tab: [["Vare", "1 dl", "Vare", "1 dl"], ["vann, melk", "100 g", "havregryn", "40 g"], ["hvetemel", "60 g", "ris", "80 g"], ["sammalt mel, grovt", "55 g", "tørre linser", "80 g"], ["sukker", "90 g", "rosiner", "60 g"], ["melis", "60 g", "kakao", "40 g"], ["smeltet smør, olje", "90 g", "revet ost", "40 g"], ["sirup, syltetøy", "125 g", "maisstivelse", "50 g"]], t: "Omtrentlige tall. Bruk vekt når det må være nøyaktig." },
    `### Så lenge koker det`,
    { tab: [["Mat", "Tid fra det koker"], ["hele poteter", "20–25 min"], ["poteter i små terninger", "10–12 min"], ["gulrot i skiver", "5–8 min"], ["brokkoli i buketter", "3–4 min"], ["ris (1 del ris, 2 deler vann)", "ca. 20 min"], ["pasta", "se på pakka, ofte 8–12 min"], ["røde linser", "10–20 min"], ["grønne linser", "20–25 min"], ["egg, bløtkokt", "5–6 min"], ["egg, smilende", "6–7 min"], ["egg, hardkokt", "ca. 10 min"]] },
    `### Varme`,
    { rad: [{ tab: [["Mat i ovnen", "Grader"], ["frøknekkebrød", "150"], ["kaker i form", "175"], ["fisk", "180–200"], ["fiskepinner, gratenger", "200–220"], ["boller", "225"], ["scones", "230"], ["pizza", "250"]], t: "Over- og undervarme. Med varmluft tar du ofte 20 grader mindre." }, { tab: [["Midt i maten", "Grader"], ["kylling og annen fugl", "75"], ["kjøttdeig og farse", "75"], ["rester som varmes", "75"], ["grovt brød", "ca. 96"], ["varm mat på buffé", "over 60"], ["kjøleskapet", "4 eller lavere"], ["fryseren", "−18"]], t: "Mål i den tykkeste delen." }] },
    `### Så lenge holder det`,
    { tab: [["Mat", "Kjøleskap", "Fryser"], ["rester av middag", "2–4 dager", "2–3 måneder"], ["kokt ris", "1–2 dager", "1–2 måneder"], ["rå kjøttdeig", "til siste forbruksdag", "2–3 måneder"], ["rå fisk", "1–2 dager", "2–6 måneder"], ["brød", "(bruk brødboks)", "2–3 måneder"], ["egg", "se, lukt og smak etter «best før»", "uten skall, 6 måneder"], ["hummus", "3–4 dager", "2–3 måneder"], ["syltetøy med lite sukker", "ca. 2 uker", "6–12 måneder"], ["eplemos", "ca. 1 uke", "12 måneder"]], t: "Gjelder når maten er kjølt fort og står tett." },
    `### Bytter når noen ikke tåler noe`,
    { tab: [["Uten", "Bytt med", "Husk"], ["melk", "havre- eller soyadrikk, margarin uten melk", "laktosefri er ikke nok ved allergi"], ["egg i kaker", "oppskrift uten egg, som sjokoladekaka i 5B", "egg både binder og hever"], ["gluten", "glutenfri melblanding, ris, mais, poteter", "bare havre merket glutenfri, og eget utstyr"], ["nøtter", "ristede solsikkefrø eller gresskarkjerner", "se etter «spor av»"], ["fisk", "kikerter, bønner eller kylling", "egen panne"], ["kjøtt", "linser, bønner, kikerter", "sjekk buljongen også"]] },
    `### Alle oppskriftene`,
    { tab: [["Middag og suppe", "Hvor", "Bakst og søtt", "Hvor"], ["Kylling og rotgrønnsaker", "1A", "Hjørnebrødet", "1C"], ["Sprø potetbåter", "1B", "Scones på et kvarter", "1C"], ["Hjørnesuppa", "1D", "Ovnspannekake", "1C"], ["Kikertgryte med ris", "2B", "Vaniljekrem", "1D"], ["Ovnslaks", "4A", "Pizzasnurrer", "2A"], ["Linsesalat", "4B", "Skoleboller", "2A"], ["Fiskesuppe", "4B", "Arme riddere", "2C"], ["Fiskepinner", "5C", "Frøknekkebrød", "5A"], ["Bacalao", "6A", "Sjokoladekake", "5B"], ["Bidos", "6C", "Vafler", "5D"], ["**Smått og kaldt**", "", "Flatbrød", "6A"], ["Krutonger og rasp", "2C", "Gáhkku", "6C"], ["Hummus", "3A", "Naan", "6D"], ["Agurksalat", "3A", "Kokosmakroner", "7B"], ["Smørbrød", "3B", "Syltetøy og eplemos", "6B"]], t: "Tallet er kapitlet, og bokstaven er delkapitlet." }
  ], oppg: [
    { grad: 1, sp: "Slå opp: a) Hvor mye veier 3 dl havregryn? b) Hvor varm skal kyllingen være i midten? c) Hvor mange teskjeer er det i 2 ss?", svar: "a) 120 g b) 75 grader c) 6 ts" },
    { grad: 2, sp: "En oppskrift sier 300 g hvetemel, og du har ikke vekt. Hvor mange desiliter tar du?", svar: "300 : 60 = 5 dl." },
    { grad: 3, sp: "En engelsk oppskrift sier 350 °F. Regn om med $C = (F - 32) : 1{,}8$. Hva stiller du ovnen på?", svar: "(350 − 32) : 1,8 ≈ 177. Du stiller den på 175 grader." },
    { grad: 4, sp: "Det er mandag. I kjøleskapet står kokt ris fra lørdag, kikertgryte fra søndag og rå torsk fra i dag. Hva spiser du når? Lag en plan for uka.", linjer: 3, svar: "Risen er på slutten av de to dagene og spises i dag, for eksempel som stekt ris sammen med gryta. Resten av gryta holder til onsdag eller torsdag, eller kan fryses. Torsken tilberedes senest tirsdag, eller fryses med en gang." }
  ] }
  ],
  sam: ["Planlegg **baklengs**: Begynn med når maten skal være ferdig.", "Finn fram, mål og vei **før** du begynner.", "Lag den tryggeste maten **først**, og hold mel og melfritt fra hverandre.", "Kroppen kan reagere på mat vi **spiser** og på støv vi **puster inn**. Det er ikke det samme.", "Et godt skilt gjør at alle kan stole på maten."] }
]);
}
