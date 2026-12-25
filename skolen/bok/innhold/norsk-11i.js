/* Norsk VG1, kapittel 9: Fortellinger (l11-fortellerteknikk, l11-novelle, l11-dikt, s11-tolkning, s11-kreativ, l11-kulturmoter). April.
   Alle de skjønnlitterære tekstene er skrevet til boka: novellen «Stigen», diktene «Talemelding» (nynorsk) og «Morsmål», listen «Hittegods», sceneteksten «Hekken» (nynorsk) og «Utviklingssamtale».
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
  return ark11(640, 366, P.map((n, i) => t11(202 + i * 100, 24, n, { s: 18, v: 700 })).join("") + N.map(([n, v, t], r) => { const y = 72 + r * 82; return r11(0, y - 36, 640, 74, r % 2 ? "transparent" : `color-mix(in srgb,${BLA11} 7%,transparent)`, 6) + t11(8, y + 7, n, { s: 19, a: "start", v: 700, f: BLA11 }) + v.map((a, i) => { const x = 202 + i * 100; return c11(x, y - 6, 17, a ? OKER11 : "none", a ? OKER11 : GRA11, 2.5) + p11(`M${x - 25} ${y + 32}c2 -22 48 -22 50 0`, a ? OKER11 : "none", a ? OKER11 : GRA11, 2.5) + (r === 0 && i === 0 ? t11(x, y + 1, "jeg", { s: 18, f: "#fff", v: 700 }) : ""); }).join("") + t.split("|").map((l, j) => t11(478, y - 5 + j * 23, l, { s: 18, a: "start" })).join(""); }).join(""), "Fire fortellere og tre personer. Farget hode betyr at vi får vite hva personen tenker. Førstepersonsfortelleren og den personale fortelleren gir oss tankene til én, den allvitende til alle tre og den observerende til ingen.", 620); };
// Isfjellet: lite over vann, mye under
const isfjell9 = () => ark11(640, 330, r11(0, 112, 640, 218, "#c9dde8") + p11("M0 112H640", "none", BLA11, 3) + p11("M320 22L382 84L430 112H214L262 70Z", "#fff", BLA11, 2.5) + p11("M214 112H430L524 190L470 286L330 318L176 290L110 196Z", "#eef6fa", BLA11, 2.5) + t11(20, 60, "Det står", { s: 20, a: "start", v: 700, f: "var(--ink)" }) + t11(20, 86, "i teksten", { s: 20, a: "start", v: 700 }) + t11(322, 96, "en løgn om en vott", { s: 18, v: 600, f: "#26323c" }) + [["Hva pleide mannen å si?", 162], ["Hvorfor tier hun?", 194], ["Hva sto det på plata?", 226], ["Hva vet sjåføren?", 258]].map(([t, y]) => t11(318, y, t, { s: 20, v: 600, f: "#26323c" })).join("") + t11(626, 300, "Du må tenke deg til det", { s: 18, a: "end", v: 700, f: "#26323c" }), "Et isfjell. Over vannet: en løgn om en vott. Under vannet: Hva pleide mannen å si, hvorfor tier hun, hva sto det på plata, og hva vet sjåføren?", 600);
const linje9 = (t, navn, farge) => ({ f: boks11(`<b style="display:block;color:${farge};margin-bottom:.4em">${navn}</b>` + t.split("|").map(l => `<div>${l || "&nbsp;"}</div>`).join(""), { b: 200, kant: farge }) });

BOKER["norsk-11"].mer = [...(BOKER["norsk-11"].mer || []), () => [{ navn: "Fortellinger", f: skilt11(9), laer: ["hvordan synsvinkel, tid og stillhet styrer hva leseren får vite", "å lese en novelle og et dikt, og å skrive hva de kan bety", "å bruke virkemidler og blande sjangre i egne tekster", "å lese om møter mellom mennesker med ulik bakgrunn"],
  inn: [`Snøen gikk i påska. Skiltet i Brødvika hadde seget litt i telen, og noen hadde vasket de to grå linjene hvite igjen. De to treplatene hang der fortsatt.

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

Så stanser handlingen, og vi får et **tilbakeblikk**: mannen ved kjøkkenbordet, faren som nikket, jenta som *burde si noe*. Det er bare noen få linjer, men uten dem ville votten vært en rar innfall. Med dem blir den et svar. Den gangen tidde hun, og det var feigt. Nå tier hun igjen, og da er det noe annet.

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

Romaner har bedre plass og kan flytte synsvinkelen mens vi leser. *Bikubesong* (1999) av Frode Grytten består av 24 tekster som alle er knyttet til én boligblokk i Odda. Hver tekst får sin person, og blokka blir hovedpersonen. I *Tante Ulrikkes vei* (2017) av Zeshan Shakar veksler kapitlene mellom to unge menn, Mo og Jamal, og de skriver ulikt fordi de lever ulikt. *Innsirkling* (2007) av Carl Frode Tiller begynner med en mann som har mistet hukommelsen og ber folk som har kjent ham, om å skrive til ham. Vi får vite hvem han er gjennom brevene, og de er ikke enige.

I alle tre er spørsmålet *hvem forteller?* selve poenget. Finner du en av dem på biblioteket, så les de ti første sidene og legg merke til når du begynner å tvile på den som snakker.`,
      { regel: "**Hvem ser?** Og hvem får vi *ikke* høre?\n\n**Når?** Hvor begynner det, og hvor hopper det?\n\n**Hva mangler?** Hva lar personene være å si?\n\n**Hvor snur det?** Hva er annerledes etterpå?\n\n**Hva går igjen?** Ting, ord, farger, bevegelser.", navn: "Fem spørsmål til en fortelling" },
      { gjor: "Velg et øyeblikk i «Stigen» på fem–seks linjer og skriv det om med sjåføren som førstepersonsforteller. Han må ikke røpe hva han vet. Han må bare la det merkes. Les det høyt for noen, og spør hva de tror han vet.", navn: "Til mappa" }
    ], oppg: [
      { grad: 1, sp: "Finn ett sted i «Stigen» der vi får vite hva jenta tenker, og ett sted der vi bare får vite hva hun gjør.", svar: "Tanke: for eksempel «Hun kunne si navnet hans. Da var det sagt …» eller «tenkt at hun burde si noe». Handling: for eksempel «Hun løftet hånda» eller «bøyde seg ned mellom setene»." },
      { grad: 2, sp: "Hva er forskjellen på motivet og temaet i en tekst? Bruk en film eller en bok du kjenner som eksempel.", svar: "Motivet er det konkrete vi ser: personer, steder, ting, handlinger. Temaet er det teksten sier noe om på et allment plan. For eksempel kan en film om et fotballag i en liten by (motiv) handle om hva det koster å høre til (tema)." },
      { grad: 3, sp: "Reinen står i veien i begynnelsen av novellen. Hvilken oppgave har den i fortellingen? Nevn to ting.", svar: "Den gjør at bussen stanser, og uten den hadde ingenting skjedd. I tillegg sier den noe om å ha tid: «Den hadde all verdens tid», og «Den går når den vil». Jenta låner dette av reinen når hun etterpå lager tid for mannen. Replikken om å tute er også litt morsom, og gjør at vi kjenner sjåføren bedre." },
      { grad: 4, sp: "Skriv åpningen av «Stigen» på nytt med en allvitende forteller (fem–sju setninger). Skriv etterpå to setninger om hva teksten vant, og hva den tapte.", svar: "For eksempel: «Den kvelden var det tre mennesker i Brødvika som gjorde noe de ikke kom til å fortelle om. Den ene satt på bussen. Den andre kjørte den. Den tredje sto på en stige som var kjøpt på salg, og som aldri hadde vært helt god.» *Vunnet:* oversikt, en egen tone, mulighet for humor. *Tapt:* Vi sitter ikke lenger sammen med jenta og må gjette, og da blir løgnen om votten mindre spennende." },
      { grad: 5, sp: "En leser mener at jenta i «Stigen» er feig: Hun lyver, og hun sier ikke fra. En annen mener at hun er modig. Hvem har best belegg i teksten? Skriv 120–180 ord og bruk minst to sitater.", svar: "Et godt svar viser at begge har noe å bygge på. For *feig*: Hun «tenkte på det så lenge at han rakk å gå», og hun er redd for at det skal «være på butikken før henne». For *modig*: Hun tar en risiko når hun sier «Vent litt», og hun gjør seg litt dum med votten for at mannen skal få tid. Det sterkeste er å se på *forandringen*: Ved kjøkkenbordet tidde hun for sin egen skyld, på bussen tier hun for hans. Siterer du «Hun hadde begge vottene på», kan du vise at løgnen er et valg og ikke en unnskyldning. Du kan konkludere begge veier, men konklusjonen må følge av sitatene." }
    ], antall: [1, 1, 0, 1, 0] },
    { navn: "Linjen som brytes", ferd: ["l11-dikt"], km: "KM14229", inn: [
      `I *Mer-mappa* til Magnhild lå det dikt. Folk har sendt dikt til Oterstraum Avis så lenge hun har arbeidet der, som regel om våren. Hun hadde aldri trykt et eneste. Hun hadde heller aldri kastet et.

Et dikt er en tekst der *linjene* betyr noe. I en roman er det trykkeriet som bestemmer hvor linjen slutter. I et dikt er det dikteren, og hun har en grunn.

Ta en helt vanlig setning, og bryt den på tre måter. Les dem høyt, med en liten pause etter hver linje:`,
      { rad: [linje9("Jeg har tenkt|å ringe deg|i morgen", "A", BLA11), linje9("Jeg har|tenkt å ringe deg|i morgen", "B", OKER11), linje9("Jeg har tenkt å ringe||deg|i morgen", "C", ROD11)], t: "De samme sju ordene. A er en beskjed. B er en unnskyldning. Hva er C?" },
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

Den som ringte, rakk aldri å si hva hun skulle høre. Setningen blir brutt av et helt mellomrom, og den som tar over, er den som lytter. Ordet *høyre* går fra den ene til den andre, over tomrommet. Det siste verset har heller ikke noe punktum.

**Tredje lesning.** Å velge to er å ta vare på meldingen. Den som gjør det i fire år, kan ikke lenger ringe tilbake. Ordet *død* står ikke noe sted. Diktet sier at det var «ikkje noko særleg», og det er det som er så særlig med det.`,
      { snakk: "Prøv en annen tredje lesning: Kan de to være kjærester som har gått fra hverandre? Kan det være en venn som har flyttet? Hvilke ord i teksten støtter det, og hvilke gjør det vanskeligere?" },
      `### Ord for det du ser

Du behøver ikke mange fagord, men noen få sparer mye plass:`,
      { tab: [["Ord", "Hva det er", "Eksempel"], ["**lyrisk jeg**", "stemmen i diktet, ikke forfatteren", "den som har valgt to i fire år"], ["**strofe**", "en gruppe linjer med mellomrom rundt", "«Motteken tysdag / klokka sytten null fire»"], ["**enjambement**", "setningen går over linjeskiftet", "«og så høyrer eg / kjøleskapet ditt»"], ["**konkret bilde**", "noe du kan sanse", "kjøleskapet og stolen"], ["**kontrast**", "to ting som skurrer mot hverandre", "maskinen og den kjente stemmen"]], t: "Skråstreken / viser linjeskift når du siterer et dikt inne i en setning." },
      `Pass på at fagordene ikke blir en liste. «Diktet har enjambement, kontrast og frie vers» er sant og sier ingenting. «Enjambementet gjør at vi må vente på *kjøleskapet ditt*, og så er det bare et kjøleskap» sier noe.

### Dikt som forteller

Dikt kan være på fire linjer, og de kan være på hundre sider. Ruth Lillegraven fikk Brageprisen for *Urd* (2013), en diktsamling på nynorsk som forteller om to kvinner i hver sin ende av 1900-tallet. Brynjulf Jung Tjønn fikk Kritikerprisen for *Kvit, norsk mann* (2022), dikt om rasisme og om å vokse opp som adoptert i Norge. Begge bruker enkle ord og korte linjer, og begge kan leses fra begynnelse til slutt som en fortelling. Det er en god vei inn hvis du mener at dikt ikke er noe for deg.`,
      { visste: "Ordet *vers* kommer av det latinske *versus*, som blant annet betydde vending: stedet der den som pløyer, snur og begynner på en ny fure." }
    ], oppg: [
      { grad: 1, sp: "Hvilke tre stemmer hører vi i «Talemelding»? Skriv én linje som hører til hver.", svar: "Maskinen: for eksempel «Du har éi ny melding» eller «For å slette, vel tre». Den som ringte: «Hei, det er berre meg». Det lyriske jeget: «Eg har valt to / i fire år»." },
      { grad: 2, sp: "Bryt setningen «Alle sa at hun så ut som før» på to måter, slik at den får ulik virkning. Bruk to–fire linjer.", svar: "For eksempel «Alle sa / at hun så ut / som før» (rolig, kanskje trøstende) og «Alle sa at hun / så / ut som før» (tvilen kommer fram). Du kan bryte andre steder, så lenge du kan si hva bruddet gjør." },
      { grad: 3, sp: "Hvorfor står det nøyaktige klokkeslettet i «Talemelding»? Skriv to–tre setninger, og bruk ordet *kontrast*.", svar: "For eksempel: Maskinen vet nøyaktig når meldingen kom, men den vet ingenting om hva den betyr. Kontrasten mellom det presise klokkeslettet og det tilfeldige innholdet gjør at vi forstår at jeget kan tidspunktet utenat. Det var kanskje den siste gangen." },
      { grad: 4, sp: "En elev skriver: «Diktet er dårlig, for det rimer ikke og mangler tegnsetting.» Svar saklig på 60–100 ord.", svar: "For eksempel: «Rim og tegnsetting er valg og ikke krav. I frie vers er det linjene som styrer pausene. Når det siste verset mangler punktum, passer det med innholdet, for den som lytter, er ikke ferdig. Hadde diktet rimt, ville det trolig ha virket for pent til å handle om et kjøleskap og en stol. Du kan godt mene at diktet er dårlig, men da må du vise at valgene ikke virker, og ikke bare at de er gjort.»" },
      { grad: 5, sp: "Skriv et dikt på åtte–femten linjer om en lyd du forbinder med et bestemt menneske. Personen skal ikke beskrives, og du skal ikke skrive hva du føler. Forklar etterpå to av linjeskiftene dine.", svar: "Vurder selv: Er lyden konkret nok til at en annen kan høre den? Finnes det et sted der leseren må vente? Kan du stryke den siste linjen? (Den siste linjen i et førsteutkast forklarer ofte det diktet alt har vist.) Forklaringen din kan for eksempel lyde: «Jeg brøt etter *hun*, fordi leseren da et øyeblikk tror at hun er i rommet.»" }
    ], antall: [1, 0, 1, 1, 0] },
