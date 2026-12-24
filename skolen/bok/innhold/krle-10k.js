/* KRLE 10, kapittel 11: kilder, drøfting og muntlig eksamen (KM14617, KM14618, KM14614, KM14621, KM14612, KM14616).
   Løsningen på den blanke lappen står bare i 11D. Den skal ikke nevnes i fasit, figurtekster eller sammendrag.
   Kilder: forskrift til opplæringslova §§ 9-28, 9-32 og 9-33, udir.no (presentasjon er frivillig), Pew Research Center: The World's Muslims (2012). */
{
BOKER["krle-10"].mer = [...(BOKER["krle-10"].mer || []), () => { const v = BOKER["krle-10"].v(), { FA, S, INK, SVAK, SERIF, P, L, C, E, R, G, TX, TL, fig, pil, lys, mork, sak, stolper, kort, notat, TEGN } = v;
// Et døgn fra 18 til 18
const dogn = () => { const x0 = 14, b = 612 / 24, blokk = [[0, 1, FA.rod, "1"], [1, 3, FA.fjord, "2"], [4.5, 9, "#4c5a68", "Søvn"], [13.5, 2, FA.gul, "3"], [16, 1.5, FA.lilla, "4"], [22, 2, FA.graa, "5"]]; return fig(640, 268, R(x0, 44, 612, 52, "#eceae2", 6, 1.8, "#b9b2a0") + blokk.map(([s, n, f, t]) => R(x0 + s * b, 44, n * b, 52, f, 4) + TX(x0 + (s + n / 2) * b, 76, t, { s: 19, v: 800, f: f === FA.gul ? S : "#fff" })).join("") + [[0, "18"], [6, "24"], [12, "06"], [18, "12"], [24, "18"]].map(([h, t]) => L(`M${x0 + h * b} 36v8`, FA.graa, 2) + TX(x0 + h * b, 28, t, { s: 17.5, v: 700, a: h === 0 ? "start" : h === 24 ? "end" : "middle" })).join("") + [["1", "Les spørsmålet. Velg to eller tre punkter.", FA.rod], ["2", "Finn kilder. Skriv hvor du fant hver ting.", FA.fjord], ["3", "Lag stikkord. Bygg svaret.", FA.gul], ["4", "Si det høyt til noen. To ganger.", FA.lilla], ["5", "Legg det bort. Spis noe.", FA.graa]].map(([n, t, f], i) => C(30, 124 + i * 31, 12, f) + TX(30, 130 + i * 31, n, { s: 17, v: 800, f: f === FA.gul ? S : "#fff" }) + TX(54, 130 + i * 31, t, { a: "start", s: 18.5, v: 600 })).join(""), { maks: 620, alt: "Et døgn fra klokka 18 til klokka 18, delt i fem deler og søvn. Mer enn halve døgnet er tomt eller søvn." }); };
// Kaia: dekket er påstanden, pælene bærer, og premissene står under vann
const kaia = () => fig(640, 306, R(0, 168, 640, 138, "#a9c9d6", 0) + L("M0 168q16 -8 32 0t32 0t32 0t32 0t32 0t32 0t32 0t32 0t32 0t32 0t32 0t32 0t32 0t32 0t32 0t32 0t32 0t32 0t32 0t32 0", "#5b8ea3", 3) + [90, 320, 550].map(x => R(x - 15, 72, 30, 222, "#8a6a48", 3, 2.2, "#5a4028") + L(`M${x - 5} 90V280`, "#6d5236", 2)).join("") + R(20, 38, 600, 38, "#b98a5c", 4, 2.4, "#5a4028") + TX(320, 64, "Påstand", { s: 21, v: 800, f: S }) + [[90, "Begrunnelse"], [320, "Eksempel"], [550, "Svar på innvending"]].map(([x, t]) => R(x === 550 ? 450 : x - 84, 106, x === 550 ? 186 : 168, 34, "#fffefa", 5, 2, S) + TX(x === 550 ? 543 : x, 129, t, { s: 18, v: 700, f: S })).join("") + [[90, ["Det du tar", "for gitt"]], [320, ["Er eksempelet", "typisk?"]], [550, ["Er det den", "beste?"]]].map(([x, l]) => R(Math.min(x - 78, 640 - 164), 206, 156, 60, lys(FA.fjord, .82), 5, 1.6, FA.fjord) + TL(Math.min(x, 554), 231, l, { s: 17.5, v: 600, f: S, lh: 23 })).join(""), { maks: 600, alt: "En kai på tre pæler. Dekket er påstanden. Pælene er begrunnelse, eksempel og svar på en innvending. Under vannet står spørsmålene om det som blir tatt for gitt." });
// Tretti minutter
const halvtime = () => { const x0 = 14, b = 612 / 30; return fig(640, 196, R(x0, 46, 5 * b, 54, FA.gul, 4, 1.8, "#8a6420") + R(x0 + 5 * b, 46, 13 * b, 54, FA.fjord, 4, 1.8, mork(FA.fjord, .6)) + R(x0 + 18 * b, 46, 12 * b, 54, FA.natt, 4, 1.8, "#14293b") + TX(x0 + 2.5 * b, 80, "Start", { s: 19, v: 800, f: S }) + TX(x0 + 11.5 * b, 80, "Samtale om temaet", { s: 19, v: 800, f: "#fff" }) + TX(x0 + 24 * b, 80, "Resten av faget", { s: 19, v: 800, f: "#fff" }) + [[0, "0", "start"], [5, "ca. 5", "middle"], [18, "ca. 18", "middle"], [30, "30 min", "end"]].map(([m, t, a]) => TX(x0 + m * b, 32, t, { s: 17.5, v: 700, a })).join("") + TL(x0, 126, ["En kort presentasjon,", "hvis du vil det"], { a: "start", s: 17.5, v: 500, lh: 23 }) + TL(x0 + 230, 126, ["«Hva mener du med?»", "«Hvorfor?» «Er alle enige?»"], { a: "start", s: 17.5, v: 500, lh: 23 }) + TL(626, 174, ["Her får du vise mer enn temaet."], { a: "end", s: 17.5, v: 500 }), { maks: 620, alt: "Et eksempel på hvordan inntil tretti minutter kan bli brukt: en kort start, samtale om temaet og spørsmål fra resten av faget." }); };
// Stemmeseddelen
const seddel = () => fig(480, 176, R(6, 6, 400, 164, "#fffefa", 4, 2.2, "#b9ad90") + R(6, 6, 400, 36, FA.natt, 4) + TX(206, 30, "STEMMESEDDEL · SAK 11", { s: 17.5, v: 800, f: "#fff", ls: 1 }) + TX(206, 74, "Bør folkepanelet bli fast?", { s: 22, v: 800, f: S }) + [["Ja", 112], ["Nei", 222]].map(([t, x]) => R(x, 92, 30, 30, "#fff", 3, 2.6, FA.natt) + TX(x + 42, 114, t, { a: "start", s: 21, v: 700, f: S })).join("") + TX(206, 154, "Plass 13", { s: 18, v: 600, f: "#6b6455" }) + G(452, 22, 1, L("M0 0L-24 108", FA.rod, 11) + L("M0 0L-24 108", mork(FA.rod, .7), 2) + P("M-29 107L-27 128L-18 109Z", "#e8d3a4", 1.6) + P("M-28 121L-27 128L-24 122Z", S)), { maks: 360, alt: "En stemmeseddel til sak 11 med to tomme ruter, Ja og Nei. Nederst står det plass 13. Ved siden av ligger en blyant." });
// Oppsummering: fem ledd med hvert sitt bindeord
const ledd = () => { const l = [["Påstand", "«Jeg mener at …»", FA.natt], ["Begrunnelse", "«… fordi …»", FA.fjord], ["Eksempel", "«Det så vi da …»", FA.gul], ["Motargument", "«På den andre siden …»", FA.rod], ["Avveining", "«Likevel …»", FA.lilla]]; return fig(640, 262, l.map(([n, t, f], i) => { const x = 6 + i * 34, y = 4 + i * 52; return R(x, y, 490, 44, lys(f, .82), 6, 2, f) + C(x + 26, y + 22, 14, f) + TX(x + 26, y + 28, String(i + 1), { s: 17, v: 800, f: i === 2 ? "#26303a" : "#fff" }) + TX(x + 54, y + 28.5, n, { a: "start", s: 18.5, v: 800, f: S }) + TX(x + 206, y + 28.5, t, { a: "start", s: 18, v: 500, f: S }); }).join(""), { maks: 620, alt: "Fem ledd i et resonnement, som trinn. 1, påstand: «Jeg mener at …» 2, begrunnelse: «… fordi …» 3, eksempel: «Det så vi da …» 4, motargument: «På den andre siden …» 5, avveining: «Likevel …»" }); };
return [
/* ============================== 11 ============================== */
{ navn: "Du må møte", f: sak(11, "Bør folkepanelet i Elvesund bli fast?", ["Ja", "Nei"], TEGN.stol()),
  laer: ["å lese en problemstilling og forberede et svar på ett døgn", "å sammenligne og vurdere kilder til kunnskap om religioner og livssyn", "å bygge et resonnement som tåler en innvending", "å gjennomføre en fagsamtale, også når du ikke vet svaret"],
  inn: [
    { les: "Brev, torsdag 3. juni", av: "Fra Birger Solli, sekretær. Til vara, plass 13", tekst: `Hei.

    Siste møte er torsdag 10. juni klokka 18.00. Kommunestyret spør om panelet bør bli **fast**, med nye tolv hvert år. Det koster 310 000 kroner i året.

    Jeg tenkte at de som skal svare, burde vise hva de har lært. Derfor blir det slik: Et døgn før møtet sender jeg ut *ett* spørsmål til alle. På møtet trekker jeg tre navn. De tre får opptil tretti minutter hver. Etterpå stemmer vi.

    Du trenger ikke møte.` },
    `Så gikk det nesten en uke. Onsdag kveld kom det et brev til. Det var ikke langt.`,
    { les: "Beskjed, onsdag 9. juni klokka 18.00", av: "Fra Birger Solli. Til plass 13", tekst: `Hei. Én av de tolv kommer ikke i morgen. Det er ikke farlig, og vedkommende er i godt humør.

    **Du må møte.**

    Spørsmålet er: ***Må vi være enige om hva som er sant, for å bli enige om hva som er rett?***

    Du har et døgn. Du har de samme papirene som de andre. Det har du hatt hele tiden. B.S.` },
    { gjor: "Skriv **Sak 11, før**. Skriv også det første svaret du kommer på til spørsmålet fra Birger, med én setning. Ta vare på den.", navn: "Din stemme, før" }
  ],
  del: [
  { navn: "Et døgn", ferd: ["kr10-kildekritikk"], antall: [1, 1, 1, 1, 1], km: "KM14617 KM14612", inn: [
    `Et døgn er mer enn det høres ut som. Det er også det du får til muntlig eksamen, så dette er en god dag å øve på.`,
    { f: dogn(), t: "Et forslag. Begynner du klokka 18, er mye gjort før du legger deg." },
    `### Les spørsmålet ord for ord
    *Må vi være enige om hva som er sant, for å bli enige om hva som er rett?* Strek under ordene som bærer:

    - **Må**: Det står ikke *bør* eller *kan*. Ett eksempel på at det går *uten*, er nok til å svare nei.
    - **Sant**: Fakta eller tro? At «Havdis» forliste, er sant på en annen måte enn at Gud finnes.
    - **Rett**: Loven, eller det vi mener er riktig?
    - **Enige**: Om alt, eller om nok til å handle?

    Hvert ord er en dør inn. Velg to. Den som går gjennom alle fire, rekker bare å stikke hodet inn.

    ### Hvem vet det du trenger å vite?
    I 8. trinn lærte du å spørre *hvem, hvorfor og når*, og å skille primærkilder fra sekundærkilder. Du lærte også at en **normativ** kilde sier hvordan noe *bør* være, mens en **beskrivende** kilde sier hvordan noe *er*. Nå får du bruk for alt på en gang. Her er to kilder om den samme saken:`,
    { les: "To kilder om bønn i islam", av: "Den første er skrevet for denne boka, slik en moské gjerne sier det", tekst: `**Kilde A, nettsiden til en moské:** «Muslimer ber fem ganger om dagen. Bønnen er en av de fem søylene og følger sola.»

    **Kilde B, en undersøkelse fra Pew Research Center (2012):** Muslimer i 39 land ble spurt om de ber alle de fem daglige bønnene. Svarene var svært ulike.` },
    { f: stolper([["Afghanistan", 88, FA.natt, "88 %"], ["Irak", 83, FA.natt, "83 %"], ["Egypt", 53, FA.fjord, "53 %"], ["Pakistan", 42, FA.fjord, "42 %"], ["Bangladesh", 30, FA.fjord, "30 %"], ["Aserbajdsjan", 21, FA.gul, "21 %"], ["Kasakhstan", 2, FA.gul, "2 %"]], { venstre: 150, hoyre: 76, rad: 34, topptall: 100, topp: "Andel som svarte at de ber alle fem bønnene" }), t: "Sju av landene i undersøkelsen. *Kilde: Pew Research Center, 2012.*" },
    `Hvem av dem lyver? Ingen. Kilde A er **normativ** og ser **innenfra**: Den forteller hva idealet er. Kilde B er **beskrivende** og ser **utenfra**: Den forteller hva folk svarer. Skal du forklare *hva* bønnen er, trenger du A. Skal du si noe om *hvor mange* som ber, trenger du B. Og den beste setningen bruker begge:

    > «Fem daglige bønner er et ideal i islam, men hvor mange som følger det, varierer mye fra land til land.»

    B har også svakheter. Folk kan svare at de ber *mer* enn de gjør, fordi de synes at de burde. Rapporten er fra 2012. Og den kan ikke fortelle hva bønnen *betyr* for den som ber.

    ### Tendens
    Nesten alle kilder peker i en retning. Det kalles **tendens**. En misjonær som skrev hjem i 1890, ville gjerne vise at arbeidet trengtes. En moské vil gjerne vise det beste ved islam. En avis vil gjerne bli lest. Tendens gjør ikke en kilde ubrukelig. Den forteller deg hva du må sjekke et annet sted. Misjonærens brev er en dårlig kilde til hva folk på stedet trodde, men en svært god kilde til hva *misjonæren* tenkte.

    ### Når kilden er en maskin
    Harpreet ville ha et vers fra Koranen om uenighet, og spurte en KI. Han fikk «sure 9, vers 214», pent formulert. Så slo han opp. Sure 9 har 129 vers i de fleste utgaver, og aldri 214.

    KI er god til å foreslå søkeord og forklare vanskelige ord. Men den lager tekst som *ligner* på et svar, og kan finne på både sitater og bøker. Den har dessuten ingen **avsender** du kan spørre om hvorfor. Regelen er enkel: Alt du vil *si*, må du ha funnet et sted til.`,
    { regel: "**Jeg har brukt** … **fordi** … **En svakhet ved kilden er** … **Derfor sammenlignet jeg den med** …", navn: "Én setning om kilden din" },
    { eks: "Er Birgers protokoller en god kilde til hva som skjedde i panelet?", los: ["**Hvem?** Sekretæren. Han var der hver gang. Det er en primærkilde.", "**Hvorfor?** For å skrive ned vedtak, ikke for å fortelle hvem som mente hva.", "**Når?** Samme kveld. Det er bra.", "**Tendens?** Han er høflig. Når det sto tre mot åtte, skrev han «mindretallet», og aldri hvem.", "**Passer den til spørsmålet?** *Hva ble bestemt?* Ja. *Hvor mange stemte?* Ja. *Hvorfor var en lapp blank?* Nei. Der har kilden ingenting å si, og det sier den også selv."] }
  ], oppg: [
    { grad: 2, sp: "Er setningen normativ eller beskrivende? a) «En buddhist skal ikke skade levende vesener.» b) «Omtrent halvparten av menigheten kom til messen.» c) «Sabbaten er en hviledag.»", svar: "a) Normativ. b) Beskrivende. c) Den kan være begge deler. Den beskriver hva dagen er i jødisk tradisjon, og sier samtidig hvordan den bør holdes. Mange jøder holder den på ulike måter." },
    { grad: 3, sp: "Lag en *kildesetning* etter mønsteret i ruta over. Den skal handle om figuren fra Pew.", svar: "For eksempel: «Jeg har brukt en undersøkelse fra Pew Research Center fra 2012 fordi den spurte muslimer i mange land om det samme. En svakhet ved kilden er at den er gammel, og at folk kan svare slik de synes de burde. Derfor sammenlignet jeg den med det en moské selv skriver om bønn.»" },
    { grad: 4, sp: "Du skal finne ut hva læstadianere i Nord-Norge tenker om TV og musikk i dag. Velg tre kilder av ulikt slag, og si hva hver av dem kan og ikke kan gi deg.", svar: "For eksempel: 1) Et intervju med Johannes eller en annen læstadianer: gir én persons grunner og ord, men ikke hva alle mener. 2) En forskningsartikkel: gir oversikt over ulike retninger, men kan være noen år gammel. 3) Nettsiden til en forsamling: viser hva de lærer at man bør gjøre, men ikke hva folk faktisk gjør hjemme." },
    { grad: 5, sp: "«Bare de som selv tror, kan vite hva en religion er.» Drøft påstanden. Bruk ordene *innenfra* og *utenfra*, og minst ett eksempel på noe hver av dem kan overse.", svar: "For: Den som tror, vet hvordan det kjennes, og hva ordene betyr i praksis. En forsker kan telle bønner uten å forstå hvorfor noen gråter. Mot: Den som er innenfor, kan ta mye for gitt, bare kjenne sin egen retning eller la være å fortelle om det som er vanskelig. Utenfra ser man lettere historien, forskjellene og det som ligner på andre religioner. Et rimelig svar er at de vet *ulike* ting, og at man trenger begge." }
  ] },

  { navn: "Det som bærer", ferd: ["kr10-drofte"], antall: [1, 1, 1, 1, 1], km: "KM14618 KM14614 KM14621", inn: [
    `Du har kildene. Nå skal de bære noe. Mange svar til eksamen er *hauger*: Alt i dem er riktig, men tingene ligger ved siden av hverandre. Et **resonnement** er en rekke. Hvert ledd hviler på det forrige.`,
    { f: kaia(), t: "En påstand er et dekk. Det er pælene som bestemmer hvor mye det tåler." },
    `### Fem ledd
    Her er et svar på spørsmålet fra Birger, med ett navn på hvert ledd:

    > Vi trenger ikke være enige om hva som er sant, for å bli enige om mye av det som er rett. (*påstand*) Det er fordi ulike sannheter kan føre til den samme handlingen. (*begrunnelse*) I sak 4 var familiene til de tre fra «Havdis» uenige om hva som skjer etter døden, og likevel sto alle på kaia rundt de samme tre lyktene. (*eksempel*) På den andre siden kan uenigheten komme tilbake når rettigheter kolliderer, for da må vi gi en grunn. (*motargument*) Jeg mener likevel at det er mulig å begynne uten enighet, og at det er bedre enn å vente. (*avveining*)

    Prøv å ta bort ett ledd. Uten begrunnelsen henger påstanden i lufta. Uten motargumentet har ingen prøvd om kaia tåler vekten.

    ### To slags sant
    Det svaret er bra. Men det har en svakhet, og en god samtalepartner finner den. Hva om noen hadde sagt at «Havdis» *aldri forliste*? Da hadde det ikke blitt noen markering.

    Vi klarte oss altså uten å være enige om **trossannheter**. Vi klarte oss ikke uten å være enige om **fakta**. Saken med Embla viste det samme: Først måtte alle være enige om at det var en maskin. Saken med taket også: Uten rapporten fra FN hadde det ikke vært noe å veie. Og det falske bildet av Mahnaz var farlig nettopp fordi det ødela gulvet vi står på når vi er uenige.

    Slik skjerper du en påstand: Du gjør den *mindre*, så den tåler mer.

    > «Vi trenger ikke være enige om *tro* for å bli enige om hva som er rett, men vi må være enige om *noen fakta*.»

    ### Det du tar for gitt
    Under hvert argument ligger det noe som ikke blir sagt høyt. Det kalles et **premiss**. Finner du det, kan du spørre om det stemmer. Et argument er aldri sterkere enn premissene sine.`,
    { eks: "Finn det skjulte premisset: «Terje er ateist, så han burde ikke ha stemt i saken om kirken.»", los: ["**Sagt høyt:** Terje er ateist. Derfor burde han ikke ha stemt.", "**Skjult:** *Bare de som deler troen, bør bestemme over et hellig sted.*", "**Prøv premisset et annet sted:** Da kunne bare de som regner Bassevárri som hellig, ha stemt om rampa. Nesten hele panelet måtte ha gått hjem.", "**Hva nå?** Noen vil si: Ja, nettopp. Da er premisset i det minste ærlig. Andre vil si at de som *berøres*, bør veie tyngst, men ikke være alene. Uansett snakker dere nå om det dere faktisk er uenige om."] },
    `### Små ord med stor kraft
    Bindeordene viser hvordan du tenker. Bytter du ut ett av dem, bytter du tanke.`,
    { tab: [["Ord", "Det lover du"], ["*derfor*", "Det neste følger av det forrige."], ["*fordi*", "Nå kommer grunnen."], ["*likevel*", "Det forrige er sant, men det avgjør ikke."], ["*mens*", "Nå sammenligner jeg på samme punkt."], ["*mange, noen, kan tyde på*", "Jeg vet hvor langt dette rekker."]], t: "Holder du det du lover?" },
    `Ordet *mens* er verdt en ekstra tanke. «Kristne tror at Jesus er Guds sønn, *mens* muslimer faster» høres ut som en sammenligning, men er det ikke. Det er to ulike punkter. Prøv heller: «Både kristne og muslimer regner Jesus som viktig. De fleste kristne ser ham som Guds sønn, *mens* muslimer ser ham som en profet.»

    ### Hvordan slutte
    Svar på spørsmålet du fikk. Kom ikke med nye argumenter. Og si gjerne hva som kunne ha fått deg til å mene noe annet. Det er ikke et tegn på tvil. Det viser at du har veid.`,
    { feil: "«Å drøfte er å si like mye for og imot, og ende i midten.»", rett: "Å drøfte er å *veie*, og en vekt pleier ikke å stå rett. Du kan lande tydelig på én side. Men du må ha lagt noe på begge skålene først, og det du la på den andre, må være det beste du fant." }
  ], oppg: [
    { grad: 2, sp: "Sett inn *derfor*, *likevel* eller *mens*. a) Bibelen ble brukt til å forsvare slaveriet, … andre brukte den til å bekjempe det. b) Timen er åpen for alle på papiret. … er det noen som aldri kommer. c) Panelet visste ikke hvor råstoffet kom fra. … ba det om papirer.", svar: "a) mens b) Likevel c) Derfor" },
    { grad: 3, sp: "Finn det skjulte premisset: «Grunnloven nevner den kristne arven, så skolen bør holde gudstjeneste før jul.»", svar: "At det som er en del av arven vår, også er noe skolen bør *gjøre*, og ikke bare lære om. Man kan være enig i at arven er viktig, og uenig i at det betyr at skolen skal holde gudstjeneste." },
    { grad: 4, sp: "Dette er en haug. Gjør den om til en rekke med fem ledd: «Fjellet er hellig for noen. Rampa ville ha gitt fjorten arbeidsplasser. Samene er et urfolk. Det finnes andre fjell. Turister er bra for butikken.»", svar: "For eksempel: «Rampa burde ikke bygges på Bassevárri. (*påstand*) Fjellet er hellig for noen, og et slikt sted kan ikke erstattes når det først er ødelagt. (*begrunnelse*) Samene er et urfolk, og navnet på fjellet viser at det har betydd noe lenge. (*eksempel*) På den andre siden ville rampa ha gitt fjorten arbeidsplasser, og det betyr mye i en liten kommune. (*motargument*) Men det finnes andre fjell å bygge på, og det finnes ikke et annet Bassevárri. (*avveining*)»" },
    { grad: 5, sp: "Gjør påstanden mindre, så den tåler mer: a) «Religion skaper krig.» b) «Uten Gud finnes det ingen moral.» c) «Alle religioner sier egentlig det samme.» Forklar hva du endret.", svar: "For eksempel: a) «Religion kan gjøre en konflikt sterkere når den brukes til å skille oss fra dem, men det er sjelden den eneste årsaken.» b) «For mange troende er Gud grunnen til at noe er rett. Andre begrunner moral med fornuft og medfølelse.» c) «Mange religioner har en form for den gylne regel, men de er uenige om hva et menneske er, og hva som skjer etter døden.» Det som er endret, er *hvem* og *hvor mye* det gjelder, og at andre årsaker eller syn får plass." }
  ] },

  { navn: "Tretti minutter", ferd: ["kr10-muntlig"], antall: [1, 0, 1, 1, 1], km: "KM14612 KM14614 KM14616", inn: [
    `Muntlig eksamen er en samtale med noen som vil finne ut hva du kan. Det er alt. Den er uvant fordi de fleste ikke snakker om religion og etikk med to voksne som skriver ned det de sier.

    ### Slik er reglene
    Dette gjelder per desember 2026. Skolen lager oppgavene selv, så spør læreren din om det som er spesielt hos dere.

    - Du får vite hvilket fag du er trukket ut i, **minst 48 timer** før den første eksamenen i faget begynner.
    - Du får tema eller problemstilling **24 timer** før. Forberedelsen er opplæring. Du har altså lov til å spørre læreren.
    - Selve eksamen varer i **inntil 30 minutter**.
    - Det er **to sensorer**. Minst én av dem kommer utenfra. Den andre er ofte læreren din.
    - Det er **frivillig** å begynne med en presentasjon.
    - Bare det du viser på selve eksamen, teller.

    Hva du kan ha med inn, og hvordan du kan bruke KI i forberedelsen, sier læreren din noe om.`,
    { f: halvtime(), t: "Et eksempel. Det finnes ingen fast klokke, og sensor kan bytte tema når som helst." },
    `### Stikkord, ikke manus
    Den som leser opp, slutter å tenke. Og første gang noen avbryter, er hun borte. Lag heller et kort som dette. Det er laget til spørsmålet fra Birger, og alt på det kan sies på fire minutter:`,
    { f: notat(["Sant: FAKTA eller TRO? To ulike ting", "1948: 48 for, 0 mot. Enige uten samme hvorfor", "MEN Saudi-Arabia avsto. Å skifte religion", "Kaia: tre familier, tre syn på døden, én kveld", "Kilde: FN. Svakhet: hva landene SA, ikke gjorde", "Svar: Enige om fakta, ja. Om tro, nei"]), t: "Seks linjer. Hver av dem er en dør, ikke en setning." },
    `### Samme spørsmål, to svar
    Sensor spør: *Kan folk med ulik tro bli enige om hva som er rett?*`,
    { les: "Et middels svar", av: "Diktet opp", tekst: `«Ja, det mener jeg. Alle religioner sier egentlig at man skal være snill, for den gylne regel finnes i alle sammen. Og menneskerettighetene kom i 1948, og de er jo alle enige om. Så det går fint så lenge man respekterer hverandre.»` },
    { les: "Et godt svar", av: "Diktet opp", tekst: `«Ofte, men ikke om alt. Et eksempel er Verdenserklæringen fra 1948. 48 av 58 land stemte for, og de som skrev den, hadde ulike grunner. Noen tenkte at mennesket er skapt i Guds bilde, andre bygde på fornuften. De ble enige ved å la *hvorfor* stå åpent.

    Men Saudi-Arabia stemte ikke, blant annet på grunn av retten til å skifte religion. Så jeg tror at uenigheten kommer tilbake når rettigheter kolliderer. Da må man forhandle, og ikke bare respektere.»` },
    { tab: [["", "Middels", "Godt"], ["Svarer det?", "Ja, tydelig", "Ja, med et forbehold"], ["Eksempel", "Nevnt", "Brukt til å vise *hvordan*"], ["Ord om andre", "*Alle*", "*Noen*, *andre*"], ["Motargument", "Mangler", "Kommer av seg selv"], ["Slutt", "En god tanke", "Følger av det som er sagt"]], t: "Hva skiller dem?" },
    `Det første svaret er ikke dårlig. Det er tydelig, det har et årstall, og det svarer på spørsmålet. Men *alle* er et ord som tåler lite, og eksempelet blir bare nevnt. Forskjellen er ikke at det andre kan *flere* ting. Det bruker én ting til mer.

    ### Når spørsmålet kommer
    En samtale er ikke en prøve med én sjanse per spørsmål. Se hva som skjer her:`,
    { les: "Utdrag fra en samtale", av: "Diktet opp", tekst: `**Sensor:** Hva sa Saudi-Arabia i 1948?

    **Elev:** Det husker jeg ikke ordrett. Jeg vet at det gjaldt retten til å skifte religion, og likestilling i ekteskapet.

    **Sensor:** Så islam er mot menneskerettighetene?

    **Elev:** Nei, det tror jeg ikke man kan si ut fra det. Pakistan og Iran stemte for, og de har også mange muslimer. Det var *landet* som avsto. Og jeg har lest at mange muslimer begrunner menneskeverdet med at Gud har gitt det.

    **Sensor:** Kan du sammenligne det med et annet livssyn?

    **Elev:** Kan jeg få tenke litt? … Ja. En humanist ville kanskje ha sagt at vi har *bestemt* oss for at alle er like mye verd. Da er grunnen en annen, men rettigheten er den samme.` },
    `Eleven visste ikke svaret på det første spørsmålet. Det gjorde ingenting. Hun sa hva hun *ikke* visste, og så hva hun visste. På det andre spørsmålet lå det en felle, og hun gikk ikke i den. Det var ikke en slem felle. Sensor ville se om hun skilte mellom et land og en religion. På det tredje ba hun om tid, og fikk det.`,
    { regel: "**«Det vet jeg ikke, men jeg vet at …»** · **«Kan du si det på en annen måte?»** · **«Kan jeg få tenke litt?»** · **«Jeg vil rette på noe jeg sa.»**", navn: "Fire setninger som alltid er lov" },
    `### Når kroppen protesterer
    Skjelvende stemme og tørr munn betyr at kroppen gjør seg klar, ikke at du kan for lite. Pust langsomt *ut*. Drikk litt vann. Snakk til den av de to som ser snillest ut. Har du mye uro, eller trenger du mer tid eller et annet rom, så si det til læreren din i god tid. Det er vanlig å be om, og det finnes regler for det.

    Du trenger aldri fortelle hva du selv tror på. Spør noen likevel, kan du svare: «Det vil jeg helst holde for meg selv, men jeg kan si hvordan en kristen og en humanist kunne ha svart.»`
  ], oppg: [
    { grad: 1, sp: "Hvor lang tid får du til å forberede deg når du har fått temaet til muntlig eksamen, og hvor lenge varer selve eksamen?", svar: "24 timer, og inntil 30 minutter." },
    { grad: 2, sp: "Hvorfor er stikkord bedre enn et ferdig manus?", svar: "Med stikkord må du tenke mens du snakker. Da er det lettere å se på dem du snakker med, og å finne tilbake hvis noen avbryter deg." },
    { grad: 3, sp: "Gjør det middels svaret litt bedre ved å endre *bare to* ting. Skriv det nye svaret, og si hvorfor du valgte akkurat dem.", svar: "For eksempel: «Ja, det mener jeg. *Mange* religioner har en form for den gylne regel, at du skal behandle andre slik du selv vil bli behandlet. Og i 1948 stemte 48 land for menneskerettighetene *selv om de hadde ulike grunner*. Så det går fint så lenge man respekterer hverandre.» *Alle* er byttet ut fordi det ikke stemmer, og 1948 er blitt et eksempel på nettopp det sensor spurte om." },
    { grad: 4, sp: "Sensor spør: «Hva er forskjellen på kristendom og islam?» Spørsmålet er altfor stort. Hvordan kan du gjøre det mindre uten å virke unnvikende? Skriv hva du ville ha sagt.", svar: "For eksempel: «Det er mange, så jeg vil ta én som jeg synes er viktig: synet på Jesus. Begge regner ham som betydningsfull. De fleste kristne tror at han er Guds sønn, mens muslimer ser ham som en profet. Vil dere at jeg skal ta en til?» Da svarer du, viser at du kan sammenligne på samme punkt, og lar sensor styre videre." },
    { grad: 5, sp: "Lag fire oppfølgingsspørsmål til en klassekamerat som skal svare på spørsmålet fra Birger: ett som ber om et begrep, ett som spør *hvorfor*, ett som sier imot, og ett som går til et helt annet kapittel. Skriv også hva du vil lytte etter.", svar: "For eksempel: 1) «Hva mener du med *sant* her?» Lytt etter om hen skiller mellom tro og fakta. 2) «Hvorfor var landene enige i 1948?» Lytt etter mer enn én årsak. 3) «Men hvis vi ikke er enige om hvorfor, faller det jo sammen når det blir vanskelig?» Lytt etter om hen tar imot det gode i innvendingen. 4) «Du nevnte kaia. Hva kan en rituell handling gjøre for folk som ikke tror?» Lytt etter om hen kan bruke det hen har sagt, i et nytt tema." }
  ] },

  { navn: "Test deg selv", inn: [
    `Rådhuset, torsdag 10. juni, ti på seks. Stolen din står ikke ved veggen lenger. Den står ved bordet, mellom Oskar og Kari.

    «Sverre Hauan har brukket ankelen», sier Birger. «Han gikk ut for å se på den nye rundkjøringen. Det var ingen biler. Det var fortauskanten.»

    Så legger han en liten, svart notatbok foran deg. Den har strikk rundt.`,
    { les: "Lapp foran i notatboka", av: "Sverre Hauan, legevakta, onsdag kveld", tekst: `Til nummer 13.

    Jeg var fotballdommer lenge. Du har lest om den ene kampen. Etter den laget jeg meg en regel: *Man blåser ikke før man har sett begge.*

    I panelet ble det slik: Jeg stemmer ikke før jeg kan si det beste argumentet *mot* meg selv, så godt at den som mener det, nikker. Jeg har klart det i hver eneste sak. Men aldri før dagen etter. Birger sier at det er for sent på en fredag, og det har han rett i.

    Den gangen jeg skrev *Nesten*, manglet det en halv time.

    Boka er din i kveld. Det er én rad for hver sak, med det beste jeg fant på begge sider. Jeg har klippet bort hva jeg selv endte med. Den trenger du ikke.

    S.H.

    PS. De skriver på nettet at jeg er feig. Jeg er blitt kalt verre ting av folk med pølse i hånda.` },
    { tab: [["Sak", "Det beste for", "Det beste mot"], ["1\u00a0Kirken", "Et rom som står tomt, er ikke til trøst for noen.", "Det betyr noe for folk som aldri går dit, at det er der."], ["2\u00a0Jubileet", "Vi bør vite hvor vi kommer fra.", "Den som feirer, slutter ofte å spørre."], ["3\u00a0Rampa", "Fjorten jobber er fjorten familier.", "Et sted kan ikke si nei selv."], ["4\u00a0Kaia", "I kirken vet folk hva de skal gjøre.", "På kaia trenger ingen late som."], ["5\u00a0Badet", "Åpent for alle hjelper ikke den som aldri kommer.", "Det vi deler, gjør oss til en by."]], t: "Fra notatboka, side 1" },
    { tab: [["Sak", "Det beste for", "Det beste mot"], ["6\u00a0Sketsjen", "En vits som tåler dagen etter, er bedre.", "Ingen lærer å ta ansvar av å bli rettet på."], ["7\u00a0Embla", "Hun sover. Det gjorde hun ikke før.", "Trøst bygget på en løgn må passes på hver natt."], ["9\u00a0Taket", "Vi vet nok til å spørre.", "Den som venter på rene hender, får lite gjort."], ["10\u00a0Kontoen", "Noen må si at det ikke var sant.", "Et svar er også ved på bålet."]], t: "Side 2. Sak 8 har en egen side, der det bare står: *Hvilken kamp?*" },
    `Klokka slår seks. Birger trekker tre lapper som skal svare på spørsmålet. Den første er nummer 4. Den andre er nummer 9. Den tredje er nummer 7.

    Alle ser på deg.`,
    { gjor: "Svar på spørsmålet, høyt, i fire eller fem minutter: **Må vi være enige om hva som er sant, for å bli enige om hva som er rett?** Bruk minst to saker fra boka, én kilde du kan si noe om, og ett motargument. Be så en annen om å stille tre spørsmål. Du kan bruke notatboka.", navn: "Din tur" },
    `Stemmesedlene deles ut. Terje Krogh sitter lenge med sin. Det var han som kalte det feigt.

    «Den er blank», sier Birger når han teller.

    «Jeg har det nesten», sier Terje.`,
    { les: "Protokoll, sak 11", av: "Ført av Birger Solli, torsdag 10. juni", tekst: `**Til stede:** Elleve av tolv. Nummer 13 inn for nummer 7.

    **Avstemning:** Ja 5. Nei 5. Blank 1. Én stemme mangler.

    **Vedtak:** ` + "…………………………" },
    { f: seddel(), t: "Den siste seddelen" },
    { gjor: "Stem. Skriv så ned det beste argumentet *mot* det du stemte, så godt at den som mener det, ville ha nikket. Sammenlign med setningen du skrev i begynnelsen av kapitlet.", navn: "Din stemme" },
    { les: "Siste brev, fredag 11. juni", av: "Fra Birger Solli, sekretær. Til plass 13", tekst: `Hei.

    Takk for at du møtte.

    Panelet ble som du bestemte. Jeg har ført det inn.

    Du kan beholde permen.

    B.S.` }
  ], oppg: [
    { grad: 1, sp: "Hva er et *premiss*?", svar: "Noe et argument bygger på og tar for gitt. Ofte blir det ikke sagt høyt." },
    { grad: 2, sp: "Velg den beste kilden, og si hvorfor: Du vil vite hva en baptistmenighet *selv* mener at dåpen betyr. a) Medlemstall fra SSB. b) Nettsiden til menigheten. c) En komedie med en dåp.", svar: "b) Der forklarer menigheten sin egen tro innenfra. Tallene sier hvor mange de er, og komedien sier mest om hva publikum ler av." },
    { grad: 3, sp: "Velg en sak i notatboka der du synes at én av de to sidene er for svakt formulert. Skriv den bedre.", svar: "For eksempel sak 3, det beste for: «Uten arbeid flytter de unge, også de som skulle ha holdt navnet på fjellet i live.» Et godt svar gjør argumentet sterkere uten å gjøre narr av det, og bruker noe fra saken." },
    { grad: 4, sp: "Hvilken gammel skole i kapittel 10 minner regelen «Man blåser ikke før man har sett begge» om? Finn én likhet og én forskjell.", svar: "Hillels skole. Likhet: Man skal kunne si motpartens syn før man sier sitt eget. Forskjell: Hillels elever kom fram til et svar i tide og lærte det bort. Den som venter til alt er perfekt, risikerer at andre bestemmer imens." },
    { grad: 4, sp: "Må den som får stemme, også *stemme*? Drøft. Bruk pliktetikk og ett argument fra konsekvensetikk.", svar: "Et godt svar kan si at det finnes en plikt til å ta del, for hvis alle lot være, fantes det ikke noe panel. Men det finnes også en plikt til å være ærlig, og den som ikke vet, lyver kanskje ved å krysse av. Konsekvensene peker begge veier: En blank stemme kan gjøre at det dårligste forslaget vinner, men en gjetning kan gjøre det samme. Man kan lande på at det er greit å stemme blankt av og til, men at man da skylder de andre en forklaring." },
    { grad: 5, sp: "Bør folkepanelet bli fast? Skriv en drøfting på 250–300 ord. Bruk to saker fra boka, ett av begrepene *uenighetsfellesskap*, *premiss* eller *flertallets tyranni* (at et flertall overkjører et mindretall), og avslutt med hva som kunne ha fått deg til å mene det motsatte.", svar: "Et godt svar begynner med en tydelig påstand. For et fast panel kan man si at folk som er trukket ut, får god tid og ikke trenger å tenke på neste valg, og at panelet i sak 5 la til en løsning ingen hadde foreslått, nemlig en skjermet kveld for alle. Mot kan man si at ingen har valgt de tolv, at politikerne kan gjemme seg bak dem, og at 310 000 kroner er mye penger. Et skjult premiss er at loddtrekning gir et tverrsnitt av kommunen. Flertallets tyranni passer hvis panelet stemmer over noe som gjelder et lite mindretall, som i sak 3. Avslutningen kan for eksempel være: «Hadde vedtakene vært bindende, ville jeg ha svart nei.»" }
  ] }
  ], sam: [
    "Les problemstillingen ord for ord, og velg to eller tre punkter. Du har **24 timer** på å forberede deg og **inntil 30 minutter** til samtalen.",
    "En **normativ** kilde sier hvordan noe bør være. En **beskrivende** kilde sier hvordan noe er. Nesten alle kilder har en **tendens**.",
    "Spør alltid om kilden *passer til spørsmålet*. KI kan foreslå, men alt du vil si, må du ha funnet et sted til.",
    "Et **resonnement** er en rekke: påstand, begrunnelse, eksempel, motargument og avveining.",
    "Et **premiss** er det argumentet tar for gitt. Gjør påstanden mindre, så den tåler mer.",
    "Et godt muntlig svar får mye ut av ett eksempel, viser variasjon og tåler et motargument.",
    "Det er lov å si «Det vet jeg ikke, men jeg vet at …»."
  ], samf: ledd() }
]; }];
}
