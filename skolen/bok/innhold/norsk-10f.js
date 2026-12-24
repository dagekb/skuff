/* Norsk 10, kapittel 6: Førtien ord (l10-moderne, l10-sammenligne, s10-sjangrer). Hamsun: Sult 1890 (Runeberg). Södergran: Dikter 1916 (Wikisource). Grieg: «Til ungdommen» 1936. Undset: Den lykkelige alder 1908 (Bokselskap). Tor Jonsson: «Å dikte» 1951. Isak Saba: «Sámi soga lávlla» 1906 (SNL), egen oversettelse. Resten er skrevet for boka. */
{
const { nn, sv, r10, c10, p10, t10, ark10, aapner10, boks10, avsn10, merk10, setn10, rytme10, chat10, igjen10, saaLangt10, SV10, ROD10, NES10, BOTN10, GRO10, GRA10, LIL10, KANT10 } = BOKER["norsk-10"].v;
const UTKAST6 = `et gulv

elleve bord
ingen
visste

(noen sto)

hvitt
brunt
hvitt

det var bare et bord
det var vi
som satte oss

og så
en lyd:

en stol
som ble dratt
litt
til siden

etter den
mange

og ingen så opp`;
const VIERGE = sv(`Jag är ingen kvinna. Jag är ett neutrum.
Jag är ett barn, en page och ett djärvt beslut,
jag är en skrattande strimma av en scharlakanssol …
Jag är ett nät för alla glupska fiskar,
jag är en skål för alla kvinnors ära,
jag är ett steg mot slumpen och fördärvet,
jag är ett språng i friheten och självet …`);
const UNDSET1 = `Sossa kom først til anden time, og da skreg de i kor til hende allesammen:

«Tænk Birgit Iversen faar ikke gaa paa danseskolen!»

«Aa gid! Hvorfor ikke det?»

«Papa syntes, jeg var forliden – jeg skal være flittig iaar, har jeg lovet ham –.»

«Aa gid, det var lompent – er du ikke sint, Birgit,» skreg de alle.

«Aa jeg ved ikke,» sagde Bildit, «– jeg skal faa gaa næste gang – og saa skal papa ta med noget fint til mig fra Kristiania, fordi, jeg ikke faar gaa iaar.»

«Hvad tror du, du faar?»

«Aa, kanske koraller –» sagde Bildit. Det slap hende af munden; papa havde sagt engang, at hun skulde faa koralperlebaand, naar han fik raad […]`;
const UNDSET2 = `Hun graat lidt, da hun lagde pakken ned i den komodeskuffen, som var hendes. […] Bildit saa lidt paa lommetørklærne. – Hun vilde fortælle de andre, at hun havde faaet et dusin silketørklær, som var saa fine, at hun fik ikke lov at bruge dem om søndagene engang – mama havde sagt, de skulde ligge, til hun blev stor –.`;
const GENSER = `Alle skulle ha den samme genseren til klassebildet. Det var ikke bestemt. Det bare var sånn. Den var grønn og kostet 1 299 kroner, og i gruppa lå det tolv bilder av tolv folk foran tolv speil.

*hvor er din?* skrev noen.

*i posten*, skrev jeg.

Mamma kom hjem med en pose på torsdag. Genseren var grønn. Den var fra bruktbutikken, og den var fin. Den hadde bare feil merke på brystet, omtrent så stort som en tommelfingernegl.

«Er det ikke den?» sa hun. Hun hadde fortsatt jakka på.

«Jo», sa jeg.

På fredag sto jeg bakerst, i den svarte. *Den kom i feil størrelse*, sa jeg, og alle syntes synd på meg for det. Det er lov å ha fått feil størrelse.

Om kvelden tok jeg den på og tok et bilde av meg selv. Så slettet jeg det. Så satt jeg på gulvet og tenkte på hvor lenge hun måtte ha lett, for å finne en som var akkurat så grønn.`;
const KASERI = `Skiltet på skolen vår sier *skole* på den ene siden og *skule* på den andre. Det var et kompromiss. Et kompromiss er en løsning som gjør alle like misfornøyde, og derfor regnes det som rettferdig.

Nå er det slik at skiltet svinger. Det henger i to kjettinger, og når det blåser fra vest, og det gjør det, snur det seg. Den som kommer fra Nes og skal på en trygg og god *skole*, kan risikere å gå rett inn på en *skule*. Jeg har sett folk stanse. Jeg har sett en vikar snu.

I november sluttet det å blåse i to dager. Da sto skiltet på tvers. Ingen kunne lese noe som helst, og det var de to roligste dagene vi har hatt.

Rektor har foreslått å feste det. Men hvilken vei? Det er nedsatt en komité. Den har fem medlemmer, og de har møttes tre ganger, og referatet foreligger på begge målformer.

Jeg har et forslag til komiteen: Fjern kjettingene, men la vinden være.`;
const tid = () => { const R = [["1890", "Nyromantikk: innover i sinnet", NES10], ["1906", "Isak Saba skriver «Sámi soga lávlla»", GRO10], ["1916", "Edith Södergran debuterer", LIL10], ["1936", "Grieg skriver «Til ungdommen»", BOTN10], ["1940–45", "okkupasjon, sensur, forbudte dikt", ROD10], ["etter 1945", "modernismen får fotfeste i Norge", GRA10], ["1991", "Valkeapää får Nordisk råds pris", GRO10], ["2023", "Jon Fosse får Nobelprisen", NES10]]; return ark10(640, 34 + R.length * 36, p10(`M150 20V${16 + R.length * 36}`, "none", "var(--ink)", 2) + R.map(([a, s, f], i) => { const y = 34 + i * 36; return c10(150, y, 8, f) + t10(134, y + 6, a, { s: 18, a: "end", v: 700 }) + t10(170, y + 6, s, { s: 18, a: "start", v: 500 }); }).join(""), "Tidslinje: " + R.map(r => r[0] + ": " + r[1]).join(". ") + ".", 600); };

BOKER["norsk-10"].mer = [...(BOKER["norsk-10"].mer || []), () => [
{ navn: "Førtien ord", f: aapner10(6), laer: ["å følge litteraturen fra 1890 til i dag i noen få, store steg", "å skille mellom et verk og livet til den som skrev det", "å sammenligne unge menneskers liv i tekster fra hver sin tid", "å skrive om det samme som artikkel, essay og kåseri"],
  inn: [`Torsdag 14. januar satt de i samme rom og skrev for første gang. Til da hadde de sendt utkastene til hverandre. Iben skrev 300 ord på tjue minutter. Halvard leste dem, tok fram blyanten til Åsne og strøk.

Han strøk til det var 41 igjen.

«Det er jo ingenting», sa Iben.

«Les det høgt», sa Halvard.

Hun gjorde det. Det tok henne tolv sekunder. Så leste han det, og det tok nesten et minutt, fordi han stoppet mellom ordene. Noen av stoppene var stammingen, og noen var linjeskift, og hun kunne ikke høre forskjell.`,
    { les: "Utkast 6", av: "Iben og Halvard", dikt: true, tekst: UTKAST6 },
    `«Det er *det* de har plass til», sa han etterpå. «Stille.»

Ute var det blitt mørkt, og ved døra satte noen stolene opp på bordene. De merket det først da lyset ble slått av i halve kantina.`],
  del: [
    { navn: "Innover og i stykker", ferd: ["l10-moderne"], km: "KM14198 KM14193 KM14200", inn: [
      `I kapittel 4 forlot vi litteraturen i 1880-årene. Da handlet den om samfunnet: skolen, pengene, ekteskapet. Rundt 1890 snudde flere forfattere seg bort fra alt det og spurte om noe annet. *Hva foregår egentlig inne i et menneske?*`,
      { f: tid(), t: "Noen få punkter på en lang linje." },
      `### 1890: Innover

**Nyromantikken** minner om romantikken i navnet, for følelsene og det gåtefulle er tilbake. Men nå er det sjelen som er landskapet. **Knut Hamsun** (1859–1952) ga ut romanen *Sult* i 1890. En ung mann går rundt i hovedstaden uten penger og prøver å selge artikler. Han heter ingenting. Slik begynner det:`,
      { les: "Fra Sult", av: "Knut Hamsun, 1890", tekst: `Det var i den Tid, jeg gik omkring og sulted i Kristiania, denne forunderlige By, som ingen forlader, før han har faaet Mærker af den . . . .` },
      `Noen sider senere er klokka ni, sola skinner, og han har ikke spist:`,
      { les: "Fra Sult", av: "Knut Hamsun", tekst: `Intet var fjærnere fra min Tanke end blot at gaa en Morgentur i frisk Luft. Hvad kom Luften mine Lunger ved? Jeg var stærk som en Rise og kunde standse en Vogn med min Skulder.` },
      `En realist ville ha spurt hvorfor det finnes sultne menn i byen. Hamsun spør hva sulten gjør med tankene. Mannen er i ferd med å gå til grunne, og nettopp da føler han seg sterk som en kjempe (*Rise*). Vi får vite det innenfra, mens det skjer, og vi kan ikke stole på ham.

Om Hamsun må to ting sies. Han fikk Nobelprisen og har påvirket forfattere over hele verden. Han støttet også Hitler og den tyske okkupasjonen av Norge, og etter krigen ble han dømt til å betale erstatning. Det ene opphever ikke det andre. Når du skriver om *Sult*, skriver du om en roman fra 1890. Når du skriver om Hamsun, hører begge deler med.

### 1906: En sang for et folk som var utelatt

Husker du spørsmålet fra kapittel 3: Hvem er med når noen sier *vi*? I 1906 trykte den samiske avisa *Sagai Muittalægje* et dikt av læreren **Isak Saba** (1875–1921). Det var skrevet på nordsamisk og het *Sámi soga lávlla*, sangen om samenes slekt. Slik lyder de fire første linjene i dagens rettskriving:`,
      { rad: [{ f: boks10(avsn10(`Guhkkin davvin Dávggáid vuolde
sabmá suolggai Sámieatnan.
Duottar leabbá duoddar duohkin,
jávri seabbá jávrri lahka.`), { bg: "#fffdf4" }), t: "Nordsamisk" }, { f: boks10(avsn10(`Langt i nord, under Dávggát,
trer Sameland stille fram.
Vidde brer seg bak vidde,
innsjø ligger nær innsjø.`), { bg: "#fffdf4" }), t: "Omtrentlig oversettelse, laget for denne boka" }] },
      `*Dávggát* er det nordsamiske navnet på et stjernebilde vi kaller Karlsvogna. Men i samisk fortelling er det ikke en vogn. Det er buen til jegeren Fávdna. Oversetteren må altså velge: beholde ordet, eller skrive *Karlsvogna* og miste buen på veien. Legg også merke til lyden. I linje tre begynner tre av ordene på *du-* og ett på *l-*. **Bokstavrimet** er det første som går tapt når et dikt bytter språk.

Diktet ligner på de nasjonalromantiske sangene fra førtiårene, med stolte fjell og et folk som hører til der. Forskjellen er hvem som skriver. Samme år ble Saba valgt inn på Stortinget som den første samen, og han kjempet mot fornorskingen i skolen. I 1986 vedtok en felles samisk konferanse at teksten skulle være nasjonalsang.

### 1916: I stykker

**Edith Södergran** (1892–1923) var finlandssvensk og 24 år da hun ga ut sin første diktsamling. Boka fikk svært blandet mottakelse. Ett av diktene heter *Vierge moderne*, som er fransk for «moderne jomfru». Les det høyt, helst uten å oversette:`,
      { les: "Fra Vierge moderne", av: "Edith Södergran, 1916", dikt: true, tekst: VIERGE },
      `*Djärvt beslut* er dristig beslutning, *skrattande* er leende, *glupska* er glupske, og *slumpen* er tilfeldigheten. Resten klarer du.

Dette er **modernisme**: ingen rim, ingen fast rytme, og bilder som ikke forklarer seg. Hvert «jag är» slår i stykker det forrige. Hun er ikke kvinne, og hun er et barn, en solstrime, et fiskenett og et sprang. Et *jeg* kan altså være mange ting samtidig. I 1916 var det et sjokk. For en femtenåring i dag er det kanskje den mest nøyaktige beskrivelsen som finnes.

### 1936 og 1940: Når verden brenner

**Mellomkrigstida** er årene mellom de to verdenskrigene. Mange forfattere mente at de ikke kunne sitte og se innover lenger. **Nordahl Grieg** (1902–1943) skrev *Til ungdommen* til studentene i 1936, mens fascismen vokste i Europa:`,
      { les: "Fra Til ungdommen", av: "Nordahl Grieg, 1936", dikt: true, tekst: `Kringsatt av fiender, gå
inn i din tid!
Under en blodig storm –
vi deg til strid!

Kanskje du spør i angst,
udekket, åpen:
hva skal jeg kjempe med,
hva er mitt våpen?

Her er ditt vern mot vold,
her er ditt sverd:
troen på livet vårt,
menneskets verd.` },
      `Formen er stram, med rim og marsjtakt. Det er et dikt som skal kunne sies av mange på en gang. *Vi* betyr her å vie, altså å gi seg helt til noe. Grieg kjempet selv i ord og døde i 1943, da flyet han fulgte med som journalist, ble skutt ned over Tyskland.

Under okkupasjonen fra 1940 til 1945 var slike tekster forbudt. Folk skrev av dikt for hånd og lærte dem utenat. Noen forfattere brukte **allegori**. De skrev om et hus med en ubuden gjest og mente et land.

Etter krigen var det mange som spurte om det gikk an å bruke de gamle, vakre ordene som før. Det var da modernismen for alvor slo rot i Norge, med forfattere som **Gunvor Hofmo**, **Tarjei Vesaas** og **Olav H. Hauge**. De er for nye til at vi kan trykke diktene deres her, men de står på biblioteket, og de er tynne.

### Hvem har ordet nå?

De siste tiårene er litteraturen blitt fortalt av flere. **Nils-Aslak Valkeapää** fikk Nordisk råds litteraturpris i 1991 for et diktverk på nordsamisk, med joik og fotografier. **Maria Navarro Skaranger** skrev *Alle utlendinger har lukka gardiner* (2015) med språket til en fjortenåring fra Groruddalen. **Zeshan Shakar** ga ut *Tante Ulrikkes vei* i 2017, om to gutter fra den samme dalen, der den ene skriver pertentlig norsk og den andre snakker inn på bånd. **Jon Fosse** fikk Nobelprisen i 2023 for tekster på nynorsk der det nesten ikke skjer noe, og der stillheten er halve handlingen.`,
      { eks: "Hvordan kan du bruke tida i en tolkning av «Vierge moderne», uten å skrive et avsnitt om modernismens historie?", f: null, los: ["**Begynn i diktet:** «Jag är ingen kvinna. Jag är ett neutrum.» Det er en underlig ting å si på vers.", "**Hva visste leserne i 1916?** Kvinner hadde fått stemmerett i Finland (1906) og Norge (1913), men ikke i Sverige. De fleste dikt om kvinner var skrevet av menn, og da var kvinnen vakker, stille og sett utenfra.", "**Hva gjør diktet med det?** Det nekter. I stedet for å være noe man ser på, blir *jeg* en rekke handlinger: beslutning, steg, sprang.", "**Hva leser vi nå?** Vi kan tenke på hvor ofte vi blir bedt om å krysse av for hva vi er.", "**Skriv én setning:** «I en tid da kvinner i dikt oftest ble beskrevet av andre, bruker Södergran linje etter linje på å gjøre seg umulig å beskrive.»"] },
      { feil: "Hamsun var nazist, så Sult er en nazistisk roman.", rett: "Hamsun støttet nazistene, og *Sult* er en roman fra 1890 om en mann som sulter.\n\nVurder verket og livet hver for seg, og nevn begge når du skriver om forfatteren. Finner du ideer i en tekst som peker mot det han senere støttet, må du vise det med sitater." },
      { regel: "Fire steg fra 1890 til i dag:\n- **Innover** (1890-årene): Hva foregår i et sinn?\n- **I stykker** (fra 1910-årene): Hvordan si noe når de gamle formene ikke passer?\n- **I kamp** (1930- og 40-årene): Hva må sies nå?\n- **Mange stemmer** (etter 1970): Hvem har fått ordet, og hvem hadde det før?", navn: "Husk" },
      { tenk: "I utkast 6 står «(noen sto)» i parentes. Hva gjør parentesen?", svar: "Den gjør at det høres ut som en liten opplysning, noe vi nesten kunne hoppet over. Men leseren vet kanskje at det var en som sto, og at det kjentes stort for henne. Parentesen kan vise hvordan det er å være den ingen legger merke til." }
    ], oppg: [
      { grad: 1, sp: "Plasser utsagnene: nyromantikk, mellomkrigstid eller modernisme?\na) «Vi må velge side.»\nb) «jeg / er en dør / uten hus»\nc) «En skjelving gikk gjennom sinnet hans, og han visste ikke hvor den kom fra.»", svar: "a) Mellomkrigstid. b) Modernisme. c) Nyromantikk." },
      { grad: 2, sp: "Skriv om utdraget fra «Vierge moderne» til norsk, bokmål eller nynorsk. Hvor er det fristende å oversette feil?", svar: "For eksempel: «Jeg er ingen kvinne. Jeg er et nøytrum. / Jeg er et barn, en pasje og en dristig beslutning, / jeg er en leende strime av en skarlagensol … / Jeg er et nett for alle grådige fisker, / jeg er en skål for alle kvinners ære, / jeg er et skritt mot tilfeldigheten og undergangen, / jeg er et sprang i friheten og selvet …» Feller: *skrattande* betyr ikke å skratte stygt, og *slumpen* er tilfeldigheten, ikke en slump." },
      { grad: 3, sp: "Forklar hvordan formen passer til innholdet i «Til ungdommen», og hvordan den passer i «Vierge moderne».", svar: "Griegs dikt vil samle folk. Da passer det med fast rytme, rim og korte, klare setninger som kan sies i kor. Södergrans dikt handler om et jeg som ikke lar seg samle i én form. Da passer det med linjer av ulik lengde, ingen rim og bilder som stadig bytter." },
      { grad: 4, sp: "Undersøk utkast 6. Hva er borte sammenlignet med utkast 3 i kapittel 3? Hva har kommet i stedet? Skriv 120–150 ord med minst tre fagbegreper.", svar: "Borte er utrop, besjeling, adjektiver, store bokstaver og punktum. I stedet er det linjeskift, luft, gjentakelse («hvitt / brunt / hvitt») og en lyd som erstatter en følelse. Et godt svar forklarer hva det gjør: Leseren må selv finne ut at stolen som blir dratt til siden, betyr at noen gjør plass. Mulige begreper: frie vers, undertekst, symbol, komposisjon, kontrast." },
      { grad: 5, sp: "Finn en bok av en forfatter som har debutert etter 2010. Les ti sider. Skriv 200 ord om hvem som har ordet, hvordan språket er, og hva teksten forteller om å være ung nå. Ta med ett kort sitat med kilde.", svar: "Svaret avhenger av boka. Et godt svar sier noe om *fortelleren* (hvem, hvor nær) og viser språket med et sitat på én eller to setninger. Kilden har forfatter, tittel, årstall og side. Påstanden om ungdomslivet er knyttet til noe bestemt i teksten, ikke til hva «ungdom i dag» er generelt." }
    ], antall: 1 },
    { navn: "Koraller og en grønn genser", ferd: ["l10-sammenligne"], km: "KM14197 KM14198 KM14193", inn: [
      `Du kan ikke spørre noen som var ung i 1908, hvordan det var. Men du kan lese. **Sigrid Undset** (1882–1949) er mest kjent for romanene om *Kristin Lavransdatter* og fikk Nobelprisen i 1928. Lenge før det skrev hun noveller om vanlige folk i byene. I «Et halvt dusin lommetørklær» møter vi Bildit på ni år. Hun er eldst av seks søsken. Faren er advokat, møblene er fine, og pengene er slutt. Alle i klassen skal på danseskole:`,
      { les: "Fra Et halvt dusin lommetørklær", av: "Sigrid Undset, 1908", tekst: UNDSET1 },
      `*Lompent* er smålig. *Koraller* er halskjeder av korallperler, og alle jentene med penger har et. Faren reiser til hovedstaden og bruker opp det meste av pengene på seg selv. Rett før båten går, kjøper han seks bomullslommetørklær til ti øre stykket. Bildit ser at det finnes noen omtrent som dem i butikken hjemme. Hun sier at hun er forferdelig glad. Så slutter novellen slik:`,
      { les: "Slutten på novellen", av: "Sigrid Undset", tekst: UNDSET2 },
      `Her er en tekst fra skoleavisa på Nesbotn. Den sto uten navn, og redaktøren har lovet å ikke si noe:`,
      { les: "Ikke den heller", av: "innsendt til skoleavisa", tekst: GENSER },
      `### Ett spørsmål, to svar

Det er fristende å skrive en side om den første teksten og så en side om den andre. Da har du to referater. En **sammenligning** begynner med et spørsmål som begge tekstene kan svare på. Her er tre som passer:

- Hva skjuler hovedpersonen, og for hvem?
- Hvordan blir det *røpet* for oss at de skammer seg?
- Hva vet de om foreldrene sine som foreldrene ikke vet at de vet?

Velg ett, og sett svarene ved siden av hverandre:`,
      { tab: [["Hva skjules, og for hvem?", "Bildit, 1908", "Jeg-personen, nå"], ["**Løgnen**", "Hun skal få koraller. Senere: silke.", "Genseren er «i posten». Senere: feil størrelse."], ["**For klassen**", "at familien ikke har råd", "det samme"], ["**For foreldrene**", "at hun er skuffet", "at merket er feil"], ["**Det vi ser**", "«Hun graat lidt»", "et bilde som blir slettet"]] },
      `Så kommer det som gjør at sammenligningen er verdt noe: **Hvorfor?** Mye er likt. Begge lyver oppover, til en verden der de har det de andre har. Begge skåner den forelderen som har prøvd. Det er *temaet*: skammen over å mangle penger, og kjærligheten som gjør skammen vanskeligere å vise.

### Konteksten forklarer forskjellen

**Konteksten** er alt det rundt teksten: lover, skikker, priser, teknologi. Den kan forklare hvorfor de to tekstene likevel er ulike:

- I 1908 hører klassen løgnen i skolegården, og så er den sagt. I dag ligger tolv bilder i en gruppe hele kvelden. Jeg-personen må lyve skriftlig.
- Bildit har fem søsken. Uten gode prevensjonsmidler og uten barnetrygd var det vanlig at en ny baby betydde mindre til alle. Hun vet nøyaktig hva lillebroren koster.
- Undset bruker en **forteller** som ser både Bildit og faren, og som lar oss vite hvor mye han brukte på middag. I den nye teksten er det bare et *jeg*. Vi må gjette hva moren tenker.

Pass deg for to grøfter. Den ene er å tro at alt var annerledes før. Den andre er å tro at mennesker alltid er like, og at tida ikke betyr noe.`,
      { eks: "Skriv et avsnitt som sammenligner slutten i de to tekstene.", f: null, los: ["**Spørsmålet:** Hva sitter hovedpersonen igjen med?", "**Likhet først:** Begge er alene med gaven etterpå, og begge er triste.", "**Så forskjellen:** Bildit planlegger en ny og større løgn (silke). Jeg-personen tenker på moren.", "**Hva kan det bety?** Bildit er ni år og må tilbake på skolen i morgen. Den andre er eldre og ser hvor mye strev gaven har kostet.", "**Avsnittet:** «Begge tekstene slutter med at hovedpersonen er alene med en gave som er feil. Mens Bildit gjør den til silke i fantasien, blir jeg-personen sittende og tenke på hvor lenge moren må ha lett. Hos Undset er det altså leseren som må forstå foreldrene. I den nye teksten er det barnet som gjør det.»"] },
      { feil: "Før var folk fattige, men nå har alle det bra, så novellen passer ikke i dag.", rett: "Bildit lever i 1908, da en familie med seks barn ikke fikk barnetrygd. Skammen hennes er likevel lett å kjenne igjen.\n\nIkke døm fortida, og ikke gjør den ufarlig. Si hva som var annerledes, og hva som ligner." },
      { regel: "- Start med **ett spørsmål** til begge tekstene.\n- **Likhet** først, så **forskjell**, så **hvorfor**.\n- Bruk bindeord: *begge, i likhet med, mens, derimot, likevel*.\n- Forklar forskjellene med **konteksten**.\n- Bytt mellom tekstene i hvert avsnitt, ikke på hver side.", navn: "Å sammenligne" },
      { snakk: "Hva måtte man ha for å passe inn da foreldrene eller besteforeldrene deres gikk på ungdomsskolen? Spør, og sammenlign svarene. Hvor mye kostet det?" }
    ], oppg: [
      { grad: 1, sp: "Hvor står det, hos Undset, i genserteksten eller i begge?\na) Hovedpersonen lyver om hvorfor de ikke er med.\nb) Vi får vite navnet på hovedpersonen.\nc) Gaven ligner på det de ønsket seg.", svar: "a) Begge. b) Hos Undset (Birgit, kalt Bildit). c) Begge: lommetørklærne ligner på silketørklær, og genseren er akkurat like grønn." },
      { grad: 2, sp: "Finn to steder i Undsets tekst der språket viser at det er barn som snakker, og at det er lenge siden.", svar: "Barn: «Aa gid!», «er du ikke sint, Birgit». Lenge siden: *papa*, *koralperlebaand*, *Kristiania*, *lompent*, og skrivemåter som *paa* og *skulde*. At de sier *gid* hele tida, er ungdomsspråk fra 1908." },
      { grad: 3, sp: "I genserteksten står det: «Hun hadde fortsatt jakka på.» Hvorfor er den setningen med?", svar: "Den viser at moren har gått rett inn til jeg-personen for å gi bort genseren, før hun tok av seg. Hun gledet seg. Teksten sier det ikke, og derfor er det vondt å lese det neste ordet, «Jo»." },
      { grad: 4, sp: "Sammenlign hvordan de to tekstene bruker *tall*: priser, antall, størrelser. Skriv 120–150 ord.", svar: "Hos Undset får vi vite at lommetørklærne er seks, og at faren betaler ti øre for hvert (i hele novellen ser vi også hvor mye han bruker på seg selv). I genserteksten er tallene 1 299 kroner, tolv bilder og et merke på størrelse med en negl. I begge er tallene en måte å vise skammen på uten å nevne den. Forskjellen kan være at tallene i 1908 fortelles til oss, mens tallene i dag er noe *alle i klassen* vet." },
      { grad: 5, sp: "Skriv en sammenligning på 300 ord av «Et halvt dusin lommetørklær» og «Ikke den heller». Velg ett spørsmål, ha med minst én forklaring fra konteksten, og bruk sitater fra begge. Avslutt med hva du selv kjente igjen, eller ikke.", svar: "Et godt svar er bygd etter spørsmålet og ikke etter tekstene. Hvert avsnitt har noe fra begge. Konteksten forklarer noe bestemt, for eksempel gruppechatten eller barneflokken. Avslutningen er kort og ærlig, og det er helt i orden å svare at det mest gjenkjennelige var noe annet enn penger." }
    ], antall: 1 },
    { navn: "Tre tekster om en matpakke", ferd: ["s10-sjangrer"], km: "KM14188 KM14187", inn: [
      `Åsne ga dem samme emne og tre bestillinger. Emnet var matpakka. «De har ti minutt på kvar», sa hun. «Det skal ikkje bli bra. Det skal bli *ulikt*.»`,
      { f: `<div style="display:grid;gap:12px;width:100%">${[["Artikkel (Vilde)", `Matpakka er yngre enn mange tror. Først på begynnelsen av 1900-tallet ble brødmat vanlig midt på dagen, og før det var det grøt og velling. At skoleelever tok med brødskivene hjemmefra, ble vanlig utover 1960-tallet (Store norske leksikon). Ordningen ble først kalt sigdalsfrokost.`, NES10], ["Essay (Halvard)", `Eg kan høyre på lyden kven som har sett seg. Hodan brettar opp papiret som om det skal brukast att. Iben riv. Kva er det eigentleg vi pakkar inn? Mor mi smurde matpakka mi til eg var tretten, og eg veit ikkje kven av oss det var som slutta.`, BOTN10], ["Kåseri (Iben)", `Det finnes to slags mennesker: de som spiser den kjedelige skiva først, og de som ikke er til å stole på. Jeg har kjent folk som begynner med sjokoladepålegget. De har ofte vakkert smil og ingen planer.`, LIL10]].map(([n, s, f]) => boks10(`<b style="color:${f}">${n}</b><p style="margin:.3em 0 0">${T(n.startsWith("Essay") ? nn(s) : s)}</p>`, { b: 600, bg: "#fffdf7", ekstra: `border-left:6px solid ${f}` })).join("")}</div>`, t: "Samme emne, tre viljer." },
      `Alle tre er **sakprosa**, for ingen av dem har funnet på en historie. Likevel vil de tre helt ulike ting med deg:`,
      { tab: [["", "Artikkel", "Essay", "Kåseri"], ["**Vil**", "forklare", "undre seg", "more, og kanskje stikke litt"], ["**Du møter**", "stoffet", "en som tenker", "en som tuller, men mener noe"], ["**Går fra**", "spørsmål til svar", "noe lite til noe stort", "noe lite til noe absurd"], ["**Slutter med**", "en konklusjon", "et nytt spørsmål", "et stikk"]] },
      `### Artikkelen

Artikkelen skal kunne stoles på. Den har kilder, den er ordnet, og skribenten holder seg i bakgrunnen. Mellomtitler hjelper leseren å finne fram. Verken «jeg» eller vitser er forbudt, men begge må ha en jobb å gjøre.

### Essayet

Ordet kommer av det franske *essai*, som betyr forsøk. Franskmannen **Michel de Montaigne** ga ut de første i 1580 og brukte seg selv som prøvekanin. Et essay begynner gjerne i noe lite og hverdagslig (en lyd av papir) og nærmer seg et stort spørsmål (hvem er det som slutter å være barn?) uten å slå det i hjel med et svar. Det er lov å snu underveis. Det du ikke skal gjøre, er å bruke essayet til å *vinne* en diskusjon. Til det har du kapittel 4.

### Kåseriet

Et kåseri er en underholdende tekst i muntlig stil, ofte om noe fra hverdagen. Kåsøren later som hen har helt rett i noe helt ubetydelig. Tre verktøy gjør mesteparten av jobben:

- **Overdrivelse**, framført med alvor.
- **Selvironi**: Den som forteller, er aldri helten.
- **Et stikk på slutten**, der noe viser seg å være sant.

Her er et helt kåseri. Det er Ibens, og det handler ikke om mat:`,
      { les: "Om et skilt", av: "Iben, skoleavisa for Nesbotn", tekst: KASERI },
      { f: merk10(`Det var et kompromiss. Et kompromiss er en løsning som gjør alle like misfornøyde, og derfor regnes det som rettferdig. [1]

Jeg har sett folk stanse. Jeg har sett en vikar snu. [2]

Den har fem medlemmer, og de har møttes tre ganger, og referatet foreligger på begge målformer. [3]

Fjern kjettingene, men la vinden være. [4]`, ["En definisjon som later som den er saklig.", "Gjentakelse med stigning: først folk, så en *vikar*.", "Embetsspråk om noe bittelite. Tonen er alvorlig, og det er det som er morsomt.", "Stikket. Hva betyr det? Kanskje at de ikke trenger flere vedtak, men litt bevegelse."], { tittel: "Fire grep" }) },
      { eks: "Du skal skrive om *å vente på bussen*. Hvordan finner du åpningen i hver sjanger?", f: null, los: ["**Artikkel:** Still et spørsmål som har et svar. «Hvorfor kommer to busser samtidig når den første er sein?» Det finnes en forklaring, og den kan du finne kilder til.", "**Essay:** Start med noe du har lagt merke til. «På busskuret vårt er det ingen som setter seg først.»", "**Kåseri:** Påstå noe tull med stor trygghet. «Det er vitenskapelig bevist at bussen kommer idet man tar av seg vottene.»", "**Prøv om du har truffet:** Kan åpningen stå i en av de andre sjangrene? Da er den ikke tydelig nok ennå."] },
      { feil: "Jeg skriver et essay om skjermbruk, der jeg beviser at mobilforbudet er riktig.", rett: "Jeg skriver et essay om hva jeg gjør med hendene mine når mobilen ligger i en annen etasje.\n\nVil du bevise noe, skriver du en artikkel eller et innlegg. Et essay undersøker, og det må være lov å ombestemme seg." },
      { regel: "- **Artikkel:** forklar, ordne, vis kildene.\n- **Essay:** start i noe lite, tenk høyt, slutt åpent.\n- **Kåseri:** overdriv med alvor, le av deg selv, avslutt med et stikk.\n- Spør før du begynner: *Hva vil jeg at leseren skal sitte igjen med?*", navn: "Husk" },
      { f: igjen10(6) },
      { gjor: "**Din setning nr. 6.** Ta et av de tidligere utkastene dine, og stryk til det er under 50 ord. Del det opp i linjer. Er det noe i det nå som du ikke så før? Den setningen er din." }
    ], oppg: [
      { grad: 1, sp: "Artikkel, essay eller kåseri?\na) «Jeg har aldri tapt en krangel mot printeren. Den bare venter til jeg er trøtt.»\nb) «Hvor lenge er en venn en venn når man ikke lenger ringer?»\nc) «Norge har to offisielle skriftformer av norsk.»", svar: "a) Kåseri. b) Essay. c) Artikkel." },
      { grad: 2, sp: "Hvilke av disse setningene passer *ikke* i en artikkel om søvn? Forklar.\na) «Ungdom trenger mer søvn enn voksne.»\nb) «Jeg har alltid ment at mandager burde begynne klokka elleve.»\nc) «Ifølge Folkehelseinstituttet …»", svar: "b) passer ikke, for den er personlig og spøkefull. Den kan åpne et kåseri. a) kan stå der hvis den får en kilde, slik c) legger opp til." },
      { grad: 3, sp: "Skriv åpningen (40–60 ord) på et essay og på et kåseri om *nøkler*.", svar: "Essay: et bestemt minne eller en observasjon og et spørsmål som gjør emnet større, for eksempel hva det betyr å få sin første nøkkel. Kåseri: en bastant påstand om nøkler, en overdrivelse og et *jeg* som kommer dårlig ut av det." },
      { grad: 4, sp: "Undersøk «Om et skilt». Hva er det egentlig Iben mener om sammenslåingen? Vis til to steder, og forklar hvordan hun sier det uten å si det.", svar: "Hun mener trolig at skolen bruker for mye krefter på symboler og for lite på det som skjer mellom folk. «De to roligste dagene vi har hatt» kom da ingen kunne lese skiltet, altså da ingen visste hvem de var. Slutten vil fjerne det som binder, men beholde bevegelsen. Hun bruker ironi: Hun later som skiltet er problemet." },
      { grad: 5, sp: "Velg ett emne og skriv 120 ord i hver av de tre sjangrene. Skriv til slutt fem linjer om hva du fikk sagt i den ene som ikke gikk an å si i de andre.", svar: "Et godt svar har tre tydelig ulike stemmer. I refleksjonen kan du komme fram til at artikkelen var best til å gi kunnskap, essayet til å vise tvil og kåseriet til å si noe kritisk uten å virke sur. Artikkelen må ha minst én kilde." }
    ], antall: [0, 1, 1, 1, 1] },
    { navn: "Test deg selv", km: "KM14197 KM14193 KM14198", inn: [
      `**Tor Jonsson** (1916–1951) vokste opp på en liten husmannsplass i Lom i Gudbrandsdalen. Han skrev om å være fattig, om å stå utenfor i sin egen bygd, og om hva ord kan gjøre med det. Han skrev på nynorsk. Dette diktet er fra 1951, det året han døde:`,
      { les: nn("Å dikte"), av: "Tor Jonsson, 1951", dikt: true, tekst: nn(`Å dikte er å vera
det vesle som ein vart
og sleppe kvite fuglar ut
i nattesvart.

Å leva er å vera
det store som ein er
og stå i einsleg undring
og høyre fuglar flyge inn
frå ukjend verd.`) },
      `*Vart* er ble, *sleppe* er å slippe, og *einsleg* er ensom. Legg merke til at han skriver *vera* og *leva* med -a og *dikte, sleppe* og *høyre* med -e. Det er **kløyvd infinitiv**, slik folk snakker der han kom fra.

### Slik kan du begynne

Diktet er bygd som to setninger som ligner på hverandre. Sett dem ved siden av hverandre før du tolker:`,
      { tab: [["", "Strofe 1", "Strofe 2"], ["**Handlingen**", "å dikte", "å leve"], ["**Man er**", "«det vesle som ein vart»", "«det store som ein er»"], ["**Fuglene**", "slippes ut, og er hvite", "kommer inn, fra en ukjent verden"], ["**Omgivelsene**", "nattsvart", "ensom undring"]] },
      `Nå ser du at det er en **kontrast** mellom *vesle* og *store*, mellom *ut* og *inn*. Men se nærmere etter. Er de to strofene egentlig motsetninger? Fuglene som én slipper ut i mørket, kan være de samme som en annen hører komme inn. Da handler diktet kanskje om noe mer enn dikteren: om hvordan ord kommer fram til noen som står alene et annet sted.

### Et dikt fra en overgang

Når du skal plassere diktet i tid, finner du trekk som trekker i hver sin retning. Det har rim (*vart – svart*, *er – verd* nesten) og en rytme man kan nynne til. Slik ble dikt skrevet lenge før 1951. Samtidig er bildene åpne. Ingen forklarer hva fuglene er, og linjene er ulike i lengde. Det peker mot modernismen, som var i ferd med å få fotfeste i Norge nettopp da.

*Diktet er tradisjonelt* er altså halve svaret, og *diktet er modernistisk* er den andre halvdelen. Det beste du kan skrive, er at det er begge deler, og vise hvor.

### Når du sammenligner med noe nytt

Vil du sammenligne diktet med en sangtekst fra i dag, så velg ett spørsmål først: *Hva får et menneske til å slippe noe ut?* Det spørsmålet kan stilles både til en rapper, til Bildit og til en som slettet et bilde.

### Hva mangler i dette svaret?

> «Diktet handler om å dikte og å leve. Det er to strofer. I den første strofen slipper han ut hvite fugler, og i den andre kommer de inn. Det er en metafor. Diktet er fint fordi det får oss til å tenke.»

Alt her er riktig, og likevel vet vi ikke mer enn vi gjorde. Svaret stopper hver gang det begynner å bli interessant. *Hva* er fuglene en metafor for? Hva gjør det at de går ut i den ene strofen og inn i den andre? Hva får diktet oss til å tenke? Still spørsmålet fra kapittel 3 etter hver setning, så skriver svaret seg nesten selv: *Ja vel, og hva så?*`
    ], oppg: [
      { grad: 1, sp: "Finn to ting som er like i de to strofene.", svar: "For eksempel: Begge begynner med «Å … er å vera». Begge har fugler. Begge har et ord for størrelse (*vesle, store*)." },
      { grad: 2, sp: "Hva kan de hvite fuglene være et bilde på? Gi to forslag, og bevis for hvert.", svar: "Dikt eller ord: Overskriften er «Å dikte», og fuglene blir sluppet ut når man dikter. Håp eller lengsel: De er hvite mot nattesvart, og de kan fly dit dikteren ikke kommer." },
      { grad: 3, sp: "Forklar forskjellen på *vart* og *er* i diktet. Hvorfor er det viktig?", svar: "*Vart* er fortid: det lille man ble, kanskje mindre enn man hadde håpet. *Er* er nåtid: noe stort som finnes i alle mens de lever. Diktet sier altså at man kan ha blitt lite i andres øyne og likevel *være* noe stort. For en som vokste opp fattig, kan det ha betydd mye." },
      { grad: 4, sp: "Sammenlign synet på *jeg-et* i «Å dikte» og i «Vierge moderne». Skriv 150 ord, og begynn med et spørsmål.", svar: "Spørsmålet kan være: Hvor stort er et menneske? Tor Jonsson skriver *ein*, altså om alle, og lar mennesket være både lite og stort. Södergran skriver *jag* og er mange ting på en gang. Han er stille og står, hun springer. Begge mener at mennesket er mer enn det andre ser. Et godt svar bruker *mens, derimot* og *begge* og siterer fra begge tekstene." },
      { grad: 5, sp: "Velg en sangtekst fra de siste ti årene om å stå utenfor eller å skrive. Skriv en sammenligning med «Å dikte» på 250–300 ord. Siter høyst to linjer fra sangen, og oppgi kilden.", svar: "Et godt svar har ett tydelig spørsmål, likhet før forskjell og en forklaring fra konteksten, for eksempel at sangen er laget for å høres av mange samtidig, mens diktet ble lest av én om gangen. Kilden har artist, tittel og årstall." }
    ] }
  ],
  sam: ["1890: innover. 1916: i stykker. 1936: i kamp. I dag: mange stemmer.", "Vurder verket og livet hver for seg, og nevn begge.", "En sammenligning begynner med ett spørsmål til begge tekstene.", "Konteksten forklarer hvorfor tekstene er ulike.", "Artikkelen forklarer, essayet undrer seg, kåseriet overdriver.", "Linjeskift er også et språk."],
  samf: BOKER["norsk-10"].v.under10(saaLangt10(6), BOKER["norsk-10"].v.kjede10("Når du sammenligner to tekster", [["Ett spørsmål", "", GRA10], ["Likhet", "", NES10], ["Forskjell", "", BOTN10], ["Hvorfor?", "", ROD10]])) }
]];
}
