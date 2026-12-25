/* Norsk VG3, kapittel 6: nynorsk og sidemål (l13-nynorsk, s13-nynorsk-formverk, s13-nynorsk-rett, s13-spraksammenligning). Se merknaden øverst i norsk-13.js. */
{
const { BLA13, OKER13, ROD13, GRO13, LIL13, GRA13, SV13, nn, p13, r13, c13, t13, ark13, merk13, kjede13, manus13, tid13, merket13, dor13, dorkort13 } = BOKER["norsk-13"].v;

// De fire nivåene i språket som etasjer
const etasjer13 = (() => { const R = [["Leksikon", "ordene", "kjærlighet – kjærleik – kärlek", LIL13], ["Syntaks", "setningene", "bilen til Kari – Karis bil", OKER13], ["Morfologi", "bøying og ordlaging", "døra – dören – the door", BLA13], ["Fonologi", "lydene", "stein – sten, løpe – løbe", GRO13]];
  return ark13(640, 300, p13("M16 44 L320 6 L624 44 Z", "#5a4a3a") + R.map(([n, u, e, f], i) => { const y = 50 + i * 62; return r13(30, y, 580, 56, f, 3) + t13(50, y + 24, n, { s: 20, v: 700, f: "#fff", a: "start" }) + t13(50, y + 45, u, { s: 17, f: "#fff", a: "start" }) + t13(590, y + 35, e, { s: 18, f: "#fff", a: "end" }); }).join(""), "Et hus med fire etasjer. Nederst fonologi, lydene. Så morfologi, bøying og ordlaging. Så syntaks, setningene. Øverst leksikon, ordene.", 600); })();

(BOKER["norsk-13"].mer = [...(BOKER["norsk-13"].mer || []), () => [{ navn: "Døralåsen", f: dor13(6), laer: ["å lese nynorsk litteratur i ulike sjangrer", "å bruke formverket i nynorsk på en gjennomført måte", "å finne og rette bokmålsformer i din egen tekst", "å sammenligne språk på fire nivåer"],
  inn: [`Dette kapitlet er for alle, men særlig for deg som har nynorsk som sidemål. Halvparten av teksten er skrevet på nynorsk. Begynn med et dikt, og les det høyt.`,
    { les: "Eg andar hol i kvitan is", dikt: true, tekst: `Eg andar hol i kvitan is paa rute,
legg eine auga aat og gløser ut.
Seg losnar du ell dregst du til, du knute
som knytte deg ein dag daa dimd og grut
og gygreskodde la meg bleik paa pute
og gav meg blundedrykken beisk som lut.
Aa, hjarta var for sterkt, eg fekk kje blunde;
men drykken vann daa verk: eit liv vart bunde.

Eg andar hol paa isen: Sol og klaare,
eit hav av blaatt med gyllte render paa;
slik himel daa, – det er som alt var bore
av englevengjer, stillt i flog! […]`, av: "Olav Nygard: Ved vebande (1923), etter utgaven på bokselskap.no" },
    nn(`Han som snakkar, har vore lenge sjuk. Ruta er dekt av is, og han pustar til han får eit lite hol å sjå gjennom. *Gløser* er *ser stivt*, *ell* er *eller*, *dimd* er *halvmørker*, *gygreskodde* er *trollskodde*, og *blundedrykken* er noko å sovne av. No er det klårvêr. Han går mot døra.`),
    { f: dorkort13(6, "Døra i sjukestova", [["Verket", "«Eg andar hol i kvitan is» (1923)"], ["Vil gjennom", "ein som har vore sjuk, ut i dagen"], ["Nøkkelen", "svaret på eit spørsmål"], ["Du står", "inne, attmed handa på låsen"]]), t: "Det sjette dørkortet." }],
  del: [
    { navn: "Handa på låsen", ferd: ["l13-nynorsk"], km: "KM14237", inn: [
      nn(`Olav Nygard (1884–1924) voks opp på ein gard i Modalen, gjekk eitt år i snikkarlære og dreiv småbruk medan han skreiv. Han fekk tuberkulose og døydde året etter at diktet kom ut. Her er det som skjer ved døra.`),
      { les: "Eg andar hol i kvitan is, femte, sjette og siste strofe", dikt: true, tekst: `Eg gjeng til dørs og kjenner smil paa munnen,
d’er bylgjekambar av den gledeflaum
som bryt seg songfræg gjenom hjartebrunnen
i bringedjuve, riv med stryk og straum
dei graae vettebol som raadde grunnen,
og skirest som ein blaaøygd morgondraum.
Det tonar inn som spana svalevengjer
i flog strauk yve hundra harpestrengjer.

Eit mæle vaknar liksom sus i skogen;
eg kvekk med hand paa døralaasen lagd.
Daa spør det stilt og fast: «Seg er du mogen
fyr dagsens glede, fyr den store bragd?»
Eg stamar: «Mogen – sjølve barnehugen
er skapt fyr glede –.» Eg vert nedatt tagd:
«Kann du sjaa draugedans med smil paa munne?
Du stod nok strid, men du hev ikkje vunne.
[…]
Eg bøygjer hovud, tegjer, freistar berre
aa lyfte hand til livd som fyr eit slag;
men avgjerdsstunda ek seg nær og nærre,
eg lyt nok velje, velje same dag.
«Du strenge bodords-berar, hels din herre
eg vel meg gløymsle fram fyr draugelag.
Det lyt vel heite at eg vilde røme;
men staupe var for djupt og beiskt aa tøme.»` },
      nn(`*Vettebol*: bustad for vonde makter. *Skirest*: blir reint. *Mæle*: stemme. *Fyr*: for. *Tagd*: gjord tagal. *Livd*: vern. *Ek*: køyrer. *Lyt*: må. *Staupe*: staupet, eit lite glas.

### Å lese diktet

Følg handa. I byrjinga er ho ikkje nemnd, berre auga og pusten. Så ligg ho på låsen, og der blir ho liggjande. Til slutt blir ho løfta som vern mot eit slag. Ein kunne ha skrive heile diktet som desse tre rørslene.

Merk òg kven som stoggar han. Det er ingen annan i rommet, og ingen har låst. Stemma kjem «liksom sus i skogen», og ho veit alt han har drøymt. Ho krev at han vinn over minna sine før han går ut. Han orkar det ikkje. Han vel *gløymsle*, og han seier det som han ventar at andre vil seie: «Det lyt vel heite at eg vilde røme». Diktet dømmer han ikkje. Det lèt den siste lina vere hans.

Forma er streng. Kvar strofe har åtte liner med rimmønsteret abababcc. Rimparet til slutt samlar tanken: *munne – vunne*, *røme – tøme*. Den strenge forma held fast noko som elles ville ha fløymt over.`),
      { f: tid13(1910, 2025, [[1918, "1918|Duun:|Juvikfolke", GRO13, 1], [1923, "1923|Nygard:|Ved vebande", ROD13, -1, 6], [1948, "1948|Tor Jonsson:|Jarnnetter", BLA13, 1, -14], [1957, "1957|Vesaas:|Fuglane", GRO13, -1], [1966, "1966|Hauge: Dropar|i austavind", BLA13, 1, 26], [1983, "1983|Fosse debuterer", LIL13, -1], [2023, "2023|Nobelprisen|til Fosse", LIL13, 1, -22]], { alt: "Tidslinje over nynorsk litteratur: Duun Juvikfolke 1918, Nygard Ved vebande 1923, Tor Jonsson Jarnnetter 1948, Vesaas Fuglane 1957, Hauge Dropar i austavind 1966, Fosse debuterer 1983, Nobelprisen til Fosse 2023.", h: 226, m: 110 }), t: "Hundre år med nynorsk litteratur. Dei fire siste møter du i kapittel 8." },
      nn(`### Frå novelle til satire

Nynorsk blir brukt i alle sjangrar, og spørsmåla du stiller, er dei same som til ein bokmålstekst. Det som er nytt, er at du kan lære språk medan du les. Skriv ned ord du vil stele.`),
      { tab: [["Sjanger", "Sjå etter"], ["Novelle", "Det usagde: ting, gestar og korte replikkar som ber meininga"], ["Essay", "Tanken som krinsar kring eit spørsmål utan å konkludere"], ["Kronikk", "Påstanden, grunngivinga og kven forfattaren svarar"], ["Satire", "Sjangeren teksten *låner* forma frå, og det ho gjer narr av"], ["Brev", "Kven som skal lese, og kva avsendaren vik unna"]], t: "Fem sjangrar på nynorsk." },
      { les: "Nøkkelen under steinen", tekst: nn(`Nøkkelen låg under steinen til venstre for trappa. Alle visste det. Posten visste det, og naboen, og han som kom for å lese av straumen.

«Kva er då vitsen med å låse?» spurde eg. Eg var ni.

«Så folk skal vite om eg er heime», sa farmor.

Då ho døydde, selde vi huset til eit par frå byen. Dei var hyggelege. Dei sette inn kodelås og sende meg koden i ei melding, i tilfelle eg ville sjå innom. 4711. Eg har han enno.

I haust gjekk eg forbi. Det var lys i kjøkenet. Eg bøygde meg ned og løfta på steinen, berre for å kjenne kor tung han var. Det låg ein nøkkel der. Han var rusta, og han passa ikkje til noko.

Nokon opna vindauget. «Leitar du etter noko?» spurde ho, venleg.

«Nei», sa eg. «Eg skulle berre sjå om nokon var heime.»`), av: "Skriven for boka" },
      nn(`Her er det to nøklar. Den gamle fortel noko til dei som kjem. Den nye er sikrare, og han er like venleg meint. Det er ingen skurk i novella, og nettopp difor er ho vanskeleg å bli ferdig med. Siste replikk tek opp att orda til farmora, men no er det eg-personen som står utanfor.`) ],
      oppg: [
        { grad: 1, sp: nn(`Kvifor låser farmora døra når alle veit kvar nøkkelen ligg?`), svar: nn(`For at folk skal sjå om ho er heime. Den låste døra er ei melding, ikkje eit hinder.`) },
        { grad: 3, sp: nn(`Samanlikn stemma i Nygard-diktet med ei stemme eller ein person som stoggar nokon ved ei dør i eit tidlegare kapittel.`), svar: nn(`Døme: Dørvakta hos Kafka står utanfor mannen og har makt over han. Stemma hos Nygard kjem frå han sjølv eller frå noko større, og ho kjenner han. Begge spør eller seier nei utan å bruke hendene. I begge tekstane er det den som vil gjennom, som til slutt let vere.`) },
        { grad: 4, sp: nn(`Er slutten på diktet eit nederlag? Finn eitt argument for og eitt imot, og ta stilling. Skriv på nynorsk, 120–160 ord.`), svar: nn(`For: Han hadde handa på låsen og går ikkje ut. Han vel gløymsle og kallar det sjølv å røme. Imot: Han vel. Han vågar å seie kva han ikkje orkar, og han svarar stemma beint. Eit godt svar viser til ordet «velje», som står to gonger, og til den siste lina, der glaset er «for djupt og beiskt».`) },
        { grad: 5, sp: nn(`Skriv di eiga novelle på 200–300 ord der ein nøkkel fortel noko om to menneske. Skriv på nynorsk, og lat det viktigaste vere usagt. Du kan bruke di eiga dør.`), svar: nn(`Kontroller: Kan du stryke den siste setninga? Har nøkkelen minst to tydingar? Les teksten høgt og hør etter bokmål: *hun, ikke, noe, selv, hvordan*. Bruk *han/ho/det* om ting: nøkkelen – han, døra – ho.`) }
      ], antall: [1, 0, 1, 1, 1] },
    { navn: "Beslagene", ferd: ["s13-nynorsk-formverk"], km: "KM14244", inn: [
      `Et formverk er som beslagene på en dør. Ingen legger merke til dem når de er på plass. Er de skjeve, ser leseren ikke på noe annet.

Eksamen i sidemål blir vurdert etter de samme kriteriene som i hovedmål, men kravene til språk og formverk er litt lavere. Du trenger ikke skrive feilfritt. Du bør skrive *gjennomført*: Den som først velger å skrive *me*, holder seg til *me*.

### Verb

De fleste nynorskfeilene sitter i verbene. Lær de fire mønstrene med et par eksempler hver, så kan du plassere nye verb selv.`,
      { tab: [["Mønster", "Infinitiv", "Presens", "Preteritum", "Har …"], ["a-verb", "å kaste", "kastar", "kasta", "kasta"], ["e-verb", "å kjenne", "kjenner", "kjende", "kjent"], ["j-verb", "å velje", "vel", "valde", "valt"], ["Sterke", "å skrive", "skriv", "skreiv", "skrive"], ["Sterke", "å kome", "kjem", "kom", "kome"], ["Sterke", "å finne", "finn", "fann", "funne"], ["Sterke", "å bryte", "bryt", "braut", "brote"]], t: "Verbmønstrene i nynorsk. Sterke verb har ingen ending i presens." },
      { regel: `**Tre spor å følge.** Heter det *-a* eller *-et* i preteritum på bokmål, er det som regel et a-verb: *kastet* blir *kasta*, med presens *kastar*. Er verbet sterkt, skal presens være kort: *finn, skriv, kjem, les*. Er du i tvil, slå opp.` },
      `### Substantiv

På nynorsk må du kjenne kjønnet. Hankjønn får *-ar, -ane*, hunkjønn får *-er, -ene*, og intetkjønn får ingenting i ubestemt flertall og *-a* i bestemt.`,
      { tab: [["Kjønn", "Entall", "Flertall"], ["Hankjønn", "ein nøkkel – nøkkelen", "nøklar – nøklane"], ["Hunkjønn", "ei dør – døra", "dører – dørene"], ["Hunkjønn på *-ing*", "ei opning – opninga", "opningar – opningane"], ["Intetkjønn", "eit hus – huset", "hus – husa"], ["Intetkjønn på *-e*", "eit vindauge – vindauget", "vindauge – vindauga"]], t: "Et utvalg. Ord på *-ing* er hunkjønn, men får *-ar, -ane* i flertall." },
      `Noen vanlige ord går sine egne veier: *ven – vener – venene*, *bror – brør – brørne*, *bok – bøker – bøkene*. Andre har to muligheter. Du kan skrive både *gjester* og *gjestar*, *vener* og *venar*.

### Adjektiv

De fleste får *-t* i intetkjønn og *-e* i flertall, som på bokmål. Pass på tre grupper. De som ender på *-leg* på nynorsk, ender på *-lig* på bokmål: *vanskeleg, endeleg, truleg*. Ord på *-en* bøyes gjerne slik: *open dør, ope vindauge, opne dører*. Og *liten* har fire former: *ein liten nøkkel, ei lita dør, eit lite hus, små hus*.

### Småord som røper deg

*Kvar* og *kvart* følger kjønnet: *kvar dag, kvar strofe, kvart kapittel*. *Kven, kva, korleis, kvifor* og *når* er spørreordene. Om ting bruker du *han, ho* og *det*: «Døra er tung. *Ho* er av eik.» Objektsformen av *ho* er *henne* eller *ho*, og flertall er *dei* både som subjekt og objekt.

### Samsvar

Partisippet bøyes etter det ordet det hører til når det står etter *vere, bli* eller *verte*. Bokmål har ikke dette, så det er lett å glemme.`,
      { tab: [["", "Hankjønn, hunkjønn", "Intetkjønn", "Flertall"], ["e-verb (*stengje*)", "Døra er stengd.", "Huset er stengt.", "Dørene er stengde."], ["Sterke (*skrive*)", "Boka er skriven.", "Brevet er skrive.", "Breva er skrivne."], ["a-verb (*opne*)", "Døra er opna.", "Huset er opna.", "Dørene er opna."]], t: "Samsvar etter *vere*. A-verbene er de snille: De har samme form hele veien." },
      `### Passiv

Etter hjelpeverb skriver du *-ast*: *Diktet kan lesast som ei bøn. Døra må opnast frå innsida.* Ellers bruker du *bli* eller *verte*: *Døra blir opna kvar morgon.* Verb som alltid ender på *-st*, er noe annet: *Han synest synd på henne. Det finst ei opning. Dei møtest på trappa.*`,
      { feil: `«Tittelen synes å være ironisk, og diktet leses som et håp.» → «Tittelen synas å vere ironisk, og diktet lesast som eit håp.»`, rett: `«Tittelen *ser ut til* å vere ironisk, og diktet *kan lesast* som eit håp.» *-as* finnes ikke i nynorsk. *Lesast* trenger et hjelpeverb.` },
      `### Valget er ditt

Nynorsk har mange valgfrie former. *Fyrst* og *først*, *skule* og *skole*, *me* og *vi*, *vart* og *blei*, *å skriva* og *å skrive* er alle riktige. Velg det som ligner på dialekten din eller på nynorsken du har lest. Skriv de ti valgene dine på et kort, og bruk det hver gang.` ],
      oppg: [
        { grad: 2, sp: `Bøy verbene i presens og preteritum: a) å opne b) å bryte c) å velje d) å kome e) å kjenne`, svar: `a) opnar, opna b) bryt, braut c) vel, valde d) kjem, kom e) kjenner, kjende` },
        { grad: 3, sp: `Sett inn riktig form av partisippet: a) Brevet er (skrive). b) Dørene var (stengje). c) Diktet er (skrive) i 1923. d) Novellene er (skrive) for boka. e) Vindauga er (vaske).`, svar: `a) skrive b) stengde c) skrive d) skrivne e) vaska` },
        { grad: 4, sp: `Gjør om til nynorsk uten å oversette ord for ord: «Døren åpnes hver morgen klokken seks, og den lukkes ikke før de siste gjestene har gått. Det må sies at den burde vært malt.»`, svar: nn(`Døra blir opna klokka seks kvar morgon, og ho blir ikkje stengd før dei siste gjestene har gått. Det må seiast at ho burde ha vore måla.`) + ` Legg merke til passiven: *åpnes* og *lukkes* blir *blir opna* og *blir stengd*, mens *må sies* blir *må seiast*. Døra er *ho*.` },
        { grad: 5, sp: `Forklar for en medelev, på nynorsk og med egne eksempler, når en bruker *-ast* og når en bruker *bli*. Skriv 80–120 ord.`, svar: nn(`Døme: «Bruk -ast berre når det står eit hjelpeverb framfor: Teksten bør lesast to gonger. Står passiven åleine, bruker du bli eller verte: Teksten blir lesen av alle i klassa. Somme verb sluttar på -st utan å vere passiv, til dømes synest, trivst og finst. Dei kan stå åleine.»`) }
      ], antall: [1, 1, 1, 1, 1] },
    { navn: "Rette sin egen tekst", ferd: ["s13-nynorsk-rett"], km: "KM14244", inn: [
      `Du finner få feil når du leser en tekst fra begynnelsen og ser etter alt på en gang. Les fire ganger i stedet, og se etter én ting hver gang. La det helst gå en time mellom skrivingen og rettingen. Har du ikke en time, kan du lese den siste setningen først og gå bakover. Da slutter du å følge tanken og begynner å se ordene.`,
      { tab: [["Runde", "Se etter", "Fra → til"], ["1 Verb", "*-er* i presens, *-et*, *-es*", "skriver → skriv, kommer → kjem, leses → lesast, ble → blei/vart"], ["2 Substantiv", "*-en, -ene* der det skal være *-a, -ane*", "skildringen → skildringa, setningene → setningane, personer → personar"], ["3 Småord", "*hv-*, *noe*, *selv*, *ikke*, *hun*, *den* om ting", "hvem → kven, noe → noko, selv → sjølv"], ["4 Ordvalg", "ord som ikke står i Nynorskordboka", "beskrivelse → skildring, kjærlighet → kjærleik, benytte → nytte"]], t: "Fire runder. Bruk søkefunksjonen når du skriver på maskin: Søk på *hv*, *-er* og *noe*." },
      `### Ord som *er* nynorsk

Mange unngår ord som er helt greie. Ingen av ordene i den venstre kolonnen er feil: *forskjell, beskrive, begynne, følelse, bestemme* og *anledning* står alle i Nynorskordboka. Du *kan* velge *skilnad, skildre, byrje, kjensle, avgjere* og *høve* for stilens skyld. En tekst der alt er byttet ut, kan bli stiv.

Slå opp i Nynorskordboka på ordbokene.no når du er i tvil. Søk på bokmålsordet i begge ordbøkene samtidig. Kommer det bare opp til venstre, i Bokmålsordboka, må du finne et annet ord. Kommer det opp i begge, kan du trygt beholde det. Se også på bøyingstabellen, for det er der de fleste feilene blir avklart: Er det *-ar* eller *-er*? Er det *ei* eller *eit*? På eksamen er det vanlig at oppgavesettet lenker til ordbøkene. Øv deg på å bruke dem raskt, for ti oppslag på to minutter er bedre enn tre på ti.`,
      { tab: [["Står i Nynorskordboka", "Kan også skrives", "Står *ikke* der", "Skriv"], ["forskjell", "skilnad", "kjærlighet", "kjærleik"], ["beskrive", "skildre", "beskrivelse", "skildring"], ["begynne", "byrje", "begynnelse", "byrjing"], ["følelse", "kjensle", "opplevelse", "oppleving"], ["bestemme", "avgjere", "ensomhet", "einsemd"], ["anledning", "høve", "benytte", "nytte"]], t: "Slått opp på ordbokene.no i 2026. De to venstre kolonnene er riktige begge to." },
      `### Stil

God nynorsk er verbal. Der bokmål gjerne samler handlingen i et substantiv, sier nynorsk hvem som gjør hva. «Gjennomføring av åpning av dørene» blir «Dei opnar dørene». Genitiv med *-s* er mindre brukt: *tittelen på diktet* og *dikta til Nygard* glir bedre enn *diktets tittel* og *Nygards dikt*. Unngå også lange foranstilte ledd: «den av styret vedtekne planen» blir «planen som styret har vedteke».

Skriv teksten på nynorsk fra første stund. Den som skriver på bokmål og oversetter etterpå, får bokmålssetninger med nynorske ord, og bruker tid som skulle ha gått til innholdet. Les heller en side god nynorsk før du begynner, så har du rytmen i øret. Bruk Nygard, en kronikk eller en sak fra en nynorskavis. Skriv ned tre vendinger du liker, og prøv å få plass til én av dem: *gjere greie for, leggje vekt på, kome til syne, stå i motsetnad til, til dømes, på den eine sida*.

### Et kortsvar på sidemål

Oppgaven var: *Gjer greie for korleis døra blir brukt i «Eg andar hol i kvitan is», og kva funksjon ho har.* Svaret er skrevet for boka og er på omtrent 215 ord. Et kortsvar på eksamen skal være på 200–300.`,
      { f: merk13(nn(`I diktet «Eg andar hol i kvitan is» (1923) av Olav Nygard er døra grensa mellom sjukerommet og livet utanfor. Ho blir aldri opna, og det er nettopp det diktet handlar om. [1]

Fyrst ser eg-et ut gjennom ruta. Han andar eit hol i isen og får auge på «eit hav av blaatt». Vindauget gjev han verda som bilete, men holet er ikkje større enn at han kan leggje «eine auga aat». Døra er noko anna. Gjennom henne kan ein gå ut med heile kroppen. [2]

Rørsla mot døra er full av kraft. Gleda blir skildra som ein flaum som «riv med stryk og straum». Så stoggar alt i ei einaste line: «eg kvekk med hand paa døralaasen lagd». Verbet «kvekk» bryt flaumen, og handa blir liggjande. [3] Det som hindrar han, er ikkje låsen. Det er ei stemme som spør om han er «mogen». Ho kjenner minna hans frå sjukesenga, og eg les henne difor som hans eige medvit.

Slik får døra to funksjonar. Ho viser kor nær livet er, og ho gjer det synleg at hindringa ligg i han sjølv. Når han til slutt «vel» gløymsle, treng ingen å låse. Den lukka døra viser ikkje at nokon held han inne. Ho viser at han ikkje er ferdig med det som ligg bak han. [4]`), ["Svarar på oppgåva med ein gong: kva døra er, og kva ho gjer.", "Samanliknar døra med ruta. Då blir funksjonen tydeleg.", "Eitt ord blir løfta fram og tolka.", "Avslutninga samlar og svarar på *funksjon*."], { tittel: "Døra som ikkje blir opna" }), t: "Kortsvar på nynorsk.", stor: true },
      `*Vurdering:* Svaret kommer raskt i gang, sitatene er korte, og hvert virkemiddel får en funksjon. Språket er gjennomført: *fyrst, gjev, line* og *difor* hører sammen i stil. Skal vi trekke for noe, er det at eleven kunne ha nevnt den strenge strofeformen. Karakteren ville ligget høyt.

### Fra nynorsk til bokmål

Har du nynorsk som hovedmål, er det disse stedene du skal se etter i bokmålsteksten: *de* og *dem* (dei er begge deler), *da* og *når*, *hv-* i spørreord, *-lig* og ikke *-leg*, dobbel konsonant i *komme, sammen, rommet*, og partisipp som ikke bøyes: *Dørene er stengt*.` ],
      oppg: [
        { grad: 2, sp: `Hvilke av disse ordene må byttes ut i en nynorsktekst? *forskjell, opplevelse, begynne, hvis, følelse, ensomhet, noe, bestemme*`, svar: `*Opplevelse* (oppleving), *hvis* (viss, dersom), *ensomhet* (einsemd) og *noe* (noko). De fire andre står i Nynorskordboka.` },
        { grad: 3, sp: `Rett teksten. Det er åtte bokmålsformer: «Novellen handler om en nøkkel som ligger under ein stein. Når farmora dør, selger dei huset. Forfattaren benytter korte setningar, og replikkene er enkle.»`, svar: nn(`Novella handlar om ein nøkkel som ligg under ein stein. Når farmora døyr, sel dei huset. Forfattaren nyttar korte setningar, og replikkane er enkle.`) + ` Åtte endringer: novella, handlar, ein, ligg, døyr, sel, nyttar, replikkane.` },
        { grad: 4, sp: `Skriv om til bedre nynorsk: «Forfattarens bruk av kontraster fører til ei framheving av forskjellen mellom eg-ets situasjon og naturens tilstand.»`, svar: nn(`Døme: «Forfattaren set eg-et opp mot naturen, og då ser vi kor ulikt dei har det.»`) + ` Setningen er riktig bøyd i utgangspunktet, bortsett fra *kontraster* (kontrastar). Problemet er stilen: fire substantiv gjør jobben til to verb, og det står tre s-genitiver.` },
        { grad: 5, sp: `Ta en tekst på minst en side som du selv har skrevet på sidemålet ditt. Les den i fire runder og før en feillogg: Hvilken gruppe har flest feil? Lag tre regler til deg selv, og skriv avsnittet med flest feil på nytt.`, svar: `Loggen kan være en tabell med runde, feil og rettet form. De fleste har én gruppe som skiller seg ut, ofte verb i presens. Reglene bør være så korte at du husker dem, for eksempel: «Sterke verb har ingen ending i presens.» Lagre loggen og se på den før neste skrivedag.` }
      ], antall: [1, 1, 1, 1, 1] },
    { navn: "Den åpne døra, den opne døra", ferd: ["s13-spraksammenligning"], km: "KM14243 KM14241", inn: [
      `Å kunne to skriftspråk er å ha noe å sammenligne med. Språkforskere sammenligner språk på fire nivåer, og med dem kan du beskrive en forskjell i stedet for bare å si at noe høres rart ut.`,
      { f: etasjer13, t: "Fire nivåer. Ofte finner du forskjeller på flere av dem samtidig." },
      `*Fonologi* er læren om språklydene. *Morfologi* er læren om hvordan ord bøyes og lages. Den minste delen med betydning heter *morfem*: *nøkl-ane* har to. *Syntaks* er læren om hvordan ord blir til setninger. *Leksikon* er ordforrådet.

### Seks åpne dører`,
      { tab: [["Språk", "«den åpne døra»", "Hvor er det bestemt?"], ["Bokmål", "den åpne døra", "foran og bak"], ["Nynorsk", "den opne døra", "foran og bak"], ["Svensk", "den öppna dörren", "foran og bak"], ["Dansk", "den åbne dør", "bare foran"], ["Engelsk", "the open door", "bare foran"], ["Tysk", "die offene Tür", "bare foran"]], t: "Norsk og svensk har *dobbel bestemthet* når det står et adjektiv foran." },
      `Tabellen viser noe du neppe har tenkt over: Norsk sier *bestemt* to ganger. Den som lærer norsk etter engelsk eller tysk, glemmer gjerne den ene. Dansk er nær bokmål i ordene, men bygger denne frasen som engelsk.

Uten adjektiv setter norsk artikkelen bakpå: *døra*. Engelsk setter den foran: *the door*. Det er morfologi mot syntaks, for engelsk gjør med et eget ord det norsk gjør med en ending.

### Bokmål og nynorsk`,
      { tab: [["Nivå", "Bokmål", "Nynorsk"], ["Lyd i skrift", "*sten/stein, løs/laus* er valgfritt", "diftongen er regelen: *stein, laus, røyk*"], ["Bøying", "to eller tre kjønn", "tre kjønn, og partisippet bøyes i samsvar"], ["Setning", "*Karis bil* og *bilen til Kari*", "helst *bilen til Kari*"], ["Ord", "*hva, hvem, hvordan; ensomhet*", "*kva, kven, korleis; einsemd*"]], t: "Forskjeller på fire nivåer." },
      `En *diftong* er to vokaler i samme stavelse, som *ei, au* og *øy*. Nynorsk beholdt dem fra de norske dialektene, mens dansk hadde trukket dem sammen til én vokal, og det satte spor i bokmålet. Dansk har også *bløte konsonanter*: b, d, g der norsk har p, t, k (*løbe, gade, bog*). Det trekket møtte du i dialektene langs sørlandskysten i kapittel 4.

### Bakover og utover

Sammenlign også med eldre språk. Norrønt hadde fire *kasus*, altså bøyingsformer som viste hva ordet gjorde i setningen. *Hestr* var subjekt, *hest* var objekt. I dag har vi *hest* begge steder, og derfor må rekkefølgen gjøre jobben: «Hunden bet mannen» og «Mannen bet hunden» er to forskjellige nyheter. Da bøyingen ble enklere, ble *syntaksen* strengere.

Norsk er et *V2-språk*. Verbet står på andreplass i fortellende setninger: *I dag kommer hun*. Når noe annet enn subjektet står først, bytter subjekt og verb plass, og det heter *inversjon*. Engelsk gjør det ikke: *Today she comes*.

Norsk, engelsk og tysk er i slekt: *mor, mother, Mutter*. Samisk er ikke i slekt med dem. *Mor* heter *eadni* på nordsamisk. Et *lånord* kan ligne uten slektskap, så se etter de gamle, vanlige ordene når du vil finne slekt.

### Falske venner

Noen ord ser like ut og betyr noe forskjellig. Svensk *rolig* er norsk *morsom*. Engelsk *gift* er en gave, tysk *Gift* er gift, og på norsk kan ordet i tillegg bety at du har ektefelle. Alle tre henger sammen med verbet *å gi*. Slike ord er *leksikon* i praksis. Formen er felles, mens betydningen har gått hver sin vei.

Når du sammenligner i en oppgave, er rekkefølgen alltid den samme: Vis eksemplene, si hvilket nivå de hører til, beskriv mønsteret, og forklar hva forskjellen gjør. Mangler det siste leddet, har du bare laget en liste.`,
      { eks: `Beskriv forskjellen: «den store bilen» og «den store bil»`, los: ["*Språk:* Den første er norsk, den andre dansk (og svært gammeldags bokmål).", "*Nivå:* morfologi. Substantivet har bestemt ending i det første eksempelet og ingen i det andre.", "*Mønster:* Norsk markerer bestemthet to ganger når det står adjektiv foran.", "*Funksjon i dag:* På norsk kan den enkle formen brukes for stilens skyld: *Den hvite hval, Den gode hyrde*. Da høres det høytidelig ut."] } ],
      oppg: [
        { grad: 2, sp: `Hvilket nivå gjelder forskjellen? a) *kjærlighet – kjærleik* b) *røyk – røg* c) *nøklene – nøklane* d) *I morgen jeg reiser – I morgen reiser jeg*`, svar: `a) Leksikon (og endelsen er morfologi) b) Fonologi c) Morfologi d) Syntaks` },
        { grad: 3, sp: `En engelskmann som lærer norsk, sier: «I går jeg så den rød dør.» Finn tre feil, og forklar dem ved hjelp av engelsk.`, svar: `1) Inversjon mangler: *I går så jeg*. Engelsk har *Yesterday I saw*. 2) Adjektivet skal ha -e i bestemt form: *røde*. Engelsk bøyer ikke adjektiv. 3) Dobbel bestemthet mangler: *døra*. Engelsk har bare *the*.` },
        { grad: 4, sp: `Sammenlign åpningen av «Eg andar hol i kvitan is» med din egen moderne nynorskversjon av de samme to linjene. Beskriv minst tre endringer med nivå og fagord.`, svar: nn(`«Eg andar hol i den kvite isen på ruta, / legg det eine auget inntil og stirer ut.»`) + ` Endringer: *paa → på* (rettskriving), *kvitan is → den kvite isen* (morfologi: gammel bøying av adjektivet mot dobbel bestemthet), *paa rute → på ruta* (bestemt form), *gløser → stirer* (leksikon). Rytmen forsvinner, og det er også et funn.` },
        { grad: 5, sp: `Drøft påstanden «Det er sløsing å ha to norske skriftspråk» i 200–300 ord. Bruk minst ett språklig argument (fra ett av nivåene) og ett om kultur eller identitet. Skriv på sidemålet ditt.`, svar: `Et godt svar tar påstanden på alvor (opplæring, lærebøker og oversettelse koster) før det svarer. Språklig argument: Forskjellene er små nok til at alle kan lese begge, og store nok til at vi lærer noe av dem. Kulturelt: litteraturen, dialektene, retten til å bli møtt på sitt eget skriftspråk. Konklusjonen kan gå begge veier.` }
      ], antall: [1, 1, 1, 1, 1] },
    { navn: "Test deg selv: Anorakken", km: "KM14244 KM14237", inn: [
      nn(`Tor Jonsson (1916–1951) voks opp på ein husmannsplass i Lom. Han skreiv dikt, artiklar og korte prosastykke, og han snakka ofte om «bygdedyret». Teksten under er henta frå «Liket», som stod på trykk i *Jul i bygda* i 1949. Arne er fjorten år og har vore på sjukehus i Oslo.`),
      { les: "Frå «Liket»", tekst: `Vi gutane og mange av dei vaksne hadde møtt fram ved bilstasjonen, det var ikkje så ofte nokon der i grenda gjorde ein bytur.

Bilen kom. Men denne kvelden var det ikkje sjåføren – den skravlete bensinguden – folk samla seg kring. Nei, det var Arne. Han hoppa ut or bilen, blid og bleik i andletet som før. Men korleis var det han såg ut på kleda? Den blå genseren han reiste i, var ikkje å sjå. I staden hadde han fått på seg eit langt, rart, gråkvitt plagg, og på ryggen hekk det ned ein pose.

– Det er ein anorakk, fortalde Arne glad, – han hadde fått anorakken hos slektningar i byen.

Ingen lo straks. Men det grodde fram ein uhyggeleg kald flir i andleta. Eg stod tett ved Arne og kjende meg avundsjuk. Da kom Anders. Han gjekk i ei gul vindjakke, som dei fleste vaksnekarane, nakkehåret måla kragen svartare for kvar dag. Vindjakka var vid og gjorde Anders til ein brei og god kar i grenda. Han lika å stå midt i store karflokkar og styre låtten dit han ville.

– Kjem guten att som lik, gol han brått, eg synest han har fått på seg likskjorta!`, av: "Tor Jonsson i Jul i bygda, 1949, etter utgåva hos Nynorsksenteret" },
      { les: "Frå «Liket», framhald", tekst: `Før hadde fliren stått stygg, mager og uviss i andleta, no blømde han brått, i skratt. Raude tunger skaut rygg bak svarte tenner.

– Liket! Liket! skreik eit par gutungar. – Eg såg at Arne var skadeskoten, hjelpelaus, munnen skolv. Sjøl hadde eg vorte like hjelpelaus i same stoda. Alle fattige er hjelpelause i striden mot den fattigdomsfeige låtten.

Brått vart eg vâr augo kring meg. Folk såg på meg. Eg sansa meg i siste liten og slo i ein skrellande lått. Så var eg berga for denne gongen.

Men Arne var mindre enn ein fjortenåring da han gjekk heim. Eg nådde han att bortanfor brua. Han var tagal, same kor mykje eg frega og spurde etter korleis det var i byen. Da vi var så langt komne at vi såg heimehyttene våre, både han og eg, spurde han brått:

– Synest du han er rar, denne anorakken? Eg måtte seia som sant var at eg ynskte meg ein slik anorakk sjøl.

– Men du lo, du òg –.` },
      nn(`*Andletet*: ansiktet. *Låtten*: latteren. *Gol*: gala. *Skolv*: skalv. *Vart vâr*: la merke til. *Tagal*: taus. *Frega*: spurde ut.

### Før du skriv

Tor Jonsson skreiv «bygdedyret» om det som skjer når mange blir einige om å halde éin nede. Ordet er framleis i bruk, og dyret bur ikkje berre i bygder. Teksten er mørk, og Arne kjem aldri over namnet han får denne kvelden. Han som fortel, er heller ikkje ferdig med det. Han skriv mange år seinare, og han er strengare mot seg sjølv enn mot Anders.

Legg merke til språket. Han skriv *sjøl*, *seia* og *da*, som ligg nær dialekten i Gudbrandsdalen. *Låtten*, *andletet* og *tagal* er meir sjeldne i dag, men du skjønar dei av samanhengen. Slik kan du òg gjere når du møter ukjende ord til eksamen: Les heile setninga før du slår opp.

Arne tek livet sitt seinare i teksten. Strevar du med slike tankar sjølv, kan du ringje Mental Helse på 116 123, heile døgnet.`),
      { tab: [["Tid", "Gjer dette", "Sjekk"], ["10 min", "Les teksten to gonger, set strek og vel éin observasjon", "Har du svar på alle delane av oppgåva?"], ["5 min", "Skriv tre stikkord: påstand, belegg, funksjon", "Kan påstanden seiast i éi setning?"], ["30 min", "Skriv 200–300 ord", "Kort sitat i kvart avsnitt"], ["10 min", "Les fire rundar: verb, substantiv, småord, ordval", "Bruk kortet med dei ti vala dine"]], t: "Ein treningsplan for eit kortsvar på sidemål, 55 minutt." } ],
      oppg: [
        { grad: 1, sp: nn(`Kva har Arne på seg, og kva har Anders på seg? Kvifor er kleda viktige?`), svar: nn(`Arne har ein gråkvit anorakk frå byen, Anders ei gul vindjakke som dei fleste andre mennene. Vindjakka er ei uniform: Ho viser kven som høyrer til.`) },
        { grad: 2, sp: `Finn verbene i presens og preteritum: *møtt, kom, samla, hekk, fortalde, lo, kjende, såg, slo*. Hvilke er sterke, og hva heter de i presens?`, svar: `Sterke: *kom* (kjem), *hekk* (heng), *lo* (ler), *såg* (ser), *slo* (slår). Svake: *møtt* (perfektum partisipp av møte), *samla* (samlar), *fortalde* (fortel), *kjende* (kjenner).` },
        { grad: 3, sp: nn(`«Så var eg berga for denne gongen.» Forklar kva eg-personen er berga frå, og kva det kostar.`), svar: nn(`Han er berga frå å bli den neste dei ler av. Prisen er at han lèt Arne stå åleine, og at Arne høyrer det: «Men du lo, du òg.» Ordet *berga* er brukt som om han stod i livsfare, og det fortel kor redd han var.`) },
        { grad: 3, sp: `Rett elevsetningene: a) «Forfatteren skildrer hvordan latteren vokser.» b) «Personene er redde for å bli utestengt.» c) «Arne ble aldri kvitt navnet.»`, svar: nn(`a) Forfattaren skildrar korleis latteren veks. b) Personane er redde for å bli utestengde. c) Arne blei (vart) aldri kvitt namnet.`) },
        { grad: 4, sp: nn(`Skriv eit kortsvar på nynorsk, 200–300 ord: Gjer greie for korleis kleda blir brukte i utdraget, og kva funksjon dei har. Bruk planen over.`), svar: nn(`Gode punkt: Anorakken er gråkvit og ny og blir straks kalla likskjorte. Vindjakka gjer Anders «brei og god». Kleda gjer det synleg kven som høyrer til. Eg-personen er avundsjuk på plagget og seier det fyrst når ingen andre høyrer det. Dermed viser kleda òg skilnaden på det folk seier i flokk, og det dei meiner. Vurder svaret ditt: Kjem funksjonen med i kvart avsnitt?`) },
        { grad: 5, sp: nn(`Samanlikn eg-personen her med gjestene i «Karen» (kapittel 2) eller med Haugum og vennene i «Garden Braut» (kapittel 4). Skriv 300–400 ord på sidemålet ditt, punktvis, med ein tese om det å sjå på.`), svar: nn(`Mogleg tese: «Den som ser og teier, er med.» I «Karen» ser alle, og ingen seier noko. Her ser eg-personen, og han ler. Skilnaden er at han fortel det sjølv etterpå, og forteljinga blir ei form for vedgåing. Eit svært godt svar vurderer om det hjelper Arne.`) }
      ] }
  ],
  sam: ["Les nynorsk litteratur med de samme spørsmålene som bokmål, og samle på ord underveis.", "Sterke verb har ingen ending i presens. *-ast* kommer bare etter hjelpeverb.", "Partisippet samsvarer i kjønn og tall etter *vere, bli* og *verte*.", "Rett i fire runder: verb, substantiv, småord, ordvalg.", "Mange ord du tror er bokmål, står i Nynorskordboka. Slå opp før du bytter ut.", "Språk kan sammenlignes på fire nivåer: fonologi, morfologi, syntaks og leksikon."],
  samf: kjede13("Fire runder gjennom din egen tekst", [["Verb", "skriv,|kjem,|lesast", BLA13], ["Substantiv", "skildringa,|setningane", GRO13], ["Småord", "kven, noko,|sjølv, ho", OKER13], ["Ordvalg", "slå opp|før du|bytter", ROD13]])
}]]);
}
