/* Musikk 8, kapittel 7: svaret, åpen kveld og oppslag. Hjelperne ligger i musikk-8.js. Her står løsningen på gåten. */
{
const { S, NATT, PAPIR, GUL, ROD, BLA, GRONN, ORA, LILLA, GRA, P, C, E, R, G, TX, strek, fig, seri, inn, instr, nokkel, rommet, sofa, NOKLER, omfang, MIDI, UG, akkL, under, kompN, bassN, sang, O, to, stabel, tomme, skjema, ark, SKRIFT } = BOKER["musikk-8"].v();
const BROTX = "Jeg låste en dør, og jeg gjemte en nøkkel,\njeg trodde at låta var over.\nSå hørte jeg trommene under mitt golv\nog skjønte at ingenting sover.";
const grepene = (inst, l, b = 92) => to(...l.map(a => [F.grep(inst, a), b]));
BOKER["musikk-8"].mer = [...(BOKER["musikk-8"].mer || []), () => [
/* ============================== Kapittel 7 ============================== */
{ navn: "Åpen kveld", f: rommet({ lys: 1, apen: 1, lamper: [[230, 58], [380, 58], [530, 58]], i: [["trommesett", 290, 128, 180, 150], ["elbass", 470, 104, 96, 160], ["gitar", 214, 118, 90, 152], ["mikrofon", 556, 116, 70, 156]], alt: "Rommet i varmt lys med åpen dør, trommesett, bass, gitar og mikrofon" }),
  laer: ["bruke fagkunnskap fra hele boka til å begrunne en konklusjon", "ta en idé hele veien til et ferdig resultat", "prøve ulike uttrykk og forklare valgene dine", "vurdere ditt eget arbeid uten å skryte eller unnskylde deg"],
  inn: [
    `Seks spor, seks navn og én stemme. Har du ikke skrevet ned svaret ditt ennå, er det nå du må gjøre det. Om en halv side er det for sent å si at du visste det hele tida.`,
    { tenk: "Finn fram det du skrev i januar, og det du skrev etter spor 6. Er det samme navn? Hvilket spor fikk deg til å skifte mening, eller til å bli sikker?", svar: "Det finnes ikke noe riktig svar her. Å skifte mening fordi du har lært noe nytt, er et godt tegn." }
  ],
  del: [
  { navn: "Svaret", km: "KM13738 KM13736", oppg: [
    O(1, "Hvilket spor handlet om omfang, og hvilket handlet om tempo og form?", "Spor 1 handlet om omfang, og spor 4 om tempo og form."),
    O(2, "Spor 5 brukte både «tidligst» og «senest». Hva var de to årene?", "Tidligst 1980 («Sámiid ædnan») og senest 1986 (hylla og låsen)."),
    O(3, "Hva hadde skjedd med konklusjonen i spor 4 hvis tempoet på arket var 120 i stedet for 80?", "320 : 120 = 2 minutter og 40 sekunder. Låta hadde sluttet ca. 22.08.40. Med fem minutters gange hadde det fortsatt ikke vært tid nok til bussen 22.12. Sporet hadde altså holdt likevel."),
    O(4, "Hvilket av de seks sporene er svakest alene? Begrunn, og foreslå hvordan det kunne blitt sterkere.", "Mange vil si spor 6: At noen ikke klager, beviser ikke at det er dem som spiller. Hun kunne sovet eller hatt hodetelefoner på. Det blir sterkere når det passer sammen med de fem andre. Andre svar er gode hvis de er begrunnet."),
    O(5, "Komiteen kunne ha hengt opp et kamera og hatt svaret på én dag. Drøft hva de ville ha vunnet og tapt.", "De hadde spart tid. Men de hadde filmet noen som trodde de var alene, og tilliten til dem med nøkkel ville vært borte. De hadde også lært mindre, og låta ville kanskje aldri blitt ferdig.")
  ], inn: [
    `Romkomiteen satt rundt en flyttekasse torsdag 20. mai og gikk gjennom arkene én gang til. Slik så regnestykket deres ut.

**Spor 1: Stemmen.** Melodien i «Under gata» går fra D til E, en oktav og en tone. Det er **14 halvtoner**. Den som skrev den, sier at tonearten passer stemmen. Oddvar har **11 halvtoner** igjen etter sykdommen. Capo flytter melodien, men gjør den ikke smalere. *Oddvar Lie er ute.*

**Spor 2: Bassnotene.** Linja er skrevet i F-nøkkel med to faste b-er, og noen har rettet E til Ess med blyant. Da må man kunne lese det man har skrevet. Farid kan mer om musikk enn de fleste, men han leser ikke noter. *Farid Aziz er ute.*

**Spor 3: Målingen.** 41, 55, 73 og 98 Hz er E, A, D og G: Noen stemte en bass klokka 22.03. Samtidig gikk vifta på 120 Hz uten et eneste hull. Vifta stopper når man slipper sveiva, og den krever begge hender. *Reidar Moen er ute.*

**Spor 4: Kurven.** Ni deler med de rette lengdene er formen til «Under gata»: 80 takter i 80 slag i minuttet er fire minutter. Lyden begynte 22.06 og sluttet 22.10. Fem minutter til holdeplassen gir 22.15. Bussen gikk 22.12, og lappen fra hittegodset viser at trekkspillet til Gunnhild var med den. *Gunnhild Berge er ute.*

**Spor 5: Låtlista.** Samme håndskrift og samme låt. Den nyeste låta er fra 1980, og hylla ble satt opp i september 1986. Lista er altså skrevet mellom 1980 og 1986. Synne ble født i 1983. Hun var to eller tre år da rommet ble stengt. *Synne Dahl er ute.*

**Spor 6: Klagene.** Igjen står én. Hun klager på 41, 42 og 43 desibel, men ikke på 46. De to kveldene det var sterkest hjemme hos henne, var torsdager klokka ti. At noen er stille om noe, beviser ingenting alene. Men skrev hun ikke om lyden fordi hun ikke var hjemme akkurat da, passer alt sammen. Hun var en etasje ned.`,
    { f: fig(640, 214, NOKLER.map((k, i) => { const x = 58 + i * 105, sist = k[0].startsWith("Wen"); return strek(`M${x} 30V46`, S, 3) + nokkel(x, 66, 1, sist ? "#e6554a" : "#c9cdd6", 90) + TX(x, 164, k[0].split(" ")[0], { s: 18, f: "var(--ink)" }) + TX(x, 188, sist ? "spor 6" : "spor " + { Rei: 3, Odd: 1, Far: 2, Gun: 4, Syn: 5 }[k[0].slice(0, 3)], { s: 17, v: 500, f: "var(--ink)" }) + (sist ? "" : strek(`M${x - 44} 158H${x + 44}`, ROD, 3)); }).join("") + R(10, 16, 620, 14, "#7d5a36", 4, 2), "Seks nøkler på rad. Fem navn er strøket over: Reidar, Oddvar, Farid, Gunnhild og Synne. Den røde nøkkelen til Wenche henger igjen"), t: "Fem er strøket. Én nøkkel er igjen." },
    { eks: "Hvor stor feil tåler spor 4? Sett at klokka i måleren gikk ett minutt for fort, og at Gunnhild går til bussen på fire minutter i stedet for fem.", los: ["Lyden begynte da egentlig 22.05 og sluttet 22.09.", "Fire minutters gange: 22.09 + 4 = **22.13**.", "Bussen gikk 22.12. Hun hadde fortsatt kommet for sent, men bare så vidt.", "Sporet tåler begge feilene på en gang. Hadde det bare holdt når *alt* var nøyaktig, burde komiteen ha funnet et spor til."] },
    `### Så spør dere, høflig

Det ville vært lett å stå klare med lommelykt klokka ti. Eirik foreslo det. Borghild så på ham til han sluttet.

I stedet la de låtarket tilbake i gitarkassa, der de hadde funnet det. Under *(ingen ord ennå)* skrev Sanna med blyant:

*«Vi liker låta di. Vi øver på fredager klokka tre. Broa er ledig. Hilsen 8B.»*

Fredag 21. mai klokka 15.04 banket det på ståldøra. Utenfor sto **Wenche Holm** fra etasjen over, med ørepropper i en snor rundt halsen og et ark i hånda.

«Dere spiller verset for sterkt», sa hun. «Hold igjen der. Da kommer refrenget av seg selv.»

### Det som hadde skjedd

Bandet het Kaldt vann. De var fire stykker, og de hadde rommet fra 1982 til 1986. Kåre spilte trommer og kokte kaffe. Wenche spilte bass og skrev låtene. Den siste het «Under gata», og de rakk aldri å gjøre den ferdig. Da rommet ble stengt, manglet broa ord.

Så begynte det å pipe i ørene hennes. Fire år i et betongrom uten teppe og uten propper hadde gjort sitt. Hun solgte bassen. På nøkkelkortet førti år senere svarte hun «ingenting lenger», og det var sant da hun skrev det.

I januar kom det lyd opp gjennom gulvet igjen.

«Den første torsdagen skulle jeg bare se om dere hadde slått av lyset», sa hun. «Så sto det en bass der.»

Hun hadde alltid hatt propper i. Hun hadde alltid skrudd ned. Og hun hadde klaget på klassen fordi hun *visste* hva det kan føre til når ingen sier fra.

«Dere kunne jo bare ha spurt», sa hun.

«Det var det vi gjorde», sa Juni.`,
    { regel: "- Et spor peker sjelden på én. Det **stryker** noen.\n- Sjekk om sporet fortsatt holder hvis du har tatt litt feil.\n- Når bare én mulighet er igjen, spør du. Du anklager ikke.", navn: "Det komiteen lærte" }
  ] },
  { navn: "Fra idé til ferdig resultat", km: "KM13737 KM13732 KM13731", oppg: [
    O(1, "Hva er forskjellen på en skisse og en ferdig låt?", "Skissen er en rask utgave for å høre om ideen virker. Den ferdige låta er øvd, valgt og bestemt."),
    O(2, "Hvorfor bør du endre bare én ting om gangen når du sammenligner to utgaver?", "Ellers vet du ikke hvilken endring som gjorde forskjellen."),
    O(3, "Skriv to utgaver av samme takt: først med mange toner, så med få. Bruk akkorden G i 4/4. Hvilken passer best under en tekst som er viktig? Forklar.", "For eksempel åtte åttedeler mot to halvnoter, med toner fra G–H–D. Den med få toner gir plass til teksten."),
    O(4, "Et band har fem ideer til en slutt og klarer ikke å velge. Lag en metode de kan bruke, og begrunn den.", "For eksempel: Ta opp alle fem, hør dem i tilfeldig rekkefølge dagen etter, la hver skrive hva sluttene *gjør*, og velg den som passer best med det låta handler om. Da vinner ikke den som roper høyest."),
    O(5, "Velg noe du har laget i år. Skriv om ett valg du tok, hva du prøvde i stedet, og hvorfor det ble slik det ble.", "Et godt svar viser minst to utgaver og forklarer valget med hva det gjør i musikken, ikke bare med at det «ble finere».")
  ], inn: [
    `Nå kan dere det meste som trengs for å lage noe eget. Dette er en framgangsmåte som passer for en låt, en beat, en dans eller en hel konsert.

### 1. Idé: begynn med en begrensning

«Lag hva du vil» er en vanskelig oppgave. «Lag noe på åtte takter som låter som et venterom» er lettere. Velg en begrensning først: tre toner, bare lyder fra kjøkkenet, en tekst uten bokstaven *e*, eller en følelse som mangler navn.

Skriv ned eller ta opp *alt* de første ti minuttene. Ikke bedøm noe ennå.

### 2. Skisse: lag det stygt og fort

Bygg den enkleste utgaven som går an å høre på fra start til slutt. Nynn der det mangler tekst. En skisse på et minutt sier mer enn en time med planlegging. Den skal være så dårlig at dere tør å kaste den.

### 3. Prøv ulike uttrykk

Dette er det viktigste steget, og det de fleste hopper over. Lag **to utgaver** av det samme stedet, og endre én ting om gangen:

- samme melodi, men et annet instrument
- samme rytme, men halv styrke
- samme akkorder, men uten trommer
- samme tekst, men sunget en oktav ned

8B prøvde dette med refrenget. Her er sporene deres:`,
    { f: F.mikser({ bpm: 80, spor: [{ navn: "Trommer", tr: { basstromme: "x.....x.x.......", skarptromme: "....x.......x...", hihat: "x.x.x.x.x.x.x.x." } }, { navn: "Bass", n: bassN(UG.refAkk), i: "elbass" }, { navn: "Gitar", n: kompN(UG.refAkk), i: "gitar" }, { navn: "Melodi", n: UG.ref, i: "klarinett" }], paa: ["Trommer", "Bass", "Gitar", "Melodi"] }), t: "♪ På nettsiden kan du skru sporene i refrenget av og på. På papir: Tenk deg at gitaren forsvinner i to takter. Hva hører du da?" },
    { eks: "Hvordan skal broa låte? Bandet prøvde tre utgaver.", los: ["**Utgave 1: alle spiller sterkt.** Det ble som et refreng til. Ingen hørte teksten. *Forkastet.*", "**Utgave 2: bare gitar og stemme.** Fint, men energien døde, og siste refreng kom som et sjokk. *Nesten.*", "**Utgave 3: bass og stemme.** Bassen holder pulsen, og stemmen står alene over. Trommene kommer inn på det siste slaget. *Valgt.*", "Begrunnelsen: Teksten handler om å høre noe gjennom et gulv. Da er det riktig at bassen er det eneste du hører."] },
    `Legg merke til at begrunnelsen henger sammen med *hva låta handler om*. «Vi likte den best» er også en grunn, men den hjelper ikke neste gang dere er uenige.

### 4. Velg, og hold deg til det

Sett en frist for når dere slutter å endre. For 8B var det en uke før. Etter det øvde de på det de hadde, ikke på det de kunne ha hatt. En enkel låt som sitter, er alltid bedre enn en vanskelig som nesten gjør det.

### 5. Gjør det ferdig

Den siste tidelen tar halvparten av tida. Hvordan begynner dere? Hvem teller inn? Hvordan slutter den, og hvem gir tegn? Hvem sier hva mellom låtene? Prøv *hele* framføringen med alt det kjedelige, også å gå på og av.

### 6. Se tilbake

Gjør det innen to dager, mens dere husker. Svar hver for dere først:`,
    { regel: "1. Hva ble slik vi ville, og hva gjorde vi for å få det til?\n2. Hva ble annerledes enn planlagt? Var det bedre eller dårligere?\n3. Hvilket valg ville jeg gjort om igjen?\n4. Hva gjorde en *annen* som hjalp meg?", navn: "Fire spørsmål etterpå" },
    { gjor: "**Planen vår**\n\n1. Begrensningen vår er: ____________________\n2. Det skal vare i: ________ og framføres for: ____________________\n3. Skisse ferdig (dato): ________\n4. To utgaver av dette stedet: ____________________\n5. Slutt på endringer (dato): ________\n6. Hvem gjør hva: ____________________\n7. Hva hvis noen blir syke: ____________________", navn: "Skriv planen i boka di, og fyll den ut" },
    { feil: "Å unnskylde seg før man begynner. «Dette er ikke så bra, altså» får publikum til å lete etter feil. Si tittelen, tell inn og spill. Skjer det en feil, så fortsett. De fleste merker det ikke hvis du ikke forteller det." }
  ] },
  { navn: "Låta blir ferdig", km: "KM13730 KM13732 KM13738", oppg: [
    O(1, "Hvilke to instrumenter eller stemmer er med i starten av broa?", "Bass og stemme."),
    O(2, "Broa er på 8 takter i 80 bpm. Hvor mange sekunder varer den?", "8 · 4 = 32 slag. 32 : 80 = 0,4 minutter = 24 sekunder."),
    O(3, "Hvilke takter i broa begynner med en pause på en halv taktdel? Hva gjør det med teksten?", "Takt 1, 3, 5 og 7. Stemmen kommer inn like etter slaget, så bassen er alene på eneren, og teksten virker mer som tale."),
    O(4, "Måleren viste 94 dB i snitt i de 45 minuttene konserten varte. Var det forsvarlig? Bruk tabellen i 6B og rådene for konserter.", "Ved 95 dB er trygg tid for voksne 1 t 15 min i uka, så 45 minutter er innenfor. Det er under 99 dB, men over 92, så publikum bør få beskjed og tilbud om propper. Barn tåler mindre og bør stå bak eller ha hørselsvern."),
    O(5, "Skriv en tekst til broa som er din egen, med samme rytme. Forklar hva broa di forteller som versene ikke gjør.", "Tell stavelsene linje for linje (12, 9, 11 og 9), og klapp rytmen før du skriver. En god bro ser saken fra et nytt sted, for eksempel fra en annen person eller en annen tid.")
  ], inn: [
    `Arket Wenche hadde med seg den fredagen, var broa. Hun hadde skrevet den torsdag kveld, etter at hun fant hilsenen. Den hadde manglet i førti år og tok tjue minutter.`,
    { les: "Under gata: broa", tekst: BROTX, dikt: true, av: "Tekst og musikk er laget til boka.", f: under("bro", { tr: false }), t: "♪ Hør på nettsiden. Åtte takter mellom refreng 2 og 3. Akkordene er de samme som sto på arket i januar: Em Em C C Am Am D D." },
    `Prøv den sammen med resten. Verset og refrenget står i 1C. Broa ligger lavere enn refrenget i begynnelsen og klatrer mot takt 5. Den slutter på D-akkorden, som vil hjem til G. Der kommer refrenget.

### Hele låta på ett ark

Dette hang på veggen den siste uka. Et slikt **arrangement** sier hvem som spiller, og like tydelig hvem som *ikke* gjør det.`,
    { tab: [["Del", "Takter", "Hvem", "Husk"], ["Intro", "4", "gitar", "svakt, kantslag fra takt 3"], ["Vers 1", "16", "gitar, stemme, basstromme", "hold igjen"], ["Refreng", "8", "alle", "backbeat"], ["Vers 2", "16", "bass kommer inn", "stopp på siste slag"], ["Refreng", "8", "alle", "ekstra stemme over"], ["Bro", "8", "bass og stemme", "trommer inn på siste slag"], ["Refreng", "8 + 8", "alle", "andre gang: publikum synger"], ["Outro", "4", "gitar", "bremse, se på hverandre"]] },
    { gjor: "1. Fordel instrumentene. Mangler dere noe, så syng linja eller spill den på en telefon.\n2. Øv **overgangene** først: siste takt i én del og første takt i den neste. Det er åtte av dem.\n3. Spill hele låta i 70 bpm uten å stoppe. Skriv ned hva som gikk galt.\n4. Spill den i 80. Ta opp, hvis alle er med på det.\n5. Lag deres egen utgave: Endre **to** ting i tabellen, og begrunn endringene.", navn: "Slik gjør dere" },
    `### Fredag 4. juni

Det kom sekstien mennesker. Ravi hadde regnet med førti og måtte sende noen etter melk. På plakaten ved døra sto det: *Lyden kan bli over 92 dB. Ta propper her. De er gratis.* Halvparten tok.

Danselaget åpnet med masurka, og Gunnhild fikk ordføreren til å telle til tre. Farid spilte to plater etter hverandre og ba folk telle takter. Oddvar og koret sang «Den fyrste song», med Oddvar på den dypeste stemmen, elleve halvtoner og ikke én for lite. Reidar holdt en tale om ventilasjon som var bedre enn noen hadde ventet.

Så gikk 8B på. Eirik sang vers 1 en oktav ned. Stemmen holdt. I takt 14 kom han inn et halvt slag for tidlig, og Juni hentet ham uten å se opp.

Før broa la Sanna fra seg bassen. Wenche Holm tok den. Hun hadde musikerpropper i ørene, og hun spilte åtte takter hun hadde skrevet før foreldrene til de fleste i rommet hadde møtt hverandre. Eirik sang. Trommene kom inn på det siste slaget.

Et sted langt bak ropte en eldre mann: «Det var *jeg* som kokte kaffen!»

Måleren viste 94 desibel. Det var applausen som var høyest.

### Etterpå

Kommunen sa ja. Rommet er øvingslokale så lenge Grunnvik ikke trenger det til noe verre. Fem ting ble skrevet på et ark ved døra: Alt skal kunne ut på 72 timer. Det er slutt klokka 21.30. Teppet blir liggende. Alle låner propper. Og på torsdager klokka 22 er rommet opptatt.

Nederst har noen føyd til med blyant: *Bandet søker ny trommis. Erfaring med kaffe er en fordel.*`,
    { tenk: "Les vers 2 i «Under gata» på nytt, nå som du vet hvem som har skrevet den. Hvilke linjer betyr noe annet enn da du leste dem i januar?", svar: "«Noen har glemt en gitar», «Klokka er ti når de låser en dør» og «asfalten lå svart som et lokk over tida» handler om bandet som måtte ut. «Legg øret mot veggen, så hører du nå en bass på den andre sida» blir nesten en innrømmelse. Den som skrev det, bor på den andre sida." }
  ] },
  { navn: "Repertoar: fem stykker til", km: "KM13730 KM13732", oppg: [
    O(1, "Hvilket av de fem stykkene går i tretakt?", "«Scarborough Fair»."),
    O(2, "«Saints» begynner med en opptakt. Hvor mange slag er den på, og på hvilket slag begynner du?", "Tre slag. Du begynner på slag 2."),
    O(3, "Et band spiller «I Dovregubbens hall». De begynner i 80 bpm og slutter i 200. Hvor mange ganger så fort går det til slutt? Hvor lenge varer 16 takter i 4/4 i hvert tempo?", "2,5 ganger så fort. 64 slag varer 48 sekunder i 80 bpm og 19,2 sekunder i 200 bpm."),
    O(4, "Velg to av stykkene, og sett dem etter hverandre i et program. Forklar hvorfor overgangen virker.", "Se på toneart, tempo og stemning. «Scarborough Fair» før «Saints» gir et løft fra rolig moll til rask dur. Omvendt rekkefølge gir ro."),
    O(5, "Lag et program på femten minutter til en skoleavslutning, med stykker fra boka. Regn ut tida, og begrunn rekkefølgen med tempo, styrke og hvem som må flytte seg.", "Et godt program har noe kjent i starten, det roligste i midten og det sikreste til slutt. Pauser og flytting er regnet med, og summen er litt under femten minutter.")
  ], inn: [
    `En konsert er lang når dere bare har fire låter. Synne har derfor et hefte hun kaller *reservehjulet*: stykker som er lette å sette sammen, som tåler nesten alle instrumenter, og som er falt i det fri. Dere kan spille dem hvor som helst, ta dem opp og legge dem ut.

### Fra svakt til vilt

Edvard Grieg skrev «I Dovregubbens hall» til et teaterstykke der hovedpersonen blir jaget av troll. Han brukte nesten bare ett virkemiddel om gangen. Melodien er den samme hele tida, men den blir sterkere, raskere og høyere for hver runde. I et brev fra 1874 klaget Grieg over sin egen musikk til scenen. Den luktet sånn av kukaker og overdreven norskhet, skrev han, at han nesten ikke orket å høre den. Publikum har aldri vært enige.`,
    ...sang("dovregubbens_hall", { deler: [[1, 8]], akk: false, av: "Edvard Grieg, fra «Peer Gynt», 1875 (død 1907). Begynnelsen av temaet, flyttet til a-moll.", t: "♪ Hør på nettsiden. Den øverste tonen glir E – Diss – D, en halvtone om gangen. Det er det som gjør det trollsk.", gjor: "1. Lær de fire første taktene i 60 bpm. Tonene ligger tett, så bruk de samme fingrene hver gang.\n2. Spill hele tre ganger etter hverandre: pp i 80, mf i 120 og ff så fort dere klarer *sammen*.\n3. La ett instrument komme til for hver runde.\n4. Bestem hvem som styrer tempoet. Det kan bare være én." }),
    `### Alle på en gang

«When the Saints Go Marching In» var en spiritual før den ble jazz. I New Orleans spilte band den på vei hjem fra begravelser. Melodien har mye pause på slutten av hver linje, og der er det plass til svar. Det heter **rop og svar**.`,
    ...sang("saints", { t: "♪ Hør på nettsiden. Den har bare fem toner, C, D, E, F og G, og kan spilles uten å flytte hånda.", vers: false, gjor: "1. Halve gruppa spiller melodien. Den andre halvdelen svarer i de lange tonene med tonene i akkorden, for eksempel C–E–G når det står C.\n2. Spill åttedelene i svaret med sving: lang–kort.\n3. Bytt roller i andre runde.\n4. La én om gangen finne på noe eget over fire takter med de samme fem tonene. Ingen teller feil." }),
    `### Når det skal bli stille

«Scarborough Fair» er en gammel engelsk vise der to tidligere kjærester gir hverandre umulige oppgaver. Den ligger i en gammel skala, dorisk, som ligner på moll, men har en lysere sjette tone. Det er tonen **H** i takt 7 som gir den rare, åpne lyden.`,
    ...sang("scarborough_fair", { t: "♪ Hør på nettsiden. Fløyte, gitar og stemme er nok. La pausene være.", gjor: "1. Spill akkordene som brutte akkorder: én tone på hvert åttedelsslag, nedenfra og opp.\n2. Syng med lange linjer. Pust der verselinja slutter, ikke midt i.\n3. Prøv H i takt 7, og så B. Hvilken gjør den til vanlig moll?" }),
    `### Den alle kjenner fra et spill

«Korobeiniki» er en russisk vise om en omreisende selger. Mange kjenner den igjen fra et dataspill med klosser som faller. Den passer til å øve på å øke farten uten å miste taket.`,
    ...sang("korobeiniki", { deler: [[1, 8]], t: "♪ Hør på nettsiden. Bytt mellom to akkorder i begynnelsen: E7 og Am.", gjor: "1. Del melodien i fire biter på to takter. Fire spillere tar én hver, og bitene skal henge sammen som én stemme.\n2. Øk med 10 bpm for hver runde. Den som bommer, begynner neste runde.\n3. Slutt på samme tone, samtidig, på en avtalt lyd." }),
    `### Sett sammen et program

Nå har dere stykker nok til en konsert. Rekkefølgen og tida må også planlegges.`,
    { regel: "- Velg etter **hvem dere er**, ikke etter hva som er vanskeligst.\n- Begynn med noe som sitter. Slutt med det dere er tryggest på.\n- Regn ett minutt mellom låtene. Noen skal alltid flytte en stol.\n- Ha ett stykke i reserve. Det er det dere kommer til å trenge.", navn: "Slik setter du sammen et program" },
    { eks: "8B vil ha masurka (24 takter i 3/4, tre ganger, 138 bpm), to vers av «Scarborough Fair» (17 takter i 3/4, 108 bpm), «Saints» (16 takter i 4/4, tre ganger, 132 bpm) og «Under gata». Hvor lenge varer det?", los: ["**Masurka:** 24 · 3 · 3 = 216 slag. 216 : 138 = 1,57 minutter, omtrent 1 min 34 s.", "**Scarborough Fair:** 17 · 3 · 2 = 102 slag. 102 : 108 = 0,94 minutter, omtrent 57 s.", "**Saints:** 16 · 4 · 3 = 192 slag. 192 : 132 = 1,45 minutter, omtrent 1 min 27 s.", "**Under gata:** 4 minutter, som vi fant i 4B. Musikken varer til sammen omtrent 8 minutter.", "Tre bytter på ett minutt hver gir **11 minutter**. Mer enn en firedel av tida går altså til å flytte seg."] },
    `### Til slutt

«Auld Lang Syne» synges ved nyttår og ved avskjeder i store deler av verden. Tittelen er skotsk og betyr omtrent «for lenge siden». Den passer når noe er over, og ingen har lyst til å gå.`,
    ...sang("auld_lang_syne", { vers: false, b: 760, t: "♪ Hør på nettsiden. Melodien bruker bare fem ulike tonenavn: F, G, A, C og D.", gjor: "1. Syng eller spill første halvdel med bare én stemme og ett instrument.\n2. La alle komme inn i «For auld lang syne».\n3. Finn en annenstemme: Begynn en ters over melodien, og juster der det gnisser.\n4. Hold den siste tonen til den som styrer, lukker hånda." })
  ] },
  { navn: "Å slå opp i", km: "KM13738", oppg: [
    O(1, "Hvilke toner er det i Dm?", "D, F og A."),
    O(2, "Hva heter durtonearten med tre kryss, og hvilke er kryssene?", "A-dur. Fiss, Ciss og Giss."),
    O(3, "Flytt akkordrekka G – Em – C – D til D-dur.", "D – Hm – G – A."),
    O(4, "Et stykke er merket *Andante, p*, og slutter med *rit.* og *f*. Beskriv med vanlige ord hvordan det skal spilles.", "Rolig, i gangfart, og svakt. Mot slutten bremser det og blir sterkt."),
    O(5, "Lag ditt eget oppslagsark på én side for det instrumentet du spiller mest. Hva tok du med, hva lot du være, og hvorfor?", "Et godt ark har det du faktisk slår opp: grep eller tonenavn, de tre–fire vanligste akkordene i to tonearter og ett godt råd om øving.")
  ], inn: [
    `Disse sidene er til å bla i. Du trenger ikke å kunne dem utenat. Du trenger å vite at de er her.

### Tonene

**G-nøkkel.** Linjene nedenfra: E, G, H, D, F. Mellomrommene: F, A, C, E. **F-nøkkel.** Linjene nedenfra: G, H, D, F, A. Mellomrommene: A, C, E, G.`,
    { f: stabel(F.noter("C4 D4 E4 F4 G4 A4 B4 C5 D5 E5 F5 G5", { navn: true, b: 560 }), F.noter("E2 F2 G2 A2 B2 C3 D3 E3 F3 G3 A3 B3", { nokkel: "f", navn: true, b: 560 })), t: "Øverst G-nøkkel fra C til G. Nederst F-nøkkel fra bassens dypeste E. En elbass klinger en oktav dypere enn den skrives. Slik er det på vanlige bassnoter, og slik er det i denne boka." },
    `### Fortegn og akkorder

De tre viktigste akkordene i en durtoneart er på første, fjerde og femte trinn. Den femte er dominanten. Mollakkorden på sjette trinn er nesten alltid med.`,
    { tab: [["Dur", "Fortegn", "1., 4. og 5. trinn", "Moll"], ["C", "ingen", "C F G", "Am"], ["G", "Fiss", "G C D", "Em"], ["D", "Fiss, Ciss", "D G A", "Hm"], ["A", "Fiss, Ciss, Giss", "A D E", "Fissm"], ["F", "B", "F B C", "Dm"], ["B", "B, Ess", "B Ess F", "Gm"], ["Ess", "B, Ess, Ass", "Ess Ass B", "Cm"]], t: "Molltonearten i siste kolonne har de samme faste fortegnene som durtonearten i den første." },
    `**Slik bygger du en akkord.** Tell halvtoner fra grunntonen. Dur: 4 opp og så 3 til. Moll: 3 opp og så 4 til. Powerakkord: 7 opp. Septimakkord (som G7): dur og så 3 til. Er E den dypeste tonen i en C-akkord, er den i 1. omvending. Er G dypest, er den i 2. omvending.

**Slik flytter du en låt.** Finn hvor mange halvtoner det er fra den gamle grunntonen til den nye. Flytt *alle* akkordene like langt. Dur forblir dur, og moll forblir moll. Sjekk den siste akkorden: Den skal ha samme navn som den nye tonearten.`,
    { eks: "Flytt Am – F – C – G slik at den begynner på Em.", los: ["Fra A opp til E: B, H, C, Ciss, D, Diss, E. Det er 7 halvtoner.", "F opp 7: Fiss, G, Giss, A, B, H, **C**. C opp 7 er **G**. G opp 7 er **D**.", "Svaret er **Em – C – G – D**. Moll er fortsatt moll, og resten er dur.", "Sjekk i tabellen: Am hører til C-dur, og Em hører til G-dur. Fra C til G er det også 7 opp."] },
    `### Grep på gitar`,
    { f: grepene("gitar", ["C", "G", "D", "A", "E", "F", "Am", "Em", "Dm", "G7", "E7", "A7"], 96), t: "Ring er åpen streng. Kryss betyr at strengen ikke skal klinge." },
    `### Grep på ukulele`,
    { f: grepene("ukulele", ["C", "G", "D", "A", "F", "Am", "Em", "Dm", "G7"], 82), t: "Ukulelen stemmes G – C – E – A." },
    `### Noteverdier og takt

Hel note er fire slag, halvnote to, fjerdedel ett, åttedel et halvt og sekstendedel et kvart. Et punkt legger til halvparten av verdien. En bue mellom to like toner binder dem sammen til én. En triol er tre like toner på plassen til to.

Det øverste tallet i taktarten sier hvor mange det er i takten, og det nederste hvilken noteverdi du teller. I 6/8 er det seks åttedeler, men du kjenner to store slag.

### Ord i noter

**Styrke, fra svakest til sterkest:** *pp* svært svakt, *p* svakt, *mp* nokså svakt, *mf* nokså sterkt, *f* sterkt, *ff* svært sterkt. *Crescendo* er gradvis sterkere. *Diminuendo* er gradvis svakere.

**Tempo, fra langsomt til raskt:** *largo* bredt og langsomt, *adagio* rolig, *andante* i gangfart, *moderato* middels, *allegro* raskt, *presto* svært raskt. *Ritardando* (rit.) betyr at det bremser, og *accelerando* at det går fortere. *A tempo* betyr tilbake til vanlig fart. En *fermate* er en stopp der du holder tonen så lenge det føles riktig.

**Spillemåte:** *staccato* kort og adskilt, *legato* bundet.

### Trommemønstre i 16 ruter`,
    { tab: [["Stil", "Basstromme", "Skarptromme", "Hi-hat"], ["Rock", "1, 9, 11", "5, 13", "annenhver rute"], ["Disco", "1, 5, 9, 13", "5, 13", "3, 7, 11, 15"], ["Reggae", "9", "9 (kantslag)", "annenhver rute"], ["Punk", "1, 7, 9, 11", "5, 13", "annenhver, raskt"], ["Half-time", "1, 7", "9", "annenhver rute"], ["Under gata", "1, 7, 9", "5, 13", "annenhver rute"]] },
    `### Regnestykker du trenger

- **Lengden på en låt i minutter:** takter · slag i takten : bpm.
- **Oktav opp:** frekvensen ganget med 2. **Oktav ned:** delt på 2.
- **Overtonene:** grunntonen ganget med 2, 3, 4, 5 …
- **Trygg tid:** 80 dB i 40 timer i uka for voksne. Halver tida for hver tredje desibel opp.
- **I det fri:** dødsåret pluss 70, og så fra 1. januar året etter.

### Når noe ikke virker

**Gitaren er sur:** Stem på nytt, og sjekk at capoen ligger rett bak båndet. **Det kommer ingen lyd:** Følg kabelen fra den ene enden til den andre. Det er kabelen. **Det hyler:** Mikrofonen hører høyttaleren. Flytt mikrofonen *bak* høyttaleren, eller skru ned. **Bandet drar fra hverandre:** Alle ser på trommisen, og trommisen spiller mindre. **Ingen er enige:** Ta en pause, spis noe og prøv begge deler.`
  ] }
  ],
  sam: ["Spor stryker muligheter. Når bare én er igjen, spør du.", "Fra idé til resultat: begrensning, skisse, to utgaver, valg, øving, framføring og et blikk tilbake.", "Begrunn valgene dine med hva de gjør i musikken, og med hva den handler om.", "Et arrangement sier også hvem som ikke skal spille.", "Øv overgangene. Ikke unnskyld deg. Tell inn."]
}
]];
}
