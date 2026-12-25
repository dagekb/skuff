/* Naturfag påbygging, kapittel 10: vurdering, eksamen og slutten på tråden.
   Kilder: Udir, vurderingsordningen for NAT01-05, påbygging til generell studiekompetanse (én standpunktkarakter; eleven kan trekkes ut til
   muntlig-praktisk eksamen med forberedelsesdel, laget og sensurert lokalt; privatister tar muntlig-praktisk eksamen, og fylkeskommunen
   avgjør om de får forberedelsesdel). Forberedelsens lengde og reglene for hjelpemidler og KI varierer og er med vilje holdt runde.
   Programmet er kjørt (py/drake2.py, seed 5): midt i 622, under 1: 0,8 %, over 1000: 39,7 %. Fordelingen i figuren er fra samme kjøring.
   Regnestykket bak N = L: 6 · 1 · 0,4 = 2,4, og 2,4 · 0,42 = 1. Frank Drake hadde bilskiltet NEQLSL. */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, IS, ISBLA, LILLA, HVIT, MORK, NATT, BRUN, SAND, HAV, FARGER, P, C, E, R, G, TX, strek, pil, fig, seri, terning, flytkort, diagram, soylediagram, likning, skilt, utskrift } = BOKER["natur-pb"].v;

const kart = () => {
  const k = [["1", "Slik blir\nkunnskap til", FARGER.h], ["2", "Bølger, lyd\nog lys", FARGER.b], ["3", "Stråling", FARGER.b],
    ["4", "Trådløs\nkommunikasjon", FARGER.b], ["5", "Universet", FARGER.l], ["6", "DNA og arv", FARGER.g],
    ["7", "Evolusjon\nog klima", FARGER.g], ["8", "Bioteknologi", FARGER.g], ["9", "Miljøgifter", FARGER.o]];
  return fig(640, 302, k.map(([n, t, f], i) => { const x = 8 + (i % 3) * 211, y = 6 + Math.floor(i / 3) * 98;
    return R(x, y, 197, 86, f, 10, 2) + C(x + 26, y + 26, 16, HVIT, 2) + TX(x + 26, y + 32, n, { s: 18, v: 700 })
      + TX(x + 100, y + (t.includes("\n") ? 58 : 64), t, { s: 17, v: 600 }); }).join(""),
    "Ni kort med kapitlene: Slik blir kunnskap til, Bølger, lyd og lys, Stråling, Trådløs kommunikasjon, Universet, DNA og arv, Evolusjon og klima, Bioteknologi og Miljøgifter", 620);
};
const fordeling = () => soylediagram([["under 1", 0.8, "#b56a52"], ["1 til 10", 3.7, "#d8a15e"], ["10 til 100", 15.1, "#9fc48a"], ["100 til 1000", 40.7, "#7fa9d4"], ["over 1000", 39.7, "#5f87b5"]],
  { yn: "andel av kjøringene (%)", xn: "", b: 580, h: 280, maks: 560, alt: "Søyler: 0,8 prosent av kjøringene gir under 1, 3,7 prosent gir mellom 1 og 10, 15,1 prosent mellom 10 og 100, 40,7 prosent mellom 100 og 1000 og 39,7 prosent over 1000" });
const nerl = () => fig(640, 172, R(6, 24, 352, 108, FARGER.b, 10, 2)
  + TX(126, 64, "6 · 1 · 0,4 ·", { s: 23, v: 600 })
  + seri(3, i => TX(200 + i * 56, 64, "f", { s: 23, v: 600 }) + TX(210 + i * 56, 70, ["l", "i", "c"][i], { s: 14, v: 600 })
    + (i < 2 ? TX(228 + i * 56, 64, "·", { s: 23, v: 600 }) : ""))
  + TX(182, 104, "omtrent 1", { s: 21, v: 600, f: "#3c5a86" })
  + pil(372, 78, 430, 78, S, 3.4)
  + R(446, 24, 188, 108, FARGER.y, 10, 2) + TX(540, 96, "N = L", { s: 50, v: 700, serif: true }),
  "Til venstre står de seks første leddene i Drakes likning ganget sammen, og under dem står omtrent 1. En pil peker til høyre, der det står N er lik L", 600);

