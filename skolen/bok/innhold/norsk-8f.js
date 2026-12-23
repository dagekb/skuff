/* Norsk 8, kapittel 6: nynorsk. Lese sakprosa, pronomen, substantiv, svake og sterke verb, adjektiv. Se norsk-8.js for rammen rundt.
   All nynorsk er slått opp i Nynorskordboka (ordbokene.no). nn() merker nynorsk tekst for kontrollen. */
{
const { NATT, AMB, GUL8, ROD8, BLA8, GRO8, LIL8, ORA8, GRA8, PAP8, BLK8, nn, p8, r8, c8, t8, ark8, skilt8, boks8, rapport, ramme8, merk8, setn8, lapper8 } = BOKER["norsk-8"].v;

const NATTMORK = nn(`Spør du nokon kvifor natta er mørk, er svaret lett: Sola er på den andre sida av jorda. Men det svaret held ikkje heilt. Sola er ei stjerne, og ho er langt frå åleine. Himmelen er full av stjerner. Kvifor lyser ikkje dei opp natta?

Du kan seie at dei er for langt borte. Då gløymer du at det er svært mange av dei. Tenk deg at du står midt i ein stor skog. Ser du mellom dei næraste trea, ser du nye tre bak dei, og bak dei igjen er det fleire. Er skogen stor nok, endar blikket alltid på ein stamme, same kva veg du ser.

Slik burde det òg vere med stjernene. Var verdsrommet uendeleg stort, uendeleg gammalt og fullt av stjerner, måtte blikket til slutt treffe ei stjerne i kvar einaste retning. Då ville heile himmelen vere like lys som overflata på sola, både dag og natt.

Denne gåta har fått namn etter den tyske legen og astronomen Heinrich Olbers, som skreiv om ho i 1823. Han var ikkje den første som lurte. Johannes Kepler hadde tenkt på det same meir enn to hundre år før.

### Lyset som ikkje er framme

Ein viktig del av svaret ligg i tida. Lyset er raskt, men det treng tid på reisa. Universet er om lag 13,8 milliardar år gammalt. Lyset frå dei fjernaste stjernene har difor ikkje rokke fram til oss. Vi ser berre ein liten del av skogen.

Dessutan veks universet. Avstandane mellom galaksane aukar, og lyset som er på veg mellom dei, blir strekt ut. Noko av det er til slutt så strekt at auga våre ikkje kan sjå det.

Natta er altså ikkje mørk berre fordi sola er borte. Ho er mørk fordi universet ikkje alltid har vore til.

### Mørket som forsvinn

I byane er natta likevel sjeldan heilt mørk. Lys frå gatelykter, skilt og vindauge treffer skyer og støv i lufta og blir kasta ned att. Det kallar vi lysforureining. Frå torget i ein by kan du kanskje sjå nokre titals stjerner. Der det ikkje finst lys, til dømes på fjellet, kan du sjå fleire tusen.

Vil du prøve, må du gi auga om lag tjue minutt til å venje seg til mørket. Eitt blikk på telefonen er nok til at dei må byrje på nytt.`);

// Oversikten i sammendraget: alle mønstrene fra kapitlet samlet på én side. Høyst fire kolonner, så den får plass på mobil
const OVERSIKT = `<div style="width:100%;max-height:none">${[
  ["Pronomen", [["", "Den som gjør noe", "Den det gjelder", "Den som eier"], ["jeg", "eg", "meg", "min"], ["han", "han", "han", "hans"], ["hun", "ho", "henne / ho", "hennar"], ["vi", "vi / me", "oss", "vår"], ["dere", "de / dokker", "dykk / dokker", "dykkar / dokkar"], ["de", "dei", "dei", "deira"]]],
  ["Substantiv", [["Én", "Den, det", "Flere", "Alle de"], ["ein buss", "bussen", "bussar", "bussane"], ["ei jakke", "jakka", "jakker", "jakkene"], ["ei øving", "øvinga", "øvingar", "øvingane"], ["eit brev", "brevet", "brev", "breva"]]],
  ["Verb", [["Infinitiv", "Nå", "I går", "Har …"], ["å opne", "opnar", "opna", "opna"], ["å kjøpe", "kjøper", "kjøpte", "kjøpt"], ["å køyre", "køyrer", "køyrde", "køyrt"], ["å spørje", "spør", "spurde", "spurt"], ["å skrive", "skriv", "skreiv", "skrive"]]]
].map(([navn, rader], n) => `<h5 style="margin:.9em 0 .3em">${navn}</h5><table class="b-tab" style="width:100%;margin:0;font-size:.86em;table-layout:fixed">${rader.map((r, i) => `<tr>${r.map((c, j) => i ? `<td style="padding-right:${j < 3 ? .3 : 0}em">${T(n || j ? nn(c) : c)}</td>` : `<th style="padding-right:${j < 3 ? .3 : 0}em">${T(c)}</th>`).join("")}</tr>`).join("")}</table>`).join("")}</div>`;

const GLOYMT = nn(`28 hanskar. 31 vottar. Ingen av dei er like.
11 paraplyar.
4 jakker. Den eine har namn i kragen. Ingen med det namnet har meldt seg.
6 bøker. Eg har lese fem.
2 par krykkjer. Dei gjekk altså heim utan.
3 sekkar. Éin er min.
1 brureslør.
1 tuba.
1 teikning av ein buss. Det er ikkje denne bussen. Denne har fleire vindauge.
2 brev. Dei er ikkje opna.
17 nøklar. Det tenkjer eg på av og til. Sytten dører.`);

const KVELDEN = nn(`Eg vaknar klokka fire. Kona mi arbeider om dagen, så vi møtest i gangen. Ho fortel kva som har hendt på jobben, og eg høyrer etter. Så lagar eg kaffi og smør sju skiver. Eg kontrollerer lysa, dørene og dekka. Eg vaskar frontruta, for ingen andre gjer det. Halv elleve køyrer eg fram til Kaia. Eg opnar døra før nokon har spurt. Det kostar ingenting. Dette er alt. Eg tel tolv setningar. Halvard bad om ti.`);

const INTERVJU = nn(`Det er seks minutt pause på Vendeplassen, og eg har fått alle seks. Oddgeir Hjelle (62) slår av motoren og lyset. Så er det mørkt.

**Kor lenge har du køyrt N8?**

«Nitten år. Før det køyrde eg skulebuss. Der var det meir bråk.»

**Kva gjer du når du ikkje køyrer?**

«Søv.»

**Når byrja du å skrive?**

«Eg skriv ikkje.»

Oddgeir har levert vaktrapport kvar einaste natt i nitten år. Det blir 1976 rapportar, seier Jakob, som har rekna. Dei ligg i permar på eit kontor i Havnegata.

**Kven les rapportane?**

«Ingen. Det er det som er så fint med dei.»

**Men i august hengde du opp ein av dei i ei ramme.**

«Eg skulle berre sjå om ramma var heil.»

**Er det sant?**

«Nei.»

**Kven er den raraste passasjeren du har hatt?**

«Det finst ikkje rare passasjerar. Det finst passasjerar klokka to om dagen og passasjerar klokka to om natta. Det er dei same folka.»

**Høyrer du på musikk når du køyrer?**

«Eg høyrer på motoren. Han fekk ein ny lyd i oktober. Eg har skrive om det i rapporten.»

**Du sa nettopp at du ikkje skriv.**

«Eg har notert det.»

Han skrur koppen av termosen. Kaffien er frå i går. Eg veit det, for det står i rapporten.

**Kva er det vanskelegaste med å køyre om natta?**

Han tenkjer så lenge at eg får tid til å sjå tre stjerner. Det er to minutt att.

«Dei som ikkje vil av», seier han til slutt. «Dei som sit til endestoppet og seier at dei har sovna. Dei har ikkje sove. Eg ser det i spegelen.»

**Kva gjer du då?**

«Eg seier at eg skal same vegen tilbake. Så køyrer eg.»

**Skriv du det i rapporten?**

«Nei.»

**Kvifor ikkje?**

«Rapporten er det som har hendt. Det andre er det nokon har fortalt meg. Det er ikkje mitt.»

Eg skriv det ned. Så spør eg om eg har lov, og han nikkar.

**Du har skrive nynorsk heile livet, også her, der nesten ingen andre gjer det. Har du aldri tenkt på å byte?**

«Til kva då?»

**Til det alle andre skriv.**

«Eg har køyrt i denne byen i nitten år», seier Oddgeir, «og aldri har nokon spurt om eg kan køyre på ein annan måte. Dei ser at bussen kjem fram.»

Han startar motoren. Det er eit halvt minutt att.

**Siste spørsmål: Kven skal køyre N8 etter deg?**

«Det må du spørje fylkestinget om.»

Han slår på lyset, og vi myser, begge to. Eg rakk ikkje å spørje om badehettene.`);

/* Endelsene i de tre kjønnene, med farge */
const boy8 = () => { const e = (s, a, f) => `<span>${s}</span><b style="color:${f}">${a}</b>`; const rad = (g, f, l) => `<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:4px;border-left:7px solid ${f};padding:7px 0 7px 12px;margin:0 0 8px;background:color-mix(in srgb,${f} 9%,var(--kort))">${l.map(([a, b]) => `<span>${e(a, b, `color-mix(in srgb,${f} 78%,var(--ink))`)}</span>`).join("")}</div>`; return `<div style="max-width:560px;margin:0 auto;text-align:left;font-size:1.06em">${rad("m", BLA8, [["ein hanske", ""], ["hansk", "en"], ["hansk", "ar"], ["hansk", "ane"]])}${rad("f", ROD8, [["ei jakke", ""], ["jakk", "a"], ["jakk", "er"], ["jakk", "ene"]])}${rad("n", GRO8, [["eit brev", ""], ["brev", "et"], ["brev", ""], ["brev", "a"]])}</div>`; };

const kapittel6 = { navn: "Vaktrapport", f: skilt8(6), laer: ["å lese nynorsk sakprosa uten å oversette ord for ord", "å bruke pronomen og spørreord på nynorsk", "å bøye substantiv, verb og adjektiv på nynorsk", "å slå opp i Nynorskordboka når du er i tvil"],
  inn: [`Oddgeir skriver nynorsk. Det gjør også omtrent hver niende elev i norsk grunnskole (2025), mange kommuner, en del av programmene i NRK og Jon Fosse, som fikk Nobelprisen i litteratur i 2023. Nynorsk og bokmål er to måter å skrive det samme språket på, og på skolen skal du lære å lese og skrive begge.

Har du bokmål som hovedmål, har du til nå mest lest nynorsk. I dette kapitlet begynner du å skrive det. Kapitlet handler om **ordene**: hvilke som er annerledes, og hvordan de bøyes. Hele tekster kommer i kapittel 9.

Begynn med å lese denne rapporten. Hvor mange ord må du stoppe ved?`,
    { f: rapport("Natt til laurdag 6. november 2027", [["22.46", "Torget. Ein mann song heile vegen. Han fekk applaus."], ["23.03", "Steinåsen. Ei dame skreik. Det var ein edderkopp."], ["00.13", "Steinåsen. Edderkoppen sat i sete 7. Ingen ville sitje i 6 eller 8."], ["00.22", "Kyrkjebakken. Ein liten gut bar han ut. Han hadde funne ei eske."], ["01.10", "Industrivegen. Bakaren sov. Eg vekte han."], ["01.55", "Kaia. Bussen er tom. Eg såg etter i setet likevel."]], "Eg er ikkje redd for edderkoppar. Eg nemner det berre."), t: "Alt i rapporten er vanlige ord. Mange av dem får du bruk for i dette kapitlet." }],
  del: [
    { navn: "Kvifor er natta mørk?", ferd: ["l8-nynorsk"], km: "KM14193 KM14201", inn: [
      `På Vendeplassen slår Oddgeir av lyset i de seks minuttene pausen varer. En gang spurte et barn hvorfor det er mørkt om natta. Han svarte at det måtte han undersøke. Den neste fredagen lå denne teksten på dashbordet.`,
      { les: "Kvifor er natta mørk?", av: "Fagtekst", tekst: NATTMORK },
      `### Ikke oversett ord for ord

Den som er uvant med å lese nynorsk, gjør ofte en av to ting: stopper ved hvert ukjente ord eller gir opp. Begge deler går langsomt. Bruk heller lesestrategiene du kan. Se på mellomtitlene, les den første setningen i hvert avsnitt, og finn poenget. Så går du tilbake til det du ikke skjønte.

Du kan mer enn du tror. *Skog, stjerne, natt* er like. *Avstandar, blikket, reisa* ser nesten like ut. Igjen står noen få små ord, og de er til gjengjeld med i alle tekster.

### Veiviserne

Noen småord viser hvor teksten er på vei. De heter **bindeord**, og kan du dem, kan du følge en resonnerende tekst selv om du mangler et ord her og der:`,
      { tab: [["Nynorsk", "Bokmål", "Dette kommer nå"], ["difor / derfor", "derfor", "en følge"], ["fordi, av di", "fordi", "en grunn"], ["likevel", "likevel", "noe uventet"], ["dessutan", "dessuten", "ett argument til"], ["til dømes", "for eksempel", "et eksempel"], ["altså", "altså", "konklusjonen"], ["derimot", "derimot", "en motsetning"]] },
      { f: F.flyt(["Lyset treng tid. Universet er 13,8 milliardar år.", "**difor**", "Lyset frå dei fjernaste stjernene har ikkje rokke fram."]), t: "Dekk til alt unntatt bindeordet. Du vet fortsatt at det neste er en følge av det forrige." },
      `### Ord det er verd å kunne

*Berre* (bare), *mykje* (mye), *noko* (noe), *nokon* (noen), *nokre* (noen få), *kvar* (hver, hvor), *same kva* (samme hva), *auge* (øye), *veg* (vei), *øydeleggje* (ødelegge), *om lag* (omtrent), *å byrje* (å begynne).

Verb på **-ast** betyr ofte at noe blir gjort: *skal byggjast* = skal bygges, *må lesast* = må leses.`,
      { eks: "Hva er hovedpoenget i avsnittet som begynner «Ein viktig del av svaret ligg i tida»? Svar med én setning på bokmål.", los: ["Les første setning: Svaret har med **tid** å gjøre.", "Finn bindeordet: *difor*. Det som står før, er grunnen. Det som står etter, er følgen.", "Grunn: Lyset bruker tid, og universet har en alder. Følge: Lyset fra de fjerneste stjernene har ikke kommet fram.", "Med egne ord: «Vi ser ikke alle stjernene, fordi universet ikke har vært til lenge nok til at lyset fra dem har nådd oss.» Ordet *rokke* trengte du ikke slå opp."] },
      { feil: "*Kvar* betyr «hver», så «Kvar er stjernene?» må bety «Hver er stjernene?»", rett: "«Kvar er stjernene?» betyr «Hvor er stjernene?»\n\n*Kvar* kan bety både *hver* og *hvor*. Setningen viser hvilken: *kvar natt* (hver natt), *Kvar bur du?* (Hvor bor du?)." },
      { regel: "1. Les hele avsnittet før du stopper.\n2. Finn bindeordene. De viser hvordan setningene henger sammen.\n3. Si poenget på din egen målform.\n4. Slå opp de ordene du *fortsatt* trenger, på ordbokene.no.", navn: "Slik leser du nynorsk sakprosa" },
      { visste: "Lysforurensning kan måles. Dyr merker den også: Trekkfugler som flyr om natta, kan bli trukket mot sterkt lys og komme ut av kurs." },
      { tenk: "Teksten bruker en skog for å forklare noe om stjerner. Hva i bildet svarer til trærne, til blikket og til at skogen er «stor nok»? Hvor slutter bildet å passe?", svar: "Trærne er stjernene. Blikket er siktlinja ut i rommet. «Stor nok» svarer til et uendelig univers. Bildet slutter å passe når vi kommer til tida: Trær ser du med en gang, men lyset fra stjernene bruker så lang tid at noe av det ikke er framme." }
    ], oppg: [
      { grad: 1, sp: "Hva betyr ordene på bokmål?\na) ikkje\nb) berre\nc) mykje\nd) til dømes\ne) kvifor", svar: "a) ikke b) bare c) mye d) for eksempel e) hvorfor" },
      { grad: 2, sp: "Svar på bokmål med én setning hver:\na) Hva heter gåten, og hvorfor?\nb) Hvor gammelt er universet?\nc) Hva må du gjøre for å se flest mulig stjerner?", svar: "a) Den har navn etter Heinrich Olbers, som skrev om den i 1823. (Det kalles ofte Olbers’ paradoks.) b) Omtrent 13,8 milliarder år. c) Dra dit det er mørkt, for eksempel på fjellet, vente omtrent tjue minutter og la være å se på telefonen." },
      { grad: 3, sp: "Finn fire bindeord i teksten. Skriv for hvert av dem hvilke to ting det binder sammen.", svar: "For eksempel: *Men* det svaret held ikkje (svaret mot innvendingen). *difor* (universet har en alder, og lyset er ikke framme). *Dessutan* veks universet (en grunn til). *altså* (konklusjonen). *likevel* (natta er mørk, men i byene er den ikke det). *til dømes* (steder uten lys, fjellet)." },
      { grad: 4, sp: "Skriv et sammendrag av teksten på bokmål. Høyst 80 ord. Ta med gåten, de to forklaringene og ett råd.", svar: "Et godt sammendrag sier at det burde vært lyst i alle retninger hvis universet var uendelig og alltid hadde vært der, at lyset fra de fjerneste stjernene ikke har rukket fram, at universet utvider seg og strekker lyset, og at man må bort fra byen og vente i omtrent tjue minutter. Skogen kan utelates, for den er en forklaring og ikke et poeng." },
      { grad: 5, sp: "Hvem passer teksten for? Vurder den som fagtekst: Finn ett sted der den forklarer godt, ett der den burde ha forklart mer, og si om sammenligningen med skogen hjelper. Skriv åtte–ti setninger.", svar: "For eksempel: Skogen gjør en vanskelig tanke lett å se for seg. Det med at lyset «blir strekt ut», burde vært forklart bedre, for ikke alle vet hva det vil si. Et tall, som 13,8 milliarder, sier lite uten noe å sammenligne med. Vurderingen skal vise til steder i teksten." }
    ], antall: [0, 0, 1, 0, 0] },
    { navn: "Eg, ho, dei og de", ferd: ["s8-nynorsk-pronomen"], km: "KM14191", inn: [
      `Live har en venninne i Fyresdal som heter Torunn. De skriver til hverandre nesten hver dag. Denne samtalen viste hun til Halvard, fordi han hadde sagt at pronomen er kjedelige:`,
      { f: F.chat([["Torunn", nn("Kven er dei du sit saman med no?")], ["Live", nn("Emine, Jakob og Dawit. Dei er greie.")], ["Torunn", nn("Kva gjer de?")], ["Live", nn("Vi skriv. Vi hengjer opp ting i ein buss.")], ["Torunn", nn("Skriv du bokmål til dei?")], ["Live", nn("Ja. Dei veit ikkje noko om det.")], ["Torunn", nn("Kvifor ikkje?")], ["Live", nn("Eg veit ikkje. Korleis går det med hunden dykkar?")]]), t: "Trykt med lov fra begge to." },
      `På åtte korte meldinger er det brukt *kven, kva, kvifor, korleis, eg, du, vi, de, dei* og *dykkar*. Det er grunnen til å lære pronomenene først. De er blant de vanligste ordene i språket, og kan du dem, ser teksten din ut som nynorsk med en gang.`,
      { tab: [["Bokmål", "Den som gjør noe", "Den det gjelder", "Den som eier"], ["jeg, meg", "**eg**", "meg", "min"], ["du, deg", "du", "deg", "din"], ["han, ham", "han", "**han**", "hans"], ["hun, henne", "**ho**", "**henne** / **ho**", "**hennar**"], ["vi, oss", "vi / **me**", "oss", "vår"], ["dere", "**de** / **dokker**", "**dykk** / **dokker**", "**dykkar** / **dokkar**"], ["de, dem", "**dei**", "**dei**", "**deira**"]], t: "Der det står to former, kan du velge. Velg én, og bruk den i hele teksten." },
      `### De og dei

Dette er en av de vanligste feilene. På bokmål er *de* noen andre. På nynorsk er *de* noen du snakker **til**, og *dei* er noen du snakker **om**.`,
      { f: `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px;max-width:580px;margin:0 auto">${boks8(`<b style="font-size:1.5em;color:${ROD8}">de</b> <span style="opacity:.75">= dere</span><br><b>Er de trøytte?</b><br><span style="font-size:.92em">Du ser på dem og spør.<br>Eieren: <b>dykkar</b></span>`)}${boks8(`<b style="font-size:1.5em;color:${BLA8}">dei</b> <span style="opacity:.75">= de, dem</span><br><b>Er dei trøytte?</b><br><span style="font-size:.92em">Du spør noen andre om dem.<br>Eieren: <b>deira</b></span>`)}</div>`, t: "To bokstaver skiller. Det kan være forskjellen på en vennlig hilsen og en merkelig en." },
      `*Dem* finnes ikke på nynorsk. *Eg ser dei. Eg gav det til dei.*

### Ting er også han og ho

På bokmål sier vi *den* om en ting, enten den er en buss eller ei klokke. På nynorsk følger pronomenet **kjønnet** til substantivet:

- *Bussen er sein.* → ***Han** er sein.* (ein buss)
- *Klokka går for fort.* → ***Ho** går for fort.* (ei klokke)
- *Skiltet lyser.* → ***Det** lyser.* (eit skilt)

Du så det i den forrige teksten: *«Sola er ei stjerne, og **ho** er langt frå åleine.»*

### Spørreord og småord`,
      { tab: [["Bokmål", "Nynorsk", "Bokmål", "Nynorsk"], ["hvem", "kven", "ikke", "ikkje"], ["hva", "kva", "noen, noe", "nokon, noko"], ["hvor", "kvar / kor", "hver, hverandre", "kvar, kvarandre"], ["hvorfor", "kvifor", "bare", "berre"], ["hvordan", "korleis", "mye", "mykje"], ["når", "når", "fra", "frå"]], t: "*Kor* må du bruke foran et adjektiv eller adverb: *Kor lenge? Kor mange?*" },
      `Ordet *man* er ikke vanlig på nynorsk. Skriv **ein** eller **du**: *Ein må øve for å bli god.* *Kan ein røykje på bussen? Nei.*`,
      { eks: "Skriv på nynorsk: «Jeg vet ikke hvem de er, men hun kjenner dem.»", los: ["*Jeg vet ikke* → **Eg veit ikkje**", "*hvem de er*: Det er noen vi snakker om. → **kven dei er**", "*men hun kjenner dem* → **men ho kjenner dei**", `Ferdig: *${nn("Eg veit ikkje kven dei er, men ho kjenner dei.")}*`] },
      { feil: "Dere må hugse billettane deres.", rett: `${nn("De må hugse billettane dykkar.")}\n\n*Dere* og *deres* er bokmål. Når du snakker til noen, heter det *de* (eller *dokker*) og *dykkar* (eller *dokkar*).` },
      { regel: "- **eg, ho, dei**: de tre som viser at det er nynorsk.\n- **de – dykk – dykkar** når du snakker *til* noen.\n- **dei – dei – deira** når du snakker *om* noen.\n- Spørreordene begynner på **k**, bortsett fra *når*.\n- *Dem, noen, noe* og *dere* er bokmål.", navn: "Husk" },
      { tenk: "Live skriver «Vi skriv», mens mange i Fyresdal ville sagt «Me skriv». Begge er riktige på nynorsk. Hva må hun passe på hvis hun velger *me*?", svar: "At hun bruker *me* hele veien i den samme teksten. Å velge mellom likestilte former er fritt, men en tekst der *vi* og *me* bytter på, virker uryddig." }
    ], oppg: [
      { grad: 1, sp: "Skriv på nynorsk:\na) jeg\nb) hun\nc) hvordan\nd) ikke\ne) noen", svar: "a) eg b) ho c) korleis d) ikkje e) nokon (eller *nokre*, når det betyr «noen få»)" },
      { grad: 2, sp: "Sett inn *de*, *dei*, *dykk*, *dykkar* eller *deira*:\na) ___ som sit bak der, må gå av no. (Sjåføren snakker til dem.)\nb) Eg kjenner ___ ikkje. (de tre på bakerste rad)\nc) Er dette hunden ___? (Du spør to naboer.)\nd) ___ kom for seint, og bussen ___ gjekk. (om noen andre)", svar: "a) De b) dei c) dykkar d) Dei, deira. (*Dokker* og *dokkar* er også riktig i a og c.)" },
      { grad: 3, sp: "Bytt ut ordet i kursiv med riktig pronomen på nynorsk (*han, ho* eller *det*):\na) *Døra* var låst.\nb) *Sekken* låg under setet.\nc) *Brevet* er ikkje opna.\nd) *Natta* var lang.", svar: "a) Ho (ei dør) b) Han (ein sekk) c) Det (eit brev) d) Ho (ei natt)" },
      { grad: 4, sp: "Skriv dialogen på nynorsk:\n– Hvor bor dere?\n– Vi bor i Tverrsund. Hvorfor spør du?\n– Jeg så noen som lignet på dere, men de kjente meg ikke.", svar: "– Kvar bur de? – Vi bur i Tverrsund. Kvifor spør du? – Eg såg nokon som likna på dykk, men dei kjende (kjente) meg ikkje. Også riktig: *Kor bur dokker?* og *Me bur …*" },
      { grad: 5, sp: "Lag en huskeregel, en tegneserie eller en kort scene som gjør det umulig å blande *de* og *dei*. Prøv den på tre andre, og forklar hvorfor den virket eller ikke virket.", svar: "En god forklaring viser forskjellen på å snakke *til* og *om* uten å bruke grammatikkord. Mange lager en scene der en person tror at noen snakker til ham, mens de snakker om ham." }
    ], antall: 1 },
    { navn: "Gløymde ting", ferd: ["s8-nynorsk-substantiv"], km: "KM14191 KM14194", inn: [
      { f: ramme8(6, `<b style="font:800 1.25em/1.2 'Schibsted Bok',system-ui,sans-serif">Gløymde ting</b><p style="margin:.1em 0 .6em;font-size:.86em">${T(nn("Frå boka på hittegodskontoret, september og oktober"))}</p>${GLOYMT.split("\n").map(l => `<div style="border-top:1px solid #d9d2c0;padding:.22em 0">${T(l)}</div>`).join("")}`, { b: 520 }), t: "Skrevet av Oddgeir Hjelle." },
      `Oddgeir ville ikke være med på at dette var en tekst. «Det er ei liste», sa han. Halvard svarte at en liste også er en tekst, og at denne handlet om sytten mennesker som sto utenfor ei dør. Så ble den hengende.

Lista har også fem substantiver i flertall med endelsen *-ar*, fire med *-er* og noen uten noe i det hele tatt. Det er ikke tilfeldig.

### Kjønnet bestemmer

På bokmål kan du klare deg uten å tenke på kjønn. *Bussene, jakkene* og *brevene* får samme endelse. På nynorsk går det ikke. Du må vite om ordet er hankjønn (*ein*), hunkjønn (*ei*) eller intetkjønn (*eit*), for kjønnet styrer resten:`,
      { f: boy8(), t: "Hankjønn har a: *-ar, -ane*. Hunkjønn har e: *-er, -ene*. Intetkjønn har ingenting, og så *-a*." },
      `Et triks: Si *alle* foran og hør etter. *Alle hanskane. Alle jakkene. Alle breva.*

Er du usikker på kjønnet, slår du opp ordet i **Nynorskordboka** på ordbokene.no. Der står kjønnet først, og «vis bøying» gir alle fire formene.

### De viktigste unntakene

- **Ord på -ing** er hunkjønn, men får *a* i flertall: *ei teikning, teikninga, teikningar, teikningane*. Det samme gjelder *melding, meining, opning* og alle de andre.
- **Yrker** er som regel hankjønn: *ein sjåfør – sjåførar*, *ein bakar – bakarar*, *ein lærar – lærarar – lærarane*. Det ser rart ut med *-arar*, men det er helt regelrett.
- **Noen skifter vokal**: *ei bok – bøker*, *ei natt – netter*, *ei hand – hender*, *ein fot – føter*, *ein mann – menn*.
- **Noen få hankjønnsord** kan ha *-er*: *gjester, vegger, stader*. Ordboka viser hvilke.
- ***Ein ting*** heter *ting* i flertall og *tinga* i bestemt form: *Alle tinga ligg att.*`,
      { tab: [["", "bokmål", "nynorsk"], ["en paraply", "paraplyer, paraplyene", "paraplyar, paraplyane"], ["ei/en veske", "vesker, veskene", "vesker, veskene"], ["et skilt", "skilt(er), skiltene", "skilt, skilta"], ["ei/en melding", "meldinger, meldingene", "meldingar, meldingane"], ["et eple", "epler, eplene", "eple, epla"]] },
      `### Noen ord ser annerledes ut

Disse møter du hele tida, så lær dem som egne ord: *eit bilete – bileta* (et bilde), *eit auge – auga* (et øye), *ein song – songar* (en sang), *ei veke – veker* (ei uke). *Et sted* har til og med byttet kjønn. På nynorsk er det *ein stad*, og flere av dem er *stader* (eller *stadar*).`,
      { eks: "Bøy *nøkkel*, *dør* og *vindauge* på nynorsk, og skriv: «Alle nøklene, dørene og vinduene.»", los: ["**nøkkel**: *ein nøkkel*, hankjønn. Flertall *-ar, -ane*. En e faller bort, som på bokmål: *nøklar, nøklane*.", "**dør**: *ei dør*, hunkjønn. Flertall *-er, -ene*: *dører, dørene*.", "**vindauge**: *eit vindauge*, intetkjønn. Flertall uten endelse og med *-a*: *vindauge, vindauga*.", `Ferdig: *${nn("Alle nøklane, dørene og vindauga.")}*`] },
      { feil: "Alle bussene stod i kø, og passasjerene sat på hendene sine.", rett: `${nn("Alle bussane stod i kø, og passasjerane sat på hendene sine.")}\n\n*Ein buss* og *ein passasjer* er hankjønn og får *-ane*. *Ei hand* er hunkjønn, så *hendene* er riktig.` },
      { regel: "- **ein**: -en, -ar, -ane\n- **ei**: -a, -er, -ene (men -ing: -ar, -ane)\n- **eit**: -et, –, -a\n- Spør om kjønnet hver gang. Er du i tvil, slår du opp.", navn: "Tre mønstre" },
      { tenk: "Les lista til Oddgeir en gang til. Hvilke punkter er bare opplysninger, og hvilke forteller en historie? Hvordan får han det til med så få ord?", svar: "«11 paraplyar» er bare en opplysning. «Dei gjekk altså heim utan» får deg til å se for deg noen som gikk på med krykker og gikk av uten. Han legger til én setning som ikke forklarer, men som peker på det rare. Resten må leseren gjøre. Den siste, «Sytten dører», gjør nøklene om til folk." }
    ], oppg: [
      { grad: 1, sp: "*Ein, ei* eller *eit*?\na) hanske\nb) jakke\nc) brev\nd) teikning\ne) sekk", svar: "a) ein b) ei c) eit d) ei e) ein" },
      { grad: 2, sp: "Skriv alle fire formene:\na) ein paraply\nb) ei krykkje\nc) eit sete\nd) ei melding", svar: "a) ein paraply, paraplyen, paraplyar, paraplyane b) ei krykkje, krykkja, krykkjer, krykkjene c) eit sete, setet, sete, seta d) ei melding, meldinga, meldingar, meldingane" },
      { grad: 3, sp: "Skriv på nynorsk:\na) alle lærerne og alle elevene\nb) mange bilder\nc) to netter og tre dager\nd) tegningene på veggene", svar: "a) alle lærarane og alle elevane b) mange bilete c) to netter og tre dagar d) teikningane på veggene (*ein vegg* er hankjønn på nynorsk og får *veggane*, eller *veggene*; begge står i ordboka)" },
      { grad: 4, sp: "Skriv en egen liste over glemte ting på nynorsk, åtte–ti punkter. Minst tre av dem skal fortelle en historie med én setning. Kontroller kjønn og flertall i Nynorskordboka.", svar: "Kontroller hvert substantiv: Er kjønnet riktig? Har hankjønnsordene *-ar*? Står intetkjønnsordene uten endelse i ubestemt flertall? Bytt så lister og kontroller hverandres." },
      { grad: 5, sp: "En elev sier: «Nynorsk har flere endelser enn bokmål, så det er vanskeligere.» En annen sier: «Nynorsk er mer regelmessig.» Undersøk påstandene med ti substantiver du velger selv. Hva finner du ut?", svar: "Begge har noe rett. Nynorsk skiller mellom kjønnene i flertall, så man må vite kjønnet. Til gjengjeld følger formene kjønnet svært regelmessig: Kan du kjønnet, kan du nesten alltid alle fire formene. På bokmål er endelsene likere, men kortordene i intetkjønn har flere valg (*skilt/skilter, skiltene/skilta*). Svaret bør vise til de ti ordene." }
    ], antall: 1 },
    { navn: "Kvelden før kvelden", ferd: ["s8-nynorsk-svake"], km: "KM14191 KM14194", inn: [
      `Halvard spurte Oddgeir om han kunne skrive noe med hele setninger. Ti ville være nok. Svaret kom med rutebussen:`,
      { les: "Kvelden før kvelden", av: "Oddgeir Hjelle", tekst: KVELDEN },
      `Teksten er full av **svake verb**. De får en endelse i fortid. På nynorsk er det to store grupper, og heldigvis hører man ofte hvilken det er.`,
      { tab: [["Gruppe", "Nå", "I går", "Har …"], ["**a-verb** (å vakne)", "vaknar", "vakna", "vakna"], ["**e-verb, -te** (å kjøpe)", "kjøper", "kjøpte", "kjøpt"], ["**e-verb, -de** (å køyre)", "køyrer", "køyrde", "køyrt"], ["**kortverb** (å bu)", "bur", "budde", "budd / butt"]] },
      `### A-verbene har a hele veien

*Vaknar, vakna, har vakna.* Dette er den største gruppen, og den er enkel. Der bokmål kan ha *-et* (*våknet, åpnet, kastet*), har nynorsk **alltid -a**. Endelsen *-et* finnes ikke i nynorske verb. Det er den raskeste måten å avsløre en slurvete oversettelse på.

### E-verbene får -te eller -de

De har *-er* i presens. I preteritum får de fleste *-te*: *kjøpte, tenkte, møtte, reiste*. Noen får *-de*, særlig når stammen slutter på *v, g, m* eller lang *øyr*: *levde, bygde, gløymde, køyrde, høyrde*. Noen få har begge deler, som *kjende* og *kjente*. Er du i tvil, slår du opp.

### J-verbene mister endelsen

En liten gruppe med vanlige verb har *-je* i infinitiv og **ingen endelse** i presens. De skifter gjerne vokal i fortid. (Det gjelder ikke alle på *-je*: *å tenkje* blir *eg tenkjer*, og *å byrje* blir *eg byrjar*.)`,
      { tab: [["Infinitiv", "Nå", "I går", "Har …"], ["å spørje", "spør", "spurde", "spurt"], ["å fortelje", "fortel", "fortalde", "fortalt"], ["å velje", "vel", "valde", "valt"], ["å telje", "tel", "talde", "talt"], ["å smørje", "smør", "smurde", "smurt"]] },
      { f: F.flyt(["Har verbet -ar i presens?", "Ja: **-a** i fortid (vaknar, vakna)", "Nei, det har -er: **-te** eller **-de** (kjøper, kjøpte)", "Nei, det har ingen endelse: slå opp (spør, spurde)"]), t: "Presens er nøkkelen. Si «eg …» foran og hør etter." },
      { eks: "Skriv i preteritum på nynorsk: «Eg vaknar, opnar døra og køyrer til jobben. Eg spør om vegen.»", los: ["*vaknar*: -ar i presens, altså a-verb. **vakna**", "*opnar*: samme gruppe. **opna**", "*køyrer*: -er i presens, altså e-verb. *øyr* gir *-de*. **køyrde**", "*spør*: ingen endelse, j-verb. **spurde**", `Ferdig: *${nn("Eg vakna, opna døra og køyrde til jobben. Eg spurde om vegen.")}*`] },
      { feil: "Ho kastet ballen, og eg hentet han.", rett: `${nn("Ho kasta ballen, og eg henta han.")}\n\nDet finnes ikke *-et* i fortid på nynorsk. Men legg merke til *han*: Ballen er hankjønn, så pronomenet var riktig.` },
      { regel: "- **-ar i presens → -a** i fortid og etter *har*.\n- **-er i presens → -te** eller **-de**.\n- **Ingen endelse** i presens: j-verb eller sterkt verb. Slå opp.\n- **Aldri -et** i fortid.", navn: "Husk" },
      `Infinitiven kan ende på *-e* eller *-a* på nynorsk: *å opne* eller *å opna*. Begge er riktige. Velg én, og bruk den hele veien.`,
      { tenk: "Oddgeir sier at han ikke skriver, men teksten hans har en slags punchline. Finn den, og forklar hvorfor den virker.", svar: "«Eg tel tolv setningar. Halvard bad om ti.» Den er morsom fordi han har gjort mer enn han ble bedt om, og fordi han later som det bare er en opptelling. Setningene om å telle er selv med i tellingen. Noen vil si at «Det kostar ingenting» er det egentlige poenget, og at han dekker over det etterpå." }
    ], oppg: [
      { grad: 1, sp: "Skriv i preteritum på nynorsk:\na) eg kastar\nb) ho kjøper\nc) vi bur\nd) dei hentar\ne) du køyrer", svar: "a) eg kasta b) ho kjøpte c) vi budde d) dei henta e) du køyrde" },
      { grad: 2, sp: "Tre av disse er ikke nynorsk. Finn dem og rett dem:\n*vakna, hoppet, tenkte, åpnet, spurde, levde, ventet*", svar: "hoppet → hoppa, åpnet → opna, ventet → venta" },
      { grad: 3, sp: "Skriv de seks første setningene i «Kvelden før kvelden» i preteritum. Hvilke verb måtte du slå opp?", svar: "«Eg vakna klokka fire. Kona mi arbeidde om dagen, så vi møttest i gangen. Ho fortalde kva som hadde hendt på jobben, og eg høyrde etter. Så laga eg kaffi og smurde sju skiver. Eg kontrollerte lysa, dørene og dekka. Eg vaska frontruta, for ingen andre gjorde det.»" },
      { grad: 4, sp: "Skriv om det du gjør før du går til skolen, på nynorsk og i preteritum. Høyst tolv setninger. Marker verbene, og skriv i margen hvilken gruppe hvert av dem hører til.", svar: "Kontroller at ingen fortidsformer slutter på *-et*, og at de som har *-ar* i presens, har *-a*. Noen av verbene er sannsynligvis sterke (*gjekk, åt, drakk*). Dem lærer du om i neste delkapittel." },
      { grad: 5, sp: "Mange sier *kasta* og *henta* også når de snakker bokmålsnære dialekter, og *kasta* er lov på bokmål. Undersøk hvordan fem personer du kjenner, *sier* fem a-verb i fortid. Sammenlign med det de skriver. Hva finner du?", svar: "Mange vil finne at *-a* er langt vanligere i tale enn i skrift, også hos folk som alltid skriver *-et*. Undersøkelsen er liten, så si hvem du spurte, og hvor de kommer fra. Du kan ikke trekke slutninger om hele landet av fem personer." }
    ], antall: 1 },
    { navn: "Song, skreik og sat", ferd: ["s8-nynorsk-3"], km: "KM14191 KM14194", inn: [
      `Se på rapporten først i kapitlet igjen. *Song, fekk, skreik, sat, bar, sov, såg.* Alle er i fortid, og ingen av dem har endelse. Det er **sterke verb**, slik du møtte dem på bokmål i kapittel 4. Nå skal du ha dem på nynorsk, og der er det tre ting å vite.

### 1. Ingen endelse i presens

På bokmål får sterke verb *-er* i presens: *skriver, kommer, sover*. På nynorsk får de ingenting, men noen skifter vokal:

- *å skrive*: eg **skriv** – *å drikke*: eg **drikk** – *å sitje*: eg **sit**
- *å kome*: eg **kjem** – *å sove*: eg **søv** – *å halde*: eg **held** – *å fare*: eg **fer**

De helt korte har *-r*: *eg går, står, får, ser*.

### 2. Noen andre vokaler i preteritum

Særlig én er verd å huske: Der bokmål har lang *e* (*skrev, grep, bet*), har nynorsk **ei** (*skreiv, greip, beit*).

### 3. Partisippet slutter på -e

*Har skrive, har drukke, har sove, har funne.* Ingen *-et*. (De helt korte får *-tt*: *har gått, fått, sett*.)`,
      { tab: [["Infinitiv", "Nå", "I går", "Har …"], ["å skrive", "skriv", "skreiv", "skrive"], ["å gripe", "grip", "greip", "gripe"], ["å drikke", "drikk", "drakk", "drukke"], ["å finne", "finn", "fann", "funne"], ["å kome", "kjem", "kom", "kome"], ["å sove", "søv", "sov", "sove"], ["å ete", "et", "åt", "ete"], ["å lese", "les", "las", "lese"], ["å sjå", "ser", "såg", "sett"], ["å gå", "går", "gjekk", "gått"], ["å få", "får", "fekk", "fått"]], t: "Elleve verb. Kan du dem, klarer du de fleste vaktrapporter." },
      `### Adjektiv på nynorsk

Adjektivene bøyes etter substantivet, som på bokmål. Forskjellene ligger i endelsene:

- **-leg** og ikke *-lig*: *farleg, vanleg, vanskeleg*. Ingen *-t* i intetkjønn: *eit farleg dyr*. (Ord som *viktig* og *ferdig* har *-ig* også på nynorsk.)
- **-are, -ast** i gradbøying: *fin – finare – finast*, *roleg – rolegare – rolegast*.
- Noen har egen form for hunkjønn: *ein **liten** gut, ei **lita** jente, eit **lite** barn, **små** barn*. Slik er også *eigen – eiga – eige – eigne*.
- Noen ser annerledes ut: *kvit* (hvit), *raud* (rød), *grøn* (grønn), *tung – tyngre – tyngst*, *god – betre – best*, *mange – fleire – flest*.`,
      { f: `<div style="display:grid;gap:14px">${setn8([["Ein", "", BLA8], ["liten", "hankjønn", BLA8], ["gut", "", BLA8], ["bar edderkoppen ut.", "", GRA8]])}${setn8([["Ei", "", ROD8], ["lita", "hunkjønn", ROD8], ["jente", "", ROD8], ["klappa.", "", GRA8]])}${setn8([["Eit", "", GRO8], ["lite", "intetkjønn", GRO8], ["dyr", "", GRO8], ["vart redda.", "", GRA8]])}</div>` },
      { eks: "Rett teksten så alt blir nynorsk: «Eg skrev et brev i går. Det var det finaste brevet eg har skrevet, og det var ikkje farligt lang.»", los: ["*skrev* → **skreiv**. *et brev* → **eit** brev.", "*det finaste* er riktig: *-aste* i bestemt form.", "*har skrevet* → **har skrive**. Partisippet slutter på *-e*.", "*farligt* → **farleg**: *-leg*, og aldri *-t* etter det. *lang* skal rette seg etter *det* (brevet) → **langt**.", `Ferdig: *${nn("Eg skreiv eit brev i går. Det var det finaste brevet eg har skrive, og det var ikkje farleg langt.")}*`] },
      { feil: "Han skriver at han har sovet dårligt.", rett: `${nn("Han skriv at han har sove dårleg.")}\n\nTre feil på sju ord: *-er* i presens av et sterkt verb, *-et* i partisippet, og *-ligt*. Alle tre kommer av å tenke på bokmål og bytte ut bokstaver etterpå.` },
      { regel: "- Sterke verb: som regel **ingen endelse** i presens og **-e** etter *har*.\n- *-lig* → **-leg**, uten *-t*.\n- *-ere, -est* → **-are, -ast**.\n- **liten, lita, lite, små** følger kjønnet.", navn: "Husk" },
      { visste: "*Bli* og *verte* er to verb som betyr det samme, og du kan velge: *det blir seint, det vart seint* eller *det vert seint, det vart seint*. I fortid kan du skrive *blei* eller *vart*. Oddgeir skriver *vert* og *vart*. Live skriver *blir* og *vart*." },
      { tenk: "Skriv ned hvordan *du* sier disse på dialekten din: *jeg skriver, jeg skrev, jeg har skrevet, hun kommer, hun sover*. Hvilket skriftspråk ligner talen din mest på, i akkurat disse formene?", svar: "Svaret kommer an på hvor du er fra. Svært mange dialekter har *skriv* uten endelse, *kjem* og *søv* eller *skreiv*, og ligger da nær nynorsk, også der folk skriver bokmål. Andre har *skriver* og *kommer*. Få dialekter er helt lik ett av skriftspråkene." }
    ], oppg: [
      { grad: 1, sp: "Skriv i presens på nynorsk:\na) å skrive\nb) å kome\nc) å sove\nd) å drikke\ne) å ete", svar: "a) skriv b) kjem c) søv d) drikk e) et" },
      { grad: 2, sp: "Skriv preteritum og *har*-formen på nynorsk:\na) å finne\nb) å gå\nc) å sjå\nd) å skrive", svar: "a) fann, har funne b) gjekk, har gått c) såg, har sett d) skreiv, har skrive" },
      { grad: 3, sp: "Sett inn riktig form av *liten*:\na) ei ___ dør\nb) eit ___ vindauge\nc) ein ___ sekk\nd) to ___ hundar", svar: "a) lita b) lite c) liten d) små" },
      { grad: 4, sp: "Skriv en vaktrapport på nynorsk fra en vanlig dag, med åtte klokkeslett, minst seks sterke verb i fortid og tre adjektiver.", svar: "Kontroller i tre omganger: først verbene (ingen *-et*, ingen *-er* i presens av sterke verb), så substantivene (kjønn og flertall), så adjektivene (*-leg*, *lita*). Vurder til slutt om noe kan strykes. Det pleier å bli bedre." },
      { grad: 5, sp: "Oversett til nynorsk, og kommenter tre valg du måtte ta:\n«En liten hund satt igjen på bussen. Den hadde spist opp skiva til Oddgeir. Ingen ringte og spurte etter den, så den fikk bli med hjem.»", svar: "For eksempel: «Ein liten hund sat att på bussen. Han hadde ete opp skiva til Oddgeir. Ingen ringde og spurde etter han, så han fekk bli med heim.» Mulige kommentarer: *den* blir *han* fordi *hund* er hankjønn; *satt igjen* kan bli *sat att* eller *sat igjen*; *spist* finnes ikke på nynorsk, så det må bli *ete*; *ringte* blir *ringde*." }
    ], antall: [1, 0, 0, 1, 0] },
    { navn: "Test deg selv", km: "KM14193 KM14191 KM14194", inn: [
      `Halvard ba Live om å intervjue Oddgeir. «På hans språk eller mitt?» spurte hun. «Det bestemmer den som skriver», sa Halvard. Et **intervju** er en samtale som er redigert: Journalisten skriver ned svarene, stryker det som ikke trengs, og legger til det leseren må se for å forstå.

Observasjonene, det journalisten ser og hører rundt svarene, er ofte det beste i et intervju.

Les hele intervjuet uten ordbok først. Slå opp de ordene du fortsatt lurer på etterpå.`,
      { les: "Eg skriv ikkje", av: "Live Sætre intervjuar Oddgeir Hjelle, 5. november", tekst: INTERVJU }
    ], oppg: [
      { grad: 1, sp: "Hva betyr ordene i intervjuet?\na) byrja\nb) heil\nc) spegelen\nd) byte\ne) att (i «to minutt att»)", svar: "a) begynte b) hel c) speilet d) bytte e) igjen" },
      { grad: 2, sp: "Skriv på nynorsk, i preteritum:\na) Han sover.\nb) Hun åpner døra.\nc) De kjører hjem.\nd) Jeg spør læreren.", svar: "a) Han sov. b) Ho opna døra. c) Dei køyrde heim. d) Eg spurde læraren." },
      { grad: 2, sp: "Bøy i fire former: *rapport, ramme, kontor*.", svar: "ein rapport, rapporten, rapportar, rapportane – ei ramme, ramma, rammer, rammene – eit kontor, kontoret, kontor, kontora" },
      { grad: 3, sp: "Finn to steder der Live skriver noe Oddgeir *gjør* i stedet for det han *sier*. Hva får vi vite om ham på den måten?", svar: "For eksempel at han slår av motoren og lyset, at han skrur koppen av termosen, at han tenker lenge, og at han nikker. Vi ser en som er rolig, som tar spørsmålene på alvor, og som sier mindre enn han vet." },
      { grad: 4, sp: "«Rapporten er det som har hendt. Det andre er det nokon har fortalt meg. Det er ikkje mitt.» Forklar med egne ord hva Oddgeir mener. Hvilken regel for journalister ligner dette på?", svar: "Han skiller mellom det han selv har sett, og det folk har betrodd ham. Det siste har han ikke rett til å dele. Det ligner på regelen om å spørre før man gjengir noe privat. Live viser at hun har skjønt det, for hun spør om hun har lov til å skrive nettopp dette." },
      { grad: 5, sp: "Intervju en du kjenner, om en vane eller en jobb. Høyst seks minutter. Skriv det ut på nynorsk, 200–300 ord, med minst to observasjoner. La den du intervjuet, lese det før andre får se det.", svar: "Et godt intervju har korte spørsmål, svar som høres ut som personen, og observasjoner som forteller noe svarene ikke sier. Snakker personen bokmålsnært, må du velge: skrive svarene om til nynorsk, eller la sitatene stå slik de ble sagt. Begge deler er vanlig i aviser. Si hva du har gjort." }
    ] }
  ],
  samf: OVERSIKT,
  sam: ["Les hele avsnittet, finn bindeordene og si poenget på din egen målform.", "*De, dykk, dykkar* er dem du snakker til. *Dei, dei, deira* er dem du snakker om.", "Substantivets kjønn styrer flertallet: *bussane, jakkene, breva*.", "Svake verb: *-ar* i presens gir *-a* i fortid. Aldri *-et*.", "Sterke verb har som regel ingen endelse i presens (*eg skriv*) og *-e* etter *har* (*har skrive*).", "Adjektiver: *-leg*, *-are*, *-ast*, og *liten, lita, lite, små*."] };

BOKER["norsk-8"].mer = [...(BOKER["norsk-8"].mer || []), () => [kapittel6]];
}
