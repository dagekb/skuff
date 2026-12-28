/* Musikk 6, kapittel 8: oppslagsdelen */
BOKER["musikk-6"].mer = [...(BOKER["musikk-6"].mer || []), () => { const { S, R, C, TX, fig, seri, strek, tegnR, O, TR } = BOKER["musikk-6"].v;
const grepene = (ins, l) => [0, 1, 2, 3].map(i => l.slice(i * 4, i * 4 + 4)).filter(r => r.length).map(r => ({ rad: r.map(a => ({ f: F.grep(ins, a) })) }));
const nokkel = () => fig(620, 96, [["f", "fram"], ["b", "bakover"], ["v", "til venstre"], ["h", "til høyre"], ["r", "snurr"], ["s", "samle"]].map(([r, t], i) => R(4 + i * 103, 4, 97, 88, "#fbf9ef", 6, 1.4, "#9a927c") + tegnR(r, 52 + i * 103, 36) + TX(52 + i * 103, 76, t, { s: 16 })).join(""), "Tegnene for steg: pil opp er fram, pil ned er bakover, pil til venstre og høyre, runding er snurr, prikk er samle", 620);
const HT = ["C", "Ciss/Dess", "D", "Diss/Ess", "E", "F", "Fiss/Gess", "G", "Giss/Ass", "A", "B", "H", "C"];
const INTV = ["", "liten sekund", "stor sekund", "liten ters", "stor ters", "ren kvart", "tritonus", "ren kvint", "liten sekst", "stor sekst", "liten septim", "stor septim", "oktav"];
return [
/* ================= 8 ================= */
{ navn: "Å slå opp i", laer: ["finne en skala, et intervall eller en akkord du trenger", "sjekke grep og rytmer mens du spiller"],
  inn: [`Dette kapitlet er en verktøykasse. Du trenger ikke lese det fra start til slutt. Legg et bokmerke her, og bla når du lurer på noe.`],
  del: [
  { navn: "Toner, skalaer og intervaller", antall: 0, inn: [
    { f: F.klaver({ fra: "C4", til: "C6", navn: true }), stor: true, t: "To oktaver. Den svarte tangenten rett under H heter B." },
    `### Skalaene

Tell hele (1) og halve (½) trinn fra grunntonen.`,
    { tab: [["Skala", "Trinn", "Fra C", "Fra A"], ["Dur", "1–1–½–1–1–1–½", "C D E F G A H C", "A H Ciss D E Fiss Giss A"], ["Moll", "1–½–1–1–½–1–1", "C D Ess F G Ass B C", "A H C D E F G A"], ["Durpentaton", "1–1–1½–1–1½", "C D E G A C", "A H Ciss E Fiss A"], ["Mollpentaton", "1½–1–1–1½–1", "C Ess F G B C", "A C D E G A"]], t: "Fire skalaer. C-dur og a-moll har de samme tonene." },
    { rad: [{ f: F.noter("C4 D4 E4 F4 | G4 A4 B4 C5", { takt: "4/4", b: 280, maks: 300 }), t: "C-dur" }, { f: F.noter("A3 B3 C4 D4 | E4 F4 G4 A4", { takt: "4/4", b: 280, maks: 300 }), t: "A-moll" }] },
    { rad: [{ f: F.noter("C4 D4 E4 G4 | A4 C5:3", { takt: "4/4", b: 280, maks: 300 }), t: "C-durpentaton" }, { f: F.noter("A3 C4 D4 E4 | G4 A4:3", { takt: "4/4", b: 280, maks: 300 }), t: "A-mollpentaton" }] },
    `### Slik lager du en skala fra hvilken som helst tone

1. Finn grunntonen på klaviaturet.
2. Les trinnene i tabellen fra venstre. Et helt trinn er to tangenter bortover, når du teller både hvite og svarte. Et halvt trinn er én.
3. Skriv opp tonen for hvert trinn. Du skal ende på samme tonenavn som du begynte med.
4. Sjekk navnene: I dur og moll skal hver bokstav være med én gang. Derfor heter den andre tonen i E-dur Fiss og ikke Gess, selv om det er samme tangent.

### Slik finner du ut hvilken toneart en sang går i

Se på den siste tonen i melodien og den siste akkorden. Som oftest er det grunntonen. Se så på de faste fortegnene ved nøkkelen. Ingen fortegn betyr C-dur eller a-moll. Ett kryss betyr G-dur eller e-moll. To kryss betyr D-dur eller h-moll. Én b betyr F-dur eller d-moll. Har sangen ingen faste fortegn, og slutter den på C, er det dur. Slutter den på A, er det moll.

### Slik flytter du en sang

Er sangen for høy, kan du flytte alt like langt ned. Tell hvor mange halve trinn du vil ned, og flytt hver tone og hver akkord akkurat så langt. Går du to halve trinn ned fra G-dur, havner du i F-dur: G blir F, C blir B, og D blir C. Avstandene mellom tonene er de samme, og derfor kjenner alle igjen melodien. Å flytte en sang slik heter å **transponere**.`,
    `### Intervallene

Tell halve trinn på klaviaturet, eller bånd på en streng. Vil du kjenne igjen et intervall på øret, kan du tenke på en sang som begynner med det. «Amazing Grace» begynner med en ren kvart, og første sprang i «Greensleeves» er en liten ters. Et intervall som går nedover, har samme navn som det som går oppover.`,
    { tab: [["Halve", "Navn", "Fra C", "Halve", "Navn", "Fra C"], ...[1, 2, 3, 4, 5, 6].map(i => [i, i + 6].flatMap(n => [String(n), INTV[n], "C–" + HT[n].split("/").pop()]))], t: "Antall halve trinn fra den nederste tonen." }
  ], oppg: [
    O(1, "Slå opp: Hvilke toner er med i a-mollpentaton?", "", "A, C, D, E og G"),
    O(3, "Lag durskalaen fra F med trinnene i tabellen. Hvilken tone er senket?", "", "F, G, A, B, C, D, E, F. H er senket til B."),
    O(4, "Hvilken tone er en liten septim over E?", "", "D (ti halve trinn)")
  ] },
  { navn: "Akkorder og grep", antall: 0, inn: [
    `En durakkord er grunntone + 4 + 3 halve trinn. En mollakkord er grunntone + 3 + 4. Tallet 7 legger til en liten septim, ti halve trinn over grunntonen.`,
    { tab: [["Akkord", "Toner", "Akkord", "Toner"], ["C", "C E G", "Am", "A C E"], ["D", "D Fiss A", "Dm", "D F A"], ["E", "E Giss H", "Em", "E G H"], ["F", "F A C", "Hm", "H D Fiss"], ["G", "G H D", "C7", "C E G B"], ["A", "A Ciss E", "D7", "D Fiss A C"], ["H", "H Diss Fiss", "E7", "E Giss H D"], ["B", "B D F", "G7", "G H D F"]], t: "Akkordene i sangene i denne boka, og noen til." },
    `### Akkordene som hører sammen

Lag en akkord på hver tone i C-durskalaen med bare hvite tangenter, og du får C, Dm, Em, F, G, Am og en akkord på H som er spennende og sjelden brukt. De seks første passer sammen i nesten hvilken som helst rekkefølge. I G-dur er det G, Am, Hm, C, D og Em.

Tre av dem har egne jobber. Akkorden på grunntonen er *hjemme*. Akkorden på femte trinn, gjerne med en septim, vil *hjem*. Akkorden på fjerde trinn er en *tur ut*. I C-dur er de tre C, G7 og F. Med bare dem kan du spille hundrevis av sanger.

### Slik bytter du grep uten å stoppe

1. Spill bare på slag 1, og bruk resten av takten til å flytte fingrene.
2. Se etter fingre som kan bli stående. Fra Am til F på ukulele kan én finger stå helt stille.
3. Flytt alle de andre fingrene samtidig, ikke én og én.
4. Klarer du det ti ganger på rad, spiller du på 1 og 3. Så på alle fire slag.

Blir det ikke tid, er det bedre å hoppe over en akkord enn å stoppe pulsen. De andre venter ikke.

### Når det skurrer

Kontroller i denne rekkefølgen: Er instrumentet stemt? Står fingeren rett bak båndet og ikke oppå det? Tar en annen finger borti strengen ved siden av? Spiller alle den samme akkorden?

### Ukulele

Strengene er G, C, E og A. Prikken viser hvor fingeren skal stå. En ring betyr løs streng.`,
    ...grepene("ukulele", ["C", "D", "F", "G", "A", "Am", "Dm", "Em", "C7", "D7", "E7", "G7"]),
    `### Gitar

Strengene er E, A, D, G, H og E. Et kryss betyr at strengen ikke skal klinge. En lang strek over flere strenger betyr at én finger holder dem alle nede. Det er tungt i begynnelsen. Spill da bare de fire tynneste strengene i F-grepet.`,
    ...grepene("gitar", ["C", "D", "E", "F", "G", "A", "Am", "Dm", "Em", "D7", "E7", "G7"]),
    { tab: [["Rekke", "Akkorder", "Prøv den til"], ["fire takter i ring", "Am – F – C – G", "verset i «Fire på gulvet», egne låter"], ["refrenget", "F – G – Am – Am – F – G – C – C", "refrenget i «Fire på gulvet»"], ["tolvtaktersblues i C", "C7 C7 C7 C7 | F7 F7 C7 C7 | G7 F7 C7 G7", "egne bluesvers"], ["to akkorder", "F – C7", "«Rock-a My Soul»"]], t: "Rekker det går an å bygge på." }
  ], oppg: [
    O(1, "Hvilke toner er det i akkorden Em?", "", "E, G og H"),
    O(3, "Hvilken tone er forskjellen på A og Am?", "", "Tersen: Ciss i A og C i Am."),
    O(4, "Hvilken av akkordene Dm, G og Em har tonen F i seg?", "", "Bare Dm (D, F, A).")
  ] },
  { navn: "Rytmer og bass", antall: 0, inn: [
    `### Slik leser du rutene

Hver rute er en sekstendel, og fire ruter er ett slag. Les én rad om gangen. Begynn med basstromma i foten, legg så på skarptromma, og ta hi-haten til slutt. Går det i surr, tar du bort den siste raden og begynner på nytt derfra. Si gjerne rutene høyt: «*én*-e-og-e, *to*-e-og-e».

I swing og clave leser du litt annerledes. I swing kommer de små slagene egentlig litt seinere enn ruta viser, så det gynger. Claven er tegnet med åttedeler over to takter.`,
    { rad: [{ f: F.trommer({ hihat: "x.x.x.x.x.x.x.x.", skarptromme: "....x.......x...", basstromme: "x.......x......." }, { spill: true, bpm: 104 }), t: "**Rock**, 100–140 bpm" }, { f: F.trommer(TR.refreng, { spill: true, bpm: 116 }), t: "**Disco**, 110–130 bpm" }] },
    { rad: [{ f: F.trommer({ hihat: "x.x.x.x.x.x.x.x.", kantslag: "........x.......", basstromme: "........x......." }, { spill: true, bpm: 76 }), t: "**Reggae (one drop)**, 60–90 bpm" }, { f: F.trommer({ hihat: "x.x.x.x.x.x.x.x.", skarptromme: "....x.......x...", basstromme: "x......x..x....." }, { spill: true, bpm: 90 }), t: "**Hiphop**, 80–100 bpm" }] },
    { rad: [{ f: F.trommer({ ride: "x...x..xx...x..x", hihat: "....x.......x..." }, { spill: true, bpm: 130 }), t: "**Swing**, 100–200 bpm" }, { f: F.trommer({ claves: "x..x..x...x.x..." }, { spill: true, bpm: 176, puls: 2 }), t: "**Son-clave 3–2**, to takter" }] },
    `Tempoene er omtrentlige. Det finnes låter utenfor alle grensene.

### Finn tempoet uten apparat

Klapp på slaget, og tell klappene i 15 sekunder. Gang med fire, så har du bpm. Teller du 27 klapp, er tempoet 27 · 4 = 108. Skal du finne ut hvor lenge en låt varer, regner du ut hvor mange slag den har, og deler på bpm. Da får du svaret i minutter.

### Når bandet spriker

- Løper dere fra hverandre, skal alle høre på basstromma.
- Blir det for sterkt, spiller alle svakere enn sangeren i åtte takter.
- Vet ingen hvor dere er, roper én «refreng!» fire slag før.
- Slutter dere på hvert deres sted, avtaler dere hvem som nikker.

### Bassen

Strengene er E, A, D og G, fra tykkest til tynnest. Ett bånd er ett halvt trinn. Skal du finne en bassgang, begynner du med grunntonen i akkorden. Kvinten ligger alltid på den neste, tynnere strengen, to bånd lenger opp. Oktaven ligger to strenger bortover, også to bånd lenger opp. Det mønsteret er likt over hele halsen, så lærer du det ett sted, kan du det overalt.`,
    { tab: [["Streng", "løs", "1", "2", "3", "4", "5", "6", "7"], ["G", "G", "Ass", "A", "B", "H", "C", "Ciss", "D"], ["D", "D", "Ess", "E", "F", "Fiss", "G", "Ass", "A"], ["A", "A", "B", "H", "C", "Ciss", "D", "Ess", "E"], ["E", "E", "F", "Fiss", "G", "Ass", "A", "B", "H"]], t: "Hvor tonene er på halsen. Tallene øverst er båndene." },
    `### Steg

Skriv V for venstre fot og H for høyre fot foran tegnet. Sett tegnet i ruta der foten skal lande. Begynner du på venstre, er det nesten alltid høyre sin tur etterpå.`,
    { f: nokkel(), stor: true, t: "Tegnene fra det fjerde sporet." },
    { tab: [["Dans", "Tell", "Steg for den som fører"], ["Swing", "1–2, 3–4, 5, 6", "V side, H side, V bak, H på plass"], ["Salsa", "1, 2, 3 – 5, 6, 7", "V fram, H på plass, V samle – H bak, V på plass, H samle"], ["Cha-cha-cha", "2, 3, 4 og 1", "V fram, H på plass, V-H-V til siden, og så bakover med H"]], t: "Den som følger, speiler stegene." },
    `### Sangene i boka`,
    { tab: [["Sang", "Del", "Sang", "Del"], ["Amazing Grace", "1A", "Mandagsblues", "3B"], ["Greensleeves", "1B", "Moldau", "5A"], ["Auld Lang Syne", "1C", "Sæterjentens søndag", "5A"], ["Korobeiniki", "2A", "Largo", "5A"], ["Linstead Market", "2B", "When the Saints", "5B"], ["Natt i byen", "2C", "The Entertainer", "5B"], ["Sju små sjøløver", "2D", "Baklysblues", "5C"], ["Vinden blåser", "2D", "Oh, Freedom", "5C"], ["Rock-a My Soul", "2D", "Springpols", "6A"], ["Pulsen i meg", "3A", "Arirang", "6B"], ["Fire på gulvet", "7C", "Nkosi Sikelel’ iAfrika", "6B"]], t: "Alle har besifring unntatt «Arirang» og «Pulsen i meg»." }
  ], oppg: [
    O(1, "Hvilket bånd på A-strengen gir tonen C?", "", "Bånd 3"),
    O(3, "Du vil lage en rolig reggaelåt. Hvilket slag skal basstromma ligge på, og hva kan tempoet være?", "", "På slag 3. Tempoet kan være for eksempel 76 bpm."),
    O(4, "Finn to steder på bassen der du kan spille en D.", "", "Løs D-streng, bånd 5 på A-strengen eller bånd 7 på G-strengen (den er en oktav høyere).")
  ] }
  ], sam: ["Tell halve trinn når du er usikker på en skala, et intervall eller en akkord.", "Dur er 4 + 3 halve trinn, og moll er 3 + 4.", "Ett bånd på gitar, ukulele og bass er ett halvt trinn."] }
]; }];
