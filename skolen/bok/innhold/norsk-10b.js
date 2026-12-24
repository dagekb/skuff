/* Norsk 10, kapittel 2: Kort mål (l10-norront, folkediktning, l10-analyse). Fredag 18. september: det brune bordet. Snorre er sitert etter Gustav Storm (1899), Håvamål etter Ivar Mortensson-Egnund (1928), Horpa etter en oppskrift fra 1840-åra. Njåls saga er oversatt til denne boka. */
{
const { nn, r10, c10, p10, t10, ark10, aapner10, boks10, avsn10, merk10, setn10, chat10, rytme10, igjen10, saaLangt10, SV10, ROD10, NES10, BOTN10, GRO10, GRA10, LIL10, KANT10, SERIF10 } = BOKER["norsk-10"].v;
const SOGA = nn(`Iben heitte ei jente. Ho var frå Nes. Ho tala mykje, og folk sa at ho tala vel.

Ein fredag kom ho seint til bords. Då var alle benkene fulle, så nær som éin, og bordet der var brunt. Iben stod. Det gjorde ho ei god stund.

Så kom Hodan. Ho sette seg.

«Kvifor set du deg der?» sa Iben.

«Eg har mat», sa Hodan.

«Det er ikkje bordet ditt.»

«Ikkje ditt heller», sa Hodan. «Skal du stå, så stå.»

Då sette Iben seg. Dei åt. Meir vart ikkje sagt om den saka den dagen.`);
const HORPA1 = `Syster tala te syster go
– paa sande –
me vi kaan te siouar Flo
– baara bere so vent et viv fraa lande –

Den yngre sette seg paa ejn Stejn
den eldre skuva mæ uformejn

Den yngre Retter o haand fraa seg
Kjære mi Syster du hielper meg

Ligg du der aa hav du Skam
naa vi eg hava din Festarmand`;
const HORPA2 = `Dei tok Hænars Fingar smaa
giore der Stillepinner af

Dei tok hænars gule haar
giore der Horpestrænjer af

Aa som dei Ha den horpa giort
so giæk dei te Brylops bort

Horpa slo de Fyste
Bruri æ mi Syster

Horpa slo de Tree
brudgomen va min bele

Horpa slo de Fjore
bruri meg Forgiore

Di tok den Horpa aa slo mot golv
der sto up ei Jomfru baat Fager aa bold`;
// Fire utgaver av den samme hendelsen, slik den gikk fra munn til munn
const rykter = () => chat10([["Fredag kl. 12.40", "Hodan satte seg ved et brunt bord som sto feil."], ["Fredag kl. 15.10", "Noen fra Botn har flyttet et bord bort til Nes for å markere seg."], ["Lørdag", "Det var tre stykker. De bar det inn om natta."], ["Mandag", "Hodan sto oppå bordet og holdt tale. Tre ganger ba de henne gå, og tredje gangen lo hun."]], 480);
const saga2tid = () => { const T0 = [["900-tallet?", "De eldste versene i Håvamål"], ["ca. 1000", "Slaget ved Svolder"], ["ca. 1230", "Snorre skriver kongesagaene"], ["ca. 1270", "Håndskriftet med eddadiktene"], ["ca. 1280", "Njåls saga"], ["ca. 1350", "Svartedauden. Norrønt går mot slutten"]]; return ark10(640, 250, p10("M96 18V236", "none", "var(--ink)", 2.5) + T0.map(([a, h], i) => { const y = 24 + i * 41; return c10(96, y, 6, i === 1 ? BOTN10 : NES10) + t10(80, y + 6, a, { s: 17, a: "end", v: 700 }) + t10(116, y + 6, h, { s: 18, a: "start", v: 500 }); }).join(""), "Tidslinje. " + T0.map(x => x.join(": ")).join(". ") + ".", 600); };

BOKER["norsk-10"].mer = [...(BOKER["norsk-10"].mer || []), () => [
{ navn: "Kort mål", f: aapner10(2), laer: ["å lese et norrønt vers og kjenne igjen ordene i det", "å forklare hva som kjennetegner sagastil, og å skrive slik", "å si hvordan muntlige tekster forandrer seg, og hvorfor", "å analysere en gammel vise: Hva gjør formen med innholdet?"],
  inn: [`Fredag 18. september luktet kantina grønnsåpe, og det sto et brunt bord på feil side av rommet. Det sto i rekka ved vinduene, med to hvite på den ene siden og tre på den andre.

De fem hvite bordene ved vinduene hadde tretti plasser. Fra Nes var de trettien. Iben kom sist, for hun hadde snakket med noen, og da hun kom, var det bare ett ledig bord igjen i den enden av kantina. Det hadde seks krakker. Ingen satt der, og ingen så på det, og alle passet nøye på at ingen skulle se at de ikke så på det.

Iben ble stående med maten i hånda.

Det som skjedde etterpå, tok kanskje ti sekunder. Siden er det blitt fortalt på så mange måter at det er best å begynne med den korteste. Halvard skrev den samme kveld. Han hadde nettopp lest Snorre.`],
  del: [
    { navn: "Mindre er mer enn nok", ferd: ["l10-norront"], km: "KM14197 KM14193", inn: [
      { les: "Soga om bordet", av: "Halvard, utkast 2", tekst: SOGA },
      `Det er 95 ord i teksten, og ingen av dem forteller hva noen føler. Vi får ikke vite at Iben er flau. Vi får vite at hun står, og at hun gjør det «ei god stund». Resten må vi gjøre selv.

Slik skrev de på Island på 1200-tallet, og oppskriften holder ennå.

### Tre slags tekster fra norrøn tid

**Norrønt** er språket folk snakket i Norge og på Island i vikingtida og middelalderen. Tekstene fra den tida deles gjerne i tre:

- **Eddadikt** er dikt om guder og helter og råd for livet. Ingen vet hvem som laget dem. Det mest kjente rådgivningsdiktet er *Håvamål*, «den høyes ord», der Odin selv deler ut fornuft.
- **Skaldekvad** er vanskelige, kunstferdige dikt til ære for konger og høvdinger. Der er et skip en «bølgens hest». Slike omskrivinger kalles *kjenninger*.
- **Sagaer** er lange fortellinger på prosa om konger og slekter. De ble skrevet ned på Island, som regel to eller tre hundre år etter det de forteller om.`,
      { f: saga2tid(), t: "Mellom slaget og boka om det gikk det 230 år." },
      `**Snorre Sturlason** (1179–1241) var høvding, politiker og forfatter på Island. Rundt 1230 samlet han kongesagaene i det verket som siden har fått navnet *Heimskringla*. Her er en scene fra slaget ved Svolder. Kong Olav Tryggvason har elleve skip mot en stor flåte. Einar Tambarskjelve er den beste bueskytteren hans, og han har akkurat bommet to ganger på fiendens anfører. Da treffer en pil buen hans.`,
      { les: "Fra Olav Tryggvasons saga", av: "Snorre, ca. 1230. Oversatt av Gustav Storm, 1899", tekst: `Da brast Buen i to Dele. Da sagde Kong Olav: «Hvad brast der saa høit?» Einar svarer: «Norge af din Haand, Konge!»` },
      `En bue er en pinne med en streng i. Likevel er det riktig, det Einar sier: Slaget er tapt, og med det landet. Kongen svarer at så ille er det vel ikke, og gir Einar sin egen bue. Einar trekker den helt ut, sier at den er for veik, og kaster den tilbake. Så tar han sverdet.

Ingen blir redde i denne scenen. Ingen blir sinte. Fortelleren mener ingenting. Han forteller hva man kunne ha *sett og hørt* hvis man sto på dekket, og overlater resten til oss.

### Sagastil`,
      { f: merk10(nn(`Iben heitte ei jente. Ho var frå Nes. [1] Ho tala mykje, og folk sa at ho tala vel. [2] […] Iben stod. Det gjorde ho ei god stund. [3] […]

«Ikkje ditt heller», sa Hodan. «Skal du stå, så stå.» [4]

Då sette Iben seg. Dei åt. Meir vart ikkje sagt om den saka den dagen. [5]`), ["Personen presenteres med navn og hvor hun kommer fra. I sagaene står slekta også.", "Fortelleren dømmer ikke selv. Han viser til hva *folk sa*.", "Underdrivelse. Vi forstår at det var pinlig.", "Replikken er kort og hard, og den avgjør saken.", "Ingen forklaring og ingen moral. Handlingen stopper bare."], { tittel: "Fem trekk" }) },
      `En **underdrivelse** sier mindre enn det som er sant, og derfor virker den sterkere. «Det kunne ha gått bedre», sier folk her til lands når båten har sunket. Det er kanskje ingen tilfeldighet. Den måten å fortelle på har vært i bruk her i minst 800 år.

### Å lese norrønt

Norrønt ser vanskelig ut, men mye av det kan du alt. To bokstaver trenger forklaring: **þ** uttales som *th* i engelsk *thing*, og **ð** som *th* i *this*. En strek over vokalen betyr at den er lang. Her er vers 19 fra Håvamål. Det handler om å drikke med måte, og om å være kort.`,
      { rad: [{ f: boks10(`<p style="margin:0">Haldi-t maðr á keri,<br>drekki þó at hófi mjöð,<br><b>mæli þarft eða þegi</b>,<br>ókynnis þess<br>vár þik engi maðr,<br>at þú gangir snemma at sofa.</p>`, { b: 320, ekstra: `font-family:${SERIF10};` }), t: "Norrønt" }, { f: boks10(`<p style="margin:0">Spar ikkje mjøden,<br>men med måte du drikk;<br><b>seg det som tarvst eller teg!</b><br>Ikkje nokon<br>neise deg kann<br>for du tidleg vil kvile um kveld.</p>`, { b: 320, ekstra: `font-family:${SERIF10};` }), t: "Nynorsk ved Ivar Mortensson-Egnund, 1928" }] },
      { f: setn10([["mæli", "bør si", NES10], ["þarft", "det som trengs", GRO10], ["eða", "eller", GRA10], ["þegi", "bør tie", BOTN10]]), t: "Fire ord om taler. *Þarft* er i slekt med *tarv*, det en trenger. *Þegi* er i slekt med *tie*." },
      `Halvard skrev de fire ordene på innsiden av permen sin. Iben syntes det var urettferdig at en gud skulle ta parti.

Ordene i setningen står i en bestemt form. *Maðr* er «mann» når han gjør noe, *mann* når noe blir gjort med ham. Slike former heter **kasus**, og de fortalte leseren hvem som gjorde hva, uansett hvor i setningen ordet sto. Islandsk har dem ennå. Vi har bare rester igjen, for eksempel *jeg* og *meg*, og uttrykk som *til bords* og *til sjøs*.`,
      { eks: "Finn ut hva dette verset sier, uten å se på en oversettelse:\n\n«Deyr fé, / deyja frændr, / deyr sjalfr it sama, / en orðstírr / deyr aldregi, / hveim er sér góðan getr.» (Håvamål, vers 76)", f: null, los: ["**Finn ordene du kjenner.** *Deyr* ligner på dør. *Sjalfr* er selv. *It sama* er det samme. *Góðan* er god.", "**Gjett på resten ut fra dem.** *Fé* er fe, husdyr. *Frændr* er frender, slektninger. *Deyr – deyja* er samme verb i entall og flertall: ett fe dør, flere frender dør.", "***Orðstírr*** er satt sammen av *ord* og et ord for ære. Det er det folk sier om deg: ettermæle.", "***Aldregi*** er aldri.", "**Sett sammen:** Fe dør, frender dør, du dør selv. Men ettermælet dør aldri for den som har fått et godt et.", "**Sjekk mot en oversettelse.** Mortensson-Egnund skriver: «Døyr fe; / døyr frendar; / døyr sjølv det same. / Men ordet um deg / aldri døyr / vinn du eit gjetord gjævt.» Det stemte bra."] },
      { feil: "Han kjente seg knust da buen brakk, for nå forsto han at alt håp var ute.", rett: "Da brast buen. «Hva brast der?» sa kongen. «Norge, av din hånd», sa Einar.\n\nI sagastil går man ikke inn i hodet på folk. Vil du vise hva noen føler, må de si eller gjøre noe." },
      { regel: "Slik skriver du sagastil:\n- Presenter personen kort: navn, sted, rykte.\n- Skriv bare det en kunne sett og hørt.\n- Bruk korte setninger med verbet tidlig.\n- La det viktigste bli sagt i én replikk.\n- Sier du noe om følelser, så si for lite.\n- Slutt når det er slutt. Ingen moral.", navn: "Husk" },
      `### Setningen som ble igjen

Utkastet var kortere enn alle andre de kom til å skrive, og Iben syntes det var synd å stryke noe. De beholdt fem ord.`,
      { f: igjen10(2) },
      { gjor: "**Din setning nr. 2.** Skriv om noe du så forrige uke, i sagastil: en krangel, et mål, en som kom for sent. Høyst 100 ord, minst én underdrivelse. Stryk alt unntatt én setning, og skriv den under den første." }
    ], oppg: [
      { grad: 1, sp: "Hva betyr ordene på norsk i dag? Bruk versene i kapitlet.\na) maðr\nb) aldregi\nc) mjöðr\nd) sjalfr", svar: "a) Mann, menneske. b) Aldri. c) Mjød. d) Selv (sjølv)." },
      { grad: 2, sp: "Finn to underdrivelser i «Soga om bordet» eller i scenen fra Svolder, og forklar hva de egentlig betyr.", svar: "«Det gjorde ho ei god stund» betyr at det var pinlig lenge. «Meir vart ikkje sagt om den saka den dagen» betyr at det ble sagt mye mer dagen etter. Når kongen sier at så stor er skaden vel ikke ennå, er det en underdrivelse som ikke stemmer. Han tar feil." },
      { grad: 3, sp: "Skriv om til sagastil: «Jeg ble helt utrolig nervøs da læreren sa navnet mitt, og jeg skjønte med en gang at jeg hadde glemt hele presentasjonen hjemme på kjøkkenbordet.»", svar: "For eksempel: «Læreren ropte opp Jonas. Han reiste seg. ‘Hvor er arkene dine?’ sa hun. ‘De ligger der de ligger’, sa Jonas. Det var en stund stille.» Et godt svar viser nervøsiteten gjennom noe Jonas gjør eller sier, og nevner ikke følelsen." },
      { grad: 4, sp: "Sammenlign råda i Håvamål med noe folk sier om å snakke og å tie i dag. Bruk vers 19 og dette fra vers 29: «Ei radmælt tunge / som låkt er tøymd / ofte seg ugodt gjel.» (*Radmælt* er snakkesalig, *tøymd* er styrt med tømmer.) Hva er likt, og hva ville du ikke skrevet i dag?", svar: "Likt: Rådet om å tenke før man snakker finnes i ordtak («tale er sølv, taushet er gull») og i råd om sosiale medier. Bildet av tunga som en hest uten tømmer er lett å forstå. Annerledes: I dag er vi mer opptatt av at folk skal *tørre* å si noe. Et samfunn der alle tier, er bra for dem som har makt. Godt svar bruker ord fra versene." },
      { grad: 5, sp: "Skriv en scene i sagastil på 120–180 ord der noe stort blir avgjort i én replikk om en liten ting, slik Einar gjør med buen. Skriv så hva replikken betyr bokstavelig, hva den betyr egentlig, og hvordan leseren skal skjønne det.", svar: "Et godt svar har en ting som er konkret og liten (en nøkkel, en ball, en telefon uten strøm), og en situasjon som gjør den viktig. Leseren må ha fått vite hva som står på spill *før* replikken. Må du forklare replikken i teksten, er den ikke klar til å stå alene." }
    ], antall: [1, 0, 1, 1, 1] },
    { navn: "Den som fortalte det sist", km: "KM14197 KM14193", inn: [
      `Fredag klokka 12.40 satte Hodan seg ved et bord. Mandag morgen hadde hun stått oppå det.`,
      { f: rykter(), t: "Den samme hendelsen etter tre døgn på tur mellom folk." },
      `Ingen hadde løyet. Alle hadde bare fortalt det de hørte, og hver av dem hadde gjort det litt bedre. Det som hører til en god historie, ble hengende ved: natta, hemmelige bærere, noen som sa nei tre ganger. Det som var kjedelig, falt av. Etter tre døgn var det nesten bare de gode delene igjen.

På samme måte ble **folkediktningen** til, bare langsommere. Det er tekster som ble fortalt og sunget fra generasjon til generasjon før noen skrev dem ned. De har ingen forfatter, for alle har vært med på å lage dem. Når den samme historien finnes i mange utgaver, sier vi at den har **varianter**, og ingen av dem er den riktige.`,
      { tab: [["Sjanger", "Kjennetegn", "Trodde folk på det?"], ["**eventyr**", "Ingen sted, ingen tid. Faste formler, tretall, og det går godt til slutt.", "Nei. Det var underholdning."], ["**sagn**", "Kort, knyttet til et sted eller en person. Det skumle er *nesten* sikkert.", "Ofte, ja."], ["**folkeviser**", "Sunget fortelling med omkved. Ballader er eldst, mange fra middelalderen.", "Viktigere at den var god å synge."], ["**ordtak**", "Én setning som er slipt så lenge at alt overflødig er borte.", "Når det passet."]] },
      `Ordtaket er den korteste sjangeren vi har, og kanskje den hardest redigerte. «Brent barn skyr ilden» har fire ord og ingen av dem kan strykes. Det er nesten umulig for én person å skrive slik. Det må hundre år til.

### Joiken

Samene har en egen muntlig kunstart som er levende i dag: **joiken**. Den er sang, men den er ikke bygd som en vise. Mange joiker har få ord, og noen har ingen. Det sies gjerne at man ikke joiker *om* noen. Man joiker *dem*. En personjoik er nesten som et navn: Den hører til den personen, og den som joiker den, henter personen inn i rommet. Joiken ble lenge motarbeidet av kirke og skole. I dag høres den i barnehager, på scener og i musikk fra hele Sápmi.

### Omkved, gjentakelser og tre av alt

En fortelling som skal huskes uten papir, må være lett å bære. Derfor har folkediktningen grep som er til for minnet:

- **Omkvedet** kommer igjen i hver strofe. Da får den som synger, litt tid til å huske neste linje, og de som hører på, får være med.
- **Gjentakelsen** bygger spenning. Det samme skjer tre ganger, og tredje gang skjer det noe annet. Kalles gjerne *tretallsloven*.
- **Kontrastene** er store: ung og gammel, fattig og rik, snill og ond. Nyanser er vanskelige å huske.
- **Formlene** hjelper fram: *Det var en gang … Snipp, snapp, snute.*

Taler bruker de samme grepene. En **anafor** (når flere setninger på rad begynner likt) er i slekt med omkvedet, og en taler som sier noe tre ganger, gjør det av samme grunn som eventyrfortelleren. Den som hører på, har heller ikke noe papir.

### De som skrev ned

På 1800-tallet begynte folk å samle på det som ble fortalt og sunget. Norge hadde vært i union med Danmark i mer enn 400 år, og nå ville mange vise at landet hadde sin egen kultur. **Peter Christen Asbjørnsen** og **Jørgen Moe** ga ut *Norske Folkeeventyr* fra 1841. De måtte finne et skriftspråk som kunne ligne på norsk fortellermåte, enda alle skrev dansk, og det de fant på, fikk mye å si for hvordan bokmålet ble.

Visene samlet **M.B. Landstad** i en stor bok i 1853. Mye av det han trykte, hadde han fått av **Olea Crøger** (1801–1855), en prestedatter fra Telemark som hadde gått fra gård til gård og skrevet opp både tekst og melodi. Navnet hennes sto ikke på bokas forside.`,
      { eks: "Hvilken sjanger er dette, og hvordan ser du det?\n\n«På Botn skule går det en lærer igjen. Bestemoren til Sjur så ham i 1974. Han sto i sløydsalen og telte hamrene.»", f: null, los: ["**Sted?** Ja, et helt bestemt: Botn skule, sløydsalen. Eventyr har aldri adresse.", "**Tid og vitne?** 1974, og bestemoren til en vi kjenner. Slike vitner gjør at det virker troverdig, og de er nesten alltid ett ledd unna den som forteller.", "**Overnaturlig?** Ja, men beskjedent. Han teller hamre.", "**Konklusjon:** Det er et *sagn*. At det også er litt morsomt, gjør det ikke til et eventyr."] },
      { visste: "Sagnene er ikke døde. Fortellinger om bilen uten lys, mannen i baksetet og kua på taket kalles **vandrehistorier** eller moderne sagn. De har alltid hendt en venn av en venn." },
      { feil: "Den eldste varianten av et folkeeventyr er den riktige.", rett: "Alle variantene er like riktige.\n\nIngen kjenner den første utgaven, og den som ble skrevet ned først, var bare den som en samler tilfeldigvis fikk høre. Du kan derimot sammenligne variantene og se hva fortellerne har syntes var viktig." },
      { regel: "- **Folkediktning** er muntlig, har ingen kjent forfatter og finnes i varianter.\n- **Eventyr** har verken sted eller tid. **Sagn** har begge deler.\n- **Omkved, tretall og kontraster** er hukommelseshjelp, og blir til stil.\n- Det som lever videre, er det som er godt å fortelle. Det er ikke det samme som det som er sant.", navn: "Husk" },
      { snakk: "Finn en historie som blir fortalt om igjen i familien eller i klassen. Hva har blitt bedre med årene? Hvem er det som retter?" }
    ], oppg: [
      { grad: 1, sp: "Eventyr, sagn eller ordtak?\na) I juvet bak kvernhuset hører folk fremdeles fela hans før uvær.\nb) Det var en gang en konge som hadde tre døtre.\nc) Smuler er også brød.", svar: "a) Sagn. b) Eventyr. c) Ordtak." },
      { grad: 2, sp: "Finn tre ting som er blitt lagt til fra fredag til mandag i ryktene om bordet. Hvilken av dem hører hjemme i et eventyr?", svar: "At det var noen fra Botn som gjorde det med vilje, at det var tre stykker om natta, og at Hodan sto på bordet, ble bedt om å gå tre ganger og lo. Tretallet og natta er typiske for eventyr og sagn." },
      { grad: 3, sp: "Skriv et ordtak som burde ha eksistert, på høyst sju ord. Prøv å stryke ett ord til. Hva avgjør om det høres ekte ut?", svar: "For eksempel: «Den som henter stol, får sitte.» Ekte ordtak har ofte rytme, to deler som svarer på hverandre, og noe konkret (barn, ild, brød, stol) i stedet for noe abstrakt. Mange har rim eller like lyder." },
      { grad: 4, sp: "Hvorfor er det så ofte tre av alt i eventyr? Skriv et avsnitt på 80–100 ord som forklarer det med to ulike grunner: én som handler om minnet, og én som handler om spenning.", svar: "Et godt svar: Tre er få nok til å huske og mange nok til å lage et mønster. Første gang får vi vite hva som skjer, andre gang tror vi at vi kjenner mønsteret, og tredje gang blir det brutt. Med to ganger finnes det ikke noe mønster å bryte, og med fem blir det kjedelig. Bra om svaret har et eksempel, som bukkene Bruse." },
      { grad: 5, sp: "Skriv et sagn på 150–200 ord fra et sted du kjenner godt. Det skal ha et bestemt sted, et vitne og noe som *nesten* kan forklares. Skriv så en variant på 60 ord, slik noen ville fortalt den etter tre dager. Hva falt av, og hva kom til?", svar: "Et godt sagn er kort og nøkternt. Vitnet er én person unna («naboen til morfar»), og forklaringen er mulig, men litt for enkel. Varianten bør ha mistet detaljer som ikke driver historien, og fått noe sterkere: et tall, et klokkeslett, noen som ropte. Fortelleren skal ikke overtale. Da slutter folk å tro." }
    ] },
    { navn: "Harpa som ikke ville tie", ferd: ["l10-analyse"], km: "KM14193 KM14194", inn: [
      `På 1840-tallet skrev en mann i Seljord ned en vise han hadde fått av en annen mann, Olav Glosimot. Han skrev den slik han hørte den, og rettskrivingen er hans egen. Les den høyt, så forsvinner det meste av vansken. Linjene med tankestrek er **omkvedet**, og det skal synges i hver strofe.`,
      { les: "Horpa (utdrag)", av: "folkevise, oppskrift fra 1840-åra", dikt: true, tekst: HORPA1 },
      { tab: [["Ord", "Betyr"], ["me vi kaan te siouar Flo", "vi vil gå til sjøen"], ["vent et viv", "en vakker kvinne"], ["skuva mæ uformejn", "skjøv, trolig: med vondt i sinne"], ["Retter o haand", "rakte ut hånda"], ["Festarmand", "forlovede"], ["Stillepinner", "skruene som stemmer strengene"], ["min bele", "kjæresten min"], ["Forgiore", "tok livet av"], ["baat Fager aa bold", "både vakker og gild"]] },
      `Den eldste skyver altså den yngste i sjøen, fordi hun vil ha mannen hennes. To fiskere finner den døde. Og så gjør de noe underlig:`,
      { les: "Horpa (utdrag, fortsetter)", av: "folkevise, oppskrift fra 1840-åra", dikt: true, tekst: HORPA2 },
      `### Å ta fra hverandre og sette sammen

Å **analysere** er å undersøke hvordan en tekst er laget. Å **tolke** er å si hva den kan bety. De to henger sammen som støvel og fotspor: Tolkningen er fotsporet, og analysen viser hva som har laget det.

I niende begynte du med en påstand og lette etter bevis. Når teksten er lang eller fremmed, er det ofte lettere å gå motsatt vei:

1. **Hva skjer?** To–tre setninger. Ikke mer.
2. **Hva stusser jeg på?** Noe som er rart, unødvendig eller gjentatt.
3. **Hvordan er det laget?** Forteller, oppbygning, gjentakelser, bilder, ordvalg.
4. **Hva gjør det med det teksten handler om?**

Det andre punktet er det viktigste, og det er der de fleste hopper over. Det rare stedet er nesten alltid en dør.`,
      { f: merk10(`Horpa slo de Fyste
Bruri æ mi Syster [1]

Horpa slo de Tree
brudgomen va min bele [2]

Horpa slo de Fjore
bruri meg Forgiore [3]

Di tok den Horpa aa slo mot golv
der sto up ei Jomfru [4]`, ["Slag for slag, ett faktum om gangen. Harpa forteller saklig, som et vitne.", "Nå skjønner gjestene at noe er galt.", "Anklagen kommer til slutt. Gjentakelsen har bygd opp mot den.", "De prøver å stanse stemmen med makt, og da blir den til et menneske."], { tittel: "Harpa taler", dikt: true }) },
      `### Hva kan man stusse på?

**At harpa er laget av en død kvinne.** Det er grotesk, og visa gjør ikke noe nummer av det. Fingrer blir skruer, og hår blir strenger. Fortelleren ramser det opp som en bruksanvisning. Nettopp fordi ingen blir forferdet, blir *vi* det.

**At hun som ble tvunget til taushet, får stemme.** Søsteren druknet mens hun ba om hjelp, og da svarte ingen. Som harpe får hun hele bryllupet til å høre etter. Hun kan bare synge det som er sant.

**At det siste de gjør, er å slå harpa i gulvet.** Hvem «de» er, får vi ikke vite. Noen vil ha det stille. Det virker mot sin hensikt.

Nå har vi noe å si om hva visa handler om, og det er mer enn sjalusi: *Horpa* handler om at det som er sant, finner en stemme, selv om man har gjort alt for å kvele den. Det er en påstand. Du kan være uenig, så lenge du viser til strofene.`,
      { rad: [{ f: boks10(`<b>Gjenfortelling</b><p style="margin:.4em 0 0">Den eldste søsteren dytter den yngste i vannet fordi hun vil ha kjæresten hennes. Så finner to fiskere henne og lager en harpe av henne. Harpa spiller i bryllupet og forteller hva som skjedde.</p>`), t: "Alt er riktig. Ingen vet hva du mener." }, { f: boks10(`<b>Analyse</b><p style="margin:.4em 0 0">Harpa avslører søsteren gradvis, med ett slag for hver opplysning. Oppramsingen «de Fyste … de Tree … de Fjore» gjør at vi venter på neste slag, akkurat som gjestene må ha gjort. Først til slutt kommer drapet, og da er det for sent å stoppe musikken.</p>`), t: "Sier *hvordan* visa gjør det." }] },
      `Forskjellen er ikke lengden, og det er ikke fagordene. Den til høyre bruker nesten ingen. Den sier hvordan teksten virker, og det gjør ikke den til venstre.

### Når du skal velge

Du kunne ha skrevet om omkvedet, om den nøkterne fortelleren, om tretallet som egentlig er et firetall, om kontrasten mellom ung og eldre, om havet, om håret og om strofeformen. Gjør du det, får hvert av dem to linjer. Velg heller to eller tre som peker mot det samme, og bruk plassen på dem. Resten kan du la ligge med god samvittighet. Den som retter, vet at de er der.`,
      { eks: "Skriv et avsnitt om omkvedet i «Horpa». Omkvedet er «paa sande» og «baara bere so vent et viv fraa lande». (Bårene, altså bølgene, bærer en så vakker kvinne bort fra land.)", f: null, los: ["**Stusser jeg på noe?** Ja. Omkvedet blir sunget allerede i første strofe, når søstrene bare skal gå en tur.", "**Hva betyr det?** De som hører på, får vite fra starten hvordan det går. Omkvedet er et *frampek* som kommer om og om igjen.", "**Hva gjør det?** Når den yngste setter seg på steinen, vet vi mer enn henne. Vi vil rope til henne.", "**Hva mer?** Bølgene *bærer* henne. Det er et mildt ord for å drukne. Omkvedet sørger, mens strofene bare forteller.", "**Avsnittet:** «Omkvedet røper slutten allerede i første strofe: Bølgene bærer en vakker kvinne bort fra land. Derfor er det ikke spenningen om *hva* som skal skje, som driver visa, men at vi vet det, og at hun ikke gjør det. Ordet *bere* er dessuten mildt. Mens strofene forteller nøkternt, er det omkvedet som sørger.»"] },
      { feil: "I «Horpa» er det mye gjentakelse. Det er for å få fram poenget.", rett: "Gjentakelsen «Horpa slo de Fyste … de Tree … de Fjore» gir én ny opplysning for hvert slag, så avsløringen kommer sakte og ikke kan stanses.\n\n«For å få fram poenget» kan stå om alt i alle tekster. Si hvilket poeng, og si hvordan." },
      { regel: "- Stopp ved det som er **rart**, gjentatt eller unødvendig.\n- Spør etter hver setning du skriver: Har jeg sagt *hvordan*, eller bare *hva*?\n- To eller tre grep som peker samme vei, slår ti løse.\n- Skriv i presens: Harpa *forteller*, søsteren *rekker* ut hånda.", navn: "Husk" },
      { tenk: "I noen varianter av visa slutter det med at harpa blir stille og bruden blir straffet. I denne står den døde opp igjen. Hva gjør det med hva visa handler om?", svar: "Blir den døde levende, blir sannheten nesten en gjenfødelse: Den som får fortalt det som skjedde, får livet tilbake. Uten den slutten handler visa mer om hevn og straff. Ingen av delene er feil. Variantene viser hva ulike sangere har syntes var viktigst." }
    ], oppg: [
      { grad: 1, sp: "Hvem forteller i «Horpa»? Velg det som passer best, og begrunn med en linje.\na) Den yngste søsteren\nb) En forteller utenfor handlingen\nc) Brudgommen", svar: "b) En forteller utenfor handlingen: «Den yngre sette seg paa ejn Stejn.» Inne i visa får harpa fortelle selv («Bruri æ mi Syster»), men det er en stemme fortelleren gjengir." },
      { grad: 2, sp: "Hvordan er de to søstrene satt opp mot hverandre? Finn to steder.", svar: "For eksempel: Den ene er yngre, den andre eldre, og de blir aldri kalt noe annet før bryllupet. Den ene rekker ut hånda, den andre skyver. Den ene sier «Kjære mi Syster», og den andre svarer «hav du Skam». Kontrasten er total, slik den pleier å være i folkeviser." },
      { grad: 3, sp: "Dette er en gjenfortelling. Gjør den om til analyse ved å si *hvordan*: «Den yngste ber om hjelp, men den eldste nekter.»", svar: "For eksempel: «Bønnen og avslaget står i to strofer som er bygd likt, med to korte linjer hver. Den yngste kaller henne ‘Kjære mi Syster’, og svaret begynner med ‘Ligg du der’. Fordi strofene er like, blir forskjellen i ord desto kaldere.»" },
      { grad: 4, sp: "Fortelleren reagerer aldri på det grusomme. Skriv et avsnitt på 100–120 ord om hva det gjør med leseren. Sammenlign gjerne med sagastilen.", svar: "Et godt svar peker på et sted der vi venter en reaksjon (fingrene som blir skruer) og sier at den uteblir. Da må leseren stå for følelsen selv. Sagaen gjør det samme: Fortelleren holder seg til det man kan se. Forskjellen er at visa har et omkved som kan sørge, mens sagaen har en replikk." },
      { grad: 5, sp: "Skriv en analyse av «Horpa» på 250–300 ord. Begynn med en påstand om hva visa handler om, bruk to eller tre grep, og avslutt med hva den sier til en som leser den i dag.", svar: "Et godt svar åpner med en påstand som kan diskuteres, for eksempel at visa handler om hvem som får bli hørt. Hvert avsnitt har ett grep med sitat og virkning. Handlingen er fortalt på to setninger, ikke ti. Avslutningen knytter visa til noe som fortsatt gjelder (at varslere blir forsøkt stanset, at sannheten kommer fram på omveier) uten å påstå at visa ble laget for å si akkurat det." }
    ], antall: 1 },
    { navn: "Test deg selv", km: "KM14193 KM14197 KM14194", inn: [
      `Denne scenen er fra *Njåls saga*, som ble skrevet på Island rundt 1280. Gunnar på Lidarende er kringsatt av fiender. Han forsvarer seg med pil og bue inne i huset, og så lenge han kan skyte, tør ingen gå inn. Da hogger en av dem over buestrengen hans. Gunnar snur seg til kona si, Hallgjerd, som er kjent for det lange håret sitt. Mange år tidligere slo han henne på kinnet mens gjestene så på.`,
      { les: "Fra Njåls saga", av: "ukjent forfatter, ca. 1280. Egen oversettelse til denne boka", tekst: `Han sa til Hallgjerd: «Gi meg to lokker av håret ditt, og tvinn dem sammen til en buestreng for meg, du og mor.»

«Er det noe som står på spill for deg?» sier hun.

«Livet mitt står på spill», sier han, «for de får aldri tak i meg så lenge jeg kan bruke buen.»

«Da skal jeg minne deg om kinnhesten», sier hun, «og jeg bryr meg ikke om du holder ut lenger eller kortere.»

«Hver har sitt å bli husket for», sier Gunnar, «og jeg skal ikke be deg lenge om dette.»` },
      { f: rytme10("Er det noe som står på spill for deg? Livet mitt står på spill, for de får aldri tak i meg så lenge jeg kan bruke buen. Da skal jeg minne deg om kinnhesten, og jeg bryr meg ikke om du holder ut lenger eller kortere. Hver har sitt å bli husket for, og jeg skal ikke be deg lenge om dette.", "Fire replikker: ord i hver", LIL10), t: "Hun spør med én setning. Han svarer med flere ord enn han pleier." },
      `Gunnar blir drept. Hallgjerd er blitt husket for svaret sitt i mer enn 700 år, og folk er ennå uenige om hun hadde rett.

### Slik kan du gå fram

Bruk de fire spørsmålene fra forrige del. **Hva skjer?** Det er fort gjort. **Hva stusser du på?** Kanskje på at han ikke ber om unnskyldning. Kanskje på at ingen hever stemmen. Eller på at fortelleren ikke sier hvem av dem han holder med.

**Hvordan er det laget?** Se på replikkene. De er like høflige som om det gjaldt en hest. Spørsmålet hennes er enten et ekte spørsmål eller en felle, og sagaen sier ikke hvilken av delene det er. Det kan du skrive om.

**Hva gjør det med det scenen handler om?** Et kinnslag blir veid mot et liv. De to tingene er ikke like store. Men sagaen lar henne si det høyt, og da må vi spørre om noen andre enn hun har regnet på det før.

### Pass på tida

Teksten er over 700 år gammel, og den kommer fra et samfunn der ære var viktigere enn mye annet, og der en mann ofte kunne slå uten at noen grep inn. Hallgjerd kunne ikke gå til politiet. Det fantes ikke noe politi. Hun kunne bli, hun kunne dra hjem til slekta si, eller hun kunne vente og huske.

Du trenger ikke late som du er fra 1200-tallet når du leser. Men du bør skille mellom to spørsmål: *Hvordan kan dette ha blitt forstått da?* og *Hvordan forstår jeg det nå?* Et godt svar har plass til begge, og blander dem ikke.

I dag er det forbudt å slå andre, også dem man bor sammen med, og ingen skal måtte veie et slag mot noe som helst. Kjenner du til noe slikt i virkeligheten, er det hjelp å få hos Alarmtelefonen for barn og unge på 116 111.`
    ], oppg: [
      { grad: 1, sp: "Finn tre trekk fra sagastilen i utdraget.", svar: "For eksempel: Alt blir vist gjennom det man kan høre (replikker). Replikkene er korte og harde. Fortelleren sier ikke hva noen føler. Det blir sagt mindre enn det som står på spill: «Hver har sitt å bli husket for.» Det er en underdrivelse." },
      { grad: 2, sp: "Forklar med egne ord hva Gunnar mener når han sier «Hver har sitt å bli husket for».", svar: "Han sier at hun kommer til å bli husket for at hun nektet, slik han selv vil bli husket for noe annet. Det er en anklage pakket inn i høflighet. Ordtakspreget gjør at det høres ut som en sannhet, ikke som sinne." },
      { grad: 3, sp: "Hva gjør det med scenen at Hallgjerd *spør* før hun nekter?", svar: "Spørsmålet får Gunnar til å si høyt at livet hans avhenger av henne. Først da nekter hun. Det gjør avslaget verre, for hun vet nøyaktig hva det koster. Det kan også leses som at hun gir ham en sjanse til å si noe mer enn at han trenger håret." },
      { grad: 4, sp: "Sammenlign Hallgjerd med den yngste søsteren i «Horpa». Begge får sagt noe som ingen har villet høre. Hva er likt, og hva er forskjellig?", svar: "Likt: Begge har opplevd urett, og begge snakker i det øyeblikket det betyr mest. Håret er med i begge tekstene og har makt. Forskjellig: Søsteren er uskyldig og får medlidenhet, mens Hallgjerds svar koster et liv. Søsteren må bli til en harpe for å bli hørt. Hallgjerd sier det selv. Visa sier hvem som har rett. Sagaen gjør ikke det." },
      { grad: 5, sp: "Skriv en tolkning av scenen på 200–250 ord. Svar på dette: Mener du at sagaen tar parti? Bruk minst to sitater, og la minst én setning handle om hva som taler mot det du mener.", svar: "Begge svar kan begrunnes. Den som mener at sagaen ikke tar parti, viser til den tause fortelleren og til at begge får like gode replikker. Den som mener at den gjør det, kan vise til at Gunnar får det siste og visstnok kloke ordet, eller til at vi får høre om kinnhesten akkurat her. Et godt svar nevner motbeviset og sier hvorfor det likevel ikke avgjør saken." }
    ] }
  ],
  sam: ["Sagastil: Skriv bare det en kunne sett og hørt, og si heller for lite.", "*Mæli þarft eða þegi:* Si det som trengs, eller ti.", "Folkediktning har ingen forfatter og mange varianter. Ingen av dem er den riktige.", "Omkved, tretall og kontrast hjelper minnet. Taler bruker de samme grepene.", "Analyse sier hvordan teksten gjør det, ikke bare hva som skjer.", "Begynn ved det du stusser på."],
  samf: BOKER["norsk-10"].v.under10(saaLangt10(2), BOKER["norsk-10"].v.kjede10("Fra første lesing til analyse", [["Hva skjer?", "to–tre|setninger", GRA10], ["Hva er rart?", "det du|stusser på", ROD10], ["Hvordan?", "grep og|oppbygning", NES10], ["Hva gjør det?", "med det teksten|handler om", GRO10]])) }
]];
}
