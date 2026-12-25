/* Religion og etikk VG3, kapittel 12: Til muntlig eksamen, og slutten på den røde tråden. Hode og tegnehjelpere står i religion.js.
   1741: forordningen 13. januar 1741. 1842: opphevet ved lov 27. juli 1842. 28. august 1842 var siste søndag i august (regnet ut med skript). */
{
const K = BOKER["religion"].K, { I, LYS, FA, st, re, ci, te, tl, pil } = K;
// Oppgaveordene som en trapp
const trapp = () => { const L = [["Gjør rede for", "Forklar uten", "å vurdere.", "bla"], ["Sammenlign", "Samme spørsmål", "til begge.", "gronn"], ["Drøft", "Vei grunner mot", "hverandre.", "gul"], ["Reflekter", "Tenk videre, også", "over deg selv.", "oransje"]];
  return F.svg(640, 262, L.map(([o, a, b, f], i) => { const x = 2 + i * 159, h = 96 + i * 50, y = 258 - h; return re(x, y, 159, h, LYS[f], 0, 2.4) + te(x + 80, y + 30, o, { s: 19, v: 800 }) + te(x + 80, y + 56, a, { s: 17, v: 500 }) + te(x + 80, y + 78, b, { s: 17, v: 500 }); }).join(""), { alt: "En trapp med fire trinn. Gjør rede for: Forklar uten å vurdere. Sammenlign: Samme spørsmål til begge. Drøft: Vei grunner mot hverandre. Reflekter: Tenk videre, også over deg selv.", maks: 640 }); };
// Et argument som en bru: konklusjonen hviler på to pilarer, og den ene er skjult
const bru = () => F.svg(640, 262, st("M0 214H640V262H0Z", "#cfe0e8", 0) + st("M10 236h60M120 246h50M300 240h40M470 246h60M570 234h50", "none", 2, "#8fb0c0") + re(120, 82, 150, 144, LYS.gronn, 0, 2.4) + tl(195, 140, ["Dyr kan", "lide."], { s: 18.5, v: 700, l: 1.25 }) + `<rect x="370" y="82" width="150" height="144" fill="#fffdf8" stroke="${I}" stroke-width="2.4" stroke-dasharray="7 6"/>` + tl(445, 128, ["Det som kan", "lide, må vi", "ta hensyn til."], { s: 18.5, v: 700, l: 1.25 }) + re(6, 36, 628, 46, LYS.gul, 0, 2.4) + te(320, 66, "Derfor bør vi ikke plage dyr.", { s: 20, v: 800 }) + te(195, 22, "sagt høyt", { s: 17.5, f: FA.gronn, v: 700 }) + te(445, 22, "skjult", { s: 17.5, f: FA.rod, v: 700 }), { alt: "Et argument tegnet som en bru. Brudekket er konklusjonen: Derfor bør vi ikke plage dyr. Den ene pilaren er en premiss som er sagt høyt: Dyr kan lide. Den andre er stiplet og skjult: Det som kan lide, må vi ta hensyn til.", maks: 600 });
// Bjelken i tårnet: de to årstallene etter at boksen er tatt ned
const bjelke = () => { const s = "#4a2e1a", g = (x, y, t) => te(x, y, t, { s: 50, v: 800, f: s });
  return F.svg(640, 250, re(0, 0, 640, 250, "#e3dccd", 8, 0) + st("M0 58H640V196H0Z", "#b98a58", 2.6) + st("M0 84Q160 74 330 86T640 80M0 122Q80 116 130 124M0 168Q200 180 380 170T640 176", "none", 1.6, "#8f6438") + re(214, 66, 212, 122, "#cda373", 0, 1.6, "#8f6438") + [[226, 78], [414, 78], [226, 176], [414, 176]].map(([x, y]) => ci(x, y, 4.5, "#4a3322", 0)).join("") + g(320, 122, "1741") + g(320, 178, "1842") + st("M470 128h46M480 128l-10 0M480 121l-10 7l10 7", "none", 2.6) + tl(572, 118, ["Her satt", "boksen."], { s: 18, v: 600 }) + te(320, 34, "Mandag 16. november, klokka 10.14", { s: 18, v: 600 }) + te(320, 230, "1842 − 1741 = ?", { s: 21, v: 800 }), { alt: "En grov bjelke der en firkant i treet er lysere fordi en boks har dekket den. I firkanten er to årstall skåret med kniv: 1741 og under det 1842. Under står det: 1842 minus 1741 er lik spørsmålstegn.", maks: 620 }); };
// De seks stolene ved bordet: to og to er enige, den ene venter, den siste er tom
const stoler = () => { const s = (x, y, n, f, t) => ci(x, y - 20, 14, "#e9c6a4", 2) + st(`M${x - 19} ${y + 24}V${y + 6}q19 -30 38 0V${y + 24}Z`, f, 2) + te(x, y + 48, n, { s: 18, v: 700 }) + (t ? re(x - 15, y - 78, 30, 32, "#fffdf8", 3, 2) + te(x, y - 54, t, { s: 21, v: 800, f: t === "A" ? FA.bla : t === "B" ? FA.oransje : I }) : "");
  return F.svg(640, 214, re(0, 0, 640, 214, "#f4ecda", 8, 0) + s(62, 110, "Ragnhild", FA.bla, "A") + s(166, 110, "Lisa", FA.gronn, "A") + s(270, 110, "Yusuf", FA.oransje, "B") + s(374, 110, "Tharsini", FA.lilla, "B") + s(478, 110, "Geir", FA.brun, "?") + st("M560 134V82q22 -14 44 0V134M560 112H604M560 134V152M604 134V152", "none", 5, "#8a6a42") + te(582, 158 + 18, "du", { s: 20, v: 800 }) + te(320, 200, "To stemmer for A, to for B", { s: 18, v: 600 }), { alt: "Seks stoler. Ragnhild og Lisa holder opp A. Yusuf og Tharsini holder opp B. Geir holder opp et spørsmålstegn. Den sjette stolen er tom, og under den står det: du.", maks: 620 }); };

BOKER["religion"].mer = [...(BOKER["religion"].mer || []), () => [
/* ==================== 12 TIL MUNTLIG EKSAMEN ==================== */
{
  navn: "Til muntlig eksamen",
  f: K.blad(12, "17. november", 8, 29, ["Klokkedagen"], K.bilder.august(), "Sensommer over fjorden i Holmvær. Folk står på kaia, og klokka i kirketårnet svinger."),
  laer: ["Lage en problemstilling som kan drøftes, og bygge et innlegg rundt den", "Finne premisser, også dem ingen sier høyt", "Bruke begreper, kilder og teorier fra hele faget i en samtale", "Ta et valg som er begrunnet, og si hva det koster"],
  inn: [
    `Mandag den 16. klokka ti slår kirkevergen av strømmen. Lisa skrur ut fire skruer. Bak koblingsboksen er treet lyst, som huden under et gammelt plaster, og der står det fire tall til.

    Hun tar bilde. Hun skriver til de andre at hun har funnet det, og at de får vente til tirsdag. Det er første gang i høst at alle er på plass før klokka seks.

    Du må også vente litt. Du har nemlig lest tolv møter med mennesker som skulle si noe sant, kort og rettferdig om det folk er mest uenige om, og som måtte svare for det etterpå. Det er en ganske nøyaktig beskrivelse av en muntlig eksamen.`
  ],
  del: [
  /* ---------- 12A ---------- */
  { navn: "Slik viser du det du kan", ferd: ["re-muntlig"], km: "KM1908 KM1909", antall: [1, 1, 1, 1, 1], inn: [
    `I religion og etikk får du én standpunktkarakter. Du kan i tillegg trekkes ut til muntlig eksamen med forberedelsesdel. Den lages og vurderes lokalt, så spør læreren din hvor lenge forberedelsen varer, hvilke hjelpemidler som er tillatt, og hva som gjelder for KI. Eksamen kan hente stoff fra hele læreplanen. Sensor vil ikke høre alt du vet. Sensor vil se hva du *gjør* med det.

    ### Les verbet først
    Mange taper mest på det første ordet i oppgaven.`,
    { f: trapp(), t: "Hvert trinn bygger på de forrige. Den som drøfter, må også gjøre rede for noe, men den som bare gjør rede for, har ikke drøftet." },
    `### Fra tema til problemstilling
    Du får gjerne et tema og kanskje en kilde: et bilde, en statistikk, et utdrag. En god **problemstilling** er åpen, avgrenset og til å svare på med faget.`,
    { tab: [["Forslag", "Problemet", "Bedre"], ["Religion og politikk", "Det er et tema og ikke et spørsmål.", "I hvilken grad bør politikere begrunne lover med tro?"], ["Er religion bra?", "for vidt, og «bra» er uklart", "Hvordan kan religion både dempe og forsterke en konflikt?"], ["Når er id al-fitr?", "Det finnes et svar.", "Hva viser uenigheten om id om autoritet i islam?"]], t: "Ord som hjelper: hvordan, i hvilken grad, på hvilke måter, hva står på spill." },
    `### Fem deler
    1. *Åpning:* et konkret eksempel, gjerne på to setninger.
    2. *Problemstilling og begreper:* hva du skal svare på, og hva de viktigste ordene betyr.
    3. *Hoveddel:* to eller tre poenger, hvert med teori og kilde.
    4. *Motargument:* det beste du finner, i sin sterkeste form.
    5. *Konklusjon med* **forbehold**: hva du mener, hvorfor, og hvor langt det gjelder.

    Kom tilbake til eksemplet helt til slutt. Da hører sensor at det henger sammen.

    ### Å finne premissene
    En **premiss** er en påstand konklusjonen hviler på. Det svake punktet i et argument er ofte en premiss som ingen har sagt høyt.`,
    { f: bru(), t: "Vil du prøve et argument, så let etter pilaren som ikke er tegnet inn." },
    `Se på «Færre er medlemmer i kirken, altså tror færre». Den skjulte premissen er at medlemskap måler tro. Når du har funnet den, trenger du ikke angripe tallet. Du kan nøye deg med å spørre om pilaren holder.

    ### Språket som gir nivå
    - Si *hvem*: «mange muslimer», «i protestantisk tradisjon», «Human-Etisk Forbund».
    - Si *når og hvor fra*: «ifølge SSB i 2026».
    - Skill *innenfra* og utenfra: «Kristne tror at Jesus sto opp. Religionsforskeren spør hva troen gjør med dem som har den.»
    - Skill mellom det du *vet*, det andre *mener*, og det du *slutter*.
    - Si «jeg» når du vurderer, og ikke «vi» om en religion.

    ### I samtalen
    Når sensor spør om noe du ikke kan, er det ikke slutt. Tenk høyt: «Det vet jeg ikke sikkert, men ut fra det jeg vet om autoritet i jødedommen, ville jeg vente at …» Sensor får se deg bruke faget. Du kan be om å få spørsmålet gjentatt. Du kan også endre mening. Å si «da må jeg gjøre påstanden mer presis» er noe av det sterkeste du kan si i dette faget.

    ### Når du forbereder deg
    1. Les oppgaven to ganger og strek under verbet.
    2. Skriv problemstillingen. Vis den til deg selv etter fem minutter: Er den til å svare på?
    3. Velg *ett* gjennomgående eksempel og *to* teorier. Tre er sjelden bedre enn to.
    4. Finn tall og sitater i kilden de kommer fra, og skriv ned hvor.
    5. Lag stikkord, ikke manus. Den som leser høyt, hører ikke spørsmålene.
    6. Snakk gjennom det høyt én gang. Skriv deretter opp de tre spørsmålene du *ikke* vil ha, og svar på dem.`,
    { eks: "Tema: Teknologi og menneskeverd. Kilde: et bilde av en robotkatt på fanget til en gammel kvinne. Lag problemstilling og disposisjon.", los: ["*Første idé:* «Er roboter på sykehjem bra?» For vidt.", "*Problemstilling:* «Under hvilke vilkår kan en robotkatt være forenlig med menneskeverdet til personer med demens?»", "*Begreper:* menneskeverd (Kant: mål, ikke bare middel), samtykke.", "*Poeng 1:* Konsekvensetikk. Hun virker rolig og glad, og det teller.", "*Poeng 2:* Pliktetikk. Tror hun at katten lever? Da bygger trøsten på at hun er lurt.", "*Motargument til poeng 2:* Vi lar barn trøste seg med bamser uten å rette på dem. Men hun er ikke et barn, og det er nettopp det verdighet handler om.", "*Konklusjon med forbehold:* Den kan forsvares som *tillegg* til mennesker, når noen som kjenner henne, tror at hun ville ha godtatt det. Den kan ikke forsvares som erstatning.", "*Tilbake til bildet:* Hvem tok det, og ble hun spurt?"] },
    { feil: "Mange tror at det er tryggest å unngå å mene noe på eksamen, siden faget skal være nøytralt.", rett: "Du skal være saklig når du *beskriver* andres tro. Når du *drøfter*, skal du komme fram til noe. Konklusjonen «alle får mene sitt» viser at du har gitt opp. Sensor vurderer begrunnelsen og ikke standpunktet." }
  ], oppg: [
    { grad: 3, sp: "Gjør disse om til problemstillinger som kan drøftes: a) Hijab. b) Hva betyr nirvana? c) Er Kant bedre enn Bentham?", svar: "For eksempel: a) «Hvordan kan samme plagg være både frihet og tvang?» b) «I hvilken grad kan nirvana sammenlignes med kristen frelse?» c) «Hva mister vi av syne når vi vurderer dødshjelp bare ut fra konsekvenser?»" },
    { grad: 4, sp: "Finn den skjulte premissen: a) «Han er prest, så han vet hva Bibelen mener om dette.» b) «Skikken er tusen år gammel, så den må få være i fred.» c) «Alle land har religion, så mennesket er religiøst av natur.»", svar: "a) At Bibelen har én mening, og at utdanning gir tilgang til den. En baptist kan være uenig i det siste. b) At det gamle er verdifullt fordi det er gammelt. c) At det som finnes overalt, er naturlig, og at «religion» betyr det samme overalt. I tillegg er det ikke alle *mennesker* som er religiøse, selv om det finnes religion i alle land." }
  ] },
  /* ---------- 12B ---------- */
  { navn: "To elever, samme tema", ferd: [], km: "KM1908 KM1909 KM1911", inn: [
    `Temaet er *ritualer i et sekularisert samfunn*. Kilden er en liten tabell fra SSB: I 2025 var 60,9 prosent av befolkningen medlemmer av Den norske kirke, og 80,1 prosent av de døde fikk kirkelig gravferd.`,
    { les: "Elev 1", tekst: "Jeg har valgt problemstillingen «Hva er ritualer, og er de viktige i dag?»\n\nEt ritual er en handling som gjentas og har en spesiell betydning, for eksempel dåp, konfirmasjon og begravelse. Durkheim sa at ritualer skaper fellesskap. Alle religioner har ritualer. Muslimer ber fem ganger om dagen, og hinduer har puja.\n\nI Norge er 60,9 prosent medlemmer av Den norske kirke, men 80,1 prosent blir begravet i kirken. Det viser at folk fortsatt synes at begravelse er viktig. Samtidig går færre i kirken på søndager enn før.\n\nJeg mener at ritualer er viktige, for de gir trygghet. Men det er opp til hver enkelt hva man vil. Noen liker tradisjoner, og andre gjør det ikke.", av: "Middels. Laget for boka" },
    `Eleven har riktige begreper, riktige tall og et navn. Det er et greit grunnlag. Men problemstillingen ber om en oppramsing og får det. Tallene blir lest opp og ikke brukt. Durkheim sier én ting og går hjem. «Muslimer ber fem ganger om dagen» gjør alle like. Slutten sier at folk er forskjellige.`,
    { les: "Elev 2", tekst: "Tenk deg en mann på bakerste benk i en gravferd. Han tror ikke på Gud, og han kan ikke salmen. Han reiser seg likevel når de andre gjør det. Hva er det han gjør?\n\nJeg vil undersøke dette: Hvordan kan et religiøst ritual ha mening for deltakere som ikke deler troen?\n\nTabellen gir spørsmålet et omfang. 60,9 prosent var medlemmer av Den norske kirke i 2025, men 80,1 prosent av de døde fikk kirkelig gravferd. En forklaring kan være at de døde er eldre, og at flere eldre er medlemmer. Derfor vil jeg ikke bruke tallene som bevis for at ikke-troende velger kirken. De viser at kirken har en rolle ved graven som er større enn rollen den har ellers.\n\nMed Durkheim kan vi si at ritualet samler gruppen om noe hellig, og at det hellige til syvende og sist er gruppen selv. Da deltar mannen fullt ut, for han er der for familien. Men innenfra ser det annerledes ut. For presten er gravferden først og fremst å overlate den døde til Gud. Hun kan med god grunn si at Durkheim har forklart alt unntatt det hun gjør.\n\nHer er det Smart hjelper meg. Hvis religion har flere dimensjoner, kan mannen være med på den rituelle og den sosiale uten å være med på læren. Et motargument er at vi da gjør troen til pynt. Det må jeg ta på alvor, for mange troende ville følt det slik.\n\nJeg konkluderer med at ritualet kan ha mening uten tro, men at det ikke er den *samme* meningen. De to på hver sin benk gjør det samme og deltar i hvert sitt. Det gjelder gravferd. Jeg er ikke sikker på at det ville holdt for nattverd, der deltakeren selv tar imot noe.", av: "God. Laget for boka" },
    { tab: [["", "Elev 1", "Elev 2"], ["Problemstilling", "to spørsmål, det ene faktaspørsmål", "ett spørsmål som kan drøftes"], ["Tall", "leses opp", "tolkes, og svakheten nevnes"], ["Teori", "nevnes", "to settes mot hverandre"], ["Perspektiv", "utenfra hele veien", "innenfra og utenfra"], ["Konklusjon", "«opp til hver enkelt»", "svarer, og sier hvor det kan svikte"]], t: "Elev 2 kan ikke nødvendigvis mer. Men eleven gjør mer med det." },
    `### Samtalen etterpå
    Så kommer det som ofte avgjør. Sensor vil finne ut om forståelsen tåler å bli dyttet på.`,
    K.replikker([["Sensor", "Du sier at mannen og presten deltar i hvert sitt. Er det ikke det samme å si om to troende?"], ["Eleven", "Jo … det er sant. To kristne kan også legge ulike ting i det. Da er kanskje ikke skillet mellom tro og ikke tro så skarpt som jeg gjorde det."], ["Sensor", "Hva gjør du med konklusjonen?"], ["Eleven", "Jeg vil si at mening i et ritual alltid er litt ulik fra person til person, men at det finnes en forskjell til: For presten er det noe *utenfor* deltakerne som handler. Det er det ikke for ham på bakerste benk."], ["Sensor", "Kan du bruke dette på et annet livssyn?"], ["Eleven", "På en humanistisk gravferd kan det sitte en troende som ber stille for seg selv. Da er det omvendt. Hun gjør noe som ikke er en del av seremonien, men seremonien gir plass til det."]]),
    `Eleven gir seg på ett punkt og holder fast på et annet, og sier hvorfor. Legg merke til at det siste svaret *snur* eksemplet. Det kan nesten alltid gjøres, og det virker.

    ### Verktøykassa
    Alt du har møtt i boka, er spørsmål du kan stille til en ny sak. Prøv dem på den kilden du får.`,
    { tab: [["Kapittel", "Spør", "Tenkere og ord"], ["1 Verktøy", "Hva er religion her? Hvem taler?", "Durkheim, Smart, innenfra, utenfra"], ["2 og 3 Tradisjoner", "Hvilken gren, og hvem har autoritet?", "Talmud, sunna, dharma, nirvana"], ["4 Mangfold", "Hvem er norm, og hvem må forklare seg?", "minoritet, fordom, diskriminering"], ["5 Endring", "Hva blir borte, og hva flytter på seg?", "sekularisering, Weber, Davie"], ["6 Politikk", "Hvem har makt? Hvor går grensen?", "sekulær stat, trosfrihet"], ["7 Medier", "Hva er valgt ut?", "vinkling, stereotypi, medialisering"], ["8 Kritikk", "Er det sant? Hvem tjener på det?", "Feuerbach, Marx, Freud, teodisé"], ["9 Etikk", "Hvem berøres? To modeller.", "Kant, Mill, Løgstrup, egenverdi"], ["10 Livet", "Hva slags uenighet er det?", "Epikur, Kierkegaard, Buber"], ["11 Mennesket", "Hvilket menneskesyn ligger under?", "Aristoteles, Sartre, Beauvoir, ubuntu"]], t: "Velg to rader og sett dem mot hverandre. Da har du en drøfting." },
    { gjor: "Velg et tema, lag en problemstilling og snakk i fem minutter til noen som stiller tre spørsmål etterpå.\n\n1. Et regnbueflagg foran en kirke\n2. En kurve over medlemstall i trossamfunn\n3. En leder i en avis om bønnerom på skolen\n4. Artikkel 1 i Verdenserklæringen\n5. En film der helten dør og kommer tilbake\n6. Bilde av en reinflokk og en vindturbin\n7. Utdrag fra en tale av en politiker som viser til Gud\n8. En chat der en språkmodell gir trøst til en som sørger", navn: "Åtte øvingstemaer" }
  ], oppg: [
    { grad: 1, sp: "Hvilken setning hører hjemme i en konklusjon? a) «Durkheim levde fra 1858 til 1917.» b) «Derfor mener jeg at grensen bør gå ved tvang, selv om det er vanskelig å måle.» c) «Et ritual er en handling som gjentas.»", svar: "b) Den svarer, begrunner og har et forbehold. a) er bakgrunn, og c) hører hjemme der begrepene forklares." },
    { grad: 3, sp: "Skriv om slutten til elev 1 («Jeg mener at ritualer er viktige …») slik at den svarer på noe og har et forbehold.", svar: "For eksempel: «Jeg mener at ritualer er viktigst når livet endrer seg, som ved fødsel og død, for da trenger folk noe å gjøre når de ikke vet hva de skal si. Det forklarer hvorfor kirken er sterkere ved graven enn på en vanlig søndag. Det gjelder kanskje mest i et samfunn med lange kirkelige tradisjoner.»" },
    { grad: 4, sp: "Still tre oppfølgingsspørsmål til elev 2: ett som ber om et motsatt eksempel, ett om et begrep og ett om en kilde.", svar: "Motsatt eksempel: «Finnes det ritualer der den som ikke tror, *ikke* bør delta?» Begrep: «Hva mener du med mening her: følelse, forståelse eller virkning?» Kilde: «Hva måtte du hatt av tall for å vite hvor mange ikke-medlemmer som blir gravlagt fra kirken?» Å lage spørsmålene er en god måte å forberede seg på dem på." }
  ] },
  /* ---------- 12C ---------- */
  { navn: "Den siste linja", ferd: [], km: "KM1908 KM1909 KM1914", inn: [
    `Tirsdag 17. november, klokka 18.00. Lisa legger telefonen midt på bordet. Ingen setter seg.`,
    { f: bjelke(), t: "Bjelken i klokketårnet. Regnestykket kan du ta selv." },
    `Ragnhild regner på fingrene, stopper og begynner forfra. Så sier hun det høyt. «Hundre og én.»

    Ida er alt ved veggen. Hun river ned lista fra oktober, den med årstallene, og legger den ved siden av bildet. 1741: *Forbudt å holde religiøse møter uten at presten har godtatt det.* 1842: *Lekfolk får holde møter.*

    «Det har hengt der i seks uker,» sier hun stille.

    ### Hva står det på bjelken?
    Forordningen kom 13. januar 1741. Den kalles **konventikkelplakaten**, etter et gammelt ord for små møter. Vanlige folk kunne ikke samles om Guds ord uten at presten visste om det og hadde sagt ja. Det var denne loven Hauge satt i fengsel for. Stortinget prøvde å fjerne den i 1836 og i 1839, og begge gangene sa regjeringen nei. Da Stortinget vedtok det for tredje gang, måtte den bort. 27. juli 1842 ble den opphevet.

    Yusuf slår opp en kalender. Den siste søndagen i august 1842 var den 28.

    «En måned,» sier Lisa. «Så lang tid tok det kanskje før nyheten kom hit og noen fikk laget suppe.»

    Alt som har vært rart i tolv uker, faller på plass. Ett slag for hvert år. Ordet er fritt, og hvem som helst kan gå opp på kassa. Presten slipper til *sist*. Alle spiser av samme gryte. I 1913 skrev avisa «ogsaa kvinder», som om det var en opplysning. Og mormor til Lisa, som aldri gikk i den kirka, sto fremst, der hun en gang hadde hørt noen tale samisk høyt.

    ### Vet vi det?
    «Vent,» sier Geir. «Prøve nummer tre.»`,
    { tab: [["Kilde", "Hva den viser", "Hva den ikke viser"], ["Bjelken", "Noen skar inn 1741 og 1842", "hvem, når og hvorfor"], ["Prosten, 1868", "Skikken var yngre enn folk trodde, og ikke kirkens", "hva den betydde for dem"], ["Avisa, 1913", "101 slag «efter gammel vis»", "at noen da visste hvorfor"], ["Lovene", "Møteforbudet varte fra 1741 til 1842", "at noen i Holmvær feiret det"], ["Regnestykket", "1842 − 1741 = 101", "at det ikke er tilfeldig"]], t: "Fire kilder som ikke har snakket sammen, og ett regnestykke. Alle peker samme vei." },
    `«Tilfeldig?» sier Ragnhild.

    «Nei. Jeg tror på det,» sier Geir. «Men vi har ikke et papir der det står. Vi *slutter* det.»

    Ingen av de fem svarene fra september traff. Nærmest var Lisa, som bare hadde fortalt hvor mormoren sto. Maskinen hadde ikke rett den heller, med de 101 fiskerne sine. Ragnhild tenker på det lenge. Hun har stått på kaia i sekstiåtte år og hørt navn på druknede i de slagene. «Var det feil, da?» sier hun. «Alt jeg har kjent?»

    «Nei,» sier Tharsini. «Det er også det dagen er.»

    ### To forslag
    Klokka er kvart over sju. Trykkeriet stenger på fredag. De skriver hvert sitt forslag og ender med to.`,
    { f: K.utkast([{ l: "Forslag A", m: 8, d: 29, navn: "Klokkedagen", t: ["I 1842 ble det lov å samles om troen uten å", "spørre presten. Klokka slår ett slag for", "hvert år det hadde vært forbudt."] }, { l: "Forslag B", m: 8, d: 29, navn: "Klokkedagen", t: ["Klokka slår 101 slag, alle får suppe fra", "samme gryte, og hvem som helst kan ta ordet."] }]), t: "Den ene sier hvor dagen kommer fra. Den andre sier hva den er blitt." },
    K.replikker([["Lisa", "A. Noen skar det inn med kniv for at vi skulle huske det. Så skrudde vi en boks over. Skal vi gjøre det en gang til?"], ["Yusuf", "B. Jeg har bakt fire hundre boller til den dagen i ti år uten å vite om noen lov. Var jeg ikke med på Klokkedagen?"], ["Ragnhild", "A. Frihet man ikke vet hva har kostet, blir man fort kvitt."], ["Tharsini", "B. A handler om *troen*. Men det var folk på kassa i august som snakket om ferga. De som ikke tror noe, eier også dagen nå."], ["Lisa", "Men B kan stå om en hvilken som helst fest med dårlig klokke."], ["Tharsini", "Og A påstår mer enn vi vet."]]),
    `To mot to. Alle ser på Geir.

    Geir har sagt sin mening hver tirsdag siden september. Nå skrur han korken på pennen, legger den på bordet og skyver den bort til den sjette stolen.

    «Ragnhild sa at den er til den som skal lese kalenderen,» sier han. «Da får vedkommende bestemme.»`,
    { f: stoler(), t: "Den siste stemmen er din." },
    `### Tolv linjer
    Her er alt de er blitt enige om. Raden for august er åpen.`,
    { tab: [["2027", "Dag", "Linje"], ["27. januar", "Holocaustdagen", "773 jøder ble sendt fra Norge til leirene. 38 av dem overlevde."], ["6. februar", "Samenes nasjonaldag", "Samer feirer at de er ett folk i fire land. Vuorbbe biejvijn!"], ["9. mars", "Id al-fitr", "Muslimer feirer at fastemåneden er over. Noen feirer dagen etter, for månen avgjør."], ["28. mars", "Påske", "Kristne feirer at Jesus sto opp fra de døde. Dagen følger månen og flytter seg hvert år."], ["17. mai", "Grunnlovsdagen", "Barn går i tog for Grunnloven fra 1814. Religionsfrihet for alle kom inn i den i 1964."], ["28. juni", "Pride", "Skeive og vennene deres feirer friheten til å leve åpent. Dagen minner om opprøret mot politiet på en bar i New York i 1969."], ["22. juli", "22. juli", "77 mennesker ble drept av en høyreekstrem terrorist i 2011. De fleste var unge på sommerleiren til AUF."], ["29. august", "Klokkedagen", "?"], ["2. oktober", "Rosh hashana", "Jøder dypper epler i honning og ønsker hverandre et godt og søtt nytt år."], ["28. oktober", "Diwali", "Hinduer, sikher og jainer tenner lamper. De har hver sin fortelling om hvorfor."], ["7. november", "Allehelgensdag", "Mange tenner lys på gravene. Kirkene leser navnene på årets døde."], ["25. desember", "Jul", "Kristne feirer at Jesus ble født. Mange feirer jul uten å være kristne."]], t: "Øverst på kalenderen: Dette er dager noen feirer. Ingen må." },
    `Baksida er lengre. Øverst står 10. desember. Så følger pesach, vaisakhi, holi, id al-adha, vesak, 5. juni, hanukka og mange til. Nederst har Ida satt av fem tomme linjer med overskriften *Hvem mangler?*

    Den er alvorlig ment. Det er flere buddhister enn hinduer i Norge. Ida skrev tallet på tavla i september, og likevel står vesak på baksida. Linh har båret inn boller i høst, og ingen spurte henne. Utvalget oppdager det klokka ti på halv ni den siste kvelden, og da rekker de ikke å gjøre noe med det.`,
    { f: K.aaret(12), t: "Tolv av 365 dager." },
    `Finn fram arket du skrev i kapittel 1, med de fem dagene dine. Prøv dem mot de fire linjeprøvene:

    1. Den som feirer, nikker.
    2. Den som ikke feirer, kan si «det stemmer» uten å måtte tro noe.
    3. Vi skriver ikke mer enn vi vet.
    4. Noen må kunne si: Det var jeg som skrev det.

    Hvor mange av dem holder nå? De som gjør det, kan stå på de fem linjene. Så tar du pennen. Trykkeriet venter til fredag klokka 15.`,
    { gjor: "Skriv linja for 29. august. Du kan velge A, velge B, endre en av dem eller skrive din egen. Den skal bestå de fire prøvene. Skriv tre setninger til: hvorfor du valgte slik, hva det beste motargumentet er, og hva linja di mister.", navn: "Den sjette stolen" },
    `Neste sommer er det Klokkedag igjen, søndag den 29. Det går seks sekunder mellom hvert slag. Det er akkurat lenge nok til å si én sann setning.`
  ], oppg: [
    { grad: 1, sp: "**Test deg selv.** Hvor lenge var det forbudt for lekfolk å holde religiøse møter på egen hånd i Norge, og hva het forbudet?", svar: "Fra 1741 til 1842, altså 101 år. Konventikkelplakaten." },
    { grad: 2, sp: "**Test deg selv.** Hva slags argument er dette, og hva er innvendingen? «Klokkedagen startet som en protest mot presten. Derfor bør ikke presten få være med.»", svar: "En genetisk feilslutning (kapittel 8): Opphavet avgjør ikke hva dagen er eller bør være i dag. I tillegg har presten alltid fått ordet, bare sist. Det er forskjell på å gi noen siste plass i køen og å stenge dem ute." },
    { grad: 3, sp: "**Test deg selv.** Bruk Durkheim og én kritisk teori fra kapittel 8 på Klokkedagen, nå som du kjenner historien.", svar: "Durkheim: Holmvær samles om noe som er satt til side fra hverdagen, og det de feirer, er til sist seg selv og friheten sin. Det virket også da ingen kjente grunnen. Marx kunne spurt hvem som har tjent på at forklaringen ble borte: En fest er tryggere for makten enn et minne om en strid. Boksen fra 1987 var neppe en plan, men den gjorde samme nytte. Nietzsche ville lagt merke til at de svake her feiret *mot* embetet." },
    { grad: 4, sp: "**Test deg selv.** Gi den beste kritikken du kan av den ferdige kalenderen. Hvem har grunn til å være misfornøyd, og er noen av dem det med rette?", svar: "Buddhister (22 802 i 2026) er flere enn hinduer og ble ikke spurt. Sikher, bahá’íer og jainer står på baksida eller i en annens linje. Humanister har ingen egen dag, men det var Geir selv som sa nei til 21. juni. En kristen kan si at pinse er større enn allehelgen. En god kritikk skiller mellom at noen *mangler* (tolv plasser vil alltid mangle noe) og at noen *ikke ble spurt*. Det siste er et brudd på diskursetikken og på utvalgets eget spørsmål på tavla." },
    { grad: 5, sp: "**Test deg selv.** Forsvar valget ditt mellom A og B muntlig i tre minutter. Bruk minst tre begreper fra ulike kapitler, og avslutt med et forbehold.", svar: "Et godt forsvar for A kan bruke *trosfrihet*, *kildekritikk* (flere uavhengige kilder) og *kollektivt minne*, og innrømme at «ett slag for hvert år» er en slutning. Et godt forsvar for B kan bruke *funksjonell* forståelse, *levd religion* og *uenighetsfellesskap*, og innrømme at den lar en viktig historie bli borte. En mellomløsning kan være: «I 1842 ble det lov å samles om troen uten å spørre presten. Klokka slår 101 slag, og hvem som helst kan ta ordet.» Det viktigste er at du kan si hva valget koster." }
  ] }
  ],
  sam: ["Les verbet først. En drøfting må veie grunner og komme fram til noe.", "En god problemstilling er åpen, avgrenset og til å svare på med faget.", "Et argument hviler på premisser. Let etter den som ikke er sagt.", "Tall skal tolkes, teorier skal settes i arbeid, og konklusjonen skal ha et forbehold.", "Å gjøre påstanden mer presis når den blir utfordret, er en styrke.", "Opphav og bruk er to ulike svar på hva en skikk er."],
  samf: K.kort([["Åpning", ["Et konkret eksempel", "på to setninger"], "gul"], ["Problemstilling", ["«Hvordan», «i hvilken grad»", "Forklar begrepene."], "bla"], ["Hoveddel", ["To teorier, ett eksempel,", "tall med kilde og år"], "gronn"], ["Motargument", ["Det beste du finner,", "i sterkeste form"], "rod"], ["Konklusjon", ["Svar, begrunn og si", "hvor langt det gjelder."], "lilla"], ["Samtalen", ["Tenk høyt. Presiser.", "Snu eksemplet."], "oransje"]], { n: 2 })
}
]];
}
