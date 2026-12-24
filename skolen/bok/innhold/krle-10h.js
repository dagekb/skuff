/* KRLE 10, kapittel 8: eksistensielle spørsmål i et mangfoldig og globalt samfunn (KM14619, KM14624). Uværsnatten og alt som blir fortalt der, er diktet opp.
   Kilder: Misjna Joma 8,9; Kushner (1981); Camus: Myten om Sisyfos (1942); Hickman m.fl. i Lancet Planetary Health (2021); Ungdata 2025 (NOVA, OsloMet). */
{
BOKER["krle-10"].mer = [...(BOKER["krle-10"].mer || []), () => { const v = BOKER["krle-10"].v(), { FA, S, INK, SVAK, P, L, C, E, R, G, TX, TL, fig, pil, klipp, lys, mork, sak, stolper, kort, TEGN } = v;
// Tretten mennesker rundt ett lys
const morgen = () => { const m = (x, k, h, t) => G(x, 212, k, P("M-34 34Q-38 -34 0 -38T34 34Z", t) + C(0, -58, 20, h)); return fig(640, 236, klipp(`<rect x="4" y="4" width="632" height="228" rx="10"/>`, R(4, 4, 632, 228, "#4a5563", 10) + klipp(`<rect x="150" y="20" width="340" height="142"/>`, R(150, 20, 340, 90, "#f2c9a0") + R(150, 20, 340, 40, "#c9d3da") + E(400, 104, 150, 34, "#f7dfae") + C(400, 104, 17, "#fff3cf") + P("M150 104L196 74L230 92L272 58L316 104Z", "#73808d") + R(150, 104, 340, 60, "#7f9fb0") + L("M372 116H428M382 126H418M366 138H436", "#f7dfae", 3)) + R(150, 20, 340, 142, "none", 2, 7, "#d9d2c0") + L("M320 20V162", "#d9d2c0", 5) + R(136, 160, 368, 12, "#d9d2c0", 2) + R(172, 128, 13, 32, "#f4ecd2", 2) + P("M178.500 104Q187 116 178.500 127Q170 116 178.500 104Z", FA.gul) + m(286, 1, "#1c2632", "#1c2632") + m(352, .94, "#1c2632", "#1c2632")), { maks: 520, alt: "To mennesker står med ryggen til og ser ut av et vindu mot sjøen. Sola er på vei opp, og i vinduskarmen brenner det fortsatt et stearinlys." }); };
const uvaer = () => { const hode = (x, y, k, f, t) => G(x, y, k, P("M-24 40Q-26 10 0 8T24 40Z", t, 0) + C(0, -8, 14, f)); const bak = [92, 158, 224, 416, 482, 548].map((x, i) => hode(x, 128 + (i % 2) * 4, 1, i % 2 ? "#7a5b45" : "#8a6a50", ["#39485a", "#4a3d4c", "#3d4f4a"][i % 3])).join(""), foran = [60, 136, 212, 288, 364, 440, 516].map((x, i) => hode(x + 16, 208 + (i % 2) * 3, 1.25, "#1c2632", "#1c2632")).join(""); return fig(640, 252, klipp(`<rect x="4" y="4" width="632" height="244" rx="10"/>`, R(4, 4, 632, 244, "#2a3644", 10) + R(262, 18, 116, 74, "#141d27", 3, 5, "#6d7c8b") + L("M320 18V92", "#6d7c8b", 4) + L("M274 26l10 18M296 22l10 20M280 54l10 18M304 58l10 18M334 26l10 18M356 24l10 20M340 58l10 18M362 54l8 16", "#7f97a8", 2.4) + E(320, 158, 190, 80, "#f3cf78", 0, S, `opacity=".16"`) + E(320, 156, 110, 54, "#f3cf78", 0, S, `opacity=".22"`) + bak + E(320, 176, 262, 24, "#6b4a2f") + E(320, 172, 262, 24, "#8a6040") + R(313, 134, 14, 36, "#f4ecd2", 2) + P("M320 104Q331 120 320 133Q309 120 320 104Z", FA.gul, 0) + P("M320 114Q325 122 320 130Q315 122 320 114Z", "#fff6d8", 0) + foran), { maks: 580, alt: "Et mørkt rom med regn mot vinduet. Tretten mennesker sitter rundt et bord med ett tent stearinlys. Man ser bare hodene og skuldrene deres." }); };
// Krysspress: fem forventninger mot én person
const press = () => { const b = (x, y, l, f) => R(x - 92, y - 31, 184, 62, "#fffefa", 9, 2.4, f) + TL(x, y - 5, l, { s: 17, v: 600, f: S, lh: 22 }); return fig(640, 288, C(320, 146, 42, FA.gul, 3, S) + TL(320, 142, ["Oskar,", "17"], { s: 18, v: 800, f: S, lh: 22 }) + b(102, 42, ["Bà: Tenn røkelse", "for forfedrene"], FA.rod) + b(538, 42, ["Laget: Seriefinale", "samme kveld"], FA.fjord) + b(102, 246, ["Mamma: Du", "bestemmer selv"], FA.natt) + b(538, 246, ["Mobilen: Alle", "andre er på fest"], FA.lilla) + pil(178, 80, 276, 122, FA.rod, 3.4) + pil(462, 80, 364, 122, FA.fjord, 3.4) + pil(178, 210, 276, 172, FA.natt, 3.4) + pil(462, 210, 364, 172, FA.lilla, 3.4), { maks: 560, alt: "Oskar, 17, i midten. Fire piler peker mot ham. Bà: Tenn røkelse for forfedrene. Laget: Seriefinale samme kveld. Mamma: Du bestemmer selv. Mobilen: Alle andre er på fest." }); };
// Sisyfos
const sisyfos = () => fig(640, 232, P("M10 222L70 196L330 60Q352 50 372 62L468 150L560 196L630 222Z", "#9aa79b", 3, S) + L("M150 154q20 -4 30 -18M420 116q8 14 22 18M240 116q14 -2 22 -12", mork("#9aa79b", .7), 3) + C(268, 62, 33, "#c9c4b8", 3, S) + L("M250 50q10 -10 22 -8M280 82q10 -6 12 -16", "#8b867a", 2.6) + G(196, 142, 1, C(12, -58, 12, FA.hud, 2.4, S) + P("M-10 0L-6 -14Q-14 -34 4 -46L20 -40Q18 -22 8 -12L14 -4", FA.rod, 2.6, S) + L("M14 -40L40 -54M12 -34L42 -44", FA.hud, 7) + L("M-6 -12L-18 6L-30 16M8 -12L8 -2L-2 4", S, 6)) + L("M392 60Q470 96 566 176", FA.rod, 3.2, `stroke-dasharray="9 9"`) + pil(560, 171, 574, 183, FA.rod, 3.2) + TX(506, 36, "… og så ruller den ned igjen", { s: 18, v: 600 }), { maks: 560, alt: "En mann skyver en stor stein opp mot toppen av et fjell. En stiplet pil på den andre siden viser at steinen ruller ned igjen." });
return [
/* ============================== 8 ============================== */
{ navn: "Møtet som ikke ble noe av", f: sak(8, "Navn på den nye rundkjøringen", [], TEGN.vindu(), { over: "SAK 8 UTGÅR" }),
  laer: ["å reflektere over identitet, frihet og krysspress i et samfunn med mange forventninger", "å gjøre rede for hva ulike religioner og livssyn sier om skyld og tilgivelse", "å drøfte lidelse, mening og ansvar når hele verden er i lomma", "å snakke om store spørsmål uten å måtte utlevere deg selv"],
  inn: [
    { les: "Brev, torsdag 11. mars", av: "Fra Birger Solli, sekretær. Til vara, plass 13", tekst: `Hei.

    Neste sak er en hyggelig en. Kommunen har fått sin andre rundkjøring, og den trenger et navn. Forslagene så langt er «Rundkjøringa», «Den andre rundkjøringa» og «Jan».

    Møtet er torsdag 18. mars. Det er meldt litt vind. Du trenger ikke møte.` },
    { les: "Brev, mandag 22. mars", av: "Fra Birger Solli, sekretær. Til vara, plass 13", tekst: `Hei.

    Det ble meldt feil.

    Klokka 18.40 gikk strømmen. Klokka 18.55 stengte de broen. Tolv medlemmer og jeg ble sittende i kulturhuset til halv sju om morgenen, med ett stearinlys, elleve julekaker fra i fjor og vinden.

    Et møte uten strøm kan ikke settes, for da kan det ikke strømmes, og alt i panelet skal være åpent. Derfor er det ingen protokoll. Det som følger, er *ikke* en protokoll. Jeg spurte alle dagen etter om du kunne få lese det. De sa ja, noen med streker over.

    Du var ikke der. Jeg syntes at du skulle ha vært det.

    B.S.` },
    { f: uvaer(), t: "Kulturhuset, natt til fredag 19. mars" },
    `Den første timen snakket de om rundkjøringen. Så ble det stille, og da sa Oskar Dahl-Nguyen noe han senere var litt flau over: «Er det noen av dere som *vet* hvem dere er? Eller later dere bare som?»

    Slike spørsmål har ingen fasit, og det er ikke stemt over dem noe sted. De kalles **eksistensielle**, fordi de handler om det å være til. I dette kapitlet finnes det ingen avstemning, og du trenger ikke skrive noe til noen.`,
    { gjor: "Ta fram et ark som ingen skal lese. Skriv det spørsmålet du ville ha stilt den natten. Brett arket og legg det inn i boka.", navn: "Din stemme, bare for deg" }
  ],
  del: [
  { navn: "Den de venter på", km: "KM14619 KM14624", inn: [
    `Oskar har en norsk mor og en vietnamesisk far. Hver vinter, ved *Tết*, det vietnamesiske nyttåret, samles familien hos Bà, som er farmor. De setter fram mat til forfedrene og tenner røkelse. Oskar tror ikke at noen kommer og spiser. I år falt det sammen med noe annet.`,
    { f: press(), t: "Oskars februar" },
    `Når ulike mennesker du bryr deg om, venter ulike ting av deg samtidig, kalles det **krysspress**. Ordet passer på mange: på en som er homofil og kristen, på en som er den første i familien som vil studere, på en som flytter mellom to hjem.

    «Hva gjorde du?» spurte Harpreet Singh.

    «Jeg spilte finalen», sa Oskar. «Og så dro jeg til Bà klokka elleve om kvelden. Hun hadde satt til side en skål til meg. Jeg vet ikke om det var til meg eller til de døde.»

    ### Er identitet noe du har eller noe du gjør?
    **Identitet** er svaret på hvem du er, for deg selv og for andre. I 8. trinn delte du den i det du har *fått* og det du har *valgt*. Her er tre andre måter å tenke på:

    - **Som en kjerne.** Dypt inne finnes det ekte deg, og oppgaven er å finne det. Mange kristne, muslimer, jøder og hinduer vil si at sjelen er en slik kjerne, og at Gud kjenner den bedre enn du gjør.
    - **Som en strøm.** I buddhismen heter det *anatta*, ikke-selv: Det finnes ingen fast kjerne. Du er et stadig skifte, omtrent som en elv. Det er ikke trist. Det betyr at du ikke er låst fast.
    - **Som en fortelling.** Mange filosofer i vår tid mener at vi blir noen ved å fortelle hvem vi er, og at andre er med på å skrive.`,
    { tenk: "Grace Otieno sa: «I Kisumu er jeg hun som reiste. Her er jeg hun som kom.» Hvilken av de tre måtene å tenke på passer best til det hun sier?", svar: "Fortellingen passer godt: Hun er den samme, men hvem hun er, avhenger av hvem som forteller, og hvor. Man kan også bruke strømmen, siden hun forandrer seg. En som tror på en kjerne, vil si at begge beskrivelsene bare er utenpå, og at Gud ser henne som den samme begge steder." },
    `### Er jeg egentlig fri?
    Terje Krogh kom med det vanskeligste spørsmålet. «Hvis hjernen min bare er kjemi», sa han, «og kjemi følger naturlover, når *bestemte* jeg da noe som helst?»

    Dette kalles spørsmålet om **fri vilje**, og det er like gammelt i religionene som i filosofien:

    - Vet Gud alt som skal skje, hvordan kan jeg da velge? Muslimske lærde har diskutert forholdet mellom *qadar*, Guds bestemmelse, og menneskets ansvar i over tusen år. De fleste holder fast ved begge.
    - I 1525 skrev **Martin Luther** en hel bok mot humanisten **Erasmus av Rotterdam**. Erasmus mente at mennesket kan velge det gode. Luther mente at viljen er bundet, og at bare Guds nåde kan løsne den.
    - I læren om **karma** former det du har gjort før, livet du har nå. Men det du gjør *nå*, former det som kommer. Du er både bundet og fri.
    - Noen filosofer sier at vi ikke er frie i det hele tatt. Andre sier at vi er frie nok når vi handler ut fra egne grunner, uten at noen tvinger oss.`,
    { eks: "Var Oskar fri da han valgte finalen?", los: ["**Hva trakk?** Laget, som han hadde trent med hele året. Lysten til å spille. Frykten for å svikte.", "**Hva kunne han ikke velge?** At de to tingene kom samme dag. Hvilken familie han har. At han bryr seg om begge.", "**Hva valgte han da?** Rekkefølgen. Og å dra til Bà, selv om det var sent og han var sliten.", "**Svar:** «Han var ikke fri til å slippe unna presset, men han var fri til å svare på det. Kanskje er det sånn frihet som regel ser ut.»"] },
    `### Krysspress er ikke en sykdom
    Det kan gjøre vondt å stå mellom to verdener. Det kan også gi noe. Den som kan to språk, vet at en ting kan sies på mer enn én måte. Den som hører til to steder, vet at det finnes mer enn ett sett med regler. Mange av dem som har endret historien i denne boka, sto med en fot på hver side.

    Grensen går der presset blir til tvang. Hvis et nei blir straffet, er det ikke lenger krysspress. Det leste du om i kapittel 5, og hjelpen er den samme: 116 111.`,
    { regel: "Du trenger ikke velge *én* ting å være. Men du må av og til velge hva du gjør *på torsdag*. De to spørsmålene er lettere når de får være hver for seg.", navn: "Når to verdener krangler" }
  ], oppg: [
    { grad: 1, sp: "Hva er *krysspress*?", svar: "Når ulike mennesker eller miljøer du bryr deg om, venter ulike ting av deg på samme tid." },
    { grad: 2, sp: "Kjerne, strøm eller fortelling? a) «Jeg er ikke den samme som i fjor, og det er greit.» b) «Gud vet hvem jeg er.» c) «Da vi flyttet hit, ble jeg *den nye*, og det var jeg i tre år.»", svar: "a) Strøm. b) Kjerne. c) Fortelling." },
    { grad: 3, sp: "Hvordan kan en som tror på karma, si at mennesket er både bundet og fritt?", svar: "Bundet fordi det man har gjort før, former livet man har nå. Fritt fordi det man gjør nå, former det som kommer. Man velger altså ikke hvor man står, men hvilken vei man går videre." },
    { grad: 4, sp: "Sammenlign hva læren om *ikke-selv* og troen på en *sjel* kan bety for en som har gjort noe dumt og skammer seg.", svar: "Ikke-selv kan bety: Du er ikke for alltid den som gjorde det. Det finnes ingen fast «dum person» der inne, og du kan øve deg annerledes fra nå av. Troen på en sjel kan bety: Under det du gjorde, er du fortsatt den Gud elsker, og han kan tilgi. Begge kan altså trøste. Begge kan også misbrukes: Den første til å slippe unna ansvaret, den andre til å tro at noe er galt helt inn i kjernen." },
    { grad: 5, sp: "«Hvis alt er bestemt, kan ingen straffes for noe.» Drøft påstanden. Bruk ett religiøst og ett ikke-religiøst syn.", svar: "For: Kunne ikke tyven gjort noe annet, virker straff like urettferdig som å straffe en stein for å falle. Mot: Mange muslimske lærde sier at Gud vet og bestemmer, men at mennesket likevel velger og står til ansvar. Luther mente at viljen er bundet, men ikke at man kunne la være å gjøre rett. En filosof kan si at den som handlet ut fra egne grunner og uten tvang, var fri nok. En annen kan si at straff uansett bare bør brukes for å beskytte andre og hjelpe folk til å gjøre det bedre, og da trenger vi ikke svaret på om viljen er fri." }
  ] },

  { navn: "Straffen i 1987", km: "KM14619 KM14612", inn: [
    `Klokka var over ett. Noen hadde sovnet. Sverre Hauan hadde ikke sagt noe siden strømmen gikk.

    «I 1987 dømte jeg kampen mellom Elvesund og Bassevárri», sa han. «Det sto en-en, og det var ett minutt igjen. En gutt på seksten år, Jarle, gikk ned sammen med en annen i feltet. Jeg sto fire meter unna og blåste straffe mot ham. Det gikk kanskje et halvt sekund.»

    «Var det galt?» spurte Grace.

    «Linjemannen sto på den andre siden. I garderoben etterpå sa han at det var Jarle som var blitt dyttet. *Jeg* hadde bare sett armene hans.» Han snudde på kakeboksen foran seg. «Det verste er ikke at jeg tok feil. Det verste er at jeg var helt sikker.»

    Jarle sluttet å spille etter det. Folk hadde ropt etter ham på butikken hele sommeren.

    ### Skyld, skam og tilgivelse
    **Skyld** handler om noe du har *gjort*. **Skam** handler om hvem du er redd for å *være*. Skyld kan gjøres opp for. Skam er vanskeligere, for den vil at du skal gjemme deg. Derfor er det klokt å spørre: *Hva gjorde jeg? Hvem rammet det? Hva kan jeg gjøre nå?* Da flytter du tanken fra skam til skyld.

    De fleste religioner har noe å si til en som har gjort galt. De er enige om at det er mulig å begynne på nytt. De er mindre enige om hvordan.`,
    { tab: [["Hos mange", "Veien tilbake"], ["Jøder", "*Teshuva*, å vende om. Har du såret et menneske, må du først be *det mennesket* om tilgivelse. Gud kan ikke gjøre det for deg."], ["Kristne", "Gud tilgir den som angrer, av nåde. Den som er tilgitt, skal tilgi andre. Katolikker kan skrifte for en prest."], ["Muslimer", "*Tawba*, å vende om: angre, slutte med det, ikke gjøre det igjen og rette opp skaden. Gud er barmhjertig."], ["Buddhister", "Gjerningen har følger uansett. Man kan slippe hatet, og øve på å handle annerledes."], ["Humanister", "Det er bare mennesker som kan tilgi. Ta ansvar, gjør det godt igjen, og lær av det."]], t: "Fem veier tilbake. Det finnes variasjon innenfor alle." },
    `Se på forskjellen mellom de to første radene. I jødisk tradisjon heter det at *jom kippur*, forsoningsdagen, gjør opp for det som er galt mellom mennesket og Gud. Men det som er galt mellom to mennesker, blir ikke gjort opp før den ene har bedt den andre om tilgivelse. (Misjna, Joma 8,9.) I kristen tradisjon kan også den som aldri får svar fra den andre, være tilgitt av Gud. Noen synes det er en stor trøst. Andre synes det er for lettvint. I de fleste kirker vil en prest likevel si: Gå til ham.

    ### «Hvilken kamp?»
    «Jeg skrev til ham», sa Sverre. «I 2004. Det tok meg sytten år. Jeg skrev tre sider.»

    Alle ventet.

    «Han svarte på et postkort. Det var bilde av en elg. Det sto: *Hvilken kamp?*»

    Det var Terje som begynte å le, og så lo alle, og så lo Sverre. Etterpå ble det stille igjen, på en annen måte.`,
    { tenk: "Jarle husket det ikke, eller han ville ikke huske det. Var Sverre skyldig i noe de sytten årene?", svar: "Man kan svare på flere måter. Han *var* skyldig, for noe urett skjedde i 1987, uansett hva Jarle husker. Han kan også ha båret mer enn han skyldte. En tredje mulighet er at Jarle husket det godt, og at postkortet var en måte å si «det er greit» på. Og kanskje skulle han ha spurt i 1987. Da hadde begge sluppet." },
    `### Kan man tilgi alt?
    **Simon Wiesenthal** var jødisk fange i en leir da en døende SS-soldat ba ham om tilgivelse for å ha drept jøder. Wiesenthal gikk ut av rommet uten å si et ord. Siden spurte han folk over hele verden hva de ville ha gjort, og svarene ble en bok. Noen skrev at de ville ha tilgitt. Mange, særlig jødiske lesere, skrev at han ikke *kunne* tilgi, selv om han ville. Bare de døde kunne ha gjort det.

    Det er en viktig grense. **Ingen har plikt til å tilgi.** Den som er blitt utsatt for vold eller overgrep, skal aldri få høre at hun *må* tilgi for å være en god kristen, en god muslim eller et godt menneske. Tilgivelse er en gave. En gave man må gi, er noe annet.`,
    { regel: "«Unnskyld *hvis* du ble lei deg» er ikke en unnskyldning. Si *hva* du gjorde, at det var *galt*, hva du vil *gjøre* nå, og spør uten å kreve et svar.", navn: "Å be om tilgivelse" }
  ], oppg: [
    { grad: 1, sp: "Hva er forskjellen på *skyld* og *skam*?", svar: "Skyld handler om noe man har gjort. Skam handler om hvem man er redd for å være." },
    { grad: 2, sp: "Hvilke religioner hører ordene *teshuva* og *tawba* til, og hva betyr de?", svar: "Teshuva hører til jødedommen og tawba til islam. Begge betyr å vende om, altså å angre og endre det man gjør." },
    { grad: 3, sp: "En gutt har spredt et rykte om en venn. Han ber til Gud om tilgivelse, men sier ikke noe til vennen. Hva kan en jødisk lærer si til ham, og hva kan en kristen prest si?", svar: "En jødisk lærer kan si at det ikke er gjort opp før han har bedt vennen om tilgivelse og prøvd å rette opp skaden, for eksempel ved å si til de andre at ryktet var usant. En kristen prest kan si at Gud tilgir den som angrer, men at ekte anger også fører ham til vennen. De ender med å be ham om det samme." },
    { grad: 4, sp: "Hvorfor kan man mene at Wiesenthal ikke kunne tilgi soldaten, selv om han hadde villet? Finn også en innvending.", svar: "Fordi det var de drepte som var blitt utsatt for uretten. Ingen andre kan tilgi på deres vegne, like lite som du kan si «det er greit» når noen har stjålet fra naboen. En innvending er at Wiesenthal også var et offer, siden soldaten var med på det som ble gjort mot folket hans, og at en døende kanskje burde ha fått et menneskelig ord. Man kan svare at en hånd eller et ord ikke er det samme som tilgivelse." },
    { grad: 5, sp: "Skriv brevet Sverre sendte i 2004, men på høyst 120 ord. Det skal være en ekte unnskyldning og ikke kreve noe tilbake. Skriv så to setninger om hva du strøk fra de tre sidene, og hvorfor.", svar: "For eksempel: «Hei, Jarle. Jeg heter Sverre Hauan og var dommer i kampen mot Elvesund i 1987. I siste minutt dømte jeg straffe mot deg. Det var feil. Det var du som ble dyttet, og jeg fikk vite det i garderoben. Jeg burde ha sagt det høyt samme kveld. Det gjorde jeg ikke, og jeg vet at du fikk høre det hele sommeren. Jeg er lei meg for begge deler, og mest for det siste. Du trenger ikke svare. Vil du at jeg skal si det til noen nå, så gjør jeg det.» Strøket: alt om hvor vondt Sverre selv har hatt det, og alle forklaringene om hvor han sto. Det gjorde brevet til noe Jarle måtte trøste ham for." }
  ] },

  { navn: "Hva er vitsen?", ferd: ["kr10-livssporsmaal"], antall: [1, 1, 1, 1, 1], km: "KM14619 KM14624", inn: [
    `Klokka tre slo noe løst mot taket. Oskar hadde ikke sovet. «Isen smelter», sa han. «Det er krig. Jeg øver til matteprøve. Hva er vitsen?»

    Johannes Pedersen svarte at det skulle han spørre Gud om. Kari Falch svarte at det måtte han finne ut selv. Begge svarene var ærlig ment, og ingen av dem hjalp særlig klokka tre.

    Spørsmålet er egentlig to. Det ene er **hvorfor det finnes så mye vondt**. Det andre er **hva jeg skal med livet mitt når det gjør det**.

    ### Lisboa, litt etter halv ti
    1. november 1755 var allehelgensdag, og kirkene i Lisboa var fulle. Litt etter halv ti om formiddagen kom et kraftig jordskjelv, så en flodbølge og så brann. Titusener døde, mange av dem mens de ba. Et av strøkene som klarte seg best, var kjent for bordellene.

    Over hele Europa spurte folk: Hvordan kan en god Gud la det skje? Forfatteren **Voltaire** gjorde narr av dem som svarte at vi lever i den beste av alle mulige verdener. Andre sa at det var straff. Atter andre begynte å studere jordskjelv.

    I 8. trinn møtte du *det ondes problem* gjennom Job. Her er fire svar til, og hva man kan innvende mot dem:`,
    { tab: [["Svar", "Innvending"], ["Gud har gitt oss fri vilje, og vi misbruker den.", "Det forklarer krig, men ikke jordskjelv."], ["Livet er en prøve som former oss.", "Hva med et barn som dør før det rekker å bli formet?"], ["Vi ser bare en liten del. Gud ser alt.", "Da kan hva som helst forsvares."], ["Gud lider sammen med oss.", "Hvorfor stanser han det ikke?"]], t: "Fire svar og fire innvendinger" },
    `Den amerikanske rabbineren **Harold Kushner** mistet sønnen sin, som døde av en sjelden sykdom da han var fjorten. I 1981 skrev Kushner at han heller ville tro på en Gud som er god og *ikke* kan alt, enn på en som kan alt og lar barn lide. Han sluttet å spørre «hvorfor skjedde det?» og begynte å spørre «hva gjør vi nå som det har skjedd?». Mange jøder og kristne er uenige med ham i det første. Svært mange har lånt det andre.

    For en ateist er problemet et annet. Det er ikke vanskelig å forklare hvorfor en blind natur lager jordskjelv. Det vanskelige er å si at det er *urettferdig*, når ingen har lovt oss noe.`,
    { f: sisyfos(), t: "Sisyfos i den greske myten. Gudene dømte ham til å rulle steinen opp for alltid." },
    `### Steinen
    Den franske forfatteren **Albert Camus** (1913–1960) mente at vi roper etter mening, og at verden ikke svarer. Avstanden mellom ropet og stillheten kalte han **det absurde**. Han brukte myten om kong Sisyfos. Hva skal man gjøre da? Camus foreslo ikke å gi opp, og heller ikke å finne på en trøst. Han foreslo *trass*: å se det som det er, og leve fullt ut likevel. «Man må tenke seg Sisyfos lykkelig», skrev han i 1942.

    Beata Nowak ristet på hodet. «Jeg synes synd på Camus», sa hun. «Jeg roper også. Men jeg synes ikke det er stille.»

    ### Hele verden i lomma
    Tidligere visste folk om det vonde i sin egen bygd. Nå vet du om det i alle. En undersøkelse blant ti tusen unge i ti land viste at tre av fire synes at fremtiden er skremmende på grunn av klimaendringene. Samtidig svarer ni av ti ungdommer i Norge at livet deres er bra.`,
    { f: stolper([["Fremtiden skremmer", 75, FA.rod, "75 %"], ["Livet mitt er bra", 90, FA.fjord, "90 %"]], { venstre: 206, hoyre: 82, topptall: 100 }), t: "To undersøkelser med ulike spørsmål og ulike svarere. *Kilder: Lancet Planetary Health 2021 (16–25 år, ti land). Ungdata 2025 (ungdomsskole og videregående i Norge).*" },
    `Tallene kan ikke sammenlignes direkte. Men de viser noe mange kjenner igjen: Man kan være redd for verden og glad i livet sitt på samme dag. Det er ikke dobbeltmoral, og den ene følelsen er ikke mer ekte enn den andre.

    Religioner og livssyn har ulike svar på hvor mye du skal bære. I jødisk tradisjon finnes en setning av rabbi *Tarfon*: Du er ikke pålagt å fullføre arbeidet, men du er heller ikke fri til å la det ligge. Mange buddhister øver på medfølelse med *alle* levende vesener, men begynner med å puste. Mange kristne og muslimer legger det siste ansvaret hos Gud og det neste skrittet hos seg selv. Humanister minner om at det er mennesker som har stanset både kopper og slavehandel, og at ingen av dem gjorde det alene.`,
    { snakk: "Oskar spurte: «Hva er vitsen med å øve til prøven?» Gi ham tre svar: ett fra et religiøst syn, ett fra Camus og ett dere mener selv. Hvilket av dem ville ha virket klokka tre om natten?", navn: "Snakk sammen" },
    { regel: "Store spørsmål er tyngre om natten. Kjenner du at det blir mørkt også om dagen, eller at du ikke orker mer, skal du ikke være alene med det. Si det til en voksen, eller ring **116 111** (Alarmtelefonen for barn og unge) eller **116 123** (Mental Helse). Begge svarer hele døgnet. Er det akutt fare for liv, ring **113**.", navn: "Når det blir for tungt" }
  ], oppg: [
    { grad: 2, sp: "Hva mente Camus med *det absurde*, og hva mente han at vi bør gjøre med det?", svar: "Det absurde er avstanden mellom at vi roper etter mening, og at verden ikke svarer. Han mente at vi bør se det som det er, og leve fullt ut likevel, i trass." },
    { grad: 4, sp: "«Livet er en prøve som former oss.» Når kan det være en trøst å tenke slik, og når kan det bli vondt å få høre?", svar: "Det kan være en trøst når den som lider, sier det selv, og kjenner at hun har fått mer tålmodighet eller blitt klokere. Det kan være vondt når andre sier det til en som sørger, for da høres det ut som om noen måtte dø for at hun skulle lære noe. Forskjellen er hvem som sier det, og når." },
    { grad: 5, sp: "Skriv en kort tale, 120–160 ord, til en avslutning for 10. trinn. Temaet er «Hva skylder vi verden?». Bruk setningen av rabbi Tarfon og ett ikke-religiøst perspektiv. Ingen skal sitte igjen med dårlig samvittighet.", svar: "Et godt svar bruker setningen til noe konkret, for eksempel at man ikke kan stanse klimaendringene alene, men kan gjøre sin del og ta en pause uten å gi opp. Det ikke-religiøse perspektivet kan være humanistenes tanke om at mennesker har løst store ting sammen, eller Camus' tanke om å leve fullt ut selv om steinen ruller ned igjen. Talen bør ha et bilde folk husker, og den bør ikke love at alt går bra." }
  ] },

  { navn: "Test deg selv", inn: [
    `Mot morgenen løyet det. Johannes gikk til vinduet, som han hadde gjort hver time. Han hadde tent lyset på nytt hver gang det blåste ut. Til slutt sa han, uten å snu seg: «Den natten båten gikk ned, var det ingen som tente noe her. Vi visste jo ikke at det gjaldt.»

    Grace stilte seg ved siden av ham. Hun sang noe lavt på *luo*, og Mahnaz nynnet med på en annen melodi. Det passet ikke helt sammen, men ingen ba dem slutte.

    Slik så arket ut som Birger fant på bordet etterpå. Lappene var ikke undertegnet.`,
    { f: morgen(), t: "Kulturhuset, fredag 19. mars, klokka 06.10" },
    { les: "Funnet på bordet", av: "Fredag 19. mars, klokka 06.40", tekst: `**1.** Kan man savne noen man aldri har møtt?

    **2.** Er det feil å være glad når andre har det vondt?

    **3.** Hvem var jeg før noen fortalte meg det?

    **4.** Hva om jeg har tatt feil hele livet og er for gammel til å snu?

    **5.** Hvorfor er det alltid *jeg* som må forklare?

    **6.** Når noen dør, hvor blir det av alt de kunne?

    **7.** Skal vi ikke bare kalle den Jan?` },
    `### Fire feller
    Når folk snakker eller skriver om eksistensielle spørsmål, går det gjerne galt på fire måter:

    - **Plakaten:** «Livet er en reise.» Det høres fint ut, og det sier ingenting. Prøv å si det motsatte. Blir det like fint, var det tomt.
    - **Bekjennelsen:** Du forteller mer enn du egentlig ville. Du har lov til å snakke om *mennesker* i stedet for om deg selv.
    - **Fasiten:** «Meningen med livet er selvsagt …» Da er det bare du som har tenkt.
    - **Skuldertrekket:** «Det er jo bare hva hver enkelt mener.» Da har ingen tenkt.

    En god refleksjon viser minst to svar, forklarer *hvorfor* de er ulike, og sier hva de kan bety en vanlig tirsdag.`,
    { eks: "Bruk oppskriften på lapp 2: Er det feil å være glad når andre har det vondt?", los: ["**Ett svar:** En buddhist kan si at medfølelse og glede ikke er motsetninger. *Mudita* er å glede seg med andre, og den som bare sørger, har lite å gi.", "**Et annet svar:** Peter Singer kan si at gleden din er i orden, men at pengene du brukte på den, kunne ha reddet noen. Da må du i det minste tenke over det.", "**Hvorfor er de ulike?** Den første spør hva slags *sinn* du har. Den andre spør hva som *kommer ut* av det du gjør.", "**En vanlig tirsdag:** Du kan le på en film, og du kan gi bort en femtilapp. Det ene trenger ikke stenge for det andre."] },
    `### Øv til samtalen: snakk om det uten å utlevere deg
    Sensor kan spørre om store ting, men ikke om *dine* hemmeligheter. Trekk et skritt tilbake med en av disse:

    > «**Mange unge** i dag opplever krysspress, for eksempel når …»

    > «**En buddhist** kan si at …, mens **en humanist** kan si at …»

    > «**Jeg synes spørsmålet er vanskelig fordi** …» (Det er et ordentlig svar, hvis du har med *fordi*.)

    Og får du et spørsmål du ikke vet svaret på, kan du tenke høyt. En pause på fem sekunder kjennes lang ut bare for den som har den.`,
    { gjor: "Finn arket du brettet sammen. Les spørsmålet ditt en gang til. Skriv ett svar noen andre kunne ha gitt på det. Brett arket igjen. Ingen trenger å se det.", navn: "Din stemme, bare for deg" }
  ], oppg: [
    { grad: 1, sp: "Hva kjennetegner et *eksistensielt* spørsmål?", svar: "Det handler om det å være menneske, som identitet, frihet, mening, lidelse og død, og det har ikke noe svar som kan slås opp." },
    { grad: 2, sp: "Hvilken felle er dette? a) «Alt skjer av en grunn.» b) «Det er jo bare hva hver enkelt mener.» c) «Det finnes ikke noen Gud, så saken er grei.»", svar: "a) Plakaten. b) Skuldertrekket. c) Fasiten." },
    { grad: 3, sp: "Hvorfor kan lapp 5, «Hvorfor er det alltid *jeg* som må forklare?», være et eksistensielt spørsmål? Hvem i panelet kan ha skrevet den?", svar: "Det handler om identitet: å bli sett som en representant for en gruppe og ikke som seg selv. Det kan være Harpreet, Mahnaz, Máret, Mio eller Grace, som ofte blir spurt på vegne av andre. Men det kan også være Terje, som må forklare hvorfor han ikke tror. Poenget er at man ikke kan vite det." },
    { grad: 4, sp: "Velg lapp 1, 3, 4 eller 6. Bruk oppskriften med to svar, hvorfor de er ulike, og en vanlig tirsdag.", svar: "For eksempel lapp 4: Mange kristne vil si at det aldri er for sent å snu, for Gud tar imot den som kommer. Mange humanister vil si at de årene som er gått, ikke kommer tilbake, men at resten er ditt eget ansvar. De er ulike fordi den første venter noe av Gud og den andre bare av mennesker. En vanlig tirsdag kan begge bety å ringe den man burde ha ringt for lenge siden." },
    { grad: 5, sp: "«I et mangfoldig samfunn er det vanskeligere å bli voksen enn det var for hundre år siden.» Drøft. Bruk begrepet krysspress og minst ett livssyn eller én religion.", svar: "For: Det finnes flere svar å velge mellom, flere forventninger og hele verden å sammenligne seg med. En som vokser opp med ett sett regler hjemme og et annet ute, opplever krysspress. Mot: For hundre år siden var krysspresset kanskje mindre, men tvangen større. Den som ikke passet inn, hadde få steder å gå, og mange døde unge eller fikk ikke utdanning. Humanister kan si at friheten til å velge er verdt strevet. En troende kan si at en fast tradisjon gir ro midt i alle valgene. En mulig konklusjon er at det er blitt vanskeligere å *velge* og lettere å *være annerledes*." }
  ] }
  ], sam: [
    "**Eksistensielle** spørsmål handler om å være til. De har ikke fasit, men svarene kan begrunnes bedre eller dårligere.",
    "**Krysspress** er når ulike mennesker venter ulike ting av deg på samme tid. Blir et nei straffet, er det ikke lenger press, men tvang.",
    "Identitet kan forstås som en **kjerne**, en **strøm** (*anatta*) eller en **fortelling**.",
    "**Fri vilje** er diskutert i både religion og filosofi. *Qadar* er Guds bestemmelse i islam. Luther og Erasmus var uenige.",
    "**Skyld** handler om det du har gjort, **skam** om hvem du er redd for å være. *Teshuva* og *tawba* betyr å vende om. Ingen har plikt til å tilgi.",
    "**Det ondes problem** har flere svar, og alle har innvendinger. Kushner spurte: Hva gjør vi nå som det har skjedd?",
    "**Camus** kalte det absurd at vi roper etter mening og verden er stille. Svaret hans var trass. Hjelp: **116 111** og **116 123**, hele døgnet."
  ] }
]; }];
}
