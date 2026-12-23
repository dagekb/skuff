/* KRLE 9, kapittel 3: Livssyn uten gud. Tegnehjelperne ligger på boka (v) i krle-9.js. */
{
BOKER["krle-9"].mer = [...(BOKER["krle-9"].mer || []), () => { const v = BOKER["krle-9"].v(), { FA, S, INK, SVAK, SERIF, P, L, C, E, R, G, TX, TL, fig, TING, seddel, notat, tidslinje, lys, mork } = v;
// To måter å dele et rom på: alle får vise noe, eller ingen gjør det
const toRom = () => { const hylle = (x, tittel, under, inni) => R(x, 44, 300, 150, "#efe9dc", 6, 2, "#b7a98a") + R(x + 14, 160, 272, 12, "#a8753f", 2, 1.4, "#6a4322") + inni(x) + TX(x + 150, 26, tittel, { s: 20, v: 800 }) + TL(x + 150, 220, under, { s: 17, v: 500, f: SVAK, lh: 21 }); return fig(640, 248, hylle(8, "Livssynsåpent", ["Mange livssyn er synlige,", "side om side."], x => [["lampe", 44], ["fisk", 114], ["lupe", 186], ["kule", 254]].map(([t, d]) => G(x + d, 160, .66, TING[t]())).join("")) + hylle(332, "Livssynsnøytralt", ["Ingen livssyn vises.", "Alle får samme tomme hylle."], x => G(x + 150, 160, 1, P("M-16 0L-20 -34H20L16 0Z", "#b5653f", 1.8, "#6d3417") + L("M0 -34V-60M0 -44Q-18 -48 -24 -66M0 -48Q18 -52 24 -72M0 -58Q-4 -76 -10 -84M0 -58Q6 -78 12 -86", "#5f7a4a", 4))), { maks: 620, alt: "To hyller. I den livssynsåpne står en messinglampe, en trefisk, en lupe og en sølvkule side om side. I den livssynsnøytrale står bare en potteplante." }); };
return [
{ navn: "Livssyn uten gud", f: seddel(3, () => G(6, 0, 1, TING.lupe()), { av: "Kåre Sollie", dato: "3. oktober 1991", naar: "når dere har sett nøye nok etter" }),
  laer: ["å skille mellom ateist, agnostiker og humanist", "å forklare hva humanismen bygger på, og hvor moralen kommer fra når den ikke kommer fra en gud", "å gjøre rede for eksistensialismen og økofilosofien", "å drøfte forskjellen på et livssynsåpent og et livssynsnøytralt samfunn"],
  inn: [
    { les: "Frids liste, torsdag 27. august", av: "Rom 23. Til stede: Kacper, Ronja og Frid", tekst: `1. **Hva er det?** En lupe. Den er helt vanlig.

2. **Hvem eier den?** Kåre Sollie. Kacper ringte. Kåre Sollie døde i 2014.

3. **Betingelsen.** «Når dere har sett nøye nok etter.» Ingen av oss vet hvordan man vet det.

4. **Hvem bør spørres?** Dattera hans, Unni. Hun kommer etter jobb. Hun sa: «Lå den *der?* Vi har lett i alle skuffer siden 1991.»

5. **Merknad fra Ronja.** På lånene 1 og 2 har Aud skrevet hva tingen brukes til. Her har hun bare skrevet av det Kåre sa: «Dere har fått låne en lampe og en fisk. Jeg er humanist. Vi har ingen hellig gjenstand. Lån denne.»` },
    `Kapitlet handler om livssyn der ingen gud står i sentrum. De kalles **sekulære livssyn**. Det betyr ikke at noe er tatt bort, som om man hadde en religion og strøk det øverste. Et livssyn er en helhet av tanker om *verden*, *mennesket* og *hva som er rett*, og de tre må svares på uansett.`
  ],
  del: [
  { navn: "En som ikke hadde noen hellig ting", km: "KM14624 KM14616", inn: [
    `Unni Sollie tørket støv av lupen med genseren og så på tommelen sin. «Han pleide å si at den som ikke har noen gud, må se ekstra godt etter selv», sa hun.

    ### Fire ord som blir blandet
    Du kjenner noen av dem fra 8. trinn. Her er det viktige: De svarer på *ulike spørsmål*.`,
    { tab: [["Ord", "Spørsmål", "Svar"], ["**Teist**", "Finnes det en gud?", "Ja, det tror jeg"], ["**Ateist**", "Finnes det en gud?", "Nei, det tror jeg ikke"], ["**Agnostiker**", "Kan vi *vite* om det finnes en gud?", "Nei, det kan vi ikke"], ["**Humanist**", "Hva bygger du livet på?", "Mennesket, fornuften og ansvaret for hverandre"]], t: "Hvem svarer på hva?" },
    `Derfor kan de kombineres. Kåre var både ateist og humanist. Unni sier at hun er agnostiker og humanist. Og det går an å være ateist uten å være humanist, for *ateist* sier bare noe om hva du ikke tror. Det er omtrent som å vite at noen ikke spiser fisk. Du vet fortsatt ikke hva de skal ha til middag.`,
    { feil: "Mange tror at humanist betyr «snill», eller at det er det samme som humanitær.", rett: "*Humanitær* handler om nødhjelp, slik Røde Kors driver med. *Humanisme* er her et livssyn. Humanister prøver å være gode mennesker, men det gjør mange andre også. Ordet er brukt på flere måter: En kristen kan kalle seg kristen humanist og mene at menneskeverdet kommer fra Gud. For å unngå rot sier vi gjerne *livssynshumanist* om en som Kåre." },
    `### Tre grunntanker
    1. **Verden kan forstås med fornuft og vitenskap.** Ingen har fått svaret fra en guddommelig makt. Alt vi vet, kan undersøkes, og det kan vise seg å være feil.
    2. **Hvert menneske har verdi og frihet.** Verdien må ikke fortjenes, og den er ikke avhengig av hva noen tror.
    3. **Ansvaret er vårt.** Ingen ordner opp til slutt. Er noe urettferdig, må noen gjøre noe med det, og det finnes bare oss.

    I 2022 vedtok humanister fra hele verden en ny utgave av **Amsterdam-erklæringen**, et felles grunnlag. Den begynner med tre ting humanister prøver på: å være etiske, å være rasjonelle, altså bruke fornuften, og å finne mening i livet.`,
    { f: F.bilde("livssyn", { navn: true, anim: false }), t: "Tre spørsmål alle livssyn må svare på, med eller uten en gud" },
    `### Hvor kommer moralen fra?
    «Hvis det ikke finnes noen gud, er da alt lov?» Det spørsmålet har humanister fått så lenge det har vært humanister. De fleste svarer med to ord. Det første er **empati**: Vi kan kjenne igjen smerte og glede hos andre, og det ville vært rart om bare vår egen telte. Det andre er **fornuft**: Vi kan tenke gjennom hva som skjer hvis alle gjør det samme. Derfor er den gylne regel, om å behandle andre slik du selv vil bli behandlet, like viktig for mange humanister som den er i flere religioner.

    Hva så med vitenskapen? Kåre underviste i biologi i tretti år og var nøye med akkurat dette. En lupe kan vise hvordan noe *er*. Den kan ikke vise hva vi *bør* gjøre. Forskning kan fortelle at en medisin virker på åtti prosent av de syke. Den kan ikke alene fortelle hvem som skal få den først når det ikke er nok til alle. Da trenger du verdier i tillegg til fakta.`,
    { eks: "«Det er bevist at skjermbruk sent på kvelden gjør at mange sover dårligere. Derfor bør alle telefoner låses inn klokka ni.» Hva i dette er fakta, og hva er verdier?", los: ["**Fakta:** At mange sover dårligere, er noe man kan undersøke. Det er lupens område.", "**Verdi:** «Bør» bygger på at søvn er viktigere enn friheten til å bestemme selv. Det kan ikke måles.", "**Derfor:** To personer kan være helt enige om faktaene og likevel uenige om låsen. Da hjelper det ikke å finne flere tall. De må snakke om verdiene."] }
  ], oppg: [
    { grad: 1, sp: "Hvem sier hva? *Ateist*, *agnostiker* eller *humanist*: a) «Ingen kan vite om Gud finnes.» b) «Vi har selv ansvaret for hverandre.» c) «Jeg tror ikke det finnes noen gud.»", svar: "a) agnostiker b) humanist c) ateist" },
    { grad: 2, sp: "Forklar forskjellen på *humanitær* og *livssynshumanist*. Lag en setning med hvert av ordene.", svar: "Humanitær handler om å hjelpe folk i nød: «De sendte humanitær hjelp etter jordskjelvet.» En livssynshumanist har et livssyn uten gud: «Kåre var livssynshumanist og mente at vi har ansvaret selv.»" },
    { grad: 3, sp: "Er dette fakta eller verdier? a) Sola er omtrent 150 millioner kilometer unna. b) Vi bør bruke mer penger på romforskning. c) Flere har meldt seg inn i et livssynssamfunn. d) Det er bra at folk melder seg inn.", svar: "a) fakta b) verdi c) fakta (det kan sjekkes) d) verdi" },
    { grad: 4, sp: "«Hvis man bare er god fordi en gud ser på, er man egentlig ikke god.» «Uten en gud er moral bare smak og behag.» Finn det beste i hver av påstandene, og ett svar på hver.", svar: "Det beste i den første: Det er noe spesielt ved å gjøre det rette uten belønning. Svar: Mange troende er gode av kjærlighet, ikke av frykt. Det beste i den andre: Det er vanskelig å forklare hvorfor noe er galt *uansett* hva folk mener. Svar: Humanister kan vise til at smerte er vondt for alle, og at vi kan bruke fornuften til å bli enige om regler som gjelder likt." },
    { grad: 5, sp: "Kåre lånte bort en lupe fordi humanister ikke har noen hellig gjenstand. Hvilken ting ville *du* ha lånt bort for å vise noe viktig ved ditt livssyn eller din familie? Skriv en låneseddel med hvem, hva og når den skal leveres tilbake. Du bestemmer selv hvor personlig den skal være.", svar: "Det finnes ingen fasit. En god låneseddel har en ting som er helt vanlig, en grunn til at den er viktig, og en betingelse som forteller noe om hvem du er. For eksempel: «En termos. Skal leveres tilbake når noen har delt den med en de ikke kjente.»" }
  ] },

  { navn: "Overgangene", km: "KM14624", inn: [
    `«Han ville ha begravelse uten prest», sa Unni. «Tanta mi spurte hvem som da skulle sørge for at han kom dit han skulle. Pappa sa at han skulle på Haugmyr kirkegård, og at det var begravelsesbyrået som kjørte.»

    Mennesker har alltid markert de store overgangene: at noen blir født, blir voksen, finner en å leve med, og dør. Religionene har ritualer for dem. Hva gjør man når man ikke vil love noe til en gud man ikke tror på?

    ### Fra 34 til tusenvis
    I 1951 ble den første borgerlige konfirmasjonen i Norge holdt i Oslo, med 34 ungdommer. I 1956 ble **Human-Etisk Forbund** stiftet, blant annet av botanikeren Kristian Horn. I dag er det en av verdens største humanistorganisasjoner. 1. januar 2026 var rundt 159 000 mennesker medlem av et livssynssamfunn i Norge, og de aller fleste av dem er med i Human-Etisk Forbund. *Kilde: Statistisk sentralbyrå.*

    Forbundet har seremonier for de fire overgangene: **navnefest**, **konfirmasjon**, **vigsel** og **gravferd**.`,
    { f: F.bilde("humankonfirmasjon", { navn: true, anim: false }), t: "Humanistisk konfirmasjon. Før seremonien går konfirmantene på kurs om blant annet kritisk tenkning, etikk, identitet og menneskerettigheter." },
    { tab: [["Overgang", "Kirkelig", "Humanistisk"], ["Barnet", "Dåp: Barnet blir døpt i Guds navn", "Navnefest: Familien ønsker barnet velkommen"], ["Ungdom", "Lære om troen, forbønn", "Kurs om etikk og kritisk tenkning, tale"], ["Død", "Håpet om oppstandelse", "Minnene og livet som ble levd"]], t: "Samme overganger, ulikt innhold" },
    `### Hva er det igjen å si når noen dør?
    De fleste humanister mener at livet tar slutt når vi dør. Det kan høres ut som det tristeste man kan si i en begravelse. Unni husker det annerledes. Den som holdt talen, snakket i tjue minutter om en mann som kjørte for sakte, visste navnet på 400 moser og aldri hadde klart å gå forbi en veggflis uten å snu den. Så ble det stille, og så spilte de Beatles.

    «Det sto ingenting om hvor han var nå», sa hun. «Det sto mye om hvor han hadde vært.»

    For mange humanister er det selve poenget. *Fordi* livet tar slutt, er det verdifullt mens det varer. Og noe blir igjen: det du har lært andre, det du har gjort for dem, og alt som er litt annerledes fordi du var der.`,
    { feil: "Noen tror at en humanistisk seremoni er en religiøs seremoni der Gud er strøket.", rett: "Da hadde det blitt hull i den. Humanistiske seremonier har sitt eget innhold: menneskelivet, ansvaret, musikk, dikt og taler om den det gjelder. Mange kjennetegn er likevel felles, som pene klær, gjester, faste ord og kake." },
    { eks: "Er en humanistisk gravferd et *ritual*?", los: ["**Hva ordet betyr:** Fra 8. trinn: en handling som gjøres på en bestemt måte og har en betydning.", "**Passer det?** Den har en fast oppbygning, foregår på et bestemt sted og betyr mer enn det praktiske. Kista kunne vært gravd ned uten et ord.", "**Svar:** Ja, det er et ritual, men ikke et *religiøst* ritual. Ritualer finnes også utenfor religionene."] },
    { visste: `Mange humanistorganisasjoner bruker det samme symbolet. Det heter *Happy Human* og ble tegnet av Dennis Barrington til en konkurranse i 1965. H-en i ordet humanist er blitt til et menneske med armene i været.` }
  ], oppg: [
    { grad: 1, sp: "Hvilke fire overganger har Human-Etisk Forbund seremonier for?", svar: "Fødsel (navnefest), ungdomstid (konfirmasjon), samliv (vigsel) og død (gravferd)." },
    { grad: 2, sp: "Hva er *likt* i en kirkelig og en humanistisk konfirmasjon, og hva er den viktigste forskjellen?", svar: "Likt: Begge markerer at man er på vei til å bli voksen, begge har undervisning, en seremoni, familie og fest. Forskjellen er at den kirkelige bygger på kristen tro med lære om troen og forbønn, mens den humanistiske bygger på et livssyn uten gud, med blant annet etikk og kritisk tenkning." },
    { grad: 3, sp: "Hva svarer Unnis fortelling på når noen spør «hva er det igjen å si i en begravelse uten Gud»?", svar: "At man kan fortelle om livet som ble levd, og om hvilke spor det satte. Trøsten ligger i minnene og i det den døde har gjort for andre, ikke i et løfte om et liv etter døden." },
    { grad: 4, sp: "«Livet er verdifullt *fordi* det tar slutt.» «Livet er verdifullt fordi det *ikke* tar slutt.» Hvem kan si hva? Gi en god begrunnelse for hver av setningene.", svar: "Den første passer for mange humanister: Det vi har lite av, tar vi bedre vare på, og hver dag teller. Den andre passer for mange som tror på et evig liv eller gjenfødsel: Det et menneske er og gjør, har betydning ut over den korte tida her. Begge kan føre til at man lever med omtanke, men av ulike grunner." },
    { grad: 5, sp: "Lag rammen for en ny seremoni for en overgang som ikke har noen, for eksempel å flytte, bytte skole eller få en ny familie. Bestem sted, hvem som er med, én fast handling, én ting og én setning som alltid blir sagt. Forklar hva hver del betyr.", svar: "For eksempel ved flytting: Alle i familien står i det tomme rommet. Hver sier én ting som har hendt der. Den yngste slukker lyset. Setningen er: «Takk, det holdt.» Slukkingen viser at noe er ferdig, og setningen at det var godt nok. Et godt svar har en betydning for hver del, ikke bare noe som ser fint ut." }
  ] },

  { navn: "Biblioteket i tredje time", ferd: ["kr9-livssyn"], antall: [1, 2, 1, 2, 0], km: "KM14624 KM14616", inn: [
    `Unni gikk på Haugmyr fra 1984 til 1987. Hver onsdag i tredje time hadde klassen kristendom. Da gikk hun på biblioteket.

    «Det var fritaket mitt», sa hun. «Resten av klassen lærte hvem Jesus var. Jeg lærte hvordan man legger patience. Da jeg gikk i åttende, kom Aud ned og satte seg. Hun hadde fått en vikar til å se film med de andre. Hun sa: ‘Det er jo du som burde vært der. Du har noe å spørre om.’»

    ### Faget som ble dømt
    I over to hundre år var kristendomsfaget opplæring i den kristne troen. De som ikke ville ha det, kunne slippe, og fra 1970-årene fantes det på mange skoler et eget livssynsfag i stedet. I 1997 ble alt samlet i ett fag for alle: *kristendomskunnskap med religions- og livssynsorientering*, KRL. Tanken var at elevene skulle lære om hverandre i samme rom. Men man kunne ikke lenger få helt fritak, og faget inneholdt også bønner og salmer.

    Noen foreldre som var medlemmer av Human-Etisk Forbund, gikk til sak. Den endte i Den europeiske menneskerettsdomstolen. 29. juni 2007 fikk de medhold i saken som heter *Folgerø mot Norge*: Staten hadde ikke gjort nok for å respektere foreldrenes overbevisning. Året etter ble faget lagt om og fikk navnet RLE, og i 2015 ble det KRLE.`,
    { f: tidslinje([["1739", "Allmueskolen:|kristendom for alle", 0], ["1956", "Human-Etisk Forbund|blir stiftet", .3], ["1997", "KRL: ett fag|for alle", .56], ["2007", "Norge blir|dømt", .74], ["2015", "KRLE", 1]], { alt: "Tidslinje: 1739 allmueskolen med kristendom for alle, 1956 Human-Etisk Forbund stiftes, 1997 KRL-faget, 2007 Norge blir dømt i menneskerettsdomstolen, 2015 KRLE-faget." }), t: "Veien til faget du har nå. Undervisningen skal være objektiv, kritisk og pluralistisk, altså vise mange syn, og ingen skal presses til å tro noe." },
    `### Åpent eller nøytralt?
    Norge er blitt mer **sekularisert**: Religion betyr mindre i samfunnet og i hverdagen til mange. Samtidig er det flere livssyn her enn før. Hvordan deler man da et rom, en skole eller et land? Det er to hovedsvar.`,
    { f: toRom(), t: "To måter å gi alle like mye plass på" },
    `Et **livssynsåpent** samfunn lar mange livssyn være synlige i det offentlige rommet. Et **livssynsnøytralt** samfunn holder dem utenfor det som er felles, så ingen blir favorisert. Tilhengerne av det første sier at folk ikke skal måtte legge fra seg det viktigste i livet ved døra. Tilhengerne av det andre sier at en vegg med ett symbol alltid sier noe til dem som ikke har det. Den norske staten støtter mange tros- og livssynssamfunn, men Grunnloven sier også at verdigrunnlaget vårt er «vår kristne og humanistiske arv». Er landet da åpent, nøytralt eller noe midt imellom? Det diskuteres fortsatt.

    ### To til som tenkte uten gud
    Humanismen er ikke alene. **Eksistensialistene**, med Jean-Paul Sartre og Simone de Beauvoir som de mest kjente, mente at livet ikke har noen ferdig mening som venter på deg. En kniv er laget for å skjære. Du er ikke laget *for* noe. Du finnes først, og så blir du den du er, gjennom det du velger. Sartre sa at mennesket er dømt til å være fritt. Også den som lar være å velge, har valgt.

    Den norske filosofen Arne Næss (1912–2009) flyttet blikket bort fra mennesket. **Økofilosofien** hans sier at naturen har verdi i seg selv, ikke bare fordi vi har bruk for den. Mennesket er én del av noe større, ikke sjefen over det. Vi kommer tilbake til ham i kapittel 11.`,
    { f: F.filosof("naess"), t: "Arne Næss var filosof, fjellklatrer og aksjonist." },
    { les: "Kvittering nr. 3", av: "Skrevet i låneboka", tekst: `**Lupe i messing med treskaft.** Levert tilbake til Unni Sollie torsdag 27. august.

    Betingelsen: om vi har sett nøye nok etter. Unni ga oss lupen og ba oss se på side 12 i låneboka. Ronja så at alle de 25 linjene er skrevet med samme penn, eller i hvert fall samme slags penn, og at håndskriften blir skjelvere utover.

    *Hvem har vi glemt å spørre?* Unni sa: «Dere har lett etter eierne. Har dere lett etter Aud?» Vi sa at rektor trodde hun var død. Unni sa: «Trodde?»` }
  ], oppg: [
    { grad: 3, sp: "Hvorfor var det ikke nok at foreldrene kunne be om *delvis* fritak fra KRL? Bruk Unnis fortelling til å forklare hvordan et fritak kan oppleves.", svar: "Foreldrene måtte forklare hva de ville ha fritak fra, og dermed fortelle om sitt eget livssyn, og barna kunne føle seg utenfor. Unni satt alene på biblioteket. Hun lærte ikke det de andre lærte, og de andre fikk ikke høre hva hun tenkte. Et fritak kan altså både beskytte og stenge ute." },
    { grad: 4, sp: "En skole skal bestemme om det skal henge et kors i gymsalen til juleavslutningen. Skriv ett argument fra en som vil ha en livssynsåpen skole, og ett fra en som vil ha en livssynsnøytral. Foreslå så noe begge kan leve med.", svar: "Åpen: Jul er en kristen høytid for mange, og det er riktig å vise hva den handler om, så lenge andre høytider også får plass gjennom året. Nøytral: Gymsalen er for alle, og et kors kan få noen til å føle seg som gjester på sin egen skole. Mellomløsning: at symbolene er en del av noe elevene forteller om, og ikke henger der som om skolen selv tror." },
    { grad: 5, sp: "«Den som lar være å velge, har også valgt.» Finn et eksempel fra skolen eller nettet der det er sant, og et tilfelle der du mener det er urimelig å si det.", svar: "Sant: Når en i klassechatten blir hetset og ingen skriver noe, er stillheten også en handling. Urimelig: når noen ikke visste hva som skjedde, var for ung til å forstå det eller ble truet. Da var valget ikke fritt. Sartre ville nok vært strengere enn de fleste av oss her." },
    { grad: 5, sp: "Hilde har ikke noe navn på livssynet sitt, er ikke medlem noe sted og har ingen ritualer, men hun vet godt hva hun mener om verden, mennesket og hva som er rett. Har hun et livssyn? Lag din egen definisjon av *livssyn*. Prøv så å velte den med ett eksempel, og rett den hvis den falt.", svar: "For eksempel: «Et livssyn er tanker om verden, mennesket og hva som er rett, som henger sammen og styrer hvordan man lever.» Da har Hilde et livssyn. Et eksempel som prøver definisjonen, er en som har sterke meninger, men lever stikk motsatt. Da må man velge om livssynet er det man *sier* eller det man *gjør*. Det viktigste er at du har testet definisjonen ærlig." }
  ] },

  { navn: "Test deg selv", inn: [
    `Aud spurte Kåre om det samme som alle de andre: Hva er hellig for deg? Han hadde jo sagt at svaret var «ingenting». Tre uker senere kom det et brev.`,
    { les: "Løst ark 3: brev fra Kåre Sollie", av: "24. oktober 1991", tekst: `Kjære Aud!

    Du spurte hva som er hellig for meg, og jeg svarte for fort. Jeg har tenkt på det mens jeg har klippet hekken, og den er blitt svært kort.

    Jeg tror ikke at noe er hellig på den måten at en makt har pekt på det. Men det finnes ting jeg aldri ville gjort narr av. Et barn som sover. En mann som sier unnskyld. Det øyeblikket i laboratoriet når noen ser i mikroskopet for første gang og slutter å snakke.

    Du skrev at lampen til familien Sivakumar blir tent for at gjesten skal kunne ses. Det likte jeg. Jeg tenner den ikke for noen gud, men jeg ville gjerne ha den tent.

    Du spurte også om jeg ikke syns det er ensomt. Av og til. Når det er noe å takke for, har jeg ingen adresse. Da takker jeg den som står nærmest, og det har vist seg å fungere bra.

    Elevene dine kommer til å si at humanister «ikke tror på noe». Rett på det, er du snill. Jeg tror på en hel masse. Jeg tror bare at det er vårt.

    Hilsen Kåre

    PS. Lupen er til å bruke, ikke til å stå i skap. Gi den til noen som er nysgjerrig.` },
    `Brevet er skrevet *innenfra*. Det er en person som forteller hva hans eget livssyn betyr for ham. Slike kilder gir deg noe du ikke finner i et leksikon: hvordan det *kjennes*. Men de har en grense du må huske. Kåre snakker for Kåre. En annen humanist kunne ha skrevet at det ikke er ensomt i det hele tatt, og en tredje at selve ordet *hellig* burde vært pensjonert for lenge siden.

    Vil du vite hva humanister flest mener, må du derfor ha en kilde til: for eksempel Amsterdam-erklæringen, som mange er blitt enige om, eller en undersøkelse der mange har svart. Og vil du vite om det de sier, stemmer med det de gjør, må du se på noe helt annet: hva de bruker tid og penger på, og hvordan de behandler folk. En god besvarelse bruker gjerne én kilde av hvert slag og sier hva hver av dem kan brukes til.

    Merk deg også hva brevet *ikke* sier. Kåre skriver ikke at de som tror på Gud, tar feil. Han skriver at han ville hatt lampen tent. Det går an å være tydelig på hva man selv mener, og nysgjerrig på andre, i det samme avsnittet. Prøv å legge merke til hvordan han gjør det når du svarer på oppgavene.`,
    { tab: [["Kilde", "Viser deg", "Viser deg ikke"], ["Kåres brev", "Hvordan livssynet kjennes for én", "Hva humanister flest mener"], ["Amsterdam-erklæringen", "Hva mange er enige om", "Hvordan folk lever"], ["Medlemstall fra SSB", "Hvor mange som er med", "Hvorfor de er med"]], t: "Tre kilder til det samme livssynet" }
  ], oppg: [
    { grad: 1, sp: "Rett eller galt? a) En ateist er alltid humanist. b) Human-Etisk Forbund ble stiftet i 1956. c) Eksistensialister mener at livet har en ferdig mening vi må finne. d) Arne Næss mente at naturen har verdi i seg selv.", svar: "a) galt b) rett c) galt (de mener at vi skaper meningen selv) d) rett" },
    { grad: 2, sp: "Hvilken av de tre grunntankene i humanismen finner du i setningen «Jeg tror bare at det er vårt»? Begrunn.", svar: "At ansvaret er vårt. Kåre mener at det gode og viktige i livet er noe mennesker selv må skape og ta vare på, uten at en gud ordner opp." },
    { grad: 2, sp: "Hva er forskjellen på et *livssynsåpent* og et *livssynsnøytralt* klasserom? Gi ett eksempel på noe du kan se på veggen i hvert av dem.", svar: "Åpent: Flere livssyn er synlige side om side, for eksempel en kalender med høytider fra mange religioner. Nøytralt: Skolen holder livssyn utenfor det som er felles, så der henger kanskje bare timeplanen og klassebildet." },
    { grad: 3, sp: "Hva svarer Kåre på påstanden om at humanister «ikke tror på noe»? Gjør svaret hans tydeligere med ett eksempel fra brevet og ett fra resten av kapitlet.", svar: "Han sier at han tror på mye, men at det er menneskenes. Fra brevet: Han vil aldri gjøre narr av en som sier unnskyld, så han har klare verdier. Fra kapitlet: Humanister mener at hvert menneske har verdi og frihet, og at vi kan forstå verden med fornuft og vitenskap." },
    { grad: 3, sp: "Kåres brev, Amsterdam-erklæringen eller medlemstall fra SSB: Hvilken kilde passer til hvert spørsmål? a) Hva er humanister i mange land enige om? b) Hvordan kan det kjennes å være humanist? c) Hvor mange er medlem av et livssynssamfunn? Lag til slutt et spørsmål som ingen av de tre kan svare på.", svar: "a) Amsterdam-erklæringen b) Kåres brev c) medlemstall fra SSB. Et spørsmål ingen av dem kan svare på, er for eksempel: Hvor mange nordmenn tenker som en humanist uten å være medlem noe sted?" },
    { grad: 4, sp: "Nila (kapittel 1), Hanh Tran (kapittel 2) og Kåre ser alle på det samme lyset. Skriv én setning fra hver av dem om hva det betyr. Bruk det du vet om livssynene deres.", svar: "For eksempel: Nila: «Jeg tenner det foran guden, så gjesten kan ses.» Hanh Tran: «Flammen er verken den samme eller en annen, og slik er det med meg også.» Kåre: «Jeg tenner det ikke for noen gud, men jeg ville gjerne hatt det tent, fordi det betyr noe for dem jeg er sammen med.»" },
    { grad: 4, sp: "Ordet *hellig* betyr noe annet for Kåre enn for en som tror på en gud. Bør han likevel få bruke det? Gi ett argument for og ett mot.", svar: "For: Ord kan ha flere betydninger, og han forklarer hva han mener: noe man aldri gjør narr av. Mot: Hvis «hellig» kan bety alt som er viktig, mister ordet den særlige betydningen det har for religiøse, og folk kan misforstå hverandre." },
    { grad: 5, sp: "Skriv et svar til Kåre på 100–150 ord fra en som har et annet livssyn enn ham. Personen skal være enig i minst én ting, uenig i minst én ting og stille ett ekte spørsmål.", svar: "Et godt svar viser at skribenten har lest brevet, og er uenig om *saken* uten å gjøre narr. For eksempel fra en kristen: «Jeg kjente meg igjen i mikroskopet. Der tror jeg vi ser det samme. Men når du sier at du mangler en adresse å takke til, tenker jeg at det kanskje er fordi det finnes en. Hvordan er det for deg når noen takker Gud for noe *du* har gjort?»" }
  ] }
  ],
  samf: v.hylle(3),
  sam: ["**Sekulære livssyn** svarer på hvordan verden er, hva et menneske er, og hva som er rett, uten en gud i sentrum.", "**Ateist**, **agnostiker** og **humanist** svarer på ulike spørsmål. Man kan være flere på en gang.", "**Humanismen** bygger på fornuft og vitenskap, menneskets verdi og frihet, og at ansvaret er vårt.", "Fakta sier hva som *er*. Verdier sier hva som *bør* være. Du trenger begge deler for å ta et valg.", "**Human-Etisk Forbund** ble stiftet i 1956 og har seremonier for fødsel, ungdomstid, vigsel og død.", "**Eksistensialister** mener at vi skaper meningen gjennom valgene våre. **Økofilosofien** til Arne Næss sier at naturen har verdi i seg selv.", "I 2007 ble Norge dømt fordi KRL-faget ikke respekterte foreldrenes overbevisning godt nok.", "Et **livssynsåpent** rom viser mange livssyn. Et **livssynsnøytralt** rom holder dem utenfor det som er felles."] }
]; }];
}
