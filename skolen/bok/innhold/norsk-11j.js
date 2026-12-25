/* Norsk VG1, kapittel 10: Språk som møtes (l11-andre-sprak, s11-andresprak, l11-sprakmoter, l11-nabosprak). Mai.
   Språkfakta er slått opp i Store norske leksikon (tigrinsk, somali, ukrainsk, polsk, tonelag, lånord, multietnolekt, russenorsk, danske tall) og Wiktionary (*hlaibaz, chleb, leipä, láibi).
   Utdraget av Elsa Laula (Inför lif eller död?, 1904) er i original svensk skrivemåte etter Litteraturbanken. Språklova § 8 er sitert fra Lovdata.
   Brevet fra Marek, det danske leserbrevet og regelen på nynorsk er skrevet til boka.
   Spor: Børselv har samme førsteledd på tre språk, og det norske kommer trolig av det samiske. På lappen til Selam står det «Hvorfor e?». */
{
const { under11, kjede11, nn, sv, da, BLA11, OKER11, ROD11, GRO11, LIL11, GRA11, KANT11, r11, c11, p11, t11, ark11, boks11, avsn11, brev11, merk11, skilt11, logg11 } = BOKER["norsk-11"].v;

const MAREK = `Til avisen.

[1]I fire år jeg bor på Straumneset og jobber på fiskemottak. [2]Når jeg kom, jeg spurte kollega hva betyr Brødvika. [3]Er enkelt navn, sa han, betyr brød. På polsk brød heter chleb.

[4]I høst jeg kjøpte bil, og jeg kjører forbi skiltet hver dag. To navn henger på plater av tre. Jeg kan ikke si dem riktig, men jeg øver i bilen.

[5]Nå er det mange som krangler om hvem som vinner. Jeg synes at når et sted har tre navn, det betyr at mange har vært glad i det.

Marek, fiskemottaket`;
const MAREK2 = `Til avisen!

I fire år har jeg bodd på Straumneset og jobbet på fiskemottaket. Da jeg kom, spurte jeg en kollega hva Brødvika betyr. «Det er et enkelt navn», sa han, «det betyr brød.» På polsk heter brød *chleb*.

I høst kjøpte jeg bil, og jeg kjører forbi skiltet hver dag. To navn henger på plater av tre. Jeg kan ikke si dem riktig, men jeg øver i bilen.

Nå er det mange som krangler om hvem som vinner. Jeg synes at når et sted har tre navn, betyr det at mange har vært glad i det.`;
const METTE = da(`Kære avis!

Sidste sommer kørte min kæreste og jeg gennem Brødvika. Vi grinede, for vi troede, at der var et bageri, og vi var sultne. Der var intet bageri, men der var en rar, gammel mand på halvfems, som gav os kaffe og en halv time af sin eftermiddag.

Han sagde tre navne på stedet. Jeg kan kun huske det ene. Nu læser jeg, at I diskuterer, hvilket navn der skal stå øverst. Jeg synes, det vigtigste er, at der stadig er nogen, der kan sige dem alle tre.

Venlig hilsen
Mette, Odense`);
const LAULA = sv(`När vi stå en och en kunna vi föga eller litet uträtta. Gemensamt hafva vi dock ett intresse, och detta intresse måste förenas och blifva en makt. Och inom kort skola vi hafva en duglig stab af egna landsmän, som med insikt, reda och klokhet bringar saken vidare fram.

Till Eder, I unga män och kvinnor, vill jag säga ett ord. Vårt folks framtid ligger i Edra händer.`);
const REGEL = nn(`**Endra regel på side 14**

Frå i dag trykkjer vi innlegg på norsk, samisk, kvensk, svensk og dansk slik dei er skrivne. Samiske og kvenske innlegg får ei omsetjing ved sida av når den som har skrive, ønskjer det.

Innlegg på andre språk omset vi saman med den som har skrive dei.

Vi rettar skrivefeil for alle, også for oss sjølve. Men vi spør før vi endrar noko som kan ha meining.

Den gamle regelen har stått i standardsvaret vårt så lenge nokon kan hugse. Vi har leita, og ingen har vedteke han.`);

/* ---------- Tegninger ---------- */
// Verbets plass i fem språk
const verb10 = () => { const F = { t: GRA11, v: ROD11, s: BLA11, o: GRO11 }, R = [["norsk", [["I går", "t"], ["kjøpte", "v"], ["jeg", "s"], ["brød", "o"]]], ["tysk", [["Gestern", "t"], ["kaufte", "v"], ["ich", "s"], ["Brot", "o"]]], ["engelsk", [["Yesterday", "t"], ["I", "s"], ["bought", "v"], ["bread", "o"]]], ["polsk", [["Wczoraj", "t"], ["kupiłem", "v"], ["chleb", "o"]]], ["tyrkisk", [["Dün", "t"], ["ben", "s"], ["ekmek", "o"], ["aldım", "v"]]]];
  return ark11(640, 300, R.map(([n, L], i) => { const y = 8 + i * 48; return t11(4, y + 27, n, { s: 19, a: "start", v: 700 }) + L.map(([o, k], j) => r11(98 + j * 136, y, 128, 40, F[k], 6) + t11(162 + j * 136, y + 27, o, { s: 19, f: "#fff", v: k === "v" ? 700 : 500 })).join(""); }).join("") + [["tid", "t"], ["verbal", "v"], ["subjekt", "s"], ["objekt", "o"]].map(([n, k], i) => r11(98 + i * 136, 260, 20, 20, F[k], 4) + t11(126 + i * 136, 277, n, { s: 18, a: "start" })).join(""), "Setningen I går kjøpte jeg brød på fem språk. Verbalet er nummer to på norsk, tysk og polsk, nummer tre på engelsk og sist på tyrkisk.", 620); };
// Et ord på reise
const reise10 = () => ark11(640, 356, [["engelsk", "loaf", 108, 66], ["tysk", "Laib", 320, 40], ["polsk", "chleb", 532, 66], ["norsk", "leiv", 96, 192], ["russisk", "хлеб", 544, 192], ["nordsamisk", "láibi", 190, 306], ["finsk, kvensk", "leipä", 450, 306]].map(([n, o, x, y]) => p11(`M320 184L${x} ${y}`, "none", KANT11, 3) + r11(x - 84, y - 34, 168, 68, "var(--kort)", 8, `stroke="${BLA11}" stroke-width="2"`) + t11(x, y - 10, n, { s: 17, f: GRA11 }) + t11(x, y + 19, o, { s: 24, v: 700 })).join("") + r11(206, 146, 228, 76, OKER11, 10) + t11(320, 174, "urgermansk", { s: 18, f: "#fff" }) + t11(320, 206, "*hlaibaz", { s: 27, f: "#fff", v: 700 }), "I midten det urgermanske ordet hlaibaz. Rundt står engelsk loaf, tysk Laib, polsk chleb, norsk leiv, russisk chleb, nordsamisk láibi og finsk og kvensk leipä.", 620);
// Danske tiere: hver rute er et snes
const snes10 = () => ark11(640, 268, [["halvtreds", 50, 2.5], ["tres", 60, 3], ["halvfjerds", 70, 3.5], ["firs", 80, 4], ["halvfems", 90, 4.5]].map(([n, t, k], i) => { const y = 8 + i * 52; return t11(4, y + 28, n, { s: 20, a: "start", v: 700 }) + [0, 1, 2, 3, 4].map(j => { const d = Math.min(1, Math.max(0, k - j)); return d ? r11(128 + j * 82, y, 76, 40, "none", 5, `stroke="${LIL11}" stroke-width="2"${d < 1 ? ` stroke-dasharray="5 5"` : ""}`) + r11(128 + j * 82, y, 76 * d, 40, LIL11, 5) + t11(128 + j * 82 + 38 * d, y + 27, d < 1 ? "10" : "20", { s: 18, f: "#fff", v: 600 }) : ""; }).join("") + t11(626, y + 28, "= " + t, { s: 21, a: "end", v: 700 }); }).join(""), "Danske tiere bygd av snes, altså tjue. Halvtreds er to og et halvt snes, femti. Tres er tre snes, seksti. Halvfjerds er sytti, firs er åtti og halvfems er nitti.", 620);

BOKER["norsk-11"].mer = [...(BOKER["norsk-11"].mer || []), () => [{ navn: "Språk som møtes", f: skilt11(10), laer: ["hva som er særpreget ved norsk når du sammenligner med andre språk", "hvorfor «feil» ofte er spor etter et annet språk", "hvordan ord reiser, og hvordan språkmøter forandrer språk", "å lese dansk og svensk"],
  inn: [`I begynnelsen av mai kom det tre innlegg på samme dag. Ett var på dansk. Ett var på engelsk. Ett var på norsk, men ikke helt slik norsk pleier å se ut i avisa.

«Det danske trykker vi som det er», sa Nymo. «Det skjønner alle.» Det engelske la han i bunken til oversettelse. Han holdt det tredje opp mot lyset, som om det var noe galt med papiret. «Skal vi rette dette, eller skal vi sende det tilbake?»

Selam leste det. Det tok tid, for hun hørte moren sin i det, enda det var skrevet av en mann fra et helt annet land.

«Vi har én regel for danskene, én for engelskmennene og ingen for ham», sa hun. «Og én for Inger Mikalsen.»

«Fire reglar», sa Magnhild. Hun lette i lommeboka og fant lappen hun hadde skrevet i februar. «Då er det på tide.»`],
  del: [
    { navn: "Norsk sett utenfra", ferd: ["l11-andre-sprak", "s11-andresprak"], km: "KM14236", inn: [
      `Dette er brevet Nymo holdt opp mot lyset:`,
      { f: merk11(MAREK, ["**Verbets plass.** Når setningen begynner med tid, venter norsk på verbet: *har jeg bodd*.", "Samme mønster. Og *en kollega*: På polsk finnes ikke ordene *en* og *et*.", "**Hvem er enkel?** På polsk kan du ofte utelate pronomenet. Det gjør vi ikke.", "«I høst jeg kjøpte.» Tredje gang. Dette er ikke slurv, det er et **system**.", "*Nå er det mange …* Her er verbet på plass! Han er i ferd med å lære regelen."], { b: 380 }), t: "Et brev til debattsiden. Tallene peker på steder der norsk er annerledes enn polsk." },
      `Du forsto alt. Det siste du leste, var dessuten den beste setningen avisa hadde fått om skiltet på hele våren. Likevel ville mange stoppet ved *jeg bor* i første linje og tenkt: Han kan ikke norsk ordentlig.

Det er mer riktig å si det omvendt. Marek kan polsk så godt at han bruker det når han skriver norsk. Å ta med seg mønstre fra et språk til et annet heter **overføring**, og alle gjør det. Når en nordmann skriver {en:Yesterday was I at home}, er det norsk grammatikk med engelske ord. Ingen feil er så lærerike som de feilene folk gjør av en grunn, for de viser hvor to språk skiller lag.

### Regelen vi ikke visste vi hadde

Du brukte V2-regelen lenge før du hørte navnet på den i kapittel 4: I en vanlig fortellende helsetning står det bøyde verbet som ledd nummer to. Se på hvor lite selvsagt det er:`,
      { f: verb10(), t: "«I går kjøpte jeg brød» på fem språk. Tysk og de skandinaviske språkene har verbet på andreplass. På polsk er rekkefølgen friere, og endelsen -em forteller at det er *jeg* (en mann) som har kjøpt." },
      `Engelsk hadde lignende ordstilling før, men har mistet det meste av den. Tyrkisk har verbet til slutt, og det har også tigrinja, språket Selam snakker hjemme, og somali. På arabisk begynner setningen gjerne *med* verbet. Den som vokser opp med verbet til slutt, må altså vente med det viktigste til alt annet er sagt, og den som vokser opp med norsk, kommer med det med en gang. Ingen av delene er mer logisk.

### Å henge «den» bakpå

På norsk sier vi *et språk* og *språket*. Bestemtheten sitter i halen. De nordiske språkene gjør det slik, men det er langt fra vanlig. **Bestemthet** kan vises på mange måter:`,
      { tab: [["Språk", "Ordet", "Slik vises det at ordet er bestemt"], ["norsk", "språk*et*", "endelse"], ["engelsk", "*the* language", "eget ord foran"], ["tigrinja", "*ʔɨtu* sɐbʔaj, «mannen»", "eget ord foran"], ["somali", "af → af*ka*", "endelse, som på norsk"], ["ukrainsk", "zirka", "vises ikke. Ordet betyr både «en stjerne» og «stjernen»."]], t: "Ordet for mannen på tigrinja er skrevet med lydskrift her. Til vanlig skrives språket med etiopisk skrift." },
      `Norsk gjør det til og med dobbelt: *den store bilen*, med *den* foran og *-en* bak. Svensk gjør det samme, men dansk nøyer seg med én: *den store bil*. Den som lærer norsk etter å ha snakket polsk eller ukrainsk, må begynne å legge merke til noe språket hennes aldri har spurt om. *Er dette en ting vi har snakket om før, eller er den ny?* Det tar gjerne flere år, og *kollega* uten *en* er blant det siste som forsvinner.

### Små ting med melodi

Si *bønder* og *bønner*. Lydene er like for de fleste av oss, men melodien er forskjellig. Det heter **tonelag** og finnes i norsk og svensk. I dansk finnes det ikke, for der har de fleste dialekter et lite støt i strupen i stedet. Noen norske dialekter mangler også tonelag, blant annet i deler av Nord-Norge, så det er ikke noe krav for å snakke norsk.

Så er det noe norsk *ikke* har. Verbet er likt for alle: *jeg skriver, du skriver, de skriver*. Substantivene har nesten ingen **kasus**. På polsk og ukrainsk har de sju, og endelsen forteller hvem som gjør hva. Vi må bruke rekkefølge og småord til det. Derfor er det norsk ordstilling som er streng, og ikke norske endelser.`,
      { regel: "**Ordstilling:** Hvor står verbet?\n\n**Bestemthet:** Endelse, eget ord eller ingenting?\n\n**Bøying:** Hva står i endelsen: hvem, når, hvor mange?\n\n**Lyd:** Betyr melodien noe?\n\n**Høflighet:** Hvordan ber man om noe?", navn: "Fem steder å sammenligne språk" },
      `### Hvem er vant til hva?

Det siste punktet i boksen blir ofte glemt. Norsk har ikke noe ord for det engelske {en:please} som passer overalt. Vi legger det i verbet i stedet: *Kunne du …* Den som oversetter en høflig setning fra morsmålet sitt ord for ord, kan virke uhøflig på norsk uten å ane det, og omvendt.

En god sammenligning har tre ledd. Du nevner **trekket**, viser det med **eksempler på begge språk** og sier hva **forskjellen fører til**:

> *Norsk markerer bestemthet med en endelse, som i «bilen». Ukrainsk har ikke artikler, så «zirka» kan bety både «en stjerne» og «stjernen». Sammenhengen må derfor gjøre den jobben som endelsen gjør på norsk.*`,
      { feil: "På polsk snakker de feil rekkefølge, og de glemmer små ord.", rett: "Polsk har friere ordstilling enn norsk og ingen artikler. Den som skriver norsk med polsk som morsmål, kan derfor komme til å sette subjektet før verbet og utelate *en* og *et*." },
      { eks: "Hva kan du slutte om morsmålet til den som har skrevet dette? {en:On Monday was I sick. My brother is 12 year. He is more bigger than me, and he learned me to swim.}", los: ["**Se etter mønsteret i ordstillingen.** {en:On Monday was I} har verbet på andreplass. Det tyder på et V2-språk.", "**Se etter ord som er oversatt direkte.** {en:12 year} følger norsk, der *år* er likt i entall og flertall. {en:He learned me} kommer av at *lære* på norsk dekker både {en:learn} og {en:teach}.", "**Se etter det som ikke kommer fra morsmålet.** {en:More bigger} finnes ikke på norsk heller. Skribenten bruker to engelske regler på én gang, og det gjør også mange som har engelsk som morsmål når de er små.", "**Slutning:** Skribenten er trolig norsk, svensk eller dansk. Han kan mye engelsk, for reglene han bryter, er nettopp de som er vanskelige for oss."] },
      `### Når to språk bor i samme hode

Mange tenker seg at barn som vokser opp med to språk, får halvparten av hvert. Slik er det ikke. Et barn som har tigrinja hjemme og norsk på skolen, har gjerne ordene for mat, slekt og følelser på det ene språket og ordene for brøk og fotosyntese på det andre. Til sammen er det flere ord, ikke færre. Selam kan fortsatt ikke si *fotosyntese* på tigrinja, og hun vet ikke noe norsk ord for den lyden moren lager når noen har kommet for sent.

Den som kan flere språk, vet dessuten noe den som bare kan ett, må få fortalt: at det finnes flere måter å si alt på. Hun har sammenlignet hele livet. Det er derfor målet for VG1 ber deg gjøre det samme, enten du har ett språk eller fire.

En **aksent** er heller ingen feil. Den er lydene fra et annet språk, og den blir ofte værende lenge etter at alle endelsene sitter. Du har sannsynligvis en selv når du snakker engelsk, og det går helt fint.

### Hva gjør avisa?

Oterstraum Avis retter skrivefeil for alle. Odd Brødvik setter nesten aldri komma, og det er det ingen som vet, for Selam setter dem for ham. Hvorfor skulle Marek behandles på en annen måte?

Hun ringte og leste opp hva hun ville endre. Han sa ja til det meste. Så sa han: «Rett det som er galt. Men ikke gjør meg til en annen.» De ble enige om dette:`,
      { f: brev11(MAREK2, { topp: "Leserbrev", hils: "Marek, fiskemottaket", b: 480 }), t: "Brevet slik det ble trykt. Ordstillingen, tida og artiklene er rettet. Setningene, tonen og meningen er hans." },
      { gjor: "Spør noen som kan et annet språk enn deg, om tre ting: Hvordan sier de «Jeg så hunden i går»? Hvor er verbet? Hvordan ser de at det er en bestemt hund? Skriv et avsnitt på 120–150 ord med de tre leddene. Kan du selv flere språk, er du din egen kilde.", navn: "Til mappa" }
    ], oppg: [
      { grad: 1, sp: "Begynn setningene med tidsuttrykket, slik norsk krever: a) Jeg spiste ikke frokost (i dag). b) Vi flytter til Tromsø (neste år).", svar: "a) I dag spiste jeg ikke frokost. b) Neste år flytter vi til Tromsø. Verbet kommer foran subjektet." },
      { grad: 2, sp: "Hvilket trekk ved morsmålet kan ligge bak hver av disse? a) «Jeg har kjøpt sykkel. Er rød.» b) «Hun har lest bok som du ga henne.» Bruk ordene *pronomen* og *bestemthet*.", svar: "a) I språk der verbet har egne endelser for person, kan pronomenet utelates. Derfor mangler *den*. b) I språk uten artikler blir ikke bestemthet vist i ordet. Derfor mangler *boka* / *den boka*." },
      { grad: 3, sp: "Forklar en som lærer norsk, hvorfor det heter «Nå *kommer* bussen», men «Jeg vet at bussen *kommer* nå». Bruk det du kan om helsetning og leddsetning.", svar: "Første setning er en helsetning. Der skal verbet være ledd nummer to, og når *nå* står først, må *bussen* bak verbet. I den andre er «at bussen kommer nå» en leddsetning. Der gjelder ikke V2-regelen, og subjektet står foran verbet. Godt råd: Finn ut om setningen kan stå alene. Kan den det, skal verbet være nummer to." },
      { grad: 4, sp: "Sammenlign norsk med et annet språk på ett punkt du selv velger, for eksempel tall, spørsmål, nekting eller eieform. Bruk oppsettet trekk – eksempler – følge. 100–150 ord.", svar: "For eksempel nekting: På norsk står *ikke* etter verbet i helsetninger: «Jeg sover ikke.» På engelsk trengs som regel et hjelpeverb: {en:I do not sleep}. Den som er vant til norsk, kan derfor finne på å skrive {en:I sleep not}, som ble brukt i eldre engelsk, men ikke nå. Et godt svar har riktige eksempler på begge språk, sier hva forskjellen fører til, og unngår ord som *rar* og *vanskelig*." },
      { grad: 5, sp: "«En avis bør trykke innlegg nøyaktig slik de er skrevet, ellers blir det ikke folkets egen stemme.» Drøft på 200–250 ord. Bruk brevet til Marek og minst ett argument for hver side.", svar: "For: Språket er en del av meningen, og retting kan gjøre alle like. Leseren mister også noe når hun ikke får vite at skribenten skriver på sitt andre språk. Mot: Når alle andre får hjelp med skrivefeilene, blir det en straff å trykke bare noens tekst uretta. Leserne vil se på formen og ikke på innholdet. Nyansering: Retting av regler er noe annet enn å skrive om, og skribenten må få si sitt. En mulig konklusjon: Lik behandling betyr ikke at teksten skal være urørt, men at alle får den samme hjelpen og det samme siste ordet. Du kan også mene at avisa burde trykt begge utgavene, men da må du ta med hva *han* ville." }
    ], antall: [1, 1, 1, 0, 1] },
    { navn: "Ord på reise", ferd: ["l11-sprakmoter"], km: "KM14236", inn: [
      `*Chleb*, skrev Marek. Selam sa det høyt på kontoret, og Magnhild løftet hodet. «Det høyrest ut som *leiv*», sa hun.

Det er det samme ordet. For omkring to tusen år siden hadde folk som snakket urgermansk, et ord for brød som språkforskerne har regnet seg fram til. De skriver det med en stjerne foran, for ingen har sett det skrevet: *\\*hlaibaz*. Det ble arvet i noen språk og lånt inn i andre:`,
      { f: reise10(), t: "Ett gammelt ord i åtte språk. Engelsk, tysk og norsk har arvet det. De slaviske, finske og samiske språkene har lånt det av naboene sine. Det russiske ordet leses omtrent *khljeb*." },
      `Selam la permen med alle de tre navnene ved siden av figuren. *Leipä*: brød på kvensk. *Láibi*: brød på nordsamisk. *Brødvika*. Det stemte bedre enn noen gang. Hun visste nå mer om ordet *brød* enn bakeren på Coop.

### Hvorfor låner vi?

Et ord som er kommet inn fra et annet språk, heter **importord** eller **lånord**. Som regel kommer det sammen med en ting eller en tanke vi ikke hadde fra før, eller fordi noen vi ser opp til, bruker det. Norsk har lånt i alle retninger: *kirke* og *prest* kom med kristendommen, *betale*, *bruke* og *begynne* med handelen med tyskerne i middelalderen, *sjåfør* og *paraply* fra fransk. Prøv å snakke i ett minutt uten lånord. Du kommer ikke forbi *begynne*.

Hva skjer med ordet når det er kommet fram? Det finnes fire mulige skjebner:`,
      { tab: [["Hva skjer?", "Eksempel", "Hva vi vinner og taper"], ["Det blir som det er", "*bacon*, *layout*, *quiz*", "Alle kjenner det igjen, men skrivemåten følger ikke norske mønstre."], ["**Norvagisering**: Det får norsk skrivemåte", "*bureau* → *byrå*, *chauffeur* → *sjåfør*", "Lett å skrive. Virker rart de første årene."], ["**Avløserord**: Det får et norsk ord i stedet", "*hashtag* → *emneknagg*", "Lett å forstå. Men folk må ville bruke det."], ["**Oversettelseslån**: Hver del blir oversatt", "*samvittighet*, etter latin *conscientia*", "Ingen merker at det er lånt."]], t: "Noen ord er på vei nedover i tabellen: *Quiz* kan også skrives *kviss*, og *podcast* er blitt *podkast*." },
      `Vi har også sendt ord fra oss. *Fjord*, *ski* og *slalåm* brukes i mange språk, og *krill* kommer fra norsk.

### To språk på én gang

Når folk møtes ofte, kan de gjøre flere ting enn å låne. Et par ord du trenger:

**Kodeveksling** er å bytte mellom språk i samme samtale, slik mange gjør hjemme. Det krever at man kan begge, for man bytter nesten alltid på steder der setningen tåler det.

**Pidgin** er et enkelt hjelpespråk som oppstår når to grupper uten felles språk må handle eller arbeide sammen. Nord-Norge hadde et eget, **russenorsk**. Det ble brukt i handelen med russiske pomorer fra 1700-tallet og fram til revolusjonen i Russland i 1917. Pomorene kom med mel og dro med fisk. En setning lød slik:

> *Moja vil kopum hos tvoja.*

«Jeg vil kjøpe hos deg.» *Moja* og *tvoja* er russisk, *vil* og *hos* er norsk, og *kopum* er noe midt imellom. Ingen hadde det som morsmål, og ingen gikk på kurs. Det var noen hundre ord, og det holdt til mel og fisk.

**Multietnolekt** er en måte å snakke på som har oppstått blant ungdommer i byområder der mange språk møtes, for eksempel øst i Oslo. Den har ord fra blant annet arabisk, persisk, berbisk, panjabi og urdu, en egen rytme og ofte setninger som «i går jeg gikk ikke på jobben».

Kjenner du igjen ordstillingen? Den ligner på den til Marek, men grunnen er en annen. De fleste som snakker slik, er født i Norge og kan sette verbet på andreplass når de vil. De *velger* det, slik andre velger dialekt når de ringer hjem. Språkforskere kaller det derfor en **stil**. Den viser hvem man hører sammen med.`,
      { feil: "Ungdommene i romanen snakker dårlig norsk fordi foreldrene deres er innvandrere.", rett: "Romanen bruker en multietnolektisk stil, med slanguttrykk fra flere språk og ordstilling som bryter med V2-regelen. Den viser at personene hører sammen, og skiller dem fra de voksne." },
      `### Er norsk i fare?

Noen er bekymret for engelsk. Andre mener at språk alltid har forandret seg, og at vi har overlevd verre. Begge har rett i noe, og det kan hjelpe å skille mellom to ting. At norsk får *nye ord*, er vanlig. Det gjorde vi også da en stor del av ordforrådet kom fra tysk. Noe annet er det når et språk mister *steder det blir brukt*: når ingen lenger skriver om fysikk på norsk, eller når ingen snakker kvensk på butikken. Det heter **domenetap**, og det var det som skjedde med samisk og kvensk i fornorskingstida, bare mye raskere og med vilje.

Selam la merke til én ting til før hun gikk hjem den dagen. Hun skrev de tre ordene under hverandre slik hun hadde lært i februar, *leipä*, *láibi*, *Leaibe-*, og så på bokstavene. De to første passet sammen. Den siste sto liksom litt utenfor. *Gamle navn er fulle av feil*, hadde Elle Marit sagt. Selam skrev «Hvorfor e?» på en lapp og la den i permen.`
    ], oppg: [
      { grad: 1, sp: "Hvilken av de fire skjebnene har ordet fått? a) *tøff* (av engelsk {en:tough}) b) *nettleser* (for {en:browser}) c) *quiz*", svar: "a) Norvagisering. b) Avløserord. c) Det er som det var." },
      { grad: 2, sp: "Forklar forskjellen på *kodeveksling* og *importord* med ett eksempel på hver.", svar: "Et importord er blitt en del av norsk, og alle kan bruke det: «Vi bestilte *pizza*.» Kodeveksling er å skifte mellom to språk i samme samtale: «Jeg må gå nå, {en:see you tomorrow}.» (Eller med et annet språk du kan.)" },
      { grad: 3, sp: "Lag avløserord for to av disse, og si hvorfor de kunne slå an eller ikke: {en:deadline}, {en:spoiler}, {en:cringe}, {en:streak}.", svar: "For eksempel *frist* for {en:deadline} (finnes alt, er kortere og blir brukt) og *røper* for {en:spoiler} (forklarer seg selv, men folk er vant til det engelske). Et avløserord slår lettest an når det er kort, lett å bøye og kommer tidlig." },
      { grad: 4, sp: "Russenorsk og multietnolekt har begge oppstått i språkmøter. Skriv 80–120 ord om hva som er likt, og hva som er helt forskjellig.", svar: "Likt: Begge har ord fra flere språk og regler som skiller seg fra vanlig norsk, og begge ble til fordi folk møttes ofte. Forskjellig: Russenorsk var et hjelpespråk mellom folk som *ikke* hadde et felles språk. Det var enkelt, hadde få ord og ble brukt til handel. De som bruker multietnolekt, har et felles språk, nemlig norsk, og velger stilen for å vise tilhørighet. Den er heller ikke enklere, for brukerne kan bytte fram og tilbake." },
      { grad: 5, sp: "Drøft på 200–250 ord: *Bør norske bedrifter ha norske navn på jobbtitlene sine?* Bruk ordene *domenetap*, *avløserord* og *mottaker*.", svar: "For: Titler som {en:key account manager} sier lite til mange mottakere, og når arbeidslivet går over til engelsk, er det en begynnelse på domenetap. Gode avløserord finnes, for eksempel *kundeansvarlig*. Mot: Bedrifter med ansatte i flere land trenger felles titler, og noen engelske ord er mer presise i faget. Nyansering: Hvem er mottakeren? Internt kan engelsk fungere, men en stillingsannonse i en norsk avis bør kunne forstås av den som leser den. En mulig konklusjon er at norsk bør være det vanlige, og at engelsk må begrunnes. Vurder om du har vist *hvorfor* domenetap er et problem, og ikke bare nevnt ordet." }
    ], antall: [1, 1, 1, 1, 0] },
    { navn: "Nesten det samme", ferd: ["l11-nabosprak"], km: "KM14236", inn: [
      `Norsk, svensk og dansk ligner så mye at vi kan lese hverandre uten å ha lært det. Det er en luksus. En roman, en lov eller en krangel på nett i et av nabolandene er åpen for deg også, helt gratis og uten oversetter. Få folk i verden har det slik med tre land på én gang. Skriftlig er dansk lettest for den som leser bokmål. Muntlig er svensk ofte lettere, for danskene sluker halve ordet.

Les brevet Nymo mente at *alle skjønner*. Finn ut hva Mette og kjæresten gjorde da de kom til Brødvika, og hvordan mannen var:`,
      { f: brev11(METTE.split("\n\nVenlig")[0], { topp: "Fra Danmark", hils: "Venlig hilsen\nMette, Odense", b: 500 }), t: "Leserbrev fra Odense, skrevet på dansk." },
      `De gråt ikke. *At grine* er å le. Mannen var heller ikke rar. *Rar* betyr snill eller hyggelig på dansk. Nymo hadde lest brevet på førti sekunder og trodde det handlet om to som kom gråtende til en underlig gammel mann.

Ord som ser like ut, men betyr noe annet, heter **falske venner**. De er farligere enn ukjente ord, for et ukjent ord slår du opp:`,
      { tab: [["Dansk", "Svensk"], ["*rar*: snill, hyggelig", "*rolig*: morsom"], ["*grine*: le", "*glass*: iskrem"], ["*flink*: snill, vennlig", "*by*: landsby, bygd"], ["*frokost*: lunsj", "*semester*: ferie"], ["*rask*: frisk, ikke syk", "*affär*: butikk"]], t: "*Frokost* på dansk spiser du midt på dagen. Om morgenen spiser du *morgenmad*." },
      `### Lydene bytter plass etter en regel

Ukjente ord kan du ofte regne ut. Dansk har gjerne *b, d, g* der norsk har *p, t, k*: *gribe* – gripe, *bide* – bite, *bage* – bake. Svensk skriver *ä* og *ö*, og har *ll* der vi har *ld* i enkelte ord: *kväll* er kveld. Les høyt når du står fast. Øret kjenner ofte igjen ordet før øyet gjør det. Bøyningen har egne endelser: *flickor*, *pojkar*, *vi skrattade*.

Så er det tallene. Mannen i Brødvika var *halvfems*:`,
      { f: snes10(), t: "Danske tiere fra 50 til 90 er bygd av *snes*, altså tjue. *Halvtreds* er «halvveis til det tredje sneset», på samme måte som *halvannen* er én og en halv." },
      `*Halvfems* er altså nitti. Og 94 sier de baklengs: *fireoghalvfems*. En dansk kasserer sier dette uten å blunke, og du kan alltids svare med å se på kvitteringen. Fra 1957 til 2009 sto det faktisk *femti* på danske femtikronesedler, men folk sa *halvtreds* likevel, og til slutt ga nasjonalbanken seg. Det er en god påminnelse til alle som vil bestemme hvordan andre skal snakke: Folk er ikke så lette å rette på.

### Et opprop på originalspråket

I kapittel 2 leste du slutten av et kampskrift av Elsa Laula (1877–1931), oversatt til norsk. Hun var sørsame og skrev på svensk. Da fikk du en oversetters valg. Her er to av avsnittene slik hun selv skrev dem i 1904:`,
      { les: "Inför lif eller död?", av: "Elsa Laula, 1904. Fra avslutningen", tekst: LAULA },
      `Er det vanskelig, er det ikke fordi det er svensk, men fordi det er *gammelt*. I 1904 hadde svenske verb egen flertallsform i skrift: *vi stå, vi kunna, vi skola, vi hafva*. I dag skriver svenskene *vi står, vi kan, vi ska, vi har*. *Hafva* hadde *f* foran *v*, og *Edra* er *deres*. *Föga* betyr «lite» eller «neppe», og *uträtta* er «utrette».

Legg også merke til hva som *ikke* er gammelt. *Vårt folks framtid ligger i Edra händer* kan leses av enhver norsk tolvåring, 120 år etter og på et annet språk. Det sier noe om språkene, og noe om hvor tydelig hun skrev.`,
      { gjor: "Oversett det danske brevet til nynorsk eller det svenske avsnittet til moderne bokmål. Sammenlign med en annen som har gjort det samme. Hvor valgte dere ulikt? Skriv tre setninger om det vanskeligste valget.", navn: "Til mappa" }
    ], oppg: [
      { grad: 1, sp: "Hva betyr setningene? a) *Vi spiste frokost klokken tolv.* (dansk) b) *Barnen åt glass i byn.* (svensk) c) *Vi har kun tres kroner.* (dansk)", svar: "a) Vi spiste lunsj klokka tolv. b) Barna spiste is i landsbyen. c) Vi har bare seksti kroner." },
      { grad: 2, sp: "Skriv tallene med siffer: *halvtreds, femogtres, otteoghalvfjerds, nioghalvfems*.", svar: "50, 65, 78, 99." },
      { grad: 3, sp: "Oversett de tre første setningene i utdraget fra Elsa Laula til moderne norsk. Behold kraften i dem. Sammenlign så med oversettelsen i kapittel 2: Hvor har du valgt annerledes?", svar: "For eksempel: «Når vi står én og én, kan vi lite eller ingenting utrette. Men vi har én interesse felles, og den må samles og bli en makt. Og innen kort tid skal vi ha en dyktig stab av egne landsmenn som med innsikt, orden og klokskap bringer saken videre fram.» *Landsmenn* kan diskuteres. *Folk av vårt eget* er også en god løsning." },
      { grad: 4, sp: "Svensk har forandret seg siden 1904. Finn tre trekk i utdraget som en svenske ville skrevet annerledes i dag, og si hva slags endring hvert av dem er: skrivemåte, bøying eller ordvalg.", svar: "For eksempel: *hafva* og *blifva* skrives i dag *ha* og *bli* (skrivemåte og form). *Vi stå, vi kunna, vi skola* er blitt *vi står, vi kan, vi ska* (bøying: Verbet har mistet flertallsformen, slik det også har gjort på norsk). *Eder* og *Edra* er i dag *er* og *era* (form), og *föga* er blitt sjelden (ordvalg). Endringene går i samme retning som på norsk: færre bøyningsformer." },
      { grad: 5, sp: "En ung nordmann og en ung danske snakker ofte engelsk sammen. Er det et tap, eller er det bare praktisk? Drøft på 200 ord. Bruk minst ett eksempel fra dette delkapitlet.", svar: "Praktisk: Begge kan engelsk godt, ingen må gjette, og falske venner som *rar* og *grine* gir ingen misforståelser. Tap: Når vi går over til engelsk, møtes begge på et språk de har lært, og ingen får bruke sitt eget. Vi mister også øvelsen, og da blir det vanskeligere neste gang. I tillegg har vi mye felles litteratur og lovverk som vi kan lese uten oversettelse. Nyansering: Det kommer an på situasjonen. Skal dere avtale noe viktig, er det lurt å være sikker. Skal dere bare bli kjent, tåler det litt gjetting. En mulig konklusjon: Begynn på norsk og dansk, snakk litt langsommere, og bytt hvis det ikke går." }
    ], antall: [1, 1, 1, 1, 0] },
    { navn: "Test deg selv: regel nummer sju", km: "KM14236 KM14231 KM14224", inn: [
      `Magnhild la lappen fra februar på bordet. *Kven har bestemt at vi berre trykkjer på norsk?* sto det. Under hadde hun skrevet opp hva avisa faktisk gjorde:`,
      { tab: [["Språk", "Hva vi gjorde", "Begrunnelse vi ga"], ["dansk, svensk", "trykte det som det var", "«Alle skjønner det»"], ["engelsk", "oversatte det", "«Vi kan jo engelsk»"], ["norsk som andrespråk", "sendte det gjerne tilbake", "ingen"], ["samisk", "sendte standardsvar nr. 7", "«Vi trykker bare norsk»"], ["kvensk", "hadde aldri fått noe", "ingen har spurt hvorfor"]], t: "Fem måter å behandle språk på. Bare én av dem sto skrevet noe sted, og den stemte ikke." },
      `«Regelen seier at vi berre trykkjer på norsk», sa Magnhild. «Men vi trykkjer dansk.»

«Det er noe annet», sa Nymo. «Folk forstår dansk.»

«Gjorde du det?» sa Selam. «Hva syntes du om den rare gamle mannen?»

Nymo tenkte seg om en stund. Så ringte han Elle Marit Nilsen på Straumneset skole.

### Hva står på spill?

Elle Marit var ikke så begeistret som de hadde ventet. «Skal dere trykke samisk som pynt?» spurte hun. «Én gang i året, den sjette februar, med flagg ved siden av?» Hun hadde sett det før. Hvis avisa ville ha samisk på side 14, måtte noen kunne *svare* på det, på samisk. En debatt der ingen kan svare, er en plakat.

Det var et bedre argument enn noe redaksjonen hadde kommet på selv. Nymo hadde også et som var verdt å høre på: Redaktøren har ansvaret for alt som står på trykk. Hvordan kan han ta ansvar for noe han ikke kan lese?

«På samme måte som med Marek», sa Selam. «Vi spør.»

Henry Mikkola kom opp trappa for å levere noe, og ble spurt om kvensk siden han likevel sto der. Han sa at han aldri hadde skrevet et brev på kvensk i hele sitt liv. Han hadde bare snakket det. «Men ta Børselv», sa han. «*Pyssyjoki* på kvensk, *Bissojohka* på samisk. Det er samme navnet tre ganger. Du må bare si det høyt og fort nok.»

Selam slo opp stedet etterpå. Det var riktig. I leksikonet sto det i tillegg at første del av *Børselv* trolig er laget av det samiske *bisso*. Hun leste det to ganger. Så et norsk navn kan komme av et samisk, og ikke omvendt. Hun la det i permen, sammen med den lappen om *e*.

### Slik kan du tenke

Oppgavene under blander det du har lært om norsk, andre språk og nabospråk. Når du sammenligner, kan du bruke denne huskelisten:

1. **Sammenlign samme slags ting.** Ordstilling med ordstilling, ikke ordstilling med lyd.
2. **Gi eksempler på begge språk.** Har du bare ett, er det en beskrivelse.
3. **Unngå karakterer.** *Logisk, stygt, enkelt, riktig* sier noe om hva du er vant til.
4. **Se etter virkningen.** Hva må den gjøre som går fra det ene språket til det andre?

Det tredje punktet er vanskeligst. Hver gang du får lyst til å skrive at noe er *rart*, kan du bytte det ut med *annerledes enn på norsk* og se om setningen fortsatt sier noe.

### Avgjørelsen

Den nye regelen sto på trykk fredag 15. mai. Magnhild skrev den, Elle Marit leste gjennom den og strøk ett ord, og Nymo satte navnet sitt under:`,
      { les: "Frå redaksjonen", av: "Oterstraum Avis, 15. mai 2026", tekst: REGEL.replace("**Endra regel på side 14**\n\n", "") },
      `Standardsvar nummer 7 ble tatt ut av permen. Selam fikk lov til å krølle det sammen selv.

Ved siden av regelen sto brevet fra Marek og brevet fra Mette, på hvert sitt språk. Brevet fra Inger sto der ikke. Det lå fortsatt på pulten, for løvet var ikke sprunget helt ut, og det var en avtale.`
    ], oppg: [
      { grad: 1, sp: "Hvilket språk er dette, og hva betyr det? a) *Jag är ledsen att tåget är försenat.* b) *Hvornår spiser I aftensmad?*", svar: "a) Svensk: Jeg er lei meg for at toget er forsinket. (*Ledsen* er en falsk venn.) b) Dansk: Når spiser dere middag? / Når spiser dere kveldsmat?" },
      { grad: 2, sp: "Finn feilen i sammenligningen: «Norsk har V2, mens arabisk skrives fra høyre mot venstre.» Skriv en bedre.", svar: "Den sammenligner ordstilling med skriftretning. Bedre: «I norske helsetninger er det bøyde verbet ledd nummer to, mens standardarabisk ofte har verbet først», eller: «Norsk skrives fra venstre mot høyre, mens arabisk skrives fra høyre mot venstre.»" },
      { grad: 3, sp: "Hva mener Elle Marit når hun sier at en debatt der ingen kan svare, er en plakat? Skriv tre–fire setninger, og bruk ordet *domenetap* eller *forutsetning*.", svar: "For eksempel: Hun mener at samisk bare blir til pynt hvis det står i avisa uten at noen bruker det til å diskutere. En debatt har som forutsetning at noen leser, forstår og svarer. Er samisk bare synlig på merkedager, har det ikke fått tilbake et sted der det blir brukt. Da er domenetapet det samme, det ser bare penere ut." },
      { grad: 4, sp: "Den nye regelen på nynorsk er kort. Finn to ting den sier *ikke*, som du mener burde stått der, og formuler dem i samme stil. Skriv på nynorsk hvis du kan.", svar: "For eksempel: «Redaksjonen må forstå det vi trykkjer. Kan ingen av oss språket, bed vi nokon vi begge stolar på, om hjelp.» og «Den som får svar på samisk, kan svare på samisk.» Andre forslag: hvem som betaler for oversettelser, hvor lange innleggene kan være, og hva som skjer når oversettelsen og originalen ikke stemmer." },
      { grad: 5, sp: "Skriv en kort fagtekst (250–300 ord) med problemstillingen: *Hva kan feil i en tekst fortelle om språkene skribenten kan?* Bruk eksempler fra brevet til Marek, og ett eksempel på hva nordmenn gjør på engelsk. Avslutt med et svar.", svar: "En god tekst har et avsnitt om *overføring* med definisjon, ett om V2 («I fire år jeg bor»), ett om artikler («spurte kollega») og ett om nordmenns engelsk ({en:Yesterday was I …}). Den skiller mellom feil som følger et mønster, og tilfeldige slurvefeil. Den nevner også det som er riktig hos Marek («Nå er det mange»), for det viser at en ny regel er på vei inn. Svaret kan være: «Feil som går igjen, er spor. De viser hvilke regler skribenten har med seg, og hvor langt hun eller han er kommet på vei til de nye.»" }
    ] }
  ],
  sam: ["Norsk har det bøyde verbet på andreplass og bestemthet i endelsen. Ingen av delene er vanlig.", "Feil med et mønster er spor etter et annet språk, ikke slurv.", "Importord kan beholdes, norvagiseres, avløses eller oversettes.", "Pidgin er et hjelpespråk. Multietnolekt er en stil man velger.", "Pass på falske venner i dansk og svensk. *Halvfems* er nitti.", "Sammenlign samme slags trekk, med eksempler på begge språk og uten karakterer."],
  samf: under11(logg11(10), kjede11("Å sammenligne språk", [["Trekk", "for eksempel|ordstilling", BLA11], ["Eksempel 1", "fra det ene|språket", OKER11], ["Eksempel 2", "fra det andre|språket", LIL11], ["Forskjell", "uten å gi|karakter", ROD11], ["Følge", "hva må den|lærende gjøre?", GRO11]])) }]];
}
