/* KRLE 5, kapittel 3: kristendommen. Fortellingene er gjenfortalt etter Johannes 20 (Tomas), Matteus 20 (vingården) og Lukas 10 (samaritanen). */
{
BOKER["krle-5"].mer = [...(BOKER["krle-5"].mer || []), () => {
const { S, FA, rd, G, P, L, C, E, R, TX, TL, PENN, toning, fig, scene, slump, byste, FOLK, portrett, kropp, ball, tavle, kortrad, flamme, pilrad, toRinger } = BOKER["krle-5"].v();
// Rommet der én plass var tom
const tomasrom = () => { const krus = (x, y) => G(x, y, 1, P("M-9 -14H9L7 8H-7Z", "#b5714a", 2) + E(0, -14, 9, 3, "#6a3326", 1.6)), pute = (x, f) => P(`M${x - 34} 300q34 -20 68 0q4 20 -4 24h-60q-8 -4 -4 -24z`, f, 2.4), n = 11;
  return scene(1000, 350, R(0, 0, 1000, 350, "#7a5a48") + R(0, 0, 1000, 350, "#2a1d2a55") + [...Array(9)].map((_, i) => L(`M0 ${20 + i * 26}H1000`, "#5d4234", 1.4)).join("") + G(830, 208, 1, P("M-60 0V-130Q-60 -178 0 -178Q60 -178 60 -130V0Z", "#5b3a26", 4) + L("M-30 0V-164M0 0V-176M30 0V-164", "#3a2418", 2.4) + R(-78, -98, 156, 18, "#a87d52", 3, 3) + R(-78, -48, 156, 18, "#a87d52", 3, 3)) + G(120, 150, 1, P("M-40 -40H40V30H-40Z", "#1f2a4d", 4) + [[-22, -20], [10, -28], [24, 4], [-10, 10]].map(q => C(q[0], q[1], 2, "#fff", 0)).join("") + L("M0 -40V30M-40 -5H40", "#3a2418", 5))
    + E(500, 190, 330, 90, "#ffcf7a30", 0) + P("M60 236H940L960 262H40Z", "#a87d52", 3) + R(40, 262, 920, 12, "#7d5a3a", 0, 3) + G(500, 236, 1, P("M-24 0Q-26 -16 0 -18Q26 -16 24 0Z", "#c9824a", 2.4) + flamme(26, -8, 1.2)) + [...Array(n)].map((_, i) => { const x = 90 + i * 82; return i === 8 ? `<ellipse cx="${x}" cy="246" rx="17" ry="7" fill="none" stroke="#fff" stroke-width="2.6" stroke-dasharray="5 5"/>` : i === 5 ? "" : krus(x, 246); }).join("")
    + [...Array(n)].map((_, i) => { const x = 90 + i * 82; return i === 8 ? `<path d="M${x - 34} 300q34 -20 68 0q4 20 -4 24h-60q-8 -4 -4 -24z" fill="none" stroke="#fff" stroke-width="2.6" stroke-dasharray="7 6"/>` : pute(x, ["#8c4a3c", "#5d7a6a", "#b58a4a", "#4a5f86"][i % 4]); }).join(""), { alt: "Et rom med stengt dør om kvelden. Krus og puter står rundt bordet. Én plass er tom." }); };
// Kirkeåret som hjul. Fargene er de som brukes på tekstilene i mange kirker
const kirkeaar = () => { const cx = 210, cy = 200, r1 = 96, r2 = 168, del = [["Advent", 28, "#8a6bb0"], ["Jul", 40, "#fffdf0"], ["Tiden før faste", 32, "#7fb07a"], ["Fastetid", 44, "#8a6bb0"], ["Påsketid", 50, "#fffdf0"], ["Pinse", 14, "#d8432a"], ["Resten av året", 157, "#7fb07a"]], sum = del.reduce((a, d) => a + d[1], 0); let a = -100, u = "", t = "";
  const p = (r, v) => `${rd(cx + r * Math.cos(v * Math.PI / 180))} ${rd(cy + r * Math.sin(v * Math.PI / 180))}`;
  del.forEach(([n, d, f], i) => { const b = a + d / sum * 360, m = (a + b) / 2; u += P(`M${p(r1, a)}L${p(r2, a)}A${r2} ${r2} 0 ${b - a > 180 ? 1 : 0} 1 ${p(r2, b)}L${p(r1, b)}A${r1} ${r1} 0 ${b - a > 180 ? 1 : 0} 0 ${p(r1, a)}Z`, f, 2.4); const [x, y] = p((r1 + r2) / 2, m).split(" ").map(Number); t += C(x, y, 14, "#fffdf7", 2) + TX(x, y + 6, i + 1, { s: 16, v: 800 }); a = b; });
  return fig(760, 400, u + t + TX(cx, cy - 4, "Kirkeåret", { s: 23, v: 800, f: "var(--ink)" }) + TX(cx, cy + 22, "begynner i advent", { s: 15.5, v: 600, f: "var(--ink)" }) + L(`M${cx - 34} 14q14 -8 34 -6m-9 -7l10 7l-9 8`, FA.rod, 3.4)
    + [["1", "Advent", "fire søndager med venting"], ["2", "Jul", "Jesus blir født"], ["3", "Tiden etter jul", "hverdag i kirka"], ["4", "Fastetid", "40 dager før påske"], ["5", "Påsketid", "Jesus dør og står opp"], ["6", "Pinse", "Den hellige ånd kommer"], ["7", "Resten av året", "den grønne tiden"]].map(([n, a, b], i) => C(436, 42 + i * 50, 15, "#fffdf7", 2) + TX(436, 48 + i * 50, n, { s: 17, v: 800 }) + TX(462, 39 + i * 50, a, { s: 18.5, v: 800, a: "start", f: "var(--ink)" }) + TX(462, 59 + i * 50, b, { s: 15.5, v: 500, a: "start", f: "var(--ink)" })).join(""), { maks: 640, alt: "Kirkeåret som et hjul: advent, jul, tiden etter jul, fastetid, påsketid, pinse og resten av året" }); };
// Lønn i vingården: timer og sølvmynter
const vingard = () => { const r = [["klokka 6", 12], ["klokka 9", 9], ["klokka 12", 6], ["klokka 15", 3], ["klokka 17", 1]], x0 = 170, u = 34; return fig(760, 262, TX(x0 + 6 * u, 20, "timer i sola", { s: 16.5, v: 700, f: "var(--ink)" }) + TX(690, 20, "lønn", { s: 16.5, v: 700, f: "var(--ink)" }) + r.map(([t, n], i) => { const y = 34 + i * 46; return TX(x0 - 14, y + 25, t, { a: "end", s: 17, f: "var(--ink)" }) + R(x0, y, n * u, 34, "#e2a21f", 4, 2) + TX(x0 + n * u + 12, y + 24, n, { a: "start", s: 18, v: 800, f: "var(--ink)" }) + C(690, y + 17, 16, "#d5dade", 2.4) + C(690, y + 17, 10, "none", 1.4); }).join(""), { maks: 600, alt: "Fem grupper arbeidere: 12, 9, 6, 3 og 1 time. Alle får én sølvmynt." }); };
const oblat = () => fig(210, 190, P("M66 40H144Q142 92 105 96Q68 92 66 40Z", "#d9b45a", 3) + E(105, 40, 39, 9, "#7a2432", 2.4) + L("M105 96V146", "#d9b45a", 9) + P("M72 160Q105 138 138 160Z", "#d9b45a", 3) + C(172, 140, 24, "#fbf3dd", 2.4) + L("M172 126V154M160 136H184", "#c9b98f", 3), { maks: 150, alt: "Kalk og oblat" });

const kap3 = { navn: "Lillebror og låste dører", f: tavle(["", "M", "Z", "Y", "S", "J", "A"], "kors", ["M302 66C370 80 400 92 440 108", "M302 184C370 170 400 158 440 142"], { i: 0 }), inn: [
  `Den første kampen den høsten vant Hov 4–2 mot Vik. Sindre sto i mål. Det gikk bra, men ingen vil gjøre det om igjen.

Keeperen satt nemlig på første benk i Hov kirke, i kjole og fotballsokker. **Ingrid** holdt et hvitt lys i hånda. Lillebroren hennes sov gjennom to salmer og våknet av vannet. «Han skrek så høyt at organisten mistet tråden», fortalte hun etterpå.

«Hva *gjorde* han for å bli kristen?» spurte Minh. «Han er jo ni uker gammel.»

«Ingenting», sa Ingrid. «Det er liksom poenget.»

«Hos oss er det omvendt», sa Lukas. «Storesøsteren min skal døpes til våren. Hun er seksten og har tenkt på det i to år.»

«Vi døper babyer», sa Zofia. «Men vi gjør det litt annerledes enn dere.»

Alle tre er kristne. De tror på den samme Gud, og de leser den samme boka. Likevel hadde de nok å snakke om i en hel garderobetime.`,
  { f: `<div style="display:flex;justify-content:center;gap:18px;flex-wrap:wrap">${[["ingrid", "Ingrid: Den norske kirke"], ["zofia", "Zofia: Den katolske kirke"], ["lukas", "Lukas: pinsemenigheten"]].map(([n, t]) => `<div style="width:150px;text-align:center;font-family:var(--bhode);font-weight:600;font-size:.84em">${portrett(n)}${t}</div>`).join("")}</div>`, t: "**Finn én ting de tre har felles, og én ting som er ulik, i samtalen over.**" }
], laer: ["hva kristne tror om Gud, Jesus, påske og pinse", "hva som skjer i en gudstjeneste, og hvordan kirkeåret er bygd opp", "at kristne kirker er forskjellige, for eksempel i synet på dåp", "hva de ti bud, budet om nestekjærlighet og fortellinger av Jesus sier om rett og galt"], del: [
  { navn: "Han som ikke var der", ferd: ["kr5-kristendom"], km: "KM14601", antall: [2, 2, 2, 1, 2], inn: [
    `Kristendommen er verdens største religion. Mer enn to milliarder mennesker regner seg som kristne. Midt i den står **Jesus**.

Jesus levde for omtrent to tusen år siden, i det som i dag er Israel og de palestinske områdene. Han var **jøde**, og det var vennene hans også. Han gikk i synagogen og leste de jødiske skriftene. Han gikk fra landsby til landsby, underviste, fortalte liknelser og var sammen med folk som andre ikke ville spise med. Bibelen forteller også at han gjorde syke friske. De som fulgte ham, kalles **disipler**.

Mange kaller ham **Kristus**. Det er ikke et etternavn. Det er gresk og betyr «den salvede», den som Gud har valgt ut. Jøder og muslimer kjenner også til Jesus. Men det er bare de kristne som tror at han er Guds sønn.`,
    `### Fire dager som forandret alt
Romerne styrte landet, og noen var redde for all den oppmerksomheten Jesus fikk. En uke om våren kom det til en slutt. Den uka kaller vi **påske**.`,
    { tab: [["Dagen", "Hva Bibelen forteller"], ["Palmesøndag", "Jesus rir inn i Jerusalem på et esel. Folk vinker med palmegreiner."], ["Skjærtorsdag", "Han spiser et siste måltid med disiplene og vasker føttene deres."], ["Langfredag", "Han blir dømt av romerne og dør på et kors."], ["Påskedag", "Noen kvinner kommer til graven. Den er tom."]] },
    `Kristne tror at Jesus **sto opp fra de døde**. Det er det aller viktigste i kristendommen. Derfor er korset symbolet, og derfor går mange i kirka på søndag: Det var en søndag graven var tom.

Men hva om du ikke var der? Det var én som ikke var det.`,
    { les: "Tomas mangler", av: "Fra evangeliet etter Johannes, kapittel 20. Gjenfortalt.", tekst: `Det var kveld, og døra var låst. Disiplene satt inne, for de var redde. Så sto Jesus midt iblant dem. «Fred være med dere», sa han. De så sårene i hendene hans, og de ble så glade at de nesten ikke kunne snakke.

Tomas var ikke der. Ingen vet hvor han var. Kanskje kjøpte han brød.

Da han kom tilbake, snakket alle på en gang. «Vi har sett ham!»

Tomas så på dem. De var vennene hans, og de pleide ikke å lyve. Likevel sa han: «Hvis jeg ikke får se merkene etter spikrene og kjenne på dem med fingeren min, tror jeg det ikke.»

Åtte dager gikk. Hvordan var det å være den eneste som ikke hadde sett det?

Så var de samlet igjen, og denne gangen var Tomas med. Døra var låst nå også. Jesus sto der. «Kom med fingeren din, Tomas», sa han. «Se på hendene mine.»

«Min Herre og min Gud», sa Tomas.

«Du tror fordi du har sett meg», sa Jesus. «Salige er de som ikke har sett, og likevel tror.»` },
    { f: tomasrom(), t: "Rommet der de ventet. **Hvorfor er én plass tom?**" },
    { tenk: `Mange kaller ham «Tomas tvileren». Er det rettferdig? Hva var det egentlig han ba om?`, svar: `Han ba om å få se det samme som de andre alt hadde sett. Noen synes at han burde stolt på vennene sine. Andre synes at han var ærlig og turte å si at han tvilte. Mange kristne liker fortellingen fordi Tomas får plassen sin tilbake, selv om han tvilte.` },
    `### Vind, ild og tre i én
Femti dager etter påske var disiplene samlet i Jerusalem. Bibelen forteller at det kom en lyd som av en kraftig vind, og at noe som så ut som ildtunger, satte seg på hver av dem. Plutselig kunne de snakke så folk fra mange land forsto dem. Kristne sier at **Den hellige ånd** kom. Dagen heter **pinse**, og mange kaller den kirkens fødselsdag. Pinsemenigheten til Lukas har navnet sitt derfra.`,
    { f: F.bilde("pinse", { navn: true, anim: false }), t: "Pinse. **Hva på bildet viser vinden, og hva viser ilden?**" },
    `Da har du møtt alle tre: Gud som er **Faderen**, Jesus som er **Sønnen**, og **Den hellige ånd**. De fleste kristne tror at dette er *én* Gud, ikke tre. Det kalles **treenigheten**. Det er vanskelig å forklare, og det synes kristne også. Noen sammenligner med vann, som kan være is, vann og damp. Andre synes at bildet ikke er godt nok, og sier at treenigheten er noe man tror på, ikke noe man regner ut.

Det kristne tror, er samlet i en kort tekst som heter **trosbekjennelsen**. Mange sier den høyt sammen i kirka.`,
    { eks: "Hvorfor feirer kristne søndag og ikke lørdag?", los: ["**Begynn med det du vet:** Jesus og disiplene var jøder. De hvilte på lørdag, som er sabbaten.", "**Finn hendelsen:** Bibelen forteller at graven var tom den første dagen i uka, og det var søndag.", "**Koble dem:** De første kristne begynte å samles på søndag for å minnes oppstandelsen.", "**Sjekk om det gjelder alle:** Nesten. Noen få kristne kirker holder fortsatt lørdagen som hviledag."], navn: "Slik finner du grunnen bak en skikk" }
  ], oppg: [
    { grad: 1, sp: `Hvilken dag i påska?\na) Graven er tom.\nb) Jesus rir på et esel.\nc) Jesus dør på korset.\nd) Jesus spiser det siste måltidet med disiplene.`, svar: `a) påskedag b) palmesøndag c) langfredag d) skjærtorsdag` },
    { grad: 2, sp: `Hva har pinse, ild og kirkens fødselsdag med hverandre å gjøre? Skriv to setninger.`, svar: `Bibelen forteller at Den hellige ånd kom som ildtunger til disiplene i pinsen. Etterpå begynte de å fortelle om Jesus til mange, og derfor kaller mange dagen kirkens fødselsdag.`, linjer: 3 },
    { grad: 3, sp: `Skriv dagboka til Tomas for de åtte dagene mellom de to besøkene. Lag minst tre korte dager.`, svar: `Det finnes ikke noe riktig svar. Få gjerne med at han både er sint, lei seg og nysgjerrig, og at han fortsatt er sammen med vennene sine selv om han ikke tror dem.`, linjer: 6 },
    { grad: 5, sp: `En klassekamerat sier: «Jesus var den første kristne.» Rakel sier: «Jesus var jo jøde.» Hvem har rett? Forklar så begge forstår.`, svar: `Rakel har rett i at Jesus var jøde hele livet. Kristendommen ble til etterpå, blant dem som trodde at han var Kristus og hadde stått opp. Klassekameraten har rett i at alt begynte med ham. Kristne mener at han var mer enn en vanlig lærer, og jøder er ikke enige i det.`, linjer: 5 }
  ] },
  { navn: "Tre kirker og ett år", km: "KM14601 KM14610", inn: [
    `En **gudstjeneste** i Hov kirke tar litt over en time. Ingrid kan rekkefølgen, for hun pleier å telle ned.`,
    { f: pilrad([["Klokkene", "ringer"], ["Salmer", "og bønn"], ["Lesning", "fra Bibelen"], ["Preken"], ["Nattverd"], ["Velsignelse"]], { w: 142, h: 70, g: 34, s: 17 }), t: "En vanlig gudstjeneste i Den norske kirke. Ordet betyr å tjene Gud." },
    `Folkene som hører til kirka, kalles **menigheten**. De synger **salmer**, sier trosbekjennelsen og ber **Fadervår**, den bønnen Bibelen sier at Jesus lærte disiplene. Presten holder en **preken**, en tale som forklarer bibelteksten. Til slutt gir hun **velsignelsen**, et ønske om at Gud skal passe på alle som går ut.`,
    { f: F.bilde("kirke", { navn: true, anim: false }), t: "I Hov kirke. **Finn stedet der lillebroren til Ingrid våknet.**" },
    `### Vann, brød og vin
Noen handlinger er helt spesielle. De kalles **sakramenter**, hellige handlinger. Den norske kirke har to: dåp og nattverd. Den katolske kirken har sju. Der er blant annet konfirmasjon, ekteskap og skriftemål også sakramenter.

I **dåpen** øser presten vann over hodet tre ganger, i Faderens, Sønnens og Den hellige ånds navn. Barnet har **faddere**, som skal be for det og være der når det trengs. Mange steder får barnet et **dåpslys**. Lyset minner om at Jesus kalte seg verdens lys.`,
    { f: oblat(), t: "Vinen er i **kalken**. Brødet er ofte en flat **oblat**.", side: true },
    `**Nattverden** er til minne om det siste måltidet. Folk får et lite brød og en slurk vin eller druesaft. Mange kristne tror at Jesus er til stede i måltidet, og kirkene forklarer *hvordan* på litt ulike måter.`,
    `### Vi hører til tre steder
Zofia ble litt lei av å høre at «slik gjør vi det i kirka». «Hvilken kirke?» sa hun. Så de laget en tabell i garderoben.`,
    { tab: [["", "Ingrid: Den norske kirke", "Zofia: Den katolske kirke", "Lukas: pinsemenigheten"], ["Søndag heter det", "gudstjeneste", "messe", "møte"], ["Lederen", "prest, kvinne eller mann", "prest, bare menn, og de gifter seg vanligvis ikke", "pastor eller forstander"], ["Dåp", "mest babyer", "mest babyer", "de som selv har valgt å tro"], ["Musikken", "orgel og salmer", "orgel, kor og salmer", "ofte band og lovsang"], ["Noe særegent", "biskoper i hele landet, og kongen er medlem", "paven i Roma, Maria og helgenene, skriftemål", "Den hellige ånd og bønn for syke er viktig"]], t: "Hver kolonne er *en* menighet. I andre menigheter kan noe være annerledes." },
    `I familien til Lukas er det storesøsteren Naomi som skal døpes. Hun skal gå ned i et basseng, og pastoren skal dyppe henne helt under vann. «Først må hun si at hun tror», sa Lukas. «En baby kan jo ikke si noe.»

«Men er ikke det litt av grunnen?» sa Ingrid. «At man får det *før* man har gjort noe som helst?»

Der hadde de funnet det kristne har diskutert i hundrevis av år. Er dåpen Guds gave til et barn som ikke kan noe ennå? Eller er den et menneskes svar til Gud? Kirkene svarer ulikt, og begge sider bruker Bibelen.`,
    { rad: [{ f: F.bilde("dap", { anim: false }), t: "Barnedåp ved en døpefont" }, { f: F.bilde("katolsk", { anim: false }), t: "Inne i en katolsk kirke" }] },
    `### Hjulet som begynner i advent
Kristne har et eget år. **Kirkeåret** begynner ikke 1. januar, men den første søndagen i advent. Så går det rundt, fest for fest, og fargene på tekstilene i mange kirker skifter med det.`,
    { f: kirkeaar(), t: "Fargene betyr noe: hvitt for glede, lilla for venting og alvor, rødt for ild og kjærlighet, grønt for vekst." },
    `Zofia mangler alltid én gang om våren også. På **palmesøndag** går den polske familien til messe med «palmer» de har laget selv av tørkede blomster og fargede strå. Lørdagen etter tar de med en kurv med egg, brød og pølse, og presten velsigner maten. «Så må jeg se på pølsa et helt døgn før jeg får spise den», sa Zofia.

Før påske er det **fastetid** i førti dager. Noen kristne lar være å spise kjøtt eller godteri. Andre gir penger til fattige, og mange merker knapt at det er fastetid.`,
    { visste: `**Ortodokse** kristne er den tredje store gruppa i verden, etter katolikkene og de protestantiske kirkene. De feirer ofte påske på en annen dag, fordi de regner den ut med en eldre kalender. I en ortodoks kirke er det fullt av ikoner, og de fleste står under hele gudstjenesten.` }
  ], oppg: [
    { grad: 1, sp: `Hva heter det?\na) talen til presten\nb) sangene i kirka\nc) dem som lover å være der for barnet som døpes\nd) det flate brødet i nattverden`, svar: `a) preken b) salmer c) faddere d) oblat` },
    { grad: 1, sp: `Hvilken farge passer i kirka?\na) påskedag\nb) pinse\nc) den andre søndagen i advent`, svar: `a) hvitt b) rødt c) lilla` },
    { grad: 2, sp: `Hvem av de tre kan ha sagt dette: Ingrid, Zofia eller Lukas?\na) «Hos oss var det trommer på søndag.»\nb) «Paven kommer fra et annet land.»\nc) «Presten vår er mamma til en i klassen, og kongen er medlem i samme kirke.»`, svar: `a) Lukas b) Zofia c) Ingrid. Men det finnes band i Den norske kirke også, så husk at dette er vanlig og ikke en regel.` },
    { grad: 3, sp: `Ingrid sier at dåpen er en gave. Lukas sier at den er et svar. Forklar hva hver av dem mener, og skriv én god grunn til hver.`, svar: `Ingrid: Barnet får være med uten å ha gjort noe. Da er det tydelig at det er Gud som gir. Lukas: Den som døpes, må vite hva det er og ville det selv. Begge har grunner som kristne har brukt i hundrevis av år.`, linjer: 5 },
    { grad: 4, sp: `Tenk deg at en venn som aldri har vært i ei kirke, skal være med på en gudstjeneste. Skriv en kort guide med fem råd. Forklar *hvorfor*, og ikke bare *hva*.`, svar: `For eksempel: «Når folk reiser seg, er det fordi de hører fra evangeliet eller ber sammen. Du kan stå, men du må ikke si noe.» Eller: «Du kan bli sittende når de andre går fram til nattverd, for den er for dem som tror på det den betyr.» Rådene bør være vennlige både mot vennen og menigheten.`, linjer: 6 },
    { grad: 5, sp: `Tre ulike kirker kaller seg kristne. Hva må være likt for at det skal gi mening å bruke det samme ordet? Lag ei liste med det du mener er kjernen, og ei liste med det som kan være ulikt.`, svar: `Mange vil si at kjernen er troen på Gud og Jesus, Bibelen, dåp og nattverd i en eller annen form, og nestekjærlighet. Musikk, klær, hvem som leder, og når man døpes, kan være ulikt. Men kristne er ikke enige om hvor grensen går, så du skal kunne forklare lista di.`, linjer: 5 }
  ] },
  { navn: "Ti bud og to til", ferd: ["kr5-kristenetikk"], km: "KM14601 KM14603", antall: [1, 2, 2, 1, 2], inn: [
    `I garderoben henger ei liste som Bodil har skrevet: *Kom i tide. Ingen ler av feil. Den som slår, går av.* «Der har vi tre bud», sa Zofia. «Da mangler vi bare sju.»

**De ti bud** står to steder i Mosebøkene. Fortellingen sier at Moses fikk dem av Gud på fjellet Sinai. De er viktige for både jøder og kristne.`,
    { tab: [["Om Gud", "Om andre mennesker"], ["Du skal ikke ha andre guder.", "Du skal hedre far og mor."], ["Du skal ikke misbruke Guds navn.", "Du skal ikke slå i hjel."], ["Du skal holde hviledagen hellig.", "Du skal ikke bryte ekteskapet."], ["", "Du skal ikke stjele."], ["", "Du skal ikke lyve om andre."], ["", "Du skal ikke begjære det som er andres."]], t: "Budene i kortform. Det siste blir ofte delt i to, så det blir ti. Kirkene teller litt ulikt, og jødene har en tredje måte." },
    `Noen bud ligner på norske lover: Det er forbudt å stjele og å drepe. Andre finnes ikke i noen lov. Ingen politibetjent kan stoppe deg for å **begjære**, altså å ønske deg noe så sterkt at du blir misunnelig. Men budet spør deg likevel: Hva gjør misunnelsen med deg?`,
    `### Det største av dem
En dag spurte en mann Jesus hvilket bud som var det største. Jesus svarte med to: Du skal elske Gud av hele ditt hjerte, og du skal **elske din neste som deg selv**. Begge sto alt i de jødiske skriftene. Jesus satte dem sammen og sa at alt det andre hviler på dem.

Men hvem er **nesten**? Da noen spurte om det, fortalte Jesus om en mann som ble slått ned på veien fra Jerusalem til Jeriko. En prest og en levitt, som arbeidet i tempelet, gikk forbi. Så kom en **samaritan**. Samaritanene og jødene likte ikke hverandre. Han stoppet, stelte sårene og betalte for et sted å bo.`,
    { f: F.bilde("samaritan", { navn: false, nr: true, anim: false }), t: "Fire bilder fra liknelsen. **Hvem på bildene hadde regnet med hjelp fra ham som stoppet?**" },
    `Legg merke til at Jesus snudde spørsmålet. Mannen spurte: «Hvem er min neste?» Jesus spurte tilbake: «Hvem av de tre *var* en neste for ham?» Da handler det ikke lenger om hvem som fortjener hjelp. Det handler om hva slags person du vil være.

Jesus gikk enda lenger. I **Bergprekenen**, den mest kjente talen hans, sa han: «Elsk fiendene deres.» Det synes de fleste er vanskelig, og det gjør kristne også.`,
    `### Er det rettferdig?
Jesus fortalte ofte historier som folk ble litt sinte av. Dette er en av dem.`,
    { les: "Lik lønn på slutten av dagen", av: "Fra evangeliet etter Matteus, kapittel 20. Gjenfortalt.", tekst: `En mann hadde en vingård. Tidlig om morgenen gikk han til torget for å leie folk. «Dere får én sølvmynt for dagen», sa han, og de var fornøyde. Det var vanlig lønn.

Klokka ni gikk han dit igjen. Noen sto der uten arbeid. «Gå til vingården min, dere også.» Slik gjorde han klokka tolv og klokka tre.

Klokka fem sto det fortsatt noen der. «Hvorfor har dere stått her hele dagen?» spurte han.

«Fordi ingen har villet ha oss», sa de.

«Gå til vingården min», sa han.

Så ble det kveld. De som kom sist, fikk lønn først. De hadde arbeidet i én time, og de fikk en hel sølvmynt! De som hadde slitt siden morgenen, begynte å glede seg. Da fikk vel de *mye* mer?

De fikk én sølvmynt.

«Dette er urettferdig!» ropte de. «Vi har stått i sola i tolv timer!»

«Var det ikke dette vi ble enige om?» sa mannen. «Er du sint fordi jeg er god mot de andre?»` },
    { f: vingard(), t: "Hvor lenge de arbeidet, og hva de fikk. **Er dette likt, rettferdig, begge deler eller ingen av delene?**" },
    `Laget var delt i to. «Helt urettferdig!» sa Sindre. «Da kommer jeg klokka fem neste gang.» Lukas så annerledes på det. «Tenk å være den ingen velger. Hver gang. Hele dagen.»

Mange kristne mener at historien handler om Gud: Han gir ikke folk det de har *fortjent*, men det de *trenger*. En annen fortelling av Jesus sier noe lignende. Der får en sønn som har sløst bort alt, komme hjem til fest, mens storebroren hans står utenfor og er sint.`,
    `### Å tilgi
**Tilgivelse** er viktig i kristendommen. I Fadervår ber folk om at Gud skal tilgi dem, «slik også vi tilgir». Det gale man har gjort mot Gud eller andre, kalles **synd**.

Men hva betyr det å tilgi? Det betyr ikke at det gale var greit. Det betyr heller ikke at alt må bli som før.`,
    { feil: "Mange tror at du må stole på en person igjen med en gang hvis du har tilgitt.", rett: "Å tilgi er å slutte å ville ta igjen. Tillit er noe annet, og den må ofte bygges opp på nytt. Du kan tilgi en som har brukt sykkelen din uten lov, og likevel låse den. Og er det noen som skader deg, skal du alltid si det til en voksen du stoler på." },
    { eks: "«Du skal ikke lyve om andre.» Hva kan budet bety når noen vil dele et bilde av en på laget?", los: ["**Hva sier budet rett fram?** Ikke si noe usant om et annet menneske.", "**Hva prøver det å beskytte?** At folk har et godt navn, og at vi kan stole på hverandre.", "**Passer det på bildet?** Et bilde kan være ekte og likevel lyve, for eksempel når det ser ut som Minh sover på benken, men han bare blunket.", "**Hva blir svaret?** Mange kristne vil si at budet gjelder her også. Andre vil si at budet handler om ord, men at nestekjærligheten uansett sier: Spør Minh først."], navn: "Slik tolker du et gammelt bud i dag" },
    `Kirkens hjelp til folk som har det vanskelig, heter **diakoni**. Det kan være besøk hos en som er alene, middag for dem som ikke har råd, eller konfirmanter som går med bøsser og samler inn penger til rent vann. Du trenger ikke være kristen for å hjelpe, eller for å *få* hjelp der. Men mange kristne sier at det er dette troen er til for.`
  ], oppg: [
    { grad: 1, sp: `Finn det budet som passer.\na) Du får for mye vekslepenger og sier ifra.\nb) Du klarer ikke å glede deg over kampen fordi du tenker på de nye skoene til Anjali.`, svar: `a) Du skal ikke stjele. b) Du skal ikke begjære det som er andres.` },
    { grad: 2, sp: `Hvilke tre bud handler om Gud, og hvorfor tror du de står først?`, svar: `Ikke ha andre guder, ikke misbruke Guds navn, holde hviledagen hellig. Kanskje fordi mange tenker at respekten for Gud er det som skal gjøre at man også er god mot andre.`, linjer: 3 },
    { grad: 3, sp: `Fortell om samaritanen fra siden til levitten, han som gikk forbi. Hva tenkte han? Skriv fem setninger der du prøver å forstå ham.`, svar: `Kanskje var han redd for at røverne var der ennå. Kanskje hadde han dårlig tid, eller trodde mannen var død. Å forstå hvorfor noen gikk forbi, er ikke det samme som å si at det var riktig.`, linjer: 5 },
    { grad: 3, sp: `«Likt» og «rettferdig» er ikke alltid det samme. Lag to eksempler fra fotball: ett der likt er rettferdig, og ett der det ikke er det.`, svar: `Likt og rettferdig: Målene er like store for begge lag. Likt, men ikke rettferdig: Alle får de samme skoene i størrelse 37. Eller at alle må løpe like langt, også den som har vondt i kneet.`, linjer: 4 },
    { grad: 4, sp: `Arbeideren som begynte klokka seks, møter han som begynte klokka fem, på vei hjem. Skriv samtalen. Begge skal få sagt hvorfor de føler som de gjør.`, svar: `Den første kan si at lønna mister verdi når alle får den samme. Den andre kan fortelle hvordan det er å stå på torget og ikke bli valgt, og at barna hans trenger like mye mat. Prøv å la dem forstå hverandre litt, uten at de må bli enige.`, linjer: 7 },
    { grad: 5, sp: `«Elsk fiendene deres», sa Jesus. Hva kan det bety for en på ti år som blir ertet hver dag? Hva kan det i alle fall *ikke* bety?`, svar: `Det kan bety å ikke ta igjen med det samme, og å huske at den som erter, også er et menneske. Det kan ikke bety at du må finne deg i det eller holde det hemmelig. De fleste kristne vil si at det er riktig å si ifra og få hjelp. Alarmtelefonen for barn og unge har nummer 116 111.`, linjer: 5 }
  ] }
], sam: ["Kristne tror på én Gud: Faderen, Sønnen og Den hellige ånd. Det heter **treenigheten**.", "Påske handler om at Jesus døde og sto opp. Pinse handler om at Den hellige ånd kom til disiplene.", "**Dåp** og **nattverd** er sakramenter i de fleste kirker. Noen døper babyer, andre døper dem som selv har valgt å tro.", "**Kirkeåret** begynner i advent.", "De ti bud og budet om å elske sin neste er viktige i kristen etikk. Kristne kan være uenige om hvordan de skal brukes i dag.", "Å tilgi er ikke å si at det gale var greit.", "Spor om Reinert: Nesten alle kristne har søndag som hviledag, men ikke alle."] };
return [kap3];
}];
}
