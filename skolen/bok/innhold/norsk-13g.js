/* Norsk VG3, kapittel 7: retorikk og sammensatte tekster (l13-sakprosa, l13-sammensatte, l13-sammensatt-tekst, s13-retorisk-artikkel, s13-sammensatt). Se merknaden øverst i norsk-13.js. */
{
const { BLA13, OKER13, ROD13, GRO13, LIL13, GRA13, SV13, nn, p13, r13, c13, t13, ark13, merk13, kjede13, manus13, tid13, soyler13, dor13, dorkort13 } = BOKER["norsk-13"].v;
const pkt13 = (x, y, n) => c13(x, y, 13, ROD13, 'stroke="#fff" stroke-width="2"') + t13(x, y + 6, n, { s: 17, v: 700, f: "#fff" });

// Bildemanus i fire ruter
const film13 = (() => { const R = (x, y, inni, n) => `<svg x="${x}" y="${y}" width="306" height="176" viewBox="0 0 306 176">${inni}</svg>` + r13(x, y, 306, 176, "none", 2, 'stroke="var(--ink)" stroke-width="2.5"') + pkt13(x + 20, y + 20, n);
  const r1 = r13(0, 0, 306, 176, "#3b4450") + [0, 1, 2, 3, 4].map(i => r13(28 + i * 25, 6 + i * 16, 250 - i * 50, 164 - i * 32, ["#59636f", "#6b7683", "#7e8995", "#929ca7", "#c9ced3"][i], 2, 'stroke="#2b323b" stroke-width="3"')).join("") + [0, 1, 2, 3].map(i => [0, 1, 2, 3, 4, 5, 6, 7].map(j => p13(`M${40 + i * 25 + j * (226 - i * 50) / 7} ${7 + i * 16} v14`, "none", "#2b323b", 1.4)).join("")).join("") + c13(153, 88, 7, "#a8322a") + c13(153, 88, 3.2, "#f1d3b0") + p13("M158 92 l22 9", "none", "rgba(0,0,0,.4)", 5);
  const r2 = r13(0, 0, 306, 176, "#cdbf9f") + r13(100, 22, 106, 132, "#ece5d3", 6, 'stroke="#8d7f5e" stroke-width="3"') + c13(153, 80, 30, "#b08d3f") + c13(153, 80, 21, "#e4c46a") + r13(116, 122, 74, 18, "#fff", 2, 'stroke="#8d7f5e" stroke-width="1.5"') + p13("M306 118 L212 84 Q176 70 165 78 Q158 88 172 94 L214 114 L240 150 L306 176 Z", "#dfae86", "#8a5a38", 2.5) + p13("M166 80 Q171 74 182 78 L180 88 Q170 88 166 80 Z", "#f7ddc9", "#8a5a38", 1.5) + p13("M250 142 L306 126 L306 176 L262 176 Z", "#2f4a63");
  const r3 = r13(0, 0, 306, 176, "#0f1114") + c13(153, 88, 80, "#b9c2c4") + p13("M88 42 Q153 4 218 42 L200 58 Q153 34 106 58 Z", "#8f9a9d") + p13("M74 122 Q153 168 232 122 Q214 168 153 168 Q92 168 74 122 Z", "#7b8587") + p13("M112 168 Q110 124 138 118 L168 118 Q196 124 194 168 Z", "#2f4a63") + p13("M126 88 Q122 50 153 46 Q184 50 180 88 Q176 118 153 120 Q130 118 126 88 Z", "#dfae86", "#8a5a38", 2) + p13("M122 66 Q126 36 153 34 Q180 36 184 66 L196 72 Q153 60 112 70 Z", "#a8322a") + c13(142, 82, 4, "#222") + c13(165, 82, 4, "#222") + p13("M136 100 Q153 116 171 100", "none", "#7a2c1e", 3.5) + c13(153, 88, 80, "none", 'stroke="#2c3238" stroke-width="9"');
  const r4 = r13(0, 0, 306, 176, "#15171a") + r13(48, 0, 210, 138, "#23272c") + r13(48, 138, 210, 7, "#f2d98a") + p13("M48 145 L258 145 L292 176 L14 176 Z", "#6d6240") + r13(112, 138, 26, 7, "#15171a") + r13(162, 138, 26, 7, "#15171a") + p13("M112 145 h26 l4 31 h-36 Z M162 145 h26 l12 31 h-36 Z", "#1d1b14") + c13(72, 66, 5, "#8a8f94");
  return ark13(640, 372, R(8, 6, r1, 1) + R(326, 6, r2, 2) + R(8, 190, r3, 3) + R(326, 190, r4, 4), "Bildemanus i fire ruter. 1: En trappeoppgang sett rett ovenfra med en liten person nederst. 2: Nærbilde av en finger mot en ringeklokke. 3: En smilende mann med rød lue sett gjennom et kikkhull. 4: Mørk gang med ei lukket dør. Under døra er det en lysstripe med skyggen av to føtter.", 640); })();

// Samtykkevindu
const samtykke13 = ark13(640, 402, r13(6, 6, 628, 390, "#dfe5ea", 10, 'stroke="#8b96a1" stroke-width="2"') + r13(6, 6, 628, 30, "#8b96a1", 10) + r13(6, 24, 628, 12, "#8b96a1") + [22, 40, 58].map(x => c13(x, 21, 5, "#fff")).join("") + [0, 1, 2, 3].map(i => r13(26, 56 + i * 82, 588, 60, "#cbd3da", 6)).join("") + r13(84, 52, 472, 326, "#fff", 14, 'stroke="#5d6873" stroke-width="2"') + r13(292, 68, 56, 66, "#e9b44c", 4, 'stroke="#8a6414" stroke-width="2.5"') + p13("M292 68 L272 76 L272 142 L292 134 Z", "#c98f2b", "#8a6414", 2.5) + p13("M320 112 C306 100 308 88 316 90 Q320 91 320 95 Q320 91 324 90 C332 88 334 100 320 112 Z", "#c0392b") + t13(320, 168, "Vi bryr oss om personvernet ditt!", { s: 24, v: 700, f: "#1d2530" }) + t13(320, 196, "Hjelp oss å gi deg en bedre opplevelse.", { s: 19, f: "#3d4752" }) + r13(134, 218, 372, 66, "#1f8a4c", 33) + t13(320, 259, "JA, SLIPP MEG INN", { s: 25, v: 700, f: "#fff" }) + t13(320, 318, "Administrer valg (147 partnere)", { s: 17, f: "#aab2ba" }) + t13(320, 354, "Du kan alltid ombestemme deg i innstillingene.", { s: 17, f: "#7c8791" }) + pkt13(256, 92, 1) + pkt13(108, 160, 2) + pkt13(120, 251, 3) + pkt13(174, 312, 4) + pkt13(108, 348, 5), "Tegnet samtykkevindu på en nettside. Øverst ei åpen dør med et hjerte. Teksten «Vi bryr oss om personvernet ditt!» og «Hjelp oss å gi deg en bedre opplevelse.» En stor grønn knapp: «JA, SLIPP MEG INN». Under den, i lysegrå skrift: «Administrer valg (147 partnere)». Nederst: «Du kan alltid ombestemme deg i innstillingene.»", 620);

// Kampanjeplakat
const plakat13 = ark13(420, 560, r13(0, 0, 420, 560, "#3a4148") + r13(96, 40, 228, 372, "#2c3238", 3, 'stroke="#1b1f23" stroke-width="5"') + r13(122, 66, 176, 130, "none", 2, 'stroke="#1b1f23" stroke-width="3"') + r13(122, 222, 176, 160, "none", 2, 'stroke="#1b1f23" stroke-width="3"') + c13(304, 232, 7, "#596068") + c13(210, 130, 5, "#14171a", 'stroke="#596068" stroke-width="2"') + r13(0, 412, 420, 148, "#22272c") + c13(368, 214, 40, "rgba(255,214,102,.16)") + c13(368, 214, 25, "rgba(255,214,102,.3)") + r13(354, 194, 28, 40, "#c9a23a", 5) + c13(368, 214, 9, "#ffe08a") + [[120, 398, -4], [150, 388, 5], [128, 377, -7], [160, 366, 3], [136, 355, 9]].map(([x, y, v]) => `<g transform="rotate(${v} ${x + 50} ${y + 8})">${r13(x, y, 112, 15, "#aeb4b8", 7, 'stroke="#6a7177" stroke-width="1.5"')}${p13(`M${x + 14} ${y + 5} h70 M${x + 14} ${y + 10} h52`, "none", "#7d848a", 1.6)}</g>`).join("") + t13(24, 454, "Naboen din har ikke hentet avisa", { s: 21, f: "#e9ecee", a: "start" }) + t13(24, 481, "siden tirsdag.", { s: 21, f: "#e9ecee", a: "start" }) + t13(24, 530, "Ring på.", { s: 38, v: 700, f: "#ffe08a", a: "start" }) + t13(396, 532, "Oppgang B", { s: 17, f: "#aeb4b8", a: "end" }), "Kampanjeplakat i mørke gråtoner. Ei lukket dør med en haug aviser foran. Ringeklokka til høyre lyser gult. Tekst: «Naboen din har ikke hentet avisa siden tirsdag. Ring på.» Avsender: Oppgang B.", 400);

(BOKER["norsk-13"].mer = [...(BOKER["norsk-13"].mer || []), () => [{ navn: "Foten i døra", f: dor13(7), laer: ["å gå fra enkeltgrep til en samlet retorisk vurdering", "å bruke fagbegreper om lyd, bilde og utforming", "å skrive retorisk analyse med tese", "å skrive om sammensatte tekster så leseren ser dem"],
  inn: [`Midt på 1960-tallet gikk forskere fra dør til dør i Palo Alto i California. Nesten alle som åpnet, var kvinner. De ble spurt om de kunne tenke seg et stort skilt i hagen. På skiltet sto det *Drive carefully*, altså *Kjør forsiktig*. De viste fram et bilde av skiltet foran et pent hus. Det var stygt skrevet, og det var så stort at det skjulte hele inngangsdøra.

Av dem som ikke var spurt om noe før, sa 17 prosent ja. Av dem som to uker tidligere hadde sagt ja eller nei til å sette et bitte lite skilt om trafikk i vinduet, sa 76 prosent ja.`,
    { f: dorkort13(7, "Døra bak skiltet", [["Verket", "«Compliance without pressure» (1966)"], ["Vil gjennom", "den som vil ha noe av deg"], ["Nøkkelen", "et lite ja"], ["Du står", "inne, med hånda på klinken"]]), t: "Det sjuende dørkortet." },
    `Jonathan Freedman og Scott Fraser kalte det *foten i døra*, etter dørselgernes gamle regel. Den som har sagt ja til noe lite, har begynt å se på seg selv som en som sier ja. Dette kapitlet handler om tekster som vil inn til deg.`],
  del: [
    { navn: "Hvem får slippe inn?", ferd: ["l13-sakprosa"], km: "KM14242 KM14237", inn: [
      `En *retorisk analyse* undersøker hvordan en tekst prøver å påvirke noen, og hvor godt det passer til situasjonen. Mange elever begynner med å lete etter virkemidler. Begynn heller med tre spørsmål: Hva er det som haster? Hvem kan gjøre noe med det? Hva står i veien? Svarene er den *retoriske situasjonen*. *Kairos* er det rette øyeblikket, og en god taler kjenner det igjen.

27. november 1885 sto Gina Krog (1847–1916) foran medlemmene i Norsk Kvinnesaksforening i Kristiania. Foreningen var ett år gammel, og stemmerett for kvinner sto ikke på programmet. Hun visste at noen i salen var uenige med henne.`,
      { les: "Fra «Stemmeret for kvinder»", tekst: `Saaledes lyder formlen for denne paastand: Kvinderne mangler som regel: fasthed, upartiskhed, stort syn paa tingene, uhildet dømmekraft m. m. m., som kan sammenfattes i begrebet overlegenhed, altsaa kan de ikke være aktive borgere i staten. Det er vist sandt, at de færreste kvinder er i besiddelse af alle disse udmærkede egenskaber, og hvis kvinderne var paa vei til at begive sig ind paa et territorium, hvor disse dyder og kun disse dyder var og altid havde været de raadende, saa vilde jeg paa det indstændigste fraraade dem at overskride grænsen, jeg vilde minde dem om, at de var skrøbelige væsener, som ikke maatte betræde hellig grund.

Men det er nu engang ikke olympen, vi vil storme. Det er ikke blot heroiske egenskaber, som er raadende i det samfund, som vi vil ind i.

Under de sidste aars begivenheder, da saa meget af det, som var skjult, er kommet frem for lyset, har da vi, som har været tilskuere, kun seet det, som var stort og godt. Har vi ikke ved siden af dette, seet adskilligt smaat og ynkeligt: kjævl om ord, personlig forfølgelse, skjældsord, feighed og løgnagtighed m. m. m., som man har pleiet at sammenfatte under begrebet kjærringagtighed.`, av: "Gina Krog, 27. november 1885, etter virksommeord.no" },
      `*Uhildet* betyr upartisk, *olympen* er gudenes bolig, og *kjævl* er kjekling. «De sidste aars begivenheder» er den harde politiske striden som førte til at parlamentarismen ble innført i 1884.

### Hva gjør hun?

Krog gir motstanderne rett. Det er en *innrømmelse*, og den er en felle. Kvinner mangler kanskje disse egenskapene, sier hun, men hvem har dem? Argumentet mot kvinnene forutsetter at staten er styrt av helter. Hun peker på en *skjult premiss*, altså noe motstanderen tar for gitt uten å si det.

Så bruker hun *ironi*. «Skrøbelige væsener» og «hellig grund» er ord hun låner fra den andre siden. Til slutt snur hun et skjellsord. Listen over det menn har gjort i politikken, ender i «kjærringagtighed».`,
      { tab: [["Appellform", "Hva den bygger på", "Hos Krog"], ["Etos", "tilliten til avsenderen", "Hun gjengir motparten rolig og innrømmer noe før hun svarer."], ["Logos", "resonnement, tall og eksempler", "Hun viser hva argumentet forutsetter, og at det ikke stemmer."], ["Patos", "følelsene hos mottakeren", "Latteren over «kjærringagtighed» samler salen."]], t: "Appellformene virker sammen. Her er logos sterkest, men det er latteren folk husker." },
      `### Hvem snakker hun til?

På overflaten svarer hun motstandere av stemmerett. De fleste av dem sitter ikke i salen. De virkelige mottakerne er medlemmene som nøler, og hun gjør det lett for dem å bytte mening. De slipper å innrømme at de har tatt feil. De kan le med. Når du analyserer en tale, må du skille mellom den det blir snakket *til*, og den det blir snakket *om*.

En ærlig analyse spør også om noe skurrer. Gjengir hun motparten rettferdig, eller lager hun en *stråmann*, en svakere utgave som er lett å velte? Hun kaller påstanden en «formel». Det er et lite puff. Men hun velger ikke det dummeste argumentet, og hun bruker det motparten faktisk sa: at kvinner manglet politiske evner.

Kvinner fikk stemmerett i Norge på lik linje med menn i 1913. Krog opplevde det. I talen hadde hun sagt at det kanskje ville vokse opp en ny slekt av kvinner før de sto ved målet. Det tok 28 år.

### Åpent brev, minnetale og forord

Sakprosa låner former. Et *åpent brev* er adressert til én og skrevet for alle. En *minnetale* over noe annet enn et menneske kan være en politisk tekst. Et *forord* kan be om unnskyldning på vegne av en hel klubb. Spør alltid: Hvem står det på konvolutten, og hvem er det egentlig til?` ],
      oppg: [
        { grad: 2, sp: `Finn et eksempel på hvert grep i utdraget: a) innrømmelse b) ironi c) oppramsing d) metafor`, svar: `a) «Det er vist sandt, at de færreste kvinder …» b) «hellig grund», «skrøbelige væsener» c) «kjævl om ord, personlig forfølgelse, skjældsord …» d) «det er nu engang ikke olympen, vi vil storme»` },
        { grad: 3, sp: `Beskriv den retoriske situasjonen i talen med tre punkter: problemet som haster, publikum og det som står i veien.`, svar: `Problemet: Stemmerett står ikke på programmet i foreningen. Publikum: medlemmer som kan endre det, noen skeptiske. Hindringer: frykt for at saken går for langt, og påstanden om at kvinner mangler politiske evner.` },
        { grad: 4, sp: `Et annet sted i talen sier Krog dette om «de specielt kvindelige egenskaber»: *Enten* har de virkelig verdi og vil ikke forsvinne om kvinner får stemme, *eller* de er kunstige, og da er det ingen grunn til å sørge over dem. Er dette et godt argument eller et falskt dilemma?`, svar: `Et falskt dilemma later som om det bare finnes to muligheter. Her kan man innvende at noe kan være verdifullt og likevel skjørt, slik et språk kan være. Da er det en tredje mulighet. Styrken er at hun tvinger motparten til å forklare hvorfor noe så naturlig skulle være så lett å miste. Et godt svar ser begge deler.` },
        { grad: 5, sp: `Skriv et kort innlegg (150–200 ord) til et møte på skolen din, der du ber om noe tilhørerne nøler med. Bruk innrømmelsen til Krog som modell. Skriv så tre setninger om hvem som egentlig er mottakeren.`, svar: `Oppskriften: Gjengi innvendingen rettferdig, gi den rett i noe, vis hva den forutsetter, og la tilhøreren slippe ut uten å tape ansikt. Mottakeren er ofte dem som ikke har bestemt seg, ikke motstanderen.` }
      ], antall: [1, 0, 1, 1, 1] },
    { navn: "Lyd, lys og blikk", ferd: ["l13-sammensatte"], km: "KM14240", inn: [
      `En *sammensatt tekst* bruker flere uttrykksformer samtidig: skrift, bilde, tale, musikk, bevegelse, farge og utforming. En uttrykksform kalles også en *modalitet*, og teksten er *multimodal*. Hver av dem er god til noe. Et kart viser hvor, en fortelling viser hvorfor. Dette kalles *affordans*, det en uttrykksform er særlig godt egnet til. Et ansikt i ti sekunder kan si noe en roman måtte ha brukt tre sider på.

Her er starten på en kortfilm. Den er laget for boka og heter *Noen ringer på*.`,
      { f: film13, t: "Bildemanus. Lyd 1: skritt. Lyd 2: et kort ring. Lyd 3: dempet musikk inne fra leiligheten. Lyd 4: musikken blir skrudd av." , stor: true },
      `### Bildet

*Utsnittet* er hvor mye vi får se. Et *totalbilde* viser stedet, som i rute 1. Et *nærbilde* viser en detalj og sier at den er viktig, som i rute 2.

*Perspektivet* er hvor vi ser fra. I *fugleperspektiv* ser vi ovenfra, og mennesker blir små. I *froskeperspektiv* ser vi nedenfra, og de blir store og gjerne mektige. I rute 3 er perspektivet *subjektivt*: Vi ser gjennom kikkhullet sammen med den som bor der. Mannen smiler, men linsa gjør smilet for bredt.

En *vektor* er en linje eller retning som leder blikket: en arm, et blikk, en vei, skrå regnstreker. I rute 2 er fingeren en vektor mot klokka. I rute 4 peker lyset mot oss.

### Lyden

*Diegetisk lyd* hører til i handlingen. Personene kan høre den: skrittene, ringeklokka, radioen på kjøkkenet. *Ikke-diegetisk lyd* er lagt på for publikum, som filmmusikk og fortellerstemme. I denne filmen er all lyden diegetisk, og det er et valg. Når musikken i rute 4 blir skrudd av, er det noen som gjør det. Vi skjønner at det er folk hjemme, og at de ikke vil åpne. Stillheten er det sterkeste lydsignalet i filmen.

Legg merke til at bildet i rute 4 aldri viser et menneske. To skygger er nok. Det kalles *ellipse* når noe viktig er utelatt og vi må fylle det ut selv.

### Klippet

*Klippingen* bestemmer rekkefølge og tempo. *Parallellklipping* veksler mellom to steder, så vi tenker på dem sammen. Hadde filmen klippet mellom mannen i trappa og en familie som holder pusten, ville vi hatt sympati med begge. Slik den er nå, vet vi ikke hvem vi skal være redde for.

### Når lyd og bilde er uenige

Lystig musikk over bilder av et sammenrast hus gir en vond følelse. Uttrykksformene står i *kontrast*, og meningen oppstår mellom dem. Det samme skjer når en reklame viser et rolig hav og overskriften sier *krise*. Spør alltid: Sier modalitetene det samme, utfyller de hverandre, eller motsier de hverandre?

### En podkast har også bilder`,
      { f: manus13([["", "Lyden av en ringeklokke. Lang pause. Skritt i en trapp, langsomt nedover."], ["Verten", "(hvisker) Det var den sjette døra. Han heter Tore, og han samler inn til en turistforening."], ["Tore", "De er hjemme. En hører det på at det blir stille."], ["Verten", "Hva gjør du da?"], ["Tore", "Går. En skal ikke stå og høre på at folk er stille."], ["", "Skritt. En ny ringeklokke, lysere enn den forrige."]]), t: "Fra podkasten «Oppgangen», episode 3. Manus skrevet for boka.", stor: true },
      `Podkasten har ingen bilder, men vi ser trappa for oss. Skrittene er *reallyd*, altså lyd fra stedet. De to klokkene er ulike, så vi hører at vi har flyttet oss. Verten hvisker, og det gjør oss til medskyldige: Vi står også utenfor døra. Lyd er spesielt godt egnet til nærhet, og stemmen er det nærmeste vi kommer en fremmed.

### Se scenen tre ganger

Når du skal analysere en film eller serie, holder det ikke å se den én gang. Se en kort scene på ett til to minutter tre ganger, og ha en ny oppgave hver gang.

- *Uten lyd:* Skriv ned utsnitt, perspektiv, farger og vektorer. Hvor ser du først?
- *Bare lyd:* Lukk øynene. Hva er diegetisk, hva er lagt på, og når er det stille?
- *Alt sammen:* Hvor sier lyd og bilde det samme, og hvor skurrer det?

Noter tidspunktet for hvert funn. «02:14, klippet kommer før hun har svart» er et belegg på samme måte som et sitat. Velg deretter de to funnene som henger sammen, og la resten ligge. En analyse med tolv grep er en handleliste. To grep som gjør det samme på hver sin måte, er begynnelsen på en tolkning.` ],
      oppg: [
        { grad: 1, sp: `Er lyden diegetisk eller ikke-diegetisk? a) ringeklokka i kortfilmen b) en fortellerstemme som sier «Slik begynte det» c) sangen en person nynner mens hun låser opp d) dyster musikk før døra går opp`, svar: `a) diegetisk b) ikke-diegetisk c) diegetisk d) ikke-diegetisk, med mindre noen i scenen spiller den` },
        { grad: 3, sp: `Bytt lyden i rute 4: I stedet for at musikken blir skrudd av, hører vi en lys barnestemme. Hvordan endrer det tolkningen av hele filmen?`, svar: `Da vet vi at det er barn i leiligheten, kanskje uten voksne. De to skyggene blir små føtter, eller en voksen som hysjer. Mannen med det brede smilet blir mer truende, eller vi får vite at han har skremt et barn uten å ville det.` },
        { grad: 4, sp: `Skriv lydsporet til en scene på 30 sekunder der noen kommer hjem og skjønner at noe er galt. Bruk minst fire diegetiske lyder, én stillhet og ingen replikker. Forklar funksjonen til stillheten.`, svar: `Eksempel: Nøkkel i lås. Dør. Jakke mot krok. «Klikk» fra kjøleskapet som slår seg av. Stillhet. En dryppende kran. Stillheten virker fordi vi har vent oss til en lyd uten å vite det. Når kjøleskapet stopper, hører personen det vi hører.` },
        { grad: 5, sp: `Samme fortelling, to modaliteter: Skriv rute 1–4 om til en novelleåpning på 120–150 ord fra den som står bak kikkhullet. Drøft kort hva du måtte legge til, og hva som gikk tapt.`, svar: `Novellen kan gi tanker og fortid («Forrige gang jeg åpnet …»), og det gir oss en grunn til at døra er lukket. Det som går tapt, er usikkerheten: Filmen lar oss ikke vite. Et godt svar bruker ordet affordans om forskjellen.` }
      ], antall: [1, 1, 1, 1, 1] },
    { navn: "Samtykkevinduet", ferd: ["l13-sammensatt-tekst"], km: "KM14240", inn: [
      `Den teksten du oftest svarer på, leser du nesten aldri. Den kommer før du får lese det du skulle, den vil deg vel, og den har en stor knapp.`,
      { f: samtykke13, t: "Samtykkevindu, tegnet for boka.", stor: true },
      `### Les den som en tekst

**1 Bildet.** Ei åpen dør med hjerte er blikkfanget. Den gir varme og gjestfrihet. Men hvem er det som blir sluppet inn? Teksten på knappen sier at det er du. I virkeligheten er det nettstedet og partnerne som vil inn til deg. Metaforen er snudd.

**2 Overskriften.** «Vi bryr oss om personvernet ditt!» bygger etos. Setningen står rett over en knapp som ber deg gi fra deg personvernet. Utropstegnet er vennlig. Innholdet står i kontrast til handlingen.

**3 Den grønne knappen.** Størrelse, farge og plassering gjør den til den naturlige veien videre. Grønt er *kjør* i trafikken. Ordene står i jeg-form, «slipp *meg* inn», så det er du som sier det.

**4 Det andre valget.** Lysegrå skrift på hvitt har *lav kontrast*. «Administrer valg» høres ut som arbeid. Det står ikke *nei* noe sted. Tallet 147 er informasjon som er gjort så liten at den er sann uten å bli lagt merke til.

**5 Trøsten.** «Du kan alltid ombestemme deg» er sant og gjør det første ja-et lettere. Det er foten i døra.

Slik utforming kalles gjerne *manipulerende design*. Den tvinger ingen. Den gjør ett valg lett og det andre tungt. Datatilsynet skrev i 2025, da nye regler om informasjonskapsler kom, at et samtykke bare er gyldig når det er like lett å si nei som ja.`,
      { f: soyler13("Hvor mange sa ja til det store skiltet?", [["Ikke spurt før", 16.7, GRA13, "17 %"], ["Annen sak, underskrift", 47.4, OKER13, "47 %"], ["Annen sak, skilt", 47.6, OKER13, "48 %"], ["Samme sak, underskrift", 47.8, OKER13, "48 %"], ["Samme sak, skilt", 76, ROD13, "76 %"]], { mx: 100, x0: 236 }), t: "Freedman og Fraser (1966), tabell 2. Mellom 19 og 25 personer i hver gruppe." },
      `### Et diagram er også en tekst

Diagrammet over har en akse som begynner på null, og det står hvor mange som er spurt. Med rundt tjue personer i hver gruppe er forskjellen mellom 47 og 48 tilfeldig, mens avstanden fra 17 til 76 er stor. Andre diagrammer vil at du skal føle før du regner. Begynner aksen på 50, kan 51 og 55 se ut som en maur ved siden av en elefant. Da er *aksen avkortet*. Det kan være greit når små forskjeller betyr mye, men da må det sies tydelig.

### Hvordan ord og bilde virker sammen

Den franske teoretikeren Roland Barthes ga oss i 1964 to nyttige ord. Ved *forankring* forteller ordene hvordan vi skal forstå bildet, slik en bildetekst gjør. Ved *avløsning* gir ord og bilde ulike deler av meningen, slik det ofte er i tegneserier: Replikken sier «Ja da», og regnet i neste rute sier noe annet. En avisforside kan også motsi seg selv. Overskriften roper *kaos*, og i den lille teksten står det at politiet hadde en rolig kveld. Begge deler er trykt. Bare det ene blir lest av alle. Å velge hva som blir stort, er å *vinkle*.

### Når reklamen har på seg avisklær

Noen sammensatte tekster låner form fra en sjanger vi stoler på. En annonse kan være satt opp som en artikkel, med ingress, bilde av en ekspert og en rolig skrift. Dette er *sjangerblanding*. Grepet virker fordi vi leser artikler med lavere skuldre enn reklame. Reklame skal være merket, men merkingen kan stå i liten, lysegrå skrift. Da følger avsenderen regelen og gjør den samtidig vanskelig å oppdage.

En annen variant lar deg si noe dumt om deg selv for å slippe unna: «Nei takk, jeg vil betale for mye.» Teksten på knappen er skrevet av dem, men det er du som må «si» den. Når du analyserer slike tekster, bør du sitere knappene. De er replikker.`,
      { regel: `**Tre spørsmål til en skjerm.** Hva er lettest å gjøre her? Hvem tjener på det? Hva ville det kostet å gjøre det andre like lett?` },
      { snakk: `Finn et samtykkevindu, en avmeldingsside eller en app som vil at du skal bli. Beskriv den for de andre uten å vise den fram. Klarer de å gjette hva avsenderen vil?` } ],
      oppg: [
        { grad: 2, sp: `Forankring eller avløsning? a) Bilde av en tom stol med teksten «Lærer Hansens stol etter 31 år». b) Tegneserierute: En gutt sier «Jeg er ikke redd», og bak ryggen holder han en bamse.`, svar: `a) Forankring: Teksten forteller hva stolen betyr. b) Avløsning: Bildet gir en opplysning som ikke står i replikken, og som motsier den.` },
        { grad: 3, sp: `Tegn om samtykkevinduet slik at det er like lett å si nei som ja. Skriv hva du har endret i tekst, farge, størrelse og plassering.`, svar: `Eksempel: To like store knapper i samme farge ved siden av hverandre, «Godta» og «Avslå». Overskriften sier hva saken gjelder: «Kan 147 selskaper få vite hva du gjør her?» Bildet er fjernet, eller viser dem som vil inn.` },
        { grad: 4, sp: `Forskerne lot folk si ja uten press. Er grepet likevel manipulerende? Drøft forskjellen mellom å overbevise og å manipulere i 150–200 ord, med samtykkevinduet som eksempel.`, svar: `Et mulig skille: Den som overbeviser, tåler at mottakeren forstår hva som skjer. Den som manipulerer, er avhengig av at mottakeren ikke gjør det. Motargument: All tekst velger ut og framhever, og grensen er glidende. Forskerne forklarte ikke hensikten på døra. Et godt svar tester skillet på vinduet: Ville det virket like godt med en merknad om hvorfor knappen er grønn?` },
        { grad: 5, sp: `Gjør samtykkevinduet om til en kort, ærlig replikkveksling ved ei dør mellom nettstedet og leseren. Skriv 10–14 replikker, og analyser deretter hvilke retoriske grep som forsvant da teksten ble dialog.`, svar: `I en dialog kan leseren svare «Hvem er de 147 bak deg?», og da faller mye av virkningen. Farge, størrelse og plassering forsvinner. Det samme gjør tempoet: Et vindu skal lukkes fort, mens en samtale tar tid. Høflighet kan ta over som pressmiddel.` }
      ], antall: [1, 0, 1, 1, 1] },
    { navn: "Fra grep til tese", ferd: ["s13-retorisk-artikkel"], km: "KM14242", inn: [
      `En svak retorisk analyse *nevner* grep. En middels analyse *forklarer* hva hvert grep gjør. En god analyse *vurderer* hvordan grepene virker sammen i akkurat denne situasjonen, og samler det i en tese. Teksten under er skrevet for boka. Tenk deg at den sto i en lokalavis.`,
      { les: "Foten i døra", tekst: `I to somre solgte jeg alarmer fra dør til dør. Jeg var god til det. Jeg sier det med en gang, for du bør vite hvem som snakker.

Det første vi lærte, handlet ikke om alarmer. Vi lærte å be om et glass vann. Den som henter vann til deg, har allerede hjulpet deg én gang. Det andre vi lærte, var navnet på naboen. «Jeg kommer rett fra Berit», sa vi, og det var sant. Berit hadde sagt nei.

Vi lærte å kalle det en samtale. Vi lærte å kalle prisen en investering og frykten trygghet. Vi lærte aldri å gå.

En dag i august åpnet en mann på rundt åtti. Han hentet vann. Han viste meg bildene i gangen. Etter førti minutter skrev han under på en avtale på tre år, og da jeg gikk, sa han: «Kom gjerne igjen.» Han trodde det var et besøk.

Selskapet har rett i én ting: Ingen blir tvunget. Døra kan lukkes. Men den som har vært alene i en uke, lukker den ikke, og det visste vi.

Derfor ber jeg deg om å være uhøflig. Kjøp aldri noe i din egen dør. Si takk, si nei, og lukk. Det er ikke mannen på trappa du avviser. Det er manuset hans.

Og til deg som hentet vann: Jeg skulle ha bedt om å få sitte litt til og latt permen ligge i sekken.`, av: "Kronikk av Emil Moen, 21 år. Tekst og navn er diktet opp for boka" },
      { tab: [["Grep", "Slik ser det ut", "Hva det gjerne gjør"], ["Personlig erfaring", "«I to somre solgte jeg …»", "bygger etos: Han vet hva han snakker om"], ["Innrømmelse av motargument", "«har rett i én ting»", "tar vinden ut av svaret før det kommer"], ["Anafor", "«Vi lærte … Vi lærte …»", "gir rytme og samler opp skyld"], ["Kontrast", "«prisen en investering»", "avslører ord som skjuler noe"], ["Direkte henvendelse", "«Derfor ber jeg deg …»", "gjør leseren ansvarlig"], ["Tankeeksperiment", "«Forestill deg at …»", "lar oss prøve en situasjon uten å stå i den"], ["Sammenligning med noe hverdagslig", "«Det koster en tyggis.»", "gjør et tall lite eller stort"], ["Allusjon", "«Havet gir, og havet tar.»", "låner tyngde fra en kjent tekst"]], t: "Åtte grep. De tre siste er ikke brukt i kronikken, men du møter dem i oppgavene." },
      `### Oppbygningen

En retorisk analyse følger gjerne en fast vei. *Først* presenterer du teksten, avsenderen og situasjonen. *Så* gjør du rede for budskapet og formålet. *Deretter* analyserer du appellformer og virkemidler med eksempler. *Til slutt* vurderer du hvordan teksten virker, og på hvem. Tesen kan stå allerede i innledningen, og da vet leseren hva alle eksemplene skal brukes til.

En tese i en retorisk analyse må si noe om *hvordan* teksten virker. «Moen er kritisk til dørsalg» er et referat. «Moen bruker etos, logos og patos» passer til alle tekster som er skrevet. «Moen vinner tillit ved å ta på seg skylda» er en tese, for den kan begrunnes, og noen kan være uenige.`,
      { f: merk13(`Kronikken «Foten i døra» er skrevet av Emil Moen. Han bruker etos, logos og patos. [1] Etos får han fordi han har jobbet som selger selv. Patos får han når han forteller om den gamle mannen. Da synes vi synd på ham. [2] Det er også mye gjentakelse, «Vi lærte». Det gir god rytme. [3] Han bruker ikke så mye logos, for det er ingen tall i teksten. [4] Alt i alt er dette en overbevisende tekst.`, ["Passer til en hvilken som helst kronikk.", "Riktig, men hvorfor virker det *her*?", "Forklarer, men stopper før betydningen.", "Logos er mer enn tall. Hele forklaringen på hvordan salget virker, er logos."], { tittel: "Middels besvarelse, utdrag" }), t: "Grepene er funnet. De henger ikke sammen.", stor: true },
      { f: merk13(`I kronikken «Foten i døra» advarer den tidligere selgeren Emil Moen mot dørsalg. Han vinner leserens tillit ved å ta på seg skylda, men metoden han advarer mot, bruker han også selv. [1]

Situasjonen er krevende. Moen skriver i lokalavisa, der både selgere, kunder og «Berit» kan lese ham. Den som har lurt folk, har i utgangspunktet svak etos. Derfor begynner han med det verste: «Jeg var god til det.» Når han sier det selv, kan ingen andre avsløre det, og ærligheten blir hans viktigste kapital. [2]

Midtdelen er en bruksanvisning. Vannglasset, naboens navn og de nye ordene blir forklart ett for ett, og leseren forstår mekanismen. Det er logos uten et eneste tall. [3] Samtidig bygger anaforen «Vi lærte» opp en skyldfølelse som ender i den korteste setningen i avsnittet: «Vi lærte aldri å gå.»`, ["Tese med spenning i. Den gir analysen noe å bevise.", "Etos knyttet til situasjonen, ikke bare til yrket.", "Bruker begrepet presist."], { tittel: "Svært god besvarelse, første del" }), t: "Tesen styrer hva som blir tatt med.", stor: true },
      { f: merk13(`Så kommer mannen på åtti. Fortellingen er knapp, og det gjør den sterk. «Han trodde det var et besøk» sier alt om hva som ble solgt, uten et eneste følelsesord. [1]

Her begynner tesen min å bite. Moen har fått oss til å si ja til noe lite: at han er ærlig. Så sier vi ja til fortellingen, og til slutt ber han oss om det store, å lukke døra for alle. Det er foten i døra, brukt på leseren. [2] Forskjellen er at han viser grepet mens han bruker det. Den som har lest andre avsnitt, kan kjenne det igjen i sjette.

Appellen er likevel sårbar. En fersk selger som trenger jobben, vil neppe kjenne seg igjen i «manuset», og Moen nevner ikke at noen kjøper ved døra med vilje. [3] For leseren som har sagt ja uten å ville det, treffer kronikken godt. Den gir ikke skam. Den gir en setning å si. [4]`, ["Tolker det teksten *ikke* sier.", "Samler grepene i tesen.", "Vurderer og peker på en svakhet.", "Konklusjon om virkning på en bestemt mottaker."], { tittel: "Svært god besvarelse, andre del" }), t: "Vurderingen er knyttet til mottakeren.", stor: true },
      `### Fra eksempel til betydning

Hvert avsnitt i den gode besvarelsen går samme vei: *eksempel → grep → virkning → betydning i situasjonen*. Det siste leddet skiller karakterene fra hverandre. «Anaforen gir rytme» er riktig om alle anaforer. «Anaforen samler opp skyld og gjør siste setning til en dom» er bare riktig her.

Vurder også hva grepet koster. Ironi samler dem som er enige, og støter bort dem du trenger. En innrømmelse kan gi tillit eller sluke hele teksten. En tydelig oppfordring er lett å følge og lett å avvise. Den som bare roser virkemidlene, har skrevet en anmeldelse med terningkast seks.` ],
      oppg: [
        { grad: 2, sp: `Tese eller ikke? a) «Kronikken er på omtrent 250 ord.» b) «Kronikken gjør skammen til et felles problem og ikke leserens eget.» c) «Moen bruker mange virkemidler.»`, svar: `b) er en tese: Den sier hvordan teksten virker, og kan diskuteres. a) er et faktum, og c) passer til alle tekster.` },
        { grad: 3, sp: `Skriv avsnittet om «Kom gjerne igjen» med alle fire leddene: eksempel, grep, virkning, betydning i situasjonen.`, svar: `Eksempel: «Når mannen sier «Kom gjerne igjen», er replikken ironisk uten at han vet det. Vi vet mer enn ham, og det gjør vondt. For en leser i samme bygd kan mannen være en nabo, og da blir spørsmålet om dørsalg også et spørsmål om hvem som ellers ringer på.»` },
        { grad: 4, sp: `Skriv svaret fra selskapet, 120–180 ord. Bruk minst to av grepene i tabellen. Vurder så: Hva er det vanskeligste å svare på, og hvorfor?`, svar: `Et klokt svar innrømmer noe først og unngår å angripe Moen. Det vanskeligste er vannglasset, for det er konkret og lett å huske. Et svar som bare sier at selskapet følger loven, bekrefter inntrykket av et manus.` },
        { grad: 5, sp: `Skriv en retorisk analyse (600–800 ord) av en tekst fra denne uka: en tale, et innlegg, en kampanje eller en reklame. Lag tesen først, og ta med minst én svakhet ved teksten.`, svar: `Kontroller: Sier tesen noe om hvordan teksten virker? Er situasjonen brukt i analysen eller bare presentert? Har hvert avsnitt et eksempel og en betydning? Er vurderingen knyttet til en bestemt mottaker?` }
      ], antall: [1, 1, 1, 1, 1] },
    { navn: "Skrive om det du ser", ferd: ["s13-sammensatt"], km: "KM14240", inn: [
      { rad: [{ f: plakat13, t: "Plakat, laget for boka. «Oppgang B» er en oppdiktet beboerforening." }] },
      `Den som leser analysen din, har kanskje ikke sett teksten. Du må få leseren til å se den, men uten å beskrive alt. Regelen er tre ledd: *beskriv, navngi, forklar*.

- *Beskriv* det du ser eller hører, så nøyaktig at det ikke kan forveksles med noe annet: «Hele plakaten er holdt i gråtoner, bortsett fra ringeklokka, som lyser gult.»
- *Navngi* grepet med fagbegrep: «Klokka blir blikkfang gjennom *fargekontrast*.»
- *Forklar* funksjonen: «Det eneste lyspunktet er det stedet der betrakteren kan gjøre noe.»

Mangler det første leddet, svever begrepet. Mangler det andre, blir det en opplevelse. Mangler det tredje, blir det en liste. Rekkefølgen kan du variere når du er blitt trygg.

### Ord som ikke sier noe

*Fint, spennende, profesjonelt, fanger blikket, passer godt til teksten.* Slike ord kan stå om hva som helst. Test setningen din: Kan den flyttes til en annen plakat uten at noen merker det? Da må den skrives om.`,
      { tab: [["Kan stå overalt", "Kan bare stå her"], ["Fargene skaper stemning.", "Gråtonene gjør at det ser ut som tidlig morgen eller sen kveld, tida da ingen ringer på."], ["Teksten er kort og god.", "«Ring på.» er to ord og en ordre, og punktumet gjør at den ikke kan diskuteres."], ["Bildet passer til teksten.", "Avisene viser tida som er gått, og teksten setter en ukedag på den."]], t: "Allmenne og konkrete setninger om den samme plakaten." },
      `### Samspillet

I en analyse av en sammensatt tekst er det samspillet som teller mest. Ta teksten på plakaten alene: «Naboen din har ikke hentet avisa siden tirsdag.» Den kan stå i et vaktmesterskriv. Ta bildet alene: ei dør og noen aviser. Det kan være ferie. Først når de står sammen, oppstår uroen. Teksten *forankrer* bildet, for den sier hvor lenge avisene har ligget og hvem de tilhører. Samtidig lar begge være å si det viktigste. Hva som kan ha skjedd bak døra, må vi tenke selv.

Se også etter *tomrommet*. Døra dekker over halve plakaten, og den er bare mørk. Der andre plakater ville hatt et ansikt, er det ingen.

### Hvor mye skal du beskrive?

Så mye at leseren kan følge deg, og ikke mer. Begynn med ett overblikk i en setning: hva slags tekst det er, hvem som har laget den, og hva den viser. Gå så rett til det viktigste. Leseveien din er ofte en god disposisjon. Hva så du først, hva så du etterpå, og hva la du merke til først da du så en gang til? På plakaten er rekkefølgen døra, klokka, teksten og til slutt avisene. Det siste er interessant i seg selv. Mange overser haugen, slik de kan ha oversett den i sin egen oppgang.

Er teksten lagt ved oppgaven, vet sensor hvordan den ser ut. Du skal likevel vise *hvilken* detalj du bygger på. Beskrivelsen er sitatet ditt.

### Et kortsvar

Oppgaven var: *Gjør rede for hvordan tekst og bilde virker sammen i plakaten, og forklar hva formålet er.* Svaret er på omtrent 210 ord og skrevet for boka.`,
      { f: merk13(`Plakaten fra Oppgang B vil få oss til å ringe på hos en nabo vi kanskje ikke kjenner. Den gjør det ved å la både bildet og teksten slutte ett skritt for tidlig. [1]

Bildet viser ei lukket dør i mørkegrått med fem aviser foran. Ingen mennesker er med. Haugen forteller at tida har gått, og døra at ingen har åpnet. Øverst står det med liten skrift, nesten som i et vaktmesterskriv: «Naboen din har ikke hentet avisa siden tirsdag.» Setningen forankrer bildet i tid og gjør det personlig med «din». Likevel sier den ikke at noe er galt. [2] Den uroen lager vi selv, og derfor virker den sterkere enn en advarsel.

Det eneste som ikke er grått, er ringeklokka. Den lyser gult og er blikkfanget. Samme gulfarge går igjen i oppfordringen «Ring på.», så ord og bilde peker på den samme handlingen. Det er en ordre, men punktumet gjør den rolig. [3] Fargekontrasten gir plakaten en vei ut: Det mørke er problemet, det gule er det du kan gjøre med det.

Appellen er mest patos. Den spiller på dårlig samvittighet, og det kan slå begge veier. Noen vil føle seg anklaget. Men oppgaven vi får, er så liten at den er vanskelig å si nei til. To ord og en finger er nok. [4]`, ["Formål og tese i to setninger.", "Beskriver, navngir og forklarer samspillet.", "Farge som bindeledd mellom modalitetene.", "Vurderer virkningen og slutter konkret."], { tittel: "Et lite skritt for tidlig" }), t: "Kortsvar om en sammensatt tekst.", stor: true },
      `*Vurdering:* Svaret begynner med formålet, bruker fagbegrepene der de trengs, og viser hvordan delene henger sammen. Eleven kunne ha nevnt perspektivet. Vi ser døra rett forfra i øyehøyde, altså fra det stedet der vi ville ha stått.

### Film, lyd og nettsider

Metoden er den samme når teksten beveger seg, men du må si *når* noe skjer: «Musikken stanser idet døra går opp.» Om en podkast kan du skrive: «Fortelleren hvisker når hun gjengir brevet, og gjør lytteren til medskyldig i å lese det.» Et *gjennomgående motiv*, altså noe som kommer igjen gjennom hele teksten, nevner du én gang og følger. Og er innlegget merket som reklame i lysegrå skrift nederst, hører merkingen med til analysen.` ],
      oppg: [
        { grad: 2, sp: `Beskrivelse, fagbegrep eller funksjon? a) «Vi ser døra rett forfra.» b) «Bildet er tatt i normalperspektiv.» c) «Vi blir plassert der naboen ville ha stått.»`, svar: `a) beskrivelse b) fagbegrep c) funksjon. Sammen er de et helt analyseledd.` },
        { grad: 3, sp: `Skriv om til en setning som bare kan stå om denne plakaten: a) «Det er brukt få farger.» b) «Skriften er lett å lese.» c) «Man får lyst til å gjøre noe.»`, svar: `Eksempler: a) «Alt er grått unntatt klokka og de to siste ordene.» b) «Skriften øverst er liten og nøktern som i en beskjed, og først i «Ring på.» blir den stor.» c) «Fordi ringeklokka er det eneste som lyser, ser vi først det stedet der vi kan gjøre noe.»` },
        { grad: 4, sp: `Kampanjen vurderer en ny plakat: samme dør, men med et stort bilde av et gammelt, trist ansikt. Skriv en anbefaling til foreningen på 120–160 ord der du bruker fagbegreper.`, svar: `Argumenter mot: Ansiktet lukker tolkningen, så den som er ensom og tretti, faller ut. Uroen blir til medlidenhet. Tomrommet, der vi fyller inn vår egen nabo, blir borte. Argument for: Et ansikt er et sterkt blikkfang. En god anbefaling velger og begrunner med formålet.` },
        { grad: 5, sp: `Lag en egen kampanje på én side: skisse, tekst på høyst 15 ord og én farge. Skriv så et kortsvar (200–300 ord) om den, som om noen andre hadde laget den.`, svar: `Vurder kortsvaret med de tre leddene: Er alt beskrevet så en som ikke har sett skissen, kan tegne den? Er hvert fagbegrep fulgt av en funksjon? Finnes det minst én innvending?` }
      ], antall: [1, 1, 1, 1, 1] },
    { navn: "Test deg selv: Skålen", km: "KM14242 KM14240", inn: [
      `26. mai 1898 holdt Norsk Kvinnesaksforening gallamiddag på Grand Hotel i Kristiania. Æresgjesten var sytti år gammel og verdensberømt. Han hadde skrevet stykket om Nora. Foreningen skålte for det han hadde gjort for kvinnesaken, og alle ventet på et takk.`,
      { les: "Tale på gallamiddagen", tekst: `Jeg er ikke Medlem af Kvindesagsforeningen. Alt, hvad jeg har digtet, har ikke været ud af nogen bevidst Tendens. Jeg har været mere Digter, mindre Social-Filosof, end man i Almindelighed synes tilbøielig til at tro. Jeg takker for Skaalen, men maa fralægge mig den Ære bevidst at skulle have virket for Kvindesagen. Jeg er ikke engang paa det Rene med, hvad Kvindesag egentlig er. For mig har det staaet som en Menneskesag. Og læser man mine Bøger opmærksomt, vil man forstaa det. Det er nok ønskeligt at løse Kvindespørgsmaalet, saadan ved Siden af; men det har ikke været hele Hensigten. Min Opgave har været Menneskeskildring. Men vistnok er det saa, at naar den er nogenlunde rammende, saa lægger Læseren sine egne Følelser og Stemninger ind. Man tilskriver Digteren det; men nei, det er ikke saa; man digter det smukt og fint om, hver efter sin Personlighed. Ikke alene de, som skriver, ogsaa de, som læser, digter; de er meddigtende; de er mangen Gang mere poesifulde end Digteren selv.`, av: "Henrik Ibsen, 26. mai 1898, etter virksommeord.no" },
      { les: "Fortsettelsen", tekst: `Jeg vil tillade mig med Modification at takke for den Skaal, som er rettet til mig. Thi det ser jeg jo, at Kvinderne har en stor Opgave paa de særlige Omraader, som denne Forening virker for. Jeg vil udbringe en Takkeskaal til Kvindesagsforeningen og ønske den Held og Fremgang.

For mig har det altid staaet som en Opgave at løfte Landet og give Folket et høiere Stade. Under dette gjør sig to Faktorer gjældende: det staar til Mødrene ved anstrengt og langsomt Arbeide at vække en bevidst Følelse af Kultur og Disciplin. Dette maa skabes i Menneskene, før man kan hæve Folket videre. Det er Kvinderne, som skal løse Menneskespørgsmaalet. Som Mødre skal de det. Og kun da kan de det. Heri ligger en stor Opgave for Kvinderne. Tak og Skaal for Kvindesagsforeningen!` },
      `*Tendens* betyr her at teksten vil fram til et bestemt standpunkt. *Med Modification* er *med forbehold*. *Stade* er *nivå*.

### Før du svarer

Talen er blitt lest på mange måter. Noen mener at Ibsen tar avstand fra kvinnesaken. Andre mener at «Menneskesag» er større enn «Kvindesag», og at det er et kompliment. Andre igjen peker på avslutningen, der kvinnene skal løse spørsmålet «som Mødre». Den står i en merkelig kontrast til stykket han skrev nitten år før.

Analyser altså talen, ikke mannen. Du vet hva han hadde skrevet, og det visste salen også. Det er en del av den retoriske situasjonen. Men hva han *egentlig* mente, kan ingen lese ut av en skål.

Tenk på sjangeren. En *takketale* har faste forventninger: en takk, litt beskjedenhet og noe pent om verten. Den som bryter forventningen, blir hørt, og løper en risiko. Se hvor lang tid det tar før takken kommer, og hvilket forbehold den har. Se også på hva han sier om lesere. De er «meddigtende». Det er en teori om litteratur, plassert midt i en middag, og den gir ham en vei ut: Er det kvinnesak i stykkene, er det leserne som har lagt den der.

Bruk også ordene hans mot hverandre. I første del er han *Digter* og ikke *Social-Filosof*. I siste del vil han *løfte Landet* og snakker om disiplin. Hvem er det som holder skålen til slutt? En god analyse tåler at en tekst ikke går helt opp. Skriv da hva som ikke stemmer, og hva det kan bety.`,
      { f: kjede13("Rekkefølgen i en retorisk analyse", [["Situasjon", "Hvem, hvor,|hvorfor nå?", BLA13], ["Budskap", "Hva vil|avsenderen?", GRO13], ["Grep", "eksempel og|virkning", OKER13], ["Vurdering", "Virker det?|På hvem?", ROD13]]), t: "Fire trinn. Tesen kan stå først." } ],
      oppg: [
        { grad: 1, sp: `Hvem er mottakerne, og hva venter de å høre?`, svar: `Medlemmer og gjester i Norsk Kvinnesaksforening. De venter en takk og kanskje en støtteerklæring fra forfatteren av *Et dukkehjem*.` },
        { grad: 2, sp: `Finn to steder der Ibsen er beskjeden, og to der han gjør seg stor. Hvordan virker blandingen på etos?`, svar: `Beskjeden: «maa fralægge mig den Ære», «nogenlunde rammende». Stor: «læser man mine Bøger opmærksomt, vil man forstaa det», «at løfte Landet». Blandingen gjør ham til en som ikke lar seg bruke, men den kan også virke belærende.` },
        { grad: 3, sp: `Forklar funksjonen til setningen «Det er nok ønskeligt at løse Kvindespørgsmaalet, saadan ved Siden af».`, svar: `«Saadan ved Siden af» gjør saken til noe mindre enn det han driver med. I et rom fullt av folk som har viet livet til den, er det frekt eller ærlig. Setningen forbereder skillet mellom kvinnesak og menneskesak.` },
        { grad: 4, sp: `Skriv et kortsvar på 200–300 ord: Gjør rede for den retoriske situasjonen i talen, og forklar hvordan Ibsen prøver å løse den.`, svar: `Gode punkter: Æresgjesten får en ære han ikke vil ha på vertens premisser. Han må takke uten å bli tatt til inntekt for saken. Løsningen er et skille (menneskesak), en teori om leseren (meddiktning) og en skål tilbake. Avslutningen med mødrene samler landet, men svekker poenget for noen av tilhørerne. Vurder: Ble verten hedret eller satt på plass?` },
        { grad: 4, sp: `Lag en sammensatt tekst av talen: Velg ett sitat på høyst ti ord, ett bilde og én farge til et innlegg i et sosialt medium. Hvordan endrer utvalget budskapet?`, svar: `«For mig har det staaet som en Menneskesag» alene ser ut som et slagord for likestilling. «Jeg er ikke Medlem af Kvindesagsforeningen» alene ser ut som det motsatte. Bildet forankrer: Et foto fra middagen gir en annen mening enn ei dør. Utvalg er tolkning.` },
        { grad: 5, sp: `«Kvindesag» eller «Menneskesag»? Drøft hva som vinnes og tapes når en gruppes krav blir gjort allment. Skriv 400–500 ord med minst ett eksempel fra talen og ett fra en annen tekst i boka.`, svar: `Vinning: Flere kan slutte seg til, og kravet blir vanskeligere å avvise. Tap: Det blir uklart hvem som mangler rettigheten, og hvem som må gi fra seg noe. Krog (1885) er et godt motstykke: Hun vil at kvinner skal være «menneskelige individer», og krever likevel stemmerett for kvinner. Svaret trenger ikke lande på én side, men det må vise prisen for begge.` }
      ] }
  ],
  sam: ["Begynn med situasjonen: Hva haster, hvem kan gjøre noe, og hva står i veien?", "Nevne, forklare, vurdere: Det siste leddet løfter analysen.", "Hver modalitet har sin affordans. Se etter om de sier det samme, utfyller eller motsier hverandre.", "Beskriv, navngi, forklar.", "Utforming er også retorikk: størrelse, farge, plassering og kontrast.", "En tese i en retorisk analyse sier hvordan teksten virker, og på hvem."],
  samf: kjede13("Fra eksempel til betydning", [["Eksempel", "Hva står|det?", BLA13], ["Grep", "Hva heter|det?", GRO13], ["Virkning", "Hva gjør|det?", OKER13], ["Situasjon", "Hva betyr|det her?", ROD13]])
}]]);
}
