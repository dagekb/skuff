/* KRLE 5, kapittel 4: islam. Muhammed og de andre profetene er aldri tegnet. Fortellingen om kvinnen som feide moskeen, er en hadith (al-Bukhari 458).
   Datoene for ramadan er de beregnede dagene, og de kan flytte seg med én dag. */
{
BOKER["krle-5"].mer = [...(BOKER["krle-5"].mer || []), () => {
const { S, FA, rd, G, P, L, C, E, R, TX, TL, PENN, toning, fig, scene, slump, byste, FOLK, portrett, kropp, ball, drakt, tavle, kortrad, flamme, pilrad, toRinger } = BOKER["krle-5"].v();
// En tom gårdsplass med en kost lent mot en palme
const gaarden = () => { const palme = (x, y, k) => G(x, y, k, P("M-9 0Q-4 -80 4 -150L14 -148Q12 -70 12 0Z", "#a87d52", 2.6) + [-168, -140, -108, -70, -34, 0].map(v => `<g transform="translate(8 -150) rotate(${v})">` + P("M0 0Q34 -22 76 6Q38 0 0 8Z", "#5c8f57", 2.2) + "</g>").join(""));
  return scene(1000, 330, toning(1000, 200, "#f3c98a", "#fbe9c6") + R(0, 150, 1000, 190, "#e2bd86") + P("M0 62H300V170H0Z", "#cfa56c", 3) + [40, 110, 180, 250].map(x => P(`M${x - 6} 62v-12h12v12z`, "#8a6239", 2)).join("") + R(0, 74, 300, 8, "#5c8f57", 0) + [20, 70, 120, 170, 220, 270].map(x => P(`M${x} 74q-14 -16 -34 -10q18 2 34 10q16 -14 32 -6q-18 0 -32 6z`, "#5c8f57", 1.6)).join("") + [30, 100, 170, 240].map(x => R(x - 5, 82, 10, 88, "#8a6239", 0, 2)).join("") + R(300, 92, 700, 78, "#d9b27a", 0, 3) + L("M300 118H1000M300 144H1000M380 92V118M520 92V118M660 92V118M800 92V118M940 92V118M450 118V144M590 118V144M730 118V144M870 118V144", "#b98f58", 2)
    + palme(760, 250, 1.05) + G(812, 252, 1, L("M-44 -96L-8 0", "#8a6239", 6) + P("M-14 -14L6 -22L34 24Q12 40 -6 34Z", "#d9b45a", 2.6) + L("M-4 -6L10 34M4 -10L22 30", "#8a6239", 2)) + [...Array(26)].map((_, i) => L(`M${330 + (i % 9) * 44} ${196 + Math.floor(i / 9) * 40}q16 -6 30 0`, "#c99f64", 2.6)).join("") + [[120, 262], [180, 290], [84, 300], [232, 250], [150, 236]].map(q => P(`M${q[0]} ${q[1]}q8 -10 18 -4q-6 10 -18 4z`, "#7d8a4a", 1.6)).join(""), { alt: "En tom gårdsplass ved et enkelt hus av leire og palmestammer. En kost står lent mot en palme, og bare halve plassen er feid." }); };
// Fem bønnetider langs solas bane
const tider = () => { const b = 900, y0 = 196, l = [["Fajr", "før sola står opp", 70, 214, "#5b6fa8"], ["Dhuhr", "midt på dagen", 450, 58, "#f2b632"], ["Asr", "om ettermiddagen", 640, 108, "#f2a23a"], ["Maghrib", "rett etter solnedgang", 784, 206, "#d8673a"], ["Isha", "når det er mørkt", 850, 250, "#3a4478"]];
  return fig(b, 330, R(0, 0, b, y0, "#dcebf2") + R(0, y0, b, 134, "#4b5488") + `<path d="M40 236Q90 200 130 172Q450 -60 770 190Q800 216 860 262" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="10 9"/>` + L(`M0 ${y0}H${b}`, S, 2.6) + TX(14, y0 - 10, "dag", { a: "start", s: 16 }) + TX(14, y0 + 24, "natt", { a: "start", s: 16, f: "#fff" })
    + l.map(([n, t, x, y, f], i) => C(x, y, 19, f, 2.6) + TX(x, y + 6, i + 1, { s: 17, v: 800, f: i % 4 ? S : "#fff" })).join("") + [["1 Fajr", "før sola står opp", 150, 278, "#fff"], ["2 Dhuhr", "midt på dagen", 450, 104, S], ["3 Asr", "om ettermiddagen", 560, 146, S], ["4 Maghrib", "rett etter solnedgang", 660, 246, "#fff"], ["5 Isha", "når det er mørkt", 760, 298, "#fff"]].map(([n, t, x, y, f]) => TX(x, y, n, { s: 18, v: 800, f }) + TX(x, y + 19, t, { s: 14.5, v: 600, f })).join(""), { maks: 700, alt: "Sola går over himmelen. Fem punkter viser de fem bønnetidene fra morgen til kveld." }); };
// Når ramadan begynner, tolv år på rad
const flytter = () => { const l = [[2024, 3, 11], [2025, 3, 1], [2026, 2, 18], [2027, 2, 8], [2028, 1, 28], [2029, 1, 16], [2030, 1, 6]], x = (m, d) => 90 + ((m - 1) * 31 + d) / 100 * 640; return fig(780, 300, ["januar", "februar", "mars"].map((m, i) => TX(x(i + 1, 15), 20, m, { s: 17, f: "var(--ink)" }) + L(`M${rd(x(i + 1, 0))} 30V286`, "#9a94a4", 1.4)).join("") + l.map(([a, m, d], i) => { const y = 44 + i * 35, X = x(m, d); return TX(74, y + 17, a, { a: "end", s: 17, v: 800, f: "var(--ink)" }) + R(X, y, Math.min(190, 768 - X), 24, "#1f6f78", 5, 1.6) + TX(X + 10, y + 17, `${d}. ${["jan.", "feb.", "mars"][m - 1]}`, { a: "start", s: 14.5, f: "#fff" }); }).join(""), { maks: 620, alt: "Ramadan begynner 11. mars i 2024, 1. mars i 2025, 18. februar i 2026, 8. februar i 2027, 28. januar i 2028, 16. januar i 2029 og 6. januar i 2030." }); };
// Pausen: dadler, vann og ni par sko
const dadler = () => { const sko = (x, y, f, v = 0) => G(x, y, 1, P("M-20 0Q-22 -14 -10 -16L2 -14Q12 -4 22 -4Q26 2 22 5H-20Z", f, 2.2) + L("M-20 5H22M0 -12l4 6M6 -9l3 5", S, 2), v), flaske = (x, y, f) => G(x, y, 1, R(-9, -52, 18, 52, f, 5, 2.2) + R(-5, -62, 10, 11, "#fffdf7", 2, 2) + R(-9, -34, 18, 14, "#fff9", 0));
  return scene(1000, 300, R(0, 0, 1000, 210, "#d9e2df") + [...Array(13)].map((_, i) => L(`M${i * 84} 0V210`, "#c3cfcb", 2)).join("") + R(0, 210, 1000, 90, "#b9a58c") + R(30, 64, 940, 10, "#8a6239", 3, 2) + [90, 210, 330, 450, 570, 690, 810, 920].map((x, i) => L(`M${x} 74v10`, S, 4) + (i < 7 && i !== 3 ? drakt(x, 96, .62, [1, 4, 9, 0, 10, 3, 8][i], i ? FA.drakt : "#e2a21f") : "")).join("") + R(40, 196, 920, 20, "#c99d63", 4, 3) + R(90, 216, 16, 44, "#8a6239", 0, 3) + R(890, 216, 16, 44, "#8a6239", 0, 3)
    + G(500, 196, 1, P("M-84 -30H84Q70 0 40 0H-40Q-70 0 -84 -30Z", "#3b6fb3", 3) + [[-54, -34], [-30, -38], [-6, -35], [18, -39], [44, -34], [64, -32], [-42, -46], [-16, -49], [8, -50], [32, -47], [-4, -60], [18, -59]].map((q, i) => E(q[0], q[1], 13, 8, i % 3 ? "#6b3a20" : "#83492a", 1.8, S, i * 23 % 50 - 25)).join("")) + flaske(330, 196, "#8fc4d6") + flaske(360, 196, "#8fc4d6") + flaske(650, 196, "#8fc4d6") + flaske(682, 196, "#f2b632") + [[150, "#d8432a"], [214, "#fffdf7"], [282, "#3b6fb3"], [400, "#4f8a4c"], [470, "#2a2433"], [560, "#f2b632"], [640, "#7a5a9e"], [722, "#fffdf7"], [800, "#d8432a"]].map(q => sko(q[0], 276, q[1])).join("") + `<g>` + C(500, 34, 23, "#fffdf7", 3) + L("M500 34V18M500 34l12 6", S, 3) + "</g>", { alt: "Garderoben i pausen. Et fat med dadler og vannflasker står på benken, og klokka på veggen viser at sola har gått ned." }); };

const kap4 = { navn: "Pausen da sola gikk ned", f: tavle(["I", "M", "Z", "", "S", "J", "A"], "maane", ["M508 100C540 60 580 50 620 52", "M508 150C540 184 580 196 620 196"], { i: 3 }), inn: [
  `I februar trener Hov inne. Den siste torsdagen i måneden blåste Bodil i fløyta midt i en femmannsøvelse.

«Pause», sa hun. «Yusuf, sola gikk ned for ett minutt siden.»

Yusuf hadde ikke spist eller drukket siden før det ble lyst. Han hadde med seg ei bøtte dadler, og han spurte om noen ville ha. Ni stykker satt på gulvet og spiste i stillhet. Så sa Sindre: «Dette er den beste treningen vi har hatt.»

I protokollen den uka skrev Arvid ingen som manglet. Men lenger nede på siden sto det noe med blyant: «Tir. 9. *eller* ons. 10. mars. Mangler: Yusuf. Grunn: id. Avhenger av månen.»`,
  { f: dadler(), t: "Dadler er det mange bryter fasten med. Det skal Muhammed også ha gjort." }
], laer: ["hvem Muhammed var, og hva Koranen er", "hva de fem søylene i islam er", "hvordan mange muslimer ber, faster og feirer", "at muslimer er forskjellige, og hva noen av forskjellene er"], del: [
  { navn: "Én Gud, fem søyler", ferd: ["kr5-islam"], km: "KM14609", antall: [2, 2, 2, 2, 1], inn: [
    `**Islam** er arabisk og er i slekt med ordet *salam*, som betyr fred. Det blir ofte oversatt med å overgi seg til Gud. En som tror på islam, heter **muslim**.

Muslimer tror at det bare finnes én Gud. På arabisk heter Gud **Allah**, og arabiske kristne bruker det samme ordet. Gud er skaperen, han er barmhjertig, og ingen kan lage et bilde av ham.

I islam har Gud sendt mange **profeter** med det samme budskapet. Du kjenner flere av dem: Ibrahim (Abraham), Musa (Moses) og Isa (Jesus). Den siste profeten er **Muhammed**. Han er et menneske, ikke en gud, og ingen ber til ham. Mange muslimer sier «fred være med ham» når de nevner navnet.

Muhammed blir vanligvis ikke tegnet. Mange muslimer mener at profetene ikke skal avbildes, blant annet for at ingen skal begynne å dyrke et bilde. Derfor ser du bare steder i denne boka.`,
    { f: F.bilde("muhammedsteder", { navn: true, anim: false }), t: "Fire steder i fortellingen om Muhammed." },
    `### Mannen fra Mekka
Muhammed ble født i **Mekka** omkring år 570. Han mistet foreldrene tidlig og vokste opp hos bestefaren og onkelen. Som voksen ble han handelsmann, og folk kalte ham den troverdige.

Av og til gikk han opp til hulen **Hira** for å være alene og tenke. Muslimer tror at engelen Jibril kom til ham der, omkring år 610, og ga ham de første ordene fra Gud. Flere ord kom i mer enn tjue år. Folk lærte dem utenat og skrev dem ned, og til sammen ble de **Koranen**. Den har 114 kapitler, som heter **surer**.

Ikke alle i Mekka likte det han sa. Han mente at folk skulle slutte å tilbe mange guder, og at de rike måtte dele med de fattige. I 622 dro Muhammed og vennene hans til byen **Medina**. Reisen heter **hijra**, og den muslimske kalenderen begynner der. I Medina bygde de en moské av leire og palmestammer.`,
    { f: F.kart("midtosten", { punkt: [["Mekka", 21.42, 39.83, "rod", "h"], ["Medina", 24.47, 39.61, "gronn", "h"], ["Jerusalem", 31.78, 35.22, "bla", "v"], ["Bagdad", 33.31, 44.37, "lilla", "h"]], linje: [{ p: [[21.42, 39.83], [24.47, 39.61]], farge: "rod", pil: true }], d: -1, maks: 430 }), t: "Hijra gikk fra Mekka til Medina. **Finn også Jerusalem, som er hellig for tre religioner.**" },
    `Koranen er Guds ord, mener muslimer. I tillegg finnes det mange korte fortellinger om hva Muhammed sa og gjorde. En slik fortelling heter **hadith**. Her er en av dem.`,
    { les: "Hun som feide", av: "Bygger på en hadith i samlingen til al-Bukhari. Gjenfortalt.", tekst: `I Medina var det en kvinne som feide gulvet i moskeen. Hver dag plukket hun opp filler, blader og rusk. Hun sa ikke så mye. De fleste la nok merke til gulvet før de la merke til henne.

En dag var hun ikke der.

Profeten spurte etter henne. «Hvor er hun?»

«Hun er død», sa folk.

«Hvorfor har dere ikke fortalt meg det?»

De så ned. De hadde ikke trodd at det var så viktig. Det var jo bare hun som feide.

«Vis meg graven hennes», sa Profeten. Så gikk han dit og ba for henne.` },
    { f: gaarden(), t: "Gårdsplassen uten henne. **Hva ser du at hun ikke har rukket?**" },
    `Han som fortalte dette videre, var ikke sikker på om det var en kvinne eller en ung mann. Det skrev de ned også. De som samlet hadither, var nøye med å fortelle hvem som hadde hørt hva fra hvem.

Yusuf hadde fortalt historien i garderoben, mens de ventet på bussen. Arvid sto og brettet. «De sa ingenting fordi de syntes det var smått», sa han. Så brettet han den samme drakta en gang til.`,
    { tenk: `Hva kan en muslim lære av fortellingen? Hva kan en som ikke er muslim, lære av den?`, svar: `Mange muslimer vil si at den viser at alle er like mye verdt for Gud, og at det å holde moskeen ren er en god gjerning. Også andre kan lære noe: Legg merke til hvem som mangler, og si fra.` },
    `### Fem søyler
Et hus med fem søyler står støtt. Slik tenker mange muslimer om de fem viktigste pliktene.`,
    { f: F.bilde("femsoyler", { navn: true, anim: false }), t: "De fem søylene." },
    `1. **Trosbekjennelsen** (shahada): «Det finnes ingen gud uten Gud, og Muhammed er hans sendebud.»
2. **Bønnen** (salat): fem ganger om dagen.
3. **Almissen** (zakat): Den som har nok, gir en del til dem som har lite. Det er vanlig å regne 2,5 prosent av sparepengene.
4. **Fasten** (saum) i måneden ramadan.
5. **Pilegrimsreisen** (hajj) til Mekka, én gang i livet for den som har helse og råd til det.`,
    { f: tider(), t: "Fem bønner fordelt på døgnet. Klokkeslettene flytter seg etter sola. **Hvilken bønn blir seinest på dagen i juni?**" },
    `Før bønnen vasker mange hender, munn, ansikt, armer og føtter. De står vendt mot **Kaba** i Mekka, og både ord og bevegelser er bestemt. Yusuf ber ofte om morgenen og kvelden. Søsteren hans, Amina, har et lite teppe i sekken og bruker et tomt grupperom på skolen. «Det tar fem minutter», sier hun. «Du bruker lenger tid på å finne leggbeskytterne.»`,
    { eks: "Amina har spart 8 000 kroner. Hvor mye blir zakat hvis hun gir 2,5 prosent?", los: ["**Finn én prosent:** 8 000 : 100 = 80 kroner.", "**Gang med 2,5:** 80 · 2,5 = 200 kroner.", "**Hva betyr det?** Av hver førtiende krone går én til noen som trenger den.", "**Husk:** Det gjelder bare den som har nok. Er sparepengene under en viss grense, skal man ikke gi zakat, men man kan gi en frivillig gave."], navn: "Å regne ut zakat" }
  ], oppg: [
    { grad: 1, sp: `Skriv det norske ordet for søylen.\na) salat\nb) hajj\nc) zakat\nd) saum`, svar: `a) bønn b) pilegrimsreise c) almisse d) faste` },
    { grad: 2, sp: `Hva er forskjellen på Koranen og en hadith?`, svar: `Koranen er Guds ord til Muhammed, mener muslimer. En hadith er en fortelling om noe Muhammed sa eller gjorde, og den er gitt videre av folk som kjente ham.`, linjer: 3 },
    { grad: 3, sp: `Hvorfor fortalte de ikke Muhammed at kvinnen var død? Hva sier svaret hans om hva han syntes var viktig?`, svar: `De trodde ikke at det var viktig nok, fordi hun bare feide gulvet. At han spurte, gikk til graven og ba, viser at han mente hun var like viktig som andre.`, linjer: 4 },
    { grad: 4, sp: `Se på de fem søylene. Hvilke gjør man helst alene, hvilke gjør man sammen med andre, og hvilke hjelper andre? Noen kan stå flere steder. Forklar.`, svar: `Her kan du svare ulikt. Bønn kan man gjøre alene eller sammen i moskeen. Fasten gjør hver enkelt, men måltidet om kvelden er ofte felles. Almissen hjelper andre. Hajj gjør man sammen med svært mange, men mange sier at den kjennes personlig.`, linjer: 5 },
    { grad: 5, sp: `Muslimer lager ikke bilder av Gud eller Muhammed. Mange kristne har malt bilder av Jesus i to tusen år. Hvordan kan det være respekt i begge deler? Forklar uten å si at den ene er best.`, svar: `I islam viser man respekt ved å la være: Ingen tegning er god nok, og ingen skal tilbe et bilde. I mange kirker er bildet en hjelp til å huske og komme nær. Begge vil vise at noe er hellig, men de gjør det på motsatt måte. Også blant kristne har det vært uenighet om bilder.`, linjer: 5 }
  ] },
  { navn: "Mørkt klokka fem, lyst til midnatt", km: "KM14609 KM14610", inn: [
    `**Ramadan** er måneden da de første ordene i Koranen kom, tror muslimer. I den måneden **faster** mange fra det begynner å lysne om morgenen til sola går ned. De spiser og drikker ikke, heller ikke vann.

Hvorfor? Yusuf spurte faren sin, og han fikk tre svar: For å komme nærmere Gud. For å øve på å styre seg selv. Og for å kjenne på kroppen hvordan det er å ikke ha mat.

Frokosten før det lysner, heter **suhur**. Måltidet når sola har gått ned, heter **iftar**. Da kommer ofte naboer og slektninger, og det blir satt fram altfor mye mat.`,
    { regel: `Barn, syke, gravide, gamle og folk på lang reise trenger ikke å faste. Voksne som kan, tar igjen dagene senere eller betaler for mat til fattige. Kvinner som har mensen, faster heller ikke.

Yusuf er ti år og *må* ikke. Han prøver noen dager fordi han har lyst, og han har spurt foreldrene sine og Bodil først. Blir han dårlig, drikker han.`, navn: "Hvem trenger ikke å faste?" },
    `### En måned som flytter seg
Den muslimske kalenderen følger månen. Tolv månemåneder blir omtrent 354 dager, og det er elleve færre enn i året på veggen din. Derfor kommer ramadan litt tidligere for hvert år.`,
    { f: flytter(), t: "Når ramadan begynner, sju år på rad. Dagen kan flytte seg med én, alt etter når nymånen blir sett. **Omtrent hvor mange dager flytter den seg hvert år?**" },
    `Om vinteren er fasten kort i Hov. I desember går sola ned før klokka tre! Men når ramadan havner i juni, er natta nesten borte. Og i **Tromsø** går ikke sola ned i det hele tatt fra slutten av mai til slutten av juli. Når skal man da spise?

Lærde i islam har diskutert det, og de har kommet til ulike svar. Noen muslimer i Tromsø følger klokkeslettene i Mekka. Andre følger tidene i en by lenger sør der sola går ned. Regelen er gammel, men problemet var nytt.`,
    { eks: "Hvordan kan en gammel regel brukes et sted den ikke var laget for?", los: ["**Finn regelen:** Fast fra det lysner til sola går ned.", "**Finn problemet:** I Tromsø i juni går ikke sola ned.", "**Spør hva regelen er til for:** Å faste en *dag*, ikke å sulte i to måneder. Koranen sier at Gud vil gjøre det lett for folk.", "**Prøv en løsning:** Lån tidene fra Mekka eller en annen by.", "**Vær forberedt på uenighet:** Flere løsninger kan være godt begrunnet."], navn: "Når regelen møter midnattssola" },
    `### Id
Når nymånen er sett, er ramadan over. Da er det **id al-fitr**. Folk tar på seg de fineste klærne, går i moskeen tidlig og ber sammen. Så er det mat, gaver og besøk hele dagen. Omtrent to måneder senere kommer den andre store festen, **id al-adha**. Den feires samtidig med pilegrimsreisen, og mange deler kjøtt med familie, naboer og fattige.

Yusuf fikk fri fra skolen, og Arvid fikk viske ut den ene datoen.`,
    { f: F.bilde("moske", { navn: true, anim: false }), t: "I en moské. **Mihrab** er nisjen som viser retningen mot Mekka. **Minbar** er talerstolen." },
    `Fredag midt på dagen er den viktigste bønnen i uka. Den som leder den, heter **imam**. Alle har tatt av seg skoene, og kvinner og menn ber som regel i hver sin del av rommet. Veggene har ingen bilder av mennesker, men vakker skrift. Slik kunst er arabiske bokstaver blitt berømte for.

I **Bagdad**, for over tusen år siden, samlet lærde bøker fra hele verden og oversatte dem. Der skrev al-Khwarizmi om regning med ukjente tall. Ordet **algebra** kommer fra tittelen på boka hans.`,
    `### Er alle muslimer like?
Laget møtte keeperen til Vik på kiosken i hallen. Han het Hassan. «Du er jo også muslim», sa Sindre. «Kjenner du Yusuf?»

«Vi er nesten to milliarder», sa Hassan. «Jeg har ikke rukket å hilse på alle.»`,
    { f: F.chat([["Hassan", "Vi er sjia. Dere er sunni?"], ["Yusuf", "Ja. Hva er forskjellen egentlig?"], ["Hassan", "Onkel sier det begynte med hvem som skulle lede etter Muhammed."], ["Yusuf", "Vi leser jo samme Koranen."], ["Hassan", "Og faster i samme måned. Og taper mot Nes."]]), t: "**Sunni** og **sjia** er de to største retningene i islam. Mellom åtte og ni av ti muslimer i verden er sunnier." },
    `Også i en og samme familie er folk ulike. Amina bruker **hijab**, et skjerf over håret. «Det er mellom meg og Gud», sier hun. Moren deres bruker det ikke, og hun mener at troen hennes er like sterk. En kusine bruker det bare i moskeen. Muslimer er heller ikke enige om hvor mye man må be, om musikk, eller om hva som er **halal**, tillatt, og **haram**, forbudt. Svinekjøtt og alkohol er haram, det er de fleste enige om.

Landet med flest muslimer ligger ikke i Midtøsten. Det er **Indonesia** i Asia.`,
    { feil: "Mange tror at alle arabere er muslimer, og at alle muslimer er arabere.", rett: "Millioner av arabere er kristne. Og de aller fleste muslimer er ikke arabere: De bor i land som Indonesia, Pakistan, India, Bangladesh, Tyrkia og Nigeria, og i Norge." },
    `### Et smil teller
Muhammed sa ifølge en hadith at ingen tror på ordentlig før han ønsker det samme for sin bror som for seg selv. En annen sier at det å smile til noen er en **sadaqa**, en frivillig gave. «Da har keeperen vår gitt bort mye», sa Yusuf om Ingrid. Hun smilte. Det ble én til.`,
    { visste: `Den første store moskeen i Norge som ble bygd for å være moské, åpnet i Oslo i 1995. Før det brukte folk leiligheter, gamle butikker og fabrikklokaler, og det gjør noen fortsatt. En moské trenger ikke å ha tårn. Den trenger et rent gulv og en retning.` }
  ], oppg: [
    { grad: 1, sp: `Hva heter det?\na) måltidet når sola har gått ned\nb) måltidet før det lysner\nc) festen når ramadan er over`, svar: `a) iftar b) suhur c) id al-fitr` },
    { grad: 2, sp: `Hvem må faste, og hvem slipper?\na) en frisk mann på 30\nb) ei jente på åtte\nc) en mann med høy feber\nd) en gravid kvinne`, svar: `a) Etter reglene skal han faste. b), c) og d) slipper. Voksne som blir friske, tar vanligvis igjen dagene senere.` },
    { grad: 3, sp: `Ramadan flytter seg elleve dager hvert år. Omtrent hvor mange år går det før ramadan er tilbake på samme tid av året? Bruk 365 dager.`, svar: `365 : 11 er litt over 33. Det går omtrent 33 år. En mann som har fastet i den mørkeste tida av året, får altså prøve den lyseste også.`, linjer: 2 },
    { grad: 4, sp: `Bodil stoppet treningen da sola gikk ned. En forelder klaget: «Skal vi ta hensyn til én når det er ni på laget?» Skriv to grunner for klagen og to grunner mot den. Hva ville du gjort?`, svar: `For: Treningstiden er kort, og reglene bør være like for alle. Mot: Pausen tok noen minutter og kostet lite, og det var viktig for Yusuf. De andre fikk noe igjen for det også. Du kan også finne en mellomting, for eksempel å legge drikkepausen til solnedgang de fire ukene.`, linjer: 6 },
    { grad: 5, sp: `Se på eksemplet om Tromsø. Finn en annen regel, fra skolen, hjemme eller et spill, som ikke passer i en uvanlig situasjon. Bruk de samme fem stegene.`, svar: `For eksempel: «Alle må ut i friminuttet.» Men hva når noen har brukket beinet? Hva er regelen til for: frisk luft og bevegelse. Løsning: sitte ute på en benk med en venn. Det viktige er steget der du spør hva regelen er til for.`, linjer: 6 }
  ] }
], sam: ["Muslimer tror på én Gud. De tror at **Muhammed** er den siste profeten, og at **Koranen** er Guds ord.", "**Hadith** er fortellinger om hva Muhammed sa og gjorde.", "De fem søylene er trosbekjennelsen, bønnen, almissen, fasten og pilegrimsreisen.", "**Ramadan** er fastemåneden. Den flytter seg omtrent elleve dager hvert år. Barn og syke trenger ikke å faste.", "**Id al-fitr** og **id al-adha** er de to store festene.", "Muslimer er forskjellige. De to største retningene er **sunni** og **sjia**.", "Spor om Reinert: Noen la merke til at han manglet, men sa ingenting."] };
return [kap4];
}];
}
