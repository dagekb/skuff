/* Naturfag 7, kapittel 4: livet over og i fjellet. Spor: reinrosene viser hvor kalken går, lufta fra sprekken er ikke utåndingsluft (D strykes), klokka som hopper 25. oktober (loggen del 6),
   og bestemora til Máret sa at vindhullet var stridest når månen var full eller borte. */
{
const { S, ROD, UT, INN, BERG, LYSB, MORKB, LAMPE, MARMOR, SJO, SERIF, P, C, E, R, G, TX, strek, pil, fig, inn, seri, kast, TV, DAGER, kl, datonavn, snur, doegn, vindpunkt, sprekkside, tavla, LOGG, snitt, langs, hjelm, flytkort, diagram } = BOKER["natur-7"].v;

/* Reinrose sett ovenfra: åtte hvite kronblad */
const rose = (x, y, s = 1) => G(x, y, s, seri(8, i => `<g transform="rotate(${i * 45})">` + E(0, -12, 6.4, 9.5, "#fff", 1.6) + "</g>") + C(0, 0, 6, "#ffd23f", 1.6));
/* Én plante nær: blomst og blad */
const rose1 = () => fig(200, 150, R(0, 0, 200, 150, "#e4efd6", 10, 0) + strek("M100 132C96 104 102 92 100 62", "#6f8a4a", 5) + [[62, 126, -20], [138, 128, 18], [84, 138, -6], [118, 138, 8]].map(([x, y, v]) => `<g transform="translate(${x} ${y}) rotate(${v})">` + P("M-24 0Q-20 -9 -14 -7Q-9 -13 -3 -8Q3 -13 9 -7Q16 -9 24 0Q0 9 -24 0Z", "#4f8a45", 2) + strek("M-20 0H20", "#cfe3b8", 1.6) + "</g>").join("") + rose(100, 52, 1.9) + R(0, 0, 200, 150, "none", 10, 2.4), "Reinrose: en hvit blomst med åtte kronblad og gul midte, og små blad med takket kant", 150);
/* Fjellet sett ovenfra med stripa av reinroser */
const stripa = () => { const ros = [186, 212, 238, 264, 290, 316, 342, 428, 456, 484, 512, 540, 568, 596, 624].map((x, i) => [x, (x < 430 ? 309 - (x - 150) * .339 : 214 - (x - 430) * .304) + (i % 2 ? 9 : -9)]); return fig(660, 370, R(0, 0, 660, 370, "#b9cf9f", 8, 0) + P("M0 0H150C170 60 120 110 146 170C170 226 130 290 156 370H0Z", SJO, 3) + strek("M156 22C190 80 150 120 172 176M170 230C164 280 162 320 182 360", "#fff", 2.4, 'opacity=".5"') + P("M150 292C250 262 340 214 430 196C520 172 600 134 660 122V166C590 178 520 206 440 232C340 252 260 300 152 326Z", "#e6e0d2", 2.4, "#a39b88") + [[256, 92, 60], [470, 74, 74], [560, 270, 66], [330, 320, 48]].map(([x, y, r]) => strek(`M${x - r} ${y}Q${x} ${y - 34} ${x + r} ${y}M${x - r * .6} ${y + 14}Q${x} ${y - 10} ${x + r * .6} ${y + 14}`, "#7c9a62", 2.4)).join("") + ros.map(([x, y]) => rose(x, y, .82)).join("") + strek("M392 370V0", S, 15) + strek("M392 370V0", LAMPE, 10, 'stroke-dasharray="16 8"') + C(384, 228, 10, ROD, 3) + TX(410, 296, "tunnelen\n(under bakken)", { s: 19, a: "start" }) + TX(372, 196, "sprekken", { s: 19, a: "end", f: "#b3261e", halo: "#fff" }) + TX(76, 190, "Skorvfjorden", { s: 20, f: "#fff", halo: "#1f5f88" }) + TX(566, 112, "reinroser", { s: 20, a: "middle", halo: "#fff" }) + TX(404, 22, "mot Nordbotn", { s: 17, a: "start" }) + TX(404, 360, "mot Skorvdal", { s: 17, a: "start" }) + R(0, 0, 660, 370, "none", 8, 2.6), "Fjellet sett ovenfra. Tunnelen går rett nord. Ei lys stripe med reinroser krysser over tunnelen akkurat der sprekken er, og fortsetter ned til fjorden", 600); };
/* Trakta som sorterer jorda */
const trakt = () => fig(420, 330, R(0, 0, 420, 330, "#eef3e6", 10, 0) + P("M150 10H230L252 64H128Z", "#5a6170", 3) + C(190, 74, 17, LAMPE, 3) + [-40, 0, 40].map(v => strek(`M${190 + v * .5} 98L${190 + v} 116`, "#e8a010", 4)).join("") + P("M96 130H284L214 226V262H166V226Z", "#dbeaf3", 3) + P("M106 142H274L230 196H150Z", "#7a5a3a", 2.4) + strek("M148 200H232", S, 2.4, 'stroke-dasharray="4 5"') + P("M140 262H240V314Q240 322 232 322H148Q140 322 140 314Z", "#eef6fc", 3) + R(144, 300, 92, 18, "#c9b08a", 4, 0) + [[170, 292], [196, 296], [216, 290]].map(([x, y]) => E(x, y, 7, 4, "#fff", 1.8) + strek(`M${x - 4} ${y + 4}v5M${x + 2} ${y + 4}v5M${x - 7} ${y - 2}l-6 -4`, S, 1.6)).join("") + [["lampe", 272, 60], ["jord", 300, 162], ["halv flaske", 246, 224], ["glass med\nfuktig papir", 256, 286]].map(([t, x, y]) => TX(x, y, t, { s: 19, a: "start" })).join("") + R(0, 0, 420, 330, "none", 10, 2.6), "Ei lampe over ei trakt med jord. Under trakta står et glass med fuktig papir. Dyra kryper bort fra lyset og faller ned i glasset", 380);
/* Krykkjehotellet */
const krykkje = (x, y, s = 1, snu = 1) => G(x, y, s, `<g transform="scale(${snu} 1)">` + P("M-26 4C-20 -12 2 -16 14 -10C16 -20 26 -22 32 -15C34 -6 26 4 14 8C0 14 -16 12 -26 4Z", "#fff", 2.2) + P("M-26 4C-18 -8 0 -12 10 -6C2 4 -14 8 -26 4Z", "#aeb7c6", 2) + P("M-26 4L-42 8L-20 8Z", S, 1.4) + P("M32 -14L44 -10L32 -8Z", "#ffcf3f", 1.8) + C(27, -14, 2, S, 0) + strek("M2 11V18M8 11V18", S, 2.6) + "</g>");
const hotell = () => fig(620, 330, R(0, 0, 620, 330, "#dcebf6", 8, 0) + R(0, 268, 620, 62, SJO, 0, 0) + strek("M0 276Q20 268 40 276T80 276T120 276T160 276T200 276T240 276T280 276T320 276T360 276T400 276T440 276T480 276T520 276T560 276T600 276T640 276", "#fff", 3) + R(200, 236, 16, 70, "#8a6a45", 0, 2.4) + R(404, 236, 16, 70, "#8a6a45", 0, 2.4) + R(150, 22, 320, 222, "#c78a55", 4, 3) + seri(5, i => strek(`M150 ${66 + i * 44}H470`, "#9a6438", 2.2)).toString() + [0, 1, 2, 3].map(r => R(142, 62 + r * 52, 336, 9, "#8a5a34", 2, 2.4)).join("") + [[190, 46, 1], [262, 46, -1], [350, 46, 1], [430, 46, -1], [204, 98, 1], [300, 98, 1], [402, 98, -1], [186, 150, 1], [268, 150, -1], [352, 150, 1], [436, 150, 1], [230, 202, 1], [330, 202, -1], [418, 202, 1]].map(([x, y, d]) => E(x, y + 13, 24, 5, "#8f7a4a", 1.6) + krykkje(x, y - 2, .82, d)).join("") + [[548, 70, 1], [74, 120, -1]].map(([x, y, d]) => G(x, y, 1, `<g transform="scale(${d} 1)">` + P("M-8 0C-22 -34 -48 -40 -64 -30C-44 -26 -34 -10 -22 6Z", "#aeb7c6", 2.2) + P("M-64 -30L-46 -29L-50 -35Z", S, 1) + P("M8 0C24 -34 50 -38 64 -26C44 -24 34 -8 22 8Z", "#aeb7c6", 2.2) + P("M64 -26L46 -27L52 -33Z", S, 1) + P("M-30 8C-18 -8 12 -8 26 0C14 12 -12 16 -30 8Z", "#fff", 2.2) + P("M-30 8L-42 4L-40 14Z", "#fff", 2) + P("M25 -2L36 2L25 5Z", "#ffcf3f", 1.6) + C(20, 0, 1.8, S, 0) + "</g>")).join("") + R(0, 0, 620, 330, "none", 8, 2.6), "Et krykkjehotell: en trevegg på påler ved kaia med smale hyller. På hyllene ligger det krykkjer på reir", 470);
/* Méd: to landemerker på linje */
const med = () => fig(620, 330, R(0, 0, 620, 330, "#8fc4e0", 8, 0) + P("M0 96L60 40L120 78L190 18L262 82L330 50L420 92L500 26L570 74L620 48V122H0Z", "#6d7f8c", 3) + P("M0 112C120 100 300 126 620 104V150C420 160 200 142 0 154Z", "#9dbb7c", 3) + R(112, 104, 18, 28, "#fff", 2, 2.4) + P("M112 104L121 78L130 104Z", "#7a4a34", 2.4) + strek("M121 78V66M116 71H126", S, 2.4) + R(462, 114, 40, 24, "#c8463a", 2, 2.4) + P("M456 114L482 98L508 114Z", "#5a6170", 2.4) + strek("M190 18L121 120L330 262", "none", 0) + strek("M56 44L330 266M500 26L470 140L330 266", "none", 0) + strek("M71 20L334 264", ROD, 3.4, 'stroke-dasharray="10 8"') + strek("M508 4L334 264", ROD, 3.4, 'stroke-dasharray="10 8"') + P("M286 262H384L366 290H304Z", "#c98d4f", 3) + strek("M336 262V214", S, 4) + P("M340 218V256H372Z", "#fff", 2.4) + TX(164, 226, "kirka under\nden venstre toppen", { s: 18, f: "#7c1d14", halo: "#cfe6f3" }) + TX(516, 214, "naustet under\nden høyre toppen", { s: 18, f: "#7c1d14", halo: "#cfe6f3" }) + TX(336, 316, "fiskeplassen", { s: 21, halo: "#cfe6f3" }) + R(0, 0, 620, 330, "none", 8, 2.6), "En båt på fjorden. To røde siktelinjer møtes i båten. Den ene går gjennom ei kirke og en fjelltopp, den andre gjennom et naust og en annen fjelltopp", 450);

BOKER["natur-7"].mer = [...(BOKER["natur-7"].mer || []), () => [

/* ==================== 4 LIVET ==================== */
{ navn: "Livet over tunnelen", f: stripa(),
  laer: ["dele livet i grupper og forklare hvordan særtrekk hjelper en art", "bruke næringsnett til å forklare hva som skjer når noe forandrer seg", "planlegge et tiltak for naturen der du bor, og måle om det virker", "foreslå tiltak for dyr og planter i nord", "forklare hvordan tradisjonell kunnskap og forskning kan hjelpe hverandre"],
  inn: [`Biologen Jorunn har arbeidet på fjellet siden før det første hullet ble boret. Hun har talt hver plante der veien skal gå. I sommer så hun noe rart, og hun har tegnet det på et kart: ei smal stripe med **reinroser**, tvers over fjellet og ned til fjorden.

«Reinrosa er kresen,» sier hun. «Den vil ha kalk i jorda.» Runa bøyer seg over kartet. Stripa krysser tunnelen akkurat der sprekken er.

Bare to forklaringer står igjen på tavla. D er Iben sin: Kanskje det er noe levende der inne?`],
  del: [
  { navn: "Bitte lite og blekt", ferd: ["nf7-artsgrupper"], antall: 1, inn: [
    `Under det våte sperrebåndet finner Iben et bitte lite dyr. Det er blekt, to millimeter langt og har seks bein. Når hun blåser på det, er det borte. Så altså: Det *er* noe levende i fjellet! Men hva er det?

For å finne ut det begynner Jorunn med de store gruppene og arbeider seg innover:

1. **Har det celler med kjerne?** Ja. Da er det ikke en **bakterie**. Bakterier har én celle uten cellekjerne.
2. **Dyr, plante eller sopp?** Det beveger seg og spiser. Et dyr.
3. **Har det ryggrad?** Nei. Da er det et **virvelløst dyr**, som mer enn ni av ti dyrearter.
4. **Hvilken gruppe virvelløse?** Skall utenpå og bein med ledd: et **leddyr**.`,
    { tab: [["Gruppe", "Kjennetegn", "Eksempler"], ["Leddyr", "skall utenpå, bein med ledd", "insekter, edderkopper, krepsdyr"], ["Bløtdyr", "myk kropp, ofte med skall", "snegler, skjell, blekksprut"], ["Pigghuder", "lever i havet, bygd av fem like deler", "sjøstjerne, kråkebolle"], ["Leddormer", "lang kropp delt i ringer", "meitemark, fjæremark"], ["Nesledyr", "tentakler som brenner", "maneter, sjøanemoner"]], t: "Fem store grupper av virvelløse dyr" },
    `Dyret er en **spretthale**. Under bakkroppen har den en liten gaffel som er spent som ei fjær. Når den slipper, skytes dyret langt av sted. Spretthaler lever i jord over hele verden, også i Antarktis, og de finnes i mørke sprekker i fjellet. De eter sopp og råtne planterester.

### Særtrekk er løsninger

Gaffelen er et **særtrekk**, noe som gjør arten spesiell. Spør alltid: *Hva hjelper dette den med?* En spretthale kan ikke løpe fra en midd. Men den kan være et helt annet sted på et øyeblikk.`,
    { rad: [{ f: rose1(), t: "**Reinrose:** Bladene er hvite og lodne under. Hårene holder på vannet når det blåser." }, { f: F.dyr("flaggermus", { b: 150 }), t: "**Flaggermus:** Roper og lytter etter ekkoet. Slik finner den mygg i mørket." }, { f: F.dyr("blekksprut", { b: 150 }), t: "**Blekksprut:** Skifter farge på et sekund og blir nesten usynlig." }] },
    `### Slektstreet

Alt som lever, er i slekt. I et **slektstre** er hver kryssing en stamfar som levde for lenge siden. Vil du vite hvem som er nærmest i slekt, følger du greinene bakover til de møtes. Jo seinere de skilte lag, jo nærmere slekt.`,
    { f: F.artstre([["snegle", ["edderkopp", ["krabbe", "humle"]]], ["torsk", ["frosk", ["mus", ["hoggorm", "kongeorn"]]]]], {}), t: "Humla er nærmere i slekt med krabba enn med edderkoppen. Overrasket?" },
    { eks: "Hvem er nærmest i slekt med ørna: hoggormen eller musa? Bruk slektstreet.", los: ["Følg greinene fra **ørn** og **hoggorm** bakover. De møtes ganske langt til høyre i treet.", "Følg greinene fra **ørn** og **mus** bakover. De møtes lenger til venstre, altså tidligere.", "**Svar:** Ørna er nærmest i slekt med hoggormen. Fugler er etterkommere av dinosaurer, og de hørte til krypdyrene.", "**Legg merke til:** Det er *hvor* greinene møtes som teller, ikke hvem som står ved siden av hverandre."] },
    `Utseendet kan lure deg. Flaggermusa har vinger som ei svale, men knoklene inni er en hånd med fem fingre, som din. Den føder levende unger og gir dem melk. Vingene er **samme løsning** på samme problem, i to ulike familier.`,
    { f: F.bilde("forbein", { navn: ["menneske", "katt", "hval", "flaggermus"], anim: false, maks: 245 }), t: "Fire pattedyr, fire bruksmåter og de samme knoklene." },
    `### Navn som alle forstår

Hver art har et navn på latin med to ord. Det første er **slekten**, og det skrives med stor bokstav. Molte heter *Rubus chamaemorus* og bringebær *Rubus idaeus*. Nå vet du at de er nære slektninger, selv om de ikke ligner.

Noen passer dårlig i skjemaet. **Lav** er en sopp og en alge som lever sammen. **Virus** har ikke celler og kan bare formere seg inne i celler hos andre. De fleste biologer regner dem ikke som levende.`,
    { gjor: "**Du trenger:** ei tom brusflaske på 1,5 liter, saks, ei bøtte jord med løv fra skogbunnen, et stykke netting eller myggnett, bordlampe, fuktig papir og lupe.\n\n1. Klipp av toppen på flaska, og sett den opp ned i resten som ei trakt. (Kanten er skarp. Sett teip på.)\n2. Legg nettingen i trakta og jorda oppå. Legg fuktig papir i bunnen av flaska.\n3. Sett lampa 20–30 cm over. La den stå på i to timer mens noen passer på. Lampa må ikke ligge inntil flaska.\n4. Hvem falt ned? Sorter dem: antall bein, ringer, skall.\n5. Slipp dem ut der du tok jorda.\n\n**Forklaring:** Dyra vil ha det mørkt og fuktig. De kryper bort fra lys og varme, og så er det ikke mer jord å krype i.", navn: "Forsøk: hvem bor i skogbunnen?", f: trakt() }
  ], oppg: [
    { grad: 1, sp: "Hvilken gruppe hører dyret til: leddyr, bløtdyr, pigghud, leddorm eller nesledyr?\n\na) reke\n\nb) blåskjell\n\nc) meitemark\n\nd) brennmanet\n\ne) sjøstjerne", svar: "a) leddyr b) bløtdyr c) leddorm d) nesledyr e) pigghud" },
    { grad: 2, sp: "Hvordan kan du se forskjell på en edderkopp og et insekt? Skriv minst to forskjeller.", linjer: 3, svar: "Edderkoppen har åtte bein og to kroppsdeler. Insektet har seks bein, tre kroppsdeler (hode, bryst, bakkropp) og ofte vinger og antenner." },
    { grad: 3, sp: "Bruk slektstreet.\n\na) Hvem er krabba nærmest i slekt med?\n\nb) Hvem er nærmest i slekt med frosken, torsken eller musa?\n\nc) Hvilket særtrekk har alle fra torsken til ørna felles?", linjer: 3, svar: "a) Humla. b) Musa. c) Ryggrad." },
    { grad: 4, sp: "En hai, en delfin og en pingvin har alle avlang kropp og finner eller vinger som likner på finner. Hvilken gruppe hører hver av dem til? Hvorfor ligner de på hverandre?", linjer: 4, svar: "Haien er en fisk, delfinen et pattedyr og pingvinen en fugl. De ligner fordi de har samme problem: å svømme fort gjennom vann. Kroppen er samme løsning i ulike familier, ikke et tegn på nær slekt." },
    { grad: 5, sp: "Velg en plante eller et dyr der du bor. Beskriv gruppene den hører til, fra størst til minst, og minst to særtrekk. Forklar hva hvert særtrekk hjelper den med. Hva ville skjedd med arten hvis stedet ble mye tørrere?", linjer: 7, svar: "For eksempel gråspurv: celler med kjerne, dyr, virveldyr, fugl. Kort, kraftig nebb til å knuse frø, og fjær som holder varmen. Blir det tørrere, kan det bli færre insekter til ungene. Et godt svar har riktig rekkefølge på gruppene og begrunner særtrekkene." }
  ] },

  { navn: "Kan noe så stort bo der inne?", ferd: ["nf7-samspill"], antall: 1, inn: [
    `Iben gir seg ikke på grunn av en spretthale. «Kan det være noe *stort* der inne? Noe som puster?»

Jorunn ler ikke. «La oss undersøke det skikkelig,» sier hun. «Hva måtte være sant hvis du har rett?» For å svare må de vite hvordan energi og mat går gjennom naturen.

### Alle lever av noen

Skorvfjorden rett utenfor er et av de rikeste stedene i kommunen. Her er noen av dem som bor der:`,
    { f: F.naeringsnett([["planteplankton", "sukkertare"], ["dyreplankton", "blaaskjell", "kraakebolle"], ["sild", "krabbe"], ["torsk"], ["sel", "oter", "havorn"]], [["planteplankton", "dyreplankton"], ["planteplankton", "blaaskjell"], ["sukkertare", "kraakebolle"], ["dyreplankton", "sild"], ["blaaskjell", "krabbe"], ["kraakebolle", "krabbe"], ["sild", "torsk"], ["krabbe", "torsk"], ["torsk", "sel"], ["torsk", "oter"], ["torsk", "havorn"]], { bredde: 430 }), stor: true, t: "Et forenklet **næringsnett** fra Skorvfjorden. Pila går fra den som blir spist, til den som spiser." },
    `Nederst står **produsentene**. De lager maten sin selv, av sollys, vann og karbondioksid. Alle andre er **forbrukere**. **Nedbryterne**, som bakterier og sopp, lever av det døde og gir næringen tilbake. De burde egentlig stått med ei pil fra hver eneste art.

### Når én forsvinner

Tenk deg at det blir fisket opp altfor mye torsk. Følg pilene sakte, ett ledd om gangen:`,
    { eks: "Hva kan skje med tareskogen når torsken blir borte?", los: ["**Ett ledd unna:** Torsken spiser krabber. Uten torsk blir det *flere* krabber.", "**To ledd unna:** Krabbene spiser kråkeboller. Flere krabber gir *færre* kråkeboller.", "**Tre ledd unna:** Kråkebollene spiser tare. Færre kråkeboller gir *mer* tare.", "**Men:** I virkeligheten spiser også torsk, steinbit og andre fisker kråkeboller. Er *de* borte, kan det gå motsatt vei. Fra 1970-tallet spiste kråkeboller ned store tareskoger langs kysten i nord, og mange forskere mener at overfiske var en del av årsaken.", "**Lærdom:** Et næringsnett er en modell. Mangler det ei pil, kan svaret bli helt feil."] },
    `### Samarbeid, snylting og konkurranse

Ikke alt handler om å spise. I **symbiose** lever to arter tett sammen, og begge har nytte av det. Alger og sopp i laven er et eksempel. En **parasitt**, som flåtten, tar uten å gi. Og to arter som vil ha det samme, er i **konkurranse**. De kan bare leve side om side hvis de har ulik **nisje**, altså hver sin rolle med egen mat, egen tid og eget sted.

En art som betyr mer enn antallet tilsier, kalles en **nøkkelart**. Sukkertaren er mat for noen, men *hjem* for hundrevis.

### En tidel går videre

Når ei sild spiser dyreplankton, bruker den det meste av energien til å svømme og leve. Bare omtrent **en tidel** blir til mer sild. Slik er det for hvert ledd.`,
    { f: F.energipyramide(["planteplankton", "dyreplankton", "sild", "torsk", "sel"], { start: 100000, enhet: "kg" }), t: "Så mye mat trengs for at 10 kg sel skal bli til. Derfor er det få store rovdyr, og de trenger store områder." },
    `Hvor mange dyr av en art et område har plass og mat til, kalles **bæreevnen**. **Miljøgifter** går motsatt vei av energien: De blir værende i kroppen og hoper seg opp for hvert ledd, så de øverste får mest.

### Dommen over D

Nå kan de svare Iben. Bruker de tallene fra vindmåleren, kan de regne ut hvor stort et «pust» er.`,
    { eks: "Åpningen i sprekken er 0,035 kvadratmeter. Lufta går ut i 6 timer med en gjennomsnittsfart på 1,3 meter i sekundet. Hvor mye luft er det?", los: ["**Luft hvert sekund:** 0,035 · 1,3 = 0,0455 kubikkmeter", "**Sekunder i 6 timer:** 6 · 60 · 60 = 21 600", "**Til sammen:** 0,0455 · 21 600 = 982,8, altså omtrent 1000 m³. Det er en million liter.", "**Til sammenligning:** Et rolig menneskepust er omtrent en halv liter. Dette er like mye som *to millioner* slike pust."] },
    `Et dyr med så store lunger måtte veie mange tusen tonn. Hva skulle det spise? Inne i fjellet er det mørkt, og uten lys er det ingen planter. Bare det lille som siver ned med vannet, blir til mat, og ni tideler går tapt i hvert ledd. Det er nok til spretthaler.

Hanne har det siste beviset. Lufta *du* puster ut, inneholder omtrent 4 % karbondioksid, hundre ganger mer enn vanlig luft. Gassmåleren hennes viser at lufta fra sprekken er helt vanlig luft.

Iben tar tusjen selv. «Det er ikke noe som puster,» sier hun. «Det er bare noe som *beveger på lufta*.»`,
    { f: tavla(4, ["går også når de står", "jevnt 4,2 grader", "snur uansett vær", "vanlig luft"]), t: "Tavla i brakka 23. oktober. Bare E står igjen, og ingen vet hva det er." },
    { gjor: "**Du trenger:** 100 riskorn, erter eller papirbiter, tre skåler og ei teskje.\n\nSpill energien i en næringskjede.\n\n1. Skål 1 er planter. Legg 100 korn i den.\n2. En «hare» får flytte bare en tidel av kornene til skål 2. Resten legges til side. Det er varmen og bevegelsen.\n3. En «gaupe» flytter en tidel av det som er i skål 2, til skål 3.\n4. Hvor mange korn fikk gaupa?\n5. Hvor mange korn måtte dere startet med for at gaupa skulle få 20?\n\n**Forklaring:** Hvert ledd gir bort nesten alt. Derfor er det langt mellom gaupene.", navn: "Undersøkelse: hundre korn" }
  ], oppg: [
    { grad: 1, sp: "Bruk næringsnettet fra fjorden.\n\na) Hvem er produsenter?\n\nb) Hva spiser krabba?\n\nc) Hvem spiser torsk?", svar: "a) planteplankton og sukkertare b) blåskjell og kråkeboller c) sel, oter og havørn" },
    { grad: 2, sp: "Er dette symbiose, parasitt eller konkurranse?\n\na) Humla får nektar, og blomsten får pollen spredd.\n\nb) En lus lever av blodet til en laks.\n\nc) To hannfugler slåss om samme fuglekasse.", svar: "a) symbiose b) parasitt c) konkurranse" },
    { grad: 3, sp: "5000 kg gress kan bli til omtrent hvor mange kg\n\na) hare?\n\nb) gaupe som lever av haren?\n\nc) Hvorfor blir tallet så lite?", svar: "a) 500 kg b) 50 kg c) Fordi bare omtrent en tidel av energien går videre. Resten bruker dyrene til å holde varmen og bevege seg." },
    { grad: 4, sp: "All silda i fjorden dør av en sykdom. Bruk næringsnettet, og skriv hva som kan skje med dyreplankton, torsk, krabbe og sel. Skriv hva du er sikker på, og hva du er usikker på.", linjer: 5, svar: "Dyreplanktonet kan øke, for sild spiser det. Torsken får mindre mat og må spise mer krabbe, så det kan bli færre av både torsk og krabbe. Selen får da også mindre. Usikkert: Torsk og sel kan finne annen mat som ikke står i modellen." },
    { grad: 5, sp: "I en innsjø finnes det 0,01 mg av en miljøgift i hvert kilo plankton. For hvert ledd blir det ti ganger så mye. Kjeden er plankton → småfisk → stor gjedde → ørn.\n\na) Hvor mye er det i hvert kilo ørn?\n\nb) Forklar hvorfor gift hoper seg opp, mens energi blir mindre.\n\nc) Hvorfor får gravide råd om ikke å spise stor gjedde?", linjer: 6, svar: "a) 0,01 → 0,1 → 1 → 10 mg i hvert kilo ørn. b) Energien blir brukt opp til varme og bevegelse. Giften blir ikke brukt eller tisset ut, men blir værende i kroppen, og rovdyret får alt fra mange byttedyr. c) Stor gjedde er rovfisk høyt i kjeden og kan ha mye gift, og fosteret er særlig sårbart." }
  ] },

  { navn: "Grøfta som ble ei eng", ferd: ["nf7-tiltak"], antall: 1, inn: [
    `Alle steinene fra tunnelen må ligge et sted, og veien ut trenger plass. Naturen i dalen taper noe på tunnelen. Det er Jorunns jobb å gjøre tapet så lite som mulig og helst gi noe tilbake.

**Biologisk mangfold** er alle artene, alle forskjellene *innenfor* hver art og alle leveområdene deres. Det er ikke pynt. Insektene bestøver bær og frukt, myra holder på flomvann og karbon, og sopp og bakterier gjør dødt løv til jord. Vi får mat, medisiner, rent vann og steder å være.

I 2021 var **2752 arter** på **rødlista** regnet som truet i Norge (Artsdatabanken). For ni av ti av dem er en del av årsaken at vi bruker plassen til noe annet: hus, veier, jordbruk og skogbruk.

### Et tiltak må treffe årsaken

Et **tiltak** er noe vi gjør for å løse et problem. Mangler humlene mat om våren, hjelper det ikke å sette opp fuglekasser. Still disse fire spørsmålene i rekkefølge:

1. Hvem trenger hjelp?
2. Hva mangler de? Mat, vann, skjul eller et sted å få unger?
3. Hva kan *vi* gjøre med akkurat det?
4. Hvordan ser vi om det virket?

### Jord er ikke bare jord

Langs den gamle veien i Skorvdal står det ett sted **hagelupiner** i lange, blå rader. De er pene, og de kom fra hager. Men de tar over. Lupinen er en **fremmed art** med svært høy risiko: Den gjødsler jorda, skygger for de andre og sprer tusenvis av frø.

Før gravingen startet, lot derfor Jorunn maskinene skrape av de øverste tjue centimeterne av jorda og legge den i en egen haug. Jorda er full av frø fra planter som hører hjemme akkurat der. Den legges tilbake over grøfta til slutt. Haugen med lupinjord ligger for seg selv, merket med store skilt.

Virker det? Da veien inn til anlegget ble bygd i 2023, prøvde hun begge deler på hvert sitt stykke grøft:`,
    { tab: [["Telling i juli", "2024", "2025", "2026"], ["Grøft med jorda fra stedet", "6 arter", "11 arter", "17 arter"], ["Grøft med plenfrø", "4 arter", "5 arter", "5 arter"]], t: "Antall ulike planter i ti ruter på én kvadratmeter" },
    { eks: "Hva viser tallene, og hva viser de ikke?", los: ["**Endringen:** Med jorda fra stedet økte antallet fra 6 til 17. Det er 11 arter mer, nesten tre ganger så mange.", "**Kontrollen:** Grøfta med plenfrø er like gammel og har hatt samme vær. Der økte det bare fra 4 til 5.", "**Konklusjon:** Jorda fra stedet gir flere arter i grøfta.", "**Det vi ikke vet:** Om insektene kommer også. De må telles for seg."] },
    `### Små ting som virker

- **Slått på riktig tid.** Mange engblomster trenger at gresset blir slått én gang, seint på sommeren, og at høyet fjernes. Ellers vokser enga igjen.
- **Død ved.** En stokk som får råtne i fred, er mat og hus for hundrevis av arter.
- **Ei lita kulvert.** Under den nye veien legges det et rør på 60 cm med tørr bunn, så frosker og røyskatter kan gå trygt.
- **Mindre lys.** Lamper som lyser hele natta, trekker til seg insekter og skremmer flaggermus.
- **Fjerne fremmede arter.** Lupiner må lukes før de setter frø. Kast dem i restavfallet, ikke i skogen eller komposten.

Noen tiltak er for store for én klasse. Da må du kjenne veien til dem som bestemmer. Kommunen planlegger hvor det kan bygges, og alle innbyggere, også barn, har lov til å si hva de mener før planen vedtas.`,
    { visste: "En klasse kan finne noe forskerne ikke vet. *Artsobservasjoner* har over 30 millioner funn (2025), og svært mange av dem er meldt inn av vanlige folk. Skriv alltid hvor, når og hva, og legg ved et bilde hvis du er usikker." },
    { gjor: "**Du trenger:** målebånd, tau, notatbok, kamera og en lærer eller voksen som kan spørre om lov.\n\nGjennomfør et tiltak på ordentlig.\n\n1. **Undersøk.** Merk to like ruter på 1 m² i skolegården eller hagen. Tell alle planteartene og alle smådyrene du ser på ti minutter i hver.\n2. **Finn mangelen.** Hva trengs her? Mat til humler? Skjul?\n3. **Gjør ett tiltak i den ene ruta.** For eksempel: la den stå uslått, legg en haug med kvister eller ei stokk, eller så frø fra planter som vokser vilt like ved.\n4. **La den andre være.** Den er kontrollen.\n5. **Tell igjen** på samme måte om fire uker, og igjen neste år på samme dato.\n6. **Del det.** Legg funnene inn på *Artsobservasjoner* sammen med en voksen. Der bruker forskere dem.\n\n**Regel:** Fredete planter og reir skal være i fred.", navn: "Undersøkelse: et tiltak med fasit" }
  ], oppg: [
    { grad: 1, sp: "Hva er *biologisk mangfold*? Skriv tre ting mennesker får av det.", linjer: 3, svar: "Alle arter, forskjellene innenfor artene og alle leveområdene. For eksempel mat, bestøvning, medisiner, rent vann, vern mot flom." },
    { grad: 2, sp: "Hvilket tiltak treffer årsaken?\n\na) Humlene mangler mat i mai.\n\nb) Meisene finner ikke hule trær å bygge reir i.\n\nc) Froskene blir overkjørt på vei til dammen.\n\nVelg mellom: fuglekasser, rør under veien, la hestehov og selje stå.", svar: "a) la hestehov og selje stå b) fuglekasser c) rør under veien" },
    { grad: 3, sp: "En klasse teller humler i to like ruter. Før tiltaket: 4 i rute A og 5 i rute B. I rute A sår de blomster. Etter et år: 13 i rute A og 8 i rute B.\n\na) Hvor mye økte hver rute?\n\nb) Hvor stor del av økningen i A skyldes trolig tiltaket? Forklar.", linjer: 3, svar: "a) A økte med 9 og B med 3. b) Omtrent 6. Kontrollen økte med 3 uten tiltak, så 9 − 3 = 6 skyldes trolig blomstene." },
    { grad: 4, sp: "Naboen har plantet hagelupiner ved hytta og sier: «Mer blomster må da være bra for naturen?» Skriv et vennlig svar med minst to grunner og et forslag til hva hen kan gjøre i stedet.", linjer: 5, svar: "For eksempel: Lupinene er pene, men de er fremmede arter som sprer seg fort, gjødsler jorda og skygger bort plantene som hører til her. Da blir det færre arter, ikke flere. Hen kan luke dem før de setter frø, legge dem i restavfallet og så ville blomster fra samme distrikt." },
    { grad: 5, sp: "Kommunen skal lage en parkeringsplass der det i dag er ei lita myr. Lag et forslag til kommunen med: hva myra betyr, hvem som blir berørt, to mulige løsninger og hvordan man kan måle om løsningen ble god.", linjer: 8, svar: "Et godt svar nevner at myra lagrer karbon, holder på vann og er leveområde for mange arter. Det tar med folk som trenger parkering. Løsninger kan være et annet sted, færre plasser eller buss. Måling kan være telling av arter, vannstand eller hvor mange som bruker plassen." }
  ] },

  { navn: "Hotellet på kaia", ferd: ["nf7-nordomraadet"], antall: 1, inn: [
    `Nå er det stille ytterst på kaia i Skorvdal. Men fra mars til august bråker det så fælt at folk tar en omvei. Da hekker det **krykkjer**, små måker med svarte vingespisser, på vinduskarmene på det nedlagte fiskebruket. Eieren vil ha dem bort. De skiter på alt, og de skriker.

Men krykkja er **sterkt truet** i Norge (rødlista 2021). Den hekker vanligvis i bratte fuglefjell. De siste tiårene er mange av fjellene blitt nesten tomme. Maten i havet har flyttet seg fordi vannet er blitt varmere, og havørna jager fuglene av reiret. Inne blant husene tør ikke ørna å komme. Derfor flytter noen inn til folk.

### Løs problemet for begge

I Tromsø har kommunen og forskere fra NINA prøvd noe nytt: **krykkjehoteller**, trevegger med smale hyller, satt opp der fuglene ikke er til bry. I 2017 hekket det omtrent 13 par i byen. I 2022 var det over 380.`,
    { f: hotell(), t: "Hyllene er like smale som hyllene i et fuglefjell. Da føler krykkja seg trygg." },
    `Her er tre ting verdt å legge merke til. De fant *årsaken*. De tenkte på *begge parter*. Og de *telte* etterpå.

### Ulike problemer, ulike tiltak

**Nordområdene** er landet og havet lengst nord. Her bor arter som er bygd for kulde, og mange får få unger, så det tar lang tid å hente seg inn igjen.`,
    { tab: [["Problem", "Tiltak", "Eksempel"], ["For mye jakt", "fredning", "Hvalrossen på Svalbard ble fredet i 1952 og er kommet tilbake"], ["For mye fiske", "kvoter", "Norge og Russland satte torskekvoten i Barentshavet til 285 000 tonn i 2026, den laveste siden 1991"], ["Fremmede arter", "stoppe dem i elva", "Feller og andre tiltak tok over 155 000 pukkellaks i Troms og Finnmark i 2025"], ["For lite plass", "verne områder", "Nasjonalparker på Svalbard og i Finnmark"], ["Varmere klima", "mindre utslipp i alle land", "Må gjøres av mange sammen"]] },
    `**Kvoten** er et godt eksempel på vern og bruk på samme tid. Hvert år regner forskere ut hvor mye torsk det er. Når det blir mindre, må båtene fiske mindre, selv om det gjør vondt på kaia. Slik blir det fisk igjen til neste generasjon. For 2027 ble kvoten satt opp igjen, til 325 000 tonn.

Legg merke til den siste rekka. Fredning stopper en jeger, men ikke et varmere hav. Når isen kommer seinere og går tidligere, merkes det hele veien fra algene under isen til isbjørnen.`,
    { feil: "Noen tror at det beste for naturen alltid er at mennesker holder seg helt borte.", rett: "Av og til er det riktig. Men folk har høstet, fisket og drevet med rein i nord i tusenvis av år. Den som bruker et område klokt, er ofte den første som merker at noe er galt." },
    { eks: "Lag et forslag til eieren av fiskebruket i Skorvdal.", los: ["**Årsaken:** Fuglene trenger smale hyller, nær havet, der ørna ikke kommer.", "**Behovet til eieren:** Rene vinduer og mindre bråk.", "**Tiltaket:** Sett opp et hotell på den ytterste moloen *før* fuglene kommer i mars. Sett netting foran vinduskarmene samtidig.", "**Det de ikke kan gjøre:** Fjerne reir med egg eller unger. Det er forbudt.", "**Målingen:** Tell reir på begge steder i juni, hvert år."] },
    { tenk: "Hvorfor holder det ikke at bare Norge verner torsken i Barentshavet?", svar: "Fisken svømmer over grensene. Gyter den i Norge og blir fisket opp et annet sted, hjelper ikke vernet. Derfor må landene bli enige om tallene, også når de er uenige om andre ting." },
    { snakk: "Dere er fire ved bordet: en fisker, en forsker, en som driver hotell for turister, og en ungdom som vil bo i nord når hen blir voksen. Torsken blir færre. Hva skal gjøres? Bli enige om to tiltak, og skriv ned hva hver av dere måtte gi opp." }
  ], oppg: [
    { grad: 1, sp: "Hvilket tiltak passer?\n\na) Folk jakter for mye på en art.\n\nb) Det fiskes for mye lodde.\n\nc) En fremmed fisk går opp i elva.\n\nVelg mellom: kvote, fredning, felle.", svar: "a) fredning b) kvote c) felle" },
    { grad: 2, sp: "Skriv to grunner til at krykkjer flytter inn til byer, og én ulempe det gir for folk.", linjer: 3, svar: "Fuglefjellene er utrygge fordi havørna jager dem, og husene har smale hyller nær havet der ørna ikke tør å komme. Ulempe: støy eller skitt." },
    { grad: 3, sp: "I Tromsø var det 13 par i 2017 og 380 par i 2022.\n\na) Hvor mange par mer ble det?\n\nb) Omtrent hvor mange ganger så mange?\n\nc) Kan vi være sikre på at alle er nye krykkjer i verden? Forklar.", linjer: 4, svar: "a) 367. b) 380 : 13 = omtrent 29 ganger. c) Nei. Mange kan ha flyttet dit fra fuglefjell og hus andre steder." },
    { grad: 4, sp: "Torskekvoten ble satt ned til 285 000 tonn i 2026. Skriv ett argument fra en fisker som er imot, og ett fra en forsker som er for. Begge skal ha påstand, belegg og grunn.", linjer: 6, svar: "For eksempel fisker: Kvoten bør ikke settes så lavt. Mange båter får ikke nok å leve av. Uten inntekt må folk flytte. Forsker: Kvoten må ned. Tellinger viser at det er blitt færre voksne torsk. Fisker vi like mye som før, blir det for få som kan gyte." },
    { grad: 5, sp: "Et nytt område i nord skal brukes til enten nasjonalpark eller havn for turistskip. Lag en plan for hvordan dere ville bestemt dere: Hva må dere vite, hvem må dere spørre, og hvordan kan dere passe på at valget kan rettes opp?", linjer: 8, svar: "Et godt svar tar med hvilke arter som lever der og hvor sårbare de er, hva folk lever av, at samer som bruker området skal bli hørt, hva som skjer på lang sikt, en prøvetid eller grense for antall skip, og måling hvert år." }
  ] },

  { navn: "Vindhullet", ferd: ["nf7-tradisjon"], km: "KM13851 KM13844", antall: 1, inn: [
    `Mandag 26. oktober ligger det rim på bakken. Klassen er invitert til **Máret**. Hun driver med rein, slik familien hennes har gjort i generasjoner, og flokken hennes går på Skorva om høsten.

Det var Máret som reddet veien fra en stor feil. Steinen fra tunnelen skulle egentlig legges i Djupskaret. Hun sa nei. «Der går **flyttveien**,» sa hun. «Reinen har gått der så lenge noen husker. Fyller dere igjen skaret, kommer den seg ikke ned til vinterbeitet.» Steinen ble lagt et annet sted. Norge har en lov om at samene skal bli spurt før det tas avgjørelser som angår dem. Det heter **konsultasjon**.

### Kunnskap uten bok

**Tradisjonell kunnskap** er det folk har lært av å leve i et område og gitt videre i generasjoner. På nordsamisk heter den **árbediehtu**. Den ligger i det man gjør, i det man forteller, og i språket. Den er ikke noe som var. Den blir brukt og endret hver dag.

Se på noen av ordene Máret bruker når hun snakker om snø og is:`,
    { tab: [["Nordsamisk", "Omtrent på norsk", "Hvorfor det betyr noe"], ["muohta", "snø", "det vanlige ordet"], ["čuohki", "hard is over beitet", "Reinen kommer ikke ned til laven"], ["ritni", "tykk rim på trærne", "Tunge greiner, vanskelig å se langt"], ["njeadgat", "snøen føyker langs bakken", "Spor blir borte"]], t: "Forskeren Ole Henrik Magga regner med at nordsamisk har 175–180 ordstammer om snø og is." },
    `Et ord som *čuohki* er en hel værmelding i seg selv. Det sier at det har regnet og så frosset, at beitet er stengt, og at flokken må flyttes. Forskere som måler snø, har lært å lete etter akkurat de lagene ordene beskriver.

### Slik møtes to slags kunnskap

Tradisjonell kunnskap og vitenskap har ulike styrker:`,
    { tab: [["Tradisjonell kunnskap", "Vitenskap"], ["ett sted, svært lang tid", "mange steder, ofte kort tid"], ["læres ved å være med og høre", "læres ved forsøk, tall og skrift"], ["prøvd i praksis: Den må virke", "prøvd av andre som leter etter feil"]] },
    `Det finnes mange eksempler på at de har hjulpet hverandre. Lenge før noen kunne forklare det, hengte folk i Lofoten torsk på hjell om vinteren. **Tørrfisken** kan ligge i årevis. I dag vet vi hvorfor: Uten vann kan ikke bakteriene vokse, og kulda holder dem og fluene unna mens fisken tørker.

Fiskerne fant tilbake til de beste plassene uten kart. De brukte **méd**: to landemerker på linje, og så to til.`,
    { f: med(), t: "Der linjene krysser hverandre, er plassen. Satellittene i en GPS bruker en lignende idé." },
    `Ikke alt gammelt er riktig. Noen råd om vær stemmer, og andre er bare artige rim. Da gjør man som med all annen kunnskap: Man lytter, spør og prøver. Og man spør *om lov*. Kunnskapen tilhører dem som har båret den videre, og de skal ha æren for den.

### Navnet på fjellsiden

Over kaffen legger Runa fram kartet med stripa av reinroser. Máret setter fingeren på det, nøyaktig der stripa møter den gamle veien. Hun ser på det lenge.

«Der er **Bieggaráigi**,» sier hun.

*Biegga* betyr vind. *Ráigi* betyr hull.`,
    { les: "Det Máret fortalte", tekst: "«Bestemora mi, áhkku, gikk forbi der som jente. Det var et hull i fjellet, ikke større enn ei gryte. Sommer som vinter kom det vind ut av det. Ungene la fjær foran, og så fløy de. Var de heldige, ble fjærene sugd inn i stedet. Hun sa at det ikke var alle dager det blåste like godt. Best var det når månen var full, og når den var helt borte. Da kunne det rive lua av deg.\n\nDa veien kom i 1971, fylte de hullet med stein. Ingen spurte hva det het.»", av: "Gjengitt av Nadia, etter lov fra Máret" },
    `Det blir stille rundt bordet. Så reiser Teodor seg og henter loggen fra vindmåleren. Sterkest den 11. og 12. oktober. Svakest den 19. og 20.

«Når var det nymåne?» spør han.`,
    { visste: "Stedsnavnet Bieggaráigi og fortellingen til Máret er laget til denne boka. Men ordene er ekte, og slike navn finnes over hele Sápmi. *Jávri* er innsjø, *johka* er elv, *várri* er fjell og *jeaggi* er myr. Kjenner du ordene, forteller kartet deg hvordan landet ser ut." },
    LOGG(6, "24. til 26. oktober. Noe er galt!\n\nHver dag har lufta snudd litt *seinere* enn dagen før. Lørdag morgen snudde den klokka 06.22. Vi ventet omtrent 07.00 på søndag. Men den snudde **05.59**.\n\n*Sivert:* Fjellet har begynt å gå for fort!\n\n*Iben:* Nei. Det er *vi* som har stilt klokka. Natt til søndag gikk vi over til vintertid. Fjellet bryr seg ikke om hva klokka er.", doegn(["1024", "1025", "1026"], { tid: true, maks: 640 })),
    `Iben har rett, og det er mer enn en morsom feil. Et menneske, en maskin eller en vekkerklokke følger tida *vår*. Fjellet gjør det ikke. Det følger noe annet. Noe som er litt for seint ute hver eneste dag.`,
    { gjor: "**Du trenger:** noen som er minst femti år eldre enn deg, og noe å skrive på.\n\n1. Spør om ett råd om naturen de lærte som barn: om vær, planter, fisk, sopp, snø eller dyr.\n2. Skriv ned hvem de lærte det av, og hvor det gjelder.\n3. Kan rådet prøves? Lag en plan: Hva måler du, hvor mange ganger, og hva er kontrollen?\n4. Prøv det hvis det er trygt. **Smak aldri på ville planter eller sopp for å teste et råd.**\n5. Fortell hva du fant, til den som lærte deg det. Spør om lov før du deler det med klassen.", navn: "Undersøkelse: et råd med lang reise" }
  ], oppg: [
    { grad: 1, sp: "Hva er *tradisjonell kunnskap*? Skriv to måter den blir gitt videre på.", linjer: 2, svar: "Kunnskap folk har lært av å leve i et område og gitt videre i generasjoner. For eksempel ved å være med og gjøre, gjennom fortellinger, ord og stedsnavn." },
    { grad: 2, sp: "Bruk ordene fra teksten. Hva slags sted er det trolig?\n\na) Stuorajávri\n\nb) Guhkesjeaggi\n\nc) Čáhppesvárri", svar: "a) en innsjø (jávri) b) ei myr (jeaggi) c) et fjell (várri)" },
    { grad: 3, sp: "Forklar hvorfor tørrfisk kan ligge lenge uten å råtne. Hva visste folk, og hva har forskningen lagt til?", linjer: 4, svar: "Folk visste *at* det virket, og når og hvor fisken måtte henge. Forskningen har forklart *hvorfor*: Bakterier trenger vann for å vokse, og kulda bremser dem mens fisken tørker." },
    { grad: 4, sp: "Hvorfor var det viktig å spørre Máret før tunnelen ble bygd, og ikke etterpå? Bruk to eksempler fra teksten.", linjer: 5, svar: "Steinen ville stengt flyttveien til reinen, og det er vanskelig å flytte stein etterpå. Da veien kom i 1971, ble vindhullet fylt uten at noen spurte, og kunnskapen om det var nær ved å gå tapt." },
    { grad: 5, sp: "Áhkku sa at det blåste best når månen var full eller helt borte. Fullmåne var det 26. september og 26. oktober, nymåne 10. oktober. Sammenlign med loggen fra vindmåleren (del 5). Passer det? Er det et *bevis* for at månen gjør det? Hva må dere finne ut mer om?", linjer: 7, svar: "Det passer: Lufta gikk sterkest 11. og 12. oktober, like etter nymåne, og svakest 19. og 20., like etter halvmåne, midt mellom nymåne og fullmåne. Men det er bare en sammenheng, og bare for én måned. For å kalle det en årsak må de forklare *hvordan* månen kan flytte luft inne i et fjell, og se om det gjentar seg." }
  ] }
  ],
  sam: ["Gruppene ligger inni hverandre. **Virvelløse dyr** er blant annet leddyr, bløtdyr, pigghuder, leddormer og nesledyr.", "Et **særtrekk** er en løsning. Slektskap ser du på greinene i slektstreet, ikke på utseendet.", "Bare omtrent **en tidel** av energien går videre til neste ledd. Miljøgift hoper seg opp.", "Et godt **tiltak** treffer årsaken. Tell før og etter, og ha en kontroll.", "I nord trengs ulike tiltak: fredning, kvoter, verneområder og mindre utslipp.", "**Tradisjonell kunnskap** og vitenskap har ulike styrker. Spør om lov, og gi æren til dem som har kunnskapen."] }
]];
}
