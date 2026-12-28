/* Musikk 9, kapittel 7: oppslagsdelen og litt om 10. trinn */
{
const { S, GUL, ROD, BLA, GRONN, GRA, LYS, C, R, TX, strek, fig, kvint, O } = BOKER["musikk-9"].v;
const kort = (l, b) => `<div style="display:flex;flex-wrap:wrap;gap:8px 12px;justify-content:center;max-height:none">${l.map(x => `<div style="width:${b}px">${x}</div>`).join("")}</div>`;
// Fem tomme notesystemer til egne melodier
const linjer = (n = 4) => fig(640, n * 66 + 8, Array.from({ length: n }, (_, r) => [0, 1, 2, 3, 4].map(i => strek(`M4 ${16 + r * 66 + i * 9}H636`, "#4a566e", 1.2)).join("") + [4, 162, 320, 478, 636].map(x => strek(`M${x} ${16 + r * 66}v36`, "#4a566e", 1.4)).join("")).join(""), n + " tomme notesystemer med fire takter hver");
const ruter16 = rader => fig(640, 34 + rader.length * 40, Array.from({ length: 4 }, (_, i) => TX(146 + i * 124, 22, String(i + 1), { s: 18 })).join("") + rader.map((t, r) => TX(116, 58 + r * 40, t, { s: 18, a: "end", v: 500 }) + Array.from({ length: 16 }, (_, i) => R(130 + i * 31, 34 + r * 40, 28, 34, Math.floor(i / 4) % 2 ? "#fff" : LYS, 4, 1.4, GRA)).join("")).join(""), "Tomt rutenett med seksten ruter i hver rad: " + rader.join(", "));
BOKER["musikk-9"].mer = [...(BOKER["musikk-9"].mer || []), () => [
{ navn: "Å slå opp i", laer: ["å finne toner, grep, tall og ord når du trenger dem", "å se hva du kan, og hva du vil øve på før 10. trinn"],
  inn: [`Denne delen er ikke til å lese fra begynnelse til slutt. Bla hit når du har et instrument i hendene, et program åpent foran deg eller en melodi i hodet som må ned på papir.`],
  del: [
  { navn: "Toner, tonearter og akkorder", oppg: [
    O(1, "Hvor mange kryss har A-dur, og hvilken molltoneart har like mange?", "Tre kryss. Fiss-moll har også tre."),
    O(2, "Du finner akkordene B – F# – C#m – E på en engelsk side. Hva heter de på norsk?", "H – F# – C#m – E. Bare den første er annerledes: Engelsk B er norsk H."),
    O(3, "Skriv rekka vi – IV – I – V i A-dur.", "F#m – D – A – E."),
    O(4, "En sang i D-dur er tre halvtoner for høy. Hvilken toneart skal du velge, og hva blir D – G – A7 der?", "Tre halvtoner ned fra D er H. Rekka blir H – E – F#7. C-dur er lettere å spille og ligger bare én halvtone høyere: C – F – G7.", { linjer: 3 })
  ], inn: [
    { f: F.noter("C4 D4 E4 F4 | G4 A4 B4 C5 | D5 E5 F5 G5", { takt: "4/4", b: 600, tekst: "C D E F G A H C D E F G" }), t: "Tonene i G-nøkkel." },
    { f: F.noter("E2 F2 G2 A2 | B2 C3 D3 E3 | F3 G3 A3 B3", { takt: "4/4", nokkel: "f", b: 600, tekst: "E F G A H C D E F G A H" }), t: "Tonene i F-nøkkel, fra den dypeste strengen på en elbass. På papiret står bassen en oktav høyere enn den klinger." },
    { tab: [["Norsk", "Internasjonalt", "Hvor"], ["H", "B", "hvit tangent rett under C"], ["B", "B♭ eller Bb", "svart tangent mellom A og H"], ["Ess", "E♭ eller Eb", "svart tangent mellom D og E"], ["Fiss", "F♯ eller F#", "svart tangent mellom F og G"], ["Ciss", "C♯ eller C#", "svart tangent mellom C og D"]], t: "Engelske sider og nesten alle programmer bruker navnene i midten." },
    { f: kvint({ merk: ["C"] }), t: "Kvintsirkelen. Ett steg til høyre er en kvint opp og ett kryss mer. Ett steg til venstre er en kvint ned og én b mer." },
`### Slik bruker du kvintsirkelen

- **Finn hovedakkordene.** Stå på tonearten din. Dominanten er naboen til høyre, og subdominanten er naboen til venstre.
- **Finn parallelltonearten.** Den står rett innenfor. C-dur og a-moll har ingen faste fortegn.
- **Finn en myk vei videre.** Naboer i sirkelen har seks av sju toner felles. Skifter du toneart til en nabo, glir det lett. Hopper du tvers over, merkes det godt.

### Trinnene i vanlige tonearter`,
    { tab: [["", "I", "ii", "IV", "V", "vi"], ["C-dur", "C", "Dm", "F", "G", "Am"], ["D-dur", "D", "Em", "G", "A", "Hm"], ["E-dur", "E", "F#m", "A", "H", "C#m"], ["F-dur", "F", "Gm", "B", "C", "Dm"], ["G-dur", "G", "Am", "C", "D", "Em"], ["A-dur", "A", "Hm", "D", "E", "F#m"], ["B-dur", "B", "Cm", "E♭", "F", "Gm"]], t: "Les bortover for å holde deg i én toneart, og nedover for å flytte en rekke." },
`### Fire rekker å begynne med

- **I – V – vi – IV** er lys og brukt i svært mange poplåter.
- **vi – IV – I – V** har de samme akkordene, men begynner i moll og virker mer alvorlig. Verset i «Kvart over» bruker den.
- **I – vi – IV – V** har preget mange låter fra 1950-årene.
- **ii – V – I** er den vanligste vendingen i jazz.

Ingen eier en akkordrekke. Melodien og teksten er det som gjør låta til din.

### Slik finner du akkorder til en melodi

1. **Finn tonearten.** Se på den siste tonen og fortegnene. Ett kryss og slutt på G er G-dur. Ett kryss og slutt på E er e-moll.
2. **Begynn med tre akkorder:** tonika, subdominant og dominant. De inneholder til sammen alle tonene i skalaen, så minst én av dem passer nesten alltid.
3. **Se på eneren i hver takt.** Velg en akkord som har den tonen i seg.
4. **Bytt én om gangen** mot en mollakkord fra samme rad i tabellen, og hør om det blir bedre. Akkorden på trinn vi kan ofte ta plassen til I, og ii kan ta plassen til IV.
5. **La slutten være enkel.** V og så I er sjelden feil.

Høres en akkord gal ut, så syng melodien og spill bare grunntonen. Er det fortsatt galt, er det akkorden. Er det greit, var det rytmen.

### Slik lærer du noe på gehør

Hør stykket tre ganger uten å spille. Finn grunntonen ved å nynne den tonen låta kunne sluttet på. Lær bassen først, for den sier som regel hva akkorden heter. Ta så melodien, to takter om gangen, og syng hver bit før du leter etter den på instrumentet. Skriv ned det du finner med en gang. I morgen er halvparten borte.

### Grep på gitar`,
    { f: kort(["C", "D", "Em", "G", "Am", "A", "Dm", "E"].map(x => F.grep("gitar", x)), 104), t: "Et kryss betyr at strengen ikke skal klinge. Mangler du et grep, kan en capo flytte låta til en toneart der du kan alle." },
    { tab: [["Akkord", "Toner", "Akkord", "Toner"], ["C", "C E G", "Am", "A C E"], ["D", "D Fiss A", "Hm", "H D Fiss"], ["E♭", "Ess G B", "Cm", "C Ess G"], ["F", "F A C", "Dm", "D F A"], ["G", "G H D", "Em", "E G H"], ["B", "B D F", "Gm", "G B D"]], t: "Til tangentene. Dur er fire halvtoner og så tre. Moll er tre og så fire. Legger du til tonen ti halvtoner over grunntonen, får du en septimakkord, som D7: D, Fiss, A og C." }
  ] },

  { navn: "Tall, ord og årstall", oppg: [
    O(1, "Hvilket MIDI-nummer har enstrøken C, den midterste C-en på pianoet?", "60."),
    O(2, "Hvor lenge varer en takt i 4/4 når tempoet er 90?", "Ett slag er 60 : 90 = 0,67 sekunder. Fire slag er omtrent 2,67 sekunder."),
    O(3, "En forfatter døde 9. mai 1956. Kan du sette melodi til et dikt av forfatteren i 2027 uten å spørre?", "Ja. 1956 + 70 = 2026, så diktet ble fritt 1. januar 2027."),
    O(4, "Hvilken tone har MIDI-nummer 78? Forklar hvordan du fant den.", "72 er C. 78 er seks halvtoner høyere, altså Fiss.", { linjer: 2 })
  ], inn: [
`### MIDI-numre

Hver halvtone har et nummer. En oktav er tolv, så du kan regne deg til resten.`,
    { tab: [["Tone", "Nummer", "Tone", "Nummer"], ["C", "60", "Fiss", "66"], ["Ciss", "61", "G", "67"], ["D", "62", "Giss", "68"], ["Ess", "63", "A (440 Hz)", "69"], ["E", "64", "B", "70"], ["F", "65", "H", "71"]], t: "Fra den midterste C-en på pianoet. C-en over er 72, og C-en under er 48." },
`### Tempo og tid

- I programmer står tempoet ofte som **bpm**, slag i minuttet.
- Ett slag varer **60 : tempoet** sekunder.
- Antall slag på en viss tid er **sekunder · tempo : 60**.
- Et ekko som skal treffe åttedelene, må vente et halvt slag: 30 : tempoet sekunder. I tempo 100 er det 0,3 sekunder.`,
    { tab: [["Ord", "Betyr", "Vanlig i"], ["andante", "gående", "tempo ca. 76–108"], ["allegro", "raskt", "tempo ca. 120–156"], ["*p* og *f*", "svakt og sterkt", "alle noter"], ["*mp* og *mf*", "middels svakt og middels sterkt", "alle noter"], ["crescendo", "gradvis sterkere", "oppbygging mot refreng"], ["ritardando", "gradvis langsommere", "slutten"], ["staccato", "kort og adskilt", "bass, riff"], ["legato", "bundet", "sang, stryk"]] },
`### Fem ting en melodi kan utsettes for

- **Sekvens:** samme form på et annet trinn.
- **Omvending:** hvert steg motsatt vei.
- **Kreps:** baklengs, både toner og rytme.
- **Forstørring:** lengre toner, for eksempel dobbelt så lange.
- **Transponering:** alt flyttet like langt, med samme steg. Skal du kjenne igjen en transponert melodi, må du sammenligne stegene og ikke tonenavnene.

### Når du skal ta opp

1. Finn det stilleste rommet. Klær og gardiner demper romklang.
2. Hold mikrofonen omtrent en håndsbredd fra munnen, litt på skrå.
3. Syng det sterkeste stedet mens du stiller inn styrken. Den skal ha god plass opp til rødt.
4. Ta opp ti sekunder stillhet. Hører du et kjøleskap, gjør lytteren det også.
5. Spør alle som høres på opptaket, om det er greit. Det gjelder også dem i bakgrunnen.
6. Lagre med dato i navnet, og ha en kopi et annet sted.

### Vern hørselen

Ørene varsler ikke før det er for sent. Hold avstand til høyttalerne, ta pauser et stille sted, og bruk ørepropper på konserter og øvinger med trommer. Piper det i ørene dagen etter, var det for høyt. Går det ikke over på et par dager, bør du snakke med helsesykepleier eller lege.

### Tidslinja`,
    { tab: [["Når", "Hva", "Noen å høre på"], ["ca. 1600–1750", "barokk", "Barbara Strozzi, Bach"], ["ca. 1770–1820", "klassisisme", "Haydn, Mozart"], ["ca. 1820–1900", "romantikk", "Fanny Hensel, Brahms, Grieg"], ["fra ca. 1900", "modernisme, jazz, blues", "Satie, Pauline Hall"], ["1948", "musikk av opptak", "Pierre Schaeffer"], ["1970-årene", "hiphop og disko", "DJ Kool Herc"], ["1980-årene", "house og techno", "Chicago og Detroit"]], t: "Årstallene er omtrentlige, og periodene går over i hverandre." },
`### Kan jeg bruke det?`,
    { tab: [["Du vil …", "Du trenger"], ["synge en utgitt sang på en skolekonsert", "ordningen skolen eller arrangøren har med TONO. Spør læreren"], ["gi ut din egen innspilling av en annens låt", "å la låta være som den er, og oppgi hvem som har laget den. Meld den til TONO"], ["skrive ny tekst eller lage en egen versjon", "ja fra dem som har laget låta"], ["bruke en bit av et opptak", "ja fra dem som har laget låta, **og** fra dem som eier opptaket"], ["bruke en melodi der opphaveren døde for mer enn 70 år siden", "ingen tillatelse, men skriv hvem som laget den"]], t: "En huskeliste, ikke en juridisk fasit. Er du i tvil, så spør. Et opptak av gammel musikk kan være vernet selv om melodien er fri." }
  ] },

  { navn: "Klar for 10. trinn", oppg: [
    O(1, "Hva heter akkordene på trinn I, IV og V?", "Tonika, subdominant og dominant."),
    O(2, "Hva er forskjellen på et MIDI-spor og et lydopptak?", "MIDI er beskjeder om hvilke toner som skal spilles, og lyden kan byttes. Et opptak er selve lyden.", { linjer: 2 }),
    O(3, "Velg ett stykke fra denne boka. Beskriv formen med bokstaver, og fortell hvilken tradisjon eller periode det kommer fra.", "Sjekk at like deler har samme bokstav, og at opphavet stemmer med det som står over notene.", { linjer: 3 }),
    O(4, "Hvilke tre opplysninger må du ha for å finne ut om en melodi er fri?", "Hvem som har laget den, om det var flere, og når den siste av dem døde.", { linjer: 2 }),
    O(5, "Lag en plan for en konsert på tolv minutter med minst fire innslag: noe du har laget selv, noe fra en tradisjon, noe fra før 1900 og en dans. Begrunn rekkefølgen, og skriv hva du vil si mellom innslagene.", "En god plan passer på tiden, varierer tempo og besetning, starter med noe som samler oppmerksomheten, og oppgir riktig opphav til alt. Det som sies, bør gi publikum noe å lytte etter.", { linjer: 9 })
  ], inn: [
`Målene i musikk er satt til slutten av 10. trinn. Du har altså ett år igjen, og ingen venter at alt sitter nå. Les linjene og tenk ett av tre: *Dette kan jeg vise. Dette må jeg øve på. Dette har jeg ikke prøvd ordentlig.*`,
    { tab: [["Jeg kan …", "Øv mer i"], ["synge, spille og danse et variert repertoar", "2A, 2C, 4A, 4D"], ["øve målrettet og framføre for andre", "2A, 2B"], ["lage egen musikk, også med kode", "1B, 1C, 3A, 3B"], ["bruke gehør og noter når jeg spiller", "1A, 1D, 2B"], ["forklare virkemidler og begrunne valgene mine", "1D, 3D, 5A"], ["beskrive, tolke og vurdere med fagbegreper", "4B, 5B"], ["fortelle om tradisjoner, også samiske", "2C"], ["vise hvordan musikk henger sammen med tida den ble laget i", "4A, 4C, 4D, 6A"], ["drøfte makt, kjønn, penger og rettigheter", "3C, 6A, 6B, 6C"]] },
    { gjor: "Velg **to** linjer fra tabellen: én du er stolt av, og én du vil bli bedre på. Finn et opptak, et noteark eller en tekst som viser den første. Lag en plan på tre punkter for den andre. Ta vare på lappen til neste høst.", navn: "To linjer" },
`### Skriv noe eget

Ta fram noe du begynte på i kapittel 1, eller begynn på nytt. Sett inn nøkkel, taktart og fortegn selv. Syng melodien før du skriver den, og skriv akkordene som romertall først. Da kan du flytte den etterpå.`,
    { f: linjer(4), t: "Fire linjer med fire takter. Det er nok til et vers eller et refreng." },
    { f: ruter16(["hi-hat", "skarptr.", "basstr.", "bass"]), t: "En takt delt i seksten. Skriv tonenavn i raden for bass." },
`### Å holde på

Mye musikk blir aldri til noe fordi den som lagde den, ventet på å bli god nok. Gjør i stedet dette:

- **Gjør ting ferdig.** En ferdig låt på ett minutt lærer deg mer enn ti halve.
- **Spill sammen med noen som er litt bedre enn deg,** og noen som er litt ferskere. Du lærer av begge.
- **Hør på noe du ikke liker** én gang i uka, og finn ut hvorfor andre gjør det.
- **Lag en mappe med rester.** Alt du kutter, kan bli begynnelsen på noe annet.
- **Skriv navnet ditt på det du lager,** og datoen. Det er ikke skryt. Det er for den som finner det om syttifem år.

Kulturskoler, korps, kor, dansegrupper, ungdomshus og biblioteker har ofte rom, utstyr eller folk som kan hjelpe. Koster det penger, så spør om det finnes støtte. Det gjør det mange steder.

### Når det stopper opp

Alle som lager noe, kommer til et sted der ingenting virker. Da hjelper det sjelden å stirre på det. Bytt instrument, gå en tur, eller sett en regel som gjør oppgaven mindre: bare tre toner, bare ett vers, bare femten minutter.

Er musikken et sted du går når noe er vanskelig, er den i godt selskap. Men den skal ikke være det eneste stedet. Mental Helse svarer på 116 123 hele døgnet, Alarmtelefonen for barn og unge på 116 111, og på ung.no kan du spørre uten å si hvem du er.

### Det som kommer

På 10. trinn skal du bruke det du kan, til større ting: egne prosjekter fra idé til framføring, musikk fra flere kanter av verden og de vanskelige spørsmålene om hvem musikken tilhører. Du kommer til å få bruk for ørene, og for vanen med å spørre én gang til.`
  ] }
  ], sam: ["Slå opp når du er usikker. Det gjør alle som holder på med musikk.", "Navn, dato og opphav hører med når du lager og når du låner.", "Det neste du lager, trenger ikke være bra. Det trenger bare å bli ferdig."] }
]];
}
