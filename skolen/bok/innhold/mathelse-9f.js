/* Mat og helse 9, kapittel 6: Kjøkken på reise. Her løses saken. Rammen og fasiten står i mathelse-9.js */
{
const B9 = BOKER["mathelse-9"], { S, ROD, BLA, GRONN, GUL, ORANSJE, BRUN, GRA, PAPIR, BLEKK, LYS, SERIF, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, tegn, tegnrad, tavla, ruter, stolper, avis, varebok } = B9.v;
/* Tahiniglasset med samme dato i to tallsett */
const glass = () => { const D = "#3d2f1a"; return fig(640, 300, E(170, 284, 120, 10, "#d9cbb0", 0) + P("M70 70C56 84 54 100 54 116V252C54 274 66 282 84 282H256C274 282 286 274 286 252V116C286 100 284 84 270 70Z", "#ead9b4", 2.6) + P("M64 100H276C284 110 286 118 286 130V252C286 274 274 282 256 282H84C66 282 54 274 54 252V130C54 118 56 110 64 100Z", "#cda86a", 0) + R(62, 26, 216, 46, "#b5452c", 6, 2.6) + strek("M76 38V62M100 38V62M124 38V62M148 38V62M172 38V62M196 38V62M220 38V62M244 38V62M264 38V62", "#8a2f1d", 2) + R(54, 132, 232, 122, "#fffaf0", 0, 2) + TX(170, 176, "TAHINI", { s: 28, v: 800, f: D }) + TX(170, 204, "100 % sesam", { s: 18, v: 500, f: D }) + pil(292, 190, 336, 160, ROD, 2.6) +
    R(344, 30, 290, 226, "#fffaf0", 8, 2.4, "#b9ad93") + TX(364, 62, "Bakpå glasset:", { s: 18, a: "start", v: 500 }) + TX(364, 104, "2027/08/15", { s: 25, a: "start", v: 700 }) + TX(530, 104, "346", { s: 25, a: "start", v: 700 }) + strek("M364 128H616", "#cfc3a6", 1.6) + tegnrad("2027", 364, 182, .4) + TX(454, 180, "/", { s: 26, a: "start" }) + tegnrad("08", 464, 182, .4) + TX(509, 180, "/", { s: 26, a: "start" }) + tegnrad("15", 519, 182, .4) + tegnrad("346", 364, 234, .4), "Et glass tahini. Bakpå står datoen 2027/08/15 og partinummeret 346, og under står de samme tallene skrevet med andre tegn", 640); };
/* De ti sifrene i to tallsett */
const sifre = () => fig(640, 140, seri(10, i => { const n = i, x = 2 + i * 64; return R(x, 4, 58, 128, i % 2 ? "#f7efdc" : "#eef3e6", 6, 1.6, "#c9bda4") + TX(x + 29, 38, n, { s: 26 }) + strek(`M${x + 10} 52H${x + 48}`, "#c9bda4", 1.4) + tegn(n, x + 13, 112, .62); }), "Sifrene fra null til ni, og under hvert av dem det samme sifferet skrevet med østarabiske tall", 640);
/* Side 41 lest på nytt */
const lost = () => { const l = [[4, "sprø", "løk", "4 kg"], [7, "brune", "linser", "7 kopper"], [7, "hvite", "ris", "7 kopper"], [8, "krokete", "makaroni", "8 kopper"], [5, "runde", "kikerter", "5 kopper"], [6, "røde", "tomat", "6 bokser"], [3, "sure", "eddik", "3 dl"]]; return fig(640, 48 + l.length * 46, ["Tegnet", "Den …", "Råvaren", "Vareboka, per torsdag"].map((t, i) => TX([4, 130, 250, 400][i], 24, t, { s: 18, a: "start", v: 700 })).join("") + strek("M0 38H640", ROD, 2.4) + l.map(([n, a, b, c], i) => { const y = 78 + i * 46; return tegn(n, 14, y + 8, .46) + TX(66, y, n, { s: 22, a: "start", v: 800, f: ROD }) + TX(130, y, a, { s: 19, a: "start", v: 500 }) + TX(250, y, b, { s: 19, a: "start", v: 700 }) + TX(400, y, c, { s: 19, a: "start", v: 500 }) + strek(`M0 ${y + 18}H640`, "#cfc3a6", 1.2); }).join(""), "Tabell der hvert tegn er lest som et tall: Den sprø er 4, løk, 4 kilo. Den brune er 7, linser, 7 kopper. Den hvite er 7, ris, 7 kopper. Den krokete er 8, makaroni, 8 kopper. Den runde er 5, kikerter, 5 kopper. Den røde er 6, tomat, 6 bokser. Den sure er 3, eddik, 3 desiliter", 640); };
/* Snitt gjennom bollen: lagene i den ferdige retten */
const snitt = bare => { const r = terning(41), midt = y => 118 * Math.sqrt(Math.max(0, 1 - Math.pow((y - 96) / 176, 2))) + 34;
  const lag = (y1, y2, f) => { const n = 12, v = seri(n + 1, i => { const y = y1 + (y2 - y1) * i / n; return `${i ? "L" : "M"}${rd(190 - midt(y))} ${rd(y)}`; }), h = seri(n + 1, i => { const y = y2 - (y2 - y1) * i / n; return `L${rd(190 + midt(y))} ${rd(y)}`; }); return P(v + h + "Z", f, 0); };
  const korn = (n, y1, y2, g) => seri(n, i => { const y = y1 + 7 + r() * (y2 - y1 - 14), m = midt(y) - 14; return g(190 + (r() * 2 - 1) * m, y, r() * 180); });
  const u = P("M22 92C24 200 96 268 190 268S356 200 358 92Z", "#fdfbf6", 3) + P("M140 262h100l-8 18h-84Z", "#fdfbf6", 3) + lag(196, 256, "#efe3c8") + lag(148, 197, "#f0d79a") + lag(118, 149, "#e8cf9d") + lag(94, 119, "#b8323a") +
    korn(46, 198, 252, (x, y, v) => G(x, y, 1, E(0, 0, 6, 2.1, "#fffdf6", 1, "#c9b78e"), v)) + korn(30, 198, 252, (x, y) => E(x, y, 4.6, 3.6, "#7c5a3a", 1, "#4f3722")) +
    korn(17, 150, 196, (x, y, v) => G(x, y, 1, strek("M-9 4a10 10 0 0 1 18 0", "#a9812f", 9) + strek("M-9 4a10 10 0 0 1 18 0", "#f6e2a6", 6.4), v)) + korn(22, 119, 149, (x, y) => C(x, y, 6.4, "#e3bd74", 1.3, "#a37a35")) +
    seri(26, i => { const x = 66 + i * 10, y = 82 - 26 * Math.sin((i + .5) / 26 * Math.PI) * (0.5 + r() * .5); return G(x, y, 1, E(0, 0, 13 + r() * 6, 6 + r() * 3, "none", 6, "#6f431f") + E(0, 0, 13, 6, "none", 3, "#b9772f"), r() * 180); });
  if (bare) return fig(380, 292, u, "En bolle koshari i lag, med sprø løk på toppen", 300);
  return fig(640, 300, u + [[60, "sprø løk", 262], [106, "tomatsaus", 346], [134, "kikerter", 338], [172, "makaroni", 326], [226, "linser og ris", 270]].map(([y, t, x]) => strek(`M${x} ${y}H410`, GRA, 1.8) + TX(420, y + 6, t, { s: 21, a: "start" })).join("") + TX(420, 266, "hvitløk i eddik\nstår ved siden av", { s: 18, a: "start", v: 500 }), "Snitt gjennom en bolle. Nederst linser og ris, så makaroni, kikerter og tomatsaus, og øverst sprø løk", 640); };
/* Slutten: de siste linjene på menyen */
const slutt = () => fig(520, 146, R(6, 6, 508, 134, "#f4ecd6", 4, 2.4, "#b9a77f") + R(16, 16, 488, 114, "none", 2, 1.2, "#b9a77f") + TX(36, 62, "14.", { s: 26, a: "start", v: 700, serif: true, f: "#3d3226" }) + TX(80, 62, "Koshari", { s: 34, a: "start", v: 700, serif: true, f: ROD }) + TX(484, 62, "4,50", { s: 24, a: "end", v: 400, serif: true, f: "#3d3226" }) + strek("M80 76H330", "#3d3226", 2.6) + TX(80, 112, "Kokk: Sayed Mansour", { s: 23, a: "start", v: 500, serif: true, f: "#3d3226" }), "Den siste linja på menyen. Nummer 14 har fått navn over streken: Koshari. Under står det: Kokk: Sayed Mansour", 460);
Object.assign(B9.v, { sifre, lost, snitt });

B9.mer = [...(B9.mer || []), () => [
{ navn: "Kjøkken på reise",
  laer: ["fortelle om råvarer og retter fra Midtøsten, Nord-Afrika, Afrika sør for Sahara og Amerika", "lage mat fra flere deler av verden, og si hva du har endret", "forklare hvordan mat reiser med mennesker, og hvorfor den endrer seg", "planlegge et måltid der alle kan være med", "skille mellom det vi vet, det vi tror, og det ingen vet"],
  inn: [
    `Torsdag 23. april. Milan skriver sju ord i søkefeltet: *løk, linser, ris, makaroni, kikerter, tomat, eddik.*

I januar fikk han over en million treff. Nå tar det elleve sekunder. Etter tre minutter har han fire retter fra fire kjøkken på tavla.`,
    { tab: [["Retten", "Fra", "Har", "Mangler"], ["khichdi", "India", "ris, linser", "fem av sju"], ["mujaddara", "Libanon, Syria", "ris, linser, stekt løk", "fire av sju"], ["pasta e lenticchie", "Italia", "pasta, linser, tomat, løk", "tre av sju"], ["koshari", "Egypt", "alle sju", "ingenting"]], t: "Fire kandidater. Løken i den italienske retten er hakket, ikke sprø." },
    `«*Koshari*», leser Ine. Hun prøver ordet en gang til. «Ris og linser, makaroni, kikerter, tomatsaus, sprø løk, hvitløk med eddik. Det er den! Det er jo akkurat den!»

Det blir helt vill jubel i ti sekunder. Så ser alle på Kristin.

«Det er en veldig god kandidat», sier Kristin. «Men en likhet er ikke et belegg. Kokken kan ha lest den i et blad. Han kan ha funnet den på selv. Hva ellers peker mot Egypt?»

«Tegnene», sier Thuy sakte. Hun har ikke sagt noe på en stund. «Jeg har sett dem før. Jeg vet bare ikke hvor.»`
  ],
  del: [
  { navn: "Midtøsten og Nord-Afrika", ferd: ["mh9-midtosten"], antall: [1, 1, 1, 1, 1], inn: [
    `Hummus, falafel, couscous og shakshuka har du kanskje smakt. De kommer fra et område som strekker seg fra Marokko i vest til Iran i øst. Her begynte mennesker å dyrke hvete for over 10 000 år siden, og det er også her linsene og kikertene kommer fra.`,
    { f: F.kart("midtosten", { farg: { TR: "gul", IR: "oransje", LB: "rod", EG: "gronn" }, navn: ["TR", "IR", "EG"], punkt: [["Libanon", 33.9, 35.7, "rod", "v"]], alt: "Kart over Midtøsten der Tyrkia, Iran, Egypt og Libanon er farget" }), t: "Fire av landene i området." },
    `Det finnes ikke ett «arabisk kjøkken». Området har mange land, språk og religioner. Folk flest i Tyrkia og Iran er for eksempel ikke arabere. Men klima, handel og historie har gitt felles råvarer: hvete, belgvekster, oliven, yoghurt, lam og mange krydder.

### Et bord fullt av småretter

**Meze** er mange små retter som deles. Man river av brød og dypper. Slike bord er vanlige i Tyrkia, Libanon og flere andre land, og de passer når gjestene har ulike behov, for hver tar det som passer.`,
    { tab: [["Rett", "Hva det er", "Uten"], ["hummus og pita", "kikertpuré og hvetebrød", "melk og egg"], ["tabbouleh", "persille, bulgur og sitron", "melk og egg"], ["yoghurt med agurk", "kald dipp med mynte", "gluten og egg"], ["oliven og dadler", "som de er", "gluten, melk og egg"]] },
    `### Nord-Afrika

**Couscous** er små korn av hvetegryn som dampes over gryta, så de tar smak av krafta. **Tagine** er både leirgryta og retten i den. Det høye lokket samler dampen, så den renner tilbake og holder kjøttet saftig. I Tunisia står **harissa**, en sterk krydderpasta av chili, på nesten alle bord.

### Samme rett, flere hjem

Falafel lages av favabønner i Egypt, og oftest av kikerter i Libanon, Syria, Palestina og Israel. Shakshuka knyttes oftest til Tunisia og ble kjent i flere land da folk flyttet. Flere land kaller hummus sin egen. Det er lov å være uenige og likevel dele fatet.

### Smak uten mye salt`,
    { tab: [["Smaksgiver", "Smaker", "Prøv i"], ["sumak (tørkede bær)", "surt og friskt", "salat"], ["tahini (malt sesam)", "nøtteaktig", "hummus, dressing"], ["harissa", "sterkt og røkt", "suppe, egg"], ["spisskummen", "varmt og jordaktig", "falafel, gryter"], ["mynte", "kjølig", "te, yoghurt"]] },
    `**Hensyn:** Mange muslimer og jøder spiser ikke svin, og mange spør etter **halal** (tillatt i islam) eller **kosher** (tillatt i jødedommen). Tahini er **sesam**, et av de 14 allergenene som skal merkes. Couscous, bulgur og pita har gluten.

### Glasset

Dagens mat er hummus. Thuy skal måle opp tahini. Hun snur glasset for å se på datoen, og så blir hun stående.`,
    { f: glass(), t: "Datoen og partinummeret står to ganger, med to slags tall." },
    `«Milan», sier hun. «Ta fram side 41.»

Tallene vi bruker i Norge, heter arabiske tall, fordi europeerne lærte dem av araberne, som hadde lært dem fra India. Men fra Egypt og østover skriver mange de samme tallene på en annen måte. De kalles **østarabiske tall**. Glasset røper ni av dem: 0, 1, 2, 3, 4, 5, 6, 7 og 8.`,
    { f: sifre(), t: "Se på 7 og 8. Det er ikke «skru ned» og «skru opp»." },
    `«Det er *mengder*», hvisker Ine. «Han skrev hvor mye. Han skrev det foran hver eneste linje.»

Fire kilo løk. Seks bokser tomat. Tre desiliter eddik. Men sju *hva* av linser? Thuy har alt loggen oppe, siden fra februar: *Rigmors kaffekopp fra Dampen rommer 1,5 dl.* Hun regner fra vareboka, og det stemmer på hver linje.`,
    { f: lost(), t: "Side 41, lest på nytt. En kopp er 1½ dl." },
    `I januar sa Milan at kokken hadde glemt halve oppskriften. Han hadde ikke glemt noe.

Kristin peker på firetallet. «I Iran og Pakistan skriver de fleste 4, 5 og 6 litt annerledes enn dette. Og i Marokko, Algerie og Tunisia bruker folk de samme tallene som oss. Dette er slik man skriver i Egypt og landene øst for Egypt, på arabisk.»

En rett fra Egypt. Tall fra Egypt eller et av nabolandene. To belegg som ikke vet om hverandre, peker samme vei.

Ine blar tilbake til teorien sin i loggen. Hun river ikke ut siden. Hun setter én strek over og skriver under: *Feil. Men det var derfor vi testet.*`,
    { f: F.oppskrift({ tittel: "Hummus og varm pita", porsjoner: 4, tid: "15 min", bilde: F.mat("hummus", { alt: "En skål hummus" }), ting: [[2, "bokser", "kikerter (400 g)"], [1, "ss", "tahini"], [2, "fedd", "hvitløk"], [.5, "", "sitron"], [1, "dl", "olivenolje"], [.5, "ts", "salt"], [.5, "ts", "spisskummen"], "Til", [4, "", "pitabrød"], ["", "", "gulrot, agurk og paprika"]], utstyr: ["stavmikser eller foodprosessor", "dørslag"], steg: ["Hell av kikertene, men spar 1 dl av vannet i boksen. Skyll dem.", "Ha kikerter, tahini, hvitløk, sitronsaft, salt og spisskummen i en høy bolle.", "Kjør det grovt. Hell i oljen litt etter litt mens du kjører.", "Spe med vannet fra boksen til hummusen er så myk som du vil ha den.", "Smak til. Varm pitabrødene i ovnen eller brødristeren, og server med grønnsaker."], tips: "Sesamallergi? Bytt tahini med 2 ss yoghurt eller olje, og sjekk pitabrødene. Uten gluten: grønnsaker å dyppe med, eller glutenfritt brød." }), t: "Oljen og vannet blir en emulsjon, holdt sammen av kikertene." },
    `**Slik vet du at den er ferdig:** Den er lys og glatt og holder et spor etter skjea. Er den grynete, trenger den mer vann og ett minutt til. **Varier:** Bytt spisskummen med røkt paprika, eller kjør inn en stekt rødbete.`,
    { f: F.oppskrift({ tittel: "Shakshuka", porsjoner: 4, tid: "35 min", bilde: F.rett("shakshuka", { alt: "Egg i tomatsaus i en panne" }), ting: [[2, "ss", "olje"], [1, "", "løk"], [1, "", "rød paprika"], [2, "fedd", "hvitløk"], [2, "ts", "spisskummen"], [2, "ts", "paprikapulver"], [2, "bokser", "hakkede tomater (400 g)"], [.5, "ts", "salt"], [8, "", "egg"], [1, "potte", "persille"]], utstyr: ["stor stekepanne med lokk"], steg: ["Hakk løk og paprika. Fres dem myke i oljen på middels varme i ca. 8 minutter.", "Ha i finhakket hvitløk og krydder. Rør i ett minutt, til det dufter.", "Hell i tomat og salt. La det boble uten lokk i 10 minutter, til en skje lager spor i sausen.", "Lag åtte groper, og knekk ett egg i hver.", "Legg på lokket, og skru ned. Vent i 5–8 minutter, til hviten er stiv.", "Strø over persille, og server med brød."], tips: "Uten egg: 2 bokser kikerter i stedet. Er sausen for tynn, renner eggene ut." }), t: "Innkoking (kapittel 1) og protein som stivner, i samme panne." },
    `**Slik vet du at den er ferdig:** Hviten er helt hvit, og plommen disser når du dytter på panna. Vil du ha fast plomme, venter du to minutter til.`
  ], oppg: [
    { grad: 1, sp: "Hva er\n\na) meze\n\nb) tahini\n\nc) harissa\n\nd) tagine?", svar: "a) Mange småretter som deles. b) Pasta av malt sesam. c) Sterk krydderpasta av chili. d) Leirgryte med høyt lokk, og retten som lages i den." },
    { grad: 2, sp: "Skriv disse tallene med østarabiske tall. Bruk figuren.\n\na) 14\n\nb) 1977\n\nc) alderen din", svar: "Sjekk hvert siffer mot figuren. Tallene leses fra venstre mot høyre, slik som våre, også når teksten rundt går fra høyre mot venstre." },
    { grad: 3, sp: "Lag et mezebord for seks. Én er veganer, én har cøliaki, og én har sesamallergi. Alle skal kunne spise minst tre retter.", svar: "For eksempel: hummus uten tahini, oliven og dadler, tomat- og agurksalat med sitron, ovnsbakt aubergine med olje og mynte, falafel uten mel (sjekk stekeoljen), og pita på et eget fat. Bruk egne skjeer, og skriv lapper." },
    { grad: 4, sp: "Klassen har to belegg for Egypt som er *uavhengige* av hverandre. Hva betyr det, og hvorfor er det sterkere enn to nettsider som sier det samme?", svar: "Ingrediensene kommer fra vareboka og smaksprøvene, tallene fra notatboka. Den ene kan ikke ha påvirket den andre. To nettsider kan ha skrevet av hverandre, og da er det egentlig bare ett belegg." },
    { grad: 4, sp: "Hvorfor kunne tallene på side 41 *ikke* vise hvor kokken kom fra, hvis de hadde vært skrevet slik vi skriver dem?", svar: "Fordi de samme tallene brukes i det meste av verden, også i Marokko, Algerie og Tunisia. Et spor er bare nyttig når det utelukker noe." },
    { grad: 5, sp: "«Kokken skrev i hemmelig kode», sier avisa. Skriv et leserinnlegg på fem setninger som forklarer hva tegnene var, og hvorfor ordet *hemmelig* er feil.", svar: "For eksempel: «Tegnene var tall. Millioner av mennesker leser dem hver dag på bussen, i butikken og på klokka. Kokken skrev det raskt, slik han hadde lært på skolen. At vi ikke kunne lese det, gjorde det ikke hemmelig. Det sier mer om oss enn om ham.»" }
  ] },
  { navn: "Afrika og Amerika", ferd: ["mh9-amerika"], antall: [1, 1, 1, 1, 1], inn: [
    `Torsdag 30. april. «Egypt ligger jo i Afrika», sier Milan. «Hva spiser de i resten?»

Det er et godt spørsmål med et ganske stort svar. Afrika har 54 land og over en milliard mennesker. Å spørre hva de spiser «i Afrika», er som å spørre hva de spiser «i Europa og Asia».

### Én stivelse og en gryte

Likevel finnes det et mønster. Mange måltider sør for Sahara har en **basismat** som metter, og en gryte eller saus ved siden av. Slik er det også med potet og brun saus, eller ris og karri.`,
    { tab: [["Rett", "Hvor", "Hva"], ["injera", "Etiopia, Eritrea", "surt, mykt flatbrød av kornet teff"], ["ugali", "Kenya, Tanzania", "fast grøt av maismel"], ["jollof", "Nigeria, Ghana, Senegal", "ris kokt i tomatsaus"], ["fufu", "Ghana, Nigeria", "myk deig av kassava eller kokebanan"]], t: "Mange spiser med høyre hånd og bruker brødet eller grøten som skje." },
    `**Injera** gjæres i noen dager. Boblene gir de små hullene som suger opp sausen. Teff har ikke gluten, men mange blander inn hvete eller bygg, så den som har cøliaki, må spørre. **Kassava** er en rot som må skrelles og kokes godt, for rå inneholder den stoffer som kan gi giften blåsyre. Nigeria og Ghana krangler vennlig om hvem som lager den beste jollofen. Navnet kommer trolig fra folkegruppa wolof i Senegal.

### Det Amerika ga verden

Før 1492 fantes det ikke tomat i Italia, chili i India, potet i Irland eller kakao i Sveits. Alt dette ble dyrket av urfolk i Amerika i tusenvis av år.`,
    { tab: [["Fra Amerika", "Til Amerika"], ["mais, potet, tomat", "hvete, ris, sukkerrør"], ["chili, paprika, squash", "kaffe, banan, okra"], ["kakao, vanilje", "kyr, griser, høner"], ["bønner, peanøtter", "løk og hvitløk"]], t: "Tomatsausen på koshari har røttene sine i Amerika. Linsene og kikertene kommer fra Midtøsten." },
    `### Maisen og kalken

I Mexico og Mellom-Amerika har folk i omtrent 3000 år kokt mais med **kalk** før de maler den. Det heter **nixtamalisering**. Skallet løsner, deigen henger sammen, og vitamin B₃ blir tilgjengelig for kroppen. Da maisen kom til Europa, fulgte ikke oppskriften med. Der mais ble nesten den eneste maten, fikk mange fattige den alvorlige sykdommen **pellagra**. *En råvare kan reise uten kunnskapen som hører til.* Det kan også en side i ei notatbok.`,
    { f: F.bilde("tortillasteg", { navn: true }), t: "Mais kokt med kalk er en gammel oppfinnelse." },
    { eks: "Hvorfor holder tortillaer av kalkbehandlet mais sammen, når polenta bare smuldrer?", los: ["Mais har ikke gluten, så noe annet må binde.", "Kalken løser opp stoffer i skallet, og de blir til et slags lim i deigen.", "Polenta er bare malt mais. Den kan bli grøt, men ikke en deig du kan presse flat.", "Skal du lage maistortillaer, må det stå **masa harina** på posen. Det er mel av kalkbehandlet mais."] },
    `### Mer enn taco

Taco i Mexico er en liten, myk tortilla med noe godt i, spist i hånda på gata. **Mole** er en tykk saus av chili, krydder og ofte litt kakao. I Peru er **ceviche** rå fisk i limesaft. Syren gjør fisken hvit og fast, men den dreper ikke alle parasitter og bakterier. Fisken må derfor ha vært dypfryst først, og den passer ikke for små barn, gravide og syke. I Brasil koker man svarte bønner og kjøtt til **feijoada**.

### Kunnskapen som ble tvunget med

Millioner av afrikanere ble tatt til fange og tvunget over Atlanterhavet som slaver. De tok med kunnskap om blant annet ris, okra og bønner, og den lever i maten i Brasil, Karibia og USA i dag. Mange amerikanske retter har røtter i kjøkken der kokken ikke var fri, og der ingen skrev ned navnet på den som sto ved gryta.

«Så det har skjedd før», sier Thuy. «Det har skjedd mest hele tiden», sier Kristin.

### Når du lager andres mat

Du kan ikke alltid få tak i alt. Bytt gjerne, men **si hva du har endret**. «Jollof slik vi lager den på skolen, med karri fra Norge» er ærlig. «Ekte jollof» er det ikke.`,
    { f: F.oppskrift({ tittel: "Jollofris", porsjoner: 4, tid: "1 t", bilde: F.rett("jollofris", { alt: "Jollofris i et fat" }), ting: ["Saus", [1, "boks", "hakkede tomater (400 g)"], [1, "", "rød paprika"], [.5, "", "rød chili"], [1, "", "løk"], [2, "fedd", "hvitløk"], "Ris", [3, "ss", "olje"], [2, "ss", "tomatpuré"], [1, "ts", "tørket timian"], [1, "ts", "karri"], [3, "dl", "langkornet ris"], [4, "dl", "grønnsaksbuljong"], [.5, "ts", "salt"]], utstyr: ["gryte med tett lokk", "stavmikser"], steg: ["Kjør tomat, paprika, chili og halve løken til en glatt saus.", "Finhakk resten av løken. Fres den i oljen i 5 minutter. Ha i hvitløk, tomatpuré og krydder, og stek i 2 minutter til pureen blir mørkere.", "Hell i sausen. Kok den inn uten lokk i 10 minutter.", "Skyll risen til vannet er klart. Rør den inn med buljong og salt.", "Kok opp, skru ned, og legg på tett lokk. La den stå i 25 minutter uten å løfte lokket.", "Slå av, vent i 5 minutter, og løsne risen med en gaffel."], tips: "Mange liker det brune laget i bunnen best. Men lukter det svidd, er varmen for høy. Bruk hansker eller vask hendene godt etter chilien." }), t: "Vår utgave, med norsk karripulver." },
    `**Slik vet du at den er ferdig:** Kornene er møre og hele, og all væsken er borte. Ligger det saus på toppen, trenger den fem minutter til.

### Klassens regnskap

Bjarne har husket mer nå. «Port Said», sier han plutselig. «Det var *der* jeg hørte den r-en. Vi lå på reden og ventet på å gå gjennom Suezkanalen. Det kom småbåter ut til oss med appelsiner.» Ine skriver det i loggen under *Vi tror*. Men hvordan kom en kokk fra Egypt til Rossvik?`
  ], oppg: [
    { grad: 1, sp: "Hvilken verdensdel kommer råvaren opprinnelig fra: Amerika eller ikke?\n\na) potet\n\nb) banan\n\nc) kakao\n\nd) kaffe\n\ne) chili", svar: "a, c og e: Amerika. Banan kommer fra Sørøst-Asia, og kaffe fra Etiopia." },
    { grad: 2, sp: "Finn basismaten og gryta eller sausen i disse måltidene: injera med linsegryte, kjøttkaker med potet, dal med ris, spagetti bolognese.", svar: "Basismat: injera, potet, ris, spagetti. Gryte eller saus: linsegryte, kjøttkaker i brun saus, dal, kjøttsaus. Mønsteret går igjen i hele verden." },
    { grad: 3, sp: "Forklar med ordene *protein*, *syre* og *parasitter* hvorfor ceviche ser stekt ut, men ikke er trygg på samme måte som stekt fisk.", svar: "Syren får proteinene til å folde seg ut og stivne, slik varme gjør, så fisken blir hvit og fast. Men syren blir ikke varm, og den dreper ikke alle parasitter og bakterier. Dypfrysing tar parasittene." },
    { grad: 4, sp: "Jollofen bruker 3 dl ris og 4 dl buljong, mens vanlig ris bruker dobbelt så mye vann som ris. Hvorfor blir ikke risen tørr?", svar: "Sausen av tomat, paprika og løk er mest vann. En boks tomat og grønnsakene gir et par desiliter, også etter at sausen er kokt inn. Til sammen får risen omtrent det den trenger." },
    { grad: 4, sp: "Lag en meny for en vanlig norsk tirsdag uten noe som kom fra Amerika etter 1492. Ta med frokost, lunsj og middag. Hva savner du mest?", svar: "For eksempel: havregrøt med epler, grovbrød med ost og agurk, og torsk med kålrot, gulrot, byggryn og smørsaus. Uten potet, tomat, paprika, mais, sjokolade, vanilje, solsikkefrø og squash. Svaret på det siste er ditt." },
    { grad: 5, sp: "En restaurant i Oslo selger «Autentisk afrikansk gryte». Skriv en vennlig tilbakemelding på høyst 80 ord som forklarer to problemer med navnet, og foreslå et bedre.", svar: "For eksempel: «Afrika har 54 land og tusenvis av gryter, så *afrikansk* sier lite. *Autentisk* er også vanskelig, for retten lages ulikt fra hjem til hjem. Hva med *Peanøttgryte, inspirert av maafe fra Senegal og Mali*? Da får gjestene vite noe, og de som har laget den før oss, får æren.»" }
  ] },

  { navn: "Når mat flytter", ferd: ["mh9-migrasjon"], antall: [1, 1, 1, 1, 1], inn: [
    `En pizza Margherita ser italiensk ut. Men tomaten kommer fra Amerika, hveten fra Midtøsten, basilikumen fra Asia og bøffelen bak den opprinnelige mozzarellaen fra India. Ingen rett har stått stille.`,
    { f: F.tidslinje([[1550, "Tomaten er kjent i Italia"], [1770, "Poteten sprer seg i Norge"], [1889, "Pizza Margherita"], [1905, "Pizzasted i New York"], [1970, "Pizza i Oslo"]]), t: "Tomaten brukte over 300 år på veien til pizzaen." },
    `**Migrasjon** betyr at mennesker flytter for å bo et annet sted. Maten blir med av ulike grunner:

- **arbeid:** Over fire millioner italienere reiste til USA mellom 1880 og 1920. De tok med pizzaen.
- **flukt:** Vietnamesiske båtflyktninger kom til Norge fra 1970-årene. Vårruller ble noe man kan kjøpe på torget.
- **tvang:** Mennesker som ble gjort til slaver, tok kunnskap om mat med seg over havet.
- **handel:** Norge solgte laks til Japan i 1980- og 1990-årene og overtalte folk til å spise den rå. Laks på sushi er delvis en norsk idé.`,
    { f: F.kart("verden", { punkt: [["Napoli", 41, 14, "rod", "h"], ["New York", 41, -74, "bla", "v"], ["Oslo", 60, 11, "gronn", "h"]], linje: [{ p: [[41, 14], [37, -8], [38, -40], [41, -74]], farge: "rod" }, { p: [[42, -72], [52, -40], [60, 9]], farge: "bla", stiplet: true }], utsnitt: [18, -100, 66, 35], alt: "Kart med en linje fra Napoli til New York og videre til Oslo" }), t: "Pizzaen kom til Norge like mye fra USA som fra Italia. Derfor er den norske tykk og full av fyll." },
    `### Nordmenn på flyttefot

Omtrent 800 000 nordmenn reiste til Amerika fra 1825 til 1930. De tok med lefse og lutefisk. Mange av etterkommerne spiser fortsatt lutefisk i Minnesota, og noen av dem oftere enn vi gjør her. Mat kan bli *viktigere* langt hjemmefra, for den minner om hvem man er.

### Tacoens lange vei til fredag

Amerikanske oljefolk kom til Stavanger fra 1965 og savnet maten fra Texas. Butikkene tok inn tacoskjell og krydder i pose. Den norske tacoen kommer altså fra **tex-mex**, blandingen av meksikansk mat og mat fra Texas. I 2023 svarte 13 prosent at de spiser taco *hver* fredag, og 84 prosent at de gjør det minst én gang i måneden.`,
    { eks: "Er norsk fredagstaco «feil»? Bruk ordene *opphav*, *tilpasset* og *ærlig*.", los: ["**Opphav:** Taco er meksikansk, og den norske kom via Texas.", "**Tilpasset:** Kjøttdeig, mais på boks og rømme brukes fordi det var lett å få tak i her.", "**Ærlig:** Det er ikke feil å like den. Det blir galt hvis vi påstår at det er slik de spiser i Mexico.", "En rett kan være ekte *norsk fredagstaco* uten å være ekte *meksikansk*."] },
    `### Inspirert eller utnyttet?

Å lære av andres mat er en av de fineste tingene mennesker gjør. Men tenk på tre ting: Sier du hvor retten kommer fra? Får de som eide kunnskapen, del i æren og pengene? Ler du *med* eller *av*? Mange som tok med hvitløk og karri i matboksen til norske skoler i 1980-årene, fikk høre at det luktet. Noen år senere sto de samme rettene på menyen.

### Brevet

Lørdag 2. mai trykker Rossvik Avis en ny sak, og denne gangen har klassen skrevet den selv. Den handler om side 41, om tallene og om en rett fra Egypt. Alt som står der, har et belegg. Nederst er det et bilde av siden og et spørsmål: *Kjente du kokken på Dampen?*

Torsdag 7. mai leser Kristin høyt fra skjermen. Det er en e-post fra Bergen.`,
    { les: "E-post til klasse 9B", av: "Mona Mansour, 7. mai 2026", tekst: "Hei, 9B.\n\nEn venn sendte meg artikkelen deres i går. Jeg kjente igjen håndskriften før jeg hadde lest et ord. Kokken var faren min.\n\nPappa het Sayed Mansour. Han ble født i Port Said i Egypt 10. mars 1944. I 1966 mønstret han på et norsk skip som lå i kanalen, for å se verden i ett år. Så kom krigen i juni 1967. Kanalen ble stengt, og byen vår ble frontlinje. Familien måtte flykte til Kairo. Han hadde ikke noe hjem å reise til, så han ble om bord.\n\nHøsten 1969 gikk han i land hos dere. Kontoret på verftet skrev Severin Mansen, for det var enklere. Han lo av det, som regel.\n\nPappa døde i 2011. Han lagde den retten hver torsdag hele livet, og han målte alltid med en kopp uten hank. Den står i skapet mitt." },
    `Det er helt stille. Så henter Unni notatboka og slår opp på innsiden av permen. *S. Mans*, og så den krusedullen som alle har sett hundre ganger.`,
    { f: B9.v.navnetrekk(true), t: "Navnet i permen, og navnet lest på nytt." },
    `«Mansour», leser Ine. «Det er ikke en krusedull. Det er resten av navnet.»

«Det sto Mansen i lønnslista da jeg begynte på kontoret», sier Unni. «Jeg skrev det av hver eneste måned i elleve år.» Hun lukker ikke boka. «Det sto der hele tiden. Vi kunne bare ikke lese det.»

Rigmor tørker brillene. «Han *sa* det til meg. Den første uka. Jeg sa det feil, og han sa det en gang til, og jeg sa det feil igjen. Og så begynte jeg å si kokken.»

Torsdag 5. juni 1975, da kokken spanderte kake og ikke ville si hvorfor, åpnet Suezkanalen igjen, åtte år etter at den ble stengt. Byen hans fikk havna si tilbake.

Og streken? Mona svarer på det også, i en ny e-post samme kveld: *Pappa skrev navnet på retten på menyen den første dagen. Eieren leste den og satte en strek over. «Ingen bestiller noe de ikke kan si», sa hun.* Så ble streken stående, og folk bestilte den i fjorten år.`,
    { f: F.oppskrift({ tittel: "Fisketaco med eplekål", porsjoner: 4, tid: "25 min", bilde: F.rett("taco", { alt: "Taco med fyll" }), ting: [[500, "g", "torskefilet eller fiskekaker"], [2, "ss", "rapsolje"], [.5, "ts", "salt"], [1, "ts", "paprikapulver"], [8, "", "små tortillaer"], "Eplekål", [300, "g", "hodekål"], [1, "", "eple"], [2, "ss", "sitronsaft"], [1, "krm", "salt"], "Saus", [2, "dl", "lettrømme"], [1, "ts", "paprikapulver"]], utstyr: ["skarp kniv eller mandolin", "stekepanne"], steg: ["Snitt kålen så tynt du klarer, og riv eplet grovt. Klem kålen med sitron og salt til den mykner, og bland inn eplet.", "Rør rømme med paprikapulver.", "Tørk fisken med kjøkkenpapir. Strø på salt og paprika.", "Stek fisken i oljen, 2–4 minutter på hver side, til den flaker seg. Fiskekaker varmes gjennom.", "Varm tortillaene i en tørr panne.", "Fyll med fisk, kål og saus, og spis med en gang."], tips: "Uten melk: havrebasert rømme. Uten gluten: maistortillaer merket glutenfri. Velg torskefilet i begge tilfeller, for fiskekaker har ofte melk og mel." }), t: "Fra Baja California i Mexico, med norsk fisk og norsk eple. Vi sier fra om det vi har byttet." },
    `**Slik vet du at den er ferdig:** Fisken er hvit helt inn og deler seg i flak når du trykker lett. Kålen har mistet litt av knaset, men ikke alt.`
  ], oppg: [
    { grad: 1, sp: "Koble maten til grunnen til at den flyttet: arbeid, flukt, tvang eller handel.\n\na) pizza til USA\n\nb) okra til Brasil\n\nc) norsk laks til Japan\n\nd) vietnamesisk mat til Norge fra 1970-årene", svar: "a) Arbeid. b) Tvang. c) Handel. d) Flukt." },
    { grad: 2, sp: "Se på tidslinja. Hvor mange år gikk det fra tomaten var kjent i Italia, til den lå på pizza Margherita? Og fra det første pizzastedet i New York til pizza i Oslo?", svar: "1889 − 1550 = 339 år, og 1970 − 1905 = 65 år." },
    { grad: 3, sp: "Hvorfor blir mat ofte *viktigere* for folk når de har flyttet langt? Bruk to eksempler fra kapitlet.", svar: "Mat er lukt, minner og fellesskap, og den kan lages uten språk og papirer. Norskamerikanere beholdt lefse og lutefisk som høytidsmat. Sayed Mansour laget torsdagsmaten hele livet, også da han ikke kunne reise hjem." },
    { grad: 4, sp: "Finn fem spor i kapittel 1 til 5 som får en forklaring av brevet. Skriv sporet og forklaringen.", svar: "For eksempel: Bjarne kjente en måte å si *r* på fra en havn (Port Said). Kokken spanderte 5. juni 1975 (Suezkanalen åpnet). «Severin Mansen» sto i lønnslista (kontoret endret navnet). Avisas «Severin fra Sunnmøre» fantes ikke. Koppen uten hank var målet på side 41. Krydderet ordnet han selv." },
    { grad: 4, sp: "Klassen godtar ikke brevet uten videre. Hvordan kan de kontrollere at Mona Mansour er den hun sier? Hva i brevet er sterkest?", svar: "Hun vet noe som ikke sto i avisa: koppen uten hank. De kan be om et bilde av faren og sammenligne med fotografiet fra 1972, sammenligne håndskrift med notatboka og se på fødselsdatoen i lønnslista. Datoene stemmer også med historien om kanalen." },
    { grad: 5, sp: "«Vi lo ikke av ham. Vi visste bare ikke bedre.» Skriv en tekst på omtrent 150 ord om et navn eller en rett som blir forenklet for at andre skal ha det lett. Hvem har ansvaret for at det blir riktig?", svar: "Et godt svar er konkret, viser at noe kan såre uten at noen mener det, og skiller mellom det å ta feil én gang og det å slutte å prøve. Ansvaret ligger mest på den som sier navnet, for den som heter det, har allerede sagt det." }
  ] },
  { navn: "Høytider ved bordet", ferd: ["mh9-hoytider"], antall: [1, 1, 1, 1, 1], inn: [
    `En **høytid** er en dag eller en periode som er viktig for en religion, et folk eller et land. Nesten alle har egen mat. Den forteller hvem vi hører sammen med, og vi husker den hele livet.`,
    { tab: [["Høytid", "Når", "Mat"], ["samefolkets dag", "6. februar", "bidos, gáhkku"], ["nouruz (nyttår i Iran og flere land)", "ca. 20. mars", "ris med urter, fisk"], ["pesach (jødisk påske)", "mars–april", "matza, brød uten gjær"], ["id al-fitr (muslimsk)", "flytter seg", "søte kaker, dadler"], ["divali (hinduer, sikher, jainer)", "oktober–november", "søtsaker, dal, ris"], ["jul (mange steder)", "desember, 7. januar i Etiopia", "ribbe, doro wot …"]], t: "Seks av mange. Familier feirer ulikt, også innenfor samme religion." },
    { f: F.festbord("nouruz", { navn: true }), t: "Nouruz: sju ting som begynner på *s* på persisk. Spirene står for nytt liv." },
    `Maten bærer ofte en fortelling. Matza er flat fordi jødene i fortellingen måtte dra så fort at brødet ikke rakk å heve. Bidos er reinkjøtt, potet og gulrot kokt sakte, og deles på samefolkets dag 6. februar. Da kan du si *Lihkku beivviin*, «til lykke med dagen».

### Maten du ikke spiser

Like viktig er maten man lar være.`,
    { tab: [["Gruppe", "Mange unngår"], ["muslimer", "svin og alkohol"], ["jøder", "svin, skalldyr, og kjøtt sammen med melk"], ["hinduer", "storfe, og noen alt kjøtt"], ["ortodokse kristne i faste", "kjøtt, egg og melk"]], t: "*Mange*, ikke alle. Spør alltid personen." },
    `I **ramadan** spiser og drikker mange muslimer ingenting fra daggry til solnedgang. Når sola har gått ned, møtes de til **iftar**, ofte med dadler og suppe først. Barn, syke, gravide og reisende trenger ikke faste. Når måneden er over, feires id al-fitr. Den islamske kalenderen følger månen og er omtrent 11 dager kortere enn vår. Derfor flytter ramadan seg framover i årstidene. I 2026 varte den fra omtrent 18. februar til 19. mars.

Thuy har sluttet å skrive. Hun blar til mars i loggen. *Oktober, de første årene. Sensommeren, midt på syttitallet. Juni, i 1983.*`,
    { tab: [["Hvem husket", "Hva", "Da begynte ramadan"], ["Arnfinn", "oktober, de første årene", "ca. 21. oktober 1971"], ["Unni", "sensommeren, midt på 70-tallet", "ca. 27. august 1976"], ["Rigmor", "juni 1983", "ca. 13. juni 1983"]], t: "Alle tre husket riktig." },
    { eks: "Kontroller at det henger sammen: Hvor mange dager flyttet ramadan seg fra 1971 til 1983?", los: ["Fra 21. oktober tilbake til 13. juni er det $130$ dager.", "Det er 12 år mellom 1971 og 1983.", "$130:12\\approx 10,8$ dager per år.", "Det stemmer med omtrent 11 dager i året. *Tre minner som så ut til å krangle, er samme mønster sett tre ganger.*"] },
    `«Han sto på kjøkkenet i juni og lagde mat til hele verftet», sier Unni, «og hadde ikke drukket en dråpe vann.» Så langt mot nord er en junidag nesten 19 timer lang. Noen følger tidene i en by lenger sør. Hvordan Sayed Mansour gjorde det, vet vi ikke. «Vi spurte om han var *syk*», sier Odd Arne. «Det var ingen som spurte om noe annet.»

Nå forstår de også ertesuppa. Den var kokt på flesk.

### Et bord der alle kan være med

Spør alle gjestene det samme, i god tid: «Er det noe du ikke spiser?» Da trenger ingen å forklare hvorfor. Lag heller én rett som alle kan spise, enn fem spesialtallerkener.`,
    { regel: "1. **Spør** alle, i god tid.\n2. **Velg** en rett de fleste kan spise som den er.\n3. **Lag allergimaten først**, med rent utstyr.\n4. Sett den på **et eget sted** med egen skje.\n5. **Skriv lapper** med innhold.", navn: "Gjestelista" },
    `Fredag 15. mai har Ine lista klar til bursdagen: én med cøliaki, én som ikke spiser svin, én veganer, én som ikke tåler melk, én med diabetes, og én som har sagt at hen «spiser alt unntatt reker». Klassen ser på side 41. Løk, linser, ris, makaroni, kikerter, tomat, eddik. Ikke kjøtt, ikke melk, ikke egg, ikke fisk.

«*Alle* kan spise den», sier Milan. «Bare vi bytter makaronien i én gryte.»

### Oppskriften

I Egypt heter retten **koshari**, og den selges på gata i Kairo hver eneste dag. Den hører ikke til en bestemt høytid. Men mange koptere, som er kristne egyptere, lager den når de faster, fordi den er uten kjøtt, egg og melk.`,
    { eks: "Side 41 er til 21 porsjoner. Regn den om til fire.", los: ["Del på 21 og gang med 4. Én kopp er 1½ dl, og én stor boks tomat er 800 g.", "Løk: $4000:21\\cdot 4\\approx 760$ g, omtrent 5 middels store.", "Linser og ris: $7\\cdot 1,5=10,5$ dl, og $10,5:21\\cdot 4=2$ dl av hver.", "Makaroni: $8\\cdot 1,5=12$ dl gir 2,3 dl. Kikerter: $5\\cdot 1,5=7,5$ dl gir 1,4 dl tørre, altså omtrent én boks ferdigkokte.", "Tomat: $6\\cdot 800=4800$ g gir 914 g, rundt to små bokser. Eddik: 3 dl gir 0,57 dl, omtrent 4 ss."], navn: "Fra side 41 til fire" },
    `Først det som kan stå og vente: løken, sausen og den sure.`,
    { f: F.oppskrift({ tittel: "Koshari, del 1: løk, saus og den sure", porsjoner: 4, tid: "40 min", bilde: F.mat("lok", { alt: "En løk" }), ting: ["Den sprø", [4, "", "store løker i tynne ringer"], [2, "ss", "maismel eller hvetemel"], [1, "dl", "rapsolje"], "Den røde", [2, "bokser", "hakkede tomater (400 g)"], [2, "fedd", "hvitløk"], [1, "ts", "spisskummen"], [1, "krm", "chilipulver"], [1, "ts", "sukker"], [.5, "ts", "salt"], "Den sure", [3, "fedd", "hvitløk"], [4, "ss", "eddik (7 %)"], [4, "ss", "vann"], [.5, "ts", "salt"]], utstyr: ["vid stekepanne", "kasserolle", "rivjern"], steg: ["Rør sammen den sure: revet hvitløk, eddik, vann og salt. La den trekke.", "Vend løken i melet. Rist av det som er løst.", "Stek en tredel om gangen i varm olje, til den er gyllen. Ta den opp før den er brun nok.", "Legg løken på papir, og salt den. Ta vare på oljen.", "Fres hvitløk, spisskummen og chili i 1 ss av løkoljen i et halvt minutt.", "Ha i tomat og sukker, og kok sausen uten lokk i 20 minutter, til omtrent halvparten er igjen. Salt til slutt."], tips: "Lag den sure samme dag, og kast resten. Rå hvitløk skal ikke stå i dagevis." }), t: "Tre av de sju linjene på side 41." },
    { f: F.oppskrift({ tittel: "Koshari, del 2: gryta og bollen", porsjoner: 4, tid: "45 min", bilde: B9.v.snitt(true), ting: ["Den brune og den hvite", [2, "dl", "grønne eller brune linser"], [2, "dl", "ris"], [4, "dl", "vann"], [1, "ts", "spisskummen"], [.5, "ts", "salt"], "Den krokete og den runde", [2.25, "dl", "små makaroni"], [1, "boks", "kikerter (400 g)"]], utstyr: ["to gryter med lokk", "dørslag"], steg: ["Skyll linsene. Kok dem i rikelig vann i 15 minutter, til de er nesten møre. Hell av vannet.", "Fres risen i 1 ss løkolje i ett minutt. Ha i linser, 4 dl vann, spisskummen og salt.", "Kok opp, legg på lokk, og la det stå på lav varme i 20 minutter. Ikke rør.", "Kok makaronien for seg i saltet vann. Spar 1 dl av kokevannet, og spe sausen med det hvis den er for tykk.", "Skyll kikertene, og varm dem i litt av sausen.", "Legg i lag: ris og linser, makaroni, kikerter og saus. Sprø løk på toppen.", "Sett den sure på bordet. Hver tar selv."], tips: "Uten gluten: glutenfri makaroni, maismel til løken og eget dørslag. Lag den gryta først." }), t: "Side 41, med navn på." },
    `**Slik vet du at den er ferdig:** Risen er møre korn, ikke grøt. Linsene er hele. Løken knaser. Den sure svir litt i nesa.

**Vil du heller bake løken?** Bland den med 2 ss olje, og stek den på 200 °C i 25–30 minutter. Rør hvert sjuende minutt. Den blir ikke like sprø, men du bruker mye mindre fett.`,
    { f: F.oppskrift({ tittel: "Gáhkku", porsjoner: 15, enhet: "brød", tid: "1 t 30 min", bilde: F.rett("gahkku", { alt: "Runde, flate brød" }), ting: [[5, "dl", "melk"], [50, "g", "smør"], [25, "g", "gjær"], [1, "ss", "lys sirup"], [.5, "ts", "salt"], [650, "g", "hvetemel, gjerne halvparten grovt"]], utstyr: ["bakebolle", "kjevle", "takke eller stekepanne"], steg: ["Smelt smøret, ha i melka, og varm til 37 °C.", "Rør ut gjæren. Ha i sirup, salt og nesten alt melet, og elt i 8 minutter.", "La deigen heve under klede i 45 minutter.", "Del i 15 emner. Kjevle dem ut til runde brød, en knapp centimeter tykke, og prikk med gaffel.", "La dem hvile i 15 minutter.", "Stek i tørr panne på middels varme, 2–3 minutter på hver side, til de har brune flekker."], tips: "Uten melk: bruk havredrikk og olje. De er best varme, og holder seg godt i fryseren." }), t: "Samisk brød som kan stekes i panne, på takke eller på bål." },
    `**Slik vet du at det er ferdig:** Brødet kjennes lett, og det høres hult ut når du banker på det. Smør og brunost på et varmt gáhkku trenger ingen oppskrift.`
  ], oppg: [
    { grad: 1, sp: "Koble høytid og mat: *matza, bidos, dadler, sju ting på s, doro wot*.\n\na) iftar\n\nb) pesach\n\nc) etiopisk jul\n\nd) nouruz\n\ne) samefolkets dag", svar: "a) Dadler. b) Matza. c) Doro wot. d) Sju ting på s. e) Bidos." },
    { grad: 2, sp: "I 2026 begynte ramadan omtrent 18. februar. Omtrent når begynner den i 2027 og i 2030, hvis den flytter seg 11 dager i året?", svar: "2027: omtrent 7. eller 8. februar. 2030: 4 · 11 = 44 dager tidligere, altså rundt 5. januar. (Fasten begynner når nymånen er sett, så dagen kan variere.)" },
    { grad: 3, sp: "Regn side 41 om til 30 porsjoner. Finn løk (kg), linser (dl) og tomat (g).", svar: "Løk: 4 : 21 · 30 ≈ 5,7 kg. Linser: 10,5 : 21 · 30 = 15 dl. Tomat: 4800 : 21 · 30 ≈ 6860 g, altså 17 bokser à 400 g." },
    { grad: 3, sp: "En i klassen faster, og dere har mat og helse. Hva sier du, og hva sier du ikke?", svar: "Si for eksempel: «Vil du være med og lage, og ta med din porsjon hjem?» Spør hva som passer. Ikke spør foran alle hvorfor, ikke synes synd på, og ikke prøv å overtale. Det er vedkommendes egen sak." },
    { grad: 4, sp: "Planlegg rekkefølgen for koshari til fire med to kokker og fire plater, slik at alt er varmt kl. 12.00. Når starter dere, og hva gjør hvem?", svar: "For eksempel: 10.45: begge skreller løk. 10.55: A steker løk i tre omganger, B lager den sure og koker linser. 11.15: B setter over ris og linser. 11.20: A starter sausen. 11.40: B koker makaroni og varmer kikerter. 11.50: legge i lag og dekke bordet. Det som tar lengst tid eller tåler å vente, kommer først." },
    { grad: 5, sp: "«Vi bør ha juletrefest med vanlig norsk mat på skolen, for det er tradisjon.» «Vi bør droppe høytidsmat, så ingen føler seg utenfor.» Finn et bedre forslag enn begge, og forsvar det med kunnskap fra kapitlet.", svar: "For eksempel: Behold festen, og la flere høytider få plass gjennom året. Velg retter som de fleste kan spise som de er, spør alle det samme, og merk maten. Da forsvinner ingen tradisjon, og ingen må sitte uten mat. Et godt svar sier også hva forslaget koster: planlegging, penger og tid." }
  ] },

  { navn: "Test deg selv", inn: [
    `Torsdag 21. mai 2026. Klokka åtte om morgenen veier Milan opp fire kilo løk. Thuy har skrevet lapper og satt to gryter for seg, med rød tape på hankene. På disken ligger notatboka åpen på side 41.

De har bestemt seg for å følge den, uten å regne om. Fire kilo løk. Sju kopper linser og sju kopper ris. Åtte kopper makaroni. Fem kopper kikerter, som har ligget i vann siden i går. Seks store bokser tomat. Tre desiliter eddik. Tjueen porsjoner.

Mona Mansour kommer med bussen fra Bergen halv elleve. Hun har en papirpose i hånda. Oppi ligger en tykk, hvit kopp med et blått tau malt rundt kanten. Den mangler hanken.

Ine måler risen med den.`,
    { f: B9.v.snitt(), t: "Bollen, lag for lag. Rekkefølgen er den samme som på gata i Kairo." },
    `### Hva kan vi egentlig si?

«Er dette den *ekte* koshari?» spør journalisten fra Rossvik Avis. Klassen har øvd på det spørsmålet.`,
    { eks: "Sorter det klassen vet om koshari, i tre bunker: *vi vet*, *vi tror* og *ingen vet*.", navn: "Mønstersvar: tre bunker", los: ["**Vi vet:** Retten er svært vanlig i Egypt i dag. I desember 2025 kom den på UNESCOs liste over levende kultur som er verdt å ta vare på.", "**Vi vet:** Den britiske reisende Richard Burton beskrev linser og ris med smør og løk som vinterfrokost i Suez i 1850-årene. Makaroni og tomat kom til senere.", "**Vi tror:** Den er i slekt med *khichdi* fra India. Burton skrev at navnet kom derfra, og begge bygger på ris og linser. Mange mener det samme i dag, men det er ikke bevist.", "**Ingen vet:** Hvem som først blandet makaroni i risen. Kildene er heller ikke enige om når.", "**Så svaret er:** «Dette er slik Sayed Mansour lagde den i Rossvik. I Alexandria er den annerledes, og hjemme hos naboen også.»"] },
    `Se en gang til på hva som ligger i bollen. Risen kommer fra Asia. Linsene og kikertene fra Midtøsten. Makaronien fra Italia. Tomaten fra Amerika. Løken har fulgt med så lenge at ingen vet sikkert hvor den begynte. Alt møttes i en havneby, og derfra tok én mann det med seg til et verft på Vestlandet.

Du har vært gjennom det samme i seks kapitler: kjemien, testingen, næringen, påstandene, pengene og reisen. En tallerken mat er nesten aldri *bare* mat.

### Klokka tolv

Det står tjue bordkort på langbordet. Torsdagsklubben sitter ved vinduet. Rigmor får den første bollen. Hun ser på den en stund. Så tar hun koppen med den sure og heller over, litt for mye, slik hun pleide.

Ingen sier noe. Det knaser. «Ja», sier hun.

Etterpå reiser hun seg, og det tar litt tid. Hun vender seg til Mona. «Jeg sa det feil i tolv år», sier hun. «Hvordan sier man det?»

«Sajjid», sier Mona. Hun legger trykket på det første. «Sajjid Mansúr.» Rigmor prøver tre ganger. Den tredje er bra.

Det er én bolle igjen på disken. Tjue solgt, og én til kokken. Den får stå.

Menyen fra Kafé Dampen henger nå i gangen på skolen. Ågots strek er der fortsatt. Ingen ville viske den bort. Men over den har klassen skrevet noe.`,
    { f: slutt(), t: "Den som vil ha nummer 14, sier fortsatt «en strek, takk»." }
  ], oppg: [
    { grad: 1, sp: "Hvor kommer råvaren opprinnelig fra: Midtøsten, Asia eller Amerika?\n\na) linser\n\nb) ris\n\nc) tomat\n\nd) hvete\n\ne) chili", svar: "a) Midtøsten. b) Asia. c) Amerika. d) Midtøsten. e) Amerika." },
    { grad: 2, sp: "Finn feilen, og rett den.\n\na) Alle i Midtøsten er arabere.\n\nb) Taco i Norge kom rett fra Mexico.\n\nc) Ramadan er alltid om sommeren.\n\nd) Ceviche er trygt fordi syren steker fisken.", svar: "a) Folk flest i Tyrkia og Iran er ikke arabere. b) Den kom via Texas, som tex-mex. c) Den flytter seg ca. 11 dager tidligere hvert år. d) Syren gjør fisken hvit og fast, men dreper ikke alt. Fisken må ha vært dypfryst." },
    { grad: 3, sp: "Hvilke allergener finnes i koshari slik oppskriften står, og hva bytter du ut til en som har cøliaki?", svar: "Gluten i makaronien, og i hvetemelet hvis du velger det til løken. Bytt til glutenfri makaroni og maismel, kok den først i ren gryte, og bruk eget dørslag og ren olje. Les også på krydder og eddik (malteddik har bygg)." },
    { grad: 3, sp: "Torsdagsklubben husket fem ting i januar: sprø løk og noe som sved, kjøttdeig, reker, rød saus og byggryn, og lukt av Bombay. Gi en forklaring på hver.", svar: "Løken var riktig, og det som sved, var hvitløk i eddik. Kjøttdeigen var linser (brune, mettende). Rekene var makaroni. Sausen var tomat, og byggryn var riktig våren 1974, da det ikke var ris å få. Lukta var spisskummen, som også brukes mye i India. Alle husket noe sant." },
    { grad: 4, sp: "Lag en tidslinje over Sayed Mansours liv med minst seks årstall fra boka. Skriv ved hvert punkt hvilken kilde det bygger på.", svar: "1944: født i Port Said (brevet). 1966: mønstrer på norsk skip (brevet). 1967: krig, kanalen stenges (brevet og historiebøker). 1969: i land i Rossvik (brevet og lønnslista). 1975: spanderer kake 5. juni (vareboka). 1977: streken tas bort og kommer tilbake (avis og vareboka). 1983: kafeen stenger (kapittel 1). 2011: dør (brevet)." },
    { grad: 4, sp: "Klassens første liste over hva retten kunne være, var feil på flere punkter. Hvilke vaner gjorde at de likevel fant fram? Nevn fire, og gi et eksempel på hver.", svar: "For eksempel: Skrive opp alt, også det som virker feil (måneden han ikke spiste). Endre én ting om gangen (testrundene). Prøve å motbevise sin egen teori (trekanttesten og Ines tegn). Bruke flere uavhengige kilder (vareboka og tahiniglasset). Rette feil åpent (avisa)." },
    { grad: 5, sp: "Velg en rett som er viktig i din familie eller hos noen du kjenner. Skriv oppskriften slik at en fremmed kan lage den om seksti år. Ta med mål, kjennetegn, hvem som har laget den, og én ting ingen vet.", svar: "Test teksten på en som aldri har laget retten. Den er god nok når personen ikke trenger å spørre deg om noe: mengder i gram eller desiliter, hvordan det skal se ut og lukte, hva som kan byttes, navn på den du har lært det av, og årstall." },
    { grad: 5, sp: "Eieren satte en strek fordi hun mente at gjestene ikke ville bestille noe de ikke kunne si. Hadde hun rett den gangen? Hva kunne hun gjort i stedet? Drøft, og bruk noe du har lært om reklame, migrasjon og salg.", svar: "Hun kan ha hatt rett i at ukjente navn selger dårligere. Folk velger det kjente. Men streken gjorde også at ingen lærte navnet, verken på retten eller på ham. Hun kunne skrevet «Koshari (linser og ris med sprø løk)», latt folk smake gratis første torsdag eller satt kokkens navn på menyen. Det ville hjulpet både salget og ham. Et godt svar ser at hun ikke var ond, og at det likevel fikk følger." }
  ] }
  ],
  sam: ["Midtøsten, Afrika og Amerika er mange kjøkken. Si alltid hva du har endret når du lager andres mat.", "Mais, potet, tomat, chili og kakao kommer fra Amerika.", "Mat flytter med arbeid, flukt, tvang og handel, og den endrer seg på veien.", "Ramadan følger månen og kommer omtrent 11 dager tidligere hvert år.", "Spør alle: «Er det noe du ikke spiser?»", "Skill mellom det vi vet, det vi tror, og det ingen vet."] }
]];
}
