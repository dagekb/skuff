/* Norsk 9, kapittel 4: Brevet fra København (s9-spraakhistorie, l9-dialekter, å lese gammelt riksmål). Edvards brev er skrevet for boka i 1907-rettskriving. Dagboka fra Lind i 4D er også funnet på. */
{
const { nn, da, r9, c9, p9, t9, ark9, aapner9, merk9, setn9, boks9, brev9, bevis9, chat9, ROD9, BLA9, GRO9, OKR9, GRA9, LIL9, SV9, ARK9 } = BOKER["norsk-9"].v;
const BREV1 = `Kjære Hanna!

Jeg har netop telegrafert til dig, og nu sitter jeg paa værelset mit og skriver det samme en gang til, for et telegram er en liten ting. Fru Winther har set billederne dine. Hun sat længe med det av naustene i sne, og saa spurte hun hvor gammel du var. Da jeg sa atten, sa hun at det var paa tide.

Hun trænger en elev i mørkerummet, men hun venter ikke længer end til lørdag den 25. Kommer du ikke da, tar hun en anden. Vent derfor ikke paa dette brev, men ta den første baat som gaar!

Telegrafisten her paa hovedstationen lo av mig. Jeg strøk og strøk for at spare penger. Tegn satte jeg ikke, for det maa man be om og betale for, og hvem betaler vel for et komma? Jeg som sætter dem hele dagen uten at faa en øre ekstra! Men du kjender mig, og du forstaar altid hvad jeg mener.

Jeg staar paa kaien hver morgen fra paa søndag av.

Hils Alma, og hils den lille budgutten som kan læse nu.`;
const tre9 = (x, y, b, h, a, l2, f) => r9(x - b / 2, y, b, h, `color-mix(in srgb,${f} 16%,var(--kort))`, 7, `stroke="${f}" stroke-width="2.4"`) + (l2 ? t9(x, y + h / 2 - 5, a, { s: 20, v: 700 }) + t9(x, y + h / 2 + 18, l2, { s: 17, v: 500 }) : t9(x, y + h / 2 + 7, a, { s: 20, v: 700 }));
const pil = (x, y1, y2, f) => p9(`M${x} ${y1}V${y2 - 3}`, "none", f, 3) + p9(`M${x - 7} ${y2 - 11}L${x} ${y2 - 2}L${x + 7} ${y2 - 11}`, "none", f, 3);
const elver = () => ark9(640, 520, tre9(320, 6, 400, 56, "norrønt", "talt og skrevet, ca. 700–1350", OKR9)
  + pil(165, 62, 100, GRO9) + pil(475, 62, 100, BLA9)
  + tre9(165, 100, 290, 58, "dialektene", "slik folk fortsatte å snakke", GRO9) + tre9(475, 100, 290, 58, "dansk skriftspråk", "etter svartedauden og unionen", BLA9)
  + pil(165, 158, 204, GRO9) + pil(475, 158, 204, BLA9)
  + tre9(165, 204, 290, 58, "Ivar Aasen", "samler dialektene, 1840-årene", GRO9) + tre9(475, 204, 290, 58, "Knud Knudsen", "gjør dansken norskere", BLA9)
  + pil(165, 262, 306, GRO9) + pil(475, 262, 306, BLA9)
  + r9(20, 306, 600, 50, `color-mix(in srgb,${OKR9} 18%,var(--kort))`, 7, `stroke="${OKR9}" stroke-width="2.4"`) + t9(320, 338, "1885: Stortinget likestiller dem", { s: 20, v: 700 })
  + pil(165, 356, 398, GRO9) + pil(475, 356, 398, BLA9)
  + tre9(165, 398, 290, 58, "landsmål", "fra 1929: nynorsk", GRO9) + tre9(475, 398, 290, 58, "riksmål", "fra 1929: bokmål", BLA9)
  + t9(320, 494, "I dag: to likestilte skriftformer av norsk", { s: 20, v: 600 }), "To veier fra norrønt. Den ene går gjennom dialektene, Ivar Aasen og landsmålet til nynorsk. Den andre går gjennom dansk skriftspråk, Knud Knudsen og riksmålet til bokmål. I 1885 ble de likestilt, og i 1929 fikk de navnene nynorsk og bokmål.", 560);

const grenser = () => { const X = a => 40 + (a - 1860) * 3.4, rad = (y, t, a, l, f) => r9(40, y, X(a) - 40, 34, `color-mix(in srgb,${f} 26%,var(--kort))`, 4, `stroke="${f}" stroke-width="2"`) + t9(46, y - 8, t, { s: 19, a: "start" }) + t9(X(a) + 10, y + 24, l, { s: 20, a: "start", v: 700 }); return ark9(640, 250, rad(28, "stor bokstav i substantiv", 1895, "sist på 1800-tallet", LIL9) + rad(102, "b, d, g der vi har p, t, k", 1907, "1907", BLA9) + rad(176, "aa der vi har å", 1917, "1917", GRO9) + p9("M40 226H620", "none", GRA9, 2.5) + [1860, 1900, 1950, 2000].map(a => p9(`M${X(a)} 220V232`, "none", GRA9, 2.5) + t9(X(a), 248, a, { s: 17 })).join(""), "Tidslinje fra 1860 til i dag med tre striper. Stor bokstav i substantiv varer til sist på 1800-tallet, b, d, g for p, t, k til 1907 og aa for å til 1917.", 540); };

const nokler = () => ark9(640, 176, [["Bog", "bok", "liten bokstav, k for g"], ["gik", "gikk", "dobbel konsonant"], ["efter", "etter", "tt for ft"], ["paa", "på", "å for aa"]].map(([a, b, h], i) => { const x = 8 + (i % 2) * 320, y = 6 + Math.floor(i / 2) * 88; return r9(x, y, 304, 76, `color-mix(in srgb,${OKR9} 14%,var(--kort))`, 7, `stroke="${OKR9}" stroke-width="2.2"`) + t9(x + 74, y + 33, a, { s: 24, v: 700, f: GRA9 }) + p9(`M${x + 132} ${y + 26}h36m-10 -9l11 9l-11 9`, "none", OKR9, 2.8) + t9(x + 230, y + 33, b, { s: 24, v: 700 }) + t9(x + 152, y + 62, h, { s: 18, v: 500 }); }).join(""), "Fire nøkler til en gammel tekst: Bog blir bok, gik blir gikk, efter blir etter og paa blir på.", 540);
BOKER["norsk-9"].mer = [...(BOKER["norsk-9"].mer || []), () => [{ navn: "Brevet fra København", f: aapner9(4), laer: ["å lese en tekst fra før rettskrivingen ble norsk", "å forklare hvorfor vi har både bokmål og nynorsk", "å høre hva en dialekt forteller om sted og tid", "å tenke over holdninger til språk, også dine egne"],
  inn: [`Den fjerde torsdagen la Ylva fram brevet som kom for sent. Det var det lange brevet Edvard skrev samme kveld som telegrammet. Det brukte ti dager. Peder fikk lese det seksti år senere, og det er gjengitt i romanen fra side 58.`,
    { f: bevis9("C", "Edvards brev", brev9(BREV1, { sted: "Kjøbenhavn, 13. november 1911", hils: "Din bror\nEdvard", b: 600 })) },
    `«Der står det», sa Ylva. «Han satte ikke noe tegn, og han hadde ikke bedt om det. Kommaet kom til på Gråvær.»

«Det har ingen sagt imot», sa Sunniva på bokmål, for å gjøre et poeng ut av det.

Samir hadde stoppet på et annet sted. «Hvorfor skriver han *dig* og *paa*?» spurte han. «Er han dansk nå?»`],
  del: [
    { navn: "Å lese et gammelt brev", km: "KM14195 KM14193", inn: [
      `Edvard er fra Gråvær, og han skriver norsk. I 1911 så vanlig norsk slik ut. Skriftspråket het **riksmål**, og det var på vei bort fra dansk, men det var ikke kommet lenger. Fire år før hadde rettskrivingen fått den første store norske reformen, og den neste kom i 1917. Brevet ligger midt mellom.

En gammel tekst ser vanskeligere ut enn den er. Som regel trenger du bare fire nøkler:`,
      { tab: [["Det står", "Vi skriver", "Nøkkel"], ["paa, gaar, baat, faa", "på, går, båt, få", "*aa* er *å*. Bokstaven å kom inn i rettskrivingen i 1917."], ["dig, mig, nu, hvad", "deg, meg, nå, hva", "Småordene var fortsatt danske."], ["kjender, en anden, længer", "kjenner, en annen, lenger", "*nd* er ofte *nn*, og *æ* er ofte *e*."], ["mit, set, netop", "mitt, sett, nettopp", "Mangler det en konsonant? Prøv å doble den."]], t: "Fire nøkler til en tekst fra omkring 1911." },
      `Er teksten eldre enn 1907, trenger du to til. Da finner du *b, d* og *g* der vi har *p, t* og *k*: *Tab, Mad, Bog*. I mange tekster fra 1800-tallet har substantivene stor forbokstav også, slik du så hos Kielland i kapittel 3.

### Les høyt

Det beste trikset er gratis: Les teksten høyt med din egen uttale. «Jeg har netop telegrafert til dig» høres helt vanlig ut. Det er øyet som stopper, ikke øret. Slik leste folk den gangen også. En lærer i Bergen og en fisker i Lofoten så det samme *dig* på papiret, og de sa det hver på sin måte.

### Ord som har flyttet på seg

Noen ord ser kjente ut, men har skiftet mening eller er på vei ut. Dem må du slå opp, for der hjelper ikke øret:`,
      { tab: [["Ord i brevet", "Betyr her"], ["værelse", "et leid rom, en hybel"], ["mørkerum", "rom uten dagslys, der man fremkalte fotografier"], ["hovedstation", "den største telegrafstasjonen i byen"], ["sætter dem hele dagen", "Edvard er typograf. Han *setter* tekst med blytyper, også komma."]] },
      { f: merk9(`Tegn satte jeg ikke, for det maa man be om og betale for, [1] og hvem betaler vel for et komma? [2] Jeg som sætter dem hele dagen uten at faa en øre ekstra! [3]`, ["Opplysning: Skilletegn ble ikke sendt av seg selv. Slik var det også i virkeligheten.", "Et spørsmål uten svar. Han venter at Hanna skal le.", "*At* foran infinitiv er *å* i dag. Vitsen er at han lever av å sette komma."]), t: "Ett avsnitt, lest med kritisk blikk. Hva opplyses, og hva er tonen?" },
      `### Hva kan et brev bevise?

Et brev er en **førstehåndskilde**: Edvard forteller om noe han selv gjorde, den samme dagen. Det er sterkt. Men det beviser bare det han kan vite.`,
      { eks: "Hva kan retten bruke Edvards brev til? Gå gjennom det med tre spørsmål.", los: ["**Hva vet han?** At han ikke satte tegn i telegrammet, hva han mente med det, og når fristen var.", "**Hva vet han ikke?** Hva som skjedde da telegrammet kom fram. Han var i København.", "**Hvorfor skriver han?** For å få Hanna til å skynde seg, ikke for å skylde på noen. Da han skrev, visste han ikke at noe var galt. Det gjør brevet mer troverdig enn klagen han sendte etterpå.", "**Konklusjon:** Brevet beviser at kommaet ikke kom fra avsenderen. Det sier ingenting om hvem på Gråvær som satte det."] },
      { feil: "Folk kunne ikke rettskriving i 1911. De skrev *dig* og *netop*.", rett: "Edvard skriver helt riktig etter reglene som gjaldt i 1911.\n\nReglene er endret siden. Om hundre år vil noen lese det du skriver nå, og synes at det ser rart ut." },
      { regel: "Når du leser en gammel tekst:\n1. Les den høyt i vanlig fart.\n2. Bytt ut: *aa* til *å*, *æ* til *e*, *b/d/g* til *p/t/k*.\n3. Slå opp ord som ser kjente ut, men ikke passer.\n4. Spør hvem som skrev til hvem, og hvorfor.\n5. Døm den etter sin egen tids regler.", navn: "Framgangsmåte" },
      { snakk: "Edvard tror at Hanna alltid forstår hva han mener. Når skriver *du* så kort at den andre må gjette? Har det gått galt?" }
    ], oppg: [
      { grad: 1, sp: "Skriv ordene slik vi skriver dem i dag:\na) paa\nb) dig\nc) hvad\nd) længer\ne) forstaar", svar: "a) på b) deg c) hva d) lenger e) forstår" },
      { grad: 2, sp: "Skriv om til moderne bokmål: «Vent derfor ikke paa dette brev, men ta den første baat som gaar!» Hvilket ord ville du flyttet eller bøyd annerledes i dag?", svar: "«Vent derfor ikke på dette brevet, men ta den første båten som går!» *Dette brev* og *den første baat* har fått bestemt form: *brevet, båten*. Det er lov å skrive *dette brev* i bokmål i dag også, men det virker høytidelig." },
      { grad: 3, sp: "Brevet er på over 160 ord, telegrammet på seks. Finn to opplysninger i brevet som ville hindret misforståelsen hvis de hadde stått i telegrammet. Hvor mange ord trengte han?", svar: "Fristen (lørdag den 25.) og oppfordringen «ta den første baat». For eksempel KOM MED FØRSTE BAAT EDVARD: fem ord, og umulig å misforstå. Det hadde vært kortere enn det han sendte." },
      { grad: 4, sp: "Hanna fikk brevet torsdag 23. november. Skipet sørover gikk dagen etter, og reisen til København tok fem–seks døgn. Rakk hun fristen? Forklar med datoer. Hva hvis hun hadde tatt skipet fredagen før?", svar: "Nei. Fredag 24. november pluss fem døgn er onsdag 29. november. Fristen var lørdag 25. Med skipet fredag 17. november ville hun ha vært framme 22. eller 23. november, altså i tide." },
      { grad: 5, sp: "Skriv et brev på 150–200 ord fra deg selv til en som skal lese det om hundre år. Skriv vanlig norsk fra i dag. Legg så på et ark med «nøkler»: fem ord eller uttrykk du tror leseren må slå opp, med forklaring.", svar: "Et godt svar velger ord som er vanlige nå, men knyttet til ting som kan forsvinne (*legge på*, *lader*, *story*), og forklarer dem uten å bruke andre ord av samme slag." }
    ] },
    { navn: "Hvorfor har vi to skriftspråk?", ferd: ["s9-spraakhistorie"], km: "KM14195", inn: [
      `Noah ville skrive en sak om dette til nettavisa, og det første utkastet hadde overskriften «Danskene tok språket vårt». Ravdna strøk den. «Ingen tok det», sa hun. «Folk snakket som før. Det var pennen som ble dansk.»

Det er kjernen i hele historien. **Talespråk** og **skriftspråk** er to ting, og i Norge gikk de hver sin vei i mer enn fire hundre år.

### Fra norrønt til dansk

I vikingtida og middelalderen snakket folk her **norrønt**. De skrev det også, først med runer og senere med latinske bokstaver, som kom med kristendommen. Språket hadde fire kasus, slik islandsk fortsatt har.

I 1349 kom svartedauden. Mange av dem som kunne skrive, var prester, og mange av dem døde. Norge kom i union med Danmark, kongen satt i København, og i løpet av 1500-tallet var skriftspråket i Norge blitt dansk. Bibelen, lovene og salmebøkene sto på dansk. På kjøkkenet og i båtene snakket folk som før, og talen forandret seg videre på egen hånd fra dal til dal. Slik ble dialektene til.`,
      { f: elver(), t: "To veier fra det samme språket." },
      `### 1814, og to svar

I 1814 ble unionen med Danmark brutt. Norge fikk en grunnlov og et storting, men skriftspråket var dansk. Hva skulle man gjøre med det? To menn ga hvert sitt svar. Begge kom fra små kår på landet, og begge hadde arbeidet som lærere. De ville omtrent det samme på lang sikt, men på hver sin måte.`,
      { tab: [["", "Ivar Aasen (1813–1896)", "Knud Knudsen (1812–1895)"], ["**Ville**", "bygge et nytt skriftspråk på dialektene", "gjøre det danske norskere, litt etter litt"], ["**Bygde på**", "det folk på landet sa, fra bygd til bygd", "det utdannede folk i byene sa"], ["**Gjorde**", "reiste rundt i 1840-årene og samlet ord og former, skrev grammatikk og ordbok", "foreslo nye skrivemåter og norske ord i stedet for fremmede"], ["**Kalte den andre måten**", "–", "«Bråhastens Vej». Sin egen kalte han «Gradvishetens Vej»."]] },
      `Slik kunne det språket Aasen laget, se ut. Han ga ut sangen «Nordmannen» første gang i 1863, og linjene er senere sunget så mye at folk glemmer hvor nye de var. Skrivemåten varierer litt fra utgave til utgave:`,
      { les: "Fra «Nordmannen»", av: "Ivar Aasen, 1863", dikt: true, tekst: nn(`Millom Bakkar og Berg ut med Havet
heve Nordmannen fenget sin Heim,
der han sjølv heve Tufterna gravet
og sett sjølv sine Hus uppaa deim.`) },
      `*Tufterna* er tuftene, det man bygger et hus på. *Heve fenget* er *har fått*. Substantivene har stor bokstav, for det var vanlig den gangen, også hos Aasen.

Knudsen fikk gjennom sine forslag langsommere, men mange av dem bruker du hver dag. Han ville ha *p, t, k* for dansk *b, d, g*, og han ville ha korte former som *mor* og *far* i stedet for *Moder* og *Fader*. Ordet *ordskifte* er hans. Det er også *allmennskole*.

### Likestilt, og så reformer

12. mai 1885 vedtok Stortinget at «det norske Folkesprog» skulle likestilles med det vanlige bokspråket. 78 stemte for og 31 mot. Vedtaket kalles **jamstillingsvedtaket**. Siden har begge skriftspråkene blitt endret mange ganger. Reformen i 1907 ga riksmålet harde konsonanter, og i 1917 kom *å* og mange flere norske former. I 1929 fikk de to navnene **bokmål** og **nynorsk**. I store deler av 1900-tallet håpet politikerne at de to kunne smelte sammen til ett, *samnorsk*. Det ble de ikke, og målet er gitt opp.

### Status i dag

*Status* betyr her to ting: hva loven sier, og hvordan det er i praksis.`,
      { tab: [["", "I loven", "I praksis"], ["**Bokmål**", "likestilt med nynorsk", "brukes av de fleste, og dominerer i aviser, reklame og på nett"], ["**Nynorsk**", "likestilt med bokmål", "hovedmål for 11 av 100 elever i grunnskolen i 2025, mest på Vestlandet"], ["**Samiske språk**", "urfolksspråk, likeverdige med norsk", "små språk som skal vernes og tas i bruk igjen"], ["**Norsk tegnspråk**", "likeverdig med norsk som språklig uttrykk", "førstespråk for mange døve"]] },
      `At to språk er likestilt, betyr ikke at de er like store. Det betyr at staten skal behandle dem likt. Derfor får du skjemaer, eksamen og offentlige nettsider på begge, og derfor lærer du begge.`,
      { eks: "Forklar med tre–fire setninger hvorfor Edvard i 1911 skriver «dig», mens Hanna snakker dialekt og sier «deg». Bruk ordene *skriftspråk*, *talespråk* og *dansk*.", los: ["**Begynn med skillet:** Edvard bruker et *skriftspråk*. Det Hanna sier, er *talespråk*.", "**Forklar hvor skriftspråket kom fra:** I flere hundre år skrev nordmenn *dansk*, og riksmålet i 1911 var fortsatt preget av det.", "**Forklar hva som skjedde med talen:** Folk hadde snakket dialekt hele tida, og den ble ikke dansk.", "**Sett sammen:** «Edvard bruker riksmål, et skriftspråk som var bygd på dansk. Derfor skriver han *dig*. Hanna snakker dialekt, og talespråket hadde utviklet seg på egen hånd siden norrøn tid. De to snakker altså omtrent likt, men papiret hans har en annen historie.»"] },
      { feil: "Nynorsk er en dialekt fra Vestlandet.", rett: "Nynorsk er et skriftspråk, bygd på dialekter fra store deler av landet.\n\nIngen snakker nynorsk eller bokmål helt slik det skrives. De som snakker dialekt, kan skrive begge deler." },
      { visste: "Mye av det vi kaller norsk, er lånt. *Betale* og *språk* kom fra lavtysk, handelsspråket i middelalderen. *Paraply* er fransk og satt sammen av ord for «beskytte» og «regn». *Vindu* er derimot norrønt, *vindauga*, altså «vindøye», og ble først brukt om et lufthull." },
      { regel: "Huskeliste i seks steg:\n1. **Norrønt** tales og skrives.\n2. **Dansk** blir skriftspråk. Dialektene lever videre.\n3. **1814:** Unionen brytes.\n4. **Aasen** bygger på dialektene, **Knudsen** fornorsker dansken.\n5. **1885:** De to likestilles.\n6. **1929:** Navnene *nynorsk* og *bokmål*.", navn: "Kort fortalt" },
      { tenk: "Hva kunne ha skjedd hvis Norge bare hadde beholdt dansk som skriftspråk etter 1814? Finnes det land som har gjort det slik?", svar: "Da ville vi skrevet omtrent som danskene, slik folk i Østerrike skriver tysk og folk i USA skriver engelsk. Det går an å ha en egen stat uten et eget skriftspråk. I Norge mente mange at avstanden mellom tale og skrift gjorde skolen vanskelig, og at et eget land burde ha sitt eget språk." }
    ], oppg: [
      { grad: 1, sp: "Sett i riktig rekkefølge:\na) Navnene bokmål og nynorsk blir tatt i bruk.\nb) Svartedauden kommer til Norge.\nc) Stortinget likestiller de to skriftspråkene.\nd) Unionen med Danmark blir brutt.", svar: "b (1349), d (1814), c (1885), a (1929)." },
      { grad: 2, sp: "Forklar forskjellen på hva Aasen og Knudsen ville. Bruk én setning på hver.", svar: "Aasen ville lage et nytt norsk skriftspråk ut fra dialektene. Knudsen ville endre det danske skriftspråket gradvis, ut fra uttalen til utdannede folk." },
      { grad: 3, sp: "Finn fem ord i strofen av Aasen som er annerledes i dagens nynorsk. Slå dem opp, og skriv hvordan de skrives nå.", svar: "For eksempel: Millom – mellom, heve – har, fenget – fått, Tufterna – tuftene, gravet – grave, uppaa – oppå, deim – dei. Sjekk formene i Nynorskordboka." },
      { grad: 4, sp: "Noah vil ha overskriften «Danskene tok språket vårt». Skriv et kort svar til ham der du forklarer hva som er galt, og foreslår en bedre overskrift. Bruk minst tre fakta.", svar: "Et godt svar skiller mellom tale og skrift. Fakta kan være: Folk fortsatte å snakke dialekt, mange skriveføre døde i svartedauden, kongen og kirken brukte dansk, og ingen forbød norsk tale. Overskrift: «Slik ble pennen dansk» eller «Vi snakket norsk og skrev dansk»." },
      { grad: 5, sp: "«Norge bør fortsatt ha to norske skriftspråk.» Skriv 250–300 ord der du bruker språkhistorien som begrunnelse, uansett hva du mener. Du skal ha med ett argument mot ditt eget syn og svare på det.", svar: "Et godt svar bruker historien til noe: For eksempel at nynorsk gir folk et skriftspråk nær talen, eller at to skriftspråk koster tid og penger. Det skiller mellom lov og praksis, og motargumentet er et som motstanderne faktisk bruker." }
    ], antall: [1, 1, 0, 0, 1] },
    { navn: "Hva dialekten røper", ferd: ["l9-dialekter"], km: "KM14196 KM14195", inn: [
      `Ylva prøvde seg som Hanna en gang, på dialekt. Det varte i to replikker. «Du har tre landsdeler i den setningen», sa Ravdna.

En **dialekt** er talemåten på et sted. Ingen snakker uten, for også det som høres nøytralt ut, hører til et sted og et miljø. De største ordene røper lite. Se heller etter de minste: hva folk sier for *jeg, ikke, hva* og *dere*.`,
      { tab: [["Hvor", "«Jeg vet ikke hva dere vil.»", "Se etter"], ["Innlandet", "Je veit itte å døkk vil.", "*je, itte, døkk*"], ["Trøndelag", "Æ veit itj ka dokker vil.", "*æ* og *itj*"], ["Vestlandet", "Eg veit ikkje ka de vil.", "*eg* og *ikkje*"], ["Nord-Norge", "Æ veit ikkje ka dokker vil.", "*æ* og *ikkje*"]], t: "Forenklet: Innenfor hver landsdel finnes det mange måter å si det på." },
      `Legg merke til at ett tegn aldri er nok. *Æ* brukes både i Trøndelag og i Nord-Norge, og flere steder i sør. Det er **kombinasjonen** som avgjør: *æ* sammen med *itj* peker mot Trøndelag, *æ* sammen med *ikkje* peker lenger nord.

### Lyder du kan lytte etter

Noen trekk hører du bare når noen snakker:

- **Tonegangen.** Si *sola* på dialekten din. Begynner ordet lavt og stiger, hører du til på Østlandet eller i Trøndelag. Begynner det høyt og faller, hører du til på Vestlandet eller i Nord-Norge.
- **Tykk l** i ord som *sol* og *gård* er vanlig på Østlandet og i Trøndelag, men uvanlig på Vestlandet.
- **Skarre-r** uttales bak i halsen. Den er vanlig på Sørlandet og Sørvestlandet, der den kom omkring 1800, og den sprer seg fortsatt.
- **Bløte konsonanter** finner du langs kysten i sør: *gade, kage, skib*. Ligner det dansk? Ja, men det kommer fra talen, ikke fra det danske skriftspråket.

### Språk som endrer seg

Dialektene er ikke det samme som i Hannas tid. Mange ord fra fiske og gårdsarbeid er borte fordi arbeidet er borte. Trekk fra byene sprer seg til bygdene rundt. Mange unge sier *kj* som *sj*, så *kino* begynner som *ski*. Det siste får noen voksne til å skrive leserinnlegg. Slike innlegg har blitt skrevet om ungdommens språk så lenge det har vært aviser, og ungdommene de første av dem handlet om, er for lengst døde av alderdom, med sine egne klager over de unge.

En talemåte kan også følge **alder**, **miljø** eller **språkbakgrunn**. I områder der mange er flerspråklige, har unge tatt i bruk ord og ordstilling fra flere språk, og de gjør det gjerne bare med hverandre. Med læreren snakker de annerledes. Slik gjør vi alle: Vi har flere måter å snakke på og skifter mellom dem uten å tenke over det.

### Holdninger

«Så koselig du snakker», sa en kunde til Sunniva da hun hadde sommerjobb i kiosken. Hun hadde sagt at isen kostet 38 kroner.`,
      { f: chat9([["Sunniva", nn("han sa at eg snakka koseleg. eg selde han ein is"), 1], ["Ravdna", "de spør meg om jeg kan si noe"], ["Sunniva", nn("på samisk?"), 1], ["Ravdna", "ja. sånn bare. si noe"], ["Sunniva", nn("kva seier du då"), 1], ["Ravdna", "38 kroner"]]), t: "To som er vant til at språket deres blir lagt merke til før det de sier." },
      `En **holdning** til et språk handler sjelden om språket. Den handler om hva vi tror om folkene som snakker det. Vi hører en dialekt og tenker *bonde*, *snobb*, *morsom* eller *smart*, og alt dette er noe vi har lært. Det merkes best når det går galt: når noen legger om dialekten på jobbintervju, eller slutter å snakke samisk på bussen.

I Norge står dialektene sterkt. Du kan bruke din egen på TV, i Stortinget og på universitetet, og det finnes ingen offisiell norsk uttale. I mange andre land er det ikke slik. Likevel er det forskjell på hva som er *lov*, og hva folk *tør*.`,
      { eks: "Hvor kommer personen fra? «Æ sku ha ringt dæ, men æ hadd itj tid. Ka du gjord i helga?» Forklar hvordan du kommer fram til det.", los: ["**Finn småordene:** *æ* (jeg), *dæ* (deg), *itj* (ikke), *ka* (hva).", "**Æ alene** passer både i Trøndelag og Nord-Norge.", "**Itj avgjør.** Det peker mot Trøndelag.", "**Se etter flere tegn:** *hadd* og *gjord* har mistet siste vokal. Det finnes både i Trøndelag og flere steder i Nord-Norge, så det støtter svaret, men beviser det ikke alene.", "**Svar:** Trolig Trøndelag. Skriv *trolig*, for en skrevet setning er alltid forenklet."] },
      { feil: "Hun snakker feil, for det heter ikke *hu*.", rett: "Hun snakker dialekt. *Hu* er vanlig mange steder i talen. I bokmål *skriver* vi *hun*.\n\nRett og galt i språk gjelder skriftspråket. Talemålet har regler også, men dem lærte hun hjemme før hun begynte på skolen." },
      { regel: "- Se etter **flere tegn på en gang**, særlig i småordene.\n- En dialekt er ikke riktigere enn en annen.\n- Språk endrer seg med sted, tid, alder og miljø.\n- Hører du deg selv mene noe om en talemåte, så spør: Hva er det egentlig jeg mener noe om?", navn: "Husk" },
      { snakk: "Har du endret måten du snakker på for å passe inn et sted? Hva endret du, og hva fikk deg til å gjøre det? Du bestemmer selv hvor mye du vil si." }
    ], oppg: [
      { grad: 1, sp: "Hvilken landsdel peker setningen mot?\na) Eg veit ikkje kor han bur.\nb) Je såg døkk itte.\nc) Æ veit itj, æ.", svar: "a) Vestlandet (*eg* og *ikkje*). b) Innlandet på Østlandet (*je, døkk, itte*). c) Trøndelag (*æ* og *itj*)." },
      { grad: 2, sp: "Skriv setningen «Jeg så ikke hva dere gjorde» slik du selv ville sagt den. Sammenlign med en i klassen som snakker annerledes, eller med noen du har hørt på TV. Hvilke ord skiller dere?", svar: "Svaret avhenger av dialekten din. Se særlig på *jeg, ikke, hva* og *dere*, og på verbet (*så/såg, gjorde/gjor*)." },
      { grad: 3, sp: "Forklar forskjellen på dialekt og skriftspråk. Bruk Hanna og Edvard som eksempler. Hva ville skjedd hvis Edvard hadde ringt i stedet for å skrive?", svar: "Dialekt er tale på et sted, skriftspråk er felles regler for skrift. Edvard skriver riksmål, men snakker som på Gråvær. Hadde han ringt, ville Hanna hørt både dialekten, tonen og pausene, og da hadde ingen trengt et komma." },
      { grad: 4, sp: "«Så koselig du snakker!» Er det en kompliment? Skriv et avsnitt der du forklarer hvordan setningen kan oppfattes av den som sier den, og av den som får høre den.", svar: "Den som sier det, mener det gjerne vennlig. Den som hører det, kan oppleve at samtalen skifter fra *hva* hun sa til *hvordan* hun sa det, og at dialekten er noe pussig. Et godt svar holder de to fra hverandre og sier ikke at en av dem må ha rett." },
      { grad: 5, sp: "Undersøk ett dialekttrekk der du bor. Spør tre personer i ulik alder hvordan de sier ti ord du har valgt (for eksempel *melk, kino, boka, ikke, hjemme*). Sett svarene i en tabell, og skriv 150 ord om hva du fant. Hva kan du *ikke* slutte ut fra tre personer?", svar: "Et godt svar har en ryddig tabell, sier hva som skiller de tre, og er forsiktig: Tre personer kan ikke vise at «alle unge» sier noe. De kan vise at det finnes en forskjell som er verdt å undersøke videre." }
    ], antall: [1, 1, 1, 1, 0] },
    { navn: "Test deg selv", km: "KM14195 KM14196 KM14193", inn: [
      `Ravdna hadde med seg en gammel kontorprotokoll som hun hadde funnet på loppemarked. Den var tom. Hun fylte inn tre sider selv, som om noen på det samme stedet hadde ført den i 150 år, og ba klassen finne ut når hver side skulle være skrevet.`,
      { les: "Tre sider fra kjøkkenet", av: "Ravdna, 9B", tekst: `**Side A**

Idag kom Baaden med Kaffe, Salt og et Brev. Vi sad i Kjøkkenet alle syv, og Præsten læste høit. Min Søster skriver fra Bergen, at hun har faaet Plads hos en Kjøbmand, og at Folk der gaar med Paraply, selv naar det ikke regner. Moder troede det ikke.

**Side B**

Det var en fra kommunen her i dag og målte opp for kabelen. Vi får strøm til jul, sa han. Mor spurte hva vi skal med lys når vi vet hvor alt står. Hun har alt bestilt komfyr. Det har hun ikke sagt til noen, men jeg så brevet.

**Side C**

ferja var innstilt igjen så vi fikk ikke pakka før i dag. bestemor spør om det går an å skrive ut bilder fra telefonen for hun vil ha dem i vinduskarmen sånn at de kan se på hverandre. ho sa det sånn. at de kan se på hverandre` },
      `### Slik daterer du en tekst

Du trenger ikke gjette på følelsen. Se etter spor av to slag, akkurat som en etterforsker:

**Spor i språket.** Er det stor bokstav i substantivene? Står det *aa* eller *å*? *Troede* eller *trodde*? Er småordene danske? Skrivemåten kan sjelden fortelle det nøyaktige året, men den kan gi deg en grense: En tekst med *å* i alle ord er neppe eldre enn 1917.

**Spor i innholdet.** Hva finnes i teksten? Paraply, strøm, komfyr, telefon med bilder. Ting har en alder. Her må du slå opp når tingen ble vanlig, ikke når den ble oppfunnet. Det er ofte flere tiår imellom.

De to slagene skal passe sammen. Gjør de ikke det, har du enten funnet en forfalskning, en gammel forfatter som skriver slik hen lærte på skolen, eller en feil i din egen tidslinje. Alle tre deler er interessante.

På neste figur ser du tre grenser du kan bruke:`,
      { f: grenser(), t: "Når skrivemåtene gikk ut av bruk i riksmål og bokmål. Den øverste grensa er omtrentlig." },
      `### Pass på

- **Stil er ikke tid.** Side C har ingen store bokstaver og nesten ingen tegn. Det kunne også vært en som skrev fort i 1950. Men telefonen avgjør.
- **Dialekt er ikke tid.** *Ho sa det* kan være skrevet når som helst.
- **Grammatikk er et godt spor.** Korte former som *sa*, *ga* og *mor* forteller at talespråket har fått slippe til i skriften.

Skriv konklusjonen med riktig styrke. «Side B er skrevet etter 1917» kan du begrunne. «Side B er skrevet i 1953» er en gjetning, og da må du si at det er det.

Legg til slutt sidene ved siden av hverandre, og se hva som *ikke* har forandret seg. På alle tre venter noen på noe utenfra. På alle tre er det en mor eller en bestemor som har siste ord. Det er også et svar på hva språkhistorie er: Ordene skifter klær, mens folk stort sett snakker om det samme.`,
      { eks: "Når kan dette være skrevet? «Kagen stod paa bordet, men ingen tog den.»", los: ["**Substantivet** *bordet* har liten forbokstav. Da er teksten neppe eldre enn slutten av 1800-tallet.", "**Bokstaven** *g* der vi har *k* (*Kagen, tog*), var riksmål fram til 1907.", "**Dobbel a** (*stod paa*) varte til 1917. Det stemmer med resten, men det forteller ikke noe nytt.", "**Samlet:** Alle sporene passer mellom slutten av 1800-tallet og 1907.", "**Forbehold:** En som lærte å skrive i 1890, kan ha skrevet slik hele livet. Finn noe i innholdet også."] },
      { feil: "Side A er eldst, for den er gammeldags skrevet.", rett: "Side A er eldst: Substantivene har stor bokstav, *aa* står for å, og fortidsformen er *troede*, ikke *trodde*.\n\n«Gammeldags» er et inntrykk. Sporene er begrunnelsen." }
    ], oppg: [
      { grad: 1, sp: "Sett sidene A, B og C i rekkefølge etter alder. Nevn ett spor i språket eller innholdet for hver.", svar: "A, B, C. A: store bokstaver i substantivene, *aa*, *læste*. B: moderne rettskriving, men strømmen kommer først nå. C: telefon med bilder, ingen store bokstaver." },
      { grad: 2, sp: "Skriv side A om til moderne bokmål. Hvilke to ord måtte du tenke mest på?", svar: "For eksempel: «I dag kom båten med kaffe, salt og et brev. Vi satt på kjøkkenet, alle sju, og presten leste høyt. Søsteren min skriver fra Bergen at hun har fått plass hos en kjøpmann, og at folk der går med paraply selv når det ikke regner. Mor trodde det ikke.» *Plads* betyr her arbeid, en stilling." },
      { grad: 3, sp: "I hvilket tiår kan side B være skrevet? Hva måtte du vite om stedet for å svare sikkert?", svar: "Språket sier etter 1917. Strøm og komfyr sier trolig midt på 1900-tallet for et avsides sted. For å svare sikkert må du vite når akkurat det stedet fikk strøm." },
      { grad: 4, sp: "Norge har to norske skriftspråk og mange dialekter. Forklar hvordan dette henger sammen, i åtte til ti setninger. Bruk ordene *norrønt, dansk, dialekt, Aasen, Knudsen* og *1885*.", svar: "Et godt svar går gjennom tida: Norrønt ble talt og skrevet. Skriftspråket ble dansk, mens talen utviklet seg til dialekter. Etter 1814 ville Aasen bygge et skriftspråk på dialektene, og Knudsen ville gjøre dansken norskere. I 1885 ble de to likestilt. Dagens nynorsk og bokmål kommer fra hver sin vei, og dialektene er fortsatt noe annet enn begge." },
      { grad: 5, sp: "Skriv en side D, datert 2075, fra det samme kjøkkenet. Finn på to nye ord og én ny skrivemåte, og la dem virke helt vanlige for den som skriver. Forklar etterpå hvorfor akkurat de endringene er rimelige, ut fra hvordan språk har endret seg før.", svar: "Et godt svar bruker mønstre fra historien: Ord blir kortere, lånord får norsk skrivemåte, noe som regnes som slurv i dag, blir regel. Teksten forklarer ikke de nye ordene, men lar leseren forstå dem av sammenhengen." }
    ] }
  ],
  sam: ["I en gammel tekst er *aa* å, *æ* ofte e, og *b, d, g* kan være p, t, k. Les den høyt.", "Skriftspråket i Norge ble dansk, men folk snakket som før. Slik fikk vi dialekter og et skriftspråk som ikke passet til dem.", "Aasen bygde på dialektene. Knudsen fornorsket dansken. I 1885 ble de to skriftspråkene likestilt, og i 1929 fikk de navnene nynorsk og bokmål.", "En dialekt kjenner du igjen på flere tegn samtidig, særlig i småordene.", "Holdninger til språk handler mest om hva vi tror om folkene som snakker det.", "Bevis C viser at kommaet ikke kom fra Edvard. Mer viser det ikke."], samf: nokler() }]];
}
