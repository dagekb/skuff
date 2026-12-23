/* Samfunnsfag 8, kapittel 6: Du og samfunnet, og slutten på saken. Saken i Alkevåg er funnet på. Priser: SSBs konsumprisindeks (2025 = 100). */
{
const H = BOKER["samfunn-8"].h, { LYS, kasse, pil, tl, vegg } = H;
// Roller rundt én person
const roller = () => { const R = [["sønn og storebror", 120, 34, LYS.gul], ["elev i 8B", 320, 26, LYS.bla], ["keeper", 520, 34, LYS.gronn], ["norsk og tigrinja", 120, 206, LYS.lilla], ["skeptiker", 320, 218, LYS.rod], ["alkevåging", 520, 206, LYS.oransje]]; return F.svg(640, 246, R.map(([, x, y]) => `<path d="M320 120L${x} ${y}" stroke="var(--ink)" stroke-width="2.2"/>`).join("") + `<circle cx="320" cy="120" r="46" fill="#fff" stroke="var(--ink)" stroke-width="2.6"/>` + F.tx(320, 127, "Idris", { s: 22 }) + R.map(([t, x, y, f]) => kasse(x - 90, y - 22, 180, 44, t, { f, s: 18 })).join(""), { alt: "Navnet Idris i midten med seks bokser rundt: sønn og storebror, elev i 8B, keeper, norsk og tigrinja, skeptiker og alkevåging.", maks: 600 }); };
// Veggen i seks årstall, til det siste sammendraget
const aarene = () => { const L = [["1788", "Rafn fører to mennesker inn på side 41", LYS.gul], ["1811", "Han gir 500 riksdaler til skolen", LYS.gul], ["1814", "Han taler om frihet i kirka", LYS.gul], ["1848", "De slavegjorte på St. Croix krever og får friheten", LYS.gronn], ["1957", "Aslaug Teistnes maler boka og skriver et brev", LYS.bla], ["2026", "Noen leser begge deler", LYS.rod]]; return F.svg(640, 20 + L.length * 46, `<path d="M60 30V${20 + (L.length - 1) * 46}" stroke="var(--ink)" stroke-width="3"/>` + L.map(([a, t, f], i) => kasse(14, 12 + i * 46, 92, 36, a, { f, s: 20 }) + F.tx(124, 37 + i * 46, t, { s: 19, a: "start", v: 500 })).join(""), { alt: L.map(([a, t]) => a + ": " + t + ".").join(" "), maks: 640 }); };
// Aschs linjer: én til venstre, tre å velge mellom
const asch = () => F.svg(560, 200, `<rect x="14" y="8" width="130" height="150" rx="6" fill="#fff" stroke="var(--ink)" stroke-width="2"/><path d="M79 34V134" stroke="#1d1a24" stroke-width="6"/><rect x="220" y="8" width="326" height="150" rx="6" fill="#fff" stroke="var(--ink)" stroke-width="2"/>` + [[284, 58, "A"], [383, 18, "B"], [482, 34, "C"]].map(([x, y, n]) => `<path d="M${x} ${y}V134" stroke="#1d1a24" stroke-width="6"/>` + F.tx(x, 186, n, { s: 20 })).join(""), { alt: "Til venstre en loddrett linje. Til høyre tre linjer med ulik lengde, merket A, B og C. En av dem er like lang som linjen til venstre.", maks: 480 });

BOKER["samfunn-8"].mer = [...(BOKER["samfunn-8"].mer || []), () => [
/* ==================== 6 DU OG SAMFUNNET ==================== */
{
  navn: "Du og samfunnet",
  f: roller(),
  laer: ["Forklare hva identitet, rolle og tilhørighet er, og hva stereotypier gjør", "Kjenne igjen press, sette grenser og vite hvor du får hjelp", "Lage et budsjett og forklare hva arbeid, inntekt og forbruk betyr for økonomi og livskvalitet", "Gjøre rede for digitale spor, personvern og opphavsrett", "Bruke alt du har lært i boka til å skrive en begrunnet uttalelse"],
  inn: [
    `Saken om veggen hadde til nå handlet om andre: en kjøpmann, en kunstner, et kommunestyre. I november begynte den å handle om elevene selv. Hvem har rett til å mene noe om et bilde av slaveri? Hva er rimelig å bruke på en vegg? Og hvordan gikk det til at hundrevis av mennesker delte bilde av feil gutt?`
  ],
  del: [
  /* ---------- 6A ---------- */
  { navn: "Da alle snudde seg", ferd: ["sf8-identitet"], km: "KM14711 KM14707", antall: [1, 1, 1, 0, 1], inn: [
    `Fredag 13. november hadde klassen debatt. Noen sa «St. Croix», noen sa «slaver», og så ble det stille. 24 hoder snudde seg mot Idris.

    «Hva synes *du*?» sa en av dem. Det var vennlig ment.

    «Jeg er født på sykehuset her», sa Idris. «Foreldrene mine kommer fra Eritrea. Det er 4400 kilometer fra Ghana. Det er lenger enn fra Bergen til Kairo. Jeg vet ikke mer om St. Croix enn dere, og jeg er like mye i slekt med Rafn som du er.»

    Så la han til: «Spør meg heller om kildene.»`,
    `### Hva en identitet er laget av
    **Identitet** er svaret på spørsmålet *hvem er jeg?* Det har to sider. Den ene er hvordan du ser deg selv. Den andre er hvordan andre ser deg, og de to stemmer ikke alltid. Noe har du fått uten å velge, som familie, fødested og morsmål. Noe har du valgt, som venner, interesser og meninger. Og det meste endrer seg. Figuren øverst i kapitlet viser litt av Idris. Den dagen så klassen bare én boks, og den sto ikke engang der.

    En **rolle** er det andre forventer av deg i en bestemt sammenheng. Du snakker ikke likt til treneren, til bestemor og i gruppechatten, og det betyr ikke at du er falsk i noen av dem. Når to roller krever ulike ting på en gang, har du en **rollekonflikt**: Laget har kamp samtidig som lillesøsteren din har bursdag. **Tilhørighet** er følelsen av å høre til, og de fleste hører til flere steder. Man kan ha to hjem, to språk eller to land uten å være halv noen av stedene.

    Hvordan man skal oppføre seg, lærer man av andre. Det kalles **sosialisering**. Den begynner hjemme og fortsetter i barnehage, skole, vennegjeng og medier. Noen grupper har egne normer, klær, musikk eller ord. De kalles **subkulturer**.`,
    `### Fra bilde i hodet til lukket dør
    En **stereotypi** er et forenklet bilde av hvordan alle i en gruppe er. En **fordom** er å dømme noen på forhånd ut fra et slikt bilde. Behandler man folk dårligere på grunn av det, kalles det **diskriminering**, og det er forbudt. Veien er kort, og ingen av stegene føles som ondskap mens man går dem.

    Også vennlige stereotypier er en byrde. «Dere er jo så musikalske» gjør et menneske til en representant. Den som er i mindretall, får ofte spørsmål på vegne av en hel gruppe, mens den som er i flertall, får snakke for seg selv.

    ### Ulike og like
    Norge har alltid hatt flere folk og flere språk. Samene er **urfolk**, altså et folk som bodde i området før dagens stat ble til. Fem grupper med lang historie her har status som **nasjonale minoriteter**: jøder, kvener/norskfinner, rom, romanifolk/tatere og skogfinner. Ved inngangen til 2026 hadde 17,5 prosent av innbyggerne selv innvandret, og 4,2 prosent var født her med to innvandrede foreldre. Den største gruppen har kommet fra Polen.

    Et samfunn med stort **mangfold** får flere ideer, språk, matretter og kunnskaper. Det får også flere spørsmål der folk er uenige, for eksempel om hvor mye foreldre skal bestemme over ungdommer. Slike uenigheter går ikke bare mellom grupper. De går også tvers gjennom hver gruppe, og av og til tvers over middagsbordet. Og mye er felles, uansett hvor besteforeldrene bodde: prøver på mandag, venner man savner, og foreldre som sier det samme for tredje gang.`,
    { visste: "Hvor mange blir plaget av andre på skolen? I Elevundersøkelsen i 2026 svarte 9,1 prosent av elevene på 7. trinn at de ble mobbet to ganger i måneden eller oftere, mot 10,7 prosent i 2023. I en klasse på 25 er det to elever. Tallet går ned. For de to er det likevel hundre prosent.", navn: "To i hver klasse" },
    `### Når de andre tar feil
    I 1951 ba den amerikanske psykologen Solomon Asch folk om å gjøre noe svært enkelt.`,
    { f: asch(), t: "Hvilken av linjene A, B og C er like lang som den til venstre?" },
    `Alene tok nesten ingen feil. Men i forsøket satt de sammen med andre som *skulle* svare feil, etter avtale med Asch. Da så tre av fire minst én gang på den riktige linjen og sa noe annet. En av fire ga aldri etter. Og når bare *én* av de andre i rommet svarte riktig, turte langt flere å stole på øynene sine.

    Det siste er det viktigste funnet. Du trenger ikke vinne diskusjonen for å hjelpe en som står alene. Du må bare være den ene.

    **Press** kan være åpent: «Kom igjen, ikke vær så kjedelig.» Det kan også være skjult: Ingen sier noe, men alle på bildene ser ut på en bestemt måte, og bildene er redigert. Den som lager reklame, vet at du kjøper mer når du føler at du mangler noe. Spør deg: Hvem tjener på at jeg føler dette?`,
    `### Grenser
    **Samtykke** er et frivillig ja. Et ja man har mast seg til, er ikke frivillig. Man kan trekke det tilbake når som helst, og taushet er ikke et ja. Det gjelder å låne en jakke, å ta et bilde og å røre ved et annet menneske.

    Opplever du noe du ikke vil ha, på skolen, på nettet eller hjemme, er dette en god rekkefølge:

    1. **Si stopp** hvis du kan, eller gå ut av situasjonen. Mange fryser i stedet, og det er en vanlig reaksjon. Det gjør det ikke til din feil.
    2. **Ta vare på bevis**, som meldinger, navn og tidspunkt.
    3. **Fortell det til noen.** En voksen du stoler på, helsesykepleieren eller en hjelpetelefon. Svarer den første dårlig, prøv en til.
    4. **Bruk rettighetene dine.** Alle elever har rett til et trygt og godt skolemiljø, og skolen må gjøre noe når du sier ifra. Gjør den ikke det, kan du melde saken til Statsforvalteren.`,
    { regel: "Alarmtelefonen for barn og unge: **116 111** (hele døgnet, gratis). Mental Helse: **116 123**. På ung.no kan du spørre uten å si hvem du er. Er det akutt fare, ring politiet på **112**. Det er aldri den som blir utsatt for noe, som har skylden.", navn: "Hvor får du hjelp?" },
    { snakk: "Finn på tre setninger klassen kunne ha sagt til Idris i stedet for «Hva synes *du*?». Er det alltid galt å spørre noen om bakgrunnen deres? Hva må til for at det er greit?" }
  ], oppg: [
    { grad: 1, sp: "Koble: *rolle, stereotypi, samtykke, subkultur*. a) Et frivillig ja. b) En gruppe med egen stil og egne normer. c) Det andre forventer av deg i en bestemt sammenheng. d) Et forenklet bilde av alle i en gruppe.", svar: "a) samtykke, b) subkultur, c) rolle, d) stereotypi" },
    { grad: 2, sp: "Tegn din egen figur med minst seks bokser, slik den om Idris er tegnet. Merk hvilke du har valgt selv, og hvilke du har fått.", svar: "Eget svar. Mange har fått roller i familien, fødested og morsmål, og valgt interesser og venner. Noe kan være begge deler." },
    { grad: 3, sp: "Forklar hvordan en stereotypi kan føre til diskriminering. Bruk begrepet *fordom* og et eksempel fra arbeidslivet.", svar: "For eksempel: En sjef tror at eldre ikke forstår data (stereotypi). Når en søker på 58 år melder seg, antar sjefen at hen ikke kan jobben (fordom), og kaller hen ikke inn til intervju (diskriminering). Dermed får sjefen aldri vite at antakelsen var feil." },
    { grad: 4, sp: "Hvor mange av forsøkspersonene til Asch ga etter minst én gang, og hvor mange aldri? En avis skriver: «Forsøk viser at mennesker er flokkdyr uten egen vilje.» Hva er galt med overskriften?", svar: "Tre av fire ga etter minst én gang, og én av fire aldri. Overskriften overdriver: De fleste svarene var riktige også under press, mange sto imot hver gang, og én støttespiller endret mye. Dessuten var det amerikanske studenter i 1950-årene, så vi vet ikke uten videre at det gjelder alle." },
    { grad: 5, sp: "Bør den som tilhører en gruppe, ha mer å si når det handler om den gruppas historie? Bruk saken i Alkevåg, der ingen vet hvem gutten på side 41 var. Drøft, og ta med hva Idris ville ha svart.", svar: "Et godt svar kan si at etterkommere kan kjenne virkninger andre ikke ser, og at de ofte ikke har blitt hørt. På den andre siden kan man ikke gjøre et menneske til talsperson etter hudfarge, og kunnskap kan alle skaffe seg. Idris ville trolig ha skilt mellom å ha familiehistorie fra St. Croix og å se ut som noen tror man har det. Svaret peker på at klassen kunne ha spurt noen fra St. Croix." }
  ] },
  /* ---------- 6B ---------- */
  { navn: "Hva koster en vegg?", ferd: ["sf8-okonomi"], km: "KM14710", antall: [1, 0, 1, 1, 1], inn: [
    `Kasper kom med tallene. Han hadde ringt kommunen. Oppussingen av aulaen har et budsjett på 4 200 000 kroner, og 100 000 av dem er satt av til utsmykning. Så hadde han spurt en malermester, en konservator og en snekker.`,
    { f: H.liggende([["A: male over", 60000, FARGE.graa], ["B: rengjøre og la stå", 35000, FARGE.bla], ["C: B pluss skilt og nettside", 83000, FARGE.gronn], ["D: dekke med lettvegg", 110000, FARGE.oransje]], { enhet: " kr", nb: 270 }), t: "Fire alternativer for veggen. Rammen for utsmykning er 100 000 kroner (laget for øving)." },
    { tenk: "Hvilket alternativ sprekker rammen, og med hvor mye? Hvor stor del av hele oppussingen er 83 000 kroner?", svar: "D sprekker rammen med 10 000 kroner. 83 000 : 4 200 000 ≈ 0,02, altså omtrent 2 prosent." },
    `Et **budsjett** er en plan for penger inn og penger ut. Et **regnskap** viser hva som faktisk skjedde. Det gjelder en kommune, og det gjelder deg. Et tall alene sier lite. *83 000 kroner* høres mye ut. Delt på 312 elever er det 266 kroner per elev, og hvis skiltet står i tjue år, er det 13 kroner i året. *60 000 for å male over* høres rimelig ut, helt til man legger ved at det ikke kan angres.

    ### Ditt eget budsjett
    Kasper vasker båter for naboen. Han er 13 år og kan ha lett arbeid: høyst to timer på en skoledag og høyst tolv timer i en skoleuke, og foreldrene må si ja skriftlig. Alle som arbeider, har rett til en skriftlig **arbeidskontrakt**.`,
    { tab: [["Kaspers måned", "Inn", "Ut"], ["Lønn: 10 timer à 120 kr", "1200", ""], ["Lommepenger", "300", ""], ["Mobil og strømming (*fast*)", "", "249"], ["Fotballag, delt på måneder (*fast*)", "", "250"], ["Mat ute (*variabel*)", "", "380"], ["Spill og annet (*variabel*)", "", "221"], ["**Sum**", "**1500**", "**1100**"]], t: "Det er 400 kroner igjen. De går til en **buffer**, penger til noe uventet, og til en sykkel." },
    `**Faste utgifter** er omtrent like store hver måned. **Variable utgifter** kan du styre fra dag til dag. Vil du spare, er det fristende å se på de store innkjøpene. Ofte er det de små faste som betyr mest: 249 kroner i måneden er nesten 3000 i året.

    ### Prisen på penger
    Når du låner, betaler du tilbake lånet i biter, **avdrag**, og i tillegg **rente**, som er prisen for å bruke andres penger. Under 18 år kan du ikke ta opp lån eller kjøpe på kreditt. Reklamen begynner likevel lenge før.`,
    { eks: "En telefon koster 6000 kroner. Butikken tilbyr 299 kroner i måneden i 24 måneder. Hva koster det å vente med å betale?", los: ["*Samlet pris:* 299 · 24 = 7176 kroner.", "*Ekstra:* 7176 − 6000 = 1176 kroner, altså nesten 20 prosent mer.", "*Alternativ:* Legger du av 299 kroner i måneden, har du 6000 kroner etter litt over 20 måneder. Da eier du telefonen, og du kan ombestemme deg underveis.", "*Svar:* Avbetaling gir deg telefonen nå og regningen lenge etter at den er sprukket."], navn: "Kjøp nå, betal lenge" },
    `### 1800 kroner i 1957
    I kontrakten fra 1957 sto det at Aslaug Teistnes skulle ha 1800 kroner for maleriet. Var det mye? Priser stiger over tid. Det kalles **inflasjon**, og det måles med **konsumprisindeksen** (KPI). SSB følger prisen på varer og tjenester folk flest bruker penger på, og setter ett år til 100.`,
    { f: F.utvikling([[1957, 5.6], [1970, 9.3], [1980, 20.8], [1990, 43.5], [2000, 54.8], [2010, 66.9], [2020, 81.5], [2025, 100]], { navn: "", h: 220 }), t: "Konsumprisindeksen, 2025 = 100. Det som kostet 5,60 kroner i 1957, kostet 100 kroner i 2025. Kilde: SSB." },
    { eks: "Hvor mye er 1800 kroner fra 1957 i 2025-kroner?", los: ["Indeksen var 5,6 i 1957 og 100 i 2025.", "Prisene er altså 100 : 5,6 ≈ 17,9 ganger så høye.", "1800 · 17,9 ≈ 32 000 kroner.", "*Vurder:* Det er for en hel sommers arbeid med 33 kvadratmeter maling. Hun fikk heller ikke betalt for malingen selv."], navn: "Regn om" },
    `Stiger lønna mer enn prisene, øker **kjøpekraften**. Stiger prisene mest, får du mindre for lønna, selv om det står et høyere tall på lønnsslippen. I november 2026 var prisene 3,3 prosent høyere enn ett år før.

    ### Penger og et godt liv
    **Levestandard** er hva du har råd til. **Livskvalitet** er hvordan du har det. SSB spør folk hvert år hvor fornøyd de er, fra 0 til 10:`,
    { tab: [["Hvor fornøyd er du med …", "Lavest inntekt", "Høyest inntekt"], ["livet alt i alt", "6,4", "7,4"], ["økonomien din", "4,7", "7,2"], ["vennene dine", "7,1", "7,7"]], t: "Voksne i Norge i 2026. Den fjerdedelen som har lavest inntekt i husholdningen, og den som har høyest. Kilde: SSB." },
    `Dårlig råd gjør livet vanskeligere, og det er ikke noe å skamme seg over. Forskjellen er stor når folk vurderer økonomien sin. Den er mye mindre når de vurderer hele livet, og minst når de tenker på vennene. Arbeid gir dessuten mer enn lønn: noe å gå til, noen å kjenne og følelsen av å være til nytte. Men for mye arbeid tar tid fra det pengene skulle brukes til.

    **Forbruket** ditt når også andre. Det du kjøper, gir noen arbeid. Det du lar være å kjøpe, sender også et signal. En jakke som brukes i fem år, koster en femdel så mye per år som en som brukes i ett.`,
    { feil: "«De som er rikest, er lykkeligst. Det viser jo tabellen.»", rett: "Tabellen viser en *sammenheng*, ikke en *årsak*, og bare i gjennomsnitt. Det kan være at penger gir trygghet. Det kan også være at folk med god helse både tjener mer og har det bedre. Mange med lav inntekt er svært fornøyde, og mange med høy er det ikke." },
    { regel: "Budsjettet er planen, regnskapet er det som skjedde. Se på hva noe koster til sammen, og per år. Regn alltid ut hva avbetaling egentlig koster. Penger betyr mest for livskvaliteten når man har for lite av dem." }
  ], oppg: [
    { grad: 1, sp: "Fast eller variabel utgift? a) mobilabonnement b) kino c) busskort d) gave til en venn", svar: "a) fast, b) variabel, c) fast, d) variabel" },
    { grad: 2, sp: "Kasper vil ha en sykkel til 5200 kroner. Han har 1200 fra før og legger av 400 i måneden. a) Hvor lenge må han spare? b) Hva om han halverer det han bruker på mat ute?", svar: "a) (5200 − 1200) : 400 = 10 måneder. b) Han sparer 190 kroner mer, altså 590 i måneden. 4000 : 590 ≈ 6,8, altså 7 måneder." },
    { grad: 3, sp: "Lønna til en sykepleier steg fra 550 000 til 566 500 kroner på ett år. Prisene steg 3,3 prosent samme år. Hva skjedde med kjøpekraften?", svar: "Lønna steg 16 500 kroner, og 16 500 : 550 000 = 3 prosent. Prisene steg 3,3 prosent, altså litt mer. Kjøpekraften gikk litt ned, selv om lønna gikk opp." },
    { grad: 4, sp: "Lag et budsjett for en klassetur for 25 elever med to overnattinger. Ta med fem utgifter, en buffer og en plan for hvordan alle kan være med uansett råd.", svar: "Et godt svar har rimelige tall for transport, overnatting, mat, aktivitet og utstyr, summer som stemmer, en buffer på 5–10 prosent og en inntektsplan. For at alle skal være med, kan klassen tjene pengene sammen, og ingen blir bedt om å si fra foran andre at de mangler penger. Grunnskolen skal være gratis, så man kan ikke kreve betaling." },
    { grad: 5, sp: "Kommunen har 83 000 kroner. De kan brukes på skilt og nettside til maleriet, eller på åtte skoleturer for elever med dårlig råd. Hva bør de velge? Drøft med begrepene *levestandard*, *livskvalitet* og *fellesskap*. Hva bør kommunen vite før den bestemmer?", svar: "Et godt svar veier varig nytte for mange mot stor nytte for noen få, og sier hva som teller mest og hvorfor. Det spør også om pengene virkelig kan flyttes fra utsmykning til turer, hvor mange som får nytte, og om det finnes andre måter å betale på. Begge konklusjoner kan være gode." },
    { grad: 2, sp: "En storpakke på 750 gram koster 90 kroner. En liten på 200 gram koster 28. a) Hva er kiloprisen på hver? b) Når kan det likevel være lurt å kjøpe den lille?", svar: "a) 90 : 0,75 = 120 kr per kilo. 28 : 0,2 = 140 kr per kilo. b) Når du ikke rekker å spise opp den store, eller ikke har 90 kroner nå." }
  ] },
  /* ---------- 6C ---------- */
  { navn: "Feil gutt", ferd: ["sf8-spor"], km: "KM14709", antall: [1, 1, 1, 1, 0], inn: [
    `Tirsdag 10. november, dagen etter sprayingen, la noen ut et bilde av en gutt i niende klasse. «Det er han som gjorde det», sto det. Bildet var fra en fotballkamp. Før kvelden var omme, var det delt 340 ganger, også av voksne.

    Det var feil gutt. Den som hadde gjort det, meldte seg neste dag. Den opprinnelige posten ble slettet. De 340 andre ble ikke det.`,
    { tenk: "Du sender et bilde til 4 venner. Hver av dem sender det til 4 nye, som sender det til 4 nye. Hvor mange har fått det da? Hvor mange av dem kan du be om å slette det?", svar: "4 + 16 + 64 = 84. Du vet bare hvem de 4 første er. Resten må du be de første om å spørre, og de vet heller ikke alt." },
    `### Spor du ser, og spor du ikke ser
    **Digitale spor** er opplysninger som blir igjen etter deg. Noen legger du igjen med vilje, som bilder og kommentarer. Andre samles inn mens du gjør noe annet.`,
    { tab: [["En skoledag", "Sporet"], ["07.40 Du slår av vekkingen", "Når du sto opp"], ["08.05 Du går på bussen med mobilbillett", "Hvor du er, og hvor du skal"], ["12.10 Du betaler med kort", "Hva, hvor og hvor mye"], ["15.30 Du ser 40 korte videoer", "Hvor mange sekunder du så på hver av dem"], ["20.00 Du tar et bilde", "Tid, sted og telefon ligger i bildefilen"], ["23.50 Du leser en siste melding", "Når du sovnet, sånn omtrent"]], t: "Hvert spor er lite. Lagt sammen er de en dagbok du ikke har skrevet." },
    `Opplysninger om en fil, som tid og sted for et bilde, kalles **metadata**. Når noen setter sammen sporene for å gjette hvem du er og hva du kommer til å gjøre, kalles det **profilering**. Slik får du reklame for det du nesten har lyst på.

    ### Kan man ikke bare fjerne navnet?
    I januar 2018 oppdaget en australsk student noe rart på et kart fra treningsappen Strava. Kartet viste over en milliard økter uten navn. Midt i ørkenen i Syria og Afghanistan lyste det små, regelmessige runder. Det var soldater som jogget rundt baser som skulle være hemmelige.

    I 2020 kjøpte NRK posisjonsdata fra 140 000 mobiler i Norge for 35 000 kroner. Det sto ingen navn der heller. Men en telefon som ligger på samme adresse hver natt og på samme jobb hver dag, tilhører noen, og journalistene fant ut hvem mange av dem var. Dataene kom fra vanlige apper.

    Å **anonymisere** er å fjerne alt som kan vise hvem opplysningene gjelder. De to eksemplene viser at det er mye vanskeligere enn å stryke et navn.`,
    `### Personvern: dine opplysninger
    En **personopplysning** er alt som kan knyttes til deg: navn, bilde, adresse, posisjon, stemme. **Personvern** er retten til å ha kontroll over dem. Reglene gjelder i hele EU og EØS. Du har rett til

    - **innsyn**: å få vite hva en bedrift har lagret om deg
    - **retting**: å få endret det som er feil
    - **sletting**: å få fjernet det de ikke lenger trenger eller har lov til å ha

    Fra du er 13, kan du selv si ja til at mange nettjenester bruker opplysninger om deg. **Datatilsynet** passer på at reglene følges. I desember 2026 fikk Stortinget et lovforslag om aldersgrense for sosiale medier, fra det året man fyller 16. Etter forslaget er det selskapene som må kontrollere alderen. Det er ikke vedtatt, så sjekk hva som gjelder når du leser dette.

    ### Bilder av andre
    Et bilde av en person kan som hovedregel ikke deles uten at den som er på bildet, har sagt ja. Unntakene er for eksempel når bildet har allmenn interesse, eller når det viser folketog og forsamlinger. Er noen bildet av i en sårbar situasjon, er det enda strengere, og det kan være straffbart.

    Gutten i niende fikk hjelp av tjenesten **slettmeg.no**, som gir gratis råd om å få ting fjernet fra nettet. Rektor skrev til alle foresatte at det var feil gutt. Fire av dem som hadde delt, sa unnskyld. Han la merke til tallet.`,
    `### Opphavsrett: det du lager
    **Opphavsrett** er noe annet enn personvern. Den handler om det du *lager*. Et skapende verk, som en tekst, en sang, et bilde eller et spill, kalles et **åndsverk**. Den som har laget det, bestemmer om det skal kopieres og deles, og har krav på å bli nevnt med navn. Vernet varer i 70 år etter utgangen av året opphaveren døde. Så **faller verket i det fri**, og alle kan bruke det.

    Du kan sitere et lite utdrag i din egen tekst når du oppgir kilden. Det kalles **sitatrett**. Du kan også lenke fritt. Men en hel sang i din egen film krever avtale.`,
    { tab: [["", "Personvern", "Opphavsrett"], ["Beskytter", "opplysninger om deg", "det du har laget"], ["Hvem har retten?", "den det gjelder", "den som har skapt verket"], ["Eksempel", "et bilde *av* deg", "et bilde du har *tatt*"], ["Når tar det slutt?", "gjelder først og fremst levende personer", "70 år etter dødsåret"]], t: "Et bilde kan ha begge deler. Fotografen har opphavsretten, og den som er på bildet, har personvernet." },
    `### Den som hadde retten
    Ylva ville ha bilde av maleriet på første side i uttalelsen, og på en nettside etterpå. «Hvem må vi spørre?» sa hun.

    Maleriet er et åndsverk. Er kunstneren død, eier arvingene hennes retten i 70 år. Er hun i live, eier hun den selv. Klassen måtte altså finne ut akkurat det kommunen hadde gjettet på.

    Idris søkte. *Aslaug Teistnes, født 1934.* En utstilling i Bergen i 1998. En hilsen fra et kor til et medlem som fylte 90, i 2024. Et nummer i telefonkatalogen. Det tok fire minutter.

    «Hun lever», sa han. Og litt etter: «Det er litt ekkelt at det var så lett.»

    De ringte ikke med en gang. De ble enige om hva de skulle spørre om, og at det første spørsmålet skulle være om hun ville snakke med dem i det hele tatt.`,
    { regel: "Tenk før du deler: Har jeg laget det, og er det noen på det? Personvern gjelder opplysninger om deg, opphavsrett gjelder det du lager. Du har rett til innsyn, retting og sletting. Det sikreste sporet er det du ikke legger igjen." }
  ], oppg: [
    { grad: 1, sp: "Legger du igjen sporet med vilje, eller samles det inn i bakgrunnen? a) Du kommenterer en video. b) Telefonen lagrer hvor du har vært. c) Du fyller ut adressen i en nettbutikk. d) Bildet får med tidspunktet.", svar: "a) med vilje, b) i bakgrunnen, c) med vilje, d) i bakgrunnen" },
    { grad: 2, sp: "Aslaug Teistnes er født i 1934 og lever. Tenk deg at hun dør i 2030. Fra hvilket år kan alle bruke maleriet hennes fritt?", svar: "Fra 1. januar 2101. Vernet varer i 70 år etter utgangen av dødsåret: 2030 + 70 = 2100, og det faller i det fri ved årsskiftet etter." },
    { grad: 3, sp: "Skriv e-posten du ville ha sendt til en app du ikke bruker lenger. Bruk to av de tre rettighetene, og be om svar.", svar: "For eksempel: «Hei. Jeg har hatt en konto hos dere med denne adressen. Jeg ber om innsyn i hvilke opplysninger dere har om meg, og hvem dere har delt dem med. Deretter ber jeg om at kontoen og alle opplysningene slettes. Jeg ber om svar innen en måned.»" },
    { grad: 4, sp: "En venn sier: «Jeg har ingenting å skjule, så jeg bryr meg ikke om sporene.» Skriv et svar med to argumenter. Bruk minst ett av eksemplene i teksten.", svar: "Et godt svar kan si at det ikke handler om å skjule noe galt, men om å bestemme selv. Opplysninger kan bli brukt på måter ingen tenkte på, slik joggeturene avslørte baser. Andre kan kjenne deg igjen selv uten navn, som i NRK-saken. Og det som er ufarlig i dag, kan bety noe når du søker jobb." },
    { grad: 5, sp: "Den som la ut bildet av feil gutt, mente å hjelpe. Hva burde hver av disse ha gjort: den som la det ut, de som så det, skolen og plattformen? Hvem har størst ansvar, og hvorfor?", svar: "Et godt svar går gjennom alle fire. Den som la det ut, kunne ha gått til skolen eller politiet i stedet. De som så det, kunne latt være å dele, si ifra og rapportere. Skolen måtte rette opp raskt og følge opp gutten. Plattformen burde fjerne raskt når noen melder. Svaret begrunner hvem som hadde mest makt og kunnskap, og merker seg at selv om det hadde vært riktig gutt, var det galt å henge ham ut." }
  ] },
  /* ---------- 6D ---------- */
  { navn: "Det hun malte", km: "KM14712 KM14700 KM14701", inn: [
    `Fredag 20. november satt tre elever, én lærer og én farmor i en stue i Bergen. Aslaug Teistnes var 92 år og hadde satt fram sju kopper, i tilfelle.

    «Kommunen har ikke ringt meg siden 1957», sa hun. «Hva har de gjort nå?»

    Hun hadde tatt vare på en mappe. Øverst lå en gjennomslagskopi på tynt papir, laget med blåpapir da hun skrev brevet på maskin.`,
    { f: F.kilde("Bergen, 2. september 1957\n\nTil formannen i Alkevåg\n\nAlkevåg Avis skriver at mitt bilde er en verdig fremstilling av byens velgjører, og at havnen til høyre ligger ved Middelhavet. Begge deler er galt.\n\nDe ba om en helt. Jeg malte en regnskapsbok. Hva som står i den, kan enhver lese som henter en stige.\n\nJeg ber om at dette brev blir opplest for skolestyret.\n\nAslaug Teistnes", { slag: "brev", tittel: "Gjennomslag av brev", hvem: "Aslaug Teistnes", naar: "2. september 1957", tenkt: true }) },
    `Ingen sa noe på en stund. Så lente farmor Bjørg seg fram. «Var du der? På åpningen?»

    «Jeg sto i gangen, ved døra», sa Aslaug. «Jeg hadde rettet på noe samme morgen, og jeg hadde maling på skoene. Ingen ba meg inn i salen. Jeg gikk før kaffen.»

    Farmor så på Kasper med et blikk han kom til å få høre om i mange år.`,
    `### To kilder som hadde rett
    Journalisten satt i salen og skrev at kunstneren ikke var til stede. Der inne var hun heller ikke. Bjørg sto bakerst i barnekoret og så ut i gangen. Begge fortalte det de så. Ingen av dem løy, og ingen av dem hadde sett alt. Det trengtes en tredje kilde for å få de to til å passe sammen, slik figuren i kapittel 1 spurte etter.

    ### Hva kan vi stole på?
    Idris hadde forberedt seg. «Mente du allerede i 1957 at bildet skulle avsløre ham? Eller er det noe du synes nå?»

    «Det var et frekt spørsmål», sa Aslaug, og så fornøyd ut. «Brevet er fra 1957. Der står det jeg mente da. Det jeg sier i dag, må dere ta for det det er. Jeg har hatt 69 år på meg til å gjøre meg klokere enn jeg var.»`,
    { tab: [["", "Brevet fra 1957", "Samtalen i 2026"], ["Nær i tid?", "Ni dager etter åpningen", "69 år etter"], ["Kan hun ha glemt?", "Nei", "Ja"], ["Kan hun ha pyntet på det?", "Ja, hun var sint", "Ja, hun vet hva som skjedde siden"], ["Kan vi spørre om mer?", "Nei", "Ja, og det gjorde de"]], t: "Samme person, to kilder. Brevet er sterkest om hva hun mente da. Samtalen kan forklare det brevet ikke sier." },
    `Hun fortalte at familien til Rafn hadde lånt henne regnskapsboka i 1957, så hun skulle få *håndskriften* riktig. De hadde visst ikke åpnet den på en stund.

    «Hvorfor har alle på bildet samme hudfarge?» spurte Ylva.

    «Så ingen skulle se det for fort», sa Aslaug. Hun tenkte seg om. «Eller fordi jeg var tom for alt annet enn oker. Jeg husker faktisk ikke.»

    «Og gutten? Hvorfor ser han på oss?»

    «En måtte jo gjøre det.»`,
    `### Med lift
    Mandag 23. november fikk vaktmesteren låne en lift av byggefirmaet. To og to ble de heist opp, åtte meter fra døra og tre meter over scenen, til de hadde den malte boka rett foran seg. Bokstavene var tre millimeter høye.`,
    { f: H.hovedbok(H.BOK41.map((r, i) => i === 2 ? ["3 Marts", "1 Dreng, omtr. 12 Aar. Hans Navn?", ""] : r), { tittel: "Skibet Haabet. Min Andeel 1/8", side: "Side 41", malt: true, lys: 2 }), t: "Boka slik den er malt på veggen i 1957. Bla tilbake til side 41 i kapittel 3 og sammenlign." },
    `Hun hadde kopiert siden, linje for linje. Bare ett sted hadde hun forandret noe. Der Rafn førte opp prisen på gutten, har hun strøket beløpet. I stedet står det et spørsmål.`,
    { f: vegg({ lys: [2, 4] }), t: "Rafn ser bort fra havna. Gutten ser på oss." },
    `Alle andre på bildet ser på Rafn. Han ser den andre veien, vekk fra havna, og boka ligger åpen foran ham. Maleriet hadde vært en anklage hele tiden. Det hang bare så høyt at ingen kunne lese det, og avisa hadde fortalt alle hva de skulle se.

    Ylva sto lenge i liften. Hun hadde villet male over bildet i sju uker. «Det blir jo som å gjøre det en gang til», sa hun.

    ### Uttalelsen
    De skrev til onsdag kveld. Klassen ble ikke enige, og det står der også. Torsdag 26. november, én dag før fristen, sendte de den.`,
    { les: "Høringsuttalelse om veggmaleriet i aulaen", tekst: `**Vi mener at maleriet bør rengjøres, bli stående og få skilt og nettside (alternativ C, 83 000 kroner).** 17 av 25 i klassen står bak dette. 5 vil dekke det til, og 3 vil male over.

      *Hva maleriet er.* Kommunen kaller motivet gammeldags. Skolestyret kalte det i 1957 en hyllest. Begge deler er feil. Boka på bildet gjengir side 41 i regnskapet til Engelbret Rafn, der han fører inn salget av to mennesker på St. Croix 3. mars 1788. Kunstneren skrev til kommunen om dette 2. september 1957. Brevet ble ikke besvart. Kopi er vedlagt.

      *Det sterkeste argumentet mot oss* er at noen må sitte under dette bildet hver dag. Et bilde av slaveri kan gjøre vondt, og ingen har valgt å ha det på skolen sin. Det tar vi på alvor. Uten forklaring mener vi at det ikke bør henge der. Derfor er skiltet ikke pynt, men en betingelse. Vi foreslår også at ingen skal måtte ha eksamen i aulaen hvis de ikke vil.

      *Kostnaden.* Forslaget er 17 000 kroner under rammen. Det er 23 000 dyrere enn å male over. Å male over er til gjengjeld det eneste alternativet som ikke kan angres.

      *Kunstneren* er i live. Åndsverkloven § 109 krever at hun varsles hvis bildet skal ødelegges. Hun har sagt at hun helst vil at det blir stående, men at «det er deres vegg nå».

      *Det vi ikke vet.* Vi vet ikke hva kvinnen og gutten het. Vi vet ikke om Rafn angret da han talte om frihet i 1814. Og vi har ikke spurt noen på St. Croix. Det burde vi ha gjort. Vi har skrevet til biblioteket i Christiansted og sender svaret videre hvis det kommer.

      *Klasse 8B, Alkevåg ungdomsskole*` },
    `### Onsdag 16. desember
    Publikumsbenkene i kommunestyresalen er vanligvis tomme. Denne kvelden var det folk langs veggene. Fire grupper skulle stemme, og alle hadde begrunnelsen klar.`,
    { tab: [["Gruppe", "Stemte for", "Begrunnelse"], ["1 (11)", "dekke til (D)", "Elever skal slippe å ha dette over seg. Bildet blir bevart bak veggen"], ["2 (8)", "skilt (C)", "Bildet er en del av byens historie, og nå vet vi hvilken"], ["3 (5)", "skilt (C)", "Kunstneren skal få det svaret hun ikke fikk"], ["4 (3)", "skilt (C)", "Ville først male over fordi det var enklest, men C holder seg under rammen"]], t: "Tallet i parentes er antall medlemmer i gruppen, til sammen 27. Bokstavene C og D er alternativene (laget for øving)." },
    `Alle fire bygget på de samme fakta. Den største gruppen la mest vekt på elevene som skal sitte der, de tre andre på historien, på en gammel urett og på penger. Det er slik det ser ut når folk med makt er uenige på en skikkelig måte. Ingen av dem foreslo lenger å male over.

    Alternativ C fikk 16 stemmer, D fikk 11.

    Vedtaket er ikke en fasit. Et annet kommunestyre med de samme opplysningene kunne ha stemt motsatt, og også hatt gode grunner. Fasiten i denne boka er ikke hva man bør mene om veggen. Den er hva man bør vite før man mener det.

    Etterpå, i trappa, spurte Kasper om de hadde vunnet.

    «Vi ble lest», sa Idris. «Det er mer enn hun ble.»

    Ylva hadde fått oppgaven med å skrive forslag til tekst på skiltet. Hun hadde kommet til den siste setningen: *Navnet på gutten er ikke kjent.* Under hadde hun latt det stå en tom linje, i tilfelle.`,
    { snakk: "Var du enig med klassen? Hvilket argument fra dem som ville dekke til bildet, er vanskeligst å svare på? Finnes det en vegg, en statue, et gatenavn eller en sang der du bor, som du aldri har spurt om?" },
    `### Test deg selv
    Oppgavene under er blandet fra hele boka.`
  ], oppg: [
    { grad: 1, sp: "Hvilket kapittel hører ordet til, og hva betyr det? a) problemstilling b) menneskerett c) koloni d) klima e) anke f) samtykke", svar: "a) Kapittel 1: spørsmålet en undersøkelse skal svare på. b) Kapittel 2: en rett alle har fordi de er mennesker. c) Kapittel 3: et område styrt av en annen stat. d) Kapittel 4: vanlig vær over minst tretti år. e) Kapittel 5: å få en dom prøvd i en høyere domstol. f) Kapittel 6: et frivillig ja." },
    { grad: 1, sp: "Sett i rekkefølge: a) stemmerett for alle kvinner i Norge b) Grunnloven c) den franske revolusjonen d) slaveriet på St. Croix blir opphevet e) folketrygden", svar: "c) 1789, b) 1814, d) 1848, a) 1913, e) 1967" },
    { grad: 2, sp: "Stemte flertallet i kommunestyret for det som var dyrest? Hvor mange kroner ble igjen av rammen? Hvor mange stemmer mer enn nødvendig fikk forslaget?", svar: "Nei, D var dyrest. 100 000 − 83 000 = 17 000 kroner ble igjen. 14 stemmer er flertall av 27, så C fikk 2 mer enn nødvendig." },
    { grad: 2, sp: "Avisa fra 1957 og farmor Bjørg var uenige. Forklar med egne ord hvordan begge kunne ha rett.", svar: "Kunstneren sto i gangen ved døra. Journalisten så bare hvem som var i salen, og Bjørg så ut gjennom døra. Begge beskrev det de så." },
    { grad: 3, sp: "Finn en årsak, en utløsende hendelse og en konsekvens på kort og på lang sikt for *enten* den amerikanske revolusjonen *eller* streiken til fyrstikkarbeiderne.", svar: "For eksempel fyrstikkarbeiderne i 1889: Årsaken var lav lønn, bøter og farlig fosfor. Den utløsende hendelsen var at lønna ble satt ned. På kort sikt ble det streik og innsamling, uten at de fikk alt de krevde. På lang sikt fikk Norge en lov om arbeidervern i 1892, og flere kvinner organiserte seg. Den amerikanske: Skatter uten stemmerett, skudd ved Lexington i 1775, krig på kort sikt, og en grunnlov andre land lærte av, på lang sikt." },
    { grad: 3, sp: "Vis hvordan natur, teknologi og politikk virket sammen da Norge ble et industriland. Bruk minst ett eksempel fra kapittel 3 eller 4.", svar: "For eksempel: Fossene ga naturlig vannkraft. Turbiner og kraftlinjer gjorde det mulig å lage strøm av den. Stortinget bestemte med konsesjonslovene at kraftverkene etter en tid skulle tilfalle staten. Dermed kom det industri til fjordbygdene, og mye av verdien ble i landet." },
    { grad: 4, sp: "Les uttalelsen en gang til. Finn a) påstanden, b) det sterkeste belegget, c) hvor de gir motsiden sitt beste argument, d) noe de innrømmer at de ikke vet, og e) en svakhet du ville ha påpekt.", svar: "a) At maleriet bør stå og få skilt og nettside. b) For eksempel at boka gjengir side 41, eller brevet fra 1957. c) Avsnittet om dem som må sitte under bildet hver dag. d) Navnene, om Rafn angret, og hva folk på St. Croix mener. e) For eksempel at bare 25 elever har stemt, at de ikke har spurt de som vil bruke aulaen senere, eller at de ikke forklarer hva som skal stå på skiltet." },
    { grad: 4, sp: "Skriv teksten til skiltet. Høyst 120 ord. Den skal fortelle om Rafn, kunstneren, kvinnen og gutten, og den skal ikke si noe vi ikke vet.", svar: "Et godt svar skiller mellom det kilden viser, og det som er tolkning. Det nevner side 41 med dato, gaven til skolen, brevet fra 1957 og at navnene ikke er kjent. Det kaller kvinnen og gutten mennesker, ikke bare «slaver». Det bruker ikke ord som «sikkert» og «selvfølgelig»." },
    { grad: 5, sp: "Skriv den beste uttalelsen du kan for et annet alternativ enn klassens: male over, bare rengjøre eller dekke til. Bruk belegg fra minst tre kapitler.", svar: "Et godt svar har en klar påstand, bruker kilder og tall fra boka, gir klassens syn det beste argumentet og sier hva som veier tyngst. For å dekke til kan man bruke hensynet til elevene, at bildet blir bevart og kan vises fram i undervisning, og at 10 000 kroner over rammen er lite av 4,2 millioner." },
    { grad: 5, sp: "Aslaug Teistnes sa: «Jeg har hatt 69 år på meg til å gjøre meg klokere enn jeg var.» Forklar hva dette betyr for alle som bruker intervjuer som kilde. Finn deretter noe *du* mener i dag, som du tror du vil huske annerledes om ti år.", svar: "Et godt svar sier at minner blir formet av det som har hendt siden, og at folk ofte husker seg selv som klokere, modigere eller mer sikre enn de var. Derfor bør intervjuer sammenlignes med kilder fra tiden. De er likevel verdifulle, for de kan forklare og svare på spørsmål. Den andre delen er eget svar." }
  ] }
  ],
  sam: ["Identitet er både hvordan du ser deg selv, og hvordan andre ser deg. Den har mange deler og endrer seg.", "Stereotypi, fordom og diskriminering henger sammen. Mangfold gir både muligheter og uenighet.", "Samtykke er et frivillig ja. Blir du utsatt for noe, er det ikke din feil, og det finnes hjelp på 116 111.", "Et budsjett er en plan, et regnskap er det som skjedde. Inflasjon gjør penger mindre verdt over tid.", "Levestandard er hva du har råd til, livskvalitet hvordan du har det.", "Digitale spor kan settes sammen til et bilde av deg. Du har rett til innsyn, retting og sletting.", "Personvern gjelder opplysninger om deg. Opphavsrett gjelder det du har laget, og varer i 70 år etter dødsåret.", "En god mening bygger på kilder, veier motargumentene og sier hva den ikke vet."],
  samf: `<div style="display:grid;gap:.6em;width:100%;max-height:none">${vegg()}${aarene()}</div>`
}
]];
}
