/* Musikk 7, kapittel 7: oppslagsdelen og litt om 8. trinn */
BOKER["musikk-7"].mer = [...(BOKER["musikk-7"].mer || []), () => {
const { S, FARGE, R, TX, fig, instr, sjakt, O, skjema } = BOKER["musikk-7"].v();
const rutenett = (l, b = 76) => `<div style="display:flex;flex-wrap:wrap;gap:10px 14px;justify-content:center;max-height:none">${l.map(x => `<div style="width:${b}px">${x}</div>`).join("")}</div>`;
const fam = () => { const l = [["Strykere", ["fiolin", "bratsj", "cello", "kontrabass"]], ["Treblås", ["floyte", "klarinett", "obo", "altsaks"]], ["Messing", ["trompet", "horn", "trombone", "tuba"]], ["Slagverk", ["trommesett", "xylofon", "pauker", "triangel"]], ["Strenger", ["gitar", "ukulele", "harpe", "elbass"]], ["Tangenter", ["piano", "orgel", "trekkspill", "synth"]]]; return fig(640, l.length * 100 + 8, l.map(([n, i], r) => R(0, r * 100, 640, 94, r % 2 ? "#f5f7fc" : "#e9eef9", 8, 0) + TX(12, r * 100 + 54, n, { s: 20, a: "start" }) + i.map((x, k) => instr(x, 142 + k * 124, r * 100 + 2, 110, 70) + TX(197 + k * 124, r * 100 + 88, x.replace("floyte", "tverrfløyte").replace("altsaks", "saksofon"), { s: 16, v: 500 })).join("")).join(""), "Seks instrumentfamilier med fire eksempler hver", 640); };
return [
{ navn: "Å slå opp i", f: fig(640, 200, R(0, 0, 640, 200, "#2a3365", 14, 0) + ["blokkfloyte", "fiolin", "trompet", "elgitar", "mikrofon", "synth"].map((n, i) => instr(n, 20 + i * 102, 42, 92, 112)).join(""), "Seks instrumenter på rad, ett fra hver etasje"), laer: ["å finne toner, grep, ord og årstall når du trenger dem"],
  inn: ["Denne delen er til å bla i. Her finner du grepene til sangene i boka, tegnene i notene og ordene vi bruker om musikk."],
  del: [
  { navn: "Noter og tegn", oppg: [
    O(1, "Hvor mange slag varer de sammen: en halvnote, en fjerdedelsnote og to åttedelsnoter?", "2 + 1 + ½ + ½ = 4 slag."),
    O(3, "Skriv tre ulike måter å fylle en takt i 3/4 på. Bruk minst én pause.", "For eksempel: en halvnote og en fjerdedelspause, eller tre fjerdedeler, eller en fjerdedel og fire åttedeler.", { linjer: 3 })
  ], inn: [
    { f: F.noter("C4 D4 E4 F4 | G4 A4 B4 C5 | D5 E5 F5 G5", { takt: "4/4", b: 600, tekst: "C D E F G A H C D E F G" }), t: "Tonene i G-nøkkel. H er tonen som heter B på engelsk. Vår B er halvtonen under H." },
    { f: F.noter("C3 D3 E3 F3 | G3 A3 B3 C4", { takt: "4/4", nokkel: "f", b: 560, tekst: "C D E F G A H C" }), t: "Tonene i F-nøkkel, for bass og andre dype stemmer." },
    { tab: [["Note", "Slag", "Pause"], ["helnote", "4", "helpause"], ["punktert halvnote", "3", ""], ["halvnote", "2", "halvpause"], ["fjerdedelsnote", "1", "fjerdedelspause"], ["åttedelsnote", "½", "åttedelspause"], ["sekstendelsnote", "¼", "sekstendelspause"]], t: "Et punkt bak noten gjør den halvannen gang så lang." },
    { tab: [["Tegn", "Betyr"], ["♯", "kryss: en halvtone opp"], ["♭", "b: en halvtone ned"], ["♮", "oppløsningstegn: vanlig tone igjen"], ["to prikker ved en dobbel strek", "spill delen en gang til"], ["4/4", "fire fjerdedeler i takten"], ["6/8", "seks åttedeler i takten"]] },
    { f: F.klaver({ fra: "C4", til: "C5", navn: true }), t: "Tangentene. Fra én tangent til den nærmeste, svart eller hvit, er det en halvtone." },
    `### Slik leser du en melodi du aldri har sett

1. **Se på nøkkelen.** G-nøkkelen snirkler seg rundt linja for G. F-nøkkelen har to prikker rundt linja for F.
2. **Se på de faste fortegnene.** De gjelder hele stykket, i alle oktaver. Et løst fortegn gjelder bare ut takten.
3. **Se på taktarten.** Tell én takt høyt før du begynner.
4. **Klapp rytmen** uten toner. Stopp ved det første stedet du er usikker på, og del slagene i to.
5. **Let etter mønstre.** Går melodien trinnvis, eller hopper den? Hva kommer igjen? Som oftest er halve melodien kjent når du har lært de fire første taktene.
6. **Spill sakte og jevnt.** Fortsett selv om du bommer, og gå tilbake etterpå.

### Slik finner du tonearten

Se på den siste tonen og den siste akkorden. Oftest er det grunntonen. Så sjekker du fortegnene: Ingen fortegn er C-dur eller a-moll. Ett kryss er G-dur eller e-moll. To kryss er D-dur eller h-moll. Tre kryss er A-dur eller fiss-moll. Én b er F-dur eller d-moll. To b-er er B-dur eller g-moll.

### Slik skriver du ned din egen melodi

Syng den mange ganger, så den ikke forandrer seg. Finn den første tonen på et instrument. Skriv bokstavene først, og sett en strek under de tonene som varer lenge. Klapp pulsen, og finn ut hvor eneren er. Da vet du hvor taktstrekene skal stå. Først til slutt gjør du bokstavene om til noter. Spill det du har skrevet, akkurat slik det står, og hør om det er melodien din.`
  ] },
  { navn: "Akkorder og grep", oppg: [
    O(2, "Hvilke akkorder får du når du flytter G – D – Em – C til D-dur?", "D – A – Hm – G.", { linjer: 1 }),
    O(4, "Finn tonene i Eb-dur ved å telle halvtoner.", "Eb, G og B: fire halvtoner opp fra Eb til G, og tre til opp til B.", { linjer: 2 })
  ], inn: [
    `### Akkordrekka i vanlige tonearter

Rekka C – G – Am – F kan flyttes. Les loddrett: Hver kolonne er en toneart.`,
    { tab: [["C-dur", "D-dur", "F-dur", "G-dur", "A-dur"], ["C", "D", "F", "G", "A"], ["G", "A", "C", "D", "E"], ["Am", "Hm", "Dm", "Em", "F#m"], ["F", "G", "B", "C", "D"]] },
    { f: rutenett(["C", "D", "Em", "F", "G", "Am", "A", "Dm", "E"].map(x => F.grep("ukulele", x))), t: "Ukulele. Prikkene viser hvor fingrene skal stå. Strengene er G, C, E og A fra venstre." },
    { f: rutenett(["C", "D", "Em", "G", "Am", "A", "Dm", "E"].map(x => F.grep("gitar", x)), 104), t: "Gitar. Et kryss betyr at strengen ikke skal klinge. F er vanskelig: Bruk capo, eller spill bare de fire tynneste strengene." },
    `### Finn akkordtonene selv

Dur er fire halvtoner og så tre. Moll er tre halvtoner og så fire. Tell på tangentene fra grunntonen.`,
    { tab: [["Dur", "Toner", "Moll", "Toner"], ["C", "C E G", "Am", "A C E"], ["D", "D Fiss A", "Hm", "H D Fiss"], ["F", "F A C", "Dm", "D F A"], ["G", "G H D", "Em", "E G H"], ["A", "A Ciss E", "F#m", "Fiss A Ciss"]] },
    `### Slik bytter du grep uten å stoppe

1. Spill bare på eneren, og bruk resten av takten til å flytte fingrene.
2. Se etter fingre som kan bli stående. Fra C til Am på gitar trenger bare én finger å flytte seg.
3. Flytt fingrene samtidig, ikke én og én.
4. Øk til to slag i takten, og så til fire.

Rekker du ikke et grep, hopper du over akkorden. Det er bedre enn å stoppe pulsen, for de andre venter ikke.

### Er sangen for høy eller for lav?

Bruk tabellen med akkordrekker. Gå fra den kolonnen du er i, til en annen, og hold deg på samme linje. Fra C-dur til G-dur er det langt, fra C til D er det bare to halvtoner. Syng den høyeste og den laveste tonen før du bestemmer deg.

På gitar og ukulele kan du også bruke **capo**. Den gjør alt én halvtone lysere for hvert bånd. Spiller du grepene i G-dur med capo i andre bånd, klinger det i A-dur.

### Fem måter å spille en akkord på

- **Helt:** alle tonene samtidig på eneren.
- **Brutt:** én tone om gangen, nedenfra og opp. Det kalles **arpeggio**.
- **Bass og akkord:** grunntonen på 1, resten på 2, 3 og 4.
- **Bare to toner:** grunntonen og kvinten. Det er fint i rock og punk.
- **Lang tone:** la den ligge i flere takter, som i mange rolige elektroniske låter.

Velger dere ulik måte i vers og refreng, har dere alt begynt å arrangere. Skriv hvilken måte dere bruker, rett på arket over akkordene, så dere husker det til neste øving.`
  ] },
  { navn: "Blokkfløyte og instrumenter", oppg: [
    O(1, "Hvilken familie hører de til?\n\na) tuba\n\nb) obo\n\nc) pauker", "a) messing b) treblås c) slagverk"),
    O(3, "Hvorfor er en saksofon treblås når den er laget av messing?", "Fordi lyden lages av et rørblad, som i en klarinett.", { linjer: 2 })
  ], inn: [
    { f: rutenett(["C4", "D4", "E4", "F4", "G4", "A4", "B4", "C5", "D5"].map(x => F.flotegrep(x)), 62), t: "Sopranblokkfløyte med barokk grep. Fylt hull er dekket. Har du en fløyte med tysk grep, er F annerledes." },
    `### Slik får du en ren tone på blokkfløyta

- **Pust rolig,** som om du dugger en rute. De lave tonene trenger minst luft.
- **Begynn hver tone med tunga:** Si «dy» uten stemme.
- **Dekk hullene helt.** Bruk den myke puta på fingeren, ikke tuppen. Piper det, lekker det som regel luft et sted.
- **Ett grep om gangen:** Begynn med H, A og G. Legg så til de nedre fingrene.

### Når dere mangler et instrument

I denne boka er det mange instrumenter dere kanskje ikke har. Nesten alt kan byttes ut:`,
    { tab: [["Dere mangler", "Bruk"], ["cello eller bass", "de dype tangentene på et piano, eller en som synger grunntonene"], ["cembalo", "gitar eller ukulele, spilt kort og nær stolen"], ["trompet", "en mørk stemme på «pa», eller kazoo"], ["trommesett", "låret (basstromme), klapp (skarptromme) og fingerknips (hi-hat)"], ["synth", "to som holder lange toner på «å»"], ["tamburin", "nøkler i en boks"]] },
    `### Slik kjenner du igjen familiene på lyden

**Strykere** kan holde en tone så lenge de vil og gjøre den sterkere underveis. **Treblås** har mer luft og mindre metall i klangen, og hvert instrument har sin egen farge. **Messing** er kraftig og blank, men kan også være myk som et teppe når den spilles svakt. **Slagverk** dør ut med en gang etter slaget. Det gjør også **piano** og **gitar**, bare saktere. Er du i tvil, så lytt på *begynnelsen* og *slutten* av tonen. Der er forskjellen størst.

Et godt triks er å lytte etter pusten. Blåsere må puste, så linjene deres har små åpninger. Strykere puster ikke med instrumentet, men du kan høre at buen snur. En synth trenger ingen av delene, og derfor kan den holde en tone så lenge noen betaler strømmen. Lytt også etter hvem som spiller lysest: Små instrumenter er lysere enn store i samme familie.`,
    { f: F.bilde("orkester", { navn: true, anim: false, maks: 560 }), t: "Orkesteret sett ovenfra. De svakeste instrumentene sitter nærmest dirigenten." },
    { f: fam(), t: "Instrumentfamiliene. Saksofonen er av messing, men er treblås, for lyden lages av et rørblad." }
  ] },
  { navn: "Ord for tempo, styrke og spillemåte", oppg: [
    O(2, "Sett i rekkefølge fra svakest til sterkest: *mf*, *pp*, *f*, *mp*.", "*pp*, *mp*, *mf*, *f*"),
    O(4, "Skriv et kart over styrke og tempo for en låt som forteller om et uvær som kommer og går. Bruk minst fire ord fra tabellene.", "For eksempel: andante og *pp*, så crescendo og accelerando til *ff*, deretter diminuendo og ritardando til *p*.", { linjer: 4 })
  ], inn: [
    { tab: [["Tempo", "Betyr", "Styrke", "Betyr"], ["largo", "svært langsomt", "*pp*", "svært svakt"], ["adagio", "langsomt", "*p*", "svakt"], ["andante", "gående", "*mp*", "middels svakt"], ["moderato", "middels", "*mf*", "middels sterkt"], ["allegro", "raskt", "*f*", "sterkt"], ["presto", "svært raskt", "*ff*", "svært sterkt"]] },
    { tab: [["Ord", "Betyr"], ["accelerando", "gradvis raskere"], ["ritardando", "gradvis langsommere"], ["crescendo", "gradvis sterkere"], ["diminuendo", "gradvis svakere"], ["legato", "bundet"], ["staccato", "kort og adskilt"], ["da capo", "fra begynnelsen"], ["unisont", "alle det samme"]] },
    `Ordene er italienske fordi mange av de første som trykte noter med slike beskjeder, var italienere. De er ikke lover. *Allegro* betyr egentlig «munter», og to dirigenter kan spille det samme stykket med flere minutters forskjell. Bruk dem slik: Bestem først hva musikken skal fortelle, og velg så ordet.

Vil du ha noe mer nøyaktig, skriver du antall slag i minuttet. 60 er ett slag i sekundet. 120 er dobbelt så fort, omtrent som en rask marsj.

### Ord for det du hører

Når du skal beskrive en klang, er det lov å låne ord fra andre sanser. Prøv disse parene, og velg det som passer best:

- lys eller mørk
- varm eller kald
- rund eller spiss
- tørr eller full av rom
- glatt eller ru
- tett eller luftig
- nær eller fjern

Skriv så *hva* som gjør at du hører det slik. «Stemmen er nær, for jeg hører pusten» er bedre enn bare «nær». Da vet leseren hva hen skal lytte etter.`,
    `### Tidslinja`,
    { tab: [["Når", "Hva", "Eksempel"], ["ca. 800–1400", "middelalder", "«Sumer is icumen in»"], ["ca. 1430–1600", "renessanse", "flerstemt korsang"], ["ca. 1600–1750", "barokk", "Vivaldi, Bach"], ["ca. 1770–1820", "klassisisme", "Haydn, Mozart"], ["ca. 1820–1900", "romantikk", "Grieg, Smetana, Tsjajkovskij"], ["fra ca. 1900", "jazz og blues", "Louis Armstrong"], ["1950-årene", "rock", "Chuck Berry"], ["1970-årene", "disco, punk, hiphop", "DJ Kool Herc"], ["1980-årene", "house og techno", "Chicago og Detroit"]], t: "Årstallene er omtrentlige. Periodene går over i hverandre." },
    `Ingen våknet en morgen i 1600 og bestemte at nå var det barokk. Navnene på periodene kom ofte lenge etterpå, og de passer best på kunstmusikken i Europa. Samtidig ble det sunget, spilt og danset overalt i verden, mest av folk som aldri fikk navnet sitt i en bok. Når du ser en tidslinje, så spør også: Hvem mangler?`
  ] },
  { navn: "Klar for 8. trinn", inn: [
    `Du har gått gjennom alt som er mål etter 7. trinn. Det betyr ikke at du skal kunne alt like godt. Finn ut hva du vil ta med deg videre. Les hver linje og tenk ett av tre: *Dette kan jeg vise noen. Dette må jeg øve på. Dette skjønner jeg ikke ennå.* Bokstavene viser hvor i boka du finner det.`,
    { tab: [["Jeg kan …", "Øv mer i"], ["synge, spille og danse alene og sammen med andre", "1D, 1E, 5A, 6D"], ["lese et partitur, følge akkorder og lære på gehør", "1A, 1B, 1C"], ["lage noe eget og arrangere det", "1B, 3A, 3B, 6D"], ["bruke digitale verktøy til å lage, øve inn og ta opp musikk", "1E, 2E, 3C"], ["fortelle hvordan eldre musikk lever i ny musikk", "2A, 2B, 2D"], ["sette fagord på virkemidler og på mitt eget arbeid", "1E, 4A, 6D"], ["fortelle andre om en musikkopplevelse", "4B, 6C"], ["undersøke hvordan kjønn og seksualitet vises, og lage noe som utfordrer", "5B, 5C"], ["drøfte hva musikk betyr for mennesker og grupper", "6A, 6B"]] },
    { gjor: "Lag en liste over ti stykker du kan synge, spille eller danse. Det er ditt **repertoar**. Skriv én ting du vil lære deg i løpet av sommeren.", navn: "Repertoaret ditt", f: skjema([["Tittel", "Synge, spille eller danse?", "Kan / øver"], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""]], 28), bred: true },
    `### Øv videre på egen hånd

Du trenger ikke være med i noe for å holde på med musikk, men det er morsommere sammen med andre. Kulturskolen, korpset, koret, dansegruppa eller et ungdomshus kan være steder å begynne. Mange låner ut instrumenter, og noen steder finnes det støtte til dem som trenger det. Spør en voksen på skolen.

Hjemme holder det med lite:

- **Ti minutter om dagen** er bedre enn en time på søndag. Fingrene og ørene husker det du gjør ofte.
- **Begynn med det vanskeligste** mens du er uthvilt, og slutt med noe du kan godt.
- **Ta opp deg selv** én gang i uka, og hør på det dagen etter. Da hører du mer enn mens du spiller.
- **Spill for noen,** selv om det bare er én person eller en hund.
- **Herm etter noen du liker.** Alle musikere har begynt med å herme. Etter en stund blir det ditt eget.

Går du lei, så bytt sang, instrument eller sted. Det er lov å ta pause også. Musikken er der når du kommer tilbake.

### Det som kommer

På 8. trinn skal du blant annet lære mer om hvordan stemmen forandrer seg, om hvem som tjener penger på musikk, og om ungdom og musikk på 1950- til 1980-tallet. Du skal også lage mer selv.`
  ], oppg: [
    O(1, "Hvilke toner er det i F-dur-akkorden?", "F, A og C."),
    O(2, "Hva er forskjellen på *crescendo* og *accelerando*?", "Crescendo er gradvis sterkere. Accelerando er gradvis raskere.", { linjer: 2 }),
    O(3, "Flytt akkordrekka D – A – Hm – G til F-dur.", "F – C – Dm – B.", { linjer: 1 }),
    O(4, "Finn tonene i Gm-akkorden ved å telle halvtoner fra G.", "G, B og D. Tre halvtoner opp fra G er B, og fire til er D.", { linjer: 2 }),
    O(5, "Velg én sang fra boka og lag en øvingsplan på fire dager som gjør at du kan framføre den. Ta med hva du gjør hvis ett sted ikke går.", "En god plan deler sangen opp, øver det vanskeligste stedet sakte og alene, og setter det inn i helheten igjen før siste dag.", { linjer: 6 })
  ] }
  ], sam: ["Slå opp når du er usikker. Det gjør musikere hele tiden.", "Alle kan lage musikk. Det du trenger mest, er tid, ører og noen å gjøre det sammen med."] }
]; }];
