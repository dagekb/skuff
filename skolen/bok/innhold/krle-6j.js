/* KRLE 6, kapittel 10: store spørsmål, klima og løsningen på parsell 13. Vannet: 260 l i døgnet fra 20. juli, 2780 l igjen fredag 7. august om kvelden.
   Fem personer har vannet, uten å vite om hverandre: Halima, Marisol, Harleen, Berit og Kåre. På parsell 13 vokser svedjerug.
   Den ekte historien: Per Martin Tvengsberg fant ti korn på Finnskogen i 1970-årene, og sju spirte.
   Hadithene er fra Bukhari (den tørste hunden 2363, venstre og høyre hånd 660). Fosen: Høyesterett 11. oktober 2021, avtaler i 2023 og 2024. */
{
BOKER["krle-6"].mer = [...(BOKER["krle-6"].mer || []), () => {
const { notat, S, FA, HAND, G, P, L, C, E, R, TX, TL, toning, fig, scene, slump, mork, kropp, byste, portrett, muren, hage, kortrad, sti, sky, blad, tank, tuster, rug, botte, kanne, brakka, tre, SPOR } = BOKER["krle-6"].v();
const natt = () => { const r = slump(31); return scene(1000, 360, toning(1000, 260, "#131c36", "#33476e") + [...Array(120)].map(() => { const x = r() * 1000, y = r() * 210; return C(Math.round(x), Math.round(y), +(.8 + r() * 1.6).toFixed(1), "#fdf6d8"); }).join("") + P("M0 60Q260 10 480 80T1000 40V90Q760 120 520 124T0 116Z", "#8fa0c8", 0, S, 'opacity=".16"') + L("M700 40L772 74", "#fdf6d8", 3) + C(700, 40, 3.4, "#fff") + muren(0, 206, 1000, 60, 12).replace(/opacity="[^"]*"/g, "") + R(0, 0, 0, 0, "none") + R(0, 262, 1000, 98, "#4c5a3e") + P("M150 286H850L890 344H110Z", "#5d3f54") + L("M140 300H860M122 328H878", "#b9923f", 3)
  + [["harleen", 250], ["eskil", 410], ["thivya", 570], ["luwam", 730]].map(([n, x]) => G(x, 270, .72, byste(n, { munn: "o" }))).join("") + R(0, 0, 1000, 360, "#131c36", 0, 0, S, 0).replace("/>", ' opacity=".22"/>'), { alt: "Fire barn sitter på et teppe ved muren om natta og ser opp mot stjernehimmelen. Et stjerneskudd faller." }); };
// Tre måter å dele 60 liter på
const deling = () => { const rad = [["Likt", [20, 20, 20]], ["Etter behov", [30, 25, 5]], ["Etter innsats", [10, 15, 35]]], f = ["#b65a3c", "#3f7f9f", "#4f7f3f"]; return fig(860, 300, ["Nok (salat)", "Asmerom (hvitløk)", "Kåre (vannet mest i vår)"].map((t, i) => TX(300 + i * 200, 24, t, { s: 17, v: 700, f: "var(--ink)" })).join("") + rad.map(([navn, l], j) => { const y = 112 + j * 88; return TX(10, y - 24, navn, { a: "start", s: 20, v: 800, f: "var(--ink)" }) + l.map((n, i) => { const x = 300 + i * 200, h = 56 * n / 40; return P(`M${x - 34} ${y - 62}H${x + 34}L${x + 27} ${y}H${x - 27}Z`, "#e6ebec", 2) + P(`M${x - 27 - 7 * h / 62} ${y - h}H${x + 27 + 7 * h / 62}L${x + 26} ${y - 1}H${x - 26}Z`, FA.vann) + TX(x + 48, y - 20, n + " l", { a: "start", s: 19, v: 800, f: "var(--ink)" }); }).join("") + (j < 2 ? L(`M4 ${y + 14}H856`, "#cfc4a8", 2) : ""); }).join(""), { maks: 720, alt: "Tre måter å dele 60 liter på. Likt: 20 liter til hver. Etter behov: Nok 30, Asmerom 25, Kåre 5. Etter innsats: Nok 10, Asmerom 15, Kåre 35." }); };
const regn = () => scene(1000, 350, toning(1000, 190, "#7d8f9c", "#c3cdcd") + [[120, 52, 1.5], [360, 42, 1.8], [640, 50, 1.6], [880, 44, 1.7]].map(q => sky(...q, "#8f9ba5", 1)).join("") + muren(0, 134, 1000, 76, 5) + R(0, 208, 1000, 142, "#7f9f66") + E(500, 330, 330, 16, "#9fb7bf") + E(180, 322, 90, 8, "#9fb7bf") + E(860, 326, 100, 9, "#9fb7bf")
  + G(150, 338, 1.1, kropp("kaare", { v: [-150, -166], h: [150, 166], ny: { munn: "ler" } })) + G(300, 340, 1.1, kropp("luwam", { v: [150, 160], h: [150, 160] })) + G(420, 342, 1.14, kropp("nok", { v: [14, 8], h: [120, 150] })) + G(560, 342, 1.1, kropp("eskil", { v: [140, 160], h: [140, 160], bukse: "#3f5170" })) + G(700, 342, 1.14, kropp("halima", { v: [16, 60], h: [16, 60] })) + G(850, 342, 1.16, kropp("asmerom", { v: [130, 160], h: [14, 8] })) + (r => [...Array(150)].map(() => { const x = Math.round(r() * 1000), y = Math.round(r() * 330); return L(`M${x} ${y}l-5 18`, "#e4f1f6", 2, 'opacity=".75"'); }).join(""))(slump(3)), { alt: "Det pøsregner i hagen. Kåre, Luwam, Nok, Eskil, Halima og Asmerom står ute med armene i været og blir våte." });
const fem = () => scene(1000, 360, toning(1000, 200, "#bcd9e6", "#f1ecd2") + sky(200, 54, 1.1) + sky(800, 46, 1) + muren(0, 128, 1000, 84, 10) + R(0, 210, 1000, 150, "#9dbb7a") + P("M230 268H770L840 352H160Z", "#443a33") + [...Array(27)].map((_, i) => tuster(236 + (i % 9) * 66 + Math.floor(i / 9) * -12 + (Math.floor(i / 9) === 1 ? 20 : 0), 292 + Math.floor(i / 9) * 26, 1.1 + Math.floor(i / 9) * .16, i % 2 ? "#6fb052" : "#82c062")).join("")
  + [["halima", 90, { v: [14, 8], h: [16, 40] }], ["marisol", 200, { v: [14, 8], h: [40, 110], bukse: "#6d7f92" }], ["harleen", 806, { v: [30, 90], h: [14, 8], bukse: "#7a3b2a" }], ["berit", 900, { v: [40, 120], h: [14, 8] }]].map(([n, x, o]) => G(x, 300, 1.02, kropp(n, o))).join("") + G(500, 262, 1, kropp("kaare", { v: [14, 8], h: [60, 150], ny: { munn: "o" } })) + G(56, 326, .8, botte(0, 0, 1)) + G(958, 330, .8, kanne(0, 0, 1)), { alt: "Halima, Marisol, Kåre, Harleen og Berit står rundt parsell 13 og ser på hverandre. Bedet er fullt av grønne tuster." });
const aaker = () => scene(1000, 430, toning(1000, 260, "#a9d3e8", "#f8edc6") + sky(150, 60, 1.1) + sky(560, 48, .9) + C(880, 70, 32, "#f6cf5a") + muren(0, 236, 1000, 70, 15) + R(0, 304, 1000, 126, "#9dbb7a") + P("M322 334H1000V416H306Z", "#5a4232") + [...Array(34)].map((_, i) => rug(322 + i * 19 + (i % 3) * 5, 352 + (i % 4) * 9, 1.12 + (i % 5) * .04, i % 3 ? "#d3ab52" : "#c69a40")).join("") + G(150, 418, 1.24, kropp("oddvar", { v: [14, 8], h: [90, 160], bukse: "#54606b" })) + L("M122 300L104 418M96 300H128", "#6a6f72", 6) + G(264, 422, 1.12, kropp("eskil", { v: [14, 8], h: [100, 170], bukse: "#3f5170" })) + [...Array(8)].map((_, i) => rug(350 + i * 84, 408, 1.24, "#dcb860")).join(""), { alt: "Oddvar med krykke og Eskil står foran en åker med gul rug som er mye høyere enn dem." });

const kap = { navn: "Regnet", f: hage({ tid: "regn", vis: [13] }), inn: [
  `Fredag 7. august leste Eskil av tanken for siste gang den kvelden: 2780 liter. Han regnet. Nitten døgn med 260 liter. Det stemte på literen, akkurat som alle de andre dagene.

«Ti døgn til», sa han. «Så er det nesten tomt.»

Det var for varmt til å sove inne. Harleen, Thivya, Luwam og Eskil hadde fått lov til å ligge på teppet ved muren til klokka elleve. Janne satt på trappa med en bok hun ikke leste i.

Over byen var det stjerner. Et stjerneskudd falt, og ingen rakk å peke.

«Tror dere Oddvar er død?» spurte Luwam.

Ingen svarte på en stund.`,
  { f: natt(), t: "Natta før lørdag 8. august." }
], laer: ["å skille mellom spørsmål vi kan undersøke, begrunne eller tro noe om", "hvordan religioner og livssyn tenker om lidelse og rettferdighet", "hvorfor ulike tradisjoner vil ta vare på jorda", "å vurdere hvorfor noen gjør noe godt"], del: [
  { navn: "Spørsmål på et teppe", ferd: ["kr6-sporsmaal"], km: "KM14605", antall: [2, 2, 2, 2, 2], inn: [
    `Et **eksistensielt spørsmål** handler om det å være til. Hvorfor er vi her? Hva skjer når vi dør? Hvorfor har noen det så vondt? Du kan ikke slå opp svaret, men du kan tenke godt sammen med andre.

Eskil tok fram hageboka og en lommelykt. «Vi kan sortere dem», sa han.`,
    { f: kortrad([{ t: "Undersøke", i: C(-6, -6, 20, "none", 7, "#2f7391") + L("M9 9L28 28", "#2f7391", 9), u: ["Hvor mange mangler", "rent vann?", "Tell, mål, spør."] }, { t: "Begrunne", i: L("M0 -34V26M-34 -22H34", "#7d5434", 6) + P("M-50 -2Q-34 18 -18 -2Z", "#b65a3c") + P("M18 -2Q34 18 50 -2Z", "#b65a3c") + L("M-34 -22L-48 -2M-34 -22L-20 -2M34 -22L20 -2M34 -22L48 -2", "#7d5434", 2.4), u: ["Er det rett å bruke", "vann på gress?", "Gi grunner, og lytt."] }, { t: "Tro", i: [0, 1, 2, 3, 4].map(i => `<g transform="rotate(${i * 72})">` + P("M0 -36L10 -12L0 0L-10 -12Z", "#e0a52e") + "</g>").join(""), u: ["Møtes vi igjen", "etter døden?", "Fortell og spør."] }], { w: 250, h: 226, midt: .43, maks: 700 }), t: "Tre slags spørsmål. Mye krangel kommer av at folk blander dem." },
    `### Hvorfor finnes det lidelse?
«Hvis Gud er god», sa Eskil, «hvorfor lar han folk falle og knekke noe og ligge alene?»

«Pappa gikk gjennom en ørken i ni dager», sa Luwam. «Han sier at det var der han lærte å be på ordentlig. Onkelen min gikk ved siden av ham. Han sluttet å be, og han har ikke begynt igjen.»

«Hvem av dem har rett?» spurte Thivya.

«De ringer hverandre hver søndag», sa Luwam.`,
    { tab: [["Livssyn", "Slik svarer mange"], ["Kristendom", "Vi vet ikke hvorfor. Men Gud lider sammen med oss, slik Jesus gjorde."], ["Islam", "Livet er en prøve. Gud er med den som er tålmodig."], ["Jødedom", "Det er lov å spørre Gud og å være sint på ham. I Bibelen gjør Job det."], ["Hinduisme", "Handlinger har følger, også fra liv til liv. Vi skal likevel hjelpe."], ["Buddhisme", "Lidelse hører livet til. Den kan bli mindre når vi slutter å klamre oss til ting."], ["Humanisme", "Ingen har ment det. Naturen er som den er, og mennesker gjør feil. Derfor må vi hjelpe hverandre."]], t: "Seks svar. Legg merke til hva nesten alle er enige om at vi skal *gjøre*." },
    `### Hvem får mest?
**Levekår** er måten folk har det på: mat, vann, helse, skole og trygghet. Omtrent én av ti mennesker i verden lever i **ekstrem fattigdom** (2025). Det er langt færre enn for femti år siden. Men omtrent én av fire mangler trygt drikkevann hjemme (WHO og UNICEF, 2025).

I hagen hadde de delt vannet *likt*. Det er én måte å være rettferdig på. Man kan også dele etter **behov**, så den som trenger mest, får mest. Eller man kan dele etter *innsats*, så den som har gjort mest, får mest.`,
    { f: deling(), t: "Seksti liter delt på tre måter. Salat tåler tørke dårlig. **Hvem ville klaget i hver rad?**" },
    { eks: "«Hagen bør dele vannet etter behov.» Er det en god mening?", los: ["**Finn en begrunnelse.** Salaten dør uten vann, og hvitløken klarer seg. Da er det sløsing å gi likt.", "**Finn en innvending.** Hvem bestemmer hva noen trenger? Alle kan si at de trenger mest.", "**Prøv et eksempel.** I en familie får babyen mat først. I en kø får den første gå først.", "**Bestem deg.** «Jeg er enig, men bare hvis vi blir enige på forhånd om hva hver plante trenger.»"], navn: "Fra mening til argument" },
    { regel: "Det finnes ikke alltid én fasit. Men noen svar er bedre enn andre: De har en **begrunnelse**, de tåler en **innvending**, og de tar hensyn til dem det gjelder.", navn: "Når det ikke finnes fasit" },
    `Klokka var fem på elleve. «Jeg vet ikke om han er død», sa Harleen til Luwam. «Men jeg vet at vi tenker på ham. Det gjør vi i hvert fall.»

Store spørsmål kan bli tunge om natta. Da er det fint å si dem høyt til noen. En voksen du stoler på, vil gjerne høre dem. Du kan også ringe 116 111.`,
    { tenk: "Luwam sier at faren og onkelen ringer hverandre hver søndag. Hvorfor svarer hun det da Thivya spør hvem som har rett?", svar: "Eksempel: Fordi det ikke er det viktigste. De har opplevd det samme og trodd ulikt etterpå, men de er fortsatt brødre og bryr seg om hverandre." }
  ], oppg: [
    { grad: 1, sp: "Undersøke, begrunne eller tro?\na) Hvor mye regnet det i juli?\nb) Bør naboer hjelpe hverandre?\nc) Har mennesker en sjel?", svar: "a) undersøke b) begrunne c) tro" },
    { grad: 2, sp: "Hvem får mest når man deler\na) etter behov?\nb) etter innsats?\nc) likt?", svar: "a) den som trenger mest b) den som har gjort mest c) ingen, alle får det samme" },
    { grad: 3, sp: "Velg den rettferdige måten å dele på i hvert tilfelle, og begrunn: a) sju pizzastykker på sju venner, b) plaster etter et fall, c) premien i en tegnekonkurranse.", linjer: 4, svar: "Eksempel: a) Likt, for alle er like sultne. b) Behov, for bare den som blør, trenger det. c) Innsats, for den som har laget den beste tegningen, skal vinne. Du kan velge annerledes hvis du har en god grunn. Kanskje har ett av de sju barna ikke spist siden frokost." },
    { grad: 4, sp: "Velg to av svarene i tabellen om lidelse. Hva kan hvert av dem gi en som har det vondt? Kan det også såre?", linjer: 5, svar: "Eksempel: «Gud lider sammen med oss» kan gjøre at man ikke føler seg alene, men en som ikke tror, får lite ut av det. «Ingen har ment det» kan gi trøst fordi det ikke er en straff, men det kan også føles tomt." },
    { grad: 5, sp: "Skriv et stort spørsmål du har lurt på. Skriv to ulike svar med begrunnelse, og én innvending mot hvert.", linjer: 7, svar: "Eksempel: Er det mulig å være helt snill? Ja, for man kan alltid prøve. Innvending: Å prøve er ikke det samme som å klare det. Nei, for noen ganger må man velge hvem man skal hjelpe. Innvending: Da er man kanskje så snill som det går an." }
  ] },
  { navn: "Åtte grunner til å bry seg", ferd: ["kr6-klima"], km: "KM14605", antall: [2, 2, 2, 2, 2], inn: [
    `Lørdag 8. august klokka 14.20 falt det en dråpe på hånda til Nok.

Hun så på den. Så falt det én til.`,
    { f: regn(), t: "47 døgn uten regn, og så 38 millimeter på én ettermiddag." },
    `Da det sluttet, var det dammer i alle gangene, og bønnene til Kåre lå flatt. «Først for lite og så for mye», sa han og tømte ut skoen.

### Det vi vet
Én tørr sommer er vær. **Klima** er hvordan været er over mange år. Kloden er mer enn én grad varmere enn for 150 år siden, og mennesker er hovedårsaken. Når vi brenner olje, kull og gass, slipper vi ut CO₂, som holder på varmen. Da blir det oftere hetebølger og kraftig regn mange steder i verden. Det er **fakta**.

Hva vi *bør* gjøre, er et spørsmål om **verdier**. Der hjelper det å kunne gi grunner, og de kan komme fra mange steder.`,
    { tab: [["Hvem?", "Hva sier tradisjonen?"], ["Kåre og Marisol, kristne", "Gud ga mennesket hagen for å dyrke og passe på den. Det heter **forvalteransvar**. Paven skrev et brev om dette i 2015, *Laudato si'*."], ["Ruth, jøde", "*Bal tashchit*: Du skal ikke ødelegge uten grunn. Trærne har sin egen nyttårsdag, *tu bisjvat*."], ["Halima, muslim", "Mennesket er **khalifa**, Guds forvalter på jorda. Å plante et tre som fugler spiser av, er en god gjerning."], ["Thivya, hindu, og Nok, buddhist", "**Ahimsa**: Ikke skad noe som lever."], ["Harleen, sikh", "En av bønnene sier at vannet er far og jorda er mor."], ["Elle Máret", "Ta ikke mer enn du trenger. Gå fra et sted slik at ingen ser at du har vært der."], ["Berit, humanist", "De som skal leve etter oss, har like mye rett til en god klode som vi har."], ["Arne Næss, filosof", "Naturen har **egenverdi**. Den er verdt noe selv om ingen har bruk for den."]], t: "Åtte grunner. Ingen av dem utelukker de andre." },
    `Det motsatte av egenverdi er **nytteverdi**: at noe er verdifullt fordi vi kan bruke det. **Arne Næss** (1912–2009) kalte tankene sine **dypøkologi**. På New Zealand har elva Whanganui hatt rettigheter som en person siden 2017. Maoriene, som er urfolk der, sier: «Jeg er elva, og elva er meg.»

### Når to gode ting krasjer
Vindmøller lager strøm uten å slippe ut CO₂. Det trenger verden. På Fosen i Trøndelag ble det bygd en stor vindpark i et område der samiske familier har rein om vinteren.

I 2021 sa Høyesterett, som er den øverste domstolen i Norge, at tillatelsen brøt med retten samene har til å leve i sin egen kultur. Vindmøllene ble stående. Først i 2023 og 2024 ble partene enige om avtaler.

«Jeg er *for* vindkraft», sa Elle Máret. «Jeg er bare mot at noen bestemmer det uten å spørre oss.»`,
    { eks: "Hagen kan pumpe vann fra elva når det er tørt. Elva er også lav da, og fisken trenger vannet. Hva gjør vi?", los: ["**Hva vet vi?** Hvor mye vann er det i elva? Hvor mye trenger hagen? Er det lov?", "**Hvem blir berørt?** Dyrkerne, fisken, de som bor lenger ned langs elva, og de som kommer etter oss.", "**Hvilke andre forslag finnes?** En tank til, vått høy rundt plantene og sorter som tåler tørke.", "**Vei for og mot, og velg.** Hagen valgte tank nummer to. Den koster mer nå, men den tar ikke noe fra elva."], navn: "En god måte å velge på" },
    { feil: "«Det spiller ingen rolle hva jeg gjør.»", rett: "Du kan ikke fikse klimaet alene, og det er ikke din skyld at det er slik. De største valgene tas av land og bedrifter. Men mange små valg blir store, og stemmen din teller når mange sier det samme. Det går også framover: Verden bygger mer sol- og vindkraft enn noen gang." },
    { snakk: "a) Hvilken av de åtte grunnene synes du er sterkest? Hvilken er mest overraskende?\n\nb) Kan en elv ha rettigheter? Hvem skal i så fall snakke for den?\n\nc) Noen land har sluppet ut mye. Andre har sluppet ut lite, men blir rammet først. Hva er rettferdig?" },
    { tenk: "«Tank nummer to koster mer nå, men den tar ikke noe fra elva.» Hvilke av de åtte grunnene passer best til det valget?", svar: "Eksempel: Berit (de som kommer etter oss), Elle Máret (ikke ta mer enn du trenger) og ahimsa (fisken skal ikke skades). Næss ville sagt at elva er verdt noe i seg selv." }
  ], oppg: [
    { grad: 1, sp: "Fakta eller verdi?\na) Det regnet 38 millimeter.\nb) Vi burde bruke mindre vann.\nc) Kloden er mer enn én grad varmere enn for 150 år siden.", svar: "a) fakta b) verdi c) fakta" },
    { grad: 2, sp: "Hva er forskjellen på vær og klima? Bruk sommeren i Nonnehagen som eksempel.", linjer: 3, svar: "Vær er det som skjer nå, som at det ikke regnet på 47 døgn. Klima er hvordan været er over mange år. Én tørr sommer kan ikke alene vise at klimaet har endret seg." },
    { grad: 3, sp: "Skriv én grunn med egenverdi og én med nytteverdi for å ta vare på en skog nær der du bor.", linjer: 3, svar: "Eksempel: Egenverdi: Skogen har stått der i hundre år og er verdt noe for sin egen skyld. Nytteverdi: Vi kan gå tur og plukke blåbær der, og trærne hindrer jordskred." },
    { grad: 4, sp: "Elle Máret er for vindkraft og likevel mot vindparken på Fosen. Er det mulig uten å si imot seg selv? Forklar.", linjer: 4, svar: "Ja. Hun er for vindkraft, men mener at det må bygges på steder og på måter der de som blir berørt, blir spurt og ikke mister retten til kulturen sin." },
    { grad: 5, sp: "Velg to av de åtte tradisjonene. Skriv en kort samtale der de blir enige om *hva* de skal gjøre med tomme flasker i hagen, men har ulike grunner.", linjer: 7, svar: "Eksempel: Kåre: «Vi må pante dem. Gud har gitt oss ansvar for jorda.» Berit: «Enig. De som kommer etter oss, skal slippe å rydde.» Kåre: «Da tar jeg sekken.» Berit: «Og jeg tar pengene med til tank nummer to.»" }
  ] },
  { navn: "Nå har jeg lov", ferd: [], km: "KM14602 KM14603", inn: [
    `Søndag 23. august var det møte igjen. Det hadde regnet hver uke, og tanken var full. Jonny var hjemme igjen. Daniela satt på en stol ved døra. Eskil hadde hageboka på fanget.

Marisol reiste seg før Kåre rakk å slå med klubba.

«Nå har jeg lov», sa hun.

Hun jobber på sykehuset i Lindhavn. Torsdag 25. juni kom det inn en gammel mann som hadde falt i trappa og brukket hofta. Den som jobber der, har **taushetsplikt**: Du kan ikke fortelle hvem som er pasient, ikke engang når naboene er redde.

«Han har det bra», sa hun. «Han øver på å gå. I går ga han meg lov til å si det. Han kommer hjem om to uker.»

Det ble helt stille. Så gråt Luwam, og så gråt Kåre, og han later fortsatt som om det var pollen.

«Han spør om én ting hver gang jeg er der», sa Marisol. «Han vil vite hvordan det går med rugen.»

«Hvilken rug?» sa Nok.

Alle så bort på gresset.`,
    `### Det som ikke var gress
Kan du huske hva skogfinnene sådde i den varme aska?

Svedjerug er en gammel sort. Man legger ett og ett korn i jorda, langt fra hverandre. Den første sommeren blir den bare noen grønne tuster. Folk lot dyra beite på den. Året etter kan den bli over to meter høy.

Sorten var nesten borte. Men på 1970-tallet fant Per Martin Tvengsberg ti gamle korn i ei tørkestue på Finnskogen. Han sådde dem, og sju spirte. Det er en sann historie. Oddvar har den på en lapp i skuret sitt. Der står det bare: *10 → 7.*

«Jeg sa til ham at han ikke skulle bekymre seg», sa Marisol. «For jeg har vannet den. Etter nattevaktene.»

Kåre reiste seg langsomt. Han var rød i ansiktet. «Det er *jeg* som har vannet den», sa han.

«Nei», sa Harleen. «Det er meg!»`,
    { f: fem(), t: "Halima, Marisol, Kåre, Harleen og Berit. Én person kan ikke ha fem par føtter." },
    `De hadde gått dit hver for seg i fem uker, helt til regnet kom. Alle hadde brukt av sine egne liter, og alle trodde at de var den eneste. Eskil åpnet hageboka, og de gikk gjennom sporene ett for ett.`,
    { tab: [["Sporet", "Hvem?", "Hvorfor da?"], ["mynteblad, før kl. 07", "Halima", "Den første bussen går kl. 05.10."], ["sko med hull, etter kl. 07.30", "Marisol", "Nattevakta er slutt."], ["ring etter ei stålbøtte, kveld", "Harleen", "Bøtta er fra kjøkkenet i gurdwaraen."], ["to knær og lukt bed", "Berit", "Hun så hva som *ikke* var ugress."], ["tresko, tidlig", "Kåre", "Han ville ikke bli sett av noen."]], t: "Løsningen på parsell 13." },
    { les: "Hvorfor?", av: "Fra hageboka, søndag 23. august", tekst: `**Halima:** «Profeten fortalte om en mann som så en tørst hund. Han klatret ned i en brønn og hentet vann til den i skoen sin, og Gud tilga ham. Og det beste er å gi så stille at venstre hånd ikke vet hva den høyre gjør.»

**Marisol:** «Den med hendene har vi også. Jesus sa det.»

De så på hverandre og begynte å le.

**Harleen:** «Bhai Kanhaiya spurte ikke hvem som fortjente vann.»

**Kåre:** «Så lenge parsellen ikke er gitt bort, er den Oddvars. Da lar man den ikke tørke ut. Slik er det bare.»

**Berit:** «Det var tørt.»

«Er det alt?» spurte jeg.

«Noe levde, og jeg hadde ei bøtte. Trenger man mer?»

«Men du visste at det ikke var gress!»

«Ja», sa Berit. «Men ingen spurte hva det var. Alle spurte bare hvem.»` },
    { f: kortrad([["halima", "Halima", ["Gud ser det.", "Andre må ikke."]], ["marisol", "Marisol", ["Hjelp uten", "å skryte."]], ["harleen", "Harleen", ["Den tørste", "skal ha vann."]], ["berit", "Berit", ["Noe levde,", "og jeg kunne."]], ["kaare", "Kåre", ["Rett skal", "være rett."]]].map(([n, t, u]) => ({ t, u, i: G(0, 6, .62, byste(n)) })), { w: 164, h: 226, midt: .5 }), t: "Fem ulike grunner og én handling. **Hvem av dem ligner mest på deg?**" },
    `### Og Daniela?
«Så hun får ingenting», sa Janne. Folk så ned i gulvet.

Eskil bladde. Han hadde tegnet hagen hver uke i fem måneder, og han kunne den utenat. «Fellesparsellen», sa han. «Hvem bruker den?»

Det var det ingen som visste.

«Den er dobbelt så stor som Danielas stue», sa Eskil. «Vi kan dele den i to.»

Kåre åpnet munnen for å lese en paragraf, og så lukket han den igjen. De stemte. Det ble tolv mot null. Tvillingene ville ha gulrøtter, og de ville ha skilt.

### Lørdag 5. september
Oddvar kom gjennom porten med ei krykke. Han leste skiltet til Kåre og nikket. Så gikk han sakte bort til parsell 13 og ble stående der lenge. Hver eneste tust var grønn.

«Hvem har vannet?» spurte han.

Fem personer så i hver sin retning.

«Det står i boka», sa Eskil.

Oddvar tørket seg under nesen. «Hva skylder jeg?»

«Det står det ingenting om i reglene», sa Kåre.`,
    { snakk: "a) Er det finere å gjøre noe godt i det skjulte enn når andre ser det? Finnes det grunner til å fortelle det?\n\nb) Marisol holdt på hemmeligheten mens de andre stemte. Gjorde hun rett?\n\nc) Kåre leste paragrafen høyt på trappa og vannet i det skjulte. Var han uærlig?", navn: "Etter regnet" },
    { gjor: "Gjør noe godt for noen uten at de får vite hvem det var. Det skal være trygt, gratis og lite.\n\n1. Velg hva, og gjør det.\n2. Skriv etterpå hvorfor du gjorde det. Var det for den andre, for deg selv eller begge deler?\n3. Fortell det ikke til noen. Heller ikke læreren.", navn: "I det skjulte" },
    `### Ett år senere
En lørdag i august sto Eskil under rugen. Den var høyere enn Kåre, og den raslet når det blåste. Oddvar talte aks på én eneste tust og ga seg på nitti.

De skar den, tørket den og tresket den på gulvet i brakka. Hele hagen fikk mel. Uka etter dekket de langbordet.

Ruth hadde bakt challe. Ammamma hadde stekt noe tynt med karve, og Jaswinder hadde laget roti. Luwam og Asmerom kom med himbasha, og Halima med et flatt, rundt brød med mynte i. Elle Máret stekte gáhkku på bål. Marisol hadde bakt boller, og Kåre hadde bakt kneipp, for det er godt nok. Barna til Daniela hadde laget et brød som skulle være en gulrot.

Det var den samme rugen i alle sammen.

Oddvar spiste én skive av hvert. Så tok han en liten tøypose opp av skjortelomma og la den i hånda til Eskil. Den veide nesten ingenting. Det lå ti korn i den.

«Hva skal jeg gjøre med dem?» spurte Eskil.

«Ikke ha det travelt», sa Oddvar.`,
    { f: aaker(), t: "Parsell 13 i august året etter." }
  ], oppg: [
    { grad: 1, sp: "Hvem sa hva?\na) «Det var tørt.»\nb) «Bhai Kanhaiya spurte ikke hvem som fortjente vann.»\nc) «Så lenge parsellen ikke er gitt bort, er den Oddvars.»", svar: "a) Berit b) Harleen c) Kåre" },
    { grad: 2, sp: "Bla tilbake i boka, og finn to hint om hva som vokste på parsell 13.", linjer: 3, svar: "Eksempel: I kapittel 5 står det at skogfinnene sådde rug i varm aske, og Oddvar sier at de burde skrive mer om rugen. I kapittel 6 brenner han granbar og sår ett og ett korn mens aska er varm." },
    { grad: 3, sp: "Hva er taushetsplikt? Nevn to yrker som har det, og forklar hvorfor det er viktig.", linjer: 4, svar: "Taushetsplikt betyr at du ikke har lov til å fortelle det du får vite på jobben om andre. Sykepleiere, leger, lærere og prester har det. Folk må tørre å fortelle hva som er galt uten å være redde for at det sprer seg." },
    { grad: 4, sp: "Bruk de fire måtene å tenke på fra kapittel 9 (plikt, følge, dyd og nærhet). Hvilken passer best til Kåre, og hvilken passer best til Berit? Begrunn.", linjer: 4, svar: "Eksempel: Kåre tenker plikt: Det er rett, og derfor skal det gjøres. Berit tenker nærhet: Noe levende foran henne trengte vann, og hun kunne hjelpe. Man kan også si at hun tenker på følgen: Uten vann dør planten." },
    { grad: 5, sp: "Fem personer med ulik tro og ulikt livssyn gjorde det samme. Betyr det at det ikke spiller noen rolle hva man tror? Drøft.", linjer: 7, svar: "Eksempel: Nei. Troen eller livssynet ga hver av dem en grunn og kraft til å gjøre det, også når de var slitne og hadde lite selv. Men det viser at folk med ulike grunner kan bli enige om hva som er godt å gjøre. Derfor kan de bo side om side og samarbeide. Et annet godt svar: For rugen spilte det ingen rolle hvorfor vannet kom. For den som bærer det, kan grunnen bety alt." }
  ] }
], sam: [
  "Noen spørsmål kan vi undersøke, noen må vi begrunne, og noen handler om tro.",
  "Man kan dele likt, etter behov eller etter innsats. Alle tre kan være rettferdige.",
  "Klima er været over mange år. At mennesker varmer opp kloden, er fakta. Hva vi bør gjøre, er et spørsmål om verdier.",
  "Religioner, livssyn og filosofi har ulike grunner til å ta vare på jorda.",
  "Folk kan gjøre den samme gode handlingen av ulike grunner."
], samf: notat("Hageboka, august året etter", ["Skar rugen på parsell 13. Den var høyere enn Kåre.", "90 aks på én tust. Oddvar ga seg der.", "Ni slags bakst, én slags rug.", "Fikk ti korn i en pose.", "Jeg har det IKKE travelt."]) };
return [kap]; }];
}
