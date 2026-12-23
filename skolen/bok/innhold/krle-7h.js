/* KRLE 7, kapittel 8: forbilder og dilemmaer på Tautra. Eieren kom MED båten hit torsdag 3. juni. Avgjørelsen: steinen legges ikke ned før de har spurt. */
{
BOKER["krle-7"].mer = [...(BOKER["krle-7"].mer || []), () => {
const { PAA, skisse, S, FA, G, P, L, C, El, R, TX, TL, HAND, INK, fig, slump, mork, byste, portrett, dagskort, gaar, flokk, aas, snitt, skog, stein, pose, aapning, himmel, strek, kortrad, logg } = BOKER["krle-7"].v();
const bue = (x, y, k) => G(x, y, k, P("M-40 0V-70Q-40 -112 0 -124Q40 -112 40 -70V0H22V-66Q22 -92 0 -102Q-22 -92 -22 -66V0Z", "#a8a598") + P("M40 -70V0H22V-66Q22 -92 0 -102L0 -124Q40 -112 40 -70Z", "#87857a") + L("M-34 -20h8M-36 -46h9M-30 -84l8 6", "#ffffff66", 2.4));
const oya = () => himmel("#c4d3dc", "#f6dfc0") + strek(200, 58, 1.2) + strek(560, 40, .9) + aas(150, 40, "#8ba4b0", 23) + R(0, 146, 1000, 190, FA.fjord) + snitt(0, 152, 1000, 160, 90, 3, "#ffffff55") + P("M560 214Q700 168 1010 176V262Q760 262 560 214Z", "#93ab62") + skog(196, 860, 1000, 7, .5, 4) + bue(700, 214, .62) + bue(752, 212, .62) + P("M782 210V130L800 122L806 140L816 136V208Z", "#a8a598") + P("M-10 300L-10 344H1010V330L620 222L560 214Z", "#b9ab88") + P("M-10 292L560 212L640 226L1010 346H-10Z", "#c9bc98") + L("M-10 300L560 216M60 340L590 222", "#8f8467", 4, 'stroke-dasharray="3 26"') + flokk(180, 300, .74, ["jorid", ["vy", { baerer: 1 }], "wiktor", "hawra", "brage", "hallvard"], 58) + L("M420 60q10 -12 20 0q10 -12 20 0M470 86q8 -10 16 0q8 -10 16 0M360 96q8 -10 16 0q8 -10 16 0", S, 3);
const trapp8 = () => { const l = ["Gir, men er sur for det", "Gir for lite, men er vennlig", "Gir nok, når noen ber om det", "Gir før noen ber om det", "Vet ikke hvem som får", "Den som får, vet ikke hvem som gir", "Ingen av dem vet hvem den andre er", "Hjelper noen til å klare seg selv"], h = 44; return fig(780, l.length * h + 8, l.map((t, j) => { const i = 7 - j, x = 40 + i * 38, y = 4 + j * 0; return G(x, 4 + (7 - i) * h, 1, R(0, 0, 780 - x - 4, h - 4, ["#e9dec4", "#ddd6bd", "#cfd3b5", "#bccba6", "#9dbb93", "#74a088", "#4c7f78", FA.djup][i], 4, 2) + TX(24, 27, i + 1, { s: 20, v: 800, f: i > 4 ? "#fff" : FA.rust }) + TX(50, 26, l[i], { a: "start", s: 17.5, v: i === 7 ? 800 : 600, f: i > 4 ? "#fff" : S })); }).join(""), { maks: 620, alt: "Trappa til Maimonides, nedenfra og opp: " + l.map((t, i) => `${i + 1}. ${t}`).join(". ") }); };
const kjede = () => fig(780, 206, L("M96 70H690", FA.oker, 5, 'stroke-dasharray="2 12"') + [["Bergprekenen", "ca. år 30", "«Elsk fiendene deres.»", FA.rust, P("M-26 14L-8 -18L4 0L14 -12L30 14Z", "#fff")], ["Tolstoj", "Russland, 1894", "leser den bokstavelig", FA.plomme, P("M-18 -18H18V18H-18Z", "#fff", 0) + L("M-10 -8H10M-10 0H10M-10 8H4", S, 3)], ["Gandhi", "India, 1930", "marsjerer til havet", FA.mose, L("M-20 14Q-10 4 0 14T20 14", "#fff", 5) + P("M-14 4L0 -18L14 4Z", "#fff")], ["King", "USA, 1963", "«Jeg har en drøm.»", FA.djup, P("M-20 -16H20V8H2L-8 20V8H-20Z", "#fff")]].map(([n, a, t, f, i], j) => { const x = 100 + j * 194; return C(x, 70, 44, f, 2.4) + G(x, 70, 1.1, i) + TX(x, 142, n, { s: 20, v: 800, f: PAA(f) }) + TX(x, 164, a, { s: 15.5, v: 600, f: INK }) + TX(x, 188, t, { s: 15.5, v: 500, f: INK }); }).join(""), { maks: 700, alt: "En kjede av ideer: Bergprekenen, ca. år 30: Elsk fiendene deres. Tolstoj, Russland, 1894, leser den bokstavelig. Gandhi, India, 1930, marsjerer til havet. King, USA, 1963: Jeg har en drøm." });
const veier = () => kortrad([
  { t: ["Plikten"], l: ["Hva har jeg lovet?", "Hvilken regel gjelder?"], i: P("M-30 26V-14Q-30 -34 0 -34Q30 -34 30 -14V26Z", "#a9aea6", 2.4) + L("M-16 -14H16M-16 -2H16M-16 10H8", S, 3.4) },
  { t: ["Følgene"], l: ["Hva skjer etterpå,", "og med hvem?"], tf: FA.rust, i: `<g fill="none" stroke="${FA.fjord}" stroke-width="4"><ellipse cx="0" cy="8" rx="14" ry="6"/><ellipse cx="0" cy="8" rx="32" ry="13"/><ellipse cx="0" cy="8" rx="52" ry="20"/></g>` + El(0, -22, 12, 9, "#8b958f", 2) + L("M0 -10V2", S, 2.4, 'stroke-dasharray="3 5"') },
  { t: ["Hvem jeg vil være"], l: ["Hva ville et modig og", "ærlig menneske gjort?"], tf: FA.mose, i: El(0, -6, 26, 32, "#dfeef2", 2.6) + L("M0 26V38M-14 38H14", S, 5) + G(0, 12, .25, byste("vy")) },
  { t: ["Den som trenger meg"], l: ["Hvem står foran meg,", "og hva trenger hen nå?"], tf: FA.plomme, i: P("M-48 -4H-20L-4 6Q4 10 0 16L-16 14L-24 20H-48Z", "#e9bf9d", 2.2) + P("M48 10H22L6 0Q-2 -6 4 -12L20 -8L28 -14H48Z", "#a8714c", 2.2) }
], { w: 236, h: 178, kol: 2, maks: 440, midt: .5 });

const kap8 = { navn: "Fire veier", f: aapning(8, oya(), "En lang vei på en smal fylling ut til øya Tautra. På øya står ruiner av et gammelt kloster. Lag 4 går på veien, og Vy bærer posen."), laer: [
  "fortelle om etiske ideer hos minst fire forbilder",
  "forklare hva ikkevold og sivil ulydighet er",
  "se på et dilemma fra fire sider",
  "begrunne et vanskelig valg og ta uenighet på alvor"
], inn: [
  { les: "Loggbok for lag 4, dag 8", av: "Skrevet av Hallvard", f: dagskort("hallvard", 8, "mandag 14. juni", "11 km å gå", "Skyer, vindstille", ["Hva er rett å gjøre når", "begge deler er riktig?"]), tekst: `Jeg skriver kort.

Vi kom til Tautra klokka fem. Det er en øy. Man går ut på en vei med fjord på begge sider.

Her bor det nonner. De synger sju ganger om dagen. Wiktor gikk inn og hørte på. Jeg satt på muren til det gamle klosteret. Det ble bygd i 1207, og nå er det gress i det.

Damen på kafeen husket en rød anorakk. «Hun kom med båten», sa hun.

«*Dro* med båten, mener du», sa Jorid.

Damen så på Jorid. «Jeg mener det jeg sier.»

I kveld skal vi bestemme oss. Jeg tror jeg vet hva jeg mener. Jeg må bare finne ut hvordan jeg skal si det.` }
], del: [
  { navn: "Beina mine ba", ferd: ["kr7-etiskeideer"], antall: [1, 2, 2, 1, 1], inn: [
    `De hadde gått 88 kilometer. Under middagen spurte Stian: «Hvem ville dere helst gått sammen med i morgen, hvis dere kunne velge hvem som helst som har levd?»

Et **forbilde** er en du ser opp til og vil lære av. Her er svarene fra lag 4. Noen av dem handlet om å gå.

### Jorid: Gandhi
«Fordi han gikk *for* noe», sa Jorid. India var styrt av Storbritannia, og britene hadde skatt på salt. Det var forbudt å lage sitt eget. I mars 1930 begynte **Mohandas Gandhi** å gå mot havet med 78 følgesvenner. De gikk 385 kilometer på 24 dager. Tusener sluttet seg til. Da de kom fram, tok han opp en neve salt fra stranda og brøt loven mens alle så på.

Å bryte en urettferdig lov åpent og fredelig, og ta straffen, kalles **sivil ulydighet**. Gandhi var hindu og bygde på *ahimsa*, å ikke skade. Han brukte ordet **satyagraha**, å holde fast ved sannheten. Ved siden av ham sto **Abdul Ghaffar Khan**, en muslimsk leder som samlet en stor bevegelse der alle måtte love å aldri bruke vold. **Ikkevold** er ikke å gi opp. Det er å kjempe uten å skade.

### Wiktor: King
**Martin Luther King jr.** var baptistprest i USA. Svarte mennesker ble holdt utenfor skoler, busser og valg. I 1963 holdt han talen om drømmen: at barna hans ikke skulle bli dømt etter hudfargen, men etter hvem de var. To år senere gikk han og mange tusen andre 87 kilometer for retten til å stemme. En av dem som gikk, var rabbineren **Abraham Joshua Heschel**. Etterpå sa han at det kjentes som om beina hans ba.

«Den er fin», sa Wiktor. «Beina mine har mest sagt au.»`,
    { f: kjede(), t: "En idé på reise. Forfatteren Lev Tolstoj leste Bergprekenen og skrev om å aldri svare med vold. Gandhi leste Tolstoj, og King leste Gandhi." },
    `### Hawra: Muhammed og Maimonides
«Jeg får ikke lov til å velge én», sa Hawra, «så jeg tar to.» Mange muslimer lærer at **Muhammed** i en av de siste talene sine sa at ingen er bedre enn andre på grunn av folk eller hudfarge. Det som teller, er hvordan du lever.

**Maimonides** var jødisk lege og lærer på 1100-tallet. Han lurte på hvordan man kan gi uten at den som får, føler seg liten. Svaret hans var en trapp.`,
    { f: trapp8(), t: "Maimonides' trapp, lest nedenfra. **Hvorfor er trinn 7 høyere enn trinn 4?**" },
    `### Vy: Buddha
Buddha ble spurt om verden er evig. Da fortalte han om en mann som ble truffet av en giftpil. Mannen ville ikke la legen dra den ut før han visste hvem som hadde skutt, hva slags bue det var, og hvilken fugl fjærene kom fra. «Han kommer til å dø før han får vite det», sa Buddha. Begynn med det som hjelper.

### Brage: Kristian Horn
Botanikeren **Kristian Horn** startet Human-Etisk Forbund i 1956. Han mente at mennesker kan ha en sterk moral uten å bygge den på en gud, og at de som ikke er religiøse, også trenger seremonier når barna blir store og når noen dør. «Og så kunne han navnet på alle blomstene», sa Brage.`,
    { tab: [["Forbilde", "En idé", "Hva hen gjorde"], ["Jesus", "Det du gjør mot en av de minste, gjør du mot meg.", "Spiste med folk andre holdt seg unna."], ["Guru Nanak", "Ingen er høyere eller lavere for Gud.", "Startet måltider der alle sitter på gulvet."], ["Frans av Assisi", "Den som eier lite, er fri.", "Ga fra seg rikdommen og levde med de fattige."], ["Abdul Ghaffar Khan", "Tålmodighet er et våpen.", "Samlet en hær uten våpen."], ["Kristian Horn", "Moral trenger ikke en gud.", "Startet Human-Etisk Forbund."]], t: "Flere å gå sammen med. Om Jesus og Guru Nanak har vi mest det tilhengerne fortalte. Talen til King kan du høre i opptak." },
    `Hallvard svarte ikke på spørsmålet. Han sa at han gjerne ville gå sammen med dem han alt gikk sammen med.`,
    { feil: "«Et forbilde gjør aldri noe galt.»", rett: "Alle gjør feil. Som ung advokat i Sør-Afrika skrev Gandhi nedsettende om svarte afrikanere. Vi kan lære av det gode og kritisere det gale hos det samme mennesket." }
  ], oppg: [
    { grad: 2, sp: "Omtrent hvor langt gikk Gandhi og følgesvennene hver dag? Sammenlign med lag 4, som går omtrent 11 kilometer om dagen.", linjer: 2, svar: "385 : 24 er omtrent 16 kilometer om dagen. Det er omtrent 5 kilometer mer enn lag 4." },
    { grad: 3, sp: "Hvilket trinn i trappa til Maimonides?\na) Du legger penger i en bøsse, og ingen vet hvem som gir, eller hvem som får.\nb) Du lærer naboen å reparere sykler, så hen kan tjene egne penger.\nc) Du gir en jakke med en gang noen spør.", svar: "a) Trinn 7 b) Trinn 8 c) Trinn 3" },
    { grad: 4, sp: "Hva er forskjellen på å bryte en lov i skjul fordi du vil slippe unna, og sivil ulydighet?", linjer: 4, svar: "Eksempel: I sivil ulydighet bryter du loven åpent, uten vold, og du tar straffen. Du gjør det fordi du mener at loven er urettferdig og vil endre den for alle. Den som gjør det i skjul, gjør det mest for seg selv." },
    { grad: 5, sp: "Hvem ville *du* gått sammen med? Velg et forbilde, ditt eget eller et fra teksten. Skriv hvilken idé du liker, hva hen gjorde, og én ting du ville vært uenig i eller spurt om.", linjer: 7, svar: "Eksempel: Jeg ville gått med Abdul Ghaffar Khan. Jeg liker at han holdt på ikkevold selv om de andre hadde våpen. Jeg ville spurt om han noen gang tvilte, og hva han gjorde da noen han var glad i, ble slått." }
  ] },
  { navn: "Det er ikke vår", ferd: ["kr7-dilemmaer"], antall: [1, 2, 1, 1, 1], inn: [
    `Et **dilemma** er et valg der gode grunner står mot hverandre. Å velge mellom å mobbe og å la være er ikke et dilemma. Å velge mellom å holde et løfte og å hjelpe en venn som er i fare, er det.

### Fire veier inn
Når du står fast, kan du gå rundt valget og se på det fra fire sider.`,
    { f: veier(), t: "Fire veier inn i et dilemma. De peker ofte samme vei. Når de ikke gjør det, er valget vanskelig." },
    { eks: "En venn har skrevet i dagboka si at hun ikke orker mer. Du så det ved et uhell, og hun får deg til å love å ikke si det til noen. Hva gjør du?", los: ["**Plikten:** Du har lovet. Et løfte skal holdes. Men du har også en plikt til å hjelpe den som er i fare.", "**Følgene:** Sier du fra, kan hun bli sint. Sier du ikke fra, kan hun bli skadet.", "**Hvem jeg vil være:** En trofast venn er en som hjelper på ordentlig, også når det koster.", "**Den som trenger meg:** Hun er redd og alene nå.", "Nesten alle veiene peker mot å si det til en trygg voksen. Når noen er i fare, går det foran løftet. Du skal ikke bære det alene, og du kan også ringe 116 111."] },
    `Religioner bruker alle de fire veiene. «Du skal ikke stjele» er en plikt. «Det du sår, skal du høste» handler om følger. Fortellingen om den **barmhjertige samaritan** handler om mannen som lå i veikanten. To gikk forbi, og den tredje, som ingen ventet noe av, stoppet.

### Sporet som deler seg
En trikk uten bremser er på vei mot fem mennesker. Du kan dra i en spak, så den svinger inn på et annet spor. Der står det én. Hva gjør du?`,
    { f: F.bilde("trikk", { navn: true, anim: false, maks: 430 }), t: "Trikkeproblemet er et tankeeksperiment, ikke noe du kommer til å oppleve. Følgene sier fem mot én. Plikten sier at du ikke skal skade noen. Folk svarer ulikt." },
    `### På muren
Etter kveldsmaten satt lag 4 på muren til det gamle klosteret med posen imellom seg. I morgen skulle de til Nidaros. Nå måtte de velge.`,
    { tab: [["Vei", "For å legge den i Nidaros", "For å vente"], ["Plikten", "Vi har sagt at vi skal bære den fram.", "Det du finner, skal til eieren."], ["Følgene", "Kanskje blir hun glad for at noen fullførte.", "Kanskje angrer hun. Da er det for sent."], ["Hvem vi vil være", "Folk som gjør ferdig det de begynner på.", "Folk som spør først."], ["Den som trenger oss", "Hun fikk vondt og kom ikke lenger.", "Vi vet ikke hva hun trenger."]], t: "Jorid skrev tabellen. Hun ble overrasket over at begge spaltene ble like lange." },
    `«Uavgjort», sa Jorid. «Da må vi stemme.»

«Vi kan ikke stemme over noe som ikke er vårt», sa Hallvard.

Alle så på ham.

«Det er ikke vår», sa han. «Jeg har tenkt på det siden gapahuken. Dere spør hva som er *rett å gjøre med steinen*. Men det er ikke den som er i trøbbel. Den er en stein.» Han dro pusten. «Det er en som har mistet noe. Vi skal bare holde den for henne.»

Ingen sa noe. Et sted bak dem begynte nonnene å synge.

«Hva gjør vi hvis vi ikke finner henne?» spurte Jorid. Hun sa det ikke for å vinne.

«Da spør vi flere», sa Hallvard.

De ble enige om dette: *Vi tar den med til Nidaros, for vi skal jo dit. Vi legger den ikke ned før vi har spurt.*

«Det står at den skal helt fram», sa Vy. Hun holdt lappen mot lyset. «Men det står ikke hvor *fram* er.»`,
    { f: skisse(8) },
    { regel: "1. Hva er det egentlig vi skal velge mellom?\n2. Hvem angår det? Har vi spurt dem?\n3. Hva sier de fire veiene?\n4. Hva velger vi, og hvorfor?\n5. Hva gjør vi hvis vi tok feil?", navn: "Når valget er vanskelig" },
    { snakk: "Lag 4 løste ikke dilemmaet. De oppdaget at de hadde stilt feil spørsmål.\n\na) Hva var det gamle spørsmålet, og hva var det nye?\n\nb) Har dere selv kranglet om noe der den det gjaldt, ikke ble spurt?", navn: "Feil spørsmål" },
    { feil: "«I et dilemma er alle svar like gode.»", rett: "Det kan finnes flere gode svar, men det finnes også dårlige. Et svar som skader noen uten grunn, eller som ikke tar med den det gjelder, er dårligere enn et som gjør det." }
  ], oppg: [
    { grad: 1, sp: "Er dette et dilemma?\na) Skal jeg slå lillebroren min eller la være?\nb) Skal jeg holde på hemmeligheten til en venn, eller fortelle den fordi jeg er redd for ham?\nc) Skal jeg ha blå eller grønne sokker?", svar: "a) nei b) ja c) nei" },
    { grad: 3, sp: "Se på tabellen til Jorid. Hvilken av de åtte grunnene synes du er sterkest, og hvilken er svakest? Forklar.", linjer: 4, svar: "Eksempel: Sterkest er «Kanskje angrer hun. Da er det for sent», for det kan ikke gjøres om. Svakest er «Vi har sagt at vi skal bære den fram», for de lovet det bare til hverandre, ikke til eieren." },
    { grad: 4, sp: "Klassen skal på tur, og én elev har ikke råd til å være med. Læreren vet det, men eleven vil ikke at noen andre skal vite det. Bruk de fire veiene, og kom fram til hva læreren bør gjøre.", linjer: 5, svar: "Eksempel: Plikten: Læreren må holde det for seg selv, og skolen må la alle være med. Følgene: Hvis det blir sagt høyt, blir eleven flau. Hvis ingen gjør noe, blir hen hjemme. Hvem jeg vil være: en som ordner det stille. Den som trenger meg: eleven, som vil være med uten å bli lagt merke til. Læreren kan sørge for at turen blir gratis for alle." },
    { grad: 5, sp: "Var Hallvards løsning best, eller finnes det en bedre? Skriv den sterkeste innvendingen du kan finne mot ham, og svar på den.", linjer: 5, svar: "Eksempel: En innvending er at hun kanskje aldri blir funnet, og da blir steinen liggende i en sekk i Trondheim uten at noe er gjort ferdig. Hallvard kunne svart at de alltid kan legge den ned senere, men at de ikke kan gjøre om på det hvis de gjør feil. Derfor er det bedre å vente." }
  ] }
], sam: [
  "Gandhi, King og Abdul Ghaffar Khan kjempet mot urett med ikkevold. Også forbilder kan gjøre feil.",
  "Maimonides' trapp viser at det betyr noe *hvordan* vi gir. Øverst står det å hjelpe noen til å klare seg selv.",
  "Et dilemma er et valg der gode grunner står mot hverandre. Se på plikten, følgene, hvem du vil være, og den som trenger deg.",
  "Før du velger på vegne av noen, bør du spørre dem."
], samf: logg(8, "21 → 10 km", ["Vi legger den ikke ned før vi har spurt.", "Damen på kafeen: «Hun KOM med båten.»", "Alle fire tallene er steder hun har sovet.", "Hvor er «helt fram»?"], 440) };
return [kap8]; }];
}
