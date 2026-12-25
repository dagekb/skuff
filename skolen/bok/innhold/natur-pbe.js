/* Naturfag påbygging, kapittel 5: universet. Fyller inn R* i Drakes likning (målt).
   Kilder: Cecilia Payne 1925 og Russell 1929; Penzias og Wilson 1965 (3,5 K), Alpher og Herman 1948; Planck 2018 (13,8 mrd. år, 67,4 ± 0,5); den lokale målingen 73,0 ± 1,0 (SH0ES 2022, Cepheider og supernovaer); MoM-z14, z = 14,44 (januar 2026);
   Evans m.fl. 2022 (1,65–1,90 solmasser i året). Hubble-tallet 21,5 km/s per million lysår er det samme som i øvingsdelen. Regnet med skript: alder, rødforskyvning, heliumandel, levetider, reisetid gjennom Melkeveien. */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, IS, ISBLA, LILLA, HVIT, MORK, NATT, BRUN, SAND, HAV, FARGER, P, C, E, R, G, TX, strek, pil, fig, seri, terning, flytkort, diagram, soylediagram, likning } = BOKER["natur-pb"].v;
const FARG = l => l < 440 ? "#6a4fd0" : l < 490 ? "#2f6fe0" : l < 510 ? "#1fb5b0" : l < 570 ? "#3fae4c" : l < 590 ? "#e6c62e" : l < 620 ? "#ea8a2c" : "#d8362c";
const linjer = () => { const X = l => 30 + (l - 400) / 340 * 580, tall = (y, z) => [434, 486, 656].map(l => TX(X(l * (1 + z)), y, String(Math.round(l * (1 + z))), { s: 18, v: 500 })).join(""), rad = (y, z) => R(30, y, 580, 56, "#10131c", 3, 1.6) + [434, 486, 656].map(l => { const m = l * (1 + z); return R(X(m) - 3, y, 6, 56, FARG(m), 0, 0); }).join(""); return fig(640, 286, TX(30, 18, "Hydrogen i et laboratorium (nm)", { s: 19, a: "start" }) + tall(44, 0) + rad(52, 0) + rad(156, .072) + [434, 486, 656].map(l => strek(`M${rd(X(l))} 108L${rd(X(l * 1.072))} 156`, "#9aa3ad", 2, 'stroke-dasharray="6 5"')).join("") + tall(234, .072) + TX(30, 266, "Hydrogen i en fjern galakse (nm)", { s: 19, a: "start" }), "Hydrogenlinjene ligger på 434, 486 og 656 nanometer i laboratoriet. I lyset fra en fjern galakse ligger det samme mønsteret på 465, 521 og 703 nanometer", 610); };
const hubble = () => { const r = terning(1929), p = seri2(18, i => { const d = 90 + i * 108 + r() * 60; return [d / 100, (21.5 * d + (r() - .5) * 5200) / 1000]; }); return diagram({ x: [0, 20, 5], y: [0, 45, 10], xn: "avstand (hundre millioner lysår)", yn: "fart bort fra oss (tusen km/s)", b: 550, h: 300, L: 42, serier: [{ p: [[0, 0], [20, 43]], f: "#9db4cc", punkt: false }, { p, f: BLA, linje: false }], alt: "Punkter for galakser. Jo lenger unna de er, desto fortere fjerner de seg. Punktene ligger rundt en rett linje fra null", maks: 580 }); };
function seri2(n, f) { return Array.from({ length: n }, (_, i) => f(i)); }
const strekk = () => { const b = (y, l, f, n, x1) => { let d = ""; for (let x = 40; x <= x1; x += 2) d += `${d ? "L" : "M"}${x} ${rd(y - 17 * Math.sin((x - 40) / l * 2 * Math.PI))}`; return strek(d, f, 3.4) + TX(40, y - 32, n, { s: 18, a: "start" }); }; return fig(640, 236, b(64, 30, "#3f6fe0", "da lyset ble sendt", 220) + b(138, 48, "#3fae4c", "på veien", 328) + b(212, 86, "#d8362c", "da det kom fram", 556), "Den samme bølgen tre ganger. Seks svingninger får større og større plass, og fargen går fra blå til rød", 600); };
const helium = () => { const p = (x, y) => C(x, y, 11, "#d8604f", 1.8), n = (x, y) => C(x, y, 11, "#8fa5bd", 1.8); let u = ""; for (let i = 0; i < 14; i++) u += p(30 + (i % 4) * 28, 30 + Math.floor(i / 4) * 28); u += n(30 + 2 * 28, 114) + n(30 + 3 * 28, 114); u += pil(162, 72, 232, 72, S, 3) + TX(197, 58, "minutter", { s: 17, v: 500 }); u += p(286, 60) + p(308, 60) + n(286, 82) + n(308, 82) + C(297, 71, 31, "none", 1.8); for (let i = 0; i < 12; i++) u += p(400 + (i % 4) * 40, 30 + Math.floor(i / 4) * 40); return fig(640, 196, u + TX(72, 160, "14 protoner\nog 2 nøytroner", { s: 18 }) + TX(297, 160, "1 helium:\n4 av 16 deler", { s: 18 }) + TX(460, 160, "12 hydrogen:\n12 av 16 deler", { s: 18 }), "Fjorten røde protoner og to grå nøytroner blir til én heliumkjerne med to av hver, og tolv protoner som blir hydrogen", 600); };
const uenig = () => { const X = v => 60 + (v - 66) / 10 * 540, rad = (y, v, d, f, t) => strek(`M${X(v - d)} ${y}H${X(v + d)}M${X(v - d)} ${y - 9}V${y + 9}M${X(v + d)} ${y - 9}V${y + 9}`, f, 4) + C(X(v), y, 7, f, 1.8) + TX(X(v) + (v < 70 ? -14 : 0), y - 22, t, { s: 18, a: v < 70 ? "start" : "middle" }); return fig(640, 190, [66, 68, 70, 72, 74, 76].map(v => strek(`M${X(v)} 20V146`, "#dde2e7", 1.6) + TX(X(v), 168, String(v), { s: 17, v: 500 })).join("") + rad(56, 67.4, .5, BLA, "fra bakgrunnsstrålingen: 67,4 ± 0,5") + rad(120, 73.0, 1.0, ROD, "fra stjerner og supernovaer: 73,0 ± 1,0") + TX(638, 188, "km/s per megaparsec", { s: 17, a: "end", v: 500 }), "To målinger av hvor fort universet utvider seg, på samme skala. Den ene er 67,4 pluss minus 0,5, den andre 73,0 pluss minus 1,0. Områdene overlapper ikke", 610); };
const levetid = () => { const r = [["ti ganger sola", .03, "30 millioner år", "#8fb3ff"], ["to ganger sola", 1.8, "1,8 milliarder år", "#cfe0ff"], ["sola", 10, "10 milliarder år", "#ffd257"], ["halvparten av sola", 57, "57 milliarder år", "#f0a25c"]], X = v => 200 + (Math.log10(v) + 2) / 4 * 290; return fig(640, 236, r.map(([n, v, t, f], i) => TX(190, 30 + i * 42, n, { s: 18, a: "end", v: 500 }) + R(200, 9 + i * 42, rd(X(v) - 200), 30, f, 3, 1.8) + TX(X(v) + 10, 30 + i * 42, t, { s: 18, a: "start" })).join("") + strek(`M${rd(X(4.57))} 84V186`, ROD, 3, 'stroke-dasharray="8 6"') + TX(X(4.57), 206, "så lang tid tok det fra jorda\nble til, til vi bygde en radio", { s: 18, f: ROD }), "Levetiden til fire slags stjerner på en skala som ganger. Ti ganger solas masse: 30 millioner år. To ganger: 1,8 milliarder. Sola: 10 milliarder. Halve sola: 57 milliarder. En stiplet strek viser 4,6 milliarder år, som er så lang tid det tok på jorda før noen bygde en radio", 600); };

