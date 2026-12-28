/* Musikk 10, kapittel 5: ytring, eierskap og makt. Lover og tall er slått opp 26. desember 2026 og må ses på igjen hvert år. */
{
BOKER["musikk-10"].mer = [...(BOKER["musikk-10"].mer || []), () => { const { S, GUL, ROD, BLA, GRONN, ORA, LILLA, TURKIS, P, C, R, TX, strek, pil, fig, seri, VENT, rekke, partitur, kapbilde, lapp, skjema, O } = BOKER["musikk-10"].v();
// Programmet fra 1994 med ett nummer strøket
const program94 = () => { const l = ["1. Lomvær skolekorps", "2. Tale ved ordføreren", "3. Blandakoret", "4. Trekkspilltrio", "5. Dikt", "6. Fiolinelever, musikkskolen", "7. Egen sang ved ansatt på sentralbordet", "8. Allsang og kaffe"]; return fig(560, 390, R(5, 8, 550, 380, "rgba(20,25,45,.16)", 4, 0) + R(0, 0, 550, 380, "#fffdf4", 4, 1.8, "#b9ae8c") + TX(275, 40, "KULTURKVELD", { s: 26 }) + TX(275, 68, "Lomvær samfunnshus, lørdag 24. september 1994", { s: 18, v: 500 }) + strek("M40 84H510", "#b9ae8c", 2) + l.map((t, i) => TX(48, 118 + i * 34, t, { s: 19, a: "start", v: 500 }) + (i === 6 ? strek(`M42 ${113 + i * 34}q190 -7 392 1`, "#8c2f2f", 3.4) : "")).join(""), "Program for kulturkveld 24. september 1994 med åtte numre. Nummer 7, egen sang ved ansatt på sentralbordet, er strøket med penn", 520); };
// Tre ruter ved siden av hverandre med overskrift og tekst
const trekort = (l, alt) => fig(640, 190, l.map(([t, f, ...r], i) => R(4 + i * 214, 4, 204, 182, f, 10, 2) + TX(106 + i * 214, 38, t, { s: 20 }) + r.map((x, k) => TX(106 + i * 214, 72 + k * 27, x, { s: 17, v: 500 })).join("")).join(""), alt, 640);
// Overgangsnett for den lille modellen
const nett = () => { const q = { G: [300, 120], A: [110, 60], E: [500, 60], C: [500, 190] }; return fig(620, 250, R(0, 0, 620, 250, "#f8f9fc", 12, 1.6, "#c9cfdd") + pil(270, 104, 144, 62, BLA, 4.4) + TX(204, 70, "2 av 4", { s: 17 }) + pil(144, 78, 268, 122, ROD, 3) + TX(180, 124, "alltid", { s: 17 }) + pil(332, 104, 466, 58, BLA) + TX(390, 66, "1 av 4", { s: 17 }) + pil(468, 76, 334, 118, ROD) + TX(430, 112, "alltid", { s: 17 }) + pil(330, 134, 466, 182, BLA) + TX(382, 180, "1 av 4", { s: 17 }) + Object.entries(q).map(([t, [x, y]]) => C(x, y, 32, "#ffe5a3") + TX(x, y + 8, t, { s: 24 })).join(""), "Fra G går det til A i 2 av 4 tilfeller, til E i 1 av 4 og til C i 1 av 4. Fra A og fra E går det alltid tilbake til G", 560); };
return [
{ navn: "Ytring, eierskap og makt", f: kapbilde("2", ["mikrofon", "hodetelefoner", "synth"]), laer: ["hva ytringsfrihet beskytter, og hva den ikke beskytter", "forskjellen på sensur, redaksjonelle valg og boikott", "hva du kan låne av andre, og hva du må spørre om", "hvordan musikkmodeller med kunstig intelligens virker, og hva folk er uenige om", "hvordan musikk brukes for å selge, og hva du bør se etter i en avtale"],
  inn: [
    `Ingebjørg ringer fra arkivet i begynnelsen av april. Hun har gått gjennom «Kultur 1994» og funnet et program.`,
    { f: program94(), t: "Kulturkveld i Lomvær, tre uker før ventemusikken ble bestilt." },
    `Den høsten ville kommunen legge ned musikkskolen for å spare penger. Folk hadde gått i tog. På baksiden av programmet står det med blyant: *Nr. 7 utgår. Handler om nedleggelsen. Kvelden skal være hyggelig.*

«Sentralbordet», sier Samira. «Det er de som sitter ved telefonen.»`
  ],
  del: [
  { navn: "Hvem bestemmer hva som blir hørt?", ferd: ["mu10-ytring"], antall: [1, 1, 1, 0, 0], inn: [
    `### Friheten først

Grunnloven § 100 begynner med fire ord: **«Ytringsfridom skal det vere.»** Det gjelder også musikk. I Norge kan ikke staten kreve å godkjenne sangtekster før du framfører dem. Du kan gjøre narr av statsministeren, banne, synge at Gud ikke finnes, eller at han gjør det. Politiske ytringer har det sterkeste vernet av alle, fordi et demokrati ikke virker hvis makten bestemmer hva som kan sies om den.

### Så grensene

Friheten er ikke uten grenser. Du kan straffes for å **true** noen. Og **straffeloven § 185** rammer hatefulle ytringer: å true, forhåne eller fremme hat mot noen på grunn av blant annet hudfarge, religion eller livssyn, seksuell orientering, kjønnsidentitet eller funksjonsevne. Terskelen er høy. Det skal mye til før en ytring er straffbar, og mye som er stygt, er lov. Men en sangtekst er ikke et fristed der loven slutter å gjelde.`,
    { tab: [["Låta", "Lovlig?", "Hvorfor"], ["Gjør narr av statsministeren", "Ja", "Politisk satire har sterkt vern"], ["Full av banning", "Ja", "Kan være upassende, men er ikke ulovlig"], ["Truer en navngitt nabo", "Nei", "Trusler er straffbare, også på rim"], ["Oppfordrer til hat mot en religiøs gruppe", "Kan være ulovlig", "§ 185. En domstol må vurdere hvor grovt det er"], ["Avslører noe privat om en klassekamerat", "Kan være ulovlig", "Folk har rett til privatliv"]], t: "Fem tenkte låter. Legg merke til hvor ofte svaret er at noen må vurdere det." },
    `### Sensur, valg eller boikott?

Tre ord blir ofte blandet sammen når noen ikke får spille.`,
    { f: trekort([["Sensur", "#f7dad5", "Makten forbyr.", "Brudd kan straffes", "eller stanses", "med tvang."], ["Valg", "#dfe9f6", "En arrangør, radio", "eller plattform", "velger noe annet.", "Du kan gå et annet sted."], ["Boikott", "#e0efe4", "Noen lar være", "å delta eller kjøpe", "for å legge press", "på noen."]], "Sensur: Makten forbyr. Redaksjonelt valg: En arrangør velger noe annet. Boikott: Noen lar være å delta for å legge press"), t: "Spør alltid: **Hvem er det som handler, og hva skjer hvis man ikke bryr seg om det?**" },
    `I **Nazi-Tyskland** ble jazz stemplet som «degenerert», og i 1938 ble det laget en egen utstilling, *Entartete Musik*, for å henge ut musikk staten ville ha bort. I **Sovjetunionen** sto det i partiavisen Pravda i 1936 at operaen til Dmitrij Sjostakovitsj var «kaos istedenfor musikk». Avisa skrev det etter at Stalin hadde sett den. En dårlig anmeldelse er ubehagelig. En dårlig anmeldelse fra en diktator kan være livsfarlig. Det er samme ord, men ikke samme makt.

**Boikott** har vært brukt mange ganger. I 1985 spilte en gruppe kjente artister inn «Sun City», der de lovet å ikke opptre på et feriested i Sør-Afrika under apartheid. I 2026 lot Irland, Island, Nederland, Slovenia og Spania være å delta i Eurovision i protest mot at Israel var med. Norge deltok. Noen mener at slike boikotter er et fredelig og nødvendig press. Andre mener at de rammer artister som ikke har bestemt noe, og at scenen er et sted der folk kan møtes. Du skal ikke lære hva du bør mene her. Du skal kunne gjengi begge syn så godt at de som har dem, kjenner seg igjen.`,
    { eks: "Var det sensur da nummer 7 ble strøket fra kulturkvelden i 1994? Bruk spørsmålet «Hvem handler?».", los: ["**Hvem handlet?** Kommunen. Den arrangerte kvelden og bestemte programmet.", "**Taler for redaksjonelt valg:** Alle arrangører må velge. Ingen har krav på å få synge på akkurat den scenen. Hun eller han kunne sunget sangen på torget dagen etter.", "**Taler for noe mer alvorlig:** Kommunen var samtidig den som la ned musikkskolen. Den strøk en ytring *fordi* den kritiserte kommunen selv. Og sangeren var ansatt der og kunne være redd for jobben.", "**Hva med loven?** Ansatte har også ytringsfrihet. Ingen ble straffet, så vidt vi vet. Vi vet heller ikke om noen protesterte.", "**Konklusjon:** Det var ikke sensur i streng forstand, der makten forbyr. Men det var makt som brukte et programvalg til å slippe kritikk. Begge deler kan sies samtidig, og det er mer presist enn å velge ett av ordene."] },
    `### Hvem er «jeg»?

En artist som synger «jeg» i en låt om et drap, har ikke drept noen. Hen kan spille en rolle, slik en skuespiller gjør. Slik har folk sunget om mord siden middelalderen. Likevel er det lov å spørre: *Viser låta fram det vonde, eller gjør den det fristende? Hvem er det som får le, og hvem blir ledd av?*

### Kan vi skille kunsten fra kunstneren?

Komponisten **Richard Wagner** døde i 1883. Han skrev noe av det mest nyskapende i operaens historie. Han skrev også hatefulle tekster om jøder, og nazistene brukte musikken hans femti år senere. I Israel har mange orkestre latt være å spille den, av hensyn til dem som overlevde folkemordet.

Noen mener at musikken står på egne bein: Tonene er ikke skyldige i noe, og vi mister mye om vi bare kan høre på gode mennesker. Andre mener at det å spille et verk også er å gi æren til den som laget det, og at det må veies mot dem det sårer. En tredje vei er å spille og *fortelle*. Da må publikum selv bære begge tankene samtidig.

Spørsmålet blir vanskeligere når kunstneren lever, for da får hen penger hver gang. Legg merke til hvilke argumenter som handler om *musikken*, hvilke som handler om *ofrene*, og hvilke som handler om *deg som lytter*.

### Lovlig er ikke det samme som klokt

De fleste valgene du kommer til å ta som musiker, handler ikke om loven. De handler om hva du vil stå for. Du *kan* framføre en låt der noen i salen blir gjort små. Spørsmålet er om du vil, og hva du vil med det. En nyttig prøve: Ville du sunget det hvis den det gjelder, sto rett foran deg?`,
    { gjor: "1. Velg en av disse: *En skole nekter en elev å framføre en låt med banning på avslutningen. En festival fjerner en artist fra plakaten etter kritikk. En strømmetjeneste sletter en låt.*\n2. Svar på: Hvem handler? Er det sensur, valg eller boikott? Hva kunne vært gjort i stedet?\n3. Gå sammen to og to. Den ene får ett minutt til å forklare det beste argumentet for det **den andre** mener.\n4. Den andre svarer: «Ja, det er det jeg mener», eller retter.\n5. Først da får dere si hva dere selv mener.", navn: "Den andres beste argument" },
    { feil: "«De slettet kommentaren min. Det er brudd på ytringsfriheten!»", rett: "Ytringsfriheten verner deg først og fremst mot at staten hindrer eller straffer deg. En nettside kan velge bort innhold. Du kan likevel mene at valget var dårlig, eller at noen få selskaper har fått for mye makt over hva vi hører. Det er en annen og interessant diskusjon." }
  ], oppg: [
    O(1, "Hva sier første setning i Grunnloven § 100?", "«Ytringsfridom skal det vere.»"),
    O(2, "Sensur, redaksjonelt valg eller boikott? a) Politiet stanser konserter med et band fordi regjeringen har forbudt sangene. b) En lokalradio spiller ikke metal. c) Tre artister trekker seg fra en festival på grunn av en sponsor.", "a) Sensur. b) Redaksjonelt valg. c) Boikott."),
    O(3, "Forklar med egne ord hvorfor politisk satire er bedre vernet enn trusler.", "Satire er en måte å kritisere makten på, og det trenger et demokrati. Trusler skal skremme folk til taushet, og svekker altså andres frihet til å ytre seg."),
    O(4, "Boikott av en konkurranse som Eurovision: Skriv det sterkeste argumentet for og det sterkeste mot, uten å røpe hva du selv mener.", "For: Det er et fredelig press som viser at man ikke vil late som ingenting, og det gir saken oppmerksomhet. Mot: Det rammer artister og publikum som ikke har ansvar for det staten deres gjør, og fjerner et sted der folk kan møtes. Et godt svar er like godt formulert på begge sider."),
    O(5, "Du er programansvarlig for skolens avslutning. En elev vil framføre en egen låt som kritiserer rektor hardt, men uten trusler eller løgner. Skriv en begrunnet avgjørelse på fem til åtte setninger.", "Et godt svar skiller mellom kritikk av en person i en rolle og sjikane, bruker ytringsfriheten og sier at kritikk av den som bestemmer, er noe av det viktigste den verner. Det vurderer formålet med kvelden og foreslår gjerne noe mellom ja og nei, for eksempel at rektor får høre om det på forhånd eller får svare. Avgjørelsen er tydelig.")
  ] },

  { navn: "Hva er lånt, og hva er tatt?", ferd: ["mu10-laan"], antall: [1, 1, 1, 0, 0], inn: [
    `10B har laget fem utgaver av ventemusikken: med lånte akkorder, som blues, som lydkunst, med kor og for telefoner. En uke etter påske sier Dawit noe ingen har sagt høyt.

«Vi har ikke spurt. Hvis den som laget den lever, er det ikke vår.»

### Hva loven verner

**Åndsverkloven** gir den som skaper noe originalt, en enerett. Den kommer av seg selv i det øyeblikket verket finnes. Du trenger ikke registrere det, og du trenger ikke skrive ©.`,
    { f: trekort([["Vernet", "#f7dad5", "en original melodi", "en sangtekst", "et lydopptak", "en koreografi"], ["Fritt for alle", "#e0efe4", "en akkordrekke", "en skala, en rytme", "en stil eller sjanger", "en idé eller et tema"], ["To eiere", "#fdf0cd", "**låta**: de som skrev".replace(/\*/g, ""), "opptaket: de som", "spiller, og de som", "ga det ut"]], "Vernet: original melodi, tekst, opptak og koreografi. Fritt: akkordrekke, skala, rytme, stil og idé. To eiere: låta tilhører dem som skrev den, og opptaket dem som spiller og ga det ut"), t: "Husk skillet mellom **låta** og **opptaket**. Vil du sample en plate, må du spørre om begge." },
    `Vernet varer i opphaverens levetid og **70 år etter dødsåret**. Edvard Grieg døde i 1907, så notene hans er frie. Men et opptak av en pianist fra i fjor er ikke det.

Opphaveren har også rett til å bli **navngitt**, slik god skikk tilsier (§ 5). Det gjelder også når bruken ellers er lov. Og verket skal ikke endres eller brukes på en måte som krenker den som laget det.`,
    { tab: [["Hva vil du?", "Hva må du?"], ["Synge andres sang på konsert", "Det er lov, men arrangøren trenger avtale med TONO"], ["Gi ut en cover som er tro mot originalen", "Det er lov når låta er utgitt fra før. Navngi opphaverne, og meld fra, så de får betalt"], ["Skrive ny tekst, oversette eller endre", "Spør opphaveren"], ["Sample et opptak", "Spør både opphaveren og den som eier opptaket"], ["Framføre i klasserommet", "Det er lov i undervisningen (§ 43)"]], t: "Dagens regler. 18. desember 2026 ble det vedtatt endringer i loven, blant annet om ansvaret til store delingsplattformer og om parodi på dem. Endringene var ikke trådt i kraft da boka ble skrevet. Slå opp hva som gjelder nå." },
    `TONO og Gramo er lette å blande. **TONO** samler inn penger til dem som *skrev* musikken. **Gramo** samler inn til dem som *spiller på opptaket* og dem som ga det ut.

### Når to låter ligner

Hør på to melodier.`,
    { f: F.noter("C4 E4 G4 E4 | F4 A4 G4:2 | D4 F#4 A4 F#4 | G4 B4 A4:2", { takt: "4/4", b: 620, navn: true, alt: "Melodi 1 i takt 1 og 2 og melodi 2 i takt 3 og 4" }) + F.lyder([{ n: "C4 E4 G4 E4 F4 A4 G4:2", i: "piano", bpm: 100 }, { n: "D4 F#4 A4 F#4 G4 H4 A4:2", i: "gitar", bpm: 100 }], { navn: ["Melodi 1", "Melodi 2"] }), t: "Takt 1–2 er melodi 1, og takt 3–4 er melodi 2. Tell avstanden mellom tonene." },
    { eks: "Er de to melodiene over like? Er det tyveri?", los: ["**Sammenlign avstandene, ikke navnene.** Melodi 1: C–E er en stor ters opp (4 halvtoner). Melodi 2: D–Fiss er også 4 halvtoner.", "**Fortsett:** E–G er 3 halvtoner. Fiss–A er 3. G–E og A–Fiss er 3 ned. Slik stemmer det hele veien.", "**Altså:** Melodi 2 er melodi 1 flyttet opp en stor sekund. Et bytte av toneart og instrument gjør den ikke ny.", "**Er det tyveri?** Spør: *Hva er det som er likt?* En brutt treklang, C–E–G–E, finnes i tusenvis av sanger. Så korte og vanlige byggeklosser kan ingen eie.", "**Det som avgjør:** Hvor langt er det som er likt, hvor originalt er det, og kunne det kommet fra en eldre, felles kilde?"] },
    `### Tre saker, tre utfall

**«You Raise Me Up»** av Rolf Løvland ble saksøkt av dem som mente den lignet en islandsk låt fra 1977. En amerikansk domstol avviste saken i 2020 og 2021. Likhetene fantes, men de fantes også i langt eldre musikk som er fri for alle.

**«Blurred Lines»** ble saksøkt av familien til Marvin Gaye. Familien vant 5,3 millioner dollar. Ankedomstolen var delt, 2 mot 1, i 2018. Mange låtskrivere var bekymret: De mente at det var *stilen* som var lik, og at ingen bør eie en stil.

**«Shape of You»** av Ed Sheeran ble prøvd i London i 2022. Han vant.

Legg merke til at fagfolk var uenige i den midterste. Grensen mellom inspirasjon og kopi er ikke en strek. Den er et område.

### Når kulturer låner av hverandre

**Kulturell appropriering** brukes om at noen overtar noe fra en annen gruppes kultur, særlig når maktforholdet er skjevt. Et eksempel er å bruke hellige klær fra et urfolk som festivalpynt, mens folket selv ble straffet for å bruke dem.

Mange er uenige om hvor langt begrepet bør brukes. Noen sier at jazz, rock og norsk folkemusikk selv er skapt av at folk har lånt på kryss og tvers. Hadde alle holdt seg til sitt, hadde vi knapt hatt musikk. Andre svarer at det ikke er *lånet* som er problemet, men at noen få fikk æren og pengene. Begge kan ha rett om ulike ting.`,
    { regel: "1. Hvem laget det?\n2. Er det hellig, eller har det en særlig betydning?\n3. Er noen spurt?\n4. Er noen navngitt?\n5. Er noen betalt?\n6. Vises det kunnskap, eller blir det kostyme?", navn: "Seks spørsmål før du låner" },
    `### Avtalen fra 1994

Ingebjørg har funnet ett ark til. Det lå arkivert under «Tekniske anlegg».`,
    { f: lapp(["AVTALE, 17. oktober 1994", "Musikk til telefonsentralen: 32 sekunder.", "Honorar: kr 1 200, én gang.", "Kommunen kan bruke musikken", "i telefonanlegget.", "Opphav skal ikke oppgis."], { alt: "Avtale datert 17. oktober 1994: Musikk til telefonsentralen, 32 sekunder. Honorar 1200 kroner, én gang. Kommunen kan bruke musikken i telefonanlegget. Opphav skal ikke oppgis" }), t: "Navnet på den som skrev under, er strøket over med tusj. Tre uker før hadde kommunen strøket nummer 7." },
    `Samira leser det høyt to ganger. «Kommunen kan bruke musikken i telefonanlegget», sier hun. «*Der*. Ikke på konsert. Ikke med våre trommer på.»

«Og ingen kan bare si at navnet ditt skal bort for alltid», sier Dawit. Loven sier at retten til å bli navngitt normalt bare kan gis fra seg for bruk som er avgrenset. Jurister kunne sikkert vært uenige om hvor avgrenset 32 år i en telefon er. Klassen er enig om noe annet: De må finne den som laget den, og de må spørre.

I samme mappe ligger den interne telefonlista fra oktober 1994. Under «Sentralbord» står det tre navn: **Karin Aune, Bea Hegge** og **Tor Ivar Moen**.`,
    { tenk: "Nå har du alt du trenger for å løse gåten: lappen, notene slik de var i 1998, det du lærte i 4A, og tre navn. Prøv nå. Skriv ned hvordan du tenkte.", svar: "Hele løsningen kommer i del 6C. Kontroller deg selv: Du skal kunne peke på åtte bestemte toner i melodien og forklare hvorfor nettopp de." },
    { eks: "Lag en krediteringstekst til 10Bs bluesutgave av ventemusikken. De har skrevet egen tekst, brukt et opptak av kopimaskinen på rådhuset og en gratis trommelyd fra et bibliotek.", los: ["**Melodi:** Laget av en annen, så det må stå først. Navnet er ukjent ennå: «Melodi: opphav undersøkes. Brukt med forbehold om tillatelse.»", "**Tekst:** Samira har skrevet den: «Tekst: Samira, 10B».", "**Arrangement:** Dawit har gjort det om til blues: «Arrangement: Dawit, 10B». Det krever også ja fra den som eier melodien.", "**Lyder:** «Kopimaskin tatt opp på Lomvær rådhus, mars 2027» og «Trommelyd fra (navnet på biblioteket), lisens CC BY». BY betyr at opphaveren skal navngis.", "**Medvirkende:** De som spiller på opptaket, for det er de som har rettene til framføringen.", "**Kontroll:** Kunne en fremmed funnet fram til alle delene med denne teksten? Da er den god."] },
    { gjor: "1. Velg en låt som bygger på en eldre: en sample, en cover eller en ny tekst.\n2. Finn begge, og hør dem etter hverandre.\n3. Lag en tabell: Hva er lånt? Hva er nytt? Hvem er navngitt?\n4. Bruk de seks spørsmålene. Finner dere ikke svar på alle, så skriv hva dere mangler.\n5. Skriv en krediteringstekst til en av deres egne låter: hvem som har laget melodi, tekst, beat og opptak, og hvor alle lydene kommer fra.", navn: "Følg lånet" },
    { feil: "«Under sju sekunder er gratis.»", rett: "Det finnes ingen slik regel. Er det kjennelig, må du spørre, uansett hvor kort det er. Skriv ned kildene mens du lager låta, så er krediteringen ferdig når du er det." }
  ], oppg: [
    O(1, "Vernet eller fritt? a) akkordrekka C – G – Am – F, b) teksten til en ny poplåt, c) molltonearten, d) et opptak fra 2024.", "a) Fritt. b) Vernet. c) Fritt. d) Vernet."),
    O(2, "En komponist døde i 1961. Når er verkene fri, etter regelen om 70 år etter dødsåret?", "1961 + 70 = 2031. Vernet varer ut 2031, så verkene er frie fra 1. januar 2032."),
    O(3, "Du vil sample to sekunder fra en plate. Hvem må du spørre, og hvorfor er det to?", "Den eller de som har skrevet låta, og den som eier opptaket (artist og plateselskap). Låta og opptaket er to ulike ting med hver sin rett."),
    O(4, "Undersøk om disse to er samme melodi i ulik toneart: E – G – A – G og A – C – D – C. Vis avstandene i halvtoner.", "E–G: 3 opp, G–A: 2 opp, A–G: 2 ned. A–C: 3 opp, C–D: 2 opp, D–C: 2 ned. Avstandene er like, så det er samme melodi flyttet opp en kvart."),
    O(5, "Skriv e-posten 10B burde sende når de finner den som laget ventemusikken. Den skal forklare hva de har gjort, hva de ber om, og hva de vil gjøre hvis svaret er nei.", "Et godt svar er ærlig om at fem utgaver allerede er laget, forteller hvor og når de skal framføres, ber om lov til hver av dem, spør hvordan opphaveren vil bli navngitt, og sier tydelig at et nei blir respektert, også rett før konserten.")
  ] },

  { navn: "Når maskinen gjetter neste tone", ferd: ["mu10-ki"], antall: [1, 1, 1, 0, 1], inn: [
    `Leverandøren av det nye telefonsystemet har sendt et tilbud. Kommunen får med ventemusikk «i 14 stemninger», uten ekstra kostnad: *Optimistisk. Varm. Profesjonell. Nordisk ro.* Musikken er laget med kunstig intelligens. Ingen skal ha betalt, ingen skal navngis, og ingen kan ringe og klage.

Vetle hører gjennom alle fjorten. «De er ikke dårlige», sier han. «Det er nesten det verste.»

### Bygg en modell for hånd

For å mene noe om dette må du vite omtrent hva maskinen gjør. Vi lager en svært liten modell. Den har bare hørt én melodi:`,
    { f: F.hor({ bpm: 96, spor: [{ n: "G4 A4 G4 E4 G4 A4 G4 C4", i: "marimba", s: .9 }] }, { t: "Hør", takt: "4/4", b: 520, navn: true, alt: "G A G E, G A G C" }), t: "Treningsdataene våre: åtte toner." },
    { eks: "Lag en modell av melodien G A G E G A G C. Bruk den til å lage en ny melodi.", los: ["**Tell overgangene:** Hva kommer etter hver tone?\nG → A, A → G, G → E, E → G, G → A, A → G, G → C.", { t: "**Sett dem i en tabell:**", f: F.tabell([["Etter …", "A", "C", "E", "G"], ["A", "0", "0", "0", "2"], ["E", "0", "0", "0", "1"], ["G", "2", "1", "1", "0"]]) }, "**Gjør tallene om til sannsynlighet:** Etter G er det 2 + 1 + 1 = 4 muligheter. Til A: 2 av 4 = ½. Til C: ¼. Til E: ¼.", { t: "**Tegn det:**", f: nett() }, "**Lag nytt:** Begynn på G, og kast en mynt. Krone: gå til A. Mynt: kast én gang til. Krone gir E, og mynt gir C. Fra A og E går du alltid til G. Kommer du til C, er melodien slutt.", "**Et resultat:** krone → A → G, mynt–krone → E → G, krone → A → G, krone → A → G, mynt–mynt → C. Melodien blir **G A G E G A G A G C**. Den har aldri vært spilt før, men alle bitene kommer fra originalen."] },
    `Modellen føler ingenting og vet ikke hva en slutt er. Den teller. Likevel låter resultatet i slekt med originalen.

De store modellene er langt mer avanserte. De ser ikke bare på forrige tone, men på lange sammenhenger, og de arbeider ofte med selve lyden og ikke med noter. Grunntanken er likevel i slekt: De finner **mønstre i treningsdata** og regner ut hva som er sannsynlig. Det har to følger:

- Det modellen har hørt lite av, blir den dårlig på. Små tradisjoner forsvinner eller blir til klisjeer.
- Det vanlige blir vanligere. «Nordisk ro» låter som et gjennomsnitt av alt noen har kalt nordisk.

### Tre spørsmål som ikke er avgjort

**1. Var det lov å trene på musikken?** I juli 2026 kom en domstol i München til at musikktjenesten Suno hadde brukt musikk uten lov. Dommen var ikke endelig. I USA hadde ett av de tre største plateselskapene inngått en avtale med Suno, mens de to andre fortsatt var i rettssak ved slutten av 2026. Mye er altså uavklart, og det kan være avgjort når du leser dette.

**2. Hvem eier det som kommer ut?** Opphavsretten krever et menneske som skaper. Musikk som er laget *bare* av en maskin, har ingen opphavsrett og kan ikke meldes til TONO. Bruker et menneske KI som verktøy og bidrar skapende selv, er den menneskelige delen vernet.

**3. Hvem sin stemme er det?** Modeller kan etterligne en bestemt person. Selv når det er teknisk enkelt, er det noens stemme. Spør før du kloner, også når det er en venn og bare for moro.

### Hva er folk uenige om?`,
    { rad: [{ f: F.kilde("Jeg lager musikk til små spill, alene, uten penger. Nå kan jeg få en strykekvartett til å spille det jeg hører inni meg. Før måtte jeg la være. KI tar ikke jobben fra noen her, for det fantes ingen jobb.", { slag: "Syn 1", tittel: "En dør som åpnes", tenkt: true }) }, { f: F.kilde("Den kan det den kan fordi den har hørt oss. Ingen spurte, ingen betalte. Nå konkurrerer den med oss om akkurat de små oppdragene vi levde av: reklamen, bakgrunnen, ventemusikken.", { slag: "Syn 2", tittel: "Laget av vårt arbeid", tenkt: true }) }] },
    { f: F.soyler([["Låtskriveren bestemmer", 75], ["Kunne filtrere bort KI", 74]], { maks: 100, b: 560 }), t: "Fra en undersøkelse i Norge i 2026, i prosent: Tre av fire mener låtskriverne selv bør bestemme om musikken deres kan brukes til trening. Omtrent like mange vil kunne velge bort KI-musikk når de hører på musikk. Undersøkelsen ble laget for organisasjoner som representerer låtskrivere." },
    `De to snakker om hver sin ting. Den ene om hva verktøyet *kan gi*, og den andre om hva det *er laget av*. Det går an å mene at begge har rett, og likevel være uenig om hva som bør være lov.

I EU begynte nye regler å gjelde i 2026: Det KI-verktøyene lager, skal ha et merke som maskiner kan lese, og den som sprer kunstig lyd som høres ut som en ekte person, skal si fra. Reglene gjaldt ikke i Norge ved slutten av 2026, men regjeringen arbeidet med en norsk KI-lov. Du kan likevel merke selv. Det koster én setning.

### Var det en maskin i 1994?

Birk spør forsiktig: «Hva om ventemusikken *også* ble laget av en maskin? De hadde vel datamaskiner.»

Dawit legger lyden fra kassetten inn i musikkprogrammet og måler avstanden mellom slagene. En maskin ville hatt nøyaktig ett sekund. Her står det 0,98, 1,03, 1,01, 0,97, 1,06. Den lengste kommer rett før den lange tonen i takt 4.

«Den puster», sier han. «Noen har spilt den med hendene og ventet litt før toppen.»`,
    { gjor: "1. Lag en melodi på ti toner av bare fire ulike. Skriv den ned.\n2. Tell overgangene, og lag en tabell.\n3. Bruk mynt eller terning, og lag to nye melodier på åtte toner.\n4. Spill originalen og de to nye for noen. Kan de høre hvilken et menneske laget?\n5. Velg den beste av de nye, og endre **én** tone så den blir bedre. Hvem har laget den nå: du, terningen eller den som laget originalen?\n6. Skriv en logg på tre linjer: Hva ba du om, hva fikk du, og hva endret *du*?", navn: "Terning som komponist" },
    { feil: "«KI er enten juks eller magi.»", rett: "Det er et verktøy som regner, med store spørsmål på slep. Spør konkret: Hva er den trent på? Hva gjorde du selv? Hvem kan bli skadet? Er det sagt fra?" }
  ], oppg: [
    O(1, "Hva er treningsdata i en musikkmodell?", "Musikken modellen har fått å lære av. Den leter etter mønstre i den og bruker mønstrene til å regne ut hva som er sannsynlig."),
    O(2, "En modell har disse overgangene fra C: til D 3 ganger, til E 1 gang. Hva er sannsynligheten for at D kommer etter C?", "3 av 4, altså ¾ eller 75 %."),
    O(3, "Lag en overgangstabell for E D C D E E E.", "E → D: 1, D → C: 1, C → D: 1, D → E: 1, E → E: 2. Fra E er det altså 3 overganger (1 til D og 2 til E), fra D er det 2 (1 til C og 1 til E), og fra C er det 1 (til D)."),
    O(4, "Hvorfor blir små musikktradisjoner ofte dårlig gjengitt av store modeller? Nevn to grunner.", "Det finnes lite av dem i treningsdataene, så modellen har lite å finne mønstre i. Og det modellen gjetter på, trekkes mot det som er vanligst, så det særegne slipes bort."),
    O(5, "Kommunen skal velge mellom «14 stemninger» og en ny loop laget av en lokal musiker for 8 000 kr. Skriv et saksframlegg med to argumenter for hvert valg og en anbefaling.", "For KI-pakken: gratis, ingen avtaler å følge opp, lett å bytte. For musikeren: pengene går til noen her, musikken blir egen for Lomvær, opphavet er klart, og man vet hvem man kan spørre. Et godt svar er rettferdig mot begge, sier hva som må undersøkes (for eksempel hva modellen er trent på), og begrunner anbefalingen.")
  ] },

  { navn: "Musikk som selger", ferd: ["mu10-marked"], antall: [0, 1, 1, 0, 0], inn: [
    `I en britisk butikk sto det franske og tyske viner til omtrent samme pris. Forskere spilte fransk trekkspillmusikk noen dager og tysk blåsemusikk andre dager. Så telte de flasker.`,
    { tab: [["", "Fransk vin", "Tysk vin", "Til sammen"], ["Dager med fransk musikk", "40", "8", "48"], ["Dager med tysk musikk", "12", "22", "34"]], t: "Solgte flasker. Bare 6 av 44 kunder som ble spurt etterpå, trodde at musikken hadde påvirket dem." },
    { eks: "Hvor stor andel av vinen var fransk på dager med fransk musikk og på dager med tysk? Hva kan vi si, og hva kan vi ikke si?", los: ["**Fransk musikk:** 40 av 48 = 40 : 48 ≈ 0,83 = **83 %**.", "**Tysk musikk:** 12 av 34 = 12 : 34 ≈ 0,35 = **35 %**.", "**Det vi kan si:** Valget fulgte musikken tydelig i dette forsøket.", "**Kundene selv:** 6 av 44 ≈ 14 % trodde de ble påvirket. Vi er altså dårlige til å merke det.", "**Det vi ikke kan si:** At det virker slik med alle varer, i alle land og i dag. Det var 82 flasker i én butikk."] },
    `### Fire måter å påvirke på

**Tempo.** Rolig musikk får folk til å gå saktere og bli lenger. Rask musikk får dem til å spise og gå fortere. En kafé med lang kø og en kafé med tomme stoler velger ikke det samme.

**Følelse som smitter.** Er du glad i en låt, blir du litt gladere i det du ser på samtidig. Derfor bruker reklamer musikk folk hørte på da de var unge.

**Gjenkjennelse.** En **lydlogo** er noen få toner som betyr ett bestemt merke. En **jingle** er lengre og har ofte tekst.

**Tilhørighet.** «Slik høres folk som deg ut.» Den er sterkest og vanskeligst å se.`,
    { f: F.hor({ bpm: 132, spor: [{ n: "G4:.5 C5:.5 E5 C5 G5:3", i: "klokkespill", s: .8 }] }, { t: "Hør", takt: "4/4", b: 480, alt: "En lydlogo på fem toner: G, C, E, C og en lang G" }), t: "En tenkt lydlogo på under tre sekunder. Få toner, tydelige sprang og en lang siste tone. Hvor mange ganger må du høre den før du kan den?" },
    `### Når reklame later som noe annet

**Markedsføringsloven § 3** sier at reklame skal være lett å kjenne igjen som reklame. Det gjelder også når en artist får gratis utstyr, klær eller reiser mot å vise dem fram. Er det betalt med noe, er det reklame, og det skal merkes. Barn og unge har et særlig vern.

Bruk disse spørsmålene når du er usikker: *Hvem har betalt? Hva vil de at jeg skal gjøre? Ville hen sagt det samme uten betaling?*

### Hvor blir pengene av?

I 2025 omsatte den norske musikkbransjen for omtrent **6,1 milliarder kroner**. Halvparten av det som ble tjent i Norge, kom fra konserter. Fra strømming kom omtrent en fjerdedel. Når du betaler for en strømmetjeneste, kan pengene deles på to måter.`,
    { eks: "Ada og Bo betaler 100 kr hver. Ada spiller artist X ti ganger. Bo spiller artist Y nitti ganger. Hvor mye får X og Y? Vi ser bort fra det tjenesten selv tar.", los: ["**Én felles pott (prorata), den vanligste måten:** Potten er 200 kr. Det er 100 avspillinger til sammen. X har 10 av 100 = 10 %. Y har 90 %.", "X får 10 % av 200 = **20 kr**. Y får **180 kr**.", "**Brukersentrert:** Adas 100 kr går bare til dem *hun* hører på: X får **100 kr**. Bos 100 kr går til Y: **100 kr**.", "**Forskjellen:** I den første modellen gikk 80 av Adas kroner til en artist hun aldri har hørt på.", "**Er den andre alltid bedre?** Den er dyrere å regne ut, og hvem som tjener på den, varierer. Men den svarer på et spørsmål mange tror de vet svaret på: Får favoritten min pengene mine?"] },
    `### Avtalen du får når du er seksten

Noen vil gi ut låta di. De tilbyr et **forskudd** på 20 000 kroner. Det høres ut som en gave. Det er det ikke. Forskuddet trekkes fra det du tjener senere.

Si at du får 18 % av inntektene, og at låta tjener 90 000 kr det første året. Din del er 0,18 · 90 000 = **16 200 kr**. Du får ingenting utbetalt, for du skylder fortsatt 20 000 − 16 200 = **3 800 kr** av forskuddet. Selskapet har fått 73 800 kr. Avtalen kan likevel være god, hvis selskapet har betalt studio, video og markedsføring. Men du må vite det *før* du skriver under.`,
    { regel: "1. Hvem eier **opptaket**?\n2. Hvor **lenge** gjelder avtalen, og hvordan kommer jeg ut av den?\n3. Hvem **bestemmer** om låta kan brukes i reklame eller til KI-trening?\n4. Hvordan **regnes** min del ut, og av hva?\n5. Hvem har **lest** avtalen for meg? Er du under 18, må foresatte være med.", navn: "Fem spørsmål før du skriver under" },
    `### 1 200 kroner

Tobine har regnet på ventemusikken. Birk mener kommunen har hatt rundt 90 telefoner med ventetid hver arbeidsdag, og at folk i snitt venter tre minutter.

- Samtaler: 90 om dagen · 250 dager · 32 år = **720 000**
- Runder per samtale: 180 sekunder : 32 sekunder ≈ 5,6
- Ganger spilt: 720 000 · 5,6 ≈ **4 millioner**

1 200 kroner delt på fire millioner blir 0,03 øre per gang. «Det var en grei avtale i 1994», sier Birk. «Ingen visste at den skulle vare så lenge.»

«Den som skrev under, visste det kanskje», sier Tobine.`,
    { gjor: "1. Gå til tre steder der det spilles musikk: en butikk, en kafé, et treningssenter.\n2. Noter tempo (tell slag i 15 sekunder og gang med 4), sjanger, styrke og hvem du tror den er laget for.\n3. Skriv hva du tror stedet vil at du skal gjøre.\n4. Lag to lydlogoer på høyst fem toner: én for kulturskolen og én for en som selger sovepiller. Spill dem uten å si hvilken som er hvilken.\n5. Diskuter: Er det greit å påvirke folk uten at de vet det? Når er det det, og når er det ikke det?", navn: "Lytt som en detektiv" },
    { feil: "«Reklame virker ikke på meg.»", rett: "Det trodde nesten alle i butikken også. Det er ikke dumhet å bli påvirket. Det er slik hjernen sparer arbeid. Å vite det gir deg et øyeblikk til å velge." }
  ], oppg: [
    O(1, "Hva er forskjellen på en lydlogo og en jingle?", "En lydlogo er noen få toner som står for et merke. En jingle er lengre og har ofte tekst."),
    O(2, "Du teller 31 slag på 15 sekunder i en klesbutikk. Hva er tempoet, og hva tror du butikken vil?", "31 · 4 = 124 slag i minuttet. Det er raskt og dansbart. Kanskje vil butikken skape energi og trekke til seg unge kunder."),
    O(3, "Cato og Dea betaler 120 kr hver. Cato spiller artist P 30 ganger. Dea spiller artist Q 60 ganger og P 30 ganger. Regn ut hva P og Q får med felles pott og med brukersentrert deling.", "Felles pott: 240 kr og 120 avspillinger. P har 60 av 120 = 50 % = 120 kr, og Q får 120 kr. Brukersentrert: Catos 120 kr går til P. Deas 120 kr deles 60 : 30, så Q får 80 kr og P 40 kr. P får 160 kr og Q 80 kr."),
    O(4, "Du får et forskudd på 15 000 kr og 20 % av inntektene. Hvor mye må låta tjene før du får utbetalt noe mer?", "15 000 : 0,20 = 75 000 kr. Først når låta har tjent mer enn 75 000 kr, er forskuddet nedbetalt."),
    O(5, "«Kommunen betalte det de ble enige om. Da er alt i orden.» Drøft påstanden med ventemusikken som eksempel. Bruk ordene avtale, navngivelse og makt.", "Et godt svar viser at en avtale gjelder, og at 1 200 kr kan ha vært rimelig for 32 sekunder i 1994. Det tar også opp at den ene parten var arbeidsgiver, at navnet ble holdt utenfor, og at bruken varte mye lenger enn noen så for seg. Det skiller mellom hva som er lovlig, og hva som er rettferdig.")
  ] },

  { navn: "Test deg selv: kapittel 5", km: "KM13739", inn: [
    `Dette kapitlet har handlet om saker der folk er uenige, også folk som kan mye. Derfor er det ikke meninger som prøves her. Det er om du vet hva saken gjelder, kjenner reglene og kan begrunne.

### Tre ulike spørsmål i samme sak

Når noen diskuterer rett og galt i musikk, blander de ofte tre spørsmål. Skill dem, så blir det mye lettere å tenke.

1. **Er det lov?** Slå opp. Svaret finnes i en lov eller en dom, eller det er uavklart.
2. **Er det rettferdig?** Hvem får æren, pengene og makten? Her er loven et utgangspunkt, ikke et svar.
3. **Er det klokt?** Hva skjer med tilliten, vennskapet, publikum og deg selv?`,
    { tab: [["Sak", "Lov?", "Rettferdig?", "Klokt?"], ["Du bruker en venns beat uten å nevne hen", "Nei", "Nei", "Nei"], ["Du framfører en cover på konsert og sier ingenting om hvem som laget den", "God skikk er å navngi", "Nei", "Nei, publikum vil gjerne vite det"], ["Du lager en låt i samme stil som en ukjent artist", "Ja", "Kanskje. Nevn gjerne hvem du er inspirert av", "Ja, og det kan gi artisten nye lyttere"], ["Du gir ut en låt laget helt av KI med ditt eget navn på", "Kan være uklart", "Du tar æren for noe du ikke har gjort", "Nei, tilliten ryker når det blir kjent"]], t: "Fire saker, tre spørsmål. Er du uenig i noen av rutene, så skriv hvorfor. Det er poenget." },
    `### Et svar som holder

Oppgaven: *En skoleklasse har lagt ut en video der de synger en ny tekst til en kjent poplåt. Vurder saken.*

«Klassen har skrevet ny tekst til en melodi som er vernet. Å endre et verk og legge det ut åpent krever normalt lov fra dem som har skrevet låta. I klasserommet var det greit, for der kan utgitte verk framføres i undervisningen. Det er altså ikke sangen som er problemet, men at den ble publisert.

Rettferdig? Klassen tjener ikke penger, og ingen blir trolig skadet. Men låtskriveren kan ha en grunn til å si nei, for eksempel hvis teksten handler om noe hen ikke vil bli knyttet til. Det kan vi ikke vite uten å spørre.

Hvis teksten er en parodi, kan reglene være litt annerledes. Det er vedtatt nye regler om parodi på store delingsplattformer, og jeg måtte ha sjekket om de gjelder nå. Mitt råd er å ta ned videoen, sende en e-post og legge den ut igjen hvis svaret er ja.»

**Hvorfor det er godt:** Hen skiller mellom klasserom og nett. Hen sier hva hen *ikke* vet, og hvordan hen ville funnet det ut. Og hen gir et råd som noen kan følge på mandag.`,
{ eks: "Et band på fire deler inntekten fra en låt. Én skrev teksten, to laget melodien sammen, og alle fire spiller på opptaket. Hvem får penger gjennom TONO, og hvem gjennom Gramo?", los: ["**TONO gjelder låta:** de som skrev. Det er tekstforfatteren og de to som laget melodien, altså tre personer.", "**Gramo gjelder opptaket:** de som spiller. Det er alle fire, og i tillegg den som eier opptaket.", "**Trommeslageren** som bare spiller, får altså ikke noe når andre framfører låta på en konsert, men får når *opptaket* blir spilt på radio.", "**Råd:** Bli enige om fordelingen og skriv den ned den dagen låta er ferdig. Mens alle er venner, tar det fem minutter."] },
  ], oppg: [
    O(1, "Hvem gjør hva? Koble TONO og Gramo til riktig gruppe: de som skrev låta, og de som spiller på opptaket.", "TONO: de som skrev låta. Gramo: de som spiller på opptaket (og de som ga det ut)."),
    O(2, "Nevn to ting ved en låt som ingen kan eie, og to som er vernet.", "Fritt: for eksempel akkordrekke og stil. Vernet: for eksempel original melodi og tekst."),
    O(3, "En festival tar et band av plakaten etter at en sponsor klaget på tekstene. Hvem handler, og hvilket ord passer best: sensur, redaksjonelt valg eller boikott? Hva gjør saken vanskeligere enn den ser ut til?", "Festivalen handler, så det er et redaksjonelt valg. Det som gjør det vanskelig, er at sponsoren har økonomisk makt. Festivalen velger kanskje ikke helt fritt, og publikum får ikke vite det hvis ingen sier fra."),
    O(4, "Lag en overgangstabell for A C A E A C, og finn sannsynligheten for at C kommer etter A.", "A → C: 2, A → E: 1, C → A: 1, E → A: 1. Etter A er det 3 overganger, og 2 av dem går til C. Sannsynligheten er ⅔."),
    O(5, "Velg en virkelig sak om musikk, eierskap eller ytring fra de siste to årene. Bruk de tre spørsmålene, og skriv 150 ord. Oppgi hvor du har opplysningene fra.", "Et godt svar sier presist hva saken gjelder, skiller mellom lov, rettferdighet og klokskap, gjengir begge sider rettferdig, forteller hva som er uavklart, og har minst to kilder som kan kontrolleres.")
  ] }
  ],
  sam: ["Ytringsfriheten er vid, og politiske ytringer har sterkest vern. Trusler og hatefulle ytringer kan straffes.", "Spør hvem som handler: Er det sensur, et redaksjonelt valg eller en boikott?", "Melodi, tekst og opptak er vernet. Akkordrekker, skalaer og stiler er fri. Låta og opptaket er to ting.", "En musikkmodell finner mønstre i treningsdata. Spør hva den er trent på, og hva du selv har bidratt med.", "Musikk påvirker oss mer enn vi merker. Reklame skal kunne kjennes igjen.", "Et forskudd er et lån fra framtiden. Spør hvem som eier opptaket, og hvor lenge."] }
]; }];
}
