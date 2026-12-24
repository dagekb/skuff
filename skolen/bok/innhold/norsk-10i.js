/* Norsk 10, kapittel 9: Alle språkene i rommet (l10-sprakhistorie, l10-sprakstatus, s10-spraak, l10-nabosprak). Gallehus-innskriften, Kongespeilet (slik det står på gravsteinen til Rasmus Rask), Söderberg: Doktor Glas 1905 (Runeberg, Skrifter 5), Johannes V. Jensen: «Paa Memphis Station», Digte 1906. Papirene på loftet og Vildes tekst er skrevet for boka. Kåfjord-skiltet: Senter for nordlige folk og SNL. */
{
const { nn, sv, da, r10, c10, p10, t10, ark10, aapner10, boks10, avsn10, merk10, igjen10, saaLangt10, SV10, ROD10, NES10, BOTN10, GRO10, GRA10, LIL10, KANT10, SERIF10 } = BOKER["norsk-10"].v;
const hjemme = () => { const R = [["norsk", 52, NES10], ["polsk", 5, BOTN10], ["somali", 3, GRO10], ["ukrainsk", 3, LIL10], ["nordsamisk", 2, ROD10], ["norsk tegnspråk", 1, "#0e7c86"], ["bare engelsk", 1, GRA10]]; return ark10(640, 24 + R.length * 36, R.map(([n, v, f], i) => t10(178, 34 + i * 36, n, { s: 19, a: "end", v: 500 }) + r10(190, 16 + i * 36, Math.max(7, v * 7.4), 25, f, 3) + t10(204 + v * 7.4, 35 + i * 36, v, { s: 19, a: "start", v: 700 })).join("") + p10(`M190 8V${20 + R.length * 36}`, "none", "var(--ink)", 2), "Liggende søyler: " + R.map(([n, v]) => n + " " + v).join(", ") + ".", 560); };
const papir = (b, tekst, bg, ekstra = "") => boks10(`<b style="float:right;margin:0 0 4px 12px;font-size:1.25em">${b}</b>${avsn10(tekst)}`, { b: 330, bg, ekstra: `font-size:.95em;box-shadow:2px 3px 0 rgba(60,45,20,.14);${ekstra}` });
const strok = (gml, ny) => `<span style="text-decoration:line-through;text-decoration-color:${ROD10};text-decoration-thickness:2px">${gml}</span> <i style="color:#1d3f8f">${ny}</i>`;
const skilt = () => ark10(420, 270, p10("M126 150V262M294 150V262", "none", "#8b9296", 12) + r10(22, 14, 376, 158, "#123f7a", 12, 'stroke="#fff" stroke-width="7"') + r10(17, 9, 386, 168, "none", 15, `stroke="#5c6670" stroke-width="2"`) + t10(210, 62, "Gáivuotna", { s: 36, v: 700, f: "#fff" }) + t10(210, 107, "Kåfjord", { s: 36, v: 700, f: "#fff" }) + t10(210, 152, "Kaivuono", { s: 36, v: 700, f: "#fff" }), "Tegning av et veiskilt med tre navn under hverandre: Gáivuotna, Kåfjord og Kaivuono.", 380);
const dagen = () => { const D = [["07.00", "«Subax wanaagsan, ayeeyo»", "bestemor", GRO10], ["08.20", "«Hei! Fekk du sove?»", "Halvard", BOTN10], ["10.00", "«Romanen handler om …»", "elever fra Nes", NES10], ["13.10", "«HVA? Det er jo sykt!»", "Vilde, med hendene", "#0e7c86"], ["16.00", "«gg, go next»", "laget på nett", GRA10], ["20.30", "«Eg er heilt ferdig, ayeeyo. Habeen wanaagsan!»", "bestemor", GRO10]]; return ark10(640, 30 + D.length * 44, p10(`M92 20V${8 + D.length * 44}`, "none", "var(--ink)", 2) + D.map(([kl, s, hvem, f], i) => { const y = 34 + i * 44; return t10(78, y + 6, kl, { s: 17, a: "end", v: 700 }) + c10(92, y, 9, f) + t10(114, y + 6, s, { s: 18, a: "start", v: 500 }) + t10(634, y + 6, hvem, { s: 17, a: "end", v: 700 }); }).join(""), "Hodans dag: " + D.map(d => d.slice(0, 3).join(" ")).join(". ") + ".", 620); };
const LYSET = `Når noen ringer på hos oss, blinker det i taket. Når jeg vil ha tak i mamma, tramper jeg i gulvet. Hun kjenner det i føttene. Roper jeg, er det bare hunden som kommer.

Folk spør om det er stille hjemme hos meg. Det er det aldri. Pappa slår med skapdører, for han vet ikke at de låter. Når vi er uenige, ser det ut som om vi dirigerer hvert vårt orkester.

Jeg lærte å snakke med hendene før jeg lærte å snakke med munnen. Det første tegnet mitt var LYS. Jeg pekte på lampa og åpnet hånda, sier de, og så ville jeg at de skulle slukke og tenne, slukke og tenne, hele kvelden.

På foreldremøter hender det at folk snakker til tolken og ikke til mamma. «Kan du spørre henne om hun vil ha kaffe?» Da ser tolken på mamma og oversetter det akkurat slik: *Kan du spørre henne om hun vil ha kaffe?* Og mamma ser rett på den som spurte, og svarer: *Spør meg.*

Da jeg var åtte, syntes jeg hun var pinlig. Da jeg var tolv, syntes jeg de andre var det.

På norsk sier noen at mamma «mangler hørsel». På tegnspråk sier vi DØV, og så fortsetter vi med det vi snakket om.

Det er bare én ting jeg savner. Jeg kan ikke hviske til dem i mørket. Vi må tenne lyset for å si god natt.`;
const MEMPHIS = da(`Halvt vaagen og halvt blundende,
slaaet af en klam Virkelighed, men endnu borte
i en indre Gus af danaidiske Drømme
staar jeg og hakker Tænder
paa Memphis Station, Tennessee.
Det regner.

Natten er saa øde og udslukt,
og Regnen hudfletter Jorden
med en vidløs, dunkel Energi.
Alting er klægt og uigennemtrængeligt.

Hvorfor holder Toget her Time efter Time.
Hvorfor er min Skæbne gaaet i Staa her?
Skal jeg flygte for Regnen og Aandsfortærelsen
i Danmark, Indien og Japan
for at regne inde og raadne i Memphis,
Tennessee, U. S. A.?`);

BOKER["norsk-10"].mer = [...(BOKER["norsk-10"].mer || []), () => [
{ navn: "Alle språkene i rommet", f: aapner10(9), laer: ["å tidfeste en tekst ved hjelp av språket i den", "å forklare hva som gir et språk høy eller lav status", "å beskrive språklig variasjon uten å rangere den", "å lese svensk og dansk litteratur på originalspråket"],
  inn: [`Vilde kom med en beskjed fra tolken: Hen måtte ha manus en uke før. Avslutningen er 17. juni, altså er siste frist torsdag 10. juni klokka tolv.

«Og så lurte hen på hvilket språk talen er på», sa Vilde.

«Begge», sa Iben.

«Nei», sa Vilde. «Når hen er ferdig med den, er den på ett.»

Halvard så opp. Det hadde han ikke tenkt på. Siden august hadde de kranglet om *ikke* og *ikkje*, og på tegnspråk er det den samme bevegelsen.`,
    `Hun gikk rundt i kantina med et ark og spurte alle 58: *Hvilke språk bruker du hjemme?* Mange svarte mer enn ett.`,
    { f: hjemme(), t: "58 elever, 67 svar." }],
  del: [
    { navn: "Fire papirer på loftet", ferd: ["l10-sprakhistorie"], km: "KM14195 KM14197", inn: [
      `På loftet i gamle Nes skole står det kasser ingen har åpnet siden de ble satt dit. Iben og Halvard lette etter en kvittering på hvite bord. De fant fire papirer i stedet. Ingen av dem har dato.`,
      { rad: [{ f: papir("A", `Gutterne har laget en ny bænk av bjerk til gangen. Enhver tar med egen mat hjemmefra. Barnene maa ikke løpe paa trappen, for den er glat.`, "#fbf3df"), t: "Oppslag fra Nes" }, { f: papir("B", `Skolen holdtes den 14de November. Af 19 Børn mødte 11. De øvrige vare hindrede af Sneefald. Eleverne have læst i Bibelhistorien til Side 42.`, "#f3e8cd"), t: "Protokoll fra Nes" }] },
      { rad: [{ f: boks10(`<b style="float:right;margin:0 0 4px 12px;font-size:1.25em">C</b><p style="margin:0">${strok("Jenta", "Piken")} ${strok("kasta", "kastet")} ${strok("boka", "boken")} på ${strok("golvet", "gulvet")} og så ut av vinduet. Det hadde kommet ${strok("snø", "sne")} på ${strok("bruene", "broene")}.</p>`, { b: 330, bg: "#fffdf4", ekstra: "font-size:.95em;box-shadow:2px 3px 0 rgba(60,45,20,.14)" }), t: "Side fra en lesebok, rettet med penn" }, { f: papir("D", nn(`Skulestyret hev vedteke at borni skal læra paa sitt eige maal. Læraren skal retta seg etter det fraa nyttaar.`), "#efe6d2"), t: "Vedtak fra Botn" }] },
      `Kan du sette dem i rekkefølge? Se etter fire spor, og ikke gjett på innholdet ennå.

### Sporene

**Store forbokstaver i substantivene** (*November, Børn, Side*) er dansk skikk. Den gikk ut av skolen i 1870-årene, men holdt seg lenge hos dem som alt hadde lært å skrive.

**Myke eller harde konsonanter.** Dansk har *Bog, Mad, løbe*. Riksmålet fikk *bok, mat, løpe* i 1907, slik folk flest sa det.

**Aa eller å.** Bokstaven *å* kom med rettskrivingen i 1917. Er det *paa* i teksten, er den trolig eldre.

**Hvilke ord som er lov.** Etter reformene i 1917 og 1938 fikk bokmål mange former fra dialektene: *jenta, boka, golvet, kasta*. Noen ble obligatoriske i skolebøkene.

Da får vi: B er eldst, fra midten av 1800-tallet. A er fra tida mellom 1907 og 1917, og D er fra omtrent samme tid eller litt før. C er fra omkring 1950.

### Hva sporene forteller

Papirene handler egentlig om makt. Hvem skulle bestemme hvordan norsk ser ut?`,
      { tab: [["Når", "Hva som skjedde", "Papir"], ["**1814**", "Unionen med Danmark er slutt. Skriften er fortsatt dansk.", "B"], ["**1885**", "Stortinget likestiller landsmål og riksmål.", ""], ["**1892**", "Hvert skolestyre får velge landsmål i folkeskolen.", "D"], ["**1907, 1917**", "Riksmålet blir norskere i to store steg.", "A"], ["**1929**", "Navnene blir *bokmål* og *nynorsk*.", ""], ["**1938**", "Ny reform. Målet er ett felles *samnorsk*.", "C"], ["**1953**", "Over 400 000 skriver under mot samnorsk.", "C"], ["**2002**", "Stortinget dropper målet om samnorsk.", ""]] },
      `Papir C er rettet av en forelder. I begynnelsen av 1950-årene satt voksne mennesker rundt om i landet og strøk ut *jenta* i barnas skolebøker, fordi de mente at staten tvang dem til å skrive stygt. Andre hadde ventet i hundre år på å få se sitt eget ord på trykk. Begge parter mente at de forsvarte *språket sitt*.

Resultatet av striden har du møtt i kapittel 5: alle de valgfrie formene. De er ikke rot. De er spor etter en fredsavtale.

### Frihet for noen

Det er en skyggeside i historien, og den hører med. Mens Stortinget i 1885 bestemte at bygdefolk skulle få skrive på sitt eget språk, var samiske og kvenske barn på vei til å miste sitt. Staten hadde begynt å bruke skolen til **fornorsking** fra 1851. I 1898 kom en instruks som sa at samisk og kvensk ikke skulle brukes mer enn det som var «uomgjengelig fornødent» (her med dagens skrivemåte), altså strengt nødvendig. Den ble først opphevet med skoleloven i 1959.

De samme politikerne kunne altså mene at barn lærer best på sitt eget mål, og at det ikke gjaldt alle barn.`,
      { eks: "Tidfest denne setningen: «Pigen laa syg, og hendes Moder gik efter Lægen.» Vis hvordan du tenker.", f: null, los: ["**Store forbokstaver:** *Moder, Lægen*. Den er trolig fra 1800-tallet.", "**Myke konsonanter:** *Pigen, syg*. På riksmål etter 1907 ville det stått *piken* og *syk*.", "**Aa:** *laa*. Før 1917.", "**Ordformer:** *Moder* og ikke *mor*, *gik* og ikke *gikk*.", "**Svar:** «Teksten er dansk eller norsk fra 1800-tallet. Substantivene har stor bokstav, og konsonantene er myke. Uten flere opplysninger kan jeg ikke si om den er skrevet i Norge eller i Danmark.» Det siste er viktig. Språket viser *tid*, men her ikke *sted*."] },
      { feil: "Teksten er gammel, for den har rare ord.", rett: "Teksten er trolig fra før 1907, for den har *Bog* og *Mad* med myke konsonanter og store forbokstaver i substantivene.\n\nPek på *trekket*, gi et *eksempel*, og si hva det *viser*." },
      { visste: "Det eldste vi kan lese på et språk som er forgjengeren til vårt, er runer. På et gullhorn fra Danmark, laget omkring år 400, sto det: *ek hlewagastiz holtijaz horna tawido*. Det betyr omtrent «jeg, Lægjest, Holtes sønn, laget hornet». Første ord er *ek*. Halvard sier det fortsatt nesten likt." },
      { regel: "Fire spor når du skal tidfeste norsk tekst:\n- **Stor forbokstav** i substantiv?\n- **Myk eller hard** konsonant (*Bog/bok*)?\n- **Aa eller å?**\n- **Hvilke former** er brukt (*Pigen, piken, jenta*)?\n\nSkriv *trolig* og *omkring*. Noen skriver gammeldags hele livet.", navn: "Husk" }
    ], oppg: [
      { grad: 1, sp: "Skriv papir B på dagens bokmål eller nynorsk.", svar: "For eksempel: «Skolen ble holdt 14. november. Av 19 barn møtte 11. De andre var hindret av snøfall. Elevene har lest i bibelhistorien til side 42.» Nynorsk: «Skulen vart halden 14. november. Av 19 born møtte 11. Dei andre var hindra av snøfall. Elevane har lese i bibelsoga til side 42.»" },
      { grad: 2, sp: "Finn tre trekk i papir D som viser at teksten er gammel nynorsk (landsmål), og skriv setningene på dagens nynorsk.", svar: "Trekk: *hev* (har), *borni* med i-ending (borna/barna), *aa* for å (*paa, maal, fraa, nyttaar*). I dag: «Skulestyret har vedteke at barna skal lære på sitt eige mål. Læraren skal rette seg etter det frå nyttår.» (*Læra* og *retta* er fortsatt lov.)" },
      { grad: 3, sp: "Forelderen som rettet papir C, forandret *jenta* til *piken*. Skriv to korte svar til hen: ett fra en som er enig, og ett fra en som er uenig. Begge skal være høflige og ha en god grunn.", svar: "Enig: «Barnet mitt bør få lese de ordene vi bruker hjemme. Staten skal ikke bestemme det.» Uenig: «I min familie har vi alltid sagt jenta. Da jeg gikk på skolen, fikk jeg høre at det var feil. Nå står det endelig i boka.» Begge bygger på det samme argumentet: retten til sitt eget språk." },
      { grad: 4, sp: "Hvorfor bør 1885 og 1898 stå i den samme historien? Skriv 120–150 ord.", svar: "I 1885 fikk landsmålet samme rett som riksmålet, og det var en seier for folk uten makt. I 1898 ble det strammere inn mot samisk og kvensk i skolen. Leser vi bare om det første, ser norsk språkhistorie ut som en vei mot frihet. Leser vi begge, ser vi at friheten gjaldt den som ble regnet som norsk. Et godt svar bruker årstallene, forklarer *fornorsking* og sier noe om hvorfor det fortsatt har følger." },
      { grad: 5, sp: "Lag et «papir fra loftet» på 40–60 ord som en elev kunne ha skrevet i 1860, 1910 eller 1950. Bytt med en annen, tidfest hverandres papirer og begrunn. Skriv til slutt hva som var vanskeligst å etterligne.", svar: "Kontroller sporene mot tabellen. Mange husker store forbokstaver, men glemmer verbene (*vare, have* i flertall) og de myke konsonantene. Ofte er det *innholdet* som røper en: Ingen skrev om kosedyr i en skoleprotokoll." }
    ], antall: 1 },
    { navn: "Den som må bytte", ferd: ["l10-sprakstatus"], km: "KM14195 KM14196 KM14198", inn: [
      `Halvard førte logg en onsdag. Han skrev ned hver gang noen, eller noe, ville ha ham til å bytte språk:`,
      { tab: [["Når", "Hvor", "Hva som hendte"], ["08.05", "bussappen", "finnes bare på bokmål"], ["10.30", "norsktimen", "spurte en språkmodell på nynorsk, fikk svar på bokmål"], ["12.10", "kantina", "ingenting"], ["16.20", "kassa på senteret", "«Hæ?» Sa det om igjen, litt mindre som seg selv"], ["21.00", "serie", "teksting på bokmål"]] },
      `Iben så på lista. «Hvor mange ganger byttet jeg den dagen?» sa hun. Så svarte hun selv.

### Hva er status?

**Status** er hvor høyt et språk blir regnet i et samfunn. Den kommer ikke av språket selv. Ingen lyder er finere enn andre, og ingen grammatikk er dum. Alle språk kan uttrykke det brukerne trenger, og mangler det et ord, lager de et. Status kommer av fire ting utenfor språket:

- **Loven:** Har du *rett* til å bruke det?
- **Antallet:** Hvor mange bruker det, og hvor?
- **Stedene:** Finnes det på skole, sykehus, TV, i spill og på skilt?
- **Holdningene:** Hva tenker folk når de hører det?

Den første er lettest å endre. Den siste tar lengst tid.

### Loven

**Språkloven** begynte å gjelde i 2022. Den sier blant annet at bokmål og nynorsk er likeverdige, og at det offentlige har et særlig ansvar for nynorsk fordi det er minst brukt. Samiske språk er **urfolksspråk** og likeverdige med norsk. **Kvensk, romani** og **romanes** er nasjonale minoritetsspråk. **Norsk tegnspråk** er det nasjonale tegnspråket. Svensker og dansker kan bruke sitt eget språk når de skriver til en norsk kommune.

Somali, polsk og ukrainsk står ikke i loven. De har kommet hit med folk som har flyttet, og de har trolig langt flere brukere i Norge enn kvensk. Hvorfor er det da kvensk som har vernet? Fordi kvenene har vært her i flere hundre år, fordi staten prøvde å få språket bort, og fordi det ikke er noe annet land som tar vare på det.

### Tallene

I 2025 hadde 11 av 100 elever i grunnskolen nynorsk som hovedmål. I 1992 var det nesten 18. Mange bytter til bokmål på videregående, og de fleste som gjør det, sier at det bare ble enklere. Der ser du hvordan de fire tingene henger sammen: Når appene, seriene og menyene er på bokmål, kreves det en viljehandling å la være å bytte.

### Holdninger i godt humør

De fleste som sier noe dumt om språk, mener det pent. Prøv **byttetesten**: Sett inn et språk med høy status, og hør om setningen fortsatt virker naturlig.

- «Nynorsk er så *koselig*!» → «Bokmål er så koselig!»
- «Så flink du er i norsk!» (til Hodan, som er født på fødestua i samme fylke) → til Iben?
- «Kan dere ikke bare snakke normalt?» → Hvem er *normal*?

Blir setningen rar, har du funnet en holdning. Det betyr ikke at den som sa det, er et dårlig menneske. Det betyr at hen har sluppet å tenke på det.

### En tekst fra innsiden

Vilde skrev denne til norsktimen. Hun er **hørende**, men begge foreldrene er døve. Ord med bare store bokstaver er tegn på norsk tegnspråk.`,
      { les: "Lyset", av: "Vilde, 10A", tekst: LYSET },
      { eks: "Hva sier Vildes tekst om status, uten å bruke ordet?", f: null, los: ["**Finn et sted der noen blir hoppet over.** Folk spør tolken og ikke moren.", "**Hva viser det?** De behandler språket som et hinder, og personen som en som må hjelpes.", "**Hva gjør moren?** Hun svarer selv, og hun ser på den som spurte. Hun krever å bli snakket til.", "**Finn ordene.** «Mangler hørsel» ser noe som er borte. DØV er navnet på noe man er.", "**Skriv:** «Vilde viser at status ligger i blikket. De som spør tolken, ser bare språket som mangler. Når teksten veksler mellom *mangler hørsel* og DØV, får vi se den samme personen fra to språk.»"] },
      { feil: "Samisk er et truet språk fordi unge ikke gidder å lære det.", rett: "Samiske språk ble svekket fordi barn i flere generasjoner ikke fikk bruke dem på skolen. I dag lærer flere dem på nytt.\n\nSpør alltid hva som har skjedd *med* et språk, før du spør hva brukerne har gjort feil." },
      { regel: "- Status kommer av **lov, antall, steder og holdninger**, ikke av språket selv.\n- **Likestilt** er ikke det samme som **like stort**.\n- Bruk **byttetesten** på ros og på råd.\n- Spør: *Hvem må bytte?*", navn: "Husk" },
      { snakk: "Før logg en dag, slik Halvard gjorde. Skriv ned hver gang du legger om språket, dialekten eller tonen for noen. Hvem gjør det for deg? Ingen trenger å dele mer enn de vil." }
    ], oppg: [
      { grad: 1, sp: "Hva handler det om: lov, antall, sted eller holdning?\na) «Dialekten din er så sjarmerende.»\nb) Kommunen må svare på brev på nynorsk.\nc) Det finnes ingen dataspill på lulesamisk.", svar: "a) Holdning. b) Lov. c) Sted (hvor språket er i bruk). Det siste henger også sammen med antall." },
      { grad: 2, sp: "Bruk byttetesten på disse setningene. Hva finner du?\na) «Oi, du skriver jo helt feilfri nynorsk!»\nb) «Det er fint at du holder på språket ditt.»", svar: "a) «Oi, du skriver jo helt feilfritt bokmål!» høres rart ut til en voksen. Setningen røper at man ikke ventet det. b) «Det er fint at du holder på bokmålet ditt» virker unødvendig, for ingen truer det. Setningen kan være vennlig ment, men den viser at språket er under press." },
      { grad: 3, sp: "Forklar hvorfor kvensk står i språkloven mens polsk ikke gjør det, selv om langt flere snakker polsk i Norge.", svar: "Kvensk har lang historie i landet, og staten førte en politikk som skulle fjerne det. Det finnes heller ikke noe annet land som har ansvar for språket. Polsk er hovedspråket i Polen og er ikke truet. Loven måler altså ikke antall brukere, men tilknytning og behov for vern. (Man kan godt mene at også andre språk burde ha rettigheter.)" },
      { grad: 4, sp: "Sammenlign Vildes tekst med utkast 5 av Halvard (kapittel 5). Hvordan forteller de to om å høre til i et språk? Skriv 150 ord.", svar: "Et godt svar begynner med et felles spørsmål. Begge viser språket gjennom små, fysiske ting: lyset og gulvet hos Vilde, bordene og maten hos Halvard. Halvard skriver om et *vi* som ble synlig først da det var truet. Vilde står mellom to grupper og ser begge utenfra. Bruk ett kort sitat fra hver." },
      { grad: 5, sp: "Skriv en fagartikkel på 250–300 ord med tittelen «Likestilt, men ikke likt». Velg ett språk eller én målform. Bruk minst to kilder, og ha med lov, tall og holdninger.", svar: "Et godt svar har en innledning med en tydelig problemstilling, årstall på tallene og en kildeliste. Det skiller mellom hva loven *sier*, og hva som *skjer*. Avslutningen svarer på problemstillingen. Mulige kilder: lovdata.no (språkloven), Statistisk sentralbyrå, Språkrådet, Sametinget og Store norske leksikon." }
    ], antall: [0, 1, 1, 1, 0] },
    { navn: "Æ, eg, e, i og je", ferd: ["s10-spraak"], km: "KM14195 KM14196 KM14199", inn: [
      `Hodan bruker flere språk på en dag enn noen annen på trinnet, bortsett fra Vilde, som bruker dem samtidig.`,
      { f: dagen(), t: nn("Ein vanleg dag. Ayeeyo er bestemor på somali. Subax wanaagsan er god morgon, og habeen wanaagsan er god natt.") },
      `Se på linja klokka 20.30. Der står to språk i den samme replikken. Det heter **kodeveksling**, og det er noe flerspråklige gjør med vilje, for nærhet, for presisjon eller for moro. Det er *ikke* et tegn på at man mangler ord. Hodan er sliten på nynorsk og høflig på somali.

### Vi varierer etter tre ting

- **Hvor vi er fra:** en **dialekt**.
- **Hvem vi er sammen med i samfunnet:** en **sosiolekt**, altså trekk som følger alder, yrke eller sosial bakgrunn. I Stavanger har for eksempel *ikke* i stedet for *ikkje* tradisjonelt vært et tegn på høy sosial status.
- **Situasjonen:** Vi snakker annerledes til en rektor enn til en hund.

I ungdomsmiljøer der mange språk møtes, har det vokst fram en egen stil som forskere kaller **multietnolekt**. Den har lånord fra flere språk, en egen rytme og av og til en egen ordstilling («i går jeg var der»). Den er et valg. De som bruker den, legger den gjerne bort når de søker jobb, akkurat som en advokat legger bort dialekten fra hytta.

### Å beskrive en dialekt

Når du skal gjøre rede for en dialekt, leter du etter **målmerker**, trekk som skiller den fra andre. Dette er de nyttigste:`,
      { tab: [["Målmerke", "Varianter", "Eksempel"], ["**Jeg-ordet**", "eg, jeg, æ, e, i, je", "«Æ e fra Narvik.»"], ["**Nekting**", "ikkje, ikke, itte, itj", "«Je veit itte.»"], ["**Spørreord**", "kva, hva, ka, å", "«Ka du sir?»"], ["**Infinitiv**", "-e, -a, begge deler, ingen ending", "«å kaste», «å kasta», «å kast»"], ["**R og l**", "rulle-r, skarre-r, tykk l", "skarre-r i Bergen, tykk l på Østlandet og i Trøndelag"], ["**J-farge**", "med eller uten", "«mannj» i Trøndelag og Nord-Norge"]] },
      `Tre merker er nok til å plassere de fleste. Hører du *æ*, *itj* og *å kast*, er du i Trøndelag. Pass på: Grensene er glidende, unge snakker ofte annerledes enn besteforeldrene, og mange har flyttet.

### Tegnspråk er ikke norsk med hendene

**Norsk tegnspråk** har dialekter, det også. Det har en egen grammatikk som bruker rommet. En person kan plasseres til venstre og en annen til høyre, og verbet *gi* går fra den ene til den andre. Da trengs det ingen ord for *hun* og *ham*. Ansiktet kan gjøre setningen til et spørsmål. To ting kan bli sagt samtidig, én med hver hånd.

Derfor kan ikke tolken oversette ord for ord. Hen må forstå hva dere *mener*, og så si det på nytt. Det er grunnen til at hen vil ha manus.

«Så hvis jeg sier *jeg*», sa Iben, «og Halvard sier *eg* …»

«Så peker hen på brystet», sa Vilde. «Begge gangene.»

### Hva med holdningene dine?

Mye forskning på språk går ut på å la folk høre den samme personen lese den samme teksten på to måter, og så spørre hvor smart hen virker. Svarene forandrer seg. Personen er den samme. Det er altså *vi* som hører noe som ikke er i stemmen.

Du kan ikke slå av holdningene dine. Du kan oppdage dem. Skriv om *hvordan det høres ut for deg*, og ikke om *hvordan det er*:`,
      { feil: "Trøndersk er sløvt, og østfolddialekt er stygt.", rett: "Mange dialekter i Trøndelag har infinitiv uten ending, som *å kast*. Jeg er ikke vant til det, og derfor la jeg merke til det.\n\n*Stygt* er en opplysning om den som hører. *Uten ending* er en opplysning om språket." },
      { eks: "Beskriv talemålet i denne setningen: «Æ veit itj ka du sei, men du kan no prøv å vent litt.»", f: null, los: ["**Jeg-ordet:** *æ*. Nord-Norge eller Trøndelag.", "**Nekting:** *itj*. Det peker mot Trøndelag.", "**Spørreord:** *ka*, med k der bokmål har *hv*.", "**Infinitiv:** *prøv, vent*. Uten ending. Det heter **apokope**.", "**Svar:** «Taleren bruker *æ*, *itj* og infinitiver uten ending, som *vent*. Til sammen peker det mot Trøndelag. Ett av trekkene alene ville ikke ha vært nok, for *æ* er også vanlig i nord og enkelte steder i sør.»"] },
      { f: igjen10(9) },
      `Setningen ble til på vei hjem. For tolken spiller det ingen rolle hvem som sier *eg*, og hvem som sier *jeg*. «Da kan vi jo bytte», sa Iben. Det var ment som en spøk. Så gikk de et stykke uten å si noe. Halvard skulle altså tale på bokmål, og hun på nynorsk, foran 300 mennesker. Han smilte først.`,
      { regel: "- Variasjon følger **sted, gruppe og situasjon**.\n- **Kodeveksling** er en ferdighet, ikke en feil.\n- Beskriv med **målmerker**. Bruk minst tre.\n- Norsk tegnspråk har egen grammatikk og egne dialekter.\n- Skill mellom *slik er det* og *slik hører jeg det*.", navn: "Husk" },
      { gjor: "**Din setning nr. 9.** Skriv en av setningene dine på det sidemålet, det språket eller den dialekten du *ikke* pleier å bruke. Les den høyt for en som kan den. Hva ble annerledes?" }
    ], oppg: [
      { grad: 1, sp: "Dialekt, sosiolekt eller kodeveksling?\na) «Eg kjem på fredag, inshallah, så snakkast vi.»\nb) Folk i Gudbrandsdalen sier *itte*.\nc) I en by bruker de rike familiene i vest andre former enn arbeiderne i øst.", svar: "a) Kodeveksling. b) Dialekt. c) Sosiolekt." },
      { grad: 2, sp: "Finn fire målmerker i ditt eget talemål. Bruk tabellen, og skriv et eksempel på hvert.", svar: "Svaret avhenger av deg. Begynn med jeg-ordet, nektingen, spørreordene og infinitiven. Si setningene høyt og naturlig, eller ta opp deg selv. Mange skriver ned hvordan de *tror* at de snakker." },
      { grad: 3, sp: "Hvorfor kan ikke en tolk oversette ord for ord til norsk tegnspråk? Nevn to forskjeller på språkene.", svar: "For eksempel: Tegnspråket bruker rommet til å vise hvem som gjør hva, mens norsk bruker ordstilling og pronomen. Ansiktet og munnen er en del av grammatikken. Flere ting kan sies samtidig, og derfor blir rekkefølgen en annen." },
      { grad: 4, sp: "Hør på et intervju med en som snakker en annen dialekt enn deg (minst to minutter). Skriv en redegjørelse på 120–150 ord med minst fire målmerker. Du kan ikke bruke ordene *fin, stygg, rar* og *bred*.", svar: "Et godt svar nevner hvert målmerke med eksempel, sier hvor dialekten trolig hører til, og tar et forbehold om det du er usikker på. Kilden er oppgitt med program, dato og hvem som snakker." },
      { grad: 5, sp: "«Alle burde snakke mer likt, så forstår vi hverandre bedre.» Drøft påstanden på 250 ord. Bruk minst to av disse begrepene: status, dialekt, kodeveksling, flerspråklig, holdning.", svar: "Et godt svar tar argumentet på alvor: Det kan være slitsomt ikke å bli forstått, for eksempel når man er ny i språket. Så undersøker det hvem som i praksis måtte ha byttet, og viser til at nordmenn flest forstår hverandres dialekter godt. En mulig konklusjon er at vi kan *justere* oss når noen strever, uten at noen gir opp sitt eget." }
    ], antall: [1, 0, 1, 1, 1] },
    { navn: "Det regner i Memphis", ferd: ["l10-nabosprak"], km: "KM14200 KM14193 KM14197", inn: [
      `På 8. og 9. trinn lærte du å kjenne igjen svensk og dansk. Nå skal du bruke dem til det de er til for: å lese noe du ellers måtte ha fått i oversettelse. Her er en svensk lege. Han sitter alene ved skrivebordet i Stockholm en sommerkveld og fører dagbok:`,
      { les: "Fra Doktor Glas", av: "Hjalmar Söderberg, 1905", tekst: sv(`Man vill bli älskad, i brist därpå beundrad, i brist därpå fruktad, i brist därpå avskydd och föraktad. Man vill ingiva människorna någon slags känsla. Själen ryser för tomrummet och vill kontakt till vad pris som helst.`) },
      `**Hjalmar Söderberg** (1869–1941) skrev romaner om ensomme mennesker i en storby. Dette er kanskje de mest siterte linjene i svensk litteratur. Du kan nesten alle ordene. *I brist därpå* betyr «i mangel av det». *Ryser* er å grøsse, *själen* er sjelen, og *avskydd* er avskydd.

### Slik leser du

1. **Høyt, uten å stoppe.** Svensk ligner mer på norsk i øret enn på papiret.
2. **Hva er bygningen?** Her er det en trapp: *älskad → beundrad → fruktad → avskydd*. Hvert trinn er dårligere enn det forrige, og likevel går han nedover den.
3. **Ett ord om gangen**, men bare de du trenger. Gjett først.

Trappa er hele poenget. Heller hatet enn usett. Du kjenner den fra klasserom, kommentarfelt og kapittel 7. Mathias tok på seg skylden for å få være med på noe.

### Dansk: noen står på en stasjon

**Johannes V. Jensen** (1873–1950) var journalist og reiste i USA rundt 1900. Et tog var forsinket. Han laget dansk modernisme av det:`,
      { les: "Fra Paa Memphis Station", av: "Johannes V. Jensen, 1906", dikt: true, tekst: MEMPHIS },
      `Noen ord til hjelp: *Gus* er kald tåke. *Danaidiske* kommer fra en gresk myte der noen må fylle vann i et kar uten bunn for alltid. *Hudfletter* er å piske. *Klægt* er seigt og klissete. *Skæbne* er skjebne.

Legg merke til hvordan han bygger det opp. Fem linjer er tunge av ord. Så kommer *Det regner*. To ord, og alt det andre faller sammen. Utkast 6 i kapittel 6 bruker det samme grepet.

Diktet kom ut ti år før «Vierge moderne». Her er det ingen rim og ingen vakker natur, men en by med fremmed navn, et tog som ikke går, og en mann som spør hvorfor han alltid drar fra det ene stedet til det andre. I 1906 var det nytt at noe slikt kunne være et dikt.

### Fire skuffer, én gang til

Når du skal gjøre rede for **språklige trekk**, bruker du de samme skuffene som før. Her er de med eksempler fra tekstene du nettopp leste:`,
      { tab: [["", "Svensk", "Dansk"], ["**Ord**", "*känsla* (følelse), *vill bli* (vil bli)", "*vaagen* (våken), *dunkel* (mørk, uklar)"], ["**Skrivemåte**", "*ä* og *ö*: *älskad, själen*. *Och* med ch.", "*æ*: *Tænder*. Myk *g* og *d*: *vaagen, udslukt*"], ["**Bøyning**", "*människorna*: -orna i bestemt flertall", "*Toget, Regnen*: likt bokmål"], ["**Lyd**", "*själen* har sj-lyd langt bak", "*Regnen* uttales omtrent «rajnen»"]] },
      `### Å oversette er å velge

Oversetter du en tekst, oppdager du hva som er vanskelig å flytte. Ta *människorna*. Skal det bli «menneskene», «folk» eller «andre»? Eller *ryser*: «grøsser», «skjelver», «er redd»? Ingen av dem er feil. Hvert valg gir en litt annen lege.`,
      { rad: [{ f: boks10(avsn10(`Man vil bli elsket, i mangel av det beundret, i mangel av det fryktet, i mangel av det avskydd og foraktet.`), { bg: "#fffdf4" }), t: "Tett på. Høytidelig." }, { f: boks10(avsn10(`Helst vil vi bli elsket. Går ikke det, så beundret. Eller fryktet. Er det ikke annet å få, tar vi hat og forakt også.`), { bg: "#fffdf4" }), t: "Fritt. Muntlig." }] },
      { eks: "Hva går tapt, og hva kommer til, i den frie oversettelsen?", f: null, los: ["**Gjentakelsen:** *i brist därpå* står tre ganger hos Söderberg. Den frie versjonen har ingen gjentakelse, og da forsvinner trinnene i trappa.", "**Hvem snakker:** *Man* er blitt til *vi*. Legen gjemmer seg bak *man*. I den frie versjonen tar han oss med.", "**Tonen:** Den er blitt mer hverdagslig og litt morsom.", "**Det som er vunnet:** En fjortenåring forstår den med en gang.", "**Dom:** Den første passer i en oversatt roman. Den andre passer i en tale. En god oversetter vet hvilken hen lager."] },
      { feil: "Diktet er på gammeldansk, for det står «Tænder» med æ.", rett: "Diktet er på dansk fra 1906. *Æ* er helt vanlig på dansk i dag også. Det som viser alderen, er *aa* (*staar*) og stor forbokstav i substantivene.\n\nDansk fikk *å* og små forbokstaver i 1948." },
      { regel: "- Les **høyt** og hele veien. Slå opp etterpå.\n- Finn **bygningen**: trapp, kontrast, brudd.\n- **Fire skuffer:** ord, skrivemåte, bøyning, lyd. Alltid eksempel.\n- Pass på **falske venner**: *rolig* er morsom på svensk, *grine* er å le på dansk.\n- Oversett **meningen og tonen**, ikke ett ord om gangen.", navn: "Husk" }
    ], oppg: [
      { grad: 1, sp: "Svensk eller dansk? Hvilket trekk viser det?\na) «Själen ryser»\nb) «Hvorfor holder Toget her»\nc) «till vad pris som helst»", svar: "a) Svensk: *ä*. b) Dansk: *Hvorfor* og stor forbokstav i *Toget* (eldre dansk). c) Svensk: *till* og *vad*." },
      { grad: 2, sp: "Oversett første strofe av «Paa Memphis Station» til norsk. Hva gjorde du med «danaidiske Drømme»?", svar: "For eksempel: «Halvt våken og halvt i blund, / slått av en klam virkelighet, men ennå borte / i en indre tåke av endeløse drømmer / står jeg og hakker tenner / på Memphis stasjon, Tennessee. / Det regner.» *Danaidiske* kan beholdes, byttes ut med «endeløse» eller «bunnløse», eller forklares i en note. Alle valg mister noe." },
      { grad: 3, sp: "Gjør rede for tre språklige trekk ved utdraget fra *Doktor Glas*. Skriv 60–100 ord.", svar: "For eksempel: Svensk bruker *ä* og *ö* der norsk har æ og ø (*älskad, för*). Perfektum partisipp ender på *-ad* der bokmål har *-et* (*beundrad – beundret*). Bestemt flertall av *människa* er *människorna*. Noen ord er ulike: *känsla* er følelse. Hvert trekk må ha et eksempel fra teksten." },
      { grad: 4, sp: "Sammenlign «Paa Memphis Station» med «Vierge moderne» eller utkast 6. Hva gjør dem til moderne dikt? Skriv 150–180 ord, og siter på originalspråket.", svar: "Mulige likheter: frie vers, et *jeg* uten fast plass, byen eller et hverdagslig rom som scene, og korte linjer som bryter. Forskjeller: Jensen har ett sted og en situasjon som gir mening bokstavelig. Södergran har ingen. Utkast 6 har nesten ikke noe *jeg*. Et godt svar forklarer hva brudd i formen gjør med leseren." },
      { grad: 5, sp: "Finn en svensk eller dansk sangtekst, novelle eller et dikt fra de siste tjue årene. Lag en oversettelse av 6–10 linjer til norsk, og skriv 200 ord om de tre vanskeligste valgene du tok. Oppgi kilden.", svar: "Et godt svar viser *hvorfor* valget var vanskelig: rim, rytme, dobbel betydning, slang eller et ord norsk mangler. Det viser gjerne en løsning du forkastet. Skal oversettelsen brukes offentlig, må du spørre om lov, for nyere tekster er vernet av opphavsrett." }
    ], antall: 1 },
    { navn: "Test deg selv", km: "KM14195 KM14196 KM14189 KM14197", inn: [
      `Dette er en tekst på tre ord. Den står ved veien i Nord-Troms, og alle tre ordene betyr det samme stedet:`,
      { f: skilt(), t: "Nordsamisk, norsk og kvensk." },
      `Navnet på fjorden er gammelt på alle tre språkene. I skriften har de ikke vært like gamle. Lenge sto bare det midterste på kart, brev og skilt.

### Hva hendte?

I 1994 ble det offisielle navnet på kommunen *Gáivuotna-Kåfjord*, og det samiske navnet kom øverst på skiltet. Mange var glade for det. Mange var rasende. Skiltene ble malt over og ødelagt, og det ble skutt på dem. Uenigheten gikk tvers gjennom familier, for området hadde vært gjennom nesten hundre år med hard fornorsking. Noen var vokst opp med at det samiske var noe man ikke snakket om. Andre visste ikke at bestemora var samisk før skiltet kom opp.

I 2016 vedtok kommunen også det kvenske navnet, *Kaivuono*. I dag er navnet på tre språk. Hver sommer er det festival i kommunen, *Riddu Riđđu*, som begynte med at noen unge i 1991 spurte hvorfor det samiske var så bortgjemt.

### Hva gjør et skilt?

Et veiskilt skal si hvor du er. Trengs det tre navn til det? De fleste som bor der, finner fram uten skilt i det hele tatt. Skiltet gjør altså noe mer enn å vise vei. Det sier *hvem som har vært her*, og *hvem som blir regnet med*. Derfor kunne noen bli så glade for det, og derfor kunne andre bli så sinte.

Du har møtt dette før. I kapittel 2 manglet navnet til Olea Crøger på forsiden av en bok. I kapittel 6 skrev Isak Saba en sang med *vi* i. I dette kapitlet krysset en forelder ut *jenta* i en lesebok. Det er ulike tekster, men de gjør det samme arbeidet.

> «Et språk som bare finnes hjemme, er hemmelig. Et språk som står på skiltet, er vanlig.» (Hodan)

### Et råd fra 1200-tallet

Omkring 1250 ble det skrevet en bok i Norge der en far gir sønnen sin gode råd om alt fra handel til bordskikk. Den heter **Kongespeilet**. Faren sier at den som vil bli vis, bør lære mange språk, og han nevner latin og fransk spesielt. Så legger han til noe. Slik lyder rådet i en kort form:

> *Ef þú vilt fullkominn vera í fróðleik, þá nem þú allar tungur, en týn þó eigi at heldr þinni tungu.*

På norsk blir det omtrent slik: «Vil du bli fullkommen i kunnskap, så lær deg alle språk, men mist likevel ikke ditt eget.» Denne korte formen er hogd inn på gravsteinen til den danske språkforskeren Rasmus Rask, og det var verken første eller siste gang noen satte et språk på en stein for å si at det skulle vare.

### Når du skal skrive om det

Dette er et tema der folk er blitt såret, og flere har fortsatt sterke meninger. Skriv saklig, og la være å gjøre noen til skurk. Bruk ordene slik folk bruker dem om seg selv: *samer*, *kvener* eller *norskfinner*. Skill mellom det du *vet* (årstall, vedtak), det du *tolker* (hva skiltet betød for folk) og det du *mener*.

Og husk på det vanskeligste: å forklare hvorfor noen handlet som de gjorde, uten å unnskylde det. Den som ødela skiltet, kan ha vært redd for det det minnet om. Skiltet var like ødelagt.`
    ], oppg: [
      { grad: 1, sp: "Hvilke tre språk står på skiltet, og hvilken status har hvert av dem i språkloven?", svar: "Nordsamisk er et urfolksspråk og likeverdig med norsk. Norsk er det nasjonale hovedspråket. Kvensk er et nasjonalt minoritetsspråk." },
      { grad: 2, sp: "Hvorfor tror du *rekkefølgen* på navnene var viktig for folk?", svar: "Det som står øverst, leses først og virker viktigst. For noen var det en oppreisning at det samiske navnet kom først. For andre kjentes det som om de selv ble flyttet nedover. Det er det samme som skjer med bilder og overskrifter i kapittel 8: Plassering er en påstand." },
      { grad: 3, sp: "Forklar hva teksten mener med at skiltet «gjør noe mer enn å vise vei». Bruk ordene *status* og *holdning*.", svar: "Skiltet viser at språket har plass i det offentlige, og det hever statusen. Reaksjonene viste hvilke holdninger folk hadde, både til språket og til sin egen historie. Når et språk er synlig for alle, blir det vanskeligere å late som det ikke finnes." },
      { grad: 3, sp: "Et skilt med bare ett språk sier også noe. Skriv to setninger fra en som aldri har tenkt over det, og to fra en som savner språket sitt der.", svar: "For eksempel: «Det står jo hvor vi er. Hva mer skal det stå?» «Bestemor hadde et annet navn på fjorden. Hun sier det høyt hver gang vi kjører forbi.» Den første ser ikke at noen har valgt. Den andre ser hva som er valgt bort. Begge kan snakke sant om det de selv har opplevd." },
      { grad: 4, sp: "Finn et skilt, et kart eller en meny der valget av språk forteller noe mer enn innholdet. Skriv 150 ord: Hvilke språk er med, hvilke mangler, og hvem er teksten til for?", svar: "Et godt svar beskriver først, og tolker etterpå. Mulige funn: Engelsk øverst på en kafé i en by med få turister, bokmål alene på et kontor i en nynorskkommune, eller polsk og litauisk på en byggeplass. Tenk også på dem som *ikke* er med." },
      { grad: 5, sp: "Skriv en tekst på 250–300 ord med tittelen «Hvem er vi når vi skriver?». Bruk minst tre tekster fra denne boka, fra tre ulike århundrer.", svar: "Mulige tekster: Håvamål, folkeviser eller Kongespeilet (middelalderen), Wergeland, Vinje og Aasens samtid (1800-tallet), Isak Saba, papir C og Vildes «Lyset» (1900- og 2000-tallet). Et godt svar har én rød tråd, for eksempel hvem som blir regnet med i et *vi*, og siterer kort fra hver." }
    ] }
  ],
  sam: ["Språket i en tekst røper alderen: store forbokstaver, myke konsonanter, *aa* og ordformer.", "Status kommer av lov, antall, steder og holdninger.", "Spør: Hvem må bytte?", "Dialekter beskrives med målmerker, ikke med *fin* og *stygg*.", "Kodeveksling er en ferdighet.", "Les svensk og dansk høyt, og oversett meningen, ikke ordene."],
  samf: BOKER["norsk-10"].v.under10(saaLangt10(9), BOKER["norsk-10"].v.kjede10("Fire ting som gir et språk status", [["Lov", "har du rett|til å bruke det?", NES10], ["Antall", "hvor mange|bruker det?", GRO10], ["Steder", "hvor møter|du det?", BOTN10], ["Holdninger", "hva tenker folk|når de hører det?", ROD10]], false), BOKER["norsk-10"].v.kjede10("Fire skuffer når du beskriver språk", [["Ord", "", GRA10], ["Skrivemåte", "", GRA10], ["Bøyning", "", GRA10], ["Lyd", "", GRA10]], false)) }
]];
}
