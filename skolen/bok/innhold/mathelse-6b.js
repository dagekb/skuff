/* Mat og helse 6, kapittel 2 «Kassaboka» (torsdag 3. september 2026). Rammen, folkene, datoene og sporene står øverst i mathelse-6.js.
   Tenkte priser som brukes i hele boka: hvetemel 2 kg 24 kr · melk 1 liter 22 kr · smør 500 g 60 kr · sukker 1 kg 20 kr · gjær 5 kr pakka · egg 4 kr · kikerter og hakkede tomater 12 kr boksen
   gulrøtter 25 kr kiloen · løk 20 kr kiloen (3 kr for én) · ris 30 kr kiloen · rapsolje 40 kr literen. Én hvetebolle koster 2,25 kr i råvarer (54 kr for 24). */
{
const { S, P, C, E, R, G, TX, strek, pil, fig, inn, seri, ovnsbok, tavle, linjer, O, HAND, tidslist } = BOKER["mathelse-6"].v;
// Ruteark på skjermen: regnearket til Yosef. rader: liste med lister, mark: [kolonne, rad] som er markert
const ark = (rader, { bredder, mark, alt = "Regneark", maks } = {}) => { const bb = bredder, W = 40 + bb.reduce((a, x) => a + x, 0), h = 34, H = h * (rader.length + 1); let u = R(0, 0, W, H, "#fff", 4, 2.2, "#7d8697") + R(0, 0, W, h, "#e6ebf2", 4, 0) + R(0, 0, 40, H, "#e6ebf2", 4, 0); let x = 40; bb.forEach((w, i) => { u += TX(x + w / 2, 23, "ABCDEFG"[i], { s: 16 }) + strek(`M${x} 0V${H}`, "#c3cbd8", 1.4); rader.forEach((r, j) => { const y = h * (j + 1), v = String(r[i] ?? ""), tal = /^[\d,.–]+$/.test(v); if (mark && mark[0] === i && mark[1] === j) u += R(x + 1, y + 1, w - 2, h - 2, "#fff3c4", 0, 3, "#1f7a4c"); u += TX(tal ? x + w - 10 : x + 10, y + 23, v, { s: 16, a: tal ? "end" : "start", v: j ? 500 : 700 }); }); x += w; }); rader.forEach((_, j) => { u += strek(`M0 ${h * (j + 1)}H${W}`, "#c3cbd8", 1.4) + TX(20, h * (j + 1) + 23, j + 1, { s: 15, v: 500 }); }); return fig(W, H, u, alt, maks || W); };
// Hvor pengene for en skolebolle går. deler: [navn, kr, farge]
const krone = (deler, sum) => { const b = 600, px = (b - 40) / sum; let x = 20; return fig(b, 132, R(0, 0, b, 132, "#fdf3e2", 10, 0) + TX(20, 28, `Én skolebolle koster ${tall(sum)} kroner`, { s: 17, a: "start" }) + deler.map(([n, k, f], i) => { const w = k * px, u = R(x, 42, w, 44, f, 3, 2.2) + (w > 54 ? TX(x + w / 2, 70, tall(k) + " kr", { s: 15.5 }) : "") + TX(Math.max(x + w / 2, 62), 106 + (i % 2 && w < 110 ? 18 : 0), n + (w > 54 ? "" : ` ${tall(k)} kr`), { s: 14.5, v: 500 }); x += w; return u; }).join(""), "Stolpe delt i råvarer, strøm og emballasje, og overskudd.", 600); };

(BOKER["mathelse-6"].mer = BOKER["mathelse-6"].mer || []).push(() => [
/* ================= 2 KASSABOKA ================= */
{ navn: "Kassaboka", laer: ["regne om en oppskrift til flere eller færre", "bruke enhetspris og porsjonspris når du handler", "lage god mat for lite penger", "planlegge så lite blir kastet, og bruke opp det som blir til overs"],
  inn: [
    `Under disken i Hjørnebakeriet ligger tre tykke bøker med grønn rygg. På den øverste står det *Kassabok 1996*. Hver kveld har bakeren skrevet hva han solgte, og hver måned hva han kjøpte inn.

Yosef setter seg på en melsekk og begynner å lese. Etter ti minutter har han glemt at de andre er der.`,
    { tab: [["Januar til september", "Solgt for"], ["1994", "1 090 000 kr"], ["1995", "1 130 000 kr"], ["1996", "1 160 000 kr"]], t: "Fra kassaboka." },
    `– Han solgte *mer* det siste året, sier Yosef. – Ikke mindre.

Bastian har hatt mest tro på teori A: at ingen kjøpte noe, og at pengene tok slutt. Han leser tallene to ganger. Så går han fram til tavla og streker over den selv.`,
    { f: tavle("ABC"), t: "Torsdag 3. september." }
  ],
  del: [
  { navn: "Fra fire til hundre", ferd: ["mh6-porsjoner"], km: "KM13626", antall: [1, 1, 2, 1, 2], inn: [
    `Oppskriften på hveteboller gir 24. Klassen vil ha 96. Den er skrevet til et vanlig kjøkken, og de skal bruke et bakeri.

Å regne om en oppskrift er enkelt når du vet hva du skal gange med:

> Hvor mange vi *vil* ha, delt på hvor mange oppskriften *gir*.

96 : 24 = 4. Alle mengdene ganges med 4.`,
    { tab: [["Ingrediens", "12 stk. (halv)", "24 stk.", "96 stk. (ganger 4)"], ["hvetemel", "500 g", "1 kg", "4 kg"], ["melk", "3 dl", "6 dl", "2,4 liter"], ["smør", "75 g", "150 g", "600 g"], ["sukker", "¾ dl", "1 ½ dl", "6 dl"], ["gjær", "½ pk.", "1 pk.", "4 pk."], ["kardemomme", "1 ts", "2 ts", "8 ts"], ["salt", "¼ ts", "½ ts", "2 ts"]], t: "Tre størrelser av samme deig." },
    `Det som må være likt hele veien, er **forholdet** mellom ingrediensene. I alle tre kolonnene er det 6 dl melk for hvert kilo mel. Derfor kjennes deigen lik ut, enten den ligger i en bolle eller i en eltemaskin.

### Når du ikke går opp i et helt tall

Fra 4 til 6 personer: 6 : 4 = 1 ½. Å gange med 1 ½ er å ta **tallet og halvparten til**. 4 dl blir 4 + 2 = 6 dl.

Er du alene, deler du på fire. Skal dere være sju, og oppskriften er til fire, er det greit å lage til åtte og ha en porsjon igjen til matboksen.`,
    { eks: "Pizzasnurrene på neste side blir 16. Klassen vil prøvebake 24. Hvor mye trenger de?", los: ["24 : 16 = 1 ½. Alt skal ganges med 1 ½.", "Mel: 7 dl + 3 ½ dl = **10 ½ dl**. Vann: 3 + 1 ½ = **4 ½ dl**.", "Olje: 2 + 1 = **3 ss**. Gjær: ½ pakke + ¼ pakke = **¾ pakke**.", "Ovnen skal fortsatt ha 225 grader, og snurrene skal fortsatt steke i 12–15 minutter."], navn: "Eksempel: ganger halvannen" },
    { feil: "Mange tror at alt skal ganges når oppskriften blir større, også tida og temperaturen.", rett: "En bolle vet ikke hvor mange boller som ligger ved siden av. Temperaturen er den samme, og steketida er den samme så lenge bitene er like store. Men en stor gryte bruker lengre tid på å *koke opp*, og flere brett bruker lengre tid etter hverandre." },
    `### Det som ikke lar seg halvere så lett

- **Et halvt egg:** Visp egget, og mål opp halvparten. Det er omtrent 2 ss.
- **Salt og sterkt krydder:** Ta litt mindre enn du regner deg til når du ganger mye opp. Smak, og ha i mer. Det går ikke an å ta det ut igjen.
- **Små skjeer:** 3 ts er 1 ss. Da er 8 ts kardemomme 2 ss og 2 ts. Det er mye lettere å måle.`,
    { rad: [{ f: F.skjemaal(["1 ss", "1 ts", "1 krm"]), t: "15 ml, 5 ml og 1 ml." }, { f: F.maalebeger({ dl: 6, stor: true, farge: "#fffdf6" }), t: "6 dl melk." }, { f: F.kjokkenvekt({ g: 1000, ting: "mel" }), t: "1000 g er 1 kg." }] },
    O({ tittel: "Pizzasnurrer", porsjoner: 16, enhet: "snurrer", tid: "1 ¾ time", ovn: "225 grader", voksen: "ved ovnen", bilde: F.rett("pizza"), ting: [[7, "dl", "hvetemel (gjerne litt sammalt)"], [0.5, "ts", "salt"], [0.5, "pk.", "gjær"], [3, "dl", "lunkent vann"], [2, "ss", "rapsolje"], "Fyll", [2, "dl", "tykk tomatsaus"], [2, "ts", "tørket oregano"], [3, "dl", "revet ost"]], utstyr: ["bolle", "kjevle", "slikkepott", "brødkniv", "stekebrett", "bakepapir"], steg: ["Rør gjæren ut i vannet. Ha i olje, salt og mel, og elt i 10 minutter.", "La deigen heve under et håndkle i 45 minutter.", "Kjevle deigen til en firkant på 30 x 45 cm på litt mel.", "Smør tynt med saus, helt ut i kantene. Dryss på oregano og ost.", "Rull sammen fra langsiden. Skjær rullen i 16 skiver med brødkniven, uten å presse.", "Legg snurrene på brettet med litt avstand. Etterhev i 15 minutter. Sett ovnen på 225 grader.", "Stek midt i ovnen i 12–15 minutter."], tips: "Vanja lager fire av dem uten ost, med paprika og oliven. De stekes på eget brett og merkes." }),
    `**Snurrene åpner seg?** Da var det for mye saus, eller rullen var for løs. **Rå i midten?** Skivene var for tykke. De bør være knapt 3 cm.

### La et regneark gjøre jobben

Yosef vil slippe å regne alt på nytt hver gang noen ombestemmer seg. Han skriver oppskriften i et regneark og lar cellen B1 være antallet de vil ha.`,
    { f: ark([["Antall boller", "96", ""], ["Ingrediens", "Til 24", "Til oss"], ["hvetemel (g)", "1000", "4000"], ["melk (dl)", "6", "24"], ["smør (g)", "150", "600"], ["egg til pensling", "1", "4"]], { bredder: [170, 100, 110], mark: [2, 2], alt: "Regneark med oppskriften til 24 og til 96 boller", maks: 440 }), t: "I den gule ruta, C3, står formelen =B3*B$1/24." },
    `Formelen sier: Ta mengden til 24, gang med antallet vi vil ha, og del på 24. Endrer han 96 til 60, regner arket ut hele handlelista på nytt. Dollartegnet betyr at formelen alltid skal hente tallet i rad 1, også når den kopieres nedover.`,
    O({ tittel: "Skoleboller", porsjoner: 24, enhet: "boller", tid: "2 ¼ time", ovn: "225 grader", voksen: "ved ovnen", bilde: F.rett("hveteboller"), ting: [[1, "kg", "hvetemel"], [6, "dl", "lunken melk"], [150, "g", "smeltet smør"], [1.5, "dl", "sukker"], [1, "pk.", "gjær"], [2, "ts", "kardemomme"], [0.5, "ts", "salt"], "I midten og oppå", ["", "", "vaniljekrem (se 1D)"], [1, "", "egg til pensling"], [3, "dl", "melis"], [1, "dl", "kokosmasse"]], utstyr: ["stor bolle eller eltemaskin", "vekt", "to stekebrett", "bakepapir", "pensel", "spiseskje"], steg: ["Rør gjæren ut i melken. Ha i mel, sukker, kardemomme og salt. Elt i 5 minutter, ha i smøret, og elt i 5 minutter til.", "La deigen heve i 45–60 minutter, til den er dobbelt så stor.", "Del deigen i to, så i fire, og hver del i seks. Trill 24 boller, og legg 12 på hvert brett.", "Etterhev i 20–30 minutter. Sett ovnen på 225 grader.", "Trykk en grop i hver bolle med to fingre, og legg 1 ss vaniljekrem i den. Pensle kanten med egg.", "Stek ett brett om gangen midt i ovnen i 8–10 minutter.", "Avkjøl. Rør melis med litt vann til tykk glasur, smør den rundt kremen, og dypp i kokos."], tips: "Vil du ha vanlige boller, hopper du over kremen og steker i 6–10 minutter. Uten melk: havredrikk og margarin uten melk." }),
    { snakk: "Del i to, så i fire, så i seks. Hvorfor er det lettere å få like store boller på den måten enn å klype av én og én?" }
  ], oppg: [
    { grad: 1, sp: "En oppskrift er til fire. Hva ganger du med når dere er a) åtte b) to c) seks?", svar: "a) 2 b) ½ c) 1 ½" },
    { grad: 2, sp: "Hjørnesuppa til fire har 3 dl linser og 1 liter vann. Hvor mye trengs til 40 porsjoner?", svar: "40 : 4 = 10. Det blir 30 dl (3 liter) linser og 10 liter vann." },
    { grad: 4, sp: "Klassen vil ha 60 skoleboller. a) Hva skal de gange med? b) Hvor mye mel, melk og gjær trenger de? c) Hvor mange brett trenger de, når det er 12 på hvert?", linjer: 3, svar: "a) 60 : 24 = 2 ½. b) 2 ½ kg mel, 15 dl (1 ½ liter) melk og 2 ½ pakke gjær. c) 60 : 12 = 5 brett." },
    { grad: 5, sp: "Bastian steker 96 boller i Bjørnen. Han har plass til tre brett om gangen, og hver omgang tar 10 minutter pluss 3 minutter til å bytte. Det er 12 boller på brettet. Hvor lang tid bruker han, fra det første brettet går inn til det siste er ute?", linjer: 3, svar: "96 : 12 = 8 brett. 8 brett med 3 om gangen er tre omganger (3 + 3 + 2). 3 · 10 minutter = 30 minutter, og to bytter på 3 minutter = 6 minutter. Til sammen 36 minutter." }
  ] },
  { navn: "Hva koster en bolle?", ferd: ["mh6-pris"], km: "KM13626 KM13631", antall: [1, 2, 1, 2, 1], inn: [
    `På lørdagen må alt ha en pris. Setter de den for høyt, går folk forbi. Setter de den for lavt, taper klassen penger på hver eneste bolle.

– Hva koster en skolebolle å lage? spør Frøydis.

Gjettene går fra 50 øre til 12 kroner. Ingen vet det. Så de regner.

### Betal bare for det du bruker

En pose hvetemel på 2 kg koster 24 kroner. Men de bruker bare 1 kg til 24 boller, og da koster melet i bollene 12 kroner. Resten av posen har de fortsatt.

Prisen for én kilo eller én liter kalles **enhetsprisen**. Den står med små tall på hyllelappen i butikken. Når du har den, er resten ganging.`,
    { rad: [{ f: F.prislapp({ navn: "Hvetemel", pris: 24, mengde: "2 kg", enhetspris: "12,00 kr per kg" }), t: "Stor pose." }, { f: F.prislapp({ navn: "Hvetemel", pris: 16, mengde: "1 kg", enhetspris: "16,00 kr per kg" }), t: "Liten pose." }] },
    { eks: "Hva koster råvarene til 24 hveteboller? Bruk de tenkte prisene.", los: ["1 kg mel à 12 kr: 12,00 kr. 6 dl melk à 22 kr literen: 0,6 · 22 = 13,20 kr.", "150 g smør à 120 kr kiloen: 0,15 · 120 = 18,00 kr. 135 g sukker à 20 kr kiloen: 2,70 kr.", "Gjær 5,00 kr og kardemomme 3,00 kr. Saltet koster nesten ingenting.", "Sum: 12,00 + 13,20 + 18,00 + 2,70 + 5,00 + 3,00 = 53,90, altså omtrent **54 kr**.", "Per bolle: 54 : 24 = **2,25 kr**. Kremen, melisen og kokosen koster omtrent 1,50 kr til. En skolebolle koster 3,75 kr i råvarer."], navn: "Eksempel: råvarene i en bolle" },
    `Det er *porsjonsprisen*: det maten koster for én person. Du finner den alltid på samme måte. Legg sammen det du har brukt, og del på hvor mange det ble til.

### Hvorfor koster den mer i butikken?

På et bakeri skal bollen også betale for strøm, husleie, papirposer, eltemaskin og lønna til dem som sto opp klokka tre. Klassen har lånt huset gratis og jobber uten lønn. De setter prisen til 15 kroner, og overskuddet går til leirskolen.`,
    { f: krone([["råvarer", 3.75, "#f3b08e"], ["strøm og poser", 1.25, "#f7d9a4"], ["til leirskolen", 10, "#cfe8c6"]], 15), t: "Tenkte tall." },
    `### God mat for lite

Skal du lage middag for lite penger, hjelper det lite å jage etter de billigste pølsene. Mye bedre er det å velge råvarer som *er* billige:

- **Belgvekster**, som linser, bønner og kikerter, gir mye protein for få kroner og holder i årevis i skapet.
- **Det som er i sesong**, har både best smak og lavest pris. I september og oktober er det gulrøtter, kål, epler, poteter og kålrot.
- **Frosne grønnsaker og frosne bær** er like gode næringskilder som ferske, og du kan bruke bare litt.
- **Hele poteter og hele gulrøtter** koster mindre enn skrellede og kuttede.`,
    { f: F.bilde("sesong", { navn: true, maks: 430 }), t: "Sesongene i Norge. Oktober er en god måned for ei gryte." },
    O({ tittel: "Kikertgryte med ris", porsjoner: 4, tid: "35 min", voksen: "med kniven og ved komfyren", bilde: F.rett("karri"), ting: [[1, "", "løk"], [2, "", "fedd hvitløk"], [3, "", "gulrøtter"], [1, "ss", "rapsolje"], [2, "ts", "malt spisskummen"], [1, "ts", "malt koriander"], [2, "", "bokser kikerter (400 g i hver)"], [1, "", "boks hakkede tomater (400 g)"], [1, "dl", "vann"], [0.5, "ts", "salt"], "Til", [3, "dl", "ris"], [6, "dl", "vann"]], utstyr: ["gryte", "kjele med lokk", "skjærefjøl", "kniv", "dørslag", "sleiv"], steg: ["Hakk løk og hvitløk. Skjær gulrøttene i tynne skiver.", "Skyll risen. Kok den opp i 6 dl vann, og la den stå på svak varme under lokk i omtrent 20 minutter.", "Fres løken i oljen i 5 minutter. Ha i hvitløk og krydder, og rør i et halvt minutt.", "Ha i gulrøtter, tomater, vann og salt. La det småkoke i 10 minutter.", "Skyll kikertene i dørslaget, og ha dem i. Kok i 5 minutter til.", "Smak til, og server med risen."], tips: "Er noen skeptiske til kikerter, moser du halvparten med en gaffel. Da blir sausen tykk, og bitene færre." }),
    { eks: "Hva koster kikertgryta per person?", los: ["Kikerter 2 · 12 = 24,00. Tomater 12,00. Løk 3,00. Hvitløk 1,00.", "Gulrøtter: tre veier omtrent 300 g. 0,3 · 25 = 7,50.", "Ris: 3 dl veier 240 g. 0,24 · 30 = 7,20. Olje og krydder omtrent 2,60.", "Sum: 57,30 kr. Per person: 57,30 : 4 = **14,33 kr**, altså litt over 14 kroner."], navn: "Eksempel: porsjonspris" },
    `### Tilbud som ikke er det

«3 for 2» er bare billig hvis du bruker alle tre. «Spar 20 %» sier ingenting om en annen pakke er enda rimeligere. To spørsmål avslører det meste: *Hva er enhetsprisen? Hadde jeg tenkt å kjøpe det?*

Skriv handleliste, og sjekk kjøleskapet før du går. Spis noe først. Er du sulten, havner det nesten alltid mer i kurven.`,
    `### Noe rart i innkjøpene

– Kom og se, sier Yosef. Han har bladd om til innkjøpene i kassaboka og tegnet dem av.`,
    { f: linjer({ x: ["jan", "feb", "mars", "april", "mai", "juni", "juli", "aug", "sept"], maks: 40, steg: 10, tittel: "Innkjøp i 1996", y: "antall", serier: [{ navn: "sekker med mel", farge: "#b5651d", d: [36, 36, 34, 30, 25, 19, 5, 21, 12], ved: 2, dy: -14 }, { navn: "kasser med kokos, mandler og poteter", farge: "#2f6fb5", d: [4, 4, 6, 10, 15, 20, 5, 19, 28], ved: 5, dy: 34 }], alt: "Linjediagram. Melinnkjøpene faller fra 36 sekker i januar til 12 i september. Kokos, mandler og poteter stiger fra 4 til 28 kasser.", maks: 640 }), stor: true, t: "I juli var det fellesferie, og bakeriet var stengt i tre uker." },
    `– Han solgte like mye som før, men han brukte mindre og mindre mel, sier Yosef. – Hva solgte han da?

Svaret står i kassaboka. I januar: brød, rundstykker, wienerbrød. I september: kokosmakroner, mandelkaker, potetlomper han kjøpte ferdige. Noen har ringet rundt ordet *mel* på side 212, så hardt at blyanten har gått gjennom papiret.`,
    { tenk: "Finn to mulige grunner til at en baker bruker stadig mindre mel, men selger like mye. Hvordan kunne du undersøkt om de stemmer?", linjer: 3, svar: "For eksempel: Melet ble dyrere (se på prisene i kassaboka), kundene ville heller ha kaker (spør noen som handlet der), eller det var noe med melet han ikke ville ha i bakeriet. En god forklaring må passe med alt de har funnet." }
  ], oppg: [
    { grad: 1, sp: "En pose ris på 1 kg koster 30 kroner. Hva koster 200 g av den?", svar: "200 g er en femdel av 1 kg. 30 : 5 = 6 kroner." },
    { grad: 3, sp: "To slags havregryn (tenkte priser): 750 g til 18 kr eller 1,5 kg til 30 kr. a) Hva er kiloprisen på hver? b) Når kan det være lurt å kjøpe den som er dyrest per kilo?", linjer: 3, svar: "a) 18 : 0,75 = 24 kr og 30 : 1,5 = 20 kr. b) Når du trenger lite, har dårlig plass, eller ikke rekker å bruke opp den store." },
    { grad: 4, sp: "Se på linjediagrammet. a) Hvor mange færre sekker mel kjøpte bakeren i september enn i januar? b) Hvorfor kan vi ikke bruke juli til å si noe om utviklingen?", svar: "a) 36 − 12 = 24 sekker færre. b) Bakeriet var stengt i tre uker, så tallene er lave av en annen grunn." },
    { grad: 5, sp: "Dere har 160 kroner til middag for åtte. Lag en rett med minst én belgvekst og to grønnsaker som er i sesong nå. Skriv handleliste med tenkte priser, og regn ut porsjonsprisen.", linjer: 8, svar: "Porsjonsprisen kan være høyst 160 : 8 = 20 kr. Et godt svar har riktige mengder til åtte, regner bare med det som blir brukt, og kommer under 160 kr. Kikertgryta til åtte koster for eksempel omtrent 115 kr." }
  ] },
  { navn: "Det som blir til overs", ferd: ["mh6-matsvinn"], km: "KM13631", antall: [1, 2, 1, 2, 1], inn: [
    `Innerst i kassaboka ligger et ark som er brettet mange ganger. Det er skrevet for hånd, med melfingre.`,
    { f: ovnsbok("Til den som stenger om kvelden", ["Et brød kastes aldri. Det er fire dager til:", "Dag 1: skiver.   Dag 2: ristet brød.", "Dag 3: arme riddere eller krutonger.", "Dag 4: rasp.   Rasp varer til jul."], { bok: "Huskelapp nr. 4", b: 620 }), stor: true },
    `Bakeren hadde regnet på det. Kastet han fem brød om dagen, var det over 1500 i året. Alt arbeidet, alt melet og all strømmen gikk rett i søpla.

### 73 kilo

I 2024 ble det kastet omtrent **73 kilo mat per person** i Norge. Dette er **matsvinn**: mat som *kunne* vært spist. Skrell, bein og kaffegrut er **matavfall**, for det kan ikke spises.`,
    { f: F.bilde("matsvinn", { navn: true }), stor: true, t: "Tall fra 2024. De fire delene er de største. I tillegg kommer blant annet restauranter og kantiner." },
    `Omtrent halvparten kastes hjemme hos folk. Der er det mest **middagsrester, brød, frukt og grønnsaker**. Det gode med det er at vi kan gjøre noe med det selv.

Hvorfor betyr det noe? Fordi maten har brukt jord, vann, strøm, arbeid og penger på å bli til. Kaster du den, var alt det forgjeves. Hiver du en pose salat til 24 kroner hver uke, er det 1248 kroner i året.

### Mål opp før du koker

Mange rester kommer av at vi lager for mye. Regn per person:

- **Ris:** ¾ dl tørr ris
- **Pasta:** 80–100 g tørr pasta
- **Poteter:** 2–3 middels store
- **Suppe som middag:** 3–4 dl`,
    { eks: "Vi blir fem til middag. Hvor mye ris og hvor mye vann trengs?", los: ["Ris: 5 · ¾ dl = 3 ¾ dl. Vi runder av til **4 dl**.", "Risen skal ha dobbelt så mye vann: 2 · 4 dl = **8 dl**."], navn: "Eksempel: passe med ris" },
    `### To slags datoer

**Best før** handler om *kvalitet*. Maten kan være fin lenge etterpå, hvis den har vært lagret riktig. Se, lukt og smak. **Siste forbruksdag** handler om *trygghet*. Den står på rått kjøtt, rå fisk og kjøttdeig, og etter den dagen skal maten ikke spises, uansett hvordan den lukter.`,
    { rad: [{ f: F.vare({ navn: "Fjellro yoghurt", bilde: "yoghurtnaturell", slag: "beger", farge: "#3f7fb5", vekt: "500 g", dato: ["Best før", "28.09.2026"], side: "foran" }), t: "Best før: Se, lukt og smak." }, { f: F.vare({ navn: "Kjøttdeig", bilde: "kjottdeig", slag: "eske", farge: "#a8362b", vekt: "400 g", dato: ["Siste forbruksdag", "05.09.2026"], side: "foran" }), t: "Siste forbruksdag: Frys den i tide, eller kast den." }] },
    `### Hvor maten liker seg

- Brød: i brødboks de første dagene, så i **fryseren**. I kjøleskapet blir det fortere tørt.
- Poteter: mørkt og kjølig. I lys blir de grønne, og det grønne skal skjæres bort.
- Tomater og bananer: utenfor kjøleskapet.
- Epler for seg selv. De slipper ut en gass som får andre frukter til å modne fortere.
- Slappe gulrøtter og salat: en halv time i **iskaldt vann**. De suger til seg vannet og blir sprø igjen.`,
    { gjor: "**Du trenger:** to like slappe gulrøtter, et glass med iskaldt vann og en time.\n\n1. Kutt bort en tynn skive nederst på den ene, og sett den i vannet i kjøleskapet. La den andre ligge på benken.\n2. Prøv å bøye begge etter en time.\n3. Smak. Hører du forskjellen?\n\n**Hvorfor?** Gulroten er slapp fordi den har mistet vann. Cellene suger til seg nytt vann og blir stramme, som en sykkelslange med luft.", navn: "Forsøk: slapp gulrot" },
    `### Dag 3

Frøydis har spart loffen fra ovnskartet, og hun har med to brød fra i forgårs. Tørt brød er faktisk *bedre* enn ferskt her, for det suger til seg eggemelken uten å gå i oppløsning.`,
    O({ tittel: "Arme riddere", porsjoner: 4, tid: "20 min", voksen: "ved komfyren", bilde: F.mat("loff", { b: 130 }), ting: [[8, "", "skiver tørt brød"], [2, "", "egg"], [2.5, "dl", "melk"], [1, "ts", "kanel"], [1, "ss", "sukker"], [2, "ss", "smør til steking"], "Til", [4, "dl", "bær eller eplebiter"]], utstyr: ["dyp tallerken", "gaffel", "stekepanne", "stekespade"], steg: ["Visp egg, melk, kanel og sukker i den dype tallerkenen.", "Varm panna på middels varme. Smelt litt smør.", "Legg to skiver i eggemelken. Snu dem, så de blir våte tvers gjennom.", "Stek i 2–3 minutter på hver side, til de er gyllenbrune.", "Fortsett med resten. Ha litt nytt smør i panna for hver omgang.", "Server med bær eller epler."], tips: "Uten sukker og kanel, men med en klype salt og litt ost, blir det lunsj i stedet for dessert. Uten melk: havredrikk. Uten hvete: glutenfritt brød." }),
    `**Våt i midten?** Da var panna for varm, og utsiden ble ferdig før innsiden. Skru ned.`,
    O({ tittel: "Krutonger og rasp", porsjoner: 5, enhet: "dl", tid: "25 min", ovn: "175 grader", voksen: "ved ovnen", bilde: F.mat("grovbrod", { b: 130 }), ting: [[4, "", "skiver tørt brød"], [1, "ss", "rapsolje"], [0.5, "ts", "tørket timian"], [1, "krm", "salt"]], utstyr: ["brødkniv", "bolle", "stekebrett", "bakepapir", "kjevle og brødpose"], steg: ["Sett ovnen på 175 grader.", "Skjær skivene i terninger på 1–2 cm.", "Vend dem i olje, timian og salt. Spre dem på brettet.", "Stek i 12–15 minutter. Rør én gang. De skal være sprø tvers igjennom.", "Avkjøl helt. Da er krutongene klare til suppe og salat.", "**Rasp:** Bruk ingen olje. Ha de tørre bitene i en pose, og rull over med kjevlet til fine smuler."], tips: "Raspen holder i måneder i en tett boks, for det er ikke vann i den. Den blir skorpe på fiskepinnene i kapittel 5." }),
    { gjor: "Vei maten som kastes hjemme eller på skolen, i en uke.\n\n1. Ha en egen bolle for mat som *kunne* vært spist. Vei den hver kveld, og skriv ned hva det var.\n2. Finn det det er mest av etter en uke.\n3. Velg **ett** tiltak, for eksempel mindre porsjoner først eller en egen hylle for det som må spises.\n4. Vei på nytt i en uke, og sammenlign.\n\n**Husk:** Ingen skal ha skylda. Dere leter etter noe som virker.", navn: "Undersøkelse: svinnuka" },
    { visste: "Vikinger og bønder i Norge kunne ikke la brød bli gammelt og mykt, for de hadde ikke gjærbrød. De bakte tynt, tørt flatbrød, som holdt i måneder. Brød som må spises på fire dager, ble ikke vanlig her før rundt år 1900." }
  ], oppg: [
    { grad: 1, sp: "Er dette matsvinn eller matavfall? a) skallet på et egg b) en halv tallerken spagetti c) et eple med en brun flekk d) kaffegrut", svar: "a) matavfall b) matsvinn c) matsvinn (flekken kan skjæres bort) d) matavfall" },
    { grad: 3, sp: "En kantine lager 60 porsjoner pasta med 100 g tørr pasta til hver. Hver dag blir det til overs 1,5 kg tørr pasta, regnet om. a) Hvor mye pasta lager de? b) Hvor mye bør de lage per porsjon neste gang?", linjer: 3, svar: "a) 60 · 100 g = 6 kg. b) Det spises 6 − 1,5 = 4,5 kg. 4500 g : 60 = 75 g per porsjon. De kan prøve 80 g, så det er nok til alle." },
    { grad: 4, sp: "Lag en plan for et helt brød på 16 skiver når du bor alene og spiser 3 skiver om dagen. Ingenting skal kastes.", linjer: 4, svar: "For eksempel: Frys 8 skiver med en gang, og ta ut etter behov. Spis 3 skiver dag 1, 3 på dag 2 og 2 ristede på dag 3. Ta så ut 3 skiver om dagen fra fryseren. Blir noe tørt, lager du arme riddere eller krutonger. Alle planer som bruker opp 16 skiver, og der brødet ikke rekker å mugne, er riktige." },
    { grad: 5, sp: "«Det går ikke an å slutte å kaste mat, for butikkene kaster jo mest.» Bruk tallene i figuren, og skriv et svar.", linjer: 4, svar: "Påstanden stemmer ikke. Butikkene sto for omtrent 7 kg per person i 2024, mens 35 kg ble kastet hjemme. Det er fem ganger så mye. Butikkene må gjøre sin del, men det som monner mest, er det vi gjør hjemme." }
  ] }
  ],
  sam: ["Gang med **antallet dere vil ha, delt på antallet oppskriften gir**. Forholdet mellom ingrediensene skal være likt.", "Temperaturen ganges aldri. Steketida er den samme når bitene er like store.", "**Enhetsprisen** er prisen for én kilo eller liter. **Porsjonsprisen** er det maten koster for én person.", "Belgvekster, sesongvarer og hele råvarer gir mye god mat for lite penger.", "**Matsvinn** er mat som kunne vært spist: omtrent 73 kg per person i 2024, og nesten halvparten av det hjemme.", "**Best før** er kvalitet. **Siste forbruksdag** er trygghet.", "Brød, rester og slappe grønnsaker kan bli til nye måltider."] }
]);
}
