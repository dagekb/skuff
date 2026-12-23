/* Norsk 8, kapittel 3: personskildring, unges liv i tekster, ordklasser, å skrive en novelle selv. Se norsk-8.js for rammen rundt. */
{
const { NATT, AMB, GUL8, ROD8, BLA8, GRO8, LIL8, ORA8, GRA8, PAP8, BLK8, nn, p8, r8, c8, t8, ark8, skilt8, boks8, rapport, ramme8, merk8, setn8, lapper8 } = BOKER["norsk-8"].v;

const DAMA = `Hun går på ved Kaia klokka 22.40, før motoren er varm. Hun sier «god kveld» til sjåføren, og han sier at sete tre er ledig, enda alle setene er ledige.

Den grå kåpa er knept helt opp i halsen. På fanget har hun en liten bok og en gul blyant, så kort at hun må holde den med to fingre. Folk går på, og folk går av. De har fester og vakter og noen å dra hjem til. Hun nikker til dem. Det er ikke mange som nikker tilbake.

Ute glir byen forbi med lys i vinduene. På Vendeplassen er hun den eneste som er igjen. Sjåføren drikker kaffen sin, og hun ser ut i mørket. Så kjører de tilbake dit de begynte, og hun er like langt.

Slik holder hun på hver eneste fredag, tre runder på rad. Hun er så ensom at hun heller kjører buss i ring enn å gå hjem til et hus der ingen venter.

Neste gang du ser henne: Si hei.`;
const BREV63 = `Kjære Arne!

Nå har jeg vært hos doktorens i tre uker, og jeg har eget værelse. Det er like bredt som senga og så langt at jeg kan åpne døra hvis jeg står på kne i den. Men det er mitt.

Jeg står opp klokka seks og tenner i ovnen, og så er det frokost, gulv, middag og unger. Lønna er kost og losji og noen kroner i måneden. Dem sender jeg hjem.

Du spurte om realskolen. Læreren gikk helt hjem til oss for å si at jeg burde få gå. Han sa at jeg var den beste i regning han hadde hatt. Far takket for det. Da læreren var gått, sa han at det var synd å kaste bort skole på en som likevel skal gifte seg. Mor sa at det ikke var noe å gråte for. Så gikk hun ut i vaskekjelleren og gråt.

Jeg er ikke lei meg. Jeg regner når jeg vasker trappa. Den har 19 trinn, og jeg vasker den to ganger om dagen, seks dager i uka. Det blir 228 trinn. Hvert trinn er 17 centimeter. Fortsetter jeg slik, har jeg vasket meg høyere enn Galdhøpiggen før jul neste år.

Fruen er snill. Hun sier at jeg må få en venninne. Jeg sier at jeg har så mange fra før.

Skriv snart. Og si hvor du er, så jeg kan finne det på globusen når jeg tørker støv av den.

Hilsen Borghild`;

/* Bussen sett ovenfra: setene, dørene og sete 3 */
const setekart8 = () => { const sete = (x, y, f = "color-mix(in srgb,var(--ink) 14%,var(--kort))", n = "") => r8(x, y, 34, 30, f, 6, `stroke="var(--ink)" stroke-width="2"`) + (n ? t8(x + 17, y + 21, n, { s: 18, v: 700, f: f === ROD8 ? "#fff" : "var(--ink)" }) : ""); let u = r8(10, 40, 620, 150, "var(--kort)", 22, `stroke="var(--ink)" stroke-width="3"`); for (let i = 0; i < 11; i++) { const x = 540 - i * 46; if (i > 0) u += sete(x - 40, 52) ; if (i > 0 && i !== 6 && i !== 7) u += sete(x - 40, 148, i === 3 ? ROD8 : undefined, i === 3 ? "3" : ""); } return ark8(640, 236, u + r8(568, 184, 44, 12, GUL8, 2, `stroke="var(--ink)" stroke-width="2"`) + r8(224, 184, 70, 12, GUL8, 2, `stroke="var(--ink)" stroke-width="2"`) + c8(590, 78, 13, "none", `stroke="var(--ink)" stroke-width="4"`) + t8(590, 222, "dør", { s: 18 }) + t8(259, 222, "dør", { s: 18 }) + t8(560, 26, "sjåfør", { s: 18 }) + t8(379, 222, "sete 3", { s: 18, f: ROD8, v: 700 }), "Bussen sett ovenfra. Sete 3 er merket. Det ligger mellom døra foran og døra midt i bussen.", 600); };

const kapittel3 = { navn: "Sete 3", f: skilt8(3), laer: ["å se hvordan en forfatter viser hvem en person er", "å skille mellom det du ser, og det du tror", "å lese tekster om å være ung, fra i dag og fra før", "å bestemme ordklassen ut fra setningen", "å skrive en novelle og gjøre den bedre"],
  inn: [`Alle på N8 vet hvem Borghild Strand er, og ingen vet noe om henne. Hun er 78 år. Hver fredag går hun på ved Kaia og setter seg i sete 3, og ifølge Oddgeir går hun ikke av igjen før han låser bussen klokka fem på to. Tre runder. Seksognitti kilometer. Han har aldri spurt hvorfor. «Ho betaler for seg», sier han.

Redaksjonen trengte noe til den tredje ramma. Emine og Jakob satte seg to seter bak henne en fredagskveld og skrev ned det de så. Fredag 1. oktober hang teksten i bussen.`],
  del: [
    { navn: "Det vi ser, og det vi tror", ferd: ["l8-personskildring"], km: "KM14193 KM14192", inn: [
      { les: "Dama som kjører i ring", av: "Emine Yılmaz og Jakob Nes. Ramme 3", tekst: DAMA },
      `Det er et godt portrett. Vi ser kåpa, blyanten og måten hun holder den på. En **personskildring** er en tekst, eller en del av en tekst, som lar oss bli kjent med en person, og den kan gjøres på to måter:

- **Direkte** skildring: Fortelleren *sier* hvordan personen er. *Hun er så ensom …*
- **Indirekte** skildring: Fortelleren *viser* det, og leseren må trekke slutningen selv. *Den grå kåpa er knept helt opp i halsen.*

Direkte skildring er rask og klar. Indirekte skildring tar mer plass, men den sitter bedre, for du tror mer på det du har funnet ut selv.

### Fire steder å lete

Når en forfatter viser oss en person indirekte, ligger sporene som regel på ett av fire steder:`,
      { tab: [["Se etter", "I portrettet", "I «Tøfler» (kap. 2)"], ["hva personen **gjør**", "nikker til alle", "flytter posen så Jonas kan sitte"], ["hva hen **sier**", "«god kveld»", "«Det var hun som kunne brøk.»"], ["hva hen **har** rundt seg", "bok, kort blyant, kåpe", "posen med tøflene"], ["hva **andre** gjør", "Sjåføren holder av setet.", "Sjåføren lar ham slippe å betale."]] },
      `Særlig verdt å merke seg er steder der **ord og handling ikke stemmer overens**. Sier noen «jeg er ikke sint» og smeller med døra, tror vi på døra. Slike sprekker er ofte det viktigste i teksten.

### Det Borghild sa

Hun leste teksten stående mens bussen kjørte fra Sykehuset til Torget. Hun leste den ordentlig. Så satte hun seg, åpnet boka si og sa, uten å se på dem:

> Dette er fint skrevet. Men det er ikke meg.

Jakob ble rød. Emine spurte hva som var feil. «Dere har sett alt sammen riktig», sa Borghild. «Dere har bare lagt det sammen feil.» Så stoppet bussen på Torget, det gikk på seks stykker, og hun hadde ikke tid til å snakke mer.

De tok ned teksten samme kveld. Halvard ba dem gjøre én ting før de kastet den: strekke en linje midt på et ark og sortere hver setning. På den ene siden det de hadde *sett*. På den andre det de hadde *lagt til*.`,
      { tab: [["Det vi så", "Det vi la til"], ["Hun går på 22.40 og setter seg i sete 3.", "at hun ikke har noe annet å gjøre"], ["Hun nikker til folk.", "at hun håper at de skal nikke tilbake"], ["Hun blir sittende på Vendeplassen.", "at hun er «like langt»"], ["Hun har en liten bok og en kort blyant.", "ingenting. Vi skrev det bare opp."]], t: "Den siste raden var det Jakob som la merke til." },
      `Det er slik vi leser mennesker også. Vi ser noe, og før vi vet ordet av det har vi laget en forklaring. En **observasjon** er det du kan se eller høre. En **tolkning** er det du mener at det betyr. Du kan ikke la være å tolke, og du skal ikke la være når du leser litteratur. Men du bør vite hvilken av de to du holder på med.`,
      { f: setekart8(), t: "Jakob tegnet bussen for å finne ut hva man ser fra sete 3. «Dørene», skrev han under. «Begge to.»" },
      `### Flat eller rund

En person i en tekst er **flat** når hen bare har én egenskap: den sure naboen, den snille bestemoren. En **rund** person har flere sider og kan overraske oss. Flate personer er ikke alltid en feil. Den som bare skal selge en billett i en novelle, trenger ikke noen barndom. Men hovedpersonen bør være rund, og et ekte menneske er det alltid. Borghild i ramma var flat. Hun var bare ensom.`,
      { eks: "Hva får vi vite om Ingrid her, og hvordan?\n«Ingrid kom inn, så på det dekkede bordet og på klokka. ‘Så koselig’, sa hun og ble stående med jakka på.»", los: ["Finn det hun **sier**: «Så koselig». Det er vennlig.", "Finn det hun **gjør**: Hun ser på klokka og blir stående med jakka på. Det gjør man når man ikke har tenkt å bli.", "Ord og handling spriker. Da stoler vi mest på handlingen: Hun har dårlig tid, eller hun vil ikke være der.", "Skill det du vet, fra det du gjetter: Vi *ser* at hun ikke tar av jakka. Hvorfor kan vi bare gjette på, og en god leser lar flere forklaringer stå åpne."] },
      { regel: "- **Direkte**: Teksten sier hvordan personen er.\n- **Indirekte**: Teksten viser det gjennom handlinger, ord, ting og andres reaksjoner.\n- **Observasjon**: det du ser. **Tolkning**: det du mener at det betyr.\n- Skriver du om et ekte menneske, så spør hen først, og vis teksten før andre får se den.", navn: "Husk" },
      { feil: "Teksten sier at Borghild er trist, for hun sitter alene.", rett: "Teksten viser at hun sitter alene, nikker til folk og skriver i en bok. Jakob og Emine tolker det som ensomhet.\n\nÅ være alene og å være ensom er to forskjellige ting." },
      { tenk: "«Det er ikke meg», sa Borghild. Kan en skildring være god og likevel feil? Hva er forskjellen på å dikte om Jonas i «Tøfler» og å dikte om Borghild?", svar: "Språket kan være godt selv om innholdet er feil. Jonas finnes ikke, så ingenting kan være usant om ham. Borghild finnes, folk på bussen kjenner henne igjen, og hun må leve med det som henger der. Når teksten handler om en virkelig person, må det stemme, og hun må ha sagt ja." }
    ], oppg: [
      { grad: 1, sp: "Direkte eller indirekte skildring?\na) Oddgeir var en tålmodig mann.\nb) Oddgeir ventet til hun hadde funnet riktig lomme, og så til hun hadde funnet riktig kort.\nc) Læreren var streng, men rettferdig.", svar: "a) Direkte. b) Indirekte. c) Direkte." },
      { grad: 2, sp: "Hva kan vi tolke ut av disse observasjonene? Gi to mulige forklaringer til hver.\na) En gutt står på busstoppet med to sekker.\nb) En kvinne ler høyt og ser seg rundt med det samme.", svar: "For eksempel: a) Han bærer for en venn. Han skal bort for helga. b) Hun sjekker om andre også lo. Hun er flau over at hun lo så høyt. Poenget er at samme observasjon tåler flere tolkninger." },
      { grad: 3, sp: "Skriv en indirekte skildring på fire–seks setninger av en oppdiktet person som er *gjerrig*, *stolt* eller *redd for å bli forstyrret*. Du kan ikke bruke ordet selv. La en annen gjette hva personen er.", svar: "For eksempel, om en gjerrig: «Onkel Rolf hadde med seg tepose da de møttes på kafé. Han ba om en kopp varmt vann. Da han var ferdig, la han teposen i en plastboks.» Bruk minst to av de fire stedene: gjør, sier, har, andre." },
      { grad: 4, sp: "Finn tre setninger i «Dama som kjører i ring» som ser ut som observasjoner, men som er tolkninger. Skriv dem om slik at bare det man kan se, står igjen.", svar: "For eksempel: «De har fester og vakter og noen å dra hjem til» blir «Noen har på seg finklær, og noen har arbeidstøy». «… og hun er like langt» blir «Så kjører de tilbake til Kaia». «Et hus der ingen venter» må strykes helt, for det har de aldri sett." },
      { grad: 5, sp: "Emine og Jakob tok ned teksten. Var det riktig? Noen vil si at en skribent må få tolke fritt, og at Borghild selv sa at det var fint skrevet. Skriv et svar på åtte–tolv setninger der begge synene kommer fram, og avslutt med hva du mener.", svar: "Et godt svar har med minst ett ordentlig argument for hver side: Skribenter må få tolke, og teksten var vennlig ment. Men hun er en privatperson, hun kan kjennes igjen, og teksten slo fast noe som ikke var sjekket. Konklusjonen kan gå begge veier. Det finnes også en mellomting: å spørre henne og skrive teksten på nytt." }
    ], antall: [1, 1, 1, 0, 0] },
    { navn: "Å være fjorten", ferd: ["l8-ungdom"], km: "KM14198 KM14193", inn: [
      `Den neste fredagen hadde Borghild med seg en konvolutt. «Dere ville vite hvem jeg er», sa hun. «Da får dere begynne med begynnelsen.» I konvolutten lå et brev hun hadde skrevet til broren sin da hun var fjorten. Han var på sjøen og tok vare på det.`,
      { les: "Et brev fra 1963", av: "Borghild, 14 år, september 1963. Den obligatoriske skolen var sju år de fleste steder, og mange begynte i arbeid etterpå. Realskolen var frivillig og ga videre utdanning.", tekst: BREV63 },
      `Tekster om å være ung finnes i alle sjangre: romaner, dagbøker, brev, spørrespalter, sanger, aviser og filmer. De ligner på hverandre på tvers av tidene, for mye av det samme står på spill: å **høre til**, å bli **selvstendig** og å finne ut **hvem man er**.

Når du leser en slik tekst, kommer du langt med tre spørsmål:

1. Hva **vil** personen?
2. Hva **hindrer** hen?
3. Hva er det ingen **sier høyt**?`,
      { f: F.flyt(["Borghild vil på realskolen.", "Faren mener skole er bortkastet på ei jente.", "Hun skriver at hun ikke er lei seg."]), t: "Det tredje feltet er det viktigste. Hvorfor skriver hun det?" },
      `Hun skriver det kanskje for at broren ikke skal bekymre seg. Kanskje skriver hun det for å tro det selv. Uansett får vi vite det motsatte: Den som ikke er lei seg, regner ikke ut hvor høyt hun har vasket.

### Det som er annerledes, og det som ikke er det

Mye i brevet er borte. Fjortenåringer har ikke huspost lenger, og alle har rett til videregående opplæring. Men å bli møtt med feil forventninger er ikke gått ut på dato. Les denne teksten, som er skrevet 64 år senere:`,
      { les: "Tirsdag", av: "Fra dagboka til Live Sætre. Hun har sagt ja til at den trykkes her, men først etter jul.", tekst: `Norsk i tredje time. Jeg sa «jeg» 41 ganger i løpet av dagen. Jeg telte, for å ha noe å tenke på.

I Fyresdal sa jeg aldri «jeg». Der sa jeg «eg», og det var ingen som hørte det. Her hører alle det. Den første dagen var det en som sa: «Åh, si noe mer!» Det var ikke stygt ment. Han smilte. Men da fant jeg ut at jeg kunne velge om jeg skulle være hun med dialekten eller bare hun nye. På skjemaet fra skolen krysset jeg av for bokmål.

I dag skulle vi fortelle hva vi savner fra der vi bodde før. Jeg sa skibakken.

Det var ikke det.` },
      `Prøv de tre spørsmålene på Live. Hva vil hun? Hva hindrer henne? Hva sier hun ikke høyt? Teksten svarer på det siste i de to siste linjene, og den svarer ved å la være.

### Hvem er det som skildrer?

Den samme høsten sto dette i Tverrsund Blad: *«Ungdom i dag ser ikke opp fra skjermen. På bussen sitter de som i hver sin boble.»* Det var et leserinnlegg fra en mann på 58. Han hadde sett riktig. Fire av fem satt med telefonen. Men han hadde ikke spurt hva de gjorde. Jakob gjorde det:`,
      { f: F.soyler([["melding hjem", 7], ["musikk", 6], ["skolearbeid", 3], ["spill og video", 5]], { over: true, steg: 2 }), t: "Hva gjorde de 21 som satt med telefonen på første runde fredag 8. oktober? Jakobs egen telling." },
      `Den som skriver om en gruppe hen selv ikke hører til, ser bare utsiden. Det gjør ikke teksten verdiløs, men du skal spørre **hvem som ser**, og hva hen ikke kan se derfra. Det gjelder voksne som skriver om unge. Det gjelder også unge som skriver om gamle damer i sete 3.`,
      { eks: "Sammenlign brevet fra 1963 og dagboka fra 2027. Finn en likhet og en forskjell, og bruk teksten som bevis.", los: ["**Likhet, først som påstand:** Begge skjuler hvordan de har det.", "**Bevis:** Borghild skriver «Jeg er ikke lei meg». Live sier «skibakken» og skriver etterpå «Det var ikke det».", "**Forskjell:** Borghild har ikke noe valg. Faren bestemmer. Live velger selv å krysse av for bokmål, men hun gjør det for å slippe å skille seg ut.", "**Hva betyr det?** Friheten er større i 2027, men det er fortsatt andres blikk som styrer. Den siste setningen er det som løfter svaret: Den sier hva sammenligningen viser."] },
      { regel: "En roman eller en novelle er diktet, men den kan likevel fortelle sant om hvordan noe *kjennes*. Et brev eller en dagbok er ekte, men skriveren kan skjule noe. Spør derfor alltid både hva teksten sier, og hva slags tekst det er.", navn: "Husk" },
      { feil: "Tøfler er bare oppspinn, så den sier ingenting om hvordan det er å miste noen.", rett: "«Tøfler» er diktet, men mange som har mistet noen, vil kjenne igjen at folk ikke vet hva de skal si.\n\nSkjønnlitteratur er ikke bevis på hva som har hendt. Den kan være sann på en annen måte." },
      { snakk: "Hva slags bilde får man av ungdom i det dere leser og ser: i nyhetene, i serier, på sosiale medier? Finn ett eksempel hver. Hvem har laget det? Hva stemmer, og hva mangler?" },
      { tenk: "Fruen sier at Borghild må få seg en venninne. «Jeg sier at jeg har så mange fra før.» Hva tror du er sant? Hva er det som gjør at du tror det?", svar: "Trolig har hun ingen der. Hun er alene i et trangt rom, arbeider seks dager i uka og skriver til en bror som er på sjøen. At hun svarer slik til fruen, viser at hun er stolt og ikke vil ha medlidenhet. Også dette er en tolkning, men den har støtte flere steder i brevet." }
    ], oppg: [
      { grad: 1, sp: "Hvilket tema passer best: å høre til, å bli selvstendig eller å finne ut hvem man er? Flere kan passe.\na) Emil smugsparer til en billett til søsteren i Bergen.\nb) Sara ler av vitsen hun ikke skjønte.\nc) Noor har tre forskjellige måter å skrive navnet sitt på.", svar: "a) Å bli selvstendig. b) Å høre til. c) Å finne ut hvem man er. Begrunner du et annet svar godt, er det også riktig." },
      { grad: 2, sp: "Brevet fra 1963:\na) Hva får vi vite om værelset til Borghild?\nb) Hvor finner du at moren er uenig med faren, selv om hun ikke sier det?", svar: "a) At det er bitte lite: like bredt som senga. b) Hun sier at det ikke er noe å gråte for, og går så ut i vaskekjelleren og gråter. Ord og handling stemmer ikke." },
      { grad: 3, sp: "Regn etter for Borghild. Galdhøpiggen er 2 469 meter høy.\na) Stemmer det at 19 trinn, to ganger om dagen, seks dager i uka, blir 228 trinn?\nb) Hvor mange uker tar det å vaske seg til topps?\nc) Hvorfor tror du hun har tatt med regnestykket i brevet?", svar: "a) 19 · 2 · 6 = 228, så det stemmer. b) 228 · 0,17 m = 38,76 m i uka. 2 469 : 38,76 er omtrent 64 uker, altså litt over et år. Hun begynte i august, så hun er på toppen før jul året etter. c) Regnestykket viser at hun er flink i regning, akkurat som læreren sa. Det viser hva hun kunne ha brukt evnene sine til, uten at hun klager." },
      { grad: 4, sp: "Skriv svaret fra broren Arne. Han er 19 år og på et skip langt borte. Han skal ha skjønt det hun ikke skriver, men han skal ikke si det rett ut. Skriv åtte–tolv setninger.", svar: "Et godt svar svarer på det som ligger under. For eksempel: «Send meg et regnestykke i hvert brev, så skal jeg prøve å løse det. Du får rette.» Det viser at han skjønner hva hun savner, uten at han skriver «jeg skjønner at du er trist». Ordene bør passe til 1963: ikke noe «serr» eller «ok boomer»." },
      { grad: 5, sp: "Mannen på 58 skrev at unge sitter «som i hver sin boble». Skriv et kort svar til ham (100–150 ord) der du verken er enig i alt eller avviser alt. Bruk tallene til Jakob, og si også hva tallene *ikke* kan vise.", svar: "Et godt svar innrømmer det som er riktig (21 satt med telefonen), men viser hva de gjorde: Sju av 21, en tredel, skrev hjem. Det bør også si hva tallene ikke viser: Det var bare én runde én kveld, folk svarte selv, og vi vet ikke hva de voksne på bussen gjorde. Tonen bør være saklig, siden innlegget skal overbevise ham og ikke bare vennene dine." }
    ], antall: [1, 1, 1, 0, 0] },
    { navn: "Ti slags ord", ferd: ["s8-ordklasser"], km: "KM14194", inn: [
      `Før teksten om Borghild ble kastet, gikk Jakob gjennom den med to tusjer. Verbene fikk rødt, og adjektivene fikk blått. Det ble langt mer rødt enn blått. «Så det er ikke adjektivene som ødela den», sa han. «Det er ett av dem.» Det var *ensom*.

For å si noe slikt må man vite hva slags ord man ser på. Ordene deles inn i ti **ordklasser** etter hva de gjør. Fem av dem kan bøyes eller står til et substantiv. Fem av dem er som regel uten bøying.`,
      { tab: [["Ordklasse", "Jobben", "Eksempler"], ["substantiv", "navn på ting, folk og begreper", "buss, Borghild, frihet"], ["verb", "det som skjer eller er", "kjøre, nikker, var"], ["adjektiv", "hvordan noe er", "grå, liten, ensom"], ["pronomen", "står i stedet for et substantiv", "hun, den, hvem"], ["determinativ", "står til et substantiv og peker det ut", "**min** kåpe, **tre** runder, **den** bussen"], ["adverb", "når, hvor, hvordan, hvor mye", "nå, der, aldri, veldig"], ["preposisjon", "plass, tid og retning", "på, etter, til, mellom"], ["konjunksjon", "binder sammen like ledd", "og, eller, men, for"], ["subjunksjon", "innleder en leddsetning", "at, om, fordi, hvis"], ["interjeksjon", "utrop og svar", "hei, ja, au"]] },
      `### Det er setningen som bestemmer

Du kan ikke pugge hvilken ordklasse et ord tilhører, for det samme ordet kan ha ulike jobber. Se på *så*:`,
      { f: `<div style="display:grid;gap:14px">${setn8([["Hun", ""], ["så", "verb", ROD8], ["på dørene.", ""]])}${setn8([["Bussen var", ""], ["så", "adverb", BLA8], ["sen.", ""]])}${setn8([["Det regnet,", ""], ["så", "konjunksjon", GRO8], ["vi ventet inne.", ""]])}</div>`, t: "Samme ord, tre jobber." },
      `### To som blandes: pronomen og determinativ

Ordene *den, det* og *de* kan være begge deler. Se om ordet står **alene** eller **til et substantiv**:

- *Den går klokka 22.40.* Ordet står alene, i stedet for *bussen*. Det er et **pronomen**.
- *Den bussen går klokka 22.40.* Ordet står til *bussen*. Det er et **determinativ**.

Andre ord som peker ut, eier eller teller, for eksempel *denne, min, noen* og *alle*, er determinativer i ordboka også når substantivet er utelatt: *Denne er min.*

### To andre som blandes: verb og substantiv

Ord for handlinger er ikke alltid verb. *Kjøring* er et substantiv: Du kan si *kjøringen*, men ikke *i går kjøringte vi*. Når du er i tvil, prøver du å bøye ordet. Kan det stå i bestemt form (*kjøringen*), er det et substantiv. Kan det stå i fortid (*kjørte*), er det et verb.

### Hva skal vi med det?

Ordklasser er verktøy når du skal gjøre en tekst bedre. Du vet hva du skal lete etter:

- **Verbene** driver teksten. Bytt ut *gikk* og *var* der det finnes noe mer nøyaktig: *subbet, hastet, lente seg*.
- **Adjektivene** bremser den. Ett som treffer, er bedre enn tre som nesten gjør det.
- **Adverb** som *veldig, ganske, egentlig* og *liksom* kan ofte strykes. Les setningen uten, og hør.
- **Substantivene** gjør den konkret. *Fugl* er bra. *Skjære* er bedre.`,
      { f: merk8(`Det var en veldig gammel, sliten og litt trist mann som egentlig bare gikk ganske sakte inn på bussen. [1]

En mann subbet inn på bussen i tøfler. [2]`, ["Tre adjektiver, og fem adverb som sier omtrent ingenting: *veldig, litt, egentlig, bare, ganske*.", "Ett verb og ett substantiv gjør hele jobben. Nå kan vi se ham."], { tittel: "Før og etter" }) },
      { eks: "Finn ordklassen til hvert ord: *Den lille boka lå alltid på fanget hennes.*", los: ["**Den** står til *boka*, så det er et determinativ. **lille** sier hvordan boka er: adjektiv.", "**boka** og **fanget** kan bøyes i entall og flertall: substantiver.", "**lå** står i fortid: verb. **alltid** sier når og kan ikke bøyes: adverb.", "**på** viser plass: preposisjon. **hennes** står til *fanget* og sier hvem sitt det er: determinativ."] },
      { feil: "«Svømming» er et verb, for det er noe man gjør.", rett: "«Svømming» er et substantiv: *svømminga var avlyst*. Verbet er *å svømme*.\n\nSpør ikke hva ordet handler om. Spør hvordan det kan bøyes, og hva det gjør i setningen." },
      { regel: "1. Kan ordet bøyes? Da er det substantiv, verb, adjektiv, pronomen eller determinativ.\n2. Står det alene i stedet for et navn på noe? Pronomen. Står det til et substantiv og peker det ut? Determinativ.\n3. Kan det ikke bøyes? Se på jobben: Sier det når eller hvordan (adverb), viser det plass (preposisjon), binder det sammen (konjunksjon) eller innleder det en leddsetning (subjunksjon)?", navn: "Slik finner du ordklassen" },
      `Pass på at reglene er hjelpemidler og ikke lover. Noen adjektiver bøyes ikke (*bra, ekstra*), og noen adverb gjør det (*ofte, oftere, oftest*). Er du i tvil, står ordklassen i ordboka.`,
      { tenk: "«Det var hun som kunne brøk.» Hvilken ordklasse er *brøk*? Hva slags ordklasse kunne ha stått der i stedet, og hvordan ville setningen da ha endret seg?", svar: "*Brøk* er et substantiv. Der kunne det stått et annet substantiv («kunne tysk»), eller et verb i infinitiv («kunne regne», «kunne svømme»). Da blir *kunne* et hjelpeverb, og setningen sier hva hun var i stand til å gjøre." }
    ], oppg: [
      { grad: 1, sp: "Skriv ordklassen til ordene i kursiv: *Oddgeir* *drakk* *kald* kaffe *på* Vendeplassen, *og* han klaget *aldri*.", svar: "Oddgeir: substantiv. drakk: verb. kald: adjektiv. på: preposisjon. og: konjunksjon. aldri: adverb." },
      { grad: 2, sp: "Pronomen eller determinativ?\na) *Den* er nesten brukt opp.\nb) *Den* blyanten er kort.\nc) *De* gikk av på Torget.\nd) *De* passasjerene sov.", svar: "a) Pronomen, for det står alene. b) Determinativ, for det står til *blyanten*. c) Pronomen. d) Determinativ." },
      { grad: 3, sp: "Skriv tre setninger der ordet *fisker* eller *lys* har ulik ordklasse. Du trenger minst to ordklasser.", svar: "For eksempel: «Han er fisker.» (substantiv) «Hun fisker hver kveld.» (verb) «Se på det lyset!» / «Et lys sto i vinduet.» (substantiv) «Natta var lys.» (adjektiv) «Lys på meg med lykta!» (verb)" },
      { grad: 4, sp: "Rediger dette avsnittet. Bruk det du vet om verb, adjektiver og adverb, og stryk minst en tredel av ordene:\n«Det var en veldig mørk og kald og litt skummel kveld, og jeg gikk egentlig ganske fort nedover den lange, mørke gata, for jeg var faktisk litt redd.»", svar: "For eksempel: «Det var mørkt. Jeg hastet nedover gata og så meg tilbake.» Småordene *veldig, litt, egentlig, ganske, faktisk* er borte, *mørk* står bare én gang, og redselen vises i stedet for å forklares." },
      { grad: 5, sp: "Ta en halv side av en tekst du har skrevet, og tell: Hvor mange verb, adjektiver og adverb har du? Hvilke verb går igjen? Skriv tre setninger om hva tellingen forteller om måten du skriver på, og endre det du ikke er fornøyd med.", svar: "Mange finner ut at *var*, *hadde* og *gikk* utgjør det meste av verbene. Det er ikke feil, men det er et sted å begynne. En god vurdering nevner et konkret mønster («jeg bruker alltid to adjektiver») og viser en setning før og etter." }
    ], antall: 1 },
    { navn: "Skriv, og skriv om igjen", ferd: ["s8-skriv"], km: "KM14188 KM14187", inn: [
      `I kapittel 2 så du hvordan en novelle er bygd. Nå skal du lage en. Vi følger en elev i 8B, Sivert, fra den første ideen til en tekst som kunne ha hengt i bussen.

### 1. Finn øyeblikket

Ikke begynn med hele livet til personen. Finn det ene som skjer. Tre spørsmål er nok til å planlegge en kort novelle:`,
      { f: F.tabell([["Før", "Vendepunkt", "Etter"], ["Hva vil personen?", "Hva skjer som endrer alt?", "Hva er annerledes?"], ["Adam vil at ingen skal se at jakka er brukt.", "En tiendeklassing kjenner den igjen.", "Adam vet noe om jakka som ingen andre vet."]]), t: "Planen til Sivert. Den fikk plass på baksiden av en kvittering." },
      `### 2. Velg forteller og tid, og hold på dem

Jeg eller han? Nåtid eller fortid? Det finnes ikke noe riktig svar, men du må velge. Den vanligste feilen i elevnoveller er å begynne i fortid og gli over i nåtid når det blir spennende. Sivert valgte *jeg* og fortid.

### 3. Skriv førsteutkastet fort

Et førsteutkast skal ikke være bra. Det skal bli ferdig. Dette ble utkastet til Sivert:`,
      { f: merk8(`Jeg fikk ei jakke av mamma. Den var brukt, og jeg var flau. [1] Neste dag gikk jeg på skolen. Det var mange folk der. [2] Så kommer det en gutt fra tiende som heter Kasper bort til meg og sier at det er hans jakke. [3] Jeg ble veldig redd. Men så sa han at det var greit, og at det var ei fin jakke, og så gikk han. Jeg ble veldig glad, og siden da har jeg ikke vært flau over brukte klær, for det er bra for miljøet. [4]`, ["Følelsen kommer før vi har sett noe. Hva er det med jakka som gjør ham flau?", "Referat. Kan strykes.", "Her glir teksten over i nåtid. Og dette er vendepunktet! Det fortjener en hel scene.", "Slutten er en leksjon om klær. Er det det novellen handler om?"], { tittel: "Jakka, utkast 1" }), t: "Ideen er god. Det som mangler, er plassen rundt den." },
      `### 4. Finn det beste i utkastet, og gi det plass

Halvard spurte Sivert hvor i teksten det brant. Sivert pekte på Kasper. «Da skriver du de ti sekundene en gang til», sa Halvard. «Bruk en hel side.» Dette er utkast 3:`,
      { les: "Jakka", av: "Sivert, 8B", tekst: `Innerst i kragen sto det *Kasper V.* med sprittusj.

Mamma hadde prøvd å få det bort. Man så at hun hadde prøvd. «Det er jo ingen som ser inn i kragen din», sa hun. Det er sant. Men jeg visste at det sto der, så jeg gikk med haka ned hele uka.

På torsdag regnet det, og alle sto under taket ved sykkelstativene. Da kom han. Han går i tiende og er en sånn som folk flytter seg for uten at han ber om det. Han stoppet rett foran meg.

«Den jakka», sa han.

Det ble stille på den måten det blir når folk later som de snakker videre.

«Den har et hull i venstre lomme», sa han. «Hvis du mister noe, ligger det i fôret.»

Jeg stakk hånda i lomma. Han hadde rett. Jeg kom gjennom hullet med to fingre, og helt nede i kanten kjente jeg noe hardt og rundt.

Han så at jeg fant det. Han så ut som om han hadde tenkt å si noe mer. Så dro han opp glidelåsen på sin egen jakke – den var også litt for stor – og gikk inn.

Det var en kinobillett, brettet mange ganger rundt en femkrone. *Voksen: 1. Barn: 1.* Datoen var fire år gammel.

Jeg har ikke gitt den tilbake. Jeg har ikke kastet den heller. Den ligger i lomma, den høyre, den uten hull.` },
      { tab: [["Utkast 1", "Utkast 3"], ["«Jeg var flau.»", "Han går med haka ned hele uka."], ["Vendepunktet er én setning.", "Vendepunktet er en scene med replikker."], ["Kasper er en rolle.", "Kasper har sin egen historie, og vi får bare se en flik av den."], ["Slutten forklarer.", "Slutten viser hva jeg-personen gjør med billetten."]] },
      `Legg merke til ett ord i utkast 3: *også*. Jakka til Kasper «var også litt for stor». Det er det ordet som gjør at Kasper blir rund. Sivert satte det inn helt til slutt.

### 5. Rediger i to runder

Først ser du på det store: begynnelse, scene, vendepunkt, slutt. Så ser du på det små: tegn, verbtider, ordvalg. Gjør du det i motsatt rekkefølge, bruker du en time på å rette kommaer i et avsnitt du etterpå stryker.`,
      { eks: "Hvordan gir man en medelev en tilbakemelding som kan brukes? Teksten er utkast 1.", los: ["**Begynn med noe som virker, og si hvor:** «Jeg ble nysgjerrig da Kasper kom bort.» Bare «bra!» er hyggelig, men ubrukelig.", "**Still et spørsmål i stedet for å gi en ordre:** «Hva tenkte du da han sa at det var hans jakke? Jeg har lyst til å se det.»", "**Pek på ett sted, ikke på alt:** Velg det viktigste. Tre råd er nok.", "**La forfatteren bestemme:** Teksten er Siverts. Han kan si nei takk."] },
      { regel: "- Ett øyeblikk, få personer, kort tid.\n- Hold på forteller og verbtid.\n- Ny person snakker: ny linje.\n- Slutt litt før leseren venter det.\n- Rediger det store før det små.", navn: "Sjekkliste for novellen" },
      { feil: "Jeg gikk inn i garderoben. Der står det en fyr og ser på jakka mi.", rett: "Jeg gikk inn i garderoben. Der sto det en fyr og så på jakka mi.\n\nVelg nåtid eller fortid, og hold på den. Bytter du, må det være med vilje, og leseren må merke hvorfor." },
      { tenk: "Hva tror du kinobilletten betyr? Hvorfor får vi ikke vite det?", svar: "«Voksen: 1. Barn: 1.» tyder på at Kasper var på kino med en voksen for fire år siden, og at det var viktig nok til å ta vare på. Kanskje er den voksne borte, kanskje har de bare ikke gjort det siden. Vi får ikke vite det fordi jeg-personen ikke vet det, og fordi gåten er sterkere enn et svar ville ha vært." }
    ], oppg: [
      { grad: 1, sp: "Rett verbtidene så alt står i fortid:\n«Hun låste opp døra. Der inne er det mørkt. Hun leter etter bryteren, og så hørte hun at noen puster.»", svar: "«Hun låste opp døra. Der inne var det mørkt. Hun lette etter bryteren, og så hørte hun at noen pustet.»" },
      { grad: 2, sp: "Lag en plan med *før*, *vendepunkt* og *etter* til en novelle der noen får låne noe av en de ikke liker.", svar: "For eksempel: Før: Ida vil vinne over Tuva og har glemt skiene. Vendepunkt: Tuva rekker henne sitt eget reservepar uten å si noe. Etter: Ida vinner, og det kjennes ikke slik hun hadde tenkt. Planen er god når vendepunktet endrer noe *inni* personen, ikke bare rundt hen." },
      { grad: 3, sp: "Her er en slutt som forklarer for mye. Skriv den om:\n«Da skjønte jeg at det viktigste ikke er å vinne, men å ha gode venner, og det har jeg aldri glemt siden.»", svar: "For eksempel: «Jeg hengte medaljen på dørhåndtaket hennes og ringte på. Så løp jeg.» Handlingen viser hva personen har skjønt, og leseren kan sette ord på det selv." },
      { grad: 4, sp: "Skriv en novelle på halvannen til to sider. Velg en av disse tingene og la den være med fra begynnelse til slutt: en nøkkel som ikke passer noe sted, en vott, et navneskilt, en kvittering. Skriv to utkast, og skriv til slutt tre setninger om hva du endret og hvorfor.", svar: "Vurder novellen med sjekklista. Begrunnelsen er like viktig som teksten: «Jeg strøk hele første avsnitt fordi leseren skjønte det likevel» er et godt svar. «Jeg rettet skrivefeil» er bare halve jobben." },
      { grad: 5, sp: "Sammenlign «Jakka» og «Tøfler». Begge har en ting i sentrum, en person som ikke sier alt, og en åpen slutt. Hvilken gir mest til leseren å finne ut av? Skriv minst ti setninger, og bruk sitater fra begge.", svar: "I «Tøfler» er hemmeligheten stor, men sporene er mange, og de fleste skjønner den. I «Jakka» er sporet lite («Voksen: 1. Barn: 1.»), og vi kan ikke vite sikkert. Man kan mene at «Jakka» er åpnest og krever mest. Man kan også mene at «Tøfler» gir mest, fordi vi får følge valget til Jonas innenfra. Det avgjørende er at du viser til bestemte steder." }
    ], antall: [1, 0, 1, 0, 0] },
    { navn: "Test deg selv", km: "KM14193 KM14192 KM14194", inn: [
      `Dawit skrev denne teksten til en skoleoppgave som het «Portrett av en jeg kjenner». Faren hans har lest den og sagt ja til at den er med her. Han hadde bare én rettelse, og den er tatt inn. Legg merke til hvordan han bruker setninger som er skrevet for maskiner, til noe helt annet, og hvem det er som skjønner hva han mener. Les hele teksten til slutt, helt uten å stoppe, før du begynner på oppgavene. Så leser du den om igjen.`,
      { les: "Pappa leser bruksanvisninger", av: "Dawit Tesfay", tekst: `Pappa har en skuff med bruksanvisninger. Vi eier ikke halvparten av tingene. Der ligger det anvisninger til en gressklipper, enda vi bor i fjerde etasje. Der ligger det en til en symaskin fra 1983, som han fikk av en dame på jobben. Den er en av favorittene. Han setter strek under det han liker. «Etterfyll ved behov» har to streker.

Da vi kom til Norge, var det slik han lærte språket. Han sier at romaner er vanskelige fordi folk i dem ikke mener det de sier. En bruksanvisning mener alltid det den sier. Den begynner med begynnelsen, og den sier fra hvis noe er farlig.

Derfor snakker pappa litt annerledes enn andre. Når vi får gjester, sier han: «Sett deg på et tørt og flatt underlag.» Når noen har bursdag, sier han: «Skal bare åpnes av voksne», og så rekker han fram pakken til barnet. De som ikke kjenner ham, tror at han ikke kan norsk så godt. De som kjenner ham, begynner å le før han er ferdig.

En gang satt vi fast i heisen, pappa og jeg og en nabo som pustet veldig fort. Pappa tok hånda hennes og leste skiltet høyt for henne, tre ganger, med rolig stemme: «Bevar roen. Trykk på knappen. Hjelp er på vei.» Siden da har hun hilst på ham hver dag.

Han påstår at han ikke bryr seg om hvordan det går på skolen min. «Det er garanti på deg», sier han. Men han har kopi av timeplanen min i lommeboka, og på onsdager, når jeg har matte sist, er det alltid mat ferdig når jeg kommer hjem.

I høst ble jeg uvenner med Filip. Jeg sa ingenting om det hjemme. Jeg sa at jeg ikke hadde lyst til å gå ut. Det sa jeg i ni dager.

Den niende kvelden kom pappa inn på rommet mitt med en av bruksanvisningene sine. Han satte seg på sengekanten, tok på seg brillene og bladde opp bakerst, der det står om feilsøking.

«Apparatet virker ikke», leste han. «Kontroller først om støpselet sitter i.»

Så så han på meg over brillene.

«Har du ringt ham?» sa han.

Jeg sa at det ikke var så enkelt. Han bladde om og lette lenge.

«Det står det ingenting om her», sa han.

Han gikk ut og lot døra stå på gløtt. På puta lå telefonen min. Den hadde ligget på kjøkkenet hele uka. Nå var den fulladet.` },
      `Rettelsen gjaldt symaskinen. Dawit hadde skrevet at den var fra 1984.`
    ], oppg: [
      { grad: 1, sp: "Finn i teksten:\na) noe faren *gjør*\nb) noe han *sier*\nc) noe han *har rundt seg*\nd) hvordan *andre* reagerer på ham", svar: "For eksempel: a) Han lader telefonen til Dawit. b) «Det er garanti på deg.» c) En skuff med bruksanvisninger, en timeplan i lommeboka. d) De som kjenner ham, begynner å le før han er ferdig." },
      { grad: 2, sp: "Skriv ordklassen til ordene i kursiv:\n«*Han* satte seg på sengekanten, *tok* på seg *brillene* *og* bladde opp bakerst.»", svar: "Han: pronomen. tok: verb. brillene: substantiv. og: konjunksjon." },
      { grad: 3, sp: "«Han påstår at han ikke bryr seg.» Hvor i teksten ser du at ord og handling ikke stemmer? Hva forteller det om ham?", svar: "Han sier at han ikke bryr seg om skolen, men har timeplanen i lommeboka og maten klar på onsdager. Han bryr seg svært mye, men viser det gjennom det han gjør, og med humor i stedet for store ord." },
      { grad: 3, sp: "Er personskildringen for det meste direkte eller indirekte? Finn ett eksempel på hver type.", svar: "For det meste indirekte: «På puta lå telefonen min. … Nå var den fulladet.» Direkte: «Derfor snakker pappa litt annerledes enn andre.» Han sier aldri rett ut at faren er omsorgsfull." },
      { grad: 4, sp: "«Han sier at romaner er vanskelige fordi folk i dem ikke mener det de sier.» Forklar hvordan faren selv er et eksempel på akkurat det.", svar: "Faren sier «Har du ringt ham?» og leser om støpselet, men han snakker egentlig om vennskapet til Dawit. Han sier at det er garanti på sønnen, og mener at han er glad i ham. Han gjør altså det samme som folk i romaner. Teksten lar leseren oppdage det selv." },
      { grad: 5, sp: "Skriv et portrett på omtrent én side av en du kjenner. Finn én vane eller én ting som kan bære hele teksten, slik bruksanvisningene gjør. Spør personen før du viser teksten til andre.", svar: "Et godt portrett velger bort mye. Sjekk: Er det én ting som går igjen? Er det minst ett sted der ord og handling spriker? Har den siste setningen et bilde i stedet for en forklaring? Og har personen sagt ja?" }
    ] }
  ],
  sam: ["Direkte personskildring sier hvordan noen er. Indirekte viser det gjennom handling, ord, ting og andres reaksjoner.", "En observasjon er det du ser. En tolkning er det du mener at det betyr.", "Når ord og handling ikke stemmer, tror vi mest på handlingen.", "Spør i tekster om unge: Hva vil personen, hva hindrer hen, og hva sies ikke høyt?", "Ordklassen avgjøres av hva ordet gjør i setningen. *Den* alene er pronomen, *den bussen* er determinativ.", "Skriv førsteutkastet fort, finn det beste i det, og gi det plass. Rediger det store før det små."] };

BOKER["norsk-8"].mer = [...(BOKER["norsk-8"].mer || []), () => [kapittel3]];
}
