/* KRLE 9, kapittel 4: Nye veier. Tegnehjelperne ligger på boka (v) i krle-9.js. Hjemmet, butikken og messeprogrammet er diktet opp. */
{
BOKER["krle-9"].mer = [...(BOKER["krle-9"].mer || []), () => { const v = BOKER["krle-9"].v(), { FA, S, INK, SVAK, SERIF, P, L, C, E, R, G, TX, TL, fig, rd, TING, seddel, notat, tidslinje, lys, mork } = v;
// Det Grete har satt sammen, og hvor det kommer fra
const sattSammen = () => { const l = [["meditasjon", "fra Asia", 120, 52], ["karma", "fra India", 520, 52], ["stjernetegn", "fra Babylon og Hellas", 118, 262], ["skytsengler", "fra Bibelen og folketro", 522, 262], ["yoga", "fra India", 92, 158], ["runer", "fra Norden", 548, 158]]; return fig(640, 316, l.map(([a, b, x, y], i) => L(`M320 158L${x} ${y}`, "#c3a8e3", 5)).join("") + C(320, 158, 76, "#efe6f8", 3, FA.lilla) + G(320, 176, .72, TING.krystall()) + TX(320, 202, "Gretes eget", { s: 17.5, v: 800, f: "#48306e" }) + l.map(([a, b, x, y]) => R(x - 88, y - 28, 176, 56, "#fffdf8", 8, 2, FA.lilla) + TX(x, y - 4, a, { s: 18.5, v: 800, f: S }) + TX(x, y + 17, b, { s: 15.5, v: 500, f: "#6b6459" })).join(""), { maks: 600, alt: "I midten står «Gretes eget» med en krystall. Seks ting er koblet til: meditasjon fra Asia, karma fra India, yoga fra India, stjernetegn fra Babylon og Hellas, skytsengler fra Bibelen og folketro, og runer fra Norden." }); };
// Årshjulet med solverv og jevndøgn
const aarshjul = () => { const cx = 190, cy = 160, r = 112, l = [[-90, "vintersolverv", "ca. 21. des.", 1], [-45, "1.–2. feb.", "", 0], [0, "vårjevndøgn", "ca. 20. mars", 1], [45, "1. mai", "", 0], [90, "sommersolverv", "ca. 21. juni", 1], [135, "1. aug.", "", 0], [180, "høstjevndøgn", "ca. 22. sept.", 1], [225, "31. okt.", "", 0]], pt = (a, q) => [cx + q * Math.cos(a * Math.PI / 180), cy + q * Math.sin(a * Math.PI / 180)]; let u = "";
  const f = ["#4b6a8a", "#7f9468", "#d9a33a", "#b5533f"]; for (let i = 0; i < 4; i++) { const a = -90 + i * 90, [x1, y1] = pt(a, r), [x2, y2] = pt(a + 90, r); u += P(`M${cx} ${cy}L${rd(x1)} ${rd(y1)}A${r} ${r} 0 0 1 ${rd(x2)} ${rd(y2)}Z`, lys(f[i], .55), 2, "#fffdf8"); }
  u += l.map(([a, , , s]) => { const [x, y] = pt(a, r); return L(`M${cx} ${cy}L${rd(x)} ${rd(y)}`, "#8a8274", s ? 2.4 : 1.2) + C(x, y, s ? 11 : 7, s ? FA.brun : "#c9b295", 2.4, "#fffdf8"); }).join("") + C(cx, cy, 22, "#ffd87a", 2.4, "#c98a1a");
  const t = [["vintersolverv, ca. 21. desember", 1], ["1.–2. februar", 0], ["vårjevndøgn, ca. 20. mars", 1], ["1. mai", 0], ["sommersolverv, ca. 21. juni", 1], ["1. august", 0], ["høstjevndøgn, ca. 22. september", 1], ["31. oktober", 0]];
  return fig(640, 320, u + t.map(([s, b], i) => { const [x, y] = pt(-90 + i * 45, r + 24); return TX(x, y + 6, String(i + 1), { s: 18, v: 800 }) + TX(356, 42 + i * 34, String(i + 1), { s: 18, v: 800, f: FA.brun }) + TX(376, 42 + i * 34, s, { a: "start", s: 17, v: b ? 700 : 500 }); }).join(""), { maks: 600, alt: "Et år tegnet som et hjul. De fire store punktene er vintersolverv, vårjevndøgn, sommersolverv og høstjevndøgn. Mellom dem ligger 1. til 2. februar, 1. mai, 1. august og 31. oktober." }); };
return [
{ navn: "Nye veier", f: seddel(4, () => G(0, 0, 1.06, TING.krystall()), { av: "Grete Lund, Månestein", dato: "21. april 1992", naar: "når den har gjort jobben sin" }),
  laer: ["å beskrive nye religiøse strømninger med nøytrale ord", "å forklare hvorfor mange er åndelige uten å høre til noe sted", "å gjøre rede for åsatro, wicca og læsing i dag", "å kjenne igjen tegn på at en gruppe tar for mye makt over folk"],
  inn: [
    { les: "Frids liste, onsdag 2. september", av: "Rom 23. Til stede: alle tre", tekst: `1. **Hva er det?** En ametyst, altså en lilla krystall. 2,4 kilo. Den sto i vinduet i rom 23 til 2003, for bak den er tapeten mindre falmet.

2. **Hvem eier den?** Grete Lund, 71. Hun drev butikken Månestein i Storgata fra 1989 til 2008. Der er det nå et bakeri.

3. **Telefonsamtalen.** Grete spurte Kacper om han var tyr. Det er han. Kacper ble imponert. Ronja sa at hun hadde én av tolv sjanser.

4. **Betingelsen.** «Når den har gjort jobben sin.» Hva slags jobb står det ikke noe om. Aud har skrevet: «Hodepine: ingen forskjell. Humøret i rommet: kanskje. Utsikten: bedre.»` },
    `Kacper hadde ventet seg en dame med skjerf og lave, dype ord. Grete Lund kom i vindjakke og hadde kajakken på taket av bilen. Hun holdt krystallen opp mot lyset og sa: «Hei, gamle venn.» Det var vanskelig å si om hun tøyset.

    Dette kapitlet handler om religiøst liv som ikke er lett å telle. Noe av det er nytt. Noe er gammelt og satt sammen på en ny måte. Og noe har vært her hele tida uten at noen spurte om det i et skjema.`
  ],
  del: [
  { navn: "Åndelig, men ikke religiøs", km: "KM14613", inn: [
    `«Er du religiøs?» spurte Frid.

    «Nei, huff», sa Grete. «Jeg er åndelig.»

    Frid skrev det ned og satte et spørsmålstegn bak. Hva er forskjellen?

    Mange som sier det samme som Grete, mener omtrent dette: De tror at det finnes noe mer enn det vi kan se, men de vil ikke ha en organisasjon, en prest eller en ferdig lære. De vil finne det selv.

    ### Hvor kom det fra?
    **Nyreligiøsitet** er et samleord for religiøse strømninger som har vokst fram fra slutten av 1800-tallet og fram til i dag. Historien går omtrent slik: Tanker fra Asia blir oversatt og kommer til Europa og Amerika. Der blir de blandet med det folk har fra før. Så reiser de videre i ny form, noen ganger helt tilbake dit de kom fra.`,
    { f: tidslinje([["1875", "Teosofisk Samfunn|i New York", 0], ["1893", "Vivekananda taler|i Chicago", .24], ["1966", "Hare Krishna|i New York", .54], ["1970–1980-årene", "New Age blir et|kjent uttrykk", .78], ["1996", "Bifrost god-|kjent i Norge", 1]], { alt: "Tidslinje: 1875 Teosofisk Samfunn i New York, 1893 Vivekananda taler i Chicago, 1966 Hare Krishna i New York, 1970- og 1980-årene New Age blir et kjent uttrykk, 1996 Bifrost godkjent i Norge." }), t: "Noen stoppesteder på veien" },
    `**Teosofisk Samfunn** ble stiftet i 1875 for å finne en visdom som skulle være felles for alle religioner. Teosofene gjorde ord som karma og gjenfødsel kjent her i Vesten. I 1893 holdt den hinduiske munken Vivekananda taler på en stor religionskongress i Chicago. For mange amerikanere var det første gang de hørte en hindu forklare hinduismen selv. På 1960-tallet reiste unge til India, og indiske lærere reiste den andre veien. En av dem stiftet **Hare Krishna**-bevegelsen i New York i 1966. Den virker ny på en gate i Oslo, men bygger på en flere hundre år gammel tradisjon med sang og kjærlighet til guden Krishna.

    På 1970- og 1980-tallet ble **New Age** et vanlig uttrykk. Det betyr «ny tidsalder», og mange håpet at en ny tid med mer fred og helhet var på vei. Tidsalderen lot vente på seg, men tankene ble igjen.

    ### Å sette sammen selv
    New Age har ingen trosbekjennelse. Likevel er det noe som går igjen:

    - Man **plukker** det som passer, fra flere tradisjoner.
    - Man stoler mer på **egen erfaring** enn på prester og bøker.
    - Målet er ofte å **utvikle seg selv** og bli hel.
    - Mange regner med en **energi** i alt som lever. I **healing** prøver man å hjelpe syke med en slik kraft.`,
    { f: sattSammen(), t: "Det Grete har plukket opp gjennom livet, og hvor hver del har røtter. Hun kaller det «kjøkkenskuffen min»." },
    `Når elementer fra flere religioner blandes, kalles det **synkretisme**. Det høres ut som noe moderne, men religioner har alltid lånt av hverandre. Juletreet står ikke i Bibelen. Det nye er at blandingen gjøres av én person, med vilje, og at naboen kan ha en helt annen.

    Noe skjer også med det som lånes. Tenk på karma. I hinduismen og buddhismen hører den til i et kretsløp man vil *ut* av. I New Age blir gjenfødsel oftere en serie muligheter til å lære mer. Det samme ordet har fått en ny jobb, og en annen retning.`,
    { feil: "Mange tror at alle som er interessert i krystaller, stjernetegn eller yoga, tilhører en religion som heter New Age.", rett: "Det finnes ingen medlemsliste. De fleste av dem ville ikke kalt seg nyreligiøse. Det er et ord forskere bruker, *utenfra*, for å kunne snakke om noe felles. Mange driver med yoga bare for ryggen sin skyld." },
    `### Hvorfor nå?
    Forskere peker på flere grunner. Færre arver troen fra familien. Nettet gjør alle verdens tradisjoner tilgjengelige på fem minutter. Og mange vil bestemme selv, også over dette. Det siste kalles **individualisering**. Samtidig er mye av det til salgs: kurs, kort, steiner, reiser. Det kalles **kommersialisering**. Grete solgte ametyster for 39 kroner stykket og sier at hun ikke har dårlig samvittighet. «Kirken selger jo også lys.»`,
    { tenk: "Er det noen forskjell på å kjøpe et lys i kirken og en krystall hos Månestein? Finn én ting som er lik, og én som kan være ulik.", svar: "Likt: Begge steder brukes en ting til å uttrykke noe åndelig, og begge koster penger. Ulikt kan være at pengene for lyset går til et fellesskap man kan være en del av, mens butikken skal gå med overskudd. Man kan også mene at det ikke er noen viktig forskjell for den som tenner lyset eller holder krystallen." }
  ], oppg: [
    { grad: 1, sp: "Hva betyr *nyreligiøsitet*? Nevn to eksempler.", svar: "Et samleord for religiøse strømninger fra slutten av 1800-tallet til i dag. For eksempel teosofi, New Age, Hare Krishna, moderne åsatro og wicca." },
    { grad: 2, sp: "Forklar forskjellen på *synkretisme* og *sekularisering*.", svar: "Synkretisme er at elementer fra flere religioner blandes. Sekularisering er at religion får mindre betydning i samfunnet eller i folks liv." },
    { grad: 3, sp: "Ronja sier at Grete hadde én av tolv sjanser til å gjette stjernetegnet. Hvor mange av 300 kunder ville Grete ha truffet på om hun bare gjettet? Hvilke av dem ville fortalt om det til vennene sine?", svar: "Omtrent 25 (300 : 12). De 25 ville sannsynligvis fortalt det til andre, mens de 275 som ikke fikk riktig svar, glemte det. Derfor kan det se ut som om hun treffer oftere enn hun gjør." },
    { grad: 4, sp: "Hvordan forandrer karma seg på veien fra India til Månestein i Storgata? Bruk ordene *samsara* og *utvikle seg selv*.", svar: "I hinduisme og buddhisme er karma en del av samsara, et kretsløp mange vil bli fri fra. I New Age blir gjenfødsel oftere sett på som en mulighet til å utvikle seg selv gjennom flere liv. Man vil altså ikke ut av ringen, men videre i den." },
    { grad: 5, sp: "«Å plukke litt fra mange religioner er å ikke ta noen av dem på alvor.» Gi det beste argumentet for og det beste argumentet mot påstanden. Bruk minst ett eksempel fra kapittel 1, 2 eller 3.", svar: "For: Delene hører til en helhet. Tar man meditasjonen uten etikken og de fire sannhetene, sitter man igjen med en pusteøvelse. Mot: Religioner har alltid lånt av hverandre, og et menneske kan ta det det finner, svært alvorlig. Nila tenner lampen på fredager uten å være sikker på læren, og ingen vil si at hun tuller." }
  ] },

  { navn: "Gamle guder, nye grupper", km: "KM14613", inn: [
    `Noen nye religiøse grupper ser ikke framover mot en ny tidsalder. De ser bakover.

    ### Åsatro i dag
    **Åsatruere** henter inspirasjon fra den norrøne religionen: gudene Odin, Tor og Frøya, verdenstreet Yggdrasil og fortellingene som ble skrevet ned på Island på 1200-tallet. I Norge ble Åsatrufellesskapet Bifrost godkjent som trossamfunn i 1996, og to år senere ble Forn Sed stiftet. Bifrost hadde 457 medlemmer i 2022. *Kilde: regjeringens liste over tilskudd.*

    Den viktigste samlingen kalles **blot**. I vikingtiden kunne dyr bli ofret i blot. I dag samles man, ofte ute, skåler for guder, natur og forfedre og deler mat. Ingen dyr blir ofret. For noen av medlemmene er gudene virkelige. For andre er de bilder på krefter i naturen og i oss selv. Det er sjelden noe man må bli enige om.

    Er dette vikingenes religion? Nei, og de fleste åsatruere sier det selv. Vi vet for lite til å gjenta den. Mesteparten av kildene ble skrevet ned av kristne et par hundre år etter at Norge ble kristnet. Dessuten var religionen den gangen en del av hele samfunnet og ikke noe man meldte seg inn i.`,
    { f: F.bilde("norron", { navn: true, anim: false }), t: "Den norrøne verden slik kildene fra 1200-tallet beskriver den. Bifrost er regnbuebrua, og det var den fellesskapet tok navn etter." },
    `### Wicca
    **Wicca** er en moderne heksereligion som ble gjort kjent i England på 1950-tallet av Gerald Gardner. Naturen er hellig, og mange dyrker en gudinne og en gud. Høytidene følger sola og årstidene. Mange som kaller seg hekser i dag, har aldri vært med i noen gruppe. De har lært av bøker og på nettet.`,
    { f: aarshjul(), t: "Årshjulet i wicca har åtte høytider. Mange åsatruere markerer særlig solverv og jevndøgn, de fire store punktene." },
    `**Nysjamanisme** er en tredje slik strømning. Her prøver man å komme i kontakt med naturkrefter gjennom tromme, sang og indre reiser, ofte med ideer hentet fra mange urfolk. Noen samer er selv med på det. Andre reagerer på at noe som ble forbudt for forfedrene deres, nå selges som helgekurs. Det spørsmålet er stort nok til å få egne sider i kapittel 5 og 6.

    ### Det som aldri var organisert
    Mens Grete pakket inn krystallen, kom Magne for å måle vinduet. Han er fra Kvænangen i Nord-Troms. Frid hadde nettopp slått opp ordet *læsing* og spurte om han hadde hørt om det.

    «Bestemor leste», sa han. «Vi ringte henne når vi hadde neseblod.»

    «Virket det?»

    «Det sluttet jo å blø.»

    «Neseblod slutter av seg selv», sa Ronja.

    «Ja», sa Magne. «Men det er lettere å vente når noen tenker på deg.»

    **Læsing** er en gammel tradisjon i Nord-Norge. En leser ber for den som er syk, ofte med bibelord eller faste, kristne formler. Samer, kvener og nordmenn har brukt den, og mange gjør det fortsatt, som regel ved siden av lege og ikke i stedet for. Leserne snakker lite om det, tar gjerne ikke betalt og kan gi ordene videre til én utvalgt person. Forskere ved universitetet i Tromsø har intervjuet både lesere, pasienter og sykepleiere og funnet at den er en helt vanlig del av livet i mange bygder.

    Slikt religiøst liv utenfor organisasjonene kalles **folkereligiøsitet**. Å tenne lys på en grav, banke i bordet, gå en pilegrimsvei uten å være medlem noe sted eller snakke til en som er død: Ingenting av det synes i statistikken.`,
    { regel: "Vil du vite noe om religion utenfor organisasjonene, må du spørre annerledes. Ikke bare «Hvilken religion har du?», men «Hva gjør du når noe er vanskelig?» og «Hva gjør du som du ikke kan forklare helt?»", navn: "Bedre spørsmål" }
  ], oppg: [
    { grad: 1, sp: "Hvilket ord passer? a) moderne samling der åsatruere skåler og deler mat. b) heksereligion fra England. c) bønn for syke i Nord-Norge.", svar: "a) blot b) wicca c) læsing" },
    { grad: 2, sp: "Nevn to forskjeller på åsatro i dag og religionen i vikingtiden.", svar: "For eksempel: I dag velger man det selv, da var det en del av hele samfunnet. I dag ofres ikke dyr. I dag er mange åpne for at gudene er bilder. Og i dag er det en liten gruppe ved siden av mange andre livssyn." },
    { grad: 3, sp: "Magne sier ikke at læsingen stoppet neseblodet. Hva er det han egentlig sier? Bruk dimensjonene fra 8. trinn.", svar: "Han sier at det hjalp å vite at noen tenkte på ham. Det handler om opplevelse (trygghet) og fellesskap (bestemoren), mer enn om lære. Han tar ikke stilling til om det finnes en kraft." },
    { grad: 4, sp: "Hvordan kan en forsker studere læsing uten å ta stilling til om den *virker*? Lag tre spørsmål forskeren kan stille.", svar: "Forskeren kan undersøke hva den betyr for folk, hvordan den læres videre, og når folk bruker den. Spørsmål kan være: «Når ringer du en leser, og når ringer du legen?» «Hvordan lærte du ordene?» «Hva kjente du etterpå?» Om det virker medisinsk, må undersøkes på en annen måte, av helseforskere." },
    { grad: 5, sp: "En åsatruer sier: «Vår religion er tusen år gammel.» En annen sier: «Vår religion er tretti år gammel.» Hvem har rett? Drøft, og finn et tilsvarende eksempel fra en annen religion eller tradisjon.", svar: "Begge kan ha rett, avhengig av hva de mener. Gudene, fortellingene og symbolene er over tusen år gamle. Fellesskapet, reglene og måten å velge på er nye. Et tilsvarende eksempel er Hare Krishna (stiftet i 1966, men bygger på en gammel tradisjon) eller bunaden, som viser til gamle klesskikker, men ofte ble satt sammen på 1900-tallet." }
  ] },

  { navn: "Når noen bestemmer for mye", ferd: ["kr9-nyreligiositet"], antall: [1, 2, 2, 0, 0], km: "KM14613", inn: [
    `«Fikk du aldri folk i butikken som var, du vet, i en sekt?» spurte Kacper.

    Grete tenkte seg om lenge. «Det kom en jente i 1994», sa hun. «Hun kjøpte ingenting. Hun ville bare låne telefonen, for hun hadde ikke lov til å ringe hjem derfra hun bodde.»

    ### Et ord å være forsiktig med
    *Sekt* er nesten alltid et ord folk utenfor bruker. Få sier det om seg selv. Det sier mer om at taleren misliker en gruppe, enn om hva gruppa gjør. Dessuten var alle religioner nye en gang, også de store. Derfor bruker vi heller **ny religiøs bevegelse**, eller vi skriver navnet på gruppa.

    Men jenta i butikken var ikke et ordproblem. Noe var galt der hun bodde. Hvordan kan man si det tydelig uten å dømme folk for hva de *tror*?

    Svaret er å se på hva gruppa *gjør*. Mange grupper starter med en **karismatisk leder**, en som får makt gjennom utstråling. Det kan gi håp, varme og mot. Det kan også gi én person så mye makt at ingen tør å si imot. Dette kan skje i nye og gamle religioner, i idrettslag, i politiske grupper og i vennegjenger.`,
    { tab: [["Spør om", "Trygg gruppe", "Faresignal"], ["Spørsmål", "Du kan være uenig med lederen", "Tvil blir straffet eller latterliggjort"], ["Venner", "Du har venner utenfor", "Du blir bedt om å kutte dem ut"], ["Tid og penger", "Du bestemmer selv", "Du må gi mer og mer"], ["Slutte", "Du kan gå og fortsatt hilse", "Du mister alle hvis du går"], ["Hemmeligheter", "Du kan fortelle om det hjemme", "Du får beskjed om å tie"]], t: "Se på hva gruppa gjør, ikke på hva den tror" },
    `Ett kryss i høyre spalte betyr ikke at alt er galt. Mange kryss betyr at noen bør få vite det. Er du redd for noe i en gruppe du selv er med i, er det aldri din skyld, og du kan snakke med noen utenfra. **Alarmtelefonen for barn og unge, 116 111,** er gratis og åpen hele døgnet. Grete hadde nummeret til et krisesenter på en lapp ved kassa. Hun sier at hun aldri fikk vite hvordan det gikk.

    ### Når det handler om helse
    Å holde en stein i hånda er ufarlig. Å slutte med medisinen fordi noen sier at steinen er nok, kan være livsfarlig. Mellom de to ligger mye det er verdt å tenke gjennom.

    Loven om alternativ behandling fra 2003 sier at alvorlige sykdommer som hovedregel bare skal behandles av helsepersonell. Og den som selger alternativ behandling, har ikke lov til å love mer enn det er grunnlag for. **Trosfrihet** gir deg rett til å tro på energi. Den gir ingen rett til å gi andre farlige råd.`,
    { eks: "På en nettside står det: «Vitenskapen har bekreftet at krystaller renser blodet. 9 av 10 kunder er fornøyde!» Hvordan vurderer du påstandene?", los: ["**Hvem sier det?** Den som selger krystallene. Det betyr ikke at det er feil, men de tjener på at du tror det.", "**Hva er beviset?** «Vitenskapen» er ikke en kilde. Hvilke forskere, hvor er det publisert, og har andre fått samme svar? Ingenting av det står her.", "**Hva sier «9 av 10»?** At noen var fornøyde med kjøpet. De ble kanskje glade i en fin stein. Det sier ingenting om blodet deres.", "**Konklusjon:** Påstanden om blod er en helsepåstand uten kilde. Er du syk, snakker du med lege eller helsesykepleier."] },
    `Grete ble ikke fornærmet da Ronja leste opp eksemplet. «Jeg sa aldri at de renset noe som helst», sa hun. «Jeg sa at hvis du legger den på nattbordet, husker du kanskje å legge deg i tide. Folk kom tilbake og sa at det virket. Det var ikke steinen. Men de hadde ikke gjort det uten den.»

    Religionsforskere legger merke til akkurat dette. Et ritual kan ha en virkning gjennom det du *gjør*, også når ingen kan måle noen kraft i tingen.`,
    { les: "Kvittering nr. 4", av: "Skrevet i låneboka", tekst: `**Ametyst, 2,4 kg.** Levert tilbake til Grete Lund onsdag 2. september.

    Betingelse: når den har gjort jobben sin. Grete spurte hva vi hadde brukt den til i dag. Vi sa at vi hadde snakket sammen i to timer rundt den. «Da så», sa Grete.

    *Hvem har vi glemt å spørre?* Grete kjente Aud. «Hun kjøpte aldri noe. Men hun kom innom hver høst med en pose, og så tok vi en kopp te.» Hva som var i posen, husker hun ikke. «Noe spiselig. Det er lenge siden. Jeg stengte jo i 2008.»` }
  ], oppg: [
    { grad: 3, sp: "Hvorfor er det bedre å spørre «Kan man slutte?» enn «Er den ny?» når man vil vite om en gruppe er trygg?", svar: "At en gruppe er ny, sier ingenting om hvordan den behandler folk. Alle religioner har vært nye. Om man kan slutte uten å bli straffet, viser hvor mye makt gruppa tar over medlemmene, og det kan man spørre om uansett alder og tro." },
    { grad: 4, sp: "Bruk tabellen på noe som *ikke* er en religion, for eksempel et idrettslag, en vennegjeng eller en klan i et spill. Hvor går grensen mellom et fellesskap som krever innsats, og et som tar for mye?", svar: "For eksempel: En håndballtrener kan kreve oppmøte fire ganger i uka, og det er greit så lenge man kan si fra, ha andre venner og slutte uten å bli frosset ut. Grensen går når man er redd for å være uenig, må skjule ting for familien eller mister alle vennene hvis man gir seg." },
    { grad: 4, sp: "En munk lærer å meditere i et kloster i Asia. Hundre år senere ligger øvelsen i en app på norsk, til 89 kroner i måneden. Hva kan ha blitt borte på veien, og hva kan ha kommet til? Er det et tap?", svar: "Borte kan være etikken, læreren, fellesskapet og målet om å bli fri fra begjæret. Kommet til er et nytt mål, for eksempel mindre stress, og at noen tjener penger. Man kan kalle det et tap, fordi øvelsen er tatt ut av helheten sin. Man kan også si at flere får hjelp av den, og at buddhismen selv har forandret seg hver gang den har kommet til et nytt land." },
    { grad: 5, sp: "En influenser med 200 000 følgere anbefaler å bytte ut medisin med «ren energi». Noen vil forby det, andre viser til trosfrihet og ytringsfrihet. Skriv et kort svar der du skiller mellom å *tro* noe, å *si* noe og å *gi andre råd som kan skade*.", svar: "For eksempel: Alle har rett til å tro på energi, og de har rett til å si at de gjør det. Men et råd om å slutte med medisin kan føre til at noen blir alvorlig syke, og unge følgere stoler på avsenderen. Da veier hensynet til liv og helse tungt. Man kan mene at det bør forbys, at plattformen bør fjerne det, eller at det bør møtes med tydelige motargumenter. Et godt svar begrunner valget." },
    { grad: 5, sp: "Staten skal godkjenne nye trossamfunn. Lag tre krav som skal gjelde likt for alle. Prøv dem på Den norske kirke, på Bifrost og på en ny gruppe med 100 medlemmer som ingen har hørt om. Måtte du endre noen av kravene?", svar: "For eksempel: Man må kunne melde seg ut når man vil, gruppa må følge loven, og den må fortelle åpent hva pengene går til. Krav som «må være gammel» eller «må ha en gud vi kjenner» faller når de blir prøvd, for de stenger noen ute på grunn av tro eller alder og ikke for det de gjør." }
  ] },

  { navn: "Test deg selv", inn: [
    `Det fjerde løse arket var et program fra en messe i idrettshallen. Aud hadde vært der hele lørdagen og skrevet i margen.`,
    { les: "Løst ark 4: Messe for kropp og sjel, lørdag 11. april 1992", av: "Oppdiktet program, med notater i margen", tekst: `**10.00 Åpning med tibetanske klokker.** *Vakkert. Mannen med klokkene var fra Drammen og hadde kjøpt dem i Nepal. Han kunne mye om dem og sa fra når han ikke visste.*

    **11.00 Finn ditt kraftdyr. Kr 250.** *Fikk ørn. Alle fikk ørn, unntatt en kar som fikk ulv og ble misfornøyd.*

    **12.30 Foredrag: Hva er teosofi?** *Åtte tilhørere. Hun snakket i en time uten å love noen noe. Den beste timen hele dagen.*

    **14.00 Mirakelvannet som legene ikke vil at du skal vite om. Kr 480 literen.** *Spurte hvem som hadde undersøkt vannet. «Det er nettopp det de ikke vil at du skal spørre om.» Smakte det. Springen.*

    **15.30 Yoga for stive nordmenn.** *Stiv nordmann.*

    **17.00 Samtale: Hva søker du?** *En dame på min alder sa at mannen hennes døde i fjor, at kirken var full av folk som visste hva de skulle si, og at her var det i hvert fall ingen som visste det. Jeg har tenkt på det hele uka.*` },
    { f: (() => { const l = [["Hva lover de?", "Ingenting", "Alt, hvis du betaler", FA.lilla], ["Kan du spørre?", "Ja, og de sier «vet ikke»", "Spørsmålet er mistenkelig", FA.lilla], ["Hvem tjener?", "Nesten ingen", "Den som snakker", FA.lilla]]; return fig(640, 208, TX(300, 26, "Teosofi-foredraget", { s: 17.5, v: 800 }) + TX(520, 26, "Mirakelvannet", { s: 17.5, v: 800 }) + l.map(([q, a, b], i) => { const y = 42 + i * 55; return R(4, y, 632, 47, "#efe6f8", 6) + TX(16, y + 30, q, { a: "start", s: 17.5, v: 800, f: "#48306e" }) + TX(300, y + 30, a, { s: 16.5, v: 500, f: S }) + TX(520, y + 30, b, { s: 16.5, v: 500, f: S }); }).join(""), { maks: 620, alt: "Tre spørsmål til to innslag. Hva lover de? Teosofi-foredraget ingenting, mirakelvannet alt hvis du betaler. Kan du spørre? Ja, og de sier vet ikke, mot at spørsmålet er mistenkelig. Hvem tjener? Nesten ingen, mot den som snakker." }); })(), t: "To innslag på den samme messa, stilt de samme spørsmålene" },
    `Aud hadde ikke bestemt seg på forhånd. Det ser du av notatene. Hun ler av kraftdyrene og av seg selv i den samme margen, og hun blir sint på vannet, men ikke på dem som kjøpte det. Og så skriver hun ned det den siste kvinnen sa, uten å kommentere det.

    Det er en god holdning når du møter noe fremmed: Vær streng mot *påstander* og romslig mot *mennesker*. En påstand om at vann kan kurere sykdom, skal tåle harde spørsmål. En som leter etter et sted å være med sorgen sin, skal slippe å bli gjort til vits.

    Den samme regelen gjelder i den andre retningen. Folk som er åndelige på sin egen måte, kan være raske til å si at de organiserte religionene bare handler om makt og penger. Også det er en påstand som må tåle spørsmål. Den som skal lære noe om religion, må klare å være nysgjerrig og kritisk samtidig, og det er vanskeligere enn å velge en av delene.

    ### Hva kvinnen klokka fem egentlig sa
    Les den siste merknaden en gang til. Hun hadde mistet mannen sin. I kirken visste alle hva de skulle si, og det var nettopp det som var vanskelig. En ferdig setning kan være en god ting å holde seg i når alt faller sammen, og for mange er den det. For henne ble den en dør som gikk igjen.

    Da hjelper det ikke å spørre hvem som har den riktige læren om døden. Spør heller hva et fellesskap må klare for at folk skal bli i det. Det må kunne si noe når noen trenger ord, og tie når de ikke gjør det. Den som bare ser på hva grupper *tror*, går glipp av det. Kanskje var det derfor Aud tenkte på det hele uka. Hun var lærer, og lærere vet også som regel hva de skal si.

    Ta med deg de tre spørsmålene i figuren når du løser oppgavene. De passer på en messe, på en nettside, på en vekkelse i 1890 og på en venn som plutselig har funnet svaret på alt.`
  ], oppg: [
    { grad: 1, sp: "Rett eller galt? a) Nyreligiøse strømninger begynte på 1990-tallet. b) Hare Krishna bygger på en gammel hinduisk tradisjon. c) Wicca ble gjort kjent i England på 1950-tallet. d) Alle som driver med yoga, er nyreligiøse.", svar: "a) galt (fra slutten av 1800-tallet) b) rett c) rett d) galt" },
    { grad: 2, sp: "Hvilket innslag på messa viser tydeligst *kommersialisering*? Hvilket viser *synkretisme*? Begrunn.", svar: "Kommersialisering: mirakelvannet til 480 kroner literen, eller kraftdyr til 250 kroner. Synkretisme: messa som helhet, der tibetanske klokker, yoga fra India, kraftdyr med ideer fra urfolk og teosofi står på samme program." },
    { grad: 2, sp: "En klassekamerat skriver *sekt* i en skoleoppgave. Hva kan hen skrive i stedet, og hvorfor er det bedre?", svar: "*Ny religiøs bevegelse* eller navnet på gruppa. *Sekt* er et ord folk utenfor bruker, og det sier mest om at de misliker gruppa. Har gruppa gjort noe galt, er det bedre å skrive nøyaktig hva den har gjort." },
    { grad: 3, sp: "«Det er nettopp det de ikke vil at du skal spørre om.» Hvorfor er dette et dårlig svar på et godt spørsmål?", svar: "Det svarer ikke på hvem som har undersøkt vannet. I stedet gjør det spørsmålet til et bevis på at noen skjuler noe. Da kan ingenting motbevise påstanden, og det gjør den svakere og ikke sterkere." },
    { grad: 4, sp: "«Vær streng mot påstander og romslig mot mennesker.» Bruk regelen på Magnes fortelling om bestemoren og på mannen med mirakelvannet. Blir det likt?", svar: "Nei. Magne påstår ikke at læsingen stoppet blodet, så det er ikke noe å motbevise, og historien fortjener respekt. Mannen med vannet kommer med en helsepåstand han tjener på, og den må undersøkes. Men heller ikke han skal hånes som menneske. Det er påstanden og salget man går etter." },
    { grad: 4, sp: "Hvorfor kan det være riktig å si at krystallen til Grete «virket», og samtidig riktig å si at den ikke gjorde det?", svar: "Den virket som en påminnelse: Folk la seg i tide fordi steinen lå der. Handlingen og ritualet hadde altså en virkning. Men det er ikke vist at steinen selv har en kraft som gjør noe med kroppen. «Virket» betyr to ulike ting i de to setningene." },
    { grad: 5, sp: "Du skal skrive en leksikonartikkel på 100 ord om en ny religiøs bevegelse du velger selv eller dikter opp. Artikkelen skal være så nøytral at både et medlem og en kritiker kan si «ja, det stemmer». Forklar etterpå to ord du valgte, og to du unngikk.", svar: "Et godt svar sier når og hvor bevegelsen begynte, hva medlemmene gjør, og hva mange av dem tror, og nevner eventuell kritikk med hvem som har den. Valgte ord kan være «bevegelse» og «mange medlemmer mener». Ord å unngå er for eksempel «sekt», «påstår» (som hinter om løgn), «rar» og «sannheten»." }
  ] }
  ],
  samf: v.hylle(4),
  sam: ["**Nyreligiøsitet** er et samleord for strømninger fra slutten av 1800-tallet til i dag. Mange som er med, bruker ikke ordet selv.", "Noe går igjen: Man plukker fra flere tradisjoner, stoler på egen erfaring og vil utvikle seg selv.", "**Synkretisme** er å blande elementer fra flere religioner. **Individualisering** er å velge og sette sammen selv. **Kommersialisering** er at noe blir en vare.", "**Åsatro i dag** og **wicca** er nye religioner med gamle forbilder. I et **blot** i dag skåler man og deler mat.", "**Læsing** er bønn for syke i Nord-Norge, brukt av samer, kvener og nordmenn, som regel ved siden av lege.", "**Folkereligiøsitet** er tro og skikker utenfor organisasjonene. Den synes ikke i medlemstallene.", "Bruk ikke ordet *sekt* om en gruppe du vil beskrive. Se på hva gruppa **gjør**: Kan man spørre, ha venner utenfor og slutte?", "Trosfrihet gir rett til å tro, men ikke til å gi andre farlige råd. Er du syk, snakker du med lege eller helsesykepleier."] }
]; }];
}
