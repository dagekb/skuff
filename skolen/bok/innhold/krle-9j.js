/* KRLE 9, kapittel 10: Kant og Mill, med lån nr. 11 og en løs lapp. Tegnehjelperne ligger på boka (v) i krle-9.js. Rommet, ballen, lappen og lommeboka er diktet opp. */
{
BOKER["krle-9"].mer = [...(BOKER["krle-9"].mer || []), () => { const v = BOKER["krle-9"].v(), { FA, S, INK, SVAK, SERIF, P, L, C, E, R, G, TX, TL, fig, TING, seddel, notat, tidslinje, stolper, lys, mork } = v;
// Den løse lappen
const lapp = () => fig(420, 170, G(210, 84, 1, R(-176, -62, 352, 124, "#fffbe9", 3, 1.6, "#cdbf97") + L("M-176 -34H176M-176 -6H176M-176 22H176", "#cfdde6", 1.4) + `<g font-family="${SERIF}" font-style="italic">` + TL(-156, -14, ["Jeg skylder Aud 300 kr.", "Betales fredag."], { a: "start", s: 25, v: 500, f: INK, lh: 32 }) + TX(150, 50, "M.", { a: "end", s: 27, v: 500, f: INK }) + `</g>`, -2), { maks: 380, alt: "En lapp fra en linjert blokk. Det står: Jeg skylder Aud 300 kr. Betales fredag. M." });
// Kants prøve i fire steg
const prove = () => { const l = [["Situasjonen", "Jeg trenger penger og vet at jeg ikke kan betale tilbake."], ["Regelen (maksimen)", "«Når jeg trenger penger, lover jeg noe jeg ikke kan holde.»"], ["Alle gjør det", "Da tror ingen på løfter mer."], ["Går det an å ville?", "Nei. Et løfte ingen tror på, er ikke et løfte."]]; return fig(640, 292, l.map(([a, b], i) => { const y = 4 + i * 73; return (i ? P(`M44 ${y - 11}L62 ${y - 11}L53 ${y + 1}Z`, FA.sjo) : "") + R(4, y, 632, 60, i === 3 ? lys(FA.rust, .84) : "#fffdf8", 8, 2.4, i === 3 ? FA.rust : FA.sjo) + TX(20, y + 25, a, { a: "start", s: 18, v: 800, f: i === 3 ? FA.rust : FA.sjo }) + TX(20, y + 48, b, { a: "start", s: 18, v: 500 }); }).join(""), { maks: 600, alt: "Kants prøve i fire steg. Situasjonen: Jeg trenger penger og vet at jeg ikke kan betale tilbake. Regelen, maksimen: Når jeg trenger penger, lover jeg noe jeg ikke kan holde. Alle gjør det: Da tror ingen på løfter mer. Går det an å ville? Nei. Et løfte ingen tror på, er ikke et løfte." }); };
// To spørsmål til den samme handlingen
const toSp = () => fig(640, 222, [["Kant", "Pliktetikk", ["Hvilken regel", "følger du, og kan", "alle følge den?"], "Ser på: handlingen selv", FA.sjo], ["Mill", "Nytteetikk", ["Hvem blir berørt,", "og hvordan går", "det med dem?"], "Ser på: følgene", FA.oker]].map(([n, e, t, s, f], i) => { const x = 4 + i * 324; return R(x, 4, 308, 214, lys(f, .87), 10, 2.6, f) + TX(x + 154, 40, n, { s: 25, v: 800 }) + TX(x + 154, 66, e, { s: 18, v: 600, f: SVAK }) + TL(x + 154, 104, t, { s: 20, v: 600, lh: 27 }) + TX(x + 154, 200, s, { s: 17.5, v: 800, f: mork(f, .72) }); }).join(""), { maks: 600, alt: "Kant, pliktetikk: Hvilken regel følger du, og kan alle følge den? Han ser på handlingen selv. Mill, nytteetikk: Hvem blir berørt, og hvordan går det med dem? Han ser på følgene." });
return [
{ navn: "Kant og Mill", f: seddel(11, "ball", { av: "gymsalen", dato: "8. juni 2000", naar: "til den som sydde den" }),
  laer: ["å prøve en handling med Kants to spørsmål", "å vurdere følgene for alle som blir berørt, slik Mill ville gjort", "å forklare hva som kan kritiseres ved begge", "å bruke begge på et dilemma uten et enkelt svar"],
  inn: [
    { les: "Frids liste, torsdag 1. oktober", av: "Rom 23. Til stede: alle tre. Magne kommer når han har ryddet løv.", tekst: `1. **Hva er det?** En slitt fotball med 32 lapper i lær. «Håndsydd» står det på engelsk. Jeg telte stingene: 690.

2. **Hvem er lånt?** Aud tok den fra gymsalen. Men hun har skrevet at den skal tilbake *til den som sydde den*. Det var i år 2000, og balldelene ble sydd i en by som heter Sialkot, i Pakistan.

3. **Løs lapp.** Mellom side 11 og 12 falt det ut en lapp. Se under.

4. **Hvem er M.?** Vi kjenner én.` },
    { f: lapp(), t: "Lappen fra låneboka" },
    `Ballen og lappen handler om det samme: Hva skylder vi noen, også når ingen kommer og krever det inn? To av de mest leste filosofene i Europa har svart svært ulikt på hvordan man finner ut hva som er rett. Begge svarene er i bruk hver dag, på skolen, på Stortinget og på sykehus. Til daglig bruker de fleste litt av begge uten å merke det.`
  ],
  del: [
  { navn: "Betales fredag", ferd: ["kr9-kant"], antall: [2, 0, 2, 2, 0], km: "KM14626", inn: [
    `«Det er min lapp, ja», sa Magne. Han holdt den langt fra seg for å kunne lese. «Våren 1998. Bilen hadde røket. Hun lånte meg tre hundrelapper.»

    «Hvilken fredag?» spurte Ronja.

    «Nei, det står jo ikke.»

    Mannen som har tenkt grundigst på den lappen, døde i 1804. **Immanuel Kant** levde hele livet i og ved byen Königsberg, i en tid som kalles **opplysningstiden**. Han mente at alle mennesker har fornuft. Derfor kan vi finne ut selv hva som er rett, og styre oss selv etter det. Det kalte han **autonomi**. Å være opplyst er å våge å bruke sin egen forstand, skrev han i 1784. Du trenger ikke at en konge eller en prest gjør det for deg.`,
    { f: F.filosof("kant"), t: "Immanuel Kant (1724–1804)" },
    `Kants viktigste regel kalles **det kategoriske imperativ**. Et *imperativ* er et påbud. «Hvis du vil ha venner, må du holde det du lover» er et **hypotetisk imperativ**: Det gjelder bare *hvis* du vil ha venner. «Hold det du lover» er **kategorisk**. Der står det ikke noe *hvis*.

    ### Første spørsmål: Kan alle gjøre det?
    Handle bare etter en regel du samtidig kan ville at alle skal følge. Regelen du *egentlig* følger, også den du ikke sier høyt, heter en **maksime**. Kant brukte selv et eksempel med lånte penger:`,
    { f: prove(), t: "Kants eget eksempel: det falske løftet" },
    { feil: "Kant spør hva som ville *skje* hvis alle gjorde det, og om det blir kaos.", rett: "Kant spør om det i det hele tatt *går an* å ville det uten å motsi seg selv. Den som lover falskt, trenger at andre er ærlige. Hen vil ha en regel for alle og et unntak for seg selv." },
    `Prøven er altså en unntaksjeger. Snik i køen, kopier leksa, la være å betale på bussen: Alt sammen virker bare så lenge de fleste andre lar være.

    ### Andre spørsmål: Er noen bare et middel?
    Kant mente at alle mennesker har **menneskeverd**, en verdi som ikke har noen pris. Et menneske er *et mål i seg selv*, verdifullt uansett hva det kan brukes til. Derfor skal du aldri behandle noen *bare* som et middel. Ordet *bare* er viktig. Du bruker bussjåføren for å komme hjem, og det er helt greit. Hen har sagt ja til jobben og får lønn. Late som du er venn med noen for å få låne notatene, er noe annet. Da er hen et redskap og vet det ikke.

    Et kjent tankeeksperiment, **trikkeproblemet**, viser hva det betyr. En vogn uten bremser er på vei mot fem personer. Trekker du i spaken, svinger den inn på et spor der den treffer én. Mange svarer at de ville trukket. Så endrer vi litt: Det finnes ingen spak. Du kan bare stanse vogna ved å dytte en mann ned på sporet. Da svarer de fleste nei, enda regnestykket er det samme.`,
    { f: F.bilde("trikk", { navn: true, anim: false }), t: "Trikkeproblemet. Fem mot én, men er det bare tallet som teller?" },
    `Kant kan forklare forskjellen. Han som blir dyttet, blir brukt *bare som et middel*. Kroppen hans er bremsekloss.

    ### Hvorfor du gjør det
    En kjøpmann gir alltid riktige vekslepenger fordi han er redd for å miste kunder. Det er *i tråd med* plikten, sa Kant, men det er ikke *av* **plikt**. Handlingen får først full moralsk verdi når du gjør det rette fordi det er rett. Da har du en **god vilje**.`,
    { eks: "Magne lovet å betale tilbake på fredag. Det er 28 år siden. Var det et falskt løfte?", los: ["**Finn maksimen:** Et *falskt* løfte er et man vet at man ikke kommer til å holde. Magne mente det da han skrev det. Han glemte det, og så ble det flaut.", "**Første spørsmål, på nytt:** Da er maksimen «Når et løfte er blitt gammelt og flaut, lar jeg være å nevne det». Kan alle følge den? Neppe. Da ville alle løfter gått ut på dato.", "**Andre spørsmål:** Er Aud bare et middel? Nei, men hun fortjener å få vite det.", "**Svar:** Han løy ikke i 1998. Men han skylder henne fortsatt 300 kroner, og plikten har ingen foreldelsesfrist hos Kant."] },
    `### Når plikter kræsjer
    Pliktetikken gir et sterkt vern: Du kan ikke ofres fordi det lønner seg for andre. Når menneskerettighetene snakker om *verdighet*, høres det ut som Kant. Men han har også fått kritikk. Hva om en morder spør deg hvor vennen din gjemmer seg? Kant holdt fast ved at du ikke har lov til å lyve, heller ikke da. De fleste synes det er galt. De mener at to plikter her står mot hverandre, å være ærlig og å verne et liv, og at den ene må veie tyngst. Det kalles **pliktkollisjon**.

    Kant skrev dessuten nedsettende om kvinner og om folk utenfor Europa. Det stemmer dårlig med hans egne ord om menneskeverd. Mange bruker i dag Kant til å kritisere Kant.`
  ], oppg: [
    { grad: 2, sp: "*Av plikt*, *bare i tråd med plikten* eller *mot plikten*? a) Hun leverer lommeboka fordi det er rett. b) Han leverer lommeboka for å få finnerlønn. c) Hun sier at hun aldri har sett den.", svar: "a) av plikt b) bare i tråd med plikten c) mot plikten" },
    { grad: 2, sp: "Du kjøper brød av en baker. Du sier at du liker en i klassen, for å få svarene på prøven. I hvilket tilfelle blir noen brukt *bare* som et middel? Forklar.", svar: "Den i klassen. Hen tror at dere er venner, og har ikke fått vite hva du egentlig er ute etter. Bakeren hjelper deg også med noe, men har valgt jobben selv og får betalt." },
    { grad: 3, sp: "Kjøpmannen gir riktige vekslepenger for å beholde kundene. En annen gjør det fordi det er rett. Kunden får like mye tilbake. Betyr forskjellen noe? Når ville den vist seg?", svar: "Den viser seg når det *ikke* lønner seg å være ærlig, for eksempel når kunden er turist og aldri kommer igjen. Da mister den første grunnen sin, mens den andre fortsatt har sin. Man kan også mene at følgen er det eneste som teller for kunden." },
    { grad: 4, sp: "Finn maksimen i hver sak, og prøv den: a) Du skriver under på en kontrakt uten å lese den. b) Du lar være å si fra at du fikk for mye igjen i butikken.", svar: "For eksempel: a) «Når noe er langt og kjedelig, lover jeg uten å vite hva.» Hvis alle gjorde det, ville en underskrift ikke betydd noe. b) «Når en feil er til min fordel, tier jeg.» Den som tier, regner med at andre sier fra når feilen går motsatt vei, og vil altså ha et unntak for seg selv." },
    { grad: 5, sp: "Morderen spør hvor vennen din er. Må du lyve, tie eller si sannheten? Lag et svar som Kant kunne ha *godtatt*, og et han ikke kunne. Hvilket er best?", svar: "Kant kunne trolig godtatt at du nekter å svare, roper på hjelp eller lukker døra. Han kunne ikke godtatt «Han gikk den veien». Mange mener at løgnen er best, for morderen har ikke krav på hjelp. Andre mener at det finnes en ærlig utvei hvis man tenker fort nok. Et godt svar sier hva som skjer hvis den ærlige utveien ikke virker." },
    { grad: 5, sp: "Finnes det en regel uten unntak? Velg én, for eksempel «ikke lyv», «ikke bryt et løfte» eller «ikke torturer noen». Let etter et tilfelle der den bør brytes. Hva sier forsøket ditt om Kant?", svar: "«Ikke lyv» faller for mange når en løgn kan redde et liv. «Ikke torturer noen» står sterkere, og FNs konvensjon mot tortur tillater ingen unntak. Et godt svar kan være at Kant har rett om noen få regler, men ikke om alle. Man kan også forsvare ham: Begynner vi å lage unntak, er det alltid noen som finner ett til." }
  ] },

  { navn: "690 sting", ferd: ["kr9-mill"], km: "KM14626", inn: [
    `Midt på 1990-tallet ble en stor del av verdens håndsydde fotballer laget i og rundt byen Sialkot. Så kom det fram at mange av dem ble sydd av barn. FN-organisasjonen ILO regnet med omtrent 7000 barn i 1996.

    Hva er rett å gjøre når du får vite det? Mange svarte: Ikke kjøp ballene! Det høres riktig ut. **John Stuart Mill** ville likevel ha bedt deg vente litt og stille et spørsmål til: *Hva skjer da?*`,
    { f: F.filosof("mill"), t: "John Stuart Mill (1806–1873)" },
    `Mill bygde videre på **Jeremy Bentham** og kalte læren **utilitarisme**, eller nytteetikk. Den er den mest kjente formen for **konsekvensetikk**, etikk som ser på følgene. Den bygger på **nytteprinsippet**: Den rette handlingen er den som gir mest mulig lykke og minst mulig lidelse for *alle* som blir berørt. Ordet *alle* er strengt. Din egen lykke teller akkurat like mye som en fremmeds i Sialkot, ikke mer. Det kalles **upartiskhet**.

    Bentham tok med dyrene også. Det avgjørende er ikke om de kan tenke eller snakke, skrev han, men om de kan *lide*.`,
    { regel: "**1.** Hvilke handlinger er mulige? **2.** Hvem blir berørt, nå og senere? **3.** Hvor stor glede eller lidelse gir hvert valg, og hvor sikkert er det? **4.** Hvilket valg gir samlet best følger?", navn: "Slik tenker en nytteetiker" },
    { tab: [["Mulighet", "Gode følger", "Dårlige følger"], ["Slutte å kjøpe", "Produsentene får det travelt", "Voksne og barn mister inntekt. Noen barn får farligere arbeid."], ["Kjøpe som før", "Familiene beholder inntekten", "Barna sitter der fortsatt"], ["Kreve voksne syere, skole og kontroll", "Barna får skole", "Dyrere, og noen faller utenfor"]], t: "Tre svar på det samme problemet" },
    `Det var omtrent det tredje som skjedde. I 1997 ble ballprodusenter, ILO og UNICEF enige om en avtale. Syingen ble flyttet fra hjemmene til egne steder der noen kunne kontrollere, og barn fikk tilbud om skole. Tallet på barn gikk kraftig ned. Men mange kvinner hadde sydd hjemme fordi de ikke kunne være borte fra huset, og en god del av dem mistet arbeidet. Følgene ble altså bedre for noen og verre for andre. Slik er det nesten alltid.

    ### Ikke all glede er lik
    Bentham regnet mest med *hvor mye* glede en handling gir. Mill mente at **kvaliteten** også teller. Å lære, skape og ha venner er mer verdt enn rask nytelse. Det er bedre å være en misfornøyd Sokrates enn en fornøyd tosk, skrev han. (Han spurte ikke toskene.)

    ### Hvor langt går friheten?
    I *Om friheten* fra 1859 satte Mill en grense for makt. **Skadeprinsippet** sier at samfunnet bare kan tvinge noen for å hindre skade på *andre*. At noe er dumt, rart eller upopulært, er ikke nok. Mill var redd for **flertallets tyranni**, at de mange skulle presse de få til å bli like dem selv.

    Mye av dette tenkte han ut sammen med kona, filosofen **Harriet Taylor Mill**. I 1867 foreslo han i det britiske parlamentet at kvinner skulle få stemme. Han tapte. Samtidig mente han at folk i koloniene ikke var klare for den samme friheten, og det blir kritisert i dag.

    ### Tre innvendinger
    - Følger er **vanskelige å forutsi**. Hvem tenkte på kvinnene i Sialkot?
    - Lykke er **vanskelig å måle**. Er din migrene verre enn min?
    - Et **mindretall kan bli ofret**. Hvis 26 elever vil ha musikk i friminuttet og én får vondt i hodet, vinner de 26 regnestykket.

    Det siste er det alvorligste. Mange nytteetikere svarer med å skille mellom to måter å regne på. **Handlingsutilitarisme** ser på følgene av hver enkelt handling. **Regelutilitarisme** spør hvilke *regler* som gir best følger over tid. I et samfunn der noen kan ofres, går alle rundt og er redde for å bli den neste. Derfor er det nyttig at alle har rettigheter.`,
    { feil: "Nytteetikk er å gjøre det jeg får mest ut av.", rett: "Det er **egoisme**. Nytteetikken krever det motsatte: at du teller deg selv som *én*, verken mer eller mindre." }
  ], oppg: [
    { grad: 3, sp: "Hva sier skadeprinsippet om a) å farge håret grønt b) å spille høy musikk klokka to om natta c) å spise bare chips i en uke?", svar: "a) Det skader ingen andre, så ingen kan nekte deg det. b) Det går ut over andres søvn, så det kan forbys. c) Det går mest ut over deg selv, så andre kan advare, men ikke tvinge. For barn er det annerledes: Mill mente at prinsippet gjaldt voksne." },
    { grad: 4, sp: "Bruk de fire spørsmålene på forslaget «Ingen telefoner på skoleturen». Hvem blir berørt som man lett glemmer?", svar: "Mulige handlinger er forbud, fri bruk eller avtalte tider. Berørte er elevene, lærerne og foreldrene, men også en elev som bruker telefonen til blodsukkermåling, eller en som er redd og trenger å ringe hjem. Et avtalt tidspunkt med unntak gir trolig best samlede følger. Andre svar er gode hvis regnestykket vises." },
    { grad: 5, sp: "26 vil ha musikk, og én får migrene. Løs saken først som handlingsutilitarist, så som regelutilitarist og til slutt som Kant. Hvem gir det beste svaret, og hvem gir den beste begrunnelsen?", svar: "Handlingsutilitaristen kan ende med musikk, men må ta med at migrene er mye verre enn å savne en sang. Regelutilitaristen vil ha en regel alle kan leve trygt med: Ingen skal bli syk av fellesskapet. Kant ville sagt at eleven ikke kan brukes som middel for de andres hygge. Svarene kan bli like selv om begrunnelsene er ulike." }
  ] },

  { navn: "Det Magne hadde lovet", km: "KM14626", inn: [
    `Magne ble stående med lappen i hånda. Da la Frid låneboka på bordet, oppslått på side 12.

    «Vi spurte deg hvor ofte nøkkelen var i bruk», sa hun. «Du sa én gang i året.»

    «Det stemmer.»

    «Hver oktober.»

    Magne så på linjene. «Dere spurte hvor ofte», sa han. «Dere spurte ikke *hvem*.»

    Det ble stille.

    «*Hvem?*» sa Kacper.

    Magne la fra seg lappen. «Det har jeg lovet å ikke si.»`,
    { f: toSp(), t: "To spørsmål til den samme handlingen" },
    `Her er dilemmaet hans. Han har gitt et løfte til én. Tre andre trenger å vite noe, og om elleve dager kommer containeren. Han kan ikke gjøre alle til lags.

    **Kant** ville spurt om maksimen: «Når noen spør meg pent nok, bryter jeg løfter.» Kan alle følge den? Da er et løfte bare et løfte til noen spør. Magne må tie. Men Kant ville vært like streng med noe annet: Han kan ikke *lyve* og si at det er ham selv.

    **Mill** ville spurt hvem som blir berørt. Hva skjer med det som er lånt i rom 12, hvis ingen får vite det i tide? Hva skjer med tilliten hvis Magne snakker? Kanskje er det verst om ingen ringer den som hver høst har brukt nøkkelen.

    **Dydsetikeren** ville spurt hva et *trofast og klokt* menneske gjør. Trofasthet er ikke å tie for enhver pris. Det er å gjøre det den andre stolte på deg for.`,
    { visste: "Kant fikk selv bruk for forskjellen på å lyve og å la være å si alt. I 1794 krevde den prøyssiske kongen at han sluttet å skrive om religion. Kant lovet det «som Deres Majestets tro undersått». Da kongen døde tre år senere, begynte han å skrive om religion igjen. Han var jo ikke lenger *den* kongens undersått. Filosofer krangler ennå om det var ærlig." },
    `Ronja hadde ikke sagt noe på en stund.

    «Et løfte tilhører den som *fikk* det», sa hun. «Ikke den som ga det. Du kan ikke slippe deg selv fri. Men hun kan.»

    Magne så på henne.

    «Du trenger ikke å si noe til oss», sa Ronja. «Du kan bare gå og spørre henne om du får lov.»

    «Jeg har ikke sagt at det er en *hun*», sa Magne. Så begynte han å le. «Det var jaggu på tide.»`,
    { eks: "Ingen av de tre modellene fant Ronjas løsning. Hvorfor ikke?", los: ["**Se på spørsmålet de svarte på:** «Skal Magne holde løftet eller bryte det?» Da finnes det bare to svar.", "**Se på hva Ronja gjorde:** Hun spurte om det var de eneste to. Den som fikk løftet, kan løse ham fra det.", "**Prøv løsningen:** Kant: Alle kan ville at løfter kan oppheves av den som fikk dem. Mill: Ingen taper på det. Dyd: Magne er både trofast og hjelpsom.", "**Merk:** Et dilemma er ikke alltid ekte. Se etter en tredje vei før du velger mellom to dårlige. Noen ganger finnes den ikke, og da må du velge likevel."] },
    { tab: [["Modell", "Spør", "Sterk når", "Svak når"], ["Plikt", "Er regelen god for alle?", "noen kan bli ofret", "to plikter kræsjer"], ["Nytte", "Hva blir følgene?", "mange blir berørt", "følgene er ukjente"], ["Dyd", "Hva slags menneske blir jeg?", "ingen ser deg", "du må velge fort"]], t: "Tre etiske modeller du kan bruke sammen" },
    { les: "Kvittering nr. 11", av: "Skrevet i låneboka", tekst: `**Fotball, håndsydd.** Ikke levert. Kacper skrev til firmaet som står på ballen. De svarte samme dag, veldig vennlig, at de ikke har navn på dem som sydde i 1990-årene. *Hvem har vi glemt å spørre?* Akkurat her er svaret: henne eller ham som gjorde 690 sting. Vi får aldri vite det. Ballen skal være med videre, og lappen skal sitte på.

    **Lapp, 300 kr.** Ronja sa at i morgen er det fredag.

    **PS, klokka 14.40.** Magne kom tilbake. Han hadde ringt. «Torsdag i høstferien», sa han. «Klokka elleve. Ta med varme klær, og ta med nøkkelen.» Han var nesten ute av døra da han snudde seg. «Hun lurte på hva som hadde tatt dere så lang tid.»` }
  ], oppg: [
    { grad: 1, sp: "Hvilken modell bruker de? a) «Tenk om alle gjorde sånn!» b) «Flest får det bedre av det.» c) «Slik gjør ikke en god venn.»", svar: "a) pliktetikk (Kant), hvis poenget er at regelen ikke kan gjelde alle b) nytteetikk (Mill) c) dydsetikk" },
    { grad: 2, sp: "Forklar med egne ord hvorfor Magne ikke kan slippe seg selv fri fra løftet, mens den som fikk det, kan det.", svar: "Et løfte gir den andre rett til å stole på noe. Den retten er det den andre som har. Derfor er det bare den andre som kan gi den fra seg. Hvis den som lover, kunne oppheve løftet, ville det ikke vært verdt noe." },
    { grad: 3, sp: "Magne svarte «én gang i året» i august. Det var sant. Var det ærlig? Bruk Kants to spørsmål.", svar: "Han løy ikke, men han lot dem tro noe som ikke stemte. Maksimen «Jeg svarer sant, men slik at du misforstår» er vanskelig å ville for alle. På den andre siden hadde han et løfte å holde, og han hindret dem ikke i å spørre videre. Mange vil si at det er greit å tie, men ikke å lure." },
    { grad: 4, sp: "En venn har fortalt deg i all fortrolighet at hen skader seg selv, og du måtte love å ikke si det. Hva gjør du? Bruk minst to modeller.", svar: "Her bør du si fra til en voksen. Mill: Faren for vennen veier mye tyngre enn at hen blir sint. Dyd: En trofast venn gjør det den andre *trenger*. Også en som tenker på plikt, kan si at plikten til å verne liv veier tyngst. Du kan si til vennen at du må få hjelp, og bli med. Alarmtelefonen, 116 111, og Mental Helse, 116 123, svarer hele døgnet." },
    { grad: 5, sp: "Lag et dilemma fra skolehverdagen der Kant og Mill gir *ulike* svar. Skriv begge svarene så godt at en leser ikke kan se hvem du er enig med. Finnes det en tredje vei?", svar: "Et godt dilemma setter en regel mot gode følger, for eksempel: Skal du si til læreren hvem som jukset, når hele klassen ellers må ta prøven på nytt? Et godt svar gir begge sider en sterk begrunnelse, og prøver ut en tredje vei, som å be den som jukset, si det selv." }
  ] },

  { navn: "Test deg selv", inn: [
    `I mai 2000 var 10B på leirskole. På en sti fant de en lommebok med 1200 kroner. De visste hvem som eide den: en mann på nabogården som hadde kjeftet på dem to dager på rad. Turkassa manglet omtrent 1200 kroner. Aud lot dem holde rettssak på peisestua og satt selv på en stol i hjørnet og skrev.`,
    { les: "Løst ark 10: saken om lommeboka", av: "Referat, 10B, 11. mai 2000. Auds merknader i kursiv.", tekst: `**Hanne:** Han er rik. Vi er 24. 24 glade mot én sur. Det er bare matte. *Teller 24 like mye som 24, og én som én. Bra. Har glemt følgene hvis det blir kjent.*

    **Tor Egil:** Hvis alle beholdt det de fant, hadde ingen turt å gå med lommebok. *Nesten Kant. Han snakker om hva som ville skje.*

    **Farah:** Du vil jo at *andre* skal levere tilbake *din*. Da vil du ha en regel for deg og en for resten. *Der ja.*

    **Hanne:** Vi kan jo beholde halvparten. *Kompromiss mellom rett og galt. Blir fort halvt galt.*

    **Ole:** Vi leverer den. Så får vi sikkert finnerlønn. *Mill? Nei. Egoisme i finere klær.*

    **Farah:** Han var kjip mot oss. Men jeg har ikke lyst til å bli en som sjekker om folk er hyggelige før jeg er ærlig. *Skriv den setningen på veggen.*

    **Vedtak:** Leveres. 22 mot 2. *Han telte pengene foran oss. Så sa han at vi hadde laget bråk etter klokka elleve. Det hadde vi.*` },
    `Følgene ble altså ikke spesielt gode. Mannen ble ikke hyggelig, turkassa manglet fortsatt 1200 kroner, og ingen fikk finnerlønn. Hvis nytte er alt, var det kanskje en dårlig dag for etikken. Likevel hadde ingen av de 24 angret, skriver Aud nederst på arket. Det er verdt å tenke over hva det var de fikk.

    ### Å drøfte et dilemma skriftlig
    På en prøve er det sjelden svaret ditt som gir poeng. Det er veien dit. Bruk fem avsnitt:

    1. **Saken.** Hva er valget, og hvem gjelder det? To setninger.
    2. **Første modell.** Si hvilken, still spørsmålet den stiller, og svar.
    3. **Andre modell.** Gjør det samme. Pass på at den får like god plass.
    4. **Innvending.** Hva er svakheten ved svaret du heller mot?
    5. **Konklusjon.** Hva ville du gjort, og hva er grunnen som veier tyngst?

    Skriv «Kant ville *spurt*» og ikke «Kant *mener* at du skal levere lommeboka». Han har aldri hørt om lommeboka. Det er du som bruker tanken hans, og det er du som kan bruke den feil. Prøv også å bytte ut navnet hans med «jeg» til slutt. Klarer du å stå for setningen da, har du forstått den.

    Vær like nøye med ordene *rett* og *lov*. At noe er lov, betyr at staten ikke straffer deg. At noe er rett, er en etisk vurdering, og den må du begrunne selv.`,
    { tab: [["Setning", "Hva er galt?", "Bedre"], ["Kant sier at det blir kaos.", "Det er en følge.", "Kant ville spurt om alle kan følge regelen."], ["Mill sier at flertallet bestemmer.", "Han talte lykke, ikke stemmer.", "Mill ville spurt hvor mye hver enkelt blir berørt."], ["Dyd er å være snill.", "For smalt.", "Dyder er gode egenskaper, som mot og ærlighet."]], t: "Tre vanlige feil i svar om etikk" }
  ], oppg: [
    { grad: 1, sp: "Hva betyr ordene? a) maksime b) autonomi c) upartiskhet d) utilitarisme", svar: "a) regelen du egentlig handler etter b) å styre seg selv etter egen fornuft c) at alle teller like mye d) nytteetikk: Det rette er det som gir best følger for alle" },
    { grad: 2, sp: "Hvorfor kaller Aud forslaget til Ole «egoisme i finere klær»? Hva måtte han ha sagt for at det skulle blitt nytteetikk?", svar: "Han vil levere fordi *de selv* kan tjene på det. En nytteetiker måtte ha tatt med alle: mannen, klassen og folk som senere mister noe og håper å få det igjen." },
    { grad: 3, sp: "Hva er forskjellen på det Tor Egil og det Farah sier? Hvorfor skriver Aud «Der ja» bare om den ene?", svar: "Tor Egil ser på følgen: Folk ville blitt redde for å gå med lommebok. Farah ser på motsigelsen: Du vil ha én regel for deg selv og en annen for resten. Det siste er Kants poeng." },
    { grad: 4, sp: "Regn på det slik Mill ville gjort. Hvem blir berørt hvis de *beholder* pengene? Lag en liste med minst fem, og vurder hvor sikre følgene er.", svar: "For eksempel: elevene (en bedre tur, men kanskje dårlig samvittighet), mannen (mister pengene, ganske sikkert), Aud og skolen (dårlig rykte hvis det oppdages, usikkert), neste klasse på leirskolen (blir kanskje nektet plass, usikkert) og folk som senere mister noe (mindre tillit, lite, men gjelder mange)." },
    { grad: 4, sp: "En selvkjørende bil må velge mellom å bremse for sent foran en syklist eller svinge ut i en grøft med passasjeren. Hvem skal ha bestemt på forhånd hva den gjør? Bruk trikkeproblemet, og si hva som er annerledes her.", svar: "Som i trikkeproblemet står liv mot liv. Forskjellen er at ingen velger i øyeblikket: Noen har bestemt en *regel* lenge før. Da passer både Kant og regelutilitarismen, for begge spør hvilken regel alle kan leve med. Man kan mene at det bør være politikere og ikke bilfirmaet, for firmaet kan ha lyst til å verne sine egne kunder." },
    { grad: 5, sp: "Drøft med fem avsnitt: Er det galt å kjøpe en T-skjorte når du ikke vet hvem som har sydd den, og hvordan de har det?", svar: "Et godt svar avklarer saken (hva vet du, og hva kunne du funnet ut?), bruker for eksempel Kant (Blir den som syr, bare et middel, eller har hen sagt ja og fått lønn?) og Mill (Hvem mister hva hvis mange slutter å kjøpe?), har en innvending mot sitt eget syn og ender med noe man faktisk kan gjøre, som å spørre butikken, bruke klærne lenger eller støtte krav om bedre lønn." }
  ] }
  ],
  sam: ["**Kant** og pliktetikken ser på handlingen selv. **Mill** og nytteetikken ser på følgene.", "**Det kategoriske imperativ**: Følg bare en regel (**maksime**) du kan ville at alle følger, og behandle aldri noen *bare* som et middel.", "Handlingen har full moralsk verdi når den gjøres **av plikt**. Når to plikter ikke kan følges samtidig, heter det **pliktkollisjon**.", "**Nytteprinsippet**: Velg det som gir mest lykke og minst lidelse for alle. Alle teller likt (**upartiskhet**).", "**Skadeprinsippet**: Samfunnet kan bare tvinge noen for å hindre skade på andre.", "Kritikk mot nytteetikken: Følger er vanskelige å forutsi, lykke er vanskelig å måle, og et mindretall kan bli ofret. **Regelutilitarisme** er ett svar på det.", "**Dydsetikk** spør hva slags menneske du vil være.", "Se etter en tredje vei før du velger. Et løfte kan oppheves av den som fikk det."] }
]; }];
}
