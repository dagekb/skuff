/* Norsk VG1, kapittel 9: Fortellinger (l11-fortellerteknikk, l11-novelle, l11-dikt, s11-tolkning, s11-kreativ, l11-kulturmoter). April.
   Alle de skjønnlitterære tekstene er skrevet til boka: novellen «Stigen», diktene «Talemelding» (nynorsk) og «Morsmål», lista «Hittegods», sceneteksten «Hekken» (nynorsk) og «Utviklingssamtale».
   Opplysningene om Askildsen, Grytten, Fosse, Tjønn, Lillegraven, Shakar, Arvola, Lovrenski og Tiller er slått opp i Store norske leksikon.
   Spor: Mannen i novellen har en skrutrekker og pakker noe ut av et håndkle. Ingen sier hvem det er, og boka svarer ikke før i kapittel 11. */
{
const { under11, kjede11, nn, BLA11, OKER11, ROD11, GRO11, LIL11, GRA11, KANT11, r11, c11, p11, t11, ark11, boks11, avsn11, brev11, merk11, skilt11, logg11 } = BOKER["norsk-11"].v;

const STIGEN = [`Stigen hadde begynt å gli, og mannen på den hadde ikke merket det.

Hun så det fra bussen. Det var den siste, den som går fra Coop klokka 21.40, og hun var alene igjen. Sjåføren hadde stanset for en rein. Lyktene sto rett på skiltet ved avkjøringen, og der hang mannen, med én fot på stigen og én i lufta.

Så fant foten trinnet.

«Er ikke det …», sa sjåføren.

«Nei», sa hun.

Reinen ble stående. Den hadde all verdens tid.

Mannen snudde seg mot lyset og skygget for øynene. Han kunne ikke se hvem de var. Den som står i lyset, ser bare lyset. Likevel rettet han på lua, slik man gjør når det kommer noen man kjenner. Under armen hadde han noe flatt, pakket inn i et håndkle. Det var blått med hvite striper.

Et sånt håndkle hadde de hjemme også. Alle hadde det. De hadde fått det på Coop en høst, for tjue merker.

Hun visste hva han pleide å si om det skiltet. Han hadde sagt det i butikken og på fotballbanen og en gang ved kjøkkenbordet deres, med koppen i begge hendene, og faren hennes hadde nikket. Selv hadde hun sittet over leksene og tenkt at hun burde si noe. Hun hadde tenkt på det så lenge at han rakk å gå.`,
`«Skal jeg tute?» sa sjåføren.

«På reinen?»

«På reinen.»

«Den går når den vil», sa hun.

Ute hadde mannen begynt å pakke opp. Han gjorde det langsomt. Han brettet håndkleet i fire, så seg om etter et sted å legge det og stakk det inn i jakka. Så holdt han en plate opp mellom stolpene, litt skjevt, og lente seg bakover og så på den. Hun kunne ikke lese hva det sto. Han var i veien.

Han tok fram en skrutrekker. Hun så at han skalv på hendene. Det var elleve kuldegrader.

Bak dem kom det en bil. Den blinket med fjernlyset to ganger.

«Nå må jeg», sa sjåføren.

«Vent litt», sa hun.

«På hva da?»

Hun kunne si at det sto et menneske på en stige. Hun kunne si navnet hans. Da var det sagt, og i morgen ville det være på butikken før henne.

«Jeg har mistet votten min», sa hun og bøyde seg ned mellom setene.

Der ble hun en god stund. Det luktet gummi og våt ull. Hun hadde begge vottene på.`,
`Da hun satte seg opp, var reinen borte, og sjåføren så på henne i speilet. Stigen lå i snøen. Mannen sto ved siden av den med hendene i lomma, som om han ventet på bussen.

De kjørte forbi. Hun løftet hånda. Etter litt løftet han også sin.

«Så det var ikke ham», sa sjåføren.

«Nei», sa hun. «Det var en annen.»`];
const TALE = nn(`Du har éi ny melding,
seier ei som ikkje kjenner oss.

Motteken tysdag
klokka sytten null fire.

Hei, det er berre meg,
seier du,
det var ikkje noko særleg,
eg skulle berre høyre

og så høyrer eg
kjøleskapet ditt
og ein stol

For å slette, vel tre.

Eg har valt to
i fire år`);
const HEKK = nn(`(Ein hage. Ein hekk. SOLVEIG klipper. På andre sida står HASSAN med ein kopp i kvar hand.)

HASSAN: Du har klipt lenge.

SOLVEIG: Han veks.

HASSAN: Eg laga for mykje kaffi.

(Stille.)

SOLVEIG: Det gjer du kvar dag.

HASSAN: Ja. Eg lærer det ikkje.

(Ho klipper eit hol i hekken. Det er akkurat stort nok til ein kopp.)

SOLVEIG: Han var visst tynn akkurat der.

HASSAN: Ja. Eg såg det.`);

/* ---------- Tegninger ---------- */
// Hvem sine tanker får vi høre? Fire fortellere, tre personer
const syn9 = () => { const N = [["førsteperson", [1, 0, 0], "«Jeg»|forteller selv"], ["personal", [1, 0, 0], "følger én,|med «hun»"], ["allvitende", [1, 1, 1], "kjenner tankene|til alle"], ["observerende", [0, 0, 0], "ser og hører,|men gjetter ikke"]], P = ["jenta", "sjåføren", "mannen"];
  return ark11(640, 366, P.map((n, i) => t11(202 + i * 100, 24, n, { s: 18, v: 700 })).join("") + N.map(([n, v, t], r) => { const y = 72 + r * 82; return r11(0, y - 36, 640, 74, r % 2 ? "transparent" : `color-mix(in srgb,${BLA11} 7%,transparent)`, 6) + t11(8, y + 7, n, { s: 19, a: "start", v: 700, f: BLA11 }) + v.map((a, i) => { const x = 202 + i * 100; return `<circle cx="${x}" cy="${y - 8}" r="16" fill="${a ? OKER11 : "none"}" stroke="${a ? OKER11 : GRA11}" stroke-width="2.5"/>` + p11(`M${x - 25} ${y + 32}c2 -22 48 -22 50 0`, a ? OKER11 : "none", a ? OKER11 : GRA11, 2.5) + (r === 0 && i === 0 ? t11(x, y - 2, "jeg", { s: 18, f: "#fff", v: 700 }) : ""); }).join("") + t.split("|").map((l, j) => t11(478, y - 5 + j * 23, l, { s: 18, a: "start" })).join(""); }).join(""), "Fire fortellere og tre personer. Farget hode betyr at vi får vite hva personen tenker. Førstepersonsfortelleren og den personale fortelleren gir oss tankene til én, den allvitende til alle tre og den observerende til ingen.", 620); };
// Isfjellet: lite over vann, mye under
const isfjell9 = () => ark11(640, 330, r11(0, 112, 640, 218, "#c9dde8") + p11("M0 112H640", "none", BLA11, 3) + p11("M318 14L396 66L448 112H196L246 60Z", "#fff", BLA11, 2.5) + p11("M196 112H448L524 190L470 286L330 318L186 290L140 206Z", "#eef6fa", BLA11, 2.5) + t11(20, 60, "Det står", { s: 20, a: "start", v: 700, f: "var(--ink)" }) + t11(20, 86, "i teksten", { s: 20, a: "start", v: 700 }) + t11(322, 96, "en løgn om en vott", { s: 18, v: 600, f: "#26323c" }) + [["Hva pleide mannen å si?", 162], ["Hvorfor tier hun?", 194], ["Hva sto det på plata?", 226], ["Hva vet sjåføren?", 258]].map(([t, y]) => t11(318, y, t, { s: 20, v: 600, f: "#26323c" })).join("") + t11(16, 150, "Du må", { s: 20, a: "start", v: 700, f: "#26323c" }) + t11(16, 176, "tenke selv", { s: 20, a: "start", v: 700, f: "#26323c" }), "Et isfjell. Over vannet: en løgn om en vott. Under vannet: Hva pleide mannen å si, hvorfor tier hun, hva sto det på plata, og hva vet sjåføren?", 600);
const linje9 = (t, navn, farge) => ({ f: boks11(`<b style="display:block;color:${farge};margin-bottom:.4em">${navn}</b>` + t.split("|").map(l => `<div>${l || "&nbsp;"}</div>`).join(""), { b: 200, kant: farge }) });

// To avtaler med leseren
const avtale9 = () => ark11(640, 214, [["Leserbrev", "Dette mener jeg.", "Navnet mitt står under.", "Du kan svare meg.", BLA11], ["Novelle", "Dette har jeg diktet opp.", "Fortelleren er ikke meg.", "Du kan tolke det.", LIL11]].map(([n, a, b, c, f], i) => { const x = 8 + i * 320; return r11(x, 8, 304, 198, "none", 8, `stroke="${f}" stroke-width="3"`) + r11(x, 8, 304, 46, f, 8) + t11(x + 152, 39, n, { s: 23, f: "#fff", v: 700 }) + [a, b, c].map((l, j) => t11(x + 152, 92 + j * 40, l, { s: 20 })).join(""); }).join(""), "To merkelapper. Leserbrev: Dette mener jeg, navnet mitt står under, du kan svare meg. Novelle: Dette har jeg diktet opp, fortelleren er ikke meg, du kan tolke det.", 600);

BOKER["norsk-11"].mer = [...(BOKER["norsk-11"].mer || []), () => [{ navn: "Fortellinger", f: skilt11(9), laer: ["hvordan synsvinkel, tid og stillhet styrer hva leseren får vite", "å lese en novelle og et dikt, og å skrive hva de kan bety", "å bruke virkemidler og blande sjangre i egne tekster", "å lese om møter mellom mennesker med ulik bakgrunn"],
  inn: [`Snøen gikk i påska. Skiltet i Brødvika hadde seget litt i telen, og kommunen hadde vasket de to grå linjene hvite igjen. De to treplatene hang der fortsatt.

Tirsdag 7. april lå det en konvolutt uten frimerke på matta utenfor redaksjonen. Den inneholdt to ark. Øverst sto det *Stigen*. Nederst sto det *Vilja, 17*, og et telefonnummer. Det sto ikke noe etternavn, og det sto ikke noe om hva hun mente.

«Dette er en novelle», sa Selam.

«Vi er en debattside», sa Nymo. «Vi trykker meninger. Hva er det hun mener?»

Magnhild leste den én gang. Så leste hun den en gang til, langsommere. «Det må du spørje teksten om», sa hun.`],
  del: [
    { navn: "«Stigen»", ferd: ["l11-fortellerteknikk", "l11-novelle"], km: "KM14229", inn: [
      `Les novellen i ett strekk før du leser det som står etterpå. Det tar omkring tre minutter.`,
      { les: "Stigen", av: "Vilja, 17", tekst: STIGEN[0] },
      { les: "Fortsettelsen", tekst: STIGEN[1] },
      { les: "Slutten", tekst: STIGEN[2] },
      `Hva skjedde? En jente på en buss ser en mann henge opp noe på et skilt. Hun later som om hun har mistet en vott, slik at han får tid. Det er hele handlingen, og den varer i kanskje fem minutter. Likevel sitter du igjen med noe. Resten av dette delkapitlet handler om hvordan teksten får det til.

### Hvem forteller, og hvem vet?

En **forteller** er ikke det samme som en forfatter. Vilja på 17 har skrevet novellen. Fortelleren er stemmen hun har valgt å bruke, og hun kunne ha valgt en annen. Det finnes fire vanlige valg:`,
      { f: syn9(), t: "Farget hode betyr at vi får vite hva personen tenker." },
      `**Førstepersonsfortelleren** er selv med og sier *jeg*. **Den personale fortelleren** sier *hun* eller *han*, men holder seg tett på én person og vet bare det hun vet. **Den allvitende fortelleren** kan gå inn og ut av alle, og vet gjerne hva som skal skje i morgen. **Den observerende fortelleren** gjengir bare det som kan ses og høres, omtrent som et kamera.

«Stigen» har en personal forteller. Vi er inne i hodet på jenta: *Hun kunne si navnet hans.* Men vi vet ikke mer enn henne. Vi får ikke vite hva det sto på plata, for *han var i veien*.

Se hva som skjer med samme øyeblikk når fortelleren blir byttet ut:`,
      { tab: [["Forteller", "Slik blir det", "Det forandrer seg"], ["første\u00adperson", "Jeg har mistet votten min, sa jeg. Jeg vet ikke hvorfor jeg sa akkurat det.", "Hun må forklare seg. Vi kommer nærmere, men hun kan lyve for oss også."], ["alt\u00advitende", "Hun hadde ikke mistet noen vott. Sjåføren visste det. Han hadde selv en gang stått på en stige.", "Vi får vite alt. Spenningen blir mindre, men kanskje blir bildet større."], ["obser\u00adverende", "Jenta bøyer seg ned mellom setene. Hun har votter på begge hendene.", "Ingen tanker. Leseren må gjøre hele jobben."]], t: "Samme løgn, tre andre fortellere. Ingen av dem er riktigere enn de andre. De lager tre ulike noveller." },
      `Legg merke til en setning helt på slutten av andre del: «Hun hadde begge vottene på.» Det vet du nå. Sjåføren vet det ikke, eller han later som om han ikke vet det. Når leseren vet mer enn en av personene, heter det **dramatisk ironi**. Du kjenner det fra film: Vi ser at noen står bak døra, og hun som skal åpne den, gjør det ikke.

### Klokka i teksten

Novellen åpner slik: «Stigen hadde begynt å gli, og mannen på den hadde ikke merket det.» Vi får ikke vite hvem mannen er, hvor vi er, eller hvilken dag det er. Vi blir satt rett inn i noe som alt er i gang. Det heter **in medias res**, som er latin for «midt i tingene».

Så stanser handlingen, og vi får et **tilbakeblikk**: mannen ved kjøkkenbordet, faren som nikket, jenta som *burde si noe*. Det er bare noen få linjer, men uten dem ville votten vært et rart innfall. Med dem blir den et svar. Den gangen tidde hun fordi hun ikke torde snakke. Nå tier hun igjen, og da er det noe annet.

Et **frempek** er det motsatte: et hint om noe som kommer. Den første setningen er et lite frempek. Når en stige begynner å gli i første linje, venter vi på et fall. Det kommer ikke, i hvert fall ikke det vi trodde.

### Å vise et menneske

Vi får aldri vite at mannen er nervøs, ordentlig eller stolt. Vi får se at han *brettet håndkleet i fire*, at han *skalv på hendene*, og at han *rettet på lua* for noen han ikke kunne se. Det er **indirekte personskildring**. Hadde det stått «Han var en ordentlig mann», ville det vært **direkte**. Den direkte måten er rask, og noen ganger er det det man trenger. Den indirekte lar leseren oppdage det selv, og det man oppdager selv, tror man på.

### Det som mangler

En **novelle** er en kort fortelling med få personer, som regel om ett avgjørende øyeblikk. Det er ikke plass til alt. Derfor er det som mangler, like viktig som det som står der. Forfatteren Kjell Askildsen, som skrev noen av de mest kjente norske novellene i siste halvdel av 1900-tallet, blant annet i samlingen *Hundene i Tessaloniki* (1996), er kjent for å holde tilbake. Folk sier lite hos ham, og det de ikke sier, fyller rommet.

Vi kaller det gjerne isfjellteknikk:`,
      { f: isfjell9(), t: "Under vannlinjen ligger **underteksten**. Den er ikke gjemt for å plage deg. Den er der fordi noen ting blir mindre når de blir sagt." },
      `### Motiv og tema

**Motivet** er det konkrete: det du kunne tatt bilde av. I «Stigen» er det en jente på en buss, en mann på en stige, et skilt og en løgn om en vott. **Temaet** er det teksten handler om under dette. Det sier du best med en hel setning og ikke bare ett ord. «Mot» er et stikkord. «Det kan være like modig å tie som å snakke, når man tier for en annens skyld» er et tema. Du kan være uenig i at det er dette teksten handler om, og det er nettopp poenget: Et tema er en påstand, og den må ha belegg.

Når du skal finne temaet, så se etter **vendepunktet**, stedet der noe forandrer seg. Hos Vilja er det votten. Før den er jenta en som ser på. Etter den er hun en som er med på noe.

Se også etter det som går igjen. Lys og blikk kommer tilbake mange ganger: lyktene på bussen, mannen som blir blendet, fjernlyset fra bilen, øynene i speilet. Alle *ser*, og alle velger hva de skal ha sett.`,
      { eks: "Hva betyr den siste replikken, «Det var en annen»?", los: ["På overflaten er det en løgn. Hun svarer sjåføren at mannen på stigen ikke var den han trodde.", "Men teksten har vist oss at mannen har sagt én ting om skiltet i lang tid, og nå gjør han noe annet. «En annen» kan derfor også bety at han har forandret seg.", "Det passer med håndhilsenen like før. Hun hilser ikke på en fremmed.", "**Tolkning:** Replikken skjuler hvem han er, og sier samtidig noe sant om ham. Den kan leses som en måte å gi ham lov til å være en annen enn han har sagt han er."] },
      `### Romaner som prøver seg fram

Romaner har bedre plass og kan flytte synsvinkelen mens vi leser. *Bikubesong* (1999) av Frode Grytten består av 24 tekster som alle er knyttet til én boligblokk i Odda. Hver tekst får sin person, og blokka blir hovedpersonen. I *Tante Ulrikkes vei* (2017) av Zeshan Shakar veksler kapitlene mellom to unge menn, Mo og Jamal, og de skriver ulikt fordi de lever ulikt. *Innsirkling* (2007) av Carl Frode Tiller er bygd rundt en annonse: En mann har mistet hukommelsen, og folk som har kjent ham, blir bedt om å skrive til ham. Vi møter ham gjennom det de andre skriver.

I alle tre er spørsmålet *hvem forteller?* selve poenget. Finner du en av dem på biblioteket, så les de ti første sidene og legg merke til når du begynner å tvile på den som snakker.`,
      { regel: "**Hvem ser?** Og hvem får vi *ikke* høre?\n\n**Når?** Hvor begynner det, og hvor hopper det?\n\n**Hva mangler?** Hva lar personene være å si?\n\n**Hvor snur det?** Hva er annerledes etterpå?\n\n**Hva går igjen?** Ting, ord, farger, bevegelser.", navn: "Fem spørsmål til en fortelling" },
      { gjor: "Velg et øyeblikk i «Stigen» på fem–seks linjer og skriv det om med sjåføren som førstepersonsforteller. Han må ikke røpe hva han vet. Han må bare la det merkes. Les det høyt for noen, og spør hva de tror han vet.", navn: "Til mappa" }
    ], oppg: [
      { grad: 1, sp: "Finn ett sted i «Stigen» der vi får vite hva jenta tenker, og ett sted der vi bare får vite hva hun gjør.", svar: "Tanke: for eksempel «Hun kunne si navnet hans. Da var det sagt …» eller «tenkt at hun burde si noe». Handling: for eksempel «Hun løftet hånda» eller «bøyde seg ned mellom setene»." },
      { grad: 2, sp: "Hva er forskjellen på motivet og temaet i en tekst? Bruk en film eller en bok du kjenner som eksempel.", svar: "Motivet er det konkrete vi ser: personer, steder, ting, handlinger. Temaet er det teksten sier noe om på et allment plan. For eksempel kan en film om et fotballag i en liten by (motiv) handle om hva det koster å høre til (tema)." },
      { grad: 3, sp: "Reinen står i veien i begynnelsen av novellen. Hvilken oppgave har den i fortellingen? Nevn to ting.", svar: "Den gjør at bussen stanser, og uten den hadde ingenting skjedd. I tillegg sier den noe om å ha tid: «Den hadde all verdens tid», og «Den går når den vil». Jenta låner dette av reinen når hun etterpå lager tid for mannen. Replikken om å tute er også litt morsom, og gjør at vi kjenner sjåføren bedre." },
      { grad: 4, sp: "Skriv åpningen av «Stigen» på nytt med en allvitende forteller (fem–sju setninger). Skriv etterpå to setninger om hva teksten vant, og hva den tapte.", svar: "For eksempel: «Den kvelden var det tre mennesker i Brødvika som gjorde noe de ikke kom til å fortelle om. Den ene satt på bussen. Den andre kjørte den. Den tredje sto på en stige som var kjøpt på salg, og som aldri hadde vært helt god.» *Vunnet:* oversikt, en egen tone, mulighet for humor. *Tapt:* Vi sitter ikke lenger sammen med jenta og må gjette, og da blir løgnen om votten mindre spennende." },
      { grad: 5, sp: "En leser mener at jenta i «Stigen» er feig: Hun lyver, og hun sier ikke fra. En annen mener at hun er modig. Hvem har best belegg i teksten? Skriv 120–180 ord og bruk minst to sitater.", svar: "Et godt svar viser at begge har noe å bygge på. For *feig*: Hun «hadde tenkt på det så lenge at han rakk å gå», og hun er redd for at det skal «være på butikken før henne». For *modig*: Hun tar en risiko når hun sier «Vent litt», og hun gjør seg litt dum med votten for at mannen skal få tid. Det sterkeste er å se på *forandringen*: Ved kjøkkenbordet tidde hun for sin egen skyld, på bussen tier hun for hans. Siterer du «Hun hadde begge vottene på», kan du vise at løgnen er et valg og ikke en unnskyldning. Du kan konkludere begge veier, men konklusjonen må følge av sitatene." }
    ], antall: [1, 1, 0, 1, 0] },
    { navn: "Linja som brytes", ferd: ["l11-dikt"], km: "KM14229", inn: [
      `I *Mer-mappa* til Magnhild lå det dikt. Folk har sendt dikt til Oterstraum Avis så lenge hun har arbeidet der, som regel om våren. Hun hadde aldri trykt et eneste. Hun hadde heller aldri kastet et.

Et dikt er en tekst der *linjene* betyr noe. I en roman er det trykkeriet som bestemmer hvor linja slutter. I et dikt er det dikteren, og hun har en grunn.

Ta en helt vanlig setning, og bryt den på tre måter. Les dem høyt, med en liten pause etter hver linje:`,
      { rad: [linje9("Jeg har tenkt|å ringe deg|i morgen", "A", BLA11), linje9("Jeg har|tenkt å ringe deg|i morgen", "B", OKER11), linje9("Jeg har tenkt å ringe||deg|i morgen", "C", ROD11)], t: "De samme åtte ordene. A er en beskjed. B er en unnskyldning. Hva er C?" },
      `Når en setning fortsetter over linjeskiftet uten pause i meningen, heter det **enjambement**. I C får ordet *deg* en hel linje og et tomrom foran seg. Den som skriver slik, har kanskje tenkt på å ringe en annen også.

### Tre lesninger

Et dikt er kort nok til å leses tre ganger, og det bør det bli:

1. **Inntrykket.** Les det høyt. Hvilken stemning sitter du igjen med? Hvor stusset du?
2. **Formen.** Hvor brytes linjene? Er det rim, gjentakelser, mellomrom, manglende tegn? Hvem er det som snakker?
3. **Meningen.** Hva kan det bety at formen er akkurat slik?

Prøv det på dette, som er skrevet på nynorsk:`,
      { les: "Talemelding", av: "Skrevet til denne boka", tekst: TALE, dikt: true },
      `**Første lesning.** Det er stille her. Noen hører på en gammel beskjed. Du stusset kanskje ved de siste linjene: *i fire år*.

**Andre lesning.** Diktet rimer ikke, og linjene er ulikt lange. Slike dikt har **frie vers**, og det er den vanligste formen i nyere norsk lyrikk. Tre stemmer snakker: maskinen («Du har éi ny melding»), den som ringte («Hei, det er berre meg»), og et **lyrisk jeg** som hører på. Se på overgangen midt i diktet:

> eg skulle berre høyre  
>   
> og så høyrer eg

Den som ringte, rakk aldri å si hva hun skulle høre. Setningen blir brutt av et helt mellomrom, og den som tar over, er den som lytter. Ordet *høyre* går fra den ene til den andre, over tomrommet. Den siste strofen har heller ikke noe punktum.

**Tredje lesning.** Å velge to er å ta vare på meldingen. Den som gjør det i fire år, kan ikke lenger ringe tilbake. Ordet *død* står ikke noe sted. Diktet sier at det var «ikkje noko særleg», og det er det som er så særlig med det.`,
      { snakk: "Prøv en annen tredje lesning: Kan de to være kjærester som har gått fra hverandre? Kan det være en venn som har flyttet? Hvilke ord i teksten støtter det, og hvilke gjør det vanskeligere?" },
      `### Ord for det du ser

Du behøver ikke mange fagord, men noen få sparer mye plass:`,
      { tab: [["Ord", "Hva det er", "Eksempel"], ["**lyrisk jeg**", "stemmen i diktet, ikke forfatteren", "den som har valgt to i fire år"], ["**strofe**", "en gruppe linjer med mellomrom rundt", "«Motteken tysdag / klokka sytten null fire»"], ["**enjambement**", "setningen går over linjeskiftet", "«og så høyrer eg / kjøleskapet ditt»"], ["**konkret bilde**", "noe du kan sanse", "kjøleskapet og stolen"], ["**kontrast**", "to ting som skurrer mot hverandre", "maskinen og den kjente stemmen"]], t: "Skråstreken / viser linjeskift når du siterer et dikt inne i en setning." },
      `Pass på at fagordene ikke blir en liste. «Diktet har enjambement, kontrast og frie vers» er sant og sier ingenting. «Enjambementet gjør at vi må vente på *kjøleskapet ditt*, og så er det bare et kjøleskap» sier noe.

### Dikt som forteller

Dikt kan være på fire linjer, og de kan være på hundre sider. Ruth Lillegraven fikk Brageprisen for *Urd* (2013), en diktsamling på nynorsk som forteller om to kvinner i hver sin ende av 1900-tallet. Brynjulf Jung Tjønn fikk Kritikerprisen for *Kvit, norsk mann* (2022), dikt om rasisme og om å vokse opp som adoptert i Norge. Begge bruker enkle ord og korte linjer, og begge kan leses fra begynnelse til slutt som en fortelling. Det er en god vei inn hvis du mener at dikt ikke er noe for deg.`,
      { visste: "Ordet *vers* kommer av latin *versus*, som betyr vending. Egentlig er et vers én linje, for der snur den som skriver, og begynner på nytt, omtrent som når man pløyer. Det vi til daglig kaller et vers, heter *strofe* på fagspråket." }
    ], oppg: [
      { grad: 1, sp: "Hvilke tre stemmer hører vi i «Talemelding»? Skriv én linje som hører til hver.", svar: "Maskinen: for eksempel «Du har éi ny melding» eller «For å slette, vel tre». Den som ringte: «Hei, det er berre meg». Det lyriske jeget: «Eg har valt to / i fire år»." },
      { grad: 2, sp: "Bryt setningen «Alle sa at hun så ut som før» på to måter, slik at den får ulik virkning. Bruk to–fire linjer.", svar: "For eksempel «Alle sa / at hun så ut / som før» (rolig, kanskje trøstende) og «Alle sa at hun / så / ut som før» (tvilen kommer fram). Du kan bryte andre steder, så lenge du kan si hva bruddet gjør." },
      { grad: 3, sp: "Hvorfor står det nøyaktige klokkeslettet i «Talemelding»? Skriv to–tre setninger, og bruk ordet *kontrast*.", svar: "For eksempel: Maskinen vet nøyaktig når meldingen kom, men den vet ingenting om hva den betyr. Kontrasten mellom det presise klokkeslettet og det tilfeldige innholdet gjør at vi forstår at jeget kan tidspunktet utenat. Det var kanskje den siste gangen." },
      { grad: 4, sp: "En elev skriver: «Diktet er dårlig, for det rimer ikke og mangler tegnsetting.» Svar saklig på 60–100 ord.", svar: "For eksempel: «Rim og tegnsetting er valg og ikke krav. I frie vers er det linjene som styrer pausene. Når den siste strofen mangler punktum, passer det med innholdet, for den som lytter, er ikke ferdig. Hadde diktet rimt, ville det trolig ha virket for pent til å handle om et kjøleskap og en stol. Du kan godt mene at diktet er dårlig, men da må du vise at valgene ikke virker, og ikke bare at de er gjort.»" },
      { grad: 5, sp: "Skriv et dikt på åtte–femten linjer om en lyd du forbinder med et bestemt menneske. Personen skal ikke beskrives, og du skal ikke skrive hva du føler. Forklar etterpå to av linjeskiftene dine.", svar: "Vurder selv: Er lyden konkret nok til at en annen kan høre den? Finnes det et sted der leseren må vente? Kan du stryke den siste linja? (Den siste linja i et førsteutkast forklarer ofte det diktet alt har vist.) Forklaringen din kan for eksempel lyde: «Jeg brøt etter *hun*, fordi leseren da et øyeblikk tror at hun er i rommet.»" }
    ], antall: [1, 0, 1, 1, 0] },
    { navn: "Hva kan det bety?", ferd: ["s11-tolkning"], km: "KM14229 KM14230", inn: [
      `Selam skrev en lapp til Nymo om «Stigen», for han hadde bedt om ett avsnitt som forklarte hvorfor de skulle bruke spalteplass på den. Det første utkastet lød slik:

> *Novellen handler om en jente som tar bussen. Bussen stopper for en rein, og så ser hun en mann på en stige. Hun later som om hun har mistet en vott. Så kjører bussen videre.*

Alt er riktig, og Nymo kunne ha lest det selv. Dette er et **referat**. Det sier hva som skjer. En **tolkning** sier hva det *kan bety*. Det er tolkningen læreren ber om når oppgaven sier «tolk», «analyser» eller «hva handler teksten om», og det er referatet hun oftest får.

### Fire slags utsagn

Når du skriver om en tekst, gjør setningene dine ulike ting. Det hjelper å vite hvilken du holder på med:`,
      { tab: [["Slag", "Eksempel fra «Stigen»", "Test"], ["**Referat**", "Jenta bøyer seg ned mellom setene.", "Kan ingen være uenig? Da er det referat."], ["**Tolkning**", "Votten gir mannen tid, og jenta går fra å se på til å være med.", "Kan du peke på noe i teksten?"], ["**Over\u00adtolkning**", "Jenta er i hemmelighet datteren til mannen.", "Må du finne på noe for å få det til å stemme?"], ["**Vurdering**", "Slutten er god fordi den kan leses på to måter.", "Sier du hva du mener om kvaliteten?"]], t: "Du trenger litt referat, mest tolkning, gjerne en vurdering til slutt, og helst ingen overtolkning." },
      `Overtolkning er ikke det samme som en dristig tolkning. Du kan gjerne komme med noe ingen andre har sett, så lenge teksten bærer det. Spørsmålet er alltid det samme: *Hvor ser du det?*

### Avsnittet med fem ledd

Et godt tolkningsavsnitt er en slektning av avsnittet du lærte i kapittel 8. Det har fem ledd:

1. **Påstand** om hva teksten eller stedet kan bety, gjerne knyttet til temaet.
2. **Motivet**: Hvor i teksten er vi?
3. **Belegg**: et kort sitat eller en presis henvisning.
4. **Forklaring**: Hvorfor viser sitatet det du påstår?
5. **Videre**: Hva gjør dette med helheten?

Det fjerde leddet er det som mangler oftest. Mange setter inn et sitat og går videre, som om det snakket for seg selv. Det gjør det ikke. Hadde sitatet vært nok, kunne du ha levert novellen.`,
      { feil: "Novellen handler om å tie. Det ser vi i sitatet «Hun hadde begge vottene på». Novellen har også mange korte replikker.", rett: "Novellen handler om at det å tie kan være en handling. Når jenta leter etter votten, står det til slutt: «Hun hadde begge vottene på.» Setningen avslører at letingen er oppdiktet. Hun bruker altså taushet og en liten løgn til å gi mannen tid. Dermed får vi se den samme tausheten som ved kjøkkenbordet, men denne gangen velger hun den." },
      `### Forsiktige verb

Du vet ikke hva forfatteren mente, og det trenger du ikke vite. Du skriver om hva *teksten* gjør. Derfor er verbene viktige:

- sterkt belegg: *viser, avslører, gjør det tydelig at*
- godt belegg: *tyder på, kan leses som, gir inntrykk av*
- en mulighet: *kan antyde, kanskje, det er mulig å se dette som*

Skriv *fortelleren* eller *teksten* og ikke *forfatteren* når du snakker om stemmen i teksten. «Forfatteren er redd for å si fra» er en påstand om Vilja. Den har du ikke belegg for.

### En hel tolkende tekst

Her er et kort svar på oppgaven *Hva handler diktet «Talemelding» om, og hvordan kommer det fram?* Svaret er skrevet av en elev på VG1. Les diktet i forrige delkapittel en gang til først.`,
      { f: merk11(`[1]«Talemelding» handler om å holde fast ved noen som er borte. Diktet sier det aldri rett ut, men det viser det gjennom noe så hverdagslig som en gammel beskjed på telefonen.

[2]Først legger jeg merke til kontrasten mellom stemmene. Maskinen er korrekt og fremmed: Meldingen blir lest opp av «ei som ikkje kjenner oss». Ordet «oss» viser at det finnes to som hører sammen, og at hun som snakker, står utenfor. Den andre stemmen er dagligdags og litt unnskyldende: «det er berre meg». [3]Det er nettopp *berre* som gjør vondt, for det er denne stemmen jeget ikke vil miste.

[4]Midt i diktet går «eg skulle berre høyre» over i «og så høyrer eg». Mellom de to linjene er det en tom linje. Den kan leses som avstanden mellom den som ringte, og den som lytter. Verbet er det samme, men det er bare én igjen til å bruke det.

[5]Slutten forteller at jeget har «valt to / i fire år». Meldingen har altså blitt tatt vare på mange ganger. En mulig innvending er at det kan handle om et brutt forhold, for ordet *død* står ikke noe sted. Men den som ringte, sier: «det var ikkje noko særleg». Det tyder på at ingen av dem visste at dette skulle bli viktig. Uansett hvem som er borte, viser diktet at det kan være de minst viktige ordene vi savner mest.`, ["**Svarer på oppgaven** i første setning, med en hel påstand om temaet.", "**Kontrast** blir brukt og forklart, ikke bare nevnt.", "**Tolker ett ord.** Små ord er ofte gode belegg.", "**Formen får mening.** Hun sier hva den tomme linja kan bety, med *kan leses som*.", "**Innvending og svar**, som i en drøfting. Avslutningen går fra diktet til noe allment."], { tittel: "Å ta vare på en stemme" }), t: "Svaret siterer kort og ofte. Det lengste sitatet er på fem ord." },
      `Legg merke til hva teksten *ikke* gjør. Den går ikke gjennom diktet linje for linje. Den ramser ikke opp virkemidler. Den har valgt tre steder, og den blir hos hvert av dem til den har noe å si.

Lappen til Nymo ble til slutt på fire linjer: *Novellen handler om en som får se at en annen har ombestemt seg, og som lar ham få være i fred med det. Det skjer uten at noen sier hva de mener. Vi har skrevet om det skiltet i åtte måneder, og dette er den første teksten som handler om hvor vanskelig det er å snu.*`,
      { gjor: "Velg et dikt på under tjue linjer, gjerne fra en samling som er kommet ut etter 2000. Skriv ett tolkningsavsnitt med de fem leddene. Merk hvert ledd med tallet i margen. Mangler du firetallet, er du ikke ferdig.", navn: "Til mappa" }
    ], oppg: [
      { grad: 1, sp: "Referat, tolkning, overtolkning eller vurdering? a) «Mannen rettet på lua.» b) «Mannen er egentlig på flukt fra politiet.» c) «At han retter på lua, kan vise at han skammer seg litt.» d) «Scenen er morsom.»", svar: "a) referat b) overtolkning c) tolkning d) vurdering" },
      { grad: 2, sp: "Fyll inn et verb som passer til hvor sikkert belegget er: «At mannen ‘skalv på hendene’, ____ at han var kald, men det ____ også at han var nervøs.»", svar: "For eksempel *viser* (eller *kan komme av*) og *kan tyde på*. Kulden er nevnt i neste setning, så den er sikrere." },
      { grad: 3, sp: "Skriv et tolkningsavsnitt om håndkleet i «Stigen». Hva kan det bety at jentas familie har et likt?", svar: "For eksempel: «Håndkleet viser at mannen og jenta hører til samme sted. Når han pakker opp plata, ser hun at håndkleet er ‘blått med hvite striper’, og så kommer det: ‘Alle hadde det.’ Det er fra Coop og kostet tjue merker. En ting som alle har, gjør ham til en av hennes egne, uansett hva han mener. Kanskje er det derfor hun ikke vil at han skal bli til en historie på butikken.»" },
      { grad: 4, sp: "I den tolkende teksten om «Talemelding» får du vite at det kan finnes en annen tolkning. Hvorfor gjør det teksten sterkere, og ikke svakere? Svar med tre–fire setninger.", svar: "For eksempel: Leseren kan ha tenkt på den andre muligheten selv. Når teksten nevner den og svarer med et nytt belegg, viser den at tolkningen er valgt etter å ha blitt prøvd. Det er det samme som å ta med innvendingen i en drøfting. Et svar som later som om det bare finnes én mulighet, virker mindre sikkert så snart leseren kommer på en til." },
      { grad: 5, sp: "Skriv en tolkende tekst på 250–350 ord om «Stigen» med problemstillingen: *Hva sier novellen om å skifte mening i et lite samfunn?* Bruk minst tre korte sitater, og ta med én innvending mot din egen tolkning.", svar: "Nyttige belegg: hva mannen «pleide å si», at faren nikket, «i morgen ville det være på butikken før henne», «Den som står i lyset, ser bare lyset», og «Det var en annen». Mulig tese: Novellen viser at det er lettere å mene noe høyt enn å ombestemme seg høyt, og at den som ombestemmer seg, trenger noen som ser en annen vei. Mulig innvending: Vi vet ikke hva det står på plata. Kanskje har han ikke skiftet mening i det hele tatt. Vurder: Har hvert avsnitt en påstand? Har du forklart sitatene? Handler konklusjonen om teksten og ikke bare om små steder?" }
    ], antall: [1, 1, 1, 1, 1] },
    { navn: "Hittegods og hekker", ferd: ["s11-kreativ"], km: "KM14235", inn: [
      `Det finnes ingen oppskrift på en god skjønnlitterær tekst. Men det finnes noen grep som nesten alltid gjør et utkast bedre, og de kan øves inn som skalaer på et piano.

### Grep 1: Vis det

«Hun var ensom» er en opplysning. Leseren tar imot den og går videre. «Hun sa takk til selvbetjeningskassa» er et bilde, og leseren må selv finne ordet *ensom*. Du har lært dette før. Her er det vanskelige: Du må *stole på* at leseren finner det, og ikke legge til forklaringen etterpå.`,
      { tab: [["Fortalt", "Vist", "Og så ødelagt"], ["Han angret.", "Han skrev «unnskyld» på fire språk og sendte ingen av dem.", "… for han angret virkelig."], ["Familien var fattig.", "Vi fikk alltid spørre om mer, og vi visste alltid svaret.", "… siden vi hadde dårlig råd."], ["Bygda var liten.", "Da jeg fikk strøk i kjemi, sa han på bensinstasjonen at det kom nye sjanser.", "… for alle visste alt om alle."]], t: "Den tredje spalten er den vanligste feilen i elevtekster. Stryk alltid den siste setningen og se om den mangler." },
      `Vis ikke alt. En tekst der hver bevegelse er full av betydning, blir tung å bære. Mellom de viktige øyeblikkene kan du godt fortelle rett fram: *Det gikk to uker.*

### Grep 2: Ett bilde, ikke fire

Et språklig bilde skal hjelpe leseren å se. Fire bilder på rad står i veien for hverandre. Se på et utkast:

> *Natta var svart som kull, og stjernene hang som lamper i et uendelig hav av mørke, mens stillheten skrek i ørene hans og hjertet hamret som en gal tromme.*

Alle bildene er brukt før, og de vil ha oppmerksomhet på samme tid. Spør hva du egentlig så. Kanskje var det dette: *Det var så stille at han hørte jakka si.*

### Grep 3: Lån en form

Ta en form fra hverdagen og fyll den med noe som ikke hører hjemme der. En bruksanvisning for å si unnskyld. Et værvarsel for et klasserom. En kvittering for en sommer. Spranget mellom form og innhold gjør at leseren ser begge på nytt. Å blande sjangre slik er et av målene for norsk på VG1.`,
      { les: "Hittegods", av: "Skrevet til denne boka", tekst: `Oterstraum skole, juni. Gjenstandene kan hentes hos vaktmesteren.

1 vott, grå, høyre.

1 matboks med navn. Navnet er vasket nesten bort.

3 vannflasker, like.

1 nøkkel som ikke passer til noe på skolen.

1 setning, halvferdig, fra trappa bak gymsalen. Begynner med «Jeg har tenkt på at vi».

1 par joggesko, størrelse 41. Står pent ved siden av hverandre.

1 latter, kort. Funnet i garderoben etter siste time.

Det som ikke er hentet innen fredag, blir gitt bort.` },
      `Her er formen helt korrekt: en liste, tall, størrelse, frist. De første tingene er vanlige. Så kommer *1 setning, halvferdig*, og lista forandrer seg uten å heve stemmen. Den siste linja er det vaktmestere faktisk skriver. Etter at vi har lest om setningen og latteren, betyr den noe mer.

Vil du prøve, så gjør som her: Hold formen streng, begynn vanlig, og la bare *noen få* av punktene være umulige.

### Grep 4: La dem snakke om noe annet

I sceneteksten, **dramaet**, har du ingen forteller som kan forklare. Du har replikker, **sceneanvisninger** i parentes, og det som ikke blir sagt. Jon Fosse, som fikk Nobelprisen i litteratur i 2023, er blitt spilt over hele verden med skuespill der personene er få og replikkene knappe. Her er en liten scene på nynorsk som prøver noe av det samme:`,
      { les: "Hekken", av: "Skrevet til denne boka", tekst: HEKK },
      `De snakker om kaffe og om en hekk. Hva snakker de om *egentlig*? Prøv å skrive det rett ut: «Jeg er ensom, og jeg liker deg.» «Jeg også.» Da er scenen over på ti sekunder, og ingen har noe å oppdage.

Merk deg også hullet. Det er en handling som kan ses fra bakerste rad i en teatersal. Når Solveig sier at hekken *visst var tynn akkurat der*, og vi nettopp har sett henne klippe, vet publikum at hun lyver, at han vet det, og at begge er fornøyde.

### Fra utkast til ferdig

Slik gikk det med åpningen på «Stigen». Vilja sendte det første utkastet da Selam spurte om hun hadde tatt vare på det:`,
      { rad: [{ f: boks11(`<b>Første utkast</b>` + avsn11("Det var en kald og mørk vinterkveld, og Mia satt på bussen hjem etter en lang dag. Hun var sliten og tenkte på alt hun skulle gjøre. Plutselig så hun en mann som sto på en stige ved skiltet. Stigen var ustø, og hun ble redd for at han skulle falle."), { b: 310 }) }, { f: boks11(`<b>Ferdig</b>` + avsn11("Stigen hadde begynt å gli, og mannen på den hadde ikke merket det.\n\nHun så det fra bussen."), { b: 310 }) }], t: "Fra 51 ord til 18. Været, trettheten og ordet *plutselig* er borte. Redselen trenger hun ikke si noe om, for nå er det vi som er redde." },
      `Vilja hadde fire arbeidsregler på en lapp, og Selam fikk skrive dem av:`,
      { regel: "Begynn så sent som mulig.\n\nStryk *plutselig*.\n\nLa noen ha noe i hendene.\n\nSlutt én setning før du har lyst.", navn: "Vilja sine regler" }
    ], oppg: [
      { grad: 1, sp: "Skriv om fra fortalt til vist, i én eller to setninger: a) Han var glad i hunden sin. b) Det var varmt.", svar: "For eksempel: a) «Han hadde delt smørbrødet i to før han satte seg.» b) «Asfalten ga etter under støtta på sykkelen.» Sjekk at du ikke har lagt til en forklaring." },
      { grad: 2, sp: "Stryk det som er overflødig: «Hun smalt igjen døra så bildet i gangen falt ned, for hun var veldig sint på moren sin.»", svar: "«Hun smalt igjen døra så bildet i gangen falt ned.» Hvem hun er sint på, kan komme fram et annet sted, for eksempel hvis det er moren som plukker opp bildet." },
      { grad: 3, sp: "Skriv åtte punkter til en liste med lånt form, for eksempel *Pakkliste*, *Pris\u00adliste*, *Husregler* eller *Feilmeldinger*. Minst fem punkter skal være helt vanlige.", svar: "Vurder: Kunne de vanlige punktene ha stått på en ekte liste? Er de uvanlige punktene like korte og saklige som de andre? Kommer det sterkeste punktet nest sist eller sist? Har du klart å la være å forklare?" },
      { grad: 4, sp: "Skriv en scene på 12–16 replikker der to søsken deler ut tingene etter en besteforelder. De krangler om en kjele. Ingen av dem får si hva det egentlig handler om. Bruk minst to sceneanvisninger. Velg bokmål eller nynorsk.", svar: "En god scene gir begge en grunn til å ville ha kjelen, som leseren kan ane. Sceneanvisningene viser handling («Hun tørker støv av lokket med ermet») og ikke følelser («Hun er trist»). Test: Les scenen høyt med en annen. Hvis en av dere må forklare noe etterpå, mangler det en handling. Hvis alt blir sagt, må du stryke replikker." },
      { grad: 5, sp: "Skriv en kreativ tekst på 300–500 ord der du blander to uttrykksformer, for eksempel dikt og rapport, novelle og chat, eller brev og oppskrift. Legg ved en kommentar på 80–120 ord der du forklarer hva hver av formene gjør med innholdet, og nevner to virkemidler du har valgt.", svar: "I teksten: Er begge formene til å kjenne igjen? Skjer det noe når de møtes, eller er den ene bare pynt? I kommentaren: Du skal ikke gjenfortelle handlingen, men vise valg. For eksempel: «Rapporten er i passiv, og derfor blir det tydelig når *jeg* dukker opp for første gang i punkt 6. Jeg har brukt gjentakelse av klokkeslett for å vise at noen venter.» Ordet *virkning* bør kunne stå etter hvert virkemiddel du nevner." }
    ], antall: [1, 1, 1, 1, 1] },
    { navn: "Hva tar du for gitt?", ferd: ["l11-kulturmoter"], km: "KM14230 KM14229", inn: [
      `Her er en samtale på tjue minutter, fortalt to ganger. Les begge før du bestemmer deg for noe.`,
      { rad: [{ f: boks11(`<b>Læreren</b>` + avsn11("Faren kom presis. Han satt rett opp og ned med lua i fanget. Jeg fortalte om matematikken, og om at hun er mye stille i timene. Så spurte jeg hva han tenkte. Han nikket. Jeg spurte om han var uenig i noe. Han smilte. Jeg har sytten samtaler på to dager, og jeg rakk ikke å spørre en gang til. Jeg tror han syntes det var ubehagelig å være der."), { b: 310 }) }, { f: boks11(`<b>Faren</b>` + avsn11("Læreren er ung, men flink. Hun kjente datteren min godt, det hørte jeg. Så spurte hun meg hva jeg mente. Det var høflig av henne. Der jeg gikk på skole, sier man ikke til den som kan faget sitt, at hun tar feil, og slett ikke første gang man møtes. Derfor smilte jeg, så hun skulle forstå at jeg var fornøyd. På vei ut kom jeg på tre spørsmål. Dem tok jeg med hjem."), { b: 310 }) }], t: "«Utviklingssamtale», skrevet til denne boka." },
      `I referatet fra møtet sto det én setning om ham: *Far hadde ingen innspill.*

Ingen av de to er uhøflige. Ingen av dem er dumme. De gjør hver sin riktige ting, og sammen blir det galt. Læreren tar for gitt at et spørsmål er en invitasjon til å si imot. Faren tar for gitt at hun vet det han vet. Det vi tar for gitt, merker vi først når noen andre ikke gjør det.

Tekster om **møter mellom kulturer** finner du mange av i nyere litteratur. De handler om å komme ny til et sted, om to språk i samme kjøkken, om foreldre og barn som er vokst opp i hver sin verden. Når du leser dem, kan du stille fire spørsmål:`,
      { tab: [["Spørsmål", "I «Utviklingssamtale»"], ["**Hva tar hver av dem for gitt?**", "Hun: at man sier fra. Han: at man viser respekt ved å tie."], ["**Hvem må tilpasse seg?**", "Han. Det er på hennes skole, på hennes språk og etter hennes klokke."], ["**Hvem får fortelle?**", "Hun skriver referatet. Hadde vi bare hatt det, ville saken vært klar."], ["**Hva forandrer seg?**", "Ingenting ennå. Men leseren vet noe som ingen av dem vet."]], t: "Det tredje spørsmålet er det som oftest blir glemt. Den som skriver, har makt over hvordan det blir husket." },
      `### Mennesker møtes, ikke kulturer

Det er fristende å skrive: «Teksten viser forskjellen mellom norsk kultur og faren sin kultur.» Stopp der. Du vet ikke hvilket land faren kommer fra, for det står ikke. Du vet heller ikke om alle derfra ville gjort som ham. Det finnes nok av folk født i Molde som smiler og tier på foreldremøter.

Teksten handler om disse to. Skriv om *dem*, og bruk forsiktige ord når du går fra dem til noe større. Forfatteren Chimamanda Ngozi Adichie fra Nigeria har holdt et kjent foredrag om dette, {en:The Danger of a Single Story}. Poenget hennes er at hvis vi bare kjenner én fortelling om et sted eller et folk, tror vi at den er hele sannheten. Botemidlet er ikke å slutte å fortelle, men å lese flere.

Se også etter humoren. I mange av de beste bøkene om å høre til to steder er det den som bærer teksten. Den som har stått med én fot i hver leir, har som regel sett at begge er litt rare.

### Bøker å begynne med`,
      { tab: [["Bok", "Hva slags møte?"], ["Zeshan Shakar: *Tante Ulrikkes vei* (2017)", "To gutter på Stovner, vokst opp i Norge med foreldre som kom hit. Skolen, Nav og språket de velger."], ["Brynjulf Jung Tjønn: *Kvit, norsk mann* (2022)", "Dikt på nynorsk. Å være fra Vestlandet og bli spurt om hvor man *egentlig* er fra."], ["Ingeborg Arvola: *Kniven i ilden* (2022)", "Finnmark på midten av 1800-tallet: kvensk, samisk og norsk side om side."], ["Sigbjørn Skåden: *Våke over den som sover* (2014)", "En samisk familie, og det som følger med fra tida med hard fornorsking."], ["C. N. Adichie: *Americanah* (2013)", "Oversatt fra engelsk. Fra Lagos til USA og England, og hjem igjen som en litt annen."]], t: "Legg merke til *Kniven i ilden*. Møter mellom kulturer er ikke noe nytt i Norge." },
      `I *Tante Ulrikkes vei* får de to hovedpersonene hvert sitt språk. Det gjør noe med leseren: Vi gjør oss opp en mening om dem etter to linjer, bare av hvordan de skriver. Så må vi endre den. Oliver Lovrenski går lenger i *Da vi var yngre* (2023), der språket er muntlig og blandet, uten store bokstaver og uten punktum. Slike språk får du vite mer om i neste kapittel.

### Et kort møte

Et møte kan også finne sted inne i én person. Dette diktet er på fem linjer:`,
      { les: "Morsmål", av: "Skrevet til denne boka", tekst: `Hjemme har navnet mitt
trykk på siste stavelse.
På skolen har det trykk på første.

Et sted mellom første og siste
tar jeg bussen.`, dikt: true },
      `*Hvem må tilpasse seg?* er et spørsmål diktet svarer på uten å klage. Det sier bare hvor bussen går. Den som skriver en hel tolkning av det, bør nok ta med tittelen: Hvilket av de to navnene er morsmålet?`,
      { gjor: "Fortell den samme hendelsen to ganger, hundre ord hver, sett fra to personer som begge oppfører seg riktig og likevel misforstår hverandre. Det kan være et kundemøte, et besøk eller en lagkamerat som er ny. Avslutt med én setning fra noen som skriver referat.", navn: "Til mappa" }
    ], oppg: [
      { grad: 1, sp: "Hva er det faren i «Utviklingssamtale» gjør for å vise at han er fornøyd, og hvordan forstår læreren det?", svar: "Han smiler (og sier ikke imot). Læreren tror at han synes det er ubehagelig, og at han ikke har noe å si." },
      { grad: 2, sp: "Skriv en ny setning til referatet fra «Utviklingssamtale». Den skal være sann, og den skal hjelpe både læreren og faren til å forstå hverandre.", svar: "For eksempel: «Far lyttet og sa seg fornøyd. Vi avtalte at jeg ringer på torsdag, i tilfelle han har spørsmål når han har fått tenkt.» (Det siste krever at læreren faktisk spør.)" },
      { grad: 3, sp: "Hva er tolkningen i denne setningen, og hva er galt med den? «Teksten viser at folk fra andre land har mer respekt for lærere enn nordmenn.»", svar: "Den går fra én far til alle «folk fra andre land», og fra én lærer til alle nordmenn. Det har teksten ikke belegg for. Bedre: «Teksten viser hvordan to former for høflighet kan stå i veien for hverandre: Han tier av respekt, og hun forstår det som at han ikke bryr seg.»" },
      { grad: 4, sp: "Tolk diktet «Morsmål» på 100–150 ord. Kommenter både trykket i navnet og bussen.", svar: "For eksempel: Trykket på navnet er en liten lydforskjell, men det er navnet *mitt*, og det betyr at jeget blir kalt noe litt annet hjemme enn på skolen. Diktet sier ikke at det ene er riktig. Ordene *første* og *siste* kommer igjen i den andre strofen, og nå betyr de steder. Avstanden mellom to stavelser er blitt en busstur. Den er helt hverdagslig, og jeget gjør den hver dag. Det kan tyde på at det å bytte mellom to utgaver av seg selv er blitt en vane, og at det likevel tar tid. Tittelen kan leses på to måter, for *morsmål* er både språket og måten mor sier navnet på." },
      { grad: 5, sp: "«Man bør bare skrive skjønnlitteratur om kulturer man selv kommer fra.» Drøft på 200–250 ord. Bruk minst én tekst fra dette kapitlet.", svar: "For påstanden: Mange grupper er blitt beskrevet av andre, ofte galt, og den som har levd noe, ser detaljer andre overser. Den som får bøkene sine utgitt, tar kanskje plassen til en som burde ha fortalt selv. Mot: Diktning er å tenke seg inn i andre. Følger vi regelen helt ut, kan ingen skrive om andre enn seg selv, og «Utviklingssamtale» kunne ikke ha to stemmer. Nyansering: Spørsmålet er kanskje ikke *om*, men *hvordan*: Har forfatteren gjort et grundig arbeid, og blir personene mennesker eller eksempler? En mulig konklusjon er at retten til å skrive gjelder alle, og at ansvaret for å gjøre det skikkelig blir større jo lenger unna man står." }
    ], antall: [1, 0, 1, 1, 0] },
    { navn: "Test deg selv: en novelle på side 14", km: "KM14229 KM14235 KM14224", inn: [
      `Selam ringte nummeret på arket. Vilja svarte med lav stemme, for hun satt i en time.

«Har du sett dette?» spurte Selam.

«Jeg har funnet det på.»

«Alt sammen?»

«Alt unntatt reinen.»

Selam skrev det ned. Så spurte hun om etternavnet.

«Må jeg det?» sa Vilja. «Han kan finne ut hvem som tok bussen.»

Der er vanskeligheten. Er alt diktet opp, finnes det ingen *han*. Selam sa ikke det. Hun sa at redaksjonen måtte vite hvem hun var, men at navnet ikke trengte å stå på trykk hvis det var en god grunn til det. Så var det en ting til. Mannen på stigen hadde noe i brystlomma i den versjonen Vilja hadde sendt. Det sto bare i en halv setning. Selam spurte om det var viktig for novellen.

Vilja tenkte seg om. «Nei», sa hun. «Det er egentlig ikke det.»

«Da tar vi det bort.»

### Diktning i en avis

Skjønnlitteratur har en egen avtale med leseren. Vi vet at det som står der, ikke har skjedd slik, og vi leter ikke etter feil i den. En avis har den motsatte avtalen. Der skal alt være til å stole på. Setter du en novelle på en side der folk venter meninger og fakta, må du si hvilken av de to avtalene som gjelder.

I tillegg er det små steder. I en by med hundre tusen innbyggere er *en mann på en stige* en mann på en stige. I Brødvika bor det 212. Leserne kommer til å begynne å gjette uansett. Den som skriver, kan aldri hindre det helt, men redaksjonen kan ta bort det som peker på én bestemt.

### Slik kan du tenke

Oppgavene under blander fortellerteknikk, dikt, tolkning og kreativ skriving. Når du får en tekst du ikke har sett før, er det lurt å bruke de første ti minuttene slik:

1. Les hele teksten uten blyant.
2. Les den en gang til og sett et merke der du *stusset*. Ikke skriv hvorfor.
3. Velg de to eller tre merkene som henger sammen. Der er tolkningen din.
4. Skriv tesen i én setning. Først nå ser du etter fagord.

Mange gjør det motsatt og leter etter virkemidler med en gang. Da finner de en besjeling og to gjentakelser og vet ikke hva de skal med dem. Virkemidlene er svar på spørsmålet *hvordan?* Du må ha et *hva* først.

### Avgjørelsen

Fredag 17. april sto «Stigen» på side 14, og ikke noe annet. Øverst sto ordet *Novelle*, med samme skrift som *Leserbrev* pleier å ha. Nederst sto det: *Vilja, 17. Redaksjonen kjenner forfatterens fulle navn. Personer og hendelser er diktet opp.*

«Alle?» sa Nymo.

«Alle unntatt reinen», sa Selam.

Mandag morgen lå det to beskjeder på telefonsvareren. Den første var fra Henry Mikkola. «God novelle», sa han. «Men det var fjorten kuldegrader, ikke elleve.» Han lo litt før han la på.

Den andre sa ikke hvem han var. «Den som skrev det der», sa stemmen, og så ble det stille ganske lenge. «Du kan hilse fra meg.»

Selam hørte den to ganger. Maskinen spurte om hun ville slette. Hun valgte to.`,
      { f: avtale9(), t: "Én avis, to avtaler med leseren. Merkelappen sier hvilken som gjelder." },
      `Nymo hadde spurt hva Vilja mente. Han fikk aldri noe svar, men i løpet av uka etter kom det sju innlegg om skiltet, og for første gang på åtte måneder handlet ingen av dem om hvem som hadde rett. To handlet om å ombestemme seg. Ett var fra en sjåfør. Han skrev at det er rart hva folk leter etter mellom setene.

En novelle kan ikke rette en feil eller avgjøre en sak. Den kan ikke brukes som kilde, og den svarer ikke på innvendinger. Men den kan la oss sitte på et sted vi ikke har sittet før, i fem minutter, og se det samme skiltet derfra. Magnhild la originalen i *Mer-mappa*, øverst.`
    ], oppg: [
      { grad: 1, sp: "Hva slags forteller har denne teksten? «Han lukker døra. Han setter posen på benken. Fire bokser faller ut, og en av dem ruller helt til veggen.»", svar: "En observerende forteller. Vi får bare vite det som kan ses." },
      { grad: 2, sp: "Finn motivet og foreslå et tema i «Hittegods».", svar: "Motiv: en liste over glemte ting på en skole i juni. Tema kan for eksempel være at det viktigste vi mister, ikke er ting, eller at noe blir usagt når en skoletid tar slutt. Andre forslag er gode hvis de er en påstand med belegg («1 setning, halvferdig»)." },
      { grad: 3, sp: "Selam ber Vilja ta bort en detalj fra novellen. Er det sensur? Bruk ordet *redaktøransvar* i svaret.", svar: "Nei, sensur er når noen med makt hindrer en ytring i å komme fram fordi de ikke liker innholdet. Redaktøren har ansvar for det som blir trykt, og må passe på at teksten ikke rammer en person som kan bli gjenkjent. Det er redaktøransvar. Vilja kunne ha sagt nei, og da måtte de ha snakket videre. Det hadde vært verre om de fjernet detaljen uten å spørre." },
      { grad: 4, sp: "De to beskjedene på telefonsvareren er skrevet slik at leseren må gjette noe. Hva kan hver av dem bety? Skill tydelig mellom det du kan belegge, og det du bare tror.", svar: "Henry retter temperaturen i en tekst som er diktet opp. Det kan tyde på at han vet noe om en kald kveld ved skiltet, eller at han spøker. Han ler, og det støtter begge deler. Den andre sier ikke navnet sitt, og stillheten kan tyde på at han er rørt eller flau. «Hilse fra meg» viser at han vil takke uten å si hvem han er. Det kan bety at han kjente seg igjen, men det kan også være en leser som har opplevd noe lignende. At det var de to som hengte opp platene, er foreløpig en gjetning." },
      { grad: 5, sp: "Skriv den samme kvelden fra mannen på stigen, i valgfri sjanger: dikt, monolog, brev eller indre samtale (200–400 ord). Leseren skal forstå hvorfor han gjør det, uten at det blir forklart. Skriv til slutt tre setninger om hva du måtte finne på, og hva du fant i «Stigen».", svar: "Et godt svar følger det som står i novellen: håndkleet, lua, skrutrekkeren, bussen som blir stående. Mannen vet ikke hvem som sitter i lyset, og det kan bli en fin spenning. Grunnen hans kan vises gjennom et minne, noe noen sa, eller måten han holder plata på. Slutter du med at han forklarer alt for kona si, så prøv å stryke det og slutte med håndkleet." }
    ] }
  ],
  sam: ["Fortelleren er ikke forfatteren. Spør hvem som ser, og hva hun ikke vet.", "Novellen er kort og bygd rundt et vendepunkt. Det som mangler, er en del av teksten.", "Les et dikt tre ganger: inntrykk, form, mening.", "En tolkning er en påstand med belegg og forklaring. Referat er ikke tolkning.", "Vis det, og stol på leseren. Stryk den siste, forklarende setningen.", "I møter mellom mennesker: Hva tar hver av dem for gitt, og hvem får skrive referatet?"],
  samf: under11(logg11(9), kjede11("Fra lesning til tolkning", [["Stuss", "hva er rart|her?", ROD11], ["Se etter", "hva går igjen,|hva mangler?", OKER11], ["Påstå", "tesen i én|setning", BLA11], ["Belegg", "korte sitater,|med forklaring", LIL11], ["Prøv", "finnes en|innvending?", GRO11]])) }]];
}
