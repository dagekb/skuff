/* Musikk 10, kapittel 6: helse, formidling og «Siste nummer» (løsningen på gåten), siste prøve og Å slå opp i. */
{
BOKER["musikk-10"].mer = [...(BOKER["musikk-10"].mer || []), () => { const { S, GUL, ROD, BLA, GRONN, ORA, LILLA, TURKIS, P, C, R, G, TX, strek, pil, fig, seri, VENT, AK, rekke, ventStk, ventNoter, akkOver, partitur, telefon, display, kapbilde, energi, skjema, lapp, sang, O, liten, akkrad, sporkart } = BOKER["musikk-10"].v();
const TEKST = ["Hør,", "et", "hus", "u-", "ten", "lyd.", "No-", "en", "har", "låst", "hver", "en", "dør.", "Jeg", "har", "en", "sang", "u-", "ten", "rom.", "Syng", "den", "her", "nå."];
const T94 = VENT.mel94.split(" | "), P4 = "r:4";
// Kvintsirkelen med antall fortegn
const kvint = () => { const d = ["C", "G", "D", "A", "E", "H", "F♯/Gess", "Dess", "Ass", "Ess", "B", "F"], m = ["a", "e", "h", "f♯", "c♯", "g♯", "d♯/ess", "b", "f", "c", "g", "d"], t = ["0", "1♯", "2♯", "3♯", "4♯", "5♯", "6", "5♭", "4♭", "3♭", "2♭", "1♭"]; return fig(460, 460, C(230, 230, 222, "#dfe9f6") + C(230, 230, 156, "#fdf0cd") + C(230, 230, 92, "#fff") + d.map((x, i) => { const v = (i * 30 - 90) * Math.PI / 180, p = r => [230 + Math.cos(v) * r, 230 + Math.sin(v) * r + 7], l = (i * 30 - 75) * Math.PI / 180; const [a, b] = p(190), [c, e] = p(124), [g, h] = p(74); return strek(`M${230 + Math.cos(l) * 92} ${230 + Math.sin(l) * 92}L${230 + Math.cos(l) * 222} ${230 + Math.sin(l) * 222}`, "#5a6480", 1.6) + TX(a, b, x, { s: x.length > 4 ? 17 : x.length > 2 ? 21 : 25 }) + TX(c, e, m[i], { s: m[i].length > 3 ? 16 : 20, v: 500 }) + TX(g, h, t[i], { s: 17, f: ROD }); }).join(""), "Kvintsirkelen: dur ytterst, moll i midten og antall fortegn innerst. C og a har ingen fortegn", 440); };
return [
{ navn: "Musikk, mennesker og siste nummer", f: kapbilde("1", ["kor", "notestativ", "vibrafon"]), laer: ["hva musikk kan gjøre for minner, helse og fellesskap, og hva som er myter", "å lese en overskrift om forskning med et kritisk blikk", "å skrive om musikk så andre får lyst til å høre", "å føre et helt prosjekt i mål, sammen"],
  inn: [
    `Det er to uker igjen. Programmet er nesten ferdig, men øverst står det fortsatt et spørsmålstegn. Samira har sagt at hun vet det. Vetle har sagt at han vet det. De har skrevet hvert sitt navn på hver sin lapp og brettet dem.

«Åpne», sier Torunn.

Det står det samme på begge.

Hva som står der, får du vite i del C. Først skal 10B gjøre ferdig de to siste numrene. Det ene handler om en som er 81 år. Det andre handler om å få noen til å komme.`
  ],
  del: [
  { navn: "Hvorfor vi husker akkurat den", ferd: ["mu10-identitet"], antall: [1, 1, 1, 0, 1], inn: [
    `Tobine jobber på sykehjemmet annenhver lørdag. En av beboerne, en mann på 81, sier nesten ingenting lenger. En ettermiddag nynner hun på ventemusikken mens hun tørker av et bord. Da ser han opp og sier klart og tydelig: «Du er nummer tre i køen.»

Han hadde vært vaktmester på skolen og ringt kommunen hver uke i tjue år.

### Musikk fester seg til livet

Musikk alene betyr ikke noe bestemt. Den *får* mening av det som skjer mens vi hører den: hvem som var der, hvor vi var, hvordan det luktet. Derfor kan en middels god låt være den viktigste du vet om, og et mesterverk kan etterlate deg uberørt.

I en studie fra 2020 fikk 470 voksne høre låter fra mange år tilbake. De fikk flest minner av låter som var populære da de selv var rundt **14 år**. Du er femten. Det du hører på nå, kan følge deg resten av livet.`,
    { f: energi([1, 1, 2, 3, 5, 4, 3, 2, 2, 2], { y: "Minner", nr: false, navn: ["2 år", "5", "8", "11", "14", "17", "20", "25", "30", "35"], alt: "Skisse: Flest minner er knyttet til låter som var nye da personen var rundt 14 år" }), t: "En skisse av funnet, ikke de nøyaktige tallene: hvor mange minner låter vekker, etter hvor gammel du var da de var nye." },
    `Musikk er også en måte å vise hvem vi er på. Vi kjenner oss igjen i artister, bruker t-skjorter med bandnavn og legger ut låter for å si noe vi ikke får sagt. Det gir tilhørighet. Men hvert «vi» har en utside. *Alle vet jo hvem det er* betyr *du hører ikke til* for den som ikke vet det. Gode fellesskap lærer bort sangen.

### Når kroppen følger med

I en studie fra 2013 sang en gruppe 18-åringer sammen mens forskere målte pulsen deres. Når de sang rolige, jevne fraser, begynte hjertene å gå fortere og saktere **i takt med hverandre**. Det høres ut som magi, men har en grei forklaring: Når du puster ut, går hjertet litt saktere, og korsangere puster samtidig.

Sang til nyttår, på fotballkamp og i begravelser virker blant annet på denne måten. Ingen bestemmer det, men alle puster likt.`,
    ...sang("auld_lang_syne", { deler: [[1, 4], [5, 8], [9, 12], [13, 16]], t: "En skotsk vise om gammelt vennskap, kjent fra nyttårsaften i store deler av verden. Mange holder hverandre i hendene når de synger den.", gjor: "1. Syng første vers rolig. Bli enige om hvor dere puster, og pust der alle sammen.\n2. Syng én gang til, men la hver velge sitt eget pustested. Hva hører dere, og hva kjenner dere?\n3. Stå i ring og syng den siste gangen svakere enn dere tror er mulig.\n4. Snakk om: Hvilke sanger synger familien eller vennene dine bare ved helt bestemte anledninger?" }),
    `### Dansen forteller også hvem vi er

Dans gjør mye av det samme som sang. Kroppene finner en felles takt, og fremmede blir litt mindre fremmede. Men en dans viser også hvem som får være med, og på hvilke vilkår.

**Hvem fører?** I pardans har det lenge vært vanlig at mannen fører og kvinnen følger. I dag lærer mange begge rollene og danser med hvem de vil. Trinnene er de samme. Det dansen sier om folk, er forandret.

**Hvem får lov?** I Brasil skapte slavebundne afrikanere og etterkommerne deres **capoeira**, som er kamp, dans og musikk på en gang. Fra 1890 og i flere tiår framover var det straffbart å drive med den på gata. I 2014 kom den på UNESCOs liste over immateriell kulturarv. Det som en gang ga fengsel, er nå noe et land er stolt av.

**Hvem eier uttrykket?** Breaking begynte på fester i Bronx. I 2024 var den med i OL i Paris, med dommere og poeng. Noen så det som en anerkjennelse. Andre spurte hva som skjer med en dans når den må passe inn i et skjema.`,
    `### Musikk som behandling

**Musikkterapi** er et eget fag med norsk utdanning siden 1978. Musikkterapeuter arbeider blant annet på sykehus, i psykisk helsevern, i rusbehandling og på sykehjem. Målet er ikke at det skal bli en fin låt. Målet er at noen får uttrykke seg, bestemme noe, være sammen med andre eller huske.

Det er ikke det samme som å høre på favorittlåta når du er lei deg. Det kan også hjelpe, og det er en god vane. Men sliter du over tid, trenger du mer enn en spilleliste. Snakk med en voksen du stoler på, helsesykepleieren eller legen.

### Les overskriften en gang til

«Mozart gjør barn smartere!» I 1993 lot forskere **36 studenter** høre ti minutter Mozart før de løste romoppgaver. De gjorde det litt bedre i omtrent **et kvarter**. Ingen barn var med. Likevel ble det solgt millioner av plater for babyer.`,
    { eks: "Vurder denne tenkte overskriften: «Konsertgjengere lever ti år lenger». Studien: 2 000 personer over 60 ble spurt hvor ofte de går på konsert, og fulgt i ti år.", los: ["**Hvem og hvor mange?** 2 000 personer over 60. Det er en del, men funnet kan ikke uten videre brukes om unge.", "**Hva ble målt?** Forskerne *spurte* og *fulgte med*. De lot ikke tilfeldige personer gå på konsert.", "**Sammenheng er ikke årsak:** De som går på konsert, har kanskje bedre helse fra før, venner å gå med, råd til billett og buss hjem.", "**Kan det være omvendt?** Ja. God helse gjør at man går på konsert.", "**Hvem tjener på overskriften?** Sjekk hvem som betalte og hvem som skrev den.", "**En ærlig overskrift:** «Eldre som ofte går på konsert, lever oftere lenger. Forskerne vet ikke hvorfor.» Mindre spennende, men sann."] },
    { regel: "**Hvem** var med? **Hvor mange? Hvor lenge** varte virkningen? Ble noe **prøvd ut**, eller bare observert? **Hvem tjener** på overskriften?", navn: "Fem spørsmål til en musikknyhet" },
    { gjor: "1. Spør en som er minst førti år eldre enn deg: *Hvilken låt var størst da du var fjorten?*\n2. Hør den sammen, helt til slutt, uten å snakke.\n3. Spør: *Hvor var du da? Hvem var der?* Spør om lov før du skriver ned noe.\n4. Spill en låt som betyr noe for deg, og fortell det samme.\n5. Lag en liten hendelse på konserten av det: låta, ti sekunder, og én setning den du snakket med, har godkjent.", navn: "Låta da du var fjorten" },
    { feil: "«Trist musikk gjør deg deprimert.»", rett: "Mange bruker trist musikk til å kjenne på noe og komme videre. For andre kan den holde dem fast i tunge tanker. Legg merke til hvordan *du* har det etterpå, ikke bare mens du hører på." }
  ], oppg: [
    O(1, "Hvor gamle var de fleste i studien fra 2020 da låtene som vekket flest minner, var populære?", "Rundt 14 år."),
    O(2, "Hvorfor kan hjertene til korsangere begynne å følge hverandre?", "Fordi de puster samtidig, og pusten påvirker hvor fort hjertet slår."),
    O(3, "Nevn tre grunner til at studien fra 1993 ikke viser at babyer blir smarte av Mozart.", "For eksempel: Det var studenter og ikke babyer, det var bare 36 av dem, de ble målt på én type oppgave, og virkningen varte omtrent et kvarter."),
    O(4, "Breaking gikk fra fester i Bronx til OL i Paris i 2024. Drøft hva en dans kan vinne og hva den kan miste på en slik reise. Ta med begge sider.", "Vinne: anerkjennelse, penger, flere utøvere og et publikum over hele verden. Miste: friheten til å improvisere, tilhørigheten til miljøet der den ble til, og retten til selv å bestemme hva som er bra. Et godt svar spør hvem som bestemte reglene, og om de som skapte dansen, var med på det."),
    O(4, "Forklar forskjellen på å bruke musikk for å få det bedre og å få musikkterapi.", "Det første kan alle gjøre selv. Musikkterapi er et fag der en utdannet terapeut bruker musikk med et mål som er avtalt med den det gjelder, ofte som del av en behandling."),
    O(5, "«Russemusikk, fotballsanger og korps lager alle et vi.» Velg én, og drøft hva som gjør fellesskapet sterkt, og hvem som kan bli stengt ute. Foreslå ett grep som gjør det mer åpent.", "Et godt svar peker på noe konkret i musikken (alle kan refrenget, felles puls, uniform), viser hvem som kan falle utenfor (de som ikke har råd, ikke kjenner tekstene eller blir gjort narr av i dem), og foreslår noe som kan gjennomføres, som å lære bort sangen eller bytte en tekst.")
  ] },

  { navn: "Få dem til å høre", ferd: ["mu10-formidle"], antall: [1, 1, 0, 1, 0], inn: [
    `Birk har skrevet en pressemelding: *Velkommen til en magisk kveld med flott musikk av talentfulle ungdommer!*

«Denne kan du bruke om skolekorpset i 1974», sier Samira. «Og om en begravelse, nesten.»

### Stryk det som passer til alt

Det er en enkel prøve. Les hver setning og spør: *Kunne dette stått om en hvilken som helst konsert?* I så fall sier den ingenting. Stryk den. Det som står igjen, er teksten din. Hos Birk sto det igjen «Velkommen».

### Grep + virkning

En god setning om musikk har to halvdeler. Den første sier hva som *skjer* i musikken, så konkret at alle kan høre det. Den andre sier hva det *gjør* med den som lytter.`,
    { tab: [["Bare synsing", "Bare liste", "Grep + virkning"], ["«Partiet er utrolig sterkt.»", "«Trommene stopper i takt 33.»", "«Når trommene stopper, hører vi pusten til sangeren, og hun virker plutselig helt alene.»"], ["«Kul bass!»", "«Bassen spiller åttedeler.»", "«Bassen ligger litt foran slaget og dytter låta framover, som om den har dårlig tid.»"], ["«Trist og vakkert.»", "«Moll, 58 slag i minuttet.»", "«Celloen klatrer ett trinn av gangen og snur hver gang rett før toppen. Du venter på en ankomst som ikke kommer.»"]], t: "Den venstre kan ingen kontrollere. Den midterste vil ingen lese. Den høyre gjør begge deler." },
    { eks: "Skriv om setningen «Ventemusikken er kjedelig, men litt koselig».", los: ["**Hva er grepet bak «kjedelig»?** De samme åtte taktene kommer om igjen hvert 32. sekund, uten at noe forandrer seg.", "**Hva er grepet bak «koselig»?** Vibrafonen er myk, tempoet er 60 slag i minuttet, som en rolig puls, og melodien ender på en tone som ikke er helt ferdig.", "**Legg til virkningen:** Du slipper aldri helt fram, akkurat som i køen.", "**Sett sammen:** «Hvert 32. sekund kommer vibrafonen tilbake til start, myk som en puls, og slutter på en tone som venter på fortsettelsen. Det er musikk som sitter i den samme køen som deg.»", "**Prøv å stryke:** Kunne det stått om hvilken som helst låt? Nei. Behold."] },
    `### En lytteguide

En **lytteguide** sier hva du skal høre etter, og når. Den passer når publikum møter noe uvant. Denne er til en arie av Giuseppe Verdi, fra operaen *Rigoletto* (1851). Hertugen synger om hvor lite man kan stole på kvinner. Det er han selv man ikke kan stole på. Verdi visste at melodien ville feste seg. Det fortelles at han holdt den hemmelig til rett før premieren.`,
    ...sang("la_donna_e_mobile", { deler: [[1, 8], [9, 16], [17, 24]], oversatt: true, ekstra: "", t: "Tre korte toner på samme sted, og så et sprang: Motivet er lært på fem sekunder.", gjor: "1. Hør melodien, og finn motivet på tre like toner. Hvor mange ganger kommer det?\n2. Les oversettelsen. Hvordan kan en så glad melodi brukes om en så stygg tanke?\n3. Syng med uttalen under, lett og litt for selvsikkert.\n4. Lag en lytteguide med tre punkter til en venn som aldri har hørt opera." }),
    { tab: [["Tid", "Hør etter", "Hvorfor"], ["Med en gang", "Orkesteret spiller hele melodien, og så stopper alt", "Verdi viser deg varen og tar den bort"], ["Når sangeren kommer inn", "Tre like toner, så et lite sprang opp og rett ned igjen", "Lett å huske, lett å nynne"], ["Mot slutten av verset", "Den høye tonen som holdes", "Han vil bli beundret. Det er hele poenget med figuren"]], t: "En lytteguide på tre punkter." },
    `### Hvem er det du snakker til?

Den samme låta trenger ulike ord. Til **4. trinn**: «Hør om du kan finne den tonen som ikke passer.» Til **et band som skal spille den**: «Første akkord er B-dur, lånt fra moll. Ikke dempe den.» Til **lokalavisa**: «En tone som ble rettet bort i 2011, er tilbake.» Alle tre er sanne. Fagord hjelper når leseren kan dem, eller når du forklarer dem i forbifarten, som i den midterste.

### Pressemeldingen som virket

Samira, Birk og Vetle skrev den på nytt sammen.`,
    { f: F.kilde("**Siste sjanse til å vente**\n\nFredag 30. april slår Lomvær kommune av telefonsystemet sitt. Da forsvinner de 32 sekundene halve kommunen kan nynne. Kvelden før spiller 10B dem i fem utgaver: som blues, som lydkunst, med kor, og med dine egne telefoner.\n\nTa med mobilen, fulladet. For første gang på en konsert ber vi deg om å *ikke* skru den av.\n\nKommunestyresalen, torsdag 29. april kl. 18.00. Gratis. 120 plasser. Teleslynge og plass til rullestol.", { slag: "Pressemelding", tittel: "Lomvær kommune og 10B", tenkt: true }) },
    `Se hva teksten gjør: Den begynner med det som er spesielt. Den har tall man kan kjenne igjen. Den ber leseren om noe konkret. Alt det praktiske kommer til slutt, og ingenting mangler: tid, sted, pris, plass og tilgjengelighet. Ordet «magisk» er borte.`,
    `### Tretti sekunder ved mikrofonen

Den vanligste formidlingen på en konsert er den som skjer mellom numrene. Den går ofte galt på samme måte: *Ja, eh, nå skal vi spille en låt som heter …* Publikum vet det alt, for det står i programmet. Bruk heller de tretti sekundene på det de *ikke* kan lese.

1. **Ett bilde.** «Denne ble skrevet av en lærer til koret sitt i 1897.»
2. **Én ting å høre etter.** «Hør hvordan alle synger samtidig hele veien. Ingen stikker seg fram.»
3. **Så stopper du.** Ikke si «håper dere liker den», og ikke unnskyld deg på forhånd.

Skriv det ned, lær det utenat og si det til noen. Tell sekundene. Blir det mer enn førti, så stryk den setningen du er mest stolt av. Den er som regel til for din egen skyld.

Samira fikk denne jobben til konserten. Hun øvde på ventemusikken i tretti sekunder, for da visste hun nøyaktig hvor lenge hun hadde.`,
    { gjor: "1. Velg nøyaktig ti sekunder av en låt.\n2. Skriv to setninger om de ti sekundene, med grep og virkning.\n3. Les dem for noen som ikke kjenner låta. La dem si hva de tror de får høre.\n4. Spill utdraget. Hva stemte? Skriv om det som ikke gjorde det.\n5. Skriv så programteksten til deres egen konsert: høyst tre setninger per nummer, og ingen som passer til alt.", navn: "Ti sekunder, to setninger" },
    { feil: "«Jeg må bruke mange vanskelige ord for å vise at jeg kan noe.»", rett: "Presise ord trenger ikke være vanskelige. «Klatrer», «nøler» og «dytter» kan si mer enn «ekspressiv». Bruk fagordet når det er det mest nøyaktige, og ikke som pynt." }
  ], oppg: [
    O(1, "Hvilken av disse kan strykes fordi den passer til alt? a) «Bandet ga alt på scenen.» b) «Trommeslageren byttet til visper i siste vers.»", "a) kan strykes."),
    O(2, "Hva er de to halvdelene i en god setning om musikk?", "Grepet (hva som skjer i musikken) og virkningen (hva det gjør med den som lytter)."),
    O(3, "Skriv den samme opplysningen til to mottakere: Låta går fra 4/4 til 3/4 i refrenget. Mottakerne er et band og en besteforelder som liker å danse.", "Til bandet: «Refrenget går i 3/4. Hold samme fjerdedelspuls, så blir takten bare kortere.» Til den som danser: «Når refrenget kommer, blir det en vals.»"),
    O(4, "Lag en lytteguide med tre tidspunkter til en låt du kan godt. Den skal være til en som tror hen ikke liker sjangeren.", "Et godt svar har nøyaktige tider, sier hva lytteren kan høre etter, og hvorfor det er verdt det. Det unngår å si at låta er bra, og lar lytteren oppdage det."),
    O(5, "Skriv en omtale på 150 ord av en konsert eller et album. Stryk så alle setninger som passer til alt, og fyll på til du har 150 igjen. Legg ved begge utgavene, og kommenter hva som ble bedre.", "Den andre utgaven skal ha flere konkrete steder, tall, lyder eller navn. En god kommentar viser til bestemte setninger og sier hva leseren får vite nå som hen ikke fikk vite før.")
  ] },

  { navn: "Siste nummer", km: "KM13732 KM13739 KM13736", inn: [
    `Torsdag 29. april 2027, klokka 17.30. Kommunestyresalen lukter teppe og kaffe. Stolene står i ti rader med tolv i hver. På talerstolen står en telefon fra 1994 som Vetle har fått låne av arkivet mot kvittering.

I hjørnet ved flygelet sitter pianostemmeren og pakker sammen. Hun har vært der i tre timer.

«Den er klar», sier hun. «Hvem skal ha regningen?»

«Kommunen», sier Torunn. «Kan du signere her?»

Pianostemmeren skriver to bokstaver. Samira står bak og ser på hånden. Så ser hun på Vetle. Så går hun bort til flygelet og spiller åtte toner, langsomt, én om gangen.`,
    { f: F.noter(T94.map(t => t.split(" ")[0].split(":")[0]).slice(0, 4).join(" ") + " | " + T94.map(t => t.split(" ")[0].split(":")[0]).slice(4).join(" "), { takt: "4/4", b: 560, alt: "Åtte toner i to takter" }) + F.lyder([{ bpm: 60, spor: [{ n: T94.map(t => t.split(" ")[0].split(":")[0]).join(" "), i: "piano", s: .9 }] }], { navn: ["Hør de åtte tonene"] }), t: "Hvilke åtte toner er dette? Navngi dem før du leser videre." },
    `Pianostemmeren setter ned verktøykassa.

«Dere brukte lang tid», sier hun.

### Løsningen, steg for steg`,
    { eks: "Hvem laget ventemusikken, og hvordan kan vi vite det?", los: ["**Lappen fra oktober 1994:** «Jeg har signert på eneren.» *Eneren* er ikke et tall på et papir. For en musiker er det **første slag i takten**.", { t: "**Les første tone i hver av de åtte taktene** i utgaven som er i bruk (fra 2011):", f: F.tabell([["Takt", "1", "2", "3", "4", "5", "6", "7", "8"], ["2011", "H", "E", "A", "H", "E", "G", "G", "E"]]) }, "Det blir *Hea Hegge*. Nesten et navn, men ikke helt.", "**Den første tonen er feil.** Filen ble «rettet» 14. juni 2011. Bassen under er B og D, og kassetten fra 1998 har **B** på eneren i takt 1. Pianostemmeren sa det allerede i kapittel 1: «Den har blitt skjev i begynnelsen.»", { t: "**Rett den tilbake:**", f: F.tabell([["Takt", "1", "2", "3", "4", "5", "6", "7", "8"], ["1994", "B", "E", "A", "H", "E", "G", "G", "E"]]) }, "**Bea Hegge.** Det er skrevet med norske tonenavn. Leser du dem internasjonalt, der H heter B og B heter B♭, får du bare rot. Derfor var forskjellen på B og H så viktig.", "**Kontroll 1:** Bea Hegge står på telefonlista for sentralbordet i oktober 1994. De to andre navnene på lista har bokstaver som ikke er toner.", "**Kontroll 2:** Bak frontplata på skolens piano står det **B.H.** med blyant, hver januar siden 2003. De samme to bokstavene står nå på regningen.", "**Kontroll 3:** De andre kandidatene faller. Bach passer ikke med harmoniene. En maskin ville ikke pustet."] },
    `«Du kunne bare ha sagt det», sier Vetle. «I januar. Du sto rett ved siden av oss.»

«Dere spurte ikke», sier Bea Hegge. «Dere spurte om jeg kunne stemme flygelet.»

### Nummer sju

Hun var 23 år og jobbet på sentralbordet. Om kveldene lærte hun barn å spille piano på musikkskolen, til kommunen bestemte seg for å legge den ned. Hun skrev en liten sang om det til kulturkvelden. Den ble strøket.

Tre uker senere spurte den samme kommunen om noen på sentralbordet kunne lage litt musikk til de nye telefonene. Noe nøytralt. Uten navn, for det ville sett rart ut etter alt som hadde vært i avisa.

«Så jeg ga dem den», sier hun. «Uten ordene. Jeg flyttet litt på eneren, så navnet kom med. De ville ikke ha meg i to minutter på samfunnshuset. Da fikk de meg i trettito år på telefonen.»

Det blir helt stille.

«Jeg skrev under. Det var dere som ikke leste.»`,
    { f: F.hor(ventStk(94, { komp: true }), { t: "Hør med bass og akkorder", takt: "4/4", b: 640, tekst: TEKST, akk: akkOver(VENT.mel94, VENT.akk94), alt: "Ventemusikken slik den ble skrevet i 1994, med teksten: Hør, et hus uten lyd. Noen har låst hver en dør. Jeg har en sang uten rom. Syng den her nå." }), t: "**Nummer sju**, slik den ble skrevet høsten 1994, med B i første takt og med ordene som aldri ble sunget. (Laget til denne boka.)" },
    `De spør om lov. Alt sammen: bluesen, koret, lydkunsten, telefonene. Hun hører på alt på Dawits hodetelefoner, uten å si noe, mens salen begynner å fylles. På lydkunsten smiler hun. På bluesen rynker hun på nesen.

«Ja», sier hun til slutt. «Men bluesen er for pen. Skitn den til.»

### Klokka 18.00

Salen er full. Birk har byttet filen i telefonsystemet en halvtime tidligere. For første gang på seksten år begynner den med B.

Du kjenner numrene. De er kapitlene i denne boka: sangene fra kapittel 1, akkordene og miksen fra kapittel 2, slåtten og Ristens låt fra kapittel 3, sangen om den som tar telefonen fra kapittel 4. Så kommer Vetle fram til mikrofonen.

«Ta opp telefonen. Ring kommunen. Rad 1 først. Når dere hører musikk, setter dere på høyttaler og holder den opp. Så ringer rad 2.»`,
    `Systemet tar imot førtiåtte samtaler på en gang. Det er nøyaktig rad 1 til 4. Resten får opptatt-tone, og Dawit har regnet med det: Opptatt-tonen er pulsen i nummeret. Tut, tut, tut, fra syttito små høyttalere som ikke er helt enige om når en takt begynner. Det høres ut som en klokkebutikk under vann.`,
    { f: partitur([{ navn: "rad 1", n: [...T94].join(" | ") }, { navn: "rad 2", n: [P4, P4, ...T94.slice(0, 6)].join(" | ") }, { navn: "rad 3", n: [P4, P4, P4, P4, ...T94.slice(0, 4)].join(" | ") }, { navn: "rad 4", n: [P4, P4, P4, P4, P4, P4, ...T94.slice(0, 2)].join(" | ") }], { per: 4, b: 640, alt: "Kanon for telefoner: Fire rader begynner med to takters mellomrom" }) + F.lyder([{ bpm: 60, spor: [0, 2, 4, 6].map((k, i) => ({ n: (k ? `r:${k * 4} ` : "") + VENT.mel94.replace(/ \|/g, ""), i: ["vibrafon", "klokkespill", "marimba", "vibrafon"][i], s: .6 })) }], { navn: ["Hør fire rader"] }), t: "**Kanon for telefoner.** Hver rad begynner to takter etter den forrige. I takt 3 møter B hos rad 2 A hos rad 1. Det gnisser, og det skal det." },
    `Midt i det hele setter Bea Hegge seg ved flygelet. Samira synger de fire linjene som ble strøket i 1994. Hun synger dem uten pynt.

Etterpå er det ingen som klapper med en gang. Telefonene holder på. Én etter én legger folk på, til det bare er én igjen, på tredje rad. Det er vaktmesteren fra sykehjemmet. Tobine sitter ved siden av ham.

Telefonen hans klikker. Musikken stopper. Det er Samiras stemme, tatt opp samme ettermiddag:

*«Du er nummer tre i køen. Musikken er laget av Bea Hegge.»*

### Hva sto på spill?

Dagen etter ble systemet slått av. Kommunen måtte fortsatt velge ventemusikk til det nye. Saken kom opp i kommunestyret i juni, og der var det ikke enighet.`,
    { rad: [{ f: F.kilde("Vi får ferdig musikk med på kjøpet. Skal vi bruke skattepenger på noe folk helst vil slippe å høre? De 32 sekundene hadde sin tid. Heng opp et skilt, og gå videre.", { slag: "Innlegg i salen", tittel: "Bruk pengene på bedre svartid", tenkt: true }) }, { f: F.kilde("Den ene tingen ved kommunen som alle kan, er laget av en av våre, og vi prøvde å la være å si det. Nå kan vi rette det. Det koster mindre enn stolene vi sitter på.", { slag: "Innlegg i salen", tittel: "Bruk den, og si hvem som laget den", tenkt: true }) }] },
    { snakk: "Hva ville du ha stemt? Finn først det sterkeste argumentet mot ditt eget syn. Er det noe i de to innleggene som ikke egentlig handler om musikk?" },
    { gjor: "Nå er det dere. Lag en konsert på 15 til 30 minutter som er **om** noe.\n\n1. **Finn en ting.** En lyd, en sang eller et sted folk der dere bor, kjenner uten å tenke over det.\n2. **Finn ut hvor den kommer fra.** Spør, let i arkiv, og skriv ned kildene.\n3. **Spør om lov.** Gjør det før dere lager fem utgaver.\n4. **Planlegg baklengs** fra datoen (1A). Alle har en rolle på scenen eller rundt den.\n5. **Minst fem numre:** ett fremført live fra noter eller øre, ett programmert, ett med dans eller bevegelse, ett som er eldre enn 100 år, og ett dere har laget om vår tid.\n6. **Skriv** program og omtale med grep og virkning, og navngi alle opphavere.\n7. **Gjennomfør.** Regn med at noe går galt, og bestem hvem som da gjør hva.\n8. **Evaluer** innen en uke, mens dere husker det.", navn: "Deres siste nummer" },
    `### Etterpå: å vurdere uten å såre

En evaluering skal gjøre neste konsert bedre. Den skal ikke finne en skyldig. Bruk tre kolonner, og fyll dem hver for dere før dere snakker sammen.`,
    { f: skjema([["Dette virket, og derfor", "Dette skjedde ikke som planlagt", "Dette gjør jeg annerledes neste gang"], ["", "", ""], ["", "", ""], ["", "", ""]], 40), t: "Skriv om hva som skjedde, ikke om hvordan folk er." }
  ], oppg: [
    O(1, "Hva er «eneren» i musikk?", "Det første slaget i takten."),
    O(2, "Hvorfor kunne ingen lese navnet i utgaven fra 2011?", "Første tone var endret fra B til H, så det sto «Hea Hegge». Endringen skjulte den første bokstaven i navnet."),
    O(3, "Risten foreslår å signere en melodi på samme måte. Hvorfor går det ikke med hennes navn, men med *Ebba* eller *Gabe*? Lag en melodi på fire takter i 4/4 der eneren i hver takt staver et av de to navnene.", "I Risten er det bare E som er et tonenavn på norsk. For Ebba må takt 1–4 begynne på E, B, B og A. For Gabe må de begynne på G, A, B og E. Resten av taktene er frie. Kontroller at hver takt har fire slag."),
    O(4, "Kommunen skrev «Opphav skal ikke oppgis». Var det galt? Vurder med de tre spørsmålene lov, rettferdig og klokt.", "Lov: Retten til å bli navngitt kan normalt bare gis bort for avgrenset bruk, så det er minst usikkert om det holdt i 32 år. Rettferdig: Kommunen var arbeidsgiver og hadde nettopp strøket sangen hennes, så maktforholdet var skjevt. Klokt: Nei, for de mistet historien om sin egen musikk. Andre vurderinger kan også begrunnes."),
    O(5, "Skriv vedtaket i kommunestyret: hva som skal spilles i det nye systemet, hvorfor, hva det skal koste, og hvordan opphavet skal oppgis. Ta med én innvending og svaret på den.", "Et godt vedtak er kort og kan gjennomføres. Det sier hva som brukes, hvem som får betalt og hvor lenge avtalen gjelder. Det nevner opphavet, og det svarer rettferdig på en innvending, for eksempel om kostnaden eller om at mange er lei av musikken.")
  ] },

  { navn: "Siste prøve: hele boka", km: "KM13730 KM13735 KM13732 KM13731 KM13736 KM13737 KM13738 KM13734 KM13733 KM13739", inn: [
    `Du er ferdig med musikk som fag i grunnskolen. Karakteren i musikk er en standpunktkarakter. Den bygger på hva du har vist i faget, praktisk og muntlig og skriftlig. Denne delen hjelper deg å finne ut hva du kan vise.

### Det du skal kunne nå

Under står de ti målene for musikk etter 10. trinn, skrevet som ting du kan gjøre. Sett ett kryss i hver rad, og vær ærlig. Ingen skal se det uten at du vil.`,
    { f: skjema([["Jeg kan …", "Ja, og jeg kan vise det", "Nesten", "Må øve"], ...["synge, spille og danse et variert repertoar, også sammen med andre", "fortelle hvordan musikktradisjoner, også samiske, bevares og fornyes", "planlegge og gjennomføre øving og en framføring sammen med andre", "skape og programmere musikk med lyder fra ulike kilder", "beskrive hva jeg hører og opplever, og hvilke virkemidler som er brukt", "prøve ut musikalske ideer og begrunne valgene mine", "bruke gehør og ulike måter å notere på når jeg øver og lager musikk", "bruke fagord når jeg øver, skaper og snakker om musikk", "vise hvordan historie og samfunn påvirker musikk, og lage noe om vår tid", "drøfte hva musikk betyr i samfunnet, og etiske spørsmål"].map(x => [x, "", "", ""])], 26), t: "De ti målene, forenklet. Du finner dem ordrett i læreplanen." },
    `### Gjør en samtale av det

Kommer du til en vurderingssamtale og sier «jeg kan spille bass», vet læreren lite. Bygg svaret i tre lag:

1. **Hva jeg gjorde.** «Jeg spilte basslinja i Baklysblues på konserten.»
2. **Hvordan jeg kom dit.** «Jeg fikk ikke til byttet mellom takt 4 og 5, så jeg sløyfet de to taktene i 60 slag i minuttet og økte med fire om gangen.»
3. **Hva jeg skjønner nå.** «Byttet går til subdominanten. Når jeg tenker det, hører jeg det før jeg spiller det.»

Det tredje laget er det som skiller. Du viser at du ikke bare har gjort noe, men lært noe du kan bruke igjen.

### En siste ting å høre på

Under er en låt som bare finnes som arrangement. Det er mange valg å forklare her, og det finnes ingen fasit for alle.`,
    { f: sporkart(["intro", "vers", "refreng", "vers", "refreng", "bro", "refreng"], [4, 16, 8, 16, 8, 8, 16], { Sang: [0, 1, 1, 1, 1, 0, 1], Gitar: [1, 1, 1, 1, 1, 0, 1], Bass: [0, 0, 1, 1, 1, 1, 1], Trommer: [0, 0, 1, 1, 1, 0, 1], Kor: [0, 0, 0, 0, 1, 1, 1] }), t: "«Låta uten navn». Tempo 96, 4/4. Bruk den til oppgavene under." },
    { f: akkrad([["vers", "Am F C G:8"], ["refreng", "C G Am F:8"], ["bro", "F Fm C C:8"]], { merk: { 2: [1] } }), t: "Akkordene i låta. Ruten som er merket, hører ikke til i C-dur." },
    `Legg merke til hvor mye du kan si om en låt du aldri har hørt. Du ser at broen tar vekk alt som holder den på bakken. Du ser at bassen først kommer i refrenget, og at det må kjennes. Du ser en lånt akkord midt i broen, akkurat der låta er mest naken. For ett år siden var dette ruter med bokstaver. Nå er det musikk.

Resten av prøven er delt i ti oppgaver, én for hvert mål. Du trenger ikke ta dem i rekkefølge. De fem første kan du svare på med en gang. De fem siste trenger tid, et instrument eller andre mennesker.`,
{ eks: "Et mønstersvar på en av oppgavene: Hvorfor føles siste refreng større enn det andre, når lagene er de samme?", los: ["**Se i tabellen:** Refreng 2 og refreng 3 har begge sang, gitar, bass, trommer og kor. Lagene er like.", "**Se hva som kommer før:** Før refreng 2 kommer et vers med fire lag. Før refreng 3 kommer en bro med to.", "**Regn på spranget:** Fra 4 til 5 er ett lag mer. Fra 2 til 5 er tre lag mer.", "**Se på lengden:** Refreng 2 er på 8 takter, refreng 3 på 16. Det siste får tid til å bli.", "**Svar:** Det er ikke refrenget som er større. Det er *avstanden dit*. Musikk er forhold mellom ting, og ikke tingene hver for seg."] },
    `Slik kan du svare på de fleste spørsmål av typen *hvorfor virker dette?*: Se etter hva som kommer rett før, og regn på forskjellen.

Det siste er verdt å ta med seg videre. En tone er verken riktig eller gal før den står ved siden av en annen. En pause er bare stille til noen har spilt. Og 32 sekunder ingen la merke til, kan vise seg å være noens navn.`,
  ], oppg: [
    O(1, "Hvor mange takter er låta, og hvor lenge varer den i tempo 96? (Mål: notasjon)", "4 + 16 + 8 + 16 + 8 + 8 + 16 = 76 takter. 76 · 4 = 304 slag. 304 : 96 ≈ 3,17 minutter, altså omtrent 3 minutter og 10 sekunder."),
    O(2, "Hva heter akkordtypen som er merket, og hva slags virkning kan den ha? (Mål: fagbegreper)", "Fm er en lånt akkord fra c-moll. Den gjør F-dur mørkere i et øyeblikk, og tonen Ass vil ned til G i C-dur."),
    O(3, "Hvilke fem ting må være på plass i en plan for å øve inn låta på fire uker? (Mål: samarbeid og øving)", "For eksempel: datoen og rekkefølgen baklengs fra den, hvem som gjør hva, hva som er vanskeligst og skal øves først, en generalprøve, og hva som skjer hvis noen blir syke."),
    O(4, "Broen er uten trommer og gitar. Foreslå to andre løsninger, og begrunn hvilken av de tre du ville valgt. (Mål: prøve ut og begrunne)", "For eksempel full stopp i to takter før siste refreng, eller at koret synger broen alene. En god begrunnelse handler om energi og forventning: Hva skal refrenget komme som en kontrast til?"),
    O(5, "Skriv to setninger med grep og virkning om overgangen fra broen til siste refreng. (Mål: formidle opplevelser)", "For eksempel: «Etter åtte takter med bare kor og bass kommer trommene, gitaren og stemmen tilbake samtidig. Det kjennes som å gå ut av en tunnel.»"),
    O(3, "Lag låta: Programmer eller spill inn arrangementet. Minst én lyd skal være tatt opp der du bor. (Mål: skape med ulike lydkilder)", "Kontroller mot tabellen: Kommer hvert spor inn på riktig sted? Hører man lyden du tok opp, og er det en grunn til at den er der?"),
    O(4, "Velg en tradisjon fra kapittel 3. Forklar på ett minutt, muntlig, hvordan den er blitt bevart, og hvordan den fornyes. (Mål: tradisjoner)", "Et godt svar nevner navn, sted og tid, minst én måte den er bevart på (noter, opptak, læremester, bruk) og en utøver som gjør noe nytt med den. Det unngår å snakke om en gruppe som om alle var like."),
    O(4, "Skriv en tekst til broen på fire korte linjer om noe som skjer nå der du bor. Finn ett faktum og én kilde først. (Mål: samfunn og samtid)", "Et godt svar har ett konkret bilde, ett faktum som stemmer, og sier ikke rett ut hva lytteren skal føle."),
    O(5, "En reklamekunde vil kjøpe låta til en annonse for et pengespill. Bandet er uenig. Skriv et argument for hver side, og et forslag dere kan enes om. (Mål: etiske spørsmål)", "For: Det kan betale studio og gi mange nye lyttere, og ingen tvinges til å spille. Mot: Musikken gir varen en god følelse, og noen blir avhengige. Et forslag kan være å si nei til denne kunden, men bli enige om en liste over hva låta kan brukes til."),
    O(5, "Framfør låta, eller en annen fra boka, for noen utenfor klassen. Skriv etterpå hva du gjorde, hvordan du kom dit, og hva du skjønner nå. (Mål: utøve)", "Svaret skal ha alle de tre lagene. Det siste bør være noe du kan bruke på en helt annen låt.")
  ] },

  { navn: "Å slå opp i", km: "KM13738 KM13734", inn: [
    `Denne delen er til å bla i. Bruk den når du øver, når du lager musikk, og når du er sikker på at du visste det i går.

### Tonenavn, norsk og internasjonalt`,
    { f: F.klaver({ fra: "C4", til: "C5", navn: true }), t: "De hvite tangentene heter C, D, E, F, G, A og H på norsk. Den svarte rett under H heter B." },
    { tab: [["Norsk", "Internasjonalt", "Skrives også"], ["H", "B", ""], ["B", "B♭", "Bb"], ["Ciss / Dess", "C♯ / D♭", "C# / Db"], ["Diss / Ess", "D♯ / E♭", "D# / Eb"], ["Fiss / Gess", "F♯ / G♭", "F# / Gb"], ["Giss / Ass", "G♯ / A♭", "G# / Ab"]], t: "Kryss (♯) hever en halvtone, og navnet får -iss. B (♭) senker en halvtone, og navnet får -ess, men A blir Ass og E blir Ess." },
    `I denne boka står akkordene med norske navn når de er skrevet i teksten. Finner du grep på nettet, er de nesten alltid internasjonale: Der er *B* det vi kaller H-dur.

### Når arket og lyden ikke er like

- **Klarinett og trompet i B** klinger en hel tone lavere enn det som står. Skriv stemmen en hel tone opp.
- **Altsaksofon i Ess** klinger ni halvtoner lavere enn det som står.
- **Gitar og bass** klinger en oktav lavere enn det som står, men tonenavnene er de samme.

### Noteverdier og pauser`,
    { f: F.noter("H4:4 | H4:2 H4:2 | H4 H4 H4 H4 | H4:.5 H4:.5 H4:.5 H4:.5 H4:.5 H4:.5 H4:.5 H4:.5", { takt: "4/4", b: 620, alt: "Helnote, halvnoter, fjerdedeler og åttedeler" }) + F.noter("r:4 | r:2 H4:2 | r H4 H4 H4 | r:.5 H4:.5 H4 H4:2", { takt: "4/4", b: 620, alt: "Helpause, halvpause, fjerdedelspause og åttedelspause" }), t: "Øverst: helnote, halvnoter, fjerdedeler og åttedeler. Nederst: pausene med samme lengder, først i hver takt." },
    { tab: [["Note", "Slag i 4/4", "Med prikk"], ["helnote", "4", "6"], ["halvnote", "2", "3"], ["fjerdedel", "1", "1 ½"], ["åttedel", "½", "¾"], ["sekstendel", "¼", "3⁄8"]], t: "Prikken legger til halvparten. Det nederste tallet i taktarten sier hvilken note som teller: 6/8 er seks åttedeler." },
    `### Avstander i halvtoner`,
    { tab: [["Intervall", "Halvtoner", "Fra C"], ["liten / stor sekund", "1 / 2", "Dess / D"], ["liten / stor ters", "3 / 4", "Ess / E"], ["kvart", "5", "F"], ["tritonus", "6", "Fiss / Gess"], ["kvint", "7", "G"], ["liten / stor sekst", "8 / 9", "Ass / A"], ["liten / stor septim", "10 / 11", "B / H"], ["oktav", "12", "C"]], t: "Skal du måle et intervall, så tell stegene mellom tonene og ikke tonene selv." },
    { tab: [["Akkord", "Halvtoner fra grunntonen", "Med C nederst"], ["C (dur)", "0 – 4 – 7", "C E G"], ["Cm (moll)", "0 – 3 – 7", "C Ess G"], ["C7", "0 – 4 – 7 – 10", "C E G B"], ["Cmaj7", "0 – 4 – 7 – 11", "C E G H"], ["Cm7", "0 – 3 – 7 – 10", "C Ess G B"], ["Csus4", "0 – 5 – 7", "C F G"], ["Cdim", "0 – 3 – 6", "C Ess Gess"]], t: "Oppskrifter på akkorder. Bytt ut C med den grunntonen du trenger, og tell på nytt." },
    `### Skalaer`,
    { tab: [["Skala", "Steg i halvtoner", "Eksempel"], ["dur", "2 2 1 2 2 2 1", "C D E F G A H C"], ["moll", "2 1 2 2 1 2 2", "A H C D E F G A"], ["dorisk", "2 1 2 2 2 1 2", "D E F G A H C D"], ["miksolydisk", "2 2 1 2 2 1 2", "G A H C D E F G"], ["durpentaton", "2 2 3 2 3", "C D E G A C"], ["mollpentaton", "3 2 2 3 2", "A C D E G A"], ["blues", "3 2 1 1 3 2", "A C D Ess E G A"]], t: "Stegene er alltid tolv til sammen. Moll er her naturlig moll. Ofte heves det sjuende trinnet, så E i a-moll blir E-dur med Giss." },
    `### Kvintsirkelen

Gå med klokka, og du legger til ett kryss. Gå mot klokka, og du legger til én ♭. Naboer deler alle toner unntatt én, så det er lett å skifte til en nabo.`,
    { f: kvint(), t: "Dur ytterst, moll med samme fortegn innenfor. Tonika, subdominant og dominant er alltid tre naboer: F – C – G." },
    { tab: [["Toneart", "I", "ii", "iii", "IV", "V", "vi"], ["C-dur", "C", "Dm", "Em", "F", "G", "Am"], ["G-dur", "G", "Am", "Hm", "C", "D", "Em"], ["D-dur", "D", "Em", "F♯m", "G", "A", "Hm"], ["A-dur", "A", "Hm", "C♯m", "D", "E", "F♯m"], ["F-dur", "F", "Gm", "Am", "B", "C", "Dm"], ["B-dur", "B", "Cm", "Dm", "Ess", "F", "Gm"]], t: "Akkordene i seks vanlige durtonearter. Skal du flytte en låt, så finn romertallet og les av i den nye raden." },
    `### Vanlige rekker

- **I – V – vi – IV:** popens mest brukte. I G-dur: G – D – Em – C.
- **I – vi – IV – V:** femtitallsrekka. I C-dur: C – Am – F – G.
- **I – IV – I – I | IV – IV – I – I | V – IV – I – V:** en vanlig bluesrunde på tolv takter.
- **I – IV – iv – I:** lån fra moll. I C-dur: C – F – Fm – C.

### Grep`,
    { rad: ["C", "G", "Am", "Em"].map(a => ({ f: F.grep("gitar", a), t: `**${a}** på gitar` })) },
    { rad: ["F", "D", "Dm", "E"].map(a => ({ f: F.grep("gitar", a), t: `**${a}** på gitar` })) },
    `### Tempo, styrke og form`,
    { tab: [["Ord", "Betyr", "Slag i minuttet, omtrent"], ["largo", "bredt og langsomt", "40–60"], ["adagio", "rolig", "66–76"], ["andante", "gående", "76–108"], ["allegro", "hurtig og livlig", "120–168"], ["presto", "svært hurtig", "168–200"]], t: "Tallene er omtrentlige, og ordene har betydd ulike ting til ulike tider." },
    { tab: [["Tegn", "Betyr", "Tegn", "Betyr"], ["*pp*", "svært svakt", "*cresc.*", "gradvis sterkere"], ["*p*", "svakt", "*dim.*", "gradvis svakere"], ["*mf*", "middels sterkt", "*rit.*", "gradvis langsommere"], ["*f*", "sterkt", "*D.C.*", "fra begynnelsen"], ["*ff*", "svært sterkt", "*D.S. al Coda*", "fra tegnet, så til coda"]], t: "Styrkegrader og beskjeder i notene." },
    `### Regn det ut

- **Hvor lenge varer det?** Antall slag · 60 : tempo = sekunder. 16 takter i 4/4 i tempo 80: 64 · 60 : 80 = **48 sekunder**.
- **Hva er tempoet?** Tell slag i 15 sekunder, og gang med 4.
- **Hvor lang er en forsinkelse på ett slag?** 60 000 : tempo = millisekunder. I tempo 120: **500 ms**.

### Ta vare på hørselen

Det er styrken *og* tiden som teller. Ved 85 dB regnes 12 og en halv time i uka som trygt for voksne, ved 100 dB bare 20 minutter. Stå aldri rett foran høyttaleren, bruk ørepropper på konsert, og gi ørene ro etterpå. Går ikke pipingen over, så snakk med helsesykepleier eller lege.

### Periodene i vestlig kunstmusikk`,
    { tab: [["Periode", "Omtrent", "Hør på"], ["barokk", "1600–1750", "Bach: Preludium i C-dur"], ["klassisisme", "1750–1820", "Haydn, Mozart, Beethoven"], ["romantikk", "1820–1900", "Verdi, Grieg, Backer Grøndahl"], ["modernisme og videre", "fra 1900", "Schaeffer, Cage, Reich, Ratkje"]], t: "Ordene er satt på i ettertid, og grensene er flytende. De gjelder bare én av mange musikkhistorier." },
    `### Tidslinje for boka`,
    { tab: [["År", "Hva"], ["omtrent 1300", "Ballader som *Rolandskvadet* spres muntlig i Norden"], ["1722", "Bach samler første bind av *Das Wohltemperierte Klavier*"], ["1801", "Beethovens «Måneskinnssonate»"], ["1864", "«Ja, vi elsker» synges 17. mai"], ["1877", "Lyd kan tas opp og spilles av igjen"], ["1899", "*Maple Leaf Rag* av Scott Joplin"], ["1903", "Griegs *Slåtter*"], ["1939", "Billie Holiday synger «Strange Fruit»"], ["1948", "Pierre Schaeffer lager musikk av opptak av tog"], ["1973", "Festen i Bronx som regnes som starten på hiphop"], ["1989", "Sametinget åpnes, og Mari Boine gir ut *Gula Gula*"], ["2026", "En domstol i München behandler KI-trening på musikk"]], t: "Tolv årstall å henge resten på." },
    `### Og hvis du vil mer

Kulturskolen, korps, kor, band på fritidsklubben og UKM er åpne for flere enn dem som allerede er flinke. På videregående kan du velge musikk, dans og drama, og fag med musikk finnes også andre steder. Men du trenger ikke velge noe som helst for å fortsette. Du trenger noe å spille på, noen å spille med og en dag dere har bestemt dere for.`
  ], oppg: [
    O(1, "Du finner et grep på nettet som heter *B♭*. Hva heter akkorden på norsk?", "B-dur."),
    O(2, "Flytt rekka C – Am – F – G til D-dur.", "I – vi – IV – V i D-dur er D – Hm – G – A."),
    O(2, "Bygg D7, Dm7 og Dmaj7 med oppskriftene.", "D7: D – Fiss – A – C. Dm7: D – F – A – C. Dmaj7: D – Fiss – A – Ciss."),
    O(3, "En skala har stegene 2 2 1 2 2 1 2. Hva heter den, og hvilke toner får du fra D?", "Miksolydisk. Fra D: D – E – Fiss – G – A – H – C – D."),
    O(3, "En låt på 24 takter i 4/4 går i tempo 72. Hvor lenge varer den?", "24 · 4 = 96 slag. 96 · 60 : 72 = 80 sekunder, altså 1 minutt og 20 sekunder."),
    O(4, "Hvor mange fortegn har A-dur, og hvilken molltoneart har de samme?", "Tre kryss. Fiss-moll har de samme."),
    O(5, "En sanger synes F-dur er for høyt og vil ned en liten ters. Hvilken toneart blir det, og hvordan blir rekka F – C – Dm – B?", "En liten ters ned fra F er D. I – V – vi – IV i D-dur blir D – A – Hm – G.")
  ] }
  ],
  sam: ["Musikk får mening av det vi opplever sammen med den. Mange minner er knyttet til låter fra ungdomstiden.", "En sammenheng er ikke det samme som en årsak. Spør hvem som var med, hvor mange og hvor lenge.", "Skriv grep + virkning, og stryk alt som passer til hvilken som helst låt.", "Et prosjekt blir bra når noen spør, noen planlegger baklengs, og alle vet hva de gjør når det går galt.", "Musikk er alltid laget av noen. Finn ut hvem, og si det."] }
]; }];
}
