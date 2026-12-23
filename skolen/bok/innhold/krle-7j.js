/* KRLE 7, kapittel 10: hjemme hos Torbjørg. Livet, døden og håpet, å si hva du tenker, og repetisjon med brevet. */
{
BOKER["krle-7"].mer = [...(BOKER["krle-7"].mer || []), () => {
const { skisse, dagslutt, S, FA, G, P, L, C, El, R, TX, TL, HAND, INK, fig, slump, mork, byste, dagskort, gaar, flokk, aas, snitt, skog, bjork, stein, scene, aapning, himmel, strek, soyler, milstein, logg } = BOKER["krle-7"].v();
const vindu = (x, y, b, h) => R(x, y, b, h, "#fffdf6", 2, 2.2) + R(x + 5, y + 5, b - 10, h - 10, "#8fb6bf") + P(`M${x + 5} ${y + h - 5}L${x + b * .55} ${y + 5}H${x + b * .8}L${x + b * .3} ${y + h - 5}Z`, "#ffffff55") + L(`M${x + b / 2} ${y + 4}V${y + h - 4}M${x + 4} ${y + h * .45}H${x + b - 4}`, "#fffdf6", 4);
const tunet = () => himmel("#bcd6dd", "#f8e8c6") + C(150, 66, 26, "#fff2c0") + strek(300, 60, 1.2) + strek(430, 34, .8) + aas(176, 44, "#93aaa4", 31) + R(0, 172, 1000, 90, FA.fjord) + snitt(0, 178, 1000, 70, 60, 8, "#ffffff66") + P("M-10 236Q240 214 470 226T1010 218V344H-10Z", "#a3bb74") + P("M-10 340Q200 286 420 282Q560 282 640 296L650 318Q540 306 430 310Q250 316 130 344Z", "#d8c8a0")
  + R(610, 118, 300, 176, "#e7c25a", 0, 2.4) + [136, 154, 172, 190, 208, 226, 244, 262, 280].map(y => L(`M611 ${y}H909`, "#c9a23f", 1.8)).join("") + P("M588 124L640 38H880L932 124Z", "#8d4a38", 2.4) + [58, 78, 98].map(y => L(`M${628 - (y - 58) * .6} ${y}H${892 + (y - 58) * .6}`, "#73392b", 2)).join("") + R(812, 10, 30, 42, "#b9694c", 0, 2.2) + vindu(630, 156, 62, 58) + vindu(822, 156, 62, 58) + L("M626 218H696M818 218H888", "#fffdf6", 6)
  + R(726, 164, 66, 124, "#fffdf6", 2, 2.4) + R(733, 171, 52, 116, "#eef0e8", 1, 1.6) + R(740, 180, 38, 34, "#dfe3d8", 1, 1.4) + R(740, 226, 38, 48, "#dfe3d8", 1, 1.4) + C(779, 234, 3.6, FA.oker, 1.6) + P("M712 288H806V300H706ZM700 300H812V312H694Z", "#c9c3b2", 2.2) + [[650, 292], [664, 296], [842, 294], [858, 290], [872, 296]].map(([x, y], i) => L(`M${x} ${y}V${y - 20}`, "#5b7a3a", 3) + C(x, y - 24, 6, [FA.rust, FA.lys, "#c9718a"][i % 3], 1.4)).join("")
  + gaar(836, 316, .94, "torbjorg", { sekk: 0, stav: 1 }) + flokk(180, 330, .8, [["jorid", { baerer: 1 }], "hallvard", "vy", "hawra", "wiktor", "brage", "eivor"].reverse(), 56) + bjork(60, 300, .9) + L("M470 74q9 -11 18 0q9 -11 18 0M520 100q8 -10 16 0q8 -10 16 0", S, 3);
const kjokken = () => scene(780, 300, R(0, 0, 780, 300, "#dfe6d2") + [40, 80, 120, 160, 200, 240, 620, 660, 700, 740].map(x => L(`M${x} 0V214`, "#cbd4bb", 2)).join("") + R(0, 244, 780, 60, "#b98a5c") + [90, 210, 330, 470, 600, 700].map(x => L(`M${x} 244L${x + (x - 390) * .3} 300`, "#96693f", 2)).join("") + R(0, 232, 780, 12, "#fffdf6", 0, 1.8)
  + R(290, 22, 176, 224, "#fffdf6", 0, 2.4) + `<g>${R(304, 36, 148, 210, "#cfe3e6", 0, 2)}${P("M304 130Q350 112 400 122T452 116V160H304Z", "#93aaa4")}${R(304, 148, 148, 34, FA.fjord)}${P("M304 178Q370 168 452 176V246H304Z", "#a3bb74")}${P("M350 246Q372 210 392 180L402 180Q404 214 424 246Z", "#d8c8a0")}</g>` + P("M304 246H452L520 300H250Z", "#f6dfa055")
  + P("M452 36L560 16V286L452 246Z", "#fbfaf3", 2.4) + P("M468 54L544 42V130L468 128ZM468 146L544 150V256L468 228Z", "#ece9dc", 1.8) + C(549, 146, 5, FA.oker, 1.8) + G(566, 268, .4, stein(0, 0, 1))
  + P("M36 178H246V192H36Z", "#a87448", 2.4) + L("M54 192V270M228 192V270", "#8a5c36", 9) + [66, 100, 134, 168, 202].map((x, i) => P(`M${x - 11} 158H${x + 9}V172Q${x + 7} 178 ${x + 3} 178H${x - 5}Q${x - 10} 178 ${x - 11} 172Z`, [FA.rust, FA.lys, FA.fjord, "#fffdf6", FA.mose][i], 2) + L(`M${x + 9} 162q8 2 0 9`, S, 2.2) + L(`M${x - 4} 150q-4 -6 0 -11`, "#9aa39a", 2)).join("") + P("M226 178C222 150 238 142 240 178Z", "#d9b26a", 1.8)
  + L("M640 60H740", "#8a5c36", 6) + [660, 690, 720].map(x => L(`M${x} 62v10`, S, 3)).join("") + P("M650 72C638 90 634 150 640 176H682C686 150 682 90 670 72Q660 82 650 72Z", "#c23b2a", 2.4) + L("M661 80V174", "#8f2a1d", 2.4) + P("M712 72Q704 98 712 122Q724 126 732 120Q732 92 726 72Z", "#8a8f94", 2.2), { maks: 560, alt: "Et kjøkken. Den hvite døra står åpen mot gårdsplassen og fjorden, og en glatt stein med hvit ring holder den. På bordet står fem kopper, og på knaggen henger en rød anorakk." });
const landsby = () => { const r = slump(12); return scene(780, 236, toning2(780, 236) + C(676, 48, 20, "#f6ecc6") + [...Array(26)].map(() => C(r() * 780, r() * 86, 1.4, "#ffffffaa")).join("") + P("M0 130Q200 96 420 118T780 104V236H0Z", "#4b5a58") + R(0, 196, 780, 44, "#6b5d49") + [[70, 110], [208, 96], [346, 116], [484, 98], [622, 112]].map(([x, h], i) => R(x, 200 - h, 104, h, ["#a9724c", "#b98a5c", "#94603f", "#b07c50", "#a06a47"][i], 0, 2.2) + P(`M${x - 12} ${204 - h}L${x + 52} ${166 - h}L${x + 116} ${204 - h}Z`, "#5b4330", 2.2) + R(x + 34, 136, 38, 64, "#ffd98a", 2, 2) + [P(`M${x + 44} 200v-22h18v22`, "#7a5232", 1.6), C(x + 53, 188, 5, "#fff2c0", 1.4) + L(`M${x + 53} 200V192`, S, 2), P(`M${x + 46} 200V180Q${x + 53} 172 ${x + 60} 180V200Z`, "#7d5a7a", 1.4), P(`M${x + 44} 200q9 -20 18 0Z`, "#5f7d4a", 1.4), C(x + 53, 184, 6, "#fff2c0", 1.4)][i]).join("") + G(318, 222, .62, P("M-22 0C-26 -50 -18 -84 0 -92C18 -84 26 -50 22 0Z", "#c9683f", 2.6) + C(2, -100, 14, "#a8714c", 2.4) + P("M-16 -88C-20 -118 8 -124 16 -108C4 -110 -2 -100 -2 -84Z", "#8f4529", 2.2) + P("M14 -58L34 -66L36 -54L18 -46Z", "#a8714c", 2) + P("M28 -66Q38 -52 48 -66Z", "#e9d9a8", 2)), { maks: 600, alt: "En landsby om kvelden. Det lyser i alle døråpningene. En kvinne går fra hus til hus med en tom skål." }); };
const toning2 = (b, h) => R(0, 0, b, h, "#2e4356") + R(0, 70, b, 40, "#3d5566") + R(0, 100, b, 40, "#566a70");
const skilt = () => fig(780, 268, L("M40 236C160 214 220 240 340 224S560 236 740 206", "#d8c8a0", 18) + [["Mening", "Jeg mener at …", FA.djup], ["Grunn", "fordi …", FA.rust], ["Eksempel", "For eksempel …", FA.mose], ["Innvending", "Noen vil si at …,\nmen …", FA.plomme]].map(([n, t, f], i) => { const x = 104 + i * 190, y = 40 + (i % 2) * 14; return L(`M${x} ${y + 92}V${232 - i * 4}`, "#7a5a3a", 9) + P(`M${x - 88} ${y}H${x + 66}L${x + 90} ${y + 46}L${x + 66} ${y + 92}H${x - 88}Z`, f, 2.6) + TX(x - 8, y + 34, (i + 1) + ". " + n, { s: 21, v: 800, f: "#fff" }) + TL(x - 8, y + (t.includes("\n") ? 58 : 66), t.split("\n"), { s: 17, v: 600, f: "#fff", lh: 21 }); }).join(""), { maks: 620, alt: "Fire skilt langs en sti: 1. Mening: Jeg mener at. 2. Grunn: fordi. 3. Eksempel: For eksempel. 4. Innvending: Noen vil si at, men." });

const kap10 = { navn: "Den andre halvdelen", f: aapning(10, tunet(), "Et gult hus ved fjorden. Kjøkkendøra er lukket. En eldre kvinne i rødt står på trappa med en stokk, og lag 4 kommer gående med posen."), laer: [
  "samtale om store spørsmål: sorg, håp, mening og døden",
  "forklare forskjellen på levekår og levesett",
  "begrunne en mening og svare på en innvending",
  "stille spørsmål som åpner en samtale"
], inn: [
  { les: "Loggbok for lag 4, dag 10", av: "Skrevet av Jorid", f: dagskort("jorid", 10, "onsdag 16. juni", "Tog til Verdal", "Klart, litt vind", ["Hva gjør vi", "når vi er framme?"]), tekst: `Jeg spurte om jeg kunne få bære i dag. Ingen sa noe om at det egentlig var Hawras tur.

Toget brukte 1 time og 41 minutter på det vi har brukt ni dager på. Jeg satt ved vinduet. Først så jeg Frosta over vannet, så tårnet på Alstadhaug og så brua i Levanger. Alt kom i feil rekkefølge. Slik så *hun* det.

Jeg har tenkt på det jeg skrev den første dagen, at Eivor spurte hva pilegrimene gjorde da de var framme. «De ba», sa Wiktor. «Og så?» sa Eivor.

Nå vet jeg det. Det var ikke noe vanskelig spørsmål. Jeg syntes bare at svaret var for kjedelig til å være riktig.

*De gikk hjem.*` }
], del: [
  { navn: "En lukket dør", ferd: ["kr7-livet"], antall: [1, 2, 2, 1, 1], inn: [
    `Det gule huset lå like ved fjorden. Kjøkkendøra var hvit, og den var lukket. Vy la merke til det med en gang.

Torbjørg sto på trappa med stokk. Hun var 72 og hadde løpt orientering i seksti år, og hun så ut som om hun hadde tenkt å løpe i dag også, hvis kneet ble enig. Jorid rakte henne posen. Torbjørg åpnet den ikke. Hun bare holdt den en stund og kjente på knappen.

### Dørstopperen
Søsteren het Oddrun. De to hadde bodd i dette huset hele livet. For førti år siden fant Oddrun en stein på stranda og satte den i kjøkkendøra. Der sto den. Derfor var den slitt under, og derfor hadde den en stripe hvit maling.

«Oddrun kunne ikke fordra lukkede dører», sa Torbjørg. «Naboer, selgere, unger, to prester og en katt. Alle gikk rett inn.»

Oddrun døde i vinter. «Etter begravelsen var det noen som ryddet, og de lukket døra. Jeg satt og så på den i flere uker. Hun hadde alltid snakket om å gå til Nidaros. Det ble aldri noe av. Så jeg sydde en pose av kofta hennes og tok toget.»

«Hvorfor lot du den ikke bli der?» spurte Hawra.

«Jeg sto i den store kirken med en dørstopper i hendene. Det var så vakkert at jeg ikke fikk puste. Og så kjente jeg at den ikke skulle ligge der. Den skulle hjem. Så da gikk jeg.» Hun så på Jorid. «Før toget kom, måtte alle gå hjem igjen. Nidaros var *halvveis*. Det er bare den halvdelen ingen skriver om.»

Den siste dagen sviktet kneet. En mann på sykkel ringte etter hjelp, og i alt styret ble posen glemt. «Jeg ropte visst at den skulle helt fram.»

«Han skrev det på lappen», sa Vy.

### Spørsmål uten fasit
«Hva tror du har skjedd med henne?» spurte Wiktor.

«Jeg vet ikke», sa Torbjørg. «Jeg skulle ønske jeg visste det.»

Hvorfor er jeg her? Hva gjør et liv godt? Hva skjer når vi dør? Slike spørsmål kalles **eksistensielle**, fordi de handler om det å være til. Ingen slipper unna dem, og ingen har et svar som alle er enige om. Men religioner og livssyn har tanker å tenke *med*.`,
    { tab: [["Hvem", "En tanke mange har om døden", "Slik kan den trøste"], ["Kristne", "Det finnes et evig liv hos Gud. Mange tror at mennesket har en **sjel**.", "Vi kan møtes igjen."], ["Muslimer", "Det kommer en dommens dag. Mange håper på **paradis**, et godt sted hos Gud.", "Gud er barmhjertig."], ["Jøder", "Svarene er ulike. Mye handler om å leve godt her og nå.", "Minnet om den døde er til velsignelse."], ["Hinduer", "Livet er en del av et kretsløp, **samsara**.", "Døden er ikke slutten."], ["Buddhister", "Alt forandrer seg. Målet er **nirvana**, der lidelsen er slutt.", "Den som slipper taket, får fred."], ["Humanister", "Dette livet er det eneste vi har.", "Det hun gjorde for andre, lever videre."]], t: "Folk i samme religion kan svare ulikt. Mange er, som Torbjørg, usikre." },
    `### Sennepsfrøet
Vy fortalte en historie moren hadde fortalt henne. En ung mor mistet barnet sitt. Hun gikk til Buddha og ba om medisin som kunne vekke barnet igjen. Buddha sa: «Hent et sennepsfrø til meg. Men det må komme fra et hus der ingen har mistet noen.»

Hun gikk fra dør til dør. Alle ville gi henne et frø. Men i hvert hus var det noen de savnet: en far, en datter, en venn. Om kvelden skjønte hun hva han hadde ment. Hun var ikke alene.`,
    { f: landsby(), t: "Fortellingen om Kisagotami og sennepsfrøet er kjent i store deler av den buddhistiske verden." },
    `Det var stille rundt bordet. «Den var god», sa Torbjørg. «Oddrun ville ha spurt hva hun gjorde med alle frøene.»

### Hvorfor gjør det vondt?
I Tanakh og Bibelen står fortellingen om **Job**. Han mister nesten alt uten å ha gjort noe galt, og han spør Gud hvorfor. Han får ikke noe enkelt svar. Mange jøder og kristne synes det er godt at spørsmålet er lov å stille. Noen kristne sier at Gud lider sammen med dem som har det vondt. Buddhister peker på at vi lider når vi klamrer oss til det som forandrer seg. Mange humanister sier at det vonde verken er en plan eller en straff. Det viktigste er å hjelpe.

### Levekår og levesett
På veggen hang et bilde av bestemoren til Torbjørg med barna sine. Hun fødte sju. Fem av dem ble voksne. «Det var ikke uvanlig den gangen», sa Torbjørg.

**Levekår** er det du har rundt deg: fred, mat, bolig, helsehjelp og skole. **Levesett** er måten du lever på. Levesettet kan du velge noe av selv. Hvor du blir født, har ingen valgt.`,
    { f: soyler([["Japan", 85, "85 år"], ["Norge", 83, "83 år"], ["Brasil", 76, "76 år"], ["India", 72, "72 år"], ["Kenya", 64, "64 år"], ["Nigeria", 54, "54 år"]], { v: 90, maks: 500 }), t: "Forventet levealder: så gamle de som blir født nå, kan vente å bli i snitt. Omtrentlige tall fra FN for 2023." },
    `Forskjellene er store, men noe blir bedre. I 1990 døde omtrent 93 av 1000 barn i verden før de fylte fem år. I 2023 var det omtrent 37. Det skyldes vaksiner, rent vann, skole og folk som ikke ga seg. Noen av dem ba, og noen gjorde det ikke.`,
    { regel: "- Vær der. Det er nesten alltid det viktigste.\n- Lytt mer enn du snakker.\n- Si gjerne navnet på den som er død.\n- «Jeg vet ikke hva jeg skal si» er lov å si.\n- Er *du* trist lenge, så si det til en voksen du stoler på, til helsesykepleieren, eller ring 116 111.", navn: "Når noen har mistet noen" },
    { feil: "«De som tror på et liv etter døden, sørger ikke.»", rett: "Sorg er savn etter en du er glad i. Troende og ikke-troende kjenner det like sterkt. Jesus gråt da en venn døde, står det i Bibelen." },
    `### Så satte de den ned
Til slutt åpnet Torbjørg posen. Hun så på steinen, og så på de seks. «Jeg får ikke bøyd meg», sa hun. «Hvem tar den?»

Alle så på Jorid. Jorid så på Hallvard. «Det var du som skjønte det», sa hun.

Hallvard åpnet døra helt. Han satte steinen på plassen sin, med den slitte siden ned og den hvite stripen inn mot døra. Den passet.

Det ble trekk med en gang. Kopiene av gamle orienteringskart flagret på veggen, og en katt kom inn.

«Sånn», sa Torbjørg.`,
    { f: kjokken(), t: "Helt fram." }
  ], oppg: [
    { grad: 1, sp: "Er dette levekår (K) eller levesett (S)?\na) rent vann i springen\nb) å sykle til skolen i stedet for å bli kjørt\nc) at det er fred i landet\nd) å spise middag sammen hver dag", svar: "a) K b) S c) K d) S" },
    { grad: 2, sp: "Steinen dro fra Verdal til Nidaros med toget, 77 kilometer østover med Torbjørg, 77 kilometer tilbake med lag 4 og så hjem med toget igjen. Regn med 88 kilometer for hver togtur, og la båtturene være. Hvor langt reiste den? Hvor langt unna stedet den startet, havnet den?", linjer: 2, svar: "88 + 77 + 77 + 88 = 330 kilometer. Den havnet 0 kilometer unna, i den samme døra." },
    { grad: 3, sp: "Kisagotami fikk ikke det hun ba om. Hva fikk hun i stedet? Og hvorfor sa ikke Buddha det bare rett ut?", linjer: 4, svar: "Eksempel: Hun fikk vite at alle har mistet noen, og at hun ikke var alene. Hadde han bare sagt det, hadde hun kanskje ikke trodd på det eller kjent det. Hun måtte møte de andre selv." },
    { grad: 4, sp: "Hvordan kan både «vi møtes igjen» og «dette livet er det eneste» være til trøst? Skriv om begge uten å si hvilken som er riktig.", linjer: 5, svar: "Eksempel: Den første trøster fordi avskjeden ikke er for alltid. Den andre kan trøste fordi livet den døde fikk, var helt og ordentlig i seg selv, og fordi du slipper å lure på om hen har det vondt. Begge hjelper folk med å bære savnet." },
    { grad: 5, sp: "Torbjørg fant ut hva hun ville først da hun sto i Nidaros. Må man av og til gå feil vei for å finne ut hvor man skal? Drøft, og bruk et eget eksempel.", linjer: 6, svar: "Eksempel: Ja, av og til. Jeg begynte på fotball fordi alle andre gjorde det, og først da skjønte jeg at det var musikk jeg ville drive med. Men man trenger ikke prøve alt selv. Noen feil kan man slippe ved å høre på andre. Dessuten er det ikke sikkert at det var feil vei. Hun kunne ikke gått hjem fra Nidaros uten å ha vært der." }
  ] },
  { navn: "Fordi, men og kanskje", ferd: ["kr7-skriv"], antall: [1, 2, 2, 1, 1], inn: [
    `Torbjørg hadde en bok på kjøkkenet der gjester skrev noe før de dro. «Ikke skriv det dere tror jeg vil høre», sa hun. «Skriv hva dere tenker. Var det bortkastet å bære den feil vei?»

Seks elever, én penn. Brage begynte.`,
    { f: F.kilde("Egentlig mener jeg at det ikke var bortkastet, fordi steinen fikk oss til å snakke med folk vi ellers bare hadde gått forbi.\n\nFor eksempel hadde jeg aldri spurt Wiktor hva han ber om, hvis vi ikke hadde sittet på en mur med en stein imellom oss.\n\nNoen vil si at det ikke hjalp Torbjørg at vi gikk en omvei på 77 kilometer. Det er sant. Men uten oss hadde den kanskje ligget i gapahuken ennå.", { slag: "Fra gjesteboka", tittel: "Brage", tenkt: true }) },
    `### Fire biter
Teksten til Brage har fire biter. Du trenger ikke alltid alle, og rekkefølgen kan byttes om. Men mangler det en **grunn**, har du bare sagt hva du mener, og ikke hvorfor noen skal tro på det.`,
    { f: skilt(), t: "Fire skilt på veien mot et godt svar. Finn dem i teksten til Brage." },
    `Det viktigste ordet er *fordi*. Det nest viktigste er *men*, for da viser du at du har hørt på noen som er uenige. Et **motargument** gjør ikke teksten svakere. Den som tar med det beste de andre kan si, og svarer på det, er vanskelig å velte.

*Kanskje* er også et godt ord. Det betyr ikke at du er feig. Det betyr at du vet hvor sikker du er.`,
    { eks: "Skriv et kort svar på spørsmålet: Bør skolen ha et stille rom?", los: ["**Mening:** Jeg mener at skolen bør ha et stille rom,", "**Grunn:** fordi noen trenger å be i løpet av dagen, og andre trenger ro.", "**Eksempel:** For eksempel kan en som nettopp har mistet noen, få være for seg selv der.", "**Innvending og svar:** Noen vil si at det tar plass vi trenger til undervisning. Men rommet kan brukes til gruppearbeid når det er ledig."] },
    `### Spørsmål som åpner
Et godt spørsmål får den andre til å tenke videre. Et dårlig spørsmål har svaret inni seg.`,
    { tab: [["Dette lukker", "Dette åpner"], ["«Du faster vel?»", "«Hvordan er ramadan hjemme hos deg?»"], ["«Er du religiøs, ja eller nei?»", "«Hva er viktig for deg?»"], ["«Dere tror jo at …»", "«Hva tenker *du* om …?»"], ["«Er ikke det litt rart?»", "«Hva betyr det for deg?»"]] },
    `### På toget hjem
Dette er fra lydopptaket på mobilen til Vy:`,
    { les: "Vogn 2, klokka 17.20", tekst: `**Brage:** Egentlig tror jeg ikke at det hjelper å be.

**Wiktor:** Hva mener du med *hjelper*?

**Brage:** At det du ber om, skjer.

**Wiktor:** Da er jeg litt enig med deg. Jeg ba om at gnagsåret skulle gå over. Det gjorde det ikke. Men jeg ble roligere av å be.

**Brage:** Det kan jo komme av at du satt stille og pustet.

**Wiktor:** Ja, kanskje. Jeg tror at det var mer enn det. Men jeg kan ikke bevise det for deg.

**Brage:** Nei. Og jeg kan ikke bevise at du tar feil.

**Hawra:** Dere vet at dere er enige om ganske mye nå?

**Begge:** Nei.` },
    `Ingen vant. Brage var uenig i *tanken* og vennlig mot *Wiktor*. Det er hele kunsten: Kritiser det folk sier, og ikke den de er.

### Det Hallvard skrev
Hallvard skrev sist. Han brukte lang tid, og det ble to linjer:`,
    { f: F.kilde("Jeg vet ikke ennå.\n\nMen jeg har gått 98 kilometer med det.", { slag: "Fra gjesteboka", tittel: "Hallvard", tenkt: true }) },
    `Ingen på laget hadde spurt hva Hallvard tror på. De hadde lagt merke til at han ikke hadde sagt det, og så hadde de latt det være. Du bestemmer selv hva du vil fortelle om troen eller livssynet ditt, når du vil gjøre det, og til hvem. «Jeg vet ikke ennå» er et helt svar.`,
    { feil: "«Det er min mening, så ingen kan si noe på det.»", rett: "Du har rett til å mene det du mener. Andre har rett til å spørre hvorfor og til å være uenige. En mening blir sterkere av å tåle spørsmål." },
    { snakk: "Gå sammen to og to. Den ene sier noe hen mener om tro, rettferdighet eller hva som er et godt liv. Den andre får bare lov til å stille *åpne* spørsmål i to minutter. Bytt.\n\na) Hvor vanskelig var det å la være å svare?\n\nb) Fant den som ble spurt, ut noe nytt om sin egen mening?", navn: "To minutter med spørsmål" }
  ], oppg: [
    { grad: 2, sp: "Gjør spørsmålene åpne:\na) «Dere feirer vel ikke jul?»\nb) «Er du redd for å dø, ja eller nei?»", linjer: 3, svar: "Eksempel: a) «Hvilke høytider er viktige hos dere, og hva gjør dere da?» b) «Hva tenker du om døden?» (Spør bare om dette når den andre har lyst til å snakke om det.)" },
    { grad: 3, sp: "Finn feilen i teksten, og skriv en bedre utgave: «Vi bør ikke ha lekser. Det er dumt. Alle er enige i det.»", linjer: 5, svar: "Eksempel: Den har ingen grunn, og «alle er enige» stemmer neppe. Bedre: «Jeg mener at vi bør ha mindre lekser, fordi ikke alle får like mye hjelp hjemme. Noen vil si at lekser gir øving. Men øvingen kan gjøres på skolen, der alle får hjelp.»" },
    { grad: 4, sp: "Hawra sa at Brage og Wiktor var enige om ganske mye. Hva var de enige om, og hva var de uenige om?", linjer: 5, svar: "Enige om: at det Wiktor ba om, ikke skjedde, at han ble roligere, og at ingen av dem kan bevise at den andre tar feil. Uenige om: *hvorfor* han ble roligere. Brage tror at det kom av å sitte stille, og Wiktor tror at det var noe mer." },
    { grad: 5, sp: "Var det bortkastet å bære steinen til Nidaros? Skriv din egen side i gjesteboka på 80–150 ord. Ta med mening, grunn, eksempel og den sterkeste innvendingen du finner.", linjer: 10, svar: "Eksempel: «Jeg mener at det delvis var bortkastet, fordi vi kunne funnet Torbjørg på dag 3 hvis vi hadde hørt på Hawra. Femke sa jo at de *møttes* på brua. Da måtte de ha gått hver sin vei. I stedet lagde vi en historie vi likte bedre. Noen vil si at det gikk bra til slutt, og at vi lærte mye på veien. Det er jeg enig i. Men Torbjørg gikk i åtte dager og trodde at det siste hun hadde etter søsteren sin, var borte. Det burde vi tenkt på. Neste gang vil jeg spørre meg selv om det er noen som venter.»" }
  ] },
  { navn: "Ti spørsmål i sekken", km: "KM14607 KM14609 KM14602 KM14605", inn: [
    `I september kom det en tung pakke til Eivor på Kvernbakken skole. Lag 4 gikk i åttende nå, på en annen skole. Likevel sto alle seks på den gamle trappa klokka tre samme dag.

I pakken lå det seks små steiner og et brev.`,
    { les: "Brevet", av: "Fra Torbjørg", tekst: `Kjære lag 4!

Kneet er bra igjen. På søndag tok jeg toget til Levanger og gikk til Munkeby. Mandag gikk jeg de siste elleve kilometerne hjem. Jeg hadde steinen i sekken. Den hadde jo ikke gått den siste biten, og det plaget meg.

Så *nå* har den vært helt fram.

Dere spurte hva jeg tror har skjedd med Oddrun. Jeg vet det fortsatt ikke. Men døra står oppe, og da er det som om hun nettopp har gått ut etter posten. I forrige uke kom det en mann rett inn på kjøkkenet og spurte om dette var veien til Nidaros. Det var det ikke. Han fikk kaffe.

Han som skrev på lappen, har også vært her. Han hadde lurt på det hele sommeren.

Jeg har lagt ved en stein til hver av dere. De er ikke hellige, og de er ikke spesielle. Dere må selv finne ut hva de skal være.

Kom innom. Dere trenger ikke banke.

Torbjørg` },
    `Wiktor kalte sin Steinar 2. Hallvard la sin i lomma og sa ikke hva den skulle være.

### Det de bar med seg
Eivor hadde kopiert den bakerste siden i loggboka til alle. Det var lista over spørsmål de ikke hadde svart på. Jorid leste den og sa at hun hadde begynt å like den.`,
    { tab: [["Dag", "Spørsmålet", "Noe de fant ut"], ["1", "Hva gjorde pilegrimene da de var framme?", "Religion i Norge har forandret seg i tusen år."], ["2", "Hvorfor reiser folk til hellige steder?", "Det samme kan se ulikt ut utenfra og innenfra."], ["3", "Hva kan en ting fortelle?", "Spør hva den *ikke* forteller."], ["4", "Hva har folk til felles?", "Ingen snakker for alle i en religion."], ["5", "Hva når staten bestemmer hvem du skal være?", "Rettigheter er noe noen har kjempet for."], ["6", "Hva er en familie?", "Mange måter å leve på, og barn har rett til å bli hørt."], ["7", "Hvordan vet vi at et argument holder?", "Let etter moteksempelet."], ["8", "Hva er rett når begge deler er riktig?", "Spør den det gjelder."], ["9", "Hva skylder vi dem som kommer?", "Vi ser lettest det vi alt tror."], ["10", "Hva gjør vi når vi er framme?", "Vi går hjem og har med oss noe."]], t: "Lista til lag 4. Den er ikke en fasit, men et sted å begynne." },
    { visste: "I middelalderen måtte de som gikk til Santiago de Compostela, også gå hjem igjen. I dag tar de fleste fly eller tog. De få som går motsatt vei, forteller at andre stadig stopper dem og sier at de går feil.", navn: "Feil vei" }
  ], oppg: [
    { grad: 1, sp: "Etappe 1 til 3. Hva heter det?\na) en reise til et hellig sted\nb) tro på én gud\nc) en kort fortelling fra hverdagen som har en mening til", svar: "a) pilegrimsreise b) monoteisme c) lignelse" },
    { grad: 1, sp: "Etappe 4. Hvilken religion har disse retningene?\na) katolikker og lutheranere\nb) sunni og sjia\nc) theravada og mahayana", svar: "a) kristendom b) islam c) buddhisme" },
    { grad: 2, sp: "Etappe 5. Sett i riktig rekkefølge: FNs verdenserklæring om menneskerettighetene – landsmøtet for samene i Trondheim – jøder får komme til Norge – Barnekonvensjonen.", linjer: 3, svar: "Jøder får komme til Norge (1851) → landsmøtet for samene (1917) → verdenserklæringen (1948) → Barnekonvensjonen (1989)" },
    { grad: 3, sp: "Etappe 7. «Alle pilegrimer har vondt i beina. Wiktor har vondt i beina. Altså er Wiktor pilegrim.» Er argumentet gyldig? Vis det med et moteksempel.", linjer: 3, svar: "Eksempel: Nei. Også en fotballspiller eller en som har stått på butikkgulvet hele dagen, har vondt i beina, uten å være pilegrim." },
    { grad: 3, sp: "Etappe 2, 6 og 10. Velg to: en reise, et bryllup eller en begravelse. Hvorfor har så mange religioner og livssyn ritualer for akkurat dette?", linjer: 5, svar: "Eksempel: Bryllup og begravelse er store forandringer i livet. Et ritual gjør at ingen må finne ut alt selv, og det samler folk så man ikke er alene. Det gjelder både i religioner og i humanistiske seremonier." },
    { grad: 4, sp: "Etappe 3 og 8. Du finner en gammel ring på stranda. Bruk først de fire spørsmålene til en kilde, og så de fire veiene i et dilemma. Hva gjør du?", linjer: 7, svar: "Eksempel: Kilden: En ring av sølv, ganske slitt, med to bokstaver og 1951 inni. Trolig en giftering. Den sier ikke hvem som mistet den, eller når. Dilemmaet: Plikten sier at hittegods skal leveres. Følgene er at noen kan bli svært glade. Jeg vil være en ærlig person. Den som trenger meg, er den som har lett. Jeg leverer den til politiet og henger opp en lapp i plast." },
    { grad: 5, sp: "Etappe 10. Skriv din egen siste side i loggboka på 100–200 ord. Velg ett stort spørsmål du tar med deg videre. Hva tenker du nå, hva har fått deg til å tenke det, og hva kan få deg til å skifte mening?", linjer: 12, svar: "Eksempel: «Jeg lurer på om man kan være et godt menneske uten å vite hvorfor. Før tenkte jeg at man måtte ha en regel for alt. Så leste jeg om samaritanen, som bare stoppet, og om Hallvard, som ikke klarte å si hvorfor før han hadde tenkt i en uke. Nå tror jeg at man kan gjøre det rette først og finne grunnen etterpå. Men det kan gå galt, for noen kjenner også at noe er rett når det ikke er det. Hvis jeg møter en som gjorde noe forferdelig og var helt sikker på at det var riktig, må jeg kanskje tenke på nytt. Derfor vil jeg fortsatt øve på å spørre: Hvordan vet du det?»" }
  ] }
], sam: [
  "Eksistensielle spørsmål handler om det å være til. Religioner og livssyn har ulike tanker å tenke med.",
  "Sorg er savn. Å være der for noen betyr mer enn å ha det rette svaret.",
  "Levekår er det du har rundt deg, og levesett er måten du lever på. Ingen har valgt hvor de er født.",
  "Et godt svar har en mening, en grunn, gjerne et eksempel og et svar på en innvending.",
  "Kritiser tanken, og vær vennlig mot mennesket. «Jeg vet ikke ennå» er et helt svar."
], samf: dagslutt(10, "Framme", ["Hva gjorde pilegrimene da de var framme? De gikk hjem.", "Hvem sin er steinen? Oddruns. Og dørens.", "Dørstopperen er på plass. Det trekker.", "Lag 4 melder seg ferdig. Vi kom sist."]) };
return [kap10]; }];
}
