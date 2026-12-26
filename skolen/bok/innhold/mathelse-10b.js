/* Mat og helse 10, kapittel 2: Smak og kvalitet. Rammen og hjelperne står i mathelse-10.js */
{
const { S, PET, TEGL, OKER, SALV, GRA, PAPIR, LYS, SAND, TRE, P, C, E, R, G, TX, strek, pil, fig, inn, seri, mat, rett, verk, kort200, tidsplan, liggende, profil, flyt, linje, ruter, sjekk, kort } = BOKER["mathelse-10"].v;
BOKER["mathelse-10"].mer = [...(BOKER["mathelse-10"].mer || []), () => [

{ navn: "Smak og kvalitet",
  laer: ["vurdere råvarer og ferdig mat med sansene, og sette ord på det du finner", "teste mat uten at navn, pris eller venner lurer deg", "bygge smak med motvekter, umami og tekstur", "forbedre en oppskrift i runder, med ett mål og én endring om gangen", "sette sammen, legge opp og skrive en meny"],
  inn: [
    `Problemet med versjon 1 er at ingen har noe å si om den.

«Den er god», sier alle. Vilde har skrevet det ned 24 ganger. Hun er den i klassen som smaker best, og hun er ikke fornøyd. «God» kan bety at folk er høflige, eller at de er sultne. Det kan bety at de har glemt hva de spiste.

Onsdag 3. mars setter klassen et bord på fortauet utenfor Samfunnshuset, med små kopper av versjon 2 og en kasse til kommentarkort. De har hatt i mer salt og litt mer karri. Folk stopper, smaker og sier at den er god. I kassa ligger 41 kort. Førti av dem sier «god», «nam» eller «lykke til». Det siste sier dette:`,
    { f: kort200("Versjon 2 er flat. Mer salt hjelper ikke,\njeg prøvde. Prøv noe surt. Og skriv\noppskrifter til oss uten ovn også.\nJeg har to plater, og det går fint.", "3. mars"), t: "Kort 200, for andre gang." },
    `«Så hen kom ned og hentet en kopp», sier Amina.

«Eller så hentet noen andre den», sier Dawid.

Vilde har allerede sitronen i hånda. Hun klemmer ti dråper i en kopp av versjon 2, rører, smaker og blir stående. Så sender hun koppen rundt uten å si noe.

Dette kapitlet handler om det som skjedde i den koppen: hvordan du finner ut hva som mangler, hvordan du retter det, og hvordan du vet at det ble bedre og ikke bare annerledes.`
  ],
  del: [

/* ---------- 2A ---------- */
{ navn: "Smak som et testpanel", ferd: ["mh10-kvalitet"], km: "KM13636", antall: [1, 1, 2, 1, 1],
  inn: [
    `«Godt» er en mening. «Sprø skorpe, jevn krumme og litt for salt» er en **vurdering**. Forskjellen er at andre kan sjekke vurderingen, og at du kan bruke den til noe neste gang. Matbedrifter har egne smakspaneler som trener på dette, på samme måte som andre trener på å høre om et piano er stemt.

### Hva er kvalitet?
Kvalitet er minst fire spørsmål på en gang:
- Er råvaren **fersk**?
- Er den **behandlet riktig** på veien?
- Er den laget slik det var **meningen**?
- **Passer** den til det du skal bruke den til?

Det siste blir ofte glemt. En slapp gulrot er dårlig råkost og helt grei suppe. En overmoden banan er et dårlig mellommåltid og en utmerket bananpannekake.

### Bruk sansene i fast rekkefølge
Se, lukt, kjenn, smak, og lytt når det knaser. Lukt *før* du smaker. Det meste vi kaller smak, er egentlig lukt: Aromaen går bak ganen og opp i nesa når du tygger. Hold for nesa mens du spiser et stykke eple og et stykke rå potet, og prøv å kjenne forskjell.`,
    { f: F.bilde("sansene", { navn: true, maks: 600 }), t: "Fem sanser ved samme bord. Hørselen er med: Prøv å spise chips med ørepropper." },
    { tab: [["Se etter", "Fersk fisk", "Gammel fisk"], ["øyne", "blanke, utstående", "matte, innsunkne"], ["gjeller", "røde", "brune, slimete"], ["lukt", "frisk, som sjø", "sterk, ram"], ["kjøtt", "fast, spretter tilbake", "bløtt, merket blir stående"], ["skinn", "blankt, spent", "matt, tørt"]], t: "Er fisken pakket, må du stole på datoen, kulden i disken og lukten når du åpner." },
    `**Egg** kan testes i et glass vann. Luftrommet inni vokser etter hvert som vann slipper ut gjennom skallet. Et ferskt egg blir liggende på bunnen, et eldre reiser seg, og et gammelt flyter. Et egg som reiser seg, er ikke farlig av den grunn. Knekk det i en kopp og lukt.`,
    { f: F.bilde("eggtest", { navn: true, maks: 560 }) },
    { regel: "**Best før** handler om kvalitet. Varen er ofte fin lenge etterpå: Se, lukt og smak.\n\n**Siste forbruksdag** handler om trygghet og står på varer som blir farlige før du merker det, som kjøttdeig, fersk fisk og kylling. Etter den datoen skal de ikke spises.", navn: "To datoer, to spørsmål" },
    `### Hjernen er lett å lure
Folk synes ofte at den dyre varen smaker best når de *vet* at den er dyr. De synes at rødt er søtere enn grønt. Og de synes det samme som den de står ved siden av. Løsningen heter **blindtest**:
1. Like kopper, samme mengde og samme temperatur.
2. Tilfeldige tresifrede tall i stedet for navn. «A» og «1» høres best ut.
3. Ulik rekkefølge til ulike personer.
4. Et glass vann mellom prøvene.
5. Ingen snakker, og ingen lager ansikter, før alle har skrevet.`,
    { f: ruter([[verk("kopp", 20, 8, 66), "417"], [verk("kopp", 20, 8, 66), "052"], [verk("kopp", 20, 8, 66), "836"]], "Tre like kopper merket med tilfeldige tall: 417, 052 og 836", 170), t: "Bare den som har skjenket, vet hva som er hva. Aller best er det om hen ikke er i rommet." },
    `### Trekanttesten
Før du spør hva folk liker best, må du vite om de i det hele tatt merker forskjell. **Trekanttesten** svarer på det. Tre kopper: to er like, og én er ulik. Finn den ulike.

Den som bare gjetter, treffer én av tre ganger. Så hvis 24 personer gjetter, treffer omtrent 8. Smakspaneler bruker tabeller for hvor mange som må treffe før man kan utelukke flaks. For 24 personer er det 13.`,
    { eks: "Amina lar 24 elever teste versjon 2 med og uten sitron i en trekanttest. 19 finner den ulike koppen. Etterpå sier 11 av de 19 at de liker den med sitron best. Hva vet hun?", navn: "Hva kan hun si?", los: ["Bare gjetting ville gitt omtrent $24 : 3 = 8$ riktige. 19 er langt over 13, så forskjellen er ekte. Sitronen merkes.", "11 av 19 liker den med sitron best. Det er så vidt over halvparten, og kan godt være tilfeldig.", "Hun vet altså at sitronen *merkes*, men ikke at folk *foretrekker* den. Hun må prøve med litt mer eller litt mindre."] },
    { tab: [["Egenskap", "1", "3", "5"], ["skorpe", "myk", "litt sprø", "sprø"], ["krumme", "tett", "ujevn", "luftig, jevn"], ["smak", "flat", "god", "rund, tydelig"]], t: "En skala med ord på hvert trinn. Da betyr en treer det samme for alle. Denne er til brød." },
    `### Råvaren avgjør
Kvalitet er også å velge riktig sort. **Kokefaste** poteter holder formen og passer til salat og gratin. **Melne** poteter faller lett fra hverandre og passer til mos og baking. Bytter du dem om, blir salaten grøt og mosen lim. På pakken står det ofte «kokefast» eller «melet». Gjør det ikke det, kan du legge poteten i saltvann (1 dl salt i 1 liter vann): Den melne har mer stivelse, er tyngre og synker lettest.`,
    kort({ tittel: "Lun potetsalat med eddikdressing", porsjoner: 4, tid: "35 min", bilde: F.mat("potet", { b: 160 }), ting: [[1, "kg", "kokefaste poteter"], [1, "stk.", "rødløk"], [2, "stk.", "sylteagurker"], [1, "bunt", "persille eller gressløk"], "Dressingen", [3, "ss", "eplesidereddik"], [1, "ss", "sennep"], [1, "ts", "sukker"], [1, "ts", "salt"], [1, "dl", "varmt potetvann"], [4, "ss", "rapsolje"]], utstyr: ["kasserolle", "stor bolle", "visp"], steg: ["Vask potetene. Kok dem hele med skall i saltet vann i 15–20 minutter, til en kniv går lett inn.", "Finhakk løken imens, og ha den i bollen med eddiken. Det tar bort det skarpe.", "Ta av 1 dl av kokevannet. Hell av resten, og la potetene dampe av seg i 2 minutter.", "Visp sennep, sukker, salt og kokevannet inn i løk og eddik. Visp inn oljen litt etter litt.", "Skjær potetene i skiver mens de er varme, og vend dem i dressingen. Varme poteter suger til seg smak. Kalde gjør det nesten ikke.", "La salaten stå i 10 minutter. Vend inn agurk og urter. Smak: Poteter tåler mer syre enn du tror."], tips: "Kok én melen potet i samme gryte, og sammenlign. Da ser du hvorfor sorten betyr noe." }),
    sjekk("Potetsalaten", "skivene er hele, men myke tvers igjennom, og dressingen er sugd opp.", "ha i kokte bønner og egg, så er det middag. Uten sennep (allergen): bruk 1 ts tomatpuré, som også binder dressingen.", "*Salaten er blitt grøt:* melne poteter, eller kokt for lenge. Mos resten, og kall det potetmos. *Den er tørr:* mer varmt vann, ikke mer olje.")
  ],
  oppg: [
    { grad: 1, sp: "Hvilke er vurderinger, og hvilke er meninger? a) «Digg!» b) «Bunnen er mørk og smaker litt bittert.» c) «Beste pizza noensinne.» d) «Osten er seig og lite salt.»", svar: "a) mening b) vurdering c) mening d) vurdering" },
    { grad: 2, sp: "Hvorfor skal prøvene i en blindtest ha tall som 417 og 836, og ikke 1 og 2?", svar: "Folk tror ofte at 1 er best eller original. Tilfeldige tresifrede tall sier ingenting om rekkefølge eller kvalitet." },
    { grad: 3, sp: "30 personer tar en trekanttest med to typer melk. 11 finner den ulike. Hva kan du si?", svar: "Med ren gjetting ville omtrent 10 truffet. 11 er nesten det samme, så testen gir ikke grunn til å tro at folk merker forskjell." },
    { grad: 3, sp: "Yoghurten gikk ut på «best før» for fire dager siden. Kyllingfileten hadde siste forbruksdag i går. Hva gjør du med hver av dem, og hvorfor?", svar: "Yoghurten: se, lukt og smak. Er den fin, kan den spises, for best før gjelder kvaliteten. Kyllingen: kast den. Siste forbruksdag gjelder trygghet, og farlige bakterier trenger ikke lukte." },
    { grad: 4, sp: "Klassen tilbød versjon 2 på gata og fikk 40 kort med «god». Finn minst tre grunner til at det resultatet er lite verdt, og foreslå hvordan de skulle ha spurt.", svar: "Folk så hvem som hadde laget den, de fikk den gratis, de sto sammen med andre, det fantes ingenting å sammenligne med, og «god» forteller ikke hva som kan bli bedre. Bedre: to kopper med tall, svar på kort uten at noen ser på, og spørsmål som «Hva la du merke til først?» og «Hva ville du endret?»" },
    { grad: 4, sp: "Lag en skala med ord på 1, 3 og 5 for tre egenskaper ved en suppe. Prøv den på noen, og vurder om dere mente det samme med tallene.", svar: "For eksempel: tykkelse (1 som vann, 3 som fløte, 5 som grøt), syre (1 merkes ikke, 3 frisk, 5 skarp), dybde (1 flat, 3 god, 5 smaken blir sittende). Gir to personer svært ulike tall på samme suppe, er ordene for uklare." },
    { grad: 5, sp: "Du vil finne ut om dyr sjokolade smaker bedre enn billig. Skriv en plan for en test med 20 personer: hva som skal være likt, hvordan du skjuler hva som er hva, hva du spør om, og hvilke resultater som ville fått deg til å skifte mening.", svar: "Et godt svar har like stor bit, samme temperatur og samme kakaoprosent, tresifrede tall, tilfeldig rekkefølge, vann mellom prøvene og skriftlige svar uten prating. Først en trekanttest (merkes forskjellen?), så hvilken de foretrekker. Det har også en grense satt på forhånd, for eksempel at minst 15 av 20 må foretrekke den dyre før du sier at den er bedre." }
  ] },

/* ---------- 2B ---------- */
{ navn: "Smaker som møtes", ferd: ["mh10-smakskombinasjoner"], km: "KM13636", antall: [1, 1, 2, 1, 2],
  inn: [
    `Koppen til Vilde kom tilbake tom. Ingen sa «god». Dawid sa «oi», og Amina sa «hva gjorde du?». Det er bedre.

Det hun gjorde, var å gi gryta en motvekt. Linser, kokosmelk og gulrot er søtt, mildt og fett. Uten noe surt imot blir det tungt, og hjernen slutter å følge med etter noen skjeer.

### Fem grunnsmaker og resten
Tunga kjenner fem **grunnsmaker**: søtt, salt, surt, bittert og umami. **Umami** er den fyldige smaken av kraft, moden ost, sopp og soltørket tomat. Resten er *aroma* i nesa og *følelse* i munnen: varme fra chili, kulde fra mynte, knas og krem. Chili er altså ingen smak. Den virker på de samme nervene som kjenner at noe er brennende varmt.`,
    { f: F.bilde("grunnsmaker", { navn: true, maks: 600 }) },
    { regel: "- **Surt** demper søtt og gjør fet mat lettere.\n- **Salt** demper bittert og løfter det meste.\n- **Søtt** runder av surt og bittert.\n- **Umami** gir dybde og får maten til å smake lenger.\n- **Fett** frakter aroma og demper chili.\n\nSmak. Hva er det for *mye* av? Velg motvekten.", navn: "Motvekter" },
    `Du kan prøve dette på to minutter. Smak på en bit grapefrukt. Strø et par saltkorn på neste bit. De fleste synes den blir *søtere*, selv om ingen har hatt på sukker. Saltet demper det bitre, og da kommer sødmen fram. Det er grunnen til at kakeoppskrifter har en klype salt.

### Umami på umami
Umami har et triks de andre grunnsmakene mangler. To ulike kilder sammen smaker mer enn summen av dem: tomat og parmesan, sopp og soyasaus, tang og fisk. Da kan du bruke mindre kjøtt og mindre salt uten at retten blir tynn. I en gryte uten kjøtt er brunet løk, tomatpuré, tørket sopp, soyasaus og gjærekstrakt gode hjelpere. Men husk kortene: Soya er et allergen, og vanlig soyasaus inneholder hvete.`,
    { f: profil(["versjon 2", "versjon 3"], [3.5, 3, .6, .5, 1.6, .2], [3, 3, 2.6, 1, 3.4, 3.2]), t: "Smaksprofilen til gryta, slik klassen vurderte den. Versjon 3 har like mye salt som versjon 2." },
    `### Tekstur og temperatur
En glatt suppe blir kjedelig etter åtte skjeer, selv om den er god. Ristede frø, sprøstekt løk eller en skje kald yoghurt gjør at skjeene blir ulike. Det samme gjelder temperatur: lun salat med kald dressing, varm kake med kald krem.`,
    { tab: [["Retten er …", "Mangler kanskje", "Prøv"], ["tung og fet", "surt", "sitron, eddik, syltet løk"], ["bitter", "salt eller søtt", "salt, honning, bakt gulrot"], ["tynn", "umami", "tomatpuré, brunet løk, ost"], ["skarp og sur", "søtt eller fett", "olje, smør, litt sukker"], ["glatt og lik", "tekstur", "frø, brødkrutonger, rå kål"]], t: "En huskelapp til kjøkkenveggen." },
    { eks: "En kålsalat består av kål, majones og sukker. Den smaker tungt og søtt. Hvordan får du den i balanse uten å begynne på nytt?", navn: "Kålsalaten", los: ["Den er for søt og for fet. Motvekten til begge deler er surt.", "Ha i 1 ss eddik, rør og smak. Det løfter mest.", "Den mangler fortsatt noe skarpt og sprøtt: et finsnittet eple og litt sennep.", "Smak igjen før du salter. Ofte trengs det mindre salt når syren er på plass."] },
    `### Velg en retning
Når du lager mat uten oppskrift, still fire spørsmål til slutt: **Har retten noe friskt, noe fyldig, noe sprøtt og én hovedperson?** Fire krydder på en gang gir ofte grums. To som passer sammen, gir retning: spisskummen og koriander, dill og sitron, chili og lime, timian og løk. Bestem hvor i verden retten bor, og bli der til den er ferdig.`,
    { tab: [["Retning", "Smak med", "Syre", "Godt til"], ["Norden", "dill, persille, sennep", "eddik, rømme", "fisk, potet, kål"], ["Middelhavet", "hvitløk, oregano, timian", "sitron, tomat", "bønner, aubergine"], ["Sør-Asia", "karri, ingefær, spisskummen", "yoghurt, lime", "linser, blomkål"], ["Mexico", "chili, spisskummen, koriander", "lime", "mais, bønner"], ["Øst-Asia", "ingefær, soyasaus, vårløk", "riseddik", "nudler, tofu, kål"]], t: "Fem retninger å begynne med. Hver av dem rommer hundrevis av kjøkken, så se på dette som en dør og ikke som et hus." },
    { tenk: "Du har laget pasta med fløtesaus og sopp. Still de fire spørsmålene. Hva har retten, hva mangler den, og hva ville du gjort?", svar: "Fyldig har den: fløte og umami fra soppen. Soppen er hovedpersonen. Den mangler noe friskt og noe sprøtt. For eksempel sitron og persille på slutten, og ristede brødsmuler på toppen. Da blir den lettere uten at du tar bort noe." },
    { gjor: "Kok en gryte med linser og potet uten annet krydder enn salt. Del den i fire boller. Smak til hver bolle i sin retning, med høyst to krydder og én syre. La noen som ikke har sett hva du gjorde, smake og gjette hvor bollen hører hjemme.", navn: "Én gryte, fire retninger" },
    `Klassen lager tre ting som ikke skal i gryta, men *på* den. Da kan hver gjest velge selv, og ingen må plukke noe ut.`,
    kort({ tittel: "Tre redninger", porsjoner: 8, tid: "25 min", bilde: F.mat("rodlok", { b: 150 }), ting: ["Syltet rødløk", [2, "stk.", "rødløk"], [1, "dl", "eddik (7 %)"], [1, "dl", "vann"], [0.5, "dl", "sukker"], [0.5, "ts", "salt"], "Grønn urteolje", [1, "bunt", "persille"], [1, "dl", "rapsolje"], [1, "ts", "eddik, og en klype salt"], "Sprø frø", [1, "dl", "solsikkekjerner"], [0.5, "dl", "gresskarkjerner"], [0.5, "ts", "salt, og like mye røkt paprika"]], utstyr: ["kasserolle", "panne", "stavmikser", "tre glass"], steg: ["**Løken:** Skjær den i tynne ringer, og legg dem i et glass. Kok opp eddik, vann, sukker og salt til sukkeret er løst. Hell laken over. Den blir rosa på et kvarter og er best neste dag.", "**Oljen:** Hakk persillen grovt, også stilkene. Kjør den med olje, eddik og salt til den er grønn og jevn. Oppbevar den i kjøleskapet, og bruk den innen tre dager.", "**Frøene:** Rist dem i tørr panne på middels varme i 4–5 minutter. Rør hele tiden. Når de smeller og lukter ristet, tar du panna av plata.", "Rør salt og paprika inn i de varme frøene. Hell dem på en tallerken med en gang, for de brenner seg videre i panna.", "Smak på hver av dem alene. Smak dem så på en bit kokt potet, én om gangen og alle sammen."] }),
    sjekk("Redningene", "løken er rosa og knaser litt, oljen dekker en skje, og frøene er gylne, ikke brune.", "rødkål eller agurk i stedet for løk, gulrottopper eller dill i oljen, bokhvete i stedet for frø. Alt er uten de 14 allergenene så lenge pakkene ikke sier noe annet.", "*Frøene smaker bittert:* de ble brent. Kast dem, det finnes ingen motvekt til svidd.")
  ],
  oppg: [
    { grad: 1, sp: "Hvilken grunnsmak dominerer i a) eddik b) kakaopulver uten sukker c) moden parmesan d) honning?", svar: "a) surt b) bittert c) umami (og salt) d) søtt" },
    { grad: 2, sp: "Finn motvekten: a) Dressingen er for sur. b) Fløtesausen er for tung. c) Grønnkålen er bitter. d) Suppa er for sterk av chili.", svar: "a) litt sukker eller honning, eller mer olje b) sitron eller eddik c) salt, og gjerne noe søtt d) fett, for eksempel yoghurt eller kokosmelk, eller mer suppe" },
    { grad: 3, sp: "Forklar hvorfor en klype salt kan få sjokolademousse til å smake søtere.", svar: "Salt demper det bitre i kakaoen. Når det bitre blir svakere, kommer sødmen tydeligere fram, selv om mengden sukker er den samme." },
    { grad: 3, sp: "Se på smaksprofilen for versjon 2 og 3. Hvilke tre ting har endret seg mest, og hva kan klassen ha gjort for å få det til?", svar: "Surt, umami og sprøtt har økt mest. De kan ha brukt sitron, eddik eller syltet løk (surt), brunet løk og tomatpuré (umami) og ristede frø på toppen (sprøtt)." },
    { grad: 4, sp: "Lag fire små prøver av samme kokte linser: naturell, med salt, med salt og sitron, og med salt, sitron og brunet løk. Beskriv hva hvert steg gjør. Hvor mye bidro det siste steget med, og hvorfor?", svar: "Naturell: melen og flat. Salt løfter smaken av linser. Sitron gjør den lettere og friskere. Løken gir sødme, umami og bruning, og da smaker det «ferdig». Et godt svar skiller mellom hva som ble sterkere, og hva som var nytt." },
    { grad: 5, sp: "Velg en rett du synes er kjedelig. Tegn smaksprofilen på en skala fra 0 til 5 for søtt, salt, surt, bittert, umami og sprøtt. Tegn så profilen du ønsker deg, og skriv en konkret plan med høyst tre endringer. Begrunn hver av dem, og ta hensyn til en gjest med melkeallergi.", svar: "Et godt svar har to profiler, endringer som svarer på forskjellen mellom dem, og ingen endring uten grunn. Eksempel: fiskegrateng (salt 3, umami 2, surt 0, sprøtt 1). Plan: sitron og kapers for surt, brunet løk for umami, brødsmuler i olje for sprøtt. Melkeallergi: hvit saus av olje, mel og fiskekraft, og ingen ost." }
  ] },

/* ---------- 2C ---------- */
{ navn: "Forbedre en oppskrift", ferd: ["mh10-forbedre"], km: "KM13636", antall: [1, 2, 1, 1, 2],
  inn: [
    `Eskil har laget den beste gryta i klassen. Det var forrige onsdag. Han husker ikke hvordan.

Oppskriftsutviklere har et kjedelig triks mot dette: De skriver ned alt, og de endrer **én ting om gangen**. Kjedelige triks har den fordelen at de virker.

### Et mål du kan teste
Begynn med et mål. «Bedre» er for uklart. «Sprø hele dagen, holder sammen når man smører på, og uten gluten» kan testes. Målet forteller også når du er ferdig.

Bestem så hva som skal være likt hver gang: samme mel, samme form, samme ovn, samme tid på dagen. Det du ikke endrer med vilje, skal ikke endre seg.

### Hvorfor bare én ting?
Si at du bytter mel, øker vannet og senker varmen, og knekkebrødet blir perfekt. Hvilken endring hjalp? Kanskje gjorde den ene det verre, og de to andre reddet det. Det får du aldri vite, og neste gang du mangler det nye melet, står du like fast.`,
    { tab: [["Runde", "Endring", "Resultat"], ["1", "som oppskriften", "smuldrer når man smører på"], ["2", "kokende vann, ikke kaldt", "henger sammen, litt mykt i midten"], ["3", "15 min lenger i ovnen", "sprøtt overalt, litt mørkt i kanten"], ["4", "150 °C, ikke 175 °C", "sprøtt og jevnt gyllent"]], t: "Loggen for klassens knekkebrød. Hver runde svarer på det forrige runde gjorde feil." },
    `Legg merke til runde 2. Kaldt vann ga smuldrete knekkebrød, og kokende vann ga knekkebrød som holdt sammen. Maisstivelsen sveller nemlig først når den blir varm, og linfrøene slipper et slim som binder. Mel med gluten trenger ikke dette, for gluten er limet. Uten gluten må noe annet ta jobben.

### Hva ingrediensene gjør
Det går fortere å forbedre når du vet hva hver ting gjør i oppskriften.`,
    { tab: [["Mer …", "gir ofte", "men også"], ["væske", "saftigere", "flatere, lengre steketid"], ["fett", "mørere", "tyngre, mindre luftig"], ["sukker", "brunere, saftigere", "søtere, svir seg lettere"], ["sammalt mel", "mer smak og fiber", "tyngre, trenger mer vann"], ["egg", "fastere, binder", "tørrere hvis det blir mye"], ["heving", "luftigere, mer smak", "kan falle sammen"]], t: "Mest for bakst. Ingen endring har bare én virkning." },
    { eks: "Et grovbrød har 700 g mel og 455 g vann og blir tett. Et annet har 700 g mel og 550 g vann og blir saftig. Sammenlign dem.", navn: "Væskeprosent", los: ["Væskeprosenten er vann delt på mel. Den gjør deiger av ulik størrelse sammenlignbare.", "Det første: $\\frac{455}{700} = 0{,}65 = 65\\,\\%$.", "Det andre: $\\frac{550}{700} \\approx 0{,}79 = 79\\,\\%$.", "Sammalt mel suger mer enn siktet. 65 % er greit for et fint brød, men for lite for et grovt."] },
    `### Tilbakemelding du kan bruke
Ikke spør «er den god?», for da svarer folk ja. Spør: *Hva la du merke til først? Hva ville du endret hvis du bare fikk endre én ting?* Skriv ned svarene ordrett. Er tre av ti enige om noe, er det verdt en runde. Er én av ti uenig med alle, er det verdt å tenke på hvorfor.

Bestem også på forhånd når du skal slutte. Oppskrifter kan forbedres i det uendelige, og middagen er klokka fem.`,
    `### Skriv den så en fremmed forstår
En oppskrift er ferdig når en som aldri har møtt deg, kan lage retten uten å ringe. Test den: Gi den til noen, sett deg på hendene, og si ingenting. Alt de lurer på, mangler i teksten.`,
    { feil: "Stek til de er ferdige. Ha i passe med vann. Varm ovn.", rett: "Stek i 50–60 minutter, til de er gylne og tørre i midten. Ha i 2 dl kokende vann. 150 °C over- og undervarme." },
    { f: linje([["sprøtt", PET, [[1, 2], [2, 2.6], [3, 4.1], [4, 4.7]], [2.55, 2.7]], ["holder sammen", TEGL, [[1, 1.4], [2, 3.8], [3, 4], [4, 4.4]], [1.25, 3.9]]], { x0: 1, x1: 4, xs: 1, y0: 0, y1: 5, ys: 1, xt: "runde", yt: "poeng", b: 560, h: 260, alt: "Snittpoeng for knekkebrødet i fire runder. Sprøtt går fra 2,0 til 2,6, 4,1 og 4,7. Holder sammen går fra 1,4 til 3,8, 4,0 og 4,4" }), t: "Klassens poeng. Kokende vann i runde 2 ga lim, og lengre tid i runde 3 ga sprøhet." },
    kort({ tittel: "Frøknekkebrød uten gluten, versjon 4", porsjoner: 24, enhet: "stykker (ett brett)", tid: "1 t 25 min, 15 min arbeid", ovn: "150 °C over- og undervarme", bilde: F.mat("knekkebrod", { b: 160 }), ting: [[2, "dl", "fint maismel, merket glutenfritt"], [1, "dl", "solsikkekjerner"], [1, "dl", "gresskarkjerner"], [0.5, "dl", "hele linfrø"], [1, "ts", "salt"], [0.5, "dl", "rapsolje"], [2, "dl", "kokende vann"]], utstyr: ["bolle", "langpanne (ca. 30 x 40 cm)", "to ark bakepapir", "kjevle"], steg: ["Sett ovnen på 150 °C. Bland alt det tørre.", "Hell i oljen og det kokende vannet, og rør med en gang. La røra stå i 5 minutter. Nå sveller maismelet og linfrøene.", "Hell røra på bakepapir. Legg det andre arket over, og kjevle eller press den ut til den dekker hele brettet. Den skal være så tynn som frøene tillater. Ta av det øverste papiret.", "Stek nederst i ovnen i 10 minutter. Ta brettet ut, og skjær forsiktig opp i 24 ruter med et pizzahjul.", "Stek videre midt i ovnen i 50–60 minutter, til knekkebrødene er gylne og tørre også i midten.", "Skru av ovnen, og la dem bli kalde der med døra på gløtt. Oppbevar dem tørt i en tett boks. De holder i flere uker."], tips: "Tykt røre er den vanligste feilen. Er brettet ditt mindre, blir det bedre med to tynne brett enn ett tykt." }),
    sjekk("Knekkebrødet", "det knekker med en tørr lyd når det er kaldt. Bøyer det seg, trenger det mer tid.", "timian, rosmarin eller karve i røra. Sesam er godt, men et allergen. Kom det ikke på Langbordet, er det derfor.", "*Mykt neste dag:* 10 minutter på 150 °C gjør det sprøtt igjen. *Smuldrer:* vannet kokte ikke, eller røra fikk ikke hvile.")
  ],
  oppg: [
    { grad: 1, sp: "Gjør målet testbart: a) «Bedre pannekaker» b) «Sunnere brød» c) «Godere suppe».", svar: "For eksempel: a) tynne og gylne, kan rulles uten å sprekke b) minst 50 % sammalt mel, og fortsatt luftig nok til matpakka c) like salt som før, men med tydelig syre og noe sprøtt på toppen" },
    { grad: 2, sp: "Regn ut væskeprosenten: a) 500 g mel og 325 g vann b) 600 g mel og 480 g vann. c) Hvor mye vann trenger 800 g mel for å få 75 %?", svar: "a) 65 % b) 80 % c) $800 \\cdot 0{,}75 = 600$ g" },
    { grad: 3, sp: "Loggen din sier: «Runde 2: mer kardemomme, mindre sukker, ny vaffeljernstilling. Mye bedre!» Hva er problemet, og hva gjør du i runde 3?", svar: "Tre ting ble endret samtidig, så du vet ikke hva som hjalp. I runde 3 tar du tilbake én av endringene, for eksempel sukkeret, og sammenligner med runde 2. Blir vaflene dårligere, var den endringen viktig." },
    { grad: 4, sp: "Lag en testplan i fire runder for å gjøre bananpannekaker mindre klissete. Skriv mål, hva som holdes likt, hva du endrer i hver runde, og hvorfor akkurat i den rekkefølgen.", svar: "Et godt svar har et testbart mål (gjennomstekt, holder formen når de snus), faste ting (samme banan i gram, samme panne og varme) og én endring per runde. For eksempel: 1) som oppskriften 2) mindre banan 3) litt havregryn 4) lavere varme og lengre tid. Rekkefølgen begynner med den mest sannsynlige årsaken." },
    { grad: 4, sp: "Finn alt som mangler i denne oppskriften: «Kok linser. Ha i tomat og krydder. La det putre. Server med ris.»", svar: "Mengder og antall porsjoner, hva slags linser, om de skal skylles, hvor mye vann, hvilket krydder og når, koketid, varme, salt, hvordan man ser at det er ferdig, ris og koketid for risen, utstyr og allergener." },
    { grad: 5, sp: "Velg en oppskrift du har laget før, og gjør minst to runder med den. Lever loggen, den ferdige oppskriften og en kort begrunnelse: Hva ble bedre, hva ble dårligere, og hvordan vet du det?", svar: "Vurder deg selv: Er målet testbart? Er bare én ting endret per runde? Har andre enn du smakt uten å vite hva som var endret? Har den ferdige oppskriften mengder, tid, varme og en beskrivelse av når retten er ferdig? Nevnte du noe som ble dårligere? Nesten alle endringer koster noe." }
  ] },

/* ---------- 2D ---------- */
{ navn: "Menyer og anretning", ferd: ["mh10-menyer"], km: "KM13636", antall: [1, 1, 1, 2, 1],
  inn: [
    `Tomatsuppe, pasta med tomatsaus, jordbæris. Hver rett kan være god. Menyen er likevel kjedelig: rødt, surt og søtt tre ganger. En **meny** er en rekkefølge der hver rett gjør den neste bedre.

### Fire ting å variere
Se på **råvare, farge, tekstur og tyngde**. Bruk ikke samme hovedråvare to ganger. Sett noe sprøtt til noe glatt. Begynn lett, bli fyldigere, og slutt friskt. Etter en tung hovedrett er det rabarbra folk har lyst på, ikke ostekake.`,
    { tab: [["", "Hovedting", "Farge", "Tekstur"], ["Forrett", "gulrotsuppe", "oransje", "glatt, med ristede frø"], ["Hovedrett", "bakt sei", "hvit, grønn", "flak, med sprø kål"], ["Dessert", "rabarbra", "rosa", "mykt, med knas"]], t: "En vårmeny der ingenting går igjen." },
    `### Den må kunne lages
Den fineste menyen i verden hjelper ikke hvis alle tre rettene skal gjøres ferdige de samme ti minuttene. Tenk på arbeidet før du tenker på maten: Forretten bør være kald eller stå klar i gryta, hovedretten kan være i ovnen, og desserten lages dagen før. Da sitter kokken også ved bordet.`,
    { f: tidsplan([["Dessert", [1000, 1020, "a", "dagen før"]], ["Suppe", [1025, 1040, "a", "kutt"], [1040, 1065, "p", "småkok"], [1065, 1070, "a"]], ["Kålsalat", [1045, 1060, "a", "lag"]], ["Sei og potet", [1032, 1038, "a"], [1038, 1072, "p", "potet i ovn"], [1072, 1090, "p", ""]], ["Bord", [1070, 1078, "a"]]], 1000, 1090, 15, "Tidsplan for en meny med tre retter og servering klokka 18.00. Desserten lages dagen før. Suppa kuttes 17.05 og er klar 17.50. Poteten går i ovnen 17.18, og fisken settes inn 17.52, så den er ferdig når suppa er spist", 1080), t: "Tre retter, én kokk, servering 18.00. Fisken går inn rett før forretten, så den er ferdig når suppa er spist." },
    `### Hele måltidet teller
Næring vurderes over hele måltidet, ikke rett for rett. Omtrent halvparten grønnsaker, frukt og bær, en firedel korn eller potet, og en firedel fisk, belgvekster, egg eller kjøtt. Er forretten en grønnsakssuppe, har du allerede kommet langt. Se også på allergenene samlet: En gjest som ikke tåler melk, skal ha tre retter hen kan spise, ikke én.

### Å legge opp
Folk spiser med øynene først. Det koster ingenting å gjøre det bra.`,
    { f: F.bilde("anretning", { navn: true, maks: 600 }), t: "Samme mat. Til venstre har noen hatt dårlig tid, til høyre har noen brukt tjue sekunder til." },
    { regel: "1. Velg én **hovedting**, og gi den plass.\n2. Bruk farger som finnes i maten selv. Pynt bare med noe som kan spises og smaker noe.\n3. La noe stå litt i **høyden**.\n4. Tre eller fem like ting ser ofte bedre ut enn fire på rad.\n5. La det være **luft**. Tørk kanten av tallerkenen.\n6. Varm mat på varm tallerken.", navn: "Tjue sekunder på tallerkenen" },
    { rad: [{ f: fig(280, 220, R(0, 0, 280, 220, "#d9d4c8", 8, 0) + C(140, 110, 96, "#fff", 2.4) + C(140, 110, 72, "#fbfaf6", 1.2, "#c9c4b6") + P("M92 96C104 74 168 72 184 92C196 110 172 132 140 130C112 130 84 118 92 96Z", "#fbfaf4", 1.8, "#cfcabb") + P("M110 98q26 -10 58 0M108 110q30 -8 64 0", "none", 1.3, "#dcd7c8") + C(128, 146, 9, "#f4f0e2", 1.4, "#cfcabb") + C(150, 150, 9, "#f4f0e2", 1.4, "#cfcabb"), "Hvit fisk og hvite poteter på hvit tallerken. Maten er vanskelig å se", 280), t: "Hvitt på hvitt" }, { f: fig(280, 220, R(0, 0, 280, 220, "#d9d4c8", 8, 0) + C(140, 110, 96, "#33434c", 2.4) + C(140, 110, 72, "#3d4f59", 1.2, "#26343c") + P("M92 96C104 74 168 72 184 92C196 110 172 132 140 130C112 130 84 118 92 96Z", "#fbfaf4", 1.8, "#cfcabb") + P("M110 98q26 -10 58 0M108 110q30 -8 64 0", "none", 1.3, "#dcd7c8") + C(118, 148, 9, "#e9b43c", 1.4) + C(140, 153, 9, "#e9b43c", 1.4) + C(162, 148, 9, "#e9b43c", 1.4) + P("M100 78q-6 -18 10 -24q10 12 0 26ZM118 72q0 -18 14 -20q6 14 -6 24Z", "#5f8f4a", 1.6), "Samme fisk på mørk tallerken med tre gule poteter og grønne urter i høyden", 280), t: "Mørk tallerken, tre poteter, noe grønt" }], t: "Kontrast gjør at maten vises." },
    `### Menyteksten
En menytekst skal gi lyst og være ærlig. «Ovnsbakt sei med sennep, potet og sprø kål» forteller hva gjesten får. «Havets hemmelighet» forteller at noen har hatt det gøy på et møte. Skriv allergenene ved siden av med bokstaver, og forklar bokstavene nederst. Skriv aldri «kan inneholde alt mulig» for å slippe å finne det ut.`,
    { snakk: "Klassen diskuterer tallerkener til Langbordet. Eskil vil legge opp alle 200 porsjonene pent på kjøkkenet. Amina vil sette gryter på bordet, så folk forsyner seg og sender videre. Hva vinner og taper de på hver av dem? Tenk på varme, tid, allergener, svinn og hva som skjer mellom folk." },
    kort({ tittel: "Rabarbrakompott med kardemomme", porsjoner: 4, tid: "20 min + avkjøling", bilde: F.mat("rabarbra", { b: 160 }), ting: [[400, "g", "rabarbra (3–4 stilker)"], [1, "dl", "sukker"], [0.5, "dl", "vann"], [0.5, "ts", "kardemomme"], [1, "ts", "maisstivelse"], [1, "ss", "kaldt vann"], "Ved siden av", [4, "ss", "yoghurt, fløte eller kokoskrem"]], utstyr: ["kasserolle", "slikkepott"], steg: ["Vask rabarbraen, og kutt bort bladene og endene. Skjær stilkene i biter på 2 cm.", "Kok opp vann, sukker og kardemomme til sukkeret er løst.", "Legg i rabarbraen. La den trekke på lav varme i 4–5 minutter. Ikke rør, bare rist litt i kasserollen. Bitene skal være myke og hele.", "Rør maisstivelsen ut i det kalde vannet, og hell den i en tynn stråle mens du vipper kasserollen. Kok i ett minutt.", "Hell kompotten i en skål, og la den bli kald. Smak: Er den for sur, kan du ha i litt sukker mens den er lun."], tips: "Bladene på rabarbra inneholder mye oksalsyre og skal aldri spises. Kast dem i matavfallet." }),
    sjekk("Kompotten", "bitene er myke, men fortsatt biter, og saften er blank og så vidt tykk.", "epler om høsten, frosne norske bær om vinteren. Utenlandske frosne bær koker du i ett minutt først. Uten yoghurt og fløte er den uten allergener.", "*Det ble grøt:* for høy varme eller for mye røring. Den smaker like godt, så bytt navn på menyen.")
  ],
  oppg: [
    { grad: 1, sp: "Hva er galt med menyen? Forrett: laksetartar. Hovedrett: bakt laks. Dessert: sjokoladekake.", svar: "Laks er hovedråvare to ganger. Bytt forretten med noe lett og grønt, for eksempel en salat eller suppe. Desserten er også tung etter en fet fisk, så noe friskt passer bedre." },
    { grad: 2, sp: "Velg en dessert til hver hovedrett, og begrunn kort: a) lammegryte med rotgrønnsaker b) lett grønnsakssuppe med brød.", svar: "For eksempel: a) rabarbrakompott eller appelsiner, fordi hovedretten er tung og fet b) sjokoladepudding eller eplekake, fordi måltidet ellers er lett" },
    { grad: 3, sp: "Skriv om menytekstene så de blir ærlige og fristende: a) «Kokkens overraskelse» b) «Kjøtt og tilbehør» c) «Supergod sunn salat»", svar: "For eksempel: a) Bakt kylling med timian, rotgrønnsaker og kald yoghurtsaus (M) b) Karbonade av storfe med brunet løk, kokte poteter og tyttebær c) Salat av linser, bakte beter og feta med sennepsdressing (M, SN)" },
    { grad: 3, sp: "Tegn to tallerkener sett ovenfra med samme mat: poteter, bønnegryte og kålsalat. Den ene skal være rotete, den andre følge regelen. Skriv på hva du endret.", svar: "Se etter: én hovedting, ren kant, luft mellom delene, høyde på salaten, oddetall av poteter og noe grønt på toppen som smaker noe." },
    { grad: 4, sp: "Lag en meny med tre retter til seks gjester i februar. Én gjest er veganer, og én har cøliaki. Du har fire plater og én ovn. Begrunn rekkefølgen, råvarene og arbeidet.", svar: "Et godt svar har norske lagergrønnsaker, ingen gjentatt hovedråvare og én meny alle kan spise. For eksempel rødbetsuppe med syltet løk, ovnsbakt kålrot og hvite bønner med urteolje og ris, og eplekompott med ristede frø. Suppa og desserten lages på forhånd, og hovedretten står i ovnen." },
    { grad: 5, sp: "Eskils plan er å legge opp 200 tallerkener på kjøkkenet. Regn på det: Fem personer legger opp, og hver tallerken tar 20 sekunder. Maten skal holde seg over 60 °C. Hva skjer, og hva ville du foreslått?", svar: "$200 \\cdot 20 = 4000$ sekunder arbeid. Delt på fem personer er det 800 sekunder, altså 13–14 minutter, pluss tiden det tar å bære dem ut. De første tallerkenene er kalde før de siste er ferdige. Bedre: gryter på bordet som folk sender videre, eller flere serveringsstasjoner langs bordet. Det går også fortere å spørre om allergi på stedet." }
  ] },

/* ---------- 2E ---------- */
{ navn: "Test deg selv: kapittel 2",
  inn: [
    `### Slik viser du det: vurdere ditt eget arbeid
Etter en praktisk oppgave blir du nesten alltid bedt om å vurdere det du laget. Mange skriver «det gikk bra, og maten var god». Det er sikkert sant, men det viser ikke at du kan noe. En god vurdering har fire ledd, og den tar fem minutter å skrive.`,
    { tab: [["Ledd", "Svakt", "Sterkt"], ["Hva jeg så", "den ble litt mørk", "kantene ble mørkebrune, midten var blek"], ["Hvorfor", "ovnen var rar", "brettet sto øverst, der det er varmest"], ["Hva jeg gjorde", "tok den ut", "flyttet brettet ned og la papir over"], ["Neste gang", "passe bedre på", "175 °C midt i ovnen, sjekke etter 20 minutter"]], t: "Samme brød, to vurderinger." },
    `Bruk fagord der de er presise: bruning, umami, kritisk punkt, væskeprosent. Ikke bruk dem som pynt. Og vær ærlig om hva du ikke vet. «Jeg tror det var for lite vann, men jeg endret også steketiden, så jeg kan ikke være sikker» er en sterkere setning enn «det var for lite vann».

Slik kan det høres ut når alle fire leddene er med. Teksten er skrevet av en elev etter en prøve der oppgaven var «lun potetsalat til fire, med ett bytte du begrunner»:`,
    { les: "Lun potetsalat, vurdering", tekst: "Potetene holdt formen, og dressingen var sugd opp etter ti minutter. Jeg skar dem mens de var varme, fordi varm stivelse trekker til seg smak.\n\nJeg byttet rapsolje med smør for å få mer fylde. Det angret jeg på. Smøret stivnet da salaten ble lunken, og den fikk små, faste klumper. Rapsolje er flytende også i kjøleskapet, så det var et dårlig bytte i en rett som ikke serveres varm.\n\nLøken var skarp. Jeg hadde den i eddik i to minutter, og det burde vært ti. Jeg rettet det med en teskje sukker, og da ble det bedre, men litt søtt.\n\nNeste gang bruker jeg olje, begynner med løken, og smaker til før jeg har i urtene.", av: "Elevtekst, laget for boka" },
    `Eleven fikk ikke til alt. Men hen fant årsaken til klumpene, viste at hen vet hvordan fett oppfører seg, prøvde en motvekt og har en plan. Det er det en lærer ser etter.

### Saken
Vilde, Dawid og Tobias har laget kikertkaker til en smaksprøve. Målet var *sprø utenpå, saftige inni, og uten gluten*. De har bakt tre runder, og ti elever har smakt blindt og gitt poeng fra 1 til 5.`,
    { tab: [["Runde", "Endring", "Sprø", "Saftig"], ["1", "som oppskriften, 30 min på 200 °C", "2,1", "3,8"], ["2", "225 °C", "3,6", "3,1"], ["3", "ny form, mer olje og 20 min", "4,4", "4,2"]], t: "Snittpoeng fra ti elever." },
    `Oppskriften i runde 1: en boks kikerter, 1 dl maismel, ett egg, én løk, 1 ts salt, 1 ts spisskummen og 1 ss olje. Kakene ble formet til ti runde boller. I runde 3 ble de trykket flate, penslet med 2 ss olje og stekt i 20 minutter.

Kommentarene som ble levert, var «tørr», «smaker mest av mel», «mangler noe friskt», «god», «god», «trenger dipp», «litt flat», «bedre enn sist», «god» og «savner knas».

Tobias vil skrive i oppskriften at runde 3 er best, og at det er oljen som gjør det. Dawid er enig i det første.`
  ],
  oppg: [
    { grad: 1, sp: "Hvilken runde fikk best poeng samlet? Vis hvordan du regner.", svar: "Runde 1: $2{,}1 + 3{,}8 = 5{,}9$. Runde 2: $3{,}6 + 3{,}1 = 6{,}7$. Runde 3: $4{,}4 + 4{,}2 = 8{,}6$. Runde 3 er best." },
    { grad: 2, sp: "Hva skjedde med saftigheten da varmen økte fra runde 1 til 2? Foreslå en grunn.", svar: "Den gikk ned fra 3,8 til 3,1. Høyere varme i like lang tid dampet bort mer vann, så kakene ble tørrere." },
    { grad: 3, sp: "Hvorfor kan ikke Tobias si at det er oljen som gjør runde 3 best?", svar: "Tre ting ble endret samtidig: formen, oljen og steketiden. Flatere kaker får mer skorpe, og kortere tid holder på saften. Oljen kan ha hjulpet, men de vet det ikke." },
    { grad: 3, sp: "Sorter kommentarene i tre grupper: kan brukes, kan ikke brukes, må spørres mer om. Hva peker de brukbare på?", svar: "Kan brukes: «tørr», «smaker mest av mel», «mangler noe friskt», «trenger dipp», «savner knas». Kan ikke brukes: «god» (tre ganger). Må spørres mer om: «litt flat», «bedre enn sist». De peker på syre, noe saftig ved siden av og mer tekstur." },
    { grad: 4, sp: "Planlegg runde 4 og 5, så gruppa får vite om det er oljen eller formen som gir sprøhet.", svar: "Runde 4: flate kaker, 20 minutter, men bare 1 ss olje som før. Runde 5: boller med 2 ss olje, 20 minutter. Alt annet likt. Er runde 4 nesten like sprø som runde 3, er det formen. Er runde 5 like sprø, er det oljen." },
    { grad: 4, sp: "Bruk motvekter, og lag et tilbehør til kikertkakene som svarer på kommentarene. Det skal passe for en gjest med melkeallergi.", svar: "For eksempel råkost av kål og eple med sitron (surt, sprøtt) og en saus av knust tomat, eddik og olje, eller hummus med ekstra sitron hvis ingen har sesamallergi. Yoghurtdipp går ikke ved melkeallergi, men en plantebasert yoghurt kan gå. Sjekk da soya." },
    { grad: 5, sp: "Skriv gruppas vurdering av eget arbeid med de fire leddene. Bruk tallene, og vær tydelig på hva dere ikke vet.", svar: "For eksempel: «Kakene i runde 1 var saftige (3,8), men bleke og myke (2,1). Vi økte varmen, og de ble sprøere (3,6), men tørrere (3,1), sannsynligvis fordi mer vann dampet bort. I runde 3 endret vi form, olje og tid på en gang. Resultatet ble best på begge mål, men vi kan ikke si hvilken endring som virket. Neste gang tester vi formen alene, og vi serverer noe surt til, for flere av kommentarene peker mot det.» Et godt svar skiller mellom det dere så, og det dere tror." }
  ] }
  ],
  sam: ["En vurdering beskriver noe andre kan sjekke. En mening gjør det ikke.", "I en blindtest er alt likt unntatt det du tester. Trekanttesten viser om folk merker forskjell, ikke hva de liker.", "Surt demper søtt og fett, salt demper bittert, søtt runder av, og umami gir dybde.", "En rett trenger ofte noe friskt, noe fyldig, noe sprøtt og én hovedperson.", "Endre én ting om gangen, mot et mål som kan testes, og skriv logg.", "En meny varierer råvare, farge, tekstur og tyngde, og den må kunne lages av folk med to hender.", "En god vurdering sier hva du så, hvorfor det ble slik, hva du gjorde, og hva du gjør neste gang."] },
]];
}
