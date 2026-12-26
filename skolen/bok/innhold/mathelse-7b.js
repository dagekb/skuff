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
    { eks: "Sanders dressing til fire: 2 ss olje og 3 ss eddik. Hvordan får han den i balanse uten å helle ut noe?", los: ["Vanlig salatdressing har **3 deler olje til 1 del syre**.", "Han har 3 ss eddik. Da trengs 3 · 3 = 9 ss olje. Han har 2 og må ha i 7 til.", "Det blir 12 ss dressing. Oppskriften på neste side bruker 4 ss til fire, så nå har han nok til tolv.", "1 ts honning per 4 ss runder av det sure: 3 ts. En klype salt løfter resten."], navn: "Eksempel: reddet dressing" },
    { rad: [{ f: profil([1, 0, 5, 1, 0], "før", "Smaksprofil før: surt 5, salt 1, bittert 1"), t: "Sanders første forsøk." }, { f: profil([3, 2, 3, 1, 1], "etter", "Smaksprofil etter: salt 3, søtt 2, surt 3, bittert 1, umami 1"), t: "Etter olje, honning og salt." }] },
    `En slik tegning kalles en **smaksprofil**. Du gir hver grunnsmak et tall fra 0 til 5. Da ser du med en gang hvor det er et hull. Den virker best når du tegner den *før* du begynner å rette.

### Slik smaker du til

1. Bruk en ren skje hver gang. Skjea du har hatt i munnen, skal ikke ned i gryta igjen.
2. La maten kjølne litt. Er den kokvarm, kjenner du mest at den er varm.
3. Bestem deg for *én* ting som mangler, og ha i **litt**.
4. Rør, vent et halvt minutt, og smak på nytt. Skriv ned hva du hadde i, så får du det til neste gang også.`,
    { feil: "Mange tror at en rå potet i gryta suger til seg saltet når suppa er for salt.", rett: "Poteten suger til seg salt *vann*, ikke bare salt. Suppa som er igjen, er omtrent like salt som før. Det som hjelper, er å spe med vann og ha i mer grønnsaker, linser eller usaltet kraft." },
    { gjor: "Hell opp fire små glass med vann og litt sitronsaft: 1 dl vann og 1 ss sitronsaft i hvert. La det første være som det er. Ha 1 ts sukker i det andre, en liten klype salt i det tredje, og begge deler i det fjerde. Smak med ren skje. Hvilket er surest? Mengden sitron er lik i alle fire, så det er bare det du *kjenner*, som har endret seg.", navn: "Lur tunga" },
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
    { f: F.oppskrift({ tittel: "Frøknekkebrød", porsjoner: 24, enhet: "stk.", tid: "15 min + 1 time i ovnen", ovn: "160 °C varmluft", voksen: "ved ovnen", bilde: F.mat("knekkebrod", { b: 150, alt: "Et knekkebrød" }), ting: [[3, "dl", "sammalt hvetemel"], [3, "dl", "havregryn"], [2, "dl", "solsikkefrø"], [1, "dl", "linfrø"], [1, "dl", "sesamfrø"], [1, "ts", "salt"], [5.5, "dl", "vann"]], utstyr: ["bolle", "to stekebrett", "bakepapir", "slikkepott"], steg: ["Sett ovnen på 160 grader. Bland alt det tørre, rør inn vannet, og vent i 10 minutter. Røra blir tykk som grøt.", "Bre røra *tynt* utover to brett med bakepapir. Legg gjerne et bakepapir oppå, og jevn ut med hendene.", "Stek begge brettene i 10 minutter. Ta dem ut, og del opp med pizzahjul i 12 ruter på hvert brett.", "Stek videre i 45–55 minutter. Bytt plass på brettene halvveis, og slipp ut dampen.", "Slå av ovnen, og la dem tørke med døra på gløtt til de er helt kalde. Oppbevar dem i tett boks."], tips: "Til Kaia: bytt melet med mer glutenfrie havregryn. Sesam er et allergen. Bruk solsikkefrø i stedet hvis noen ikke tåler det." }) },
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
