/* KRLE 5, kapittel 8: filosofi. Samtalen om mot bygger på Platons «Laches», rettssaken på «Forsvarstalen» og samtalen i fengselet på «Kriton».
   De svarte svanene ble sett av Willem de Vlamingh i Australia i 1697. Draktlaget er en egen utgave av gåten om Thesevs' skip. */
{
BOKER["krle-5"].mer = [...(BOKER["krle-5"].mer || []), () => {
const { S, FA, rd, G, P, L, C, E, R, TX, TL, PENN, toning, fig, scene, slump, byste, FOLK, portrett, kropp, ball, drakt, tavle, protokoll, kortrad, flamme, pilrad, toRinger, tid } = BOKER["krle-5"].v();
// Lappen fra Bodil
const lapp = () => fig(620, 268, `<g transform="rotate(-1.6 310 134)">` + R(20, 22, 580, 226, "#fff6cf", 4, 2.4) + `<path d="M20 22H600" stroke="#e0cf8a" stroke-width="10" fill="none"/>` + TL(48, 74, ["Måtte dra. En som ikke vil vente.", "Dagens øvelse: Finn ut hva en god", "lagspiller er. Ingen ball før dere er enige.", "Arvid passer klokka. Han skal ikke svare.", "B."], { a: "start", s: 26, h: PENN, i: 1, lh: 39, v: 600 }) + "</g>" + C(310, 24, 10, "#cf4a36", 2.4), { maks: 520, alt: "Lappen fra Bodil: Måtte dra. En som ikke vil vente. Dagens øvelse: Finn ut hva en god lagspiller er. Ingen ball før dere er enige. Arvid passer klokka. Han skal ikke svare. B." });
// Svaner: elleve hvite og én svart
const svaner = () => { const svane = (x, y, f, k = 1) => G(x, y, k, P("M-34 4Q-40 -18 -14 -18Q2 -20 14 -8Q22 -20 12 -32Q4 -44 16 -50Q28 -52 28 -40Q34 -26 26 -8Q18 18 -8 18Q-28 18 -34 4Z", f, 2.4, f === "#2f2b36" ? "#8d879a" : S) + P("M27 -44L38 -40L27 -37Z", f === "#2f2b36" ? "#d8432a" : "#f2a01f", 1.8) + C(21, -44, 1.9, f === "#2f2b36" ? "#fff" : S, 0) + L("M-26 0Q-10 10 6 -2", f === "#2f2b36" ? "#8d879a" : "#b9b2c4", 2)); let u = ""; for (let i = 0; i < 12; i++) u += svane(80 + (i % 6) * 160, 76 + Math.floor(i / 6) * 92, i === 9 ? "#2f2b36" : "#fffdf7", 1); return scene(960, 216, R(0, 0, 960, 216, "#9cc6d8") + [20, 60, 112, 150, 196].map(y => L(`M${(y * 7) % 300} ${y}h90M${420 + (y * 3) % 200} ${y + 8}h120M${780 - y} ${y - 4}h70`, "#ffffff77", 2.4)).join("") + u, { alt: "Tolv svaner på vannet. Elleve er hvite, og én er svart." }); };
// Slutningen: den lille ringen inni den store
const slutning = () => { const ett = (x, stor, liten, prikk, px, py, tekst) => G(x, 0, 1, C(210, 162, 140, "#cfe0ef", 2.6) + C(166, 190, 72, "#f7dcb0", 2.6) + TL(214, 54, stor, { s: 18, v: 800, lh: 21 }) + TL(164, 184, liten, { s: 17, v: 800, lh: 20 }) + C(px, py, 9, FA.rod, 2.4) + TX(px + 14, py + 6, prikk, { a: "start", s: 18, v: 800 }) + TX(210, 330, tekst, { s: 17.5, v: 600, f: "var(--ink)" })); return fig(860, 344, ett(0, ["Alle som bruker", "hansker"], ["Keepere"], "Kari", 256, 128, "Kari har hansker. Er hun keeper?") + ett(436, ["Alle som hviler", "på lørdag"], ["Jøder som", "holder sabbat"], "Reinert", 246, 128, "Reinert hviler på lørdag. Er han jøde?"), { maks: 700, alt: "To store ringer med en liten ring inni. Kari og Reinert er i den store ringen, men utenfor den lille." }); };
// Draktene på laget: hvor lenge er det samme laget?
const lagene = () => { const rad = (x, ar, nye) => G(x, 0, 1, TX(140, 26, ar, { s: 20, v: 800, f: "var(--ink)" }) + [0, 1, 2, 3, 4, 5, 6].map(i => drakt(38 + (i % 4) * 68 + (i > 3 ? 34 : 0), i > 3 ? 138 : 66, .5, i + 1, i < nye ? "#e2a21f" : FA.drakt)).join("")); return fig(960, 214, rad(0, "1966", 0) + rad(334, "1970", 3) + rad(668, "I dag", 7) + L("M286 104H322m-10 -8l10 8l-10 8M620 104H656m-10 -8l10 8l-10 8", "var(--ink)", 4), { maks: 720, alt: "Tre lag med sju drakter. I 1966 er alle drakter grønne. I 1970 er tre byttet ut med gule. I dag er alle sju byttet ut." }); };
// Samtalen går i ring
const ringen = () => { const k = [[430, 52, "Påstand", "«Mot er å …»", "#f7dcb0"], [690, 150, "Spørsmål", "«Gjelder det alltid?»", "#cfe0ef"], [430, 248, "Moteksempel", "«Hva med …?»", "#f3cdc4"], [170, 150, "Bedre påstand", "«Da må det være …»", "#cfe5cc"]]; return fig(860, 300, L("M546 60Q650 74 676 108m-14 -8l14 8l3 -17M676 194Q640 238 552 250m13 -13l-13 13l17 5M308 250Q210 236 182 194m-4 17l4 -17l14 9M184 108Q214 70 312 58m-13 -9l13 9l-11 13", "var(--ink)", 4) + k.map(([x, y, t, u, f]) => R(x - 122, y - 38, 244, 76, f, 12, 2.4) + TX(x, y - 5, t, { s: 20, v: 800 }) + TX(x, y + 21, u, { s: 16.5, v: 600 })).join(""), { maks: 620, alt: "En ring: påstand, spørsmål, moteksempel, bedre påstand, og så rundt igjen" }); };

const kap8 = { navn: "Treneren som bare spurte", f: tavle(["I", "M", "Z", "Y", "S", "J", "A", ""], "snakk", ["M434 206C390 214 350 210 312 200", "M508 206C550 212 590 210 618 202"], { i: 7, plass: [[90, 125], [270, 60], [270, 190], [470, 96], [660, 55], [660, 195], [840, 125], [470, 206]] }), inn: [
  `Tirsdag 1. juni manglet det en på trening som aldri hadde manglet før. Det var Bodil. På døra til klubbhuset hang det en lapp.`,
  { f: lapp(), t: "Lappen på døra." },
  `«Er dette lov?» sa Sindre.

«En god lagspiller sentrer», sa Anjali fort. «Ferdig. Hvor er ballene?»

Arvid satt på nøkkelen til ballrommet, bokstavelig talt. «Er alle enige?» spurte han.

Yusuf rakte opp hånda. «Jeg hadde åpent mål mot Lo. Skulle jeg ha sentret *da*?»

Klokka var fem over fem. Det kom til å ta tid.`
], laer: ["å skille mellom påstand, begrunnelse og argument", "å bruke moteksempler, definisjoner og tankeeksperimenter", "å se når en slutning holder, og når den ikke gjør det", "hvem Sokrates var, og hvordan du kan bruke spørsmålene hans"], del: [
  { navn: "Ingen ball før dere er enige", ferd: ["kr5-tenke"], km: "KM14602", antall: [2, 2, 2, 2, 2], inn: [
    `Uten å vite det holdt laget på med **filosofi**. Ordet er gresk og betyr *kjærlighet til visdom*. Filosofer undersøker spørsmål som ikke kan slås opp. De bruker nesten bare to ting: ord og tid.

Men de har verktøy også. Se hvordan de dukker opp i samtalen.`,
    { tab: [["Det de sa", "Verktøyet"], ["Anjali: «En god lagspiller sentrer.»", "**Påstand**: noe du mener er sant."], ["Anjali: «… fordi da får alle være med.»", "**Begrunnelse**: hvorfor du mener det."], ["Yusuf: «Jeg hadde åpent mål mot Lo.»", "**Moteksempel**: ett tilfelle der påstanden ikke stemmer."], ["Zofia: «Men de fleste ganger er det lurt å sentre.»", "**Innvending**: en grunn til at noe kanskje er feil."], ["Minh: «Hva mener vi egentlig med *god*?»", "Han ber om en **definisjon**: hva et ord betyr, helt nøyaktig."], ["Ingrid: «En god lagspiller gjør det laget trenger akkurat da.»", "En ny og bedre påstand."]] },
    `En påstand med en god grunn bak kalles et **argument**. Et argument handler om *saken*. «Det sier du bare fordi du er back» handler om Sindre, og ikke om saken. Å rope høyest er heller ikke noe argument.

Meninger kan alle ha. En **begrunnet mening** er noe mer: Den kan andre undersøke, og derfor kan dere komme videre.`,
    `### Én svane er nok
I Europa trodde folk lenge at alle svaner er hvite. Alle hadde jo sett tusenvis av dem. Så seilte noen nederlendere til Australia i 1697, og på en elv der svømte det **svarte svaner**.`,
    { f: svaner(), t: "**Hvor mange hvite svaner må du se for å være helt sikker på at alle er hvite?**" },
    `Hvor mange moteksempler trengs det mot ordet «alle»? Ett. Derfor bør du være forsiktig med *alle*, *ingen*, *alltid* og *aldri*. «Alle i femte liker fotball» faller sammen så fort én sier nei. «Mange i femte liker fotball» tåler mye mer.`,
    `### Holder det?
En **slutning** er når du går fra noe du vet, til noe nytt. Noen slutninger holder alltid: *Alle keepere på Hov bruker hansker. Ingrid er keeper på Hov. Altså bruker Ingrid hansker.*

Andre ser riktige ut, men er det ikke. Rakel tegnet to ringer i grusen med fotballskoen. «Åh», sa hun så. «Det var *der* jeg tok feil.»`,
    { f: slutning(), t: "Rakels tegning. **Hvorfor kan vi ikke vite at Kari er keeper?**" },
    { eks: "«Jøder som holder sabbat, hviler på lørdag. Reinert hvilte på lørdag. Altså var Reinert jøde.» Holder det?", los: ["**Hva vet vi?** At alle i den lille ringen også er i den store.", "**Hvor vet vi at Reinert er?** Et sted i den store ringen.", "**Må han være i den lille?** Nei. Det kan være andre som hviler på lørdag.", "**Slutningen holder ikke.** Det betyr ikke at den er dum. Den ga et godt *spørsmål*: Hvem andre hviler på lørdag?"], navn: "Slutningen til Rakel" },
    { tenk: `Blar du tilbake til kapittel 3, finner du svaret på spørsmålet til Rakel gjemt i et eksempel om søndag. Hvem andre kan det være?`, svar: `Noen få kristne kirker holder lørdagen som hviledag. Det kan ha vært noe annet også, for eksempel jobb eller familie. Vi har en mulighet, men ikke noe bevis ennå.` },
    `### Et lag uten noen av de gamle
«Er det det samme laget som i 1966?» spurte Minh plutselig. «Ingen av spillerne er de samme. Ikke draktene heller. Ikke banen, de la jo nytt gress.»`,
    { f: lagene(), t: "Hver gul drakt er en ny spiller. **Når sluttet det å være det samme laget? Eller gjorde det ikke det?**" },
    `Filosofene i det gamle Hellas hadde den samme gåten om et skip. Helten **Thesevs** kom hjem, og skipet hans ble tatt vare på. Hver gang en planke råtnet, ble den byttet ut. Til slutt var alle plankene nye. Var det fortsatt skipet hans? Og hvis noen samlet de gamle plankene og bygde et skip av dem, hvilket var det *ekte*?

En slik tenkt situasjon er et **tankeeksperiment**. Du kan ikke måle deg fram til svaret. Men du oppdager hva du egentlig mener med «det samme».

Et annet berømt tankeeksperiment er **hulen** til filosofen Platon. Noen fanger har sittet i en hule hele livet og sett på skygger på veggen. De tror at skyggene er alt som finnes. Bak dem går det folk som bærer figurer forbi et bål. Så slipper én fri og ser sola.`,
    { f: F.bilde("hule", { navn: true, anim: false }), t: "Hulen. **Hva i livet ditt kan være en skygge på veggen? Tenk på noe du bare har sett på en skjerm.**" },
    { feil: "Mange tror at den som skifter mening, har tapt.", rett: "Den som får en god grunn og skifter mening, har lært noe. Det er lov å si: «Det hadde jeg ikke tenkt på.»" },
    `### Åpne og lukkede spørsmål
«Når ble Hov IL stiftet?» er et **lukket** spørsmål. Det har ett svar, og Arvid vet det. «Når er en regel urettferdig?» er et **åpent** spørsmål. Der kan flere svar være gode. Men ikke alle er like gode, for noen har bedre grunner enn andre.`
  ], oppg: [
    { grad: 1, sp: `Er dette en påstand eller en begrunnelse?\na) «Treningen bør begynne senere.»\nb) «For da rekker vi å spise.»\nc) «Siden det er farlig på isen.»\nd) «Hunder er bedre enn katter.»`, svar: `a) påstand b) begrunnelse c) begrunnelse d) påstand` },
    { grad: 2, sp: `Finn et moteksempel.\na) «Alle fugler kan fly.»\nb) «En god venn sier alltid ja.»\nc) «Man skal alltid gjøre som de voksne sier.»`, svar: `For eksempel: a) pingvin eller struts b) En god venn sier nei når du vil gjøre noe farlig. c) En voksen kan be deg om noe som er galt, og da skal du si nei og fortelle det til en du stoler på.`, linjer: 4 },
    { grad: 3, sp: `Holder slutningen? Tegn ringer hvis det hjelper.\na) Alle på laget har grønn drakt. Zofia er på laget. Altså har Zofia grønn drakt.\nb) Alle på laget har grønn drakt. Mannen i butikken har grønn drakt. Altså er han på laget.`, svar: `a) Den holder. b) Den holder ikke. Andre enn laget kan også ha en grønn drakt.`, linjer: 3 },
    { grad: 4, sp: `Lag en definisjon av *lek*. Prøv den på tre ting: sjakk, en kattunge med et garnnøste og en fotballkamp med penger i premie. Gjør definisjonen bedre etter hvert forsøk.`, svar: `Et forslag: «Lek er noe man gjør fordi det er gøy.» Da passer kattungen, men mye annet er også gøy. «Lek er noe man velger selv, og som ikke må brukes til noe» passer bedre. Er kampen med penger lek? Kanskje ikke lenger. Det viktigste er at du kan si hvorfor du endret den.`, linjer: 6 },
    { grad: 5, sp: `Kroppen din har forandret seg mye siden du var tre, og du har glemt det meste fra den gangen. Hva er det da som gjør deg til *deg*? Gi et svar, og finn selv den beste innvendingen mot det.`, svar: `Noen svarer minnene. Innvending: Jeg er meg også når jeg glemmer. Noen svarer kroppen, men den forandrer seg jo. Noen svarer at det er sjelen, slik mange religioner lærer, og buddhister vil si at det ikke finnes noe fast «jeg». Andre peker på at de som er glade i deg, kjenner deg igjen. Ingen har løst denne.`, linjer: 7 }
  ] },
  { navn: "Mannen som maste", ferd: ["kr5-sokrates"], km: "KM14611", antall: [2, 2, 2, 2, 2], inn: [
    `Bodil kom tilbake klokka ti over seks med våte sko og et stort smil. «Ei jente», sa hun. «3400 gram. Ble dere enige?»

«Nesten», sa Ingrid. «En god lagspiller gjør det laget trenger, også når ingen ser det. Men Rakel mener at man av og til må si laget imot.»

«Så bra», sa Bodil. «Hvorfor er man ikke en dårlig lagspiller da?»

«Kan du ikke bare SI det?» ropte Sindre. «Du bare *spør* hele tida!»

Da lo Bodil. «Det sa de til ham også», sa hun. Og så fortalte hun om en mann uten sko.`,
    `### Barbeint på torget
**Sokrates** levde i **Aten** i Hellas for omtrent 2400 år siden. Faren hans var steinhugger, og moren var **jordmor**. Han gikk som regel barbeint, og han skrev aldri en bok. I stedet sto han på torget og snakket med folk.

Han pleide å begynne vennlig. «Du som er general, du vet vel hva *mot* er?» Og generalen svarte. Og Sokrates sa: «Så godt! Bare én liten ting til …»`,
    { rad: [{ f: F.filosof("sokrates", { b: 200 }), t: "Sokrates, ca. 470–399 f.Kr. Slik kan han ha sett ut." }, { f: F.kart("europa", { utsnitt: [34, 12, 47, 32], punkt: [["Aten", 37.98, 23.73, "rod", "h"], ["Delfi", 38.48, 22.5, "bla", "v"], ["Roma", 41.9, 12.5, "gronn", "h"]], d: -1, maks: 330 }), t: "Aten og Delfi i Hellas" }] },
    { les: "Hva er mot?", av: "Bygger på en samtale som Platon skrev ned. Gjenfortalt.", tekst: `**Laches** var general og hadde vært i mange slag. Hvis noen visste hva mot var, måtte det være han.

«Lett», sa Laches. «Den modige blir stående på plassen sin og flykter ikke.»

«Det er sant», sa Sokrates. «Men det finnes ryttere som slåss mens de trekker seg tilbake. Er de feige?»

Laches måtte tenke. «Nei. Ikke de.»

«Og en som er veldig syk og ikke klager? Eller en som er fattig og ikke gir opp? Kan de være modige?»

«Ja», sa Laches. Han begynte å bli varm.

«Hva er da det samme hos alle sammen?»

«Det må være at de holder ut.»

«Er det mot å holde ut når det er dumt? Hvis en som ikke kan svømme, hopper i en brønn og blir der?»

Laches ristet på hodet. «Jeg *vet* jo hva mot er», sa han. «Jeg har det rett på tunga. Og så klarer jeg ikke å si det!»

«Jeg vet det ikke jeg heller», sa Sokrates. «Skal vi lete litt til?»` },
    { f: ringen(), t: "Slik går samtalen. **Finn alle fire stedene i samtalen med Laches.**" },
    `### Jordmormetoden
Sokrates sa at han hadde samme yrke som moren sin. En jordmor føder ikke barnet. Hun hjelper den som skal føde. Slik ville Sokrates hjelpe folk med å få fram tankene *de* bar på, i stedet for å gi dem sine egne. Derfor kalles det **jordmormetoden**. Du kan også si at han undersøkte ting i en **dialog**, en samtale der begge leter.

Nå så alle på Bodil.

«Ja», sa Bodil. «Jeg har også tenkt på det.»`,
    { regel: `- Hva mener du med det ordet?
- Hvordan kan du vite det?
- Gjelder det alltid? Kan du komme på et tilfelle der det ikke stemmer?
- Hva ville skjedd hvis alle gjorde det?
- Hva om det var du?

Still *ett* spørsmål om gangen, og hør på svaret. Den som bare spør for å vinne, hjelper ingen med å tenke.`, navn: "Fem sokratiske spørsmål" },
    `### Den klokeste av alle
En venn av Sokrates gikk til **orakelet i Delfi**, et tempel der folk mente at guden Apollon svarte på spørsmål. «Finnes det noen som er klokere enn Sokrates?» spurte han. «Nei», var svaret.

Sokrates syntes det måtte være feil. Han lette etter noen som var klokere, og snakket med politikere, diktere og håndverkere. Alle kunne noe. Men de trodde også at de visste mye de *ikke* visste. Da forsto han orakelet slik: Jeg er i alle fall litt klokere på én måte. Jeg vet at jeg ikke vet.`,
    `### En brems på en hest
Sokrates sammenlignet byen med en stor, treg hest, og seg selv med en **brems**, et insekt som stikker så hesten våkner. Hester liker ikke bremser.

I år 399 f.Kr. ble han **anklaget**. De sa at han ikke trodde på byens guder, og at han ødela ungdommen. Omtrent fem hundre borgere skulle dømme. Sokrates kunne ha bedt om nåde. I stedet sa han at et liv som ikke blir undersøkt, ikke er verdt å leve. Han ble dømt til døden.

Vennene ville hjelpe ham å rømme. Alt var klart. Sokrates sa nei. «Er det rett å gjøre urett fordi andre har gjort urett mot meg?» spurte han. Han mente at det er **verre å gjøre urett enn å lide urett**. Den som blir slått, får vondt i kroppen. Den som slår, skader det som er viktigst i seg selv.

Så drakk han giften, og han trøstet vennene sine mens han gjorde det.`,
    { tenk: `Er det verst å gjøre urett eller å bli utsatt for den? Finn en grunn for hvert svar.`, svar: `Å bli utsatt for urett kan være fryktelig, og det er ikke noe man velger. Mange vil si at det er verst. Sokrates mente at den som gjør urett, blir et dårligere menneske og må leve med det. Du kan være uenig med ham. Det har mange filosofer vært.` },
    `### Kan vi stole på det?
Sokrates skrev ingenting selv. Mesteparten vet vi fra **Platon**, som var elev av ham og beundret ham. Kanskje har Platon lagt noen av sine egne tanker i munnen på læreren. Men andre som levde da, har også skrevet om Sokrates, og ikke alle likte ham. En av dem skrev et teaterstykke der han henger i en kurv og ser dum ut.`,
    { rad: [{ f: F.filosof("konfucius", { b: 150 }), t: "**Konfucius**, Kina, ca. 551–479 f.Kr. «Det du ikke ønsker for deg selv, skal du ikke gjøre mot andre.»" }, { f: F.filosof("hypatia", { b: 150 }), t: "**Hypatia**, Egypt, død 415 e.Kr. Underviste i filosofi og matematikk. Ble drept av en rasende folkemengde." }, { f: F.filosof("naess", { b: 150 }), t: "**Arne Næss**, Norge, 1912–2009. Mente at naturen er verdifull i seg selv, ikke bare fordi vi har bruk for den." }], t: "Tre andre som spurte." },
    `### Det Arvid sa
De andre hadde begynt å skyte på mål. Arvid ble sittende.

«Er det sant, det med at det er verst for den som gjør det?» sa han.

Bodil satte seg. Hun spurte ikke om noe, og det var uvanlig.

«Jeg har alltid trodd at jeg lot rubrikken stå tom for å være snill mot *ham*», sa Arvid.`
  ], oppg: [
    { grad: 1, sp: `Hvem eller hva er det?\na) byen der Sokrates levde\nb) yrket til moren hans\nc) eleven som skrev ned samtalene\nd) generalen som ikke klarte å si hva mot er`, svar: `a) Aten b) jordmor c) Platon d) Laches` },
    { grad: 2, sp: `Hvorfor sa Sokrates at han var som en brems på en hest?`, svar: `En brems stikker så hesten våkner. Sokrates stilte spørsmål som plaget folk, men han mente at byen trengte å våkne og tenke seg om.`, linjer: 3 },
    { grad: 3, sp: `Noen sier: «En venn er en som alltid er på din side.» Skriv en kort samtale der Sokrates stiller minst tre spørsmål.`, svar: `For eksempel: «Alltid? Også når du tar feil?» «Tja, da bør vennen vel si fra.» «Er det da fortsatt en venn?» «Ja, kanskje mer.» «Så hva er det en venn alltid gjør?» «Vil deg vel.» Et nytt svar som er bedre enn det første, er et godt tegn.`, linjer: 7 },
    { grad: 4, sp: `Burde Sokrates ha rømt? Skriv to grunner for og to grunner mot. Hva hadde du gjort?`, svar: `For: Dommen var urettferdig. Vennene og familien trengte ham. Mot: Han hadde levd etter lovene i Aten hele livet, og hvis alle rømte fra dommer de var uenige i, hva var lovene da verdt? Dessuten kunne folk ha sagt at han ikke mente det han hadde lært dem.`, linjer: 7 },
    { grad: 5, sp: `Bruk de fem sokratiske spørsmålene på denne påstanden: «Det er greit å le av noen hvis de ikke hører det.» Skriv hvor du begynte, og hvor du endte.`, svar: `Hva mener du med «greit»? At det ikke gjør skade? Hvordan vet du at ingen hører det? Gjelder det alltid, også hvis det sprer seg? Hva om alle gjorde det? Hva om det var du? Mange ender med noe slikt som: Det gjør noe med hvordan vi ser på den andre neste gang, også når den andre ikke vet det.`, linjer: 7 }
  ] }
], sam: ["**Filosofi** betyr kjærlighet til visdom.", "Et **argument** er en påstand med en grunn bak. Det handler om saken, ikke om personen.", "Ett **moteksempel** er nok til å felle en påstand om «alle».", "En **slutning** kan se riktig ut uten å holde. Et **tankeeksperiment** hjelper oss å finne ut hva vi mener.", "**Sokrates** hjalp folk med å tenke selv ved å spørre. Det kalles **jordmormetoden**.", "Han mente at det er verre å gjøre urett enn å lide urett.", "Spor om Reinert: Noen kristne hviler på lørdag. Og Arvid har skjønt noe om seg selv."] };
return [kap8];
}];
}
