/* Samfunnsfag 10, kapittel 2: Vern om mennesker. Hode, tegninger og ordliste står i samfunn-10.js. Gjerningsmannen 22. juli nevnes ikke ved navn. */
{
const K = BOKER["samfunn-10"].K, { LYS, tl, kasse, pil } = K;
// Trappen mot ekstreme handlinger, med det som bremser under hvert trinn
const trapp = () => { const T = [["Utenfor", ["Noen som spør", "hvordan det går"]], ["Et svar", ["Noen som tåler", "å diskutere"]], ["En gruppe", ["Et annet sted", "å høre til"]], ["Et fiendebilde", ["Møter med dem", "det gjelder"]], ["Vold er greit", ["Politiet og PST", "må få vite det"]]], b = 124; return F.svg(640, 336, T.map(([n, h], i) => { const x = 6 + i * 126, y = 168 - i * 36, f = ["#e8eef4", LYS.gul, LYS.oransje, "#f3c3ae", "#e39a84"][i], d = n.split(" "); return `<path d="M${x} 250V${y}H${x + b}V250Z" fill="${f}" stroke="var(--ink)" stroke-width="2.4"/><g style="--ink:#1d1a24">${tl(x + b / 2, y + 30, n.length > 9 ? [d.slice(0, Math.ceil(d.length / 2)).join(" "), d.slice(Math.ceil(d.length / 2)).join(" ")] : [n], { s: 18, v: 800 })}</g>`; }).join("") + pil(10, 122, 420, 8, { k: FARGE.rod, b: 4 }) + F.tx(8, 278, "Det som bremser:", { s: 18, a: "start", f: "gronn" }) + T.map(([, h], i) => tl(6 + i * 126 + b / 2, 308, h, { s: 15.5, v: 600 })).join(""), { alt: "En trapp med fem trinn: utenfor, et svar, en gruppe, et fiendebilde, vold er greit. Under trinnene står det som bremser: noen som spør hvordan det går, noen som tåler å diskutere, et annet sted å høre til, møter med dem det gjelder, og til slutt at politiet og PST får vite det.", maks: 700 }); };
const sapmi = () => F.kart("norden", { d: -1, farg: { NO: "graa", SE: "graa", FI: "graa" }, punkt: [["Karasjok", 69.47, 25.5, "rod", "h"], ["Vadsø", 70.07, 29.75, "rod", "v"], ["Kautokeino", 69.01, 23.04, "ink", "v"], ["Kiruna", 67.86, 20.23, "ink", "h"], ["Inari", 68.91, 27.03, "ink", "h"], ["Snåsa", 64.25, 12.38, "ink", "v"], ["Røros", 62.57, 11.38, "ink", "v"]], tekst: [["SÁPMI", 66.4, 18.5, "gronn", 17]], utsnitt: [61.5, 4, 71.4, 36], alt: "Kart over den nordlige delen av Norge, Sverige, Finland og Russland. Karasjok og Vadsø er merket med rødt. Kautokeino, Kiruna, Inari, Snåsa og Røros er merket med svart.", maks: 620 });
// Fire avtaler Norge er med i
const avtaler = () => { const L = [["FN", "193 land", 193, "bla"], ["Europarådet", "46 land", 46, "lilla"], ["NATO", "32 land", 32, "oransje"], ["EØS", "30 land", 30, "gronn"]]; return F.svg(640, 184, L.map(([n, t, v, f], i) => { const y = 8 + i * 44, w = v / 193 * 360; return F.tx(136, y + 23, n, { s: 19, a: "end" }) + `<rect x="150" y="${y}" width="${rd(w)}" height="32" fill="${FARGE[f]}" stroke="var(--ink)" stroke-width="1.8"/>` + F.tx(150 + w + 10, y + 23, t, { s: 18, a: "start", v: 600 }); }).join(""), { alt: "Antall medlemsland i 2026: FN 193, Europarådet 46, NATO 32 og EØS 30.", maks: 620 }); };

BOKER["samfunn-10"].mer = [...(BOKER["samfunn-10"].mer || []), () => [
/* ==================== 2 VERN OM MENNESKER ==================== */
{
  navn: "Vern om mennesker",
  f: K.rad([6, 7, 8, 9, 10]),
  laer: ["Gjøre greie for folkemordene i Rwanda og Srebrenica, og forklare hva som kunne ha stanset dem", "Forklare hva terror er, og hva 22. juli gjorde med Norge", "Drøfte hvordan ekstreme holdninger og handlinger kan forebygges", "Beskrive rettighetene urfolk har, og følgene av fornorskingen for folk og samfunn", "Forklare hva internasjonale avtaler betyr for livet ditt, og hvorfor folk er uenige om dem"],
  inn: [
    { f: K.brev(["Visste dere det mens det skjedde?"]), t: "Mottakerens spørsmål til kapittel 2." },
    `Dette er det tyngste kapitlet i boka. Det handler om hva mennesker har gjort mot andre mennesker, og om hvordan noen prøver å hindre det.

    Boka viser ikke det verste. Den forteller hva som skjedde, uten bilder og uten detaljer du ikke trenger. De som ble drept, var mennesker med planer for uken etter. De som drepte, får ikke være hovedpersoner her.`,
    { snakk: "Noen av dere som leser, har mistet noen, har flyktet fra noe slikt eller kjenner noen som har det. Du bestemmer selv om du vil fortelle det i klassen. Ingen kan kreve det. Blir det for mye, er det helt i orden å ta en pause og si fra til læreren. Du kan snakke med helsesykepleier eller ringe Alarmtelefonen for barn og unge på 116 111. Den er gratis og åpen hele døgnet, og du kan være anonym." }
  ],
  del: [
  /* ---------- 2A ---------- */
  { navn: "Elleve kronblader", km: "KM14705", inn: [
    { f: K.ting(6), t: "Ting 6: Srebrenica-blomsten.", side: true },
    `Den er heklet for hånd. Elleve hvite kronblader står for 11. juli 1995. Den grønne midten står for håp. Kvinner i byen Gračanica i Bosnia begynte å lage dem rundt 2010. Bare 1. juli 2011 ble rundt 15 000 delt ut i fire byer. Blomsten er ikke til salgs. Du kan bare få den.

    Srebrenica er en liten by i det østlige Bosnia. Da Jugoslavia gikk i oppløsning i 1990-årene, ble det krig. Bosnisk-serbiske styrker ville ha området for seg selv og jaget bort bosnjakene, som for det meste er muslimer. I 1993 erklærte FN byen for en «sikker sone». Titusener flyktet dit.

    I juli 1995 gikk styrkene inn. Noen hundre lett bevæpnede FN-soldater fra Nederland klarte ikke å stanse dem. Kvinner og små barn ble kjørt bort i busser. I løpet av få dager ble over 8000 gutter og menn drept.`,
    `### Hundre dager i Rwanda
    Året før hadde det skjedd i et annet land. I Rwanda i Afrika bodde hutuer og tutsier i de samme landsbyene, snakket samme språk og giftet seg med hverandre. Under kolonitiden delte belgierne ut identitetskort som slo fast hva hver enkelt var. Gruppene ble satt opp mot hverandre, og i 1990 brøt det ut borgerkrig.

    6. april 1994 ble flyet til presidenten skutt ned. Ytterliggående hutuer satte i gang drap de hadde forberedt. På rundt hundre dager ble mellom 800 000 og én million mennesker drept. De fleste var tutsier. Mange hutuer som ikke ville være med, ble også drept. En radiostasjon hadde i månedsvis omtalt tutsier som skadedyr, og nå leste den opp navn.

    Noen skjulte naboene sine under senger og i låver. De risikerte livet for det.`,
    { regel: "**Folkemord** er handlinger som blir gjort *med vilje* for å ødelegge en nasjonal, etnisk, rasemessig eller religiøs gruppe, helt eller delvis. Ordet handler altså om hensikten, og ikke først og fremst om antallet. Derfor er det så vanskelig å bevise. Den som vil ødelegge en gruppe, skriver det sjelden ned.", navn: "Hva ordet krever" },
    `### Hvem visste?
    Mottakeren spør om vi visste det mens det skjedde. Svaret er ja.

    11. januar 1994, nesten tre måneder før, sendte FN-generalen i Rwanda en melding til hovedkvarteret i New York. En kilde hadde fortalt om skjulte våpenlagre og om planer om å drepe tutsier. Generalen ba om lov til å ta våpnene. Han fikk nei. Forskere er fortsatt uenige om hvor pålitelig kilden var, men lagrene fantes.

    Da drapene begynte, ble FN-styrken mindre. 21. april vedtok **Sikkerhetsrådet** å redusere den fra rundt 2500 til 270 soldater. Flere stater hadde tapt soldater i Somalia året før og ville ikke tape flere. I møtene unngikk diplomatene ordet *folkemord*, for ordet ville ha krevd at de gjorde noe.`,
    { eks: "Kunne folkemordet i Rwanda ha vært stanset? Bruk metoden for *hva om* fra 1A.", los: ["*Hva om generalen hadde fått ja i januar?* Lagrene kunne ha blitt tømt, og de som planla, ville ha visst at noen så dem. Men våpnene kunne skaffes på nytt.", "*Hva om styrken hadde blitt økt i april?* Der FN-soldater sto vakt, overlevde mange. Flere soldater kunne ha vernet flere steder. Dette er den sterkeste muligheten.", "*Hva om radioen hadde blitt stoppet?* Den fortalte folk hvem de skulle hate, og hvor de var. Uten den hadde drapene gått tregere.", "*Hva taler mot?* Mange av drapene skjedde de første ukene og i landsbyer langt fra hovedstaden.", "*Konklusjon:* Trolig kunne ikke alt ha vært hindret, men svært mange liv kunne ha vært reddet. Det som manglet, var ikke kunnskap. Det var vilje."] },
    `### Etterpå
    Overlevende måtte bo videre side om side med dem som hadde drept. Hvordan lever et land med det? Tre svar er prøvd:

    - **Internasjonale domstoler.** FN laget en domstol for Jugoslavia og en for Rwanda. For første gang siden oppgjøret etter andre verdenskrig ble ledere stilt for en internasjonal domstol. Den bosnisk-serbiske lederen og generalen hans ble dømt til fengsel på livstid.
    - **Folkedomstoler.** I Rwanda satt over hundre tusen mennesker i fengsel og ventet på sak. Fra 2005 til 2012 møttes derfor landsbyene ute på gresset i det som kalles *gacaca*. Der ble folk hørt, og noen fikk vite hvor familien lå. Mange synes det hjalp. Andre mener at rettssikkerheten var for dårlig.
    - **Navn.** I Srebrenica er nesten 7000 av de drepte identifisert, de fleste ved hjelp av DNA. Det er grunnen til at det går an å si tallet høyt. Hver 11. juli blir det holdt begravelse for dem som er funnet det siste året.

    Likevel finnes det folk som sier at det aldri skjedde. Slik er det også med holocaust, enda nazistenes egne papirer, fotografier og tusener av vitner viser hva som ble gjort. **Benektelse** er ofte det siste leddet i et folkemord. Den gjør vondt for de overlevende og gjør det lettere å gjøre det igjen.`,
    `### Ordet brukes nå
    19. november 2026 slo Den internasjonale domstolen i Haag fast at Myanmar begikk folkemord mot rohingyaene i 2017. Minst 10 000 mennesker fra den muslimske minoriteten ble drept, og flere hundre tusen flyktet til Bangladesh. Saken var reist av Gambia, et lite land i Vest-Afrika som ikke selv var rammet. Det var første gang domstolen fant at en stat hadde *begått* folkemord. Ni dommere var for og seks imot.

    To andre saker har ingen domstol avgjort per desember 2026. Den ene gjelder Gaza. Sør-Afrika har klaget Israel inn for folkemord, og dommen ligger flere år fram i tid. En granskingskommisjon under FN mente i september 2025 at det *er* folkemord. Israel avviser det og sier at landet forsvarer seg mot Hamas. Den samme kommisjonen har sagt at Hamas begikk krigsforbrytelser 7. oktober 2023. Den andre saken gjelder Darfur i Sudan. Der mente FNs granskere i juli 2026 at drapene i byen El Fasher var folkemord. Men granskere er ikke dommere.

    Du vil høre folk bruke ordet om mye. Et nyttig spørsmål er: *Hvem har slått det fast, og etter hvilke regler?* At noe ikke er folkemord, betyr ikke at det er greit. Det finnes flere ord for det verste mennesker gjør mot hverandre:`,
    { tab: [["Forbrytelsen", "Hva som kjennetegner den"], ["**Krigsforbrytelse**", "Alvorlig brudd på reglene i krig: å angripe sivile med vilje, ta gisler eller drepe fanger"], ["**Forbrytelse mot menneskeheten**", "Drap, tortur eller annen grov urett som del av et stort eller planlagt angrep på sivile. Kan skje i fredstid"], ["**Folkemord**", "Handlinger som skal ødelegge en gruppe, helt eller delvis"]], t: "Samme handling kan være mer enn én av dem. Den internasjonale domstolen i Haag avgjør saker mellom stater. Den internasjonale straffedomstolen, også i Haag, dømmer enkeltpersoner." },
    { tenk: "Gambia ligger over ti tusen kilometer fra Myanmar. Hvorfor kan et land reise en slik sak når det ikke selv er rammet?", svar: "Folkemordkonvensjonen er en avtale mellom alle landene som har skrevet under. Når ett av dem bryter den, bryter det løftet til alle de andre. Tanken er at vern mot folkemord er hele verdens sak, og ikke bare en sak for dem som rammes." }
  ], oppg: [
    { grad: 1, sp: "Hva betyr de elleve kronbladene, og hva betyr den grønne midten?", svar: "Kronbladene står for datoen 11. juli 1995, og den grønne midten står for håp." },
    { grad: 2, sp: "Forklar hvorfor *hensikt* er det avgjørende i definisjonen av folkemord. Hvorfor er det vanskelig å bevise?", svar: "Mange kan bli drept i en krig uten at målet er å ødelegge en folkegruppe. Folkemord krever at noen ville det. Hensikten finnes i hodet på folk og blir sjelden skrevet ned, så domstolen må lete i ordrer, taler og mønstre i det som ble gjort." },
    { grad: 3, sp: "I *Samfunnsfag 9* møtte du trinnene ord, skille, utestenging, vold og folkemord. Finn ett tegn på minst tre av trinnene i teksten om Rwanda.", svar: "Ord: Radioen omtalte tutsier som skadedyr. Skille: identitetskort som slo fast gruppen. Vold: borgerkrig og angrep før 1994. Folkemord: det planlagte drapet fra april 1994." },
    { grad: 4, sp: "Sammenlign FNs rolle i Rwanda og Srebrenica. Hva var likt? Foreslå én regel FN burde ha fulgt begge steder, og si hva som kan gå galt med regelen din.", svar: "Likt: FN var til stede, visste om faren, hadde for få soldater og for svake ordrer. En regel kan være: «Lov aldri folk en sikker sone uten å ha styrker som kan forsvare den.» Svakheten er at FN da kan ende med å love ingenting, og at stater må være villige til å sende soldater som kan dø." },
    { grad: 5, sp: "Hvilken av de tre måtene (internasjonal domstol, folkedomstol, navn) mener du betyr mest for et samfunn etter et folkemord? Drøft, og ta med hvem hver av dem er til for.", svar: "Domstolen er til for loven og framtidens ledere, folkedomstolen for naboene som skal leve sammen, og navnene for familiene. Et godt svar velger og begrunner, og viser at de ikke kan erstatte hverandre. En innsigelse kan være at rettferd og fred noen ganger trekker hver sin vei." }
  ] },
  /* ---------- 2B ---------- */
  { navn: "En rose varer ikke", ferd: ["sf10-terror"], km: "KM14705", antall: [0, 0, 1, 1, 0], inn: [
    { f: K.ting(7), t: "Ting 7: en rose fra juli 2011.", side: true },
    `Mandag 25. juli 2011 gikk så mange mennesker ut i Oslos gater at toget måtte avlyses. Det var ikke plass til å gå. Opptil 200 000 sto stille og løftet en rose.

    Tre dager før, fredag 22. juli, hadde en mann sprengt en bombe foran regjeringsbygningen i Oslo. Åtte mennesker ble drept. Under to timer senere kom han til Utøya, der Arbeidernes ungdomsfylking hadde sommerleir. 69 ble drept der, de fleste av dem tenåringer. De to yngste var fjorten år.

    De hadde ligget i telt i regnet og diskutert politikk. Noen skulle stemme for første gang den høsten. Mange var der fordi de trodde det nyttet å engasjere seg.

    Boka nevner ikke navnet på gjerningsmannen. Han ville bli kjent. Du kan finne det på få sekunder, men du trenger det ikke for å forstå hva han gjorde: Han angrep folkestyret, og han valgte ut dem han ville drepe, etter hva de mente.`,
    `### Ordene de første dagene
    Statsminister Jens Stoltenberg talte samme kveld: «Ingen skal få bombe oss til taushet, ingen skal få skyte oss til taushet, ingen skal få skremme oss fra å være Norge.»

    Tre dager senere sto kronprinsen, han som nå er kong Haakon 8., på Rådhusplassen: «I kveld er gatene fylt av kjærlighet. Vi har valgt å besvare grusomhet med nærhet. Vi har valgt å møte hat med samhold.»

    Verden la merke til det. Et land som var angrepet, snakket ikke om hevn.`,
    `### Det som ikke ble sagt
    En rose holder i noen dager. Så begynte spørsmålene. **22. juli-kommisjonen** la fram rapporten sin i august 2012. Den slo fast at angrepet på regjeringskvartalet kunne ha vært forhindret hvis tiltak som alt var vedtatt, hadde blitt gjennomført. Politiet kunne ha kommet raskere til Utøya. Helsevesenet gjorde en svært god jobb.

    Mange overlevende har pekt på noe annet: Samholdet var så sterkt at det ble vanskelig å snakke om hva angrepet handlet om. Det var politisk. Gjerningsmannen var høyreekstrem. Han hatet innvandring, muslimer og Arbeiderpartiet, og han hadde hentet mye av tankene sine fra nettsider der andre skrev det samme. Unge som sa det høyt, ble noen ganger bedt om å ikke «dra 22. juli-kortet».

    Begge deler kan være sant. Rosene hjalp et land å stå oppreist. De kunne også brukes til å slippe en ubehagelig samtale.`,
    { regel: "**Terror** er vold, eller trusler om vold, som skal skremme en befolkning eller presse en regjering for å oppnå noe politisk, religiøst eller ideologisk. De som blir rammet, er ofte tilfeldige. Målet er alle som ser på.", navn: "Hva terror er" },
    `### Hvem rammes?
    I Norge har terror og hatdrap kommet fra flere kanter. I 2001 ble femten år gamle Benjamin Hermansen drept på Holmlia i Oslo av nynazister fordi han hadde mørk hud. I 2019 drepte en høyreekstrem mann stesøsteren sin og angrep en moské i Bærum, der menn i salen fikk stanset ham. Natt til Oslo Pride i 2022 ble to menn drept og over tjue såret ved en skeiv bar av en mann som støttet ekstrem islamisme.

    I verden ser det annerledes ut enn nyhetene våre får det til å virke.`,
    { f: K.liggende([["Pakistan", 1139], ["Burkina Faso", 846], ["Nigeria", 750], ["DR Kongo", 467], ["Alle vestlige land", 57, "oransje"]]), t: "Drepte i terrorangrep i 2025. I hele verden var det 5582. Kilde: Global Terrorism Index 2026. De fleste ofrene bor i land med krig eller svak stat, og svært mange av dem er muslimer." },
    { eks: "Terror er årsak til følger, men hvilke? Sorter følgene av 22. juli etter hvem de gjaldt.", los: ["*For den enkelte:* 77 familier mistet noen. Hundrevis overlevde med skader, søvnproblemer og sorg. Flere studier har vist at mange fortsatt trengte hjelp mange år senere.", "*For samfunnet:* Betongsperrer, vakter og nye lover mot å forberede terror. Det nye regjeringskvartalet åpnet i april 2026, og minnestedet i juli samme år, femten år etter.", "*For folkestyret:* Flere unge meldte seg inn i partiene høsten 2011. Samtidig forteller mange politikere om hat og trusler.", "*Det som er vanskelig å måle:* tillit. Den ble undersøkt etterpå og økte først. Terroren skulle splitte og oppnådde i første omgang det motsatte.", "*Hva må du passe på?* Ikke alt som skjedde *etter* 22. juli, skjedde *på grunn av* 22. juli."] },
    `### Et sted å huske
    Hvor skal minnet være, og hvordan skal det se ut? En kunstner foreslo å skjære en åpen kløft i odden rett overfor Utøya, som et sår i landskapet. Naboene, som selv hadde kjørt ut i båter og reddet ungdommer, sa at de ikke orket å se det hver dag. Staten ga opp planen i 2017. I dag står det 77 søyler av bronse på kaia på fastlandet.

    Et **minnested** er også historiebruk. Noen velger hva som skal sies, og hvem det skal sies til. På øya selv har AUF bygd et nytt hus rundt kafeen der mange ble drept. Ungdom har leir der igjen. Det er også et svar.`
  ], oppg: [
    { grad: 1, sp: "Hva er terror? Skriv en definisjon på én setning, og si hvem volden egentlig er rettet mot.", svar: "Terror er vold eller trusler om vold som skal skremme mange mennesker eller presse en regjering for å oppnå noe politisk, religiøst eller ideologisk. Den er rettet mot alle som ser på, og ikke bare mot dem som blir rammet." },
    { grad: 2, sp: "Hva fant 22. juli-kommisjonen ut? Nevn to ting som sviktet, og én ting som gikk bra.", svar: "Sviktet: Vedtatte sikringstiltak ved regjeringskvartalet var ikke gjennomført, og politiet kunne ha kommet raskere til Utøya. Bra: Helsevesenet og redningen fungerte godt." },
    { grad: 3, sp: "Se på diagrammet. Omtrent hvor stor del av de drepte i terror i 2025 bodde i vestlige land? Hvorfor kan nyhetene gi et annet inntrykk?", svar: "57 av 5582 er omtrent 1 prosent. Norske medier skriver mest om det som skjer nær oss, og om land vi kjenner. Det er forståelig, men kan få folk til å tro at terror mest rammer Vesten." },
    { grad: 4, sp: "«Rosetogene var det beste Norge kunne ha gjort.» «Rosetogene gjorde det vanskeligere å snakke om høyreekstremisme.» Kan begge ha rett? Forklar.", svar: "Ja. Den første påstanden handler om de første dagene, da samhold hindret hevn og ga trøst. Den andre handler om tiden etter, da ønsket om å stå sammen kunne brukes til å stanse en politisk samtale. Et godt svar skiller mellom hva togene *var*, og hva de senere ble *brukt til*." },
    { grad: 5, sp: "Et museum vil vise gjenstander fra gjerningsmannen for å lære unge om terror. Noen etterlatte er imot. Gi museet et råd på 150 ord, og ta med hva som taler mot rådet ditt.", svar: "For å vise: Ekte ting gjør hendelsen virkelig og motvirker benektelse. Mot: Det kan gi oppmerksomhet til ham og gjøre vondt. 22. juli-senteret i Oslo møtte det samme spørsmålet. Et godt råd finner et vilkår, for eksempel at ofrenes historier får mest plass, at navnet hans ikke står stort, og at de etterlatte blir spurt først. Motargumentet må tas på alvor." }
  ] },
  /* ---------- 2C ---------- */
  { navn: "Et nummer på en lapp", km: "KM14705", inn: [
    `Det er den kjedeligste tingen på brettet. Et telefonnummer på en lapp. Likevel kan den være den viktigste i dette kapitlet, for den handler om det som skjer *før*.

    Ingen våkner en morgen og er blitt ekstremist. **Radikalisering** er en vei, og den har mange trinn. Politiets sikkerhetstjeneste, PST, skriver i vurderingen sin for 2026 at internett er den viktigste arenaen. De skriver også at mange av de yngste er drevet mer av en søken etter fellesskap enn av ideologien selv.

    Det er et vondt funn, men også et nyttig et. Fellesskap kan andre også tilby.`,
    { f: trapp(), t: "Trappen er en modell. Folk hopper over trinn, stopper og snur. De aller fleste som står på det nederste, går aldri videre." },
    { f: K.ting(8), t: "Ting 8: nummeret til Alarmtelefonen for barn og unge.", side: true },
    `### Hvorfor noen går opp
    Forskere finner ikke én type menneske som blir ekstrem. Men noen ting går igjen:

    - **Noe mangler:** venner, mening, en jobb, en som ser deg.
    - **Noe er urettferdig,** eller kjennes slik. Det kan være ekte urett, som rasisme eller mobbing.
    - **Noen tilbyr et svar.** Det er enkelt, det har en skyldig, og det kommer med en plass i en gruppe.
    - **Avstanden til andre øker.** Gamle venner forsvinner. Det nye fellesskapet sier at de aldri forsto uansett.

    Det gjelder enten svaret er høyreekstremt, venstreekstremt eller ekstremt islamistisk, eller handler om hat mot kvinner. **Ekstremisme** er å godta vold for å nå politiske eller religiøse mål. Å ha uvanlige meninger er ikke det. Det er lov i Norge å være svært uenig med nesten alle.`,
    { eks: "En du kjenner fra håndballen, har sluttet å trene. Hen legger ut memer om at «de» ødelegger landet, og skriver at noen bør «gjøre noe snart». Hva kan du gjøre? (Laget for øving.)", los: ["*Skill mening fra fare.* Memene er meninger. «Gjøre noe snart» kan være en spøk, eller ikke. Du trenger ikke å avgjøre det alene.", "*Hold kontakten.* «Vi savner deg på trening. Går det greit?» er bedre enn «Du har blitt rasist». Det første åpner en dør. Det andre bekrefter det gruppen har sagt om deg.", "*Spør heller enn å belære.* «Hvor har du det fra?» og «Hvem er de?» får folk til å tenke.", "*Snakk med en voksen* du stoler på: trener, lærer, helsesykepleier. Du kan også ringe 116 111 og spørre om råd uten å si navn.", "*Handler det om våpen, mål eller en dato,* ringer du politiet med en gang, på 112. Det er ikke å sladre. Det kan redde også den det gjelder."] },
    `### Fire lag med vern
    En egen kommisjon gikk gjennom arbeidet mot ekstremisme og la fram rapporten i mars 2024. Konklusjonen var at dette ikke først og fremst er en jobb for politiet. Forebygging begynner lenge før noe er ulovlig.`,
    { tab: [["Hvor", "Hva hjelper", "Hva kan gå galt"], ["Den enkelte", "Venner, voksne, hjelp når livet er vondt", "Ingen spør før det er sent"], ["Skole og fritid", "Møteplasser for alle, åpen diskusjon", "Å stemple en elev for en mening"], ["Staten", "Politi, lover, bekymringssamtaler", "Overvåking av folk som ikke har gjort noe"], ["Verden", "Domstoler, FN, kontroll med plattformer", "Stormakter som bryter reglene selv"]], t: "Forebygging i fire lag. En bekymringssamtale er en frivillig prat med politiet før noe er blitt en straffesak." },
    `### Hvor går grensen?
    Et åpent samfunn har et ubehagelig problem. Det må verne seg mot folk som vil ødelegge det, uten å ødelegge det selv. Hvis staten overvåker alle, er vi kanskje tryggere, men mindre frie. Hvis skolen melder fra om hver rare kommentar, slutter elever å snakke. Da forsvinner diskusjonen til steder der ingen sier imot.

    Derfor er det tre spørsmål som må stilles om hvert tiltak: *Virker det? Hvem rammer det? Hva mister vi?*

    Forebygging av folkemord bygger på det samme. Det begynner med at noen sier fra om ordene, lenge før volden: en redaktør, en nabo, en dommer, en i klassen. Den som venter til de er sikre, har ventet for lenge.`
  ], oppg: [
    { grad: 1, sp: "Hva er forskjellen på å ha *ytterliggående meninger* og å være *ekstremist*, slik boka bruker ordene?", svar: "Ytterliggående meninger er langt fra det de fleste mener, men de er lovlige. En ekstremist godtar vold for å nå målene sine." },
    { grad: 2, sp: "Finn til hvert trinn i trappen én person på skolen din eller i nærmiljøet som kunne ha vært «det som bremser». Skriv rollen, ikke navnet.", svar: "For eksempel: Utenfor: en medelev, treneren eller miljøarbeideren. Et svar: samfunnsfaglæreren. En gruppe: korpset, klubben eller jobben. Et fiendebilde: noen fra gruppen det snakkes stygt om. Vold er greit: rektor, foreldre og politiet." },
    { grad: 3, sp: "Skriv en melding på to til fire setninger til håndballspilleren i eksemplet. Den skal holde døra åpen uten å si seg enig i memene.", svar: "For eksempel: «Hei, det er tomt på venstrekanten uten deg. Hvordan går det? Jeg er ikke enig i det du legger ut, men jeg vil gjerne høre hva som er på gang. Skal vi ta en tur på fredag?»" },
    { grad: 4, sp: "En skole vil bruke et program som leser alt elevene skriver på skolens maskiner, og varsler ledelsen om «farlige ord». Bruk de tre spørsmålene, og gi et råd.", svar: "Virker det? Programmet vil slå ut på mye uskyldig, som en skoleoppgave om terror, og det overser det som skrives på private telefoner. Hvem rammer det? Alle elever, og særlig dem som skriver om vonde ting. Hva mister vi? Tillit og privatliv. Et råd kan være nei, og heller bruke pengene på voksne elevene snakker med. Den som sier ja, må ha gode grenser: hvem som ser varslene, og når de slettes." },
    { grad: 5, sp: "«Vi må lære av historien for at det ikke skal skje igjen.» Hva konkret har du lært av Rwanda, Srebrenica og 22. juli som kan brukes til å forebygge? Skriv tre punkter, og vurder hvilket som er vanskeligst å følge.", svar: "For eksempel: 1) Hold øye med språket, for radioen kom før drapene. 2) Gi ikke løfter om vern du ikke kan holde. 3) Snakk om politikken i volden og ikke bare om sorgen. Det første er kanskje vanskeligst, fordi det krever at man sier fra tidlig, mens det ennå kan kalles overdrivelse." }
  ] },
  /* ---------- 2D ---------- */
  { navn: "Trommen som kom hjem", ferd: ["sf10-urfolk"], km: "KM14703 KM14706", antall: [1, 1, 1, 0, 0], inn: [
    { f: K.ting(9), t: "Ting 9: en samisk tromme. Tegningen er forenklet og viser ikke merkene på skinnet.", side: true },
    `Denne kan ikke ligge i boksen. Den har ligget lenge nok på lager.

    I 1691 kom myndighetene og tok trommen fra Poala-Ánde, som på norsk ble skrevet Anders Poulsson. Han var **noaide**, en som hadde kontakt med åndeverdenen. I februar 1692 sto han for retten i Vadsø, anklaget for trolldom. Han forklarte tålmodig hva hver figur på trommen betydde. Før dommen falt, ble han drept i varetekten.

    Trommen ble sendt til kongen i København. Der lå den i nesten tre hundre år. I 1979 fikk museet i Karasjok *låne* den. Lånet måtte fornyes, gang på gang. Først i 2022 ble trommen gitt tilbake på ordentlig. Det tok 331 år.`,
    { f: sapmi(), t: "Sápmi, samenes land, går over fire stater. Trommen ble tatt i Øst-Finnmark, og nå er den i Karasjok (røde punkter)." },
    `### Det som ikke kan leveres tilbake
    I *Samfunnsfag 9* leste du om fornorskingen: hvordan staten fra midten av 1800-tallet ville gjøre samer, kvener og skogfinner norske. Skolen, internatene og reglene for kjøp av jord drev den fram. Spørsmålet her er hva den *har gjort*, og hva den fortsatt gjør.

    I 2023 la **Sannhets- og forsoningskommisjonen** fram svaret. Den hadde samlet 760 personlige historier.`,
    { tab: [["For den enkelte", "For samfunnet"], ["Besteforeldre og barnebarn uten felles språk", "Språk som kan dø ut. Alle de samiske språkene er truet"], ["Skam: å skjule navn, klær og slekt", "Steder der alle vet, men ingen sier noe"], ["Dårligere hjelp fordi man ikke blir forstått", "Lavere tillit til lege, skole og barnevern"], ["Å ikke føle seg «samisk nok» eller «norsk nok»", "Strid om hvem som har rett til land og vann"]], t: "Følger av fornorskingen, slik kommisjonen og forskere beskriver dem. Få kom gjennom det uten spor, men mange har også tatt språket tilbake." },
    `Legg merke til at ingenting av dette krever at noen er slem i dag. En urett kan fortsette av seg selv lenge etter at loven er borte. Det er forskjellen på å slutte med noe og å reparere det.

    12. november 2024 behandlet Stortinget rapporten og vedtok sin «dypeste beklagelse». Der ba det om unnskyldning for den aktive rollen tidligere storting hadde spilt. Det vedtok også tiltak for språk og kultur.

    Fornorskingen rammet ikke bare samer. Kvener og skogfinner mistet språk og navn. Romanifolket opplevde at myndighetene tok barna fra dem. Rom ble nektet å komme hjem til Norge i 1934, og mange av dem ble senere drept i nazistenes leirer. Staten har bedt også dem om unnskyldning. Slik hver gruppe har sin historie, trenger de også ulike ting for at det skal bli bra.`,
    { tenk: "Hva må til for at en unnskyldning betyr noe? Tenk først på en unnskyldning du selv har fått.", svar: "Ofte er det tre ting: at den som ber om unnskyldning, sier tydelig hva som ble gjort, at det ikke følges av et «men», og at noe endrer seg etterpå. For et storting betyr det siste for eksempel penger til språkopplæring og respekt for avtaler. Uten handling blir unnskyldningen billig." },
    `### Rettigheter for urfolk
    Et **urfolk** er et folk som bodde i et område før dagens stat ble til, og som har holdt på noe av sin egen kultur og sine egne måter å styre på. Det finnes nesten 500 millioner urfolk i verden. Samene er urfolk i Norge. Kvener, skogfinner, romanifolk, rom og jøder er nasjonale minoriteter. Begge deler gir vern, men urfolk har i tillegg rettigheter til land og til å bestemme selv.`,
    { tab: [["Avtale eller lov", "Hva den gir"], ["ILO-konvensjon 169 (1989)", "Rett til eget språk, til land folket alltid har brukt, og til å bli spurt. Norge var første land som godtok den, i 1990"], ["Grunnloven § 108", "Staten skal legge til rette for at samene kan ta vare på språk, kultur og samfunnsliv"], ["Sametinget (1989)", "Folkevalgt forsamling med ansvar for blant annet språk og kultur"], ["FNs urfolkserklæring (2007)", "Rett til å bestemme selv. 144 land stemte for, 4 imot"], ["Sameloven kapittel 4 (2021)", "Plikt til å **konsultere** samene før vedtak som gjelder dem"]], t: "Fem trinn på veien. De fire landene som stemte imot i 2007, var USA, Canada, Australia og New Zealand, som alle har store urfolk. Alle fire har skiftet mening siden." },
    { eks: "En kommune vil bygge en vei gjennom et område der reinen kalver om våren. Hva betyr det at samene har rett til konsultasjon? (Laget for øving.)", los: ["*Før vedtaket:* Kommunen må ta kontakt tidlig, mens planen ennå kan endres. Den må gi all informasjon og la reinbeitedistriktet få tid til å svare.", "*Samtalen:* Begge parter skal prøve å bli enige. Kanskje kan veien flyttes, eller stenges i april og mai.", "*Blir de ikke enige?* Konsultasjon er ikke et veto. Kommunen kan vedta veien likevel, men må vise hva samene sa, og hvorfor den valgte annerledes.", "*Grensen:* Skader veien muligheten til å drive med rein så mye at kulturen trues, kan den være ulovlig uansett hvor godt de har snakket sammen. Det slo Høyesterett fast i Fosen-saken.", "*Uenigheten:* Noen mener at en slik rett er urettferdig mot andre som bor der. Andre mener at den bare retter opp at samene i lange tider ikke ble spurt."] },
    `### Andre land, andre svar
    I Australia stemte folk i oktober 2023 over om urfolk skulle få et eget rådgivende organ i grunnloven. Rundt 60 prosent stemte nei. Noen mente at det ville dele folk etter opphav, andre at det var for svakt.

    På Grønland satte danske leger fra 1960-årene spiral på rundt 4500 kvinner og jenter. Mange av dem hadde ikke samtykket og visste det ikke selv. Noen var barn. I september 2025 reiste Danmarks statsminister til Nuuk og ba om unnskyldning, og kvinnene skal få en sum penger.

    Avtalene mellom land gjør ikke jobben alene. Men de gir folk noe å holde fram når de krever at den blir gjort.`
  ], oppg: [
    { grad: 1, sp: "Hva er forskjellen på et urfolk og en nasjonal minoritet? Gi ett eksempel på hver i Norge.", svar: "Et urfolk bodde i området før staten ble til og har egne rettigheter til land og selvstyre: samene. En nasjonal minoritet er en gruppe med lang tilknytning til landet og egen kultur, språk eller religion: for eksempel kvener, skogfinner, romanifolk, rom eller jøder." },
    { grad: 2, sp: "Finn i teksten én følge av fornorskingen for den enkelte og én for samfunnet. Forklar hvordan den ene kan føre til den andre.", svar: "For eksempel: Når mange skjuler at de er samiske (den enkelte), blir språket sjeldnere hørt, og det blir færre lærere og bøker (samfunnet). Da er det enda vanskeligere for den neste å være åpen." },
    { grad: 3, sp: "Lag en tidslinje over trommens reise med fem punkter. Skriv til hvert punkt hvem som *bestemte* over den da.", svar: "Før 1691: Poala-Ánde. 1691–1692: myndighetene i Finnmark. Fra 1690-årene: kongen og senere museet i København. 1979: museet i Karasjok fikk låne den, men danskene bestemte. 2022: museet i Karasjok eier den." },
    { grad: 4, sp: "Et museum i Europa sier: «Hos oss blir gjenstandene bevart og sett av millioner. Hjemme ville de ha gått i stykker.» Svar museet. Ta med hva som er riktig i påstanden.", svar: "Riktig: Noen ting har overlevd fordi de lå på museum, og mange får se dem. Men eierne har ofte aldri sagt ja, og folket mistet både tingen og kunnskapen om den. Mange land har nå egne gode museer. En løsning kan være at eierskapet går tilbake, og at museet får låne." },
    { grad: 5, sp: "«Dagens nordmenn har ikke fornorsket noen. Hvorfor skal de betale?» Drøft påstanden på 150–200 ord.", svar: "For påstanden taler at skyld er personlig, og at mange i Norge har kommet hit senere eller selv har samisk slekt. Mot taler at staten er den samme, og at den fortsatt eier jord og styrer skoler som ble formet av politikken. Et godt svar skiller mellom *skyld* (den som gjorde det) og *ansvar* (den som kan rette det opp). Det kan også peke på at minoritetene betaler skatt som alle andre." }
  ] },
  /* ---------- 2E ---------- */
  { navn: "To bokstaver på laderen", ferd: ["sf10-samarbeid"], km: "KM14703", antall: [1, 1, 1, 1, 0], inn: [
    { f: K.ting(10), t: "Ting 10: en lader med CE-merke.", side: true },
    `Se på undersiden av laderen din. Der står det to bokstaver: CE. De er ikke et merke for god kvalitet. De betyr at den som laget laderen, lover at den følger reglene i **EØS**, blant annet for sikkerhet.

    Pluggen er også bestemt der. Siden 28. desember 2024 skal nye mobiler og nettbrett kunne lades med USB-C. Før hadde mange hjem en skuff full av ladere som ikke passet til noe. Politikere i EU vedtok én plugg. Regelen gjelder også i Norge, som ikke er medlem i EU og ikke hadde noen stemme.

    Det er hele den norske Europa-debatten i én liten plastbit.`,
    `### Klubbene Norge er med i
    Stater inngår avtaler fordi noe er for stort for dem alene: krig, handel, klima, sykdom. Prisen er at de må følge regler de ikke kan endre når de vil. Retten til å bestemme selv kalles **suverenitet**. Når en avtale lar noen utenfor landet bestemme, sier vi at landet *avgir* suverenitet.`,
    { f: avtaler(), t: "Fire samarbeid Norge er med i, og hvor mange land som er med i hvert av dem i 2026." },
    `- **FN** har nesten alle land som medlemmer. Det gir FN tyngde, men gjør det vanskelig å bli enige. Fem stater kan stoppe vedtak i Sikkerhetsrådet med veto.
    - **Europarådet** verner menneskerettighetene i Europa. Det må ikke forveksles med EU. Domstolen i Strasbourg kan dømme stater. Norge har tapt flere saker der, blant annet om barnevern, og har endret hvordan det arbeider med samvær mellom foreldre og barn.
    - **NATO** er en militær allianse. Artikkel 5 sier at et angrep på ett land er et angrep på alle. Den er brukt én gang, etter 11. september 2001. I 2025 ble landene enige om å bruke 5 prosent av verdiskapingen på forsvar og sikkerhet innen 2035.
    - **EØS** er avtalen som gir Norge, Island og Liechtenstein adgang til EUs marked. Varer, tjenester, penger og folk kan flyte over grensene. Til gjengjeld innfører Norge flere hundre nye EU-regler hvert år.`,
    { tab: [["Dette gjør du", "Dette ligger bak"], ["Bruker mobilen på ferie i Spania uten ekstra kostnad", "EØS"], ["Klager på en vare som gikk i stykker", "Norsk lov, med regler fra EØS om forbrukere"], ["Går på skole uansett hvem foreldrene er", "FNs barnekonvensjon"], ["Søker jobb i Danmark som attenåring", "Avtaler i Norden og EØS"], ["Sier hva du mener om statsministeren", "Grunnloven og Den europeiske menneskerettskonvensjonen"]], t: "Internasjonale avtaler på en vanlig dag. Du merker dem først når de er borte." },
    `### To ganger nei
    I 1972 og 1994 stemte Norge over medlemskap i det som nå heter EU. Begge gangene ble det nei, med 53,5 og 52,2 prosent. I noen familier sluttet de å snakke om politikk ved middagsbordet. EØS-avtalen hadde trådt i kraft i januar 1994, og den ble stående.

    I august 2026 stemte Island over om landet skulle begynne å forhandle om medlemskap igjen. 52,8 prosent sa nei. Krigen i Ukraina, handelskrig og uro mellom stormaktene har gjort spørsmålet aktuelt også her. Det er et av de spørsmålene der kunnskapsrike folk ser på det samme og lander på hver sin side.`,
    { eks: "Bør Norge være med i EU? Still opp begge syn i sin beste form.", los: ["*For medlemskap:* Norge følger en stor del av reglene allerede, men er ikke i rommet når de blir laget. Med stemmerett kunne landet ha påvirket dem. I en urolig verden står små land sterkere sammen.", "*Mot medlemskap:* Beslutninger bør tas nær dem de gjelder. Norge ville ha fått få av stemmene i en union med 27 land. Fiske og landbruk ville ha blitt styrt fra Brussel. Landet klarer seg godt i dag.", "*Hva er de enige om?* At Norge må samarbeide, og at EØS har en pris. De er uenige om hva slags innflytelse som er verdt mest: å bestemme litt sammen med mange, eller mer alene.", "*Hvilken verdi ligger bak?* For den ene er medbestemmelse viktigst, for den andre er det selvråderett. Når du har funnet verdien, forstår du hvorfor fakta alene ikke avgjør saken."] },
    { regel: "Et argument er i sin beste form når den som mener det, ville ha nikket. Klarer du ikke å si motpartens syn slik at de selv kjenner det igjen, har du ikke forstått uenigheten ennå.", navn: "Sin beste form" },
    `### Virker avtaler?
    Kritikere sier at internasjonale avtaler bare er papir. Stormakter bryter dem når det passer. Kapittel 1 ga dem en del å peke på.

    Men det du ikke ser, teller også. Ingen skriver en avis om flyet som landet trygt fordi alle land bruker samme regler for flygeledere, eller om krigen som ikke kom. Avtaler er som trafikkregler. At noen kjører på rødt, betyr ikke at lyset er unyttig. Det betyr at noen må følge med på dem som gjør det.

    ### Til kapselen
    Mottakeren spurte om dere visste det mens det skjedde. Hva må ligge i boksen for at svaret skal bli ærlig?`,
    { tab: [["Ting", "Forteller", "Skjuler"], ["2A Blomsten", "Dato, håp og tålmodighet", "Hvem som gjorde det"], ["2B Rosen", "At et land sto sammen", "At samtalen om politikk ble vanskelig"], ["2C Nummeret", "At hjelp fantes", "Hvor mange som aldri ringte"], ["2D Trommen", "Hva som ble tatt, og at noe kom tilbake", "Språkene som ikke gjorde det"], ["2E Laderen", "At land kan bli enige om noe", "Kranglene om hvem som skal bestemme"]], t: "Velg høyst to. Mottakeren kan ikke noe av dette fra før." }
  ], oppg: [
    { grad: 1, sp: "Hvilken organisasjon passer? Skriv *FN, NATO, EØS* eller *Europarådet*: a) et angrep på ett land er et angrep på alle b) domstol for menneskerettigheter i Strasbourg c) felles marked med EU d) nesten alle land i verden er med", svar: "a) NATO. b) Europarådet. c) EØS. d) FN." },
    { grad: 2, sp: "Hva forteller CE-merket, og hva forteller det *ikke*?", svar: "Det forteller at produsenten lover at varen følger kravene i EØS, for eksempel til sikkerhet. Det sier ikke at varen er god, at den varer lenge, at den er laget i Europa, eller at noen utenfra har testet den." },
    { grad: 3, sp: "Gå gjennom en vanlig formiddag på skolen. Finn tre ting som trolig er påvirket av en internasjonal avtale, og si hvilken.", svar: "For eksempel: innholdslisten på matpakken (EØS), retten til å gå på skole og bli hørt (barnekonvensjonen), forbudet mot farlige stoffer i malingen på veggen (EØS), nettsidens spørsmål om informasjonskapsler (personvernreglene fra EU, som gjelder i EØS)." },
    { grad: 4, sp: "En venn sier: «Menneskerettighetsdomstolen burde ikke få bestemme over norske dommere. Vi har Stortinget.» En annen sier: «Den er mest til nytte når flertallet tar feil.» Forklar hva hver av dem frykter.", svar: "Den første frykter at folkevalgte mister makt til dommere som velgerne ikke kan bytte ut. Den andre frykter at et flertall kan overkjøre en minoritet, og at ingen i landet stopper det. Begge handler om folkestyre: det første om flertallet, det andre om vernet av den enkelte. Et demokrati trenger begge deler." },
    { grad: 5, sp: "Lag en regel for når en stat bør gi fra seg makt til et internasjonalt samarbeid. Prøv regelen på laderen, på forsvaret og på hva barn skal lære på skolen.", svar: "En regel kan være: «Bestem sammen når valget til det ene landet rammer de andre, og ellers hver for seg.» Laderen: sammen, for varene krysser grenser. Forsvaret: delvis sammen, men staten vil gjerne selv avgjøre om den sender soldater. Skolen: hver for seg, bortsett fra grunnleggende rettigheter. Et godt svar finner også et tilfelle der regelen er vanskelig å bruke, for eksempel klima eller flyktninger." },
    { grad: 3, sp: "**Test deg selv.** Svar uten å bla, og sjekk i fasiten: a) Hvorfor heter det folkemord i Srebrenica når «bare» gutter og menn ble drept? b) Nevn to følger av 22. juli. c) Hva er den viktigste arenaen for radikalisering, ifølge PST? d) Hva er konsultasjon? e) Hva vil det si å avgi suverenitet?", svar: "a) Hensikten var å ødelegge bosnjakene som gruppe i området, og loven sier «helt eller delvis». b) For eksempel sorg og skader hos mange, strengere sikkerhet, ny lovgivning, debatt om høyreekstremisme. c) Internett. d) Plikt til å snakke med samene og prøve å bli enige før et vedtak som gjelder dem. e) Å la noen utenfor landet bestemme over noe landet ellers bestemmer selv." }
  ] }
  ],
  sam: ["Folkemord handler om hensikten: å ødelegge en gruppe helt eller delvis. I Rwanda og Srebrenica visste verden om faren, men gjorde for lite.", "Terror er vold som skal skremme mange eller presse en regjering. De fleste ofrene bor utenfor Vesten.", "Etter 22. juli ga samholdet styrke, men det gjorde det også vanskeligere å snakke om politikken bak.", "Radikalisering er en vei med mange trinn, og fellesskap er det som bremser best.", "Fornorskingen har følger i dag, for den enkelte og for samfunnet. Urfolk har rett til språk, land og til å bli spurt.", "Avtaler gir et land trygghet og adgang, og koster noe av retten til å bestemme alene."],
  samf: K.sjekkliste("Før du bruker et sterkt ord", ["Hva betyr ordet, helt nøyaktig?", "Hvem har slått det fast, og etter hvilke regler?", "Er saken avgjort, eller pågår den?", "Hvem kan bli såret av at jeg tar feil?"])
}
]];
}
