/* Norsk VG3, kapittel 8: etterkrigstid og samtid (l13-samtid, l13-intertekst, l13-tolke). Se merknaden øverst i norsk-13.js. */
{
const { BLA13, OKER13, ROD13, GRO13, LIL13, GRA13, SV13, nn, p13, r13, c13, t13, ark13, merk13, kjede13, manus13, tid13, soyler13, dor13, dorkort13 } = BOKER["norsk-13"].v;

// Retningene som bånd på en tidslinje
const band13 = (() => { const X = a => 40 + (a - 1945) / 80 * 560, R = [["Etterkrigsmodernisme", 1946, 1968, BLA13, "Hofmo, Vesaas, Hauge"], ["Sosialrealisme", 1970, 1984, ROD13, "arbeid og kvinneliv"], ["Postmodernisme", 1980, 2000, LIL13, "lek med fortellingen"], ["Virkelighetslitteratur", 2004, 2025, GRO13, "Knausgård, Hjorth"], ["Mange stemmer", 2015, 2025, OKER13, "Shakar og flere"]];
  return ark13(640, 300, [1950, 1960, 1970, 1980, 1990, 2000, 2010, 2020].map(a => p13(`M${X(a)} 8 V262`, "none", "var(--linje, #d9d5cc)", 1.4) + t13(X(a), 286, a, { s: 17 })).join("") + R.map(([n, a, b, f, u], i) => { const y = 12 + i * 50, hoyre = a > 1995; return r13(X(a), y, X(b) - X(a), 40, f, 4) + t13(hoyre ? X(a) - 10 : X(b) + 10, y + 18, n, { s: 18, v: 700, a: hoyre ? "end" : "start" }) + t13(hoyre ? X(a) - 10 : X(b) + 10, y + 37, u, { s: 17, a: hoyre ? "end" : "start" }); }).join(""), "Bånd som viser omtrent når retningene var sterkest: etterkrigsmodernisme 1946–1968, sosialrealisme 1970–1984, postmodernisme 1980–2000, virkelighetslitteratur fra 2004 og mange stemmer fra 2015.", 620); })();

(BOKER["norsk-13"].mer = [...(BOKER["norsk-13"].mer || []), () => [{ navn: "Noen på trappa", f: dor13(8), laer: ["å plassere verk fra 1945 til i dag i retninger", "å drøfte litteratur som ligger tett på virkelige mennesker", "å kjenne igjen allusjon, sitat, parodi, pastisj og adaptasjon", "å bygge en tolkning av en novelle fra bunnen av"],
  inn: [`En mann og en kvinne har kjøpt et gammelt hus ved havet. Der skal de være alene sammen. De har ikke kommet lenger enn til veggen utenfor da de begynner å si det: Noen kommer til å komme.

Slik begynner det første skuespillet Jon Fosse skrev, *Nokon kjem til å komme*. Det ble satt opp på Det Norske Teatret i 1996 og er siden spilt over hele verden. Personene heter Han, Ho og Mannen. Mannen er den som solgte dem huset. Han bor like ved.`,
    { f: dorkort13(8, "Huset ved havet", [["Verket", "«Nokon kjem til å komme» (1996)"], ["Vil gjennom", "mannen som eide huset før"], ["Nøkkelen", "at de har ventet på ham hele tida"], ["Du står", "inne, sammen med to som ville være alene"]]), t: "Det åttende dørkortet." },
    `Den som er redd nok for at noen skal komme, har alt sluppet dem inn. Dette kapitlet handler om litteraturen etter 1945. Tekstene er vernet av opphavsretten, så her får du ikke lange utdrag. Du får kart, noen egne tekster i samme tradisjon og metoden du trenger når du åpner bøkene selv.`],
  del: [
    { navn: "Det er noen her fra før", ferd: ["l13-samtid"], km: "KM14237", inn: [
      `### Etter krigen

Våren 1945 var Norge fritt, og mange ville tilbake til hverdagen. For Gunvor Hofmo (1921–1995) fantes den ikke lenger. Kjæresten, den jødiske flyktningen Ruth Maier, var blitt arrestert i Oslo i november 1942 og drept i Auschwitz. I 1946 kom debuten *Jeg vil hjem til menneskene*. Tittelen er en setning fra en som står utenfor. Vil hun inn til de andre, eller vil hun hjem fra en verden der det ikke er mennesker?

Hofmo begynte med rim og fast rytme og gikk mot frie vers. Mange diktere gjorde det samme. *Etterkrigsmodernismen* leter etter et språk for det som ikke lar seg si på den gamle måten. Bildene blir gåtefulle, og det er opp til leseren å binde dem sammen. Ikke alle likte det. I 1953 reiste Arnulf Øverland landet rundt med foredraget «Tungetale fra Parnasset». *Tungetale* er å snakke i ekstase på et språk ingen forstår, og *Parnasset* er dikternes fjell. Striden fikk navnet *tungetaledebatten*.

Her er et dikt i samme tradisjon.`,
      { les: "Etterpå", dikt: true, tekst: `de har malt dørene i hele gata
blått, og et grønt
som ingen hadde før

du kan banke på nå
de svarer
de sier kom inn, sett deg, kaffe

bare øret mitt
står ennå i oppgangen
og teller trinn
som går forbi`, av: "Skrevet for boka i etterkrigsmodernistisk tradisjon" },
      `Krigen er ikke nevnt. Vi skjønner det av øret, som fortsatt lytter etter støvler. *Forbi* var en gang det beste en kunne håpe på.

### Vesaas og Hauge

Tarjei Vesaas (1897–1970) skrev enkelt om det som er vanskelig å si. *Fuglane* (1957) handler om Mattis, som er annerledes og leser tegn i trekket til rugda. *Is-slottet* (1963) handler om to jenter, Siss og Unn, og om et rom av is i en frossen foss. Olav H. Hauge (1908–1994) dyrket epler i Ulvik og skrev noen av de mest leste diktene i Norge. I *Dropar i austavind* (1966) står «Det er den draumen». Forbildene hans var både norske, engelske og kinesiske, og diktene er så nakne at ett eneste bilde må bære alt.`,
      { f: band13, t: "Omtrent når retningene var sterkest. Mange forfattere hører hjemme i flere." },
      `### Romaner som vil forandre noe

I 1970-årene mente mange forfattere at litteraturen skulle være et redskap i klassekampen. *Sosialrealismen* skildrer streiker, fabrikker og kjøkkenbenker, og språket skal alle forstå. Kvinnelige forfattere viste at hverdagen også er politisk. Kjartan Fløgstad skrev om en industribygd i *Dalen Portland* (1977), men med skrøner, slang og høy litteratur om hverandre. Herbjørg Wassmo ga ut *Huset med den blinde glassveranda* i 1981, om Tora, som vokser opp som «tyskerunge» på ei øy i nord og blir misbrukt av stefaren. Boka gir stemme til et barn ingen ser.

### Romaner som vet at de er romaner

*Postmodernismen* leker med selve fortellingen. Personer snakker til forfatteren, krim blandes med eventyr og reklame, og en roman kan ha tre slutter. Når en tekst gjør oppmerksom på at den er diktning, heter det *metafiksjon*. Jan Kjærstads *Homo falsus* (1984) er et kjent norsk eksempel.

### Er det sant?

Per Pettersons *Ut og stjæle hester* (2003) er stillferdig realisme om en far, en sønn og en sommer i 1948. Den bruker minnet som forteller. Andre gikk lenger. Karl Ove Knausgårds *Min kamp* (seks bind, 2009–2011) har en forteller med samme navn som forfatteren og mange familiemedlemmer med sine egne navn. Vigdis Hjorths *Arv og miljø* (2016) handler om en arvestrid og en anklage om overgrep. Familien kjente seg igjen og protesterte, og en søster ga ut en egen roman som svar. På norsk kalles dette *virkelighetslitteratur*. I forskningen heter det gjerne *autofiksjon*.`,
      { tab: [["Et argument for", "Et argument imot"], ["Forfatteren har rett til sitt eget liv, og andre mennesker er en del av det.", "De andre har ikke bedt om å være med, og kan ikke svare i samme form."], ["Leseren får tilgang til erfaringer som ellers ville vært tause.", "Leseren leter etter fakta og glemmer å lese litteratur."], ["Det står *roman* på omslaget.", "Alle vet hvem det gjelder."]], t: "Striden om virkelighetslitteratur. Ingen av sidene har hele svaret." },
      `### Nye stemmer

Zeshan Shakars *Tante Ulrikkes vei* (2017) følger to gutter på Stovner i Oslo, Mo og Jamal. De svarer på en undersøkelse om ungdom i drabantbyen, den ene skriftlig og den andre på lydopptak. Mo skriver seg inn i storsamfunnet, og Jamal faller utenfor. Språket er selve handlingen. Det bruker kunnskapen du fikk i kapittel 4. Oliver Lovrenski (født 2003) fikk Bokhandlerprisen for *Da vi var yngre* (2023), også den skrevet i et språk rett fra ungdommen i Oslo.

Og Jon Fosse (født 1959) skriver videre på nynorsk. Debuten het *Raudt, svart* (1983). I *Naustet* (1989) kretser en mann med uro rundt et møte med en gammel venn. Setningene går i ring, og det viktigste ligger i pausene. I 2023 fikk han Nobelprisen i litteratur.` ],
      oppg: [
        { grad: 2, sp: `Hvilken retning? a) En roman om renholdere som organiserer seg, skrevet for å bli lest på arbeidsplassen. b) En roman der hovedpersonen klager til forfatteren på sin egen slutt. c) En roman der fortelleren har forfatterens navn, og broren går til avisa.`, svar: `a) sosialrealisme b) postmodernisme (metafiksjon) c) virkelighetslitteratur` },
        { grad: 3, sp: `Forklar tittelen *Jeg vil hjem til menneskene* på to måter. Hvor står jeget i hver av dem?`, svar: `1) Jeget står utenfor fellesskapet og vil inn. 2) Jeget er i en umenneskelig virkelighet og vil tilbake til en verden der mennesker finnes. I den første er døra stengt av de andre, i den andre av det som har skjedd.` },
        { grad: 4, sp: `Skriv et forsvar for vanskelige dikt på 150–200 ord til en som sier det samme som Øverland. Bruk «Etterpå» eller et dikt du kjenner.`, svar: `Gode poeng: Noen erfaringer er uklare, og et klart dikt ville lyve om dem. Leseren får en jobb og dermed en plass. Innrøm noe: Uklarhet kan også være slurv. Forskjellen er om bildene tåler å bli spurt ut.` },
        { grad: 5, sp: `Drøft: Har en forfatter rett til å skrive om familien sin? Skriv en tekst på 300–400 ord med tese, minst to argumenter på hver side og en konklusjon som sier hva som eventuelt ville fått deg til å skifte mening.`, svar: `Et svært godt svar skiller mellom det juridiske, det etiske og det litterære. Det kan for eksempel spørre om det spiller en rolle hvem som har makt i familien, om den omtalte er et barn, og om boka ville vært svakere uten. Navngi verket du bruker, og skill mellom det som står i romanen, og det som er skrevet om den.` }
      ], antall: [1, 1, 1, 1, 1] },
    { navn: "Noe du har hørt før", ferd: ["l13-intertekst"], km: "KM14237", inn: [
      `Ingen tekst er først i rommet. *Intertekstualitet* er forbindelsene mellom tekster. Noen er med vilje, andre oppstår hos leseren. Den eldre teksten kaller vi *forbildet* eller *interteksten*.`,
      { tab: [["Form", "Hva det er", "Eksempel"], ["Sitat", "ordrett gjengivelse, gjerne med anførselstegn eller som motto", "et kapittel åpner med to linjer av Wergeland"], ["Allusjon", "indirekte hentydning", "en kafé heter «Den siste nattverd»"], ["Parodi", "etterligning som overdriver, så vi ler", "Wessel: tragedie om et bryllup som mangler et par strømper"], ["Pastisj", "etterligning uten å gjøre narr", "et nytt eventyr med tretall og «Det var en gang»"], ["Adaptasjon", "teksten blir laget om til en annen form", "en roman blir film eller tegneserie"]], t: "Fem former. Grensene er ikke alltid skarpe." },
      `### Hvem har nøkkelen til en allusjon?

En allusjon er et blunk. Den som kjenner forbildet, får en ekstra mening. Den som ikke gjør det, merker kanskje bare at noe er rart. Derfor lønner det seg å kunne noen tekster godt. Her er en liten tekst med fem dører.`,
      { f: merk13(`Naboene i sjette hadde satt en gave utenfor døra: et digert skap med rød sløyfe. «Det er tyngre enn et skap skal være», sa moren. [1] De bar det inn likevel. Dyrene kom i heisen, to av hvert slag, og ute øste det. [2] Faren gikk foran i trappa. På fjerde avsats snudde han seg for å se om hun kom etter, og da slukte mørket henne. [3] Alle roste utsikten. Bare den minste sa at det var en vegg. [4] «Slik er det å være nybygger», sa faren og satte spaden i blomsterkassa. [5]`, ["Den trojanske hesten: en gave med fiender inni.", "Noas ark.", "Orfeus, som mistet Evrydike da han snudde seg.", "*Keiserens nye klær*: Bare barnet sier det.", "*Markens Grøde*: Isak rydder jord."], { tittel: "Innflytting" }), t: "Fem allusjoner i en egen tekst.", stor: true },
      { tab: [["Forbildet", "Det alle husker"], ["*Trymskvida*", "Tor kler seg ut som brud for å få tilbake hammeren."], ["*Jeppe paa Bierget* (1722)", "En bonde våkner i baronens seng og tror han er baron."], ["*Peer Gynt* (1867)", "Rittet på reinsbukken og løken uten kjerne."], ["Myten om Ikaros", "Han flyr for nær sola, og vingene smelter."], ["*Håvamål*", "Alt dør, bare ettermælet lever."]], t: "Fem til som ofte dukker opp i norske tekster." },
      `### En dør som ble slått igjen

*Et dukkehjem* er blant de tekstene som er blitt svart på flest ganger. Se hva fire forfattere har gjort.`,
      { f: tid13(1875, 2025, [[1879, "1879|Ibsen:|Et dukkehjem", ROD13, 1, 14], [1884, "1884|Strindberg:|«Ett dockhem»", BLA13, -1, 18], [1979, "1979|Jelinek:|Hva hendte etter …", LIL13, 1, -8], [2017, "2017|Hnath:|Part 2", GRO13, -1, -4]], { alt: "Tidslinje: 1879 Ibsens Et dukkehjem, 1884 Strindbergs novelle Ett dockhem, 1979 Jelineks skuespill om hva som hendte etter at Nora forlot mannen, 2017 Lucas Hnaths A Doll's House, Part 2.", h: 226, m: 110 }), t: "Ett stykke og tre svar." },
      `*Ibsen selv* skrev en ny slutt til en tysk oppsetning i 1880, for skuespilleren nektet å gå fra barna. *August Strindberg* svarte med en novelle i 1884. Den møter du i 8D. I et skuespill fra 1979 lar den østerrikske forfatteren *Elfriede Jelinek* Nora ta jobb på en fabrikk. Tittelen kan oversettes *Hva som hendte etter at Nora hadde forlatt mannen sin, eller Samfunnenes støtter*. Den spiller altså på to Ibsen-stykker på en gang. Og i 2017 kom *A Doll’s House, Part 2* av amerikaneren *Lucas Hnath* på Broadway. Det begynner femten år etter at det forrige sluttet. Det banker på døra.

### Tre spørsmål

Når du finner en intertekst, er arbeidet bare halvgjort. Spør:

- *Hva er likt?* Personer, handling, form, enkeltord?
- *Hva er endret?* Det er her meningen ligger. Hvem har fått stemme som ikke hadde det før?
- *Hva gjør det med begge?* En ny tekst kan endre hvordan vi leser den gamle.

Parodien kan være en hyllest, for ingen gidder å parodiere noe ukjent. En adaptasjon er alltid en tolkning, for noen må velge hva som blir borte. Og en pastisj kan være så god at bare årstallet røper den.

### Slik skriver du om det

Unngå å gjøre avsnittet til en jakt på funn. «Her er en allusjon til Noas ark» er en oppdagelse, ikke en analyse. Ta med det som endrer lesningen: «Dyrene i heisen spiller på Noas ark. Hos Noa er båten en redning. Her er den en boligblokk, og ingen har spurt om det kommer en regnbue.» Først da får allusjonen en oppgave.

Er du usikker på om en likhet er ment, sier du det. «Trolig» og «kan minne om» er ærlige ord. En intertekst trenger ikke være planlagt av forfatteren for å ha virkning på leseren, men du må vise hvor i teksten du ser den. Pass også på det motsatte. En dør som smeller, er ikke Nora hver gang. Noen ganger er det trekk.

Også sjangrer kan være intertekster. Den som begynner med «Det var en gang», har lovet oss tre prøver og en god slutt. Holder ikke teksten løftet, er det bruddet som betyr noe. Slik arbeider mange samtidsromaner: De låner krimmens spørsmål om hvem som gjorde det, og lar være å svare.` ],
      oppg: [
        { grad: 2, sp: `Hvilken form? a) «Det var en gang en sønn som hadde så lang wifi-kode at den aldri tok slutt.» b) En barokksalme skrevet i dag, til bruk i en begravelse. c) *Sult* som tegneserie.`, svar: `a) Parodi (eller lek med allusjon til eventyret) b) Pastisj c) Adaptasjon` },
        { grad: 3, sp: `«Hun smalt igjen døra, og et helt dukkehjem falt sammen bak henne.» Bruk de tre spørsmålene på setningen.`, svar: `Likt: en kvinne, en dør, et ekteskap eller et hjem. Endret: Hjemmet faller sammen, mens det hos Ibsen blir stående med Helmer i. Virkning: Den som bryter ut, får ansvaret for ruinen. Det kan få oss til å spørre hvem som var bærebjelken i det første hjemmet.` },
        { grad: 4, sp: `Skriv en tekst på 150–200 ord med minst tre allusjoner til verk i denne boka. Bytt med en medelev, som skal finne dem og forklare hva de gjør.`, svar: `Allusjonen skal virke også for den som ikke ser den. Mulige kilder: kroken på døra i «Karen», kravsmannen, skibbolet, dørvakta hos Kafka, landet som ikke er, Nr. 13 og handa på døralåsen. Forklaringen bør si mer enn hvor den kommer fra.` },
        { grad: 5, sp: `Skriv åpningen på ditt eget «Part 2» til et verk du har lest i år, 250–350 ord. Legg ved et avsnitt der du forklarer hva du har beholdt, endret og svart på.`, svar: `Sterke svar velger noe det første verket lot ligge: en biperson, et sted, en gjenstand. Forklaringen bør bruke fagordene (intertekst, forbilde, adaptasjon, pastisj) og si hvordan den nye teksten får oss til å lese den gamle på nytt.` }
      ], antall: [1, 1, 1, 1, 1] },
    { navn: "Det er bare meg", ferd: ["l13-tolke"], km: "KM14237 KM14239", inn: [
      `Du kan navn, årstall og begreper. På eksamen får du likevel en tekst du aldri har sett. Da er det bare deg og den. Les denne to ganger før du går videre.`,
      { les: "Det er bare meg", tekst: `Jeg ringer på selv om jeg har nøkkel. Hun liker det best sånn. Da får hun tid til å rette på håret.

«Hvem er det?»

«Det er bare meg.»

Det skraper i lenka. Døra går opp på gløtt. Et øye, en hånd, lukta av grønnsåpe.

«Jaså», sier hun. «Er du kommet for å lese av måleren?»

Forrige søndag var jeg fra kirken. Søndagen før var jeg broren min, og det var verre, for da ble hun så glad.

«Ja», sier jeg. «Måleren.»

Hun slipper meg inn. Jeg går til sikringsskapet og ser på tallene. Bak meg setter hun over kaffe, to kopper. Den ene er min, den med ankeret, og hun setter den der den alltid har stått, uten å se på den.

«Du har kalde hender», sier hun når hun gir meg koppen. «Det hadde sønnen min også.»`, av: "Novelle, skrevet for boka" },
      { les: "Det er bare meg, slutten", tekst: `«Har du hørt fra ham?»

Hun tenker seg om. Ute i oppgangen tennes lyset, noen går forbi, det slukner.

«Han har nøkkel», sier hun. «Men han ringer på.»

Vi drikker. Jeg skriver et tall på baksida av en kvittering og legger den på benken, for orden skal det være. Det ligger fire der fra før.

I gangen holder hun meg i ermet.

«Kom igjen neste måned», sier hun. «Så skal jeg ha åpnet før du rekker å ringe.»

Jeg går ned en etasje og blir stående. Så hører jeg henne legge på lenka, og like etter ta den av igjen.` },
      `### Første trinn: observasjoner

Skriv ned det som står der, ikke det du tror. Ti korte linjer holder. *Han har nøkkel, men ringer på. Koppen med ankeret er hans. Hun setter den fram uten å se. Fire kvitteringer. Lenka blir lagt på og tatt av.* Merk det som gjentar seg, det som er rart, og det som står først og sist.

### Andre trinn: påstander

Sett to observasjoner sammen. Koppen og replikken om kalde hender peker samme vei: *Noe i henne kjenner ham igjen.* Kvitteringene viser at han har lest av måleren før: *Han spiller en rolle, og det er blitt en vane.* En påstand skal kunne begrunnes med noe i teksten, og noen skal kunne være uenige.

### Tredje trinn: tolkning

Hva handler novellen om, ut over handlingen? En mulighet er at den handler om å miste navnet sitt hos den som ga deg det, og bli i rommet likevel. En annen er at den handler om løgn. Sønnen sier ja til å være en annen, og vi må spørre hvem han skåner.`,
      { f: kjede13("Fra tekst til tolkning", [["Observasjon", "Hun setter|fram koppen|uten å se.", BLA13], ["Påstand", "Hendene|husker det|hodet mister.", GRO13], ["Tolkning", "Å høre til|er noe annet|enn å bli|gjenkjent.", LIL13]]), t: "Tre trinn. Hopper du over det midterste, ser tolkningen ut som gjetning." },
      { eks: `Bygg et tolkningsavsnitt om lenka`, los: ["*Observasjon:* «Så hører jeg henne legge på lenka, og like etter ta den av igjen.» Lenka er også med i begynnelsen.", "*Fagbegrep:* Lenka er et *motiv* som rammer inn novellen. Avslutningen er åpen.", "*Påstand:* Den første bevegelsen er vane, den andre er et valg.", "*Tolkning:* Hun har lovet å ha åpnet før han ringer. Når hun tar av lenka, holder hun løftet, selv om hun ikke vet hvem hun har gitt det til.", "*Motlesning:* Hun kan ha glemt at hun nettopp låste. Teksten avgjør det ikke, og det gjør slutten både trøstende og vond."] },
      `### Hvor går grensen?

En tolkning kan være dristig. Den kan ikke være løsrevet. Test den med tre spørsmål. *Har den støtte flere steder?* Én detalj er en idé, tre er et argument. *Må den overse noe?* Hvis du mener at moren later som, må du forklare hvorfor hun ble så glad for broren. *Gjør den teksten rikere?* «Sikringsskapet er et symbol på strøm» er sant og ubrukelig.

Vær forsiktig med å stille diagnose. Ordet *demens* står ikke i novellen. Du kan skrive at moren har mistet hukommelsen, og vise hvor. Men teksten har valgt å la ordet være, og det sier noe om hvordan sønnen ser henne. En tolkning bør spørre hvorfor noe *ikke* står der.

### Samme metode, ulike retninger

Når du får en ukjent tekst, hjelper det å spørre hvilken tradisjon den snakker med. Er miljøet nøyaktig og arven tung, tenk naturalisme. Er fortelleren nervøs og sprangete, tenk Hamsun. Er ansiktene i rulletrappa mange og navnløse, tenk modernisme. Snakker en romanperson til forfatteren sin, tenk metafiksjon. Men retningen er et spørsmål til teksten, ikke svaret. «Novellen er realistisk» forteller ingen hvorfor lenka blir tatt av.` ],
      oppg: [
        { grad: 2, sp: `Observasjon eller påstand? a) «Det ligger fire kvitteringer der fra før.» b) «Sønnen er ensom.» c) «Moren spør om han skal lese av måleren.»`, svar: `a) observasjon b) påstand c) observasjon. Påstanden b) trenger støtte, for eksempel at han blir stående en etasje ned og lytter.` },
        { grad: 3, sp: `Tittelen er «Det er bare meg». Vis hvordan ordet *bare* får minst to betydninger.`, svar: `Til vanlig betyr det «ta det med ro, det er ingen fremmed». Her er han nettopp fremmed for henne. *Bare* kan også bety at han er lite: Han er ikke broren, som gjorde henne glad. Til slutt kan det bety at *han* er alt som er igjen.` },
        { grad: 4, sp: `Skriv den beste motlesningen du kan: at moren hele tida vet hvem han er. Bruk 120–160 ord og minst tre belegg.`, svar: `Mulige belegg: koppen uten å se, «Det hadde sønnen min også», «Han har nøkkel. Men han ringer på», som beskriver nettopp det som skjedde. Da er det hun som skåner ham, ved å la ham slippe å være sønn av en som glemmer. Gleden over broren er vanskeligst å forklare, og et godt svar nevner det.` },
        { grad: 5, sp: `Skriv en tolkning av novellen på 600–800 ord med tese. Ta med minst én motlesning og én sammenligning med en annen dør i boka.`, svar: `Mulig tese: «Novellen viser at kjærlighet kan være å ringe på selv om en har nøkkel.» Naturlige sammenligninger: «Nøkkelen under steinen» (kapittel 6), der den låste døra er en melding, eller Kafkas dørvakt, som vokter en inngang bare for én. Kontroller at hvert avsnitt går fra observasjon til tolkning, og at slutten sier mer enn begynnelsen.` }
      ], antall: [1, 1, 1, 1, 1] },
    { navn: "Test deg selv: Kapteinen leser Ibsen", km: "KM14237 KM14239", inn: [
      `August Strindberg (1849–1912) ga ut novellesamlingen *Giftas* i 1884. I novellen «Ett dockhem» er en svensk sjøkaptein og kona Gurli lykkelig gift. Så får Gurli en ny venninne, Ottilia. En dag får kapteinen en bok i posten fra Gurli, og hun vil at han skal svare på om ekteskapet deres har vært et riktig ekteskap. Boka er *Et dukkehjem*. Han kaller seg Pall.`,
      { les: "Fra «Ett dockhem»", tekst: `Ett Dockhem! Ja! Vad mer! Hans hem hade varit som ett litet fint dockhus och hans lilla hustru hade varit hans lilla docka och han hade varit hennes stora docka. De hade lekt sig fram över livets vassa makadamiserade väg, och de hade varit lyckliga! Vad fattades dem då? Vad var det för orätt begånget? Han måste se efter, alldenstund det stod att läsa i den där boken.

På tre timmar hade han läst den! Men hans förstånd stod stilla. Vad rörde detta honom och hans hustru! Hade de förfalskat växlar? Nej! Hade de icke älskat varandra? Jo! – Han stängde in sig i kajutan och läste om boken; och han prickade med blått och rött och när det led mot morgonen satte han sig ner att skriva till sin hustru.`, av: "August Strindberg, 1884, etter Samlade skrifter, bind 14, på runeberg.org" },
      { les: "Fra brevet hans", tekst: `§ 7. Nora var en tossa förut, det förnekar hon inte själv.

§ 8. Alla garantier för att de hädanefter skola draga jämnare föreligga ju: han har ångrat sig och vill bättra sig; hon också! Bon! Se här labben, och så börja vi om igen! Lika barn leka bra! Hugget som stucket. Du var ett nöt och jag uppförde mig som en oxe! Du, lilla Nora, var illa uppfostrad, jag mitt gamla as hade inte bättre lärt. Beklaga oss båda! Kasta ruttna ägg efter våra uppfostrare, men slå inte bara mig i skallen. Jag är, fastän jag är man, lika oskyldig som du! Kanske litet oskyldigare, ty jag gifte mig av kärlek, du av ekonomi! Låt oss därför vara vänner och tillsammans lära våra barn av den dyra lärdom livet givit oss!` },
      `*Orätt*: urett. *Alldenstund*: siden. *Förfalskat växlar*: skrevet falske gjeldsbrev, slik Nora gjør. *Prickade*: satte merker. *Tossa*: tosk. *Hädanefter*: heretter. *Draga jämnare*: trekke bedre sammen, som et par hester. *Labben*: neven. *Hugget som stucket*: hipp som happ. *Nöt* og *oxe*: fe og okse. *Fastän*: selv om.

### Før du svarer

Dette er en leser som svarer på en bok. Han er morsom, han er grundig, og han tar den personlig. Legg merke til hvem han skriver til. I § 8 slutter han å skrive *om* Nora og begynner å si *du* til henne. Et øyeblikk er han Helmer, og han er en Helmer som ber om unnskyldning.

Det er lett å tro at kapteinen er Strindberg. Forfatteren likte ikke stykket, og det er kjent. Men en novelle har en forteller, og kapteinen er en person i den. Når han leser med blå og rød blyant og skriver paragrafer, gjør teksten også litt narr av ham. Undersøk derfor to ting hver for seg: Hva mener kapteinen om *Et dukkehjem*? Og hva viser novellen oss om måten han leser på?

Spør til slutt hva han *ikke* kommenterer. I stykket sier Nora at hun først og fremst er et menneske. Står det noe om det i brevet?`,
      { tab: [["Stemme", "Hva den gjør", "Hvor du ser det"], ["Kapteinen", "leser stykket som et angrep på sitt eget hjem", "brevet, paragrafene og utropene"], ["Fortelleren", "følger kapteinen tett og låner ordene hans", "«Hans hem hade varit som ett litet fint dockhus»"], ["Forfatteren", "bygger hele situasjonen: sjøen, avstanden, boka i posten", "at vi følger kapteinen og ikke Gurli"]], t: "Tre stemmer som er lette å blande sammen." },
      `Fortelleren sier *han*, men ordvalget er kapteinens. Det kalles *fri indirekte tale*. Tankene til en person glir inn i fortellerens setninger uten anførselstegn og uten «tenkte han». Bruk begrepet når du skal vise at teksten både har sympati med kapteinen og smiler av ham. Se for eksempel på utropet «Ett Dockhem! Ja! Vad mer!».`,
      { snakk: `Kapteinen leser som om stykket handler om hans eget ekteskap. Er det en feil måte å lese på, eller er det slik all litteratur blir lest? Husk hva Ibsen sa om lesere i 7F.` } ],
      oppg: [
        { grad: 1, sp: `Hvordan er forholdet mellom kapteinen og kona beskrevet før boka kom? Finn ordene.`, svar: `De har lekt seg fram og vært lykkelige. Hun var hans lille dukke, og han var hennes store. Bildet er gjensidig, i motsetning til hos Ibsen.` },
        { grad: 2, sp: `Hvilken form for intertekstualitet er dette? Nevn minst to, med begrunnelse.`, svar: `Tittelen er en allusjon og nesten et sitat. Boka blir omtalt direkte, så stykket er til stede i handlingen. Brevet kan leses som parodi på en litteraturkritiker, og hele novellen er et motsvar til forbildet.` },
        { grad: 3, sp: `Kapteinen skriver: «Jag är, fastän jag är man, lika oskyldig som du!» Er det en innrømmelse, et argument eller begge deler? Bruk retoriske begreper.`, svar: `Begge deler. Han innrømmer at han har oppført seg dårlig, og flytter så skylda til oppdragelsen. Tonen gir ham god etos. Men «Kanske litet oskyldigare» tar tilbake halvparten: Han giftet seg av kjærlighet, hun av økonomi. Han spør ikke hvorfor en kvinne måtte tenke på økonomi.` },
        { grad: 4, sp: `Skriv svaret fra Gurli eller fra Nora, på norsk, 150–200 ord. Ta kapteinen på alvor før du svarer ham.`, svar: `Et godt svar gir ham rett i noe (barna, humoren, at begge er formet av oppdragelsen) og peker på det han hopper over. Han regner opp hvem som har skylda, mens hun snakket om hvem hun er. Tonen kan gjerne være like muntlig som hans.` },
        { grad: 5, sp: `Sammenlign synet på ekteskapet i «Ett dockhem» og *Et dukkehjem* (kapittel 1). Skriv 400–600 ord med tese, og drøft om novellen er et angrep på stykket, en lesning av det eller begge deler.`, svar: `Mulige punkter: dukkebildet (gjensidig eller ensidig), skyld (fordelt eller forklart med lover og oppdragelse), løsning (begynne på nytt eller gå) og form (brev med vitser eller et oppgjør ved et bord). Svært gode svar skiller mellom Strindberg, fortelleren og kapteinen.` }
      ] }
  ],
  sam: ["Etterkrigsmodernismen lette etter et språk for det som ikke kunne sies på den gamle måten.", "Sosialrealismen ville forandre samfunnet, postmodernismen viste fram fortellingen, og virkelighetslitteraturen visker ut grensen til livet.", "Intertekstualitet: Finn forbildet, og spør hva som er endret.", "Observasjon, påstand, tolkning. Ikke hopp over det midterste.", "En god tolkning har støtte flere steder og tåler en motlesning."],
  samf: kjede13("Tre spørsmål til en intertekst", [["Likt?", "person, form,|enkeltord", BLA13], ["Endret?", "Hvem har fått|stemme?", ROD13], ["Virkning?", "Leser du den|gamle på nytt?", GRO13]])
}]]);
}