BOKER["natur-pb"].mer = [...(BOKER["natur-pb"].mer || []), () => [
{ navn: "Vis hva du kan", f: kart(),
  laer: ["vite hvordan standpunktkarakteren og eksamen i naturfag blir til", "se hva som skiller et middels svar fra et godt", "bruke et program til å regne på noe ingen vet svaret på", "sette sammen hele faget til ett svar du kan forsvare"],
  inn: [
    `Du har vært gjennom alt. Metode og modeller, bølger og stråling, radio, stjerner, arv, evolusjon, klima, bioteknologi og miljøgifter.`,
    `Dette kapitlet handler om hva som skjer med alt sammen til slutt: karakteren, eksamen, og det siste regnestykket i tråden som har gått gjennom hele boka.`
  ],
  del: [
  { navn: "Fra året til karakteren", inn: [
    `I naturfag på påbygging får du **én standpunktkarakter**. Den settes mot slutten av året, og den skal vise hva du kan i faget da, ikke gjennomsnittet av alt du har gjort siden august.

Det er verdt å stoppe ved. En prøve i september er ikke en dom. Den er en måling av hvor du var i september. Hvis du kan mer i mai, er det mai som teller. Dette er ikke en snill regel. Det er en regel som følger av hva en karakter skal bety: hvor godt du har nådd målene i læreplanen.

### Hva læreren ser etter

Faget handler om fire ting, og du kan trene på alle fire.`,
    { tab: [["Hva som vurderes", "Hvordan det høres ut når det sitter"], ["kunnskap", "du bruker de riktige ordene uten å lete"], ["sammenheng", "du kobler to ting som ikke sto i samme kapittel"], ["metode", "du sier hva som er målt, hva som er anslått, og hva du ikke vet"], ["vurdering", "du gir det beste argumentet på hver side, og konkluderer"]], t: "Det nederste er det de fleste glemmer, og det som løfter mest." },
    `Legg merke til at ingen av radene handler om å ha pugget mest. En elev som husker alle tallene og ikke kan si hvor de kommer fra, viser bare den første raden.

### Eksamen

Ikke alle blir trukket ut til eksamen. Blir du det, er det **muntlig-praktisk eksamen med forberedelsesdel**. Den lages og vurderes lokalt, altså av skolen din og en sensor utenfra, ikke av Utdanningsdirektoratet.

Ordene betyr dette:

**Muntlig-praktisk** vil si at du snakker, og at du kan bli bedt om å gjøre noe. Det kan være et forsøk, en måling, en modell du stiller på, en graf du leser av, eller et lite program du forklarer. Du skal ikke bare fortelle om naturfag. Du skal bruke det mens noen ser på.

**Forberedelsesdel** vil si at du får et tema eller noe materiale på forhånd. Hvor lang tid du får, og hva du får lov til å bruke, varierer mellom fylker og skoler. Spør læreren din i god tid, og spør konkret: Hvor lenge? Hva kan jeg ta med inn? Hva slags hjelpemidler, og hva med kunstig intelligens?

Er du **privatist**, tar du muntlig-praktisk eksamen, og fylkeskommunen avgjør om du får forberedelsesdel.`,
    { regel: "Fire spørsmål du bør ha svar på før mai:\n\n1. Hvor lang er forberedelsen hos oss?\n2. Hva kan jeg ha med inn i eksamenslokalet?\n3. Hvor lenge varer selve eksamen?\n4. Hva er lov å bruke underveis i året, og i forberedelsen?\n\nSvarene står ikke i denne boka, fordi de kan være ulike der du går. Læreren din vet dem, og rammene står på udir.no.", navn: "Spør om dette" },
    `### Dagen

Det vanlige mønsteret er dette: Du får temaet, du forbereder deg, og du møter opp og legger fram noe på egen hånd i noen minutter. Så kommer spørsmålene. De begynner gjerne i det du selv har lagt fram, og beveger seg utover i faget.

Det siste overrasker mange, og det bør det ikke. Sensor skal finne ut hva du kan i *hele* faget, ikke bare i temaet du fikk. Får du miljøgifter, kan du bli spurt om halveringstid, og da er du plutselig i kapittel 3. Får du klima, kan du bli spurt om stråling. Det er ikke en felle. Det er hele poenget med å koble ting.

### Hvordan øve, uten å pugge mer

Det som virker, er å forklare høyt. Ta et tema, sett på en stoppeklokke på fem minutter, og snakk uten å lese. Der du stopper opp, er det du ikke kan ennå. Det er en mye raskere måte å finne hullene på enn å lese kapitlet en gang til.

To andre ting er verdt bryet. Lag din egen liste over *hva som er målt og hva som er gjettet* i hvert tema. Og øv på å si «det vet jeg ikke sikkert, men her er hvordan jeg ville funnet det ut». Det siste er ikke et nederlag ved en naturfageksamen. Det er fagets egen måte å snakke på, og sensor hører forskjell på den og på en gjetning som later som den er et faktum.

### Når du står fast

Du kommer til å glemme noe. Alle gjør det. Da hjelper det å ha en fast måte å begynne på: Si hva spørsmålet handler om, si hva du vet sikkert, og si hvordan du ville funnet ut resten. Et svar som begynner slik, er sjelden dårlig, selv når det ikke er fullstendig.`
  ], oppg: [
    { grad: 2, sp: "Hva betyr det at eksamen er «muntlig-praktisk med forberedelsesdel», og hvem lager den?", svar: "Muntlig-praktisk: Du snakker, og du kan bli bedt om å gjøre noe praktisk, for eksempel et forsøk, en måling eller å forklare et program. Forberedelsesdel: Du får et tema eller materiale på forhånd. Eksamen lages og vurderes lokalt, av skolen med en sensor utenfra." },
    { grad: 3, sp: "En elev sier: «Jeg fikk 3 på prøven i oktober, så da blir det 3 i standpunkt.» Hva er feil, og hva ville du svart?", svar: "Standpunktkarakteren skal vise hva eleven kan i faget mot slutten av opplæringen, ikke snittet av alle prøvene. En prøve i oktober viser hva eleven kunne da. Blir det bedre utover året, er det den nye kompetansen som teller. Jeg ville svart: Spør læreren hva som skal til for å vise mer, og bruk resten av året på nettopp det." },
    { grad: 4, sp: "Lag en plan for de to siste ukene før eksamen, med minst fem punkter. Begrunn hvert punkt med noe fra dette kapitlet.", svar: "Eksempel:\n1. Avklar rammene: lengde på forberedelsen, hjelpemidler, hva som er lov. Da slipper du å bruke energi på det siste kvelden.\n2. Lag en oversikt over de ni kapitlene og skriv tre setninger om hvert. Det tvinger fram sammenhenger.\n3. Forklar fire temaer høyt på fem minutter hver, uten manus, og noter hvor du stopper.\n4. Gå tilbake bare til hullene. Å lese om igjen det du alt kan, føles bra og lærer deg lite.\n5. Øv på de praktiske tingene: lese en graf, regne med halveringstid, forklare et program linje for linje.\n6. Lag din egen liste over målt, anslått og gjettet.\n7. Sov. Kapittel 1 handlet om kontroller, og en uthvilt hjerne er den beste du har." }
  ] },

  { navn: "Samme tema, to svar", inn: [
    `Her er en oppgave av den typen du kan få, og to svar på den. Begge er riktige. Det er ikke det som skiller dem.`,
    { eks: "Forberedelsesdel: Du får en side med måledata fra en fjord. Kvikksølv i torsk er målt til 0,18 milligram per kilo i 2010 og 0,21 i 2025. Oppgaven lyder: «Legg fram hva tallene kan bety, og vurder ett tiltak.»", navn: "Oppgaven", los: ["Du har forberedelsestid. Du kan altså tenke på forhånd.", "Legg merke til hva oppgaven *ikke* sier. Den sier ikke at det er blitt verre. Den sier ikke hvor mange fisk som er målt. Den sier ikke hvor i fjorden. Alt det er en del av svaret."] },
    `### Svar 1

«Kvikksølv er en miljøgift som hoper seg opp i næringskjeden. Tallene viser at det har økt fra 2010 til 2025. Det er alvorlig, for kvikksølv skader nervesystemet, særlig hos barn. Et tiltak er å rense utslippene fra industrien, og å følge kostholdsrådene fra Mattilsynet.»

Dette er riktig. Alt som står der, er sant. Det ville ikke stryke. Og det stopper omtrent der et oppslag i avisa stopper.

### Svar 2

«Først: Hva slags tall er dette? To tall fra to år sier ikke om det er en trend. Jeg vil vite hvor mange fisk som er målt hvert år, hvor store de var, og hvor i fjorden de ble tatt. Kvikksølv hoper seg opp med alderen, så en liten forskjell i størrelsen på fisken kan gi hele forskjellen. Og det må være en usikkerhet på hvert tall.

Hvis økningen er reell, er det to hovedforklaringer. Enten kommer det mer kvikksølv inn, for eksempel fra et gammelt deponi eller fra lufta, eller så har noe i fjorden endret seg, slik at mer av kvikksølvet blir gjort om til metylkvikksølv av bakterier, eller slik at torsken spiser lenger opp i kjeden enn før. Varmere vann og mindre oksygen i bunnen kan gi det siste.

For å skille mellom forklaringene ville jeg målt i sedimentet, i bunndyr og i flere arter, og jeg ville regnet om tallene til samme fiskestørrelse.

Tiltak: Jeg ville begynt øverst i trappa, altså ved kilden, hvis det finnes en kilde i området. Å dekke til en forurenset bunn kan virke, men kvikksølv ligger allerede i hele systemet, og tildekking kan virvle opp slam. Et billig tiltak som virker med en gang, er et kostholdsråd for stor fisk fra denne fjorden, men det flytter byrden over på dem som fisker her, og det fjerner ingenting.

Jeg ville altså anbefalt: kostholdsråd nå, kartlegging neste, og tiltak mot kilden når vi vet hva den er. Og jeg ville sagt tydelig at to tall ikke er nok til å si at det er blitt verre.»

### Hva skiller dem

Begge kan faget. Det andre svaret gjør fire ting det første ikke gjør.`,
    { tab: [["Svar 2 gjør dette", "Hvor det kommer fra i boka"], ["spør hva slags data det er", "kapittel 1: kontroller og usikkerhet"], ["setter opp flere forklaringer", "kapittel 1: hypoteser som kan skilles"], ["kobler til et annet kapittel", "kapittel 7: varmere vann og mindre oksygen"], ["veier tiltak mot hverandre", "kapittel 9: trappa og de fire spørsmålene"]], t: "Ingenting av dette er ekstra pensum. Det er det samme stoffet, brukt." },
    `### Den praktiske biten

Får du noe å gjøre, ikke bare noe å si, gjelder tre enkle ting.

**Si hva du gjør mens du gjør det.** Sensor kan ikke lese tankene dine, og halvparten av vurderingen ligger i begrunnelsen.

**Ha en kontroll.** Skal du måle noe, mål også noe du vet svaret på. Skal du vise et program, kjør det med et tall du kan regne ut i hodet først.

**Si hva som kunne gått galt.** «Dette er én måling, så den kan være tilfeldig» er ikke en unnskyldning. Det er fagspråk.

### Og hvis du ikke kan svaret

Si det, og si hvordan du ville funnet det ut. Et eksempel: «Jeg husker ikke halveringstiden for dette stoffet. Men hvis jeg vet nivået i to ulike år, kan jeg regne den ut, og hvis jeg vet at den er på mange år, vet jeg at et forbud ikke gir utslag med én gang.» Det er et bedre svar enn et tall sagt med sikker stemme og feil fortegn.`
  ], oppg: [
    { grad: 2, sp: "Nevn tre spørsmål du alltid kan stille til et måleresultat du får presentert.", svar: "Hvor mange målinger er det? Hvor stor er usikkerheten? Hva er sammenlignet med hva, altså finnes det en kontroll eller et referanseår? Et fjerde: Hvem har målt, og med hvilken metode?" },
    { grad: 3, sp: "Skriv om dette svaret så det blir bedre: «Drivhuseffekten gjør jorda varmere fordi CO₂ slipper inn sollys og holder på varmen. Vi må kutte utslipp.»", svar: "Eksempel: «Sola varmer bakken med synlig lys. Bakken sender energien ut igjen som infrarød stråling, og klimagasser som CO₂, metan og vanndamp tar opp en del av den og sender den tilbake. Uten dette ville det vært rundt 18 minusgrader her. Problemet er ikke effekten, men at vi har økt CO₂ med over 50 prosent siden før industrien, og at det måles i isen at nivået ikke har vært så høyt på 800 000 år. At det er oss, ser vi blant annet på at stratosfæren blir kaldere mens bakken blir varmere, og på karbonet i lufta. Kutt i utslipp virker først over tiår, fordi CO₂ blir værende lenge, og derfor er tidspunktet viktigere enn størrelsen på det første kuttet.»" },
    { grad: 4, sp: "Velg et tema fra boka og lag din egen eksamensoppgave til det, med et materiale som kan deles ut i forberedelsen. Skriv også tre spørsmål sensor kunne stilt etterpå, fra tre ulike kapitler.", svar: "Eksempel: Tema «En ny antenne i nabolaget». Materiale: et faktaark om frekvens og sendestyrke, og et leserinnlegg med påstander om stråling.\nSpørsmål fra tre kapitler: Hva slags stråling er dette, og hvor ligger grensen mot ioniserende stråling (kapittel 3)? Hvordan blir tale til en bølge og tilbake igjen (kapittel 4)? Hvordan ville du skilt mellom en hypotese og en påstand i leserinnlegget, og hvilken undersøkelse kunne avgjort saken (kapittel 1)?\nEt godt svar bør også si hva som er målt og hva som er gjettet i leserinnlegget." }
  ] },

  { navn: "Siste runde", km: "KM13962 KM13963 KM13964 KM13965 KM13966 KM13967 KM13968 KM13969 KM13970 KM13971", inn: [
    `Nå har du sju tall. Noen av dem er målt, noen er anslått, og tre er gjettet rått.`,
    { tab: [["Ledd", "Verdi i boka", "Slag", "Kapittel"], ["$R_\\*$, nye stjerner i året", "6", "målt", "5"], ["$f_p$, andel med planeter", "1", "målt", "2"], ["$n_e$, beboelige per system", "0,4", "anslått", "3"], ["$f_l$, andel som får liv", "0 til 1", "gjettet", "6"], ["$f_i$, andel som blir kloke", "0 til 1", "gjettet", "7"], ["$f_c$, andel som sender", "0 til 1", "gjettet", "4"], ["$L$, hvor lenge", "? år", "gjettet", "9"]], t: "Tre målinger, ett anslag og tre gjetninger. Svaret kan ikke bli sikrere enn den svakeste raden." },
    `### Når du ikke vet, regn med alle mulighetene

Du kan ikke velge ett tall for noe du ikke vet. Men du kan la maskinen prøve alle sammen. Et program trekker tilfeldige verdier innenfor de grensene du tror på, regner ut $N$ hver gang, og gjør det hundre tusen ganger. Så ser du hvor svarene havner.`,
    { f: F.kode(["import random", "random.seed(5)", "runder = 100000", "svar = []", "for i in range(runder):", "    fl = random.uniform(0, 1)", "    fi = random.uniform(0, 1)", "    fc = random.uniform(0, 1)", "    L = random.uniform(100, 10000)", "    svar.append(6 * 1 * 0.4 * fl * fi * fc * L)", "svar.sort()", 'print("midt i:", round(svar[50000]))', 'print("under 1:", round(100 * sum(1 for x in svar if x < 1) / runder, 1), "%")', 'print("over 1000:", round(100 * sum(1 for x in svar if x > 1000) / runder, 1), "%")'], { ut: ["midt i: 622", "under 1: 0.8 %", "over 1000: 39.7 %"] }), t: "Linje 2 gjør trekningen den samme hver gang programmet kjøres, så tallene kan kontrolleres. Linje 6 til 9 trekker de fire ukjente. Linje 10 regner ut $N$ og legger svaret i lista." },
    { f: fordeling(), t: "Hundre tusen kjøringer, fordelt på størrelsen av svaret." },
    `Midt i lista ligger 622. I 0,8 prosent av kjøringene blir svaret under 1, altså at vi er alene.

Og nå kommer det viktige: **Programmet regner ikke ut hvor mange sivilisasjoner det finnes.** Det regner ut hva *dine antakelser* betyr, hundre tusen ganger. Legg merke til linje 9. Hvorfor mellom 100 og 10 000 år? Fordi det var det jeg gjettet. Setter du grensene til mellom 50 og 500 år, blir midten rundt 20 i stedet. Setter du dem til mellom 100 og en million, blir den enorm.

Dette er både styrken og svakheten ved modeller, og det var temaet i kapittel 1. En modell gjør antakelsene dine synlige og regner ut følgene av dem raskere og mer nøyaktig enn du kan. Den kan ikke gjøre en gjetning om til en måling.

Noen forskere har gjort det samme med langt grundigere antakelser, og funnet at det er en betydelig sjanse for at vi faktisk er alene i vår egen galakse. Andre regner seg fram til tusener. Begge regner riktig. De gjetter ulikt.

### Det Drake kom fram til

I 1961 var det et møte i Green Bank. Ti personer brukte tre dager på å gå gjennom leddene. Svarene deres lå mellom 20 og 50 millioner. De ble ikke enige om et tall.

Men de la merke til noe annet. Se på de seks første leddene i boka vår: $6\\cdot 1\\cdot 0{,}4 = 2{,}4$. Ganges det med de tre brøkene, og de ikke er ekstreme, havner produktet ofte i nærheten av 1. Med $f_l\\cdot f_i\\cdot f_c \\approx 0{,}42$ blir det nøyaktig 1.

Og da står det igjen noe forbløffende enkelt.`,
    { f: nerl(), t: "Når alt foran $L$ er omtrent 1, forsvinner resten av likningen." },
    `Antallet sivilisasjoner som kan sende akkurat nå, er omtrent det samme som antall år en slik sivilisasjon varer.

Les den setningen en gang til. Den sier at spørsmålet «er det noen der?» i praksis er det samme spørsmålet som «hvor lenge holder noen det gående?».

Frank Drake hadde et bilskilt på bilen sin.`,
    { f: skilt(), t: "Seks tegn. N equals L." },
    `Det er hele poenget hans, skrevet på plata bak på bilen: $N$ er lik $L$.

### Så er vi der

Boka begynte med seks tegn fra en skriver i Ohio.`,
    { f: utskrift({ ring: true }), t: "15. august 1977. Signalet kom aldri igjen." },
    `6EQUJ5 er ikke en melding. Det er styrken på noe som kom inn i antennen i 72 sekunder en augustnatt, skrevet med sifre og bokstaver fordi arket ikke hadde plass til tall med to siffer. Det er blitt lett etter på samme sted i snart femti år. Ingenting.

Vi vet ikke om det er noen der. Det vi vet, er dette: hvordan lufta tar imot en bølge, hva stjernene er laget av, hvordan en celle kopierer en oppskrift på to meter, hvordan arter blir til og forsvinner, hvordan en gift vandrer oppover i en næringskjede, og hvordan et hull i ozonlaget ble funnet og lukket igjen.

Hvert av de svarene begynte med at noen målte noe og noen andre kontrollerte det. Ingen av dem begynte med at noen var sikre.

Og det siste leddet, det eneste som er vårt eget, er ikke et spørsmål om teknologi. Det er et spørsmål om hvor lenge vi klarer å ta vare på et sted som alt er beboelig. Det er et merkelig sted å ende et naturfagkurs, og det er likevel det likningen sier.`,
    { gjor: "Siste gang.\n\n1. Skriv opp ditt eget tall for hvert av de sju leddene, og merk hvert av dem med målt, anslått eller gjettet.\n2. Regn ut $N$.\n3. Skriv fem setninger der du forsvarer tallet ditt for en som mener noe helt annet. Si hvilket ledd du er minst sikker på, og hva som skulle til for å gjøre det til en måling.\n\nDet siste punktet er egentlig hele faget.", navn: "Din egen likning" }
  ], oppg: [
    { grad: 2, sp: "Hvorfor står det `random.seed(5)` i programmet?", svar: "For at trekningen skal bli den samme hver gang programmet kjøres. Da kan andre kjøre det og få nøyaktig samme tall, og det er mulig å kontrollere resultatet. Uten den linjen blir svarene litt ulike hver gang." },
    { grad: 3, sp: "Endre programmet i hodet.\na) Hva skjer med svaret hvis du setter $L$ mellom 50 og 500 år?\nb) Hva skjer hvis du setter $f_i$ fast til 0,01?\nc) Hvilket av de to er det best dekning for i det du vet?", svar: "a) Alle svarene blir mye mindre, omtrent tjue ganger, siden midten i $L$ går fra rundt 5000 til rundt 275 år.\nb) Alle svarene blir femti ganger mindre enn med et snitt på 0,5, og langt flere kjøringer havner under 1.\nc) Verken det ene eller det andre er målt. Men b) kan begrunnes med at det tok over fire milliarder år her, og at det bare har skjedd én gang. Det er et argument, ikke en måling, og det må sies når tallet brukes." },
    { grad: 4, sp: "«Vi har aldri hørt noe, altså er det ingen der.» Vurder påstanden. Bruk minst to ting fra boka.", svar: "Påstanden går for langt. Vi har lyttet mot en liten del av himmelen, i en liten del av frekvensene, i korte perioder, og vi ville bare hørt et signal som var sterkt nok og pekte mot oss. Fra kapittel 4: Selv våre egne sterkeste signaler rekker bare noen hundre lysår, og vi er i ferd med å bli stillere etter hvert som trafikken går i kabler. Fra kapittel 5: Avstandene er så store at et svar på en melding vi sendte i 2017, tidligst kan komme i 2042.\nSamtidig er taushet ikke ingenting. Den setter en øvre grense for hvor vanlige kraftige sendere kan være i nærheten. Et ærlig svar er: Vi har ikke funnet noe der vi har lett, og det er en opplysning, ikke et svar." },
    { grad: 5, sp: "Et tenkt tilfelle: Et teleskop fanger opp et smalbåndet signal fra en stjerne 40 lysår unna. Det er ikke gjentatt. Beskriv hva som bør skje videre, fra første time til eventuell kunngjøring, og bruk det du lærte i kapittel 1 og 8.", svar: "Først: Sjekk at det ikke er oss selv. Et smalbåndet signal er nesten alltid en satellitt, en radar, en ovn eller utstyret i rommet ved siden av. Pek antennen bort og se om signalet forsvinner, og sjekk om det følger jordas rotasjon eller stjernens bevegelse.\nSå: La et annet observatorium, med annet utstyr og andre folk, se på samme sted uten å få vite hva de skal finne. Det er kontrollen fra kapittel 1, og den er grunnen til at ingen bør kunngjøre noe før andre har bekreftet det.\nDeretter: Lagre rådataene, også det som ser ut som støy, og la andre regne på dem. Husk ozonhullet, der programmet hadde merket de riktige tallene som feil.\nKunngjøring: De internasjonale retningslinjene sier at funnet skal bekreftes uavhengig før det meldes, og at ingen bør svare uten en bred internasjonal konsultasjon. Det er det samme spørsmålet som i kapittel 8: en handling som ikke kan tas tilbake, og som gjelder alle, bør ikke avgjøres av den som tilfeldigvis har antennen.\nTil slutt: Ett signal som ikke gjentar seg, blir aldri mer enn et spørsmålstegn. Det er nøyaktig det 6EQUJ5 har vært siden 1977." }
  ] }
  ],
  sam: ["I naturfag på påbygging får du **én standpunktkarakter**, og den skal vise hva du kan mot slutten av året.", "Eksamen er **muntlig-praktisk med forberedelsesdel**, laget og vurdert lokalt. Ikke alle trekkes ut.", "Sensor spør utover temaet du fikk. Sammenhenger mellom kapitler er en del av faget.", "Et godt svar sier hva som er målt, hva som er anslått og hva som er gjettet.", "Står du fast: si hva spørsmålet handler om, hva du vet, og hvordan du ville funnet ut resten.", "Et program kan regne ut hva antakelsene dine betyr, men det gjør ikke en gjetning om til en måling.", "Når de seks første leddene i Drakes likning blir omtrent 1, er $N$ lik $L$.", "Da er spørsmålet om noen er der ute, det samme som spørsmålet om hvor lenge noen varer."],
  samf: nerl() }
]];
}
