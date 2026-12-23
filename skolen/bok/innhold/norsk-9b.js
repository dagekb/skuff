/* Norsk 9, kapittel 2: Den som forteller (l9-novelle, l9-tolkning, s9-synsvinkel). Romanutdrag 2 og novellen «Den femte kroken». */
{
const { nn, r9, c9, p9, t9, ark9, aapner9, merk9, setn9, boks9, bevis9, ROM2, ROD9, BLA9, GRO9, OKR9, GRA9, LIL9, SV9, ARK9 } = BOKER["norsk-9"].v;
const KROK = `Far malte gangen i høstferien. Han begynte mandag, og torsdag sto han der fortsatt med den minste penselen.

«Kan du ikke bare ta ned krokene?» sa jeg.

«De sitter så godt», sa han.

Det var fem kroker på rad. På den første hang jakka hans, på den andre min. På den femte hang det en nøkkel i et grønt bånd. Den hadde hengt der siden mars, og ingen av oss brukte den.

Gangen hadde vært gul. Nå skulle den bli hvit. «Eggehvit», sto det på spannet, og far leste det høyt hver gang han åpnet det, som om det var en nyhet.

Mor ringte på onsdag. Hun lurte på om jeg hadde husket tannlegen. Jeg sa at far malte.

«Hele gangen?» sa hun.

«Nesten», sa jeg.

Det ble stille litt. Så spurte hun hvilken farge.

Torsdag kveld var han ferdig. Vi satt på kjøkkenet med døra åpen, så lukta skulle gå ut, og så på det. Det var fint. Det luktet leilighet ingen hadde flyttet inn i ennå.

«Nå ser det ut som om det bor folk her», sa far. Så hørte han hva han hadde sagt, og begynte å vaske pensler.

Fredag morgen skulle jeg til henne. Bussen gikk ti over åtte. Jeg tok jakka, og så tok jeg nøkkelen, for hun hadde spurt etter den i sommer, og nå var det vel like greit.

Den satt fast. Malingen hadde tørket rundt den. Jeg måtte vri, og så slapp den med en liten lyd, som når man åpner et syltetøyglass.

Under var veggen gul. Det var ikke noen flekk. Det var en nøkkel. Man kunne se hvert hakk.

Far sto i kjøkkendøra med kaffekoppen. Han så på veggen og ikke på meg.

«Jeg har litt igjen i spannet», sa han. «Det er fort gjort.»

«Ja», sa jeg.

Bussen gikk ti over åtte. Den neste gikk tjue på ni.

«Er det mer kaffe?» sa jeg.

Jeg drikker ikke kaffe. Det vet han godt. Han hentet en kopp til.`;
const BENKEN = `Hver morgen klokka halv sju gikk Arnesen runden sin. Han låste opp gymsalen, tømte søppelbøttene og slipte benken.

Benken sto ved sykkelstativet. Noen skar i den. Det var ikke navn eller hjerter, slik det pleide å være. Det var streker. Én hver dag, rett opp og ned, omtrent så lange som en finger. Arnesen slipte dem bort, og neste morgen var det en ny.

I september tenkte han på kniven. I oktober tenkte han at det i det minste var pent gjort. Strekene sto alltid på det samme stedet, ytterst til venstre, der det er plass til én hvis resten av benken er full.

Resten av benken var aldri full. Han la merke til det da han begynte å se etter.

En mandag i november kom han tidligere enn vanlig. Det satt en gutt der i mørket med lua trukket ned og en skolesekk på fanget. Han så på Arnesen, og Arnesen så på slipeklossen han hadde i hånda.

«Kaldt», sa Arnesen.

«Litt», sa gutten.

Arnesen satte seg i den andre enden. De så på sykkelstativet. Det var ingen sykler i det ennå.

Neste morgen gikk han runden som vanlig. Gymsalen, søppelbøttene. Ved benken ble han stående. Det var to streker, tett i tett.

Han la slipeklossen i lomma.`;
// Fem kroker: den femte har et nøkkelformet felt i gammel farge
const kroker = () => ark9(640, 210, r9(0, 0, 640, 210, "#f4f1e8", 6) + r9(40, 40, 560, 16, "#d9d3c3", 3) + [90, 205, 320, 435, 550].map((x, i) => p9(`M${x} 48V86Q${x} 100 ${x - 12} 100T${x - 24} 88`, "none", "#6b6257", 6) + c9(x, 48, 7, "#6b6257")).join("") + `<g fill="#e2b93b">${c9(538, 128, 15, "#e2b93b")}${r9(533, 140, 10, 52, "#e2b93b")}${r9(543, 168, 12, 7, "#e2b93b")}${r9(543, 181, 16, 7, "#e2b93b")}</g>` + c9(538, 126, 5, "#f4f1e8"), "Fem kroker på en hvit vegg. Under den femte er det et gult felt med form som en nøkkel.", 520);
const isfjell = () => ark9(640, 300, r9(0, 118, 640, 182, "color-mix(in srgb,#2b5f8a 26%,var(--kort))") + p9("M210 118L262 44L300 72L340 26L420 118Z", "#eef3f6", "#6a6e75", 2.5) + p9("M210 118L150 196L232 282L372 288L488 214L420 118Z", "color-mix(in srgb,#2b5f8a 42%,var(--kort))", "#2b5f8a", 2.5) + p9("M0 118H640", "none", "#2b5f8a", 3) + t9(318, 96, "det som sies", { s: 19, f: "#24211d" }) + t9(318, 196, "det som menes", { s: 21 }) + t9(318, 224, "og det ingen vil si høyt", { s: 18, v: 500 }), "Et isfjell. Over vannet står det: det som sies. Under vannet, mye større, står det: det som menes, og det ingen vil si høyt.", 480);

BOKER["norsk-9"].mer = [...(BOKER["norsk-9"].mer || []), () => [{ navn: "Den som forteller", f: aapner9(2), laer: ["å finne undertekst, symboler og frampek", "å skille mellom handling, tema og budskap", "å begrunne en tolkning og vurdere om en annen er bedre", "å velge synsvinkel og bruke frampek og tilbakeblikk selv"],
  inn: [`Den andre torsdagen begynte Ylva saken sin med å spørre hvem Alma var. «Dere kan ikke dømme en stilling», sa hun. «Dere må dømme et menneske.» Så fikk Birk lese fra side 31. Han leser rolig og ser aldri opp.`,
    { les: "Seks ord, side 31–33", av: "Randi Skogvoll, 1974", tekst: ROM2 },
    `«Der», sa Ylva. «Hun har gjort det før. Hun endret et telegram fordi hun syntes det var for hardt.»

«Ho *la til* tre ord», sa Sunniva. «Og ho betalte for dei.»

Linh skrev ned begge deler. Så ble det bråk om hvorvidt tre ord til trøst er en løgn, og Ingunn måtte banke i bordet med tavlesvampen.

Skal du kunne dømme, må du kunne lese slik de to gjør, og få med deg det som ligger under det som skjer. Det er det dette kapitlet handler om. Vi begynner med en annen tekst, der ingen er tiltalt.`],
  del: [
    { navn: "Mellom linjene", ferd: ["l9-novelle"], km: "KM14193 KM14194", inn: [
      `Birk leverte denne novellen i høst. Han ville ikke lese den høyt, så Ingunn spurte om hun kunne henge den på veggen. Les den én gang uten å lete etter noe.`,
      { les: "Den femte kroken", av: "Novelle av Birk, 9B", tekst: KROK },
      { f: kroker() },
      `Ingen i novellen sier at de er lei seg. Ingen sier at mor har flyttet. Ordet *savn* finnes ikke. Likevel vet du det, og du vet det sikrere enn om det hadde stått der. Hvordan fikk du vite det?

### Undertekst

**Undertekst** er det personene mener, men ikke sier. Den ligger i det de gjør, i tingene de tar på, og i det de unngår å snakke om. «De sitter så godt», sier far om krokene. Det kan være sant. Men han har stått der i fire dager med den minste penselen, og da handler det ikke om skruer.`,
      { f: isfjell(), t: "I en god novelle er det meste under vann. Forfatteren vet hva som er der. Leseren må finne det." },
      `Du finner underteksten ved å se etter steder der noe *skurrer*: et svar som ikke passer til spørsmålet, en pause, noe som blir gjort for nøye. Mor spør «Hele gangen?», og jeg-personen svarer «Nesten». Hvorfor blir mor stille da? Hun har skjønt at det er noe far har malt rundt.`,
      { f: merk9(`«Nå ser det ut som om det bor folk her», sa far. [1] Så hørte han hva han hadde sagt, og begynte å vaske pensler. [2]

«Er det mer kaffe?» sa jeg. Jeg drikker ikke kaffe. Det vet han godt. [3] Han hentet en kopp til.`, ["Det han mener, er at det er fint. Det han *sier*, er at det ikke har sett ut som om noen bodde der.", "Han skifter tema med hendene.", "Et spørsmål om kaffe betyr her «jeg blir litt til». Far forstår det. Derfor henter han koppen."]), t: "Tre steder der det som sies, og det som menes, ikke er det samme." },
      `### Frampek

Et **frampek** er et tidlig varsel om noe som kommer. Den minste penselen står i andre setning. Først betyr den ingenting. Når du leser novellen en gang til, betyr den alt: Bare den som skal male *rundt* noe, trenger en så liten pensel. Et godt frampek merkes ikke før etterpå.

### Symbol

Et **symbol** er en ting som betyr mer enn seg selv. Nøkkelen er en nøkkel. Men den er også retten til å komme og gå, og når den er borte, er det en form igjen i veggen. Det er den formen far ikke har klart å male over.

Du kan ikke kalle alt et symbol. En kaffekopp er som regel en kaffekopp. Tre tegn på at en ting betyr noe mer:

- Den blir **gjentatt**. Nøkkelen er med tre ganger.
- Den får en **viktig plass**: tittelen, et vendepunkt eller slutten.
- Den blir beskrevet **nøyere** enn den trenger. «Man kunne se hvert hakk.»`,
      { eks: "I romanen har gamle Marit telegrammet «liggende i salmeboka til hun døde». Er det et symbol, et frampek eller bare en opplysning?", los: ["**Hva står det?** Hun tok vare på telegrammet, og hun la det i salmeboka.", "**Hvorfor akkurat der?** I salmeboka ligger det en eier regner som hellig, eller i hvert fall det hun ikke vil miste. Det kunne stått «i en skuff».", "**Hva betyr det da?** De tre ordene Alma la til, ble noe av det viktigste Marit eide. Plassen gir telegrammet mer mening enn papiret har.", "**Er det et symbol?** Det blir ikke gjentatt, men det får avslutte historien om Marit. Man kan si at det står for trøsten hun fikk. Skriver du «jeg leser det som et tegn på …», har du sagt fra at dette er en tolkning."] },
      { feil: "Veggen er hvit, og hvitt betyr uskyld. Derfor er far uskyldig.", rett: "Veggen er hvit, og far leser navnet på fargen høyt hver gang. Han prøver å begynne på nytt.\n\nSlå ikke opp hva en farge «betyr». Se hva den gjør i akkurat denne teksten." },
      { regel: "- **Undertekst:** Hva mener de som de ikke sier? Se etter pauser, svar som skurrer, og ting de gjør i stedet for å snakke.\n- **Frampek:** Hva fikk en ny mening da du leste slutten?\n- **Symbol:** Hvilken ting blir gjentatt eller får en viktig plass?\n- Vis alltid til stedet i teksten.", navn: "Tre ting å se etter" },
      { tenk: "Novellen slutter med at far henter en kopp til. Hvorfor slutter den ikke med at jeg-personen forklarer hva hen føler?", svar: "Fordi leseren alt har skjønt det. Forklaringen ville tatt fra leseren jobben med å finne det ut selv. Koppen viser at de to forstår hverandre uten å si noe, og en forklaring ville ødelagt akkurat det." }
    ], oppg: [
      { grad: 1, sp: "Frampek, symbol eller undertekst?\na) «Ta på deg lue», sa hun, selv om det var 22 grader. Hun ville ikke at han skulle gå.\nb) Klokka etter farfar stopper den dagen han dør, og ingen vil trekke den opp igjen.\nc) Det første hun ser på hytta, er at brannslukkeren mangler.", svar: "a) Undertekst. b) Symbol. c) Frampek." },
      { grad: 2, sp: "Finn to steder i «Den femte kroken» der noen svarer på noe annet enn det de blir spurt om, eller skifter tema. Hva unngår de å si?", svar: "For eksempel: Far svarer «De sitter så godt» på spørsmålet om krokene. Han unngår å si at han ikke vil ta ned nøkkelen. Mor spør om fargen etter pausen. Hun unngår å spørre om nøkkelen eller hvordan far har det. Far snakker om resten i spannet når nøkkelformen kommer til syne." },
      { grad: 3, sp: "Forklar hvorfor «den minste penselen» er et frampek. Hva tenker leseren første gang, og hva tenker hen etterpå?", svar: "Første gang tenker man at far er langsom eller nøye. Etterpå skjønner man at han har malt rundt nøkkelen fordi han ikke ville flytte den. Detaljen får ny mening når vi vet slutten." },
      { grad: 4, sp: "Den siste setningen i romanutdraget er: «Da Hanna begynte å snakke om København, sa jeg at det hørtes ut som en fin by.» Hva sier Peder? Hva sier han *ikke*? Skriv det første i venstre spalte og det andre i høyre.", svar: "Det står: Han sa at København hørtes ut som en fin by. Det står ikke hva han syntes om at Hanna snakket om å reise. Resten hører til i høyre spalte. Begrunn den med noe fra utdraget, for eksempel det som står om kjøkkenet hennes." },
      { grad: 5, sp: "Skriv en scene på 150–200 ord der to personer krangler om noe helt lite (en støvsuger, en parkeringsplass, en kopp), mens leseren skjønner at det gjelder noe annet. Ingen av dem får lov til å si hva det egentlig handler om. La en annen lese den og si hva underteksten er.", svar: "Prøven er leseren: Kan hen si hva det egentlig gjelder, uten å bli fortalt det? Et godt svar har minst ett svar som ikke passer til spørsmålet, en handling som erstatter ord, og ingen forklaring på slutten. Gjettet leseren feil, trenger du ett spor til, ikke en forklaring." }
    ], antall: [1, 1, 1, 0, 1] },
    { navn: "Hva handler det egentlig om?", ferd: ["l9-tolkning"], km: "KM14193 KM14197", inn: [
      `Spør du noen hva «Den femte kroken» handler om, får du gjerne svaret «en far som maler en gang». Det er riktig, og det er feil. Det er det som *skjer*. Når Ingunn spør, mener hun noe annet.`,
      { tab: [["", "Spør", "«Den femte kroken»"], ["**Handling**", "Hva skjer?", "En far maler gangen. En nøkkel som henger igjen, blir tatt ned."], ["**Tema**", "Hva handler det egentlig om?", "å ikke klare å slippe noe, samlivsbrudd, det en familie ikke snakker om"], ["**Budskap**", "Hva vil teksten si om temaet?", "Man kan vise omsorg uten å si et ord. (Eller: Du kan male over det meste, men ikke alt.)"]] },
      `Handlingen kan to lesere bli enige om på et halvt minutt. Temaet krever litt mer. Det sies ofte med ett eller noen få ord: *ensomhet, svik, å bli voksen*. Budskapet er en hel setning, og der begynner uenigheten.

### Å tolke er å begrunne

Å **tolke** er å si hva du mener teksten betyr, og vise hvorfor. Det er ikke å gjette, og det er ikke å si hva du føler. Du peker på spor: gjentakelser, symboler, kontraster, tittelen, slutten. Derfor ligner en tolkning på en rettssak. Du legger fram en påstand, og så kommer bevisene.

Her er to elever som svarte på det samme spørsmålet: Hva er temaet i novellen?`,
      { f: merk9(`Novellen handler om en far som maler gangen, og så er det en nøkkel som sitter fast. [1] Jeg tror at temaet er skilsmisse. Det er en veldig trist novelle, og man blir trist av å lese den. [2] Forfatteren har brukt mange virkemidler. [3]`, ["Dette er handlingen. Spørsmålet var et annet.", "En følelse hos leseren. Den er ekte, men hvilket sted i teksten ga den?", "Hvilke? Og hva gjør de?"], { tittel: "Svar 1" }) },
      { f: merk9(`Jeg mener at temaet er hvor vanskelig det er å slippe noe som er over. [1] Far maler hele gangen, men han maler *rundt* nøkkelen til mor. Når den blir tatt ned, er det en gul nøkkel igjen på veggen. [2] Det kan forstås slik at hun fortsatt har en plass der, selv om hun har flyttet. [3] Man kunne også sagt at novellen handler om skilsmisse, men det forklarer ikke slutten. Der er det faren og barnet det gjelder, og det at barnet blir. [4]`, ["Temaet kommer først, med *jeg mener*.", "To bevis fra teksten.", "Her kommer tolkningen, og *kan forstås slik at* viser at det er en.", "Prøver en annen tolkning og sier hvorfor den er svakere."], { tittel: "Svar 2" }), t: "Det andre svaret er ikke bedre fordi det er lengre. Det er bedre fordi man kan kontrollere det." },
      `### Når to tolkninger er gode

En tekst kan ha flere rimelige tolkninger. Det betyr ikke at alle er like gode. Den beste forklarer *mest* av teksten, og ingenting i teksten sier imot den. Prøv det på de tre ordene Alma la til:`,
      { tab: [["Ylva", "Sunniva"], ["Teksten viser et menneske som bestemmer hva andre skal få vite.", "Teksten viser et menneske som ikke orker at andre skal ha det vondt."], ["**Bevis:** Hun hadde ikke lov. Hun spurte ingen.", "**Bevis:** Hun betalte selv. Marit gjemte telegrammet til hun døde."], ["**Vanskelig å forklare:** Hvorfor betalte hun, hvis hun ville skjule det?", "**Vanskelig å forklare:** Hun visste jo ikke om det var sant at han ikke led."]] },
      `Begge finner bevis i det samme avsnittet. Begge har også noe de ikke kan forklare. Legg merke til den nederste raden, for det er der gode tolkninger skiller seg ut. Den som tør å si «dette passer ikke helt», er lettere å tro på.

Og kanskje er begge deler sant. En person i en god roman er sjelden bare én ting. Da blir temaet i utdraget selve vansken: Kan en løgn være en god gjerning?`,
      { eks: "Finn tema og budskap i en svært kort tekst: «Hver høst skrev de på lista at taket skulle fikses. Hver vår var de enige om at det hadde holdt i år også. Da det endelig falt ned, sa alle at det kom brått.»", los: ["**Handling:** Et tak blir ikke reparert, og til slutt faller det ned.", "**Se etter mønster:** *Hver høst, hver vår.* Gjentakelsen viser at dette er en vane.", "**Se etter det som skurrer:** «Alle sa at det kom brått.» Det gjorde det ikke. Det er ironi.", "**Tema:** å utsette, eller å lure seg selv.", "**Budskap:** Det vi kaller uflaks, har vi ofte sett komme lenge. Den setningen står ikke i teksten, men både gjentakelsen og siste setning støtter den."] },
      { feil: "Temaet er: En jente som skal på tur.", rett: "Handlingen er at en jente skal på tur. Temaet kan være frihet, vennskap eller frykten for å feile.\n\nPrøv å sette temaet inn i «Teksten handler om …» uten å nevne noen personer. Går det, har du et tema." },
      { regel: "Slik skriver du en tolkning:\n1. **Påstand:** Jeg mener at temaet er …\n2. **Bevis:** I teksten står det at … (gjerne et kort sitat)\n3. **Forklaring:** Det kan forstås slik at …\n4. **Innvending:** Man kunne også sagt at …, men det forklarer ikke …", navn: "Fire steg" },
      { snakk: "Er det en løgn å skrive HAN LED IKKE til en mor når du ikke vet det? Finn først et argument for det synet du *ikke* har. Den andre skal si om argumentet er ærlig ment." }
    ], oppg: [
      { grad: 1, sp: "Handling (H), tema (T) eller budskap (B)?\na) En gutt finner en lommebok og leverer den ikke.\nb) samvittighet\nc) Det du gjemmer for andre, må du bære selv.", svar: "a) H b) T c) B" },
      { grad: 2, sp: "Skriv handlingen, et mulig tema og et mulig budskap for et eventyr eller en film alle kjenner. Bruk én setning på handlingen og én på budskapet.", svar: "For eksempel «Reven og rognebærene», fabelen der reven ikke når opp til bærene og sier at de er sure: Handling: En rev får ikke tak i rognebær og sier at de er sure. Tema: selvbedrag. Budskap: Folk snakker gjerne ned det de ikke kan få." },
      { grad: 3, sp: "En elev skriver om «Den femte kroken»: «Temaet er oppussing.» Forklar vennlig, men tydelig, hva som er galt. Bruk ett bevis fra teksten.", svar: "For eksempel: «Oppussing er det som skjer, altså handlingen. Teksten bruker det til å fortelle om noe annet. Det ser du på nøkkelen: Hadde den handlet om oppussing, ville far ha tatt den ned før han malte.»" },
      { grad: 4, sp: "Skriv en tolkning av romanutdraget med de fire stegene: påstand, bevis, forklaring, innvending. Velg selv om du vil skrive om Alma, om Hanna eller om hvem som får bestemme over sannheten. 100–150 ord.", svar: "Et godt svar har en påstand som går an å være uenig i, minst ett kort sitat, ordene *kan forstås slik at* eller noe som ligner, og en ærlig innvending. Eksempel på påstand: «Utdraget viser at det kan være ensomt å vite mye.» Bevis: «De unge syntes hun visste for mye. Det gjorde hun også.»" },
      { grad: 5, sp: "Finn en låt, et dikt eller en kort film der du er uenig med de fleste om hva den handler om. Skriv 200 ord der du legger fram den vanlige tolkningen så godt du kan, og så din egen. Vis hvilken av dem som forklarer mest.", svar: "Et godt svar er rettferdig mot den vanlige tolkningen: Den som liker den, skal kjenne seg igjen. Så kommer din, med steder i verket som den vanlige ikke kan forklare. Slutt med å si hva din egen tolkning *heller ikke* forklarer." }
    ], antall: [1, 0, 1, 0, 0] },
    { navn: "Hvem får se?", ferd: ["s9-synsvinkel"], km: "KM14187 KM14188", inn: [
      `Vi vet ikke hva Alma tenkte da hun så på blanketten. Det er ikke fordi forfatteren har glemt det. Peder forteller, og Peder kan ikke vite det. **Synsvinkelen** er hvem leseren får se historien gjennom, og den bestemmer hva leseren får vite, hva hen må gjette, og hvem hen holder med.`,
      { tab: [["Synsvinkel", "Slik høres det ut", "Leseren får vite"], ["førsteperson (jeg)", "*Jeg* så henne lese det tre ganger.", "det én person så og tenkte"], ["tredjeperson, én person", "*Hun* leste det tre ganger. Det kunne ikke stemme.", "det samme, men fortelleren står litt utenfor"], ["allvitende", "Hun leste det tre ganger. I København satt Edvard og ante ingenting.", "alt, også det ingen av personene vet"]] },
      `### To utgaver av det samme jeg

I *Seks ord* er det noe mer. Peder som *opplever*, er tolv år. Peder som *forteller*, er over sytti. Den ene står i døra med for store støvler. Den andre vet hvordan det gikk. Det heter det **opplevende** og det **fortellende** jeg.

> Jeg så henne lese det tre ganger. Så satte hun seg.

Her er det tolvåringen som ser.

> Seks ord og ett komma. Jeg har talt dem mange ganger siden.

Her er det den gamle mannen som taler. Avstanden mellom de to er på seksti år, og i en slik avstand er det plass til mye. En som forteller lenge etterpå, velger hva han tar med, og han velger det med vilje.

### Samme scene, to synsvinkler

Ylva og Samir fikk i oppgave å skrive øyeblikket da konvolutten skifter hender. Dette er deres egne versjoner. De står ikke i romanen, og de beviser ingenting.`,
      { rad: [{ f: boks9(`<b>Fra Alma, av Ylva</b><p style="margin:.4em 0 .6em">Pennen var nesten tørr. Seks ord. Hun visste hva de betydde, og hun visste hva kjøkkenet på Lind ville være til våren: et vindu uten lys.</p><p style="margin:0">Det var gutten som ventet nå. Hun rakte ham konvolutten og så ikke på ham. «Skynd deg», sa hun, og håpet at han ikke gjorde det.</p>`), t: "Leseren ser en grunn." }, { f: boks9(`<b>Fra Hanna, av Samir</b><p style="margin:.4em 0 .6em">Hun hørte støvlene før hun hørte bankingen. De var altfor store. Hun hadde sagt at han måtte legge avis i dem.</p><p style="margin:0">Det sto en gutt på trappa, og bak ham var det bare vær. Han hadde vann i øynene og smilte. Hun tenkte: Nå kommer det. Nå reiser jeg.</p>`), t: "Leseren håper sammen med henne." }], t: "Den samme kvelden. Det er ikke de samme opplysningene, og det er ikke den samme den det er synd på." },
      `Ingen av dem *sier* hva leseren skal føle. Ylva lar Alma tenke på et vindu uten lys. Samir lar Hanna tenke på avispapir i støvlene. Det er detaljene personen legger merke til, som gjør synsvinkelen levende. En typograf ser på skriften. En fisker ser på vinden.

### Hold deg inne i ett hode`,
      { feil: "Samir skrev i første utkast: «Hanna åpnet døra og smilte. Peder frøs og tenkte på mor. Hun lurte på om han var sulten.»", rett: "«Hanna åpnet døra og smilte. Peder skalv. Hun lurte på om han var sulten.»\n\nHanna kan se at han skjelver. Hun kan ikke vite at han tenker på moren sin. Glir du over i et annet hode uten å ville det, mister leseren fotfestet." },
      `Du kan skifte synsvinkel, men gjør det tydelig: med et nytt avsnitt, en tom linje eller et nytt kapittel.

### Tid: framover og bakover

Du har alt møtt **frampeket**, det lille varselet. Det motsatte heter **tilbakeblikk**: Fortellingen stopper, og vi får vite noe fra før. «Det var vinteren før, da det kom telegram til gamle Marit Nøst» er et tilbakeblikk. Det er der fordi leseren trenger å vite *hvorfor* Ylva mistenker Alma.

Begge kan ødelegges av å bli forklart. «Lite visste hun at dette ville bli den verste dagen i livet hennes» er et frampek med blinkende lys. «Hun lot nøkkelen stå i døra. Hun skulle jo bare være borte en time» gjør samme jobben uten å rope.

Slik kan en scene bli bedre fra første til andre utkast:`,
      { f: merk9(`Ida var veldig nervøs. [1] Hun visste ikke at noe forferdelig skulle skje. [2] Hun hadde vært nervøs siden i fjor, da hun også hadde vært nervøs fordi hun skulle synge, og da gikk det dårlig. [3] Hun gikk inn på scenen.`, ["Forteller hva hun føler i stedet for å vise det.", "Et frampek som roper. Og hvem er det som vet dette, hvis synsvinkelen er Idas?", "Tilbakeblikket kommer som en forklaring og stopper scenen."], { tittel: "Første utkast" }) },
      { f: merk9(`Ida hadde knyttet skoene tre ganger. [1] Læreren holdt opp tre fingre, så to. Notene lå på stolen hjemme, men hun kunne dem. Hun kunne dem i fjor også. [2] Da hadde det vært så stille i salen at hun hørte noen lete etter en karamell. [3]

Hun gikk inn i lyset.`, ["Nå *ser* vi at hun er nervøs.", "Frampek og tilbakeblikk på samme sted. Vi aner at det gikk galt sist.", "Én lyd er nok. Resten av katastrofen klarer leseren selv."], { tittel: "Andre utkast" }) },
      { eks: "Skriv om fra jeg til tredjeperson uten å skifte synsvinkel: «Jeg hørte at de lo på rommet ved siden av. Det var sikkert av meg.»", los: ["**Bytt pronomen:** *jeg* blir *han* (eller et navn), *meg* blir *ham*.", "**Behold det han ikke vet.** Han tror at de ler av ham. Det må fortsatt være noe han tror, ikke noe fortelleren slår fast.", "**Resultat:** «Elias hørte at de lo på rommet ved siden av. Det var sikkert av ham.»", "**Sjekk:** Ordet *sikkert* hører til tankene hans. Skriver du «De lo av ham», har fortelleren gått over i det andre rommet."] },
      { regel: "- Velg ett hode, og bli der. Skriv bare det personen kan se, høre, huske eller tenke.\n- La personen legge merke til det *akkurat hen* ville lagt merke til.\n- Frampek: lite og tidlig. Tilbakeblikk: kort, og bare når leseren trenger det.\n- Les scenen fra en annen persons øyne før du bestemmer deg.", navn: "Når du skriver" },
      { tenk: "Forfatteren kunne ha brukt en allvitende forteller i «Seks ord». Hva ville leseren ha fått, og hva ville romanen ha mistet?", svar: "Leseren ville fått vite hva alle tenkte, og hvem som satte kommaet. Da ville det ikke vært noe å dømme i. Romanen ville mistet tvilen, og grunnen til å lese nøye." }
    ], oppg: [
      { grad: 1, sp: "Hvilken synsvinkel er dette?\na) Hun kjente at det trakk. Hvem hadde åpnet vinduet?\nb) Ingen på toget visste at sjåføren hadde bursdag, og han sa det ikke.\nc) Jeg hadde aldri likt den trappa.", svar: "a) Tredjeperson, én person. b) Allvitende. c) Førsteperson." },
      { grad: 2, sp: "Synsvinkelen er hos Jens. Hvilken setning bryter den?\n«Jens så bort på Mari. Hun bladde i boka. Hun hadde lest det samme avsnittet fire ganger uten å få det med seg. Jens lurte på om hun var sint.»", svar: "«Hun hadde lest det samme avsnittet fire ganger uten å få det med seg.» Det kan bare Mari vite. Jens kan for eksempel se at hun ikke har bladd om på lenge." },
      { grad: 3, sp: "Gjør frampeket stillere: «Han ante ikke at isen snart skulle knekke under ham.»", svar: "For eksempel: «Isen sang litt, slik den pleide i mars.» Eller: «Det var ingen andre spor på vannet.» Leseren merker det, men personen gjør det ikke." },
      { grad: 4, sp: "Skriv en scene på 80–100 ord der noen henter en jakke i en gang. Skriv den én gang gjennom en som tror det er en tyv, og én gang gjennom den som henter jakka. Ingen av dem får si høyt hva de tror.", svar: "Et godt svar har de samme bevegelsene i begge, men ulike detaljer. Den som er redd, legger merke til lyder, hender og avstanden til telefonen. Den som henter jakka, legger kanskje merke til at den er flyttet, og at det ikke lukter som før." },
      { grad: 5, sp: "Skriv kvelden 13. november gjennom en ny person: inspektøren, moren til Peder, en nabo ved naustene eller den som sendte telegrammet i København. 250–300 ord. Du må ikke finne opp noe som strider mot det som står i utdragene, og du skal ikke avgjøre hvem som satte kommaet. Bruk ett frampek og ett tilbakeblikk.", svar: "Sjekk først fakta: linja nede til om kvelden, telegram 21.40, Peder ut 22.05, sterk vind, Hanna i kjøkkenvinduet. Et godt svar bruker det personen kan vite, og ikke mer: En nabo kan se en gutt gå baklengs, men ikke hva som står i konvolutten. Frampeket skal være så lite at leseren ikke er sikker på at det er et." }
    ], antall: [1, 1, 1, 0, 1] },
    { navn: "Test deg selv", km: "KM14193 KM14187 KM14194", inn: [
      `Tiril skrev en kort novelle til kapittelprøven. Den er på omtrent 250 ord. Les den to ganger: først i vanlig fart, så med blyant.`,
      { les: "Benken", av: "Tiril, 9B", tekst: BENKEN },
      `### Før du svarer

Når du skal skrive om en novelle, er det fristende å begynne å skrive med en gang. Bruk heller fem minutter på å samle spor:`,
      { tab: [["Se etter", "Spør", "I «Benken»"], ["gjentakelse", "Hva kommer igjen?", "strekene, slipeklossen, runden"], ["forandring", "Hva er annerledes på slutten?", "Han sliper ikke."], ["det usagte", "Hva snakker de *ikke* om?", "strekene, og hvorfor gutten er der"], ["tid", "Hvor hopper teksten?", "september, oktober, en mandag i november"]] },
      `Så velger du *ett* spor og følger det helt ut. Et svar som sier litt om ti virkemidler, sier som regel ingenting om noen av dem. Et svar som følger slipeklossen fra første til siste linje, kommer til bunns i teksten.

Vis hvor du ser det. Korte sitater er best, gjerne bare noen få ord midt i din egen setning: *Arnesen slutter å se på strekene som hærverk når han oppdager at de står «ytterst til venstre», der én får plass.* Et sitat på fem linjer gjør at det er novellen som svarer, ikke du.

Skriv om teksten i presens: *Arnesen setter seg*, ikke *Arnesen satte seg*. Slik gjør man når man skriver om litteratur, for i boka skjer det på nytt hver gang noen leser. Forfatteren derimot hører hjemme i sin egen tid: *Tiril skrev* novellen i februar, men *Arnesen setter seg* hver gang.

### Middels eller godt?

Spørsmålet var: *Hvorfor legger Arnesen slipeklossen i lomma?*`,
      { rad: [{ f: boks9(`<b>Middels</b><p style="margin:.4em 0 0">Arnesen legger slipeklossen i lomma fordi han ikke vil slipe mer. Han har blitt snill mot gutten. Det er et symbol.</p>`), t: "Riktig, men stopper for tidlig." }, { f: boks9(`<b>Bedre</b><p style="margin:.4em 0 0">Hele høsten har Arnesen slipt bort streken, og hver dag har den kommet igjen. Den siste morgenen er det to, «tett i tett». Den andre må være for ham. Da han lar dem stå, svarer han gutten, og ingen av dem trenger å si noe.</p>`), t: "Begrunner med det som gjentas, og det som er nytt." }] },
      { feil: "Forfatteren har brukt symbol, frampek og undertekst for å gjøre teksten mer spennende.", rett: "Strekene blir et tegn på at gutten var der, og de er det eneste han «sier» før november.\n\nEt virkemiddel er ikke et svar. Si hva det gjør akkurat her." }
    ], oppg: [
      { grad: 1, sp: "Hvilken synsvinkel har «Benken»? Finn en setning som viser det.", svar: "Tredjeperson, én person: Vi følger Arnesen og får vite hva han tenker: «I september tenkte han på kniven.» Vi får aldri vite hva gutten tenker." },
      { grad: 2, sp: "«Resten av benken var aldri full.» Hva får Arnesen vite, og hva får leseren vite?", svar: "At den som sitter ytterst til venstre, sitter alene. Det står ikke rett ut, men det ytterste stedet er valgt for å gi plass til andre som ikke kommer." },
      { grad: 3, sp: "Gjør rede for tema og budskap i «Benken» med to–tre setninger. Bruk minst ett sitat.", svar: "For eksempel: Temaet er ensomhet og det å bli sett. Arnesen ser først bare «kniven», men oppdager etter hvert et menneske. Budskapet kan være at det skal lite til for å vise noen at du har lagt merke til dem." },
      { grad: 4, sp: "Sammenlign slutten i «Den femte kroken» og i «Benken». Hva er likt i det personene gjør, og hva er ulikt i det leseren får vite?", svar: "Likt: En handling sier det personene ikke sier. Barnet blir og ber om kaffe, og Arnesen lar strekene stå. Begge ødelegger ikke et merke: Nøkkelformen og strekene er spor etter noen. Ulikt: I «Den femte kroken» vet vi hva som er skjedd i familien. I «Benken» får vi aldri vite hvorfor gutten sitter alene. Den slutten er mer åpen." },
      { grad: 5, sp: "Skriv en novelle på 300–500 ord der en ting (ikke en nøkkel og ikke en benk) er med minst tre ganger og betyr noe annet til slutt enn i begynnelsen. Bruk én synsvinkel. Skriv etterpå fem setninger om hva du strøk, og hvorfor.", svar: "Vurder med listen fra kapitlet: Holder synsvinkelen? Er tingen gjentatt uten å bli forklart? Har slutten en handling i stedet for en forklaring? Det siste du bør stryke, er nesten alltid den siste setningen." }
    ] }
  ],
  sam: ["Undertekst er det personene mener, men ikke sier. Se etter pauser, svar som skurrer, og det de gjør med hendene.", "Et frampek er et tidlig varsel. Et symbol er en ting som betyr mer enn seg selv, ofte fordi den gjentas eller får en viktig plass.", "Handling er det som skjer, tema er det teksten egentlig handler om, og budskap er hva den sier om temaet.", "En tolkning er en påstand med bevis. Den beste forklarer mest av teksten.", "Synsvinkelen bestemmer hva leseren får vite. Hold deg inne i ett hode.", "I en jeg-roman kan den som forteller, være mye eldre enn den som opplever."] }]];
}
