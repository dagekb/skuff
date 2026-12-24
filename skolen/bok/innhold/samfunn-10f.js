/* Samfunnsfag 10, kapittel 6: Finne ut og drøfte, og lokket på. Hode, tegninger og ordliste står i samfunn-10.js.
   Reglene om muntlig eksamen er fra udir.no, slått opp 23. desember 2026. Brevet til slutt i kapitlet er det eneste stedet det står hvem Mottakeren er. */
{
const K = BOKER["samfunn-10"].K, { LYS, I, tl, kasse, pil } = K;
// Fra alle til dem som svarte
const sil = () => F.svg(640, 214, [["Alle voksne i Norge", "ca. 4,5 millioner", 600, LYS.graa], ["Trukket ut tilfeldig", "40 000", 420, LYS.bla], ["Svarte", "17 680", 240, LYS.gronn]].map(([n, t, b, f], i) => { const y = 6 + i * 70; return `<rect x="${320 - b / 2}" y="${y}" width="${b}" height="54" rx="6" fill="${f}" stroke="var(--ink)" stroke-width="2.2"/><g style="--ink:#1d1a24">${tl(320, y + 27, [n, t], { s: 18, v: 700 })}</g>` + (i < 2 ? pil(320, y + 55, 320, y + 69, { b: 2.4 }) : ""); }).join(""), { alt: "Fra alle til dem som svarte: rundt 4,5 millioner voksne i Norge, 40 000 trukket ut tilfeldig, 17 680 svarte.", maks: 560 });
// Døgnene før muntlig eksamen
const muntlig = () => F.svg(640, 190, F.linje(30, 92, 610, 92, { b: 5, f: "graa" }) + [[60, "48 timer før", ["Du får vite", "faget"]], [250, "24 timer før", ["Du får tema og", "forbereder deg"]], [440, "Eksamen", ["Samtale, inntil", "30 minutter"]], [580, "Rett etter", ["Karakteren"]]].map(([x, a, t], i) => `<circle cx="${x}" cy="92" r="11" fill="${[LYS.bla, LYS.gul, LYS.rod, LYS.gronn][i]}" stroke="var(--ink)" stroke-width="3"/>` + F.tx(x, 66, a, { s: 18, v: 800 }) + tl(x, 138, t, { s: 17, v: 500 })).join(""), { alt: "Tidslinje: 48 timer før får du vite faget, 24 timer før får du tema og forbereder deg, eksamen er en samtale på inntil 30 minutter, og rett etter får du karakteren.", maks: 620 });
const VALGT = [2, 4, 6, 9, 13, 15, 17, 18, 21, 24];

BOKER["samfunn-10"].mer = [...(BOKER["samfunn-10"].mer || []), () => [
/* ==================== 6 LOKKET PÅ ==================== */
{
  navn: "Finne ut og drøfte",
  f: K.rad([21, 22, 23, 24]),
  laer: ["Lage en undersøkelse og vurdere hvor gyldig og pålitelig den er", "Finne ut hvem som mangler i kildene, og hvordan framstillinger former det vi tror", "Drøfte en sak og forsvare det du mener, muntlig og skriftlig", "Forberede deg til en muntlig eksamen uten å pugge alt", "Velge, og begrunne det du velger bort"],
  inn: [
    { f: K.brev(["Hvordan vet jeg at dere ikke pynter på det?"]), t: "Mottakerens siste spørsmål." },
    `Det kan Mottakeren ikke vite. Alle som pakker en kapsel, pynter på det. Noen gjør det for å virke bedre enn de var, andre for å virke verre.

    Men du kan gjøre det mulig å *kontrollere* deg. Det er det dette kapitlet handler om: å vise hvordan du vet det du sier, hvem som mangler, og hva du er usikker på. Den som gjør det, blir trodd også når det er en feil å innrømme.`,
    { gjor: "Finn fram dette før du leser videre:\n- intervjuet med en som var omtrent femten i 1976\n- tingene du valgte i hvert kapittel, med begrunnelsene\n- en sak fra boka som du fortsatt er i tvil om\n\nDet siste er det viktigste. Den som er i tvil, har noe å drøfte.", navn: "Legg det på bordet" }
  ],
  del: [
  /* ---------- 6A ---------- */
  { navn: "Sytten svar fra tiende", ferd: ["sf10-statistikk"], km: "KM14698", antall: [1, 1, 1, 0, 0], inn: [
    { f: K.ting(21), t: "Ting 21: et utfylt spørreskjema.", side: true },
    `Tenk deg at klassen vil legge ved en undersøkelse: *Hvordan har vi det på skolen vår i 2026?* Skjemaet ble sendt til 140 elever. 61 svarte. I tiende svarte 17 av 58, for det var tentamen den uka.

    «Åtte av ti trives godt», står det på plakaten. Åtte av ti av *hvem*?`,
    { tab: [["Spørsmålet i skjemaet", "Hva som er galt", "Bedre"], ["Trives du ikke godt her?", "Ledende. Den vil ha ja", "Hvor godt trives du, fra 1 til 5?"], ["Er du mye på mobilen?", "«Mye» betyr ulike ting", "Hvor mange minutter brukte du i går? Se i telefonen"], ["Liker du lærerne og maten?", "To spørsmål i ett", "Ett om lærerne, ett om maten"], ["Har du noen gang mobbet?", "Få svarer ærlig med navn", "Gjør skjemaet anonymt, og spør om det de har *sett*"]], t: "Fire spørsmål som ødelegger en undersøkelse, og fire som kan redde den." },
    `### Gyldig og pålitelig
    I *Samfunnsfag 8* lærte du å lage en **problemstilling** og å velge **utvalg**. Nå trengs to ord til, og de blandes ofte:

    - **Gyldighet:** Måler vi det vi tror vi måler? Spør du hvor mange ganger noen har vært hos rektor, måler du kanskje rektor og ikke eleven.
    - **Pålitelighet:** Hadde vi fått samme svar om vi spurte igjen? Spør du om humøret på en fredag, får du et annet svar på mandag.

    En klokke som alltid går fem minutter for fort, er pålitelig, men ikke gyldig.`,
    { f: sil(), t: "Slik gjorde SSB det da det spurte folk om livskvalitet i 2025. 17 680 av 40 000 svarte. Det er 44 prosent." },
    `Er 44 prosent dårlig? Ikke nødvendigvis. SSB trekker hvem som skal spørres, tilfeldig, og ser etterpå på hvem som ikke svarte. Svarte for få unge menn, teller svarene fra dem som gjorde det, litt mer. Det kalles å *vekte*. Skoleundersøkelsen kan ikke gjøre det samme med sytten svar. Den kan gjøre noe som er like bra: si det høyt.`,
    { eks: "I 2025 hadde 54 prosent av de voksne brukt KI i løpet av tre måneder. I 2026 var det 69 prosent. Hvor mye økte bruken?", los: ["*I **prosentpoeng**:* 69 − 54 = 15 prosentpoeng.", "*I **prosent**:* 15 : 54 = 0,28. Bruken økte med 28 prosent.", "*Begge er riktige.* En annonse for KI vil gjerne si 28 prosent. En som er skeptisk, sier 15 prosentpoeng. Skriver noen «økte med 15 prosent», er det feil.", "*Hva vet vi ikke?* Hvor ofte de brukte det, og til hva. Å ha prøvd én gang teller like mye som å bruke det hver dag."] },
    `### Sammen er ikke derfor
    Land der folk har mange mobiltelefoner, har lavere barnedødelighet. Skal vi sende mobiler til Niger? Trolig er det en tredje ting som forklarer begge: Rikere land har både flere telefoner og flere leger. En **sammenheng** er to ting som følges ad. En **årsak** må du kunne forklare, steg for steg.

    ### Intervjuet
    Spørreskjemaer er **kvantitative**: De gir tall om mange. Intervjuet du gjorde med en som var femten i 1976, er **kvalitativt**: Det gir dybde om én. Hent det fram nå.

    Hukommelsen er en kilde som skriver om seg selv. Den husker følelser godt og årstall dårlig. Derfor kan du sjekke:`,
    { tab: [["Det noen kan si", "Tallene", "Stemmer det?"], ["«Det var barn overalt.»", "24 prosent av folket var under 15 år i 1976. I 2025 var det 16", "Ja"], ["«Alt var så billig.»", "Prisene var under en sjettedel av dagens. Lønningene var også mye lavere", "Bare halve sannheten"], ["«Alle låste opp døra.»", "Det finnes ikke gode tall", "Vet ikke. Det er også et svar"]], t: "Tre minner møter statistikken. Et feil minne er heller ikke verdiløst: Det forteller hva som betydde noe." },
    { regel: "Skriv alltid en metodelapp til undersøkelsen:\n- Hvem spurte vi, og hvordan ble de valgt?\n- Hvor mange svarte ikke, og hvem kan det være?\n- Hva spurte vi om, ord for ord?\n- Hva kan svarene ikke si noe om?\n\nSpør om lov, og ta aldri vare på navn du ikke trenger.", navn: "Metodelappen" }
  ], oppg: [
    { grad: 1, sp: "Er dette en kvantitativ eller en kvalitativ metode? a) Telle hvor mange som sykler til skolen. b) En lang samtale med vaktmesteren. c) Et spørreskjema til 400 elever. d) Å følge én klasse gjennom en dag og skrive ned det du ser.", svar: "a) Kvantitativ. b) Kvalitativ. c) Kvantitativ. d) Kvalitativ." },
    { grad: 2, sp: "Regn ut svarprosenten for hele skolen (61 av 140) og for tiende (17 av 58). Hva bør stå på plakaten i stedet for «Åtte av ti trives godt»?", svar: "61 : 140 = 44 prosent. 17 : 58 = 29 prosent. Plakaten kan si: «Av de 61 som svarte, sa åtte av ti at de trives godt. Fra tiende har vi få svar.»" },
    { grad: 3, sp: "Lag tre spørsmål til en undersøkelse om søvn på trinnet ditt. Skriv ved hvert av dem hva som kan gjøre det mindre *gyldig*, og hva som kan gjøre det mindre *pålitelig*.", svar: "For eksempel «Når slukket du lyset i går?» Mindre gyldig: Man kan ligge våken etterpå. Mindre pålitelig: Én natt kan være spesiell. Bedre er å spørre om fem netter på rad og be om klokkeslett, ikke «mye» og «lite»." },
    { grad: 4, sp: "En nettavis skriver: «Unge som spiser frokost, får bedre karakterer.» Foreslå to forklaringer til på sammenhengen, og skisser en undersøkelse som kunne ha skilt dem fra hverandre.", svar: "Forklaringer: Familier med god tid og råd serverer frokost og hjelper også med lekser. De som sover godt, rekker både frokost og skole. Undersøkelse: La tilfeldig valgte klasser få gratis frokost i et halvt år, og sammenlign med like klasser som ikke får det. Da er det loddtrekningen og ikke familien som avgjør hvem som spiser." },
    { grad: 5, sp: "Bruk intervjuet ditt fra 1976. Velg ett utsagn, finn tall eller en annen kilde om det samme, og skriv 150 ord om hva som stemmer, hva som ikke stemmer, og hva utsagnet forteller uansett.", svar: "Et godt svar gjengir utsagnet ordrett, sier hvem som sa det og når, viser til en kilde med år, og skiller mellom faktafeil og følelse. Statistisk sentralbyrå har tall fra 1976 om blant annet folketall, priser og arbeid. Finner du ingen kilde, skal det stå." }
  ] },
  /* ---------- 6B ---------- */
  { navn: "Stemmen på plata", ferd: ["sf10-kilder"], km: "KM14701 KM14700", antall: [1, 1, 1, 1, 0], inn: [
    { f: K.ting(22), t: "Ting 22: en kopi av gullplata fra 1977.", side: true },
    `I 1977 sendte USA to romsonder ut av solsystemet. Om bord på hver av dem ligger en gullbelagt plate med lyder og bilder fra jorda, i tilfelle noen finner den. Det er verdens ensomste tidskapsel. Om rundt 40 000 år passerer den ene i nærheten av en annen stjerne.

    En liten gruppe ledet av astronomen Carl Sagan hadde under et år på å velge. De tok med hilsener på 55 språk, musikk, hvalsang, regn, et kyss og 115 bilder. En seksåring fikk si hei fra barna på jorda.

    De diskuterte hva de skulle si om alt det andre. Og de bestemte seg: ingen bilder av krig, sykdom, forbrytelser eller fattigdom. De ville ikke at det skulle se ut som en trussel, og de ville vise oss fra den beste siden.`,
    `### Hva manglet?
    Plata åpner med en hilsen fra FNs generalsekretær Kurt Waldheim. På vegne av folkene på jorda sier han at vi søker fred og vennskap.

    I 1986 ble det avslørt at Waldheim hadde skjult noe. Under andre verdenskrig hadde han vært offiser i den tyske hæren i områder der det ble begått grove forbrytelser. Han hadde utelatt det da han fortalte om livet sitt. Forskere som gransket saken, fant ikke bevis for at han selv hadde begått forbrytelsene, men han hadde kjent til mer enn han sa.

    Stemmen er fortsatt på vei. Den lyver ikke. Den lar bare være å si noe.`,
    { regel: "Et **kildehull** er det som mangler i en kilde. Det kan være tre ting:\n- Noen **valgte** det bort (krigen på plata).\n- Noen fikk aldri **slippe til** (de som ikke kunne skrive, eller som ingen spurte).\n- Noen **skjulte** det (Waldheim).\n\nSpør alltid hvilken det er. Det ene er et valg, det andre en urett, det tredje en løgn.", navn: "Tre slags hull" },
    { eks: "Hvordan kan vi vite noe om mennesker som ikke skrev selv? Bruk trommen fra 2D.", los: ["*Hvem skrev?* Vi vet hva figurene på trommen til Poala-Ánde betydde, fordi en rett i Vadsø skrev ned forklaringen hans i 1692.", "*Hvorfor skrev de?* For å dømme ham. Kilden er laget av motstanderne.", "*Er den da verdiløs?* Nei. Den er den beste vi har. Men han snakket under press, gjennom andres penn, og kan ha gjort figurene mer kristne enn de var.", "*Hva kan vi legge ved siden av?* Selve trommen, andre trommer, stedsnavn, joik og det samer har fortalt videre i familiene.", "*Konklusjon:* Motpartens papirer kan brukes, hvis du leser dem med mistanke og leter etter andre slags spor."] },
    `### Bilder som bestemmer
    Framstillinger er ikke bare speil. De virker på oss. Norske læreplaner nevnte ikke samene før i 1960. Da sto de i et forslag til oppgave i geografi: Elevene skulle gjengi en bok om et fremmed folk, og samene sto på listen ved siden av folk fra Afrika og Amerika. Tenk deg å være samisk elev og finne deg selv der. Den som aldri hører om samene i skolen, vil heller ikke undre seg over at språket deres forsvinner.

    I 2012 laget den norske studentorganisasjonen SAIH en sang som liknet på en innsamlingsaksjon. I videoen samler afrikanere inn radiatorer til frysende nordmenn. Alt vi får se fra Norge, er snøstorm. Den ble sett over en million ganger på to uker. Poenget var enkelt: Slik ser det ut når noen forteller bare én ting om deg.`,
    { snakk: "Hvilken gruppe er du med i som ofte blir vist på bare én måte? Det kan være ungdom, folk fra stedet ditt, gutter, jenter, en tro, en idrett. Hva mangler alltid?" },
    `### Når maskinen velger
    To personer søker på det samme. De får ulike svar, for algoritmen gjetter hva hver av dem vil ha. Ingen har løyet, men begge har fått en smal kilde. Spør du en KI, kommer svaret uten avsender i det hele tatt. Den er trent på det folk har skrevet, og arver hullene i det.

    Et bilde laget av KI kan av og til kjennes igjen på hender, skrift eller skygger som er feil. Det blir stadig vanskeligere. Da hjelper det mer å spørre: Hvem la det ut først? Finnes det i flere kilder? Hvem tjener på at jeg tror det?`,
    { tab: [["Vil du ha et bredere bilde …", "… gjør dette"], ["av en krig", "Les hva begge parter og en tredje sier samme dag"], ["av fortiden", "Finn en som tapte, og en som ikke kunne skrive"], ["av en gruppe", "Finn noe gruppen har laget selv"], ["av et spørsmål", "Søk med nøytrale ord. Ikke «bevis for at …»"], ["av deg selv", "Spør en som er uenig med deg"]], t: "Fem måter å lete på. Den siste er mest ubehagelig og gir mest." },
    { visste: "Denne boka er også en kilde. Den er skrevet i Norge, på bokmål, for elever i Norge. Den har en halv side om India, som har nesten dobbelt så mange mennesker som hele Europa. Den nevner ledere oftere enn dem som vasket kontorene deres. Noe er valgt bort for at du skulle orke å bære den. Nå vet du det.", navn: "Hullene i denne boka" }
  ], oppg: [
    { grad: 1, sp: "Hva er et kildehull? Forklar de tre slagene med egne ord.", svar: "Noe viktig som mangler i en kilde. Noen valgte det bort, noen fikk aldri slippe til, eller noen skjulte det." },
    { grad: 2, sp: "Finn to ting gullplata forteller om 1977 uten å ville det.", svar: "For eksempel at det var noen få i USA som snakket på vegne av hele jorda, at de tenkte på krig og var redde for å virke truende, at lyd ble lagret på plater, og at det var en mann som talte for alle." },
    { grad: 3, sp: "Skriv samme nyhet to ganger, på tre linjer hver: Ungdom har samlet seg på torget en fredag kveld. I den ene skal leseren bli urolig, i den andre glad. Alt må være sant i begge. Hvilke ord gjorde forskjellen?", svar: "Urolig: «En stor gjeng fylte torget sent fredag. Politiet kjørte forbi to ganger.» Glad: «Femti ungdommer møttes på torget i går. Noen hadde med gitar.» Forskjellen ligger i *gjeng* og *ungdommer*, i hva som er tatt med, og i hvem som får ordet." },
    { grad: 4, sp: "Burde Waldheims hilsen ha vært fjernet, om det hadde vært mulig? Drøft med ordene *kilde*, *symbol* og *framstilling*.", svar: "For å fjerne: Som symbol skulle stemmen stå for fred og alle folk, og da passer den dårlig. Mot: Som kilde viser den hvem verden valgte i 1977, og hva den ikke visste. Fjernes den, blir framstillingen penere og mindre sann. En løsning kunne ha vært å la den stå og legge ved en forklaring. Det er omtrent det du gjør med lappene i kapselen." },
    { grad: 5, sp: "Velg et delkapittel i denne boka. Skriv ti linjer til det fra en som mangler. Si hvilken kilde du ville ha brukt for å skrive det ærlig.", svar: "Det kan for eksempel være en som bodde øst for Berlinmuren og trivdes, en som jobbet i renholdet under pandemien, eller en gruvearbeider i Kongo. Kilden kan være intervjuer, brev, rapporter fra organisasjoner eller lokalaviser. Et godt svar sier også hva du *ikke* kan vite, og finner ikke på fakta som ser ekte ut." }
  ] },
  /* ---------- 6C ---------- */
  { navn: "Kortet med to spalter", ferd: ["sf10-drofte"], km: "KM14698 KM14712", antall: [1, 1, 1, 1, 0], inn: [
    { f: K.ting(23), t: "Ting 23: et stikkordkort.", side: true },
    `Et lite kort, brettet på midten. Til venstre står *for*, til høyre *mot*. Det rare med kortet er at den som skrev det, hadde en mening hele tiden. Likevel er høyre spalte lengst.

    Det er tegnet på en som kan drøfte. Du er ikke ferdig når du har funnet grunnene dine. Du er ferdig når du vet hva den kloke motstanderen din ville ha sagt.

    ### Se på verbet
    - **Gjør greie for:** Fortell klart hva som skjedde, eller hvordan noe er.
    - **Forklar:** Vis hvorfor. Bruk årsaker.
    - **Sammenlign:** Finn likheter og forskjeller, på de samme punktene.
    - **Drøft:** Se saken fra flere sider og vei dem mot hverandre. Kom fram til noe.`,
    { f: F.flyt(["Avgrens: Hva handler dette om, og hva lar jeg ligge?", "Forklar de viktige ordene", "Det beste for, med belegg", "Det beste mot, med belegg", "Vei: Hva teller mest, og hvorfor?", "Konkluder, og si hva du er usikker på"]), t: "Veien gjennom en drøfting. De to siste stegene er de som oftest mangler." },
    `### Muntlig eksamen
    Elever i tiende trekkes ut til én skriftlig og én muntlig eksamen. Den muntlige kan bli i samfunnsfag. Da ser det slik ut:`,
    { f: muntlig(), t: "Rammene for muntlig eksamen, slik de sto på udir.no i desember 2026." },
    `Læreren din er der, og en **sensor** fra en annen skole. Forberedelsen skjer på skolen med veiledning, og du kan samarbeide med andre. Hvor lang innledningen kan være, og hva du får ha med deg, varierer fra kommune til kommune. *Læreren din sier hva som gjelder hos dere.* Reglene står på udir.no.

    De to som hører på, leter etter det du kan. En pause er ikke et feil svar. Det er sånn det ser ut når noen tenker.`,
    { tab: [["Timene før", "Bruk dem til"], ["Den første timen", "Les temaet tre ganger. Skriv alt du kommer på. Lag tre mulige spørsmål, og velg ett"], ["De neste", "Finn to eller tre kilder som sier noe ulikt. Skriv ned hvem som står bak"], ["Midt på dagen", "Lag kortet. Høyst ti stikkord. Si det høyt til noen"], ["Ettermiddagen", "La andre stille spørsmål. Finn hullene"], ["Kvelden", "Legg det bort. Søvn hjelper mer enn én artikkel til"]], t: "En plan for forberedelsen. Den er et forslag. Du kjenner deg selv best." },
    `### To svar på samme oppgave
    Temaet er «En tryggere verden?». To elever har forberedt seg. Begge har arbeidet like lenge. Slik begynner de:`,
    { les: "Den første", tekst: `Jeg skal snakke om en tryggere verden. I 1989 falt Berlinmuren, og den kalde krigen var over. I 1994 var det folkemord i Rwanda, og i 1995 i Srebrenica. I 2001 var det terror i USA. I 2011 var det 22. juli. I 2022 angrep Russland Ukraina. Det er mange kriger i verden nå. Men det er også mye som er bra. Så verden er både trygg og utrygg.`, av: "Laget for øving" },
    { les: "Den andre", tekst: `Jeg har spurt: Er verden blitt tryggere siden 1990? Det kommer an på hva vi mener med trygg. Jeg har valgt to mål: om barn overlever, og hvor mange væpnede konflikter det er. Barnedødeligheten har falt fra 94 til 37 per 1000. Det er en stor framgang. Men forskere i Uppsala telte flere konflikter i 2025 enn i noe annet år siden 1946. Så for et barn i Bangladesh er verden blitt tryggere, og for et barn i Sudan er den ikke det. Jeg mener at det første veier tyngst, fordi det gjelder flest. Men jeg er usikker på om det varer.`, av: "Laget for øving" },
    { tab: [["", "Den første", "Den andre"], ["Spørsmål", "Har et tema", "Har en problemstilling"], ["Ordet «trygg»", "Blir ikke forklart", "Gjort om til to mål"], ["Fakta", "Mange og riktige, på rekke", "Få, og de brukes til noe"], ["Kilder", "Ingen nevnt", "Sier hvem som har telt"], ["Flere sider", "«Både og»", "Viser hvem det gjelder for"], ["Slutt", "Stopper", "Veier, og sier hva som er usikkert"]], t: "Den første kan minst like mye. Forskjellen er hva kunnskapen blir brukt til." },
    { eks: "Så spør sensor: «Du sier at flest barn har det bedre. Hva ville en mor i Sudan ha sagt til deg?» Hva er et godt svar?", los: ["*Middels:* «Hun ville sikkert ha vært uenig.» Det er riktig, men samtalen stopper.", "*Godt:* «Hun ville kanskje ha sagt at et gjennomsnitt ikke hjelper henne. Det har hun rett i. Tallet mitt viser retningen for verden, ikke hvordan ett land har det. Hvis jeg skulle ha gjort det om igjen, ville jeg ha sett på Sudan for seg.»", "*Hvorfor er det godt?* Svaret tar innvendingen på alvor, forklarer hva tallet kan og ikke kan si, og viser hva neste steg er.", "*Og hvis du ikke vet?* «Det er jeg ikke sikker på, men jeg tror …, fordi …» Så tenker du høyt. Det er lov, og det viser mer enn et pugget svar."] },
    { regel: "Den som hører på, vil vite fire ting:\n- Hva **spør** du om?\n- Hva **vet** du, og hvor har du det fra?\n- Hva **taler mot** deg?\n- Hva **mener** du, etter å ha veid det?\n\nSkriv dem på kortet. Resten er eksempler.", navn: "Kortet" }
  ], oppg: [
    { grad: 1, sp: "Hvilket verb passer: *gjør greie for, forklar, sammenlign* eller *drøft*? a) Hvorfor falt Berlinmuren? b) Bør stemmerettsalderen senkes? c) Hva skjedde i Norge 12. mars 2020? d) Hva er likt og ulikt i Bangladesh og Niger?", svar: "a) Forklar. b) Drøft. c) Gjør greie for. d) Sammenlign." },
    { grad: 2, sp: "Gjør temaene om til problemstillinger som går an å svare på: a) Klima b) Makt c) Sosiale medier", svar: "For eksempel: a) Hvem bør betale mest for å kutte utslipp i Norge? b) Hvem fikk bestemme da skolen vår ble bygd om? c) Gjør kommentarfelt oss klokere eller sintere? En god problemstilling er åpen, tydelig og passe stor." },
    { grad: 3, sp: "Skriv om den første elevens innledning til fem setninger som har en problemstilling og en vurdering. Du må bruke minst to av faktaene som alt er der.", svar: "For eksempel: «Har verden lært noe av folkemordene i 1990-årene? I Rwanda og Srebrenica var FN til stede, men stanset det ikke. Etterpå fikk vi domstoler som har dømt noen av de ansvarlige. Det har likevel ikke hindret nye overgrep. Jeg mener at vi er blitt bedre til å dømme enn til å stanse, og at det er for lite.»" },
    { grad: 4, sp: "Lag et kort med for og mot til problemstillingen: «Bør skolen din bruke KI i alle fag?» Høyre spalte skal være minst like god som den venstre. Skriv til slutt hva som veier tyngst.", svar: "For: hjelp når læreren er opptatt, øving på eget nivå, alle får samme verktøy, det brukes i arbeidslivet. Mot: feil svar, mindre øving i å tenke og skrive selv, personvern, få selskaper med mye makt, strømbruk. Vurderingen kan være at det passer i noen fag og til noen oppgaver, og at det som skal *læres*, bør avgjøre." },
    { grad: 5, sp: "Hold en innledning på fire minutter om en ting i kapselen for en i klassen. Den andre skal stille tre spørsmål: ett om fakta, ett om en kilde og ett som sier deg imot. Skriv etterpå hvilket spørsmål som var vanskeligst, og hva du ville ha svart nå.", svar: "Det vanskeligste er ofte det som sier deg imot. Et godt svar i ettertid går inn på innvendingen i stedet for å gjenta seg selv. Bytt så roller. Den som har stilt slike spørsmål til andre, er bedre forberedt på å få dem." }
  ] },
  /* ---------- 6D ---------- */
  { navn: "Lokket på", km: "KM14698 KM14700", inn: [
    { f: K.ting(24), t: "Rute 24. Den er din.", side: true },
    `Nå skal du velge. Du har tjuetre ting på bordet, og det er plass til ti. Én av plassene er holdt av til noe boka ikke vet om.

    Det vil gjøre vondt. Tar du med nåla, må kanskje rosen ut. Tar du med bare det triste, får Mottakeren vite at dere var redde, men ikke at dere lo. Uansett hva du velger, lyver du litt. Kunsten er å lyve minst mulig, og å si hvor.`,
    `### Å velge er makt
    Det du gjør nå, gjør museer, arkiver, avisredaksjoner og lærebokforfattere hver dag. De har mer enn de har plass til. Det som blir med, blir til «det som skjedde». Resten blir borte, som regel uten at noen bestemte det.

    Derfor er listen over det du *valgte bort*, nesten like verdifull som tingene. Legg den ved. Da kan Mottakeren se hva du så, og ikke bare hva du viste fram.`,
    `### Bilen i Tulsa
    Det kan gå galt også med dem som prøver hardt. I juni 1957 gravde byen Tulsa i USA ned en helt ny bil i et betongrom under bakken. Den skulle vises fram femti år senere. I tilfelle bensin ikke fantes lenger, la de ved bensin. De ba også innbyggerne gjette hvor mange som ville bo i byen i 2007.

    I juni 2007 løftet de lokket, og folk kom fra andre land for å se. Det sto over en meter vann i rommet, og bilen var en rustklump. Vinneren av konkurransen hadde bommet med bare noen tusen. Han hadde vært død siden 1979.

    Men i en tett stålbeholder ved siden av lå det et flagg og brev fra 1957, like hele som da de ble lagt ned. Folk hadde kommet for å se bilen. Det var brevene som overlevde.`,
    { f: K.brett({ dus: Array.from({ length: 24 }, (_, i) => i + 1).filter(n => !VALGT.includes(n)), alt: "Alle de 24 rutene. Ti er valgt og står klart: 1B lappen, 1D flygebladene, 2A blomsten, 2D trommen, 3C klistremerket, 4A flasken med luft, 4C nåla, 5A lønnsslippen, 6A spørreskjemaet og 6D den tomme ruta. De andre er dempet." }), t: "Slik valgte én gruppe. Trommen ble med som tegning, for den ekte hører hjemme i Karasjok. Finn det de har glemt." },
    `### Slik gjør du det
    1. Hent fram det du valgte i hvert kapittel, og se på de tre tingene i dette. Stryk til du har ni.
    2. Se etter hull: Er det noe som gir håp? Noe som gir dårlig samvittighet? Noe fra andre steder enn Norge? Noen som mangler?
    3. Fyll rute 24 med noe fra ditt eget liv. Det skal ikke være viktig. Det skal være *vanlig*.
    4. Skriv en lapp til hver ting: hva den forteller, og hva den skjuler. To setninger.
    5. Skriv brevet som skal ligge øverst.`,
    { f: F.kilde("Hei.\n\nVi har valgt ti ting. Ni av dem står i læreboka vår. Den tiende er listen over hva vi hadde i matboksene onsdag, for det kommer du aldri til å finne noe annet sted.\n\nVi visste om klimaet. Vi visste om krigene. Noen av oss gjorde noe med det, og de fleste av oss gjorde lekser. Vi lo mer enn det ser ut som her.\n\nVi har sikkert tatt feil av hva som er viktig. Skriv gjerne tilbake.\n\nPS: Dusjen i garderoben er fortsatt kald.", { slag: "brev", tittel: "Til deg som åpner", hvem: "Klasse 10B", naar: "18. desember 2026", tenkt: true }), t: "Oppdiktet brev, laget for øving. Legg merke til hva det innrømmer." },
    { tenk: "Hva er det ærligste i brevet, og hva er det lureste?", svar: "Det ærligste er kanskje at de fleste gjorde lekser. Det lureste er matboksene: Det er det ingen andre har skrevet ned. Og det siste om dusjen gjør at man tror på resten." },
    `### Det du kan nå
    Du begynte med en telefon som ikke fantes. Siden har du vært innom murer, busser, domstoler, stemmesedler, kommentarfelt og en skuff med gamle mobiler. Du kan forklare hvorfor noe skjedde, uten å si at det *måtte* skje. Du kan se på et tall og spørre hvem som svarte. Du kan si imot deg selv.

    Det siste er det vanskeligste. Voksne øver på det hele livet.

    Velg nå.`
  ], oppg: [
    { grad: 1, sp: "**Test deg selv, hele boka.** Rett eller feil? a) Den røde telefonen mellom USA og Sovjetunionen var en telefon. b) Norge er medlem av EØS, men ikke av EU. c) Sperregrensen er 5 prosent. d) Kopper er utryddet. e) Et ja under press er samtykke. f) 15 prosentpoeng og 15 prosent er det samme.", svar: "a) Feil, den var en fjernskriver. b) Rett. c) Feil, den er 4 prosent. d) Rett. e) Feil. f) Feil." },
    { grad: 2, sp: "**Test deg selv.** Sett hendelsene i rekkefølge, og skriv årstallet du husker: folkemordet i Rwanda, terrorangrepet 22. juli, Berlinmuren åpnes, Norge stenger ned på grunn av pandemien, bussboikotten i Montgomery begynner, Russland angriper hele Ukraina.", svar: "Bussboikotten i Montgomery (1955), Berlinmuren (1989), Rwanda (1994), 22. juli (2011), nedstengningen (2020), Ukraina (2022)." },
    { grad: 3, sp: "**Test deg selv.** Forklar tre av ordparene, slik at en i åttende skjønner det: a) terror og folkemord b) utslippskutt og klimatilpasning c) mandat og stemme d) levestandard og livskvalitet e) sammenheng og årsak", svar: "a) Terror er vold for å skremme mange. Folkemord er å prøve å ødelegge en gruppe, helt eller delvis. b) Å slippe ut mindre, og å gjøre seg klar for endringene. c) En stemme er det du gir. Et mandat er en plass på Stortinget, og det trengs mange stemmer til ett. d) Hva du har, og hvordan du har det. e) To ting som følges ad, og at det ene gjør at det andre skjer." },
    { grad: 4, sp: "Finn to ting på brettet fra ulike kapitler som henger sammen. Forklar sammenhengen på fem linjer. Kan du finne en tredje?", svar: "For eksempel nåla (4C) og fjernskriveren (1A): Begge viser at USA og Sovjetunionen kunne samarbeide midt i den kalde krigen. Trommen (2D) og plata (6B): Begge handler om hvem som får fortelle. Klistremerket (3C) og paragrafen (5C): Begge viser hvordan regler blir til vaner." },
    { grad: 5, sp: "Forsvar de ti tingene dine for klassen på fire minutter. Så skal klassen velge én ting som må ut, og én av tingene du strøk, som må inn. Hvem hadde rett? Skriv hva du ville ha endret.", svar: "Det finnes ingen fasit. Et godt forsvar sier hva utvalget *til sammen* forteller, innrømmer hva som mangler, og svarer på innvendingene. Har du byttet mening underveis og kan si hvorfor, har du drøftet." }
  ] }
  ],
  // Brevet skal stå etter punktene, så de fleste punktene ligger sammen med det
  sam: ["Skriv ned svaret på det siste spørsmålet i dag. Du kommer til å glemme det."],
  samf: `<div style="width:100%;max-height:none"><ul>${["En undersøkelse skal være gyldig og pålitelig. Si hvem som svarte, og hvem som ikke gjorde det.", "Kildehull kan skyldes valg, urett eller løgn. Let etter dem som mangler, og bruk flere slags spor.", "Å drøfte er å gi det beste for og mot, veie dem og si hva du mener og er usikker på.", "Muntlig eksamen er en samtale. Ha en problemstilling, si hvor du har det fra, og ta innvendinger på alvor."].map(x => `<li>${T(x)}</li>`).join("")}</ul><div style="max-width:490px;margin:0 auto"><div style="background:#fdfaf0;border:2px solid #1d2b30;padding:.9em 1.2em .7em;color:#233a5e;font-style:italic;font-size:1.22em;line-height:1.42;text-align:left"><p style="margin:0 0 .45em">Jeg har åpnet boksen.</p><p style="margin:0 0 .45em">Brevet lå øverst. Jeg kjente igjen håndskriften med en gang. Den står på alle bursdagskortene jeg har fått.</p><p style="margin:0 0 .45em">Så det var du som pakket.</p><p style="margin:0 0 .45em">Du sa at det var komplisert. Nå har jeg lest alt sammen, og det hadde du rett i.</p><p style="margin:0 0 .45em">Jeg kommer på søndag. Jeg tar med minnepinnen. Den virker ikke.</p><p style="margin:0 0 .45em">Bare ett spørsmål til, og det er lite: Hva hadde du på brødskiva?</p><p style="margin:.3em 0 0;text-align:right;font-style:normal;font-weight:700;font-size:.72em;color:#7a705a">Mottakeren, 2076</p></div></div></div>`
}
]];
}
