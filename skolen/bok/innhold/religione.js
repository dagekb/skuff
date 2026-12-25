/* Religion og etikk VG3, kapittel 5: Endring og sekularisering. Hode og tegnehjelpere står i religion.js.
   Tall fra Den norske kirke 2025: SSB, publisert 15. juni 2026. Tro på Gud: ISSP 2018. */
{
const K = BOKER["religion"].K, { I, LYS, FA, st, re, ci, te, tl, pil } = K;
// Tre fornyere, tre pekeretninger: tilbake til kilden er også en måte å gå framover på
const tilbake = () => { const r = (x, t, u, f) => re(x, 88, 142, 62, f, 8, 2) + te(x + 71, 114, t, { s: 18, v: 800 }) + te(x + 71, 138, u, { s: 17, v: 500 });
  return F.svg(640, 236, r(14, "Kilden", "«slik det var»", LYS.gul) + r(171, "Tradisjonen", "«slik det ble»", LYS.graa) + r(328, "Fornyeren", "«slik det er nå»", LYS.bla) + r(485, "Det nye", "«slik det blir»", LYS.gronn) + st("M399 82C360 26 140 26 90 78", "none", 3, FA.rod) + st("M82 64l6 16l15 -9", "none", 3, FA.rod) + te(244, 22, "sier: «Vi går tilbake»", { s: 17.5, f: FA.rod }) + st("M85 156C140 224 500 224 552 158", "none", 3, FA.gronn) + st("M540 170l13 -14l6 18", "none", 3, FA.gronn) + te(320, 230, "lager noe nytt", { s: 17.5, f: FA.gronn }),
    { alt: "Fire ruter på en linje: kilden, tradisjonen, fornyeren og det nye. En pil går fra fornyeren tilbake over tradisjonen til kilden, med teksten: Vi går tilbake. En annen pil går fra kilden framover til det nye, med teksten: lager noe nytt.", maks: 620 }); };

BOKER["religion"].mer = [...(BOKER["religion"].mer || []), () => [
/* ==================== 5 ENDRING OG SEKULARISERING ==================== */
{
  navn: "Endring og sekularisering",
  f: K.blad(5, "29. september", 11, 7, ["Allehelgensdag"], K.bilder.allehelgen(), "Utsikt mot kirka en mørk novemberkveld. På kirkegården brenner det små lys mellom gravene."),
  laer: ["Drøfte hvorfor religioner endrer seg, og hvordan endring blir begrunnet", "Bruke begreper som reform, vekkelse, skisma og privatisering om konkrete eksempler", "Skille mellom sekulær, sekularisering og sekularisme", "Vurdere hva ulike tall sier om religionens plass i Norge og verden"],
  inn: [
    `Butikken har fått inn gresskar av plast. Geir har sett dem. «Halloween,» sier han og setter fra seg paraplyen. «Tre uker med barn i skjeletter som spør meg om jeg har ekte.»

    «Vi hadde ikke det før,» sier Ragnhild.

    «Nei,» sier Geir. «Da hadde vi *allehelgen*, og ingen husket det.»

    Ida har vært på nettsidene til Arkivverket. Hun har funnet et brev fra 1868. Prosten i området klager til biskopen, og biskopen har skrevet *lagt til side* i margen.`,
    { les: "Prosten til biskopen, september 1868", tekst: "Jeg har anmodet Menigheden i Holmvær om at aflægge den saakaldte Klokkedag. Skikken er yngre, end Folk troe, men de paastaae, at den altid har været der. Enhver træder frem og taler, som om han var Præst, endog Finner og Qvinder. Man svarede mig venligt, at Klokken er deres.", av: "Laget for boka. «Finner» var et vanlig ord for samer." },
    `«‘Klokken er deres’,» leser Tharsini og smiler.

    «‘Yngre enn folk tror’,» leser Ida. Hun er ikke interessert i det som er morsomt. Hun flytter garnet til 1868 og setter et spørsmålstegn like bak.

    To setninger i brevet strider mot hverandre: *Den har alltid vært der*, og *den er ung*. Begge blir sagt om nesten all religion. Dette kapitlet handler om hvorfor begge kan bli sagt samtidig, og om hva som skjer når det som har vært der «alltid», begynner å forsvinne.`
  ],
  del: [
  /* ---------- 5A ---------- */
  { navn: "Slik har det alltid vært", ferd: ["re-endring"], km: "KM1905", antall: [1, 1, 1, 1, 0], inn: [
    `Ta én dag og følg den.`,
    { f: K.tidslinje([["800-tallet", ["Pave Gregor 4. legger festen for alle", "helgener til 1. november"], "gul"], ["1537", ["Reformasjonen i Norge: Helgener skal ikke", "lenger bes til, men dagen blir stående"], "bla"], ["1770", ["Kongen stryker omtrent ti helligdager for", "at folk skal arbeide mer. Allehelgen blir", "flyttet til en søndag"], "rod"], ["1900-tallet", ["Lys på gravene blir vanlig. Dagen handler", "nå om egne døde"], "graa"], ["ca. 2000", ["Halloween kommer til Norge fra USA,", "med plast"], "oransje"]]), t: "Allehelgensdag i Norge. Samme navn hele veien, og nesten alt annet er byttet ut." },
    `Er det den samme dagen? Navnet er det samme, og tråden er ubrutt. Innholdet er skiftet ut flere ganger: av paven, av en konge, av vanlige folk med lykter og av amerikansk godteriindustri. Slik er det med mye religion. Den som sier «slik har det alltid vært», mener ofte «slik var det da jeg var liten».

    ### Innenfra og utenfra
    Endring kan komme **innenfra**. Noen leser en tekst på nytt, en gruppe krever å få delta, en leder får følge. Den kan komme **utenfra**: krig, migrasjon, lover, vitenskap, teknologi. Som regel virker de sammen. Reformasjonen i Tyskland begynte med en munk som leste Paulus, og den overlevde fordi fyrster så en fordel og boktrykkere en forretning. Reformasjonen i Norge kom med kongens brev.

    Fire ord skiller mellom ulike slags endring:

    - **Reform** vil forbedre en tradisjon.
    - **Vekkelse** vil gi den ny glød.
    - **Skisma** er at den deler seg.
    - **Tradisjonalisme** vil stanse endringen. Også det er noe nytt. Før det fantes noe å stå imot, trengte ingen å være tradisjonalist.

    ### Fram ved å gå tilbake
    Nesten ingen religiøse fornyere sier at de vil lage noe nytt. Luther ville tilbake til Bibelen. Muslimske reformbevegelser har villet tilbake til Koranen og de første generasjonene, noen for å få en strengere islam og noen for å få en friere. Det er en god grunn til dette. I en religion ligger autoriteten gjerne i opprinnelsen. Den som vil endre noe, må vise at endringen egentlig er *trofasthet*.`,
    { f: tilbake(), t: "Fornyeren sier «tilbake». Men den som går tilbake fra et nytt sted, kommer ikke fram til det gamle." },
    `Bondesønnen Hans Nielsen **Hauge** fikk i 1796 en opplevelse ute på jordet som han forsto som et kall. Han gikk gjennom Norge og forkynte, strikket mens han gikk, skrev bøker og startet bedrifter. Han var *lekmann*, altså ikke prest. Den gangen var det ulovlig å holde religiøse møter uten at presten hadde sagt ja. Hauge ble arrestert gang på gang og satt fengslet nesten sammenhengende fra 1804 til 1814. Han hadde det sosiologen Max Weber senere kalte **karisma**: en personlig autoritet som hviler på at andre tror på den. Slik autoritet er farlig for et embete.

    ### Hvem får stå foran?
    I Den norske kirke åpnet loven for kvinnelige prester i 1938, men menigheten kunne si nei helt til 1956. I 1961 ble Ingrid Bjerkås **ordinert**, altså innviet, som den første. Seks av landets ni biskoper protesterte. I dag er det vanlig med kvinnelige prester og biskoper, og mange unge vet ikke at det var en strid.

    I 1935 ble Regina Jonas i Berlin den første kvinnelige rabbineren vi vet om. Hun hadde skrevet en avhandling om hvorfor halakha ikke var til hinder. Hun underviste videre i leiren Theresienstadt og ble drept i Auschwitz i 1944. Etter krigen ble hun glemt. I 1972 fikk USA «den første kvinnelige rabbineren i verden». Endring kan altså skje, bli borte og skje om igjen.

    Hver gang var det motstand. En del av motstanderne var kvinner. Det passer dårlig i en fortelling der alle kvinner vil det samme, og nettopp derfor bør du ta det med.`,
    { visste: "I 2023 vedtok Stortinget å forby konverteringsterapi, altså forsøk på å få noen til å endre seksuell orientering eller kjønnsidentitet. Dette er et eksempel på at staten setter en grense for religiøs praksis. Noen trossamfunn var for forbudet, andre fryktet at det også ville ramme bønn og sjelesorg. Er du i en slik situasjon, kan du snakke med helsesykepleier, ung.no eller Alarmtelefonen 116 111." },
    `### Nytt og hjemmelaget
    Nye religioner oppstår hele tiden. *Bahá'í* vokste fram i Persia på 1800-tallet og lærer at de store religionene er trinn i den samme åpenbaringen. *Nyåndelighet* er løsere: krystaller, yoga, tarot, engler og stjernetegn, satt sammen av den enkelte. Forskere snakker om **privatisering** av religionen. Troen blir min og ikke vår. Det gir frihet. Det gir også færre som kommer med gryterett når noen dør.

    Når en verdensreligion slår rot et nytt sted, får den lokal form. Det kalles **glokalisering**. Pinsekirken i Lagos, tempelet på Romerike og moskeen i Tromsø ligner sine slektninger ute i verden, og de ligner stedet de står på.`,
    { eks: "Et trossamfunn begynner å strømme gudstjenestene. To år senere kommer det færre i salen, men mange ser på fra andre land. Analyser endringen.", los: ["*Hva endret seg?* Først bare kanalen. Så hvem som er med, og til slutt hva «å være med» betyr.", "*Hvorfor?* Utenfra: teknologi, kanskje en pandemi. Innenfra: et ønske om å nå syke, gamle og folk som har flyttet.", "*Hvem var for og imot?* For: de som bor langt unna. Imot: de som mener at fellesskapet er kropper i samme rom. I kirker med nattverd blir spørsmålet skarpt. Kan man få del i et sakrament gjennom en skjerm?", "*Virkninger på sikt:* Tilhørigheten blir mindre knyttet til stedet. Det er glokalisering snudd på hodet: Det lokale blir globalt. Den som taler godt i kamera, kan få mer karisma enn den som besøker de syke.", "*Vurdering:* Endringen var ment som en hjelp til det gamle, men skapte noe nytt. Slik er det ofte. Ingen bestemte det på et møte."] },
    { feil: "Mange tror at religioner blir stadig mer liberale med tiden, og at de strenge gruppene er rester fra gamle dager.", rett: "Strenge retninger kan være helt moderne. Ordet *fundamentalisme* stammer fra protestanter i USA tidlig på 1900-tallet som svarte på bibelforskning og evolusjonslære. De brukte trykkpresse og radio. En gruppe som avviser det moderne, er formet av det den avviser." }
  ], oppg: [
    { grad: 2, sp: "Reform, vekkelse, skisma eller tradisjonalisme? a) En menighet deler seg etter strid om vigsel. b) Unge i en bygd begynner å møtes til bønn hver kveld, og det sprer seg. c) En kirke bytter ut språket i liturgien så folk forstår det. d) En gruppe krever at messen holdes på latin igjen.", svar: "a) Skisma. b) Vekkelse. c) Reform. d) Tradisjonalisme. I praksis glir de over i hverandre: En reform kan føre til skisma, og en tradisjonalistisk gruppe kan ha preg av vekkelse." },
    { grad: 3, sp: "Bruk brevet fra prosten i 1868. a) Hva plager ham mest: at skikken er ung, eller noe annet? b) Hvilken autoritet har han, og hvilken har de som taler på Klokkedagen?", svar: "a) Trolig at hvem som helst taler «som om han var Præst». At skikken er ung, er et argument han bruker for å svekke den. b) Prosten har embetets autoritet: utdanning, ordinasjon og en biskop bak seg. De som taler, har ingen formell autoritet, men støtte fra skikken og fra dem som hører på. Noen kan ha karisma. «Klokken er deres» sier at fellesskapet eier ritualet, ikke embetet." },
    { grad: 4, sp: "I 1935 ble Regina Jonas ordinert. I 1972 ble det kalt verdens første gang. Hva sier dette om hvordan vi forteller om religiøs endring?", svar: "At endring ofte blir fortalt som en rett linje framover, med en første gang og så resten. Virkeligheten har brudd, tap og gjentakelser. Hun ble glemt fordi hun ble drept, fordi miljøet rundt henne ble utryddet, og fordi de som visste om henne, i liten grad fortalte det. Kildene avhenger av hvem som overlever, og hvem som blir spurt. Man kan også si at det var en ny retning og et nytt land i 1972, så noe var virkelig først. Et godt svar skiller mellom det som skjedde, og det som ble husket." },
    { grad: 5, sp: "«En religion som ikke endrer seg, dør. En religion som endrer alt, er også død.» Drøft med eksempler fra to tradisjoner.", svar: "Første ledd: Jødedommen overlevde tapet av tempelet ved å gjøre bok, hjem og synagoge til sentrum. Kristendommen overlevde flyttingen fra jødisk sekt til verdensreligion. Andre ledd: Hvis ingenting er fast, blir det uklart hva som overlever. Er allehelgen med plastskjelett fortsatt allehelgen? Mange grupper har noe de regner som ufravikelig (Guds enhet, oppstandelsen, dharma), og diskuterer hva som hører til kjernen. Problemet er at uenigheten nettopp gjelder dette. En mulig konklusjon er at en tradisjon lever så lenge folk er uenige om den *som sin egen*. Se også spørsmålet om vogna i kapittel 3." }
  ] },
  /* ---------- 5B ---------- */
  { navn: "Hva er det som blir borte?", ferd: ["re-sekularisering"], km: "KM1905", antall: [1, 1, 1, 1, 0], inn: [
    `«Vi gravla 41 mennesker i Holmvær i fjor,» sier Geir. «33 med prest. Jeg tror kanskje ti av dem trodde på det som ble sagt.»

    «Hvordan vet du det?» sier Ragnhild.

    «Det gjør jeg ikke. Jeg gjetter. Men jeg har gjettet i tretti år.»

    ### Tre ord som ligner
    - **Sekulær** er en egenskap: uten religiøs forankring. Trafikkreglene er sekulære.
    - **Sekularisering** er en prosess: Religion får mindre betydning.
    - **Sekularisme** er et politisk syn: Stat og religion skal holdes atskilt.

    Man kan godt være for sekularisme og selv gå i kirken hver søndag. Kvekere og baptister har ofte vært det, av erfaring.

    ### Hva måler du?
    Er religionen på vei bort i Norge? Se på tallene.`,
    { f: K.liggende([["Kirkelig gravferd", 80.1, FA.graa], ["Medlem", 60.9, FA.bla], ["Døpt", 51.7, FA.bla], ["Konfirmert", 48.8, FA.bla], ["Vet at Gud finnes (2018)", 13, FA.oransje]], { enhet: " %", tittel: "Den norske kirke i 2025, i prosent" }), t: "Gravferd: andel av alle døde. Medlem: av befolkningen. Døpt: av alle fødte. Konfirmert: av 15-åringene (SSB). Det nederste tallet er fra en spørreundersøkelse (ISSP)." },
    `Åtte av ti blir gravlagt fra kirken. Litt over én av ti er sikker på at Gud finnes. Begge deler er sant samtidig. Tallene måler forskjellige ting: *medlemskap*, *praksis* og *tro*. Den som bare viser ett av dem, har allerede bestemt seg for svaret.

    I 2015 var 72,7 prosent av befolkningen medlem av Den norske kirke, i 2025 var det 60,9. Nedgangen er tydelig. Men andelen døpte økte litt fra 2024 til 2025, og antallet i andre trossamfunn har vokst lenge. I 2026 var 800 697 personer registrert i tros- og livssynssamfunn utenfor Den norske kirke.

    ### Teorien som nesten alle trodde på
    Lenge mente de fleste forskere at **modernisering** måtte føre til mindre religion. Med industri, byer, vitenskap og utdanning ville troen tørke inn. Max Weber skrev om verdens **avfortrylling**. Moderne mennesker forklarer lyn og sykdom med natur og ikke med ånder. Verden blir til å regne på, og litt kaldere. Skole, rett og helse ble dessuten egne områder uten kirkelig styring. Det kalles **differensiering**.`,
    { f: K.spalter([["Samfunnet", [["Skole, rett og helse", "styres ikke av kirken"], ["I Norge: ja, i stor", "grad"]], "bla"], ["Trossamfunnene", [["De blir mer lik andre", "organisasjoner"], ["I Norge: delvis"]], "oransje"], ["Den enkelte", [["Færre tror, ber og", "deltar"], ["I Norge: færre tror,", "men mange deltar"]], "gronn"]]), t: "Sekularisering på tre nivåer. De følger ikke alltid hverandre." },
    `Så gikk verden en annen vei. I Iran tok religiøse ledere makten i 1979. Kirker ble fulle i Afrika og Latin-Amerika. Da kommunismen falt, åpnet gudshus i øst. José **Casanova** beskrev i 1994 hvordan religion var tilbake i offentligheten. Peter **Berger**, en av dem som hadde forsvart teorien, skrev i 1999 at den stort sett var feil. Det er ikke så ofte professorer gjør det.

    I 2020 var 75,8 prosent av verdens befolkning tilknyttet en religion (Pew). Andelen uten religion hadde *økt* siden 2010, særlig i Nord-Amerika og Europa. Begge sider i debatten kan altså finne tall de liker. Noen kaller tilbakekomsten **resakralisering**. Andre sier at religionen aldri var borte. Det var forskerne som bodde i feil del av verden.

    ### Tro uten å høre til, høre til uten å tro
    Grace **Davie** beskrev britene på 1990-tallet med uttrykket *believing without belonging*: De trodde på noe, men gikk ikke i kirken. I Norden er det ofte omvendt. Mange **hører til uten å tro** så mye. Kirken er der ved dåp, jul og død, omtrent som et brannvesen. Man er glad for at den finnes, og håper å slippe å bruke den. Noen av dem kaller seg **kulturkristne**.

    Charles **Taylor** stiller et annet spørsmål i *A Secular Age* (2007). Han lurer ikke på hvor mange som tror. Han spør hva som har skjedd med det *å tro*. For 500 år siden var det i Europa nesten umulig å la være. I dag er tro ett valg blant flere, også for den som tror sterkt. Alle vet at naboen, som er klok og snill, mener noe annet. Det er dette Taylor kaller en sekulær tid.

    Jürgen **Habermas**, som selv ikke er religiøs, har skrevet om det **postsekulære** samfunnet. Det er et samfunn som har innsett at religionen ikke forsvinner. Da må troende godta at staten er nøytral, og ikke-troende må godta at troende kan ha noe å lære dem. Begge deler er mer krevende enn det høres ut.`,
    { regel: "1. **Hvilken** sekularisering mener du: samfunn, trossamfunn eller den enkelte?\n2. **Hvor og når?** Norge er ikke verden, og 2010-tallet er ikke historien.\n3. **Hvilke tall?** Bruk minst to som måler ulike ting.\n4. **Hvem** er uenig med deg, og hva er deres beste tall?", navn: "Fire spørsmål før du skriver om sekularisering" },
    { eks: "«Er Norge et sekularisert land?» Sammenlign to innledninger til et muntlig svar.", los: ["*Middels:* «Ja, Norge er sekularisert, for færre er medlem i kirken enn før. Ifølge SSB var det 60,9 prosent i 2025. Folk tror heller ikke så mye på Gud lenger. Religion er blitt mindre viktig i det moderne samfunnet.»", "*Hva er bra:* Svaret er tydelig og har et riktig tall.", "*Hva mangler:* Ett nivå blir blandet med de andre. Tallet måler medlemskap, men brukes om tro. Ingen teori, og ingenting som taler imot.", "*God:* «Det kommer an på hva vi måler. Institusjonene er sekularisert: Kirken styrer ikke skole eller rett. Også troen har gått tilbake, for andelen som er sikre på at Gud finnes, falt fra 20 til 13 prosent mellom 1991 og 2018. Men fire av fem blir gravlagt fra kirken. Davie beskrev briter som tror uten å høre til. Nordmenn ser ut til å høre til uten å tro. Jeg vil derfor si at Norge er sekularisert i tro og styring, men ikke i ritualer.»", "*Hvorfor den er bedre:* Den skiller nivåene, bruker to slags tall, setter en teori i arbeid og kommer med en påstand som det går an å være uenig i."] },
    { feil: "Mange tror at sekularisering betyr at folk blir ateister.", rett: "De fleste som slutter å gå i kirken, blir ikke ateister. Mange blir likegyldige, tror på «noe» eller tenker sjelden på det. Å avvise Gud krever også at man er opptatt av spørsmålet." },
    { tenk: "Kan sekularisering være bra for religionene?", svar: "Noen troende mener det. Når medlemskap ikke lenger gir fordeler eller er en plikt, blir det et ekte valg. Staten kan heller ikke bruke kirken til sine formål, og mindre trossamfunn får det lettere når den store mister særfordelene. Andre troende svarer at noe går tapt når fortellinger og salmer ikke lenger er felles, også for dem som ikke tror. Spørsmålet kan ikke avgjøres med tall, for det handler om hva religion er *til for*. Der er vi tilbake i kapittel 1." },
    `### Den åttende linja
    Ragnhild vil ha med allehelgensdag. Hun synger i koret da, og presten leser navnene på dem som er døde siden sist. Hun venter på at Geir skal protestere.

    Geir protesterer ikke. Den kvelden er han på kirkegården i Holmvær med en lommelykt og en eske fyrstikker. Han tenner lys på gravene til dem som ikke har noen. «Det er ikke religiøst,» sier han. «Eller, jeg vet ikke hva det er.»

    «Trenger du å vite det?» spør Tharsini.`,
    { f: K.utkast([{ l: "Ragnhild", m: 11, d: 7, navn: "Allehelgensdag", t: ["Vi minnes de døde i Guds hånd."], ut: true }, { l: "Lisa", m: 11, d: 7, navn: "Allehelgensdag", t: ["En kristen dag som få bryr seg om lenger."], ut: true }, { l: "Vedtatt 29. september", m: 11, d: 7, navn: "Allehelgensdag", t: ["Mange tenner lys på gravene.", "Kirkene leser navnene på årets døde."], ok: true }]), t: "Åtte av tolv. Linja sier hva folk gjør, og lar det være åpent hvorfor." },
    { snakk: "Spør noen hjemme: Hvilke ritualer vil de ha når de gifter seg, får barn eller dør? Hva svarer de når du spør *hvorfor*? Legg merke til hvor ofte svaret handler om andre enn Gud og dem selv." }
  ], oppg: [
    { grad: 1, sp: "Sekulær, sekularisering eller sekularisme? a) «Kors har ingenting i rettssalen å gjøre.» b) Færre ber aftenbønn enn for femti år siden. c) Et kart over bussruter.", svar: "a) Sekularisme. b) Sekularisering. c) Sekulært." },
    { grad: 2, sp: "**Test deg selv.** Måler tallet medlemskap, praksis eller tro? a) 51,7 prosent ble døpt. b) 60,9 prosent sto i registeret. c) 13 prosent svarte «Jeg vet at Gud finnes». Kan ett av dem måle mer enn én ting?", svar: "a) Praksis. b) Medlemskap. c) Tro. Dåp måler også medlemskap, siden man blir medlem ved dåpen, og den kan ha tro bak seg uten at tallet viser det." },
    { grad: 3, sp: "**Test deg selv.** Forklar hvorfor det kan stemme at a) andelen medlemmer i Den norske kirke går ned og b) antallet registrert i trossamfunn utenfor går opp, uten at noen har meldt seg over fra det ene til det andre.", svar: "Kirken mister medlemmer ved død og utmelding, og færre blir døpt enn før. Andre samfunn vokser særlig fordi folk flytter til Norge med en religion fra før, blant annet katolikker og muslimer, og fordi medlemmene deres får barn. I tillegg vokser folketallet, slik at *andelen* i kirken går ned selv om antallet hadde stått stille." },
    { grad: 3, sp: "**Test deg selv.** Hans Nielsen Hauge, Regina Jonas og prosten i 1868: Hvem representerer hva slags autoritet?", svar: "Hauge: karisma, bygd på at folk trodde på ham, uten embete. Prosten: embetets autoritet, gitt av kirken og staten. Jonas: Hun søkte embetets autoritet og argumenterte med tradisjonens egen, altså lovtekstene. Man kan si at hun brukte tradisjonen til å åpne embetet." },
    { grad: 4, sp: "**Test deg selv.** Peter Berger skiftet mening om sekulariseringen. Hva ville ha fått ham til å skifte tilbake? Hvilke tall ville du ha lett etter?", svar: "Tall som viste at religionen svekkes *også* i land som blir moderne utenfor Europa, over lang tid og på flere nivåer: tro, praksis og innflytelse. At andelen uten religion økte globalt fra 2010 til 2020, peker i den retningen, men det kan skyldes utviklingen i noen få områder. Man må også se på alderssammensetning: Religiøse grupper får i snitt flere barn. Et godt svar viser at en teori må kunne tape mot data, og at én undersøkelse ikke er nok." },
    { grad: 5, sp: "**Test deg selv.** Drøft: Er ritualer uten tro tomme? Bruk allehelgen, humanistisk konfirmasjon eller et eksempel fra kapittel 2 eller 3.", svar: "Tomme: Ord som «i Guds hånd» forutsetter noe. Sier man dem uten å mene dem, kan det være uærlig og slite ut ordene for dem som mener dem. Ikke tomme: Ritualer virker gjennom kropp, sted og gjentakelse. Et lys på en grav sier noe selv om den som tenner det, ikke har noen lære. I jødedom og hinduisme er handlingen ofte like viktig som troen, så selve spørsmålet er formet av protestantisk tankegang. Skillet kan gå mellom å *late som* og å *la være åpent*. Geir vet ikke hva han gjør, og gjør det likevel hvert år. Gode svar bruker minst ett begrep, for eksempel levd religion, funksjonell definisjon eller å høre til uten å tro." }
  ] }
  ],
  sam: ["Religioner endrer seg både innenfra og utenfra, og som regel samtidig.", "Reform, vekkelse, skisma og tradisjonalisme er fire ulike svar på press.", "Fornyere sier ofte at de går tilbake til kilden, for der ligger autoriteten.", "Sekulær er en egenskap, sekularisering en prosess og sekularisme et politisk syn.", "Medlemskap, praksis og tro er tre ulike ting. I Norge hører mange til uten å tro.", "Den klassiske teorien sa at modernisering måtte gi mindre religion. Berger, Casanova, Davie, Taylor og Habermas har på ulike måter vist at det er mer innviklet."],
  samf: K.kort([["Endring kommer", ["innenfra: tolkning, krav, kall", "utenfra: lov, krig, teknologi"], "bla"], ["Den kalles", ["reform, vekkelse, skisma,", "tradisjonalisme"], "gul"], ["Sekularisering av", ["samfunnet, trossamfunnene", "eller den enkelte"], "oransje"], ["Mål alltid mer enn én ting", ["medlemskap, praksis, tro"], "gronn"], ["Weber, Berger", ["avfortrylling: Religionen", "svinner. Eller gjør den ikke?"], "graa"], ["Davie, Taylor, Habermas", ["tro uten å høre til, tro som", "valg, det postsekulære"], "lilla"]], { n: 2 })
}
]];
}
