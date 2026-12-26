/* Mat og helse 7, kapittel 2: Smak som passer sammen (tirsdag). Rammen, tallene og tegnesakene står i mathelse-7.js. */
{
const { S, ORA, ROD, GRONN, BLA, P, C, E, R, G, TX, strek, pil, fig, inn, seri, flate, byste, blaatall, tavle, profil, plan } = BOKER["mathelse-7"].v;
// Tirsdag morgen: tallerkenen står opp ned til tørk ved vasken i bislaget
const tomt = () => fig(640, 300, flate(0, 0, 640, 300, ["#c9d7e6", "#e6edf4"], 14) + seri(13, i => strek(`M${i * 52} 0V206`, "#b4c4d6", 1.6)) + R(40, 26, 130, 100, "#24406e", 4) + seri(14, i => C(52 + (i * 41) % 108, 38 + (i * 29) % 78, 2.4, "#fff", 0)) + strek("M105 26V126M40 76H170", "#fff", 5) + R(0, 206, 640, 94, "#a9835a", 0, 0) + R(0, 200, 640, 16, "#caa273", 2, 2.2) + R(208, 92, 132, 108, "#eef1f5", 8) + R(220, 104, 86, 74, "#2a3448", 6, 2) + C(323, 122, 7, "#c5ccd6", 2) + C(323, 146, 7, "#c5ccd6", 2) + TX(274, 60, "bislaget", { s: 18, v: 600 })
  + P("M400 200V188H560V200Z", "#d3d9e2", 2.2) + P("M412 188H548", "none", 2) + strek("M392 200V130C392 104 430 104 430 130V142", "#8c97a8", 7) + G(488, 160, 1, P("M-66 26C-62 -10 -30 -26 0 -26C30 -26 62 -10 66 26Z", "#fdfdfb", 2.6) + strek("M-61 12C-52 -8 -26 -18 0 -18C26 -18 52 -8 61 12", "#3a6fb4", 5) + R(-30, -34, 60, 9, "#f3f1ea", 3, 2)) + R(566, 150, 54, 50, "#e8b45a", 4, 2) + strek("M572 160H614M572 172H614M572 184H602", "#c58f35", 3) + G(60, 236, 1, P("M0 0H92V46H0Z", "#fff", 2) + TX(46, 21, "tirsdag", { s: 16, v: 600 }) + TX(46, 39, "kl. 06.40", { s: 16, v: 500 })), "Bislaget tirsdag morgen. Tallerkenen med blå kant står opp ned til tørk ved siden av vasken, og ute ligger det nysnø", 600);
// Samlebånd: fem på rad, fem deler av middagen
const samleband = () => fig(640, 250, flate(0, 0, 640, 250, ["#e8f0ea", "#f8efdc"], 14) + R(0, 160, 640, 90, "#c89d6b", 0, 0) + R(0, 154, 640, 12, "#e0bd8e", 0, 2) + [["ylva", "poteter", "potet"], ["emre", "torsk", "torsk"], ["kaia", "salat", "rodkal"], ["biret", "saus", "yoghurtnaturell"], ["sander", "tørk kanten", ""]].map(([n, t, m], i) => { const x = 66 + i * 127; return byste(n, x, 86, 1) + (m ? inn(F.mat(m, { b: 120 }), x - 36, 158, 72, 58) : G(x, 186, 1, P("M-24 -10C-10 -18 14 -16 26 -8L22 12C6 6 -12 8 -24 14Z", "#f4f7fb", 2) + strek("M-20 -2C-6 -8 10 -8 24 0", "#9fb6d4", 2))) + TX(x, 236, t, { s: 17 }) + (i < 4 ? pil(x + 46, 186, x + 80, 186, S, 3) : ""); }).join(""), "Fem elever på rad legger opp hver sin del: poteter, torsk, salat og saus. Den siste tørker kanten på tallerkenen", 640);
Object.assign(BOKER["mathelse-7"].v, { tomt, samleband });

BOKER["mathelse-7"].mer = [...(BOKER["mathelse-7"].mer || []), () => [
{ navn: "Smak som passer sammen", f: tomt(),
  laer: ["finne ut hva en rett mangler, og rette det", "beskrive smak så andre skjønner hva du mener", "lede en rettferdig smakstest", "legge opp mat som ser god ut, også når det haster", "forklare hvorfor vi liker det vi liker"],
  inn: [`Tirsdag klokka 06.40 er Kaia og Sander først oppe. Kaia skal ta fram deigen. Sander skal egentlig bare se om det er mulig å få agurk til frokost.

I bislaget står tallerkenen med blå kant. Den er tom. Ikke bare tom, men **vasket og tørket**, og satt opp ned ved siden av vasken. Skåla ligger inni den. Smulene er borte fra benken.

«En rev vasker ikke opp», sier Sander.

De åpner ytterdøra. Det har kommet tolv centimeter snø i løpet av natta. Kaia ser etter fotspor, fra trappa og helt ut til veien. Det finnes ikke ett. Gårdsplassen ligger flat og hvit som et nyvasket gulv.

«Da må det være noen her inne», sier Emre da han får høre det. Han begynner straks på en liste: Trygve, Torgeir, Øyvind, alle som går i søvne.

Biret tar tusjen fra ham. «Skriv først det vi *vet*», sier hun. «Så kan vi gjette etterpå.»`,
    { f: tavle(1), t: "Den gamle tavla på kjøkkenet får ny overskrift." }
  ],
  del: [
  { navn: "Hva mangler?", ferd: ["mh7-balanse"], km: "KM13627", antall: [1, 1, 1, 1, 1], inn: [
    `Tirsdagens middag er fersk skrei med poteter, kålsalat og yoghurtsaus. Sander har laget dressingen til kålen. Han har helt i eddik til det luktet godt. Emre smaker, og hele ansiktet hans trekker seg sammen.

«For surt», sier Sander. «Da må jeg begynne på nytt.»

«Hvorfor det?» sier Torgeir. «Du mangler bare noe på den andre siden.»

Tunga kjenner fem **grunnsmaker**: søtt, salt, surt, bittert og umami. En rett er i **balanse** når ingen av dem overdøver de andre. Er én for sterk, trenger du sjelden å kaste maten. Du legger til en smak som trekker den andre veien.`,
    { f: F.bilde("grunnsmaker"), t: "Fem grunnsmaker, og mat der du finner dem." },
    { tab: [["Maten er …", "Prøv …"], ["for sur", "litt sukker eller honning, eller fett (olje, fløte)"], ["for søt", "syre: sitron, eddik, noe syrlig"], ["for bitter", "en klype salt, litt søtt eller fett"], ["for salt", "mer av alt det andre, uten salt"], ["flat og kjedelig", "en klype salt, og så litt syre"], ["tynn, uten fylde", "umami: tomatpuré, stekt sopp, soyasaus, revet ost"]], t: "Kokkens reparasjonstabell." },
    { eks: "Sanders dressing til fire: 2 ss olje og 3 ss eddik. Hvordan får han den i balanse uten å helle ut noe?", los: ["Vanlig salatdressing har **3 deler olje til 1 del syre**.", "Han har 3 ss eddik. Da trengs 3 · 3 = 9 ss olje. Han har 2 og må ha i 7 til.", "Det blir 12 ss dressing. Oppskriften på kålsalat bruker 4 ss til fire, så nå har han nok til tolv.", "1 ts honning per 4 ss runder av det sure: 3 ts. En klype salt løfter resten."], navn: "Eksempel: reddet dressing" },
    { rad: [{ f: profil([1, 0, 5, 1, 0], "før", "Smaksprofil før: surt 5, salt 1, bittert 1"), t: "Sanders første forsøk." }, { f: profil([3, 2, 3, 1, 1], "etter", "Smaksprofil etter: salt 3, søtt 2, surt 3, bittert 1, umami 1"), t: "Etter olje, honning og salt." }] },
    `En slik tegning kalles en **smaksprofil**. Du gir hver grunnsmak et tall fra 0 til 5. Da ser du med en gang hvor det er et hull. Den virker best når du tegner den *før* du begynner å rette.

### Slik smaker du til

1. Bruk en ren skje hver gang. Skjea du har hatt i munnen, skal ikke ned i gryta igjen.
2. La maten kjølne litt. Er den kokvarm, kjenner du mest at den er varm.
3. Bestem deg for *én* ting som mangler, og ha i **litt**.
4. Rør, vent et halvt minutt, og smak på nytt. Skriv ned hva du hadde i, så får du det til neste gang også.`,
    { feil: "Mange tror at en rå potet i gryta suger til seg saltet når suppa er for salt.", rett: "Poteten suger til seg salt *vann*, ikke bare salt. Suppa som er igjen, er omtrent like salt som før. Det som hjelper, er å spe med vann og ha i mer grønnsaker, linser eller usaltet kraft." },
    { gjor: "Hell opp fire små glass med vann og litt sitronsaft: 1 dl vann og 1 ss sitronsaft i hvert. La det første være som det er. Ha 1 ts sukker i det andre, en liten klype salt i det tredje, og begge deler i det fjerde. Smak med ren skje. Hvilket er surest? Mengden sitron er lik i alle fire, så det er bare det du *kjenner*, som har endret seg.", navn: "Lur tunga" },
    `### Når skal det i?

Sander har funnet ut at det er tre ting han kan gjøre galt med en smak: for mye, for lite og *for tidlig*. Den siste hadde han aldri tenkt på.`,
    { tab: [["Smaken", "Når", "Hvorfor"], ["salt", "litt tidlig, resten til slutt", "Vannet koker bort, men saltet blir igjen."], ["syre", "til slutt", "Den friske lukta forsvinner når det koker lenge."], ["tørre krydder", "tidlig, i varmt fett", "Mye av smaken løser seg i fett, ikke i vann."], ["friske urter", "rett før servering", "Varme gjør dem brune og bleke på smak."], ["søtt", "når du vet hvor surt det er", "Du trenger som regel mindre enn du tror."]], t: "Rekkefølgen er en del av oppskriften." },
    { snakk: "Tenk på en rett du liker godt. Hvilken grunnsmak er sterkest i den? Hva er det som hindrer den i å ta helt over?" },
    { f: F.oppskrift({ tittel: "Kålsalat med eple", tid: "15 min", voksen: "når du bruker kniven", bilde: F.rett("rakost", { b: 190, alt: "En bolle med strimlet kål og gulrot" }), ting: [[400, "g", "hodekål"], [2, "stk.", "gulrøtter"], [1, "stk.", "eple"], [0.5, "ts", "salt"], "Dressing", [3, "ss", "rapsolje"], [1, "ss", "eddik eller sitronsaft"], [1, "ts", "honning"]], utstyr: ["stor bolle", "rivjern", "glass med lokk"], steg: ["Del kålen i fire, og skjær bort stokken. Legg bitene på den flate siden, og skjær så tynne strimler du kan.", "Dryss på saltet, og klem kålen med rene hender i ett minutt. Den blir blank og mykere.", "Riv gulrøttene og eplet grovt, og bland dem inn.", "Ha alt til dressingen i glasset. Skru på lokket, og rist til den er jevn.", "Bland, smak til, og la den stå i ti minutter."], tips: "Holder seg i to dager i kjøleskapet." }) },
    "**Slik vet du at den er ferdig:** Kålen er bøyelig, men den knaser fortsatt.\n\n**Dette lærer salaten deg:** Salt trekker vann ut av kålen, og derfor blir den myk uten å kokes. Regelen 3 : 1 virker til alle salater. Ble det mye væske i bunnen? Hell den av før du serverer."
  ], oppg: [
    { grad: 1, sp: "Hva ville du prøvd?\na) Tomatsuppa er flat.\nb) Dressingen er for sur.\nc) Bringebærsausen er for søt.\nd) Grønnkålen er for bitter.", svar: "a) En klype salt, og så litt sitron  b) Litt honning eller mer olje  c) Litt sitronsaft  d) En klype salt, litt olje eller honning" },
    { grad: 2, sp: "Du skal lage dressing til 8 personer og trenger 8 ss. Bruk forholdet 3 : 1. Hvor mye olje og hvor mye eddik?", svar: "8 ss er 4 deler, så én del er 2 ss. Olje 6 ss og eddik 2 ss." },
    { grad: 3, sp: "Tegn smaksprofilen til tre matvarer: sjokolade, sitron og moden ost. Sett tall fra 0 til 5 på hver av de fem grunnsmakene.", svar: "For eksempel: mørk sjokolade: søtt 3, bittert 4. Sitron: surt 5, søtt 1, bittert 1. Moden ost: salt 4, umami 4, søtt 1. Tallene kan være litt ulike, for tunger er ulike.", linjer: 5 },
    { grad: 4, sp: "En linsegryte har profilen salt 2, søtt 1, surt 0, bittert 1, umami 1. Foreslå to ting du ville hatt i, og tegn profilen slik du tror den blir.", svar: "For eksempel tomatpuré eller soyasaus for umami (soyasaus gir også salt) og sitronsaft for syre. Da kan den bli omtrent salt 3, søtt 1, surt 2, bittert 1, umami 3.", linjer: 4 },
    { grad: 5, sp: "En kokk sier: «Salt får ikke maten til å smake salt. Det får maten til å smake mer av seg selv.» Hva kan kokken mene? Når er det likevel galt å ha i mer salt?", svar: "En liten klype salt demper det bitre og løfter andre smaker, så tomaten smaker mer tomat. Men det går fort å ta for mye, og de fleste av oss spiser mer salt enn vi trenger. Er retten flat, kan syre, urter eller umami gjøre jobben. Har noen allerede saltet, eller er buljongen salt, bør du la være.", linjer: 4 }
  ] },
  { navn: "Smakspanelet", ferd: ["mh7-smaking"], km: "KM13634", antall: [1, 1, 1, 1, 1], inn: [
    `Etter lunsj ligger det tre skåler med knekkebrød på bordet. De er merket 163, 427 og 582. Åtte elever fra 7A sitter rundt med hvert sitt skjema. Ingen snakker.

«Den der er god», hvisker noen likevel.

«God er ikke noe svar», sier Ylva.

Hun har rett. «God» forteller hva *du* synes, og ikke hvordan knekkebrødet er. En som bare får vite at det var godt, kan ikke lage det bedre. Får kokken vite at det var **seigt og litt for salt**, er det mye å gjøre noe med.`,
    { tab: [["En mening", "En beskrivelse"], ["«Nam!»", "«Det knaser, og så smaker det nøtt.»"], ["«Kjedelig.»", "«Det er lite salt, og smaken forsvinner fort.»"], ["«Ekkel konsistens.»", "«Det er seigt, og det klistrer seg til tennene.»"]], t: "Begge deler er lov. Men si hva som er hva." },
    `### Alle sansene er med

**Smak** er mer enn tunga. Lukta forteller om det er nøtt, røyk eller sitron. Synet sier om skorpa er gyllen. Hørselen fanger opp om det knaser. Fingrene og munnen kjenner **teksturen**: sprø, myk, kremet, seig, saftig, hard. Hold deg for nesen neste gang du spiser eple. Da merker du at det meste av det vi kaller smak, egentlig er lukt.`,
    { f: F.bilde("tekstur"), t: "Seks ord for tekstur. Finn flere selv." },
    `### En rettferdig test

Vi lar oss lett lure av det vi vet. Får du høre at det ene knekkebrødet var dyrest, smaker det plutselig bedre. Derfor bruker panelet en **blindtest**:

- Prøvene har tresifrede **koder**, ikke 1, 2 og 3. Ellers tror noen at 1 er best.
- Alle prøvene er like store og har like mye pålegg, altså ingenting.
- Alle smaker i ulik rekkefølge og drikker vann mellom hver.
- Ingen sier noe før alle har skrevet.
- Den som vet hva kodene betyr, smaker ikke selv.`,
    { eks: "Slik svarte de åtte på «hvor sprøtt er 163?», fra 1 til 5: 5, 4, 5, 4, 5, 4, 5, 4. Hva er snittet?", los: ["Legg sammen: 5 + 4 + 5 + 4 + 5 + 4 + 5 + 4 = 36.", "Del på antall smakere: 36 : 8 = **4,5**.", "Ingen ga nøyaktig 4,5. Snittet forteller om hele gruppa, ikke om én person."], navn: "Eksempel: snittet" },
    { tab: [["Kode", "sprøtt", "salt", "nøttesmak"], ["163", "4,5", "2,1", "3,9"], ["427", "2,5", "2,1", "3,8"], ["582", "3,8", "4,0", "1,6"]], t: "Snittet av åtte smakere. 1 er lite, og 5 er mye." },
    `Så kommer avsløringen. 163 er lagets egne, stekt i går kveld. 582 er kjøpt i butikken. Og 427? Det er *også* lagets egne, fra samme brett som 163. De har bare stått i en åpen bolle på kjøkkenet hele natta.

Se på tallene igjen. Salt og nøttesmak er nesten like i 163 og 427, men sprøheten har falt fra 4,5 til 2,5. Knekkebrødene har sugd til seg fukt fra lufta. Uten test ville noen sagt: «Oppskriften er dårlig.» Nå vet laget at det er *lokket* det kommer an på.`,
    `### Fra dom til forandring

Et panel er bare nyttig hvis noen gjør noe med svarene. Ylva skriver opp hva de vil prøve neste gang. Hun setter opp én regel: **Forandre bare én ting om gangen.** Tar du mindre salt *og* mer frø *og* lengre steketid i samme runde, vet du ikke hva som hjalp.`,
    { tab: [["Panelet sa", "Prøv å", "Lik alt annet"], ["for lite sprøtt", "steke ti minutter lenger", "samme røre, samme brett"], ["for lite smak av nøtt", "riste frøene først", "samme mengde frø"], ["for salt", "ta ½ ts mindre salt", "samme steketid"], ["smuldrer", "ha i 2 ss mer linfrø", "samme mengde vann"]], t: "Én forandring, ett nytt panel." },
    { gjor: "**Lag et panel på fire.** Finn to slags av samme vare, for eksempel to epler eller to typer flatbrød. Gi dem kodene 318 og 746. La alle smake i ulik rekkefølge og gi tall fra 1 til 5 for *sprøtt*, *søtt* og *surt*. Regn ut snittet. Røp ikke hva som er hva før alle har skrevet ned hvilken de *trodde* var dyrest.", navn: "Prøv selv" },
    { f: F.oppskrift({ tittel: "Frøknekkebrød", porsjoner: 24, enhet: "stk.", tid: "15 min + 1 time i ovnen", ovn: "160 °C varmluft", voksen: "ved ovnen", bilde: F.mat("knekkebrod", { b: 150, alt: "Et knekkebrød" }), ting: [[3, "dl", "sammalt hvetemel"], [3, "dl", "havregryn"], [2, "dl", "solsikkefrø"], [1, "dl", "linfrø"], [1, "dl", "sesamfrø"], [1, "ts", "salt"], [5.5, "dl", "vann"]], utstyr: ["bolle", "to stekebrett", "bakepapir", "slikkepott"], steg: ["Sett ovnen på 160 grader. Bland alt det tørre, rør inn vannet, og vent i 10 minutter. Røra blir tykk som grøt.", "Bre røra tynt utover to brett med bakepapir. Legg gjerne et bakepapir oppå, og jevn ut med hendene.", "Stek begge brettene i 10 minutter. Ta dem ut, og del opp med pizzahjul i 12 ruter på hvert brett.", "Stek videre i 45–55 minutter. Bytt plass på brettene halvveis, og slipp ut dampen.", "Slå av ovnen, og la dem tørke med døra på gløtt til de er helt kalde. Oppbevar dem i tett boks."], tips: "Til Kaia: bytt melet med mer glutenfrie havregryn. Sesam er et allergen. Bruk solsikkefrø i stedet hvis noen ikke tåler det." }) },
    "**Slik vet du at de er ferdige:** De knekker med et smell. Bøyer de seg, trenger de ti minutter til.\n\n**Dette lærer knekkebrødene deg:** Sprøtt betyr tørt. Linfrøene lager en slags gelé med vannet, og den holder alt sammen uten gjær og egg.",
    `### Tilbake til tallerkenen

Ylva ser på tavla etter testen. «Vi gjør akkurat det samme feil med den der», sier hun. «Noen spør: *Hvem* er det? Vi burde spørre: *Hva* har skjedd?» Tom. Vasket. Tørket. Ingen spor. Det er beskrivelser. «Det er Trygve» er en mening, helt til noen kan vise det.`
  ], oppg: [
    { grad: 1, sp: "Er det en mening eller en beskrivelse?\na) «Suppa er tykk og litt sur.»\nb) «Æsj, brokkoli.»\nc) «Skorpa knaser.»\nd) «Dette er skolens beste brød.»", svar: "Beskrivelse: a og c. Mening: b og d." },
    { grad: 2, sp: "Åtte smakere ga 427 disse tallene for sprøtt: 3, 2, 3, 3, 2, 3, 2, 2. Regn ut snittet. Stemmer det med tabellen?", svar: "3 + 2 + 3 + 3 + 2 + 3 + 2 + 2 = 20, og 20 : 8 = 2,5. Ja, det stemmer." },
    { grad: 3, sp: "Hent en matvare, for eksempel et eple eller en brødskive. Skriv én setning om hver sans: syn, lukt, hørsel, følelse og smak. Ordet «god» er forbudt.", svar: "For eksempel eple: Det er rødt med gule prikker. Det lukter friskt og litt av blomster. Det smeller når jeg biter. Det er hardt og saftig. Det smaker mest surt først og så søtt.", linjer: 6 },
    { grad: 4, sp: "En klasse tester tre slags juice. De bruker glass merket med navnet på butikken, alle smaker i samme rekkefølge, og de snakker sammen underveis. Finn tre feil, og rett dem.", svar: "Butikknavnet må bort, og glassene må få tresifrede koder. Smakerne bør få juicen i ulik rekkefølge, for den første og den siste blir lett husket best. De må skrive hver for seg før de snakker, ellers smitter meningene. De bør også drikke vann mellom hver.", linjer: 4 },
    { grad: 5, sp: "Lag en smakstest dere kan gjøre i klassen eller hjemme. Skriv hva dere vil finne ut, hvilke tre egenskaper dere gir tall fra 1 til 5, hvordan dere holder kodene hemmelige, og hva dere må spørre om før noen smaker.", svar: "Et godt opplegg har et spørsmål som kan besvares («Hvilket brød er mest saftig dagen etter?»), tre egenskaper å gi tall, tresifrede koder, like store prøver, vann og ulik rekkefølge. Den som setter kodene, smaker ikke. Før noen smaker, må dere spørre om allergi.", linjer: 7, bred: true }
  ] },
  { navn: "Førtién tallerkener på ni minutter", ferd: ["mh7-anrette"], km: "KM13634", antall: [1, 1, 1, 1, 1], inn: [
    `Første forsøk på å legge opp fisk går dårlig. Alle fem lager hver sin tallerken fra start til slutt. Ylvas er vakker og tar fire minutter. Emres tar tjue sekunder og ser ut som den har falt i gulvet.

«Kan ikke alle bare forsyne seg?» spør Sander.

Det kan de, og ofte er det best. Men i kveld kommer tre fra fiskemottaket innom for å fortelle om skreien. De har spist hjemme. Likevel vil laget at fisken deres skal se ut som om noen har tenkt på den.

**Anretning** er måten maten ligger på. Vi begynner å spise med øynene, og hjernen gjetter på smaken lenge før gaffelen er framme.`,
    { f: F.bilde("anretning"), t: "Samme mat, to ganger." },
    `### Fem ting å tenke på

1. **Farge:** Hvit fisk på hvit tallerken med hvite poteter forsvinner. Rødkål, gulrot eller noe grønt redder den.
2. **Tekstur:** Noe mykt trenger noe sprøtt ved siden av seg.
3. **Plass:** La omtrent en tredel av tallerkenen være tom. Kanten er rammen.
4. **Høyde:** Len fisken mot potetene, i stedet for å legge alt flatt utover. Tre eller fem små ting ser ofte bedre ut enn to eller fire.
5. **Alt kan spises.** Ingen tannpirkere eller stilker som noen kan sette i halsen.`,
    `Forskjellen mellom to ting kalles **kontrast**: lyst mot mørkt, mykt mot sprøtt, varmt mot kaldt. En tallerken uten kontrast blir kjedelig selv om smaken er god.`,
    { f: samleband(), t: "Fem stasjoner. Tallerkenen flytter seg, og kokkene står stille." },
    { eks: "Hver av de fem bruker 12 sekunder på sin del. Hvor lang tid tar 41 tallerkener?", los: ["Den første tallerkenen må innom alle fem: 5 · 12 = 60 sekunder.", "Etter det kommer det én ferdig tallerken hvert tolvte sekund.", "De 40 neste tar 40 · 12 = 480 sekunder.", "60 + 480 = 540 sekunder = **9 minutter**. Hver for seg, med 60 sekunder per tallerken og fem kokker, ville det også tatt rundt 9 minutter. Men da måtte alle kunne alt, og ingen tallerkener ville blitt like."], navn: "Eksempel: samlebåndet" },
    { regel: "Kald mat kan legges opp på forhånd. Varm mat legges opp sist, på varme tallerkener. Saus og dressing kommer rett før servering, så ingenting blir bløtt.", navn: "Rekkefølgen" },
    `### Trygghet er også pynt

Den som har cøliaki, melkeallergi eller fiskeallergi, skal ha en tallerken som er like fin som de andre. Legg opp de tallerkenene **først**, med rene hender og rent redskap, og merk dem. Kaia har opplevd å få maten sin sist, på en papptallerken. «Det er ikke maten jeg husker», sier hun.`,
    { feil: "Mange tror at pen mat må ha mye pynt.", rett: "Den vanligste feilen er for mye. Velg to ting: for eksempel dill og en sitronbåt. Pynten skal passe til smaken. Jordbær hører ikke hjemme på torsk." },
    { f: F.oppskrift({ tittel: "Ovnsbakt torsk med purre", tid: "45 min", ovn: "200 °C", voksen: "ved ovnen", bilde: F.rett("laks", { b: 190, alt: "Fisk med poteter og grønnsaker på en tallerken" }), ting: [[800, "g", "poteter"], [1, "stk.", "purre"], [3, "stk.", "gulrøtter"], [2, "ss", "rapsolje"], [1, "ts", "salt"], [600, "g", "torskefilet uten bein"], [0.5, "stk.", "sitron"], "Saus", [2, "dl", "yoghurt naturell"], [2, "ss", "hakket dill"]], utstyr: ["kjele", "ildfast form"], steg: ["Kok potetene i 20–25 minutter. Sett ovnen på 200 grader.", "Skjær purre og gulrot i tynne skiver. Bland dem med oljen og halvparten av saltet i formen, og stek i 10 minutter.", "Del fisken i fire. Legg den oppå, og dryss på resten av saltet og litt revet sitronskall.", "Stek i 12–15 minutter. Rør sammen sausen imens.", "Legg opp: grønnsaker først, fisken på skrå over, potetene ved siden av, sausen til slutt."], tips: "Havreyoghurt gir en saus uten melk." }) },
    "**Slik vet du at den er ferdig:** Fisken er hvit hele veien og deler seg i flak når du presser lett med en gaffel.\n\n**Dette lærer torsken deg:** Fisk har lite av det seige bindevevet som kjøtt har. Derfor går det fort, og fem minutter for mye gjør den tørr.",
    { f: F.oppskrift({ tittel: "Tilslørte bondepiker", tid: "30 min", voksen: "ved komfyren", ting: [[4, "stk.", "epler"], [1, "dl", "vann"], [2, "ss", "sukker"], "Sprøtt", [2, "dl", "smuler av tørt brød"], [1, "ss", "smør"], [2, "ss", "sukker"], [0.5, "ts", "kanel"], "Topp", [3, "dl", "kremfløte"]], utstyr: ["kjele", "stekepanne", "fire glass"], steg: ["Skrell eplene, del dem i biter, og kok dem møre i vannet i 10 minutter. Mos med gaffel, ha i 2 ss sukker, og avkjøl.", "Rist brødsmuler, smør, sukker og kanel i panna på middels varme i 5 minutter. Rør hele tiden. Avkjøl på et fat.", "Pisk fløten til myk krem.", "Legg lag på lag i glassene: eple, smuler, krem, og så en gang til."], tips: "Kald kokoskrem kan piskes i stedet for fløte, og margarin uten melk kan ta plassen til smøret." }) },
    "**Dette lærer bondepikene deg:** Kontrast. Kaldt og mykt, søtt og syrlig, og så knaser det. Legg lagene rett før servering. Står glassene en time, trekker smulene til seg vann, akkurat som knekkebrød 427."
  ], oppg: [
    { grad: 1, sp: "Hvilken kontrast er det: farge, tekstur eller temperatur?\na) ristede frø på myk suppe\nb) kald rømme på varm vaffel\nc) grønn dill på hvit fisk", svar: "a) tekstur  b) temperatur  c) farge" },
    { grad: 2, sp: "Fire elever på et samlebånd bruker 15 sekunder hver. Hvor lang tid går det til den første tallerkenen er ferdig? Hvor ofte kommer det en ny etter det?", svar: "4 · 15 = 60 sekunder til den første. Etter det kommer det en ny hvert 15. sekund." },
    { grad: 3, sp: "Tegn en tallerken med torsk, poteter, gulrot og saus sett ovenfra. Skriv piler til tre grep du har brukt.", svar: "Grepene kan være farge, tekstur, tom plass, høyde, oddetall eller ren kant.", linjer: 8, bred: true },
    { grad: 4, sp: "En tallerken har fiskeboller i hvit saus, kokt blomkål og potetmos. Alt er lyst og mykt. Gi tre forslag som gir mer kontrast, uten å kaste noe.", svar: "For eksempel: rå gulrot i strimler (farge og tekstur), sprøstekt løk eller ristede brødsmuler (tekstur), dill eller gressløk (farge og smak), en skje tyttebær eller sitron (farge og syre).", linjer: 4 },
    { grad: 5, sp: "Samlebåndet har fem stasjoner. Fire bruker 12 sekunder, men den som skjærer fisk, bruker 24. Hvor ofte kommer det en ferdig tallerken? Hvor lang tid tar 41 nå, omtrent? Hva kan laget gjøre?", svar: "Den tregeste bestemmer farten, så det kommer én hvert 24. sekund. Den første tar 4 · 12 + 24 = 72 s, og de 40 neste 40 · 24 = 960 s. Til sammen 1 032 s, omtrent 17 minutter. De kan sette to på fisken eller dele den på forhånd.", linjer: 4 }
  ] },
  { navn: "Hvorfor liker du det?", ferd: ["mh7-preferanser"], km: "KM13627", antall: [1, 1, 1, 1, 1], inn: [
    `Sander spiser torsken. Det er nesten så det blir stille.

«Den smaker jo ingenting», sier han. «Eller. Den smaker litt som smør.» Han har aldri spist torsk før. Han har bare sagt at han ikke liker det.

Det du liker best, kalles dine **preferanser**. Noe av det er du født med. Resten har du lært, og du lærer fortsatt.

### Født sånn, blitt sånn

Nyfødte liker søtt med en gang. Det er lurt laget, for morsmelk er søt. Mange små barn skyr det bitre, og også det kan ha vært nyttig: En del giftige planter smaker bittert. Noen mennesker kjenner bitre stoffer mye sterkere enn andre. Smaker rosenkål vondt for deg og godt for søsteren din, kan dere begge ha rett.

Men det meste er vane. I noen land er frokosten sur og gjæret, i andre sterk, og i andre søt. Ingen er født med lyst på brunost. Vi får sansen for det som er rundt oss, og for det vi har spist sammen med folk vi liker.`,
    { regel: "Mange må smake på noe nytt åtte til ti ganger før de liker det. En bitte liten bit teller. Ingen skal presses, for da lærer vi bare at maten er ubehagelig.", navn: "Åtte til ti" },
    `Sanders vei er vanlig: Først *vil jeg ikke*. Så *kan jeg lukte på det*. Så *en smule*. Så, en dag, uten at han helt merker det, *kan jeg få mer?*`,
    `### Hva styrer valget ditt?

Selv når du liker noe, er det ikke sikkert du velger det. Andre ting er med og bestemmer:`,
    { tab: [["Det kan være …", "For eksempel"], ["vane", "«Vi har alltid taco på fredag.»"], ["venner", "«Alle andre tok pizza.»"], ["humør", "«Når jeg er syk, vil jeg ha suppa til farmor.»"], ["helse og allergi", "«Jeg tåler ikke egg.»"], ["tro og verdier", "«Vi spiser halal.» «Jeg spiser ikke dyr.»"], ["pris og tid", "«Det må være ferdig på et kvarter.»"], ["reklame", "«Den fra videoen!»"]], t: "Ofte er det flere på en gang." },
    `Noen av disse er ønsker, og noen er **grenser**. Emre kan ikke bare «prøve litt» svinekjøtt. Kaia blir syk av en brødsmule. En god kokk spør derfor to ting: *Hva liker du?* og *Hva spiser du ikke?* Det andre svaret trenger ingen forklaring.`,
    { f: F.soyler([["pannekaker", 16], ["fylt lefse", 12], ["suppe", 8], ["brødskiver", 4]], { over: true }), t: "Alle førti stemte over onsdagens turmat." },
    { eks: "Pannekaker fikk 16 av 40 stemmer. Hvor mange prosent er det? Er det flertall?", los: ["16 : 40 = 0,4 = **40 %**.", "Pannekaker fikk *flest* stemmer, men ikke over halvparten.", "24 av 40 ville altså ha noe annet. Laget velger fylt lefse, for den kan spises med votter på, og alle kan fylle sin egen. Pannekakene lover de til torsdagens frokost."], navn: "Eksempel: flest er ikke alltid flertall" },
    `### Mat alle kan bygge selv

Med så mange ulike behov i samme rom kan ingen lage én middag til hver. Lag heller **én grunnrett alle kan spise**, og sett resten i skåler. Da velger folk selv, og ingen må be om noe spesielt.`,
    { f: F.oppskrift({ tittel: "Bønnetaco alle kan bygge", tid: "30 min", voksen: "ved komfyren", bilde: F.rett("taco", { b: 190, alt: "Taco med fyll" }), ting: [[2, "boks", "svarte bønner eller kidneybønner"], [1, "stk.", "løk"], [1, "ss", "rapsolje"], [2, "ss", "tomatpuré"], [1, "ts", "spisskummen"], [1, "ts", "paprikapulver"], [1, "dl", "vann"], [8, "stk.", "maistortillaer"], "I hver sin skål", [200, "g", "hodekål i strimler"], [2, "stk.", "gulrøtter, revet"], [1, "boks", "mais"], ["", "", "salsa, revet ost, limebåter"]], utstyr: ["stekepanne", "seks små skåler", "én skje til hver skål"], steg: ["Hell bønnene i en sil, og skyll dem. Hakk løken.", "Fres løken i oljen i 5 minutter. Rør inn tomatpuré og krydder, og la det surre i 1 minutt.", "Ha i bønner og vann. Småkok i 8 minutter, og knus halvparten av bønnene med en gaffel.", "Gjør klar skålene. Varm tortillaene i tørr panne, et halvt minutt på hver side.", "Sett alt på bordet. Hver skål har sin egen skje."], tips: "Vil noen ha kjøtt, steker du det i en egen panne." }) },
    "**Slik vet du at den er ferdig:** Bønnene henger sammen når du drar skjea gjennom.\n\n**Dette lærer tacoen deg:** Grunnretten er uten gluten, melk, egg, nøtter og kjøtt. Det som ikke passer for alle, ligger i skåler med egen skje.",
    `### Onsdag morgen

Det har snødd igjen, seks centimeter. Tallerkenen er tom og vasket, og gårdsplassen er like slett som i går. Men i kjøleskapet i bislaget står to ting igjen: yoghurtsausen, skrapt sammen i en liten kopp, og et helt glass med bondepiker. Fisken, potetene og kålen er borte.

«Noen er kresne», sier Emre.

«Kanskje», sier Kaia. Hun ser lenge på de to glassene. «Eller så er det noe helt annet.»`
  ], oppg: [
    { grad: 1, sp: "Hva styrer valget mest: vane, venner, pris eller allergi?\na) «Jeg tar det samme som deg.»\nb) «Det er 30 kroner billigere.»\nc) «Vi pleier å ha grøt på lørdag.»\nd) «Jeg tåler ikke skalldyr.»", svar: "a) venner  b) pris  c) vane  d) allergi" },
    { grad: 2, sp: "Bruk søylene over turmaten. Hvor mange prosent av de 40 stemte på disse rettene?\na) fylt lefse\nb) suppe\nc) brødskiver", svar: "a) 12 : 40 = 30 %  b) 8 : 40 = 20 %  c) 4 : 40 = 10 %" },
    { grad: 3, sp: "Tenk på en matvare du ikke likte før, men som du liker nå. Hva tror du skjedde? Bruk minst to av årsakene i tabellen.", svar: "For eksempel: Jeg likte ikke oliven. Så hadde venninna mi det på pizza hver gang jeg var der (venner), og etter en stund ble jeg vant til smaken (vane).", linjer: 4 },
    { grad: 4, sp: "Hva er forskjellen på en preferanse og en grense? Gi to eksempler på hver, og forklar hvordan en god vert behandler dem.", svar: "Preferanse: noe du helst vil ha eller helst slipper («jeg er ikke så glad i sopp»). Grense: noe du ikke kan eller vil spise på grunn av helse, tro eller verdier (allergi, halal, vegetarianer). En god vert spør om begge, tilbyr noe annet uten å gjøre et nummer ut av det, og tar grensene helt på alvor.", linjer: 4 },
    { grad: 5, sp: "Se på det som sto igjen i bislaget: yoghurtsaus, og et glass med eplemos, brødsmuler med smør, og krem. Lag to ulike forklaringer. Hva kunne laget gjort neste kveld for å finne ut hvilken som er riktig?", svar: "Forklaring 1: Personen liker ikke de rettene. Forklaring 2: Det er noe i begge som personen ikke tåler. Skriv opp ingrediensene i de to rettene ved siden av hverandre, og se etter noe som går igjen. Neste kveld kan de lage den samme retten uten den ingrediensen de mistenker. Blir den spist, var det ikke retten det var noe galt med.", linjer: 4 }
  ] }
  ],
  sam: ["En smak som er for sterk, rettes med en smak som trekker den andre veien. Surt mot søtt og fett, bittert mot salt.", "Dressing: 3 deler olje og 1 del syre.", "Beskriv maten før du dømmer den. En blindtest med koder gjør smakingen rettferdig.", "Farge, tekstur, plass, høyde, og alt på tallerkenen kan spises.", "Noe av smaken er medfødt, men det meste er lært. Ønsker kan vi prøve å forandre, grenser respekterer vi."],
  samf: tavle(2)
}
]];
}
