/* Norsk 8, kapittel 7: nyhet og reportasje, appellformer, reklame på nett, kilder, fremmedord. Se norsk-8.js for rammen rundt.
   Tallene: 1 900 000 : (104 · 3 · 4) = 1522 kr. 104 · 78 = 8112. Markedsføringsloven § 3 og rådene om merking er sjekket hos Forbrukertilsynet. */
{
const { NATT, AMB, GUL8, ROD8, BLA8, GRO8, LIL8, ORA8, GRA8, PAP8, BLK8, nn, p8, r8, c8, t8, ark8, skilt8, boks8, rapport, ramme8, merk8, setn8, lapper8, avis8 } = BOKER["norsk-8"].v;

const NYHET = `Bussene på nattlinja N8 har i gjennomsnitt fire passasjerer om bord. Det viser en ny rapport fra fylkeskommunen.

– Vi kan ikke kjøre nesten tomme busser rundt i natta når folk i Øvre Dal mangler buss om dagen, sier Randi Hauge, som leder samferdselsutvalget.

Hun vil bruke pengene på to nye daglige avganger til Øvre Dal. I dag går det én buss dit i døgnet.

N8 kjører tre runder natt til lørdag og tre natt til søndag. Deler man kostnaden på passasjerene, blir det over 1500 kroner per tur, viser avisas egen utregning.

Tobias Lien i det samme utvalget er uenig.

– De som jobber kveld på sykehuset, må også komme seg hjem, sier han.

Fylkestinget avgjør saken 14. desember.`;
const REPORTASJE = `«Har du en ledig hånd?»

Klokka er 22.42 ved Sykehuset. Mannen på trappa har en koffert i den ene hånda og en rose i den andre, og billetten har han i munnen. En jente med hodetelefoner tar imot rosen. Hun holder den rett opp, som et lys.

Nattbussen N8 kjører seks runder gjennom Tverrsund i helga. Det koster 1,9 millioner kroner i året. 14. desember bestemmer fylkestinget om det er for mye.

På Torget går mannen av. Han tar kofferten.

«Rosen!» sier jenta.

«Behold den», sier han. «Den var til en som ikke kom.»

Seks stykker går på. Det lukter kebab, våt ull og altfor god parfyme. To gutter øver på en dans i midtgangen, og hver gang bussen svinger, faller de. Den tredje gangen klapper hele bussen.

Bakerst sitter Signe Dahl (24). Hun er på vei til jobb på en bensinstasjon og begynner når andre legger seg. «Folk er ærligere om natta», sier hun. «De orker ikke noe annet.»

Mikkel Aune (16) skal til Steinåsen. Hva hadde han gjort uten bussen? «Gått», sier han. Så tenker han seg om. «Eller ringt mamma. Hun må opp klokka fem.»

På Idrettshallen går det fem av og fire på. De fire har bagger, og de har tapt.

Etter hvert blir det stille. Folk sover, eller de ser ut som om de gjør det. Sjåføren har skrudd ned lyset uten at noen har bedt om det.

På Skolen går jenta med hodetelefonene av. Det blåser. Hun går bortover fortauet med rosen foran seg i begge hender, som om den var full til randen.`;

/* Omvendt pyramide og reportasjens linje */
const pyr8 = () => F.svg(640, 262, `<path d="M20 44H300L160 236Z" fill="color-mix(in srgb,${ROD8} 16%,var(--kort))" stroke="${ROD8}" stroke-width="3"/><path d="M59 98H261M100 154H220" fill="none" stroke="${ROD8}" stroke-width="2"/>` + t8(160, 28, "Nyheten", { s: 20, v: 700 }) + t8(160, 78, "det viktigste", { s: 18 }) + t8(160, 132, "forklaring", { s: 18 }) + t8(160, 178, "detaljer", { s: 17 }) + t8(490, 28, "Reportasjen", { s: 20, v: 700 }) + p8("M356 190C384 190 384 92 412 92S444 176 476 176S516 116 544 116S586 150 620 82", "none", BLA8, 5) + [[366, 190, "scene", 1], [412, 92, "fakta", -1], [476, 176, "scene", 1], [544, 116, "sitater", -1], [612, 96, "sluttscene", -1]].map(([x, y, n, o]) => c8(x, y, 8, BLA8) + t8(n === "sluttscene" ? 636 : n === "sitater" ? 536 : x, y + (o > 0 ? 32 : n === "sluttscene" ? -32 : -18), n, { s: 17, a: n === "sluttscene" ? "end" : "middle" })).join(""), { alt: "Til venstre en trekant med spissen ned: Det viktigste står øverst, så forklaring, så detaljer. Til høyre en bølgende linje: scene, fakta, scene, sitater og sluttscene.", maks: 600 });
const trekant8 = () => F.svg(640, 300, p8("M320 44L560 236H80Z", `color-mix(in srgb,${AMB} 14%,var(--kort))`, "var(--ink)", 3) + [[320, 44, "ETOS", "den som snakker", "«Stol på meg.»", 0], [80, 236, "LOGOS", "saken", "«Se på tallene.»", -1], [560, 236, "PATOS", "den som lytter", "«Tenk deg at …»", 1]].map(([x, y, n, h, s, k]) => c8(x, y, 11, ROD8) + (k === 0 ? t8(346, 32, n, { s: 21, v: 700, a: "start" }) + t8(346, 56, h + " " + s, { s: 18, a: "start", v: 500 }) : t8(k < 0 ? 20 : 620, 268, n, { s: 21, v: 700, a: k < 0 ? "start" : "end" }) + t8(k < 0 ? 112 : 526, 268, h, { s: 18, a: k < 0 ? "start" : "end", v: 500 }) + t8(k < 0 ? 20 : 620, 294, s, { s: 18, a: k < 0 ? "start" : "end", v: 500 }))).join("") + t8(320, 172, "talen", { s: 22, v: 700 }), { alt: "En trekant med talen i midten. Hjørnene er etos, den som snakker; logos, saken; og patos, den som lytter.", maks: 540 });

const kapittel7 = { navn: "Saken", f: skilt8(7), laer: ["å skille mellom nyhet, reportasje og kommentar", "å kjenne igjen etos, logos og patos", "å oppdage reklame som ikke ser ut som reklame", "å velge kilder og følge en opplysning tilbake", "å skrive fremmedord riktig og bytte dem ut når de ikke trengs"],
  inn: [`Onsdag 10. november kom Halvard inn i klasserommet med en bunke aviser under armen. Han delte dem ut uten å si noe. Det pleier å være et dårlig tegn.`,
    { f: avis8("Onsdag 10. november 2027", "Kjører rundt med fire passasjerer", "Nattbussen koster 1,9 millioner kroner i året. Nå kan den bli lagt ned.", NYHET), t: "Skrevet av journalist Ingrid Moe." },
    `Emine ville skrive et svar med en gang. Hun hadde alt begynt. Halvard la hånda over tastaturet. «Finn feilen først», sa han. «Så kan du bli sint etterpå.»

De lette i en hel time. Jakob regnet. Han fant ingen feil.`],
  del: [
    { navn: "Nyhet eller reportasje", ferd: ["l8-journalistikk"], km: "KM14188 KM14193", inn: [
      `En **nyhetsartikkel** skal fortelle hva som har skjedd, så raskt og klart som mulig. Derfor er den bygd som en **omvendt pyramide**: Det viktigste står øverst, og detaljene kommer til slutt. Den som slutter å lese etter tre linjer, skal likevel ha fått med seg saken.

- **Tittelen** fanger oppmerksomheten.
- **Ingressen** er de første, uthevede linjene. Den gir hele saken i kortform.
- **Brødteksten** er resten.

En god nyhetsartikkel svarer på *hvem, hva, hvor, når, hvorfor* og *hvordan*. Se på saken fra Tverrsund Blad. Alle svarene er der.

Journalisten har også latt to **parter** slippe til: Hauge, som vil legge ned linja, og Lien, som vil beholde den. Journalister i Norge følger et sett regler som heter **Vær Varsom-plakaten**. En av reglene sier at den som blir utsatt for sterke beskyldninger, skal få svare samtidig, så langt det er mulig.`,
      { f: pyr8(), t: "Nyheten kan kuttes nedenfra. Kutter du slutten på en reportasje, blir den ødelagt." },
      `### Reportasjen var der

Fredag 12. november kjørte Emine og Dawit første runde med blokk og blyant. De skulle ikke mene noe. De skulle se.`,
      { les: "Alle skal av et sted", av: "Reportasje av Emine Yılmaz, tegning av Dawit Tesfay. Ramme 7", tekst: REPORTASJE },
      `I en **reportasje** har journalisten vært på stedet. Leseren skal se, høre og lukte det hun så. Reportasjen har scener, sitater og bilder, men den er fortsatt journalistikk: Alt har hendt, og folk heter det de heter.`,
      { tab: [["", "Nyhetsartikkel", "Reportasje"], ["begynner med", "det viktigste", "en scene"], ["språket", "nøkternt og kort", "detaljer, sanser, sitater"], ["journalisten", "synes ikke", "har vært der"], ["fakta", "i hver setning", "lagt inn mellom scenene"], ["slutten", "det minst viktige", "et bilde som blir hengende"]] },
      `### Og så har vi meningene

Ikke alt i avisa er nyheter. I en **leder** står det hva avisa selv mener. En **kommentar** er meningen til én journalist, og et **leserinnlegg** er meningen til en som ikke jobber der. Slike tekster skal være tydelig merket. Er du i tvil, ser du etter ordet *kommentar* eller *meninger* øverst på siden.`,
      { eks: "Hva er faktaavsnittet i «Alle skal av et sted», og hvorfor står det der det står?", los: ["Finn stedet med tall og bakgrunn: «Nattbussen N8 kjører seks runder … Det koster 1,9 millioner kroner i året.»", "Det kommer etter den første scenen, ikke før. Leseren er alt nysgjerrig på mannen med rosen.", "Så går teksten rett tilbake til scenen. Fakta varer i tre setninger.", "Oppskriften er altså **scene, fakta, scene**. Den fungerer i nesten alle reportasjer."] },
      { feil: "Nattbussen er veldig koselig, og alle på den er snille.", rett: "To gutter øver på en dans i midtgangen, og hver gang bussen svinger, faller de. Den tredje gangen klapper hele bussen.\n\nEn reportasje sier ikke at noe er koselig. Den viser noe som skjer, og lar leseren finne ordet." },
      { regel: "- **Nyhet**: Hva har hendt? Det viktigste først.\n- **Reportasje**: Hvordan var det? Scene, fakta, scene.\n- **Kommentar, leder, innlegg**: Hva mener noen? Skal være merket.", navn: "Tre spørsmål" },
      { tenk: "Avisa har intervjuet to politikere. Hvem mangler? Hvorfor tror du journalisten ikke har dem med, og hvordan ville saken ha endret seg?", svar: "Passasjerene, sjåføren og folk i Øvre Dal. Journalisten hadde kanskje dårlig tid, eller hun tenkte at saken handler om en politisk beslutning. Med en passasjer og en som venter på bussen i Øvre Dal ville leseren sett at det står mennesker på begge sider, og ikke bare tall." }
    ], oppg: [
      { grad: 1, sp: "Finn svarene i nyhetsartikkelen:\na) Hvem vil legge ned linja?\nb) Hva koster den?\nc) Når blir det avgjort?\nd) Hvor skal pengene brukes?", svar: "a) Randi Hauge, lederen for samferdselsutvalget. b) 1,9 millioner kroner i året. c) 14. desember. d) På to nye daglige avganger til Øvre Dal." },
      { grad: 2, sp: "Nyhet, reportasje eller kommentar?\na) «Det er på tide at noen sier det høyt: Skolegården vår er stygg.»\nb) «En lastebil veltet på E39 natt til torsdag.»\nc) «Det drypper fra taket når Hamid låser opp klokka fem.»", svar: "a) Kommentar. b) Nyhet. c) Reportasje." },
      { grad: 3, sp: "Skriv om begynnelsen av «Alle skal av et sted» til en nyhetssak på fire setninger, med tittel. Hva forsvinner?", svar: "For eksempel: «Fikk rose på nattbussen. En mann ga fredag kveld bort en rose til en medpassasjer på nattbuss N8. Rosen var ment for en person som ikke møtte opp. Mannen gikk av på Torget. Jenta tok med seg rosen da hun gikk av ved Skolen.» Handlingen er der, men lyset, billetten i munnen og stillheten er borte, og da skjønner vi ikke hvorfor det er verd å fortelle." },
      { grad: 4, sp: "Skriv en reportasje på 250–350 ord fra et sted der det skjer noe hver uke: kiosken på en kamp, vaskeriet, øvingsrommet. Vær der i minst tjue minutter. Bruk oppskriften scene, fakta, scene, og ha med minst to sitater.", svar: "Kontroller: Begynner den med noe som skjer? Finnes det en lukt eller en lyd? Er sitatene det folk sa, og ikke det du skulle ønske de sa? Har du spurt om lov til å bruke navnet? Slutter den i et bilde og ikke i en oppsummering?" },
      { grad: 5, sp: "«Alle skal av et sted» tar ikke stilling til om bussen skal bestå. Er teksten likevel et argument? Drøft valgene Emine har gjort: Hvem er med, hvem er ikke med, og hva slutter hun med?", svar: "Man kan si at den er et argument, fordi den viser mennesker vi blir glad i, og fordi ingen i den er fulle eller plager andre. Man kan også si at alt i den har hendt, og at leseren må trekke slutningen selv. Et godt svar peker på bestemte valg, for eksempel Mikkel som tenker på moren sin, og sier at utvalg også er en måte å mene på." }
    ], antall: [1, 0, 0, 0, 0] },
    { navn: "Tre måter å overbevise på", ferd: ["l8-appell"], km: "KM14192 KM14186", inn: [
      `Torsdag kveld var det folkemøte i Idrettshallen. Randi Hauge og Tobias Lien fikk ett minutt hver. Begge to var gode, og det gjorde det vanskeligere å velge side.`,
      { les: "Randi Hauge", av: "Folkemøtet, torsdag 11. november", tekst: `Jeg kjørte skolebuss til Øvre Dal i elleve år. Jeg vet hvem som bor der, og jeg vet hvem som har flyttet.

I dag går det én buss i døgnet. Den går klokka ti på sju om morgenen. Skal Reidun på 83 til legen klokka ett, må hun sitte seks timer på et venterom. Tenk deg at det var bestemora di.

For 1,9 millioner kroner kan vi gi dem to avganger til hver eneste dag, hele året. Det blir over sju hundre avganger i stedet for tre hundre nattrunder.

Jeg skulle gjerne hatt begge deler. Det har vi ikke råd til. Derfor velger jeg dem som venter i seks timer.` },
      { les: "Tobias Lien", av: "Folkemøtet, torsdag 11. november", tekst: `Først vil jeg si at Randi har rett om Øvre Dal. Det er for dårlig, og det har vært for dårlig lenge.

Jeg er sykepleier. Når kveldsvakta er ferdig, står vi seks stykker på trappa ved Sykehuset. Noen har bil. De andre har N8.

Flere tar den bussen nå enn for fem år siden. Kutter vi den, sparer vi 1,9 millioner. Men de menneskene blir ikke borte. De tar drosje, de går, eller de slutter å ta de vaktene.

Spør dere selv: Hvem vil dere skal være våkne når dere havner på akutten klokka to om natta? Og hvordan vil dere at de skal komme seg hjem?` },
      `For mer enn to tusen år siden beskrev den greske filosofen **Aristoteles** tre måter å overbevise på. Vi kaller dem **appellformer**, og vi bruker fortsatt de greske navnene.

- **Etos** handler om *den som snakker*. Vi tror på folk som virker kunnskapsrike, ærlige og rettferdige. *«Jeg kjørte skolebuss i elleve år.» «Jeg er sykepleier.»*
- **Logos** handler om *saken*. Tall, fakta og logiske grunner. *«Det blir over sju hundre avganger i stedet for tre hundre.»*
- **Patos** handler om *den som lytter*. Vi skal føle noe. *«Tenk deg at det var bestemora di.»*`,
      { f: trekant8(), t: "En god tale bruker alle tre hjørnene." },
      `### Etos kan også vinnes

Begge to sier noe pent om den andre siden. Hauge sier at hun *gjerne skulle hatt begge deler*. Lien begynner med at *Randi har rett*. Det kan se ut som et svakt trekk, men det er det motsatte. Den som innrømmer noe, virker ærlig, og da stoler vi mer på resten. Sagt på en annen måte: De styrker etos.

### Patos er ikke juks

Mange tror at det er finere å bruke logos enn patos. Men følelser er ofte grunnen til at en sak betyr noe. Reidun på 83 finnes, og hun venter i seks timer. Det blir et problem først når en tekst *bare* spiller på følelser. Da kan du spørre: Hvor er begrunnelsen? Omvendt kan en tekst med bare tall få deg til å glemme at tallene er mennesker.`,
      { eks: "Finn appellformene i setningen «Hvem vil dere skal være våkne når dere havner på akutten klokka to om natta?»", los: ["**Hvem retter setningen seg mot?** Mot dem som lytter: *dere*.", "**Hva skal de kjenne?** Litt frykt og litt takknemlighet. Det er **patos**.", "**Er det også logos?** Litt. Bak spørsmålet ligger et resonnement: Uten sykepleiere om natta blir tilbudet dårligere.", "**Hvilket virkemiddel er det?** Et retorisk spørsmål. Appellformen sier *hva* det spiller på, virkemidlet sier *hvordan*."] },
      { feil: "Logos er når teksten er sann, og patos er når den er overdreven.", rett: "Logos er når teksten taler til fornuften. Patos er når den taler til følelsene.\n\nBegge deler kan være sanne, og begge kan være villedende. Også et riktig tall kan brukes til å lure noen." },
      { regel: "Spør om hver setning som skal overbevise:\n- Skal jeg stole på **personen**? Etos.\n- Skal jeg følge en **grunn**? Logos.\n- Skal jeg **kjenne** noe? Patos.", navn: "Husk" },
      { snakk: "Hvem av de to overbeviste dere mest? Finn setningen som gjorde det, og si hvilken appellform den bruker. Fant dere den samme setningen? Bytt så side, og finn den sterkeste setningen til den dere var *uenige* med." },
      { tenk: "Hauge sier «over sju hundre avganger i stedet for tre hundre nattrunder». Begge tallene er riktige. Er sammenligningen rettferdig?", svar: "Den er riktig regnet: 2 · 365 = 730 avganger mot 104 · 3 = 312 runder. Men en runde på 32 kilometer gjennom byen og en avgang til Øvre Dal er ikke samme slags tur, og tallet sier ikke noe om hvor mange som er med. Det kunne Lien ha spurt om. Man skal kontrollere hva som sammenlignes, og ikke bare om tallene stemmer." }
    ], oppg: [
      { grad: 1, sp: "Etos, logos eller patos?\na) «Jeg har drevet kiosken i tjue år.»\nb) «Ni av ti spurte svarte ja.»\nc) «Se på det tomme bordet hans.»", svar: "a) Etos. b) Logos. c) Patos." },
      { grad: 2, sp: "Finn ett eksempel på hver appellform i talen til Tobias Lien.", svar: "Etos: «Jeg er sykepleier.» / «Randi har rett om Øvre Dal.» Logos: «Flere tar den bussen nå enn for fem år siden.» / «De tar drosje, de går, eller de slutter å ta de vaktene.» Patos: «Hvem vil dere skal være våkne når dere havner på akutten?»" },
      { grad: 3, sp: "Skriv tre setninger som skal få klassen med på å rydde gymgarderoben: én med etos, én med logos og én med patos.", svar: "For eksempel: Etos: «Jeg har også latt håndkleet mitt ligge igjen, så dette gjelder meg.» Logos: «Vaktmesteren bruker førti minutter på det hver dag.» Patos: «Tenk deg å komme på jobb klokka seks og bli møtt av den lukta.»" },
      { grad: 4, sp: "Skriv en tale på ett minutt (ca. 130 ord) for eller imot å legge ned N8. Bruk alle tre appellformene, og innrøm minst én ting den andre siden har rett i. Merk appellformene i margen.", svar: "Les talen høyt med klokke. Vurder: Kommer etos tidlig? Er tallene riktige? Er patos knyttet til saken, eller er det bare tåredryppende? Innrømmelsen skal være ekte: Den skal gjelde noe som faktisk er et godt argument." },
      { grad: 5, sp: "Se en reklamefilm eller en kort tale på nett. Hvilken appellform dominerer? Lag en ny versjon på papir av de tre viktigste setningene, der du bytter til en annen appellform. Hvilken virker best på hvilken mottaker?", svar: "Reklame bruker ofte patos (tilhørighet, glede) og etos (en kjent person). Byttes det til logos, blir den gjerne kjedeligere, men lettere å kontrollere. Begrunnelsen må handle om hvem som skal overbevises: En som alt er interessert, tåler mer logos." }
    ], antall: 1 },
    { navn: "Hvem har betalt for dette?", ferd: ["l8-reklame-nett"], km: "KM14199 KM14192", inn: [
      `Samme uke fikk alle fire opp det samme innlegget på telefonen:`,
      { f: F.kilde(`Sto på Torget i går natt i ØSREGN og ventet på en buss som aldri kom 😩 Heldigvis hadde jeg Hopp! De henter deg der du er, på seks minutter. Har ikke tatt nattbuss siden, og kommer aldri til å gjøre det igjen.

Bruk koden LINNEA20. Bare i helga! 💛

*…vis mer*`, { slag: "post", hvem: "linnea.ute", tenkt: true }), t: "Trykker du på «vis mer», står det «i samarbeid med Hopp» nederst, etter tolv emneknagger." },
      `Emine ble rasende. Bussen hadde ikke vært innstilt en eneste gang hele høsten. Jakob spurte om noe annet: «Hvem er det som sier dette?»

Det så ut som et råd fra en venn. Men Linnea har 64 000 følgere, og Hopp er en app som selger bilturer. Når noen trykker inn koden, tjener hun penger. Innlegget er **reklame**.

### Loven

I Norge skal reklame se ut som reklame. **Markedsføringsloven** sier at det tydelig skal gå fram at noe er markedsføring. Er det gjemt, kalles det **skjult reklame**, og det er forbudt. **Forbrukertilsynet** passer på loven. De råder folk til å skrive *reklame* eller *annonse* tydelig og helt først. Ord som *sponset*, *samarbeid*, *ad* eller *gifted* er for uklare, sier de, og det er ikke nok at det står etter «vis mer».`,
      { tab: [["Dette ser du", "Kalles", "Hvem snakker?"], ["En sak skrevet av en journalist", "redaksjonelt innhold", "avisa"], ["En boks merket «Annonse»", "annonse", "bedriften"], ["En tekst som ligner en artikkel, merket «Annonsør\u00adinnhold»", "innholds\u00admarkeds\u00adføring", "bedriften"], ["Et «råd» med betaling i bakgrunnen, uten tydelig merking", "skjult reklame", "det skal du ikke merke"]] },
      `### Hvorfor det virker

Reklame bruker de samme grepene som andre tekster som skal overbevise. Her er noen du vil kjenne igjen:

- **Vennskap** (etos): En du følger hver dag, kjennes som en venn. Men en venn får ikke betalt når du følger rådet.
- **Hastverk**: *Bare i helga! Kun 2 igjen!* Du skal bestemme deg før du har tenkt ferdig.
- **Flokken**: *Alle andre har den.*
- **Smiger**: *Du fortjener det.*

At noe er reklame, betyr ikke at det er løgn. En annonse kan være helt sann. Poenget er at du skal **vite** hvem som snakker, så du kan vurdere det de sier.

### Hvorfor akkurat du?

Alle fire fikk innlegget, men faren til Dawit gjorde det ikke. Tjenestene du bruker, samler opplysninger om hva du søker på, hvor du er, hva du ser lenge på, og hvem du kjenner. En **algoritme** gjetter hva du kommer til å trykke på. Den trenger ikke å lytte til deg. Det du gjør, er nok.`,
      { f: F.flyt(["Du ser på noe i fire sekunder", "Tjenesten gjetter hva du liker", "Du får mer av det samme", "Du ser på det i åtte sekunder"], { ring: true }), t: "Ringen går av seg selv. Den som vet at den finnes, kan gå ut av den." },
      { eks: "Undersøk innlegget til linnea.ute med tre spørsmål.", los: ["**Hvem står bak?** Linnea har skrevet det, men Hopp har betalt.", "**Hva vil de at jeg skal gjøre?** Laste ned appen og bruke koden, helst i helga.", "**Hvem tjener på det?** Hopp og Linnea. Hopp tjener også på at folk tror at nattbussen ikke er til å stole på.", "**Er det merket riktig?** Nei. *I samarbeid med* er uklart, og det står gjemt. Opplysningen om bussen kan heller ikke stemme."] },
      { feil: "Jeg blir ikke påvirket av reklame, for jeg vet jo at det er reklame.", rett: "Jeg blir nok påvirket litt, også når jeg vet det. Derfor venter jeg en dag før jeg kjøper.\n\nMange tror at reklame bare virker på andre. Hadde den ikke virket, hadde ingen betalt for den." },
      { regel: "1. **Hvem** står bak?\n2. Hva vil de at jeg skal **gjøre**?\n3. Hvem **tjener** på det?", navn: "Tre spørsmål" },
      { tenk: "«Vi har testet tolv apper, og Hopp er best!» står det på en nettside. Hva må du vite før du stoler på det?", svar: "Hvem som eier nettsiden, og om den tjener penger når noen laster ned appen. Hvordan testen ble gjort, og hvilke andre apper som var med. Og om noen som *ikke* tjener på det, har kommet fram til det samme." }
    ], oppg: [
      { grad: 1, sp: "Reklame eller ikke?\na) En kamerat sier at han likte filmen.\nb) En idrettsutøver viser fram skoene hun er betalt for å bruke.\nc) Kommunen skriver når biblioteket er åpent.", svar: "a) Ikke reklame. b) Reklame. c) Ikke reklame. Det er informasjon." },
      { grad: 2, sp: "Finn hastverk, flokk og smiger i teksten:\n«Du som er litt mer bevisst enn andre, vet det alt: Hele byen har byttet. Tilbudet varer til midnatt.»", svar: "Smiger: «Du som er litt mer bevisst enn andre». Flokk: «Hele byen har byttet». Hastverk: «Tilbudet varer til midnatt»." },
      { grad: 3, sp: "Skriv om innlegget til linnea.ute slik at det følger rådene fra Forbrukertilsynet og er sant. Virker det fortsatt?", svar: "For eksempel: «REKLAME for Hopp. Hopp henter deg der du er. Jeg har brukt appen tre ganger og ventet mellom seks og fjorten minutter. Koden LINNEA20 gir rabatt, og jeg får betalt når du bruker den.» Det kan fortsatt virke, og etos blir faktisk bedre, for hun er ærlig." },
      { grad: 4, sp: "Gå gjennom de tjue første innleggene du får opp en ettermiddag. Tell hvor mange som er reklame, hvor mange av dem som er tydelig merket, og hvilke ord som er brukt. Presenter resultatet i en tabell, og skriv tre setninger om hva du fant.", svar: "Tabellen kan ha kolonnene *innlegg, reklame?, merking, hvor sto den?* Skriv også hva du var usikker på. Husk at tallene gjelder deg og den ettermiddagen. Andre får andre innlegg." },
      { grad: 5, sp: "Bør det være forbudt å rette reklame mot barn og unge på nett? Skriv et kort innlegg for ett av synene, og svar på det beste argumentet mot deg.", svar: "For et forbud: Unge ser ikke alltid at noe er reklame, og reklamen er bygd på opplysninger de ikke vet at de har gitt fra seg. Mot: Det er vanskelig å avgjøre hva som er rettet mot unge, og tjenestene er gratis fordi de selger reklame. Et godt innlegg skiller mellom reklame som er tydelig, og reklame som er skjult. Det siste er alt forbudt." }
    ], antall: [1, 1, 0, 0, 0] },
    { navn: "Følg tallet hjem", ferd: ["l8-kilder"], km: "KM14190 KM14199", inn: [
      `Jakob ga seg ikke. *Fire passasjerer.* Han hadde vært på den bussen elleve ganger, og han kunne ikke huske én eneste gang at det hadde vært fire. Enten tok avisa feil, eller så tok han feil. Han bestemte seg for å følge tallet tilbake til der det kom fra.

En **kilde** er stedet en opplysning kommer fra: en person, en bok, et bilde, en nettside, et regneark. Det finnes ikke én beste kilde. Det finnes kilder som passer godt eller dårlig til **spørsmålet ditt**:`,
      { tab: [["Spørsmålet", "En god kilde", "En dårlig kilde"], ["Hvor mange?", "statistikk, telling", "«alle vet at …»"], ["Hvordan kjentes det?", "brev, dagbok, intervju", "statistikk"], ["Hva er vedtatt?", "møtereferat, lov", "et innlegg fra en motstander"], ["Når går bussen?", "ruteselskapet, i dag", "en gammel plakat"], ["Hva betyr det?", "forsker, fagbok", "den som roper høyest"]] },
      `### Første hånd og andre hånd

En **førstehåndskilde** var der selv eller laget tallet selv. En **andrehåndskilde** gjengir andre. Borghilds brev fra 1963 er førstehånd. Det du nå leser *om* brevet, er andrehånd. Begge er nyttige: Den første er nær, og den andre har ofte bedre oversikt.

Men hver gang en opplysning går videre, kan noe bli borte. Det er derfor Jakob ville tilbake til begynnelsen:`,
      { f: F.flyt(["**Dørtelleren** på bussen: 78 påstigninger i snitt per natt", "**Rapporten** fra fylket: «Gjennomsnittlig belegg er 4,0»", "**Avisa**: «I gjennomsnitt fire passasjerer om bord»", "**Tittelen**: «Kjører rundt med fire passasjerer»", "**En nabo**: «Det er jo bare fire stykker som tar den bussen!»"]), t: "Fem ledd. Hvor ble noe borte?" },
      `Ingen av de fem har løyet. Likevel sier det første og det siste leddet noe helt forskjellig. Da Jakob kom til side 14 i rapporten, og videre til tabellen i vedlegget, sto det 78. Han leste det tre ganger.

På bussen fredag fortalte han det til Emine, litt høyt. Fra sete 3 kom det en stemme.

«Syttisju», sa Borghild uten å se opp.

«Det står syttiåtte her», sa Jakob.

«Ja vel», sa Borghild. «Jeg har syttisju.»

Hvordan 78 kan bli til 4, får du regne ut i neste kapittel.

### Fire spørsmål til en kilde

- **Hvem** står bak? Kan de noe om dette?
- **Når** ble det laget? Gjelder det fortsatt?
- **Hvorfor** ble det laget? Vil de noe med det?
- Sier **andre** det samme, uten å ha det fra samme sted?

Å spørre slik kalles **kildekritikk**. Det betyr ikke at du skal være negativ til alt, bare at du ikke tar imot noe uten å se på det.`,
      { eks: "Du skal finne ut om det er blitt flere passasjerer på N8. Hvilken kilde vil du bruke: en politiker, en sjåfør eller dørtellingen fra fylket?", los: ["**Spørsmålet** handler om antall over tid. Da trenger du tall fra flere år.", "**Dørtellingen** har det. Den er laget på samme måte hvert år, så tallene kan sammenlignes.", "**Sjåføren** kan si hvem som reiser, og hvorfor. Det er nyttig, men han husker ikke antallet i 2019.", "**Politikeren** er part i saken. Hun kan brukes til å vise hva hun mener, men du skriver at hun er part, og henter tallene et annet sted."] },
      { feil: "Hauge er imot nattbussen, så det hun sier, kan vi ikke bruke.", rett: "Hauge er imot nattbussen. Vi kan sitere henne og si at hun er part i saken. Tallene kontrollerer vi hos fylket.\n\nEn part kan ha helt rett. Du må bare si at det er en part." },
      { regel: "Følg opplysningen **tilbake** til den som sa den først. Skriv ned hvor du fant den: hvem, hva, hvor og når. Da kan andre kontrollere deg, slik du har kontrollert dem.", navn: "Husk" },
      `Noen ganger er gode kilder uenige. Hva du gjør da, lærer du på 9. trinn. Og når du bruker en **språkmodell** eller en annen samtalerobot, har du et eget problem: Den kan svare overbevisende uten å ha noen kilde i det hele tatt. Be om kilden, og gå og se om den finnes.`,
      { tenk: "Se på de fem leddene i figuren igjen. I hvilket av dem blir det *lettest* å misforstå? Hvem har ansvaret for det: den som skrev, eller den som leste?", svar: "Mange vil peke på tittelen, for «kjører rundt med fire passasjerer» høres ut som om det er fire stykker i alt. Andre vil peke på rapporten, for *gjennomsnittlig belegg* er et fagord som få kjenner. Ansvaret kan deles: Den som skriver for alle, må forklare. Den som leser, må spørre hva tallet betyr, før hen sender det videre." }
    ], oppg: [
      { grad: 1, sp: "Første hånd eller andre hånd?\na) Dagboka til en soldat.\nb) En artikkel om dagboka til soldaten.\nc) Vaktrapporten til Oddgeir.\nd) En lærebok om middelalderen.", svar: "a) Førstehånd. b) Andrehånd. c) Førstehånd. d) Andrehånd." },
      { grad: 2, sp: "Hvilken kilde ville du brukt?\na) Hvor mange bor i kommunen din?\nb) Hvordan var det å gå på skolen i 1970?\nc) Hva sto det egentlig i talen?", svar: "a) Offisiell statistikk, for eksempel fra Statistisk sentralbyrå. b) Noen som gikk på skolen da, eller brev og bilder derfra. c) Hele talen, på trykk eller som opptak." },
      { grad: 3, sp: "Still de fire spørsmålene til denne kilden: En nettside som heter «Sannheten om buss», uten navn og dato, skriver at nattbusser fører til mer bråk.", svar: "Hvem: Det står ikke, og det er et dårlig tegn. Når: Ukjent, så vi vet ikke om det gjelder nå. Hvorfor: Navnet tyder på at de vil overbevise om noe. Andre: Må undersøkes, for eksempel hos politiet eller i forskning. Kilden kan ikke brukes alene." },
      { grad: 4, sp: "Finn en påstand med et tall på nett. Følg den tilbake så langt du kommer, og tegn leddene slik som i figuren. Hva ble borte eller forandret underveis?", svar: "Et godt svar viser hvert ledd med navn og lenke eller dato, og siterer ordene som ble brukt. Ofte forsvinner forbehold som *kan, omtrent, i snitt* og *av dem som ble spurt*. Kommer du ikke helt tilbake, sier du hvor sporet stopper. Det er også et funn." },
      { grad: 5, sp: "Borghild har 77, og rapporten har 78. Lag tre mulige forklaringer på forskjellen, og si hvordan du ville undersøkt hver av dem.", svar: "For eksempel: Hun har oversett én, og det kan man undersøke ved å telle sammen med henne en natt. Dørtelleren teller noen to ganger, for eksempel en som går av og på igjen. Eller de teller ikke det samme: Kanskje er det en person maskinen tar med, og som hun ikke tar med. Da kan man spørre henne hva hun regner som en passasjer." }
    ], antall: 1 },
    { navn: "Ord på besøk", ferd: ["s8-fremmedord"], km: "KM14191 KM14186", inn: [
      `Dette er setningen på side 14 i rapporten, den som startet det hele:

> Med utgangspunkt i estimert kapasitetsutnyttelse på aktuell strekning konkluderes det med et gjennomsnittlig belegg på 4,0.

Emine leste den høyt med alvorlig stemme og fikk hele bussen til å le. Hver for seg er ordene presise. Til sammen er de en vegg.

### Hvor kommer ordene fra?

**Fremmedord** er ord vi har lånt, og som fortsatt ser litt utenlandske ut. De har kommet i bølger: fra gresk og latin gjennom skole og vitenskap, fra fransk på 1700- og 1800-tallet, og fra engelsk i dag.`,
      { tab: [["Fra", "Ord", "Se etter"], ["fransk", "sjåfør, passasjer, garasje, restaurant, reportasje", "-sj-, -asje, -ør, stum t"], ["latin", "informasjon, argument, konsekvens, relevant", "-sjon, kon-, -ent, -ant"], ["gresk", "grammatikk, psykologi, demokrati, katastrofe", "ps-, -logi, -krati"], ["engelsk", "app, trend, podkast, å strømme", "ofte fornorsket"]] },
      `Mange ord fikk norsk skrivemåte etter at de flyttet inn. *Chauffeur* ble *sjåfør*, og *bureau* ble *byrå*. Andre har beholdt sin egen: *restaurant, design* og *pizza*. Det finnes ingen regel som dekker alle, men det finnes mønstre:

- Engelsk **-tion** og **-sion** blir **-sjon**: *situasjon, diskusjon, kommisjon*.
- Fransk **-age** blir **-asje**: *garasje, reportasje, bagasje*.
- **Ph** blir **f**, og **ch** blir ofte **k** eller **sj**: *filosofi, kaos, sjef*.

### Dobbel konsonant

De fleste feilene i fremmedord handler om hvor det skal være to like bokstaver. Disse er det verd å pugge:`,
      { f: `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:9px;max-width:600px;margin:0 auto;font-size:1.06em">${["pa**ss**asjer", "intere**ss**ant", "kompromi**ss**", "gra**mm**atikk", "ko**mm**entar", "a**dr**e**ss**e", "te**rr**a**ss**e", "aggre**ss**iv", "su**ks**e**ss**", "para**ll**ell", "ta**ll**erken", "pro**f**e**s**jonell"].map(o => `<div style="border:1.5px solid color-mix(in srgb,var(--ink) 30%,var(--kort));border-radius:4px;padding:5px 10px">${T(o.replace("a**dr**e**ss**e", "adre**ss**e").replace("aggre**ss**iv", "a**gg**re**ss**iv").replace("su**ks**e**ss**", "sukse**ss**").replace("para**ll**ell", "para**ll**e**ll**").replace("pro**f**e**s**jonell", "profesjone**ll**"))}</div>`).join("")}</div>`, t: "Tolv ord. Dekk til, skriv ned, og sammenlign." },
      `### Ord som høres like ut

Stavekontrollen finner ikke disse, for alle er riktige ord. Du må tenke på meningen:

- **vær** (av *å være*, og ute), **hver** (alle, ett for ett), **verdt** (har en verdi)
- **enda** (mer: *enda bedre*, *enda en gang*), **ennå** (om tid: *ikke ennå*). Om tid er *enda* også lov, men *ennå bedre* er feil.
- **da** (én bestemt gang før), **når** (nå, i framtida, eller hver gang)
- **å** foran verb i infinitiv (*å kjøre*), **og** mellom to like ledd (*buss og bil*)

### Trenger du ordet?

Et fremmedord er bra når det er **mer presist** enn alternativet. *Demokrati* og *fotosyntese* kan ikke byttes ut. Det er dårlig når det bare skal høres fint ut. *Foreta en evaluering* betyr *vurdere*. Spør: Finnes det et vanlig ord som sier det samme? Da tar du det.`,
      { eks: "Skriv setningen fra rapporten slik at en på 13 år forstår den.", los: ["*Med utgangspunkt i* = ut fra. *Estimert* = anslått. *Kapasitetsutnyttelse* = hvor fulle bussene er. *Aktuell strekning* = N8. *Konkluderes det med* = vi kommer fram til.", "*Belegg* er et fagord. Det må forklares, ikke byttes ut: hvor mange som sitter på bussen i snitt for hver kilometer den kjører.", "Ny setning: «Vi har anslått hvor fulle bussene på N8 er. I snitt er det fire passasjerer om bord for hver kilometer bussen kjører.»", "Den er lengre, men den kan forstås. Hadde den stått slik i rapporten, hadde kanskje avisa skrevet en annen tittel."] },
      { feil: "Reportasjen var intens relevant for oss, og vi foretok en diskusjon.", rett: "Reportasjen handlet om noe som angår oss, og vi diskuterte den.\n\n*Intens* betyr «svært sterk» og passer ikke her. *Foreta en diskusjon* er å *diskutere*. Vet du ikke helt hva et ord betyr, så slå det opp eller velg et du kan." },
      { regel: "- *-tion, -sion* → **-sjon**. *-age* → **-asje**.\n- Pugg de doble konsonantene. Det er bare et titalls ord.\n- Bruk fremmedordet når det er mer presist, og det vanlige ordet ellers.", navn: "Husk" },
      { tenk: "Hvorfor skriver noen vanskelig med vilje? Hvem kan ha nytte av at en rapport er tung å lese?", svar: "Noen gjør det fordi de tror det virker klokere, eller fordi alle andre på jobben gjør det. Noen ganger er det også praktisk: Den som ikke forstår, protesterer ikke. Språkloven sier at offentlige organer skal bruke et klart og korrekt språk som er tilpasset dem de skriver til. Klart språk er altså noe folk har krav på." }
    ], oppg: [
      { grad: 1, sp: "Skriv riktig:\na) situation\nb) interresant\nc) garage\nd) komprommis", svar: "a) situasjon b) interessant c) garasje d) kompromiss" },
      { grad: 2, sp: "Velg riktig ord:\na) Det er (hvert / verdt / vært) å prøve.\nb) I morgen blir det (enda / ennå) kaldere.\nc) (Da / Når) jeg var liten, bodde vi i Bodø.\nd) Han trener (vær / hver) dag.", svar: "a) verdt b) enda c) Da d) hver" },
      { grad: 3, sp: "Bytt ut fremmedordene med vanlige ord der det går:\n«Vi har konkludert med at det eksisterer et potensial for optimalisering av kantinas åpningstider.»", svar: "For eksempel: «Vi har kommet fram til at kantina kan ha bedre åpningstider.» Det er 11 ord i stedet for 14, og nå kan noen være uenig." },
      { grad: 4, sp: "Finn og rett seks feil:\n«Journalisten foretok et intervju på resturanten. Hun syntes det var interresant, men kompromisset ble ingen suksse. Diskutionen var ferdig før den hadde begynnt, og hun hadde ennda ikke fått kaffe.»", svar: "resturanten → restauranten, interresant → interessant, suksse → suksess, Diskutionen → Diskusjonen, begynnt → begynt, ennda → ennå (eller *enda*). I tillegg kan *foretok et intervju* byttes med *intervjuet noen*." },
      { grad: 5, sp: "Finn en side fra kommunen, banken eller en app-avtale. Skriv om ett avsnitt slik at en på 13 år forstår det, uten at noe viktig blir borte. Legg ved en liste over fagord du *måtte* beholde, og forklar hvorfor.", svar: "Et godt resultat er kortere eller like langt, har aktive verb og sier hvem som skal gjøre hva. Lista over fagord bør være kort. Noen ord, som *samtykke* eller *rente*, har en bestemt betydning i lov og avtaler, og bytter man dem ut, kan innholdet endre seg." }
    ], antall: [1, 1, 1, 1, 0] },
    { navn: "Test deg selv", km: "KM14192 KM14193 KM14190", inn: [
      `Lørdag hadde Tverrsund Blad denne kommentaren på trykk. Den er skrevet av en som vet hvordan man gjør det. Les den to ganger: først for å kjenne hva den gjør med deg, og så for å finne ut hvordan.

En kommentar har lov til å mene hva den vil, men fakta må stemme. Del et ark i to mens du leser. Skriv opplysningene på den ene siden og meningene på den andre. Noen setninger kommer til å ligge midt på streken, og det er de som er mest interessante.`,
      { les: "Slutt å kjøre luft", av: "Kommentar av Geir Solheim, Tverrsund Blad, 13. november", tekst: `Jeg elsker nattbussen. Det må jeg få si først, for jeg vet hva dere kommer til å skrive til meg.

Jeg var nitten år den første natta den gikk. Jeg hadde ny skinnjakke, ingen penger til drosje og en jente som het Anita i setet ved siden av. Vi kjørte forbi mitt stopp. Vi kjørte forbi hennes også. Det var den beste bussturen i mitt liv, og den gikk i ring.

Men en by kan ikke styres av minnene til menn i femtiårene.

Tallene fra fylket er ubehagelige. Fire passasjerer. 1,9 millioner kroner. Bussen har plass til førti. For hver person som sitter der, kjører det altså ni tomme seter rundt i natta, med varme og lys på. Vi frakter luft. Luft betaler ikke billett.

Fylket har skrevet om dette i en rapport på 46 sider. Jeg har lest den, og det er mer enn man kan si om de fleste som har en mening om den. Den er ikke skrevet for å bli likt. Den er skrevet for å bli brukt. Side opp og side ned står det hva ting koster, og hvem som bruker dem, og når du lukker den, er det vanskelig å se noen annen utgang.

Samtidig sitter det folk i Øvre Dal og ser på klokka. Der oppe går det én buss. Én! Går den fra deg, må du vente i et helt døgn. Barna deres lærer det ingen barn skal måtte lære: at de bor på feil sted.

Noen sier at vi må ha råd til begge deler. Det er lett å si. Jeg hører det hver gang noe skal bort, og jeg har aldri hørt noen si hvor pengene skal komme fra. Skal vi ta dem fra skolene? Fra sykehjemmene? Fra veien som raser ut hver vår?

Å styre er å velge. Den som ikke tør å velge bort noe, har ikke valgt i det hele tatt.

Jeg vet at noen kommer til å savne N8. Jeg er en av dem. Men de unge har telefoner, og telefonene har apper, og appene har biler. Ingen trenger å stå på Torget i regnet og håpe lenger. De ser på et kart at bilen er tre minutter unna. Verden er en annen enn da jeg var nitten. Anita og jeg har vært gift i 27 år, og vi har bil.

La bussen få en siste runde på nyttårsaften. Pynt den med lys. Kjør forbi alle stoppene. Så setter vi den bort og bruker pengene på dem som ennå ikke har hatt sin første.` }
    ], oppg: [
      { grad: 1, sp: "Hvilken sjanger er teksten, og hvor ser du det? Hva mener skribenten?", svar: "Det er en kommentar. Det er merket under tittelen, og skribenten sier *jeg* og hva han mener. Han mener at nattbussen bør legges ned, og at pengene bør brukes på buss til Øvre Dal." },
      { grad: 2, sp: "Finn ett eksempel på hver appellform.", svar: "Etos: «Jeg elsker nattbussen», «Jeg er en av dem». Logos: «Fire passasjerer. 1,9 millioner kroner. Bussen har plass til førti.» Patos: barna som lærer «at de bor på feil sted», eller minnet om Anita." },
      { grad: 3, sp: "Solheim begynner med å fortelle hvor glad han er i bussen. Hvorfor, når han vil legge den ned?", svar: "Han bygger etos. Den som elsker noe og likevel vil fjerne det, virker mer troverdig enn en som aldri har brukt det. Han tar også fra motstanderne et svar, for ingen kan si at han ikke skjønner hva som går tapt." },
      { grad: 4, sp: "Finn tre påstander i teksten som burde vært kontrollert. Hvilken kilde ville du brukt til hver av dem?", svar: "For eksempel: «For hver person som sitter der, kjører det altså ni tomme seter rundt i natta» (rapporten og hva *belegg* betyr). «Appene har biler» (hva det koster, hvem som kan bruke dem, og om de kjører til alle stopp). «Går den fra deg, må du vente i et helt døgn» (rutetabellen). «Jeg har aldri hørt noen si hvor pengene skal komme fra» (budsjettforslagene)." },
      { grad: 5, sp: "Skriv en analyse på 150–200 ord av hvordan kommentaren virker. Velg to virkemidler og én appellform, bruk sitater, og avslutt med hva du mener er det svakeste punktet i argumentasjonen.", svar: "Virkemidler det er mye å si om: kontrasten mellom ungdomsminnet og tallene, metaforen «vi frakter luft», det retoriske spørsmålet «Skal vi ta dem fra skolene?», tretallet «telefoner, apper, biler», slutten som speiler begynnelsen («sin første»). Svake punkter kan være at det bare finnes to valg, at tallet fire ikke blir undersøkt, og at de som ikke har råd til bil eller app, ikke er nevnt." }
    ] }
  ],
  sam: ["En nyhet har det viktigste først. En reportasje viser hvordan det var. En kommentar sier hva noen mener.", "Etos er tillit til den som snakker, logos er grunner og fakta, patos er følelser hos den som lytter.", "Reklame skal være tydelig merket. Spør: Hvem står bak, hva vil de, og hvem tjener på det?", "Velg kilde etter spørsmålet, og følg opplysninger tilbake til den som sa dem først.", "En part kan brukes som kilde når du sier at det er en part.", "Fremmedord: *-sjon, -asje* og doble konsonanter. Bruk dem når de er mer presise, ikke når de bare er finere."] };

BOKER["norsk-8"].mer = [...(BOKER["norsk-8"].mer || []), () => [kapittel7]];
}