BOKER["natur-pb"].mer = [...(BOKER["natur-pb"].mer || []), () => [
{ navn: "Universet", f: F.bilde("bakgrunn"),
  laer: ["lese ut av lyset hva en stjerne er laget av, og hvor varm den er", "forklare hva som holder en stjerne i gang, og hvordan den slutter", "si hvor grunnstoffene i kroppen din kommer fra", "beskrive big bang-teorien og de fire observasjonene som støtter den", "si hva vi ikke vet, uten at det blir et argument mot det vi vet"],
  inn: [
    `I 1964 hadde Arno Penzias og Robert Wilson et problem med en radioantenne i New Jersey. Det suste i den. Suset var likt i alle retninger, dag og natt, vinter og sommer. De skrudde på kabler og teipet skjøter. Et duepar hadde bygd rede inne i trakten og lagt igjen det duer legger igjen. De vasket det ut. Suset var der fortsatt.

Det finnes to slags støy: den du skal bli kvitt, og den som er svaret. Penzias og Wilson hørte det eldste lyset i universet, og fjorten år senere fikk de nobelprisen. Tegningen over viser hvordan himmelen ser ut når en satellitt lager et kart over det samme suset.

I dette kapitlet følger vi stoffet i kroppen din tilbake til det tidspunktet, og nesten helt til begynnelsen. Så setter vi inn det første leddet i Drakes likning: Hvor mange nye stjerner får vi i året?`
  ],
  del: [
  { navn: "Det stjernene er laget av", ferd: ["nfp-stjerner"], antall: [1, 1, 1, 1, 1], inn: [
    `Ingen har vært på en stjerne. Alt vi vet, har vi lest ut av lyset.

Et atom har elektroner i bestemte **energinivåer**. Faller et elektron fra et høyt nivå til et lavt, sender atomet ut et foton med akkurat den energien som er til overs. Bare noen hopp er mulige. Derfor sender atomet bare ut **bestemte bølgelengder**.`,
    { sim: "bohr", o: { fra: 3, til: 2 }, t: "Hydrogen: Fra nivå 3 til nivå 2 blir det rødt lys på 656 nanometer. Hver gang, overalt." },
    `Hvert grunnstoff har sine egne nivåer og derfor sitt eget mønster av linjer. Et **spekter** er et fingeravtrykk.`,
    { f: F.bilde("spektertyper", { navn: true }), t: "Tre slags spektre. Mørke linjer viser hva lyset har gått gjennom på veien." },
    { tab: [["Spekter", "Kommer fra", "Ser ut som"], ["kontinuerlig", "noe tett som gløder", "alle farger"], ["emisjon", "varm, tynn gass", "lyse linjer"], ["absorpsjon", "kaldere gass foran lyset", "mørke linjer i regnbuen"]] },
    `Helium ble oppdaget slik, i sollyset i 1868, nesten tretti år før noen fant det på jorda. Derfor er det oppkalt etter sola, *helios*.

### «Nesten helt sikkert ikke riktig»

I 1925 leverte Cecilia Payne doktoravhandlingen sin ved observatoriet til Harvard. Graden ble gitt av Radcliffe College, for Harvard tok ikke kvinner som doktorgradsstudenter. Hun var 24 år og hadde regnet på linjene i lyset fra stjerner. Alle visste at stjernene var laget av omtrent det samme som jorda. Tallene hennes sa noe annet: De var nesten bare hydrogen og helium.

En av de fremste astronomene i verden, Henry Norris Russell, skrev til henne at det var umulig. Hun sto ved tallene, men la til en setning om at de svært høye mengdene «nesten helt sikkert ikke er virkelige». Fire år senere kom Russell til det samme på en annen måte. Han nevnte arbeidet hennes, men i mange år var det han som fikk æren.

Dette er kapittel 1 i praksis: En ung forsker hadde bedre data enn autoriteten, og systemet brukte fire år på å rette seg opp. Det er ikke raskt. Men det skjedde, og det var målinger som avgjorde.`,
    `### Temperatur og størrelse

Fra kapittel 3 vet du at varme ting lyser med kortere bølger. Blå stjerner er varmest og røde er kaldest. Settes stjernene inn etter temperatur og lysstyrke, får vi **HR-diagrammet**.`,
    { f: F.hr({ merk: ["sola"], omraader: true, navn: true }), t: "HR-diagrammet. Temperaturen øker mot venstre. Ni av ti stjerner ligger på hovedserien." },
    `På **hovedserien** bruker stjernen opp hydrogenet i kjernen. Midt inne i sola er det 15 millioner grader, og der smelter fire hydrogenkjerner sammen til én heliumkjerne. Det er **fusjon**. Heliumkjernen veier litt mindre enn de fire den ble laget av, og det som mangler, er blitt til energi: $E=mc^2$. Sola blir 4 millioner tonn lettere hvert sekund. Den har råd til det.`,
    { f: F.bilde("fusjonstjerne", { navn: true }), t: "En stjerne er en balanse: Tyngden trekker inn, og trykket fra varmen presser ut." },
    `### Hvor lenge den varer

Tunge stjerner har mest drivstoff og bruker det så mye raskere at de lever kortest.`,
    { f: levetid(), t: "Omtrentlige levetider. Skalaen ganger: Sola lever 300 ganger så lenge som den øverste." },
    `Leter du etter noen å snakke med, er de store, vakre, blå stjernene bortkastet tid. De er borte før det har rukket å danne seg fjell på planetene deres. Sola har vart i 4,6 milliarder år og er halvveis.`,
    { f: F.bilde("stjerneliv", { navn: true }), t: "Massen bestemmer hvordan det ender." },
    { regel: "**Som sola:** svulmer opp til en **rød kjempe** og støter fra seg de ytre lagene. Igjen ligger en **hvit dverg**, på størrelse med jorda.\n\n**Mer enn omtrent åtte soler:** eksploderer som en **supernova**. Igjen blir en **nøytronstjerne** på størrelse med en by, eller et **sort hull**.", navn: "Slutten på en stjerne" },
    `Pulsarene Jocelyn Bell fant, er nøytronstjerner som snurrer. Det hun så på papiret, var altså lik.

### Laget av stjerner`,
    { f: F.bilde("nukleosyntese", { navn: true }), t: "Der grunnstoffene ble laget." },
    `Tunge stjerner lager stadig tyngre stoffer, lag på lag, opp til **jern**. Der stopper det, for å smelte sammen jern gir ingen energi. Gull og andre tunge stoffer dannes i voldsomme hendelser, som når to nøytronstjerner kolliderer. Det så astronomene skje 17. august 2017.

Hydrogenet i kroppen din er fra universets første minutter. Det er omtrent en tidel av vekten din. Resten, karbonet, oksygenet, kalsiumet i tennene og jernet i blodet, er laget i stjerner som var døde før sola ble til.`,
    { eks: "Melkeveien lager omtrent 1,8 solmasser med nye stjerner i året. En gjennomsnittlig stjerne veier 0,3 solmasser. Hvor mange nye stjerner blir det?", navn: "Eksempel: det første leddet", los: ["$\\frac{1{,}8}{0{,}3}=6$", "**Svar:** Omtrent seks i året. Derfor er $R_\\*\\approx 6$.", "**Hvor sikkert er det?** De 1,8 er målt med flere metoder som gir mellom 1 og 2, og noen få som gir mer. Snittvekten er også målt. Tallet kan være 4 eller 8, men ikke 100. Det kaller vi **målt**.", "Til sammenligning: I Norge blir det født omtrent seks barn i timen."] },
    { f: likning(5), t: "Tallene fra stjernene er på plass: seks stjerner i året, nesten alle med planeter, og 0,4 beboelige hos hver. Ganger du dem, blir det 2,4 nye beboelige planeter i året." }
  ], oppg: [
    { grad: 1, sp: "Hvilken stjerne er varmest: en rød, en gul eller en blå? Hvordan vet du det?", svar: "Den blå. Jo varmere noe er, desto kortere bølger sender det ut mest av, og blått har kortest bølgelengde av de tre." },
    { grad: 2, sp: "Et gatelys med natrium gir to tette gule linjer og nesten ingenting annet. Hva slags spekter er det, og hvorfor ser klær så rare ut under slike lamper?", svar: "Et emisjonsspekter fra varm, tynn gass. Det er bare gult lys der, så en blå jakke har ikke noe blått lys å kaste tilbake. Den ser grå eller svart ut." },
    { grad: 3, sp: "Forklar hvorfor det ikke finnes mye gull i verden, selv om det er mye jern.", svar: "Stjerner lager stoffer opp til jern ved vanlig fusjon, for det gir energi. Tyngre stoffer krever energi for å lages, og det skjer bare i korte, voldsomme hendelser som når nøytronstjerner kolliderer. De er sjeldne." },
    { grad: 4, sp: "En stjerne med masse $M$ soler lever omtrent $10\\cdot M^{-2{,}5}$ milliarder år.\na) Regn ut levetiden for $M=1{,}3$.\nb) Det tok 4,6 milliarder år fra jorda ble til, til noen bygde en radio. Hvor tung kan en stjerne være hvis noen skal rekke det?\nc) Hvilken antakelse er den svakeste i b)?", svar: "a) $1{,}3^{-2{,}5}\\approx 0{,}52$, altså 5,2 milliarder år.\nb) Litt over 1,3 soler. Prøver du 1,4, blir det 4,3 milliarder år, og det er for lite.\nc) At det må ta like lang tid andre steder. Vi har ett eksempel. Det kan ha gått uvanlig fort eller uvanlig sakte her." },
    { grad: 5, sp: "Payne skrev at sitt eget resultat «nesten helt sikkert ikke er virkelig». Var det forsiktighet, feighet eller god vitenskap? Bruk kapittel 1, og ta med hva Russell og de andre kunne ha gjort annerledes.", svar: "Et godt svar ser flere sider. Forsiktighet: Et resultat som bryter med alt andre har funnet, bør prøves ekstra nøye, og det er riktig å si fra om usikkerhet. Tallene ble stående i avhandlingen, så andre kunne sjekke dem.\nMen: Hun hadde regnet riktig, og grunnen til at hun tok forbehold, var at en mektig person sa det var umulig, ikke at noen hadde funnet en feil. Det er autoritet, ikke måling.\nRussell kunne spurt «hva i beregningene er galt?» i stedet for å si at svaret var umulig. Han rettet seg i 1929, og det teller. At mange lenge ga ham æren, viser at det også er mennesker og makt i forskning." }
  ] },

  { navn: "Lyset som ble strukket", ferd: ["nfp-bigbang"], antall: [1, 1, 1, 1, 1], inn: [
    { regel: "Universet var en gang ekstremt varmt og tett. Det har **utvidet seg** og blitt kaldere siden. Det begynte for omtrent **13,8 milliarder år** siden.\n\nDet var ikke en eksplosjon *i* rommet. Det var **selve rommet** som begynte å utvide seg, overalt på en gang.", navn: "Big bang-teorien" },
    { f: F.bilde("bigbang", { navn: true }), t: "Fra big bang til i dag." },
    { tab: [["Når", "Hva"], ["de første minuttene", "Protoner og nøytroner danner hydrogen og helium."], ["380 000 år", "Det er kaldt nok til at elektroner fester seg. Lyset slipper fri."], ["noen hundre millioner år", "De første stjernene tennes."], ["9,2 milliarder år", "Sola og jorda dannes."], ["13,8 milliarder år", "Noen lurer på hvordan det begynte."]] },
    `Det er lett å si. Hvorfor skal du tro på det? Fordi fire uavhengige spor peker samme vei.

### Spor 1: Galaksene fjerner seg

Spekteret fra en fjern galakse har de samme linjene som hydrogen på jorda, i samme mønster. Men alle er flyttet mot rødt.`,
    { f: linjer(), t: "Samme fingeravtrykk, strukket med 7,2 prosent." },
    `Lyset ble sendt ut med vanlig bølgelengde. På veien utvidet rommet seg, og bølgen ble strukket med. Det heter **rødforskyvning**.`,
    { f: strekk(), t: "Det er det samme antallet svingninger hele veien. De får bare større plass." },
    `I 1929 viste Edwin Hubble at farten øker jevnt med avstanden.`,
    { f: hubble(), t: "Slik ser dataene ut. Punktene er laget for boka, men ligger rundt den riktige linja." },
    { regel: "Farten er proporsjonal med avstanden:\n\n$$v=H\\cdot d$$\n\n$H$ er omtrent **21,5 km/s for hver million lysår**.\n\nRødforskyvningen er hvor stor del bølgen er strukket. For galakser som ikke er for langt unna, er farten den delen av lysfarten.", navn: "Hubble–Lemaîtres lov" },
    { eks: "Den røde hydrogenlinja er 656 nm. I en galakse måles den til 703 nm. Hvor fort fjerner galaksen seg, og hvor langt unna er den?", navn: "Eksempel: fra farge til avstand", los: ["Strekk: $\\frac{703-656}{656}\\approx 0{,}072$, altså 7,2 %.", "Fart: $0{,}072\\cdot 300\\,000\\approx 21\\,600$ km/s.", "Avstand: $\\frac{21\\,600}{21{,}5}\\approx 1000$ millioner lysår.", "**Svar:** Omtrent én milliard lysår. Da lyset ble sendt, fantes det bare encellet liv og kanskje noen alger på jorda."] },
    `Betyr det at vi er midt i universet? Nei. Tenk på en bolledeig med rosiner. Når deigen hever, ser hver rosin de andre bevege seg bort, og de som er lengst unna, fortest. Ingen av dem er i midten.`,
    { sim: "utvidelse", o: { a: 1.5, hjem: "oss" }, t: "Det er rommet mellom galaksene som vokser, ikke galaksene." },
    `Spill filmen baklengs, og alt møtes. Når? Det kan vi regne ut.`,
    { f: F.kode(["km = 9.46e18        # én million lysår", "fart = 21.5         # km/s på den avstanden", "sekunder = km / fart", "aar = sekunder / 3.156e7", "print(round(aar / 1e9, 1), \"milliarder år\")"], { ut: ["13.9 milliarder år"] }), t: "Antakelsen er at farten har vært lik hele tida. Det har den ikke, men feilene opphever hverandre nesten." },
    `### Spor 2: Suset

Var universet varmt og tett, må strålingen derfra fortsatt finnes, strukket til lange bølger. Det ble *forutsagt* i 1948. I 1965 hadde Penzias og Wilson målt den, uten å vite hva de lette etter. En gruppe ved Princeton, noen mil unna, var i gang med å bygge en antenne for å finne akkurat det. De ble oppringt av to som lurte på et sus.

**Bakgrunnsstrålingen** kommer fra 380 000 år etter big bang, da universet ble gjennomsiktig. Den svarer til 2,7 kelvin, altså −270 °C. De små flekkene i kartet er forskjeller på hundretusendels grader. De tette stedene ble til galakser.

### Spor 3: Oppskriften

Teorien sier noe helt bestemt om de første minuttene. Da det ble kaldt nok til at kjerner kunne holde sammen, var det omtrent sju protoner for hvert nøytron. Nesten alle nøytronene havnet i helium.`,
    { f: helium(), t: "Ta 14 protoner og 2 nøytroner. Det blir én helium og tolv hydrogen, og fire av seksten er 25 prosent." },
    `Altså skal universet være 25 prosent helium etter masse, og resten hydrogen. Det er det vi finner i de eldste gasskyene. Stjernene kunne ikke ha laget så mye. Her gir teorien ett bestemt tall, og det kunne vært galt. Det traff.

### Spor 4: Vi kan se bakover

Lys fra fjerne galakser har brukt milliarder av år hit. Vi ser dem som de var. De galaksene er mindre, mer uregelmessige og har færre tunge stoffer. Den fjerneste vi har målt per januar 2026, heter MoM-z14. Lyset derfra er strukket til mer enn 15 ganger så lange bølger, og det ble sendt ut bare 280 millioner år etter big bang.

### Det vi ikke vet

En god teori vet hvor den slutter.`,
    { f: soylediagram([["mørk energi", 68, "#5a6f9e"], ["mørk materie", 27, "#9a86bd"], ["vanlig materie", 5, "#e0a94a"]], { yn: "prosent av universet", xn: "", b: 560, h: 240, maks: 520, alt: "Søyler: mørk energi 68 prosent, mørk materie 27 prosent og vanlig materie 5 prosent" }), t: "Alt i denne boka handler om søylen til høyre." },
    `**Mørk materie:** Stjernene i galakser går for fort til at den massen vi ser, kan holde på dem. Noe veier, og vi ser det ikke. **Mørk energi:** Utvidelsen går stadig fortere, og noe må drive den. Navnene er merkelapper på det vi ikke forstår.

**Starten:** Teorien sier hva som skjedde etter begynnelsen, ikke hva som satte den i gang.

**Hvor fort?** To gode metoder gir ulikt svar på hvor fort universet utvider seg.`,
    { f: uenig(), t: "Fra kapittel 1 vet du hva det betyr når områdene ikke overlapper. Tallene er i enheten astronomene bruker. 70 svarer til 21,5 km/s per million lysår." },
    `Enten er det en systematisk feil i den ene metoden, eller så mangler det noe i teorien. Mer enn ti års leting har ikke funnet feilen. Er det Neptun eller Vulkan? Ingen vet. Men legg merke til hvor smal uenigheten er: Den handler om 67 mot 73, ikke om *hvorvidt* universet utvider seg.`,
    { feil: "Big bang er bare en teori, og forskerne er jo uenige.", rett: "De er uenige om et tall med åtte prosents forskjell og om hva som er i de mørke søylene. At universet var varmt og tett og har utvidet seg, støttes av fire uavhengige spor. Uenighet i kanten er et tegn på at noen jobber der." }
  ], oppg: [
    { grad: 1, sp: "Nevn to observasjoner som støtter big bang-teorien.", svar: "To av disse: Galaksene fjerner seg fra hverandre (rødforskyvning). Bakgrunnsstrålingen kommer likt fra alle kanter. Det er 25 % helium i de eldste gasskyene. Fjerne galakser ser yngre ut." },
    { grad: 2, sp: "En galakse er 400 millioner lysår unna.\na) Hvor fort fjerner den seg?\nb) Hvor stor del av lysfarten er det?", svar: "a) $21{,}5\\cdot 400=8600$ km/s.\nb) $8600:300\\,000\\approx 0{,}029$, altså 2,9 %." },
    { grad: 3, sp: "Hydrogenlinja på 486 nm måles til 510 nm i lyset fra en galakse.\na) Hvor stor er rødforskyvningen?\nb) Hvor langt unna er galaksen?\nc) Hvor finner du da linja som skulle vært på 656 nm?", svar: "a) $\\frac{510-486}{486}\\approx 0{,}049$.\nb) $0{,}049\\cdot 300\\,000\\approx 14\\,800$ km/s, og $14\\,800:21{,}5\\approx 690$ millioner lysår.\nc) Alle linjene strekkes like mye: $656\\cdot 1{,}049\\approx 688$ nm. Står den ikke der, er det noe galt med tolkningen." },
    { grad: 4, sp: "Endre programmet for universets alder. Bruk 20,7 km/s og 22,4 km/s, som er de to målingene i figuren over uenigheten.\na) Hvilke aldre får du?\nb) Det finnes stjerner som er anslått til 13,5 milliarder år, med usikkerhet på noen hundre millioner. Hva sier det?", svar: "a) 14,5 og 13,4 milliarder år.\nb) En stjerne kan ikke være eldre enn universet. Med usikkerheten kan begge gå, men den høyeste farten gir trangt om plassen. Slik brukes én slags måling til å kontrollere en annen. Husk også at programmet antar jevn fart, så det gir ikke den nøyaktige alderen." },
    { grad: 5, sp: "Universet er 13,8 milliarder år gammelt, og Melkeveien nesten like gammel. Voyager 1 går 17 km/s. Melkeveien er 100 000 lysår bred, og lyset går 300 000 km/s.\na) Hvor lang tid ville en Voyager brukt på tvers av Melkeveien?\nb) Fysikeren Enrico Fermi spurte ved et lunsjbord rundt 1950: «Hvor er alle sammen?» Hva hadde han lagt merke til?\nc) Foreslå tre ulike svar på spørsmålet hans.", svar: "a) $100\\,000\\cdot\\frac{300\\,000}{17}\\approx 1{,}8$ milliarder år.\nb) At det har vært mer enn nok tid. Selv med vår gamle teknikk kunne en sonde krysset galaksen flere ganger siden den ble til. Er det vanlig med noen som reiser, burde vi sett spor.\nc) For eksempel: Det er ingen andre, eller svært få. De finnes, men varer ikke lenge nok. De finnes og reiser ikke, fordi det er dyrt, farlig eller uinteressant. Vi har ikke lett godt nok. De vet om oss og holder seg unna. Et godt svar sier hvilke av dem som kan prøves." }
  ] },

  { navn: "Test deg selv", km: "KM13964", inn: [
    `Oppgaver om universet handler nesten alltid om det samme: Hva har vi sett, og hva betyr det? Hold de to fra hverandre.`,
    { tab: [["Det vi ser", "Det vi slutter"], ["linjer i spekteret", "hvilke stoffer som finnes"], ["fargen på stjernen", "temperaturen på overflaten"], ["linjene er flyttet mot rødt", "avstanden øker"], ["linjene vandrer fram og tilbake", "noe går rundt stjernen"], ["likt sus fra alle kanter", "det kommer ikke fra noe i nærheten"], ["25 % helium i gamle skyer", "universet har vært varmt nok til fusjon overalt"]], t: "Den venstre spalten er målt. Den høyre er en forklaring som må tåle nye målinger." },
    { feil: "Big bang var en eksplosjon på et bestemt sted.", rett: "Da ville det vært en midte og en kant, og bakgrunnsstrålingen ville kommet fra én retning. Den kommer fra alle." },
    { feil: "Et lysår er et mål på tid.", rett: "Et lysår er en *avstand*, omtrent 9500 milliarder kilometer. Det er så langt lyset går på ett år. Derfor ser du bakover i tid når du ser langt av sted." },
    { eks: "«Forklar big bang-teorien og hvorfor forskerne tror på den, på to minutter.»", navn: "Mønstersvar: slik kan det sies på muntlig", los: ["**Påstanden først:** «Universet var varmt og tett og har utvidet seg i 13,8 milliarder år.»", "**Ett spor i dybden:** «Linjene fra hydrogen er flyttet mot rødt i lyset fra fjerne galakser. I en galakse er de strukket 7 prosent. Jo lenger unna, desto mer. Spoler vi tilbake, var alt samlet.»", "**De andre i korte trekk:** «Dessuten finnes det et sus av mikrobølger fra alle kanter på 2,7 kelvin, som ble forutsagt før det ble funnet. Og teorien sier at det skal være 25 prosent helium, og det er det.»", "**Grensen:** «Den sier ikke hva som startet det. Og vi vet ikke hva mørk materie og mørk energi er.»", "**Hvorfor det er bra:** Én ting er forklart ordentlig, med et tall. Svaret skiller mellom det som er målt, og det som er sluttet. Og det later ikke som om alt er løst."] },
    { gjor: "Lag et enkelt spektroskop av en gammel CD og en pappeske. Skjær en smal spalte i den ene enden av esken, legg CD-en på skrå i den andre, og kikk ned på den gjennom et hull i lokket.\n\n1. Se på lyset fra en glødepære eller et stearinlys, fra en LED-lampe og fra et lysrør eller en sparepære. **Se aldri mot sola.**\n2. Tegn det du ser. Hvilke lyskilder gir alle farger, og hvilke gir striper?\n3. Forklar forskjellen med ordene fra tabellen over spektre.\n4. Hva må til for at du skal kunne si *hvilket* stoff stripene kommer fra?\n\nTa bilder. Et spektroskop av en pappeske er et godt utgangspunkt for en praktisk del på eksamen, for du kan både vise det, forklare det og si hva som er galt med det.", navn: "Gjør selv: et spektroskop av søppel" },
    `### Nok av alt

Hydrogen er det vanligste stoffet. Oksygen kommer på tredjeplass og karbon på fjerde. Vann er to hydrogen og ett oksygen. Livet på jorda er altså bygd av det det er mest av, ikke av noe sjeldent og kostbart. Det er en av grunnene til at mange tror at det kan ha skjedd flere steder. «Mange tror» er ikke en måling.

Det er heller ikke mangel på plass. Melkeveien har mellom hundre og fire hundre milliarder stjerner. Og det er ikke mangel på tid: Universet hadde eksistert i 9 milliarder år før sola ble tent.

Det gjør stillheten merkeligere. I 1995 kunne man si at det kanskje ikke fantes planeter. Det kan man ikke lenger. Mangler det noen å snakke med, må flaskehalsen ligge i ett av de leddene vi har igjen.

### Loggen

$R_\\*=6$ er **målt**. De tre første leddene ganget sammen gir $6\\cdot 1\\cdot 0{,}4=2{,}4$ nye beboelige planeter i året. I et øyeblikk ser likningen nesten trygg ut. Fra neste kapittel handler den om liv, og da er det slutt på grønne ruter.`,
    { gjor: "Sett $R_\\*=6$ i din egen likning. Gang de tre første leddene med hverandre, og skriv svaret med stor skrift. Nå gjenstår fire ledd. Hvilket av dem tror du er minst? Skriv det ned før du leser videre, så kan du se om du skifter mening.", navn: "Din egen likning" }
  ], oppg: [
    { grad: 2, sp: "Sett i rekkefølge fra eldst til yngst: sola dannes, helium dannes, lyset slipper fri, de første stjernene tennes, jern dannes.", svar: "Helium dannes, lyset slipper fri, de første stjernene tennes, jern dannes (inni stjerner), sola dannes." },
    { grad: 3, sp: "En ukjent gass sender ut linjer på 434, 486, 588 og 656 nm. Helium har en tydelig linje på 588 nm. Hva kan du si om gassen, og hva kan du ikke si?", svar: "Mønsteret 434, 486 og 656 er hydrogen, og 588 tyder på helium. Gassen inneholder trolig begge.\nDu kan ikke si hvor mye det er av hver uten å måle styrken på linjene og vite temperaturen. Du kan heller ikke utelukke stoffer som har linjer utenfor det du målte." },
    { grad: 4, sp: "Kontroller oppskriften på helium. Sett at det hadde vært fem protoner for hvert nøytron i stedet for sju. Hvor mange prosent helium ville universet hatt? Hva ville målingene på 25 % da betydd for teorien?", svar: "Ta 10 protoner og 2 nøytroner. Det blir én helium (4 deler) og 8 hydrogen, til sammen 12 deler. $\\frac{4}{12}\\approx 33$ %.\nDa ville teorien bommet: 33 % er langt fra 25 %. Teorien kunne altså ha vært felt av denne målingen, og ble det ikke. Det er det som gjør treffet verdifullt." },
    { grad: 5, sp: "Hvilket av de fire sporene for big bang synes du er sterkest? Begrunn valget, og finn den beste innvendingen mot ditt eget svar.", svar: "Eksempel: Bakgrunnsstrålingen, fordi den ble forutsagt før den ble funnet, kommer likt fra alle kanter og har akkurat den formen varmestråling skal ha. Det er vanskelig å finne en annen kilde til den.\nBeste innvending: Forutsigelsen i 1948 var ikke nøyaktig på temperaturen, så «forutsagt» kan høres mer imponerende ut enn det var. Svar på innvendingen: At den fantes og var lik overalt, var det viktige, og det stemte.\nDen som velger heliumet, kan si at teorien ga et tall som kunne vært galt. Alle fire kan forsvares. Det sterkeste er at de er uavhengige av hverandre." }
  ] }
  ],
  sam: ["Hvert grunnstoff har sine egne linjer i **spekteret**. Lyset viser hva stjerner er laget av, og hvor varme de er.", "Stjerner lever av **fusjon**: Hydrogen blir til helium, og litt masse blir til energi. Tunge stjerner lever kortest.", "Stjerner som sola ender som **hvite dverger**. Tunge ender som **supernovaer**, og etterlater nøytronstjerner eller sorte hull.", "Stoffer opp til jern lages i stjerner, tyngre i voldsomme hendelser. Hydrogenet er fra begynnelsen.", "**Big bang:** Universet var varmt og tett og har utvidet seg i 13,8 milliarder år. Selve rommet vokser.", "Fire spor: **rødforskyvning**, **bakgrunnsstråling** på 2,7 K, 25 % **helium** og galakser som ser yngre ut.", "$v=H\\cdot d$, der $H$ er omtrent 21,5 km/s per million lysår.", "Vi vet ikke hva **mørk materie** og **mørk energi** er, og to målinger av utvidelsen er uenige.", "Nye stjerner per år: omtrent 6, **målt**."],
  samf: likning(5, { stille: true }) }
]];
}
