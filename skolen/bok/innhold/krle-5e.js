/* KRLE 5, kapittel 5: jødedommen. Fortellingene bygger på Talmud (Shabbat 31a om Hillel, Bava Metzia 59b om ovnen) og Midrasj (de fire plantene).
   Sabbattiden i Trondheim (17.30 til 18.30) står i Jüdische Allgemeine og JTA (2025). Cissi Klein: Store norske leksikon. */
{
BOKER["krle-5"].mer = [...(BOKER["krle-5"].mer || []), () => {
const { S, FA, rd, G, P, L, C, E, R, TX, TL, PENN, toning, fig, scene, slump, byste, FOLK, portrett, kropp, ball, drakt, tavle, protokoll, kortrad, flamme, pilrad, toRinger, tid } = BOKER["krle-5"].v();
// De tre tegnene i fortellingen om ovnen
const treTegn = () => { const felt = (x, t, inni) => G(x, 0, 1, `<clipPath id="k5tt${x}"><rect x="2" y="2" width="296" height="216" rx="10"/></clipPath><g clip-path="url(#k5tt${x})">` + R(0, 0, 300, 220, "#f6e3bd") + R(0, 160, 300, 60, "#d9b27a") + inni + "</g>" + `<rect x="2" y="2" width="296" height="216" rx="10" fill="none" stroke="${S}" stroke-width="2"/>` + TX(150, 246, t, { s: 18, v: 700, f: "var(--ink)" })), tre = (x, y, o = "") => `<g ${o}>` + G(x, y, 1, P("M-7 0L-5 -46H5L7 0Z", "#8a6239", 2.2) + C(0, -72, 30, "#5c8f57", 2.4) + C(-20, -58, 17, "#5c8f57", 0) + C(20, -58, 17, "#5c8f57", 0)) + "</g>";
  return fig(940, 256, felt(0, "Treet flytter seg", G(70, 168, 1, E(0, 0, 26, 7, "#7d5a3a", 2)) + tre(66, 160, 'opacity=".28"') + tre(226, 160) + L("M106 92Q146 66 186 88M176 78l12 10l-14 6", FA.rod, 4)) + felt(320, "Bekken renner bakover", P("M0 150Q80 120 150 152T300 146V196Q220 190 150 200T0 196Z", "#7fb4d6", 2.4) + L("M226 164H92m16 -12l-18 12l18 12", "#fff", 5) + L("M250 184H140m14 -10l-16 10l16 10", "#fff", 4)) + felt(640, "Veggene heller", G(150, 182, 1, L("M-96 0L-74 -130H60L86 0", S, 3) + P("M-96 0L-70 -130H-44L-66 0Z", "#cfa56c", 3) + P("M50 -130H76L100 0H70Z", "#cfa56c", 3) + L("M-90 -30H-62M-84 -62H-58M-78 -96H-50M58 -96H84M64 -62H90M68 -30H96", "#8a6239", 2) + R(-40, -44, 74, 44, "#b5714a", 5, 2.4) + E(-3, -44, 37, 9, "#5a2f22", 2.4))), { maks: 720, alt: "Tre tegn: et tre som flytter seg, en bekk som renner bakover, og vegger som heller innover" }); };
// De fire plantene til sukkot
const planter = () => kortrad([{ t: "Etrog", u: ["har smak", "og god lukt"], i: E(0, 0, 27, 34, "#f2d23c", 2.6) + P("M0 -34q-3 -10 4 -14q6 6 1 15z", "#6b8f3c", 2) + L("M-12 -14q-4 14 2 28M10 -18q6 16 0 32", "#c9a41e", 2) }, { t: "Palme", u: ["har smak,", "men ingen lukt"], i: P("M-5 46Q-14 -10 0 -52Q14 -10 5 46Z", "#8fae4f", 2.4) + L("M0 -48V46M-5 -20L0 -8L5 -20M-7 0L0 12L7 0M-7 20L0 32L7 20", "#5d7a2c", 2) }, { t: "Myrt", u: ["har god lukt,", "men ingen smak"], i: L("M0 48V-46", "#6a4a34", 4) + [-38, -22, -6, 10, 26].map(y => E(-13, y, 13, 6, "#4f8a4c", 1.8, S, 25) + E(13, y, 13, 6, "#4f8a4c", 1.8, S, -25)).join("") }, { t: "Pil", u: ["har verken", "smak eller lukt"], i: L("M0 48Q4 0 -4 -46", "#8a6239", 4) + [-34, -14, 6, 26].map(y => E(-18, y + 6, 19, 4.5, "#a5c177", 1.8, S, -32) + E(18, y, 19, 4.5, "#a5c177", 1.8, S, 32)).join("") }], { w: 210, h: 210, maks: 740, alt: "De fire plantene i bunten til sukkot: etrog, palme, myrt og pil" });
// Den tomme pulten, 1942
const pulten = () => { const pult = (x, y, k, o = {}) => G(x, y, k, R(-64, -8, 128, 62, "#8a6239", 0, 2.6) + P("M-72 -30H72L64 -6H-64Z", "#b98a56", 2.6) + L("M-56 54V84M56 54V84", "#5a3a26", 7) + C(46, -20, 6, "#2a2433", 1.6) + (o.bok ? P("M-40 -27H-4L-7 -13H-45Z", "#a83f35", 2) + P("M-4 -27H26L24 -13H-7Z", "#fffdf7", 2) : P("M-34 -26H10L8 -14H-38Z", "#fffdf7", 2)) + (o.stol ? "" : ""));
  return scene(1000, 320, R(0, 0, 1000, 230, "#c9cfc4") + R(0, 230, 1000, 90, "#a08566") + L("M0 250H1000M0 282H1000", "#8a7053", 2) + R(250, 30, 420, 130, "#2f4a44", 4, 5, "#8a6239") + TL(460, 84, ["Høsten 1942"], { s: 30, v: 600, f: "#f4f1e6", h: PENN, i: 1 }) + R(60, 34, 120, 150, "#e9eef0", 2, 5, "#fffdf7") + L("M120 34V184M60 108H180", "#fffdf7", 5) + R(760, 60, 180, 12, "#8a6239", 2, 2) + [784, 820, 856, 920].map(x => L(`M${x} 72v14`, S, 4) + P(`M${x - 15} 86Q${x} 78 ${x + 15} 86L${x + 19} 150H${x - 19}Z`, x === 784 ? "#5d6b8a" : x === 820 ? "#7a4a3c" : x === 856 ? "#4f6b52" : "#8a7a5a", 2.2)).join("") + L("M888 72v14", S, 4)
    + pult(170, 226, 1, { bok: 1 }) + pult(390, 226, 1) + pult(830, 226, 1, { bok: 1 }) + `<ellipse cx="610" cy="318" rx="86" ry="12" fill="#00000022"/>` + pult(610, 226, 1).replace("M-34 -26H10L8 -14H-38Z", "M0 0"), { alt: "Et klasserom i 1942. På tre pulter ligger det bøker og papir. Én pult er tom, og én knagg er tom." }); };
const fredagskveld = () => F.bilde("sabbat", { navn: true, anim: false });

const kap5 = { navn: "Den som ikke spiller lørdag", f: tavle(["I", "M", "Z", "Y", "", "J", "A"], "stjerne", ["M508 142C560 190 600 200 624 200", "M870 118L790 70"], { i: 4 }), inn: [
  `Når serien er satt opp, tar **Rakel** en rød blyant og ringer rundt alle lørdagskampene. Så leverer hun lista til Arvid. «Sånn», sier hun. «Da slipper du å spørre.»

«Er det mamma og pappa som bestemmer det?» spurte Lukas en gang.

Rakel tenkte lenge på det spørsmålet. «Før var det det», sa hun. «Nå er det litt meg også. Hele uka er det noe jeg *må*. Lekser, trening, tannlege. Så kommer fredag kveld, og da må jeg ingenting. Mamma legger telefonen i en skuff.»

«Hele natta?»

«Til det er mørkt på lørdag.»

Det ble stille i garderoben. Ni barn prøvde å se for seg det.`,
  { f: protokoll("Hov IL, våren", ["Dato", "Mot", "Mangler", "Grunn"], [140, 100, 120, 260], [["lør. 24. april", "Vik", "Rakel", "Sabbat, og pesach"], ["ons. 28. april", "Lo", "–", ""], ["lør. 8. mai", "Nes", "Rakel", "Sabbat"]], { maks: 560, alt: "Protokollen i april og mai. Rakel mangler på to lørdager." }), t: "Fra protokollen i april og mai." }
], laer: ["hva pakten, Toraen og synagogen betyr for jøder", "hvorfor det er lov å være uenig i jødedommen", "hva som skjer på sabbaten og i de store høytidene", "litt av jødenes historie i Norge, og hva antisemittisme er"], del: [
  { navn: "En avtale og en rull", ferd: ["kr5-jodedom"], km: "KM14609 KM14603", antall: [2, 1, 2, 2, 2], inn: [
    `Jødedommen er den eldste av de tre religionene som tror på én Gud og regner Abraham som stamfar. Kristendommen og islam er yngre. Likevel er det ikke mange jøder i verden, omtrent 16 millioner. Det er tre ganger så mange som alle i Norge.

Det begynner med en **pakt**, en avtale. Tanakh, den jødiske bibelen, forteller at Gud lovte **Abraham** at han skulle bli til et stort folk. Lenge etterpå var folket slaver i Egypt. **Moses** førte dem ut, og ved fjellet Sinai fikk de budene. Avtalen gikk begge veier: Gud skulle være med folket, og folket skulle følge budene og være gode mot andre.

Den viktigste bønnen er kort nok til å kunnes av små barn: «Hør, Israel! Herren er vår Gud, Herren er én.» Den heter **Sjema**, som betyr «hør».`,
    { tab: [["Del av Tanakh", "Hva du finner der"], ["**T**oraen", "De fem Mosebøkene: skapelsen, Abraham, Moses og budene"], ["**N**evi'im, Profetene", "Fortellinger om konger og profeter som sa fra"], ["**K**etuvim, Skriftene", "Salmer, ordspråk og fortellinger, blant annet om Ester og Rut"]], t: "De tre første bokstavene, **T**, **N** og **K**, ble til navnet Tanakh." },
    `### I synagogen
**Synagogen** er huset der jøder samles for å be, lære og være sammen. Lederen kalles ofte **rabbiner** og er først og fremst en lærer.`,
    { f: F.bilde("synagoge", { navn: true, anim: false }), t: "Toraskapet står i den retningen Jerusalem ligger. **Hva tror du er i skapet?**" },
    `Toraen i skapet er en rull, skrevet for hånd med fjærpenn. Det tar omtrent et år. Skriveren kan ikke gjette på én eneste bokstav: Han eller hun må se på en annen rull hele tiden. Når den leses, følger leseren med en liten peker av sølv. Fingre skal ikke røre ved teksten. Mange dekker hodet med en liten lue, en **kippa**, for å vise respekt.

**Menoraen**, lysestaken med sju armer, sto i tempelet i Jerusalem i gamle dager. Tempelet ble ødelagt to ganger. Etter den siste gangen, i år 70, ble jødene spredt over store deler av verden. Da ble synagogene og bøkene stedet de møttes.`,
    { regel: `For å holde hele gudstjenesten trengs det ti voksne. Det heter **minjan**. Ni er ikke nok, uansett hvor flinke de ni er. I ortodokse menigheter må de ti være menn. I andre menigheter teller kvinner også.

I små menigheter hender det at ni står og venter på den tiende. Når døra går opp, blir alle glade for å se akkurat *deg*.`, navn: "Den tiende" },
    `### Er det lov å være uenig?
Moren til Rakel sier at en jødisk middag trenger tre ting: brød, suppe og en diskusjon. Lærde har skrevet ned diskusjonene sine i mer enn to tusen år. Den største samlingen heter **Talmud**. Der står ikke bare svaret. Der står også meningen til dem som *tapte* diskusjonen.`,
    { les: "Treet som flyttet seg", av: "Fra Talmud. Gjenfortalt.", tekst: `Noen rabbinere var uenige om en ovn. Var den ren eller uren etter reglene? Rabbi Eliezer sa ren. Alle de andre sa uren.

Eliezer ga dem alle grunnene han hadde. De tok ikke imot dem.

«Hvis jeg har rett», sa han, «skal johannesbrødtreet der ute vise det.» Treet rykket seg løs og flyttet seg hundre alen.

«Et tre er ikke noe bevis», sa de andre.

«Hvis jeg har rett, skal bekken vise det.» Vannet begynte å renne bakover.

«En bekk er ikke noe bevis.»

Veggene i huset begynte å helle. Da ble rabbi Josjua sint på *veggene*. «Hva har dere med dette å gjøre?» sa han. Så de falt ikke, av respekt for Josjua. Men de rettet seg ikke opp heller, av respekt for Eliezer.

Til slutt kom det en stemme fra himmelen: «Hvorfor krangler dere med Eliezer? Han har rett.»

Rabbi Josjua reiste seg. «Den er ikke i himmelen», sa han, og det var et sitat fra Toraen selv. Vi har fått den her nede. Nå er det vi som må tenke.

Lenge etterpå spurte noen hva Gud gjorde da. Han lo, var svaret. «Barna mine har vunnet over meg», sa han.` },
    { f: treTegn(), t: "**Hvilket av de tre tegnene ville du blitt mest imponert av? Er det et argument?**" },
    `Her slutter historien når folk forteller den for moro skyld. Men i Talmud fortsetter den. De andre stemte, og så stengte de Eliezer ute fra fellesskapet fordi han ikke ville gi seg. Han gråt da han fikk vite det. Den som fortalte det videre, syntes tydelig at de hadde gått for langt. De hadde flertallet. Hadde de rett til å være harde?`,
    `### Hele Toraen på én fot
En utålmodig mann kom en dag til lærerne i Jerusalem. «Lær meg hele Toraen mens jeg står på én fot!» sa han. Den første læreren jaget ham. Den andre het **Hillel**. Han svarte: «Det som er vondt for deg, skal du ikke gjøre mot andre. Det er hele Toraen. Resten er forklaring. Gå og lær.»

Hillel levde litt før Jesus. Du kjenner igjen tanken: Den kalles **den gylne regel**, og den finnes i mange religioner og livssyn.`,
    { eks: "Jesus sa: «Alt dere vil at andre skal gjøre mot dere, skal dere gjøre mot dem.» Hillel sa: «Det som er vondt for deg, skal du ikke gjøre mot andre.» Er det samme regel?", los: ["**Finn det som er likt.** Begge ber deg bruke deg selv som mål.", "**Finn det som er ulikt.** Jesus sier hva du skal *gjøre*. Hillel sier hva du skal *la være*.", "**Prøv regelen på noe.** Minh sitter alene på bussen. Etter Hillel må du ikke plage ham. Etter Jesus bør du kanskje sette deg der.", "**Prøv omvendt.** Yusuf elsker å bli overrasket. Sindre hater det. Skal Yusuf overraske Sindre? Etter Hillel kan han stoppe og spørre: Hva er vondt for *ham*?", "**Konklusjon:** De ligner mye, men de kan gi litt ulike råd."], navn: "Å sammenligne to regler" }
  ], oppg: [
    { grad: 1, sp: `Skriv ordet.\na) avtalen mellom Gud og folket\nb) bønnen som begynner med «Hør, Israel!»\nc) den lille lua\nd) de ti som trengs`, svar: `a) pakten b) Sjema c) kippa d) minjan` },
    { grad: 2, sp: `Hvorfor er alle Tora-rullene i verden så like, selv om de er skrevet for hånd?`, svar: `Fordi skriveren alltid må skrive av en annen rull, bokstav for bokstav, og ikke kan skrive etter hukommelsen. Feil må rettes før rullen kan brukes.`, linjer: 3 },
    { grad: 3, sp: `I Talmud står også meningene til dem som tapte diskusjonen. Hvorfor kan det være lurt å ta vare på dem? Finn to grunner.`, svar: `For eksempel: Noen kan få bruk for tanken senere, når situasjonen er en annen. Det viser også respekt for den som var uenig. Og leseren kan se hvordan de tenkte, og ikke bare hva de kom fram til.`, linjer: 4 },
    { grad: 4, sp: `Et tre som flytter seg, er ganske imponerende. Hvorfor godtok ikke de andre det som bevis? Bruk ordet *argument*.`, svar: `Treet viser at noe merkelig skjer, men det sier ingenting om *ovnen*. Et argument må handle om saken og gi en grunn. Det samme gjelder for folk som roper høyt eller er berømte: Det gjør dem ikke til noe argument.`, linjer: 4 },
    { grad: 5, sp: `Laget til Rabbi Josjua hadde flertallet og stengte den ene ute. Når kan et flertall bestemme, og når bør det la være? Lag en regel, og prøv den på noe fra skolegården.`, svar: `Et flertall kan bestemme hva laget skal gjøre sammen: hvilken lek, hvilken farge på draktene. Mange vil si at det ikke kan bestemme hvem som er verdt noe, eller tvinge noen til å mene det samme. En mulig regel: «Vi kan stemme over hva vi gjør, men ikke over hvem som får være med.»`, linjer: 6 }
  ] },
  { navn: "Fra fredag til lørdag", km: "KM14609 KM14599 KM14610", inn: [
    `Hos Rakel lukter det nybakt brød fra klokka tre på fredag. Broren hennes støvsuger, for etterpå er det ikke lov. Så blir to lys tent, og moren trekker hendene inn mot ansiktet og leser en velsignelse. **Sabbaten** har begynt.`,
    { f: fredagskveld(), t: "Fredag kveld. Brødet heter **challa** og er flettet." },
    `I Toraen står det at Gud skapte verden på seks dager og hvilte på den sjuende. Derfor hviler jøder fra solnedgang fredag til det er mørkt lørdag. Når du kan se tre stjerner, er det over.

Hva er det å hvile? Det er jøder ikke enige om. **Ortodokse** jøder følger reglene nøye: De kjører ikke bil, skrur ikke på lys og bruker ikke telefon. **Reformjøder** tilpasser reglene til vår tid, og **konservative** jøder er et sted imellom. Mange jøder er ikke religiøse i det hele tatt, men tenner kanskje lys likevel. Rakels familie går en tur, besøker folk, leser og spiller brettspill. De teller ikke poengene på papir, for å skrive er arbeid.

I Norge kan det være vanskelig å finne ut når sola går ned. I juni er det nesten ikke mørkt, og i desember er det mørkt klokka tre. I synagogen i **Trondheim** fant de en løsning for over hundre år siden: Sabbaten begynner halv seks på fredag og slutter halv sju på lørdag, hele året.`,
    { tenk: `Muslimene i Tromsø og jødene i Trondheim hadde det samme problemet. Hva var likt med problemet? Hva var likt med løsningene?`, svar: `Begge har en religion fra et sted der sola står opp og går ned omtrent likt hele året. Så langt nord passer det dårlig. Begge brukte klokka i stedet for sola: fra en annen by i Tromsø, og et fast klokkeslett i Trondheim. Begge ville følge regelen så godt det gikk.` },
    `### Et år med Rakel
De jødiske høytidene følger månen *og* sola. Derfor flytter de seg litt, men de blir i samme årstid.`,
    { tab: [["Høytid", "Når", "Hva som skjer"], ["**Rosj hasjana**", "september", "Nyttår. Noen blåser i **sjofar**, et værhorn. Man spiser epler med honning for et søtt år."], ["**Jom kippur**", "ti dager etter", "Den mest alvorlige dagen. Voksne faster et helt døgn og ber om tilgivelse."], ["**Sukkot**", "september–oktober", "Løvhyttefesten. Folk bygger hytter med tak av greiner, til minne om ørkenen."], ["**Hanukka**", "desember", "Åtte dager med lys, til minne om at tempelet ble tatt tilbake. **Hanukkiaen** har ni armer."], ["**Purim**", "februar–mars", "Karneval til minne om dronning Ester. Når den onde Haman nevnes, lager alle bråk."], ["**Pesach**", "mars–april", "Åtte dager til minne om at folket ble fritt fra Egypt."]] },
    { f: F.bilde("pesach", { navn: true, anim: false }), t: "Bordet i pesach. Den yngste ved bordet spør: «Hvorfor er denne kvelden annerledes enn alle andre kvelder?»" },
    `På pesach spiser de **matse**, flatt brød uten gjær. Fortellingen sier at de måtte skynde seg ut av Egypt, så deigen rakk ikke å heve. De bitre urtene minner om slaveriet, og saltvannet om tårene. Det er vanlig å si at hver av dem ved bordet skal tenke at de selv gikk ut av Egypt.

Til sukkot lager man en bunt av fire planter. En gammel forklaring sier at de er fire slags mennesker: Smaken er det du har lært, og lukten er det gode du gjør.`,
    { f: planter(), t: "Alle fire må være med, ellers er bunten ikke gyldig. **Hvorfor tror du den som mangler både smak og lukt, også må være med?**" },
    { eks: "Laget skal bestille pizza. Yusuf spiser halal, og Rakels familie holder **kosher**. Anjali spiser ikke kjøtt. Hva kan alle spise?", los: ["**Halal:** ikke svin. Annet kjøtt må være slaktet på riktig måte. Skinkepizza er ute.", "**Kosher:** ikke svin eller skalldyr, og ikke kjøtt og melk i samme måltid. Da er *all* pizza med kjøtt og ost ute.", "**Vegetarisk:** ikke kjøtt eller fisk.", "**Finn det felles:** En pizza med ost og grønnsaker går for alle tre, men Rakel må sjekke kjøkkenet og osten, for noen er strengere enn andre.", "**Det viktigste steget:** Spør dem det gjelder. De vet det best."], navn: "Pizzaproblemet" },
    `### Jøder i Norge
Da Norge fikk **Grunnloven** i 1814, sto det i den at jøder ikke fikk komme inn i landet. Dikteren Henrik Wergeland kjempet i mange år mot den setningen. Først i 1851 ble den tatt bort, og da var han død. Noen familier kom, særlig fra Øst-Europa. De startet butikker, sang i kor og spilte fotball. Synagogen i Oslo åpnet i 1920, og den i Trondheim i 1925.`,
    { f: tid([["586 f.Kr.", ["Det første tempelet", "blir ødelagt"]], ["70", ["Det andre tempelet", "blir ødelagt"]], ["1814", ["Jøder nektes", "adgang til Norge"]], ["1851", ["Forbudet blir", "tatt bort"]], ["1942", ["Jøder i Norge", "blir arrestert"]], ["1948", ["Staten Israel", "blir opprettet"]]], { b: 1040 }), t: "Noen viktige år. Avstandene på linja er ikke like store som i virkeligheten." },
    `I 1940 ble Norge okkupert av Nazi-Tyskland. Nazistene hatet jøder og ville utrydde dem. Høsten 1942 ble de som var her, arrestert, og det var *norsk* politi som gjorde det meste av jobben. I Trondheim gikk **Cissi Klein** på Kalvskinnet skole. Hun var tretten år. Politiet hentet henne på skolen. Noen måneder etter ble hun drept i **Auschwitz**, sammen med faren og broren sin.`,
    { f: pulten(), t: "Et klasserom. **Hvor er det tomt? Finn to steder.**" },
    `Mer enn sju hundre jøder ble sendt fra Norge. Færre enn førti overlevde. Over tusen klarte å flykte til Sverige, og mange av dem fikk hjelp av naboer og fremmede. I 2012 ba statsministeren om unnskyldning på vegne av Norge.

Elevene på skolen til Cissi minnes henne hvert år i oktober. De leser navnet hennes høyt.

Slike tekster kan gjøre vondt å lese. Snakk gjerne med en voksen om det du tenker på.`,
    `### Aldri mer?
Hat mot jøder heter **antisemittisme**. Det finnes fortsatt. Noen har det på nettet, noen roper det i skolegården, og noen skylder på jøder for ting de ikke har noe med å gjøre. Mange jøder er glade i staten **Israel**, og noen har familie der. Men jøder i Norge bestemmer ikke hva Israel gjør, og de mener ulike ting om det. Rakel er elleve og spiller spiss i Hov.`,
    { feil: "Mange sier «jødene mener at …», som om alle jøder mente det samme.", rett: "Jøder er uenige om politikk, mat, bønn og fotball, som alle andre. Du har jo lest hvordan de diskuterer med trær. Si heller «noen jøder mener», eller spør den du snakker med." },
    `### Rød blyant
En onsdag i april kom Rakel løpende med bildet av den gamle protokollsiden. Hun hadde tatt fram den røde blyanten sin.

«Sju. Fjorten. Tjueen», sa hun til Arvid. «Se på dagene. Han manglet *bare* på lørdager! Reinert holdt sabbat. Han var jødisk, som meg!»

Arvid satte seg på benken. «Det var godt sett», sa han. «Seksti år har den siden ligget der, og ingen har sett det.» Så ristet han på hodet. «Men jødisk var han ikke.»`,
    { snakk: `Rakel oppdaget et mønster som stemte. Slutningen hennes var likevel feil. Hvordan kan det gå an? Finn andre grunner til at en gutt i 1966 kunne mangle bare på lørdager.`, navn: "Godt sett, men feil" }
  ], oppg: [
    { grad: 1, sp: `Hvilken høytid?\na) Man spiser epler med honning.\nb) Man bråker når Haman nevnes.\nc) Man bygger ei hytte med tak av greiner.\nd) Man spiser flatt brød.`, svar: `a) rosj hasjana b) purim c) sukkot d) pesach` },
    { grad: 2, sp: `En menora har sju armer, og en hanukkia har ni. Hvorfor trenger hanukkiaen ni når festen varer i åtte dager?`, svar: `Ett lys for hver av de åtte dagene, og ett hjelpelys som brukes til å tenne de andre.`, linjer: 2 },
    { grad: 3, sp: `Skriv ei liste over ti ting du gjør en vanlig lørdag. Hvilke måtte du latt være hvis du holdt sabbat som Rakel? Hva ville du gjort i stedet?`, svar: `Skjerm, bilkjøring, matlaging og butikk må du trolig stryke. Tur, besøk, lesing, brettspill og å spise mat som er laget på fredag, går fint. Det er ikke rart om lista di blir en annen enn den til sidemannen.`, linjer: 5 },
    { grad: 4, sp: `«De bare gjorde jobben sin», har noen sagt om politiet i 1942. Hva kunne en politimann ha gjort? Hva kunne det kostet ham? Skriv om hvorfor det var vanskelig, og hvorfor det likevel var et valg.`, svar: `Noen politifolk advarte familier så de rakk å flykte. Andre kunne vært sene, eller nektet. Det kunne koste jobben eller friheten. At noe er vanskelig, forklarer hvorfor mange lot være. Mange vil si at det ikke gjør det riktig.`, linjer: 6 },
    { grad: 5, sp: `Du hører noen fortelle en «morsom» vits om jøder i garderoben. Rakel er ikke der. Hva kan du gjøre? Lag tre ulike svar: ett stille, ett modig og ett smart. Hvilket passer best, og hva ville det kostet deg?`, svar: `Stille: å ikke le, og gå. Modig: «Den var ikke grei.» Smart: «Den skjønte jeg ikke. Kan du forklare hva som er morsomt?» Alle tre er bedre enn å le med. Er det noe som skjer flere ganger, bør en voksen få vite det.`, linjer: 6 }
  ] }
], sam: ["Jødedommen bygger på **pakten** mellom Gud og folket. Den jødiske bibelen heter **Tanakh**, og **Toraen** er den viktigste delen.", "Jøder samles i **synagogen**. Det trengs ti, en **minjan**, for å holde hele gudstjenesten.", "I **Talmud** er diskusjoner skrevet ned, også det mindretallet mente.", "**Sabbaten** varer fra fredag kveld til lørdag kveld. **Pesach** minner om friheten fra Egypt.", "Jøder fikk ikke komme til Norge før i 1851. Under krigen ble mer enn sju hundre sendt til dødsleirene.", "Hat mot jøder heter **antisemittisme**.", "Spor om Reinert: Han manglet bare på lørdager. Han var ikke jødisk."] };
return [kap5];
}];
}
