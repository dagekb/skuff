/* Norsk 7, kapittel 4 og 5. Rammen står øverst i norsk-7.js. Kapittel 4 er uke 17 (den falske teksten kommer tirsdag 27. april, avis nr. 4 fredag 30. april),
   kapittel 5 er uke 18 (leserinnlegget kommer mandag 3. mai, avis nr. 5 onsdag 5. mai fordi torsdag 6. mai er Kristi himmelfartsdag). */
{
const { chat7, PAPIR, BL, OSP, OSP2, GUL, ROD, BLAA, LILLA, GRONN, ORA, GRAA, MONO, p7, r7, c7, e7, g7, t7, ark7, pil7, maskin, logg, blad, avis, vegg, setn, maskinSvg, konvolutt, uker7 } = BOKER["norsk-7"].v;
const FALSK = `I en hverdag der alle har det travelt, er det lett å glemme hvem som egentlig holder skolen vår i gang. Ospevik skole, som ble åpnet av kong Haakon 7. i 1874, har i dag over 600 elever og er kjent for sitt gode miljø.

Men bak fasaden skjuler det seg en mørk hemmelighet. Kilder forteller at vaktmesteren sover i boden i arbeidstida. Det er på tide at noen sier fra.

For sannheten er som et lys i mørket: Den vil alltid finne veien ut.

Ingen`;
/* Fire spørsmål til en kilde */
const fire4 = ark7(440, 190, [[10, 8, "Hvem?", "Hvem har laget det, og", "hva kan de om saken?", BLAA], [226, 8, "Hva?", "Er det fakta eller meninger?", "Sier andre det samme?", GRONN], [10, 100, "Når?", "Er det nytt nok til det", "du skal bruke det til?", ORA], [226, 100, "Hvorfor?", "Informere, selge, overtale", "eller skade noen?", ROD]].map(([x, y, a, b, c, f]) => r7(x, y, 204, 82, `color-mix(in srgb,${f} 12%,var(--kort))`, 9, `stroke="${f}" stroke-width="2.4"`) + t7(x + 102, y + 28, a, { s: 20, f }) + t7(x + 102, y + 51, b, { s: 13.5, v: 600 }) + t7(x + 102, y + 69, c, { s: 13.5, v: 600 })).join(""), "De fire spørsmålene i kildekritikk: hvem, hva, når og hvorfor.");
const treff4 = l => `<div style="max-width:500px;margin:0 auto;border:2px solid var(--kant);border-radius:9px;background:var(--kort);text-align:left;overflow:hidden"><div style="padding:8px 14px;background:var(--felt);border-bottom:2px solid var(--kant);font-size:15px">🔎 <b>${escT(l.sok)}</b></div>${l.t.map(([b, adr, tit, tek, an]) => `<div style="padding:8px 14px;border-top:1px solid var(--kant);line-height:1.35"><small style="color:var(--svak)"><b style="color:var(--ink)">${b}</b> · ${an ? "<b>Annonse</b> · " : ""}${escT(adr)}</small><br><b style="font-size:16px;color:var(--bla)">${escT(tit)}</b><br><span style="font-size:14px">${escT(tek)}</span></div>`).join("")}</div>`;
/* Neste ord i en språkmodell. Tallene er laget for eksempelet. */
const gjett4 = ark7(440, 170, t7(220, 22, "«Vaktmesteren låser …»", { s: 17 }) + [["opp", 46, BLAA], ["døra", 31, BLAA], ["seg", 9, GRAA], ["porten", 8, GRAA], ["sauene", 1, GRAA]].map(([o, p, f], i) => t7(96, 52 + i * 25, o, { s: 15, a: "end" }) + r7(106, 39 + i * 25, p * 5.4, 17, f, 3) + t7(112 + p * 5.4, 53 + i * 25, p + " %", { s: 14, a: "start", v: 600 })).join(""), "Søyler som viser hvor sannsynlig neste ord er: opp 46 prosent, døra 31, seg 9, porten 8 og sauene 1.");
const kapittel4 = { navn: "Den falske", laer: ["å vurdere en kilde med hvem, hva, når og hvorfor", "å søke smart på nett og på biblioteket", "å vise til kilder og lage kildeliste, også når den som har skrevet, er anonym", "å bruke aktiv og passiv, og oppdage når passiv skjuler noen", "å bruke KI med vett"],
  inn: [`Tirsdag i uke 17 kom Vilde løpende inn med et ark over hodet.

«Han har skrevet igjen! Og dette er en *skandale!*»`,
    { f: `<div style="max-width:470px;margin:0 auto;background:#fff;color:#111;border:1px solid #bbb;padding:20px 24px;text-align:left;font:400 15.5px/1.5 'Schibsted Grotesk',Arial,sans-serif;box-shadow:2px 3px 0 rgba(0,0,0,.12)"><b style="font-size:20px">Sannheten om vaktmesteren</b>${FALSK.split("\n\n").map(a => `<p style="margin:.6em 0 0">${escT(a)}</p>`).join("")}</div>`, t: "Arket fra kassa tirsdag 27. april" },
    `Vilde hadde alt laget overskriften. Den gikk over hele forsiden. *VAKTMESTEREN SOVER PÅ JOBBEN.*

«Det er ikke Ingen», sa Sindre. Det var det første han sa den dagen.

«Hvordan vet du det?»

Han pekte på arket. «E-en hopper ikke.»`],
  del: [
    { navn: "Stol på, men sjekk", ferd: ["l7-kilder"], antall: [1, 1, 1, 1, 0], inn: [
      `Tre ting skilte arket fra de to forrige: E-en sto stille, det var skrevet med *å*, og det kom bare én uke etter den forrige. Men alt det handlet om hvem som *hadde skrevet* teksten. Det viktigste spørsmålet var et annet: Var det **sant**?

En **kilde** er det stedet du får en opplysning fra: et menneske, ei bok, en nettside, et bilde. **Kildekritikk** er å finne ut hvor mye du kan stole på den. Det betyr ikke at du skal mistro alt. Den som aldri tror på noe, lærer like lite som den som tror på alt.`,
      { f: fire4, t: "Fire spørsmål til enhver kilde" },
      { eks: "Bruk de fire spørsmålene på «Sannheten om vaktmesteren».", los: ["**Hvem?** Det står *Ingen*, men hvem som helst kan skrive det navnet. Inne i teksten står det «kilder forteller». Hvilke kilder? Ingen navn, ingen forklaring.", "**Hva?** Sjekk det som *kan* sjekkes. Haakon 7. ble konge i 1905. Da kan han ikke ha åpnet en skole i 1874. Skolen har rundt 400 elever, ikke over 600.", "**Når?** Den er ny, men tallene passer ikke med noen tid.", "**Hvorfor?** Den gir ingen råd og ingen løsning. Den vil bare få oss til å tenke stygt om én bestemt person.", "Konklusjon: To av opplysningene er feil. Da kan vi ikke stole på den tredje heller, og den er det *noen som kan bli såret av*."] },
      `Yusuf brukte ett minutt på de to feilene. Vilde ble stående og se på forsiden sin. «Jeg hadde trykt den», sa hun. «Jeg hadde trykt den i to hundre eksemplarer.»

### Var de der selv?

En **førstehåndskilde** har sett eller opplevd saken: et vitne, ei dagbok, et bilde tatt på stedet. En **andrehåndskilde** forteller videre det andre har sett eller skrevet, slik som en lærebok eller et leksikon. Den ene er ikke alltid bedre enn den andre. Vitnet var der, men så kanskje bare en liten bit. Leksikonet var ikke der, men har samlet mange vitner.`,
      { tab: [["Kilde", "Slag", "Styrke", "Svakhet"], ["Reidar selv", "førstehånd", "vet hva han gjorde", "det gjelder ham selv"], ["Eleven som så at boden var låst", "førstehånd", "var der", "vet ikke hvorfor den var låst"], ["Ryktet i 5B", "andrehånd", "går fort", "alt annet"]], t: "Tre kilder til det samme" },
      `### To kilder som ikke kjenner hverandre

Journalister har en god vane: De vil ha opplysningen bekreftet av minst to kilder som er **uavhengige** av hverandre. Hvis tre nettsider sier det samme, men alle har skrevet av den første, har du ikke tre kilder. Du har én med ekko.

En dyktig sjekker bruker også et triks som kalles *å lese sidelengs*. I stedet for å stirre på siden for å se om den virker ekte, åpner du en ny fane og finner ut hva *andre* sier om den som står bak. Alle kan lage en pen side. Det er vanskeligere å få andre til å gå god for den.`,
      { feil: "Mange tenker at noe er sant fordi mange har delt det, eller fordi det *føles* sant.", rett: "Antall delinger viser at noe er fristende å dele. Det er alt. Blir du veldig sint eller veldig glad av en sak, er det et godt tegn på at du bør sjekke den først. Teksten kan være laget for akkurat den følelsen." },
      { snakk: "Vilde ville trykke saken fordi «folk har rett til å vite». Når er det riktig å skrive noe som gjør noen lei seg? Hva må være på plass først?" }],
      oppg: [
        { grad: 1, sp: "Førstehånds- eller andrehåndskilde? a) Dagboka til en polfarer. b) En film om den samme polfareren, laget i fjor. c) Bildet du tok da taket lakk. d) Storesøster som gjenforteller det naboen så.", svar: "a) Førstehånd. b) Andrehånd. c) Førstehånd. d) Andrehånd." },
        { grad: 2, sp: "Hvilket av de fire spørsmålene avslører problemet? a) En artikkel om «de nyeste mobilene» er fra 2012. b) Testen av sjokoladen er skrevet av sjokoladefabrikken. c) Siden har ikke noe navn og ingen «Om oss». d) Bare denne siden sier at månen er hul.", svar: "a) Når? b) Hvorfor? (og hvem?) c) Hvem? d) Hva?" },
        { grad: 3, sp: "Finn to setninger i «Sannheten om vaktmesteren» som *ikke* kan sjekkes, og forklar hvorfor.", linjer: 4, svar: "For eksempel: «Bak fasaden skjuler det seg en mørk hemmelighet» sier ikke hva hemmeligheten er. «Kilder forteller» sier ikke hvilke kilder, så vi kan ikke spørre dem." },
        { grad: 4, sp: "En video viser en elg som går på vannet. Den har to millioner visninger. Skriv en plan med fire steg for å finne ut om den er ekte.", linjer: 5, svar: "For eksempel: 1. Hvem la den ut først? 2. Finnes den i en avis eller på en side jeg stoler på? 3. Søk på et stillbilde, og se om det er brukt før. 4. Er det en annen forklaring, som en stein eller ei sandbanke rett under vannet?" },
        { grad: 5, sp: "Teksten fra den ekte Ingen er også anonym. Hvorfor kunne avisa likevel trykke «Skolen klokka sju», men ikke «Sannheten om vaktmesteren»? Finn to grunner.", linjer: 5, svar: "For eksempel: «Skolen klokka sju» er en skildring og påstår ikke noe som må bevises. Og den rammer ingen. Den andre kommer med en påstand om et bestemt menneske, og da må påstanden kunne sjekkes og den det gjelder, få svare." }] },
    { navn: "Yusuf søker", ferd: ["l7-treff"], antall: 1, inn: [
      `Yusuf hadde fortsatt ikke gitt opp den 117 år gamle damen. Han satte seg ved maskinen og skrev: *hvorfor er det noen som ikke skriver bokstaven å når de skriver på skrivemaskin*. Han fikk 41 000 treff om hvordan man rengjør kaffemaskiner.

En søkemotor leser ikke spørsmålet ditt slik en venn gjør. Den leter etter sider der ordene dine står. Derfor får du best treff med **få, presise ord**, og det skal være ord som *må* finnes på siden du leter etter.`,
      { f: F.flyt(["hvorfor er det noen som ikke skriver bokstaven å …", "stryk småordene", "bokstaven å historie"], { farger: ["rod", "gul", "gronn"] }) },
      { f: treff4({ sok: "skrivemaskin uten å", t: [["A", "skriverkroken.example", "Skrivemaskiner selges billig!", "Fine retromaskiner fra 499 kr. Fri frakt i dag.", 1], ["B", "leksikon.example", "Å (bokstav)", "Å ble innført i norsk rettskriving i 1917. Før det skrev man oftest aa …"], ["C", "samlerforum.example", "Hjelp, å-en sitter fast!!", "tastekongen88: prøv med symaskinolje, funka for meg"], ["D", "sprog.example", "Bogstavet å – hvornår kom det?", "I 1948 fik det danske alfabet et nyt bogstav …"]] }), t: "Trefflista til Yusuf (laget for boka)" },
      `Yusuf åpnet B. Der sto det som han alt visste. Han så så vidt på D. «Den er på dansk», mumlet han, og så lukket han hele greia.

### Les trefflista før du åpner noe

- **Annonser** kommer ofte øverst, fordi noen har betalt for det. Se etter ordet *Annonse* eller *Sponset*.
- **Adressen** forteller hvem som står bak. Et leksikon, et museum eller en offentlig etat er som regel tryggere enn et forum.
- **Utdraget** viser om siden svarer på det du lurer på.
- Mange søkemotorer viser også et ferdig KI-svar øverst. Det er et *sammendrag*, ikke en kilde. Følg lenkene, og se om de sier det samme.`,
      { eks: "Vilde vil skrive om lekser. Hun søker på *hvorfor lekser er dumt*. Hva er galt, og hva bør hun skrive?", los: ["Søkeordene har alt bestemt svaret. Hun får bare treff fra folk som er enige med henne.", "Hun trenger et *nøytralt* søk: *lekser læring forskning*.", "Hun bør også søke på det motsatte: *fordeler med lekser*. Da kjenner hun motargumentene før hun møter dem.", "Finner hun mye om et annet land, kan hun legge til *Norge* eller begrense til *norske sider*."] },
      `### Biblioteket er også en søkemotor

På biblioteket er noen betalt for å hjelpe deg med å finne det du ikke visste at du lette etter. **Skjønnlitteratur** (romaner, noveller, dikt) står alfabetisk etter etternavnet til forfatteren. **Faglitteratur** står etter tema, og hvert tema har et tall på ryggen. Når du har funnet én god bok om skrivemaskiner, står de andre rett ved siden av.

I ei fagbok bruker du to snarveier: **innholdslista** foran viser hvordan boka er bygd, og **stikkordregisteret** bak er alfabetisk og sender deg til riktig side.`,
      { feil: "Mange skriver «Kilde: nettet» eller «Kilde: Google».", rett: "Det er som å si at du fant det i «hylla». En søkemotor har ikke skrevet noe. Skriv hvem som har laget siden, hva den heter, og adressen." },
      { tenk: "Hvorfor åpnet Yusuf bare treff B? Hva gikk han kanskje glipp av?", svar: "Han åpnet den siden som sa det han alt trodde. D var på dansk, og derfor hoppet han over den. Der sto det et helt annet årstall, 1948, og det kunne ha vært et spor." },
      { gjor: "Velg et spørsmål dere lurer på i klassen. Den ene halvparten leter bare på nett, den andre bare på biblioteket, i tjue minutter. Hvem fant svaret først? Hvem fant det beste svaret? Hvem fant noe de ikke hadde lett etter?", navn: "Nett mot bibliotek" }],
      oppg: [
        { grad: 1, sp: "Lag et godt søk på høyst tre ord: a) Hvor gammel kan egentlig ei skilpadde bli? b) Jeg lurer på hvordan de lager glass. c) Hvem var det som fant opp blindeskriften?", svar: "For eksempel: a) skilpadde levealder b) glass framstilling (eller: hvordan lages glass) c) blindeskrift oppfinner" },
        { grad: 2, sp: "Se på trefflista til Yusuf. Hvilket treff er a) en annonse, b) et leksikon, c) et forum der hvem som helst kan svare?", svar: "a) A. b) B. c) C." },
        { grad: 3, sp: "Gjør søkene nøytrale: a) *hvorfor gaming er farlig* b) *bevis på at katter er smartest* c) *skumle ting med vaksiner*", svar: "For eksempel: a) gaming helse forskning b) katt hund intelligens forskjell c) vaksiner virkning bivirkninger, helst hos Folkehelseinstituttet" },
        { grad: 4, sp: "Finn ei fagbok, og bruk bare stikkordregisteret til å svare på et spørsmål du selv lager. Skriv spørsmålet, stikkordet, sidetallet og svaret.", linjer: 4, svar: "Kontroller at stikkordet er et ord som står i registeret, og at svaret er skrevet med dine egne ord." },
        { grad: 5, sp: "To venner søker på akkurat det samme, men får ulike treff. Hva kan det komme av? Hvorfor er det viktig å vite?", linjer: 5, svar: "For eksempel: Søkemotoren kan bruke språket, stedet og det de har søkt på før. Da kan vi tro at alle ser det samme som oss, selv om vi får hver vår utgave av verden. Derfor bør vi søke med flere ord og i flere kilder." }] },
    { navn: "Hvem eier en tekst ingen har skrevet?", ferd: ["s7-kilder"], antall: [1, 1, 1, 1, 1], inn: [
      `«Hvis Ingen ikke vil si hvem han er», sa Inga, «kan vi vel gjøre hva vi vil med tekstene?»

Magnhild ristet på hodet. Den som lager noe eget, en tekst, et bilde, en sang eller en film, har **opphavsrett** til det. Du trenger ikke søke om det, og du trenger ikke skrive navnet ditt på det. Retten er der i det øyeblikket verket er laget. Den som er anonym, har den også. Da Ingen skrev «Dere kan trykke den hvis dere vil», ga han eller hun dem lov til *det*. Ikke til å skrive den om, selge den eller late som om den var deres.

Derfor står det «Av Ingen» i avisa, og derfor satte de bare inn å-ene.`,
      { tab: [["Du vil …", "Er det greit?"], ["sitere noen setninger og si hvem som skrev dem", "Ja. Det heter *sitatretten*."], ["skrive om innholdet med egne ord og vise til kilden", "Ja."], ["bruke et bilde du fant på nett, i skoleavisa", "Bare med lov fra den som laget det, eller når bildet er merket med at det er fritt å bruke."], ["trykke et dikt av en som døde for hundre år siden", "Ja. Opphavsretten varer i 70 år etter at opphaveren døde. Da er verket *falt i det fri*."], ["levere en tekst en annen har skrevet, som din egen", "Nei. Det heter *plagiat*."]], t: "Opphavsrett til vanlig bruk" },
      `### To grunner til å oppgi kilder

Leseren skal kunne **sjekke** det du sier, og den som fant det ut, skal få **æren**. Det holder altså ikke å vise til kilder fordi læreren sier det.

Skriver du **ordrett** av, setter du hermetegn rundt. Skriver du det **med egne ord**, slipper du hermetegnene, men du må *fortsatt* si hvor det kommer fra.`,
      { rad: [{ f: F.ark("«Isen er tynn», skriver Solheim (2021).", { tittel: "Sitat", farge: "bla" }) }, { f: F.ark("Ifølge Solheim (2021) er isen ikke trygg å gå på.", { tittel: "Med egne ord", farge: "gronn" }) }] },
      { regel: `**Bok:** Etternavn, fornavn (årstall). *Tittel*. Forlag.

**Nettside:** Hvem (årstall eller dato). *Tittel på siden*. Adresse. Lest dato.

**Samtale:** Hvem, hva slags kilde, dato. *Reidar, vaktmester, intervju 28. april 2027.*

Alt står alfabetisk etter etternavnet.`, navn: "Slik lager du kildelista" },
      { eks: "Boka *Bokstavene våre* ble gitt ut av Granbar forlag i 2019. Forfatteren heter Jonas Berg. Artikkelen «Å (bokstav)» på leksikon.example ble lest 27. april 2027. Lag kildelista.", los: ["Boka først: etternavnet foran, så fornavnet: *Berg, Jonas (2019). Bokstavene våre. Granbar forlag.*", "Nettsiden har ikke noe navn på forfatteren. Da bruker jeg navnet på den som står bak siden: *Leksikon.example (u.å.). Å (bokstav). Lest 27.04.2027.* (*u.å.* betyr «uten årstall».)", "Alfabetisk: B kommer før L. Boka står øverst."] },
      { feil: "Mange bytter ut tre ord i en setning og tror at den da er deres egen.", rett: "Da er det fortsatt den andres setning med ny lue. Les avsnittet, legg det bort, og forklar det for noen. Skriv ned det du *sa*. Da blir det dine egne ord. Og kilden skal fortsatt med." },
      { visste: "Når et verk er gitt ut anonymt og ingen vet hvem som laget det, varer opphavsretten i 70 år etter at verket ble utgitt. Finner man ut hvem det var i løpet av den tida, gjelder de vanlige reglene." }],
      oppg: [
        { grad: 1, sp: "Trenger du kilde? a) *Osp er et løvtre som finnes i hele Norge.* (lest i ei bok) b) *Jeg synes osp er det fineste treet.* c) *I 2003 sluttet avisa å komme ut.*", svar: "a) Ja. b) Nei, det er din egen mening. c) Ja, det er en opplysning du har fra et sted." },
        { grad: 2, sp: "Er det sitat, egne ord eller plagiat? a) Amir skriver av et avsnitt og nevner ikke hvor det er fra. b) *«Snøen er mitt andre hjem», skriver Lie (2022).* c) *Lie (2022) forteller at hun er mye ute i snøen.*", svar: "a) Plagiat. b) Sitat. c) Egne ord med kilde." },
        { grad: 3, sp: "Sett opp kildelista i riktig rekkefølge og form: *Spor i snø* av Torunn Lie, Kompass forlag, 2022 · *Blad som skjelver* av Yasmin Ahmed, Fjordlys forlag, 2024 · *Byen før bilen* av Per Haugen, Granbar forlag, 2015", linjer: 4, svar: "Ahmed, Yasmin (2024). *Blad som skjelver*. Fjordlys forlag. · Haugen, Per (2015). *Byen før bilen*. Granbar forlag. · Lie, Torunn (2022). *Spor i snø*. Kompass forlag." },
        { grad: 4, sp: "Skriv innholdet med egne ord, og vis til kilden: *«Bladene på ospa har en flat stilk. Derfor kan selv et svakt vinddrag få dem til å vippe fram og tilbake.»* (Yasmin Ahmed, 2024)", linjer: 4, svar: "For eksempel: Ifølge Ahmed (2024) skal det lite vind til før ospebladene rører på seg, og det er fordi stilken er flatklemt." },
        { grad: 5, sp: "Venninnen din har tatt et bilde av deg. Hvem har opphavsretten til bildet, og hvem bestemmer om det kan legges ut? Er det den samme?", linjer: 5, svar: "Hun som tok bildet, har opphavsretten. Men du er avbildet, og du har rett til ditt eget bilde. Det kan som hovedregel ikke vises offentlig uten at du sier ja. Altså må begge være enige." }] },
    { navn: "«Det ble gjort feil»", ferd: ["s7-aktiv-passiv"], antall: [1, 1, 1, 1, 1], inn: [
      `Redaksjonen trykte ikke saken. Men onsdag hang den på fire dører og et speil. Noen hadde kopiert den. I det neste ukebrevet sto det:`,
      { f: F.kilde("Det er blitt hengt opp et ark på skolen med uriktige påstander om en ansatt. Arket er blitt fjernet. Det blir sett alvorlig på saken.", { slag: "Ukebrev fra rektor", tenkt: true }) },
      `«Hvem hengte det opp? Hvem tok det ned? Hvem er det som ser alvorlig på det?» spurte Yusuf. «Det står jo ikke noe om noen!»

Han hadde rett. Ukebrevet sto i **passiv**.

### Snu på det

I en **aktiv** setning er subjektet den som *gjør* noe. I en **passiv** setning er subjektet den som noe *blir gjort med*. Det er samme hendelse, sett fra hver sin side.`,
      { rad: [{ f: setn([["Tveit", "S"], ["fjernet", "V"], ["arket", "DO"]]), t: "Aktiv" }, { f: setn([["Arket", "S"], ["ble fjernet", "V"], ["av Tveit", "av-ledd", "lilla"]]), t: "Passiv" }] },
      { regel: `1. Flytt objektet fram, så det blir subjekt.
2. Bruk *blir* eller *ble* + partisipp: *ble fjernet*. (I presens kan du også bruke *-s*: *Arket fjernes*.)
3. Sett *av* foran den som gjør det, eller la det være.`, navn: "Fra aktiv til passiv" },
      `Se på punkt 3. *Eller la det være.* Det er der makten ligger. I en aktiv setning **må** du si hvem som gjorde det. I en passiv kan du la vedkommende forsvinne, og setningen er like riktig.

### Når passiv er bra

Passiv er ikke feil. Den passer når

- vi ikke vet hvem som gjorde det: *Sykkelen ble stjålet.*
- det er uviktig hvem: *Brevene leveres før klokka ti.*
- den som ble rammet, er viktigst: *En fotgjenger ble påkjørt.*
- det er en regel for alle: *Døra lukkes etter bruk.*

### Når passiv skjuler

*Det ble gjort feil* er kanskje den mest kjente setningen fra folk med dårlig samvittighet. Alt er sant. Likevel mangler det viktigste. Skriver du nyheter, må du legge merke til slike setninger og spørre: **Av hvem?**`,
      { eks: "Gjør om ukebrevet til aktiv: *Det er blitt hengt opp et ark på skolen.*", los: ["Verbalet er *er blitt hengt opp*. Det er passiv: *blitt* + partisipp.", "Hvem hengte det opp? Det står ikke. Skal setningen bli aktiv, må jeg ha noen å sette inn.", "Vi vet det ikke ennå. Da er *Noen har hengt opp et ark* den ærlige aktive setningen.", "Se hva som skjedde: Med *noen* blir det tydelig at det finnes en person bak, og at vi ikke vet hvem."] },
      { tab: [["Passiv", "Aktiv", "Hva forandret seg?"], ["Prisene er blitt satt opp.", "Butikken har satt opp prisene.", "Vi vet hvem som bestemte."], ["Vinduet ble knust.", "Jeg knuste vinduet.", "Noen tar ansvar."], ["Det sies at kantina stenger.", "To elever i 6A sier at kantina stenger.", "Vi kan sjekke det."]], t: "Spør «av hvem?»" },
      { feil: "Mange tror at alle setninger med *blir* er passive: «Han blir kokk.»", rett: "*Kokk* er ikke et partisipp, men et substantiv. *Blir* er hovedverbet, og *kokk* er predikativ. Passiv trenger *blir* + et partisipp: *Suppa blir kokt*. Prøv å legge til *av noen*. Går det, er det passiv." },
      `Passiv er altså et verktøy for den som vil si noe sant uten å si alt. Noen ganger er det feigt. Noen ganger er det klokt. Og noen ganger er det bare en måte å være i fred på. Hold øynene åpne.`,
      { visste: "I medisinske og vitenskapelige rapporter var passiv lenge det vanlige: *Blodet ble undersøkt.* Målingen skulle være like riktig uansett hvem som gjorde den. I dag skriver mange forskere heller *vi undersøkte*, fordi det er lettere å lese." }],
      oppg: [
        { grad: 1, sp: "Aktiv eller passiv? a) Zofia tegnet ei måke. b) Måka ble tegnet av Zofia. c) Kassa tømmes hver mandag. d) Noen tømte kassa.", svar: "a) Aktiv. b) Passiv. c) Passiv (s-passiv). d) Aktiv." },
        { grad: 2, sp: "Gjør om til passiv, først med *av* og så uten: a) Yusuf telte ordene. b) Sindre setter siden. c) Noen har flyttet kassa.", svar: "a) Ordene ble telt av Yusuf. / Ordene ble telt. b) Siden settes (blir satt) av Sindre. / Siden settes. c) Kassa er blitt flyttet av noen. / Kassa er blitt flyttet." },
        { grad: 3, sp: "Gjør om til aktiv. Finn på hvem som gjør det hvis det ikke står: a) *Kaka er blitt spist.* b) *Taperne ble trøstet av publikum.* c) *Mobilene samles inn før timen.*", svar: "For eksempel: a) Lillebror har spist kaka. b) Publikum trøstet taperne. c) Læreren samler inn mobilene før timen." },
        { grad: 4, sp: "Skriv to nyheter på to setninger hver om den samme saken: Kommunen har felt ei gammel eik. Den ene skal vise tydelig hvem som har ansvaret. Den andre skal skjule det.", linjer: 6, svar: "For eksempel: *Kommunen felte den 200 år gamle eika i går. Ordføreren ville ha plass til flere biler.* / *Den gamle eika er blitt felt. Det blir nå plass til flere biler.*" },
        { grad: 5, sp: "Let etter passiv andre steder i denne boka, for eksempel i brev, beskjeder og korte notater. Hvem bruker det? Hvorfor velger noen passiv når de ikke vil lyve, men heller ikke vil si alt?", linjer: 5, svar: "For eksempel: Rektor bruker det i ukebrevene sine. Det finnes flere eksempler for den som leter. En passiv setning kan være helt sann og likevel la være å si hvem. Slik slipper man å lyve." }] },
    { navn: "Maskinen som gjetter", km: "KM14173 KM14181", inn: [
      `Torsdag sto Kristoffer fra 7B i døra. Han hadde ikke lue på, og det hadde han ellers alltid.

«Det var meg», sa han. «Jeg ba en KI om å skrive som Ingen. Dere skrev jo at teksten hans var den beste i avisa. Jeg ville bare se om dere merket forskjell.»

«Og Reidar?» sa Inga.

«Jeg skrev at det måtte være noe … spennende. Så fant den på resten.»

### Slik lages teksten

En KI som skriver, kalles en **språkmodell**. Den er trent på enorme mengder tekst og regner ut hvilket ord som *pleier* å komme etter de forrige. Så velger den et ord, og så regner den ut det neste.`,
      { f: gjett4, t: "Hva kommer etter «låser»? Tallene er laget for å vise hvordan det virker." },
      `Dette er grunnen til at slike tekster ofte er flytende og riktig stavet. Det er også grunnen til at de kan være helt feil. Modellen leter etter det som *ligner på* et svar. En skole har gjerne et åpningsår, og en konge er gjerne den som åpner den. Så da skrev den det. Den løy ikke, for den visste ikke at det var galt. Den gjettet.

Slike feil er vanskeligere å oppdage enn skrivefeil, for de står i pene setninger. En KI kan også dikte opp **kilder**: bøker som ikke finnes, av forfattere som aldri har skrevet dem.`,
      { eks: "Hva i «Sannheten om vaktmesteren» burde fått alarmen til å gå?", los: ["*Store ord, lite innhold:* «I en hverdag der alle har det travelt …» kunne stått i hvilken som helst tekst.", "*Alt er glatt:* Alle setningene er nesten like lange. Ingen løs knagg, ingen våte votter, ikke noe man bare vet når man har vært der.", "*Sikker tone om ting ingen har sjekket:* kongen, tallet på elever, «kilder forteller».", "Men pass på: Ingen av disse tegnene er et bevis. Mennesker skriver også glatte tekster. Det som avgjør, er om *opplysningene* stemmer."] },
      { tab: [["Greit bruk", "Ikke greit"], ["få forslag til tolv overskrifter og velge selv", "levere teksten som om du har skrevet den"], ["be om en enklere forklaring på noe du ikke forstår", "stole på svaret uten å sjekke det"], ["få spørsmål til prøven du skal ha", "skrive inn navn, bilder eller hemmeligheter om deg selv eller andre"], ["si fra: «Jeg brukte KI til å finne synonymer»", "bruke den når læreren har sagt nei"]], t: "Avtalen i redaksjonen" },
      `Det finnes en grunn til, og den er den viktigste. Du lærer ikke å svømme av å se på en robot som svømmer. Å skrive er å finne ut hva du mener. Lar du noen andre gjøre det, får du en tekst, men ikke tanken.

### Den andre siden får svare

Alle som får alvorlige påstander mot seg i avisa, har rett til å svare i samme sak. Pressen i Norge har skrevet reglene sine ned i **Vær Varsom-plakaten**, og denne kalles *samtidig imøtegåelse*. Skulle Ospeløvet fortelle om den falske teksten, måtte Reidar få svare. Inga hadde alt vært hos ham.`,
      { f: F.kilde("**Du er blitt beskyldt for å sove i boden. Hva sier du til det?**\nAt det ikke er plass. Der står det 41 stoler og ei julegeit.\n\n**Hva tenkte du da du så arket?**\nAt noen må ha vært sint. Så lurte jeg på om det var meg de var sint på. Det gikk jeg med en dag.\n\n**Hva vil du si til den som laget det?**\nAt han kunne ha spurt. Jeg har kaffe.", { slag: "intervju", tittel: "– Det er ikke plass", tenkt: true }), t: "Inga intervjuet Reidar onsdag 28. april." },
      `*Det gikk jeg med en dag.* Kristoffer leste den setningen tre ganger. Så gikk han ned til kjelleren og banket på. Han ble der i tjue minutter, og han luktet kaffe da han kom opp.

I avisa sto det: «Tirsdag fikk Ospeløvet en falsk tekst. Den var laget av en elev med hjelp av KI. Nesten alt i den var feil. Eleven har bedt vaktmesteren om unnskyldning.» Det sto ikke noe navn. «Skal vi ikke skrive hvem det var?» spurte Vilde. «Hva skulle det vært godt for?» sa Sindre. Vilde tenkte på det. Så lot hun det være.`,
      { gjor: "Be en KI (sammen med en voksen, og med en tjeneste skolen har godkjent) om å skrive fem fakta om hjemstedet ditt. Sjekk hver av dem i en kilde du stoler på. Hvor mange av fem stemte? Har dere ikke tilgang, kan dere bruke teksten til Kristoffer og lage en liste over alt som må sjekkes.", navn: "Fem fakta" }],
      oppg: [
        { grad: 1, sp: "Greit eller ikke greit? a) Du ber en KI om ti ideer til en novelle og skriver den selv. b) Du limer inn dagboka til søsteren din for å få et sammendrag. c) Du leverer et KI-dikt som ditt eget.", svar: "a) Greit, så lenge læreren har sagt at det er lov. b) Ikke greit, det er privat. c) Ikke greit, det er juks." },
        { grad: 2, sp: "Hvorfor kan en språkmodell skrive en setning uten skrivefeil som likevel er helt feil?", linjer: 3, svar: "Den velger ord som pleier å stå sammen. Den vet ikke om det setningen sier, stemmer med virkeligheten." },
        { grad: 3, sp: "Skriv åpningen til Kristoffer på nytt, slik at det lukter av skole: to setninger med noe du bare vet når du har vært der.", linjer: 3, svar: "For eksempel: *I boden henger det en genser ingen har spurt etter siden 2019. Den har fått sin egen krok.*" },
        { grad: 4, sp: "Les intervjuet med Reidar. Hvilket svar er morsomt, og hvilket er alvorlig? Hva gjør det med deg at begge deler står der?", linjer: 5, svar: "For eksempel: Stolene og julegeita er morsomme. «Det gikk jeg med en dag» er alvorlig. Fordi han er morsom først, liker vi ham, og da treffer det harde hardere." },
        { grad: 5, sp: "Redaksjonen skrev ikke at det var Kristoffer. Finn ett argument for og ett mot at navnet burde stått der. Hva ville du ha gjort?", linjer: 6, svar: "For eksempel: *For:* Leserne får vite hvem de ikke kan stole på, og ingen andre blir mistenkt. *Mot:* Han er et barn, han har sagt unnskyld, og et navn i ei avis blir der lenge. Vær Varsom-plakaten sier at man skal ta særlig hensyn til barn." }] }],
  sam: ["**Kildekritikk:** Spør *hvem, hva, når* og *hvorfor*. Sjekk hos minst to kilder som er uavhengige av hverandre.", "Søk med få, presise og **nøytrale** ord. Les trefflista før du åpner noe.", "Den som lager noe, har **opphavsrett**, også når navnet ikke står der. Sitat skal ha hermetegn og kilde.", "Kildeliste: Etternavn, fornavn (årstall). *Tittel*. Forlag.", "I **passiv** kan den som gjør noe, bli borte. Spør: Av hvem?", "En **språkmodell** gjetter hvilket ord som pleier å komme. Den vet ikke om det er sant. Sjekk alltid, og si fra når du har brukt den."] };
/* ---------- Kapittel 5 ---------- */
const T3 = `**Et rom uten lyd**

Skolen vår har en gymsal for dem som må løpe, en scene for dem som vil synes, og en kantine for dem som er sultne. Jeg mener at den også må ha et rom for dem som trenger å være i fred.

For det første er det bråk nesten hele tida. Ospeløvet målte 78 desibel i kantina i forrige uke. Noen får energi av det. Andre har brukt opp sin før tredje time.

For det andre er det bedre å ta en pause *før* man koker over enn etterpå. Fem minutter alene kan redde en hel dag.

Noen vil si at rommet blir et gjemmested for dem som vil slippe matte. Det kan skje. Men den som vil gjemme seg, finner alltid en do. Et rom med ulåst dør og en voksen i nærheten er tryggere enn det.

Rommet finnes alt. Innerst i andre etasje ligger kartrommet, og der har det ikke vært noen på mange år. Det trengs bare tre stoler, ei lampe og en regel.

Regelen er at ingen spør hvorfor du er der.`;
const bygg5 = (l) => `<div style="max-width:500px;margin:0 auto;display:grid;gap:7px">${l.map(([n, t, f]) => `<div style="display:grid;grid-template-columns:112px 1fr;border:2px solid ${f};border-radius:8px;overflow:hidden;text-align:left;background:var(--kort)"><b style="background:color-mix(in srgb,${f} 18%,var(--kort));padding:7px 9px;font-size:14px;line-height:1.25">${escT(n)}</b><span style="padding:7px 11px;font-size:15px;line-height:1.35">${T(t)}</span></div>`).join("")}</div>`;
const bro5 = (a, b, c, f) => ark7(460, 74, r7(4, 12, 150, 42, "var(--kort)", 7, `stroke="var(--ink)" stroke-width="2"`) + r7(306, 12, 150, 42, "var(--kort)", 7, `stroke="var(--ink)" stroke-width="2"`) + p7("M154 34Q230 2 306 34", "none", f, 5) + t7(79, 38, a, { s: 14.5 }) + t7(381, 38, c, { s: 14.5 }) + t7(230, 44, b, { s: 17, f }), `${a} ${b} ${c}`);
const kapittel5 = { navn: "Et rom uten lyd", laer: ["å finne påstand, argumenter, motargument og tilsvar", "å bruke bindeord som viser hvordan tankene henger sammen", "å kjenne igjen usaklige triks og svare på dem", "å bygge videre på det andre sier, og grunngi det du mener", "å skrive en argumenterende tekst som overbeviser"],
  inn: [`Det første Zofia la merke til denne mandagen, var hodetelefonene til Sindre. De var store og svarte, og han hadde dem på hver gang han satte sider. Nå hang ledningen fritt under bordet. Den var ikke koblet til noe.

Hun sa ingenting. Hun tegnet det.`,
    { f: logg([["Mandag 3. mai", "En konvolutt ble lagt i kassa. Den inneholder et leserinnlegg.", "Sindre"], ["Mandag 3. mai", "Jeg fant ut at jeg er ENIG. Det er første gang.", "Vilde"], ["Mandag 3. mai", "Jeg fant et mønster. Uke 14, 16 og 18. Annenhver uke!", "Yusuf"]]) },
    `«Annenhver uke», sa Yusuf. «Og frokost klokka halv ett. Skjønner dere? Han jobber *natt*. Han har fri annenhver uke, og da skriver han.»

«Er ikke han 117 år?» sa Zofia.

«Han kan ha ombestemt seg», sa Yusuf og strøk et tall.`],
  del: [
    { navn: "Hva vil den som skriver?", ferd: ["l7-argument", "s7-argumentasjon"], antall: [1, 0, 1, 0, 1], inn: [
      { les: "Leserinnlegg fra Ingen", av: "Trykt i Ospeløvet nr. 5, onsdag 5. mai", tekst: T3 },
      `Denne gangen er det ikke mellom linjene. Her står det rett ut hva forfatteren vil. En **argumenterende tekst** er skrevet for at du skal bli enig. Den har fire deler, og de har faste navn.`,
      { f: bygg5([["Påstand", "Skolen må ha et rom for dem som trenger å være i fred.", BLAA], ["Argument (begrunnelse)", "Det er bråk nesten hele tida. En pause kan redde en hel dag.", GRONN], ["Motargument", "Rommet kan bli et gjemmested for dem som vil slippe matte.", ROD], ["Tilsvar", "Et rom med ulåst dør og en voksen i nærheten er tryggere enn en do.", LILLA]]), t: "Skjelettet i leserinnlegget" },
      `### Fordi-prøven

En **påstand** er det forfatteren mener. Et **argument** er grunnen. Blander du dem, prøver du å sette *fordi* imellom: *Skolen må ha et stille rom* **fordi** *det er bråk nesten hele tida.* Det som står foran *fordi*, er påstanden. Snur du dem, blir det tull: *Det er bråk hele tida fordi skolen må ha et stille rom.*

### Veiskilt i teksten

Forfattere setter opp små skilt for deg. *Jeg mener, bør* og *må* peker på en påstand. *For det første, dessuten* og *fordi* peker på argumenter. *Noen vil si, men* og *på den andre siden* varsler at det kommer noe som går imot. Ser du skiltene, kan du skumlese en lang tekst og likevel finne skjelettet på et minutt.

### Det modige med motargumenter

Hvorfor skulle du hjelpe motstanderen din ved å skrive ned hva *de* mener? Av to grunner. Leseren har sikkert tenkt det alt, og sier du det først, viser du at du ikke er redd for det. Og så får du svare med en gang. Det svaret heter **tilsvar**.

Et godt tilsvar later ikke som om motargumentet er dumt. Legg merke til de tre ordene i teksten: *Det kan skje.* Ingen innrømmer det. Så kommer *Men*. Når noen er rettferdig mot den andre siden, stoler vi mer på dem.`,
      { eks: "Hvor sterkt er argumentet *Fem minutter alene kan redde en hel dag*? Hvordan kan det bli sterkere?", los: ["Er det en grunn til påstanden? Ja: *Skolen må ha et stille rom fordi* fem minutter alene kan redde en dag.", "Kan det sjekkes? Ikke slik det står. Det er mest en følelse.", "Jeg kan legge til et *eksempel*: «En i klassen min gikk hjem to ganger i mars fordi det ble for mye.»", "Eller en *kilde*: Jeg kan spørre helsesykepleieren hva hun mener, og sitere henne.", "Argumentet før det er sterkere, for der er det et tall: *78 desibel*."] },
      { tab: [["Slags argument", "Eksempel", "Sterkt når"], ["fakta og tall", "78 desibel i kantina", "tallet har en kilde"], ["eksempel", "Broren min fikk hodepine hver dag.", "det ligner på det andre opplever"], ["ekspert", "Legen anbefaler det.", "eksperten kan noe om akkurat dette"], ["følelse", "Tenk deg å aldri få være i fred.", "det kommer sammen med noe annet"]], t: "Fire slags argumenter" },
      { feil: "Mange gjentar påstanden og kaller det et argument: «Vi må ha et stille rom, fordi vi trenger et sted der det er stille.»", rett: "Det sier det samme to ganger. Still spørsmålet *hvorfor?* til din egen setning. «Fordi noen er helt tomme etter to timer i bråk, og da lærer de ingenting i den tredje.» Der kom grunnen." },
      { tenk: "Hva er det siste Ingen skriver, og hvorfor står det alene?", svar: "«Regelen er at ingen spør hvorfor du er der.» Det er den viktigste tanken: Man skal slippe å forklare seg. Når den står alene til slutt, blir den husket. (Den kan også leses på en annen måte, hvis *Ingen* er et navn.)" }],
      oppg: [
        { grad: 1, sp: "Påstand eller argument? Bruk fordi-prøven. a) *Vi bør ha uteskole hver fredag.* b) *Vi blir mer våkne av å være ute.* c) *Bussen må gå oftere.* d) *Tretti elever venter over en halvtime hver dag.*", svar: "a) Påstand. b) Argument. c) Påstand. d) Argument." },
        { grad: 2, sp: "Finn de tre tingene kartrommet trenger, ifølge teksten. Hvorfor virker det lurt å regne dem opp akkurat der?", linjer: 3, svar: "Tre stoler, ei lampe og en regel. Det viser at forslaget er lite og billig. Og de to første er ting, så den siste, *regelen*, kommer som en overraskelse." },
        { grad: 3, sp: "Skriv et motargument til Ingen som han eller hun *ikke* har tenkt på, og et tilsvar.", linjer: 4, svar: "For eksempel: *Noen vil si at de som bruker rommet, blir sett på som rare. Derfor må rommet være for alle, og også brukes av folk som bare vil lese.*" },
        { grad: 4, sp: "Hva slags argument er dette, og hvor sterkt er det? a) *En kjent skuespiller sier at lekser er bra.* b) *Skolen brukte 14 000 kroner på ødelagte sykler i fjor, viser regnskapet.* c) *Tenk på de stakkars plantene.*", linjer: 4, svar: "a) Ekspert, men svakt: En skuespiller kan ikke mer enn andre om lekser. b) Tall med kilde: sterkt. c) Følelse alene: svakt uten fakta." },
        { grad: 5, sp: "Velg noe du er helt *imot*. Skriv det beste argumentet du kan finne *for* det. Hvordan var det å gjøre?", linjer: 6, svar: "For eksempel: Jeg er imot skoleuniform. Det beste argumentet for er at ingen blir vurdert etter hvor dyre klær de har. Det var ubehagelig, for jeg måtte innrømme at det var et poeng der." }] },
    { navn: "Broer mellom setninger", ferd: ["s7-bindeord"], antall: [1, 1, 1, 1, 1], inn: [
      `Sindre skulle sette leserinnlegget. For å få plass strøk han alle de små ordene i en kopi, bare for å se hvordan det ble:

*Det er bråk nesten hele tida. Noen får energi av det. Andre har brukt opp sin. Rommet blir et gjemmested. Det kan skje. Den som vil gjemme seg, finner en do.*

«Det blir kortere», sa Yusuf.

«Det blir en haug», sa Sindre og satte ordene inn igjen.

Alle opplysningene er der, men ingen av dem snakker sammen. Det som mangler, er **bindeord**. De er broer, og hver bro forteller hvordan du kommer fra den ene tanken til den neste.`,
      { f: bro5("Det bråker.", "Derfor", "går jeg ut.", GRONN), t: "Det andre er en følge av det første." },
      { f: bro5("Det bråker.", "Likevel", "blir jeg her.", ROD), t: "Det andre går imot det du venter." },
      `Bytter du bindeord, bytter du mening. De to setningene på sidene kan være de samme. Det er broen som er forskjellig.`,
      { tab: [["Jobben", "Bindeord", "Svarer på"], ["tid", "først, deretter, samtidig, til slutt", "Når?"], ["årsak og følge", "derfor, dermed, av den grunn, som følge av", "Hva førte det til?"], ["motsetning", "men, likevel, derimot, imidlertid, på den andre siden", "Hva taler imot?"], ["tillegg", "dessuten, i tillegg, også, for det andre", "Hva mer?"], ["oppsummering", "kort sagt, alt i alt, altså", "Hva er poenget?"]], t: "Fem jobber" },
      { eks: "Sett inn bindeord: *Kartrommet har stått tomt i mange år. ___ er det fullt av gamle kart. ___ kan vi ikke bare flytte inn. ___ er det mulig å rydde det på én dag.*", los: ["Mellom 1 og 2: Tomt, men fullt av kart. Det er enten en motsetning eller et tillegg. *Samtidig* viser at begge deler er sant.", "Mellom 2 og 3: Kartene er *grunnen* til at vi ikke kan flytte inn. Årsak og følge: *Derfor*.", "Mellom 3 og 4: Nå snur det. Problemet kan løses. Motsetning: *Likevel*.", "Svar: *Samtidig er det fullt av gamle kart. Derfor kan vi ikke bare flytte inn. Likevel er det mulig å rydde det på én dag.*"] },
      `Legg merke til hva som skjer med ordstillingen. Når bindeordet står først, kommer *verbet* rett etterpå: *Derfor **kan** vi …*, ikke *Derfor vi kan …*. Det er den samme regelen som med leddsetninger først: Verbet vil stå på plass nummer to.

### Den usynlige broen

Du kan også binde sammen uten bindeord, ved å **peke tilbake**. *Zofia tegnet rommet. **Tegningen** hang på veggen dagen etter. **Den** viste tre stoler.* *Tegningen* peker tilbake på det Zofia tegnet, og *den* peker tilbake på tegningen. Hadde hver setning begynt med *Zofias tegning av rommet*, ville du ha gitt opp.`,
      { feil: "Mange bruker *og så* til alt: «Vi gikk ned, og så så vi kassa, og så var den tom, og så gikk vi opp.»", rett: "*Og så* sier bare at noe kom etterpå. Finn ut hva sammenhengen egentlig er: «Vi gikk ned for å se i kassa. Den var *imidlertid* tom, og *derfor* gikk vi opp igjen.»" },
      { regel: "Ikke bruk bindeord i hver setning. Da blir broene flere enn veiene. Sett dem der leseren kan gå feil: når du skifter tema, når du snur, og når du trekker en slutning.", navn: "Passe mange broer" }],
      oppg: [
        { grad: 1, sp: "Velg bindeord: *likevel, derfor, dessuten*. a) Det var stengt. ___ måtte vi gå hjem. b) Det var stengt. ___ banket hun på. c) Det var stengt. ___ regnet det.", svar: "a) Derfor. b) Likevel. c) Dessuten." },
        { grad: 2, sp: "Fullfør på to måter: *Zofia hadde aldri skrevet noe før. Derfor …* og *Zofia hadde aldri skrevet noe før. Likevel …*", linjer: 3, svar: "For eksempel: Derfor ba hun Inga om hjelp. / Likevel ble føljetongen hennes det mest leste i avisa." },
        { grad: 3, sp: "Skriv om uten *og så*: *Vi hengte opp kassa, og så lo alle, og så kom det et brev, og så sluttet de å le, og så skrev vi avis.*", linjer: 4, svar: "For eksempel: *Da vi hengte opp kassa, lo alle. Noen dager senere kom det imidlertid et brev. Dermed sluttet de å le, og vi kunne skrive avis.*" },
        { grad: 4, sp: "I en tekst på ti setninger står det *derfor* fem ganger. Hva kan være galt? Skriv tre andre måter å vise årsak og følge på.", linjer: 4, svar: "For eksempel: Det blir ensformig, og kanskje er det ikke følger alle sammen. Andre måter: *dermed*, *av den grunn*, *siden det regnet*, eller å snu: *Grunnen er at …*" },
        { grad: 5, sp: "Skriv en tekst på seks setninger om morgenen din der du bruker *ett* bindeord fra hver av de fem jobbene. Stryk så de to som trengs minst. Hvilke ble igjen?", linjer: 7, svar: "For eksempel ble *likevel* og *derfor* igjen, fordi de viser noe leseren ikke kan gjette. *Deretter* kunne strykes, for rekkefølgen er tydelig uten." }] },
    { navn: "Elevrådet er uenig", ferd: ["l7-debatt", "s7-diskusjon"], antall: [0, 1, 1, 1, 1], inn: [
      `Vilde klarte ikke å vente på trykkeriet. Mandag etter skolen hengte hun leserinnlegget på døra til kantina, og tirsdag morgen lå det ni svar i kassa. Yusuf la dem i to bunker.`,
      { les: "Fra den ene bunken", av: "Innsendt til avisa", tekst: `**Vi trenger kartrommet til noe annet**

Jeg er enig i at noen trenger ro. Men kartrommet har ikke vindu og nesten ikke luft. Jeg mener det passer dårlig for folk og godt til ski. Kan vi bruke det lille grupperommet ved biblioteket i stedet?
*Bakke, gymlærer*` },
      { les: "Fra den andre bunken", av: "Innsendt til avisa", tekst: `**Haha**

Stille rom er for babyer. Den som skrev det der, er sikkert en som ikke har venner. ALLE på skolen synes det er teit. Skal vi kanskje ha vuggesang i timene også??
*En som tør å si det*` },
      `Begge er uenige med Ingen. Bare den ene er **saklig**: Han snakker om *saken*, gir grunner og foreslår noe annet. Den andre er **usaklig**. I hele innlegget finnes det ikke en eneste grunn. Men det finnes tre triks, og de er så vanlige at de har navn.`,
      { tab: [["Trikset", "I teksten", "Hvorfor det ikke holder"], ["**personangrep**", "«en som ikke har venner»", "Et argument er like godt uansett hvem som sier det."], ["**«alle mener det»**", "«ALLE på skolen synes det er teit»", "Mange kan ta feil samtidig. Og har noen spurt alle?"], ["**stråmann**", "«vuggesang i timene»", "Det har ingen foreslått. Han lager en dum utgave av forslaget og slår den ned."]], t: "Tre triks" },
      `«Skal vi trykke den?» spurte Inga.

«Nei», sa Magnhild. «Å seie nei til hets er ikkje å seie nei til usemje.» Bakkes innlegg kom på trykk. Det andre fikk forfatteren tilbake med en lapp: *Skriv en grunn, så trykker vi den.*

### I møtet

Tirsdag tok elevrådet opp saken. Inga skrev referat:`,
      ...[0, 3].map(i => ({ f: chat7([["Amina", "Jeg synes vi skal prøve. Søsteren min i fjerde gråter på do fordi det er det eneste stedet hun får være i fred."], ["Jonatan", "Men hvem skal passe på at det er stille der?"], ["Amina", "Godt spørsmål. Kanskje det kan være ved siden av biblioteket, som Bakke sa?"], ["Kristoffer", "Så du mener at det viktigste er at det er en voksen i nærheten?"], ["Amina", "Ja, akkurat."], ["Kristoffer", "Da er jeg med. Men jeg synes det bør hete noe annet enn «stille rom». Det høres ut som en straff."]], i, i + 3), t: i ? "Fra referatet, tirsdag 4. mai" : undefined })),
      `Se hvor mye som skjer på seks replikker. En god diskusjon er ikke en duell. Den er mer som å bære en sofa opp ei trapp: Dere står i hver deres ende, og begge må si fra hvor de er.

Amina begynner med å si hva hun mener, og gir **en grunn** med en gang. Hadde hun sagt «fordi det er best sånn», ville ingen hatt noe å svare på. Jonatan sier verken ja eller nei. Han *spør*, og spørsmålet gjør forslaget bedre, for nå må noen tenke på hvem som skal være der. Kristoffer gjør noe av det vanskeligste som finnes: Han sier det den andre mente, med sine egne ord, før han kommer med sitt eget. Da vet Amina at han har hørt henne. Først *da* foreslår han en endring, og også den har en grunn: Navnet høres ut som en straff.

Ingen av dem fikk viljen sin akkurat slik de hadde tenkt. Forslaget ble likevel bedre enn det var da møtet startet.`,
      { regel: `- **Bygg videre:** «Ja, og da kunne vi også …»
- **Spør:** «Hvem skal …?» «Hva mener du med …?»
- **Vær saklig uenig:** «Jeg ser det annerledes, for …»
- **Si det tilbake først:** «Så du mener at …?»`, navn: "Fire gode trekk" },
      { eks: "Noen sier: *«Du vil bare ha et stille rom fordi du er lat.»* Hvordan svarer du?", los: ["Hva er trikset? *Personangrep*. Det handler om meg, ikke om rommet.", "Går jeg løs på den andre, handler resten av samtalen om hvem som er latest.", "Jeg kan gjenta det jeg faktisk sa, og gå tilbake til saken: *«Jeg foreslo et rom for dem som trenger en pause fra bråket. Er du uenig i at det bråker?»*", "Nå må den andre svare på saken eller tie. Begge deler er fint."] },
      { feil: "Mange tror at den som snakker høyest, eller får flest til å le, har vunnet diskusjonen.", rett: "Spør i stedet: Hvem hadde de beste *grunnene*? Og vet alle litt mer nå enn før? Å si «jeg har skiftet mening» er ikke å tape. Det er å ha hørt etter." },
      { gjor: "Diskuter i grupper på fire: *Bør skolen ha et stille rom?* Ingen får si sin egen mening før han eller hun har gjentatt det den forrige sa, og den forrige har svart «ja, det var det jeg mente». Ta tida. Hvor lenge varte det før noen glemte regelen?", navn: "Si det tilbake" }],
      oppg: [
        { grad: 1, sp: "Saklig eller usaklig? a) *Forslaget er dyrt. Hvem skal betale?* b) *Du sier det bare fordi du går i 5. klasse.* c) *Jeg er uenig, for rommet mangler vindu.* d) *Alle normale folk er enige med meg.*", svar: "a) Saklig. b) Usaklig. c) Saklig. d) Usaklig." },
        { grad: 2, sp: "Hvilket triks er det? a) *Vil du ha mindre lekser? Så du vil at ingen skal lære noe!* b) *Du kan jo ikke engang sykle, så hva vet du om sykkelstier?* c) *Det er det ingen som er enig i.*", svar: "a) Stråmann. b) Personangrep. c) «Alle mener det» (her: at ingen er enig)." },
        { grad: 3, sp: "Finn i referatet: a) én som stiller et spørsmål, b) én som sier det tilbake, c) én som bygger videre på det en annen har sagt.", svar: "a) Jonatan. b) Kristoffer («Så du mener at …?»). c) Amina (hun tar opp det Bakke foreslo)." },
        { grad: 4, sp: "Skriv et saklig motinnlegg på 40–60 ord mot et forslag du egentlig liker. Bruk én grunn og foreslå noe annet.", linjer: 6, svar: "For eksempel: *Jeg er for lengre friminutt, men ikke i desember. Da er det mørkt og glatt, og vi blir stående i gangen og bråke. Jeg foreslår at vi heller får ti minutter ekstra fra mars til oktober.*" },
        { grad: 5, sp: "Gjør om «Haha» til et saklig innlegg som fortsatt er *imot* stille rom. Behold det som kunne vært et poeng, og gi det en grunn.", linjer: 7, svar: "For eksempel: *Jeg er skeptisk til et stille rom. Jeg er redd for at de som går dit, blir lagt merke til og føler seg enda mer alene. Kan vi heller ha ett stille friminutt i uka for alle?*" }] },
    { navn: "Nå er det din tur", ferd: ["s7-skriv"], antall: [1, 0, 0, 1, 0], inn: [
      `De fleste aviser har en **leder**. Det er teksten der avisa selv sier hva den mener. Vilde hadde gledet seg til dette siden hun var åtte.

Først skrev hun i ett strekk. Det ble to sider og elleve utropstegn. Så la hun det bort, tok et tomt ark og gjorde det Magnhild hadde bedt om i utgangspunktet: *en plan.*`,
      { f: F.ark("**Påstand:** Elevene bør bestemme skolematen én dag i uka.\n\n**Grunn 1:** Mye mat blir kastet. (Reidar veide: 9 kg på fredag.)\n\n**Grunn 2:** Vi lærer å planlegge og å bli enige.\n\n**Motargument:** Da blir det pizza hver gang.\n\n**Tilsvar:** Kjøkkenet setter opp fem retter som er sunne nok, og vi velger én av dem.\n\n**Siste setning:** Vi har spist det dere bestemte i sju år.", { tittel: "Planen til Vilde", farge: "gul" }) },
      { regel: `1. **Første avsnitt:** påstanden, klart og tidlig.
2. **Midten:** én grunn i hvert avsnitt, med eksempel, tall eller kilde.
3. **Så:** det sterkeste motargumentet, og tilsvaret ditt.
4. **Slutten:** det viktigste en gang til med nye ord. Slutt med en setning som blir sittende.`, navn: "Oppskriften" },
      { les: "Slipp oss til i kantina", av: "Leder i Ospeløvet", tekst: `Elevene bør få bestemme skolematen én dag i uka.

For det første blir det kastet for mye mat. Forrige fredag veide vaktmesteren avfallet i kantina. Det var 9 kilo, og det meste var fiskegrateng. Mat vi har valgt selv, er det større sjanse for at vi spiser.

Dessuten lærer vi noe. Fire hundre mennesker som skal bli enige om én middag, må både høre på hverandre og tåle å tape.

Noen vil innvende at det blir pizza hver gang. Men vi ber ikke om å få velge fritt. Kjøkkenet kan sette opp fem retter som er sunne nok, og så stemmer vi over dem.

Vi har spist det dere bestemte, i sju år. La oss få velge på torsdager.` },
      { eks: "Hva har Vilde gjort godt, og hva kan bli bedre?", los: ["Påstanden står i første setning. Leseren slipper å lete.", "Hver grunn har sitt eget avsnitt og sitt eget bindeord: *For det første, Dessuten*. Tallet 9 kilo har en kilde: vaktmesteren.", "Motargumentet er det folk faktisk kommer til å si. Tilsvaret løser problemet i stedet for å le av det.", "Bedre: «er det større sjanse for at vi spiser» er bare noe hun tror. Hun kunne ha spurt en skole som har prøvd det."] },
      `### Les som en motstander

Når du er ferdig, leser du teksten en gang til og later som om du er **uenig**. Hvor ville du ha avbrutt? Hvor ville du ha sagt «det kan du ikke vite»? Akkurat der må du skrive om. Be gjerne en som *er* uenig, om å gjøre det for deg. De er de beste leserne du kan få, for de sover aldri.

Pass også på **tonen**. Et utropstegn er som å slå neven i bordet. Første gang hopper folk. Femte gang ser de på neven.`,
      { feil: "Mange starter langt unna: «Hei, jeg heter Vilde, og jeg skal skrive om skolemat. Skolemat har fantes lenge.»", rett: "Leseren bestemmer seg i løpet av de første linjene. Begynn med påstanden, eller med en liten scene som gjør leseren nysgjerrig: «På fredag kastet vi 9 kilo fiskegrateng.»" },
      `Onsdag 5. mai kom nr. 5 ut, dagen før en fridag. Uka etter åpnet skolen det lille rommet ved biblioteket på prøve. Der sto det tre stoler og ei lampe. På døra hang det et skilt Zofia hadde tegnet. Det sto ingenting på det. Det var en tegning av en ledning som ikke var koblet til noe.`,
      { f: vegg([["Kommer i uke 14, 16 og 18. **Annenhver uke!**"], ["Jobber natt? Frokost 12.30.", "#cfe5f0"], ["117 år?", "#f6cfc4", 1], ["Reidar? Nei. Han har 41 stoler og et alibi.", "#d6e6b8", 1], ["Vet at kartrommet har stått tomt."], ["Bryr seg om dem som vil være i fred.", "#f0dcf5"]]), t: "Veggen etter nr. 5" }],
      oppg: [
        { grad: 1, sp: "Sett delene i rekkefølge: *tilsvar · avslutning · påstand · begrunnelser · motargument*", svar: "Påstand, begrunnelser, motargument, tilsvar, avslutning." },
        { grad: 2, sp: "Skriv to ulike åpninger til et leserinnlegg om at bussen må gå oftere. Den ene skal starte med påstanden, den andre med en liten scene.", linjer: 5, svar: "For eksempel: *Buss 12 må gå hvert kvarter.* / *Klokka 15.04 står tretti elever og ser baklysene på bussen. Den neste går 15.41.*" },
        { grad: 3, sp: "Lag en plan slik Vilde gjorde, med påstand, to grunner, motargument, tilsvar og siste setning. Velg en sak du bryr deg om.", linjer: 8, svar: "Sjekk planen med fordi-prøven: påstand + *fordi* + grunn skal gi mening. Tilsvaret skal svare på akkurat det motargumentet du skrev." },
        { grad: 4, sp: "Skriv hele teksten etter planen din, 150–200 ord, på tastatur. Bruk minst fire bindeord med ulike jobber. Les den så høyt som en motstander, og rett minst to steder.", svar: "Sjekkliste: Kommer påstanden tidlig? Har hvert avsnitt én grunn? Er motargumentet ekte? Er det høyst ett utropstegn? Blir siste setning husket?" },
        { grad: 5, sp: "Bytt tekst med en som er uenig. Skriv et svar på 80–100 ord der du er enig i én ting og uenig i resten. Bruk *På den ene siden* og *På den andre siden*.", linjer: 9, svar: "For eksempel: *På den ene siden har du rett i at bussen ofte er full. På den andre siden koster en ny buss mye, og de pengene må tas fra noe annet. Jeg mener derfor at …*" }] }],
  sam: ["En argumenterende tekst har **påstand, argumenter, motargument** og **tilsvar**. Bruk fordi-prøven.", "**Bindeord** er broer. *Derfor* viser følge, *likevel* viser motsetning.", "**Usaklige triks:** personangrep, «alle mener det» og stråmann. Gå tilbake til saken.", "I en god diskusjon bygger du videre, spør, sier det tilbake og er saklig uenig.", "Skriv påstanden tidlig, gi hver grunn sitt avsnitt, og slutt med en setning som blir husket."] };
BOKER["norsk-7"].mer = [...(BOKER["norsk-7"].mer || []), () => [kapittel4, kapittel5]];
}
