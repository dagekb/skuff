/* KRLE 5, kapittel 7: overgangsritualene. Tre trinn (farvel, midt imellom, velkommen) bygger på Arnold van Gennep.
   Konfirmasjon i Norge: påbudt 1736, frivillig 1912, første borgerlige konfirmasjon 1951. */
{
BOKER["krle-5"].mer = [...(BOKER["krle-5"].mer || []), () => {
const { S, FA, rd, G, P, L, C, E, R, TX, TL, PENN, toning, fig, scene, slump, byste, FOLK, portrett, kropp, ball, drakt, tavle, protokoll, kortrad, flamme, pilrad, toRinger, tid } = BOKER["krle-5"].v();
// Tre trinn: farvel, midt imellom, velkommen
const treTrinn = () => { const dor = (x, f) => G(x, 190, 1, R(-38, -122, 76, 122, f, 3, 3) + R(-29, -113, 58, 113, "#fffdf7", 2, 2)), fot = (x, y, v = 0) => G(x, y, 1, E(0, 0, 9, 4.6, S, 0) + E(8, 9, 9, 4.6, S, 0), v);
  return fig(960, 268, R(2, 40, 300, 156, "#cfe0ef", 10, 0) + R(306, 40, 348, 156, "#e6def0", 10, 0) + R(658, 40, 300, 156, "#fbe3b0", 10, 0) + L("M0 196H960", S, 3) + dor(304, "#7a5a9e") + dor(656, "#c9822a") + [60, 120, 180, 238].map(x => fot(x, 210)).join("") + [380, 440, 500, 560].map(x => fot(x, 210)).join("") + [726, 786, 846, 906].map(x => fot(x, 210)).join("") + TX(140, 28, "Farvel til det gamle", { s: 20, v: 800, f: "var(--ink)" }) + TX(480, 28, "Midt imellom", { s: 20, v: 800, f: "var(--ink)" }) + TX(822, 28, "Velkommen til det nye", { s: 20, v: 800, f: "var(--ink)" })
    + TL(132, 100, ["Naomi går ned", "i vannet"], { s: 19, v: 600, lh: 25 }) + TL(480, 100, ["Hun er under.", "Ingen ser henne."], { s: 19, v: 600, lh: 25 }) + TL(826, 100, ["Hun kommer opp,", "og alle synger"], { s: 19, v: 600, lh: 25 }) + TX(480, 256, "tida går denne veien", { s: 15.5, v: 600, f: "var(--ink)" }) + L("M566 251H640m-10 -7l10 7l-10 7", "var(--ink)", 2.6), { maks: 720, alt: "Tre rom etter hverandre med en dør mellom: farvel til det gamle, midt imellom og velkommen til det nye" }); };
// Bålet i et hinduistisk bryllup med sju runder
const ilden = () => { const cx = 480, cy = 196, krans = (x1, y1, x2, y2) => { let u = L(`M${x1} ${y1}Q${(x1 + x2) / 2} ${Math.max(y1, y2) + 46} ${x2} ${y2}`, "#7a5a34", 2); for (let i = 0; i <= 12; i++) { const t = i / 12, my = Math.max(y1, y2) + 46, x = (1 - t) ** 2 * x1 + 2 * t * (1 - t) * (x1 + x2) / 2 + t * t * x2, y = (1 - t) ** 2 * y1 + 2 * t * (1 - t) * my + t * t * y2; u += C(rd(x), rd(y), 8, ["#f2a01f", "#d8432a", "#fbd24c"][i % 3], 1.4); } return u; };
  return scene(960, 330, toning(960, 330, "#5b2440", "#c2603c") + E(cx, 236, 380, 84, "#8c2f3a", 3, "#f2b632") + E(cx, 236, 344, 72, "#a83b42", 2, "#f2b632") + [176, 784].map(x => R(x - 9, 34, 18, 226, "#d9a441", 4, 3) + [70, 120, 170, 220].map(y => L(`M${x - 9} ${y}h18`, "#8c5a1f", 3)).join("")).join("") + P("M150 40H810L784 12H176Z", "#cf4a36", 3) + krans(176, 44, 480, 40) + krans(480, 40, 784, 44)
    + [0, 1, 2, 3, 4, 5, 6].map(i => { const v = (-150 + i * 360 / 7) * Math.PI / 180, x = cx + 268 * Math.cos(v), y = 236 + 52 * Math.sin(v); return C(rd(x), rd(y), 17, "#fffdf7", 2.4) + TX(rd(x), rd(y) + 6, i + 1, { s: 17, v: 800 }); }).join("") + G(cx, 252, 1, P("M-52 -34H52L38 12H-38Z", "#7a4a34", 3) + R(-58, -42, 116, 12, "#9a6244", 2, 2.6) + G(-20, -42, 1, flamme(0, 0, 1.5)) + G(18, -42, 1, flamme(0, 0, 1.5)) + G(0, -40, 1, flamme(0, 0, 2.3))), { alt: "Et bryllupstelt med blomsterkranser. I midten brenner et bål, og rundt det er sju tall." }); };
// Fire måter å minnes på
const minnes = () => kortrad([{ t: "Småstein", u: ["mange jøder", "legger en stein"], i: G(0, 6, 1, R(-34, -40, 68, 60, "#b9b6bd", 6, 2.6) + R(-46, 18, 92, 12, "#8f8b96", 2, 2.4) + E(-18, -45, 11, 7, "#8a7a6a", 2) + E(6, -46, 13, 8, "#a5988a", 2) + E(26, -44, 8, 6, "#6f6660", 2)) }, { t: "Lys", u: ["mange kristne", "på allehelgen"], i: G(0, 26, 1, R(-19, -50, 38, 50, "#d8432a", 5, 2.6) + R(-22, -58, 44, 10, "#d9a441", 3, 2.4) + flamme(0, -8, 1.3)) }, { t: "Røkelse", u: ["mange buddhister", "ved bilder hjemme"], i: G(0, 30, 1, P("M-26 -20H26L18 4H-18Z", "#b5714a", 2.6) + L("M-8 -20V-64M0 -20V-70M8 -20V-62", "#8c3a2e", 3) + L("M0 -72q-12 -10 0 -20t0 -14", "#9a94a4", 2.4)) }, { t: "Blomster", u: ["mange, med og", "uten religion"], i: G(0, 32, 1, L("M-6 0L-20 -48M0 0V-56M6 0L20 -48", "#4f8a4c", 4) + [[-22, -52, "#f2b632"], [0, -62, "#d8432a"], [22, -52, "#7a5a9e"]].map(q => [0, 72, 144, 216, 288].map(v => C(rd(q[0] + 9 * Math.cos(v * Math.PI / 180)), rd(q[1] + 9 * Math.sin(v * Math.PI / 180)), 7, q[2], 1.8)).join("") + C(q[0], q[1], 6, "#fffdf7", 1.8)).join("")) }], { w: 210, h: 214, maks: 740, alt: "Fire måter å minnes på: småstein, lys, røkelse og blomster" });

const kap7 = { navn: "Grunn: livet", f: tavle(["I", "M", "Z", "Y", "S", "J", ""], "hjerte", ["M624 60C680 40 760 60 790 100", "M624 196C680 214 760 190 790 146"], { i: 6 }), inn: [
  `I slutten av mai satte Arvid seg med en kaffekopp og telte. Sytten ganger hadde noen manglet. Han prøvde å sortere grunnene i hauger.

«Høytider», skrev han. Nyttår, id, vesak, palmesøndag. «Hviledager», skrev han, og der sto Rakel for seg selv. Så ble det en haug til overs.`,
  { f: protokoll("Resten", ["Dato", "Mangler", "Grunn"], [140, 130, 330], [["23. aug.", "Ingrid", "Lillebror døpes"], ["14. okt.", "Sindre", "Bestefar begraves"], ["8. nov.", "Anjali", "Tante gifter seg"], ["2. mai", "Sindre", "Storebror konfirmeres"], ["16. mai", "Lukas", "Søster døpes"]], { maks: 560, alt: "Fem linjer fra protokollen: dåp, begravelse, bryllup, konfirmasjon og dåp" }), t: "**Hva har de fem grunnene felles?**" },
  `«To dåper, et bryllup, en konfirmasjon og en begravelse», sa Arvid. «De har ingenting med hverandre å gjøre.»

«Jo», sa Bodil. Hun er jordmor og har sett mange begynnelser. «Hva skal vi kalle den haugen, tror du?»

Han tenkte seg om. Så skrev han ett ord over den: «Livet».`
], laer: ["hva et overgangsritual er, og hvordan det er bygd opp", "hvordan folk ønsker et barn velkommen og feirer at noen blir stor", "hva som skjer i bryllup og begravelser i ulike religioner og livssyn", "at folk ser ulikt på barndom, familie og samliv"], del: [
  { navn: "Velkommen, og nesten voksen", ferd: ["kr5-overgang"], km: "KM14601 KM14609 KM14606", antall: [2, 2, 2, 1, 1], inn: [
    `Noen dager deler livet i et *før* og et *etter*. Du blir født. Du blir stor. Du gifter deg, kanskje. Du dør. Over hele verden har folk laget faste handlinger til disse dagene. De kalles **overgangsritualer**.

Forskere har lagt merke til at slike ritualer ofte har tre trinn. Søsteren til Lukas, Naomi, gikk gjennom alle tre på ett minutt. Det var pinse, og menigheten sto på stranda. Vannet holdt ni grader.`,
    { f: treTrinn(), t: "De tre trinnene i dåpen til Naomi." },
    `Hvorfor under vann? Pastoren sa at det er et bilde på å dø og stå opp igjen, slik Jesus gjorde. Den hun var før, ble igjen i vannet. Lukas sa at hun kom opp og så akkurat like ut, bare våtere. Men hun gråt, og moren gråt, og han måtte se på en måke en stund.

Tenk på trinnene neste gang du er med på noe høytidelig. Hvor er farvelet? Hvor er midten, der alle holder pusten?`,
    `### Velkommen til verden
Et nytt barn kan ikke si hva det tror på. Derfor forteller velkomstritualene mest om hva *de voksne* håper.`,
    { tab: [["Hvor", "Hva mange gjør"], ["Kristendom", "**Dåp** med vann. Barnet får **faddere**. Noen kirker venter til barnet kan velge selv, og ber bare en bønn for det."], ["Islam", "Noen hvisker **bønneropet** inn i øret til barnet, så det er noe av det første det hører. Etter en uke kan det bli **aqiqa**: Barnet får navn, håret blir klippet, og familien gir mat til fattige. Gutter blir som regel også **omskåret** (se under)."], ["Jødedom", "Gutter blir **omskåret** når de er åtte dager. Det er en liten operasjon på penis, og et tegn på pakten. Jenter får ofte navnet sitt lest opp i synagogen."], ["Hinduisme", "En navneseremoni, og senere en fest for den første maten som ikke er melk."], ["Sikhisme", "Den hellige boka åpnes på måfå. Den første bokstaven på siden blir den første bokstaven i navnet."], ["Humanisme", "**Navnefest** med musikk, dikt og taler."]] },
    { rad: [{ f: F.bilde("navnefest", { anim: false }), t: "En navnefest" }, { f: F.bilde("dap", { anim: false }), t: "En dåp i kirka" }], t: "**Finn tre ting som er like på bildene, og én ting som er ulik.**" },
    `### Å bli stor
Når er du ikke lenger et barn? Det finnes det mange svar på. I jødedommen er det når du er 13 år, eller 12 for jenter i noen menigheter. Da er du **bar mitsva** (gutt) eller **bat mitsva** (jente). Det betyr «budets sønn» og «budets datter». Det er ikke bare en fest. Fra da av er det du selv som har ansvaret for å følge budene. Den unge leser fra Toraen på hebraisk foran alle. Rakel øver allerede. «Det er som å ta en straffe», sier hun. «Bare at den varer i ti minutter og er på et annet språk.»

I noen hinduistiske familier får gutter, og av og til jenter, en **hellig tråd** over skulderen. Det er tegnet på at de skal begynne å lære. En ung sikh kan ta imot **amrit**, søtet vann, når han eller hun er klar for å love å leve etter reglene. Det finnes ingen fast alder.`,
    `### Hvorfor konfirmere seg?
Ordet **konfirmasjon** betyr bekreftelse. I kirka er det dåpen som bekreftes. De som ble døpt som babyer, går på kurs, og til slutt ber presten for hver enkelt. Det heter **forbønn**.

I Norge har konfirmasjonen en merkelig historie. Den har gitt folk både skrekk og lesekunst.`,
    { f: tid([["1736", ["Konfirmasjon blir", "påbudt for alle"]], ["1739", ["Alle barn skal", "få skole"]], ["1912", ["Det blir frivillig", "å konfirmere seg"]], ["1951", ["Den første borgerlige", "konfirmasjonen"]], ["I dag", ["Du velger selv,", "også å la være"]]], { b: 1000 }), t: "Konfirmasjon i Norge." },
    `I 1736 bestemte kongen at alle måtte konfirmeres. Den som ikke var det, fikk ikke gifte seg og kunne få vanskeligheter med å ta arbeid. Presten spurte og grov foran hele kirka. For å klare det måtte barna kunne lese, og derfor fikk landet skoler noen få år etter.

I dag går mange på **humanistisk konfirmasjon**. Det gjorde storebroren til Sindre. De snakker om etikk, identitet og hva det betyr å tenke selv, og de feirer med musikk og taler i et kulturhus. Ingen dåp blir bekreftet der.`,
    { f: F.bilde("humankonfirmasjon", { navn: true, anim: false }), t: "Humanistisk konfirmasjon." },
    { eks: "Er skoleavslutningen i sjuende klasse et overgangsritual?", los: ["**Finnes det et før og et etter?** Ja. Før var de barneskoleelever. Etter ferien begynner de på ungdomsskolen.", "**Er det faste handlinger?** Ja. Sangen, talen til rektor, håndtrykket. Det er likt hvert år.", "**Er noen vitner?** Ja. Familien sitter i gymsalen.", "**Er det religiøst?** Nei. Et ritual trenger ikke å handle om Gud.", "**Svar:** Det ligner så mye på et overgangsritual at det er rimelig å kalle det det."], navn: "Tre spørsmål til en dag" },
    `### Hva er et barn?
Bak ritualene ligger ulike syn på **barndom**. Noen familier mener at et barn blir født inn i en religion, og at det beste du kan gi barnet, er å la det vokse opp i den. Andre mener at barnet bør få velge selv når det er stort nok. Mange gjør litt av begge deler.

I Norge har barn rett til å si hva de mener om slike ting. Når du er **15 år**, kan du selv melde deg inn i eller ut av et trossamfunn. Sindre har ikke bestemt seg. «Det er lov», sa broren hans. «Det er faktisk det de lærer oss på kurset.»`
  ], oppg: [
    { grad: 1, sp: `Hva slags overgang er det?\na) aqiqa\nb) bat mitsva\nc) navnefest\nd) amrit`, svar: `a) fødsel b) å bli stor c) fødsel d) å bli stor (eller klar til å love noe)` },
    { grad: 2, sp: `Finn de tre trinnene i en konfirmasjon i kirka. Hva er farvel, hva er midt imellom, og hva er velkommen?`, svar: `For eksempel: Farvel: Kurset er slutt, og man tar på seg den hvite kappa. Midt imellom: å knele ved alteret mens presten ber. Velkommen: å gå ut til familien, få gratulasjoner og feire.`, linjer: 4 },
    { grad: 3, sp: `I 1736 ble alle tvunget til å konfirmere seg. Skriv én ting som var bra med det, og to ting som ikke var det.`, svar: `Bra: Barn, også fattige, lærte å lese. Ikke bra: Ingen fikk velge hva de trodde på. De som strevde med å lese, kunne bli gjort narr av foran alle, og de fikk ikke gifte seg.`, linjer: 5 },
    { grad: 4, sp: `Lag et overgangsritual for den dagen noen på laget blir tolv år og må flytte opp til et eldre lag. Ta med alle tre trinnene, og pass på at alle kan være med, uansett hva de tror på.`, svar: `Et eksempel: Farvel: Spilleren henter drakta si fra knaggen og leser høyt den første kampen sin fra protokollen. Midt imellom: Hen går alene over banen mens alle er stille. Velkommen: Det nye laget står på den andre siden og roper navnet. Pass på at det ikke er noe noen kan bli flaue av.`, linjer: 7 },
    { grad: 5, sp: `«Foreldre bør ikke bestemme hvilken religion barnet skal ha.» «Det er umulig å la være.» Skriv en god grunn for hver av de to påstandene. Kan begge ha rett?`, svar: `Den første: Et barn er et eget menneske og skal få tenke selv. Den andre: Foreldre viser hele tiden hva de synes er viktig, i det de feirer, spiser og snakker om, også når de ikke tror på noe. Begge kan ha noe rett: Foreldre kan vise hva de tror på, og samtidig la barnet spørre og velge.`, linjer: 6 }
  ] },
  { navn: "Sju runder rundt ilden", km: "KM14606 KM14609 KM14602", inn: [
    `Tanta til Anjali giftet seg i november. Bryllupet varte i tre dager. Den første dagen fikk alle kvinnene og mange av jentene brune mønstre på hendene, malt med **henna**. Den tredje dagen satt paret under et telt av blomster, og midt i brant det et lite bål.

I **hinduismen** er ilden et vitne. Paret går rundt den, og for hver runde lover de hverandre noe: mat, styrke, glede, vennskap hele livet. I noen familier går de fire runder, i andre sju. «I runde fem snublet onkel i kjolen hennes», sa Anjali. «Det regnes likevel.»`,
    { f: ilden(), t: "Sju runder, sju løfter. **Hva er det som kan være vitne i en kirke, i en moské eller på et rådhus?**" },
    { tab: [["Hvor", "Et øyeblikk mange venter på"], ["Kristendom", "Paret sier **ja** foran presten og bytter ringer. I den katolske kirken er ekteskapet et sakrament."], ["Islam", "Ekteskapet er en **avtale**. Begge sier ja foran vitner, og bruden får en gave som er hennes alene."], ["Jødedom", "Paret står under en **chuppa**, et tak på fire stenger. Til slutt knuses et glass under foten. Mange sier at det minner om det ødelagte tempelet: Også i glede husker man sorgen."], ["Sikhisme", "Paret går fire ganger rundt den hellige boka mens det synges."], ["Buddhisme", "Mange gifter seg på rådhuset og får så velsignelse av munker."], ["Uten religion", "På rådhuset eller i en **humanistisk vigsel** med egne ord og musikk."]], t: "**Vigsel** er selve handlingen der to blir gift." },
    `Se på tabellen en gang til. Nesten overalt er det noen som ser på. Et løfte blir større når andre har hørt det.`,
    { regel: `I Norge må begge være fylt 18 år, og begge må *ville* det. Ingen kan tvinge noen til å gifte seg, verken foreldre, familie eller menighet. Å tvinge noen er straffbart. Er du redd for at det skal skje med deg eller en venn, kan du snakke med helsesykepleier eller ringe Alarmtelefonen, **116 111**.`, navn: "Begge må ville" },
    `### Hva er en familie?
Laget prøvde å lage en definisjon på bussen. «Mor, far og barn», sa noen. Da var Zofia ute, for hun bor hos tanta si halve uka. Jovna har to mødre. Yusuf har ni søskenbarn som han kaller søsken. Bodil er skilt og sier at laget er familien hennes på tirsdager.`,
    { f: F.bilde("familier", { navn: true, anim: false }), t: "**Hva må til for at noen skal være en familie? Prøv å lage en regel som passer for alle på bildet.**" },
    `Religioner og livssyn har tenkt mye på **familie** og **samliv**, altså på hvordan folk lever sammen.

- I **jødedommen** og **islam** blir det å stifte familie sett på som noe godt som Gud ønsker, og barn skal vise foreldrene respekt.
- **Kristne** mener ofte at ekteskapet er laget av Gud. Men munker, nonner og katolske prester lever alene, for å gi hele livet til Gud.
- I **buddhismen** er det ingen plikt å gifte seg. Munker og nonner lever uten egen familie. Andre buddhister gifter seg som folk flest.
- **Humanister** sier gjerne at det viktige er at folk er glade i hverandre og velger fritt.

Også innenfor én religion er folk uenige. I Norge har to kvinner eller to menn kunnet gifte seg siden 2009. I Den norske kirke har de kunnet gjøre det siden 2017, og prestene velger selv om de vil være med på det. Den katolske kirken og mange andre trossamfunn sier at ekteskapet er for én mann og én kvinne. Du kommer til å møte folk som mener begge deler. Alle har rett til å bli behandlet med respekt, uansett hvem de er glade i.`,
    `### Farvel
Bestefaren til Sindre døde i oktober. Han kom på alle hjemmekampene, og han husket aldri hvem de spilte mot.

Han trodde ikke på et liv etter døden. Derfor var det ingen prest. En **humanistisk seremonileder** fortalte om livet hans, noen spilte trekkspill, og Sindre leste et dikt han hadde skrevet ved kjøkkenbordet. Etterpå spiste alle smørbrød og fortalte ting de aldri hadde sagt til ham.`,
    { les: "Feil navn", dikt: true, av: "Av Sindre", tekst: `Du sa Vik når det var Nes.
Du ropte «Odd!» når du mente meg.
Du mente at offside var noe tull
de hadde funnet på i Oslo.

Nå er det ledig
på tredje benk,
den som er litt skeiv.

I kveld spiller de mot Berg
uten meg.
Du hadde sagt at vi vant.` },
    { f: F.bilde("begravelse", { navn: true, anim: false }), t: "En begravelse. **Hva på bildet forteller hvem den døde var?**" },
    `Mange ting er like når noen dør: Folk samles, sier navnet, og gjør noe med hendene. De bærer, tenner lys og lager mat. Men det folk *tror* har skjedd, er forskjellig.`,
    { tab: [["Hvor", "Hva mange gjør", "Hva mange tror"], ["Kristendom", "Salmer og bønn. Presten kaster tre spader jord på kista.", "Vi skal stå opp igjen og leve hos Gud."], ["Islam", "Den døde blir vasket, svøpt i hvitt og gravlagt raskt, vendt mot Mekka.", "Gud dømmer og er barmhjertig."], ["Jødedom", "Rask, enkel begravelse. Familien sitter hjemme i sju dager, og folk kommer med mat.", "Troen er ulik. Mange snakker mest om å ære minnet."], ["Hinduisme", "**Kremasjon**: Kroppen brennes, og asken spres i vann.", "Sjelen blir født på nytt."], ["Buddhisme", "Munker leser tekster. Ofte kremasjon.", "Livet går videre i en ny form."], ["Humanisme", "Tale, musikk og minner.", "Livet er slutt, men det vi har betydd for andre, blir igjen."]] },
    `Jøder og muslimer gravlegger helst raskt. Det er en måte å vise respekt på. Noen velger **askespredning** på fjellet eller sjøen, og da må de søke om lov. Det gjorde familien til Sindre. De gikk til toppen av Hovknatten en lys kveld i mai, og Sindre hadde med seg ei fløyte.`,
    { f: minnes(), t: "Fire måter å si «jeg husker deg»." },
    { eks: "Sindre kom tilbake på trening etter begravelsen. Ingen visste hva de skulle si. Hva kan man gjøre?", los: ["**Ikke lat som ingenting.** «Hei, jeg hørte om bestefaren din. Det var leit.» Det tar tre sekunder.", "**Ikke finn på en forklaring.** «Han har det bedre nå» kan være godt å høre for noen og sårt for andre. Du vet ikke hva Sindre tror.", "**Tilby noe du kan holde.** «Skal vi gå sammen hjem?» er bedre enn «bare si fra».", "**Husk det senere.** Etter to uker har de fleste sluttet å spørre. Da kan du spørre: «Hva var det han pleide å rope?»"], navn: "Når en venn sørger" },
    `### En ledig benk
Anjali la merke til at Arvid alltid satte seg ved siden av den skeive plassen, aldri på den.

«Reinert», sa Lukas. «Han som er strøket fra lista. Døde han?»

«Nei, nei», sa Arvid. «Han bor på Lo. Han ble båtbygger.»

«Så du kjenner ham?»

Arvid skrudde på korken til kaffekoppen, enda den ikke var varm lenger. «Jeg så ham på butikken i 1988», sa han. «Jeg gikk ut igjen.»`
  ], oppg: [
    { grad: 1, sp: `Hvor hører det hjemme? Skriv religionen.\na) å gå rundt et bål\nb) å knuse et glass under foten\nc) å gravlegge vendt mot Mekka\nd) å gå rundt en hellig bok fire ganger`, svar: `a) hinduisme b) jødedom c) islam d) sikhisme` },
    { grad: 2, sp: `Hva er et vitne, og hvorfor er det ofte vitner i et bryllup?`, svar: `Et vitne er en som ser eller hører noe og kan fortelle at det skjedde. Da kan ingen si etterpå at løftet aldri ble gitt, og paret får støtte fra dem som var der.`, linjer: 3 },
    { grad: 3, sp: `Les diktet til Sindre. Hvorfor tror du han slutter med «Du hadde sagt at vi vant»? Hva forteller diktet om bestefaren uten å si det rett ut?`, svar: `Bestefaren tok feil av mye, men han var alltid på Sindres side. Slutten viser både at Sindre savner ham, og at han smiler litt. Du kan ha lest det annerledes. Vis hvilke ord du bygger på.`, linjer: 4 },
    { grad: 4, sp: `Laget prøvde å definere «familie». Lag en definisjon med høyst femten ord. Prøv den så på tre eksempler: et ektepar uten barn, ei jente som bor i fosterhjem, og to søsken som ikke snakker sammen.`, svar: `For eksempel: «Mennesker som er i slekt eller har valgt å høre sammen og ta ansvar for hverandre.» Ekteparet passer. Jenta kan ha to familier. Søsknene er i slekt, men tar de ansvar? Der må definisjonen kanskje bli bedre. Det er slik definisjoner blir til.`, linjer: 6 },
    { grad: 5, sp: `Noen sier at begravelsen er for den døde. Andre sier at den er for dem som er igjen. Hva kan en kristen, en jøde og en humanist svare? Hva mener du?`, svar: `En kristen kan si at man overlater den døde til Gud, og at bønnen også trøster de levende. En jøde kan si at det er den siste gode gjerningen man gjør for noen, for den kan aldri gjøres tilbake. En humanist kan si at den er for dem som er igjen, for å minnes og støtte hverandre. Mange mener at det er begge deler.`, linjer: 7 }
  ] }
], sam: ["**Overgangsritualer** markerer store forandringer i livet. Ofte har de tre trinn: farvel, midt imellom og velkommen.", "Dåp, aqiqa og navnefest ønsker barn velkommen. Konfirmasjon, bar mitsva og bat mitsva viser at noen blir stor.", "Konfirmasjon var påbudt fra 1736 til 1912. Den første borgerlige var i 1951.", "I et bryllup gir to et løfte mens andre hører på. Begge må ville det.", "Religioner og livssyn har ulike syn på barndom, familie og samliv, og folk er uenige også innenfor samme religion.", "Begravelser hjelper folk med å ta farvel. Det folk tror skjer etter døden, er ulikt.", "Spor om Reinert: Han lever. Han er båtbygger på Lo."] };
return [kap7];
}];
}
