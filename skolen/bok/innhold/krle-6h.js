/* KRLE 6, kapittel 8: barndom, familie og samliv, og retten til å bestemme selv. Historien om bussen er diktet opp og nevner med vilje ingen religion. */
{
BOKER["krle-6"].mer = [...(BOKER["krle-6"].mer || []), () => {
const { S, FA, HAND, G, P, L, C, E, R, TX, TL, toning, fig, scene, slump, mork, kropp, byste, muren, hage, kortrad, sti, gren, sky, tomat, toBlad, tre } = BOKER["krle-6"].v();
// Innbydelsen til bryllupet
const innby = () => fig(420, 300, `<g transform="rotate(-2 210 150)">` + R(20, 18, 380, 262, "#fff4d6", 10, 2.6) + R(32, 30, 356, 238, "none", 7, 3, "#c9463a") + [[32, 30], [388, 30], [32, 268], [388, 268]].map(([x, y]) => [0, 60, 120, 180, 240, 300].map(v => `<g transform="translate(${x} ${y}) rotate(${v})">` + E(0, -10, 6, 10, "#e08a3c") + "</g>").join("") + C(x, y, 6, "#c9463a")).join("") + G(210, 84, 1.1, P("M-13 0Q0 13 13 0Q10 13 0 13Q-10 13 -13 0Z", "#b9812a") + P("M0 -2C-8 -12 -3 -20 0 -28C4 -20 8 -12 0 -2Z", "#e9a92e")) + TL(210, 132, ["Priya og Arun", "skal gifte seg"], { s: 27, h: HAND, v: 700, lh: 32 }) + TL(210, 204, ["lørdag 24. oktober", "Alle er velkomne. Alle."], { s: 18, v: 600, lh: 27 }) + "</g>", { maks: 340, alt: "Et kort med røde rammer og oransje blomster. Det står: Priya og Arun skal gifte seg. Lørdag 24. oktober. Alle er velkomne. Alle." });
const teppe = () => { const l = [["ammamma", 130], ["thivya", 224], ["halima", 330], ["marisol", 424], ["erlend", 520], ["berit", 640], ["solveig", 728], ["janne", 836], ["eskil", 914]]; return scene(1000, 330, toning(1000, 170, "#e9a27a", "#f8e0ac") + C(840, 92, 34, "#f6c95a") + muren(0, 112, 1000, 74, 21) + R(0, 184, 1000, 146, "#c2b478") + tre(46, 206, 1.3) + [...Array(40)].map((_, i) => L(`M${(i * 71) % 1000} ${206 + (i * 37) % 118}l5 -10M${(i * 71) % 1000 + 4} ${206 + (i * 37) % 118}l4 -8`, "#a3945a", 2.4)).join("") + P("M70 236H950L986 306H34Z", "#8a5470") + L("M62 252H958M46 284H974", "#e6bd4e", 3) + l.map(([n, x]) => G(x, 214, .68, byste(n))).join("") + [180, 380, 580, 780].map((x, i) => E(x, 282, 40, 11, "#dfe5e6") + (i % 2 ? [C(x - 14, 275, 8, "#d2452f"), C(x + 2, 272, 8, "#d2452f"), C(x + 16, 276, 8, "#d2452f")].join("") : P(`M${x - 26} 280Q${x} 256 ${x + 26} 280Z`, "#f0c56a"))).join(""), { alt: "Ni av dyrkerne sitter på et teppe i kveldssola med mat foran seg. Gresset i hagen er gult og tørt." }); };
const buss = () => scene(1000, 320, toning(1000, 320, "#1f2c44", "#3d5170") + [...Array(26)].map((_, i) => C((i * 137) % 1000, (i * 53) % 110 + 8, 1.6, "#f3e9c4")).join("") + [0, 90, 170, 280, 760, 850, 930].map((x, i) => R(x, 128 - (i * 31) % 60, 74, 160, "#263650") + [0, 1, 2].map(j => R(x + 14 + (j % 2) * 26, 146 - (i * 31) % 60 + j * 30, 12, 14, (i + j) % 3 ? "#4a5d7c" : "#f0cf72")).join("")).join("") + R(0, 268, 1000, 52, "#39404c") + L("M20 296H980", "#cfc79f", 5, 'stroke-dasharray="46 34"') + R(230, 84, 540, 176, "#c9463a", 22, 3) + R(230, 196, 540, 22, "#a9362c") + R(262, 108, 92, 74, "#fbe9ae", 8) + R(366, 108, 92, 74, "#fbe9ae", 8) + R(470, 108, 92, 74, "#fbe9ae", 8) + R(574, 108, 70, 140, "#fbe9ae", 6) + L("M609 108V248", "#a9362c", 4) + R(660, 108, 100, 84, "#fbe9ae", 10) + `<clipPath id="k6buss"><rect x="262" y="108" width="92" height="74" rx="8"/></clipPath><g clip-path="url(#k6buss)">` + G(308, 172, .56, byste({ hud: "#d9a883", haar: "#4a3a2f", fris: "langt", klaer: "#6d86a3", munn: "rett" })) + "</g>" + `<clipPath id="k6sjaa"><rect x="660" y="108" width="100" height="84" rx="10"/></clipPath><g clip-path="url(#k6sjaa)">` + G(712, 176, .56, byste("halima")) + "</g>" + [[318, 262], [684, 262]].map(([x, y]) => C(x, y, 31, "#22252b") + C(x, y, 13, "#8d989b")).join("") + R(420, 90, 130, 0, "none") + P("M770 226L880 262H770Z", "#f6e3a1", 0, S, 'opacity=".5"') + R(600, 62, 150, 24, "#22252b", 5) + TX(675, 80, "ENDESTOPP", { s: 17, v: 700, f: "#f2c63e" }), { alt: "En rød buss om kvelden. Det står «Endestopp» på skiltet. En ung passasjer sitter bakerst, og Halima sitter foran rattet." });

const kap = { navn: "Fire hundre gjester", f: hage({ tid: "juli", vis: [7, 8] }), inn: [
  `Fredag 24. juli var det for varmt til å gjøre noe som helst. Folk satt på et teppe ved muren og spiste små tomater. De ble ikke større på tjue liter i døgnet, men de smakte mye.

Ammamma la et kort midt på teppet. Det var rødt og gull.

«Kusina mi skal gifte seg», sa Thivya. «Ammamma vil at dere kommer.»

«Hvem av oss?» spurte Kåre.

Ammamma sa noe på tamil og slo ut med armen. Den gikk fra parsell 1 til parsell 14.

«Er det ikke dyrt med så mange?» spurte moren til Eskil.

«Det kommer fire hundre», sa Thivya. «Dere merkes ikke.»`,
  { f: innby(), t: "Kortet. Ammamma har fått datteren til å skrive «alle» to ganger." }
], laer: ["at familier kan være ulike, både i og utenfor religionene", "hva ulike religioner og livssyn mener om familie, ekteskap og det å bli voksen", "forskjellen på arrangert ekteskap og tvang", "hvilke rettigheter barn har, og hvem som kan hjelpe"], del: [
  { navn: "Hvem hører sammen?", ferd: ["kr6-familiesyn"], km: "KM14606", antall: [1, 2, 2, 2, 2], inn: [
    `En **familie** er mennesker som hører sammen og tar vare på hverandre. På teppet ved muren satt det mange slags.

Thivya bor med foreldrene, lillebroren og ammamma i en leilighet med tre rom. Berit og Solveig er gift med hverandre. Ruth er enke. Erlend har samboer og to barn og sier at de «skal gifte seg når de får tid». Eskil bor annenhver uke hos moren og faren. Han har to tannbørster og én hagebok.`,
    { f: teppe(), t: "Kvelden 24. juli. **Hvor mange familier ser du? Kan du egentlig se det?**" },
    { f: F.bilde("familier", { navn: true, anim: false }), t: "Mer enn tre av fire barn i Norge bor sammen med begge foreldrene sine (SSB, 2026). Resten bor på mange andre måter." },
    `### Hva sier tradisjonene?
Alle de store religionene og livssynene mener at familien er viktig. I de ti bud, som både jøder og kristne bruker, står det at du skal hedre far og mor. I Koranen står det at du skal være god mot foreldrene dine og snakke vennlig til dem når de blir gamle. I hinduismen er det en del av dharma å ta seg av familien. Humanister legger vekt på at omsorg er noe vi velger å gi hverandre.

Så begynner uenigheten, og den går tvers gjennom religionene.`,
    { tab: [["Spørsmål", "Et tradisjonelt syn", "Et liberalt syn"], ["Hvem gjør hva hjemme?", "Kvinner og menn har ulike oppgaver.", "Man deler etter hva som passer."], ["Hvem kan gifte seg?", "En mann og en kvinne.", "To voksne som vil det."], ["Hvorfor?", "Slik er de gamle tekstene forstått før.", "Tekstene må forstås i den tida vi lever i."]], t: "Et **tradisjonelt** syn holder på det som har vært vanlig før. Et **liberalt** syn vil tilpasse det. Mange er et sted imellom, og begge finnes i alle religionene i denne boka." },
    `### Tre historier fra teppet
Halima ble foreslått for Yasin av en tante. «Vi møttes på kafé tre ganger, og tanten min satt ved bordet bak og lot som hun leste avisa. Den tredje gangen spurte jeg om han likte tomater. Jeg hadde sagt nei til to stykker før ham.» Når familien foreslår noen, og begge kan si nei, heter det **arrangert ekteskap**. Hun har vært gift i 22 år.

Berit og Solveig var kjærester i mange år før de kunne gifte seg. Solveig er med i Den norske kirke, og det er ikke Berit. «Vi giftet oss på rådhuset i 2010», sa Solveig. «Jeg ville helst ha gjort det i kirken. Det gikk ikke da. Sju år senere gikk det, og da ba presten for oss.»

Marisol er katolikk. «Kirken min sier at ekteskapet er for en mann og en kvinne, og at det varer hele livet», sa hun. «Jeg er skilt. Jeg går i messe likevel. Presten min sier at Gud ikke har sluttet å regne med meg.» Hun så på Berit og Solveig. «Og jeg gråt i bryllupet deres. Folk har plass til mer enn én ting i hodet.»`,
    { f: gren([["1972", ["Slutt på straff for", "forhold mellom menn"]], ["1993", ["To av samme kjønn", "kan bli partnere"]], ["2009", ["De kan gifte", "seg ved lov"]], ["2017", ["De kan gifte seg", "i Den norske kirke"]]], { b: 940 }), t: "Lover i Norge. Andre trossamfunn bestemmer selv, og mange av dem sier nei. I noen land er slike forhold fortsatt forbudt." },
    { feil: "«Det står i religionen din hvordan familien skal være, så da mener du det.»", rett: "Folk i samme religion leser de samme tekstene og lever forskjellig. **Likestilling**, som betyr at alle kjønn har de samme mulighetene, har forkjempere i alle religioner. Spør hva personen selv mener." },
    { tenk: "Marisol sier at «folk har plass til mer enn én ting i hodet». Hvilke to ting hadde hun plass til?", svar: "At kirken hennes har en regel om hvem som kan gifte seg, og at hun var glad på vegne av Berit og Solveig. Hun kan høre til i kirken uten å gjøre alt som den sier, og uten å slutte å bry seg om vennene sine." }
  ], oppg: [
    { grad: 1, sp: "Hvem på teppet passer til beskrivelsen?\na) bor annenhver uke hos moren og faren\nb) bor med besteforelder, foreldre og bror\nc) er gift med en som har et annet livssyn enn seg selv", svar: "a) Eskil b) Thivya c) Berit (og Solveig)" },
    { grad: 3, sp: "De ti bud og Koranen sier noe som ligner om foreldre. Hva? Og hva kan det bety i praksis i dag? Gi to eksempler.", linjer: 4, svar: "Begge sier at man skal vise respekt for foreldrene og være god mot dem. Eksempel: å hjelpe til hjemme, og å besøke dem når de blir gamle." },
    { grad: 4, sp: "En kirke sier nei til å vie to kvinner. En annen sier ja. Begge bruker Bibelen. Hvordan er det mulig?", linjer: 4, svar: "Eksempel: De leser den ulikt. Den ene mener at gamle regler i teksten gjelder uendret. Den andre mener at tekstene må forstås i lys av tida de ble skrevet i, og at budet om å elske andre er viktigst." },
    { grad: 5, sp: "Lag tre spørsmål du kan stille en eldre person om familie og ekteskap før i tida. De skal ikke kunne besvares med ja eller nei. Still dem hvis du kan.", linjer: 5, svar: "Eksempel: Hva var annerledes hjemme da du var barn? Hvem bestemte hvem som kunne gifte seg? Hva har blitt bedre, og hva savner du?" }
  ] },
  { navn: "Siste stopp", ferd: [], km: "KM14606 KM14608", inn: [
    `Det ble mørkt. De små barna sov på teppet. Da fortalte Halima noe hun ikke hadde fortalt i hagen før. Hun sa at hun hadde byttet ut noen ting, så ingen kunne kjenne det igjen.`,
    { les: "Hun som ikke gikk av", av: "Halima, bussjåfør", f: buss(), tekst: `Det var en kveld for noen år siden. Alle gikk av på endestoppet, unntatt en jente som satt bakerst. Hun var kanskje seksten.

«Går det an å bare kjøre en runde til?» spurte hun.

Det er ikke lov. Jeg kjørte en runde til.

Etter en stund kom hun og satte seg rett bak meg. Hun fortalte det til nakken min. Familien ville at hun skulle gifte seg med en hun ikke kjente. Hun hadde sagt nei. Da sluttet de å snakke til henne, og faren hadde tatt passet hennes. De skulle reise på ferie om ni dager.

«Er det min feil?» spurte hun.

Jeg stoppet bussen. Jeg sa nei. Så ringte vi sammen, hun og jeg, til 116 111. De spurte, og hun svarte. De visste hva man skal gjøre.

Jeg vet ikke hva hun heter. Men i fjor kom det en voksen dame på bussen min, og hun smilte til meg i speilet helt til endestoppet.` },
    `### Forslag eller tvang?
Halima giftet seg med en mann som tanten hadde foreslått. Jenta på bussen ble også foreslått en mann. Likevel er det ikke det samme.`,
    { eks: "Er det et arrangert ekteskap, eller er det tvang? Still tre spørsmål.", los: ["**Kan begge si nei?** Halima hadde sagt nei to ganger før. Jenta hadde sagt nei, men det gjaldt ikke.", "**Hva skjer hvis de sier nei?** For Halima skjedde det ingenting. Jenta mistet passet, og ingen snakket med henne.", "**Er begge voksne?** I Norge må du være 18 år for å gifte deg. Jenta var seksten.", "**Svar:** Det første er et arrangert ekteskap, og det er lov. Det andre er tvang, og det er forbudt."], navn: "Tre spørsmål om et ja" },
    { regel: "**Tvangsekteskap** er forbudt i Norge, og ledere i alle de store religionene har sagt klart fra mot det. Et ja teller bare når du også kunne sagt nei.", navn: "Et ekte ja" },
    `Tvang kan handle om andre ting enn ekteskap. Noen får ikke velge venner, klær eller fritid. Noen blir truet fordi de har sluttet å tro, eller fordi de vil tro på noe annet enn foreldrene. Det finnes i familier med mange ulike religioner og livssyn, og de aller fleste familier gjør det ikke.

### Når er du stor?
I dag regnes du som voksen når du fyller 18. Men mange tradisjoner markerer at du blir større lenge før det.`,
    { tab: [["Tradisjon", "Når?", "Hva forandres?"], ["Jødedom", "12 eller 13 år, bat mitsva og bar mitsva", "Du får selv ansvaret for å følge budene."], ["Kristendom", "ofte 14–15 år, **konfirmasjon** i mange kirker", "Du får forbønn og sier ja til dåpen din."], ["Islam", "når kroppen blir voksen", "Du har selv ansvar for bønn og faste."], ["Sikhisme", "når du selv er klar", "Du kan bli døpt i khalsa."], ["Humanisme", "15 år, humanistisk konfirmasjon", "Du øver på å tenke selv og ta ansvar."]], t: "Fem svar på spørsmålet. Innenfor hver tradisjon finnes det mange måter å gjøre det på." },
    `### Rettigheter du har nå
FNs **barnekonvensjon** gjelder alle under 18 år. Den ble vedtatt i 1989. Noe av det viktigste er at du skal bli hørt, at du har rett til tanke- og trosfrihet, og at ingen har lov til å slå deg eller skade deg.

Foreldre har rett til å oppdra barna i sin egen tro. Samtidig skal de høre på barnet. Jo eldre du blir, jo mer skal det du mener, telle. I Norge kan du selv melde deg inn i eller ut av et trossamfunn når du er 15 år.`,
    { f: sti([["Nå", ["Du har rett", "til å bli", "hørt."]], ["15 år", ["Du velger", "trossamfunn", "selv."]], ["18 år", ["Du er voksen", "og kan", "gifte deg."]]], { w: 230, r: 42, h: 190 }), t: "Noe får du bestemme selv først når du er eldre, men retten til å bli hørt har du alt nå." },
    `**Hvis noen gjør deg vondt eller truer deg, er det aldri din skyld.** Du kan ringe **Alarmtelefonen for barn og unge på 116 111**. Det er gratis og åpent hele døgnet, og du trenger ikke å si hva du heter. Er det fare akkurat nå, ringer du politiet på **112**. Du kan også snakke med helsesykepleieren, en lærer eller en annen voksen du stoler på. Hjelper det ikke, så si det til én til.`,
    { snakk: "a) Halima brøt en regel da hun kjørte en runde til. Var det riktig?\n\nb) Hva var det viktigste Halima gjorde: kjørte, lyttet, sa nei eller ringte?\n\nc) Hva kan du gjøre hvis en venn forteller deg noe slikt og ber deg om å ikke si det til noen?", navn: "Om bussen" },
    `Ruth reiste seg for å gå hjem. Hun la hånda på skulderen til Halima og lot den ligge der en stund. Så så hun bort på parsell 13.

«Der er det noen som har vannet i dag også», sa hun.

«Ja», sa Halima. «Noen har gjort en god ting. Da skal man ikke grave.»`
  ], oppg: [
    { grad: 1, sp: "Hvilket nummer?\na) Alarmtelefonen for barn og unge\nb) politiet når det er akutt fare", svar: "a) 116 111 b) 112" },
    { grad: 2, sp: "Er dette et forslag eller et press?\na) «Vi har truffet en hyggelig familie. Har du lyst til å møte sønnen deres?»\nb) «Hvis du sier nei, er du ikke datteren vår lenger.»\nc) «Du velger. Vi er glad i deg uansett.»", svar: "a) forslag b) press c) verken forslag eller press, for hun velger fritt" },
    { grad: 3, sp: "«Et ja teller bare når du også kunne sagt nei.» Finn et eksempel fra hverdagen, for eksempel med venner eller en lek.", linjer: 3, svar: "Eksempel: Noen spør om å få låne sykkelen min og sier at jeg ikke får være med ellers. Da er det ikke et ordentlig ja, for det kostet for mye å si nei." },
    { grad: 4, sp: "Barnekonvensjonen sier at barn har trosfrihet. Den sier også at foreldre kan veilede barna. Når kan de to kollidere, og hva ville vært en god løsning?", linjer: 5, svar: "Eksempel: En på 13 år vil ikke være med i kirken eller moskeen lenger, men foreldrene vil det. De kan snakke om hvorfor og finne ut hva som er viktig for begge. Kanskje blir barnet med på de store høytidene, men slipper resten. Ingen skal true." },
    { grad: 5, sp: "En venn sier: «Du må love å ikke si det til noen.» Så får du vite at vennen blir slått hjemme. Skriv hva du ville sagt og gjort, og hvorfor det kan være riktig å bryte løftet.", linjer: 6, svar: "Eksempel: Jeg ville sagt: «Jeg er glad for at du fortalte det. Det er ikke din feil. Jeg kan ikke holde det hemmelig, for du må få hjelp, men jeg blir med deg.» Et løfte skal gjøre det tryggere for vennen min. Hvis det gjør det farligere, er det riktigere å si fra." }
  ] }
], sam: [
  "En familie er mennesker som hører sammen og tar vare på hverandre. Den kan se ut på mange måter.",
  "I alle religioner finnes det både tradisjonelle og liberale syn på familie og ekteskap.",
  "I et arrangert ekteskap foreslår familien, og begge kan si nei. Tvang er forbudt.",
  "Mange tradisjoner markerer at barn blir større, lenge før de er voksne etter loven.",
  "Barnekonvensjonen gir alle under 18 år rett til å bli hørt, til å være trygge og til å ha sin egen tro.",
  "Blir noen skadet eller truet, er det aldri barnets skyld. Alarmtelefonen har nummer 116 111."
] };
return [kap]; }];
}
