/* Norsk VG1, kapittel 3: Å være uenig (l11-argumentasjon, s11-argumenter, l11-saklighet, l11-diskusjon, s11-appell). Oktober.
   Utdraget av Anders Larsen er fra «Fornorskningen i de nuværende skoler i Finmarken» (i Hidle og Otterbech (red.): Fornorskningen i Finmarken, Lutherstiftelsen 1917), med den opprinnelige skrivemåten. Tankestrekene er gjort korte.
   Innlegget fra Nils Eriksen spør om loven allerede her. Ingen i redaksjonen tar det alvorlig før i kapittel 6. */
{
const { under11, kjede11, BLA11, OKER11, ROD11, GRO11, LIL11, GRA11, r11, p11, c11, t11, ark11, boks11, avsn11, merk11, manus11, skilt11, logg11 } = BOKER["norsk-11"].v;

const LARER = `Jeg er samisk, og hele høsten har folk spurt hva jeg mener om skiltet. De blir overrasket når jeg ikke svarer ja med en gang.

Jeg underviser på Straumneset skole. I år har sju samiske elever bedt om å få lære samisk. Fem av dem får det, to timer i uka, på skjerm, av en lærer som sitter 40 mil unna og er flink. De to andre står på en liste, enda loven sier at de har rett til det.

Jeg har ikke noe imot navnet Leaibeluokta. Bestemoren min brukte det. Men et skilt kan en kommune sette opp på en formiddag og vise fram i femti år. En lærer må ha lønn hver måned. Jeg er redd for at skiltet blir det vi får *i stedet*.

Dessuten er det ikke ordføreren som blir stoppet på butikken når skiltet er oppe. Det er ungene våre.

Så ja, sett opp navnet. Men før det opp på samme regning som en stilling.`;
const LARSEN = `Jeg kan her tale av egen erfaring, da jeg har været baade elev og lærer i finnebarneskolen. Jeg kan ikke huske noget av hvad min lærer sa i mine første skoleaar, fordi jeg forstod ham ikke, og dog hørte jeg vistnok ikke til de mindst begavede heller. Utbyttet av skolegangen blev saa bedrøvelig litet. Jeg blev aandelig underernært. […]

Der er i de sidste aar gjort meget for Finmarkens folkeskole. Der er bygget tidsmæssige lokaler, anskaffet bedre undervisningsmidler og inventar. […] Den drivende kraft paa dette omraade har været skoledirektør Thomassen. Han har indlagt sig stor fortjeneste ved sit arbeide for oprettelse av internater. Men hans holdning i fornorskningsspørsmaalene har ikke fundet udelt tilslutning. […]

Ingen sund og sand kultur vil bringe et menneske til at ringeagte sit morsmaal, sit folk og – sig selv. […]

Men skal ikke finnebarnene lære norsk da? Jo, og atter jo. Landets officielle sprog baade vil og skal finnerne lære. Men de bør ikke kjøpe guldet for dyrt. Norsk lærer de vist like saa fort og godt som nu, selv om finsk faar mer plads i skolen.`;
const BUSS = `Hvor mange av dere har løpt fra en film før den var ferdig? (Vent på hendene.)

Jeg har gjort det fem ganger i høst. Ikke fordi filmene var dårlige. Fordi siste buss går 21.05.

Jeg bor 31 kilometer herfra. Jeg er seksten år. Jeg kan ikke kjøre, og jeg kan ikke gå. Så når dere sitter igjen og lurer på hvordan det gikk, sitter jeg på en buss og lurer på det samme.

Jeg vet hva fylket sier. Det er for få som tar den. Og det er sant. I fjor var vi fire i snitt.

Men hvem skal ta en buss som går før det du skal på, er slutt? Du kan ikke telle passasjerene på en buss som kjører for tidlig, og si at ingen vil være med.

Så dette ber jeg om. Flytt den til 22.35. Prøv det til jul. Tell oss da.

Og hvis dere vil hjelpe: Det ligger en liste ved døra. Skriv navnet ditt på vei ut. Skriv også om du bor rett rundt hjørnet. Særlig da.

Så kan jeg en gang få vite hvordan filmen slutter.`;
// Et argument som et hus: tak, vegger og grunnmur. En vegg uten grunnmur er tegnet med stiplet strek
const hus11 = () => ark11(640, 372, p11("M320 14L604 128H36z", BLA11) + t11(320, 82, "Påstand", { s: 17, f: "#fff", v: 500 }) + t11(320, 108, "Ansett en samisklærer, ikke bare sett opp skilt", { s: 18, f: "#fff", v: 700 }) +
  r11(66, 134, 242, 116, OKER11, 3) + t11(187, 160, "Begrunnelse 1", { s: 17, f: "#fff", v: 500 }) + ["Elever får ikke", "opplæringen de har", "rett til"].map((l, i) => t11(187, 186 + i * 23, l, { s: 18, f: "#fff", v: 700 })).join("") +
  r11(332, 134, 242, 116, OKER11, 3) + t11(453, 160, "Begrunnelse 2", { s: 17, f: "#fff", v: 500 }) + ["Skiltet kan bli noe", "de får i stedet", "for læreren"].map((l, i) => t11(453, 186 + i * 23, l, { s: 18, f: "#fff", v: 700 })).join("") +
  r11(66, 256, 242, 96, GRA11, 3) + t11(187, 282, "Belegg", { s: 17, f: "#fff", v: 500 }) + ["Sju har bedt om det.", "To står på liste."].map((l, i) => t11(187, 308 + i * 23, l, { s: 18, f: "#fff", v: 700 })).join("") +
  r11(332, 256, 242, 96, "none", 3, `stroke="${GRA11}" stroke-width="3" stroke-dasharray="8 7"`) + t11(453, 282, "Belegg?", { s: 17, v: 500 }) + ["«Jeg er redd for»", "er en frykt"].map((l, i) => t11(453, 308 + i * 23, l, { s: 18, v: 700 })).join(""), "Et argument tegnet som et hus. Taket er påstanden, veggene er to begrunnelser og grunnmuren er belegg. Under den andre veggen mangler grunnmuren.", 600);

BOKER["norsk-11"].mer = [...(BOKER["norsk-11"].mer || []), () => [{ navn: "Å være uenig", f: skilt11(3), laer: ["å ta et argument fra hverandre og finne det som ikke blir sagt", "å bygge argumenter som tåler et motspørsmål", "å skille mellom skarpt, usaklig og hatefullt", "å lytte, diskutere og holde en appell"],
  inn: [`I oktober kom gipsen av, og innleggene ble lengre. I august hadde folk skrevet om skiltet. Nå skrev de om hverandre.

Selam hadde begynt å kjenne igjen stemmene. Hun visste hvem som alltid begynte med «Nå må noen si det», og hvem som skrev «mange mener» når de mente seg selv. En mann sendte det samme innlegget tre ganger med ulike navn under. Han hadde ikke byttet telefonnummer.

«Folk er så sinte», sa hun.

«Nei», sa Magnhild. Hun prøvde å knytte neven og fikk det nesten til. «Dei er usamde. Det er noko anna. Sinne er det du får når ingen har lært deg å vere usamd.»

Så la hun tre tynne ark på pulten og sa at det ene var det beste innlegget hun hadde fått på lenge, og at det ville gjøre alle misfornøyde.`],
  del: [
    { navn: "Tak, vegger og grunnmur", ferd: ["l11-argumentasjon", "s11-argumenter"], km: "KM14224 KM14226 KM14231", inn: [
      { les: "Gi oss heller en lærer", av: "Elle Marit Nilsen, lærer", tekst: LARER },
      `Er hun for eller imot? Avisa hadde spurt «ja eller nei», og her var et svar som verken var det ene eller det andre. Skal du forstå et slikt innlegg, må du se på hvordan argumentet er bygd.

Tenk på et hus. **Påstanden** er taket, det hun vil at vi skal gå med på. **Begrunnelsene** er veggene som holder det oppe. **Belegget** er grunnmuren: det som viser at begrunnelsen stemmer.`,
      { f: hus11(), t: "Innlegget til Elle Marit Nilsen som et hus. Den venstre veggen står på noe. Den høyre er vanskeligere å vite noe om." },
      `To spørsmål hjelper deg å finne delene, og de samme spørsmålene hjelper deg når du skriver selv:

- **Hvorfor?** Svaret er en begrunnelse.
- **Hvordan vet du det?** Svaret er et belegg.

*Hvorfor bør de ansette en lærer?* Fordi elever ikke får opplæringen de har rett til. *Hvordan vet du det?* Sju har bedt om den, og to står på liste. Den veggen står støtt, og den kan kontrolleres. *Hvorfor er ikke skiltet nok?* Fordi det kan bli noe de får i stedet. *Hvordan vet du det?* Hun vet det ikke. Hun er redd for det. En frykt kan være klok, men den er ikke et belegg, og hun er ærlig nok til å skrive «jeg er redd for».

### Hjemmelen: det ingen sier

Det finnes en del til, og den synes ikke på huset. **Hjemmelen** er tanken som gjør at begrunnelsen peker mot påstanden. Den blir sjelden sagt høyt. Elle Marit forutsetter at en kommune som har gjort *én* ting for samisk språk, kommer til å føle seg ferdig. Er du enig i det, henger argumentet sammen. Er du uenig, faller den høyre veggen, uansett hvor sikre tallene er i den venstre.

Når to mennesker krangler lenge uten å komme noen vei, er det ofte hjemmelen de er uenige om, uten å vite det. Prøv denne setningen: *Dette gjelder bare hvis …* Det som kommer etter, er hjemmelen.`,
      { tab: [["Påstand og belegg", "Dette gjelder bare hvis …"], ["Odd: Et navn er nok, for ambulansen må finne fram.", "… tre navn gjør skiltet vanskeligere å lese."], ["Henry: Navnet skal opp, for det er i bruk.", "… bruk gir et navn rett til å stå på et skilt."], ["En mor: Skiltet kan vente, for skoletaket lekker.", "… kommunen ikke kan gjøre begge deler."]], t: "Tre argumenter fra høsten, og den usagte tanken i hvert av dem." },
      `### En lærer skriver, 1917

Elle Marit var ikke den første læreren som skrev om dette. Selam fant et av de skarpeste argumentene i en over hundre år gammel bok. Anders Larsen (1870–1949) var sjøsame fra Kvænangen, lærer i Finnmark og hadde vært redaktør for den samiske avisa *Sagai Muittalægje*. På denne tida skulle undervisningen foregå på norsk, også for barn som ikke forstod det. Larsen skrev en artikkel om saken i boka *Fornorskningen i Finmarken*.`,
      { les: "Fornorskningen i de nuværende skoler", av: "Anders Larsen, 1917. Utdrag med den opprinnelige skrivemåten", tekst: LARSEN },
      { visste: "I 1917 betydde *finn* same og *finsk* samisk i Finnmark. Det kan forvirre i dag, og ordet er nedsettende i mange sammenhenger. *Fornorskningen* skrives nå *fornorskingen*." },
      `Se på hva Larsen gjør, ett grep om gangen.

**Han har flere slags belegg.** Tidligere i artikkelen regner han ut at omkring 66 prosent av de samiske barna i Finnmark ikke forstod annet enn samisk da de begynte på skolen. Så legger han sin egen erfaring ved siden av. Tallet viser at det gjelder mange. Erfaringen viser hvordan det er. Sammen er de sterkere enn hver for seg.

**Han gir motstanderen det han skal ha.** Skoledirektør Thomassen var en av dem som drev fornorskingen hardest. Likevel begynner Larsen med å si hva han har fått til, og bruker ordet «fortjeneste». Først deretter kommer «Men». En leser som er på skoledirektørens side, har da ingen grunn til å slutte å lese.

**Han tar innvendingen selv.** «Men skal ikke finnebarnene lære norsk da?» Det er nettopp dette motstanderne ville sagt. Han svarer «Jo, og atter jo», og dermed er det ikke lenger det striden står om. Den står om prisen, og om samisk i skolen egentlig er til hinder for norsk.

**Han avslutter med et bilde.** «De bør ikke kjøpe guldet for dyrt.» Norsk er gull. Han sier det rett ut. Men gull kan koste for mye.

### Når du bygger selv

Nå snur vi på det. Du har en mening, og den skal tåle å stå ute om natta. Begynn med å stille de to spørsmålene til deg selv, og ikke gå videre før du har svar.`,
      { eks: "Mening: «Det er teit at kantina stenger klokka to.» Bygg et argument.", los: ["*Påstand, så presis at noen kan si nei:* «Kantina bør være åpen til 15.30 på dager med studietid.»", "*Hvorfor?* «Elever som blir igjen for å jobbe, har ikke noe sted å kjøpe mat.»", "*Hvordan vet du det?* «I uke 41 telte vi elevene som satt igjen etter klokka to. Det var 34 på tirsdag og 29 på torsdag. Nærmeste butikk er to kilometer unna.»", "*Hva vil noen innvende?* «Lengre åpningstid koster lønn.»", "*Svar:* «Det er sant. Derfor foreslår vi to dager i uka og ikke fem, og bare med varer som ikke må lages.»"] },
      `Tellingen i uke 41 tok to dager, og det var den som gjorde meningen til et argument. Du trenger ikke alltid tall. Et eksempel, en regel, et sitat fra en som vet det, eller noe du har sett selv, kan være belegg. Men det må være mulig å spørre «Hvordan vet du det?» uten at du blir stille.

Noen belegg er tynnere enn de ser ut. «Studier viser» uten å si hvilke, er ikke et belegg, men et løfte om et. «Eksperter mener» holder heller ikke. Hvem er de, og hva er de eksperter på? Og «alle vet at» betyr som regel at skribenten ikke gadd å sjekke.`,
      { regel: "Påstand, begrunnelse (hvorfor?), belegg (hvordan vet du det?), innvending og svar. Skriv også ned hjemmelen: Dette gjelder bare hvis …", navn: "Et argument som tåler vær" },
      `### Innvendingen er en gave

Mange lar være å nevne det beste motargumentet, for å slippe å gjøre motstanderen sterkere. Men motstanderen kjenner det alt. Den eneste som blir overrasket, er leseren, og leseren blir mistenksom av at du ikke sa noe.

Når du tar opp innvendingen, så ta den *beste*, og formuler den slik at en motstander ville nikket. Så har du tre måter å svare på:

1. **Den stemmer ikke.** Da må du ha belegg.
2. **Den stemmer, men veier mindre.** Da må du si hva som veier mer, og hvorfor.
3. **Den stemmer, og jeg har tatt hensyn til den.** Da endrer du forslaget ditt litt.

Det tredje svaret er mest undervurdert. Det koster deg et hjørne av taket, men huset blir stående.`,
      { gjor: "Bygg et argument om saken i mappa di, med alle fem delene. Finn minst ett belegg du har skaffet selv, ved å telle, spørre eller måle. Bytt med en medelev, som skal skrive den beste innvendingen de klarer. Svar på den med svar 1, 2 eller 3.", navn: "Til mappa" }
    ], oppg: [
      { grad: 3, sp: "Larsen skriver at Thomassen har «indlagt sig stor fortjeneste». Hva oppnår han med det? Bruk ordene *innrømmelse* og *etos*.", svar: "Det er en innrømmelse: Han gir motparten rett i noe før han kritiserer. Det styrker etosen hans, for leseren ser at han vurderer rettferdig og ikke bare er imot. Når kritikken kommer etter «Men», virker den derfor som en vurdering og ikke som et angrep." },
      { grad: 4, sp: "Finn hjemmelen i dette argumentet: «Skiltet bør bare ha norsk navn, for alle som bor her, forstår norsk.» Begynn med «Dette gjelder bare hvis …», og si om du er enig i hjemmelen.", svar: "«Dette gjelder bare hvis det eneste skiltet skal gjøre, er å bli forstått.» Er du enig i det, holder argumentet. Er du uenig, kan du si at et navn også viser hvem som bor her, og at det derfor ikke er nok at alle forstår det norske. Belegget, at alle forstår norsk, kan være helt riktig i begge tilfeller." },
      { grad: 5, sp: "Skriv et svar til Elle Marit fra en som er *enig* med henne om læreren, men uenig i at skiltet kan bli noe de får i stedet. Bruk alle delene av et argument (120–150 ord).", svar: "Et godt svar begynner med det de er enige om: to elever på liste er to for mange. Så angriper det hjemmelen, ikke tallene: Kanskje gjør et skilt det *vanskeligere* å la være å ansette en lærer, fordi alle som kjører forbi, ser at kommunen har lovet noe. Belegg kan være et sted som fikk skilt først og opplæring etterpå, og hvis du ikke vet om noe slikt sted, må du si at det må undersøkes. Ta med innvendingen «Men hva hvis de bare nøyer seg med skiltet?» og svar på den, for eksempel med at det bør vedtas en frist for begge deler i samme møte." }
    ], antall: [1, 1, 1, 1, 1] },

    { navn: "Skarpt, usaklig, hatefullt", ferd: ["l11-saklighet"], km: "KM14224", inn: [
      `Innlegget til Elle Marit fikk 118 kommentarer på nettsiden på ett døgn. Selam skrev dem ut, for det var lettere å tenke på papir. Så leste hun dem med tre fargeblyanter.

Et argument er **saklig** når det oppfyller to krav. Det må være **relevant**, altså handle om saken, og det må være **holdbart**, altså stemme. En **argumentasjonsfeil** bryter minst ett av kravene, men høres likevel overbevisende ut. Det er derfor feilene lever så lenge. Her er de vanligste, med eksempler fra bunken:`,
      { tab: [["Feil", "Fra kommentarfeltet", "Hva er galt?"], ["Stråmann", "Så nå skal alle tvinges til å snakke samisk?", "Det har ingen foreslått. Han svarer på noe lettere."], ["Skråplan", "Først skiltet, så skolen, og til slutt må vi søke om lov til å bo her.", "Hvert steg må begrunnes. Det første fører ikke av seg selv til det siste."], ["Falskt dilemma", "Enten er du for bygda, eller så er du for skiltet.", "Det finnes flere enn to muligheter."], ["Sirkel\u00adargument", "Ett navn er best, for det er bedre med ett enn med flere.", "Begrunnelsen er påstanden en gang til."], ["Flertalls\u00adargument", "Åtti prosent i en avstemning på nett er imot, så da er det feil.", "At mange mener noe, gjør det ikke riktig. Og hvem stemte?"], ["Forhastet generali\u00adsering", "Naboen min er same, og han bryr seg ikke, så samene bryr seg ikke.", "Én nabo er én nabo."], ["Falsk årsak", "Etter at skiltet kom, er det blitt mer krangling. Altså skaper skilt krangel.", "Etter er ikke det samme som på grunn av."], ["Person\u00adangrep", "Hun er jo lærer, og de skal alltid ha mer.", "Handler om henne, ikke om tallene hennes."], ["Avledning", "Men hva med alle hullene i veien?", "Et annet problem løser ikke dette."]], t: "Ni feil. Kommentarene er skrevet til boka, men du har lest dem før." },
      `### Navnet er ikke nok

Nå har du ni navn å slenge rundt deg. Det er fristende å skrive «stråmann!» og regne saken som vunnet. Da har du gjort en feil selv: At argumentet er dårlig, betyr ikke at påstanden er gal. Det kan finnes et bedre argument for den. Den som avviser en konklusjon bare fordi begrunnelsen er svak, har ikke undersøkt saken, bare setningen.

Si heller hva som er galt, og svar på det personen burde ha sagt. «Ingen har foreslått at noen skal tvinges til å snakke samisk. Men kanskje er du redd for at dette ikke stopper ved et skilt? Da kan vi snakke om det.» Et slikt svar er kortere enn en krangel og vanskeligere å bli sint på.

### Når er det egentlig en feil?

Noen argumenter ligner på feil uten å være det. Her må du tenke:

- **Skråplan** kan være riktig hvis hvert steg er sannsynlig. «Mister vi butikken, mister vi posten som ligger i butikken» er ikke en feil. Det er slik det er.
- **Å vise til person** er relevant hvis personen er selve belegget. Hvis en lege uttaler seg om pasienter hun aldri har møtt, er det greit å spørre hvordan hun vet det. Det er *ikke* greit å skrive at hun har stygg lue.
- **Flertallet** er et godt argument når vi skal bestemme noe sammen, men et dårlig når vi skal finne ut hva som er sant. Kommunestyret kan stemme over hvor skolen skal ligge. Det kan ikke stemme over hvor gammel skolen er.

Spørsmålet er alltid det samme: Hjelper dette leseren å avgjøre *saken*, eller flytter det blikket bort fra den?

### Skarpt er lov

Selam tegnet en strek under en kommentar og viste den til Magnhild. «Dette er noe av det dummeste ordføreren har sagt, og det sier ikke lite.»

«Kan vi la den stå?»

«Kva angrip han? Ho, eller det ho sa?»

Han angrep det hun sa. Kommentaren ble stående. En ytring kan være frekk, sint og urettferdig uten at det er noen grunn til å ta den bort. Ytringsfriheten er vernet av Grunnloven § 100, og den er ikke laget for det alle er enige om.

Men det går en grense. **Straffeloven § 185** gjør det straffbart å true eller forhåne noen, eller å fremme hat, forfølgelse eller ringeakt mot noen, på grunn av blant annet hudfarge, etnisk opprinnelse, religion, seksuell orientering, kjønnsuttrykk eller nedsatt funksjonsevne. Trusler er straffbare uansett hvem de rammer. Det er forskjell på å si at samepolitikken er gal, og å si at samer er mindre verdt.

En avis kan dessuten si nei til mye som er *lovlig*. Ytringsfriheten gir deg rett til å mene noe, men den gir deg ikke rett til plass på side 14.`,
      { f: kjede11("Hvor går grensene?", [["Saklig", "relevant og|holdbart", GRO11], ["Skarpt", "hardt mot|det som er sagt", BLA11], ["Usaklig", "bommer på|saken", OKER11], ["Hatefullt", "rammer folk for|det de er", ROD11]], false), t: "De tre første er det lov å skrive. Avisa velger selv hva den trykker. Det fjerde kan være straffbart." },
      { regel: "Er det relevant, og er det holdbart? Si hva som er galt, og svar på det motparten burde ha sagt. En dårlig begrunnelse gjør ikke påstanden gal.", navn: "Når du møter en argumentasjonsfeil" },
      `### Dine egne feil

De farligste argumentasjonsfeilene er de du gjør selv, for dem legger du ikke merke til. Vi ser lettest feil hos folk vi er uenige med. Prøv derfor dette med et utkast du har skrevet: Bytt ut påstanden med den motsatte, og behold begrunnelsene. Hvis de høres like gode ut, er de ikke gode.

«Skiltet må opp, for det er på tide.» «Skiltet må ned, for det er på tide.» Der ser du det.`,
      { gjor: "Finn et kommentarfelt under en sak du *ikke* er opptatt av. Les tjue kommentarer og sorter dem i saklig, skarpt og usaklig. Skriv ned én argumentasjonsfeil, og formuler det svaret den burde fått. Du trenger ikke sende det.", navn: "Tjue kommentarer" }
    ], oppg: [
      { grad: 2, sp: "«Hvis vi sier ja til dette, kommer det ti nye krav neste uke.» Hvilken argumentasjonsfeil er det? Hva måtte skribenten ha vist for at det *ikke* skulle være en feil?", svar: "Skråplan. Skribenten måtte ha vist hvorfor det ene fører til det andre, for eksempel at kravene alt er meldt, eller at det gikk slik et annet sted i en lignende sak." },
      { grad: 4, sp: "Vurder dette svaret: «Du bruker en stråmann, så du tar feil.» Hva er riktig og hva er galt ved det?", svar: "Det kan være riktig at motparten har brukt en stråmann, og da er *argumentet* ugyldig. Men det følger ikke at *påstanden* er feil. Den kan være riktig av andre grunner. Et bedre svar ville vist hva som ble forvrengt, og så svart på det motparten egentlig er opptatt av." },
      { grad: 5, sp: "Skriv et kort innlegg (80–100 ord) der du med vilje gjør tre argumentasjonsfeil, men skjuler dem så godt du kan. Bytt med en medelev og finn feilene hos hverandre. Hva gjorde dem vanskelige å se?", svar: "Det finnes mange løsninger. Feilene er vanskeligst å se når tonen er rolig, når de står mellom to riktige opplysninger, og når leseren er enig fra før. Det er verdt å merke seg den siste: Vi leser ikke like nøye når vi liker konklusjonen." }
    ], antall: [1, 1, 1, 1, 1] },

    { navn: "Høre etter, og bli hørt", ferd: ["l11-diskusjon", "s11-appell"], km: "KM14224 KM14225 KM14226", inn: [
      `Norskklassen på Oterstraum videregående hadde fått i oppgave å diskutere skiltet. Læreren, Hilde Bakken, hadde satt på opptaker. Ailin og Emre satt på hver sin side av bordet, og de var ikke enige.`,
      { f: manus11([["AILIN", "Navnene er i bruk. Da skal de på skiltet."], ["EMRE", "Så du mener at de som er imot, er rasister."], ["AILIN", "Det sa jeg ikke!"], ["EMRE", "Nei, men du tenkte det."], ["HILDE", "Stopp der. Emre, hva var det hun sa?"], ["EMRE", "(etter en pause) At navn som er i bruk, skal på skiltet."], ["HILDE", "Er du uenig i det?"], ["EMRE", "Nei. Jeg er uenig i at det haster. Jeg tror folk trenger å bli vant til det."], ["AILIN", "Hvor lenge da?"], ["EMRE", "Det vet jeg ikke."], ["AILIN", "Henry har ventet siden 1987."], ["EMRE", "Ja. Ok. Det er lenge."]]), t: "Seksti sekunder fra opptaket. Tre av dem er pausen etter spørsmålet til Hilde." },
      `Se hva som skjer i midten. I begynnelsen svarer Emre på noe Ailin ikke har sagt. Så må han gjenta det hun *faktisk* sa, og da oppdager han at han er enig i halvparten. Først da finner de ut hva de er uenige om. Det var ikke navnet. Det var tida.

### Hva er dere egentlig uenige om?

Folk kan være uenige om fire forskjellige ting, og de må løses på fire forskjellige måter:`,
      { tab: [["Uenighet om", "Eksempel", "Hva hjelper?"], ["fakta", "Er tre linjer farlig for trafikken?", "Finne ut hvordan det er andre steder."], ["verdier", "Er det viktigere å ære det gamle enn å holde det enkelt?", "Si hva som er viktig for deg, og hvorfor."], ["ord", "Hva betyr det at et navn er «i bruk»?", "Bli enige om hva dere mener med ordet."], ["tiltak", "Bør det skje nå eller om to år?", "Se på følgene av hvert valg."]], t: "Blander dere dem, snakker dere forbi hverandre. En verdi kan ikke slås opp, og et faktum kan ikke avgjøres med hva du føler." },
      `### Aktiv lytting

Å lytte er ikke å vente på tur. I en saklig diskusjon har du tre verktøy før du svarer:

- **Oppsummer:** «Hvis jeg forstår deg riktig, mener du at …» Du får vite om du har forstått, og den andre merker at du har hørt etter.
- **Spør:** «Hva mener du med at folk må bli vant til det?» Et oppklarende spørsmål er ikke en felle. Det skal være noe du faktisk lurer på.
- **Innrøm:** «Der har du rett.» Den som aldri gir seg på noe, blir ikke trodd på resten.

Regelen til Hilde var enkel. Ingen fikk si imot før de hadde gjentatt den andres poeng, slik at den andre nikket. Diskusjonen tok dobbelt så lang tid, og de kom fire ganger så langt.

Noen setninger som åpner i stedet for å stenge:

- Jeg er enig i det første, men ikke i det andre, og grunnen er …
- Det finnes et eksempel som taler imot det du sier: …
- Kan vi skille mellom hva vi vet, og hva vi vil?
- Hva måtte du ha fått vite for å skifte mening?

Det siste er kanskje det beste spørsmålet som finnes i en diskusjon. Er svaret «ingenting», diskuterer dere ikke.

### Når det butter

Noen snakker hele tida, og noen sier ingenting. I en faglig diskusjon er det alles ansvar, ikke bare lærerens. Den som har hatt ordet to ganger, kan sende det videre: «Hva tenker du?» Den som ikke har sagt noe, kan begynne med å oppsummere. Det er også et bidrag, og ofte det diskusjonen trenger mest.

Blir det varmt, hjelper det å skrive poenget på et ark i stedet for å si det til hverandre. Da ser dere begge på arket og ikke på den andre. Og hvis du merker at du leter etter et svar som skal *svi*, er det et tegn på at du ikke lenger diskuterer saken. Ta en pause på ett pust. Den føles lang bare for deg.

### Fra diskusjon til appell

En **appell** er noe annet. Her står du alene, du har kort tid, og du vil at noen skal *gjøre* noe når du er ferdig. Emre holdt en i samfunnssalen før en filmkveld i oktober.`,
      { les: "Siste buss", av: "Emre, appell før filmkvelden", tekst: BUSS },
      `Det lå 71 navn på lista da filmen begynte. Appellen varte i under to minutter. Hvorfor virket den?

**Etos først.** Han forteller hvem han er og hva han har opplevd. Ingen er ekspert på siste buss slik han er det.

**Logos i midten.** Han tar tallet til motparten, fire passasjerer i snitt, og gir det rett. Så viser han at tallet ikke betyr det fylket tror.

**Ett klart ønske.** Ikke «vi må få bedre kollektivtilbud», men «flytt den til 22.35, og prøv det til jul».

**Noe å gjøre med det samme.** Lista ligger ved døra. En appell som slutter med «tenk over det», har gitt bort sjansen.

**Patos sist.** Slutten er liten og litt morsom, og den minner om det han begynte med.

### Skriv for øret

Den som leser, kan gå tilbake. Den som hører, kan ikke det. Derfor må en appell skrives annerledes enn et innlegg:`,
      { feil: "«I henhold til fylkeskommunens egne passasjertellinger, som ble gjennomført i løpet av fjoråret, var det gjennomsnittlige antallet reisende på den aktuelle avgangen 4,2, noe som av fylkeskommunen anses som utilstrekkelig.»", rett: "«Jeg vet hva fylket sier. Det er for få som tar den. Og det er sant. I fjor var vi fire i snitt.»" },
      `Forskjellen er ikke bare lengden. Den muntlige versjonen har én opplysning per setning, runde tall, verb i stedet for substantiv og små ord som viser hvor vi er: «jeg vet», «og det er sant», «men». Les alltid et utkast høyt. Der du snubler eller må trekke pusten midt i, der må det deles.

### Samme sak, tre mottakere

Uka etter skulle Emre si det samme til fylkeskommunen. Da kunne han ikke bruke filmen.`,
      { tab: [["Mottaker", "Hva de bryr seg om", "Åpning"], ["Elever", "Å slippe å gå midt i noe", "Hvor mange av dere har løpt fra en film før den var ferdig?"], ["Fylkes\u00adpolitikere", "Penger, og at tilbudet blir brukt", "Dere betaler i dag for en buss som går en time for tidlig."], ["Foreldre", "At ungene kommer trygt hjem", "Når bussen er gått, sitter seksten\u00adåringer på med hvem som helst."]], t: "Grunnen er den samme. Det første ordet i setningen er alltid mottakerens." },
      `### Stemme, blikk og ark

Emre hadde et ark på størrelse med et spillkort. Der sto det sju ord: *film, 21.05, 31 km, fire, 22.35, lista, slutten*. Hele manuset lå hjemme. Leser du fra et fullt ark, ser du ned, og da forsvinner stemmen din i papiret. Har du bare stikkord, må du lage setningene mens du ser på folk, og de blir kortere av det.

Øv på åpningen og avslutningen til du kan dem utenat. Midten klarer seg med stikkord. Snakk saktere enn du har lyst til, og ta pausen etter det viktigste, ikke før.

### Hvor går grensen for å tilpasse seg?

Se på de tre åpningene en gang til. Emre lyver ikke for noen av dem. Alle tre er sanne. Å tilpasse seg mottakeren er å velge *hvilken* sannhet du begynner med. Sier du ting til den ene som du ville nektet for overfor den andre, er det ikke lenger tilpasning.`,
      { regel: "Etos først, logos i midten, patos sist. Én sak, ett ønske, og noe de kan gjøre med det samme. Les den høyt før du holder den.", navn: "En appell på to minutter" },
      { snakk: "Diskuter i grupper på fire: *Bør elever få bestemme mer om hvordan de blir vurdert?* Ingen får svare før de har oppsummert det forrige poenget slik at den andre nikker. Bruk ti minutter. Skriv til slutt ned hva dere var uenige om: fakta, verdier, ord eller tiltak." }
    ], oppg: [
      { grad: 3, sp: "«Skiltet er stygt.» «Nei, det er viktig!» Hva er disse to uenige om? Er de i det hele tatt uenige?", svar: "De er ikke nødvendigvis uenige. Den ene uttaler seg om hvordan skiltet ser ut (smak), den andre om hva det betyr (verdi). Et skilt kan være stygt *og* viktig. De snakker forbi hverandre, og det beste ville vært et oppklarende spørsmål: «Mener du at det ikke bør stå der, eller at det burde sett annerledes ut?»" },
      { grad: 4, sp: "Emre sier «Skriv også om du bor rett rundt hjørnet. Særlig da.» Hvorfor sier han det? Hva gjør det med hans egen etos?", svar: "Han vil ha flest mulig navn, også fra dem som ikke har nytte av bussen selv. En støtte fra en som ikke tjener på saken, veier tyngre hos dem som skal bestemme. Samtidig viser han at han har tenkt på hvem som sitter i salen, og at han vet at han ber noen om en tjeneste. Det gjør ham tillitvekkende." },
      { grad: 5, sp: "Skriv og hold en appell på ett til to minutter om saken i mappa di. Bestem først hvem som hører på, og hva de skal gjøre når du er ferdig. Be en tilhører svare på tre spørsmål: Hva ville jeg? Hvorfor? Hva kan du gjøre?", svar: "Kan tilhøreren svare på alle tre uten å lete, er appellen klar nok. Vanlige grunner til at det svikter: Ønsket kommer for seint eller er for vagt («vi må gjøre noe»), begrunnelsene er for mange, eller avslutningen innfører en ny sak. Fyll gjerne ut et skjema etterpå: etos, logos, patos, ønske, handling, og ett sted du snublet." }
    ], antall: [1, 1, 1, 1, 1] },

    { navn: "Test deg selv: fire innlegg", km: "KM14224 KM14226 KM14227", inn: [
      `Torsdag 16. oktober lå det fire innlegg igjen. Side 14 hadde plass til tre av dem, for de var korte. Her er de slik de kom, unntatt nummer tre.

**1. Nils Eriksen, pensjonist**

> «Oterstraum Avis har siden august spurt oss om ja eller nei til tre navn. Jeg var lensmann her i nitten år, og jeg har aldri sett en avis stille et dummere spørsmål. Har noen av dere lest loven? Har dere i det hele tatt sjekket om det *er* noe å si ja eller nei til? Dere burde skrive mindre og lese mer.»

**2. «Bekymret forelder»**

> «Jeg vil ikke skrive navnet mitt, for jeg har barn på skolen. Men jeg vil si at tonen i denne saken har gått ut over ungene. En gutt i klassen til sønnen min ble spurt om han var *ordentlig* norsk. Han er åtte. Jeg har ingen mening om skiltet. Jeg har en mening om det.»

**3. Avsenderen har skrevet under med fullt navn**

Innlegget begynner med skiltet. Fra tredje setning handler det om samer som gruppe, om hva de «er», og om hva som burde gjøres med dem. Vi gjengir det ikke.

**4. Trine Lund, Straumneset**

> «Ifølge loven koster hvert nye skilt kommunen 200 000 kroner. For de pengene kunne vi hatt varmt vann i svømmehallen.»`,
      { tab: [["Spørsmål", "Hvorfor vi stiller det"], ["Hva påstås, og stemmer det?", "Avisa er ansvarlig for faktafeil også i leserinnlegg."], ["Rammer det noe som er *sagt*, eller noe noen *er*?", "Det skiller skarp kritikk fra hets."], ["Hvorfor vil avsenderen være anonym?", "Navn er regelen. Unntak må begrunnes."], ["Hva skjer med dem det handler om, hvis vi trykker det?", "Vær Varsom-plakaten ber om saklighet og omtanke."]], t: "Listen som hang over pulten til Magnhild." },
      `### Slik kan du tenke

Når en oppgave ber deg vurdere flere tekster, er det lett å rangere dem etter hvor godt du liker dem. Gå heller gjennom de samme spørsmålene for alle fire, og skriv svarene i en tabell. Da oppdager du at det innlegget som irriterer deg mest, kan være det som tåler spørsmålene best, og at et hyggelig innlegg kan inneholde en feil.

Husk også å spørre hva du *ikke* vet. Hvor har Trine Lund tallet sitt fra? Hva mener Nils Eriksen med «loven»? Han sier det ikke, men han stiller et spørsmål som kan undersøkes. Hvorfor har den bekymrede forelderen ikke skrevet hvem som spurte gutten? Kanskje av hensyn til ham, kanskje av frykt. En god redaktør skriver slike spørsmål i margen før hun bestemmer seg, og noen ganger er det svarene på dem som avgjør.

### Avgjørelsen

Nummer 1 ble trykt. Nymo likte det ikke. «Han kaller oss dumme», sa han. «Han kaller *spørsmålet* dumt», sa Selam. Så de trykte det, ord for ord, og var litt stolte av at de tålte det. Det var ingen som leste loven.

Nummer 2 ble trykt uten navn, men redaksjonen visste hvem det var. Selam ringte og spurte om gutten kunne kjennes igjen. De strøk alderen.

Nummer 4 fikk en telefon. «Hvor har du tallet fra?» Fra svogeren. Selam sa at skiltet i Brødvika hadde kostet 38 400 kroner, og at det ikke står noen pris i loven. Trine Lund ble stille, og så sa hun: «Da er det ikke noe innlegg igjen.» Det er sjelden noen sier det så pent.

Nummer 3 ble ikke trykt. Det var ikke vanskelig. Det vanskelige var hva de skulle svare. Selam ville ikke svare i det hele tatt. Magnhild sa at alt skulle i en skuff.`,
      { f: boks11(avsn11(`Vi trykker ikke innlegget ditt. Det handler ikke om skiltet, men om hva du mener at en gruppe mennesker er verdt. Slikt trykker vi ikke, uansett hvem det gjelder.

Har du en mening om skiltet, kan du skrive et nytt innlegg om det. Da leser vi det på samme måte som alle andre.

Selam Habte og Magnhild Øvrebø`), { b: 500 }), t: "Svaret. Selam skrev det sju ganger. De første versjonene var lengre." },
      `Den kvelden gikk hun hjem uten musikk på ørene. Hun hadde vært den eneste i klassen med et navn ingen kunne uttale, og hun visste omtrent hva gutten på åtte hadde svart. Man svarer «ja», og så går man litt fortere.`
    ], oppg: [
      { grad: 1, sp: "Hvilken påstand kommer Trine Lund med, og hvilket belegg har hun?", svar: "Påstanden er at pengene til skilt heller burde gått til svømmehallen. Belegget er at hvert skilt koster 200 000 kroner «ifølge loven». Belegget er feil, og da faller argumentet." },
      { grad: 2, sp: "«Dere burde skrive mindre og lese mer.» Er dette et personangrep, skarp kritikk eller begge deler? Begrunn.", svar: "Det er skarp kritikk av det redaksjonen *gjør*, ikke av hvem de er. Tonen er nedlatende, men poenget er relevant: Han mener at de har stilt et spørsmål uten å undersøke det. Derfor er det ikke et personangrep i betydningen argumentasjonsfeil." },
      { grad: 3, sp: "Hvorfor kan det være riktig å trykke nummer 2 uten navn, når nummer 3 ble avvist selv om det var signert?", svar: "Navn er ikke det som avgjør om noe er saklig. Nummer 2 er anonymt av hensyn til barna, det beskriver noe som har skjedd, og det rammer ingen. Redaksjonen vet hvem avsenderen er. Nummer 3 rammer en gruppe for det den er. At noen er villig til å stå for det med navn, gjør det ikke mindre hatefullt." },
      { grad: 4, sp: "Redaksjonen trykte innlegget til Nils Eriksen og var «litt stolte av at de tålte det». Hva er det de *ikke* gjør? Vurder håndteringen.", svar: "De behandler innlegget som en meningsytring de er rause nok til å slippe til, men de svarer ikke på spørsmålet i det: Har noen lest loven? Han har kommet med en påstand som kan sjekkes, og ingen sjekker den. Å tåle kritikk er ikke det samme som å høre på den. Den hører hjemme både i skuffen *Trykkast* og, kanskje, i *Rettast*." },
      { grad: 5, sp: "Skriv det svaret Selam *først* ville skrevet til nummer 3, og forklar så hvorfor den kortere versjonen er bedre. (Ikke gjengi noe hatefullt.) Bruk begrepene *aptum* og *mottaker*.", svar: "Den første versjonen er kanskje lang og sint og forklarer hvor galt det er å skrive slikt. Det kan være forståelig og sant. Men mottakeren er trolig ute etter nettopp et sterkt svar, og en lang tekst gir ham mye å svare på. Den korte sier hva som er bestemt, hvorfor, og hva som skal til for å bli trykt. Tonen passer til en redaksjon som behandler alle likt, og det gir svaret god aptum. Døra er åpen, men bare for saken." }
    ] }
  ],
  sam: ["Et argument har påstand, begrunnelse og belegg. «Hvorfor?» gir begrunnelsen, «Hvordan vet du det?» gir belegget.", "Hjemmelen er den usagte tanken: Dette gjelder bare hvis …", "Ta opp den beste innvendingen selv, og svar på den.", "Saklig betyr relevant og holdbart. En dårlig begrunnelse gjør ikke påstanden gal.", "Skarpt er lov. Hat mot folk for det de er, er noe annet.", "Finn ut hva dere er uenige om: fakta, verdier, ord eller tiltak.", "En appell har én sak, ett ønske og noe å gjøre med det samme."],
  samf: under11(logg11(3), kjede11("Et argument som tåler vær", [["Påstand", "så presis at|noen kan si nei", BLA11], ["Begrunnelse", "hvorfor?", OKER11], ["Belegg", "hvordan vet|du det?", GRA11], ["Svar", "på den beste|innvendingen", GRO11]])) }]];
}
