/* Norsk 8, kapittel 2: novellen, synsvinkel, å skrive en novelle, tegnsetting. Se norsk-8.js for rammen rundt. */
{
const { NATT, AMB, GUL8, ROD8, BLA8, GRO8, LIL8, ORA8, GRA8, PAP8, BLK8, nn, p8, r8, c8, t8, ark8, STOPP, skilt8, boks8, rapport, ramme8, merk8, setn8, lapper8 } = BOKER["norsk-8"].v;

const TOFLER = `Faren til Håvard gikk på ved Sykehuset.

Jonas så ham gjennom ruta før døra gikk opp. Han sto under lykta med en hvit plastpose i hånda og så ikke på bussen, enda den stoppet rett foran ham. Så gikk han inn og ble stående foran sjåføren uten å si noe, helt til sjåføren sa: «Det går bra.»

Jonas dro hetta fram. Han kunne ha sagt hei. Han hadde spist frokost hos dem kanskje hundre ganger, og faren til Håvard stekte egg i skjorte og slips og kalte ham Jonas i hvalen. Men siden skolestart hadde Håvard vært på skolen i fire dager. Jonas hadde skrevet «alt bra?» én gang og fått en tommel opp. Det er ikke lett å svare på en tommel.

Faren satte seg tre seter foran. Posen la han på setet ved siden av, forsiktig, som om den sov.

Det var tøfler i den. Jonas så det da de kjørte under lyktene mot Torget: et par blå tøfler med filt inni, og et brilleetui. Han visste hvem sine de var. De pleide å stå rett innenfor døra hjemme hos Håvard, og man snublet alltid i dem, og da ropte moren til Håvard fra kjøkkenet: «Er det du eller tøflene mine som ligger der?»

Hvorfor kjører man hjem med noens tøfler?

Det fantes grunner. Jonas lette etter dem. Hun kunne ha fått nye. De kunne være skitne og skulle vaskes. Man kan vaske tøfler.

På Torget gikk det på en gjeng som lo av noe. En av dem hadde en halv pizza i eske og sa til hele bussen at det bare var å forsyne seg. Faren til Håvard snudde seg og smilte til ham. Det var et helt vanlig smil. Det ble bare sittende litt for lenge. Jonas så det i ruta, også etter at han hadde snudd seg tilbake.

Industriveien. Kvernbrua. Jonas skulle av på Kvernbrua. Døra gikk opp, den kalde lufta kom inn, og han ble sittende. Døra gikk igjen.

Han tok fram telefonen. «Så faren din på bussen», skrev han. Han slettet det. «Er hun», skrev han. Han slettet det også.

Så reiste han seg. Det var ikke noe han bestemte. Han gikk de tre setene framover mens gulvet svingte under ham, og han tenkte at nå måtte han vite hva han skulle si, og så var han framme og visste det ikke.

«Hei», sa Jonas.

Faren til Håvard så opp. Det tok litt tid. Så flyttet han posen fra setet og opp på fanget.

Jonas satte seg.

Det trakk kaldt fra ruta. De kjørte forbi bensinstasjonen og det store treet med lys i, det som ingen hadde tatt ned siden jul.

«Vi har matteprøve på mandag», sa Jonas.

«Å ja», sa faren til Håvard. «I hva?»

«Brøk.»

«Brøk», sa faren til Håvard. Han nikket, som om det var en by han hadde vært i en gang. «Det var hun som kunne brøk.»

Jonas så på posen. Han så på hendene som holdt den. Så begynte han å fortelle om fellesnevneren. Han forklarte det dårlig, og så forklarte han det en gang til. Man må finne et tall som begge går opp i, sa han, ellers går det ikke an å legge dem sammen. Faren til Håvard hørte etter. Noen ganger sa han «ja» på feil sted.

På Steinåsen reiste han seg. «Takk for følget», sa han og la hånda på hodet til Jonas et øyeblikk, slik han pleide å gjøre med Håvard. Så gikk han av, med lange skritt og hendene i lommene, mot et hus med lys i alle vinduene.

Bussen hadde begynt å kjøre da Jonas så posen. Den lå igjen på setet.

Han trykket på stoppknappen.

«Det er ikke stopp før Skolen», sa sjåføren.

«Det går bra», sa Jonas.

Da han gikk av, hadde det begynt å regne. Han la posen under jakka. Hjem til Kvernbrua var det kortest over jordet. Til Steinåsen var det to kilometer tilbake langs veien. Han sto litt under lykta.

Så gikk han langs veien.`;

/* Spenningskurven, med stoppene som tidslinje */
const kurve8 = () => ark8(640, 390, p8("M50 330H610", "none", "var(--ink)", 3) + p8("M60 268C150 262 200 236 262 206S372 150 408 122S470 62 498 60S540 150 566 176L604 196", "none", ROD8, 6)
  + [["Sykehuset", 84], ["Torget", 180], ["Kvernbrua", 290], ["Steinåsen", 526], ["Skolen", 612]].map(([n, x]) => c8(x, 330, 6, "var(--ink)") + t8(x, 360, n, { s: 17 })).join("")
  + [[84, 267, "1"], [290, 193, "2"], [408, 122, "3"], [498, 60, "4"], [600, 194, "5"]].map(([x, y, n]) => c8(x, y, 16, ROD8) + t8(x, y + 6, n, { s: 18, f: "#fff", v: 700 })).join("")
  + t8(106, 300, "midt i handlingen", { s: 17, a: "start" }) + t8(250, 168, "han blir sittende", { s: 17, a: "end" }) + t8(382, 104, "han setter seg", { s: 17, a: "end" }) + t8(478, 34, "«Det var hun som kunne brøk.»", { s: 17, a: "end" }) + t8(638, 162, "slutten", { s: 17, a: "end", v: 500 }), "Spenningskurven i novellen Tøfler, tegnet over stoppene på linja. Den stiger fra Sykehuset til like før Steinåsen og faller mot Skolen.", 600);
/* Hvor mange hoder ser vi inn i? */
const hoder8 = () => { const H = (x, y, lys, n) => c8(x, y, 20, lys ? GUL8 : "color-mix(in srgb,var(--ink) 22%,var(--kort))", `stroke="var(--ink)" stroke-width="2.4"`) + p8(`M${x - 30} ${y + 62}C${x - 30} ${y + 32} ${x - 16} ${y + 26} ${x} ${y + 26}S${x + 30} ${y + 32} ${x + 30} ${y + 62}Z`, lys ? GUL8 : "color-mix(in srgb,var(--ink) 22%,var(--kort))", "var(--ink)", 2.4) + t8(x, y + 84, n, { s: 17 }); return ark8(640, 200, [["jeg-forteller", 1, 0], ["personal", 1, 0], ["allvitende", 1, 1]].map(([n, a, b], i) => { const x = 107 + i * 213; return t8(x, 26, n, { s: 21, v: 700 }) + H(x - 42, 72, a, i ? "Jonas" : "jeg") + H(x + 42, 72, b, "faren") + (i === 0 ? "" : ""); }).join("") + p8("M213 40V180M427 40V180", "none", "color-mix(in srgb,var(--ink) 25%,var(--kort))", 2), "Tre bilder med to personer i hvert. Hos jeg-fortelleren og den personale fortelleren er ett hode lyst. Hos den allvitende er begge lyse.", 600); };

const kapittel2 = { navn: "Første runde", f: skilt8(2), laer: ["å kjenne igjen det som er typisk for en novelle", "å finne vendepunktet og begrunne valget", "å skille mellom jeg-forteller, personal og allvitende forteller", "å skrive scener og bruke referat der det trengs", "å bruke kolon, semikolon, strek og hermetegn"],
  inn: [`Den andre gangen redaksjonen kjørte med N8, regnet det. Ved Sykehuset gikk det på en mann med en hvit plastpose. Han satt alene med posen på setet ved siden av seg, og på Steinåsen gikk han av. Det var alt som skjedde.

Emine klarte ikke å la det være. Hun visste ikke hvem han var. Hun visste ikke hva som var i posen, og hun hadde ikke tenkt å spørre. I stedet diktet hun. Hun fant på en gutt, en venn og et par tøfler. Hele helga skrev hun, og på mandagen leverte hun fire sider til Halvard og sa at det sikkert var altfor langt.

Det var det. Den ble hengt i ramme 2 likevel. Handlingen begynner ved Sykehuset og slutter ved Skolen, og det er akkurat der den skal leses.`],
  del: [
    { navn: "Alt som er med, betyr noe", ferd: ["l8-novelle"], km: "KM14193 KM14194", inn: [
      `Les novellen uten å stoppe. Etterpå skal vi ta den fra hverandre.`,
      { les: "Tøfler", av: "Novelle av Emine Yılmaz. Ramme 2", tekst: TOFLER },
      `Hva har skjedd med moren til Håvard? Det står ikke. Likevel vet du det, og du vet omtrent hvor i teksten du skjønte det. Slik virker en god novelle. Den stoler på leseren.

En **novelle** er en kort, diktet fortelling som gjerne kan leses på én gang. Den har få personer og går over kort tid, og den samler seg om én viktig hendelse. En roman har plass til år, slekter og sidespor. En novelle har plass til en busstur.`,
      { tab: [["", "Novelle", "Roman"], ["personer", "få", "ofte mange"], ["tid", "kort: minutter, timer, en dag", "ofte lang: måneder eller år"], ["handling", "én viktig hendelse", "flere som griper i hverandre"], ["slutt", "ofte åpen", "mer blir avklart"]] },
      `### Oppbygningen

Måten en tekst er bygd opp på, kalles **komposisjon**. Mange noveller begynner **in medias res**, som er latin for «midt i tingene». Vi får ingen presentasjon av Jonas. Faren til en venn går på en buss, og så er vi i gang. Det vi trenger å vite, kommer i små biter underveis: frokostene, slipset, de fire dagene på skolen. Når teksten på den måten hopper bakover i tid, kalles det et **tilbakeblikk**.

Så stiger spenningen. Her er det ikke fordi noe eksploderer. Den stiger fordi vi skjønner mer og mer, samtidig som Jonas prøver å la være å skjønne det.`,
      { f: kurve8(), t: "Spenningskurven i «Tøfler». Hele novellen varer fra Sykehuset til Skolen, 25 minutter." },
      `### Vendepunktet

**Vendepunktet** er stedet der noe forandrer seg for hovedpersonen, slik at det ikke går an å komme tilbake til slik det var. Det trenger ikke være dramatisk. Hvor er det i «Tøfler»?

Mange vil peke på *«Så reiste han seg. Det var ikke noe han bestemte.»* Fram til da har Jonas gjemt seg bak hetta. Etterpå er han med. Andre vil peke på *«Det var hun som kunne brøk.»* Det er her sannheten kommer, og den kommer i et eneste lite ord: **kunne**. Faren sier ikke *kan*. Begge svarene kan forsvares. Det som ikke går, er å svare «slutten». Slutten er det vendepunktet fører til.

### Tingene i teksten

I en novelle er det liten plass, så det som er med, er med av en grunn. Tøflene er en ting, men de er også moren: Vi hører stemmen hennes bare én gang, og da er det tøflene hun snakker om. Når Jonas legger dem under jakka i regnet, er det ikke for tøflenes skyld.

Så er det brøken. En fellesnevner er et tall som gjør at to brøker kan legges sammen. Les avsnittet om igjen, og tenk på de to som sitter ved siden av hverandre. *«Man må finne et tall som begge går opp i, ellers går det ikke an å legge dem sammen.»* Det handler om matematikk. Det handler om noe annet også.`,
      { visste: "Den russiske forfatteren Anton Tsjekhov skrev hundrevis av noveller og ga et råd som mange siterer: Henger det et gevær på veggen i første akt, må det gå av senere. Han mente at en forfatter ikke skal ta med noe som ikke blir brukt." },
      `### En åpen slutt

Vi får ikke vite hva som skjer når Jonas ringer på. Novellen har en **åpen slutt**. Åpen betyr ikke uferdig. Det viktigste er avgjort: Jonas valgte vei. Han går dit det er vanskelig, og ikke hjem.`,
      { eks: "«Hva er temaet i novellen?» En elev svarer: «Den handler om en gutt på en buss.» Hvordan kan svaret bli bedre?", los: ["Svaret forteller **handlingen**, altså det som skjer. Spørsmålet gjelder **temaet**, altså det teksten dypest sett dreier seg om.", "Spør: Hva er det Jonas strever med? Han vet ikke hva man sier til en som sørger.", "Skriv det som en hel tanke: «Temaet er hvor vanskelig det er å møte andres sorg, og at det kan være nok å sette seg ned.»", "Bevis det med teksten: Jonas sletter to meldinger. Det han til slutt sier, er at de har matteprøve. Det er ikke ordene som hjelper."] },
      { regel: "Når du skal forstå en novelle, så spør:\n- Hvem følger vi, og hva vil hen?\n- Når blir det umulig å gå tilbake til slik det var? Der er vendepunktet.\n- Hvilken ting blir nevnt mer enn én gang? Hvorfor?\n- Hva lar teksten være å si?", navn: "Fire spørsmål" },
      { tenk: "«Det går bra» står to ganger i novellen. Hvem sier det, og til hvem? Hva gjør gjentakelsen med betydningen?", svar: "Først sier sjåføren det til faren, da han ikke får sagt noe. Så sier Jonas det til sjåføren, da han må gå av på feil sted. Den første gangen er det en liten vennlighet fra en fremmed. Den andre gangen er det Jonas som tar vennligheten videre. Ordene er de samme, men nå er det han som er den voksne." }
    ], oppg: [
      { grad: 1, sp: "Finn setningene i «Tøfler»:\na) Hvor får vi vite hva som er i posen?\nb) Hvor bor Jonas?\nc) Hvor lang tid går det fra første til siste setning, omtrent?", svar: "a) «Det var tøfler i den.» b) Ved Kvernbrua. c) Rundt 25 minutter: fra 22.42 ved Sykehuset til 23.07 ved Skolen, og så litt til." },
      { grad: 2, sp: "Finn et tilbakeblikk i novellen. Hva får vi vite der som vi ikke kunne ha sett på bussen?", svar: "For eksempel avsnittet om frokostene, eller om tøflene som alle snubler i. Der får vi vite at Jonas er nesten som en i familien, og hvordan moren var. Uten det ville tøflene bare vært tøfler." },
      { grad: 3, sp: "Hvor mener du vendepunktet er? Skriv tre–fire setninger. Ta med et sitat og en begrunnelse.", svar: "To gode svar: Når Jonas reiser seg («Det var ikke noe han bestemte»), for da slutter han å gjemme seg. Eller når faren sier «Det var hun som kunne brøk», for da vet både Jonas og leseren det sikkert. Begrunnelsen skal si hva som er annerledes etterpå." },
      { grad: 4, sp: "Emine skrev først en lengre slutt. Den gikk slik: «Han ringte på. Håvard åpnet. ‘Mamma er død’, sa Håvard, og så gråt de begge to lenge.» Halvard satte en strek i margen og skrev «Må vi?» Hva mente han? Hvilken slutt er best, og hvorfor?", svar: "Halvard mente at leseren alt har forstått det. Den lange slutten sier rett ut det teksten har latt oss finne selv, og den flytter det viktige valget bort fra Jonas. Man kan likevel mene at noen lesere trenger å få det bekreftet, eller at møtet med Håvard er det historien egentlig bygger opp til. Et godt svar sier hva som går tapt med hver av sluttene." },
      { grad: 5, sp: "Forklar hvordan samtalen om brøk både er helt hverdagslig og det viktigste i novellen. Bruk minst to sitater, og vis hva de betyr utover det som står.", svar: "Et godt svar viser de to lagene. På overflaten er det lekser. Under ligger det at faren sier «kunne» og ikke «kan», altså at moren er borte. Forklaringen til Jonas, «Man må finne et tall som begge går opp i», kan også leses som et bilde på de to: De må finne noe felles for å kunne sitte der sammen. At faren «sa ‘ja’ på feil sted», viser at det ikke er brøken han hører på, men stemmen." }
    ], antall: [1, 1, 0, 0, 1] },
    { navn: "Hvem ser vi med?", ferd: ["l8-synsvinkel"], km: "KM14193 KM14187", inn: [
      `Halvard ga klassen en oppgave: Skriv den samme bussturen sett av noen andre enn Jonas. Han fikk inn tjuefire tekster. Fire av dem viser godt hva som skjer når en historie bytter forteller. Her er tre av dem.`,
      { les: "Tre fortellere", av: "Fra 8B", tekst: `**A.** Jeg kjente ham igjen med en gang. Man drar ikke hetta så langt ned hvis man ikke vil bli sett, og det var greit, for jeg ville ikke bli sett jeg heller. Hun på avdelingen hadde spurt om jeg ville ha med meg tingene i dag eller komme tilbake. Jeg sa i dag. Nå angret jeg. Jeg visste ikke hvor jeg skulle gjøre av dem når jeg kom hjem. Så sto han der og sa hei.

**B.** Jonas dro hetta fram. Hadde han sett ham? Det så ikke sånn ut. Mannen tre seter foran satt helt stille. Kunne det være at han sov? Jonas håpet det, og så skammet han seg over å håpe det.

**C.** Det var ellers en helt vanlig kveld på N8. Jonas trodde at han var den eneste som hadde sett posen, men det hadde sjåføren også, og pizzagjengen bakerst, som derfor ble stille ved Industriveien uten å si til hverandre hvorfor. Faren til Håvard la ikke merke til noe av dette. Han tenkte på at det var søppeltømming på mandag. Om ti år ville Jonas fortsatt huske lukta av den pizzaen.` },
      `Hendelsen er den samme. Historien er det ikke. Forskjellen ligger i **synsvinkelen**: stedet vi ser alt fra. Forfatteren velger hvem vi får følge, og med det velger hen også hva vi *ikke* får vite.

- **Jeg-fortelleren** (A) er med selv og sier *jeg*. Vi får tankene innenfra, men bare fra ett hode.
- **Den personale fortelleren** (B) sier *han* eller *hun*, men holder seg inne i én person. Vi ser det Jonas ser, og vi lurer på det han lurer på. Slik er «Tøfler» skrevet.
- **Den allvitende fortelleren** (C) kan se inn i alle hodene, og vet også det ingen av dem vet: hva som skjer om ti år.`,
      { f: hoder8(), t: "Tell hodene vi får se inn i. Det skiller den personale fortelleren fra den allvitende." },
      `Fortelleren er ikke det samme som forfatteren. Emine er forfatteren. Hun er tretten år og har aldri mistet noen. Fortelleren er stemmen hun har laget, og den kan være en gammel mann, en hund eller ingen bestemt.`,
      { regel: "Slik finner du synsvinkelen:\n1. Står det *jeg* utenfor replikkene? Da er det en jeg-forteller.\n2. Hvis ikke: Får vi vite tankene til bare én person? Da er fortelleren personal.\n3. Får vi vite tankene til flere, eller noe som skal skje senere? Da er fortelleren allvitende.", navn: "Tre spørsmål" },
      `### Fortelleren som ikke er til å stole på

En jeg-forteller sier bare det hen selv har sett, og noen ganger sier hen ikke engang det. Når vi får grunn til å tvile, kaller vi fortelleren **upålitelig**. Les denne:

> Jeg rørte aldri den pizzaen. Jeg så på den, det er lov. Og hvis det mangler et stykke, var det mørkt, og da kan hvem som helst ha tatt feil av hvem sitt det var.

Teksten sier at han er uskyldig. Teksten viser at han ikke er det. Avstanden mellom de to er det morsomme, og det er leseren som må gjøre jobben.

### Ingen forteller i det hele tatt?

Den fjerde teksten var levert uten navn. Den var på nynorsk og så ut som noe vi har sett før.`,
      { f: rapport("Natt til laurdag 18. september 2027", [["22.42", "Sjukehuset. Ein mann med kvit pose går på. Betaler ikkje. Eg spør ikkje."], ["22.46", "Torget. Pizza."], ["23.03", "Steinåsen. Mannen går av."], ["23.05", "Ein gut vil av midt mellom to stopp. Får nei."], ["23.07", "Skulen. Guten går av. No er det han som har posen."]]), t: "Fra den fjerde besvarelsen." },
      `Her står det ikke én tanke. Likevel er det en synsvinkel: Vi ser bare det som kan ses fra førersetet. Fortelleren sier riktignok *eg*, men røper ikke hva han tenker eller føler. En forteller som bare registrerer det ytre, kalles ofte **objektiv** eller **refererende**. Leseren får enda mer å gjøre. Den siste linja inneholder hele novellen, men bare for den som legger to og to sammen.

«Hvem har skrevet denne?» spurte Halvard. Det ble stille. Så sa Live at det var henne, og at hun bare hadde gjettet på formene. Halvard sa at det var rart, for alle gjetningene var riktige.`,
      { eks: "Skriv om fra jeg-forteller til personal forteller:\n«Jeg så at hun smilte. Jeg skjønte ikke hvorfor, men jeg smilte tilbake.»\nHva må du endre, og hva kan du ikke endre?", los: ["Bytt *jeg* med *han*, *hun* eller et navn: «Dawit så at hun smilte. Han skjønte ikke hvorfor, men han smilte tilbake.»", "Tankene kan bli stående, for vi er fortsatt inne i samme hode.", "Du kan **ikke** skrive hvorfor hun smilte. Det vet ikke Dawit. Skriver du «Hun smilte fordi han hadde ketsjup på nesa», har fortelleren blitt allvitende."] },
      { feil: "Fortelleren i «Tøfler» er allvitende, for hen vet hva Jonas tenker.", rett: "Fortelleren er personal. Vi får vite hva Jonas tenker, men aldri hva faren til Håvard tenker. Vi ser bare smilet hans i ruta.\n\nÅ kjenne tankene til én person er ikke å vite alt." },
      { tenk: "Hvilken av versjonene A, B og C ville du valgt hvis du skulle holde leseren i uvisshet lengst mulig? Begrunn.", svar: "B holder best på hemmeligheten, for Jonas vet ikke selv hva som har skjedd, og han vil helst ikke vite det. A må enten røpe det tidlig eller lure leseren, siden faren vet alt. C kan velge hva den vil fortelle, men da kan leseren kjenne seg lurt fordi fortelleren visste det hele tida." }
    ], oppg: [
      { grad: 1, sp: "Hvilken forteller er det?\na) Hun visste ikke at mannen bak henne tenkte akkurat det samme.\nb) Vi løp. Jeg var sikker på at bussen hadde gått.\nc) Live så på klokka. Kom han ikke snart? Kanskje han hadde glemt henne.", svar: "a) Allvitende. b) Jeg-forteller. c) Personal." },
      { grad: 2, sp: "Finn setningen i tekst C som bare en allvitende forteller kan si. Det finnes mer enn én.", svar: "For eksempel «Om ti år ville Jonas fortsatt huske lukta av den pizzaen» (framtiden), «Han tenkte på at det var søppeltømming på mandag» (tankene til en annen enn Jonas) eller at pizzagjengen ble stille «uten å si til hverandre hvorfor»." },
      { grad: 3, sp: "Skriv en kort scene (fem–åtte setninger) fra bussen sett fra pizzagjengen. Bruk jeg-forteller. Vis at jeg-personen skjønner at noe er galt, men ikke hva.", svar: "Et godt svar holder seg til det jeg-personen kan se: posen, smilet som varte for lenge, gutten som flyttet seg framover. Jeg-personen kan gjette, men ikke vite. For eksempel: «Han smilte til meg. Jeg fikk lyst til å si unnskyld, og jeg ante ikke for hva.»" },
      { grad: 4, sp: "Lag en upålitelig forteller. Skriv seks–åtte setninger der jeg-personen forklarer hvorfor det var knust en rute på skolen. Leseren skal skjønne hva som har skjedd, uten at jeg-personen innrømmer det.", svar: "Fortelleren bør si litt for mye, endre forklaringen underveis eller svare på noe ingen har spurt om. For eksempel: «Jeg var ikke der. Og hvis noen så meg der, var det før det smalt.» Prøv teksten på en medelev: Skjønner hen det uten at du forklarer?" },
      { grad: 5, sp: "Sammenlign rapporten med «Tøfler». Rapporten har rundt førti ord og ingen følelser. Kan den likevel gjøre inntrykk? Drøft hva hver av tekstene krever av leseren, og hva hver av dem får til som den andre ikke gjør.", svar: "Rapporten krever at leseren kobler sammen linjene selv, særlig den siste. Den kan gjøre inntrykk nettopp fordi den ikke sier noe, og fordi sjåføren tydelig har lagt merke til alt. Novellen gir oss Jonas innenfra: skammen, unnskyldningene, valget. Den som bare leser rapporten, får aldri vite hvem sine tøfler det var, og heller ikke at det kostet Jonas noe." }
    ], antall: [1, 0, 1, 0, 0] },
    { navn: "Slik begynner den, slik blir den til", ferd: ["s8-novelle"], km: "KM14188 KM14187", inn: [
      `Emine hadde kastet to begynnelser før hun fant den som ble stående. Den første så slik ut:`,
      { f: merk8(`Jonas var tretten år og gikk i 8. klasse. [1] Han hadde brunt hår og en bestevenn som het Håvard. Moren til Håvard var veldig syk, og Jonas var lei seg på grunn av det. [2] En kveld tok han nattbussen hjem fra kino. Bussen kjørte fra stopp til stopp. [3] Plutselig så han faren til Håvard! [4]`, ["Et skjema. Leseren trenger verken alder eller hårfarge for å bli nysgjerrig.", "Her er hele hemmeligheten borte i linje to, og følelsen er forklart i stedet for vist.", "Ja, det gjør busser. Setningen kan strykes.", "*Plutselig* og utropstegn skal gjøre det spennende. Det blir det ikke av tegnene."], { tittel: "Utkast 1" }), t: "Halvard skrev bare to ord under utkastet: «Begynn senere.»" },
      `«Begynn senere» er et av de beste rådene som finnes. De fleste førsteutkast har en oppvarming som forfatteren trengte, men som leseren klarer seg uten. Stryk den, og se hva som skjer.

### Tre måter å begynne på`,
      { tab: [["Start", "Eksempel", "Dette skjer"], ["rett inn i handlingen", "Faren til Håvard gikk på ved Sykehuset.", "Vi lurer på hvem og hvorfor."], ["skildring", "Det regnet på begge sider av ruta, syntes hun, men det var bare dugg.", "Vi er et sted, og vi kjenner stemningen."], ["replikk", "«Du kan ikke ta med deg den der på bussen.»", "Vi hører en konflikt før vi vet hva den gjelder."]] },
      `### Scene og referat

En **scene** er et øyeblikk vi er til stede i. Tiden går omtrent like fort som i virkeligheten, og vi ser og hører det som skjer. Et **referat** hopper raskt over tid: «Siden skolestart hadde Håvard vært på skolen i fire dager.» Det er flere uker på ti ord.

Du trenger begge. Bruk scene der noe står på spill, og referat til alt du må gjennom for å komme dit. Mange elevnoveller gjør det motsatte. De bruker en halv side på å stå opp, pusse tennene og finne jakka, og så kommer det viktigste på to linjer fordi det begynner å haste.`,
      { f: F.svg(640, 190, t8(20, 26, "Slik fordeler «Tøfler» plassen", { s: 19, a: "start" }) + [["ref.", 58, 0], ["scene: samtalen og valget", 372, 1], ["ref.", 48, 0], ["slutt", 122, 1]].reduce(([ut, x], [n, b, s]) => [ut + r8(x, 40, b - 5, 44, s ? ROD8 : "color-mix(in srgb,var(--ink) 16%,var(--kort))", 4) + t8(x + b / 2 - 2, 68, n, { s: 17, f: s ? "#fff" : "var(--ink)" }), x + b], ["", 20])[0] + t8(20, 122, "Slik gjør mange det første gang", { s: 19, a: "start" }) + [["referat: morgenen, turen, været", 436, 0], ["scene", 82, 1], ["sovnet", 82, 0]].reduce(([ut, x], [n, b, s]) => [ut + r8(x, 136, b - 5, 44, s ? ROD8 : "color-mix(in srgb,var(--ink) 16%,var(--kort))", 4) + t8(x + b / 2 - 2, 164, n, { s: 17, f: s ? "#fff" : "var(--ink)" }), x + b], ["", 20])[0], { alt: "To striper. I Tøfler er nesten hele teksten scene. I det andre eksemplet er nesten alt referat, og scenen er kort.", maks: 600 }), t: "Bruk plassen der det brenner." },
      `### Vis, ikke fortell

«Jonas var lei seg» er en opplysning. «Han slettet det også» er noe leseren ser, og så er det leseren som finner ut at han er lei seg. Det du finner ut selv, tror du mer på enn det noen forteller deg.`,
      { tab: [["Fortalt", "Vist"], ["Hun var sint.", "Hun satte koppen på bordet så teskjeen hoppet."], ["Han var nervøs.", "Han leste rutetabellen for tredje gang."], ["De var gode venner.", "Han stekte egg til tre uten å spørre om Jonas ville ha."]] },
      `Ikke vis alt. En novelle der hver følelse blir til skjelvende hender og blikk ut av vinduet, blir fort slitsom. «Jonas satte seg» er tre ord, og det holder.`,
      { eks: "En elev har skrevet dette utkastet. Gjør det om til en scene på fem–seks setninger.\n«Mia hadde kranglet med søsteren sin på hytta, og nå angret hun. De sa ikke noe til hverandre på hele turen hjem, og det var trist.»", los: ["Finn øyeblikket: Baksetet i bilen, et sted på veien hjem. Alt før det kan strykes eller nevnes i forbifarten.", "Finn en ting: En pose med to boller. Den ene er spist.", "La dem gjøre noe: «Det var én bolle igjen i posen. Den lå mellom dem på setet. Mia hadde sett på den siden Dombås. ‘Du kan ta den’, sa hun til vinduet. Søsteren svarte ikke. Etter en stund hørte hun at posen raslet, og så kom det en halv bolle inn på fanget hennes.»", "Kontroller: Står det at de er uvenner? Nei. Skjønner vi det? Ja. Skjønner vi at noe endrer seg? Ja, og det er vendepunktet."] },
      { regel: "- Begynn senere enn du tror.\n- Bruk scene der noe står på spill, og referat til resten.\n- Velg én ting som kan bære det du ikke vil si rett ut.\n- Slutt når valget er tatt. Ikke forklar slutten.", navn: "Når du skriver en novelle" },
      { feil: "Så våknet jeg, og alt var bare en drøm.", rett: "Da jeg våknet, lå nøkkelen fortsatt i hånda mi.\n\nDrømmeslutten sier til leseren at ingenting av det hen brydde seg om, betydde noe. Skal du bruke en drøm, må noe være annerledes etterpå." },
      { gjor: "Ta bussen, sitt på et bibliotek eller stå i en kø i ti minutter. Skriv ned tre ting du ser, uten å tolke dem: hva noen har i hendene, hva de gjør, hva noen sier. Velg én av dem og skriv den første setningen i en novelle. Ikke bruk navn eller noe som gjør at personen kan kjennes igjen.", navn: "Samle på begynnelser" },
      { tenk: "«Begynn senere» gjelder starten. Finnes det et tilsvarende råd for slutten? Formuler det med to–fire ord, og bruk «Tøfler» som eksempel.", svar: "For eksempel «Slutt tidligere» eller «Gå før du forklarer». «Tøfler» slutter idet Jonas går langs veien, og ikke når han kommer fram. Leseren vet hva han valgte, og kan tenke resten selv." }
    ], oppg: [
      { grad: 1, sp: "Scene eller referat?\na) Hele den høsten snakket de knapt sammen.\nb) Hun la telefonen på bordet med skjermen ned. «Si det igjen», sa hun.\nc) Etter to år flyttet de til Tverrsund.", svar: "a) Referat. b) Scene. c) Referat." },
      { grad: 2, sp: "Vis det i stedet for å fortelle det. Skriv én eller to setninger til hver:\na) Han kjedet seg.\nb) Det var kaldt i rommet.\nc) Hun var stolt av seg selv.", svar: "For eksempel: a) Han bygde et tårn av sukkerbiter og rev det ned igjen. b) Hun skrev med votter på. c) Hun la prøven midt på kjøkkenbordet, med resultatet opp, og gikk på rommet sitt." },
      { grad: 3, sp: "Skriv tre forskjellige første setninger til den samme novellen: en som går rett inn i handlingen, en skildring og en replikk. Novellen handler om en som finner en fremmed telefon på bussen. Hvilken er best? Si hvorfor.", svar: "For eksempel: «Den ringte igjen, og nå så hele bussen på henne.» / «Setet var fortsatt varmt, og midt på det lå en telefon med sprukket glass.» / «‘Ikke legg på’, sa stemmen.» Et godt valg blir begrunnet med hva leseren begynner å lure på." },
      { grad: 4, sp: "Skriv en novelle på omtrent én side. Den skal gå over høyst én time og ha to eller tre personer og en ting som nevnes minst to ganger. Du skal ikke bruke ordene *plutselig*, *trist*, *glad* eller *sint*.", svar: "Vurder teksten med de fire spørsmålene fra delkapittel 2A. Finn vendepunktet ditt og sett strek under det. Klarer du ikke å finne det, kan ikke leseren heller. Se også etter om begynnelsen kan strykes, og om den siste setningen forklarer noe den burde ha latt være." },
      { grad: 5, sp: "Ta novellen din fra forrige oppgave, eller en gammel tekst, og skriv om én scene fra en annen synsvinkel. Skriv så et avsnitt om hva du oppdaget: Hva måtte bort? Hva kom til? Ble historien bedre eller dårligere?", svar: "Et godt svar er konkret: «Da jeg skrev det slik broren så det, måtte jeg stryke at hun hadde angret, for det visste ikke han. I stedet måtte jeg finne noe han kunne se.» Det er ofte da man oppdager hva teksten egentlig handler om." }
    ], antall: [0, 1, 1, 1, 1] },
    { navn: "Tegn som styrer farten", ferd: ["s8-tegnsetting"], km: "KM14191", inn: [
      `Oddgeir bruker ett tegn. Punktum. Det går fint i en vaktrapport. I lengre tekster trenger du flere, for tegnene forteller leseren hvor hen skal stoppe, og hva slags stopp det er. Tenk på dem som trafikkregulering: Punktum er rødt lys, komma er fartsdump, og kolon er et skilt som peker framover.`,
      { f: F.svg(640, 268, [[".", "stopp", "Bussen gikk."], [";", "stopp, men bli i nærheten", "Bussen gikk; neste kom ikke før om en time."], [",", "senk farten", "Bussen gikk, men hun ropte."], [":", "her kommer det", "Hun hadde én plan: løpe."], ["–", "et sidespor", "Hun løp – i silkesko – til neste stopp."]].map(([t, n, e], i) => { const y = 30 + i * 52; return r8(8, y - 24, 46, 44, ROD8, 6) + t8(31, y + (t === "–" ? 8 : 7), t, { s: 32, f: "#fff", v: 700 }) + t8(68, y - 5, n, { s: 18, a: "start", v: 700 }) + t8(68, y + 16, e, { s: 17, a: "start", v: 400 }); }).join(""), { alt: "Fem tegn med forklaring og eksempel: punktum, semikolon, komma, kolon og tankestrek.", maks: 560 }) },
      `### Kolon

**Kolon** peker framover. Det sier: Her kommer det. Bruk det foran en oppramsing, foran det noen sier eller skriver, og foran en forklaring på det du nettopp har sagt.

- Tre ting lå igjen på setet: en vott, et brilleetui og en halv bolle.
- På lappen sto det: «Ikke spis denne.»
- Hun hadde bare ett problem: Hun var på feil buss.

Kommer det en hel setning etter kolonet, begynner den med stor bokstav. Kommer det bare noen ord eller en liste, bruker du liten.

### Semikolon

**Semikolon** binder sammen to helsetninger som hører tett sammen. Det er sterkere enn komma og svakere enn punktum. Prøven er enkel: Kan du sette punktum der? Da kan du som regel bruke semikolon.

- Jonas skulle av på Kvernbrua; han ble sittende.

Semikolon har én jobb til: I en lang oppramsing kan det skille gruppene fra hverandre når det alt er komma inni dem. *Vi tok med brød, ost og smør; saft og vann; tepper og puter.*

Du klarer deg godt uten dette tegnet, og mange gode forfattere bruker det aldri. Men det er fint å ha når to setninger holder i hverandre og du ikke vil forklare hvorfor med *fordi* eller *men*.

### Tankestrek og bindestrek

**Tankestreken** (–) er lengre enn bindestreken (-). Bruk den rundt et innskudd, eller foran noe uventet, med mellomrom på begge sider. Mellom tall, tider og steder betyr den «til», og da skal det ikke være mellomrom.

- Sjåføren – som hadde sett alt – sa ingenting.
- Han fant mobilen, nøklene, lommeboka – og et brudeslør.
- kl. 22.40–23.35, ruta Kaia–Vendeplassen, side 12–15`,
      { tab: [["Tegn", "Bruk", "Eksempel"], ["- (kort)", "inne i ord", "A4-ark, 8.-klassing"], ["– (lang, med mellomrom)", "innskudd, pause", "Den kom – endelig."], ["– (lang, uten mellomrom)", "fra–til", "kl. 9–17, Oslo–Bergen"]] },
      `### Hermetegn og replikker

**Hermetegn** («») står rundt noens nøyaktige ord, rundt titler på noveller, dikt og artikler, og rundt ord du tar avstand fra: *Han hadde «ryddet» ved å dytte alt under senga.*

Replikker kan skrives med hermetegn eller med tankestrek. Velg én måte og hold på den gjennom hele teksten.`,
      { tab: [["Med hermetegn", "Med tankestrek"], ["«Hei», sa Jonas.", "– Hei, sa Jonas."], ["«I hva?» spurte han.", "– I hva? spurte han."], ["«Å ja», sa han. «I hva?»", "– Å ja, sa han. – I hva?"]], t: "Komma står utenfor hermetegnet. Spørsmålstegn og utropstegn som hører til replikken, står innenfor, og da faller kommaet bort." },
      { eks: "Sett inn tegn og stor bokstav: *faren så opp vi har matteprøve på mandag sa jonas i hva spurte faren han holdt på posen den hvite som om noen ville ta den*", los: ["Finn helsetningene først: «Faren så opp.» Så kommer det en replikk.", "Ny linje når en ny person snakker: «Vi har matteprøve på mandag», sa Jonas.", "Spørsmålet får spørsmålstegn innenfor hermetegnet og ikke noe komma: «I hva?» spurte faren.", "Innskuddet får tankestrek på begge sider: Han holdt på posen – den hvite – som om noen ville ta den. Komma på begge sider er også riktig, men streken gir større pause."] },
      { feil: "Hun pakket tre ting; vann, sokker og en bok.", rett: "Hun pakket tre ting: vann, sokker og en bok.\n\n«Vann, sokker og en bok» er ingen helsetning, så her kan det ikke stå punktum, og da passer heller ikke semikolon. Det som peker fram mot en liste, er kolon." },
      { regel: "- **Kolon**: her kommer listen, replikken eller forklaringen.\n- **Semikolon**: mellom to helsetninger som hører sammen (og mellom grupper i en lang oppramsing).\n- **Tankestrek**: innskudd og pauser (med mellomrom), eller «til» (uten).\n- **Hermetegn**: nøyaktige ord, titler og ord med avstand.", navn: "Husk" },
      `Kommareglene har du øvd på siden mellomtrinnet: komma foran *men*, komma etter en leddsetning som står først, og komma mellom helsetninger bundet sammen med *og*, *eller*, *for* og *så*. De fleste av dem trenger du i dette kapitlet også. Resten av kommareglene kommer på 9. trinn.`,
      { tenk: "Les setningen høyt på to måter: «Han kom – for sent.» og «Han kom for sent.» Hva gjør streken?", svar: "Uten strek er det en opplysning. Med strek kommer det en pause, og leseren rekker å tro at det gikk bra, før skuffelsen kommer. Streken legger vekt på det som står etter den." }
    ], oppg: [
      { grad: 1, sp: "Sett inn kolon på riktig sted:\na) Bussen stopper tre steder Kaia, Sykehuset og Torget.\nb) Oddgeir hadde én regel teksten måtte holde til neste stopp.", svar: "a) Bussen stopper tre steder: Kaia, Sykehuset og Torget. b) Oddgeir hadde én regel: Teksten måtte holde til neste stopp. (Stor T, for det kommer en hel setning.)" },
      { grad: 2, sp: "Kort eller lang strek? Skriv riktig, og pass på mellomrommene.\na) klokka 23 _ 01\nb) en TV _ serie\nc) Han lo _ for første gang på lenge.", svar: "a) klokka 23–01 b) en TV-serie (eller tv-serie) c) Han lo – for første gang på lenge." },
      { grad: 3, sp: "Skriv om samtalen fra tankestrek til hermetegn:\n– Går denne til flyplassen? spurte mannen.\n– Nei, sa Oddgeir. – Vi har ikke flyplass.\n– Ikke ennå, sa mannen.", svar: "«Går denne til flyplassen?» spurte mannen. / «Nei», sa Oddgeir. «Vi har ikke flyplass.» / «Ikke ennå», sa mannen. Hver person får ny linje." },
      { grad: 4, sp: "Hvilke av disse setningene kan ha semikolon? Forklar.\na) Regnet hadde gitt seg _ gata skinte.\nb) Hun hatet to ting _ mandager og semikolon.\nc) Fordi bussen var full _ måtte de gå.", svar: "a) Ja, det er helsetninger på begge sider. b) Nei. Etter tegnet står det bare to navn på ting, så det skal være kolon. c) Nei. «Fordi bussen var full» er en leddsetning og kan ikke stå alene. Der skal det være komma." },
      { grad: 5, sp: "Ta et avsnitt på fem–seks setninger fra en tekst du har skrevet. Lag to utgaver: én der du bare har lov til å bruke punktum, og én der du bruker minst tre av tegnene kolon, semikolon, tankestrek og komma. Når passer den første best? Når passer den andre?", svar: "Bare punktum gir korte, harde setninger og høyt tempo eller stort alvor. Leseren må finne sammenhengen selv. Flere tegn viser hvordan tankene henger sammen, og gir plass til innskudd og nyanser. Den første passer i en dramatisk scene eller en beskjed, den andre i en forklaring eller en skildring." }
    ], antall: 1 },
    { navn: "Test deg selv", km: "KM14193 KM14194 KM14191", inn: [
      `Teksten er begynnelsen på en roman som heter «Hotell Utsikt». Du finner den ikke på biblioteket, for den er skrevet til denne boka. Les den én gang for handlingen. Les den så en gang til, og legg merke til hva fortelleren *sier*, og hva du *skjønner*. Det er ikke alltid det samme.`,
      { les: "Hotell Utsikt", av: "Romanutdrag, kapittel 1", tekst: `Hotellet vårt har ikke utsikt. Det er det første gjestene legger merke til, og det er det første de klager på, og da pleier pappa å si at navnet handler om framtiden.

Jeg heter Ellinor, og jeg er fjorten år og daglig leder. Det er ikke helt offisielt. Offisielt er det pappa, men han har så mye å tenke på for tiden, så jeg tar telefonen. Jeg har en egen stemme til det, og jeg har øvd på den. Den er litt mørkere enn den vanlige, og den sier «et øyeblikk, så skal jeg sjekke», selv om det bare er å se ut i gangen. Alle nøklene henger der. Det har de gjort siden påske.

Ikke misforstå meg. Det går veldig bra. I juli hadde vi et tysk ektepar som ble en hel natt.

Vi har femten rom. Jeg skifter sengetøy på ett av dem hver dag, også når ingen har ligget der, for da lukter det nyvasket i gangen, og det er viktig for førsteinntrykket. Læreren min sier at jeg ser trøtt ut. Jeg har forklart henne at det er sesong. Hun spurte hvilken sesong det var. Det er november.

Mamma er på kurs. Hun har vært på kurs siden februar, så det må være et ganske omfattende kurs. Hun ringer hver søndag klokka seks, og da sier jeg at det er fullt her. Det gjør henne glad, tror jeg. I hvert fall blir hun stille.

I dag sto det en mann i resepsjonen da jeg kom fra skolen. Han hadde dress og mappe og så på taket, der det er en flekk som ligner på Danmark. Pappa var ikke å se.

«Velkommen til Hotell Utsikt», sa jeg med telefonstemmen. «Har De bestilt rom?»

Han så på meg, så på sekken min. Den er rosa. Jeg skulle ha tatt den av først.

«Er faren din hjemme?» sa han.

«Direktøren er i et møte», sa jeg.

Det var ikke løgn. Jeg kunne høre ham gjennom veggen. Han hadde et møte med seg selv, og det gikk visst ikke så bra.

Mannen la et brev på disken. Det var et vindu i konvolutten, og i vinduet sto navnet på hotellet med røde bokstaver. Vi får mange sånne. Jeg har en egen skuff til dem. Jeg har tenkt å vise dem til pappa så snart han har fått litt mindre å tenke på.

«Gi ham dette», sa mannen. «Det haster.»

«Selvfølgelig», sa jeg, og skrev i boka: *Kl. 15.20. En gjest. Fornøyd med oppholdet.*

Så åpnet jeg skuffen. Nederst ligger det første brevet. Det er fra mars, og på det er ikke bokstavene røde engang. Jeg la det nye øverst og dyttet. Den gikk nesten ikke igjen.` }
    ], oppg: [
      { grad: 1, sp: "Hva slags forteller har teksten? Skriv én setning som viser det.", svar: "Jeg-forteller. For eksempel «Jeg heter Ellinor, og jeg er fjorten år og daglig leder.»" },
      { grad: 2, sp: "Hva tror du er sannheten om\na) hvordan det går med hotellet\nb) kurset til moren?\nVis til noe i teksten.", svar: "a) Det går svært dårlig: Alle nøklene henger der, altså er alle rommene ledige, hun skifter sengetøy ingen har brukt, og skuffen er full av brev med røde bokstaver, trolig regninger som ikke er betalt. b) Moren har trolig flyttet. Et kurs som har vart siden februar, er «ganske omfattende», og hun blir stille når hun hører at det er fullt." },
      { grad: 3, sp: "Finn et sted i teksten der det er brukt komma foran *men*, et sted med hermetegn rundt nøyaktige ord, og et sted med kolon. Forklar hvorfor kolonet står der.", svar: "Komma foran «men»: «Offisielt er det pappa, men han har så mye å tenke på …» Hermetegn: for eksempel «Er faren din hjemme?» Kolon: «skrev i boka: Kl. 15.20 …». Det viser at nå kommer det hun skrev." },
      { grad: 4, sp: "Ellinor er en upålitelig forteller. Er hun en løgner? Drøft, og bruk minst to sitater.", svar: "Hun sier flere ting som ikke er sant, for eksempel «Det går veldig bra» og at gjesten var «fornøyd med oppholdet». Men hun lyver ikke for å lure leseren. Hun pynter for moren, for faren og kanskje mest for seg selv, og hun røper sannheten samtidig: «I juli hadde vi et tysk ektepar som ble en hel natt.» Man kan si at hun er lojal mer enn uærlig." },
      { grad: 4, sp: "Hvordan ser du at dette er begynnelsen på en roman og ikke en novelle? Finn to tegn. Hvordan kunne teksten vært gjort om til en novelle?", svar: "Teksten setter i gang flere tråder: moren, faren, hotellet, brevene. Tidsrommet er langt (siden februar), og ingen av problemene er i ferd med å bli løst. En novelle kunne ha samlet seg om møtet i resepsjonen og sluttet med skuffen som ikke går igjen." },
      { grad: 5, sp: "Skriv møtet i resepsjonen slik mannen med mappa opplever det, i personal synsvinkel. Skriv ti–femten setninger. Han skal ikke tenke «jeg synes synd på henne», men leseren skal skjønne det.", svar: "Et godt svar viser det gjennom det han gjør: Han venter litt før han legger fram brevet, han ser bort fra flekken, han retter på formuleringen, han går uten å ta med kvitteringen. Han kan bare gjette på hva Ellinor vet. Skriver du hva hun tenker, har du gått ut av synsvinkelen." }
    ] }
  ],
  sam: ["En novelle er kort, har få personer og samler seg om én viktig hendelse. Den slutter ofte åpent.", "Vendepunktet er stedet der det ikke går an å komme tilbake til slik det var.", "En jeg-forteller er med selv. En personal forteller følger én person. En allvitende vet alt om alle.", "Fortelleren er ikke forfatteren, og en jeg-forteller kan være upålitelig.", "Bruk scene der noe står på spill, og referat til resten. Vis mer enn du forklarer.", "Kolon peker framover. Semikolon binder sammen helsetninger. Tankestrek er lengre enn bindestrek."] };

BOKER["norsk-8"].mer = [...(BOKER["norsk-8"].mer || []), () => [kapittel2]];
}
