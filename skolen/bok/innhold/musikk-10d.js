/* Musikk 10, kapittel 3: Norge, Sápmi og levende tradisjon. Forklaringene om gåten står øverst i musikk-10.js */
{
BOKER["musikk-10"].mer = [...(BOKER["musikk-10"].mer || []), () => { const { S, GUL, ROD, BLA, GRONN, ORA, LILLA, P, C, R, TX, strek, fig, seri, VENT, rekke, ventStk, partitur, kapbilde, sang, O } = BOKER["musikk-10"].v();
// Hvem lærte av hvem: ruter med piler
const slekt = (l, piler, alt) => fig(620, 190, R(0, 0, 620, 190, "#f8f9fc", 10, 1.6, "#c9cfdd") + piler.map(([a, b]) => { const [, x1, y1] = l[a], [, x2, y2] = l[b]; return strek(`M${x1 + 62} ${y1}L${x2 - 62} ${y2}`, "#5a6480", 2.6) + strek(`M${x2 - 74} ${y2 - 7}l11 7-11 7`, "#5a6480", 2.6); }).join("") + l.map(([n, x, y, f]) => R(x - 60, y - 22, 120, 44, f || "#e6edf7", 8, 2) + TX(x, y + 7, n, { s: 19 })).join(""), alt, 560);
return [
{ navn: "Norge, Sápmi og levende tradisjon", f: kapbilde("4", ["hardingfele", "munnharpe", "notestativ"]), laer: ["hvordan musikk har vært med på å fortelle hvem «vi» er, og hvem som ble holdt utenfor", "hva joik og ny samisk musikk har betydd, før og nå", "hvordan tradisjoner blir bevart og fornyet, og hvem som bestemmer", "å bruke noter, opptak og læremestere som kilder"],
  inn: [
    `Kommunen har en spørreundersøkelse gående. Spørsmål 7 er: *Hvilken musikk er typisk for Lomvær?* Svaralternativene er korpset, koret, en gammel bruremarsj og «annet». Av 212 svar har 131 krysset av for «annet». De fleste av dem har skrevet det samme: *Musikken i telefonen.*

«Det er jo ikke lokal musikk», sier Birk, som er kommunikasjonsrådgiver. «Det er bare noe som var der.»

«Hvor lenge må noe være der før det er vårt?» spør Samira.`,
    { tenk: "Hva svarer du Samira? Bruk et eksempel på musikk eller mat som mange regner som norsk, men som har kommet utenfra.", svar: "For eksempel: Trekkspillet og valsen kom utenfra på 1800-tallet, men regnes nå som en del av norsk dansemusikk. Tid er ikke nok alene. Det avgjørende ser ut til å være at folk tar det i bruk og gir det mening." }
  ],
  del: [
  { navn: "Hvem er «vi»?", ferd: ["mu10-norsk"], antall: [1, 1, 1, 1, 0], inn: [
    `### Et land leter etter seg selv

I 1814 fikk Norge egen grunnlov, men landet kom i union med Sverige samme år. I nesten hundre år var det et spørsmål som krevde svar: Hvis vi er et eget folk, hva er det som er *vårt*? Kunstnerne lette på bygdene. Der fantes sagn, dialekter og musikk som ikke lignet det man hørte i København og Stockholm. Retningen kalles **nasjonalromantikk**, og den fantes i mange land i Europa på samme tid.

Organisten **Ludvig Mathias Lindeman** reiste rundt og skrev ned melodier etter folk som sang og spilte. I januar 1849 sto spelemannen **Torgeir Augundsson**, kalt Myllarguten, på konsertscenen i Christiania sammen med fiolinisten Ole Bull. En hardingfelespiller fra Telemark spilte for byens finere borgere. Musikken var ikke ny. Det var publikum som var nytt.`,
    { f: F.bilde("nasjonalromantikk", { navn: true, anim: false }), t: "Folkemusikken inn i konsertsalen. Hva blir annerledes når dansemusikk skal høres av folk som sitter stille?" },
    `### En sang uten vedtak

Teksten til **Ja, vi elsker** ble trykt første gang i 1859. Bjørnstjerne Bjørnson skrev den. Fetteren hans, Rikard Nordraak, laget melodien fire–fem år senere. 17. mai 1864, da Grunnloven fylte 50 år, ble den sunget offentlig for første gang. Så tok folk den i bruk. Stortinget vedtok den ikke som nasjonalsang før **11. desember 2019**. I 155 år var den nasjonalsang fordi folk sang den, ikke fordi noen hadde bestemt det.`,
    ...sang("ja_vi_elsker", { deler: [[1, 6], [7, 12], [13, 20]], t: "Legg merke til hvordan melodien går trinnvis nedover i begynnelsen, og hvor den når toppen.", gjor: "1. Syng verset, og finn frasene. Hvor er det naturlig å puste?\n2. Les teksten som om du aldri har sett den før. Hvem er «vi»? Hvem er med på bildet, og hvem ser du ikke?\n3. Lag en ny utgave uten å endre tonene: bare én stemme og en lang basstone, svært langsomt. Hva skjer med følelsen?\n4. Diskuter: Finnes det måter å bruke en nasjonalsang på som du synes er feil?" }),
    `### Fra fele til flygel

I 1888 skrev spelemannen **Knut Dahle** til Edvard Grieg. Han var gammel og redd for at slåttene hans skulle bli borte. Det tok mange år, men i 1901 satt fiolinisten Johan Halvorsen med Dahle og skrev ned slåttene. Grieg satte dem så for klaver i **Slåtter**, opus 72, trykt i 1903.`,
    { tab: [["Dette ble bevart", "Dette ble endret", "Dette ble borte"], ["melodien, tone for tone", "rytmen, rettet inn etter notene", "understrengene som klinger med"], ["navnet på spelemannen", "harmoniene, som er Griegs egne", "buen, foten i gulvet og danserne"]], t: "Én slått, to instrumenter. Fordi den ble skrevet ned, kan den spilles i Tokyo. Fordi den ble skrevet ned, låter den ikke lenger som hos Dahle." },
    `Ingen av delene er løgn. Griegs klaverstykker er mesterverk, og Dahles slåtter er mesterverk. De er ikke det samme verket.

### Hvem mangler?

De som samlet, skrev ned det de syntes var *norsk og verdifullt*. Det betyr at de også valgte bort. Musikken til samene, kvenene og romanifolket kom sjelden med i fortellingen om det norske. Det var ikke fordi den ikke fantes. I samme tid førte staten en politikk der samer og kvener skulle bytte språk og kultur, og romanifolket ble utsatt for hard tvang, blant annet ved at mange barn ble tatt fra foreldrene.

Derfor er dette det nyttigste spørsmålet du kan stille til en musikkhistorie: *Hvem mangler, og hvem bestemte det?*`,
    { eks: "Les setningen: «Folkemusikken i Norge er slåtter for hardingfele fra Telemark, Hallingdal og Vestlandet.» Hva stemmer, og hva mangler?", los: ["**Finn det som stemmer:** Hardingfela står sterkt i nettopp disse områdene, og slåttene er folkemusikk.", "**Se etter ordet som gjør for mye:** «er» sier at dette er alt.", "**Hvem mangler i Norge?** For eksempel vanlig fele i Trøndelag og på Østlandet, kveding, langeleik, munnharpe og trekkspill.", "**Hvem mangler enda mer?** Samisk joik, kvensk sang, romanifolkets viser og musikken til folk som har flyttet hit de siste femti årene.", "**Skriv om:** «Slåtter for hardingfele er *én* av tradisjonene i Norge, og den sto sentralt da man på 1800-tallet skulle vise hva som var norsk.» Nå er den sann, og den forklarer også hvorfor de andre er mindre kjent."] },
    `### Tre fortellinger som sjelden står på plakaten

**Hun som ble glemt.** Agathe Backer Grøndahl (1847–1907) var konsertpianist i Europa og skrev flere hundre stykker og sanger. Grieg beundret henne. Likevel nevner mange oversikter bare Grieg. Verkene hennes er blitt tatt fram igjen de siste tiårene, fordi noen lette.

**Han som valgte feil side.** Christian Sinding var en av landets mest kjente komponister. Omtrent åtte uker før han døde i 1941, ble han medlem av det norske nazipartiet, Nasjonal Samling. Skjemaet hadde andre fylt ut. Etter krigen ble musikken hans nesten ikke spilt. Fagfolk er fortsatt uenige om hvor mye han forsto, for han var 85 år og hadde dårlig helse. Musikken er den samme som før. Hva skal vi gjøre med den?

**Lyden som ble eksport.** På begynnelsen av 1990-tallet lagde noen få unge band i Norge en rå og kald form for metal. **Black metal** er i dag noe av det utlendinger oftest kobler til norsk musikk. Historien har en alvorlig side: Enkelte i miljøet brente kirker, og det ble begått drap. De ble dømt. De aller fleste som spiller og hører på sjangeren i dag, tar avstand fra det. En ærlig musikkhistorie forteller begge deler.`,
    `### «Norsk» fortsetter å endre seg`,
    { f: F.tidslinje([[1864, "Ja, vi elsker synges 17. mai"], [1903, "Griegs Slåtter"], [1961, "Jazzfestival i Molde"], [1985, "Take On Me av a-ha"], [2010, "Karpe blir Årets spellemann"]], { fra: 1850, til: 2020, b: 640 }), t: "Fem stopp. I 2010 vant en hiphopgruppe tittelen «Årets spellemann» for første gang. Ordet spellemann hadde fått en ny betydning." },
    `Mye av det mange kaller norsk, kom utenfra: fela, valsen, polkaen, trekkspillet, jazzen, rapen. En melodi er ikke norsk fordi den alltid har vært her. Den blir norsk når folk her gjør noe med den som ikke ble gjort andre steder. Rap på sunnmørsdialekt er et godt eksempel. Ingen andre i verden kunne funnet på det.

Det betyr også at «norsk» aldri er ferdig. Hver gang noen sier «typisk norsk», tar de et valg om hvem som er med.`,
    { gjor: "1. Spør tre voksne som har vokst opp på ulike steder, i Norge eller andre land: Hvilken sang kunne alle der du vokste opp?\n2. Hør dem. Skriv for hver: språk, sted, tid, og hvem som lærte den bort.\n3. Lag en spilleliste med tittelen «Vi». Den skal ha seks låter, og ingen av dem får være med bare fordi den er pen.\n4. Skriv en tekst på fem setninger: Hvem er med i ditt «vi»? Hvem kunne ha protestert på lista?", navn: "Lag spillelista «Vi»" },
    { feil: "«Folkemusikk er musikk som ingen har laget.»", rett: "Noen har laget den, og mange har endret den. Vi vet bare sjelden hvem. Ofte vet vi likevel mye: hvem som var kjent for å spille den, hvor, og hvem de lærte den av." },
    { visste: "Under den andre verdenskrigen var det forbudt med engelske titler på konsert i Norge. Jazzmusikerne fortsatte å spille, men kalte det «rytmemusikk» og ga låtene norske navn." }
  ], oppg: [
    O(1, "Hvorfor ble folkemusikken viktig for mange i Norge etter 1814?", "Landet var i union med Sverige, og mange ville vise at Norge hadde sin egen kultur og var et eget folk."),
    O(2, "Nevn én ting som ble bevart og én ting som ble borte da Knut Dahles slåtter ble til klaverstykker.", "Bevart: melodiene, og navnet på spelemannen. Borte: for eksempel klangen av understrengene, buebruken eller den frie rytmen."),
    O(3, "Ja, vi elsker ble vedtatt som nasjonalsang i 2019. Var den det før? Begrunn svaret fra to sider.", "Ja: Folk hadde brukt den som nasjonalsang i over 150 år, og alle kjente den igjen som det. Nei: Ingen hadde vedtatt det formelt. Svaret avhenger av om det er bruken eller vedtaket som teller."),
    O(4, "Velg en låt på norsk fra de siste ti årene. Finn minst tre ting i den som har kommet fra andre steder, og én ting som gjør den lokal.", "For eksempel: Trommene kommer fra amerikansk trap, bassen fra reggae og synthene fra tysk elektronisk musikk, mens dialekten og stedsnavnene gjør den lokal. Et godt svar peker på noe du faktisk kan høre."),
    O(5, "Kommunen vil skrive på nettsiden at ventemusikken er «vår lokale folkemusikk». Skriv ett argument for, ett mot, og et forslag til en mer presis setning.", "For: Den kjennes igjen av alle, den hører til stedet, og folk nynner den. Mot: Noen har laget den og kan være i live, så det er ikke en tradisjon som har gått fra person til person. For eksempel: «Musikken er blitt et lydmerke for Lomvær. Vi leter etter den som har laget den.»")
  ] },

  { navn: "Fra taushet til scene", ferd: ["mu10-samisk"], antall: [1, 1, 1, 1, 0], inn: [
    `Tenk deg at noe foreldrene dine sang for deg, var skambelagt på skolen. Ikke bare kjedelig, men galt. Tenk deg så at barnebarnet ditt synger det på en scene foran titusener. Mellom de to øyeblikkene ligger én av de viktigste fortellingene i norsk musikkhistorie.

### Et folk, fire land, flere språk

Samene er et **urfolk**. De bor i **Sápmi**, som strekker seg over deler av Norge, Sverige, Finland og Russland. Det finnes flere samiske språk, og de har hvert sitt ord for joik: *luohti* på nordsamisk, *vuolle* på lulesamisk og *vuelie* på sørsamisk. Å joike heter *juoigat* på nordsamisk.

Man joiker ikke *om* noen. Man joiker *noen*. En **personjoik** er en måte å gjøre et menneske til stede på, og den regnes som den personens egen, ikke som eiendommen til den som laget den. Man kan også joike dyr og steder.

I dag lages det rock, rap, jazz, pop, elektronika og kunstmusikk på samisk. Noe av det bruker joik, og noe gjør det ikke. Samisk musikk er ikke én ting.`,
    { f: F.bilde("samisk_konsert", { navn: true, anim: false }), t: "En samisk konsert i dag. Hør samiske utøvere selv, med navn på artisten og språket. Boka har verken noter eller lyd til joik, for den hører til hos dem som bruker den." },
    `### Hvorfor den ble stille

På 1600- og 1700-tallet kalte misjonærer og prester joiken for synd og trolldom. Samiske trommer ble samlet inn og brent, eller sendt til museer ute i Europa. Mellom 70 og 80 av de gamle trommene er kjent i dag.

Fra midten av 1800-tallet førte den norske staten en politikk som kalles **fornorsking**. Samiske og kvenske barn skulle lære norsk og slutte å bruke sitt eget språk. Joik ble mange steder forbudt i kirke og skole. I 2023 la **Sannhets- og forsoningskommisjonen** fram en rapport om hva dette hadde gjort med folk. 12. november 2024 beklaget Stortinget overgrepene mot samer, kvener, norskfinner og skogfinner.

En sang som ingen tør å synge høyt, kan bli borte på to generasjoner. Langs kysten i nord forsvant joiken nesten helt. I innlandet i Finnmark levde den videre.

### Det snur`,
    { f: F.tidslinje([[1968, "Joikuja, plate av Nils-Aslak Valkeapää"], [1980, "Sámiid ædnan i Eurovision"], [1989, "Sametinget åpner. Gula Gula av Mari Boine"], [1991, "Festivalen Riddu Riđđu starter"], [2013, "Vuelie åpner filmen Frost"]], { fra: 1960, til: 2020, b: 640 }), t: "Musikk og politikk side om side." },
    `**Nils-Aslak Valkeapää**, som også brukte navnet Áillohaš, ga ut plata *Joikuja* i 1968. Han satte joik sammen med gitar og andre instrumenter, og viste en ung generasjon at dette var deres.

På slutten av 1970-tallet ville staten bygge ut elva mellom Alta og Kautokeino til vannkraft. Samer og miljøvernere protesterte i flere år, blant annet med sultestreik foran Stortinget. Utbyggingen ble gjennomført, og i 1982 slo Høyesterett fast at vedtaket var gyldig. Protestene fikk likevel store følger: en egen **samelov**, en paragraf om samene i Grunnloven og et eget folkevalgt organ, **Sametinget**, som ble åpnet i 1989.

Midt i dette, i 1980, sendte Norge **«Sámiid ædnan»** til Eurovision. Sverre Kjelsberg sang, og Mattis Hætta joiket på direktesendt fjernsyn i hele Europa. Det gikk ikke så bra i poeng. Men mange husker akkurat hvor de satt.

I 1989 kom **Mari Boine** med *Gula Gula*, der joik møter rock og jazz, og tekstene handler om undertrykking og om å høre på dem som gikk foran. Etter henne kom mange, i alle retninger: Sofia Jannok, Marja Mortensson, KEiiNO med Fred Buljo, og ISÁK med Ella Marie Hætta Isaksen.

### Hvem bestemmer?

I 2013 begynte Disney-filmen *Frost* med **Vuelie**, laget av den sørsamiske komponisten Frode Fjellheim. Samtidig spurte mange: Når en av verdens største filmselskaper henter klær, landskap og musikk fra samisk kultur, hvem har de snakket med?

Før *Frost 2* i 2019 ble det gjort annerledes. Selskapet inngikk en avtale med sametingene i Norge, Sverige og Finland og med Samerådet. Samiske fagfolk ga råd, og filmen ble dubbet til nordsamisk. Barn i Karasjok kunne se en Disney-film på sitt eget språk.`,
    { regel: "**Å bli brukt:** Noen tar noe fra deg, og du får vite det når det er ferdig.\n\n**Å være med:** Du blir spurt tidlig, du kan si nei, navnet ditt står der, og du får noe igjen for det.", navn: "To svært ulike ting" },
    { eks: "En elev har skrevet: «Samene er kjent for å joike. Det er en gammel tradisjon som de brukte i reindrifta og rundt bålet.» Gjør teksten bedre.", los: ["**Gruppa som én person:** «Samene er kjent for» får alle til å se like ut. Mange samer joiker ikke, og de fleste har ikke rein.", "**Bare fortid:** «brukte» sier at det er over. Joik lages hver dag.", "**Ingen navn:** Velg en artist, et språk og et sted. Da kan leseren slå det opp.", "**Ny tekst:** «Marja Mortensson er en sørsamisk artist. Hun lærer gamle joiker av arkivopptak og lager nye. Sørsamisk snakkes av få, og for henne er musikken også en måte å holde språket levende på.»", "Teksten er like lang. Den sier mye mer, og den kan kontrolleres."] },
    `### Risten og spørsmålet

I klassen er det stort sett Risten som får spørsmålet. *Kan ikke du joike på konserten?*

«Jeg spiller bass», sier hun hver gang. «Spør meg om bass.»

Hun er ikke sint. Hun er lei av at én ting ved henne gjør at folk hopper over resten. Hadde noen spurt om *hun* ville ha med noe samisk i programmet, og hva, ville samtalen vært en annen. Til slutt er det hun som tar det opp selv. Hun vil spille en låt av et samisk band hun liker, med vreng på bassen. Hun har skrevet til bandet og spurt. De svarte på en time: *Ja! Send video.*`,
    `### Navn betyr noe

Legg merke til hvor mange ord i denne delen som er samiske: *Sápmi, juoigat, luohti, vuelie, gákti*. Lenge ble samiske ord og stedsnavn byttet ut med norske, på kart, skilt og i kirkebøker. Å bruke det riktige navnet og skrive det med riktige bokstaver er derfor mer enn rettskriving. Det er en måte å si at noen var der.

Det samme gjelder i et konsertprogram. «Trad. samisk» forteller nesten ingenting. Skriv hvem som har laget eller framført det, hvilket språk det er på, og hvilket område det kommer fra. Er du usikker på uttalen, så spør, eller hør artisten si det selv. Og øv på det før du står ved mikrofonen.`,
    { gjor: "1. Finn to samiske artister som er svært ulike, gjerne fra hvert sitt språkområde.\n2. Hør én låt av hver to ganger: først uten å lese noe, så med teksten eller en oversettelse.\n3. Skriv for hver: navn, språk, sted, sjanger, og hva artisten selv sier om låta.\n4. Lag en presentasjon på to minutter. Den skal ha minst ett sitat fra artisten og ingen setninger som begynner med «Samene er».\n5. Vil dere framføre noe samisk? Spør først den det gjelder. Er det en personjoik, må den personen spørres.", navn: "Lytt, og skriv presist" },
    { feil: "«Joik har alltid vært en del av norsk kultur, så den er alles.»", rett: "Joiken er samisk, og i lange perioder prøvde det norske samfunnet å få den bort. At noe er blitt populært, betyr ikke at det har skiftet eier. Det er derfor det hjelper å spørre." }
  ], oppg: [
    O(1, "Hva betyr det at man «joiker noen» og ikke «joiker om noen»?", "Joiken regnes ikke som en beskrivelse av personen. Den gjør personen til stede, og en personjoik hører til den som blir joiket."),
    O(2, "Hva var fornorskingen, og hva gjorde den med joiken?", "Det var den norske statens politikk for at samer og kvener skulle bytte språk og kultur. Joik ble mange steder forbudt i kirke og skole, og flere steder forsvant den nesten helt."),
    O(3, "Protestene mot utbyggingen i Alta stoppet ikke kraftverket. Hvorfor regnes de likevel som et vendepunkt?", "Fordi de førte til at samiske rettigheter ble satt på dagsordenen. Etterpå kom sameloven, en egen paragraf i Grunnloven og Sametinget."),
    O(4, "Sammenlign arbeidet med «Frost» (2013) og «Frost 2» (2019). Hva var forskjellen, og hva sier den om makt?", "Til den andre filmen var det en avtale med sametingene og Samerådet, samiske rådgivere og en nordsamisk dubbing. Forskjellen er om de som eier kulturen, får bestemme noe før det er ferdig. Den med mest penger og størst publikum har makt, men kan velge å dele den."),
    O(5, "En festival vil ha «et samisk innslag» og spør en elev om å joike. Skriv en e-post til festivalen der du forklarer hva som kan være problematisk, og foreslår en bedre framgangsmåte.", "Et godt svar er vennlig og konkret. Det sier at ingen bør være representant for et helt folk uten å ha bedt om det, og at «innslag» gjør musikken til pynt. Et bedre forslag er å kontakte samiske artister eller institusjoner tidlig, la dem velge selv hva de vil framføre, betale dem og bruke navnene deres i programmet.")
  ] },

  { navn: "Ta vare på, og gi videre", ferd: ["mu10-bevaring"], antall: [1, 1, 1, 0, 0], inn: [
    `Kommunearkivet holder til i kjelleren under biblioteket. Arkivar Ingebjørg har fått inn en pappeske etter et dødsbo. Den er merket «lyd, diverse». Nederst ligger en liten kassett fra en telefonsvarer. På lappen står det *12. mars 1998, IKKE SLETT*.

«Det er en feil», sier hun og setter den i en spiller. «Noen i kommunen ringte tilbake, fikk telefonsvareren og satte den på vent. Så svareren tok opp ventemusikken.»

Det suser. Så kommer melodien, tretten år før noen rettet på den. Risten har med seg stemmegaffel-appen, men hun trenger den ikke.

«B», sier hun. «Den første tonen er B. Ikke H.»`,
    { f: F.hor({ bpm: 60, spor: [{ n: VENT.mel94.replace(/ \|/g, "").split(" ").slice(0, 6).join(" "), i: "vibrafon", s: .8 }] }, { t: "Hør 1998", takt: "4/4", b: 460, alt: "Takt 1 og 2 av ventemusikken i 1998: B, A, F, så E, F, G" }) + F.lyder([{ bpm: 60, spor: [{ n: VENT.mel11.replace(/ \|/g, "").split(" ").slice(0, 6).join(" "), i: "vibrafon", s: .8 }] }], { navn: ["Hør 2027"] }), t: "Takt 1 og 2 slik de er på kassetten. B-en har et løst fortegn foran seg, for den hører ikke til i C-dur. Sammenlign med noten i begynnelsen av boka." },
    `Nå stemmer alt med bassen fra filen: B og D i bassen, B – A – F over. Det blir B-dur, en lånt akkord. Den som «rettet» den i 2011, fjernet det eneste i melodien som var uventet.

### Å bevare er å velge

Når noen tar vare på musikk, må de velge *hva* ved den som skal overleve.`,
    { tab: [["Måte", "Tar vare på", "Mister"], ["Noter", "tonene og formen", "klang, sving, pust"], ["Lydopptak", "akkurat den dagen", "alle andre måter å gjøre det på"], ["Læremester", "alt, også det ingen har ord for", "seg selv, til slutt"], ["Bruk", "at noen bryr seg", "den nøyaktige formen"]], t: "Fire måter å bevare på. Ingen er nok alene. Sterkest er de sammen." },
    `Kassetten er verdifull fordi ingen har pusset på den. Et arkiv tar vare på **originalen** også når det finnes en penere kopi. Det gjelder suset, feilene og lappen. Hadde Ingebjørg renset lyden og kastet kassetten, ville vi mistet beviset.

### Hvem har du den etter?

I norsk folkemusikk sier en spelemann gjerne hvem slåtten er *etter*: «Dette er en springar etter Knut Dahle.» Det er høflighet, men det er også kunnskap. Når noe går fra øre til øre, endrer det seg litt hver gang. Endringene blir et spor.`,
    { eks: "Fire utøvere spiller den samme frasen. Hvem har lært av hvem? Vi vet at Anna er eldst.", f: F.tabell([["", "1", "2", "3", "4", "5", "6", "7", "8"], ["Anna", "G", "A", "H", "D", "H", "A", "G", "G"], ["Bård", "G", "A", "C", "D", "H", "A", "G", "G"], ["Cato", "G", "A", "C", "D", "H", "A", "F♯", "G"], ["Dina", "G", "A", "H", "D", "C", "A", "G", "G"]]), los: ["Sammenlign hver med Anna. Bård er ulik på tone **3**. Cato er ulik på **3 og 7**. Dina er ulik på **5**.", "Bård og Cato deler den samme endringen på tone 3. Det er lite trolig at begge fant på nøyaktig det samme. Den ene har den fra den andre.", "Cato har én endring *til*. Da er det enklest å tenke at Bård endret først, og at Cato lærte av ham og endret litt mer.", "Dina deler ingen endring med de andre. Hun har den rett fra Anna.", { t: "Resultatet:", f: slekt([["Anna", 90, 95, "#ffe5a3"], ["Bård", 300, 55], ["Cato", 510, 55], ["Dina", 300, 140]], [[0, 1], [1, 2], [0, 3]], "Anna til Bård, Bård til Cato, og Anna til Dina") }, "Dette er den enkleste forklaringen, ikke et bevis. Cato kan ha hørt begge."] },
    `Forskere bruker metoden på gamle håndskrifter, på eventyr og på slåtter. 10B bruker den på ventemusikken: Kassetten fra 1998 har B, og filen fra 2011 har H. Da er 1998 nærmest kilden.

### Bevare eller fornye?

Skal en slått spilles slik den ble spilt i 1890? Eller må den forandres for å leve? Folk som er glad i den samme musikken, kan være dypt uenige om dette.`,
    { rad: [{ f: F.kilde("Hvis alle endrer litt, er det til slutt ingenting igjen. Noen må kunne den ordentlig, med den takten og de strøkene den har. Etterpå kan dere gjøre hva dere vil.", { slag: "Innlegg", tittel: "Først må den kunnes", tenkt: true }) }, { f: F.kilde("De gamle spelemennene endret hele tiden. Det var det som gjorde dem gode. En tradisjon som ikke får forandre seg, er et museum med levende folk i.", { slag: "Innlegg", tittel: "Den har alltid endret seg", tenkt: true }) }] },
    `Legg merke til at de ikke sier det motsatte av hverandre. Den første snakker om *rekkefølgen*: kunne, så endre. Den andre snakker om *retten* til å endre. Det går an å mene begge deler.

De fleste levende tradisjoner gjør nettopp det. Marja Mortensson bruker gamle arkivopptak for å ta tilbake sørsamisk joik, og synger den sammen med nye instrumenter. Elever i Setesdal lærer stev av folk som har lært av folk, og legger egne ord på dem.

### UNESCO og de to listene

FN-organisasjonen UNESCO har en liste over **immateriell kulturarv**: ting folk *gjør*. Der står musikk og dans fra Setesdal (2019), reggae fra Jamaica (2018) og gamelan fra Indonesia (2021). En helt annen ordning, **Memory of the World**, gjelder *dokumenter og arkiver*. Der kom Karl Tiréns joikeopptak fra 1913–1915 med i 2025. Den ene lista passer på det levende, og den andre på sporene.

### Urgammelt? Spør når

Mye som ser eldgammelt ut, er yngre enn oldeforeldrene dine tror. **Songdansen**, der man danser i ring til norske viser, ble satt i system av Hulda Garborg i 1902, med steg fra Færøyene. Gruppespillet på japanske **taiko**-trommer slik vi kjenner det fra scenen, begynte i 1951. Det gjør dem ikke mindre ekte. Men det lønner seg å spørre «Fra når?» og «Hvem sier det?».

### To gamle, på to måter

**Draumkvedet** ble skrevet ned i Telemark på 1840-tallet, etter folk som kunne det utenat. Det forteller om Olav Åsteson, som sover gjennom hele jula og drømmer at han vandrer til dødsriket.`,
    ...sang("draumkvedet", { t: "Melodien er skrevet i 3/4, men den som kveder, følger ordene. Notene er et kart, ikke et tog med rutetider.", gjor: "1. Les teksten høyt som en fortelling. Slå opp ordene du ikke forstår: *kveda* er å synge, og *einkvan nytan drengjen* er omtrent «en dugelig ung mann».\n2. Én synger, uten akkompagnement og uten takt. De andre lytter etter hvor hen puster.\n3. Bevar: Lær strofen så likt noten du kan. Forny: Lag et lydbilde under av fire lyder dere har tatt opp.\n4. Framfør begge utgavene rett etter hverandre. Hva trengte dere fra den første for å lage den andre?" }),
    ...sang("halling_orskog", { akk: false, t: "En hallingslått. Halling er en dans der én av gangen viser styrke, balanse og humor.", gjor: "1. Spill eller klapp de fire første taktene til de sitter. Sleng ikke på tempoet.\n2. Gå rundt med svikt i knærne. Foten treffer gulvet på slaget, og kroppen er lett imellom.\n3. Legg til kruk (dypt ned) og et sprett opp. Rydd plassen først, og varm opp.\n4. Forny: Bytt fela med en synthbass, eller legg en beat i 96 under. Hva måtte dere beholde for at det fortsatt var en halling?" }),
    { f: F.dansetrinn("halling", { kort: true }), t: "Tre byggeklosser i hallingen: gå med svikt, kruk og kast." },
    { gjor: "1. Lær bort en kort sang, regle eller dans til én person, uten å skrive noe ned.\n2. Den personen lærer den videre, og så én til. Fire ledd holder.\n3. Ta opp den siste utgaven med lov, og sammenlign med den første.\n4. Skriv: Hva overlevde alle leddene? Hva forsvant først? Var det tilfeldig?", navn: "Fire ledd" }
  ], oppg: [
    O(1, "Nevn én styrke og én svakhet ved å bevare musikk med noter.", "Styrke: tonene og formen kan leses av folk langt unna og lenge etter. Svakhet: klang, sving og små variasjoner kommer ikke med."),
    O(2, "Hva er forskjellen på UNESCOs liste over immateriell kulturarv og Memory of the World?", "Den første gjelder noe folk gjør, som musikk og dans. Den andre gjelder dokumenter og arkiver."),
    O(3, "Eva er eldst og spiller D – E – G – A – G – E. Filip spiller D – E – G – H – G – E, og Guro spiller D – D – G – H – G – E. Hvem har lært av hvem, mest sannsynlig?", "Filip lærte av Eva og endret tone 4 fra A til H. Guro har den samme endringen, og i tillegg D på tone 2. Hun lærte av Filip."),
    O(4, "Ingebjørg vil gi kassetten til 10B som gave etter konserten. Bør hun det? Begrunn.", "Helst ikke. Kassetten er en original og et bevis, og bør oppbevares i arkivet der den er trygg og kan finnes igjen. Klassen kan få en kopi av lyden. Det kan også hende at personer på opptaket må tas hensyn til."),
    O(5, "Skriv et innlegg på omtrent 150 ord om ventemusikken skal bevares uendret, fornyes eller begge deler. Ta med det beste argumentet til en som er uenig med deg.", "Et godt svar skiller mellom å bevare originalen (kassetten, filen) og å lage nye versjoner. Det tar opp at den som laget musikken, kan ha en mening om det, og det svarer på motargumentet i stedet for bare å nevne det.")
  ] },

  { navn: "Test deg selv: kapittel 3", km: "KM13735 KM13733", inn: [
    `I dette kapitlet er det lettere å mene noe enn å vite det. Oppgavene under prøver begge deler: om du har fakta på plass, og om du kan drøfte uten å gjøre motstanderen dum.

### Å drøfte er ikke å vente på tur

Når en oppgave sier *drøft*, skal du se saken fra flere sider og veie dem. Mange skriver ett avsnitt for, ett mot, og så: «Det er opp til hver enkelt.» Da er det ikke drøftet. Det er bare listet opp. Prøv heller dette:

1. **Presiser spørsmålet.** Hvilket ord kan bety flere ting?
2. **Gi den beste grunnen for hver side.** Ikke den dummeste du kommer på.
3. **Finn ut hva de er uenige om.** Er det fakta, verdier eller hva et ord betyr?
4. **Vei.** Hva teller mest her, og hvorfor?
5. **Ta stilling,** og si hva som kunne fått deg til å ombestemme deg.`,
    { f: F.kilde("Festivalkomiteen i en liten by skal åpne med «noe gammelt og ekte». Forslagene er: en kveder som synger Draumkvedet alene i ti minutter, en gruppe som har laget teknomusikk av den samme melodien, og et kor som synger et arrangement fra 1930. En i komiteen sier: «Bare den første er ekte.»", { slag: "Sak", tittel: "Hva er ekte?", tenkt: true }) },
    `**Et stykke på vei.** Ordet som må presiseres, er *ekte*. Betyr det «nærmest den eldste kilden vi har»? Betyr det «laget av noen i den samme tradisjonen»? Eller «gjort med alvor»? Med den første betydningen har personen i komiteen et godt poeng. Kvederen ligger nærmest slik kvadet ble framført da det ble skrevet ned. Men også kvederen har lært av noen, kanskje fra en plate, og står på en scene med mikrofon. Ingen på 1700-tallet gjorde det.

Med den andre betydningen kan teknogruppa være like ekte, hvis de har lært melodien av en kveder og kan fortelle hvem. Koret har den eldste utgaven av de to arrangementene, men arrangementet følger kanskje kunstmusikkens regler mer enn kvedingens.

Uenigheten handler altså ikke om fakta. Alle er enige om hva de tre gruppene gjør. Den handler om hva ordet betyr, og om hva man vil gi publikum. Da er det nyttig å spørre om formålet: Skal publikum møte en gammel tradisjon så direkte som mulig, eller skal de oppdage at den lever? Komiteen trenger ikke svare på hva som er ekte. Den trenger å bestemme hva åpningen skal gjøre.

Se hva som skjedde her: Spørsmålet ble ikke mindre av å bli delt opp. Det ble mulig å svare på.`,
{ eks: "Hvor sikre kan vi være? Sorter disse opplysningene om en slått: a) Et opptak fra 1938 i et arkiv. b) Bestemor sier at oldefar laget den. c) Et notehefte fra 1910 kaller den «etter Lars i Lia». d) En video på nettet kaller den «eldgammel vikingslått».", los: ["**a) Sterkest på lyd.** Opptaket viser hvordan den lød i 1938. Det sier ikke hvem som laget den.", "**c) Sterk på vei videre.** «Etter Lars» forteller hvem spelemannen hadde den fra. Det betyr ikke at Lars laget den.", "**b) Verdifull, men usikker.** Familien husker noe ekte. Kanskje spilte oldefar den så ofte at alle trodde det var hans. Undersøk om han kan ha lært den av Lars.", "**d) Svakest.** Ingen kilde, ingen tid, ingen navn. «Eldgammel» er en følelse og ikke en opplysning.", "**Skriv det du kan stå for:** «Slåtten var kjent i 1910, da den ble skrevet ned etter Lars i Lia. Et opptak fra 1938 viser en litt annen utgave. Familien forteller at oldefar laget den, men det har vi ikke funnet andre kilder på.»"] },
    { feil: "«Jeg skriver ikke at det er usikkert, for da virker det som jeg ikke har gjort jobben.»", rett: "Det er omvendt. Den som skriver hva hen ikke vet, og hvorfor, viser at hen har lett. Leseren stoler mer på resten." },
    `### Et ferdig svar
Slik kan svaret til festivalkomiteen bli når alle fem stegene er med:`,
    { f: F.kilde("Ordet «ekte» brukes her om to ting: at noe er gammelt, og at noe er lært av folk som kunne det. Kvederen har det beste argumentet for det første. Tonen er skrevet ned på 1840-tallet, og kveding uten instrumenter ligger nærmest det vi vet om hvordan den lød.\n\nMen teknogruppa har også et godt argument. Folk som førte kvadet videre, endret det underveis. Hadde ingen gjort det, ville det bare vært papir.\n\nJeg mener komiteen bør åpne med kvederen og la teknogruppa følge rett etter. Da hører publikum både hva som er tatt vare på, og hva som er nytt. Får vi vite at gruppa bare har klippet fra et opptak uten å spørre, hadde jeg ombestemt meg.", { slag: "Svar", tittel: "Først gammelt, så nytt", tenkt: true }), t: "Finn de fem stegene i teksten. Hvilken setning gir motparten rett i noe?" },
    `Svaret er kort, men det går ikke an å bytte ut «Draumkvedet» med en annen sang uten å skrive det om. Det er et godt tegn. Drøftinger som kunne handlet om hva som helst, handler som regel om ingenting.

Prøv det samme på ventemusikken: Er den tradisjon i Lomvær? Hva betyr ordet, hvem har rett i hva, og hva ville fått deg til å skifte mening?`,
  ], oppg: [
    O(1, "Sett i riktig rekkefølge: «Joikuja», Sametinget åpner, «Slåtter» av Grieg, «Ja, vi elsker» synges offentlig, «Vuelie» i «Frost».", "«Ja, vi elsker» (1864), «Slåtter» (1903), «Joikuja» (1968), Sametinget (1989), «Vuelie» i «Frost» (2013)."),
    O(2, "Forklar forskjellen på et arkivopptak og en læremester som kilde til en slått.", "Opptaket viser nøyaktig hvordan det lød én gang, og kan spilles om igjen. Læremesteren kan vise hvorfor, rette deg og vise flere måter å gjøre det på, men er ikke der for alltid."),
    O(3, "En nettside skriver: «Folkedansen songdans stammer fra vikingtiden.» Hvordan ville du sjekket det, og hva ville du funnet?", "Spør fra når, og hvem som sier det. Slå opp i et leksikon. Songdansen slik vi kjenner den, ble satt i system av Hulda Garborg i 1902 med steg fra Færøyene. Ringdans er gammelt, men denne formen er ikke fra vikingtiden."),
    O(4, "Hvorfor er det ikke nok å si «alle kan jo høre samisk musikk nå» når man snakker om følgene av fornorskingen?", "Fordi skaden også handler om det som forsvant: språk, joiker og kunnskap som ikke ble gitt videre, og skam som kan sitte i flere generasjoner. At noe er tilgjengelig i dag, betyr ikke at det som ble borte, er kommet tilbake."),
    O(5, "Drøft: Bør staten bruke penger på musikktradisjoner som få bruker? Bruk de fem stegene.", "Et godt svar presiserer «få» og «bruke penger på» (arkiv, opplæring eller konserter), gir et ærlig argument mot (penger er begrenset, og kultur som folk vil ha, klarer seg selv) og for (staten var selv med på å svekke noen av tradisjonene, og det som blir borte, kan ikke hentes tilbake), viser hva uenigheten gjelder, og tar stilling.")
  ] }
  ],
  sam: ["«Norsk» er blitt til gjennom valg. Spør hvem som mangler, og hvem som bestemte.", "Å skrive ned en slått bevarer noe og endrer noe.", "Man joiker noen. En personjoik hører til den som blir joiket.", "Det er forskjell på å bli brukt og å være med på å bestemme.", "Noter, opptak, læremester og bruk bevarer ulike ting. Ta vare på originalen.", "Felles endringer avslører hvem som har lært av hvem."] }
]; }];
}
