/* Norsk 9, kapittel 10: Prosedyren (l9-argumentasjon, s9-virkemidler, l9-tale, s9-drofting).
   Talene i 10C er ekte: Peder Tobias Eiesland (1840–1929) og Viggo Ullmann (1848–1910) i Stortinget i juni 1890, ordrett etter referatet i Nylænde 15. juli og 1. august 1890 (runeberg.org/nylaende/1890, side 214 og 224–226).
   Datoen for debatten (5. og 6. juni) og stemmetallene (44 mot 70) er fra stortinget.no. Resten er laget for boka. */
{
const { nn, r9, c9, p9, t9, ark9, aapner9, merk9, ROD9, BLA9, GRO9, OKR9, GRA9, LIL9 } = BOKER["norsk-9"].v;
const ROM4 = `Alma reiste med det første skipet på nyåret. Hun hadde én koffert, og jeg bar den. Det var jobben min å bære ting dit de skulle.

Hun sa ikke noe på veien, og jeg sa ikke noe heller. På kaia ga hun meg hånda, som til en voksen mann.

Telegrafverket ga henne ingen attest. Uten attest fikk hun aldri mer sitte ved et apparat. Hun solgte knapper i Ålesund, og siden førte hun regnskap for et trykkeri. Der sa de at det aldri var en feil i tallene hennes, og de sa det som om det var noe rart.

Hun døde i 1946. Jeg leste det i avisa. Det sto tre linjer, og ingen av dem handlet om telegrafen.

Folk har spurt meg om det var rettferdig. Det spurte ingen om den gangen.`;
const YLVA = `Ærede rett.

Jeg skal begynne med å si noe pent om Alma Voll. Hun var nitten år, hun var flink i jobben sin, og hun betalte for tre ord som ikke var hennes. Jeg liker henne. Jeg har brukt ti torsdager på å håpe at jeg tok feil.

Men la oss gå gjennom det vi vet.

Vi vet at Alma så telegrammet onsdag. Vi vet at hun forsto det. Vi vet at linja var i orden torsdag, og vi vet at skipet gikk fredag.

Hun hadde altså to dager på seg. Hva brukte hun dem til?

Retten har hørt at Alma var ung. Det var Hanna også. Retten har hørt at Alma var ensom. Det ble Hanna også.

Hanna Lind hadde en plass som ventet i København og en bror som sto på kaia hver morgen. Det eneste som manglet, var én setning fra den som visste. «Dette må være feil.» Fire ord. De hadde ikke kostet noe.

Hvem som satte kommaet, må dere avgjøre. Der er det tvil, og det sier jeg heller enn å late som. Men på det andre punktet er det ingen tvil om hva som skjedde. Det er bare spørsmål om hva vi skal kalle det.

Den som lyver, tar noe fra deg. Den som tier, lar deg miste det selv. Jeg vet ikke hva som er verst. Jeg vet hva som er lettest å tilgi seg selv for.`;
const SUNN = nn(`Kjære meddommarar.

Aktor har talt dagar. Eg vil heller sjå på eit menneske.

Alma sa aldri at ho gjorde det. Ho sa aldri at nokon annan gjorde det heller. Ho sa at det var ho som hadde vakt. [1] Kven svarer slik? Ikkje den som vil lure oss. Den som vil lure oss, har eit betre svar klart.

Ho hadde lova å teie om alt ho las. Ho visste kven som var sjuk, kven som skulda pengar, og kven som kom heim i kiste. [2] Kvar dag var det plikta hennar å halde munn. Så kom den eine onsdagen då ho skulle ha snakka.

Eg seier ikkje at det var rett. Hanna mista ein by, og det skal stå i protokollen. [3]

Men sjå kven som betalte. Alma mista arbeidet. Ho mista venninna si. Ho fekk aldri sitje ved eit apparat igjen. Ho var nitten år då ho fekk straffa, og ho hadde henne til ho døydde. [4]

Rieber fann ei som ikkje ville svare, og var nøgd med det. Eg ber retten om å vere meir nøyaktig enn han. Det er eit komma vi ikkje kan gjere greie for. Då må vi seie nett det. [5]`);
const ULLM = `Naar man hører paa denne sag i sin almindelighed, saa bliver det fremstillet omtrent, som om det, der nu skulde staa for døren, var at i samme øjeblik, som stemmeret og valgbarhed var aabnet for kvinderne, vilde de alle – hustruer og mødre – strømme afsted til valgtribunen og fremstille sig som stortingskandidater, og medens de saa farer afsted til sine politiske møder, ligger de smaa derhjemme i vuggen og spræller med alle fire i vejret, og den ulykkelige ægtemand holder paa en stund at vugge og prøver at faa dem til ro; da saa ikke det lykkes, farer han afsted for at hente konen fra valgtribunen hjem for at tage sig af alle disse smaa. Jeg tror ikke, det gaar til paa den maade.`;
const boks = (x, y, b, h, tit, l, f, stipl) => r9(x, y, b, h, `color-mix(in srgb,${f} 14%,var(--kort))`, 7, `stroke="${f}" stroke-width="2.4"${stipl ? ` stroke-dasharray="8 6"` : ""}`) + t9(x + b / 2, y + 27, tit, { s: 18, v: 700, f }) + l.map((s, i) => t9(x + b / 2, y + 53 + i * 23, s, { s: 19, v: 500 })).join("");
const argtre = () => ark9(640, 372, boks(120, 4, 400, 68, "Påstand", ["Alma satte kommaet."], ROD9)
  + p9("M320 140V80M312 90L320 79L328 90", "none", GRA9, 3)
  + boks(120, 142, 400, 68, "Underforstått", ["Den som har et motiv, gjør det."], OKR9, true)
  + p9("M170 278V218M162 228L170 217L178 228", "none", GRA9, 3) + p9("M470 278V218M462 228L470 217L478 228", "none", GRA9, 3)
  + boks(8, 280, 304, 88, "Begrunnelse", ["Hun ville ikke miste", "den eneste venninna."], BLA9) + boks(328, 280, 304, 88, "Eksempel", ["Hun har lagt til ord", "i et telegram før."], GRO9), "Et argument i tre etasjer. Nederst begrunnelsen «Hun ville ikke miste den eneste venninna» og eksempelet «Hun har lagt til ord i et telegram før». I midten, stiplet, det underforståtte: «Den som har et motiv, gjør det». Øverst påstanden: «Alma satte kommaet».", 540);
const vekt10 = () => ark9(640, 330, p9("M320 40V250M250 262H390", "none", GRA9, 6) + p9("M120 62L520 62", "none", GRA9, 5) + c9(320, 40, 9, GRA9)
  + [[150, "Den som gjør", ["velger en handling", "vet hva som skjer", "kan angre med en gang"], ROD9], [490, "Den som tier", ["kan ha lovet det", "kan være redd", "kan si fra hver dag"], BLA9]].map(([x, t, l, f]) => p9(`M${x} 62L${x - 60} 104M${x} 62L${x + 60} 104`, "none", GRA9, 2.5) + r9(x - 142, 104, 284, 124, `color-mix(in srgb,${f} 14%,var(--kort))`, 8, `stroke="${f}" stroke-width="2.4"`) + t9(x, 131, t, { s: 20, v: 700, f }) + l.map((s, i) => t9(x, 159 + i * 25, s, { s: 19, v: 500 })).join("")).join("")
  + t9(320, 292, "Det avhenger av: Visste hun det?", { s: 20, v: 700 }) + t9(320, 318, "Kunne hun si fra? Hva risikerte hun?", { s: 20, v: 700 }), "En skålvekt. På den ene skåla: Den som gjør, velger en handling, vet hva som skjer og kan angre med en gang. På den andre: Den som tier, kan ha lovet det, kan være redd og kan si fra hver dag. Under: Det avhenger av om hun visste det, om hun kunne si fra, og hva hun risikerte.", 560);

BOKER["norsk-9"].mer = [...(BOKER["norsk-9"].mer || []), () => [{ navn: "Prosedyren", f: aapner9(10), laer: ["å ta et argument fra hverandre og finne det som er tatt for gitt", "å bruke retoriske virkemidler med vilje, og ikke for mange", "å analysere en tale og forklare hvordan den virker", "å drøfte et spørsmål uten å ha bestemt svaret på forhånd"],
  inn: [`Når alle bevisene er lagt fram, holder aktor og forsvarer hver sin siste tale. Den heter **prosedyren**. De får ikke komme med noe nytt. De skal bare vise retten hvordan det gamle henger sammen.

Før de begynte, leste Birk det Peder forteller om hvordan det gikk med Alma:`,
    { les: "Seks ord, side 146–147", av: "Randi Skogvoll, 1974", tekst: ROM4 },
    `«Det står ikke noe om hva han svarte», sa Tiril.

«Hvem?»

«Peder. Folk spurte om det var rettferdig. Han svarer ikke.»

Linh skrev det ned.`],
  del: [
    { navn: "Ta fra hverandre et argument", ferd: ["l9-argumentasjon"], km: "KM14186 KM14192", inn: [
      `Tiltalen på det første punktet hviler på ett argument. Ylva har brukt det siden januar: Alma ville ikke miste Hanna, altså var det Alma som satte kommaet. Det høres solid ut. Ta det fra hverandre, og se hva det står på:`,
      { f: argtre(), t: "Den stiplede ruta har aldri blitt sagt høyt i retten." },
      `### Delene

- **Påstanden** er det skribenten vil ha deg med på.
- **Begrunnelsen** svarer på *hvorfor*.
- **Eksempelet** gjør det konkret.
- **Motargumentet** er det en motstander ville ha sagt. Et godt innlegg tar det med og svarer på det.
- Det **underforståtte** er bindeleddet som taleren regner med at du er enig i.

Det underforståtte er nesten alltid det svakeste punktet, og nettopp derfor blir det sjelden sagt. Når du sier det høyt, hører alle at det ikke holder: Har alle som har et motiv, gjort det? Hele Gråvær kunne ha hatt et motiv for noe.

### Sant og relevant

Still to spørsmål til hver begrunnelse: Er den **sann**? Og er den **relevant**, altså betyr den noe for påstanden?`,
      { tab: [["Sagt i retten", "Sant?", "Relevant?"], ["«Alma skrev blanketten.»", "Ja, det sier hun selv.", "Ja, men ingen vet når kommaet kom."], ["«Hun hadde lagt til ord før.»", "Ja, side 31.", "Litt. Men den gangen betalte hun for ordene."], ["«Hun hadde pen håndskrift.»", "Ja.", "Nei."], ["«Alle visste at det var henne.»", "Nei. Alle *trodde* det.", "Det ville vært relevant om det var sant."]] },
      `Et sant argument kan altså være helt uten betydning. Det er slike argumenter som er vanskeligst å avsløre, for du sjekker om de stemmer, og det gjør de.

### Møt det beste motargumentet

Ylva og Sunniva gjorde en avtale i vinterferien. De skulle skrive *hverandres* tale, så godt de kunne. Ylva brukte en kveld på det og var i dårlig humør dagen etter. «Problemet er at den ble god», sa hun.

Den som bare kjenner sin egen side av en sak, kjenner den dårlig. Prøv å si motpartens argument slik at de selv ville ha nikket. Greier du ikke det, er du ikke klar til å svare på det.`,
      { eks: "Ta argumentet fra hverandre: «Skolen bør ha mobilfrie friminutt. På Nabben skole snakker elevene mer sammen etter at de innførte det.»", los: ["**Påstand:** Skolen bør ha mobilfrie friminutt.", "**Begrunnelse:** Elevene snakker mer sammen. **Eksempel:** Nabben skole.", "**Underforstått:** Det er bra at elever snakker sammen i friminuttet. Og: Det som virker på Nabben, virker også her.", "**Sant?** Hvem har målt det, og hvordan? Kanskje de snakker mer fordi det kom en ny benk.", "**Beste motargument:** Noen bruker mobilen til å holde kontakt med venner på andre skoler. For dem kan friminuttet bli ensommere."] },
      { feil: "Argumentet er dårlig, for jeg er uenig.", rett: "Jeg er enig i påstanden, men begrunnelsen holder ikke, for ett eksempel viser ikke at det gjelder alle skoler.\n\nDet går an å ha rett av feil grunn. Det går også an å argumentere godt for noe du tar avstand fra." },
      { regel: "1. Finn **påstanden**. Hva vil teksten?\n2. Finn **begrunnelsen**. Sett inn *fordi*.\n3. Si det **underforståtte** høyt.\n4. Spør: **Sant? Relevant?**\n5. Finn det beste **motargumentet**, ikke det dummeste.", navn: "Fra hverandre" }
    ], oppg: [
      { grad: 1, sp: "Påstand, begrunnelse eller eksempel?\na) «Vi bør ha lengre lunsj.»\nb) «I går rakk tolv av oss ikke å spise opp.»\nc) «Den som er sulten, klarer ikke å følge med.»", svar: "a) Påstand b) Eksempel c) Begrunnelse" },
      { grad: 2, sp: "Hva er underforstått?\na) «Han er en god lærer. Han har vært her i tretti år.»\nb) «Boka må være bra. Den har solgt i 100 000 eksemplarer.»", svar: "a) At den som har undervist lenge, også er god til det. b) At det mange kjøper, er bra. Begge deler *kan* stemme, men de må begrunnes." },
      { grad: 3, sp: "Lag et argument for at Alma *ikke* satte kommaet. Bruk minst to steder i bevisene, og si hva som er underforstått hos deg.", svar: "For eksempel: Alma gjorde aldri noe uten å føre regnskap med det (hun betalte for de tre ordene, side 31), og i brevet skriver hun at hun aldri har lagt til mer enn dem (bevis L). Underforstått: at hun snakker sant i brevet, og at et komma regnes med når hun skriver «mer end det»." },
      { grad: 4, sp: "Finn et leserinnlegg eller en reklametekst. Tegn det som et argument med påstand, begrunnelse, eksempel og det underforståtte. Vurder om begrunnelsen er sann og relevant.", svar: "Et godt svar skiller mellom hva teksten sier, og hva den tar for gitt. I reklame er det underforståtte ofte at du mangler noe. Vurderingen bør si både hva som må sjekkes, og hva som ikke har med saken å gjøre." },
      { grad: 5, sp: "Velg en sak der du har en sterk mening. Skriv 250 ord for den *motsatte* siden, så godt at en som er enig med den, ville ha brukt teksten. Skriv til slutt tre setninger om hva du lærte om ditt eget syn.", svar: "Et godt svar bruker de sterkeste begrunnelsene, ikke en karikatur. Det har ingen ironi og ingen «selv om dette er feil». I refleksjonen kan du si hvilket argument det var vanskeligst å avvise, og om du ble mer sikker eller mindre sikker." }
    ], antall: [1, 1, 0, 1, 1] },
    { navn: "Grep som virker", ferd: ["s9-virkemidler"], km: "KM14192", inn: [
      `**Retorikk** er kunsten å overbevise. Fra 8. trinn kjenner du de tre måtene å gjøre det på:

- **Etos** er tilliten til den som snakker.
- **Logos** er fornuften: fakta, tall og grunner.
- **Patos** er følelsene du vekker.

Nå skal du bruke dem selv. Her er åpningen Sunniva skrev den første kvelden, omsatt til bokmål av Ravdna, som syntes at flere burde få glede av den:`,
      { f: merk9(`Er det slik vi vil ha det? Skal vi virkelig dømme en uskyldig, ung, ensom, forlatt og modig kvinne? [1] Har vi ikke noe hjerte? Aldri i verden! [2] Alma var verdens mest nøyaktige menneske og den beste venninna noen kunne ha. [3] Mørket lå som et teppe av sorg over øya. [4]`, ["Fem adjektiver. Etter det tredje hører ingen etter.", "Tre spørsmål og et utrop. Alt er skrudd helt opp fra første setning.", "Overdrivelse som er lett å ta: Den beste venninna sa ikke fra.", "Pent, men det finnes ikke i boka."], { tittel: "Første kveld" }) },
      `Ravdna leste den to ganger og sa: «Jeg fikk lyst til å dømme henne, og det er meg som er på din side.»

### Verktøyene

Grepene er ikke gale. Det er for mange av dem.`,
      { tab: [["Grep", "Slik ser det ut", "Slik virker det"], ["**Retorisk spørsmål**", "«Hva brukte hun dem til?»", "Du svarer selv, inni deg."], ["**Gjentakelse**", "«Vi vet at … Vi vet at …»", "Rytme. Tyngden øker."], ["**Tretall**", "«arbeidet, venninna, apparatet»", "Føles helt og ferdig."], ["**Kontrast**", nn("«Hanna mista ein by. Alma mista resten.»"), "Setter to ting opp mot hverandre."], ["**Overdrivelse**", "«verdens mest nøyaktige»", "Tydelig, men lett å stikke hull på."]] },
      `### Få og med vilje

Talen Sunniva holdt den 23. mars, er på nynorsk og ble skrevet om seks ganger. Les den høyt før du ser på merknadene:`,
      { f: merk9(SUNN, ["Tre korte setninger som begynner likt. De to første sier hva Alma *ikke* sa.", "Tretall. Det er lånt fra romanen (side 31), og alle i rommet kjenner det igjen.", "Hun innrømmer det verste. Det koster henne ett poeng og gir henne tillit (etos).", "Patos uten et eneste følelsesord. Bare fakta i rekkefølge.", "Slutten ber om noe bestemt, og den er kort."], { tittel: "Forsvareren" }) },
      `Legg merke til hva som er borte: utropene, sorgteppet og de fem adjektivene. Det er bare ett spørsmål igjen, og det blir besvart.

### Patos uten å rope

Sunniva skriver ikke at saken er trist. Hun skriver at Alma mistet arbeidet, så venninna, så apparatet. Tre fakta, og det minste kommer sist. For de fleste er et apparat mindre verdt enn en venn. Den som har lest romanen, vet at det var ved apparatet Alma var noen.

Det er forskjellen på å *si* en følelse og å *vekke* den. Skriver du «det var utrolig urettferdig», har du gjort jobben for leseren, og da slutter hen å gjøre den selv.

### Rekkefølgen

En vanlig oppbygging er å åpne med etos (hvorfor bør dere høre på meg?), legge logos i midten og slutte med patos. Det er ingen lov. Men åpner du med tårer, har du ingenting å gå opp til. Og husk logos: Følelser uten fakta overbeviser ikke lenge. De varer omtrent til noen spør hvor det står.`,
      { eks: "Styrk setningen med ett grep: «Bussen er ofte forsinket, og det er dumt for mange.»", los: ["**Hva vil jeg oppnå?** At leseren kjenner hvor ofte det skjer.", "**Velg ett grep:** gjentakelse.", "**Gjør det konkret:** Finn tall eller dager.", "**Skriv:** «Mandag kom bussen elleve minutter for sent. Tirsdag kom den ni minutter for sent. Onsdag kom den ikke.»", "**Kontroller:** Rytmen gjør jobben, og den siste setningen bryter mønsteret. Et utropstegn ville bare vært i veien."] },
      { feil: "Skal vi la dette skje? Har vi ingen skam? Hva slags samfunn er vi blitt?", rett: "Hva slags samfunn lar en skolebuss stå i ro i tre uker?\n\nTre retoriske spørsmål på rad er mas. Ett som er bestemt nok til å svare på, er et grep." },
      { regel: "- Velg **ett eller to** grep, og vit hvorfor.\n- Fakta først. Følelsen kommer av seg selv når fakta er godt valgt.\n- Innrøm noe. Det gir tillit.\n- Spar det beste til slutt.\n- Les høyt. Skammer du deg litt, så stryk.", navn: "Få, og med vilje" }
    ], oppg: [
      { grad: 1, sp: "Etos, logos eller patos?\na) «Jeg har kjørt ambulanse i femten år.»\nb) «Antallet ulykker gikk ned med en firedel.»\nc) «Tenk deg at det er lillebroren din som krysser veien.»", svar: "a) Etos b) Logos c) Patos" },
      { grad: 2, sp: "Hvilket grep er dette?\na) «Vi ventet. Vi ringte. Vi ventet igjen.»\nb) «De fikk en by. Vi fikk en parkeringsplass.»\nc) «Hvem av dere ville ha svart?»", svar: "a) Gjentakelse og tretall b) Kontrast (og gjentakelse av *fikk*) c) Retorisk spørsmål" },
      { grad: 3, sp: "Sammenlign de to utgavene til Sunniva. Finn to ting hun har tatt bort, og to hun har lagt til. Hvorfor er den siste sterkere?", svar: "Borte er for eksempel adjektivene (*uskyldig, forlatt, modig*), de fleste spørsmålene og det oppdiktede sorgteppet. Lagt til er konkrete steder i romanen og en innrømmelse om Hanna. Den siste er sterkere fordi leseren får fakta og kjenner følelsen selv, og fordi hun virker ærlig." },
      { grad: 4, sp: "Skriv en appell på 100–120 ord for noe på skolen din. Bruk nøyaktig to retoriske grep. Skriv under hvilke, og hvorfor du valgte dem.", svar: "Et godt svar har en påstand, minst ett konkret faktum og et tydelig ønske til slutt. Grepene er valgt fordi de passer: gjentakelse når noe skjer ofte, kontrast når to ting skal veies. Begrunnelsen sier hva grepet skal gjøre med dem som lytter." },
      { grad: 5, sp: "Hvor går grensa mellom å overbevise og å manipulere? Skriv 200–250 ord. Bruk ett eksempel der noen skjuler noe for tilhørerne, og ett der noen bruker følelser ærlig.", svar: "Et godt svar kan legge grensa ved om mottakeren ville følt seg lurt etterpå, om viktige opplysninger er utelatt, eller om følelsen passer til fakta. Både Ylva og Sunniva bruker patos, men de sier samtidig hva de ikke vet. Reklame og kampanjer kan gi eksempler på det motsatte." }
    ], antall: [1, 1, 0, 1, 1] },
    { navn: "Å analysere en tale", ferd: ["l9-tale"], km: "KM14192 KM14186", inn: [
      `En tale blir til i en **situasjon**. Før du leter etter grep, må du vite hvem som taler, til hvem, hvor og hvorfor. Den første talen er helt ekte.

### Stortinget, juni 1890

Stortinget diskuterte for første gang om kvinner skulle få stemmerett. I salen satt 114 menn. Bare menn kunne sitte der, og bare menn kunne stemme på dem. Noen av motstanderne mente at samfunnet ville gå i oppløsning. **Viggo Ullmann** (1848–1910), lærer og politiker, svarte slik. Språket er fra før 1907, så les det høyt:`,
      { f: merk9(ULLM.replace("saa bliver det fremstillet omtrent, som om det,", "saa bliver det fremstillet omtrent, som om [1] det,").replace("vilde de alle –", "vilde de alle [2] –").replace("spræller med alle fire i vejret", "spræller med alle fire i vejret [3]").replace("paa den maade.", "paa den maade. [4]"), ["Han gjengir motstandernes bilde, ikke sitt eget.", "Overdrivelse: *alle*, og i samme øyeblikk.", "Humor og et tydelig bilde. *Vejret* er lufta: Ungene ligger på ryggen og sparker.", "Kontrast. Etter en setning på over hundre ord kommer én på ni."], { tittel: "Ullmann, 1890" }) },
      `Etterpå regner han. Av 114 representanter ville høyst halvparten blitt kvinner, sier han, altså 57. Mange av dem ville være for gamle til å ha små barn, og andre ville være ugifte. Han ender på 14, og så sier han:

> «Herregud, om nu 14 kvinder reiser hjemmefra, saa er det nu ikke saa forfærdeligt, da!»

Humor først, regnestykke etterpå. Når salen har ledd av bildet, er det vanskelig å være redd for det.

En annen representant, **Peder Tobias Eiesland** (1840–1929), hadde hørt noen si at man ville «drage» kvinnene inn i politikken. Han svarte:

> «Nei, det er ikke os, som vil drage dem ind; de kommer sandelig selv. Og hvorfor kommer de? Jo, fordi de forlanger sin ret.»

Et retorisk spørsmål som han besvarer selv, og tre korte setninger. Det kan huskes. De tapte likevel. 44 stemte for, og 70 stemte mot. Alle kvinner fikk stemmerett ved stortingsvalg i 1913.

### Slik skriver du analysen

1. **Situasjonen:** Hvem, til hvem, hvor, hvorfor?
2. **Grepet:** Sett navn på det.
3. **Eksempelet:** Et kort sitat.
4. **Virkningen:** «Det gjør at …» Her ligger poenget.

Et grep uten virkning er en halv analyse. «Ullmann bruker overdrivelse» er riktig og sier nesten ingenting. «Ullmann overdriver motstandernes frykt til den blir komisk, og da må de enten le eller forsvare noe latterlig» er en analyse.

### Aktors tale

Nå er det Ylva. Hun hadde ti stikkord på et kort og så nesten ikke på det:`,
      { les: "Aktors prosedyre", av: "Ylva, 9B. 23. mars", tekst: YLVA },
      { f: merk9(`Ylva taler til 25 medelever som kjenner saken like godt som henne. [1] Hun åpner med å si at hun liker Alma. Det gir henne tillit, for nå virker det ikke som om hun er ute etter å vinne. [2] I midten kommer «Vi vet at» fire ganger på rad. [3] Gjentakelsen gjør at hvert faktum lukker en dør til, og når spørsmålet kommer («Hva brukte hun dem til?»), er det bare ett svar igjen. [4] På slutten sier hun hva hun *ikke* kan bevise. Det er lurt, men det er også ærlig, og kanskje er det derfor det virker. [5]`, ["Situasjonen først.", "Etos, med forklaring på virkningen.", "Grep og eksempel.", "Virkningen: hva gjentakelsen gjør *før* spørsmålet.", "En vurdering. Analysen har fått en stemme."], { tittel: "Linhs analyse" }) },
      `### Når du skal holde den selv

- Skriv stikkord, ikke hele setninger. Du skal snakke, ikke lese opp.
- Lær den første og den siste setningen utenat.
- Ta en pause *før* det viktigste. Den kjennes lang for deg og kort for alle andre.
- Se på folk. Velg tre stykker på ulike steder i rommet.
- Mister du tråden, så si det siste du husker, én gang til. De fleste tror det var meningen.

### Når du er den som hører på

En tale varer bare mens den blir holdt. Du kan ikke bla tilbake. Da Ylva og Sunniva talte, satt meddommerne med et ark delt i tre: *Det hun sier, Det hun bygger på, Det jeg vil spørre om*. Det er lettere å lytte når hånda har noe å gjøre.

Prøv det neste gang noen holder et innlegg, også når det er læreren. Skriv høyst tre ord i hver rute. Når talen er ferdig, har du et bedre utgangspunkt for å svare enn den som bare satt og ventet på å få si sitt.

Etterpå kan du bruke arket til å gi en god **tilbakemelding**. Si først hva du hørte: «Du mente at to døgn er lang tid.» Si så hva som virket, og hvorfor. Til slutt stiller du ett spørsmål. Den som får et spørsmål, har noe å arbeide videre med. Den som får «bra jobba», har bare fått fri.`,
      { eks: "Analyser grepet: «Retten har hørt at Alma var ung. Det var Hanna også. Retten har hørt at Alma var ensom. Det ble Hanna også.»", los: ["**Grepet:** gjentakelse av samme setningsmønster, med en kontrast inni.", "**Eksempelet:** «Det var Hanna også» … «Det ble Hanna også».", "**Hva er forskjellen?** Bare ett ord: *var* er byttet med *ble*.", "**Virkningen:** Forsvarets beste argumenter blir snudd til å gjelde offeret. Og det lille byttet sier hvem som gjorde Hanna ensom, uten at Ylva trenger å si det.", "**I én setning:** «Ylva gjentar forsvarets argumenter, men lar et bytte fra *var* til *ble* plassere skylden.»"] },
      { feil: "Taleren bruker retoriske spørsmål, gjentakelse, tretall og kontrast.", rett: "Taleren gjentar «Vi vet at» fire ganger. Det gjør at spørsmålet etterpå bare kan få ett svar.\n\nDen første er en handleliste. Den andre forklarer." },
      { regel: "**Situasjon, grep, eksempel, virkning.** Velg heller to grep og forklar dem godt enn seks som bare blir nevnt. Spør hele tida: Hva gjør dette med dem som sitter og hører på?", navn: "Analyse av en tale" }
    ], oppg: [
      { grad: 1, sp: "Beskriv situasjonen for talen til Ullmann: Hvem, til hvem, hvor, når og hvorfor?", svar: "Viggo Ullmann, stortingsrepresentant, talte til de andre representantene (bare menn) i Stortinget i juni 1890. Han ville overbevise dem om å gi kvinner stemmerett." },
      { grad: 2, sp: "Finn i talen til Ylva:\na) en gjentakelse\nb) et retorisk spørsmål\nc) en innrømmelse\nd) en kontrast", svar: "a) «Vi vet at …» b) «Hva brukte hun dem til?» c) «Der er det tvil, og det sier jeg heller enn å late som» eller «Jeg liker henne» d) «Den som lyver, tar noe fra deg. Den som tier, lar deg miste det selv.»" },
      { grad: 3, sp: "Skriv utdraget fra Ullmann om til moderne bokmål på høyst 70 ord. Hva må du passe på for at det fortsatt skal være morsomt?", svar: "For eksempel: «Noen snakker som om alle hustruer og mødre skal storme til talerstolen i samme øyeblikk som de får stemmerett. Imens ligger barna hjemme og spreller med alle fire i været, og den stakkars mannen vugger og vugger, til han må løpe og hente kona. Jeg tror ikke det går slik for seg.» Tempoet må øke mot slutten, og den siste setningen må være kort og tørr." },
      { grad: 4, sp: "Skriv en analyse av talen til Sunniva (10B) på 200–250 ord. Velg to grep. Ta med situasjonen og minst to korte sitater på nynorsk.", svar: "Et godt svar kan ta for seg innrømmelsen (" + nn("«Eg seier ikkje at det var rett»") + "), som gir tillit, og oppramsingen av det Alma mistet, som vekker følelser uten følelsesord. Hvert grep har eksempel og virkning. Sitatene er ordrette og på nynorsk, selv om analysen er på bokmål." },
      { grad: 5, sp: "Hvilken av de to prosedyrene er best? Skriv 250–300 ord der du vurderer dem etter de samme kravene. Skill mellom hvem du er enig med, og hvem som taler best.", svar: "Et godt svar bestemmer kravene først (for eksempel tillit, bruk av bevis, språk og slutt) og prøver begge talene mot dem. Det går an å mene at Ylva taler best og likevel stemme med Sunniva. Svaret har sitater fra begge og en konklusjon som følger av vurderingen." }
    ], antall: [1, 1, 0, 1, 0] },
    { navn: "Å drøfte", ferd: ["s9-drofting"], km: "KM14186 KM14188", inn: [
      `Aktor og forsvarer **argumenterer**. De har bestemt seg og vil ha deg med. En meddommer må gjøre noe annet. Hen må **drøfte**: undersøke saken fra flere sider *før* hen bestemmer seg.

### Problemstillingen

En drøfting begynner med et åpent spørsmål. Tre slags spørsmål ligner, men bare ett kan drøftes:`,
      { tab: [["Spørsmål", "Hva slags?"], ["Når gikk skipet sørover?", "Kan slås opp. Fredag."], ["Er ikke Alma egentlig ganske feig?", "En påstand i forkledning."], ["Er det like ille å tie som å gjøre noe galt?", "Kan drøftes."]] },
      `Prøv spørsmålet ditt på to fornuftige mennesker. Svarer de det samme med en gang, er det ikke noe å drøfte.

### To lister er ikke en drøfting

Yusuf skulle drøfte spørsmålet i den siste raden. Første forsøk så slik ut:`,
      { f: merk9(`Argumenter for at det er like ille: Resultatet er det samme. Hun kunne sagt fra. Hanna var venninna hennes. [1]
Argumenter mot: Hun hadde lovet å tie. Hun var redd. Det er verre å gjøre noe. [2]
Konklusjon: Det er både for og imot. [3]`, ["Tre gode poenger, men ingen av dem er forklart.", "Her er tre til. De møter aldri de tre første.", "Dette visste vi før vi begynte."], { tittel: "Første forsøk" }) },
      `Det som mangler, er **avveiingen**. Sidene må få snakke med hverandre: Når Hanna sier *dette*, hva svarer Alma?`,
      { f: vekt10(), t: "Det er spørsmålene under vekta som får drøftingen til å bevege seg." },
      `### Ordene som bærer

Noen få ord gjør mye av jobben i en drøfting. De står ofte først i avsnittet:

- **Snu:** *likevel, derimot, på den andre siden, men*
- **Føre videre:** *samtidig, dessuten, det samme gjelder*
- **Veie:** *avhenger av, i hvor stor grad, viktigst er, veier tyngst når*

Se etter dem i det fjerde forsøket til Yusuf.`,
      { f: merk9(`**Er det like ille å tie som å gjøre noe galt?**

Resultatet kan bli det samme. Hanna mistet reisen, og for henne spiller det kanskje ingen rolle om noen satte et komma eller lot være å nevne det. [1]

Likevel dømmer vi vanligvis den som gjør noe, hardere enn den som ser på. Den som handler, har valgt det. Den som tier, kan ha blitt overrasket, og hun kan ha lovet å holde munn. Alma hadde faktisk lovet det. [2]

Samtidig er det en forskjell på å tie i ti sekunder og å tie i to døgn. [3] Et komma settes på et øyeblikk. Tausheten må velges på nytt hver morgen, og for hver gang blir den vanskeligere å kalle en feil. Kanskje avhenger svaret derfor mindre av *hva* du gjør, og mer av hvor lenge du kunne ha gjort noe annet. [4]

Jeg mener at det som regel er verre å gjøre noe galt enn å tie om det. Men forskjellen blir mindre for hver dag som går. [5]`, ["Første side, med Hanna som eksempel.", "*Likevel* snur teksten. Den andre siden får sitt beste argument.", "*Samtidig* fører det videre i stedet for å snu tilbake.", "Avveiingen: Han finner noe det kommer an på.", "Konklusjonen svarer på spørsmålet og tar med forbeholdet."], { tittel: "Fjerde forsøk" }) },
      `### Drøft med et eksempel, ikke i løse lufta

Legg merke til at Yusuf holder fast i Hanna og Alma hele veien. Store ord som *ansvar* og *rettferdighet* blir fort tåke. Et eksempel tvinger deg til å være bestemt: Hvor lenge tidde hun? Hva kunne hun ha sagt? Bytt gjerne eksempel underveis. Holder tanken også når det gjelder en klassekamerat, eller når det gjelder noen du ikke liker? Hvis ikke, har du funnet et nytt avsnitt.

### Kronikk

En **kronikk** er en lengre artikkel i en avis der en som kan noe om et emne, forklarer og drøfter det. Den er signert med fullt navn, og ofte står det hvem skribenten er. En god kronikk begynner gjerne med noe lite og konkret, går videre til det store spørsmålet og kommer tilbake til slutt. Den kan ha en mening, men leseren skal få se hvordan skribenten kom fram til den. Du finner en i 10E.`,
      { eks: "Lag en problemstilling og en avveiing om temaet «lekser».", los: ["**Snevre inn:** Ikke *Lekser*, men *Bør lekser være frivillige på ungdomstrinnet?*", "**Prøv den:** Vil to fornuftige mennesker svare ulikt? Ja.", "**Side én:** De som har det travelt hjemme, slipper å havne bakpå.", "**Side to:** Noen trenger øvingen mest og ville kanskje valgt den bort.", "**Avveiing:** «Svaret avhenger av hva leksene er til. Er de øving, kan elevene velge selv. Er de noe timen bygger på, blir det vanskelig for dem som ikke har gjort dem.»"] },
      { feil: "Det finnes argumenter for og imot, så det er vanskelig å si.", rett: "Begge sider har et poeng, men hensynet til Hanna veier tyngst, fordi hun var den eneste som ikke visste noe.\n\nEn drøfting trenger ikke ende midt på. Den skal bare vise at du har vært på begge sider." },
      { regel: "1. Åpent **spørsmål**.\n2. Den ene siden, med sitt beste argument.\n3. Den andre siden, som *svarer* på det første.\n4. **Avveiing:** Hva kommer det an på?\n5. **Konklusjon** med forbehold.", navn: "Fem trinn" }
    ], oppg: [
      { grad: 1, sp: "Hvilke kan drøftes?\na) Hvor mange elever går i 9B?\nb) Bør 16-åringer få stemme ved valg?\nc) Hvorfor er norsk det beste faget?\nd) Når er det riktig å bryte et løfte?", svar: "b) og d). a) kan slås opp eller telles, og c) tar svaret for gitt." },
      { grad: 2, sp: "Sett inn *likevel, samtidig* eller *avhenger av*:\na) Mobilen forstyrrer. ___ er den nyttig når noen trenger hjelp.\nb) Om det er lurt å jobbe ved siden av skolen, ___ hvor mye du jobber.\nc) Alma visste det. ___ sa hun ingenting.", svar: "a) Samtidig (*Likevel* går også) b) avhenger av c) Likevel" },
      { grad: 3, sp: "Skriv om lista til et drøftende avsnitt på 80–100 ord:\nSkoleturer: + man blir bedre kjent, + man lærer noe, − det koster penger, − noen gruer seg.", svar: "For eksempel: «På en tur blir folk kjent på en annen måte enn i klasserommet. Likevel er det ikke sikkert at alle blir med på det. Den som gruer seg, kan ha det vanskeligst nettopp når det ikke finnes timer og pauser. Samtidig er det ofte små ting som avgjør: hvem man deler rom med, og om noen har spurt på forhånd. Om turen er verdt pengene, avhenger derfor mye av hvordan den blir planlagt.»" },
      { grad: 4, sp: "Drøft med 250–300 ord: «Når er det riktig å bryte et løfte om å tie?» Bruk ett eksempel fra romanen og ett fra virkeligheten.", svar: "Et godt svar veier hensynet til den som ga deg hemmeligheten, mot hensynet til den som kan bli skadet. Det sier noe om *hva det kommer an på*, for eksempel om noen er i fare. Er det alvorlig, bør man si fra til en voksen, og Alarmtelefonen 116 111 er åpen hele døgnet. Konklusjonen svarer på spørsmålet med forbehold." },
      { grad: 5, sp: "Skriv en kronikk på 400 ord om et spørsmål du har undersøkt. Begynn med noe lite og konkret, bruk minst to kilder, drøft, og kom tilbake til begynnelsen i siste avsnitt.", svar: "Et godt svar har en tydelig problemstilling, kilder som er vist i teksten, og en avveiing der sidene svarer på hverandre. Åpningen og slutten hører sammen, for eksempel ved at en ting fra første avsnitt får en ny betydning i det siste." }
    ], antall: [1, 0, 1, 1, 1] },
    { navn: "Test deg selv", km: "KM14186 KM14188 KM14192", inn: [
      `Dagen etter prosedyrene leverte Tiril dette til Noah. Hun har lest Alma høyt i ti uker og hadde fått nok av å være stille.`,
      { les: "Vi dømmer før vi har lest", av: "Kronikk av Tiril, 9B, i 9B Nytt 24. mars", tekst: `Etter den første rettsdagen skrev vi navnet på den skyldige på en lapp. 22 av 26 skrev Alma. Jeg var en av dem.

Da hadde vi lest tre sider.

Siden har jeg vært stemmen hennes. Jeg har sagt «Ingenting» elleve ganger, for Ingunn ville høre det på flere måter. Første gang sa jeg det som en som er tatt. Femte gang sa jeg det som en som er redd. Den siste gangen sa jeg det bare, og da ble det stille i rommet.

Ordet var det samme hele tida. Det var vi som hadde bestemt hva det betydde.

Slik er det ikke bare i bøker. Når det kommer en video av en krangel i skolegården, vet alle i løpet av en time hvem som er skurken. Ingen spør hva som skjedde før opptaket begynte. På den ene siden er det bra at folk bryr seg. Den som filmer, kan vise noe som ellers ville blitt skjult. På den andre siden er tolv sekunder ikke en hel sak. Det er et utdrag.

Likevel kan vi ikke la være å mene noe før vi vet alt. Da ville vi aldri ha ment noe. Kanskje holder det å huske hvor mye vi har lest når vi mener det.

Jeg har fortsatt lappen min. Jeg har ikke strøket navnet. Jeg har skrevet «side 7» bak det.` },
      `### Slik er den bygd

Kronikken begynner med en lapp og slutter med den samme lappen. I mellomtida har den fått en ny betydning. Det kalles en **ramme**, og det er en av de enkleste måtene å få en tekst til å føles ferdig på.

Legg også merke til hvordan hun går fra det lille til det store. Først kommer ett ord, «Ingenting». Så kommer en påstand om hvordan vi leser. Så kommer skolegården, som gjelder alle. Drøftingen ligger i det femte og sjette avsnittet, og den er merket med *På den ene siden, På den andre siden* og *Likevel*.

### Slik kan du svare på en slik tekst

Får du spørsmål om en meningstekst, vil de som regel vite fire ting. Du har øvd på alle sammen i dette kapitlet:`,
      { tab: [["De spør om", "Du ser etter"], ["Hva mener skribenten?", "påstanden, gjerne mot slutten (10A)"], ["Hvordan virker språket?", "to grep med virkning (10B, 10C)"], ["Hvordan er den bygd?", "ramme, vending, avveiing (10D)"], ["Hva mener du selv?", "et svar til det beste argumentet (10A)"]] },
      `Det siste punktet er det mange hopper over. Du blir ikke bedømt etter om du er enig, men etter om du svarer på det teksten faktisk sier.

Nå er det bare én rettsdag igjen, og ingen får legge fram noe nytt. Det du har, er det du selv har skrevet ned underveis. Finn fram notatene dine, og se på spalten «Jeg tror». Er det noe der som burde ha stått i «Det står», eller omvendt?`
    ], oppg: [
      { grad: 1, sp: "Svar kort:\na) Hvor mange i klassen skrev Alma på lappen?\nb) Hva har Tiril skrevet bak navnet?\nc) Hvilket ord har hun sagt elleve ganger?", svar: "a) 22 av 26 b) «side 7» c) «Ingenting»" },
      { grad: 2, sp: "Finn setningen der Tiril tydeligst sier hva hun mener vi bør gjøre.", svar: "«Kanskje holder det å huske hvor mye vi har lest når vi mener det.»" },
      { grad: 3, sp: "Hva betyr det at Tiril skriver «side 7» bak navnet i stedet for å stryke det?", svar: "Hun viser hvor langt hun hadde lest da hun bestemte seg. Hun later ikke som om hun aldri mente det, men hun gjør dommen mindre sikker. Lappen er blitt et bilde på hele kronikken: Vi må huske hva vi visste da vi dømte." },
      { grad: 4, sp: "Tiril skriver at tolv sekunder «er et utdrag». Hva sammenligner hun, og hvor godt er argumentet? Skriv 150 ord, og ta med det beste motargumentet.", svar: "Hun sammenligner en video med de første sidene i en roman. Argumentet er godt fordi begge kan mangle det som kom før. Et motargument er at videoen viser noe som faktisk skjedde, mens Peder i romanen forteller etter hukommelsen, og at noen handlinger er gale uansett hva som skjedde først." },
      { grad: 5, sp: "Hold din egen prosedyre på to–tre minutter. Du skal be om frifinnelse eller domfellelse på det *andre* tiltalepunktet. Bruk to bevis, én innrømmelse og høyst to retoriske grep. Skriv den ned som stikkord på et kort.", svar: "Et godt svar åpner med noe bestemt, viser til bevis med bokstav eller side, sier høyt hva som taler imot, og slutter med en setning tilhørerne kan huske. Kortet har høyst 30 ord. Øv én gang alene og én gang for en annen, og ta tida." }
    ] }
  ],
  sam: ["Et argument har påstand, begrunnelse og noe underforstått. Si det underforståtte høyt.", "Spør om begrunnelsen er sann, og om den er relevant.", "Retoriske grep virker når de er få og valgt med vilje.", "Å innrømme noe gir tillit.", "Analyse av en tale: situasjon, grep, eksempel, virkning.", "En drøfting begynner med et åpent spørsmål og må ha en avveiing.", "En kronikk går gjerne fra noe lite og konkret til et stort spørsmål og tilbake igjen."] }]];
}
