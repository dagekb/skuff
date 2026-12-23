/* KRLE 6, kapittel 4: samisk religion og kirkehistorie. Tegnene på tromma er bilder, ikke runer. Elle Máret snakker bare for seg selv.
   Anders Poulsen: rettssaken i Vadsø 9.–10. februar 1692. Tromma ble overført til museet i Karasjok i 2022. */
{
BOKER["krle-6"].mer = [...(BOKER["krle-6"].mer || []), () => {
const { S, FA, G, P, L, C, E, R, TX, TL, toning, fig, scene, slump, mork, kropp, muren, hage, kortrad, sti, gren, sky, blad, flamme, tavle } = BOKER["krle-6"].v();
const kvann = (x, y, k) => G(x, y, k, L("M0 0V-108M0 -52Q-18 -66 -30 -84M0 -44Q18 -58 32 -74", "#7a9a4a", 6) + [[0, -112, 1.1], [-32, -88, .85], [34, -78, .85]].map(([a, b, q]) => G(a, b, q, [-60, -30, 0, 30, 60].map(v => `<g transform="rotate(${v})">` + L("M0 0V-18", "#a9b95c", 2) + "</g>").join("") + [[-16, -10], [-9, -17], [0, -20], [9, -17], [16, -10], [-5, -11], [6, -11]].map(p => C(p[0], p[1], 6.4, "#cbd77e")).join(""))).join("") + blad(-6, -10, 1.3, -62, "#6f9a4a") + blad(6, -8, 1.3, 60, "#6f9a4a") + blad(-4, -28, 1, -50, "#7fa854"));
const plante = () => scene(1000, 360, toning(1000, 190, "#cfe4ec", "#eef2dc") + sky(170, 56, 1) + sky(620, 70, 1.2) + muren(0, 116, 1000, 92, 14) + R(0, 206, 1000, 154, "#a3c181") + R(300, 250, 560, 78, "#6b4a33", 6) + kvann(420, 290, 1) + kvann(560, 286, 1.12) + [660, 710, 760, 810].map(x => blad(x, 304, .8, -30) + blad(x, 304, .8, 30) + blad(x, 304, .9, 0)).join("") + G(200, 348, 1.16, kropp("ellemaret", { v: [14, 8], h: [58, 86], bukse: "#3c4a5a" })) + G(910, 350, 1.1, kropp("eskil", { v: [30, 100], h: [14, 8], bukse: "#3f5170" })), { alt: "Elle Máret og Eskil ved parsell 9. I bedet vokser høye kvannplanter med lysegrønne skjermer og rader med poteter." });
const kraft = { sol: C(0, 0, 21, "#e9a92e") + [0, 45, 90, 135, 180, 225, 270, 315].map(v => `<g transform="rotate(${v})">` + L("M0 -28V-40", "#e9a92e", 5) + "</g>").join(""), torden: P("M-34 -6C-44 -26 -20 -36 -10 -28C-4 -42 24 -40 24 -24C42 -24 42 -2 26 0H-28Z", "#8b9aa8") + P("M2 2L-10 22H0L-6 40L16 14H5L12 2Z", "#e9a92e"), vind: L("M-40 -14H14Q30 -16 26 -28Q18 -36 10 -26M-40 2H34Q48 4 42 18Q34 24 28 16M-34 18H8Q20 20 14 32", "#5b8fae", 6), jord: C(0, 0, 32, "#8a5a3a") + P("M0 20C-16 4 -14 -16 0 -26C14 -16 16 4 0 20Z", "#a9c57a") + L("M0 18V-18", "#5f7f3a", 3) };
// Gammen sett ovenfra, med de tre døtrenes plasser
const gamme = () => fig(620, 330, C(310, 165, 150, "#c9b48c", 5, "#7d5434") + C(310, 165, 136, "#8fa86a") + [...Array(40)].map((_, i) => { const a = i * 2.399, r = 20 + (i * 31) % 108; return L(`M${Math.round(310 + Math.cos(a) * r)} ${Math.round(165 + Math.sin(a) * r)}l5 -8`, "#73894f", 2.4); }).join("") + R(270, 288, 80, 34, "#c9b48c") + R(276, 296, 68, 16, "#7d5434", 3) + [...Array(11)].map((_, i) => { const a = i / 11 * 6.283; return C(310 + Math.cos(a) * 34, 165 + Math.sin(a) * 34, 9, "#a8a196"); }).join("") + C(310, 165, 24, "#5a4438") + flamme(310, 182, 1.5) + L("M344 160L470 110M322 292L470 268M310 70L190 60", "var(--ink)", 2.6)
  + TX(478, 102, "Sáráhkká", { a: "start", s: 21, v: 800, f: "var(--ink)" }) + TX(478, 126, "ved ildstedet", { a: "start", s: 17, v: 600, f: "var(--ink)" }) + TX(478, 264, "Uksáhkká", { a: "start", s: 21, v: 800, f: "var(--ink)" }) + TX(478, 288, "ved døra", { a: "start", s: 17, v: 600, f: "var(--ink)" }) + TX(182, 52, "Juksáhkká", { a: "end", s: 21, v: 800, f: "var(--ink)" }) + TX(182, 76, "innerst", { a: "end", s: 17, v: 600, f: "var(--ink)" }) + C(310, 70, 6, "var(--ink)"), { maks: 440, alt: "En gamme sett ovenfra. Sáráhkká er ved ildstedet i midten, Uksáhkká ved døra og Juksáhkká innerst." });

const kap = { navn: "Sola i midten", f: hage({ tid: "mai", vis: [9] }), inn: [
  `«Ikke tråkk der», sa Elle Máret.

Eskil sto på ett bein. Det var lørdag 2. mai, og han hadde vært på vei til tanken. «Hva er det?»

«Kvann. Den er i slekt med gulrot og hundekjeks, og samer har brukt den i hundrevis av år. Man kan spise stilken. Den smaker som en krysning av selleri og såpe.»

Elle Máret er 24 år og studerer i Lindhavn, men hun kommer fra Karasjok i Finnmark. Mens hun lukte, nynnet hun på noe uten ord. Det steg og falt og begynte på nytt.

«Hva synger du?»

«Jeg synger ikke», sa hun. «Jeg joiker mormor.»

«Handler den om mormoren din?»

«Nei», sa Elle Máret. «Den *er* mormor.»`,
  { f: plante(), t: "Parsell 9. **Joik** er en samisk måte å synge på. Mange sier at man joiker noen, og ikke at man joiker *om* noen." }
], laer: ["hva mange samer trodde før kirken kom", "hva en noaide gjorde, og hva tromma ble brukt til", "hvordan staten og kirken behandlet samene", "hva som er gjort for å si unnskyld og rette opp"], del: [
  { navn: "Før kirken kom", ferd: ["kr6-samisk"], km: "KM14599", antall: [2, 2, 1, 2, 1], inn: [
    `Samene er et **urfolk**. Det betyr at de bodde i området før landegrensene ble trukket. **Sápmi**, området der samene bor, går gjennom Norge, Sverige, Finland og Russland.

Lenge før det fantes prester her, hadde samene sin egen religion. Den hadde ingen hellig bok, og den var ikke helt lik overalt. Men noe gikk igjen: Naturen var full av liv og krefter. Fjell, vann og dyr var ikke bare ting man kunne bruke. Man måtte vise dem respekt.

Navnene under er på nordsamisk. Andre samiske språk har andre navn.`,
    { f: kortrad([{ t: "Beaivi", i: kraft.sol, u: ["sola, som gir", "lys og liv"] }, { t: "Horagállis", i: kraft.torden, u: ["tordenguden,", "som styrer regnet"] }, { t: "Bieggolmmái", i: kraft.vind, u: ["vindmannen,", "viktig for jakt"] }, { t: "Máttaráhkká", i: kraft.jord, u: ["stammoren,", "som gir liv"] }], { w: 210, h: 200 }), t: "Fire krefter i samisk religion. **Hvorfor var sola så viktig akkurat her nord, tror du?**" },
    `Máttaráhkká hadde tre døtre, og alle tre bodde i gammen sammen med familien. **Sáráhkká** hjalp til når barn ble født, og hun hadde plassen sin ved ildstedet. Mange ga henne litt av maten og drikken. **Uksáhkká** voktet døra og de små barna. **Juksáhkká** passet på guttene og lærte dem å jakte.`,
    { f: gamme(), t: "En gamme sett ovenfra. De tre døtrene var nær der folk levde." },
    `### Steder og bud
Noen steder var hellige. Det kunne være et fjell, en kilde eller en stein som så annerledes ut enn alle andre. En slik stein eller et slikt sted heter **sieidi**. Der la folk igjen gaver, for eksempel fisk eller gevir, og ba om hell. Mange sieidier finnes ennå. De er vernet, og man skal ikke flytte på noe eller ta med seg noe hjem.

Skulle noen ha hjelp med noe stort, gikk de til **noaiden**. Noaiden var en person med særlig kunnskap om det hellige. Han eller hun kunne gå inn i **transe**, som er en tilstand mellom søvn og våken. Mange trodde at sjelen til noaiden da reiste til andre verdener for å finne svar.

På reisen brukte noaiden ei **tromme** med skinn av rein. På skinnet var det malt tegn med rød farge fra orebark. Man la en ring eller et stykke horn på skinnet og slo med en hammer. Så fulgte man med på hvor ringen vandret.`,
    { f: F.bilde("runebomme", { navn: true, anim: false, maks: 340 }), t: "Ei samisk tromme. Før kalte mange den runebomme, men tegnene er ikke runer. De er bilder. **Finn sola.**" },
    { eks: "Hvordan vet vi dette, når samene ikke skrev det ned selv?", los: ["**Finn ut hvem som skrev.** De eldste tekstene er skrevet av prester og misjonærer på 1600- og 1700-tallet.", "**Spør hva de ville.** De ville få slutt på den samiske religionen. Da kan de ha skrevet at den var farligere eller rarere enn den var.", "**Se etter andre kilder.** Trommene, offerstedene, stedsnavnene og fortellingene som er gått fra mor til datter, sier noe annet.", "**Legg dem sammen.** Da kan vi si mye, men vi må skrive «vi tror» og «trolig» noen steder."] },
    { tenk: "Eskil sier: «Det står runebomme i en gammel bok på skolen. Da må det være riktig.» Hva kan Elle Máret svare?", svar: "At boka er gammel, og at vi vet mer nå. Tegnene er ikke runer, men bilder. Mange sier heller samisk tromme. En bok kan ha feil eller bruke ord som ikke passer lenger." }
  ], oppg: [
    { grad: 1, sp: "Hvilket ord mangler?\na) Samene er et ______ fordi de bodde her før landegrensene ble trukket.\nb) Området der samene bor, heter ______.\nc) Et hellig sted eller en hellig stein heter ______.", svar: "a) urfolk b) Sápmi c) sieidi" },
    { grad: 3, sp: "Velg to av kreftene på kortene. Forklar hvorfor folk som levde av jakt, fiske og rein, trengte nettopp dem.", linjer: 3, svar: "Eksempel: Bieggolmmái, for vinden avgjør om dyrene kan lukte jegeren. Beaivi, for uten sol blir det ikke beite til reinen." },
    { grad: 5, sp: "En misjonær skrev omkring 1720 at noaiden «snakker med djevelen». Hva forteller setningen om noaiden, og hva forteller den om misjonæren?", linjer: 4, svar: "Eksempel: Om noaiden forteller den lite, bare at han gjorde noe misjonæren ikke forsto. Om misjonæren forteller den at han var sikker på at bare hans egen tro var riktig, og at alt annet måtte være ondt. Djevelen hører til kristendommen, ikke til samisk religion." }
  ] },
  { navn: "Tre hundre år", ferd: [], km: "KM14599 KM14608", inn: [
    `«Er det noen av de gamle trommene igjen?» spurte Eskil.

«Rundt sytti i hele verden», sa Elle Máret. «En av dem har jeg sett mange ganger. Jeg jobbet på museet i Karasjok to somrer. Den er mindre enn du tror.»

### Mannen som måtte forklare seg
I desember 1691 tok myndighetene ei tromme fra en gammel same ved Varangerfjorden. Han het **Anders Poulsen**, på samisk Poala-Ánde. I februar 1692 sto han for retten i Vadsø, anklaget for trolldom. Dommerne ba ham vise hva han gjorde. Han slo på tromma og forklarte tegn etter tegn. Moren hans hadde lært ham det, sa han.

Dommerne klarte ikke å bestemme seg og sendte saken til København. Dagen etter ble Anders Poulsen drept av en annen mann. Det kom aldri noen dom.

Tromma ble sendt til Danmark. Der ble den i nesten tre hundre år.

### Prestene kommer nordover
Kirken hadde arbeidet blant samene lenge, men fra 1716 ble det alvor. Presten **Thomas von Westen** i Trondheim ledet arbeidet, som heter **misjon**: å reise ut for å få andre til å tro det samme som en selv. Trommer ble samlet inn og brent, og offersteder ble ødelagt. Noen samer gjemte trommene sine i fjellet. Andre ble kristne fordi de var redde, og noen fordi de trodde på det de hørte.

Von Westen ville at misjonærene skulle lære samisk. Etter hans død mente mange det motsatte.`,
    { f: F.kart("norden", { utsnitt: [55, 3, 71.5, 26.5], punkt: [["Vadsø", 70.07, 29.75, "rod", "v"], ["Karasjok", 69.47, 25.51, "gronn", "v"], ["Trondheim", 63.43, 10.4, "lilla", "h"], ["København", 55.68, 12.57, "bla", "h"]], linje: [{ p: [[70.2, 30.2], [71.3, 26], [70, 15], [64, 6], [58, 6], [57.8, 10.5], [55.8, 12.5]], farge: "rod", pil: true }], d: -1, maks: 330 }), t: "Den røde linjen viser hvor tromma ble sendt. Veien på kartet er omtrentlig." },
    `### En prest som snakket samisk
Omkring 1845 begynte **Lars Levi Læstadius** å tale på en ny måte. Han var prest i Nord-Sverige, og han var selv av samisk slekt. Han talte på samisk og finsk, og han snakket strengt om å slutte å drikke og stjele. Bevegelsen etter ham heter **læstadianismen**. For mange samer og kvener ble den et sted der de kunne tro på sitt eget språk.`,
    { f: gren([["1692", ["Anders Poulsen", "står for retten"]], ["1716", ["Misjonen", "trappes opp"]], ["1845", ["Læstadius taler", "på samisk"]], ["1895", ["Bibelen trykkes", "på nordsamisk"]], ["1997", ["Kirken og kongen", "sier at det var urett"]], ["2024", ["Stortinget", "sier unnskyld"]]], { b: 1060 }), t: "Fra Vadsø til Stortinget." },
    `### Barna som ikke fikk snakke
Fra midten av 1800-tallet og i omtrent hundre år ville staten at samer og kvener skulle bli norske. Det heter **fornorsking**. På mange skoler var det forbudt å snakke samisk, også i friminuttene. Noen barn bodde på internat langt hjemmefra og skjønte ikke hva læreren sa.

«Mormor lærte aldri mamma samisk», sa Elle Máret. «Hun ville spare henne. Så lærte jeg det på skolen, og nå er det jeg som lærer mamma.»`,
    { les: "Første gang jeg så den", av: "Elle Máret, 24 år", tekst: `Jeg var ti år, og klassen var på museet. Jeg hadde trodd at den skulle være stor.

Den lå i et glasskap, og jeg måtte bøye meg. Sola satt ikke i midten, som på noen andre trommer. Tegnene sto i rader, og noen av dem var vanskelige å se.

Damen på museet fortalte at vi bare hadde den på lån. Den tilhørte Danmark. Jeg rakte opp hånda og spurte hvordan man kan låne noe som er tatt fra en selv.

Hun så på meg og sa: «Det spør vi også om.»

I 2022 ble den vår. Da var jeg tjue. Mormor sa ikke noe da jeg ringte. Etter en stund begynte hun å joike.` },
    `### Unnskyld
I 1997 sa Kirkemøtet, som er øverst i Den norske kirke, at kirken hadde gjort urett mot det samiske folket. Samme år beklaget kong Harald på Sametinget det staten hadde gjort. I 2024 ba Stortinget om unnskyldning til samer, kvener, norskfinner og skogfinner.

Samer i dag har ulik tro. Mange hører til Den norske kirke, der man kan høre preken på samisk og ofte joik. Noen er læstadianere, og noen er ikke religiøse. Noen få bruker den gamle religionen på nye måter. «Jeg tror ikke på Horagállis», sier Elle Máret. «Men jeg har aldri tatt med meg en stein hjem.»`,
    { regel: "En unnskyldning fra et land har flere deler. Man må si hva som skjedde, si at det var galt og gjøre noe for å rette det opp.", navn: "Når et land sier unnskyld" },
    { snakk: "a) Hva er forskjellen på å få *låne* tromma og å få *eie* den?\n\nb) Må noen som lever i dag, si unnskyld for noe som skjedde lenge før de ble født? Finn grunner både for og mot.\n\nc) Hva kan rette opp urett når de som opplevde den, er døde?" },
    { tenk: "I leseteksten får Elle Máret låne noe som er tatt. Hvorfor sa damen på museet «Det spør vi også om»?", svar: "Fordi hun var enig i at det var urettferdig. Museet ønsket også å eie tromma, som var tatt fra en same mot hans vilje." }
  ], oppg: [
    { grad: 1, sp: "Hvem var det?\na) Han forklarte tegnene på tromma i retten i Vadsø.\nb) Han ledet misjonen fra Trondheim.\nc) Han var prest og talte på samisk og finsk.", svar: "a) Anders Poulsen b) Thomas von Westen c) Lars Levi Læstadius" },
    { grad: 2, sp: "Tromma ble tatt i 1691 og ble samisk eiendom igjen i 2022. Hvor mange år gikk det?", svar: "331 år" },
    { grad: 3, sp: "Hva er fornorsking? Forklar det med et eksempel fra skolen.", linjer: 3, svar: "Fornorsking var at staten ville gjøre samer og kvener norske. For eksempel var det mange steder forbudt å snakke samisk på skolen, også i friminuttene." },
    { grad: 4, sp: "Hvorfor ble læstadianismen viktig for mange samer og kvener, enda den var kristen, og enda kristne hadde brent trommene?", linjer: 4, svar: "Eksempel: Læstadius var selv av samisk slekt og talte på språk de forsto. Der ble språket deres godtatt i en tid da skolen og staten ville ha det bort. Mange var også blitt kristne og trodde på det." },
    { grad: 5, sp: "Et museum i utlandet har en samisk ting fra 1700-tallet. Museet sier: «Vi har tatt godt vare på den i 300 år.» Skriv et kort brev der du svarer.", linjer: 7, svar: "Eksempel: Kjære museum. Takk for at dere har tatt vare på den. Uten dere kunne den vært ødelagt. Men den ble tatt fra noen som ikke fikk si nei. For samene er den en del av historien deres. Kan dere gi den tilbake og heller få låne den til en utstilling? Du kan også foreslå noe annet, for eksempel at museet og samene bestemmer over den sammen." }
  ] }
], sam: [
  "Samene er et urfolk. Sápmi går gjennom fire land.",
  "I den gamle samiske religionen hadde naturen liv og krefter. Sola, tordenen, vinden og stammoren var blant de viktigste.",
  "Noaiden brukte tromma for å få kontakt med andre verdener. Tegnene på den er bilder, ikke runer.",
  "Fra 1716 ble misjonen hardere, og mange trommer ble brent. Tromma til Anders Poulsen ble tatt i 1691 og kom hjem for godt i 2022.",
  "Læstadianismen ga mange samer og kvener en kristen tro på eget språk.",
  "Kirken innrømmet uretten i 1997, og Stortinget ba om unnskyldning i 2024."
] };
return [kap]; }];
}
