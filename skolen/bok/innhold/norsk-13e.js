/* Norsk VG3, kapittel 5: nyrealisme, modernisme og sammenligning (l13-modernisme, l13-tradisjoner, s13-litterar-sammenligning). Se merknaden øverst i norsk-13.js. */
{
const { BLA13, OKER13, ROD13, GRO13, LIL13, GRA13, SV13, nn, p13, r13, c13, t13, ark13, merk13, kjede13, manus13, tid13, merket13, dor13, dorkort13 } = BOKER["norsk-13"].v;

// Parallell og punktvis oppbygning: klosser for tekst A og B
const bygg13 = (() => { const k = (x, y, b, f, s) => r13(x, y, b, 44, f, 4) + t13(x + b / 2, y + 28, s, { s: 17, v: 700, f: "#fff" });
  return ark13(640, 300, t13(150, 26, "Parallell", { s: 20, v: 700 }) + t13(490, 26, "Punktvis", { s: 20, v: 700 }) +
    k(20, 44, 260, BLA13, "Alt om tekst A") + k(20, 98, 260, BLA13, "Mer om tekst A") + k(20, 152, 260, ROD13, "Alt om tekst B") + k(20, 206, 260, GRA13, "Likheter og forskjeller") +
    [["Stedet", 44], ["Vi og jeg", 98], ["Lyset", 152]].map(([s, y]) => t13(352, y + 28, s, { s: 17, a: "start", v: 700 }) + k(440, y, 85, BLA13, "A") + k(533, y, 85, ROD13, "B")).join("") + k(352, 206, 266, GRA13, "Hva betyr det?") + t13(150, 282, "Leseren må huske A", { s: 17 }) + t13(485, 282, "Leseren ser A og B sammen", { s: 17 }), "To måter å bygge en sammenligning på. Parallell: først alt om tekst A, så alt om tekst B, så likheter og forskjeller. Punktvis: hvert avsnitt tar ett punkt og viser det i begge tekstene, og til slutt kommer hva det betyr.", 620); })();

const N13A = `De spør hvor Nr. 13 er – vår kjære gamle gård?
Den ligger inni gaten her, hvor nummer «13» står,
og De kan se hvor svær den er, så langt kvartalet når.

Den største gård i gaten, men det finnes mange fler
i andre gater her i byen, hvis De bare går og ser –
skjønt ingen er så mørk og svart som Nr. 13 mer.`;
const N13B = `Og langt på natten lyder Nr. 13’s egen sang.
Den er så høi og munter, men den har en underklang
av redsel for den morgendag som ligger alt på sprang.
[…]
Men ennu våker nogen. Det er ganske unge menn,
som bøiet over bøker leter drømmen frem igjen,
slik den engang strålte om en vismanns gyllne penn!

Denne drøm som natten avler og som dagen slår ihjel,
om Atlantis, Utopia – om en bedre lodd og del
enn et liv, hvor andre eier selv ens hjerte og ens sjel.

Og det raser i de unges bitre hjerte: Våk og lær,
at du klart og nært og koldt igjennem drømmens gyllne skjær
ser veien til et land, hvor Nr. 13 ikke er!`;

(BOKER["norsk-13"].mer = [...(BOKER["norsk-13"].mer || []), () => [{ navn: "Nr. 13", f: dor13(5), laer: ["å forklare hva nyrealisme, modernisme og kampdiktning er", "å sammenligne synet på menneske, natur og samfunn i to tradisjoner", "å drøfte forholdet mellom et liv og et verk", "å sammenligne to tekster punkt for punkt"],
  inn: [`Noen har stoppet på gata og spurt om veien, og en av beboerne svarer. Han er høflig, han sier *De*, og han er litt mer stolt enn du hadde ventet.`,
    { les: "Nr. 13, åpningen", dikt: true, tekst: N13A, av: "Rudolf Nilsen: På gjensyn (1926), etter utgaven på bokselskap.no" },
    `En *gård* er her en bygård med leiligheter. Rudolf Nilsen (1901–1929) vokste opp på østkanten i Kristiania, og en av adressene hans, Heimdalsgata 26, var modell for diktet. Der viser han oss rundt: gamle Dal med den halve lungen, Kalsen med fiolinen, jomfru Olsen som er mot alkohol, og smukke Olga i trappa om natta. «Det finnes mange fler i andre byer her på jord», sier han. Tretten er et husnummer og en skjebne.

Da diktet sto på trykk i 1926, var det snart femti år siden Nora gikk, og Sigrid Undset hadde noen år før gjort seg ferdig med *Kristin Lavransdatter*. I Finland var en svenskspråklig dikter død, og et av hennes siste dikt hadde kommet ut året før. Det handler også om veien til et land. Diktene er skrevet i samme tiår, og de ser ut som om de kommer fra hver sin planet.`,
    { f: dorkort13(5, "Porten i Nr. 13", [["Verket", "«Nr. 13» av Rudolf Nilsen (1926)"], ["Vil gjennom", "du, inn på besøk, og de unge, ut for godt"], ["Nøkkelen", "«andre eier selv ens hjerte og ens sjel»"], ["Du står", "på gata og blir vist rundt"]]), t: "Det femte dørkortet." }],
  del: [
    { navn: "To spor etter 1900", ferd: ["l13-modernisme"], km: "KM14237 KM14238", inn: [
      `### Nyrealismen

Omkring 1905 var folk trøtte av nerver og stemninger, akkurat som de femten år før hadde vært trøtte av problemer. En ny generasjon ville skrive brede, troverdige romaner om arbeid, slekt og moral. Det er blitt kalt *nyrealismen*. Handlingen er kronologisk, og personene blir formet av valgene sine. Mange av forfatterne kom fra andre steder og andre samfunnslag enn embetsmennenes sønner.`,
      { tab: [["Forfatter", "Verk å kjenne", "Hva handler det om?"], ["Sigrid Undset (1882–1949)", "*Kristin Lavransdatter* (1920–22), *Olav Audunssøn i Hestviken* (1925)", "Mennesker i middelalderen som må leve med valgene de tar. Nobelprisen i 1928."], ["Olav Duun (1876–1939)", "*Juvikfolke* (1918–23), *Medmenneske* (1929)", "En slekt i Namdalen i seks bind. Så Ragnhild, som dreper for å stanse det onde."], ["Knut Hamsun (1859–1952)", "*Markens Grøde* (1917)", "Isak rydder jord og bygger gard. Nobelprisen i 1920."], ["Cora Sandel (1880–1974)", "*Alberte og Jakob* (1926)", "En ung kvinne i en nordnorsk by fryser, ute og inne."]], t: "Fire nyrealister. Duun skrev på nynorsk." },
      `Undset, Duun og Hamsun er tre svar på det samme spørsmålet: Hva bærer et menneske når alt forandrer seg? Undset svarer *samvittigheten*, Duun svarer *de andre*, og Hamsun svarer *jorda*.

### Modernismen

I de samme årene skjedde det noe annet, først i Europa. Byene vokste, Freud skrev om det ubevisste, og fra 1914 døde millioner av soldater i en krig ingen kunne forklare meningen med. Mange kunstnere mente at en verden i biter ikke kunne beskrives i hele, ordnede fortellinger. Formen måtte vise det. *Modernisme* er samleordet for denne kunsten: frie vers, brå klipp, uventede bilder, et jeg som ikke henger sammen, og ingen som forklarer.

I Norge kom modernismen seint. Obstfelder, *Sult* og enkelte dikt av Kristofer Uppdal pekte framover. Men de fleste lyrikerne holdt på rim og fast rytme helt til etter 1945. *Jord og jern* (1933) av Rolf Jacobsen er det store unntaket, med sine maskiner, skinner og master. Vil vi se modernismen tidlig i Norden, må vi til Finland.

Edith Södergran (1892–1923) skrev på svensk. Hun fikk påvist tuberkulose som sekstenåring, mistet formuen under den russiske revolusjonen og døde i en grenselandsby 31 år gammel. Dette diktet kom ut to år etter at hun døde.`,
      { les: "Landet som icke är", dikt: true, tekst: `Jag längtar till landet som icke är,
ty allting som är, är jag trött att begära.
Månen berättar mig i silverne runor
om landet som icke är.
Landet, där all vår önskan blir underbart uppfylld,
landet, där alla våra kedjor falla,
landet, där vi svalka vår sargade panna
i månens dagg.
Mitt liv var en het villa.
Men ett har jag funnit och ett har jag verkligen vunnit –
vägen till landet som icke är.

I landet som icke är
där går min älskade med gnistrande krona.
Vem är min älskade? Natten är mörk
och stjärnorna dallra till svar.
Vem är min älskade? Vad är hans namn?
Himlarna välva sig högre och högre,
och ett människobarn drunknar i ändlösa dimmor
och vet intet svar.
Men ett människobarn är ingenting annat än visshet.
Och det sträcker ut sina armar högre än alla himlar.
Och det kommer ett svar: Jag är den du älskar
och alltid skall älska.`, av: "Edith Södergran: Landet som icke är (1925), etter sv.wikisource.org" },
      `*Icke*: ikke. *Ty*: for. *Runor*: skrifttegn. *Kedjor*: lenker. *Sargade*: sårede. *Dagg*: dogg. *Villa*: villfarelse (ikke hus). *Dallra*: dirrer. *Dimmor*: tåke.

Vi hører ikke hvem den elskede er, og diktet lover ikke at landet finnes. Det sier det motsatte, fire ganger og én gang til i tittelen. Likevel ender det med *visshet*. Et realistisk dikt ville ha måttet forklare det. Dette lar motsigelsen stå, og det er der kraften ligger.

### Kampdiktningen

Et tredje spor kom av tida selv. Det var arbeidsløshet, klassekamp, og fra 1933 var Hitler ved makta i Tyskland. *Kampdiktningen* vil få leseren til å handle, og derfor er den lett å forstå. Den bruker rim, direkte tiltale og navn på det den er mot. Arnulf Øverland (1889–1968) skrev *Du må ikke sove*, trykt i 1936, som en advarsel mot fascismen. Nordahl Grieg (1902–1943) lot i skuespillet *Vår ære og vår makt* (1935) sjøfolk dø ute på havet mens rederne tjener på krigen hjemme. Aksel Sandemose (1899–1965) kjempet på en annen måte: *En flyktning krysser sitt spor* (1933) ga et navn til den lille byens tyranni, Janteloven.`,
      { f: tid13(1916, 1938, [[1917, "1917|Markens|Grøde", GRO13, 1, 8], [1918, "1918|Juvikfolke|begynner", GRO13, -1, 14], [1920, "1920|Kristin|Lavransdatter", GRO13, 1, 20], [1925, "1925|Landet som|icke är", LIL13, 1], [1926, "1926|Nr. 13|Alberte og Jakob", ROD13, -1], [1929, "1929|Medmenneske", GRO13, 1], [1933, "1933|Jord|og jern", LIL13, 1, -4], [1935, "1935|Vår ære og|vår makt", ROD13, -1, -8], [1936, "1936|Du må ikke|sove", ROD13, 1, 12]], { alt: "Tidslinje 1917 til 1936. Nyrealisme: Markens Grøde 1917, Juvikfolke fra 1918, Kristin Lavransdatter fra 1920, Medmenneske 1929. Modernisme: Landet som icke är 1925, Jord og jern 1933. Kampdiktning: Nr. 13 i 1926, Vår ære og vår makt 1935, Du må ikke sove 1936.", h: 236, m: 112 }), t: "Grønt er nyrealisme, lilla peker mot modernismen, og rødt vil forandre samfunnet. Alberte og Jakob (1926) er nyrealistisk." },
      { regel: `**De tre sporene i én setning hver.** Nyrealismen vil vise verden slik at vi kjenner den igjen. Modernismen vil vise at vi ikke gjør det lenger. Kampdiktningen vil at vi skal gjøre noe med den.` },
      { eks: `Hvilket spor? En ukjent tekst, skrevet for boka: «Lyktene kom mot meg én for én og spurte. Jeg hadde et navn i lomma, men det passet ikke. Et sted over takene talte noen byen. Toogtredve. Toogtredve. Ingen av dem var jeg.»`, los: ["*Se etter sammenhengen:* Vi får ikke vite hvem som går, hvor turen går, eller hvorfor noen teller. Ingenting blir forklart.", "*Se på mennesket:* Navnet passer ikke, og jeget finner ikke seg selv blant dem som blir talt. Det er fremmed for seg selv.", "*Se på formen:* Lyktene kan spørre, setningene er klippet av, og ett ord blir gjentatt uten grunn.", "*Prøv de andre sporene:* En nyrealist ville ha gitt oss gata, jobben og ærendet. En kampdikter ville ha sagt hvem som teller, og hva vi burde gjøre med det.", "*Svar med forbehold:* «Teksten har tydelige modernistiske trekk: et splittet jeg, en by uten ansikt og bilder som står uforklart. Siden modernismen kom seint i Norge, kan den godt være fra etter 1945. Det kan jeg ikke se av teksten alene.»"] },
      `Merkelappene overlapper. «Nr. 13» er realistisk i detaljene, har tydelig rim og vil forandre noe. Det er kampdiktning som begynner med en omvisning.` ],
      oppg: [
        { grad: 2, sp: `Hva mener vi med *nyrealisme*, og hvorfor heter det *ny*? Nevn to verk.`, svar: `Brede, troverdige romaner om slekt, arbeid og moral fra omkring 1905 til 1940. *Ny* fordi forfatterne gikk tilbake til realismen etter 1890-årenes nyromantikk. For eksempel *Kristin Lavransdatter* og *Juvikfolke*.` },
        { grad: 3, sp: `Finn tre trekk i «Landet som icke är» som gjør diktet modernistisk, og ett som binder det til eldre diktning.`, svar: `Modernistisk: frie vers uten rim, bilder som ikke blir forklart, en motsigelse som får stå (landet er ikke, men hun har funnet veien). Eldre: måne, stjerner, den elskede med krone og ordet «ty». De kunne ha stått i et romantisk dikt.` },
        { grad: 4, sp: `«Mitt liv var en het villa.» Diktet kom ut etter at Södergran var død. Drøft hvor mye det skal bety for tolkningen.`, svar: `Vi kan lese linja som avskjed, og sykdommen gjør det nærliggende. Men diktet sier ingenting om sykdom, og *villa* kan gjelde hele det jordiske livet. En god løsning: Tolk diktet først uten livet. Bruk så livet som én mulig forklaring, og si fra om at det er det det er.` },
        { grad: 5, sp: `Ta en hendelse fra dagens nyheter. Skriv om den tre ganger på 40–70 ord: som nyrealist, som modernist og som kampdikter. Hvilken versjon får med noe de andre mister?`, svar: `Kontroller formen. Nyrealisten trenger et navn, en jobb og en årsak. Modernisten kutter forklaringen og lar et bilde bære. Kampdikteren sier *du* eller *vi* og vil noe. Svaret på det siste spørsmålet bør nevne både hva versjonen får med, og hva den mister.` }
      ], antall: [1, 1, 1, 1, 1] },
    { navn: "Menneske, natur, samfunn", ferd: ["l13-tradisjoner"], km: "KM14238", inn: [
      `Realismen og modernismen er mer enn perioder. De er *tradisjoner*, altså måter å skrive på som har fortsatt side om side til i dag. Den som skriver krim fra en gjenkjennelig by i dag, står i den realistiske tradisjonen. Den som skriver en roman i bruddstykker uten punktum, står i den modernistiske.

Forskjellen synes best når du spør om tre ting: Hva er et menneske, hva er naturen, og hva er samfunnet?`,
      { tab: [["", "Realistisk tradisjon", "Modernistisk tradisjon"], ["Mennesket", "Har navn, arbeid og historie. Formes av miljø og valg, og kan forstås.", "Er splittet og ofte fremmed for seg selv. Tanker kommer uten rekkefølge."], ["Naturen", "Livsgrunnlag, arbeidsplass eller motstander. Den *er* der.", "Gir ikke lenger trøst. Blandes med teknikk, eller blir et bilde på noe indre."], ["Samfunnet", "Kan beskrives og kanskje forbedres. Urett har årsaker.", "Uoversiktlig. Makta har ikke noe ansikt."], ["Formen", "Kronologi, årsak og virkning, tydelig forteller", "Brudd, sprang, åpne slutter. Formen er en del av innholdet."]], t: "To tradisjoner. Få tekster passer helt i den ene kolonnen." },
      `Her er den samme hendelsen skrevet to ganger. Begge tekstene er skrevet for boka.`,
      { les: "I trappa, A", tekst: `Klokka var kvart over fem da Marit Haugen kom hjem fra bakeriet. Hun hadde sju trapper å gå, og hun gikk dem med posen i venstre hånd fordi den høyre var forbrent. I tredje sto vaktmesteren og skiftet lås på døra til Berg. «Det var ikke jeg som bestemte det», sa han. Berg hadde ikke betalt siden august. Marit så på kommoden som var satt ut på trappeavsatsen, og på de fire barneskoene oppå den. Så gikk hun ned igjen og ringte på hos formannen i leieboerforeningen.`, av: "Skrevet for boka" },
      { les: "I trappa, B", tekst: `Opp. Alltid opp, og posen ble tyngre av å være den samme. I tredje hadde noen tatt døra. Det sto en dør der, men ikke den. Fire sko ventet på å bli gått i. Jeg kjente dem. Jeg hadde hatt slike. Hvem hadde? Et sted under meg banket det på et tomt rom, jevnt, som når huset svelger. Mannen sa noe om hvem som ikke var ham. Jeg gikk videre til det ikke var flere trapper, og så gikk jeg litt til.`, av: "Skrevet for boka" },
      `I tekst A vet vi klokkeslettet, navnet, skaden og grunnen til at låsen skiftes. Marit ser noe galt, og hun gjør noe. Verden henger sammen, og derfor kan den rettes på.

I tekst B er alt til stede og ingenting forklart. Setningen «Mannen sa noe om hvem som ikke var ham» er vaktmesterens replikk hørt av en som ikke orker å ta den inn. Skoene glir over i jegets egen barndom, og i siste setning slutter trappa å være en trapp. Teksten er like nøyaktig som A. Den er nøyaktig om noe annet.`,
      { feil: `«Modernistiske tekster har ingen form. Forfatteren skriver bare det som faller ham inn.»`, rett: `«Modernistiske tekster bryter med den formen vi venter, og bruddet betyr noe.» I tekst B er rekkefølgen og de korte setningene like nøye valgt som klokkeslettet i A.` },
      `### Når livet kaster skygge over verket

Spør du etter menneskesyn i en tekst, kommer du før eller siden til forfatteren. Knut Hamsun er det vanskeligste eksempelet vi har i Norge.`,
      { tab: [["Verket", "Livet"], ["*Sult* (1890) er et pionerverk i europeisk modernisme.", "Støttet Quisling og Hitler offentlig fra 1934."], ["*Pan* og *Victoria* er blant de mest leste bøkene våre.", "Angrep i 1935 den tyske fredsforkjemperen Carl von Ossietzky, som satt i konsentrasjonsleir."], ["*Markens Grøde* (1917) ga ham Nobelprisen i 1920.", "Støttet okkupasjonsmakten under krigen, og ga nobelmedaljen til Joseph Goebbels i 1943."], ["*Paa gjengrodde Stier* (1949) er skrevet mens saken mot ham gikk. Han var nesten nitti.", "Skrev i Aftenposten 7. mai 1945 en nekrolog der han kalte Hitler en «Kriger for Menneskeheden». Dømt til å betale 325 000 kroner i erstatning i 1948."]], t: "Knut Hamsun (1859–1952). Opplysninger fra Norsk biografisk leksikon og Store norske leksikon." },
      `Psykiaterne som undersøkte Hamsun i 1946, mente at han hadde «varig svekkede sjelsevner», og derfor ble det ingen straffesak. Boka han ga ut tre år seinere, tyder ikke på det.

Hva gjør vi med dette når vi leser? Det finnes flere svar, og de fleste lesere bruker litt av hvert.

- *Verket står på egne bein.* Setningene i *Pan* er de samme uansett hva han mente førti år etter.
- *Verket må leses på nytt.* Kanskje finnes det noe i bøkene som henger sammen med meningene. I *Markens Grøde* blir samer omtalt nedlatende og rasistisk. Det har forskere pekt på i seinere år, blant annet ved å lese boka fra et samisk ståsted.
- *Liv og verk er to spørsmål.* Vi kan beundre romanene, fordømme handlingene og nekte å la det ene slette det andre.

I 1929, da Hamsun fylte sytti, skrev den unge Nordahl Grieg at alle skriver annerledes etter Hamsun, gladere og mykere. Fjorten år seinere var Grieg krigsreporter på norsk side i London. Han døde i et bombefly på vei mot Berlin i desember 1943, samme år som Hamsun ga bort medaljen. Det går ikke an å velge bare den ene av de to historiene.`,
      { snakk: `Bør en skole ha en statue av en stor forfatter som støttet nazismen? Bør den lese bøkene hans? Er det to spørsmål eller ett? Finn det beste argumentet for det synet du *ikke* har.` } ],
      oppg: [
        { grad: 2, sp: `Finn to steder i «I trappa, A» som viser at mennesket kan handle, og to steder i B som viser at jeget er fremmed for seg selv.`, svar: `A: Hun ser skoene, og hun går ned og ringer på hos formannen. (Også at hun jobber og kommer hjem til fast tid.) B: «Hvem hadde?» og «så gikk jeg litt til» etter at trappene er slutt. Også «Fire sko ventet på å bli gått i».` },
        { grad: 3, sp: `Er «Nr. 13» realistisk eller modernistisk når det gjelder mennesket, naturen og samfunnet? Ta ett punkt om gangen.`, svar: `Mennesket: realistisk, med navn, yrke og vaner (Kalsen sjauer koks). Naturen: Den er nesten borte, og bare gatemørket og vinden er igjen, men havet lever i minnet til Kalsen. Samfunnet: realistisk. Fattigdommen har årsaker («andre eier»), og det finnes en vei ut.` },
        { grad: 4, sp: `Ta stilling til påstanden «Vi bør skille helt mellom Hamsuns liv og Hamsuns bøker». Skriv 180–250 ord med ett argument for, ett imot og en konklusjon som tar hensyn til begge.`, svar: `For: En roman har flere stemmer og betyr mer enn det forfatteren mener, og *Sult* ble skrevet førti år før nazismen. Imot: Noen av holdningene kan finnes i bøkene, og leseren har rett til å vite hvem som snakker. Mulig konklusjon: Les teksten først, men la opplysningene om livet stille nye spørsmål til den. Et godt svar bruker korrekte fakta og unngår både unnskyldning og bannlysning som eneste svar.` },
        { grad: 5, sp: `Skriv om åpningen av «I trappa, A» slik at den blir modernistisk uten at noen opplysninger blir borte. Forklar etterpå hvilke tre grep du brukte, og hva som skjedde med samfunnskritikken.`, svar: `Mulige grep: bytte til jeg, fjerne årsaksord (*fordi*, *siden*), klippe setninger, la tingene handle. Samfunnskritikken blir gjerne utydeligere, fordi leseren ikke får vite hvem som har skylda. Samtidig kan følelsen av urett bli sterkere. Det er det samme dilemmaet forfatterne i mellomkrigstida sto i.` }
      ], antall: [1, 1, 1, 1, 1] },
    { navn: "Side om side", ferd: ["s13-litterar-sammenligning"], km: "KM14239 KM14238", inn: [
      `På eksamen blir du ofte bedt om å *sammenligne*. Da er det tre ting som skal på plass: en likhet, en forskjell og en tolkning av forskjellen. De to første kan de fleste finne. Den tredje avgjør karakteren.

Begynn med å finne *sammenligningspunkter*, altså steder der tekstene møtes. Gode punkter er tema, motiv, synet på mennesket, fortelleren, språket og slutten. «Begge er dikt» er sant, men det er ikke noe punkt.

Her er slutten på «Nr. 13». Les den opp mot «Landet som icke är».`,
      { les: "Nr. 13, mot slutten", dikt: true, tekst: N13B, av: "Rudolf Nilsen: På gjensyn (1926). To strofer og en strek er utelatt ved […]" },
      `Atlantis og Utopia er steder som ikke finnes. *Utopia* er tittelen på en bok fra 1516, og ordet kan oversettes med *ingensted*. Det siste ordet i Nilsens dikt er *er*, med et *ikke* foran. Tittelen på Södergrans dikt slutter på samme måte. To diktere som neppe visste om hverandre, har brukt de samme små ordene.`,
      { tab: [["Punkt", "Nilsen", "Södergran"], ["Landet", "«et land, hvor Nr. 13 ikke er»", "«landet som icke är»"], ["Hvem lengter?", "*vi*, de unge, en hel klasse", "*jag*, ett menneske, så «människobarn»"], ["Hva vil de bort fra?", "at «andre eier selv ens hjerte»", "alt som er: «är jag trött att begära»"], ["Lyset", "drømmens gyllne skjær, og så «klart og nært og koldt»", "måne, sølv, stjerner som dirrer"], ["Form", "tre og tre linjer på rim, fast rytme med sju trykk", "frie vers, gjentakelser, spørsmål"]], t: "Et notat med sammenligningspunkter. Fyll ut slike før du skriver." },
      { f: bygg13, t: "Parallell oppbygning er enklest å skrive. Punktvis er best å lese." },
      `Velg *punktvis* når du har tid til å planlegge. Hvert avsnitt får da en temasetning som nevner begge tekstene. I den *parallelle* må sammenligningen få god plass til slutt, ellers har du skrevet to analyser med et *og* imellom.

### Middels og svært god

Oppgaven var: *Sammenlign form og innhold i «Landet som icke är» og de siste strofene av «Nr. 13», og reflekter over hva diktene sier om lengsel.* Begge besvarelsene er skrevet for boka. Først et utdrag av en middels besvarelse.`,
      { f: merk13(`«Landet som icke är» av Edith Södergran kom ut i 1925. Diktet handler om lengsel etter et land som ikke finnes. Hun bruker mange virkemidler, for eksempel gjentakelse, spørsmål og bilder av naturen. [1] Det er ingen rim i diktet. Diktet har to strofer.

«Nr. 13» er skrevet av Rudolf Nilsen i 1926. Det handler om noen unge menn som sitter oppe om natta og leser. De drømmer om et bedre liv. Diktet har rim og er lett å forstå. [2]

Begge diktene handler altså om lengsel. En forskjell er at det ene har rim og det andre ikke. [3] En annen forskjell er at det ene er på svensk. Jeg synes «Nr. 13» er best fordi det handler om virkelige mennesker. [4]`, ["Riktig, men det er en liste. Hva gjør gjentakelsen?", "Handlingen er forstått. Atlantis, bøkene og «ser veien» er ikke brukt.", "Likhet og forskjell er på plass, men forskjellen blir ikke tolket.", "Her ligger det en mulig tolkning: Hvorfor virker det ene mer virkelig?"], { tittel: "Middels besvarelse, utdrag" }), t: "Parallell oppbygning der sammenligningen kommer for seint.", stor: true },
      `Språket må også gjøre jobben. Bruk ord som viser hvordan tekstene står til hverandre: *begge, også, på samme måte* når de ligner, og *mens, derimot, der den ene …, den andre* når de skiller lag. Setningen «Der Nilsen teller etasjer, teller Södergran himler» rommer et helt sammenligningspunkt. Pass på at begge får være med i setningen. Skriver du «Nilsen har rim. Det har ikke Södergran», blir den ene teksten målestokk for den andre, og det som er spesielt ved Södergran, får bare et *ikke*.

Når oppgaven ber om *form og innhold*, holder du dem sammen i hvert avsnitt. Et eget avsnitt om virkemidler til slutt blir nesten alltid en liste.`,
      { f: merk13(`To dikt fra midten av 1920-årene leter etter veien til et land. I det ene er landet «icke», i det andre er det et sted der noe bestemt «ikke er». Så lite skiller dem i ordene, og så mye i tanken: Södergran lengter ut av virkeligheten, og Nilsen lengter etter en annen. [1]

Begge landene er bestemt av det de mangler. Hos Södergran mangler alt vi har rundt oss, «ty allting som är, är jag trött att begära». Hos Nilsen mangler én ting, bygården. Fordi han vet nøyaktig hva som skal bort, kan han også tenke seg at det skjer. [2] De unge mennene leser om Atlantis og Utopia, steder som ikke finnes, men drømmen er bare et skritt på veien. «Klart og nært og koldt» skal de se *gjennom* den. Lyset er ikke gyllent lenger. Hos Södergran er det omvendt. Der er det månen som forteller, «i silverne runor», og klarheten kommer aldri. Den elskede har krone, men ikke navn. [3]`, ["Åpner rett på sammenligningen, med belegg i de minste ordene. Tesen kommer i tredje setning.", "Forskjellen blir forklart med en årsak.", "Punktvis: Lyset er ett punkt, og begge diktene er med i avsnittet."], { tittel: "Svært god besvarelse, første del" }), t: "Den samme oppgaven, punktvis løst.", stor: true },
      { f: merk13(`Formen følger tanken. Nilsens strofer er tre linjer på samme rim, med sju faste trykk i hver linje. De går i takt, og de er lette å lære utenat, slik et dikt som skal samle folk, bør være. Stemmen er et «vi» og et «du» som blir bedt om å våke. Södergrans linjer er av ulik lengde, og de vender tilbake til det samme ordet, «landet», som om de begynner forfra hver gang. Hun spør, og hun får svar av noen vi ikke ser. [1] Der han marsjerer, kretser hun.`, ["Formtrekk → virkning, for begge diktene."], { tittel: "Svært god besvarelse, andre del" }), t: "Ett formpunkt, begge tekstene.", stor: true },
      { f: merk13(`Da kunne man tro at Nilsens dikt var det håpefulle og Södergrans det resignerte. Men det er i «Landet som icke är» ordet *visshet* står. [1] Hos Nilsen raser det i «bitre» hjerter, og drømmen blir slått i hjel hver morgen. Kanskje er det fordi han har satt lengselen sin på spill: Et land som kan bygges, kan også utebli. Södergrans land kan ingen ta fra henne, nettopp fordi det ikke er. [2]

Diktene viser to slags lengsel som vi fortsatt trenger ord for. Den ene spør om veien. Den andre har allerede funnet den og vet at den ikke fører til noe sted. [3]`, ["En innvending mot den enkleste lesningen, med belegg.", "Forskjellen blir tolket en gang til og snudd.", "Kort slutt som svarer på *reflekter over lengsel*. Den gjentar ikke innledningen."], { tittel: "Svært god besvarelse, siste del" }), t: "Legg merke til hvor få fagord det er, og at hvert av dem gjør en jobb.", stor: true },
      `Den svært gode besvarelsen er på om lag 350 ord. En hel langsvarsoppgave er lengre, men tettheten er den samme. Tell hvor mange avsnitt som nevner begge diktene.`,
      { regel: `**Et avsnitt som sammenligner:** sammenligningspunkt → likhet → forskjell → *hva forskjellen betyr*. Mangler det siste leddet, har du laget en tabell med hele setninger.` } ],
      oppg: [
        { grad: 2, sp: `Er dette gode sammenligningspunkter for «Nr. 13» og «Landet som icke är»? Begrunn kort. a) Begge er skrevet i 1920-årene. b) Begge bruker natta. c) Nilsen var mann, Södergran var kvinne. d) Begge har noen som svarer eller viser vei.`, svar: `a) Opplysning, egner seg i innledningen. b) Godt: Natta er tida for drøm hos begge, men månen lyser hos den ene og leselampa hos den andre. c) Svakt: Det sier ingenting om diktene. d) Godt: Hos Nilsen ber en stemme de unge våke, hos Södergran kommer svaret fra den elskede.` },
        { grad: 3, sp: `Den middels besvarelsen slutter med «det handler om virkelige mennesker». Gjør det om til et avsnitt med likhet, forskjell og tolkning.`, svar: `Eksempel: «Begge diktene skildrer noen som lengter. Hos Nilsen har de naboer, husnummer og ukelønn, mens Södergrans jeg bare kalles et *människobarn*. Det gjør lengselen hos Nilsen til et samfunnsproblem, mens den hos Södergran blir noe alle mennesker kan ha, uansett adresse.»` },
        { grad: 4, sp: `Sammenlign gården i «Nr. 13» med tekst A i «I trappa». Skriv et punktvis notat med fire punkter, og velg det ene du ville ha bygd en tese på.`, svar: `Mulige punkter: synet på fellesskapet (sang og bråk / leieboerforening), eieren (uten ansikt hos Nilsen, representert ved vaktmesteren i A), arbeidet, stemmen (stolt *vi* / nøktern *hun*), lyset. En tese kan bygge på eieren: I begge er den som bestemmer, fraværende, og bare de som gjør jobben for ham, er synlige.` },
        { grad: 5, sp: `Skriv en sammenligning på 400–600 ord av slutten på «Nr. 13» og et dikt eller en låt fra din egen tid som også handler om å komme seg bort. Bruk punktvis oppbygning. Legg ved notatet ditt.`, svar: `Kontroller: Nevner temasetningene begge tekstene? Har du minst én forskjell som overrasket deg? Får den nyeste teksten like nøye behandling som den eldste? Skriv hvem som har laget teksten, og når. Det svake punktet i slike svar er ofte at låta blir et eksempel og ikke en tekst.` }
      ], antall: [1, 1, 1, 1, 1] },
    { navn: "Test deg selv: Foran loven", km: "KM14238 KM14239", inn: [
      `Franz Kafka (1883–1924) skrev på tysk og bodde i Praha. Denne fortellingen sto på trykk i 1915. Den er også en del av romanen *Prosessen*, som ikke kom ut før han var død. *Loven* kan bety mye her, og ingen forklarer det.`,
      { les: "Foran loven", tekst: `Foran loven står en dørvakt. Til denne dørvakten kommer en mann fra landet og ber om å få komme inn i loven. Men dørvakten sier at han ikke kan slippe ham inn nå. Mannen tenker seg om og spør om han da kan få komme inn seinere. «Det er mulig», sier dørvakten, «men ikke nå.» Porten til loven står åpen som alltid, og dørvakten går til side, og mannen bøyer seg for å se inn gjennom porten. Da dørvakten merker det, ler han og sier: «Hvis det frister deg sånn, så prøv å gå inn på tross av forbudet mitt. Men merk deg: Jeg er mektig. Og jeg er bare den nederste dørvakten. Foran hver sal står det en ny, den ene mektigere enn den andre. Allerede synet av den tredje er mer enn selv jeg kan holde ut.» Slike vanskeligheter hadde mannen fra landet ikke ventet. Loven skal jo være åpen for alle og alltid, tenker han. Men da han ser nøyere på dørvakten i pelskåpa, på den store, spisse nesa og det lange, tynne, svarte tatariske skjegget, bestemmer han seg likevel for heller å vente til han får lov til å gå inn. Dørvakten gir ham en krakk og lar ham sette seg ved siden av døra.`, av: "Franz Kafka: «Vor dem Gesetz», trykt i ukeavisen Selbstwehr i Praha 7. september 1915. Oversatt for boka" },
      { les: "Foran loven, fortsettelsen", tekst: `Der sitter han i dager og år. Han prøver mange ganger å bli sluppet inn og trøtter ut dørvakten med bønnene sine. Dørvakten holder ofte små forhør med ham, spør ham ut om hjemstedet og om mye annet, men det er likegyldige spørsmål, slike som store herrer stiller, og til slutt sier han alltid at han ikke kan slippe ham inn ennå. Mannen, som har utstyrt seg med mye til reisen, bruker alt, samme hvor verdifullt det er, til å bestikke dørvakten. Dørvakten tar imot alt sammen, men sier: «Jeg tar det bare imot for at du ikke skal tro at du har forsømt noe.» I alle disse årene betrakter mannen dørvakten nesten uten avbrudd. Han glemmer de andre dørvaktene, og denne første ser ut til å være det eneste som hindrer ham i å komme inn i loven. Han forbanner uhellet, de første årene hensynsløst og høyt; seinere, da han blir gammel, brummer han bare for seg selv. Han går i barndommen, og siden han etter å ha studert dørvakten i årevis også har lært å kjenne loppene i pelskragen hans, ber han også loppene om å hjelpe seg og få dørvakten på andre tanker.` },
      { les: "Foran loven, slutten", tekst: `Til slutt blir synet hans svakt, og han vet ikke om det virkelig blir mørkere rundt ham, eller om det bare er øynene som bedrar ham. Men nå ser han i mørket en glans som bryter uutslukkelig ut gjennom døra til loven. Nå lever han ikke lenge til. Før han dør, samler alle erfaringene fra hele tida seg i hodet hans til ett spørsmål som han ennå ikke har stilt dørvakten. Han vinker til ham, for han kan ikke lenger reise den stivnende kroppen. Dørvakten må bøye seg dypt ned til ham, for forskjellen i størrelse er blitt mye større, til ulempe for mannen. «Hva er det du vil vite nå igjen?» spør dørvakten, «du får jo aldri nok.» «Alle søker jo mot loven», sier mannen, «hvordan kan det ha seg at ingen andre enn jeg har bedt om å få komme inn i alle disse årene?» Dørvakten skjønner at det nærmer seg slutten for mannen, og for å nå fram til hørselen som svikter, brøler han til ham: «Her kunne ingen andre slippe inn, for denne inngangen var bestemt bare for deg. Nå går jeg og stenger den.»` },
      { f: kjede13("Før du svarer", [["Mennesket", "Hvem er|mannen?", BLA13], ["Samfunnet", "Hva er loven,|og hvem er|vakten?", ROD13], ["Formen", "Hvilke ord|kommer|igjen?", OKER13], ["Slutten", "Hvem snakker|sant?", LIL13]]), t: "Fire innganger. Alle er åpne." } ],
      oppg: [
        { grad: 1, sp: `Er porten åpen eller stengt mens mannen venter? Finn stedet.`, svar: `Åpen: «Porten til loven står åpen som alltid.» Den blir først stengt når han dør.` },
        { grad: 2, sp: `Hva hindrer mannen i å gå inn? Lag en liste med det teksten faktisk sier.`, svar: `Vakten sier «ikke nå». Han advarer om at han er mektig, og at de neste er verre. Mannen ser på pelsen, nesa og skjegget. Så bestemmer han seg selv for å vente. Ingen holder ham fast.` },
        { grad: 3, sp: `Hører teksten til den realistiske eller den modernistiske tradisjonen? Bruk punktene mennesket, samfunnet og formen.`, svar: `Modernistisk. Mennesket har ikke navn, alder eller yrke, bare «en mann fra landet». Samfunnet («loven») er uforståelig, og makta er en rekke vakter uten ende. Formen er enkel og klar i setningene, men selve situasjonen er umulig og blir ikke forklart. Merk at språket er nøkternt, nesten som en rapport. Modernisme trenger ikke være kaotisk.` },
        { grad: 3, sp: `Hvorfor ber mannen loppene om hjelp? Tolk detaljen.`, svar: `Den er komisk og trist på én gang. Han har sett så lenge på det som er rett foran ham, at han kjenner det minste og har glemt det største. Hele verden hans er blitt vakten. Det viser også hvor mye han har senket forventningene.` },
        { grad: 4, sp: `Sammenlign mannen fra landet med Daniel i «Garden Braut» (kapittel 4). Skriv 150–200 ord med ett sammenligningspunkt.`, svar: `Mulig punkt: respekten for dem som vokter døra. Daniel ser et tårn av stormenn, og mannen ser en rekke av vakter. Begge lar seg stoppe av klær og ytre. Forskjell: Daniel lærer seg språket og navnet og slipper inn, mens mannen venter på lov. Tolkning: Garborgs samfunn har regler man kan lære, og det kan kritiseres. Hos Kafka er regelen at ingen forteller deg den.` },
        { grad: 5, sp: `Formuler to teser om «Foran loven» som ikke kan være sanne samtidig. Skriv 300–400 ord der du argumenterer for den ene og bruker den andre som innvending.`, svar: `Eksempel: 1) «Mannen er et offer for et system som lyver om å være åpent.» 2) «Mannen stenger seg selv ute ved å be om lov til det han har rett til.» Belegg for 1: «ikke nå», bestikkelsene, brølet til slutt. For 2: Porten er åpen, vakten går til side, inngangen var bare hans. Et svært godt svar kan si at fortellingen er laget slik at begge er mulige, og spørre hva det gjør med leseren.` }
      ] }
  ],
  sam: ["Nyrealismen fortsatte den brede, troverdige romanen: Undset, Duun, Hamsun, Sandel.", "Modernismen lar formen vise en verden som ikke henger sammen.", "Kampdiktningen vil få leseren til å handle.", "Realistisk og modernistisk tradisjon har ulike svar på hva mennesket, naturen og samfunnet er. Begge lever i dag.", "Et liv kan kaste skygge over et verk. Kjenn fakta, og skill mellom spørsmålene.", "En sammenligning trenger likhet, forskjell og en tolkning av forskjellen."],
  samf: kjede13("Slik sammenligner du", [["Punkt", "Hvor møtes|tekstene?", BLA13], ["Likhet", "Hva deler|de?", GRO13], ["Forskjell", "Hva skiller|dem der?", ROD13], ["Tolkning", "Hva forteller|forskjellen?", LIL13]])
}]]);
}
