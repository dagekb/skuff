/* KRLE 8, kapittel 6: Etikk */
BOKER["krle-8"].mer = [...(BOKER["krle-8"].mer || []), () => {
const v = BOKER["krle-8"].v(), { rom, F1, HVEM, skrad, FA, S, INK, SVAK, SERIF, P, L, C, R, TX, TL, rd, fig, mork, lys } = v;
// Gangen ved den nye operasjonsavdelingen: folk sitter på gulvet
const gangen = () => { const r = rom(56, 296, 150), dblad = (a, b) => r.flate([[a, .01, 0], [b, .01, 0], [b, .01, 2.05], [a, .01, 2.05]], "#7f9fb0", 1.6, "#4a6472") + r.flate([[a + .3, .02, 1.25], [b - .3, .02, 1.25], [b - .3, .02, 1.75], [a + .3, .02, 1.75]], "#dbe8ec", 1.4, "#4a6472");
  return skrad(r.skall({ gulv: "#c6d0d2" }) + r.flate([[2.0, .005, 0], [4.36, .005, 0], [4.36, .005, 2.16], [2.0, .005, 2.16]], "#4a6472") + dblad(2.08, 3.17) + dblad(3.19, 4.28) + r.strek([[3.06, .03, 1], [3.06, .03, 1.2]], "#e8edf0", 3.4) + r.strek([[3.3, .03, 1], [3.3, .03, 1.2]], "#e8edf0", 3.4) +
    r.sett([[1.4, r.skygge(.55, 1.1) + F1(r, "d", .5, 1.1, { pose: "gulv", r: "o" })], [2.3, r.skygge(.55, 1.9) + F1(r, "a", .5, 1.9, { pose: "gulv", r: "o" })], [3.5, r.skygge(.55, 3.1) + F1(r, "c", .5, 3.1, { pose: "gulv", r: "o" })], [5.1, F1(r, "vetle", 1.4, 4.2, { pose: "staa", r: "n" })], [4.9, F1(r, "b", 5.1, .5, { pose: "gulv", r: "s", klaer: "#8a6f96" })]]), { alt: "En gang på et sykehus med en stor dobbeltdør. Fire voksne sitter på gulvet med ryggen mot veggen. En ungdom står og teller dem." }); };
// Fire spørsmål til et valg
const fire = () => { const l = [["PLIKT", "Hvilken regel", "gjelder?", "#284b63"], ["KONSEKVENS", "Hva fører", "det til?", "#a9762e"], ["DYD", "Hva slags menneske", "vil jeg være?", "#3c6e71"], ["NÆRHET", "Hva trenger den", "som er foran meg?", "#8a4a44"]]; return fig(640, 236, l.map(([t, a, b, f], i) => { const x = 8 + i % 2 * 316, y = 8 + Math.floor(i / 2) * 114; return R(x, y, 306, 104, f, 8) + TX(x + 153, y + 36, t, { s: 21, v: 800, f: "#fff", ls: 1.2 }) + TL(x + 153, y + 64, [a, b], { s: 19, v: 500, f: "#fff", lh: 24 }); }).join(""), { maks: 560, alt: "Fire spørsmål: Plikt: Hvilken regel gjelder? Konsekvens: Hva fører det til? Dyd: Hva slags menneske vil jeg være? Nærhet: Hva trenger den som er foran meg?" }); };
// Middelveien
const vei = () => fig(640, 236, [["Mot", "feig", "modig", "dumdristig"], ["Raushet", "gjerrig", "raus", "ødsel"], ["Ærlighet", "falsk", "ærlig", "sårende"]].map(([n, a, b, c], i) => { const y = 54 + i * 70; return TX(8, y + 7, n, { a: "start", s: 19, v: 800 }) + L(`M190 ${y}H590`, "#cfc6b4", 6) + C(190, y, 11, "#8d9fb0") + C(390, y, 15, FA.sjo) + C(590, y, 11, "#c28a72") + TX(190, y + 34, a, { s: 17, v: 500 }) + TX(390, y + 36, b, { s: 18, v: 800 }) + TX(582, y + 34, c, { s: 17, v: 500 }); }).join("") + TX(190, 22, "for lite", { s: 16, f: SVAK }) + TX(390, 22, "passe", { s: 16, f: SVAK }) + TX(590, 22, "for mye", { s: 16, f: SVAK }), { maks: 580, alt: "Tre dyder mellom for lite og for mye. Mot ligger mellom feig og dumdristig, raushet mellom gjerrig og ødsel, ærlighet mellom falsk og sårende." });
return [
{ navn: "Etikk: Hva bør vi gjøre?", f: gangen(),
  laer: ["å forklare hva pliktetikk, konsekvensetikk, dydsetikk og nærhetsetikk spør om", "å si hva hver av dem sliter med", "å drøfte et dilemma skritt for skritt", "å bruke tankegangene på spørsmål fra et sykehus og fra ditt eget liv"],
  inn: [
    { les: "Referat, møte 6", av: "Rom 114, tirsdag 27. april. Til stede: alle", tekst: `**Sak 1: Vetle har telt.** Han har vært på sykehuset seks kvelder på rad fordi han «likevel hadde trening i nærheten». I gangen ved den nye operasjonsavdelingen sitter det folk på gulvet. Ikke alle kvelder like mange, men alltid noen. Rundt hjørnet er det et venterom med fjorten polstrede stoler, vannmaskin og TV. Det er nesten tomt.

    **Sak 2:** Han viste oss notatene. Dato, klokkeslett, antall. Bak noen av tallene sto det litt til: «Dame i rød jakke, gråt», «far + jente ca. 6 år», «mannen fra fiskebutikken».

    **Sak 3:** Det ble stille. Så spurte Lidia om de visste at han telte dem.

    Vetle: «Nei. Da hadde de jo reist seg.»` },
    `Vetle hadde funnet noe viktig. Han hadde også gjort noe han ikke hadde tenkt over. Begge deler kan være sant på en gang, og det er derfor vi har etikk.

    **Moral** er det du mener er rett og galt, og måten du lever på. **Etikk** er å tenke *over* moralen: Hvorfor er det galt? Gjelder det alltid? Alle har moral, også den som ikke har tenkt en tanke om det. Etikk må man gjøre.`
  ],
  del: [
  { navn: "Fire spørsmål til et valg", km: "KM14626", inn: [
    `Var det galt av Vetle å telle? Elias mente ja, Sumaya mente nei, og etter fem minutter viste det seg at de var enige om det meste. De svarte bare på hvert sitt spørsmål.

    I etikken finnes det noen spørsmål som har vist seg å være nyttige i over to tusen år. Hvert av dem har fått et navn, slik at man slipper å begynne forfra hver gang.`,
    { f: fire(), t: "Tre av dem er store etiske teorier. Den fjerde, nærhetsetikken, er yngre og passer på de andre." },
    `### Plikt
    **Pliktetikken** spør: Hvilken regel gjelder? Den tyske filosofen **Immanuel Kant** (1724–1804) mente at en rett handling følger en regel du kan ønske at *alle* skal følge. Prøv med løgn. Hvis alle løy når det passet dem, ville ingen trodd på noen, og da ville ikke engang løgn virke lenger. Regelen ødelegger seg selv. Altså er løgn galt.

    Kant sa også at du aldri skal bruke et menneske *bare* som et middel. Du bruker bussjåføren for å komme hjem, og det er greit, for sjåføren har sagt ja til jobben og er fortsatt en person for deg. Men et menneske er ikke en ting.

    ### Konsekvens
    **Konsekvensetikken** spør: Hva fører det til? Det rette er det som gir best resultat for alle som blir berørt. De engelske filosofene **Jeremy Bentham** (1748–1832) og **John Stuart Mill** (1806–1873) kalte det *nytte*. Bentham gjorde noe uvanlig for sin tid: Han regnet med dyrene. Spørsmålet var ikke om de kan tenke eller snakke, skrev han, men om de kan lide.

    ### Dyd
    **Dydsetikken** spør: Hva slags menneske vil jeg være? En **dyd** er en god egenskap, for eksempel mot, ærlighet eller tålmodighet. Den greske filosofen **Aristoteles** (384–322 før Kristus) mente at vi ikke er født med dem. Vi får dem ved å øve. Den som gjør modige ting, blir modig. Og dyden ligger som regel mellom for lite og for mye.`,
    { f: vei(), t: "Aristoteles’ middelvei. Midten er ikke alltid nøyaktig midt på. Den kommer an på situasjonen." },
    `### Nærhet
    **Nærhetsetikken** begynner et annet sted: med ansiktet til den andre. Den franske filosofen *Emmanuel Levinas* (1906–1995) mente at møtet med et annet menneske gir deg et ansvar før du har rukket å tenke på regler. Den danske presten og filosofen *Knud Ejler Løgstrup* (1905–1981) skrev at du aldri har med et annet menneske å gjøre uten at du holder noe av livet til den andre i hånden. Det kan være lite, som et humør. Det kan også være svært mye.`,
    { eks: "Var det galt av Vetle å telle folk på gulvet uten å si fra?", navn: "Fire tankeganger, samme sak", los: ["**Plikt:** Kan vi ønske en regel om at alle kan skrive ned hva fremmede gjør når de er redde? Neppe. Og ble de brukt bare som et middel?", "**Konsekvens:** Hvis tellingen gir et bedre sted å vente for tusenvis av mennesker, er nytten stor. Skaden er liten så lenge ingen kan kjenne seg igjen. Med «mannen fra fiskebutikken» er den ikke liten.", "**Dyd:** Han var nysgjerrig og nøyaktig. Det er dyder. Var han også hensynsfull?", "**Nærhet:** Damen i rød jakke gråt. Trengte hun å bli talt?"] },
    `Se hva som skjedde. Ingen av de fire ga et ferdig svar, men sammen viste de hvor det skurret: Det var ikke *tallene*, det var *beskrivelsene*. Gruppa bestemte at Vetle skulle beholde datoer og antall og rive ut resten. Han gjorde det med en gang, og var litt rød i nakken.

    ### Etikk i religionene
    Tankegangene er filosofi, men du finner dem igjen i religionene. De ti bud ligner pliktetikk. Buddhismens spørsmål om hva som lager lidelse, ligner konsekvensetikk. Fortellingen om den barmhjertige samaritanen er nærhetsetikk så god som noen. Og mange tradisjoner har en form av **den gylne regel**: Gjør mot andre det du vil at andre skal gjøre mot deg. Du har alt møtt Hillels utgave i kapittel 3. Humanister bruker den også, og begrunner den uten Gud: Vi har bare dette livet og hverandre.`,
    { feil: "Mange tror at de etiske teoriene er lag man skal holde med, og at pliktetikere og konsekvensetikere alltid er uenige.", rett: "De er spørsmål, og et klokt menneske stiller flere av dem. To pliktetikere kan komme til ulike svar, og alle fire tankegangene kan peke mot det samme valget av ulike grunner." }
  ], oppg: [
    { grad: 1, sp: "Hva er forskjellen på moral og etikk?", svar: "Moral er det du mener er rett og galt, og hvordan du lever. Etikk er å tenke over moralen og begrunne den." },
    { grad: 1, sp: "Hvilken tankegang spør slik? a) «Hva fører det til?» b) «Hvilken regel gjelder?» c) «Hva slags menneske vil jeg være?» d) «Hva trenger den som er foran meg?»", svar: "a) konsekvensetikk b) pliktetikk c) dydsetikk d) nærhetsetikk" },
    { grad: 2, sp: "Du har fått for mye vekslepenger i kiosken. Lag ett argument fra hver av de tre store teoriene for å si fra.", svar: "For eksempel plikt: Man skal ikke ta det som ikke er ens eget. Konsekvens: Den som sitter i kassa, må kanskje betale selv. Dyd: Jeg vil være en ærlig person, også når ingen ser det." },
    { grad: 3, sp: "Finn for lite og for mye av disse egenskapene: a) tålmodighet b) humor c) hjelpsomhet. Finnes det en egenskap man ikke kan ha for mye av?", svar: "For eksempel a) hissig – lar seg tråkke på b) gravalvorlig – tar aldri noe på alvor c) likegyldig – tar over alt for andre. Noen vil si at man ikke kan ha for mye rettferdighet eller klokskap. Det går an å være uenig." },
    { grad: 4, sp: "Elias: «Det er galt å telle dem. Punktum.» Sumaya: «Det er helt greit, for det hjelper folk.» Forklar hvilke tankeganger de bruker, og lag et forslag begge kan leve med.", svar: "Elias bruker pliktetikk, Sumaya konsekvensetikk. Et forslag kan være å telle uten å beskrive noen, spørre avdelingen om lov først, og henge opp en lapp om at det telles. Da blir ingen brukt i skjul, og nytten er der fortsatt." },
    { grad: 5, sp: "Prøv Kants spørsmål på tre regler: a) «Jeg tar igjen når noen slår.» b) «Jeg sier alltid akkurat det jeg mener.» c) «Jeg deler ikke bilder av folk uten å spørre.» Hvilke kan du ønske at alle følger? Hvor blir det vanskelig?", svar: "c) består prøven lett: En verden der alle spør først, virker. a) gir fort endeløs vold. b) er vanskeligst: Ærlighet kan være en regel, men *alltid* og *akkurat* gjør at folk såres uten grunn. Ofte er det ordene i regelen som avgjør, og det er en vanlig innvending mot Kants prøve." }
  ] },

  { navn: "Når svarene kolliderer", ferd: ["kr8-etikk"], km: "KM14626", inn: [
    `Lidia kom rett fra bestemorens rom og sa ingenting før halve møtet var gått. Så fortalte hun. En sykepleier hadde kommet inn klokka to, kjempetravel, og sagt: «Så bra at du er her! Kan du si til henne at prøvene ikke var helt som de skulle, og at legen kommer i kveld?»

    Bestemor snakker tigrinja og litt norsk. Lidia snakker begge deler. Det ville tatt ti sekunder.

    ### Et dilemma
    Et **dilemma** er et valg der noe viktig går tapt uansett hva du gjør. «Skal jeg lese til prøven eller se serie?» er ikke et dilemma. Der vet du svaret.

    Lidias valg var ekte. Bestemor hadde rett til å få vite det på et språk hun forstår, og hun ville bli redd av å vente. Men Lidia er fjorten. Sa hun det, ble hun den som kom med den dårlige nyheten. Sa hun det feil, kunne bestemor misforstå. Og sa hun ingenting, måtte hun sitte der i fem timer og vite det.`,
    { eks: "Skal Lidia oversette det sykepleieren sier?", navn: "Redskap 5 i bruk: å drøfte et dilemma", los: ["**Hva er valget, og hvem blir berørt?** Bestemor, Lidia, sykepleieren, resten av familien.", "**Hva må vi vite?** Tolkeloven fra 2021 sier at det offentlige ikke skal bruke barn som tolk. Unntak er nødssituasjoner, eller når det er forsvarlig ut fra hensynet til barnet. «Vil du ha saft?» er noe annet enn prøvesvar. Sykehuset kan ringe en tolk.", "**Hva sier tankegangene?** Plikt: Loven og bestemors rett til å få vite. Konsekvens: Feil kan bli farlige, og Lidia må bære noe hun ikke skal bære. Dyd: Er det hjelpsomt eller for mye? Nærhet: Bestemor ser på Lidia og skjønner at noe er galt.", "**Hva kan jeg stå for?** For eksempel: si til sykepleieren at de må ringe en tolk, og si til bestemor at legen kommer, og at hun ikke skal være alene.", "**Hva går tapt?** Bestemor må vente på resten. Det er ikke en feil ved løsningen. Det er dilemmaet."] },
    `Lidia hadde gjort omtrent det. Hun sa at det var forferdelig, og at hun ville ha gjort det samme igjen.

    ### Ingen av dem er perfekte
    Alle de fire tankegangene har svake sider. Du trenger å kjenne dem, også ved den du liker best.`,
    { tab: [["Tankegang", "Sterk side", "Sliter med"], ["Pliktetikk", "Verner hver enkelt. Du kan stole på den.", "To plikter kan si hver sin ting."], ["Konsekvens­etikk", "Ser på det som faktisk skjer.", "Vi vet ikke hva som skjer. Få kan ofres for mange."], ["Dydsetikk", "Handler om hele livet.", "Sier lite om hva du skal gjøre nå."], ["Nærhetsetikk", "Ser mennesket foran deg.", "Hva med dem du ikke ser?"]], t: "Styrker og svakheter" },
    `Det kjente eksemplet på pliktenes problem er en familie som skjuler en flyktning under krigen. En soldat banker på og spør om det er noen der. Regelen sier at man ikke skal lyve. Følger familien den, dør et menneske. Kant skrev faktisk om et lignende tilfelle og mente at man heller ikke da har *rett* til å lyve. De fleste som har lest det siden, også mange som beundrer ham, er uenige. Når to plikter kolliderer, må man **veie** dem.

    Konsekvensetikkens problem vises best på skinner.`,
    { f: F.bilde("trikk", { navn: true, anim: false }), t: "Trikkeproblemet. Drar du i spaken, dør én i stedet for fem. Gjør du ingenting, dør fem." },
    `Mange svarer at de ville dratt i spaken. Så forandrer man litt. Fem pasienter på Skarvik trenger hvert sitt organ. Inn kommer en frisk mann for å få tatt en blodprøve. Regnestykket er det samme: én mot fem. Nesten ingen vil gjøre det. Hvorfor ikke?

    Tankeeksperimentet har ikke noe fasitsvar. Poenget er å merke at du bruker *flere* tankeganger, og å finne ut hvor grensa går. Slike øvelser er nyttige når noen skal lage regler for leger, soldater og biler som kjører selv.`,
    { regel: "**1** Hva er valget, og hvem blir berørt? **2** Hva må vi vite? Sjekk fakta og lov. **3** Hva sier plikt, konsekvens, dyd og nærhet? **4** Hva kan jeg stå for, og hvorfor? **5** Hva går tapt? Si det høyt.", navn: "Redskap 5: Å drøfte et dilemma" }
  ], oppg: [
    { grad: 1, sp: "Hva er et dilemma? Hvilket av disse er et dilemma? a) Skal jeg pusse tennene i kveld? b) En venn ber meg holde på en hemmelighet som kan være farlig for vennen.", svar: "Et valg der noe viktig går tapt uansett. b) er et dilemma: Tilliten står mot sikkerheten." },
    { grad: 3, sp: "Hvorfor synes de fleste at det er verre å ta organene fra den friske mannen enn å dra i spaken, når tallene er de samme? Finn minst to grunner.", svar: "For eksempel: Mannen blir brukt bare som et middel (Kant). Vi dreper ham med vilje, mens den ene på skinnene dør som følge av at vi redder fem. Ingen ville tort å gå til legen hvis det var lov, så følgene er dårligere enn det ser ut til." },
    { grad: 4, sp: "En venn viser deg en melding: «Ikke si det til noen, men jeg har det så vondt at jeg ikke orker mer.» Vennen har lovet den som skrev, å ikke si det videre. Bruk de fem trinnene.", svar: "Løftet er viktig, men liv og helse går foran. Fakta: Når noen kan være i fare, skal en voksen vite det med en gang. Mental Helse har åpen telefon på 116 123, og Alarmtelefonen har 116 111. Er det akutt fare, ring 113. Det som går tapt, er løftet, og kanskje at vennen blir sint en stund. Det går an å si: «Jeg lovet, men jeg klarer ikke å la være å bry meg.»" },
    { grad: 5, sp: "Lag ditt eget dilemma fra skole, idrett eller nettet. Det må være ekte: To ting må være viktige, og minst én må gå tapt. Bytt med en annen og drøft hverandres med Redskap 5.", svar: "Et godt dilemma har ikke en åpenbar skurk. Prøv det slik: Kan du få en klok person til å svare det ene og en annen klok person det andre? Hvis alle svarer likt med en gang, må du gjøre det vanskeligere." }
  ] },

  { navn: "Etikk på et sykehus", km: "KM14626", inn: [
    `Ungdomsrådet på Skarvik har 180 000 kroner. Under arbeidet kom det et brev fra barneavdelingen. De mangler et apparat som gjør at små barn kan se på film mens de får stukket inn en nål. Det koster 95 000 kroner. «Vi forstår at rommet er viktig», skrev de, «men barna er her nå».

    Det er et velskrevet brev. Det er også et *etisk* argument, og du kan kjenne igjen hvilket.

    ### Når pengene ikke rekker til alt
    Alle sykehus må velge. Å velge hvem som skal få hjelp først, og hva man skal bruke penger på, heter **prioritering**. I Norge har Stortinget bestemt at tre spørsmål skal veies sammen:

    - **Nytte:** Hvor mye bedre blir det for pasienten?
    - **Ressurser:** Hva koster det av penger, folk og tid?
    - **Alvorlighet:** Hvor ille er det uten hjelp?

    Du ser konsekvensetikken i de to første. Den siste retter opp en av svakhetene dens. Uten den kunne det ha lønt seg å bare behandle dem som er billige å gjøre friske.

    Det finnes også ting man *ikke* skal legge vekt på: om pasienten er rik, kjent, hyggelig eller tror på det samme som legen. Det er pliktetikk: Alle mennesker har samme verdi.`,
    { tab: [["Forslag", "Nytte", "Kostnad"], ["Rom 114", "litt for mange, i mange år", "180 000 kr"], ["Filmapparat", "mye for noen, med en gang", "95 000 kr"], ["Nye stoler til venterommet", "nesten ingen", "42 000 kr"]], t: "Tre forslag som ungdomsrådet har fått" },
    { tenk: "Kan man veie «et sted å være når noen dør» mot «et barn som er mindre redd for en sprøyte»? Hva skjer hvis man nekter å sammenligne?", svar: "De er vanskelige å måle med samme mål. Men nekter man å sammenligne, blir det likevel et valg, bare uten begrunnelse, og ofte vinner den som roper høyest. Det ærlige er å sammenligne *og* si at noe ble veid som ikke egentlig kan måles." },
    `### Tre spørsmål som ikke har gått over
    Etikerne på norske sykehus jobber i egne utvalg, *kliniske etikk-komiteer*. Der sitter det leger, sykepleiere, prester, jurister og andre, og ofte en pasientrepresentant. De bestemmer ikke. De hjelper folk å tenke. Her er tre typer saker de møter:

    **Retten til å si nei.** En voksen pasient som forstår hva det innebærer, kan si nei til behandling, også av religiøse grunner. Medlemmer av *Jehovas vitner* sier for eksempel vanligvis nei til blodoverføring. Legen kan mene at valget er galt og likevel måtte respektere det. For barn er det annerledes: Der skal barnets beste gå foran.

    **Å få vite.** I Norge har du rett til å vite hva som feiler deg. I noen familier er det vanlig at slektningene får beskjed først, for å skåne den syke. Hvem har rett når familien ber legen om å tie?

    **Når alt er prøvd.** Når er det riktig å slutte med en behandling som bare gjør dødsfallet lengre? De fleste religioner og livssyn skiller mellom å la noen dø og å ta liv, men de trekker grensa litt ulikt, og folk innenfor samme tro er uenige.`,
    { eks: "Kari er 84 og har fått en alvorlig diagnose. Sønnen tar legen til side: «Ikke si det til mor. Hun vil bare gi opp.» Hva bør legen gjøre?", navn: "Redskap 5 i bruk", los: ["**Valget:** Si det, tie, eller noe midt imellom. Berørt: Kari først, så sønnen og legen.", "**Fakta og lov:** Kari har rett til å vite. Hun har også rett til å *ikke* ville vite. Ingen har spurt henne.", "**Tankegangene:** Plikt: Ikke lyve, ikke bestemme over andre. Konsekvens: Sønnen gjetter på hva som skjer. Legen har sett at mange heller blir redde når ingen svarer. Dyd: Mot til å si det, og varme i måten. Nærhet: Hva sier øynene til Kari når legen kommer inn?", "**Et svar man kan stå for:** Spør Kari: «Hvor mye vil du vite, og vil du ha noen med deg?»", "**Det som går tapt:** Sønnens ønske om å verne moren. Han trenger også noen å snakke med."] },
    `Legen til Kari trengte et sted for den samtalen. Et kontor har en PC som piper. På rommet ligger det en dame til. «Dere har jo dette rommet nederst i gangen», skrev hun i et svar til ungdomsrådet. «Hvor mange ganger har jeg ikke tenkt på det.»`
  ], oppg: [
    { grad: 1, sp: "Hvilke tre spørsmål skal veies når norske sykehus prioriterer?", svar: "Nytte, ressurser og alvorlighet." },
    { grad: 2, sp: "Hvilken tankegang bruker barneavdelingen når de skriver «barna er her nå»?", svar: "Mest nærhetsetikk: De peker på mennesker som er rett foran oss. Det ligger også konsekvensetikk der, fordi apparatet gir nytte med en gang." },
    { grad: 3, sp: "En rik mann vil betale for å få plass foran i køen og gi sykehuset en million. Alle andre får da behandling litt raskere enn før. Hva sier konsekvensetikk og pliktetikk?", svar: "Konsekvens: Hvis alle får det bedre, taler det for. Men følgene på sikt kan være at folk mister tilliten. Plikt: Alle har samme verdi, og plassen i køen skal ikke kunne kjøpes. Norsk offentlig helsetjeneste bygger på det siste." },
    { grad: 4, sp: "Hvorfor kan en voksen si nei til blod av religiøse grunner, men ikke si nei på vegne av barnet sitt? Forklar med to av tankegangene.", svar: "Plikt: Den voksne bestemmer over seg selv, og barnet er et eget menneske med egne rettigheter. Det kan ikke brukes for å følge foreldrenes tro. Konsekvens: Barnet kan dø, og får da aldri mulighet til å velge selv. For den voksne er friheten til å velge en verdi i seg selv." },
    { grad: 5, sp: "Skriv et svar fra ungdomsrådet til barneavdelingen. Du bestemmer om de får pengene. Svaret skal gjengi argumentet deres rettferdig, begrunne valget og si hva som går tapt.", svar: "Et godt svar starter med noe barneavdelingen ville nikket til. Det bruker minst to tankeganger og later ikke som valget er lett. Det kan foreslå en vei videre, for eksempel å søke andre midler til apparatet, men skal ikke bruke forslaget til å slippe unna at noen fikk nei." }
  ] },

  { navn: "Test deg selv", inn: [
    `Etter møtet skrev Vetle notatene sine på nytt. Denne gangen var det bare tall.`,
    { f: v.stolper([["Mandag", 4, FA.sjo], ["Tirsdag", 6, FA.sjo], ["Onsdag", 3, FA.sjo], ["Torsdag", 7, FA.sjo], ["Fredag", 5, FA.sjo], ["Lørdag", 2, FA.sjo]], { venstre: 110, maks: 8, bredde: 520, rad: 32, topp: "Antall på gulvet i gangen klokka 19" }), t: "Vedlegg 10: Vetles telling. I venterommet rundt hjørnet satt det til sammen fem personer på de seks kveldene." },
    { les: "Vedlegg 11: to svar på en lapp", av: "Oppdiktede kilder. De er skrevet for denne boka", tekst: `Etterpå hengte gruppa opp en lapp i gangen: «Vi lager et rom på sykehuset der folk kan være. Vil du si noe om det å vente her? Du trenger ikke skrive navn.»

    **Svar 1.** Venterommet er fint, det. Men der ser du bare TV-en. Her ser du i det minste døra.

    **Svar 2.** Jeg satte meg på gulvet fordi han ved siden av satt på gulvet. Vi har ikke snakket sammen. Det var likevel det beste ved hele dagen.` },
    `Legg merke til hva som skjedde da Vetle spurte i stedet for bare å telle. Tallene fortalte at folk satt på gulvet. Svarene fortalte noe om hvorfor. Han fikk mer ut av den ærlige måten, selv om det kostet ham en lapp og litt mot. Slik er det ikke alltid. Noen ganger er den riktige måten også den dårligste måten å få vite noe på, og da må du velge.

    Når du skal øve til en prøve i etikk, er det lite vits i å pugge navn. Pugg heller spørsmålene. Tenk på en bestemt situasjon, gjerne en du har stått i, og kjør den gjennom de fire. Merk hvilket av dem du stiller *først*. De fleste har en favoritt, og den er det lurt å kjenne til, for det er den du bruker når du har dårlig tid.

    Husk også forskjellen på å *forklare* en teori og å *bruke* den. «Kant mente at man skal følge regler» er en forklaring, og ikke engang en god en. «Hvis alle delte skjermbilder av private samtaler, ville ingen skrevet noe ærlig lenger, og derfor bør ikke jeg gjøre det» er å bruke den.

    Her er en øvelse som tar ti minutter. Velg ett av disse valgene: å fortelle en lærer at en i klassen har jukset, å spise kjøtt, eller å legge ut et bilde der en venn ser dum ut. Skriv én setning for hver av de fire tankegangene, slik at en som *er enig* med tankegangen, ville nikket. Sett så en ring rundt den setningen som gjorde mest inntrykk på deg. Til slutt skriver du det beste motargumentet mot akkurat den. Mange opplever at de har skrevet noe de ikke er helt enige i. Det er et godt tegn. Da har du laget et argument og ikke bare en mening.

    Pass på to feller. Den ene er å stoppe når du har funnet en tankegang som gir deg det svaret du ville ha fra før. Den andre er å si at alt er like riktig fordi folk er uenige. Noen begrunnelser *er* bedre enn andre: De bygger på riktige fakta, de gjelder likt for alle, og de tåler at du bytter plass med den det går ut over.

    Til slutt et ord om å være uenig med en teori. Det har du lov til. Kant, Mill og Aristoteles er blitt motsagt av smarte mennesker i hundrevis av år, og de har tålt det fint. Men da må du møte det de *faktisk* sier, i sin beste utgave. Hvorfor det er så viktig, og så vanskelig, er tema for neste kapittel.`
  ], oppg: [
    { grad: 1, sp: "Hvem hører til hvilken tankegang: Kant, Mill, Aristoteles, Løgstrup?", svar: "Kant: pliktetikk. Mill: konsekvensetikk. Aristoteles: dydsetikk. Løgstrup: nærhetsetikk." },
    { grad: 2, sp: "Bruk vedlegg 10. a) Hvor mange talte Vetle til sammen? b) Omtrent hvor mange ganger så mange satt på gulvet som i venterommet?", svar: "a) 4 + 6 + 3 + 7 + 5 + 2 = 27 b) 27 mot 5, altså litt over fem ganger så mange." },
    { grad: 2, sp: "Du ser at en i klassen spiser alene hver dag. Skriv ett spørsmål fra hver av de fire tankegangene.", svar: "For eksempel: Plikt: Hva om alle lot være å bry seg? Konsekvens: Hva skjer hvis jeg setter meg der, og hva skjer hvis ingen gjør det? Dyd: Hva ville en modig og vennlig person ha gjort? Nærhet: Ser hen ut til å ha det bra, eller venter hen på at noen skal komme?" },
    { grad: 3, sp: "Hva kan ikke tallene i vedlegg 10 fortelle? Bruk Redskap 2 fra kapittel 1.", svar: "De forteller ikke hvorfor folk satt der, hvem de ventet på, om det var de samme personene flere kvelder, eller hvordan det er på andre tider av døgnet. De måler hvor mange som satt på gulvet klokka 19, og bare det." },
    { grad: 3, sp: "Finn feilen: «Konsekvensetikk betyr at du gjør det som er best for deg selv.»", svar: "Konsekvensetikk ser på følgene for *alle* som blir berørt, og du selv teller som én av dem. Å bare tenke på egne følger kalles egoisme." },
    { grad: 3, sp: "Et lag kan ta med ti spillere på cup. Elleve har trent hele året. Treneren må velge. Bruk trinn 1, 2 og 5 i Redskap 5.", svar: "1: Hvem skal ikke få være med, og hvem blir berørt? Den som må bli hjemme, resten av laget og treneren. 2: Hvem har trent mest, er noen skadet, kan de bytte på, og hva ble lovet på forhånd? 5: Uansett hva treneren gjør, blir noen skuffet. Et ærlig valg sier det rett ut til den det gjelder." },
    { grad: 4, sp: "«Det er galt å lyve.» «Det er aldri galt å lyve hvis det gjør noen glad.» Lag et eksempel som er vanskelig for den første, og ett som er vanskelig for den andre.", svar: "For eksempel den første: En flyktning gjemmer seg hos deg, og forfølgeren spør. Den andre: Du sier til en venn at sangen er kjempebra, og hen melder seg på en konkurranse og blir ledd av. Glede nå kan bli skade senere, og vennen mister muligheten til å velge selv." },
    { grad: 4, sp: "Vetle rev ut beskrivelsene. En forsker ville kanskje ha beholdt dem på et trygt sted. Skriv ett godt argument for hver.", svar: "For å rive: Ingen hadde sagt ja, og et ark kan bli funnet. Sykehusbesøk er noe av det mest private som finnes. For å beholde: Uten beskrivelsene vet vi ikke om noen ble talt flere ganger, og kunnskapen blir dårligere. Forskere må derfor ofte søke om lov på forhånd og fjerne alt som kan kjennes igjen." },
    { grad: 4, sp: "En avdeling har én ledig plass og to pasienter: en student på 19 og en pensjonist på 71. Hvilke opplysninger bør legen bruke når hen skal velge, og hvilke bør hen la være å bruke? Bruk de tre spørsmålene fra 6C.", svar: "Hen bør bruke hvor alvorlig det er for hver av dem, hvor stor nytte hver av dem kan ha av plassen, og hva behandlingen krever. Hen bør ikke bruke yrke, penger, tro eller hvem som er mest sjarmerende. Alder alene er ikke et av de tre spørsmålene, men kan ha noe å si for hvor stor nytten blir." },
    { grad: 5, sp: "Bør det være lov å bruke kunstig intelligens til å avgjøre hvem som skal få komme først på et sykehus? Drøft med alle fire tankegangene. Avslutt med hva du mener, og hva du er mest i tvil om.", svar: "Plikt: Pasienten har rett til en begrunnelse et menneske kan stå for. Konsekvens: Hvis maskinen gjør færre feil, redder den liv, men feil i dataene rammer mange likt. Dyd: Hva skjer med legers klokskap når de slutter å øve? Nærhet: Maskinen ser ikke ansiktet. En mellomløsning er at den gir råd, og at et menneske bestemmer og svarer for det." },
    { grad: 5, sp: "Den gylne regel sier at du skal gjøre mot andre det du vil at andre skal gjøre mot deg. Finn et tilfelle der det går galt fordi den andre er annerledes enn deg. Skriv så en bedre utgave av regelen, og prøv om du klarer å finne feil ved den også.", svar: "For eksempel: Du elsker overraskelsesfester og lager en til en som gruer seg til å være i sentrum. En bedre utgave kan være: «Gjør mot andre det *de* trenger, og spør hvis du ikke vet.» Den har også en feil: Noen ber om ting som ikke er bra for dem." }
  ] }
  ],
  sam: ["**Moral** er det du mener er rett og galt. **Etikk** er å tenke over og begrunne det.", "**Pliktetikk** (Kant): Hvilken regel gjelder? Kan jeg ønske at alle følger den? Bruk aldri mennesker bare som et middel.", "**Konsekvensetikk** (Bentham, Mill): Hva gir best resultat for alle som blir berørt?", "**Dydsetikk** (Aristoteles): Hva slags menneske vil jeg være? En **dyd** øves opp og ligger ofte mellom for lite og for mye.", "**Nærhetsetikk** (Levinas, Løgstrup): Hva trenger den som er foran meg?", "Et **dilemma** er et valg der noe viktig går tapt uansett. Når plikter kolliderer, må de veies.", "**Redskap 5:** valget og de berørte, fakta og lov, tankegangene, et svar du kan stå for, og det som går tapt.", "**Prioritering** i norske sykehus bygger på nytte, ressurser og alvorlighet."] }
]; }];
