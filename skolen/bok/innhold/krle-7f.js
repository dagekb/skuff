/* KRLE 7, kapittel 6: barndom og samliv, i et bryllup på Hellberg. Eieren sov her fredag 4. juni, men vertskapet er uenige om dagen. */
{
BOKER["krle-7"].mer = [...(BOKER["krle-7"].mer || []), () => {
const { skisse, dagslutt, S, FA, G, P, L, C, El, R, TX, TL, HAND, INK, fig, slump, mork, byste, portrett, dagskort, aas, snitt, skog, hus, laave, bjork, aapning, himmel, strek, kortrad, logg } = BOKER["krle-7"].v();
const brud = { hud: "#f4d6bd", haar: "#b9793c", fris: "bolle", klaer: "#fffdf6", munn: "ler" }, gom = { hud: "#c99468", haar: "#1f1a18", fris: "kort", klaer: "#22303c", munn: "ler", skjegg: "#1f1a18" };
const vimpler = () => L("M0 40Q250 110 500 46Q750 110 1000 40", S, 3) + [...Array(19)].map((_, i) => { const x = 40 + i * 51, u = x < 500 ? x / 500 : (x - 500) / 500, y = 42 + 64 * 4 * u * (1 - u) * .92; return P(`M${x - 12} ${y}H${x + 12}L${x} ${y + 26}Z`, [FA.rust, FA.oker, FA.fjord, FA.mose, FA.plomme][i % 5], 1.6); }).join("");
const bordet = () => himmel("#b9d6d8", "#f6e7c4") + aas(176, 50, "#8fae8d", 8) + skog(178, 20, 260, 9, .55, 4) + G(120, 232, .92, laave(0, 0, 1)) + G(880, 232, 1, hus(0, 0, 1)) + aas(236, 20, "#8aa65c", 5) + vimpler() + [["ellen", 96], ["hubert", 186], ["hawra", 276], ["brage", 366], [brud, 466], [gom, 556], ["vy", 650], ["wiktor", 740], ["turid", 830], ["hallvard", 916]].map(([n, x]) => G(x, 262, .52, byste(n))).join("") + P("M30 258H970L990 326H10Z", "#fffdf6") + snitt(40, 266, 920, 50, 30, 6, "#d9d3c2", 2.4) + [90, 180, 270, 360, 460, 560, 660, 750, 840, 920].map((x, i) => El(x, 276, 24, 6, ["#c9d9dc", "#ecd9b0"][i % 2], 1.6)).join("") + G(510, 268, 1, P("M-26 0H26V-18H-26ZM-18 -18H18V-34H-18ZM-10 -34H10V-48H-10Z", "#f7e3e0") + C(0, -52, 4, FA.rust)) + [220, 410, 610, 800].map(x => G(x, 270, .8, P("M-7 0L-9 -26H9L7 0Z", FA.fjord) + L("M-4 -26L-10 -44M0 -26V-50M5 -26L12 -42", "#4c7040", 3) + C(-10, -46, 5, FA.oker) + C(0, -52, 5, FA.rust) + C(12, -44, 5, FA.plomme))).join("");
const syn = () => kortrad([
  { t: ["En liten arbeider"], l: ["Barnet skal hjelpe", "til fra det kan gå."], i: L("M-20 30L20 -30", "#7a5a3a", 6) + P("M8 -34L34 -18L26 -8L4 -26Z", "#8b958f") + P("M-40 8H-14L-18 34H-36Z", FA.oker) + L("M-40 8Q-27 -14 -14 8", S, 3) },
  { t: ["En som må formes"], l: ["Barnet skal lyde", "og lære seg troen."], tf: FA.rust, i: P("M-36 24V-22Q-18 -32 0 -20Q18 -32 36 -22V24Q18 14 0 26Q-18 14 -36 24Z", FA.hvit, 2.4) + L("M0 -20V26M-28 -10h18M-28 0h18M10 -10h18M10 0h18", S, 2.6) },
  { t: ["En gave"], l: ["Barnet er betrodd de", "voksne, som et lån."], tf: FA.mose, i: R(-30, -10, 60, 40, FA.rust, 3, 2.2) + R(-36, -22, 72, 16, mork(FA.rust, .85), 3, 2.2) + R(-7, -22, 14, 52, FA.oker) + P("M0 -22C-24 -48 -34 -26 0 -22C34 -26 24 -48 0 -22Z", FA.oker) },
  { t: ["En som skal bli hørt"], l: ["Barnet har rettigheter", "og meninger."], tf: FA.fjord, i: P("M-38 -30H38V14H4L-12 34V14H-38Z", FA.hvit, 2.4) + L("M-24 -16H24M-24 -3H12", S, 4) }
], { w: 186, h: 184, maks: 720, midt: .5 });
const bryllup = () => { const par = (a, b) => G(-13, 0, .24, byste(a)) + G(15, 0, .24, byste(b)); return kortrad([
  { t: ["Jødisk"], l: ["Under en **chuppa**.", "Et glass blir knust."].map(x => x.replace(/\*/g, "")), i: L("M-46 34V-34M46 34V-34", "#7a5a3a", 5) + P("M-54 -30Q0 -56 54 -30L50 -18Q0 -40 -50 -18Z", FA.hvit, 2.2) + L("M-40 -28l0 12M-20 -34v12M0 -36v12M20 -34v12M40 -28v12", FA.fjord, 3) + P("M-8 34L-10 14H10L8 34M0 14L-3 24L4 28", "#dfeef2", 2) },
  { t: ["Muslimsk"], l: ["En avtale, nikah, som", "begge sier ja til."], tf: FA.gran, i: R(-28, -34, 56, 64, FA.hvit, 3, 2.2) + L("M-18 -20H18M-18 -10H18M-18 0H8", S, 3) + L("M-18 20q6 -10 10 0t10 -2M6 18q6 -8 12 2", FA.rust, 3) },
  { t: ["Hinduistisk"], l: ["Sju skritt ved en", "hellig ild."], tf: FA.rust, i: P("M-26 34H26L20 18H-20Z", "#8b6a4a") + P("M0 18C-26 4 -10 -14 -6 -36C10 -20 26 -2 0 18Z", FA.oker) + P("M0 18C-12 8 -4 0 0 -12C8 0 12 8 0 18Z", FA.rust) + [...Array(7)].map((_, i) => { const a = Math.PI * (1.05 + i * .15); return El(Math.cos(a) * 58, 30 + Math.sin(a) * 12, 5, 3, S); }).join("") },
  { t: ["Sikhisk"], l: ["Fire runder rundt", "den hellige boka."], tf: FA.plomme, i: P("M-30 22H30V6H-30Z", FA.oker) + P("M-26 6V-10Q-13 -18 0 -8Q13 -18 26 -10V6Q13 -2 0 6Q-13 -2 -26 6Z", FA.hvit, 2.2) + L("M-44 8C-62 40 62 40 44 8", FA.rust, 4) + P("M36 14L42 -4L54 10Z", FA.rust) },
  { t: ["Kristent"], l: ["Løfter foran Gud", "og menigheten."], i: C(-14, 2, 20, "none", 6) + C(14, 2, 20, "none", 6) + `<circle cx="-14" cy="2" r="20" fill="none" stroke="${FA.oker}" stroke-width="4"/><circle cx="14" cy="2" r="20" fill="none" stroke="${FA.oker}" stroke-width="4"/>` + L("M0 -44V-22M-8 -36H8", S, 4) },
  { t: ["Humanistisk"], l: ["Løfter foran dem", "man er glad i."], tf: FA.fjord, i: P("M-46 -26H-2V4H-22L-32 18V4H-46Z", FA.hvit, 2.2) + P("M46 -14H4V14H22L32 28V14H46Z", FA.oker) + L("M-36 -16h24M-36 -6h16M14 -4h22M14 5h14", S, 3) }
], { kol: 3, w: 236, h: 184, maks: 560, midt: .47 }); };
const stovel = () => fig(420, 250, R(0, 0, 420, 250, "#e9dfca", 8) + snitt(0, 0, 420, 210, 24, 3, "#ffffff99", 2.6) + R(0, 206, 420, 44, "#b99a68") + snitt(0, 210, 420, 34, 14, 7, "#8c7044", 2.4) + R(118, 14, 130, 194, "#b9d6d8") + P("M118 14L58 0V222L118 208Z", "#f4efe2") + L("M70 24V92L108 90V28ZM70 112V196L108 188V110Z", "#cfc8b6", 3) + C(68, 104, 5, FA.oker) + P("M96 214V166H124V192Q150 196 156 214Z", FA.gran) + P("M94 214H160V222H94Z", "#2c2420") + L("M100 176h20", "#ffffff88", 3) + bjork(196, 120, .5) + P("M118 150Q180 130 248 146V208H118Z", "#8aa65c") + bjork(210, 172, .55) + G(330, 206, 1, R(-46, -54, 92, 54, "#c98d5e", 3, 2.2) + L("M-46 -36H46M-46 -18H46", "#8f5f38", 2.4) + El(0, -58, 30, 7, "#f7e3e0", 1.8)), { maks: 240, alt: "En åpen, hvit dør holdes oppe av en grønn gummistøvel." });

const kap6 = { navn: "Bordet på tunet", f: aapning(6, bordet(), "Et langbord på et gårdstun med vimpler. Brudeparet sitter midt på, med folk fra gården og pilegrimer på begge sider."), laer: [
  "beskrive hvordan synet på barn har endret seg i Norge",
  "gi eksempler på hva barn lærer og får være med på i ulike religioner og livssyn",
  "gjøre rede for ulike syn på ekteskap, samliv og familie",
  "forklare forskjellen på et arrangert ekteskap og et tvangsekteskap"
], inn: [
  { les: "Loggbok for lag 4, dag 6", av: "Skrevet av Brage", f: dagskort("brage", 6, "lørdag 12. juni", "11 km å gå", "Sol, kake", ["Hva må en familie", "være enige om?"]), tekst: `Egentlig skulle vi bare sove på låven. Men på Hellberg var det bryllup, og en hel buss med gjester hadde fått motorstopp på Dovre. «Vi har lapskaus til nitti og bare seksti gjester», sa Turid. «Hvor mange er dere? Tjueåtte? Sett dere.»

Turid og Ellen driver gården. Det var niesen til Ellen som giftet seg. Hun heter Anbjørg, og han heter Rayan.

Eivor spurte om damen i rød anorakk. «Ja!» sa Ellen. «Hun sov på låven. Hun hadde en grå pose på puta.» Hvilken dag? «Fredag», sa Turid. «Vi spiste fisk.» «Vi spiste fisk på mandag også», sa Ellen. «Jeg mener at det var mandag.»

De ble stående og være uenige om fisk i ti minutter.

Jorid valgte mandag. Da stemmer alt, sier hun: Damen glemte steinen ved Munkeby mandag morgen, tok buss hit og gikk resten av veien til Nidaros uten den. Hawra sa: «Vi *vet* ikke at det var mandag. Vi *vil* at det skal være mandag.»

Kaka hadde fire etasjer. Egentlig ville jeg skrive mest om det.` }
], del: [
  { navn: "Gutten under bordet", ferd: ["kr7-barndom"], antall: [1, 2, 2, 1, 1], inn: [
    `Under talene satt en gutt på fem under bordet. Han var brudesvenn og het Aksel. Hver gang noen sa noe høytidelig, kom det en stemme nedenfra: «Hvorfor det?»

«I min barndom hadde han fått en ørefik», sa oldemoren til Anbjørg, som var 93. «Det hadde vært dumt. Han spør jo om det samme som meg.»

### Hva er et barn?
Det høres ut som et rart spørsmål. Men folk har svart ulikt på det. Det vi tror at barn er, trenger og skal få lov til, kaller vi **synet på barndom**.`,
    { f: syn(), t: "Fire syn på barn. De fleste foreldre har litt av flere. **Hvilket kjenner du igjen fra din egen dag?**" },
    `På en norsk gård for to hundre år siden arbeidet barna sammen med de voksne. De gikk på skole noen uker i året, og der pugget de **katekismen**, en liten bok med spørsmål og svar om den kristne troen. I det fjerde budet sto det at du skulle hedre faren og moren din. Barna lærte at det betydde å lyde. For mange var det trygt å vite hva som gjaldt. For et barn med voksne som gjorde noe galt, var det vanskelig, for det fantes ingen side i boka om å si nei.`,
    { f: F.tidslinje([[1889, "folkeskole for alle barn"], [1915, "barn av ugifte får rett til navn og arv"], [1936, "lærere får ikke lenger slå"], [1987, "ingen får slå barn"]], { fra: 1880, til: 2000 }), t: "Lovene endret seg etter hvert som synet på barn endret seg. I 1981 fikk Norge verdens første barneombud." },
    `### Barnets plass i ulike tradisjoner
- I **kristendommen** blir mange barn døpt som små, og en **fadder** følger dem videre. Da disiplene ville jage bort barna, sa Jesus: «La de små barna komme til meg.»
- I **jødedommen** har det yngste barnet en egen oppgave ved påskemåltidet. Det skal spørre hvorfor denne natta er annerledes enn alle andre netter. Uten spørsmålet begynner ikke fortellingen.
- I **islam** ser mange på barnet som noe Gud har betrodd foreldrene. Mange barn går på **koranskole** og lærer å lese arabisk.
- I mange **hinduistiske** hjem hilser barna besteforeldrene ved å røre ved føttene deres. Det er et tegn på respekt.
- I mange **buddhistiske** land kan gutter, og noen steder også jenter, bo i kloster en kort tid.
- I **samiske** familier er det mange som legger vekt på at barn skal prøve selv og ha mange voksne rundt seg.
- Mange **humanister** vil at barn skal møte flere livssyn og få tenke selv.

Ingen av disse setningene gjelder alle. «Hjemme hos oss får vi både aftenbønn og diskusjon», sa Vy. «Rekkefølgen er litt tilfeldig.»`,
    { tab: [["Hvem", "En fortelling fra barndommen"], ["Moses", "Moren la ham i en kurv på elva for å redde ham."], ["Krishna", "Han stjal smør og var umulig å bli sint på."], ["Siddharta (Buddha)", "Han satt stille under et tre mens de voksne pløyde, og tenkte på livet."], ["Jesus", "Tolv år gammel ble han borte for foreldrene. De fant ham i tempelet, der han stilte de lærde spørsmål."], ["Muhammed", "Han mistet foreldrene tidlig og vokste opp hos bestefaren og en onkel."], ["Guru Nanak", "Han ville ikke ha en hellig snor alle andre fikk, for han skjønte ikke hva den skulle hjelpe for."]], t: "Mange religioner forteller om store personer da de var små. **Hvilke av dem stilte spørsmål?**" },
    `### To livssyn ved samme bord
I dag har foreldre rett til å oppdra barna i sin tro, og barna har rett til å bli hørt. Det er forbudt å slå barn, uansett hva familien tror. Noen barn vokser opp med to livssyn. De må ikke velge side.

Også foreldre uten religion lærer bort noe. I familien til Brage handler det om å tenke selv, sortere søppel og si unnskyld først.`,
    { eks: "Besteforeldrene vil at Tiril på tretten skal konfirmeres i kirken. Tiril vil ikke. Hva kan Barnekonvensjonen hjelpe dem med?", los: ["Artikkel 12: Tiril har rett til å **bli hørt**. De voksne må ta meningen hennes på alvor.", "Artikkel 14: Foreldrene har rett til å **veilede** henne i sin tro. Besteforeldrene kan også si hva de håper på.", "Å bli hørt er ikke det samme som å bestemme alt. Men å bli konfirmert er å stå for noe selv, og det kan ingen gjøre på vegne av henne.", "Et forslag: Tiril forteller hvorfor, besteforeldrene forteller hva konfirmasjonen betyr for dem, og så finner de en annen måte å feire henne på."] },
    { regel: "Hvis noe hjemme gjør deg redd, er det aldri din skyld. Snakk med en voksen du stoler på, eller ring 116 111. Det gjelder i alle familier og med alle slags tro.", navn: "Husk" }
  ], oppg: [
    { grad: 2, sp: "Hva var bra med å lære at man skulle lyde, og hva var vanskelig? Finn begge deler i teksten.", linjer: 3, svar: "Det var trygt å vite hva som gjaldt. Men det var vanskelig for barn som hadde voksne som gjorde noe galt, for de lærte ikke at det var lov å si nei." },
    { grad: 3, sp: "Oldemoren til Anbjørg er 93 år. Brudesvennen Aksel er fem. Skriv tre ting som er annerledes i barndommen hans enn i hennes. Bruk tidslinjen og teksten.", linjer: 4, svar: "Eksempel: Voksne har ikke lov til å slå ham, det ble forbudt i 1987. Han har et barneombud og Barnekonvensjonen. Han får spørre om ting under talene uten å få en ørefik." },
    { grad: 4, sp: "Velg to av fortellingene i tabellen over store personer som barn. Hva tror du de som fortalte dem, ville vise?", linjer: 4, svar: "Eksempel: Fortellingen om Guru Nanak viser at han tenkte selv helt fra han var liten. Fortellingen om Krishna viser en gud som er leken og nær, så folk kan bli glad i ham som i et barn." },
    { grad: 5, sp: "Når bør et barn få bestemme selv om det vil være med på religiøse ting hjemme? Skriv hva du mener, gi en grunn, og svar på en innvending.", linjer: 6, svar: "Eksempel: Jeg mener at det må komme litt etter litt. En femåring kan slippe å be høyt, og en på tolv kan slippe å være med. Grunnen er at tro er noe inni deg. Noen vil si at familien da mister noe de gjør sammen. Da kan den som ikke tror, være med på måltidet uten å være med på bønnen." }
  ] },
  { navn: "Gift tre ganger på tre dager", ferd: ["kr7-samliv"], antall: [1, 2, 2, 1, 1], inn: [
    `På torsdag hadde en imam lest **nikah** for Anbjørg og Rayan i en moské i Trondheim. Nå, på lørdag, hadde ordføreren viet dem ute på tunet. Etter kaffen leste presten en velsignelse, fordi farmoren til Anbjørg hadde bedt om det.

«Så dere er gift tre ganger?» sa Wiktor.

«Én gang etter loven», sa Anbjørg. «De to andre er for alle dem vi er glad i. Og for oss.»

En **vigsel** er seremonien der to blir gift. I nikah inngår de to en avtale, og mannen gir kona en gave de har blitt enige om på forhånd. «Hva fikk du?» spurte Jorid. «Motorsag», sa Anbjørg.`,
    { f: bryllup(), t: "Seks måter å gifte seg på. Alle har et løfte eller en avtale, og alle har noen som ser på. Hver av dem finnes i mange utgaver." },
    `### Hva er et ekteskap?
Her er de som tror på det samme, ofte uenige.`,
    { tab: [["Tradi\u00adsjon", "Et vanlig syn", "Skilsmisse"], ["Den katolske kirken", "Et **sakrament**, en hellig handling. Det varer livet ut.", "Kirken oppløser ikke et gyldig ekteskap."], ["Den norske kirke", "En god ordning Gud har gitt men\u00adneskene.", "Tillatt. Man kan gifte seg igjen."], ["Islam", "En avtale med hellig verdi. Mange kaller det halve religionen.", "Tillatt, men noe man bør prøve å unngå."], ["Jødedom", "En avtale, skrevet i en egen kontrakt.", "Tillatt, med et eget skilsmisse\u00adbrev."], ["Budd\u00adhisme", "Mest en sak mellom de to og sam\u00adfunnet.", "Få religiøse regler."], ["Human\u00adisme", "Et løfte mellom to frie men\u00adnesker.", "Tillatt."]] },
    `### To av samme kjønn
«Vi giftet oss i januar 2009», sa Turid. «Det var den første måneden det var lov.»

Fra 1. januar 2009 har også to kvinner eller to menn kunnet gifte seg i Norge. Den norske kirke var delt. Fra 2017 har kirken hatt vigsel for alle par, men prester som er uenige, kan la være. Den katolske kirken og mange andre trossamfunn vier bare en mann og en kvinne. Inne i alle disse gruppene finnes det folk som mener noe annet enn regelen sier.

«Presten vi hadde da, spiste to stykker kake og sa at han ikke kunne vie oss», sa Ellen. «Det var trist. Men han kom i hvert fall. Hun som er prest nå, spurte om *hun* kunne få gjøre det, på tiårsdagen.»

Du trenger ikke bestemme deg for hva du mener om alt dette. Men du skal vite at alle er like mye verdt, uansett hvem de blir glad i, og at loven verner dem på samme måte.

### Et ja må være et ja
I noen familier hjelper foreldrene til med å finne en ektefelle når barna er voksne. Det heter **arrangert ekteskap** og er lov når begge kan si nei uten å bli straffet for det. Et **tvangsekteskap** er når noen blir presset eller truet. Det er forbudt i Norge og i strid med menneskerettighetene, også når noen kaller det tradisjon. Man må være atten år for å gifte seg.`,
    { eks: "«Foreldrene mine fant tre jeg kunne møte. Jeg sa nei til to og ja til den siste.» «Pappa sa at jeg kunne si nei, men at da var jeg ikke datteren hans lenger.» Hva er forskjellen?", los: ["Begge fikk **spørsmålet**, og begge kunne si ordet nei.", "Men hva skjer **etter** et nei? For den første skjer det ingenting. For den andre er straffen å miste faren.", "Et ja er bare fritt når et nei er ufarlig.", "Det første er et arrangert ekteskap. Det andre er press, og ingen skal måtte stå i det alene. Man kan få hjelp av helsesykepleier, politiet eller 116 111."] },
    `### Å leve på andre måter
Mange par i Norge er **samboere**, det vil si at de bor sammen uten å være gift. Noen lever alene fordi de vil det, og noen fordi det ble slik. De fleste katolske prester og alle katolske munker og nonner lever i **sølibat**: De gifter seg ikke, for de vil gi all tid til Gud og til andre mennesker. De fleste buddhistiske munker og nonner lever også ugift.

Rundt bordet på Hellberg satt det til slutt femten familier. Ingen av dem var helt like.`,
    { f: stovel(), t: "Vy tegnet kjøkkendøra. Den slår igjen av seg selv. «Andre har noe ordentlig å sette i», sa Ellen. «Hos oss bruker vi en støvel.»" },
    { feil: "«I den religionen er de imot skilsmisse, så der skiller ingen seg.»", rett: "En regel forteller hva mange mener er best, ikke hvordan folk faktisk har det. Skilsmisse finnes i alle religioner." },
    { snakk: "Skriv hver for dere opp fem ting en familie må ha for å være en god familie. Bli så enige om *tre*.\n\na) Var det noe dere strøk med en gang?\n\nb) Må en familie ha den samme troen? Hva kan de gjøre hvis de ikke har det?", navn: "Hva må en familie være enige om?" }
  ], oppg: [
    { grad: 1, sp: "Hvilket bryllup er det?\na) Sju skritt ved en ild.\nb) Fire runder rundt den hellige boka.\nc) Et glass blir knust.\nd) En avtale som heter nikah.", svar: "a) hinduistisk b) sikhisk c) jødisk d) muslimsk" },
    { grad: 3, sp: "Hvem ønsket seg hver av de tre seremoniene til Anbjørg og Rayan, tror du, og hva ga den dem?", linjer: 4, svar: "Eksempel: Nikah var viktig for familien til Rayan og for ham, og da var de gift foran Gud slik muslimer ser det. Vigselen hos ordføreren gjorde dem gift etter loven. Velsignelsen var for farmoren, og hun fikk vise at hun ønsket dem godt på sin måte." },
    { grad: 4, sp: "Et trossamfunn vil bare vie en mann og en kvinne. Staten lar alle voksne par gifte seg. Hvordan kan begge deler være mulig i samme land? Bruk ordet religionsfrihet.", linjer: 4, svar: "Eksempel: Religionsfrihet betyr at trossamfunnet kan ha sine egne regler for seremonien. Men staten bestemmer loven, og den skal være lik for alle. Derfor kan paret gifte seg på rådhuset eller i et annet samfunn." },
    { grad: 5, sp: "Presten spiste kake i bryllupet, men ville ikke vie dem. Ellen sa: «Det var trist. Men han kom i hvert fall.» Gjorde presten noe godt, noe galt eller begge deler? Begrunn svaret.", linjer: 5, svar: "Eksempel: Begge deler. Han sto for det han trodde, og han viste dem respekt ved å komme. Samtidig såret han dem, og de fikk høre at kjærligheten deres ikke regnes likt. Du kan også mene at han burde ha holdt seg hjemme, eller at ærligheten var det beste." }
  ] }
], sam: [
  "Synet på barndom har endret seg. I dag har barn rett til å bli hørt, og ingen har lov til å slå dem.",
  "Barn har ulike oppgaver i ulike tradisjoner. Ved det jødiske påskemåltidet begynner fortellingen med et spørsmål fra det yngste barnet.",
  "Katolikker regner ekteskapet som et sakrament. I islam og jødedommen er det en avtale. I et humanistisk bryllup gir paret hverandre løfter.",
  "Folk er uenige om vigsel av to av samme kjønn, også innenfor samme religion. Loven i Norge er lik for alle voksne par.",
  "Et arrangert ekteskap er lov når begge kan si nei. Et tvangsekteskap er forbudt."
], samf: dagslutt(6, "44 → 33 km", ["Hun sov på Hellberg. 33 er også et av tallene.", "Turid: fredag. Ellen: mandag. (Begge dager fisk.)", "Jorid: mandag! Hawra: Hvordan vet du det?", "Bare 10 mangler. Det er Tautra.", "Støvel i døra. Fire etasjer kake."]) };
return [kap6]; }];
}
