/* Norsk VG2, kapittel 6: Holberg, essayet, fagsamtalen og presentasjonen (l12-holberg, l12-fagsamtale, s12-diskusjon). Se merknaden øverst i norsk-12.js. */
{
const { under12, kjede12, BLA12, OKER12, ROD12, GRO12, LIL12, GRA12, BRUN12, GULV12, nn, p12, r12, c12, t12, ark12, boks12, avsn12, brev12, merk12, manus12, lag12, funn12, tid12, merket12 } = BOKER["norsk-12"].v;

/* Hvem vet hva? Dramatisk ironi */
const vet12 = (() => {
  const K = [["Nille", ["tror hun er i ferd", "med å bli til stein"], ROD12], ["Montanus", ["vet at det er tull,", "men er stolt av det"], BLA12], ["Salen", ["ser begge, og ser også", "at han ikke ser henne"], GRO12]];
  return ark12(640, 210, K.map(([n, L, f], i) => { const x = 12 + i * 208, h = 96 + i * 38, y = 200 - h; return r12(x, y, 200, h, `color-mix(in srgb,${f} 16%,var(--kort))`, 8, `stroke="${f}" stroke-width="2.4"`) + t12(x + 100, y + 30, n, { s: 20, v: 700, f }) + L.map((l, j) => t12(x + 100, y + 56 + j * 21, l, { s: 17, v: 500 })).join(""); }).join(""), "Tre felt i stigende høyde. Nille tror hun er i ferd med å bli til stein. Montanus vet at det er tull, men er stolt av det. Salen ser begge, og ser også at han ikke ser henne.");
})();

/* Stikkordkortet */
const kort12 = (t, L, f) => boks12(`<p style="margin:0 0 .3em;font-weight:700;color:${f}">${t}</p><ul style="margin:0;padding-left:1.1em">${L.map(l => `<li style="margin:.15em 0">${T(l)}</li>`).join("")}</ul>`, { b: 300 });

(BOKER["norsk-12"].mer = [...(BOKER["norsk-12"].mer || []), () => [{ navn: "Pannekaka", f: lag12(6), laer: ["å forklare hvordan en komedie av Holberg får oss til å le, og hva latteren skal brukes til", "å lese essay, reiseroman og parodi fra 1700-tallet og vurdere hva de sier oss nå", "å bygge et faglig innlegg på belegg fra teksten og tida", "å holde en presentasjon som er laget for øret"],
  inn: [`Tidlig på 1700-tallet kommer en student hjem til landsbyen sin fra København. Han heter Rasmus Berg, men nå vil han kalles Erasmus Montanus. Han kan latin, og han har lært at jorda er rund. Det siste burde han ikke ha sagt høyt. Landsbyen har sett ut av vinduet, og der er jorda *«flak som en Pandekage»*.

Komedien *Erasmus Montanus* ble skrevet omkring 1723 og trykt i 1731. Forfatteren var født i Bergen i 1684 og kom aldri tilbake til Norge etter 1706.`,
    { f: funn12(6, "Erasmus Montanus eller Rasmus Berg", [["Skrevet", "omkring 1723"], ["Av", "Ludvig Holberg (1684–1754), professor i København"], ["Sjanger", "komedie i fem akter"], ["Språk", "dansk, med latin som våpen"], ["Veien hit", "Trykt i 1731, men først spilt i 1747. Mange like eksemplarer kom ut på en gang, og stykket er trykt på nytt utallige ganger siden."]]) },
    `Kapitlet handler om hva latter kan brukes til. Det handler også om deg, for en stor del av norskfaget er muntlig. Du skal lære å diskutere uten å bli en Montanus, og å holde en presentasjon som folk orker å høre på.`],
  del: [
    { navn: "Morlille blir til stein", ferd: ["l12-holberg"], km: "KM14216", inn: [
      `Rasmus er hjemme. Foreldrene, Jeppe og Nille, har spart i årevis for å holde ham i studier. Nå vil han vise hva de har fått for pengene.`,
      { les: "Erasmus Montanus, andre akt (utdrag)", av: "Ludvig Holberg, trykt 1731", tekst: `**MONTANUS:** Morlille, jeg vil giøre jer til en Steen.

**NILLE:** Ja Snak, det er end meere konstigt.

**MONTANUS:** Nu skal I faa det at høre. En Steen kand ikke flyve.

**NILLE:** Ney det er vist nok, undtagen man kaster den.

**MONTANUS:** I kand ikke flyve.

**NILLE:** Det er og sant.

**MONTANUS:** Ergo, er Morlille en Steen? *(Nille græder.)* Hvorfor græder Moorlille?

**NILLE:** Ach jeg er saa bange, at jeg blir til Steen, mine Been begynder alt at blive kolde.` },
      `Han gjør henne til menneske igjen med samme metode: En stein kan ikke snakke, Morlille kan snakke, *ergo* er hun ingen stein. Nille er lettet: *«Ach det giorde got, nu kommer jeg mig igien.»*

### Tre ting å le av

Du ler antakelig først av Nille. Så bør du le av Montanus. Beviset hans er nemlig feil. At to ting har én egenskap felles, gjør dem ikke til det samme. En sykkel kan heller ikke fly. Han bruker et logisk skjema uten å bry seg om det er sant, og han velger moren sin som øvingsdukke.

Og se en gang til på replikken *«undtagen man kaster den»*. Den ulærde bondekona har akkurat kommet med den eneste gode innvendingen i hele scenen. Studenten går rett forbi den. Den tredje tingen å le av er altså at han kan alt om å diskutere og ikke hører etter.`,
      { f: vet12, t: "*Dramatisk ironi*: Publikum vet mer enn personene på scenen. Jo mer noen mangler, jo morsommere blir det, og jo mer kan det gjøre vondt." },
      `### Karakterkomedien

Holberg skrev over tretti komedier, de fleste på noen få år i 1720-årene. Da åpnet det et teater i København der man spilte på dansk, og plutselig var det bruk for stykker folk kunne forstå. Mange av dem er *karakterkomedier*: Hovedpersonen har én feil, og den er forstørret til vi ler.`,
      { tab: [["Komedie", "Hovedperson", "Feilen"], ["*Den politiske Kandestøber*", "Herman, håndverker", "tror han kan styre byen"], ["*Jean de France*", "Hans Frandsen", "vil være fransk i hver setning"], ["*Den Stundesløse*", "Vielgeschrey", "har det travelt uten å gjøre noe"], ["*Jeppe paa Bierget*", "Jeppe, bonde", "drikker, og blir grusom når han får makt"], ["*Erasmus Montanus*", "Rasmus, student", "vil ha rett mer enn han vil ha venner"]] },
      `Typene står stille. De lærer sjelden noe av seg selv, og derfor må handlingen lære dem det. Ofte brukes *forkledning og forveksling*: I *Den politiske Kandestøber* kommer to menn forkledd fra rådhuset og hilser håndverkeren som borgermester. I *Jeppe* våkner bonden i baronens seng. *Språkkomikk* finnes i nesten alle stykkene. Per Degn i landsbyen skal forklare faren latinen i et brev fra Rasmus. Han kan ikke latin, så han forklarer likevel.`,
      `### Hvem har rett?

Lettest hadde det vært hvis landsbyen var dum og studenten klok, eller omvendt. Holberg gjør det vanskeligere. Montanus har rett om jorda. Men han har rett på en måte som gjør at ingen vil høre på ham. Landsbyen tar feil, men den er vennlig, i alle fall til noen utfordrer den. Da vil både degnen, fogden og svigerfaren ha ham bort, og fogden argumenterer med at han må tro *«mine egne Øyne»*.

Til slutt lurer en løytnant Montanus til å bli soldat, med et like falskt bevis som det om steinen. Han får juling av korporalen til han gir seg. *«Jorden er saa flack, som en Pandekage»*, sier han. Først da får han gifte seg.

Er det en lykkelig slutt? Etter reglene for en komedie er det det. Men sannheten har tapt, og det var vold og ikke argumenter som vant. Noen lesere ser stykket som en advarsel mot hovmod. Andre ser det som en advarsel mot flertallet. Du skal få høre fire elever krangle om det i 6C.`,
      { eks: `Forklar hvordan scenen med steinen passer til opplysningstida. Skriv et avsnitt.`, los: [
        `**Tida:** Man skal bruke fornuften og kunnskapen til nytte.`,
        `**Teksten:** Montanus bruker logikken til å skremme moren sin.`,
        `**Sammenhengen:** Holberg ler ikke av kunnskap, men av misbruk av den.`,
        `**Avsnittet:** «Opplysningstida ville bruke kunnskap til å gjøre folk friere. Når Montanus ‘beviser’ at moren er en stein, gjør han det motsatte: Hun blir redd og begynner å fryse på beina. Beviset har riktig form og galt innhold. Slik rammer komedien ikke fornuften, men den som bruker den til å vise seg fram.»`] },
      { feil: `«Holberg vil vise at bønder er dumme.»`, rett: `Nille er lettlurt, men hun er også den eneste som kommer med en god innvending. Og den som blir ydmyket til slutt, er studenten. Holberg ler av flere på en gang. Skriv hvem du mener han ler av i den scenen du bruker, og vis hvorfor.` }
    ], oppg: [
      { grad: 2, sp: `Lag et falskt bevis etter samme mønster som Montanus: *En … kan ikke … Du kan ikke … Ergo …* Forklar deretter hva som er feil med det.`, svar: `For eksempel: En fisk kan ikke stave. Broren min kan ikke stave. Ergo er broren min en fisk. Feilen er at én felles egenskap ikke er nok til at to ting er det samme. Riktig form ville vært: Alle fisker mangler X. Hvis noen har X, er de ikke en fisk.` },
      { grad: 3, sp: `Jeronimus, den kommende svigerfaren, sier: *«der er ikke et Menniske her i Byen, der jo fordømmer saadan Meening»*. Hva slags argument er dette, og hvorfor er det svakt?`, svar: `Han viser til flertallet: Når alle mener det, må det være riktig. Men mange kan ta feil samtidig. Jorda blir ikke flat av at en hel landsby er enige om det. Argumentet sier noe om hva folk tror, og ikke noe om jorda.` },
      { grad: 5, sp: `Drøft på 250–300 ord om *Erasmus Montanus* har en lykkelig slutt. Ta med minst ett sitat, ett moment fra opplysningstida og et motargument mot ditt eget syn.`, svar: `Lykkelig: Konflikten blir løst, han får Lisbed, familien er samlet, og han har lært at man ikke bør ydmyke andre. Det er slik komedier skal slutte. Ulykkelig: «Jorden er saa flack, som en Pandekage» er en løgn som er tvunget fram med stokk. Opplysningstida satte fornuften over makten, og her er det omvendt. Et godt svar velger og nyanserer, for eksempel: Sjangeren gir ham en lykkelig slutt, men Holberg lar publikum betale for den med dårlig samvittighet.` }
    ], antall: [1, 1, 1, 1, 1] },
    { navn: "Fullt hus i hjernen", ferd: [], km: "KM14216", inn: [
      `Da Holberg ble eldre, skrev han korte tekster om alt mellom himmel og jord: bøker, religion, hekser, teater og kjæledyr. Han kalte dem *epistler*, altså brev, men mottakeren er oppdiktet. I dag kaller vi sjangeren *essay*. Et essay prøver ut en tanke. Det har sjelden en konklusjon med to streker under, men det har en stemme.

I 1748 skriver han om boktrykkerkunsten. Først ramser han opp fordelene. Så kommer dette:`,
      { les: "Fra Epistel III", av: "Ludvig Holberg, 1748", tekst: `Derimod kand indvendes, at den Lethed og Magelighed, som Trykken fører med sig, foraarsager adskillige Uleiligheder. Derved bebyrdes Verden med en uhørlig Mængde af unyttige Skrifter, og studerende Folk opfylder deres Hierner med vitløftig Erudition, givende sig hverken Tiid eller Middel til at reflectere paa hvad de læse. […]

Thi, ligesom en kand opfylde sit Huus med saa mange Giester, at han selv ikke faaer Rum til at vende sig, saa kand og en opfylde Hiernen med saa mange fremmede Meeninger, at han intet Rum haver til egne Tanker.` },
      `*Magelighed* er bekvemmelighet, *Uleiligheder* er ulemper, og *vitløftig Erudition* er omfattende lærdom. Resten klarer du. Det er lett å sette inn et annet ord for *Trykken* og få en tekst om i dag. Men vær forsiktig. Holberg bekymrer seg for *for mange bøker*. I dag er det mange som bekymrer seg for *for få*. Likheten ligger ikke i bøkene, men i spørsmålet: Hva skjer med tankene dine når du aldri er alene med dem?

### Relevans må bygges

Et av målene i VG2 er å vurdere hvilken *relevans* eldre tekster har i dag. Det enkleste svaret er «dette er like aktuelt nå», og det er nesten alltid for enkelt. Bruk disse tre leddene i stedet:`,
      { f: kjede12("Slik viser du relevans", [["Likt", "Hvilken tanke|kjenner vi igjen?", BLA12], ["Ulikt", "Hva er annerledes|i tida rundt?", ROD12], ["Derfor", "Hva kan teksten|vise oss likevel?", GRO12]]) },
      { rad: [{ f: boks12(`<p style="margin:0 0 .4em;font-weight:700;color:${ROD12}">For enkelt</p>` + avsn12(`Holberg er like aktuell i dag som i 1748. Også nå får folk for mye informasjon, akkurat som han skriver.`), { b: 300 }) }, { f: boks12(`<p style="margin:0 0 .4em;font-weight:700;color:${GRO12}">Bedre</p>` + avsn12(`Holberg klager over at hodet fylles med «fremmede Meeninger». Han tenker på lærde menn med for mange bøker. I dag gjelder klagen heller varsler enn bøker, og den gjelder alle. Bildet av huset med gjester treffer likevel, fordi det handler om plass og ikke om hva gjestene sier.`), { b: 300 }) }], t: "Samme mening, men bare den til høyre har undersøkt noe." },
      `### En professor tviler på hekser

Husker du Anne Pedersdotter, som ble brent i Bergen i 1590? Omtrent 160 år seinere skriver en mann fra samme by at man har grunn til å tvile på om hekser finnes: *«efterdi de fleeste, som siges at have giort Pagt med Fanden, have været arme Betlere»*. Hvis djevelen ga makt, hvorfor var heksene så fattige? Mange er dessuten falskt anklaget, skriver han, av fiender som ville hevne seg, eller av folk som var ute etter pengene deres.

Se på argumentet. Det er ikke medlidenhet som taler, men regning: Kart og terreng stemmer ikke. Slik ser opplysningstid ut når den virker. Holberg snakker ikke om Anne spesielt, men det er verdt å merke seg hvor langt en tanke kan flytte seg i en by på fire–fem generasjoner.`,
      `### Et hull på Fløyen

I 1741 ga Holberg ut romanen *Niels Klims reise under jorden* på latin, slik at hele Europa kunne lese den. Allerede året etter kom den på dansk. En fattig student fra Bergen firer seg ned i et hull på Fløyen for å utforske det. *«Neppe var jeg kommen ti eller tolv Alen need, førend Rebet gik i tu»*. Han faller gjennom jordskorpa og havner i en verden der trærne går og snakker. I riket Potu kan kvinner og menn få de samme embetene, og den som tenker sakte, regnes som klok. Den raske studenten fra Bergen blir satt til å løpe ærend.

Ved å flytte alt til et fantasiland kunne Holberg stille spørsmål som var farlige hjemme: Hvorfor kan ikke kvinner være dommere? Hvorfor skal alle ha samme tro? Kongen var enevoldig, og det var sensur. Et snakkende tre kan si mer enn en professor. Science fiction og fantasy bruker det samme trikset i dag.`,
      `### Strømpene til Wessel

På 1770-tallet var alvorlige tragedier på moten i København. Folk der døde for ære og kjærlighet, på vers, og med lange ord. Johan Herman Wessel (1742–1785) skrev en slik tragedie i 1772, med den forskjellen at brudgommen mangler strømper. Slik åpner den:`,
      { les: "Kierlighed uden Strømper, åpningen", av: "Johan Herman Wessel, 1772", dikt: true, tekst: `Du aldrig bliver gift, hvis det i Dag ey skeer!
O! alt for fæle Drøm! mig synes, at jeg seer
Endnu den sorte Geist, at jeg ham hører true
Med samme Torden-Røst, – Saa skal jeg aldrig skue
Det Haab opfyldt, hvorpaa jeg byggede saa tryg,
Da paa min Skredders Skiød, med Haanden om hans Ryg, […]` },
      `*Geist* er spøkelse, og *Skiød* er fang. Grete har drømt at hun må gifte seg i dag eller aldri. Verset er akkurat så høytidelig som i en ekte tragedie, og innholdet er akkurat så tåpelig som mulig. Det kalles *parodi*: Man etterligner stilen for å le av den. En parodi krever at publikum kjenner originalen. Derfor eldes den fort. *Kierlighed uden Strømper* har klart seg fordi vi fortsatt møter folk som er mer høytidelige enn saken fortjener.`,
      { gjor: `Finn en stil du kjenner godt: reklame for treningssentre, juryen i en talentkonkurranse, pressemeldinger fra kommunen, hockeykommentatorer.

1. Skriv ned fem kjennetegn på stilen: ordvalg, setningslengde, faste uttrykk.
2. Velg et problem som er altfor lite for stilen, for eksempel en tom melkekartong.
3. Skriv 100 ord.
4. La en annen gjette hvilken stil du har brukt. Klarer de det ikke, må du overdrive mer.`, navn: "Skriv en parodi" }
    ], oppg: [
      { grad: 2, sp: `Forklar bildet med huset og gjestene i epistelen. Hva svarer til huset, gjestene og eieren?`, svar: `Huset er hjernen, gjestene er andres meninger («fremmede Meeninger»), og eieren er dine egne tanker. Når gjestene fyller alle rommene, er det ikke plass til eieren.` },
      { grad: 3, sp: `Hvorfor lot Holberg handlingen i *Niels Klim* foregå under jorda? Gi to grunner.`, svar: `En fantasiverden gjorde det mulig å kritisere samfunnet uten å nevne Danmark-Norge direkte, noe som var tryggere under enevelde og sensur. Den gjorde det også lettere for leseren å se sine egne vaner utenfra: Når kvinner er dommere i Potu uten at noe går galt, blir det merkelig at de ikke kan være det hjemme.` },
      { grad: 4, sp: `Skriv et avsnitt på 150 ord om relevansen til enten epistelen eller *Kierlighed uden Strømper*. Bruk leddene *likt, ulikt, derfor*.`, svar: `Sjekk at alle tre leddene er med, og at «ulikt» er konkret. For Wessel: Likt: Vi ler fortsatt når stor stil møter et lite problem. Ulikt: Få i dag har sett en alvorlig verstragedie, så vi mister noen av vitsene. Derfor: Stykket virker nå mer som en parodi på høytidelighet i sin alminnelighet enn på en bestemt sjanger.` },
      { grad: 5, sp: `Skriv en egen epistel på 300–400 ord. Velg en oppfinnelse fra de siste femti årene. Begynn med fordelene, snu med *Derimot kan man innvende*, og ha med ett bilde fra dagliglivet som bærer tanken.`, svar: `Vurder om teksten prøver ut en tanke, eller om den bare hevder noe. Et godt essay lar fordelene få være ekte, slik Holberg gjør med boktrykkerkunsten. Bildet skal være enkelt og konkret, som huset med gjestene, og gjerne komme tilbake mot slutten. En konklusjon er lov, men et godt spørsmål kan være bedre.` }
    ] },
    { navn: "Helt eller narr?", ferd: ["l12-fagsamtale"], km: "KM14216 KM14218", inn: [
      `Fire elever har lest *Erasmus Montanus*. Læreren har gitt dem ett spørsmål: *Er Montanus en helt eller en narr?* Les samtalen og legg merke til hva hver replikk *gjør*.`,
      { f: merk12(`**Hedda:** Jeg begynner med en påstand. Han er en narr. I andre akt gjør han moren sin til stein, og hun gråter. En som bruker kunnskap til det, er ingen helt. [1]

**Yusuf:** Jeg er enig i at han er slem i den scenen. Men han sier det samme om jorda til siste akt, selv når han mister Lisbed. Det er modig. [2]

**Tiril:** Hvor ser du at det er mot? Han kan jo bare være sta. [3]

**Yusuf:** Han sier at han ikke kan «drive min Forstand i Landflygtighed» for hennes skyld. Han vet altså hva det koster. En som bare er sta, tenker ikke så langt. [4]

**Elias:** Kan vi ikke si at han er begge deler, avhengig av hvem han snakker med? [5]

**Hedda:** Jo, men da må vi si hva som skiller. Overfor moren vil han vinne. Overfor svigerfaren vil han ha rett. Det er ikke det samme. [6]

**Tiril:** På 1700-tallet var det jo farlig å si imot folk med makt. Tenker dere at publikum lo av ham eller med ham? [7]

**Yusuf:** Det vet vi ikke. Men stykket lå i mange år før det ble spilt, og det var ingen suksess i starten. Kanskje det var vanskelig å vite hvor man skulle le. [8]`, ["Påstand med belegg fra teksten.", "Gjengir og anerkjenner først, så et motargument med nytt belegg.", "Ber om belegg. Kritikken går på argumentet, ikke på Yusuf.", "Svarer med sitat og tolker det.", "Prøver å samle, men litt for fort. «Begge deler» er ikke et svar i seg selv.", "Nyanserer og gir Elias sin idé et innhold. Dette er vendepunktet.", "Knytter til tida og åpner et nytt spørsmål.", "Skiller mellom det vi vet og det vi kan gjette."], { tittel: "Fra en fagsamtale" }) },
      `### Et innlegg har tre deler

Du kan mene hva du vil om Montanus. I en faglig samtale må du bare kunne vise hvorfor.

1. **Påstand:** hva du mener, i én setning.
2. **Belegg:** noe fra *teksten* (en replikk, en handling, et ord) eller fra *tida* (hva vi vet om samfunnet rundt).
3. **Forklaring:** hvordan belegget støtter påstanden.

De beste innleggene henter belegg fra begge steder. *Teksten* alene kan gjøre deg blind for hva ordene betydde i 1731. *Tida* alene kan få deg til å snakke om 1700-tallet i ti minutter uten å si noe om stykket.`,
      { tab: [["Innlegg", "Hva det gjør", "Verdi"], ["«Han er teit.»", "synser uten belegg", "Ingen kan svare på det."], ["«Han sier ‘Ergo’ til moren.»", "bygger på teksten", "Godt, men hva betyr det?"], ["«Latin var de lærdes språk.»", "knytter til tida", "Godt, men hva har det med scenen å gjøre?"], ["«Når han sier ‘Ergo’ til en som ikke kan latin, stenger han henne ute.»", "begge deler, med forklaring", "Nå har vi noe å diskutere."]] },
      `### Bygg videre

Se på Hedda i replikk 6. Hun startet med «narr». Etter fem minutter sier hun noe mer presist enn det hun begynte med, og hun har brukt ideen til Elias for å komme dit. Hun har ikke tapt. Hun har fått en bedre påstand.

Det krever at du *gjengir* den andre før du svarer. «Slik jeg forstår deg, mener du at …» er en kjedelig setning med stor virkning. Den viser at du har hørt etter, og den gir den andre sjansen til å si «nei, jeg mente …». Montanus gjør det aldri. Det er kanskje den største feilen hans.`,
      { regel: `- **Gjengi:** «Slik jeg forstår deg, mener du at …»
- **Spør:** «Hvor i teksten ser du det?»
- **Nyanser:** «Det stemmer i andre akt, men i siste akt …»
- **Knytt til tida:** «For et publikum på 1700-tallet kan det ha vært …»
- **Skift mening:** «Det hadde jeg ikke tenkt på. Da må jeg endre …»`, navn: "Fem setninger som bringer samtalen videre" },
      `Er alle tolkninger like gode? Nei. En tolkning kan være uvanlig og god hvis den har støtte i teksten. En tolkning uten støtte er bare en mening, også når den er vanlig. Du trenger derimot ikke å bli enige. Går dere fra hverandre med en tydelig uenighet, der begge kan si nøyaktig hva den består i, har samtalen vært god.`,
      `### Forbered deg uten manus

En fagsamtale kan ikke skrives på forhånd, men den kan forberedes. Les teksten med blyant og finn tre steder du kan slå opp på ti sekunder. Skriv én påstand du tror på, og én du ikke tror på, men som noen kan komme til å mene. Finn til slutt ett spørsmål du ikke kan svare på. Det siste er mer verdt enn du tror. En samtale der alle har svarene med seg hjemmefra, er bare fire korte foredrag etter hverandre.

Og tell gjerne hvor mye du snakker. Den som snakker mest, bidrar ikke nødvendigvis mest. Et kort spørsmål, som Tirils *«Hvor ser du at det er mot?»*, kan flytte samtalen lenger enn fem minutter med gode meninger.`,
      { eks: `Gjør innlegget «Slutten er dårlig, for han gir jo bare opp» til et faglig innlegg.`, los: [
        `**Hva er påstanden egentlig?** At slutten svekker stykket fordi hovedpersonen skifter mening uten å bli overbevist.`,
        `**Belegg fra teksten:** Han sier at jorda er *«saa flack, som en Pandekage»* først etter at han er blitt slått.`,
        `**Belegg fra tida:** Opplysningstida satte argumenter høyere enn makt.`,
        `**Ferdig innlegg:** «Jeg mener slutten er mørkere enn den ser ut til. Montanus sier at jorda er flat først når han har fått juling. I en tid der fornuften skulle vinne over makten, er det et nederlag. Men så lurer jeg på om det er meningen at vi skal reagere på akkurat det.»`] }
    ], oppg: [
      { grad: 2, sp: `Hvilken replikk i fagsamtalen gjør mest for at gruppa kommer videre? Begrunn med to setninger.`, svar: `Heddas replikk 6 er et godt svar: Hun tar Elias sin idé og gir den et innhold ved å skille mellom å ville vinne og å ville ha rett. Tirils spørsmål (3) er også et godt svar, for det tvinger fram sitatet som samtalen bygger på.` },
      { grad: 3, sp: `Skriv den niende replikken i samtalen. Den skal bygge videre på Yusuf og hente belegg fra teksten.`, svar: `For eksempel: «Hvis publikum var usikre, kan det være fordi Nille får så gode replikker. Når hun sier ‘undtagen man kaster den’, ler vi med henne og av ham. Men i neste øyeblikk gråter hun, og da er det ikke like lett å le.»` },
      { grad: 4, sp: `Diskuter i gruppe i ti minutter: *Ville Montanus hatt mange følgere i dag?* Én av dere fører logg over hvor mange innlegg som har belegg fra teksten, belegg fra tida og ingen av delene. Skriv en vurdering av samtalen på 100 ord.`, svar: `Loggen viser ofte at de fleste innleggene mangler belegg fra teksten når spørsmålet handler om i dag. En god vurdering peker på et konkret sted i samtalen der den tok en ny retning, hvem som gjorde det mulig, og hva dere kunne gjort for å slippe flere til.` },
      { grad: 5, sp: `«*Erasmus Montanus* er egentlig en tragedie.» Forbered et innlegg på ett minutt der du er uenig, og ett der du er enig. Begge skal ha belegg fra både tekst og tid.`, svar: `Uenig: Stykket er bygd som en komedie med typer, misforståelser og bryllup til slutt, og på 1700-tallet var det klare regler for hva som var hva. Publikum ler av degnens latin og av fogdens pannekake. Enig: Hovedpersonen går under som tenkende menneske. Han tvinges til å si noe usant for å få leve som andre, og i en tid som dyrket fornuften, er det verre enn et brukket bein. Vurder om begge innleggene er like overbevisende. Er det ene mye svakere, har du bare forberedt det du allerede mente.` }
    ], antall: [1, 1, 1, 1, 1] },
    { navn: "Laget for øret", ferd: ["s12-diskusjon"], km: "KM14218", inn: [
      `En leser kan bla tilbake. En tilhører kan ikke. Det er den viktigste forskjellen på en artikkel og en presentasjon, og nesten alle råd om å snakke for folk følger av den.`,
      { rad: [{ f: boks12(`<p style="margin:0 0 .4em;font-weight:700;color:${BLA12}">For øyet</p>` + avsn12(`Det foreligger ulike vurderinger av hvorvidt slutten i Erasmus Montanus, der hovedpersonen under fysisk tvang frafaller sitt standpunkt, kan karakteriseres som lykkelig.`), { b: 300 }) }, { f: boks12(`<p style="margin:0 0 .4em;font-weight:700;color:${GRO12}">For øret</p>` + avsn12(`Er dette en lykkelig slutt? Montanus får juling. Så sier han at jorda er flat. Så får han gifte seg. Noen kaller det lykkelig. Jeg gjør ikke det.`), { b: 300 }) }], t: "Innholdet er det samme. Den høyre har korte setninger, verb som gjør noe, og én tanke om gangen." },
      `### En hel presentasjon

Maja skal holde en presentasjon på fire minutter. Oppgaven er: *Velg en tekst fra 1500–1850 og vis hvilken relevans den har i dag.* Her er det hun sa.`,
      { les: "Unntatt hvis man kaster den", av: "Presentasjon, skrevet for boka", tekst: `En stein kan ikke fly. Det er dere enige i? Jeg kan heller ikke fly. Altså er jeg en stein.

Hvor mange av dere lette etter feilen nå? Og hvor mange tenkte bare «hun prøver å være morsom»?

Dette beviset er tre hundre år gammelt. Det står i en komedie av Ludvig Holberg. Studenten Erasmus Montanus bruker det på moren sin, Nille. Hun begynner å gråte, for hun kjenner at beina blir kalde.

Jeg skal snakke om hvorfor den scenen angår oss. Jeg har to poenger. Det første handler om ham. Det andre handler om henne.

Først ham. Montanus har lært å vinne diskusjoner. Han sier «ergo», og det høres klokt ut. Men han bryr seg ikke om det han sier, er sant. I dag kan hvem som helst få laget ti gode argumenter for hva som helst på noen sekunder. De har riktig form. De har kanskje til og med kilder. Det Holberg viser, er at *form ikke er det samme som sannhet*.

Så henne. Nå kommer det jeg liker best. Han sier: En stein kan ikke fly. Og hun svarer: «Ney det er vist nok, undtagen man kaster den.» Unntatt hvis man kaster den. Hun har rett! Hun har funnet hullet. Men ingen legger merke til det. Ikke Montanus. Ikke hun selv.

Nå må jeg være litt forsiktig. Holberg skrev ikke om internett. Han levde under en enevoldskonge og var opptatt av at de lærde snakket over hodet på folk. I dag er problemet nesten omvendt: Alle kan høres lærde ut.

Men rådet er det samme. Når noen kommer med et bevis som gjør deg redd, så gjør som Nille. Ikke det siste hun gjør, for da gråter hun. Gjør det første. Spør: Hva hvis man kaster den?

Takk.` },
      `Maja får applaus og ett vanskelig spørsmål: «Er det ikke litt nedlatende å si at Nille ikke skjønner at hun har rett?» Hun svarer: *«Godt spørsmål. Jeg tror du har et poeng. Det jeg kan vise til, er at hun gråter etterpå. Men kanskje er det jeg som gjør som Montanus nå, og ikke hører godt nok på henne.»*`,
      `### Hva gjør hun?`,
      { tab: [["Grep", "Slik gjør hun det", "Hvorfor det virker på øret"], ["**Åpning**", "Et bevis og to spørsmål", "Tilhørerne må gjøre noe før de vet hva det handler om."], ["**Vegkart**", "«Jeg har to poenger.»", "Da vet de hvor langt det er igjen."], ["**Overganger**", "«Først ham.» «Så henne.»", "Muntlige mellomtitler."], ["**Gjentakelse**", "«Unntatt hvis man kaster den.»", "Det viktigste må sies to ganger."]] },
      `I tillegg har hun ett forbehold («Nå må jeg være litt forsiktig») og en ring: Slutten går tilbake til steinen. Hun bruker det gamle sitatet én gang på dansk og oversetter det straks.`,
      `### Kort og lysbilder

Maja leste ikke opp teksten over. Hun øvde høyt fem ganger og hadde dette kortet i hånda:`,
      { rad: [{ f: kort12("Majas kort", ["Stein → *to spørsmål*", "Holberg, Montanus, Nille", "TO POENG: ham / henne", "Ham: *form er ikke sannhet*", "Henne: **«undtagen man kaster den»** (sakte!)", "Forsiktig: ikke internett", "Gjør som Nille"], BLA12) }, { f: kort12("Lysbildene hennes", ["1: Bilde av en stein. Ingen tekst.", "2: *«undtagen man kaster den»*", "Det var alt."], OKER12) }], t: "Et lysbilde skal ikke gjenta det du sier. Tilhørerne kan ikke lese én setning og høre en annen samtidig." },
      { regel: `1. Skriv det viktigste i én setning. Det er alt de fleste vil huske.
2. Skriv for munnen: korte setninger, *jeg* og *dere*, ett tall om gangen.
3. Si hvor mange poeng du har, og hvor du er.
4. Øv høyt, stående, minst tre ganger. Ta tida.
5. Har du ikke svar på et spørsmål, si det, og si hvordan du ville funnet det ut.`, navn: "Fem råd for en presentasjon" },
      `### Når samtalen stopper

Etter presentasjonen skal klassen ofte diskutere. Da kan du bli bedt om å lede. Tre situasjoner går igjen. *To snakker, resten tier:* Oppsummer de to synene og send spørsmålet videre til en gruppe, ikke til én person som blir satt fast. *Noen bruker et fagord feil:* Bruk ordet riktig i din egen replikk, uten å arrestere noen. *Noen går etter personen* («det er typisk deg»): Hent argumentet tilbake: «Hva er det i teksten du er uenig i?»

Uenighet er ikke et problem som skal løses. Den er råstoffet. Problemet er når noen slutter å våge seg frampå, slik Nille gjorde.`
    ], oppg: [
      { grad: 2, sp: `Skriv om til muntlig språk: «Undersøkelsen avdekket at 48,7 prosent av de spurte hadde lest mindre enn én bok i løpet av det siste året.»`, svar: `For eksempel: «Nesten halvparten hadde ikke lest en eneste bok ferdig på et helt år. Tenk på det. Annenhver person i dette rommet.»` },
      { grad: 3, sp: `Lag et stikkordkort på høyst 30 ord til en presentasjon om et av diktene i kapittel 5. Hva er den ene setningen publikum skal huske?`, svar: `Kortet skal ha stikkord, ikke setninger, bortsett fra sitatet du må ha ordrett. Marker hvor du skal snakke sakte. Én setning å huske kan være: «På 1600-tallet var kvelden en øvelse i å dø.»` },
      { grad: 4, sp: `Se på forbeholdet til Maja («Nå må jeg være litt forsiktig …»). Hva hadde skjedd med troverdigheten hennes om hun hadde droppet det? Skriv 80–100 ord og bruk ordet *etos*.`, svar: `Forbeholdet viser at hun kjenner forskjellen på 1720-årene og i dag. Uten det kunne en kritisk tilhører innvendt at hun brukte Holberg til å mene noe om dagens teknologi. Når hun sier det selv først, styrker det etos: Hun framstår som en som vet hvor langt sammenligningen holder. Det gjør også rådet til slutt lettere å godta.` },
      { grad: 5, sp: `Lag og hold en presentasjon på fire minutter om relevansen til en tekst fra 1500–1850. Lever stikkordkortet og en vurdering på 150 ord etterpå: Hva ble annerledes enn planlagt, og hva sier det om forskjellen på skrift og tale?`, svar: `Vurder presentasjonen etter de fem rådene. I egenvurderingen bør du være konkret, for eksempel: «Jeg hoppet over overgangen til poeng to, og da så jeg at folk falt av.» Et godt svar sier noe allment: I skrift kan du rette opp en uklarhet i neste avsnitt, men i tale må du se på ansiktene og rette den opp med en gang.` }
    ], antall: [1, 1, 1, 1, 1] },
    { navn: "Test deg selv: hvorfor Jeppe drikker", ferd: [], km: "KM14216 KM14218", inn: [
      `Jeppe på Berget er sendt til byen av kona for å kjøpe såpe. Før han går, er han alene på scenen og snakker til publikum. Det heter *monolog*. Monologen er fra 1722 eller like etter.`,
      { les: "Jeppe paa Bierget, første akt (utdrag)", av: "Ludvig Holberg, 1720-årene", tekst: `Folk siger vel i Herredet, at Jeppe dricker; men de siger icke, hvorfor Jeppe dricker; thi jeg fik aldrig saa mange Hug i ti Aar, jeg var under Malicien, som jeg faaer paa en Dag af den slemme Qvinde; hun slaar mig, Ridefogden driver mig til Arbeid som et Beest, og Degnen giør mig til Hanrej. Maa jeg da icke vel dricke? maa jeg da icke bruge de Midler, som Naturen giver os at bortdrive Sorg med? var jeg en Taasse, saa gik saadant mig icke saa meget til Hierte, saa drak jeg ej heller icke, men det er en afgiort Ting, at jeg er en vittig Mand, derfor føler jeg saadant meer end en anden, derfor maa jeg og dricke.` },
      `*Malicien* er militæret (militsen). *Ridefogden* styrer bøndenes arbeid for godseieren. *Hanrej* er en mann med utro kone. *Taasse* er en tosk, og *vittig* betyr «klok».

Her er en monolog fra i dag, laget for boka. Den er skrevet for en revy på en videregående skole.`,
      { les: "Hvorfor Jonas aldri svarer", av: "Revymonolog, skrevet for boka", tekst: `*(Jonas, i joggebukse. En telefon ringer. Han ser på den til den slutter.)*

Folk sier at jeg aldri svarer. Det er riktig. Men de sier ikke hvorfor.

Mamma ringer for å si at hun har sendt en melding. Meldingen er at jeg skal ringe henne. Læreren har lagt ut beskjed om at jeg ikke leser beskjeder. Og treneren har laget en gruppe for dem som ikke svarer i gruppa.

Må jeg ikke da få være i fred? Hadde jeg vært dum, så hadde jeg ikke merket det. Men jeg er dessverre et følsomt menneske. Jeg kjenner det i lomma hver gang.

*(Telefonen ringer. Han tar den nesten.)*

Nei. Det er sikkert noen som lurer på om jeg har det bra. Det har jeg ikke tid til å svare på nå.` },
      `### Fra en fagsamtale om de to tekstene

Når du skal sammenligne to tekster muntlig, trenger du ett felles spørsmål. Her brukte gruppa dette: *Skal vi tro på dem?*

**Amir** mente at Jeppe har rett: Alle slår ham, og ingen spør. Han viste til at tre personer med makt nevnes i samme setning, nemlig kona, ridefogden og degnen. **Live** var uenig. Hun pekte på *derfor*: Jeppe drikker fordi han er klok, sier han. Det er logikk av samme slag som hos Montanus. **Amir** ga seg litt: Forklaringen er en unnskyldning, men det han forklarer med, kan være sant likevel.

Da så de at også Jonas har en grunn som både er sann og bekvem. Forskjellen er hva som står på spill. Jeppe blir slått. Jonas blir spurt om han har det bra. Den siste setningen er morsom helt til du tenker på den.`,
      { f: kjede12("Samme bygning, tre hundre år imellom", [["Ryktet", "Folk sier|at …", GRA12], ["Plagene", "Tre på rad", ROD12], ["Spørsmålet", "Må jeg|ikke da …?", BLA12], ["Bortforklaring", "Fordi jeg er|så klok", OKER12]]) },
      `Legg merke til hvor lite som skiller en unnskyldning fra en forklaring. Holberg lar oss le av Jeppe i første akt. Når bonden seinere våkner som baron og truer med å henge folk, er latteren borte. Den som er blitt sparket nedover hele livet, sparker selv når han får sjansen. Slik kan en komedie fra 1720-årene stille et spørsmål som fortsatt hører hjemme i avisa: Når noen gjør noe galt, hvor mye skal vi bry oss om *hvorfor*?`,
      `Bruk oppgavene til å prøve deg. Etterpå bør du kunne svare ja på disse:

- Jeg kan forklare *karakterkomedie*, *dramatisk ironi* og *parodi* med et eksempel.
- Jeg kan si hva en gammel tekst angår oss med, uten å påstå at alt er likt.
- Jeg kan svare på et innlegg ved først å gjengi det.
- Jeg kan snakke i fire minutter fra et kort med høyst førti ord.`
    ], oppg: [
      { grad: 1, sp: `Hva mener Jeppe med at folk *«siger icke, hvorfor Jeppe dricker»*?`, svar: `At folk snakker om at han drikker, men ikke bryr seg om årsakene. Han mener at han blir slått og utnyttet, og at drikkingen er en følge av det.` },
      { grad: 2, sp: `Finn to likheter i oppbygningen av de to monologene.`, svar: `Begge begynner med hva folk sier, og peker på at de ikke sier hvorfor. Begge ramser opp tre plager og stiller så et spørsmål («Maa jeg da icke vel dricke?», «Må jeg ikke da få være i fred?»). Begge hevder at de lider fordi de er klokere eller mer følsomme enn andre.` },
      { grad: 3, sp: `Vis hvor i Jeppes monolog det er dramatisk ironi, og forklar hvordan den virker.`, svar: `Når Jeppe sier at han er «en vittig Mand» og *derfor* må drikke, ser publikum at han snur årsak og virkning for å unnskylde seg. Han tror han vinner diskusjonen, men vi ser hullet. Samtidig ser vi noe annet han ikke sier rett ut, nemlig at han er redd.` },
      { grad: 4, sp: `Skriv et muntlig innlegg på ett minutt (omtrent 130 ord) som svar på påstanden: «Jeppe er bare en slask.» Bruk belegg fra tekst og tid, og begynn med å gjengi påstanden.`, svar: `Eksempel: «Du sier at Jeppe er en slask, og jeg skjønner hvorfor. Han skal kjøpe såpe og drikker opp pengene. Men se hva han forteller først. Kona slår ham, ridefogden driver ham ‘som et Beest’, og degnen gjør ham til hanrei. Ridefogden var ingen bifigur. På 1700-tallet måtte danske bønder arbeide for godseieren, og de kunne straffes hvis de ikke gjorde det. Så Jeppe har ikke mange steder å gjøre av sinnet sitt. Det gjør ham ikke til en helt. Han lurer seg selv når han sier at han drikker fordi han er klok. Men jeg tror Holberg vil at vi skal gjøre akkurat det folk i herredet ikke gjør, nemlig å spørre hvorfor.»` },
      { grad: 5, sp: `Skriv en kort fagartikkel (350–450 ord) med tittelen «De sier ikke hvorfor». Sammenlign de to monologene, og drøft hvor relevant Jeppe er i dag. Bruk leddene *likt, ulikt, derfor*.`, svar: `Vurder om artikkelen har en påstand som gjelder begge tekstene, for eksempel at begge bruker latter til å få oss til å lytte til en vi ellers ville avfeid. «Ulikt» bør handle om samfunnet: Jeppe er ufri og blir slått, Jonas har et problem han kunne snakket med noen om. «Derfor» bør si noe annet enn at stykket er tidløst. Kontroller sitatene bokstav for bokstav: *dricker*, *icke*, *Hug*.` }
    ] }
  ],
  sam: ["Holberg ler av hovmod, men også av flertallet. Spør alltid hvem latteren rammer i akkurat denne scenen.", "Dramatisk ironi oppstår når publikum vet mer enn personene på scenen.", "Relevans viser du med tre ledd: hva som er likt, hva som er ulikt, og hva teksten derfor kan vise oss.", "Et faglig innlegg har påstand, belegg fra tekst eller tid, og forklaring. Gjengi den andre før du svarer.", "En presentasjon er laget for øret: korte setninger, vegkart, gjentakelse og få ord på lysbildet."],
  samf: kjede12("Fra mening til innlegg", [["Gjengi", "«Slik jeg|forstår deg …»", GRA12], ["Påstå", "Én setning", BLA12], ["Vis", "Tekst|og tid", OKER12], ["Forklar", "Hvordan støtter|det påstanden?", GRO12]])
}]]);
}
