/* Musikk 8, kapittel 2 (noter og gehør) og 3 (lyd og musikkprogram). Hjelperne ligger i musikk-8.js. */
{
const { S, NATT, PAPIR, GUL, ROD, BLA, GRONN, ORA, LILLA, GRA, P, C, E, R, G, TX, strek, fig, seri, inn, instr, rommet, kasse, sofa, UG, akkL, under, sang, O, to, stabel, tomme, skjema, ark, SKRIFT, MIDI, rull, vei, romgrunn, lampe } = BOKER["musikk-8"].v();
const bassark = () => ark(640, 330, `<g ${SKRIFT}>` + TX(56, 66, "Refreng, bass", { s: 28, a: "start" }) + "</g>" + inn(F.noter(UG.bassRef.split(" | ").slice(0, 4).join(" | "), { takt: "4/4", nokkel: "f", toneart: -2, b: 760 }), 44, 74, 540, 118) + inn(F.noter(UG.bassRef.split(" | ").slice(4).join(" | "), { nokkel: "f", toneart: -2, b: 760 }), 44, 176, 540, 118) + `<g ${SKRIFT}>` + TX(560, 304, "NB takt 4: Ess, ikke E! Husk b-ene.", { s: 21, a: "end", v: 500, f: "#8a3a2e" }) + "</g>", "Et håndskrevet noteark med en basslinje på åtte takter i F-nøkkel med to faste b-er. Nederst står det: NB takt 4: Ess, ikke E! Husk b-ene");
BOKER["musikk-8"].mer = [...(BOKER["musikk-8"].mer || []), () => [
/* ============================== Kapittel 2 ============================== */
{ navn: "Noter og gehør", f: rommet({ lamper: [[200, 60], [470, 60]], i: [["forsterker", 214, 172, 80], ["elbass", 290, 96, 96, 150], ["notestativ", 400, 120, 90, 140], ["hihat", 520, 130, 90, 130]], alt: "Rommet med en forsterker, en bass, et notestativ og en hi-hat" }),
  laer: ["lese faste og løse fortegn i dur med opptil tre kryss eller tre b-er", "lese toner i F-nøkkel, og rytmer med synkoper og trioler", "finne veien gjennom et noteark med repetisjoner og D.C. al Fine", "finne grunntonen, bassen og akkordene i en låt på gehør"],
  inn: [
    `I februar har rommet fått et teppe, en sofa og en krangel. Eirik mener at noter er for dem som ikke hører. Sanna mener at gehør er for dem som ikke gidder å lære noter. Juni mener at de skal holde munn, for hun prøver å telle.

Begge tar feil på samme måte. Noter og gehør er to veier til det samme stedet. Noter lar deg spille musikk du aldri har hørt. Gehør lar deg spille musikk ingen har skrevet ned. De som kan litt av begge deler, slipper å velge.`,
    { tenk: "Hvordan har du lært de sangene du kan best? Fra noter, fra en venn, fra en video eller bare ved å høre dem mange ganger? Hva ville vært lettere med noter, og hva ville vært vanskeligere?", svar: "De fleste har lært de fleste sangene på gehør. Noter gjør det lettere å spille sammen mange på en gang, å huske noe til neste år og å lære noe man ikke har hørt." }
  ],
  del: [
  { navn: "Les noter med fortegn og synkoper", ferd: ["mu8-noter"], km: "KM13738", antall: [2, 1, 2, 2, 1], inn: [
    `Kort repetisjon: Fem linjer, fire mellomrom, og en **nøkkel** som sier hvor du er. G-nøkkelen snor seg rundt linja for G. Hver note nedover i lengde er halvparten av den forrige: hel (4 slag), halv (2), fjerdedel (1), åttedel (½) og sekstendedel (¼). Et punkt bak noten gjør den halvannen gang så lang.

### Faste fortegn

Rett etter nøkkelen kan det stå kryss eller b-er. De heter **faste fortegn** og gjelder i hele stykket, i alle oktaver. Står det et kryss på F-linja, er *hver eneste* F en Fiss.

De kommer alltid i samme rekkefølge. Kryssene: **Fiss, Ciss, Giss**. B-ene: **B, Ess, Ass**. Du trenger altså bare å telle dem.`,
    { f: to([F.noter("G4 A4 B4 G4", { toneart: 1, takt: "4/4", b: 260 }), 200], [F.noter("D4 E4 F#4 D4", { toneart: 2, takt: "4/4", b: 260 }), 200], [F.noter("A4 B4 C#5 A4", { toneart: 3, takt: "4/4", b: 260 }), 200], [F.noter("F4 G4 A4 F4", { toneart: -1, takt: "4/4", b: 260 }), 200], [F.noter("Bb4 C5 D5 Bb4", { toneart: -2, takt: "4/4", b: 260 }), 200], [F.noter("Eb4 F4 G4 Eb4", { toneart: -3, takt: "4/4", b: 260 }), 200]), t: "Øverst: G-dur, D-dur og A-dur. Nederst: F-dur, B-dur og Ess-dur. Hver takt begynner på grunntonen, men ta aldri den første noten som bevis." },
    { regel: "- **Kryss:** Gå en halvtone *opp* fra det siste krysset. Siste er Ciss, altså D-dur.\n- **B-er:** Den *nest siste* b-en er grunntonen. B-ene er B og Ess, altså B-dur.\n- **Én b** er F-dur. Den må du huske.\n- Ingen fortegn er C-dur.", navn: "Slik finner du durtonearten" },
    `Hver durtoneart deler fortegn med en molltoneart som ligger tre halvtoner lavere. Ett kryss kan være G-dur eller e-moll. Én b kan være F-dur eller d-moll. Se på den siste tonen og den siste akkorden for å avgjøre hvilken.`,
    { eks: "Et stykke har tre b-er. Melodien begynner på Ess og slutter på C, og den siste akkorden er Cm. Hvilken toneart er det?", los: ["B-ene kommer i rekkefølgen B, Ess, Ass.", "Den nest siste er Ess. *Dur* ville altså vært **Ess-dur**.", "Molltonearten med de samme fortegnene ligger tre halvtoner lavere: D, Dess, C. Det er **c-moll**.", "Slutten avgjør: Tonen C og akkorden Cm hører hjemme i **c-moll**.", "At melodien begynte på Ess, lurte deg kanskje. Begynnelsen er ikke noe bevis."] },
    `### F-nøkkelen

Dype toner ville trengt en skog av hjelpelinjer i G-nøkkel. Derfor brukes **F-nøkkelen** til bass, trombone, cello og venstre hånd på piano. De to prikkene ligger på hver side av linja for **F**.`,
    { f: stabel(F.noter("G2 B2 D3 F3 A3", { nokkel: "f", navn: true, b: 420 }), F.noter("A2 C3 E3 G3", { nokkel: "f", navn: true, b: 420 })), t: "Linjene i F-nøkkel nedenfra: G, H, D, F, A. Mellomrommene: A, C, E, G. Kan du G-nøkkelen, ligger alt én linje lavere enn du er vant til." },
    `### Løse fortegn

Et fortegn rett foran en note er **løst**. Det gjelder den tonen ut takten, og så er det slutt. **Oppløsningstegnet** (♮) tar bort et kryss eller en b, enten den er fast eller løs.

Mozarts «Rondo alla turca» går i a-moll og har ingen faste fortegn. Likevel er det kryss overalt. Giss er en halvtone under grunntonen A, og Diss er en halvtone under E. De leder øret mot tonen som kommer.`,
    ...sang("rondo_alla_turca", { b: 760, deler: [[1, 9], [10, 17], [18, 24]], t: "♪ Hør på nettsiden. Takt 1 til 4 er den samme lille figuren, spilt høyere og høyere, til den spretter opp på C. Legg merke til at takt 10 til 17 er mykere og nesten uten kryss.", gjor: "1. Klapp rytmen i de fire første taktene: fire raske, én lang, pause.\n2. Finn alle Giss og Diss før du spiller, og sett fingeren på dem.\n3. Spill figuren *H–A–Giss–A* i 60 bpm til den går av seg selv. Flytt den så til D og E.\n4. Del stykket mellom to: Den ene spiller figuren, den andre slår akkordene (Am, Em, C, G)." }),
    { visste: "*Alla turca* betyr «på tyrkisk vis». På 1700-tallet var det moderne i Wien å låte som musikkorpsene til den osmanske hæren, med trommer og cymbaler. Det er ikke tyrkisk musikk. Det er en mann i Wien som gjør sitt inntrykk av den." },
    `### Rytmer som skubber

**Synkope** er når trykket flytter seg bort fra det tunge slaget. Den vanligste er *kort–lang–kort*. Den lange kommer på «og» og blir liggende over slaget der du ventet noe. Det er synkopen som gjør at du nikker *mellom* slagene.

En **triol** er tre like lange toner der det ellers er plass til to. På ett slag teller du «tri-o-len».`,
    { f: to([F.hor({ n: "x:.5 x:1 x:.5 x:1 x:1", i: "klapp", bpm: 84 }, { t: "Synkope", takt: "4/4", nokkel: "slag", b: 300, tekst: "kort lang kort tre fire" }), 300], [F.hor({ n: "C5:t D5:t E5:t D5:1 C5:t B4:t A4:t G4:1", i: "piano", bpm: 84 }, { t: "Triol", takt: "4/4", b: 300 }), 300]), t: "♪ Hør på nettsiden, og bank pulsen med foten. I synkopen er det stille i hendene når foten slår 2." },
    ...sang("den_fyrste_song", { t: "♪ Hør på nettsiden. To kryss: D-dur. 6/8 betyr seks åttedeler i takten, men du kjenner to store slag, som en vugge.", gjor: "1. Finn de to faste kryssene, og marker alle Fiss og Ciss i melodien med fingeren.\n2. Tell «**en**-to-tre-**fi**-re-fem», og rugg på en og fire.\n3. Syng første vers. Buene betyr at én stavelse får to toner.\n4. Teksten er nynorsk fra 1877 av Per Sivle, som mistet moren sin da han var to år. Syng den uten å skynde på." }),
    `### Et noteark er et kart

Ingen gidder å skrive det samme to ganger. Derfor er notearket fullt av veiskilt:

- **Repetisjonstegn:** Prikkene betyr «spill delen mellom dem en gang til».
- **1.** og **2.**: to ulike avslutninger. Første gang tar du 1. Andre gang hopper du over den og tar 2.
- **D.C. al Fine:** Gå helt til begynnelsen, og stopp ved *Fine*.
- **D.S.:** Gå til segno-tegnet (en S med strek gjennom). **Coda** er en egen slutt du hopper til.`,
    { f: stabel(vei(6, { 1: { f: 1 }, 4: { e: 1, k: "1." }, 5: { k: "2." } }, { alt: "Seks takter. Repetisjon fra takt 1 til 4, der takt 4 er første avslutning og takt 5 er andre" }), vei(8, { 4: { o: "Fine" }, 8: { u: "D.C. al Fine" } }, { slutt: 0, alt: "Åtte takter. Fine står etter takt 4, og D.C. al Fine etter takt 8" })), t: "Øverst blir veien 1-2-3-4-1-2-3-5-6. Nederst blir den 1-2-3-4-5-6-7-8-1-2-3-4." },
    { feil: "Å oppdage hoppet når du er der. Finn veien med fingeren før du spiller. Si taktnumrene høyt: «Tre, fire, tilbake til én.» Det tar ti sekunder." }
  ], oppg: [
    O(1, "Hva heter det første krysset, og hva heter den første b-en?", "Fiss og B."),
    O(2, "Et stykke har tre kryss og slutter på akkorden A. Hvilken toneart er det? Hva ville det vært hvis det sluttet på Fissm?", "A-dur. Med slutt på Fissm er det fiss-moll."),
    O(3, "Skriv veien gjennom et stykke på åtte takter: repetisjonstegn rundt takt 3 til 6, og ellers rett fram.", "1-2-3-4-5-6-3-4-5-6-7-8. Det blir tolv takter."),
    O(3, "Klapp disse rytmene mens foten går jevnt. Hvilken har en synkope?", "Rytme b. Den lange tonen begynner på «og» etter 1 og går over slag 2.", { f: stabel(F.noter("x x:.5 x:.5 x x", { nokkel: "slag", takt: "4/4", b: 340, navn: false }), F.noter("x:.5 x x:.5 x:2", { nokkel: "slag", takt: "4/4", b: 340 })) + '<p style="margin:.2em 0">Øverst: a. Nederst: b.</p>' }),
    O(4, "Forklar hvorfor det er lurere å bruke faste fortegn enn å skrive et løst kryss foran hver Fiss.", "Arket blir lettere å lese, og du får vite tonearten med en gang. Løse fortegn sier dessuten noe annet: at tonen er et unntak."),
    O(5, "Skriv ned rytmen til navnet ditt og to venners navn. Sett dem sammen til to takter i 4/4 med minst én synkope. Prøv den på noen: Klarer de å klappe den etter notene?", "Tell at hver takt har fire slag. En synkope får du ved å begynne et navn på «og» og holde den neste stavelsen over slaget.")
  ] },
  { navn: "Finn akkordene med øret", ferd: ["mu8-gehor"], km: "KM13738", antall: [1, 2, 2, 1, 2], inn: [
    `Farid står i døra med en kasse plater. Han skulle bare hente en kabel. Eirik holder på å skrive av akkorder fra en nettside, og de stemmer ikke.

«Hvorfor leser du?» spør Farid. «Den spiller jo rett foran deg.»

Å finne ut hvordan en låt går ved å høre på den, kalles å **planke**. Det høres ut som magi når andre gjør det. Det er en oppskrift med fire steg.

### Steg 1: Finn hjemme

Nynn låta til den er ferdig. Den siste tonen kjennes som å sette seg i sin egen stol. Det er **grunntonen**, og låta har navnet sitt fra den. Finn tonen på et instrument, så vet du tonearten.

Er du usikker, så stopp låta rett før slutten. Den tonen du *venter* på, er grunntonen.`,
    { f: F.lyder([{ n: "E4 E4 F4 G4 | G4 F4 E4 D4 | C4 C4 D4 E4 | D4:1.5 r:2.5", i: "piano", bpm: 104 }, { n: "E4 E4 F4 G4 | G4 F4 E4 D4 | C4 C4 D4 E4 | D4:1.5 C4:.5 C4:2", i: "piano", bpm: 104 }], { navn: ["Stopper for tidlig", "Kommer hjem"] }) + F.noter("E4 E4 F4 G4 | G4 F4 E4 D4 | C4 C4 D4 E4 | D4:1.5 C4:.5 C4:2", { takt: "4/4", b: 600, akk: akkL("E4 E4 F4 G4 | G4 F4 E4 D4 | C4 C4 D4 E4 | D4:1.5 C4:.5 C4:2", ["C", "G", "C", ["G", 2, "C", 2]]) }), t: "Begynnelsen av «Til gleden» av Ludwig van Beethoven (1824). ♪ Hør på nettsiden. Den første stopper på D, og alt i deg vil videre til C." },
    `### Steg 2: Følg bassen

Akkorden skifter oftest på **eneren** i en ny takt, og på eneren spiller bassen som regel grunntonen i akkorden. Finner du bassen, har du halve svaret. Nynn den, og finn tonen.

Telefonhøyttalere gjengir dype toner dårlig. Bruk hodetelefoner eller en ordentlig høyttaler, så slipper du å gjette.

### Steg 3: Dur eller moll?

Over basstonen er det enten en dur- eller en mollakkord. Forskjellen er én tone, **tersen**, og bare en halvtone. Spill begge sammen med låta. Den ene passer. Den andre får deg til å skjære en grimase.

### Steg 4: Bruk sannsynligheten

I en toneart er noen akkorder mye vanligere enn andre. Kjenner du tonearten, har du bare noen få å velge mellom.`,
    { tab: [["Toneart", "Vanligst", "Ganske vanlige"], ["C-dur", "C, F, G, Am", "Dm, Em"], ["G-dur", "G, C, D, Em", "Am, Hm"], ["D-dur", "D, G, A, Hm", "Em, Fissm"], ["F-dur", "F, B, C, Dm", "Gm, Am"], ["B-dur", "B, Ess, F, Gm", "Cm, Dm"]], t: "Alle disse akkordene er laget bare av tonene i skalaen." },
    { eks: "Ravi hører en låt og finner grunntonen C. Bassen går C – A – F – G, én tone per takt.", los: ["Over C: C-dur er vanlig i C-dur. c-moll har Ess, som ikke finnes i skalaen. Altså **C**.", "Over A: a-moll har A–C–E, alle i skalaen. A-dur har Ciss. Altså **Am**.", "Over F: **F** (F–A–C). Over G: **G** (G–H–D).", "Spill sammen med låta for å sjekke.", "C – Am – F – G. Tusenvis av låter bruker akkurat disse fire, i denne eller en annen rekkefølge."] },
    { f: F.lyder([{ n: "C3:2 C3:2 A2:2 A2:2 F2:2 F2:2 G2:2 G2:2", i: "elbass", bpm: 92 }, { bpm: 92, spor: [{ n: "C3:2 C3:2 A2:2 A2:2 F2:2 F2:2 G2:2 G2:2", i: "elbass" }, { n: "C4+E4+G4:4 C4+E4+A4:4 C4+F4+A4:4 B3+D4+G4:4", i: "gitar", s: .7 }], tr: { basstromme: "x.......x.......", skarptromme: "....x.......x...", hihat: "x.x.x.x.x.x.x.x." } }], { navn: ["Bare bassen", "Hele bandet"] }) + F.noter("C3:2 C3:2 | A2:2 A2:2 | F2:2 F2:2 | G2:2 G2:2", { nokkel: "f", takt: "4/4", akk: ["C", "", "Am", "", "F", "", "G", ""], b: 600 }), t: "♪ Hør på nettsiden. Lytt først til bassen alene, og nynn den. Hør så hele bandet, og prøv å høre bassen under alt det andre." },
    `### Hvorfor G vil hjem

Noen akkorder hviler, og andre lener seg framover. I C-dur er det **G** som lener seg mest. Den har tonen **H**, som ligger en halvtone under C og nesten blir dratt opp. En akkord som vil hjem på den måten, kalles **dominant**. Hører du spenning rett før et refreng, er det ofte dominanten som venter.

### Dur eller moll i en hel melodi

Når tersen i skalaen senkes, skifter hele melodien farge. Her er «Til gleden» flyttet til c-moll. Rytmen og retningen er den samme. Klarte du å kjenne den igjen, har du bevist at øret husker *mønsteret* og ikke de nøyaktige tonene.`,
    ...sang("til_gleden_moll", { gjor: "1. Nynn melodien i dur først, slik den sto på forrige figur. Hør så på denne.\n2. Spill den i dur igjen ved å bytte Ess ut med E. Da er du i C-dur.\n3. Spill den en gang til i moll, men raskt og kort. Høres den fortsatt trist ut?", navn: "Slik gjør dere", t: "♪ Hør på nettsiden: celloen spiller, og strykerne ligger under. Tre b-er: c-moll." }),
    ...sang("skye_boat_song", { over: true, t: "♪ Hør på nettsiden. Refrenget går i F-dur. Verset begynner på Dm og blir mørkere uten at det kommer et eneste nytt fortegn.", gjor: "1. Dekk til akkordene med et ark. Nynn bassen på eneren i hver takt, og prøv å finne den på et instrument.\n2. Velg mellom F, B, C, Dm og Gm. Skriv ned forslaget ditt, og sjekk.\n3. Syng refrenget som en båt: tungt på den første og den fjerde åttedelen.\n4. Sangen handler om prins Charles Edward Stuart, som flyktet over havet til øya Skye i 1746, kledd ut som tjenestejente." }),
    { feil: "«Jeg har ikke gehør.» Gehør er en ferdighet. De fleste må høre samme takt mange ganger, og de som er flinke, gjør det også. De har bare sluttet å skamme seg over det. Syng alltid tonen før du leter, så vet fingrene hva de ser etter." }
  ], oppg: [
    O(1, "Hvilke fire akkorder er vanligst i G-dur?", "G, C, D og Em."),
    O(2, "Du nynner slutten av en låt og finner tonen F. Bassen på eneren i takt 1 er D. Hvilken akkord er mest sannsynlig i takt 1?", "Dm. Den er vanlig i F-dur, og alle tonene (D–F–A) er i skalaen."),
    O(3, "En låt i D-dur har bassgangen D – H – G – A. Skriv akkordene, og si hvilken som er dominanten.", "D – Hm – G – A. A er dominanten: Den har tonen Ciss, en halvtone under D."),
    O(4, "To elever er uenige om en akkord i C-dur. Den ene sier F, den andre sier Dm. Bassen spiller F. Hvem har mest sannsynlig rett? Hvilken *tone* må de lytte etter for å være sikre?", "F, siden bassen spiller F. De deler tonene F og A. Forskjellen er C (i F-dur) mot D (i d-moll)."),
    O(4, "Hvorfor er det lettere å planke en låt når du kjenner tonearten? Bruk tall i forklaringen.", "Det finnes 24 vanlige dur- og mollakkorder. I én toneart er det omtrent seks du møter ofte. Da kan du prøve deg fram på minutter."),
    O(5, "Plank refrenget i en låt du liker: grunntone, bass takt for takt og akkorder. Skriv det som en besifring med åtte takter. Merk ett sted der du er usikker, og forklar hva du hører der.", "Et godt svar har grunntonen først, deretter bassen og så akkordene, og sier ærlig hvor det er tvil. Vanlige tvilstilfeller er skråstrek-akkorder, der bassen ikke spiller grunntonen.")
  ] },
  { navn: "Fra øre til ark, og spor 2", oppg: [
    O(1, "Hvilken durtoneart har to b-er?", "B-dur."),
    O(2, "Skriv tonenavnene til linjene i F-nøkkel nedenfra.", "G, H, D, F, A."),
    O(3, "Et stykke har én b og slutter på Dm. Hvilken toneart går det i, og hvilke akkorder ville du prøvd først når du planker?", "d-moll. Prøv Dm, Gm, A (eller A7), F, B og C."),
    O(3, "En låt på 16 takter har repetisjon av takt 1 til 8, med takt 8 som 1. og takt 9 som 2. avslutning. Hvor mange takter spiller du?", "Takt 1–8, så 1–7 og 9–16: 8 + 7 + 8 = 23 takter."),
    O(4, "Sanna leser en bassnote på den øverste linja som F. Hvilken feil har hun gjort, og hva er den riktige tonen?", "Hun leser i G-nøkkel. I F-nøkkel er den øverste linja A."),
    O(5, "Skriv fire takter bass i F-nøkkel til akkordene Gm – Ess – B – F. Bruk to faste b-er og minst én synkope. Skriv også hvordan en trommis kan støtte synkopen.", "Grunntonene er G, Ess, B og F. En synkope kan være en tone på «og» etter 2 som holdes over 3. Basstromma bør slå på det samme «og»-et.")
  ], inn: [
    `Å skrive ned noe du har funnet på eller hørt, kalles å **notere**. Det trenger ikke være pent. Det må være slik at en annen, eller du selv om et halvt år, kan spille det. Tre måter holder langt:

- **Besifring over tekst:** Skriv teksten, og sett akkorden rett over den stavelsen der den skifter. Raskest av alle, men melodien må du huske.
- **Leadsheet:** Melodien i noter med besifring over og tekst under. Én side forteller et helt band hva de skal gjøre. «Under gata» fra kapittel 1 er et leadsheet.
- **Full stemme:** Alt en musiker skal spille, note for note. Den er nødvendig når noen spiller noe helt bestemt, for eksempel et riff eller en basslinje.

### Slik noterer du en melodi

1. Syng den til den er helt fast. En melodi som forandrer seg, kan ikke skrives ned.
2. Finn pulsen. Bank den, og finn **eneren**. Sett taktstrekene først.
3. Skriv **rytmen** på én linje uten toner. Tell at hver takt går opp.
4. Finn grunntonen, og velg faste fortegn.
5. Sett inn tonene, én takt om gangen. Spør: opp, ned eller lik? Skritt eller hopp?
6. Gi arket til noen som ikke har hørt melodien. Blir det riktig, er du ferdig. Blir det feil, er det *arket* som skal rettes.

Ta deg tid til punkt 3. De aller fleste feil i egne noter er rytmefeil, og de er vanskelige å finne når tonene allerede står der.`,
    `Mange bruker et program som skriver noter mens de spiller på tangenter. Det er nyttig, men programmet skriver akkurat det du gjorde, ikke det du *mente*. Kommer du et hårsbredd for sent, blir en enkel fjerdedel til en sekstendedelspause og en rar bue. Den som kan lese noter, ser feilen på et sekund. Den som ikke kan det, sender arket videre.`,
    { eks: "Skriv ned «Under gata, under gata» på gehør.", los: ["**Puls:** Bank mens du synger. *Un* og *der* deler slag 1, *ga* kommer på 2, og *ta* kommer på 3 og blir liggende.", "**Rytme:** åttedel, åttedel, fjerdedel, halvnote. ½ + ½ + 1 + 2 = 4. Takten går opp, og neste takt har samme rytme.", "**Grunntone:** Refrenget lander på G. Altså G-dur, ett fast kryss.", "**Takt 1:** opp, opp, lik. Første tone er G. Så et hopp til H og ett til D: en brutt G-akkord.", "**Takt 2:** Slutten er den samme D-en, men begynnelsen ligger en halvtone under G: Fiss, A, D. Det er en brutt D-akkord, så besifringen er G og D."], f: F.noter("G4:.5 B4:.5 D5 D5:2 | F#4:.5 A4:.5 D5 D5:2", { takt: "4/4", toneart: 1, akk: ["G", "", "", "", "D"], tekst: "Un-der ga-ta, un-der ga-ta", b: 480 }) },
    { gjor: "Lytt til en kort jingle, et varselssignal eller en melodi du har i hodet. Skriv den ned på fire takter etter oppskriften. Bytt ark med en annen, og syng hverandres uten å si hva det er.", navn: "Prøv selv", f: tomme(1) },
    `### Spor 2

Fredag 12. februar står det et nytt ark på notestativet. Blyanten er den samme. Skriften er den samme.`,
    { f: bassark(), t: "Bassnotene. Åtte takter, blyant. Merknaden i hjørnet er skrevet etterpå, med en rødere blyant." },
    `«Det er til låta», sier Sanna etter en stund. «Men det ser ikke slik ut. Refrenget går jo i G.»

Eirik peker på capoen.

Sanna leser linja takt for takt. Så ser hun på merknaden nederst. Noen har spilt linja, hørt at det ble feil, funnet noten på arket og skrevet en beskjed til seg selv.

«Dette er ikke bare noen som kan spille», sier hun.`,
    { tenk: "**Spor 2.** Les den første tonen i hver takt. Hvilke akkorder passer? Sammenlign med refrenget i «Under gata» når capoen står i 3. bånd. Hva må den som har skrevet arket og merknaden, kunne? Se på nøkkelkortene, og stryk ett navn til.", svar: "De første tonene er B, F, G, Ess, B, F, Ess og B. Grepene G – D – Em – C – G – D – C D – G klinger B – F – Gm – Ess – B – F – Ess F – B med capo i 3. bånd. Det er altså bassen til den samme låta. Stryk den som ikke kan ha skrevet og rettet noter. Komiteens svar kommer i kapittel 7." }
  ] }
  ],
  sam: ["Faste fortegn gjelder hele stykket. Kryss: Fiss, Ciss, Giss. B-er: B, Ess, Ass.", "Siste kryss en halvtone opp, eller nest siste b, gir durtonearten. Én b er F-dur.", "I F-nøkkel heter linjene G, H, D, F, A nedenfra.", "En synkope flytter trykket bort fra det tunge slaget. En triol er tre like toner på plassen til to.", "Finn veien gjennom arket før du spiller.", "Planking: grunntone, bass, dur eller moll, og så sannsynlighet."]
},
/* ============================== Kapittel 3 ============================== */
{ navn: "Lyd og musikkprogram", f: rommet({ i: [["mikrofon", 226, 128, 80, 140], ["hodetelefoner", 396, 154, 64], ["synth", 400, 206, 150, 60]], foran: R(390, 246, 170, 12, "#8a6544", 2) + strek("M404 258V292M546 258V292", S, 5) + R(556, 74, 58, 84, "#e8ebf1", 5) + R(562, 82, 46, 30, "#1d2433", 2, 1.4) + TX(585, 104, "46 dB", { s: 14, f: "#a9e0b4" }) + C(585, 134, 11, "#c5cbd6", 1.8), alt: "Rommet med en mikrofon, et bord med synth og hodetelefoner, og en lydmåler på veggen som viser 46 dB" }),
  laer: ["forklare tonehøyde, styrke og klang med frekvens, amplitude og overtoner", "forklare hvorfor et rom av betong låter som det gjør", "bruke spor, lydklipp og MIDI i et musikkprogram, og unngå klipping", "bygge en beat i seksten ruter og variere den"],
  inn: [
    `I mars er Ravi den eneste som liker lydmåleren. Den er en grå boks på veggen med et lite display. Hvert sekund lagrer den to ting: hvor sterk lyden er, og hvilke frekvenser som er sterkest. Den tar ikke opp noe, så ingen kan høre hva som er sagt eller spilt.

«Den hører mer enn du tror», sier Ravi. «Du må bare vite hva tallene betyr.»

Dette kapitlet handler om hva lyd er, hvordan en datamaskin holder styr på den, og hvordan seksten ruter kan bli til en låt.`,
    { visste: "En lydmåler av den typen kommunen bruker, er laget for å passe på støy uten å overvåke folk. Tall om styrke er ikke hemmelige. Opptak er noe helt annet. Å ta opp andres samtaler i skjul er forbudt i Norge." }
  ],
  del: [
  { navn: "Lydlære: frekvens, styrke og klang", ferd: ["mu8-lydlaere"], km: "KM13731 KM13734", antall: [2, 2, 2, 1, 2], inn: [
    `Slå på en gitarstreng og se på den. Den blir uklar i midten, fordi den svinger fram og tilbake flere ganger i sekundet enn øyet klarer å følge. Strengen dytter på lufta, lufta dytter på trommehinna, og hjernen sier «A».

### Frekvens er tonehøyde

**Frekvensen** er antall svingninger i sekundet og måles i **hertz (Hz)**. Flere svingninger gir lysere tone. Dobler du frekvensen, får du samme tone **en oktav høyere**.`,
    { f: to([F.bolge({ hz: 200, ms: 20, b: 300, h: 100 }), 300], [F.bolge({ hz: 400, ms: 20, b: 300, h: 100 }), 300]), t: "Tjue tusendels sekund av to toner. Til venstre 200 Hz, til høyre 400 Hz. Like høye bølger, men dobbelt så tett: en oktav lysere." },
    { tab: [["Streng", "Gitar", "Bass"], ["E (lys)", "330 Hz", ""], ["H", "247 Hz", ""], ["G", "196 Hz", "98 Hz"], ["D", "147 Hz", "73 Hz"], ["A", "110 Hz", "55 Hz"], ["E (dyp)", "82 Hz", "41 Hz"]], t: "Frekvensen til de åpne strengene, avrundet. Bassen ligger nøyaktig en oktav under, altså halve frekvensen." },
    `Øret vårt hører fra omtrent 20 til 20 000 Hz når vi er unge. Med alderen forsvinner de lyseste.

### Amplitude er styrke

**Amplituden** er hvor store utslagene er. Slår du hardere på strengen, svinger den lenger ut til sidene, men *ikke* flere ganger i sekundet. Tonen er den samme. Den er bare sterkere. Styrke måles i **desibel (dB)**.

Norsk er litt upresist her. «Høy lyd» kan bety både *lys* og *sterk*. En moden måte å løse det på er å si det du mener: lys eller mørk tone, sterk eller svak lyd.

### Overtoner er klang

En streng nøyer seg ikke med å svinge på én måte. Samtidig som hele strengen svinger, svinger halvdelene, tredelene og firedelene for seg. Den laveste frekvensen er **grunntonen**, og det er den vi hører som tonehøyden. De andre er **overtoner**: 2, 3, 4 og 5 ganger så mange svingninger i sekundet.`,
    { eks: "A-strengen på bassen svinger 55 ganger i sekundet. Finn de fire neste frekvensene i klangen.", los: ["2 · 55 = 110 Hz: A, en oktav over", "3 · 55 = 165 Hz: E", "4 · 55 = 220 Hz: A, to oktaver over", "5 · 55 = 275 Hz: Ciss", "Tonene er A, A, E, A og Ciss. Det er en A-durakkord, gjemt inne i én eneste streng."] },
    `Blandingen av overtoner er **klangfargen**. Fløyta har få og svake overtoner og låter rundt. Fiolinen har mange og låter skarpt. Derfor hører du forskjell selv om begge spiller den samme A-en. Begynnelsen på tonen, **anslaget**, betyr også mye. Klipper du bort det første tidelssekundet av et piano, er det vanskelig å si hva det er.`,
    { sim: "overtoner", t: "Grunntonen og overtonene til samme streng. På nettsiden kan du skru dem av og på og høre at tonen er den samme, mens klangen skifter." },
    { f: to([F.bolge({ hz: 220, ms: 14, form: "sine", b: 300, h: 96 }), 300], [F.bolge({ hz: 220, ms: 14, form: "sawtooth", b: 300, h: 96 }), 300]) + F.lyder([{ n: "A4:3", i: "floyte", bpm: 80 }, { n: "A4:3", i: "fiolin", bpm: 80 }, { n: "A4:3", i: "trompet", bpm: 80 }], { navn: ["Fløyte", "Fiolin", "Trompet"] }), t: "Samme tone og samme styrke. Den runde bølgen har ingen overtoner. Den taggete har mange. ♪ Hør på nettsiden: tre instrumenter på samme A." },
    { regel: "- **Tett eller spredt?** Det er tonehøyden (frekvens).\n- **Høy eller lav?** Det er styrken (amplitude).\n- **Rund eller taggete?** Det er klangen (overtoner).", navn: "Slik leser du en lydbølge" },
    `### Rommet spiller med

Første gang Juni slo på skarptromma i rommet, varte slaget i nesten to sekunder. Betong kaster lyden tilbake, og tomme rom har **etterklang**. Lyden du hører, er slaget pluss tusen små ekko.

Teppe, sofa og gardiner tar opp lyden, men mest den **lyse**. Den korte bølgen forsvinner inn i stoffet. En bølge på 41 Hz er over åtte meter lang og legger ikke merke til en sofa. Derfor blir mange øvingsrom dumpe og buldrete: Man har dempet toppen og latt bunnen være.

De dype tonene har en ubehagelig egenskap til. De går lettere **gjennom vegger og gulv** enn de lyse. Når naboen spiller høyt, hører du bassen, ikke sangen.`,
    { eks: "Hvor lang er lydbølgen fra den dypeste bass-strengen? Lyden går omtrent 340 meter i sekundet.", los: ["Strengen svinger 41 ganger i sekundet.", "På ett sekund rekker det å komme 41 bølger på 340 meter.", "340 : 41 = 8,3 meter", "Bølgen er litt lengre enn hele rommet, som er åtte meter."] },
    { feil: "Å blande høy tone og høy lyd. «Skru ned lyden» handler om amplitude. «Syng dypere» handler om frekvens. En svak, lys tone og en sterk, mørk tone er begge fullt mulige." },
    `Når noe begynner å svinge med fordi en tone treffer akkurat dets egen frekvens, heter det **resonans**. I rommet er det skarptromma som avslører det: Spiller Sanna en bestemt tone på bassen, begynner seidene under tromma å rasle helt av seg selv. Løsningen er å slå av seidene når trommene har pause. Alle band lærer det etter hvert. De fleste lærer det midt i den stille delen.

To toner som *nesten* er like, gir en annen lyd: De dirrer mot hverandre. Det kalles **svevninger**, og antallet i sekundet er forskjellen i hertz. Spiller to strenger 110 og 112 Hz, dirrer lyden to ganger i sekundet. Når du stemmer, skrur du til dirringen blir langsom og forsvinner.`
  ], oppg: [
    O(1, "Hva måles i hertz, og hva måles i desibel?", "Hertz: frekvens, antall svingninger i sekundet. Desibel: styrke."),
    O(2, "Den åpne G-strengen på bassen har 98 Hz. Hvilken frekvens har G en oktav over og en oktav under?", "196 Hz og 49 Hz."),
    O(3, "Lydmåleren viser 82, 164 og 246 Hz samtidig. Er det tre strenger eller én? Begrunn.", "Trolig én: 164 og 246 er 2 · 82 og 3 · 82, altså overtoner. Det passer med den dype E-strengen på en gitar."),
    O(4, "Klassen henger tepper på alle veggene. Diskanten blir borte, men bassen buldrer som før. Forklar hvorfor.", "Tepper tar opp korte bølger (lyse toner). De dype tonene har bølger på flere meter og går rett forbi. For å dempe dem trengs tykke, tunge løsninger."),
    O(5, "Lag en liten undersøkelse av rommet du øver eller bor i: Klapp én gang på fem steder, og beskriv lyden. Hva i rommet kan forklare forskjellene? Foreslå én billig forbedring.", "Tomme hjørner og bare vegger gir skarp etterklang. Bokhyller, senger og klær demper. Et forslag kan være å flytte en bokhylle til veggen der ekkoet er tydeligst.")
  ] },
  { navn: "Musikkprogram: spor, lyd og MIDI", ferd: ["mu8-musikkprogram"], km: "KM13731", antall: [1, 0, 1, 1, 1], inn: [
    `Et musikkprogram er et øvingsrom uten vegger. Du kan ha tolv musikere, og ingen av dem er syke. På fagspråk heter det gjerne **DAW**, etter de engelske ordene for «digital arbeidsstasjon for lyd». Det finnes gratis programmer til både mobil, nettbrett, PC og nettleser, og alle er bygd likt.`,
    { f: F.bilde("daw", { navn: true, anim: false, maks: 620 }), t: "Tida går fra venstre mot høyre. Hvert instrument har sitt eget spor." },
    `Et **spor** er en linje for ett instrument eller én stemme. På sporet ligger **klipp**, som kan flyttes, kopieres og kuttes. **Mute** gjør et spor stumt. **Solo** gjør alle de andre stumme. Lær de to knappene først. Med dem kan du finne feilen i hva som helst.

### Lyd eller beskjeder?

Det finnes to slags klipp, og forskjellen er viktig:`,
    { tab: [["", "Lydklipp", "MIDI-klipp"], ["Hva er det?", "Et opptak", "Beskjeder: hvilken tone, når, hvor lenge, hvor hardt"], ["Ser ut som", "En bølgeform", "Streker i en pianorull"], ["Kan du bytte instrument?", "Nei", "Ja, når som helst"], ["Kan du rette én tone?", "Vanskelig", "Ja, flytt den"], ["Størrelse", "Stor", "Nesten ingenting"], ["Best til", "Stemme, gitar, ekte trommer", "Trommemaskin, synth, bass"]] },
    `MIDI har ingen lyd selv. Det er et noteark for maskiner. Sender du de samme beskjedene til et piano, en synth og et kor, får du tre ulike klanger og nøyaktig den samme melodien.

### Pianorullen

I **pianorullen** går tida mot høyre, og lyse toner ligger øverst. En lang strek er en lang tone. Tangentene til venstre viser hvilken tone raden er.`,
    { f: rull("A4:.25 E4:.25 C5:.25 E4:.25 B4:.25 E4:.25 C5:.25 E4:.25 A4:.25 E4:.25 C5:.25 E4:.25 D5:.25 C5:.25 B4:.25 G4:.25", 64, 74, { slag: 2, rute: .25, alt: "En pianorull med seksten korte toner mellom E og D" }) + F.sang("riff_neonlys", { b: 460, maks: 560 }), t: "«Neonlys», laget til Skolen. Øverst de to første taktene som pianorull, og under hele riffet som noter. ♪ Hør på nettsiden: Tonen E kommer tilbake på annenhver rute og holder det hele sammen." },
    `Se på mønsteret før du leser navnene. E-en ligger nederst som en stiplet strek. Over den går en liten bølge: A, C, H, C. Slike former ser du lettere i en pianorull enn på et noteark. På notearket ser du til gjengjeld takten og tonearten med en gang. Bruk det som passer.

`,
    { eks: "Du har et opptak av regn på seks sekunder og vil ha det over introen. Låta går i 80 bpm i 4/4. Hvor mange takter dekker regnet?", los: ["Ett minutt er 60 sekunder og har 80 slag. Ett slag varer 60 : 80 = 0,75 sekunder.", "En takt har fire slag: 4 · 0,75 = 3 sekunder.", "6 : 3 = **2 takter**.", "Skal introen vare fire takter, kan du kopiere klippet én gang og la de to gli litt over i hverandre."] },
    `### Kvantisering

Spiller du inn på tangenter, treffer du aldri helt på slaget. **Kvantisering** flytter hver tone til nærmeste rute.`,
    { f: stabel(rull("C4:.4 r:.16 E4:.4 r:.12 G4:.42 r:.04 E4:.4 r:.1 C5:.45 r:.1 G4:.4 r:.04 E4:.45 r:.02 C4:.5", 60, 72, { slag: 4, rute: .5, f: "#c8705f", alt: "Åtte toner i en pianorull. De ligger litt ved siden av rutene" }), rull("C4:.45 r:.05 E4:.45 r:.05 G4:.45 r:.05 E4:.45 r:.05 C5:.45 r:.05 G4:.45 r:.05 E4:.45 r:.05 C4:.5", 60, 72, { slag: 4, rute: .5, f: "#5f9a78", alt: "De samme åtte tonene. Nå begynner alle nøyaktig på en rute" })), t: "Øverst slik det ble spilt. Nederst etter kvantisering til åttedeler." },
    `Pass på: Helt jevnt er ikke alltid best. Mye av det som svinger, ligger litt foran eller bak slaget med vilje. Mange programmer lar deg kvantisere *delvis*, for eksempel 70 prosent. Da blir det ryddig uten å bli stivt.

### Ta opp uten å ødelegge

Når du tar opp lyd, viser en måler hvor sterkt signalet er. Går den i rødt, er lyden sterkere enn det er plass til, og toppene på bølgen kuttes. Det heter **klipping**. Det skurrer, og det kan ikke rettes etterpå.`,
    { f: to([F.bolge({ hz: 180, ms: 16, form: "sine", styrke: .8, b: 300, h: 100 }), 300], [fig(300, 100, R(0, 0, 300, 100, "var(--papir,#fff)", 6, 0) + strek("M0 50H300", GRA, 1) + strek("M0 14H300M0 86H300", ROD, 1.4, 'stroke-dasharray="5 5"') + strek("M0 50" + seri(150, i => { const y = 50 - Math.max(-36, Math.min(36, 62 * Math.sin(i / 150 * Math.PI * 5.8))); return `L${i * 2} ${rd(y)}`; }), BLA, 2.6), "En lydbølge der toppene er kuttet rett av"), 300]), t: "Til venstre er bølgen hel. Til høyre er den klippet: Toppene er kuttet av." },
    { regel: "1. Lag et nytt prosjekt, og velg tempo **før** du tar opp noe.\n2. Syng eller spill det *sterkeste* stedet, og still nivået så måleren har god plass opp til rødt.\n3. Bruk hodetelefoner. Ellers blir kompet med på stemmesporet.\n4. Bruk **metronomklikk**, så alle følger samme puls.\n5. Lagre med et navn du skjønner om en måned: *undergata_v3_vers2*.", navn: "Før du tar opp" },
    `### Fra mikrofon til tall

Mikrofonen gjør svingningene i lufta om til svingninger i strøm. **Lydkortet** måler strømmen mange tusen ganger i sekundet, ofte 44 100 eller 48 000, og skriver ned tallene. Det er alt en lydfil er: en svært lang liste med tall. Når du spiller av, går det motsatt vei.

Når låta er ferdig, lager du én fil av alle sporene. Det heter å **eksportere**. *WAV* beholder alt og er stor. *MP3* kaster det øret merker minst, og er liten. Skal noen mikse videre, sender du hvert spor som egen WAV-fil.`,
    { eks: "Hvor stor blir en låt på fire minutter som WAV, og hvor mye sparer du med MP3?", los: ["Vanlig kvalitet er 44 100 målinger i sekundet. Hver måling tar 2 byte, og stereo betyr to kanaler: 44 100 · 2 · 2 = 176 400 byte i sekundet.", "Fire minutter er 240 sekunder: 176 400 · 240 ≈ 42 millioner byte, altså **42 MB**.", "En MP3 av god kvalitet (256 kbit/s) bruker 32 000 byte i sekundet: 32 000 · 240 ≈ **7,7 MB**, under en femdel.", "MIDI-klippene i den samme låta er bare beskjeder. De tar noen få tusen byte til sammen."] },
    { gjor: "1. Åpne et musikkprogram. Bruk det skolen har, et gratis på mobilen eller ett i nettleseren.\n2. Sett tempoet til 80. Legg grooven fra «Under gata» på ett MIDI-spor.\n3. Legg grunntonene G – D – Em – C på et nytt spor, én per takt.\n4. Bytt instrument på bassporet tre ganger. Hva skjer med stemningen?\n5. Bruk mute og solo, og forklar for en annen hva hvert spor gjør.\n\n**Uten program:** Legg telefonen på bordet og ta opp trampet. Spill det av på én telefon mens en annen tar opp det *og* bassen. Slik laget folk musikk lag på lag før datamaskinen.", navn: "Slik gjør dere" },
    { feil: "Å ta opp for sterkt for å være «på den sikre siden». Det er omvendt. Er opptaket litt svakt, kan du skru det opp. Er det klippet, er det klippet." }
  ], oppg: [
    O(1, "Hva gjør *mute*, og hva gjør *solo*?", "Mute gjør ett spor stumt. Solo gjør alle de andre stumme."),
    O(2, "Hvilket klipp velger du: lyd eller MIDI?\n\na) en vokal\n\nb) en synthbass du kanskje vil bytte klang på\n\nc) regn mot et vindu", "a) lyd b) MIDI c) lyd"),
    O(3, "En låt går i 80 bpm i 4/4 og er 80 takter lang. Hvor lenge varer den?", "80 · 4 = 320 slag. 320 : 80 = 4 minutter."),
    O(4, "En venn har kvantisert alt til 100 prosent og klager over at trommene låter døde. Forklar hva som har skjedd, og foreslå to ting hen kan prøve.", "Alle de små forskjellene i tid er borte. Hen kan kvantisere delvis, flytte noen slag litt bak rutene, variere anslagsstyrken eller spille ett av sporene inn på nytt uten kvantisering."),
    O(5, "Lag en pianorull på papir: åtte ruter bortover og tonene C, D, E, G og A oppover. Tegn en melodi med minst én lang tone og én pause. Skriv den så som noter. Hva var lettest å se i hver av de to?", "Pianorullen viser form og lengde tydelig. Notene viser takt, puls og toneart. Sjekk at lengdene til sammen blir fire slag.")
  ] },
  { navn: "Lag en beat", ferd: ["mu8-beat"], km: "KM13731", antall: [1, 0, 1, 1, 0], inn: [
    `Ravi har laget en beat med fjorten lyder. Den har klapp, tre slags hi-hat, en vannflaske og en hund. Han spiller den for Farid.

Farid hører på den til den er slutt. «Hvilken av dem skal jeg nikke til?»

En **beat** er et rytmemønster som bærer låta. Den trenger ikke være full. Den må være *tydelig*.

### Seksten ruter

En takt i 4/4 deles i **16 ruter**, fire på hvert slag. Slagene er rute **1, 5, 9 og 13**. «Og» ligger midt imellom: rute **3, 7, 11 og 15**. Tell høyt: «1 og 2 og 3 og 4 og».

Hver tromme har sin jobb:

- **Basstromma** gir tyngde. Den er føttene.
- **Skarptromma** gir **backbeat** på 2 og 4, altså rute 5 og 13. Den er hendene.
- **Hi-haten** viser hvor tett rytmen er. Åttedeler (annenhver rute) er vanligst. Sekstendedeler (hver rute) gir fart uten å øke tempoet.

### Flytt ett slag

Med de samme tre trommene får du helt ulike stiler. Legg merke til hvor lite som skal til.`,
    { f: stabel(F.trommer({ basstromme: "x...x...x...x...", skarptromme: "....x.......x...", hihat: "..x...x...x...x." }, { spill: true, bpm: 120 }), F.trommer({ basstromme: "x..x......x.....", skarptromme: "....x.......x...", hihat: "x.x.x.x.x.x.x.x." }, { spill: true, bpm: 92 }), F.trommer({ basstromme: "x.....x.........", skarptromme: "........x.......", hihat: "x.x.x.x.x.x.x.x." }, { spill: true, bpm: 92 })), t: "Øverst **fire på gulvet**: basstromme på alle slagene, hi-hat på «og». I midten en hiphopbeat med basstromme rett før 2. Nederst **half-time**: skarptromma kommer bare på 3, og alt kjennes halvparten så fort." },
    { regel: "Tempoet er antall slag i minuttet. **Følelsen** av fart kommer av hvor ofte skarptromma slår og hvor tett hi-haten går. Half-time endrer følelsen, ikke tempoet.", navn: "Fart og følelse" },
    `### Sving

Spilles alle åttedelene like lange, er beaten **rett**. I **sving** kommer «og» litt senere enn midt mellom slagene: *laaang–kort, laaang–kort*. De fleste programmer har en egen kontroll for det. På 50 prosent er den rett. Rundt 60 begynner det å gynge. På 67 er det triol-sving, som i gammel jazz.

### Få det til å leve

En takt som gjentas i tre minutter, blir tapet. Tre grep holder den i live:

1. **Et brekk** er en liten forandring i den siste takten før en ny del. Hver fjerde eller åttende takt er vanlig.
2. **Svake slag** (på engelsk *ghost notes*) er nesten uhørlige slag mellom de sterke. Du legger ikke merke til dem før de er borte.
3. **Å ta bort noe.** Stopp basstromma i én takt. Når den kommer tilbake, føles den dobbelt så stor.`,
    { eks: "Bygg en beat til verset i «Under gata», 80 bpm.", los: ["**Begynn med for lite:** basstromme i rute 1 og 9, kantslag i rute 5 og 13.", "**Lytt i fire takter.** Den er stødig, men sover litt.", "**Legg til én ting:** basstromme i rute 7. Nå skubber den mot 3.", "**Lytt igjen.** Hjelper det? Ja. Da får den bli.", "**Brekk i takt 8:** Ta bort alt på fireren, så teksten står alene.", "Fem beslutninger, og de fleste handlet om å la være."] },
    `### Lyden er din

Du trenger ikke lydene som følger med programmet. En nøkkel mot et rør, en skuff som lukkes og en støvel mot gulvet blir en trommemaskin ingen andre har. Slik gjør du:

1. Ta opp én lyd om gangen, nær mikrofonen, med stille rundt.
2. Klipp bort alt *før* lyden. Begynner klippet en tidel for sent, låter beaten ustø uansett hvor nøyaktig du er.
3. Velg en dyp lyd til basstromme, en skarp til skarptromme og en kort og lys til hi-hat.
4. Senk tonehøyden på den dype. En pappeske blir et kjempestort trommesett når den spilles en oktav ned.

Det finnes en rekke ferdige trommebrekk fra kjente plater på nettet. De er **ikke** frie, selv om de er korte (mer i kapittel 6).`,
    { gjor: "1. Tegn 16 ruter bortover og tre rader. Lag en beat med høyst sju slag på basstromme og skarptromme til sammen.\n2. Gi arket til en annen. Hen skal klappe eller spille den uten å høre den først.\n3. Bytt ut **ett** slag i hverandres beat, og forklar hva som skjedde.\n4. Lag en tynnere utgave til verset og en tettere til refrenget. Behold tempoet.", navn: "Beat på papir", f: F.trommer({ basstromme: "................", skarptromme: "................", hihat: "................" }, {}) },
    { feil: "Å legge på flere lyder når beaten ikke svinger. Svinger den ikke med tre, svinger den ikke med fjorten. Ta bort til den gjør det, og bygg derfra." }
  ], oppg: [
    O(1, "Hvilke ruter er slagene 1, 2, 3 og 4 i et rutenett på 16?", "Rute 1, 5, 9 og 13."),
    O(2, "Hva er forskjellen på *half-time* og å senke tempoet til det halve?", "I half-time er pulsen den samme, men skarptromma kommer bare på 3. Hi-haten går like fort som før."),
    O(3, "En beat i 120 bpm har basstromme på alle slagene. Hvor mange basstrommeslag blir det på ett minutt? Hva blir det med basstromme bare på 1 og 3?", "120 og 60."),
    O(4, "Sammenlign de tre beatene i figuren. Hvilken ville du brukt til en danselåt, en rolig historie og et tungt refreng? Begrunn med det du ser i rutene.", "For eksempel: Fire på gulvet til dans, fordi hvert slag er tydelig for føttene. Hiphopbeaten til historien, fordi den har luft til ord. Half-time til det tunge, fordi det er langt mellom slagene på skarptromma."),
    O(5, "Lag en beat bare av lyder fra rommet du sitter i. Beskriv hvilke lyder du valgte, hvilken jobb hver av dem har, og hva du tok bort underveis.", "Et godt svar har én dyp, én skarp og én kort lyd, og forklarer minst ett valg der noe ble fjernet fordi det forstyrret.")
  ] },
  { navn: "Mål og miks, og spor 3", oppg: [
    O(1, "Hva kalles det når toppene på bølgen kuttes?", "Klipping."),
    O(2, "En tone har 440 Hz. Hva er frekvensen til samme tone to oktaver lavere?", "110 Hz."),
    O(3, "Et opptak viser grunntonen 196 Hz og sterke topper på 392, 588 og 784 Hz. Hvilken gitarstreng er det, og hva er de andre tallene?", "Den åpne G-strengen. De andre er overtoner: 2, 3 og 4 ganger 196."),
    O(4, "Stemmen drukner i gitaren når låta spilles på telefon, men ikke i hodetelefoner. Foreslå to endringer i miksen uten å gjøre stemmen sterkere.", "For eksempel: Demp gitaren i området der stemmen ligger, flytt gitaren ut til siden, spill færre toner mens det synges, eller legg gitaren en oktav opp."),
    O(5, "En lydmåler lagrer bare styrke og frekvens. Drøft hva den kan røpe om folk, og hva den ikke kan. Hvor bør grensen gå?", "Den kan røpe når noen er der, omtrent hva slags instrument det er, og hvor sterkt de spiller. Den kan ikke røpe hva som blir sagt. Et godt svar nevner at også slike tall kan si mye når de settes sammen med andre opplysninger, og at folk bør få vite at det måles.")
  ], inn: [
    `En **miks** er balansen mellom sporene. Du skal ikke lage nye lyder nå. Du skal bestemme hvem som får stå foran.

1. **Skru alt ned.** Begynn med det viktigste, som regel stemmen eller basstromma.
2. **Ta inn ett spor om gangen.** Stopp idet du hører det. Det er nesten alltid nok.
3. **Plasser i bredden.** Bass, basstromme og stemme står i midten. Gitar og piano kan stå litt til hver sin side.
4. **Rydd i dypet.** Bare bassen og basstromma trenger det dypeste. Skru det bort på resten.
5. **Lytt lavt.** Hører du teksten når volumet nesten er av, er balansen god.
6. **Lytt et annet sted:** i en billig høyttaler, i bilen eller fra gangen. Miksen skal tåle det.

Ta pauser. Etter en halvtime har ørene vent seg til det som er galt. Hør på en ferdig låt du kjenner godt, og gå så tilbake til din egen. Da hører du på fem sekunder hva som skiller dem.

Spør andre, men spør riktig. «Er den bra?» gir deg ikke noe å jobbe med. «Hva la du merke til først?» gjør det. Svarer folk hi-haten, er hi-haten for sterk.

`,
    { gjor: "1. Ta opp tre ting på hver sin telefon: en jevn puls på en bordplate, en dyp nynnet tone og én verselinje. Alle følger samme metronom.\n2. Legg telefonene i en rekke, og spill av samtidig. Hvilken lyd drukner?\n3. Flytt den viktigste nærmere den som lytter, og de andre lenger bort. Nå har dere mikset med avstand.\n4. Snu den telefonen som er for lys, mot en genser. Hva forsvinner?\n5. Tegn oppsettet dere valgte, og skriv én setning om hvert spor.", navn: "En miks av tre telefoner" },
    `### Å lese en måling

Lydmåleren gir to slags utskrifter. Den ene viser styrken gjennom kvelden. Den andre viser **frekvensen**: Tida går bortover, og jo høyere opp en strek ligger, jo lysere er tonen. En jevn dur blir en lang, vannrett strek. En melodi blir en rekke korte streker i ulik høyde. Klapp og trommer blir loddrette skygger, fordi de har mange frekvenser samtidig.

Klassen har allerede lært seg noen kjenninger:`,
    { tab: [["Lyd", "Slik ser den ut"], ["Vifta", "bred strek på 120 Hz så lenge noen sveiver"], ["Eirik på gitar", "topper fra 82 Hz og oppover"], ["Juni", "loddrette skygger over alt"]] },
    { eks: "En tirsdag viser utskriften streker på 110, 131 og 165 Hz, én om gangen. Over hver av dem ligger en svakere strek på 220, 262 og 330 Hz. Loddrette skygger kommer hvert 0,75 sekund. Hva skjedde i rommet?", los: ["220 er 2 · 110, 262 er 2 · 131, og 330 er 2 · 165. De øverste er **overtoner**. Det er tre toner, ikke seks.", "110 Hz er den åpne A-strengen på gitar (tabellen i 3A). 131 er tre halvtoner over, altså C, og 165 er E.", "A – C – E, én om gangen: en brutt **Am**.", "Skygger er slag. Ett slag hvert 0,75 sekund er 60 : 0,75 = **80 slag i minuttet**.", "Noen spilte en rolig melodi på gitar, og en annen holdt takten. Den brede streken på 120 Hz mangler, så vifta sto stille."] },
    `Vifta må forklares. I et eget lite kammer ved siden av rommet står en gammel ventilasjonsvifte. Den kan drives for hånd, slik at folk kan puste selv om strømmen går. Reidar sveiver den i tjue minutter hver torsdag klokka 22, så den ikke ruster fast. Han har egen inngang fra gården, og han bruker øreklokker. Sveiva er tung og krever begge hender. Slipper han den, stopper vifta etter få sekunder.

«Så han er der hver torsdag?» sier Sanna.

«I kammeret», sier Ravi. «Spørsmålet er om han kan ha vært i rommet også.»

### Spor 3

Ravi skriver ut målingen fra torsdag 4. mars.`,
    { f: fig(640, 288, (() => { const x0 = 74, X = m => x0 + m * 27.2, Y = hz => 240 - hz * 1.2; return R(x0, 20, 546, 220, "#f4f6fa", 0, 1.4) + [0, 50, 100, 150].map(h => strek(`M${x0} ${Y(h)}H620`, "#c9cfda", 1) + TX(x0 - 8, Y(h) + 6, h, { s: 17, a: "end", f: "var(--ink)", v: 600 })).join("") + TX(x0 - 8, 16, "Hz", { s: 17, a: "end", f: "var(--ink)" }) + [0, 5, 10, 15, 20].map(m => strek(`M${X(m)} 240V248`, "var(--ink)", 1.6) + TX(X(m), 270, "22." + String(m).padStart(2, "0"), { s: 17, f: "var(--ink)", v: 600, a: m === 20 ? "end" : "middle" })).join("")
      + `<rect x="${x0}" y="${Y(126)}" width="546" height="14" fill="#d99a5b" opacity=".85"/>` + [[3, 41], [3.5, 41], [4, 55], [4.5, 55], [5, 73], [5.5, 73], [6, 98], [6.5, 98]].map(([m, h]) => strek(`M${X(m)} ${Y(h)}H${X(m + .36)}`, "#2f5d94", 6)).join("") + [[8, 58], [8.6, 58], [9.2, 87], [9.8, 87], [10.4, 49], [11, 49], [11.6, 78], [12.2, 78], [12.8, 58], [13.4, 58], [14, 87], [14.6, 87], [15.2, 78], [15.8, 87], [16.4, 58]].map(([m, h]) => strek(`M${X(m)} ${Y(h)}H${X(m + .42)}`, "#2f5d94", 6)).join(""); })(), "Måling fra 22.00 til 22.20. En bred strek på 120 hertz går uten avbrudd hele tida. Fra 22.03 kommer korte streker på 41, 55, 73 og 98 hertz, og fra 22.08 en rekke andre korte, dype streker"), t: "Lydmåleren, torsdag 4. mars. De korte strekene fra 22.03 ligger på 41, 55, 73 og 98 Hz, to av hver." },
    `De fire første tallene får Sanna til å reise seg. «Det er jo *meg*», sier hun. «Det er det første jeg gjør hver gang.»`,
    { tenk: "**Spor 3.** Finn de fire frekvensene i tabellen i 3A. Hvilket instrument er det, og hva holder personen på med fra 22.03 til 22.07? Se så på den brede streken. Hva forteller den om samme tidsrom? Stryk ett navn til, og skriv hvorfor.", svar: "41, 55, 73 og 98 Hz er de åpne strengene på en bass: E, A, D og G. Noen stemmer. Den brede streken er vifta, og den har ikke et eneste hull. Finn den som ikke kan ha gjort begge deler på en gang. Komiteens svar kommer i kapittel 7." }
  ] }
  ],
  sam: ["Frekvens er tonehøyde (Hz). Amplitude er styrke (dB). Overtoner er klangfarge.", "Dobbel frekvens er en oktav opp. Overtonene er 2, 3, 4 … ganger grunntonen.", "Dype toner har lange bølger. De er vanskelige å dempe og går lett gjennom vegger.", "Lydklipp er opptak. MIDI er beskjeder. Klipping kan ikke rettes.", "I 16 ruter er slagene 1, 5, 9 og 13. Backbeat er rute 5 og 13.", "En god beat begynner med for lite."]
}
]];
}
