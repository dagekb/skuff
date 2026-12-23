/* KRLE 7, kapittel 4: normer og mangfold i samme tradisjon. Eieren av steinen sov på Laberget lørdag, og tallene på lappen er kilometer til Nidaros. */
{
BOKER["krle-7"].mer = [...(BOKER["krle-7"].mer || []), () => {
const { S, FA, G, P, L, C, El, R, TX, TL, HAND, INK, toning, fig, scene, slump, mork, byste, portrett, dagskort, gaar, flokk, aas, snitt, skog, hus, bjork, aapning, himmel, strek, kortrad, logg } = BOKER["krle-7"].v();
const sko = (x, y, k, f, o = {}) => G(x, y, k, El(0, 2, 36, 5, "#00000022") + P(o.hoy ? "M-26 0V-46H2V-24Q24 -20 32 -8V0Z" : o.sandal ? "M-28 -2Q0 -12 32 -4V0H-28Z" : "M-28 0V-26Q-12 -34 0 -22Q22 -18 32 -8V0Z", f) + P("M-29 0H34V6H-29Z", "#2c2420") + (o.sandal ? L("M-16 -6Q-6 -30 6 -6M10 -5Q18 -20 24 -4", f, 6) : L(o.hoy ? "M-6 -38h10M-6 -30h12M0 -22h12" : "M-6 -22l8 -5M0 -18l9 -4", "#ffffffaa", 2.6)));
const lapp2 = (x, y, b, l, f, v) => G(x, y, 1, P(`M0 3L${b} 0L${b - 3} ${22 + l.length * 21}L3 ${24 + l.length * 21}Z`, f, 1.8) + TL(b / 2, 28, l, { s: 16.5, v: 600, lh: 21, h: HAND }) + C(b / 2, 4, 6, FA.rust, 1.6), v);
const skap = () => fig(780, 356, R(0, 0, 780, 356, "#e8efec", 10) + snitt(0, 0, 780, 356, 40, 4, "#ffffffaa", 3) + L("M0 336H780", "#c5cfca", 3) + R(720, 60, 14, 120, "#9aa5a2", 6) + lapp2(28, 26, 206, ["Øverste skuff: halal.", "Ikke bytt på plassene!"], "#fff7d6", -2) + lapp2(262, 18, 206, ["Grønn gryte: bare grønt.", "Vi er tre som ikke", "spiser dyr."], "#dcebd0", 1.5) + lapp2(502, 30, 190, ["Nøtteallergi! Dette", "er ikke en spøk."], "#f6d3c6", -1) + lapp2(40, 134, 190, ["Den som lager mat,", "slipper oppvask."], "#d8e6ee", 1.5) + lapp2(270, 142, 216, ["Fredag: ikke kjøtt til", "Hubert og Wiktor."], "#fff7d6", -1.5) + lapp2(514, 136, 180, ["Ingen synging før", "klokka åtte. (Du vet", "hvem du er.)"], "#e9dcea", 2) + lapp2(60, 240, 250, ["Den siste som går, sjekker", "at komfyren er av."], "#f6d3c6", -1) + lapp2(350, 244, 270, ["Er det noe til overs: Spør om", "noen er sultne før du kaster."], "#dcebd0", 1), { maks: 700, alt: "Åtte lapper på kjøleskapet på Laberget: Øverste skuff halal. Grønn gryte bare grønt, vi er tre som ikke spiser dyr. Nøtteallergi. Den som lager mat, slipper oppvask. Fredag ikke kjøtt til Hubert og Wiktor. Ingen synging før klokka åtte. Den siste sjekker at komfyren er av. Er det noe til overs, spør om noen er sultne." });
const trapp = l => fig(780, 226, l.map(([t, u, e, f], i) => { const x = i * 260, y = 116 - i * 44; return P(`M${x} ${y}H${x + 260}V226H${x}Z`, f) + P(`M${x} ${y}H${x + 260}V${y + 7}H${x}Z`, "#ffffff55") + TX(x + 18, y + 36, t, { a: "start", s: 21, v: 800, f: "#fff" }) + TX(x + 18, y + 58, u, { a: "start", s: 15.5, v: 600, f: "#fff" }) + TL(x + 18, y + 84, e, { a: "start", s: 15.5, v: 500, f: "#fff", lh: 20 }); }).join("") + gaar(128, 114, .62, "vy") + gaar(384, 70, .62, "hawra"), { maks: 700, alt: l.map(q => `${q[0]}: ${q[1]} ${q[2].join(" ")}`).join(" ") });
// Stien som deler seg: kristne kirker gjennom to tusen år
const deling = () => { const h = 330, l = [[40, "Ortodokse kirker", FA.plomme], [104, "Den katolske kirken", FA.rust], [168, "Lutherske kirker, som Den norske kirke", FA.djup], [208, "Baptister", FA.djup], [248, "Metodister og Frelsesarmeen", FA.djup], [288, "Pinsevenner", FA.djup]], b = (d, f, w = 11) => L(d, f, w) + L(d, "#ffffff88", 1.8, 'stroke-dasharray="7 8"');
  return fig(800, h, L("M190 24V304M388 24V304", "#b9b2a0", 2, 'stroke-dasharray="4 7"') + TX(190, 18, "1054", { s: 19, v: 800, f: FA.rust }) + TX(388, 18, "1517", { s: 19, v: 800, f: FA.rust }) + b("M20 104H190C260 104 230 40 310 40H470", FA.plomme) + b("M388 104C440 104 420 168 470 168", FA.djup) + b("M388 104C430 120 400 208 470 208", FA.djup, 7) + b("M388 104C420 130 390 248 470 248", FA.djup, 7) + b("M388 104C410 140 380 288 470 288", FA.djup, 7) + b("M20 104H470", FA.rust) + l.map(([y, t, f]) => C(478, y, 8, f, 2) + TX(494, y + 6, t, { a: "start", s: 17, v: 700, f: INK })).join("") + TX(20, 86, "De første kristne", { a: "start", s: 16, v: 600, f: INK }) + TX(20, 324, "før", { a: "start", s: 15, v: 600, f: INK }) + TX(470, 324, "i dag", { s: 15, v: 600, f: INK }), { maks: 700, alt: "En sti som deler seg. I 1054 skiller ortodokse kirker og den katolske kirken lag. Fra 1517 går protestantiske stier ut fra den katolske: lutherske kirker, baptister, metodister, Frelsesarmeen og pinsevenner." }); };
const toFelt = (a, A, b, B, m, M) => fig(780, 268, [[a, A, FA.djup, 0], [m, M, FA.mose, 1], [b, B, FA.rust, 2]].map(([t, l, f, i]) => G(i * 264, 0, 1, R(1.5, 1.5, 249, 265, FA.papir, 8, 2) + P("M1.5 10Q1.5 1.5 10 1.5H242Q250.5 1.5 250.5 10V42H1.5Z", f) + TX(126, 29, t, { s: 19, v: 800, f: "#fff" }) + l.map((x, j) => TL(18, 72 + j * 50, x, { a: "start", s: 16, v: 500, lh: 20 })).join(""))).join(""), { maks: 700, alt: `${a}: ${A.map(q => q.join(" ")).join(". ")}. ${m}: ${M.map(q => q.join(" ")).join(". ")}. ${b}: ${B.map(q => q.join(" ")).join(". ")}.` });

const kap4 = { navn: "Samme vei, ulike sko", f: aapning(4, himmel("#bcd3d6", "#f3e3c2") + aas(150, 70, "#8aa8ab", 21) + R(0, 150, 1000, 40, FA.fjord) + aas(206, 40, "#93a964", 3) + skog(212, 0, 230, 8, .7, 2) + R(300, 60, 560, 214, "#a9583c") + [...Array(18)].map((_, i) => L(`M${316 + i * 31} 66V270`, "#8f452d", 3)).join("") + P("M270 66L580 -40L890 66Z", "#4a4d52") + R(430, 116, 92, 158, "#3f5560") + R(438, 124, 76, 150, "#5b7785") + C(504, 200, 5, FA.oker) + R(600, 122, 130, 84, "#f4e2b0", 0, 6, "#f4efe2") + L("M665 122V206M600 164H730", "#f4efe2", 5) + R(0, 272, 1000, 60, "#b99a68") + snitt(0, 276, 1000, 48, 40, 3, "#ffffff55") + [[250, "#5a4433", { hoy: 1 }], [320, "#3f6f78", {}], [390, "#c9b27a", { sandal: 1 }], [560, "#79506f", {}], [640, "#2f5142", { hoy: 1 }], [720, "#bf4a2b", {}], [800, "#1f2d3a", {}], [880, "#8f8a7c", { sandal: 1 }]].map(([x, f, o]) => sko(x, 314, 1, f, o)).join(""), "En rekke med ulike sko utenfor en rød leirstue på Laberget: fjellstøvler, joggesko og sandaler."), laer: [
  "forklare forskjellen på verdier, normer og handlinger",
  "presentere normer om å dele og om å ikke skade i flere religioner og livssyn",
  "vise at folk med samme tro kan tolke en norm ulikt",
  "beskrive retninger innenfor kristendom, islam og andre tradisjoner"
], inn: [
  { les: "Loggbok for lag 4, dag 4", av: "Skrevet av Hawra", f: dagskort("hawra", 4, "torsdag 10. juni", "11 km å gå", "Opphold, vått gress", ["Må de som tror det samme, gjøre det samme?"]), tekst: `Dette vet vi sikkert i kveld:

1. En dame i rød anorakk sov på Laberget natt til søndag. Hun som har nøklene her, husker posen. Hun husker også at damen ikke ville ha noe hjelp, og at hun sang i dusjen.

2. Søndag morgen gikk hun tidlig. Etter et kvarter kom hun tilbake for å hente solbrillene sine. Hun sa at hun hadde sola midt i fleisen.

3. Laberget ligger 55 kilometer fra Nidaros. Munkeby ligger 77. *Begge tallene står på lappen.* 33 er Hellberg, og 10 er Tautra. Det er stedene man kan sove.

Jorid sier at det var planen hennes: 77, 55, 33, 10. Så snudde hun på Laberget, med 55 kilometer igjen. «Så nær», sa Jorid. Brage spurte hvorfor planen er skrevet baklengs. «Noen skriver tall fra minst til størst», sa Jorid. «Det gjør jeg.»

Det er en forklaring. Jeg vet bare ikke om det er *den* forklaringen.` }
], del: [
  { navn: "Åtte lapper på et kjøleskap", ferd: ["kr7-normer"], antall: [1, 2, 1, 1, 1], inn: [
    `På kjøkkenet på Laberget skulle tjueåtte mennesker lage mat i ett rom. Da middagen var ferdig, så kjøleskapet slik ut:`,
    { f: skap(), t: "Åtte regler. **Hvilke tror du kommer av religion? Hvilke kommer av noe annet?**" },
    `Alle lappene er **normer**: regler for hva vi bør gjøre. Noen står i loven, noen i en hellig bok, og noen bare på et kjøleskap. Bak hver norm ligger det en eller flere **verdier**, altså noe som er viktig for oss: liv, rettferdighet, tro, ro om morgenen. Når noen følger normen, blir den til en **handling**.`,
    { f: trapp([["Verdi", "Det som er viktig", ["Ingen skal sulte."], FA.djup], ["Norm", "Regelen som passer på det", ["Spør om noen er sultne,", "før du kaster mat."], FA.fjord], ["Handling", "Det du gjør", ["Du går rundt med gryta", "og spør en gang til."], FA.rust]]), t: "Fra det som er viktig, til det du gjør. Du kan også gå nedover trappa: Se på en handling, og spør hva den passer på." },
    `### To bud og en vanskelig tale
I kristendommen står **det dobbelte kjærlighetsbudet** i sentrum: Du skal elske Gud, og du skal elske din neste som deg selv. I **Bergprekenen** sier Jesus at det ikke holder å være snill mot dem som er snille mot deg. Du skal elske fiendene dine også. «Det er greit å være enig i», sa Wiktor. «Det er bare gjøringen som er vanskelig.» Når kirker driver suppekjøkken, sykehjem og besøkstjeneste, kalles det **diakoni**.

### Å dele, på flere språk
Mange religioner og livssyn mener at vi skal dele. Men de har egne ord for det, og grunnene er ikke helt like.`,
    { tab: [["Ord", "Hvor", "Tanken bak"], ["zakat", "islam", "En plikt. De som har mer enn de trenger, gir en fast del hvert år."], ["sadaka", "islam", "Frivillig. Selv et smil kan være sadaka, heter det i en hadith."], ["tsedaka", "jødedom", "Ordet er i slekt med rettferdighet. Den fattige har krav på hjelp."], ["dana", "buddhisme", "Å gi gjør deg mindre grådig."], ["seva", "sikhisme", "Å hjelpe er en måte å tjene Gud på."], ["solidaritet", "humanisme og andre", "Vi er ansvarlige for hverandre fordi vi alle er mennesker."]] },
    `En **hadith** er en fortelling om noe Muhammed sa eller gjorde. Mange muslimer bruker hadith sammen med Koranen for å finne ut hva som er rett. I jødedommen har de lærde regnet ut at Tora har 613 bud. Hos mange buddhister er **den åttedelte veien** en oppskrift på et godt liv, med råd om blant annet rett tale og rett handling.

### Å ikke skade
**Ahimsa** betyr å ikke skade noe levende. Normen er gammel i India og viktig for mange hinduer og buddhister, og aller mest for **jainister**. Noen spiser ikke kjøtt. Noen mener at du kan spise kjøtt når du ikke har drept dyret selv.

Humanister bygger ikke normene sine på en gud eller en hellig bok. De spør hva som skjer med mennesker, bruker fornuft og medfølelse, og må tåle å skifte mening når de har tenkt feil.`,
    { eks: "To muslimer på Laberget leser den samme bønnekalenderen. Den ene ber fem ganger om dagen på turen. Den andre slår sammen noen av bønnene. Bryter den andre en norm?", los: ["Begge har samme verdi: Bønnen er viktig.", "Begge har samme norm: Du skal be til faste tider.", "Men normen kan **tolkes**. Mange muslimer viser til at Koranen og hadith gjør det lettere for den som er på reise. Da er det lov å forkorte eller slå sammen bønner.", "Den andre følger altså også normen, slik hen forstår den. Uenighet om en regel trenger ikke være uenighet om det som er viktig."] },
    { feil: "«Den religionen mener at …»", rett: "Religioner mener ikke noe. Det er folk som mener, og de kan være uenige selv når de leser den samme teksten. Skriv hvem det gjelder: «Mange jainister mener at …»" },
    { snakk: "Jorid ville lage én regel som kunne erstatte alle de åtte lappene. Hun skrev: «Gjør mot andre det du vil at de skal gjøre mot deg.» Den heter **den gylne regel** og finnes i mange religioner og livssyn.\n\n«Da får alle nøtter», sa Vy. «For jeg vil ha nøtter.»\n\na) Hva er problemet Vy finner?\n\nb) Klarer dere å skrive regelen bedre, eller trenger vi lappene likevel?", navn: "Én lapp til slutt?" }
  ], oppg: [
    { grad: 1, sp: "Er dette en verdi, en norm eller en handling?\na) Rettferdighet\nb) Du skal ikke lyve.\nc) Brage leverte tilbake kniven han hadde funnet.", svar: "a) Verdi b) Norm c) Handling" },
    { grad: 3, sp: "Velg tre av lappene på kjøleskapet. Skriv hvilken verdi du tror ligger bak hver av dem.", linjer: 4, svar: "Eksempel: Nøtteallergi: liv og helse. Den som lager mat, slipper oppvask: rettferdighet. Spør om noen er sultne før du kaster: å dele, og å ikke sløse." },
    { grad: 4, sp: "I islam er zakat en plikt, og i mange andre sammenhenger er det å gi frivillig. Hva er fordelen med at det er en plikt? Hva er fordelen med at det er frivillig?", linjer: 4, svar: "Eksempel: Når det er en plikt, kan de fattige regne med hjelpen, og alle bidrar. Når det er frivillig, viser den som gir, at hen selv vil." },
    { grad: 5, sp: "Du skal lage regler for et kjøkken der folk med mange ulike normer skal lage mat sammen i en uke. Du får bare tre regler. Skriv dem, og forklar hvilke verdier du måtte velge mellom.", linjer: 6, svar: "Eksempel: 1) Ingen skal bli syk av maten. 2) Alle skal få mat de kan spise, og boksene merkes. 3) Alle som spiser, gjør en jobb. Jeg måtte velge mellom frihet, for da kunne alle lagd det de ville, og trygghet, for da må alle merke og spørre." }
  ] },
  { navn: "Ingen går for alle", ferd: ["kr7-innenfor"], antall: [1, 2, 2, 1, 1], inn: [
    `Ved det ene bordet satt Hubert, som er katolikk. Ved det andre satt Astri. Hun var pinsevenn, sytti år og på vei til Nidaros med en liste med 98 navn, ett for hver kilometer.

«Jeg ber for én av gangen», sa hun. «Høyt, når ingen hører på. Det har hendt at sauene svarer.»

Hubert gjorde korsets tegn før han spiste. Det gjorde ikke Astri. «Men dere er jo begge kristne?» sa Brage.

«Ja», sa Hubert. «Ja, absolutt», sa Astri. Så skjøv de saltet over til hverandre.`,
    { f: portrett("astri"), side: true },
    `### Tre slags forskjeller
Folk som deler religion, kan være ulike på tre måter. Det er forskjell mellom **retninger**, som katolikker og pinsevenner. Det er forskjell mellom **land og familier**: En katolsk messe i Polen og en i Vietnam har de samme hovedbønnene, men ulik musikk og ulike skikker. Og det er forskjell mellom **enkeltmennesker**. Hawra og søsteren hennes er oppdratt likt. Søsteren bruker hijab, og det gjør ikke Hawra.

### Stiene i kristendommen
De første kristne holdt sammen, selv om de kranglet mye. I 1054 brøt lederne i Roma og Konstantinopel med hverandre, og etter hvert ble den **katolske** og den **ortodokse** kirken to ulike kirker. Fra 1517 førte **reformasjonen** til flere delinger. De nye kirkene kalles **protestantiske**.`,
    { f: deling(), t: "En forenklet tegning. Hver sti har mange småstier, og flere kirker mangler, for eksempel den anglikanske og de gamle kirkene i Egypt og Etiopia." },
    { tab: [["Samfunn", "Noe som er typisk"], ["Den norske kirke", "luthersk, åpen for alle som bor i Norge, dåp av små barn"], ["Den katolske kirken", "størst i verden, ledet av paven, helgener og messe"], ["Ortodokse kirker", "ikoner, røkelse og sang uten instrumenter"], ["Frelsesarmeen", "uniformer, hornmusikk og hjelp til folk som har det vanskelig"], ["Pinsevenner", "fri bønn, voksendåp, vekt på Den hellige ånd"], ["Kvekere", "sitter stille sammen, har ingen prester og er imot krig"]] },
    `### En strid som begynte med en begravelse
Da Muhammed døde i 632, måtte muslimene bli enige om hvem som skulle lede dem. Noen mente at det måtte være en de valgte blant hans nærmeste menn. Andre mente at det skulle være svigersønnen Ali og hans familie. De første ble etter hvert kalt **sunnimuslimer**, og de andre **sjiamuslimer**. I dag er nesten ni av ti muslimer i verden sunni.

Noen muslimer, både sunni og sjia, søker særlig nærhet til Gud gjennom sang, dikt og meditasjon. De kalles **sufier**.`,
    { f: toFelt("Mest sunni", [["Lederne etter Muhammed", "var valgt."], ["En imam er en som", "leder bønnen."], ["Fire store lovskoler."]], "Mest sjia", [["Ali skulle ha ledet", "fra begynnelsen."], ["Imamene fra Alis familie", "har en helt spesiell plass."], ["Minnes Husain på", "*asjura* og *arbaeen*.".replace(/\*/g, "")]], "Begge", [["Samme Koran."], ["Samme trosbekjennelse,", "med et lite tillegg hos sjia."], ["Ber mot Mekka."], ["Faster i ramadan."]]), t: "Det midterste feltet er det største hvis du regner i hverdager. Hawra er sjia, og bestevenninnen på håndballaget er sunni. «Vi har aldri kranglet om det», sier Hawra. «Vi krangler om offside i fotball.»" },
    `### Andre stier
- **Buddhister:** I Sørøst-Asia følger mange **theravada**, der munkene har en viktig rolle. I Vietnam, Kina og Japan følger mange **mahayana**, der målet er å hjelpe alle til å våkne. Moren til Vy er mahayana-buddhist.
- **Jøder:** **Ortodokse** jøder følger budene nøye. **Reformjøder** tilpasser flere av dem til samfunnet i dag. **Konservative** jøder går en vei mellom de to.
- **Hinduer:** Mange familier er særlig knyttet til én gud, for eksempel Vishnu, Shiva eller Durga.
- **Humanister:** De har ingen hellig bok å være uenige om. De er uenige likevel, blant annet om hvor stor plass religion skal ha i skolen.`,
    { regel: "Spør du én person om en religion, får du et ekte svar fra *én person*. Skriv «Astri sier», ikke «kristne sier».", navn: "Én stemme" },
    { eks: "Rett opp avsnittet: «Muslimer spiser ikke svin, og de går i moskeen hver fredag. Kvinnene bruker hijab.»", los: ["Finn ordene som gjelder **alle**: *muslimer*, *de*, *kvinnene*.", "Spør: Er det sant for alle? Nei. Mange holder seg unna svinekjøtt, men ikke absolutt alle. Mange går sjelden i moskeen. Noen bruker hijab, og noen gjør det ikke.", "Skriv om: «Mange muslimer spiser ikke svin. Noen går i moskeen på fredager. Noen kvinner bruker hijab, og andre lar være.»", "Teksten ble litt lengre. Den ble også sann."] }
  ], oppg: [
    { grad: 2, sp: "Hvem skulle lede muslimene etter Muhammed? Skriv hva de som ble sunnimuslimer mente, og hva de som ble sjiamuslimer mente.", linjer: 3, svar: "De som ble sunni, mente at de kunne velge en leder blant Muhammeds nærmeste menn. De som ble sjia, mente at svigersønnen Ali og familien hans skulle lede." },
    { grad: 3, sp: "Se på teksten om Astri og Hubert. Finn én forskjell mellom dem, og bruk tabellen til å finne en forskjell til mellom pinsevenner og katolikker.", linjer: 3, svar: "Eksempel: Hubert gjør korsets tegn før han spiser, og det gjør ikke Astri. Pinsevenner døper vanligvis dem som velger det selv, mens katolikker døper små barn." },
    { grad: 4, sp: "Gi ett eksempel på hver av de tre slags forskjellene (retninger, land og familier, enkeltmennesker). Du kan velge hvilken religion eller hvilket livssyn du vil.", linjer: 5, svar: "Eksempel: Retninger: Kvekere har ingen prester, det har katolikker. Land: Jul feires med ulik mat i Polen og Etiopia. Enkeltmennesker: Én humanist vil ha navnefest, en annen synes det er unødvendig." },
    { grad: 5, sp: "En journalist ringer skolen og ber om å få snakke med «en muslim som kan forklare hva muslimer mener». Hva ville du svart? Skriv svaret, og foreslå et bedre spørsmål.", linjer: 5, svar: "Eksempel: «Vi har flere muslimer her, og de mener ikke det samme. Ingen av dem kan svare for alle. Du kan heller spørre: Kan jeg snakke med tre elever som har lyst til å fortelle hva troen betyr for dem selv?»" }
  ] }
], sam: [
  "En verdi er noe som er viktig. En norm er en regel som passer på verdien. En handling er det vi gjør.",
  "Mange religioner og livssyn har normer om å dele og om å ikke skade. Ordene er blant annet diakoni, zakat, tsedaka, seva og ahimsa.",
  "Folk med samme tro kan tolke den samme normen ulikt.",
  "Kristendommen har delt seg i ortodokse, katolske og protestantiske kirker. De fleste muslimer er sunni, og mange er sjia.",
  "Ingen kan snakke for en hel religion. Skriv «mange», «noen» eller navnet på den som sa det."
], samf: logg(4, "66 → 55 km", ["Lørdag: Hun sov på Laberget. 55 er et av tallene!", "77, 55, 33 og 10 er steder man kan sove.", "Søndag morgen: sola midt i fleisen. (Solbriller.)", "Jorid mener hun snudde her, med 55 igjen.", "Hvorfor er lista skrevet baklengs?"]) };
return [kap4]; }];
}
