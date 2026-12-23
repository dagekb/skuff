/* KRLE 8, kapittel 7: Å snakke sammen */
BOKER["krle-8"].mer = [...(BOKER["krle-8"].mer || []), () => {
const v = BOKER["krle-8"].v(), { FA, S, INK, SVAK, SERIF, P, L, C, R, TX, TL, rd, fig, mork, lys } = v;
// To isfjell: kravene over vannet, behovene under
const isfjell = () => fig(640, 400, R(0, 0, 640, 128, "#e8eef0") + R(0, 128, 640, 272, "#b3cdd5") +
  P("M56 128L78 70L132 26L206 40L250 128Z", "#fbfdfd", 2, "#8fb0ba") + P("M382 128L408 50L500 20L584 52L604 128Z", "#fbfdfd", 2, "#8fb0ba") + L("M0 128H640", "#6f98a6", 3) +
  P("M28 129H262L338 200L384 268L330 344L214 388H104L30 312L10 210Z", "#e3eff1", 2, "#8fb0ba") + P("M378 129H612L630 210L610 312L530 372H426L310 344L256 268L302 200Z", "#e3eff1", 2, "#8fb0ba", `opacity=".78"`) +
  P("M320 183L338 200L384 268L330 344L320 348L310 344L256 268L302 200Z", "#cfe0b9", 2, "#8fb0ba") +
  TL(153, 80, ["«Korset skal", "opp igjen!»"], { s: 18, v: 800, f: S, lh: 24 }) + TL(496, 80, ["«Ingen religiøse", "ting!»"], { s: 18, v: 800, f: S, lh: 24 }) +
  TL(136, 196, ["Den som trenger", "Gud midt på natta,", "skal slippe å lete", "eller spørre om lov."], { s: 18, v: 500, f: S, lh: 25 }) + TL(504, 196, ["Den som ikke tror,", "skal slippe å føle", "seg som gjest i", "et annet hus."], { s: 18, v: 500, f: S, lh: 25 }) +
  TL(320, 252, ["Alle skal", "høre til", "her."], { s: 20, v: 800, f: "#2c4a1e", lh: 26 }) + TX(12, 24, "Det de sier", { a: "start", s: 16, f: "#4d6a74" }) + TX(628, 392, "Det de trenger", { a: "end", s: 16, f: "#25434d" }), { maks: 600, alt: "To isfjell. Over vannet står kravene: Korset skal opp igjen, og Ingen religiøse ting. Under vannet står behovene, og der overlapper isfjellene: Alle skal høre til her." });
const fireslag = () => fig(640, 268, [["FAKTA", "Hva er sant?", "Sjekk en kilde.", FA.sjo], ["ORD", "Hva mener du med det?", "Bli enige om betydningen.", "#a9762e"], ["VERDIER", "Hva er viktigst?", "Forklar og lytt.", FA.natt], ["INTERESSER", "Hvem får hva?", "Finn en løsning.", "#8a4a44"]].map(([t, a, b, f], i) => { const y = 6 + i * 65; return R(6, y, 178, 56, f, 6) + TX(95, y + 35, t, { s: 19, v: 800, f: "#fff", ls: .8 }) + R(190, y, 444, 56, "#f3eee2", 6) + TX(204, y + 24, a, { a: "start", s: 18, v: 700, f: S }) + TX(204, y + 46, b, { a: "start", s: 17, v: 500, f: "#4b443b" }); }).join(""), { maks: 580, alt: "Fire slags uenighet: Fakta: sjekk en kilde. Ord: bli enige om betydningen. Verdier: forklar og lytt. Interesser: finn en løsning." });
// Chatten i gruppa: [hvem, linjer, farge, høyre]
const chat = l => { let y = 12, u = ""; for (const [h, t, f, m, bi] of l) { const b = Math.max(...t.map(s => s.length)) * 9.1 + 34, H = t.length * 23 + 17 + (bi ? 122 : 0), B = bi ? Math.max(b, 236) : b, x = m ? 626 - B : 14; u += TX(m ? 622 : 18, y + 14, h, { a: m ? "end" : "start", s: 15.5, v: 700, f: SVAK }) + R(x, y + 21, B, H, f, 12) + (bi ? bi(x + 12, y + 32) : "") + TL(x + 16, y + 45 + (bi ? 122 : 0), t, { a: "start", s: 18, v: 500, f: S, lh: 23 }); y += H + 34; } return fig(640, y, u, { maks: 540, alt: "En gruppechat. " + l.map(([h, t]) => h + ": " + t.join(" ")).join(" ") }); };
const gulvbilde = (x, y) => R(x, y, 212, 112, "#cbd2bd", 4) + `<ellipse cx="${x + 74}" cy="${y + 66}" rx="58" ry="34" fill="#e6dfb8"/>` + R(x, y, 212, 22, "#d9cfbc") + R(x + 138, y, 66, 66, "#ece6d8", 0, 4, "#7b5230") + C(x + 171, y + 22, 9, "#d8b295") + P(`M${x + 157} ${y + 64}v-20q0 -12 14 -12t14 12v20z`, "#9db4c4") + `<circle cx="${x + 171}" cy="${y + 36}" r="31" fill="none" stroke="${FA.rust}" stroke-width="3"/>`;
// Et bilde som deles videre: 1, 5, 25, 125
const spredning = () => { const rad = (n, y, r, f) => { const g = 600 / n; return Array.from({ length: n }, (_, i) => C(20 + g / 2 + i * g, y, r, f)).join(""); }, mr = (n, y0, r, per) => Array.from({ length: n }, (_, i) => C(20 + (600 / per) * (i % per + .5), y0 + Math.floor(i / per) * (r * 2 + 3), r, FA.rust)).join(""); return fig(640, 250, TX(320, 18, "én sender til fem", { s: 17, v: 500 }) + rad(1, 40, 11, FA.brun) + rad(5, 82, 10, "#9a5b3a") + rad(25, 122, 8, "#a8553f") + mr(125, 160, 5.4, 32) + TX(320, 238, "Etter tre runder har 156 mennesker bildet.", { s: 18, v: 700 }), { maks: 560, alt: "En person sender til fem, som sender til fem hver. Etter tre runder har 1 + 5 + 25 + 125 = 156 mennesker bildet." }); };
return [
{ navn: "Å snakke sammen", f: v.mote(),
  laer: ["å finne ut hva en uenighet egentlig handler om", "å gjenkjenne fire uheldige grep, og å la være å bruke dem selv", "å ta et annet perspektiv uten å gi opp ditt eget", "å drøfte hva som er rett når du skriver, deler, lover og sier unnskyld"],
  inn: [
    { les: "Referat, møte 7", av: "Rom 114, tirsdag 18. mai. Til stede: alle", tekst: `**Sak 1: Forslag til innstilling.** Tre uker igjen. Elias foreslo at korset skal opp igjen der det hang. Vetle foreslo at rommet skal være helt uten religiøse ting. Det gikk omtrent slik:

    Elias: «Det var et kapell i 34 år. Du kan ikke bare viske det ut.»

    Vetle: «Så du mener at muslimer ikke skal få komme inn?»

    Elias: «Det sa jeg ikke! Sånn er det alltid med humanister, dere hater alt som er hellig.»

    Vetle: «Enten er rommet for alle, eller så er det en kirke. Velg.»

    Elias: «Du bryr deg ikke om folk. Du bryr deg om tall.»

    Etter det sa ingen noe på en stund. Man kunne høre ventilasjonen.

    **Sak 2: Bergljot** satte på kaffe til seg selv og saft til oss og sa at nå skulle vi ta den samtalen én gang til, men uten å være så dumme.` },
    `Elias og Vetle er begge gode til å snakke. De er venner, og de vil det samme i mye større grad enn de tror. Likevel brukte de under ett minutt på å bli uvenner.

    Kapitlet handler om hva som skjedde i det minuttet, og om hva du kan gjøre når det er ditt minutt.`
  ],
  del: [
  { navn: "Hva er vi uenige om?", km: "KM14618", inn: [
    `Uenighet har dårlig rykte. Men tenk deg et samfunn der alle er enige. Enten er det svært lite, eller så er det noen som ikke tør å si fra. Nesten alt du setter pris på, er blitt til fordi noen var uenige: stemmerett for kvinner, religionsfrihet, og at jorda går rundt sola.

    Religioner er også fulle av den. Talmud er bygd av den, og de fire lovskolene i sunniislam har levd side om side med den i tusen år. En tradisjon som ikke tåler uenighet, må enten splitte seg eller slutte å tenke.

    Målet er altså ikke å bli *kvitt* uenigheten. Målet er å være uenige om det riktige.

    ### Fire slags uenighet
    Bergljots første spørsmål var: «Hva er det dere krangler om?» Det viste seg at de kranglet om fire ting på én gang.`,
    { f: fireslag(), t: "Fire slags uenighet, og hva som hjelper. Den samme krangelen kan inneholde alle fire." },
    `**Fakta:** Hang korset der i 34 år? Ja. Det kan sjekkes i vaktmesterboka, og da er den saken ferdig. Det er forbløffende hvor lenge folk kan krangle om noe de kunne ha slått opp.

    **Ord:** Hva mener de med «for alle»? Elias mente at alle skal *få komme inn*. Vetle mente at alle skal *føle seg hjemme*. Begge sa «for alle», og begge trodde de var uenige om saken.

    **Verdier:** Hva er viktigst: å ta vare på en tradisjon eller å stille alle likt? Det finnes ikke noe oppslagsverk for det. Her må man forklare og lytte, og kanskje ende med å være uenige.

    **Interesser:** Det er bare én vegg der alle ser. Hvem får den? Slike spørsmål kan løses med kreativitet, bytte og måling.

    ### Under det folk sier
    Så spurte Bergljot én gang til: «Hvorfor?» Og da de hadde svart, spurte hun «hvorfor» igjen, som en treåring. Etter tre runder var de et annet sted.`,
    { f: isfjell(), t: "Over vannet står kravene langt fra hverandre. Under vannet møtes behovene." },
    `Et **krav** er det noen sier at de vil ha. Et **behov** er det de trenger. Krav kan være umulige å forene. Behov er det sjeldnere, for et behov kan dekkes på flere måter.

    I kapittel 2 skilte vi mellom det folk *ber om*, og det de *trenger*. Nå gikk Sumaya gjennom alle brevene, lappene og tellingene og satte dem i et skjema.`,
    { tab: [["Hvem", "Ber om", "Trenger"], ["Renata", "en katolsk prest", "nattverd og fem minutter i fred"], ["Hanna", "sabbatslys", "å slippe å føle seg feil"], ["En pårørende", "et sted å be", "å vite at det er lov å be høyt"], ["Overlegen", "kontorer", "et rolig sted å ta samtaler"], ["De på gulvet", "ingenting", "å se døra"]], t: "Vedlegg 12: Sumayas skjema" },
    `Teodor stirret på den nederste raden. De eneste som ikke ba om noe, var de som satt på det kaldeste stedet.`,
    { tenk: "To søsken krangler om den siste appelsinen og deler den i to. Etterpå viser det seg at den ene ville ha saften og den andre skallet til en kake. Hva var kravet, hva var behovet, og hva var feilen?", svar: "Kravet var likt: hele appelsinen. Behovene var ulike: saft og skall. Feilen var at ingen spurte hvorfor. En rettferdig deling ga begge halvparten av det de kunne ha fått." }
  ], oppg: [
    { grad: 1, sp: "Hvilken slags uenighet er det? Fakta, ord, verdier eller interesser? a) «Det er 22 elever i klassen.» «Nei, 23.» b) «Vi vil begge ha rommet på torsdag.» c) «Det er viktigere å være ærlig enn å være snill.» d) «Er hun *religiøs*? Hun går jo aldri i kirken.»", svar: "a) fakta b) interesser c) verdier d) ord" },
    { grad: 2, sp: "Hva er forskjellen på et krav og et behov? Gi et eksempel fra ditt eget liv.", svar: "Et krav er det du sier at du vil ha. Et behov er det du egentlig trenger. For eksempel: Kravet «Gå ut av rommet mitt!» kan ha behovet «Jeg trenger å være i fred en stund»." },
    { grad: 3, sp: "Finn behovet under kravene: a) «Musikken i garderoben må av!» b) «Hun må gi meg telefonen sin så jeg får se.» c) «Ingen skal ha caps i timen.»", svar: "For eksempel: a) trenger ro før en kamp, eller tåler ikke teksten b) er redd for at noen snakker om hen c) vil se ansiktene og vite om elevene følger med. Du kan ikke være sikker før du har spurt." },
    { grad: 4, sp: "Velg en uenighet fra nyhetene eller skolen. Del den opp i fakta, ord, verdier og interesser. Hvilken del kan løses i dag, og hvilken blir igjen?", svar: "For eksempel mobilforbud. Fakta: Blir elevene mer konsentrerte? Ord: Er en klokke med skjerm en «mobil»? Verdier: Frihet mot ro. Interesser: Lærere, elever og foreldre som vil nå barna sine. Fakta og ord kan ofte avklares. Verdiene blir igjen, men uenigheten er blitt mindre." },
    { grad: 5, sp: "Kan alle uenigheter løses ved å finne behovene under? Finn ett eksempel der det *ikke* er nok, og forklar hvorfor.", svar: "Nei. Hvis noen krever at en gruppe ikke skal ha samme rettigheter som andre, holder det ikke å finne et behov for trygghet under. Behovet kan møtes på andre måter, men kravet må avvises. Også når det virkelig finnes bare én av noe, må noen få nei." }
  ] },

  { navn: "Når samtalen går galt", ferd: ["kr8-uenighet"], km: "KM14618", inn: [
    `Les replikkene fra referatet én gang til. Det er bare fem. I dem finnes fire grep som ødelegger nesten enhver samtale, og som nesten alle bruker.`,
    { tab: [["Grep", "Hva det er", "I referatet"], ["Stråmann", "Å svare på noe den andre ikke har sagt", "«Så du mener at muslimer ikke skal få komme inn?»"], ["Generali­sering", "Å la noen stå for alle", "«Sånn er det alltid med humanister.»"], ["Falskt dilemma", "Å late som det bare finnes to muligheter", "«For alle, eller en kirke. Velg.»"], ["Person­angrep", "Å gå på personen i stedet for saken", "«Du bryr deg ikke om folk.»"]], t: "Fire uheldige grep" },
    `En **stråmann** er en mann av halm. Han er lett å slå ned, fordi du har laget ham selv. Det er det mest brukte grepet av alle, og det farligste, for den som bruker det, merker det ofte ikke. Vetle *trodde* at Elias mente det.

    Medisinen er å bygge en *stålmann* i stedet: Gjengi det den andre mener, så godt at hen sier: «Ja, akkurat det mener jeg.» Først da har du lov til å være uenig. Det er vanskeligere enn det høres ut. Prøv det på noe du er skikkelig uenig i.

    ### Tre slags samtaler
    I en **debatt** prøver du å vinne. I en **diskusjon** leter dere sammen etter det beste svaret. I en **dialog** prøver du å forstå. Alle tre er nyttige. Før et valg vil vi ha debatt. Når en gruppe skal bestemme seg, trengs diskusjon. Når to med ulik tro skal være venner, er dialog bedre enn begge.

    Det går galt når den ene tror at det er en dialog, mens den andre er midt i en debatt. Den ene åpner seg, og den andre noterer svake punkter.`,
    { f: F.bilde("samtale", { navn: true, anim: false }), t: "En god samtale. Legg merke til at den som lytter, også gjør noe." },
    `### Å bytte plass
    Å **ta et perspektiv** er å prøve å se saken slik den andre ser den. Det betyr ikke at du må bli enig. Du kan forstå hvorfor Elias vil ha korset opp, og fortsatt mene at det bør ligge i et skap.

    Bergljot ba dem om å bytte. Elias måtte forsvare Vetles forslag i to minutter, og omvendt. Elias, som pinsevenn: «Hvis jeg var syk, og det hang et symbol på veggen for noe jeg ikke trodde på, ville jeg kanskje følt at rommet tilhørte noen andre, og at jeg måtte oppføre meg.» Vetle, som humanist: «Hvis jeg trodde at Gud var der, ville det gjøre vondt å høre at han var flyttet til lager B.» Ingen av dem skiftet mening. Begge måtte tenke seg om før de svarte.

    ### Du og jeg
    «Du er alltid så frekk» er et **du-budskap**. Det handler om hvordan den andre *er*, og det eneste mulige svaret er «nei, det er jeg ikke». Et **jeg-budskap** forteller hva som skjedde, og hva det gjorde med deg: «Da du sa at jeg ikke bryr meg om folk, ble jeg lei meg, for jeg har brukt seks kvelder på dem.» Det siste er vanskelig å si. Det er også vanskelig å krangle med.`,
    { eks: "Skriv om samtalen mellom Elias og Vetle uten de fire grepene.", navn: "Slik kan den gå", los: ["**Elias:** «Det var et kapell i 34 år. Jeg er redd for at det blir borte hvis ingen kan se det.»", "**Vetle:** «Så det du er redd for, er at de som trenger det kristne, ikke finner det?» *Han gjengir, i stedet for å lage en stråmann.*", "**Elias:** «Ja. Midt på natta spør du ikke noen.»", "**Vetle:** «Det er et godt poeng. Jeg blir bekymret når jeg tenker på en som ikke tror, og som får beskjeden at rommet egentlig ikke er for henne.» *Et jeg-budskap.*", "**Elias:** «Må det være enten eller?» *Han bryter det falske dilemmaet.*", "**Resultatet:** De er fortsatt uenige. Men nå er de uenige om det samme."] },
    `### Grenser
    **Toleranse** er å godta at andre tenker og lever annerledes, også når du er uenig. Man trenger ikke toleranse for det man liker. Men toleransen har grenser. Trusler, vold og hets er ikke meninger man må tåle, og menneskerettighetene gjelder også når flertallet mener noe annet. Du har dessuten lov til å gå. «Jeg vil ikke snakke om dette nå» er en hel setning.`,
    { regel: "**1** Finn ut hva slags uenighet det er. **2** Gjengi den andres mening til hen sier ja. **3** Spør «hvorfor» til du finner behovet. **4** Hold deg til saken, og si *jeg*. **5** Let etter mer enn to muligheter. Dere trenger ikke bli enige.", navn: "Redskap 6: Å være uenig" }
  ], oppg: [
    { grad: 2, sp: "Hvilket grep er dette? a) «Du er jo bare åttendeklassing, hva vet du om det?» b) «Alle voksne er sånn.» c) «Er du ikke med oss, er du mot oss.» d) «Du vil ha mindre lekser? Så du synes at folk ikke skal lære noe?»", svar: "a) personangrep b) generalisering c) falskt dilemma d) stråmann" },
    { grad: 4, sp: "Bygg en stålmann: Velg noe du er uenig i, og skriv det beste argumentet for det på fire–fem linjer. Vis det til en som faktisk mener det. Hva sa hen?", svar: "Et godt svar bruker ikke ord som «påstår» eller «tror visst», og får med *grunnen* og ikke bare meningen. Hvis den andre sier «ja, og i tillegg …», er du nesten i mål." },
    { grad: 5, sp: "Skriv en samtale på minst ti replikker om et tema der religion og livssyn møtes, for eksempel skolegudstjeneste, matpakker eller helligdager. La den først gå galt og så bli bedre. Marker med en strek i margen hvor den snur, og forklar hva som gjorde det.", svar: "Vendepunktet er ofte et spørsmål som er ment på alvor, en gjengivelse («så du mener at …?») eller en innrømmelse («der har du et poeng»). Et godt svar lar begge ha gode grunner, også den du selv er uenig med." }
  ] },

  { navn: "Det du skriver, blir liggende", ferd: ["kr8-kommunikasjon"], km: "KM14620", inn: [
    `Du får svaret «ok.» på en melding. Er den andre sur? Stresset? Helt fornøyd? Ansikt til ansikt ville stemmen og øynene ha fortalt deg det. I en melding må du *gjette*, og mange gjetter på det verste. Den som skriver, har derfor ansvar for å være tydelig, og den som leser, for å spørre før hen dømmer.

    Alle måter å snakke sammen på har noe de er gode til. Det du sier høyt, er borte etterpå, og det er noen ganger en nåde. Det du skriver, kan leses igjen når du trenger det. Den eldste linja i gjesteboka er over femti år gammel, og du har lest den. Men det som kan leses igjen, kan også kopieres, sendes videre og leses av noen det aldri var ment for.

    ### Et fint bilde
    Etter møtet tok Sumaya et bilde av det slitte gulvet og sendte det i gruppechatten. Det ble et fint bilde.`,
    { f: chat([["Sumaya", ["sånn lyset faller nå ser man merkene"], "#e3e9e6", 0, gulvbilde], ["Elias", ["så bra!! la det ut på storyen min"], "#e3e9e6"], ["Lidia", ["Er det en dame i døra?"], "#f0dfc9", 1], ["Elias", ["ser ikke hvem det er da"], "#e3e9e6"], ["Lidia", ["Det gjør hun."], "#f0dfc9", 1]]), t: "Vedlegg 13: fra gruppechatten. Døra sto åpen, og ute i gangen gikk det en pasient i sykehusskjorte." },
    `Bildet hadde ligget ute i elleve minutter. Elias slettet det med en gang. Han var lei seg, og han hadde ikke gjort det av vond vilje. Men et sykehus er et sted der folk har rett til å være uten at noen vet det. Hun i døråpningen kan ha hatt grunner til ikke å fortelle det til noen.

    ### Fire spørsmål før du sender
    En **etisk problemstilling** er et spørsmål der noen kan bli skadet eller urettferdig behandlet av det vi velger. Når det gjelder kommunikasjon, kommer du langt med fire spørsmål:

    1. **Er det sant?** Og vet du det, eller har du bare hørt det?
    2. **Har jeg lov?** Både av loven og av den det gjelder.
    3. **Hvem kan det skade?** Se også i bakgrunnen, bokstavelig talt.
    4. **Ville jeg sagt eller vist det ansikt til ansikt?**

    ### Bilder og lov
    Hovedregelen i norsk lov er at du må ha samtykke før du deler et bilde av en person. Det står i åndsverkloven. Det finnes unntak, for eksempel for folkemengder og for ting som er viktige for allmennheten. Å dele *krenkende* bilder av noen, for eksempel nakenbilder eller bilder av vold, er straffbart. Et ja kan dessuten trekkes tilbake.

    Etikken går lenger enn loven. Mye er lovlig og likevel dårlig gjort.`,
    { f: spredning(), t: "1 + 5 + 25 + 125 = 156. Det er bare tre runder." },
    `Den som deler videre, har også et ansvar, selv om det var noen andre som begynte. Ingen snøfnugg i et skred føler seg skyldig.

    ### Ord som skader
    «Det er bare en spøk» er en setning som nesten alltid kommer *etter* at noe er gått galt. Humor kan samle folk. Den kan også la én sitte alene mens de andre ler. En vits om jøder og penger bygger på en løgn som har kostet mennesker livet, som du leste i kapittel 3.

    **Ytringsfrihet** er retten til å si det du mener, og den står i Grunnlovens paragraf 100. Den verner også upopulære og sårende meninger. Men den er ikke uten grenser. Straffeloven paragraf 185 forbyr hatefulle ytringer som blir sagt offentlig, det vil blant annet si grov hets mot folk på grunn av hudfarge, etnisk opprinnelse, religion eller livssyn, seksuell orientering, kjønnsidentitet eller funksjonsnedsettelse. At noe er lovlig, er heller ikke det samme som at det er lurt.

    ### Å overbevise og å manipulere
    Å **overbevise** er å gi noen gode grunner, slik at de kan tenke selv. Å **manipulere** er å få noen til å handle *før* de har tenkt, for eksempel med tidspress, skyldfølelse eller falske bilder. Prøven er enkel: Ville metoden fortsatt virket hvis du fortalte hva du holdt på med?

    ### Løfter og hemmeligheter
    Å holde på en hemmelighet er å være til å stole på. De aller fleste hemmeligheter er helt fine. Men tre slags er for farlige til å holdes: at noen er i fare, at noen planlegger å skade en annen, og at en voksen har bedt et barn om å tie om noe som ikke er greit. Da må en trygg voksen få vite det, også om du har lovet. Alarmtelefonen har nummer 116 111.`,
    { eks: "Ungdomsrådet vil trykke linjer fra gjesteboka på en plakat i rommet. «To timer på en trestol. Lyset og jeg.» er vakker. Er det greit?", navn: "Fire spørsmål i bruk", los: ["**Sant?** Ja, linja står der.", "**Lov?** Boka lå åpen, og hvem som helst kunne lese den. Men folk skrev til et kapell for førti år siden, ikke til en plakat. Omtrent halvparten har skrevet navn.", "**Skade?** En linje med navn og dato kan røpe at noen var alvorlig syk. En linje uten kan nesten ikke det. Men den som skrev den, kan kjenne seg igjen.", "**Ansikt til ansikt?** Hadde vi møtt henne, ville vi spurt.", "**Et svar man kan stå for:** Bruk bare linjer uten navn, dato og detaljer, og skriv på plakaten at den som kjenner igjen sin egen linje og vil ha den bort, kan si fra. Det som går tapt: De vakreste linjene har navn."] },
    { feil: "Mange tror at «Beklager hvis du ble såret» er en unnskyldning.", rett: "Ordet *hvis* sier at det kanskje ikke har skjedd, og *du ble såret* sier at problemet ligger hos den andre. En god unnskyldning sier hva *du* gjorde, viser at du forstår hvordan det var for den andre, og spør hva som kan gjøre det bedre." },
    { les: "Vedlegg 14: lapp i gangen utenfor operasjon", av: "Vetle Bråten, 11. mai", tekst: `«I april telte jeg folk som satt her, og skrev ned ting om noen av dere uten å si fra. Det var feil. Dere hadde nok å tenke på, og ingen skal måtte lure på om noen ser på. Notatene er makulert. Tallene har jeg beholdt, for de viser at dere trenger et bedre sted å sitte. Vil du snakke med meg, er nummeret under. Vetle, ungdomsrådet.»` }
  ], oppg: [
    { grad: 1, sp: "Hvilke fire spørsmål bør du stille før du deler noe?", svar: "Er det sant? Har jeg lov? Hvem kan det skade? Ville jeg sagt eller vist det ansikt til ansikt?" },
    { grad: 3, sp: "Finn minst tre ting i lappen til Vetle som gjør den til en god unnskyldning.", svar: "Han sier hva han gjorde, og at det var feil. Han viser at han forstår hvordan det kan ha vært. Han forteller hva han har gjort for å rette det opp. Han skriver ikke *hvis* eller *men*, og gir folk mulighet til å svare." },
    { grad: 4, sp: "Overbeviser eller manipulerer de? Begrunn. a) «Bare to igjen på lager! Kjøp innen 04:59!» b) «Her er tre grunner til å bli blodgiver, og én grunn til å la være.» c) «Hvis du virkelig var vennen min, hadde du sendt det bildet.»", svar: "a) Manipulerer med tidspress, særlig hvis det ikke stemmer. b) Overbeviser: Den gir grunner, også mot. c) Manipulerer med skyldfølelse. Den som ber slik, bør få nei, og du kan snakke med en voksen om det." },
    { grad: 5, sp: "En KI kan i dag lage en video der Elias «sier» at muslimer ikke er velkomne i Rom 114. Drøft hva som er galt med å lage den, dele den og le av den. Hvem har ansvar for hva? Hva kan den som ser den, gjøre?", svar: "Den som lager den, lyver om et menneske og bruker ham som middel. Den som deler, sprer løgnen og skaden, også om det var ment som en spøk. Den som ler, gir de andre lyst til mer. Den som ser den, kan sjekke kilden, la være å dele, si fra til Elias og en voksen og melde den til nettstedet. Slike videoer gjør også at folk slutter å tro på ekte opptak." }
  ] },

  { navn: "Test deg selv", inn: [
    `Mot slutten av møtet leste Teodor høyt fra gjesteboka. Han hadde lett etter linjer uten navn til plakaten, men stoppet ved noen *med*.`,
    { f: v.gjestebok([["12.3.1983", "Takk for at du satt med meg, Solveig."], ["19.11.1987", "Slukna 05.30. Gikk ut i gangen."], ["8.2.1994", "Takk for kaffen, Solveig."]], [["17.5.1998", "Solveig hadde rett. Det slukna før frokost."], ["26.1.2001", "Hils Solveig. Nå går han uten krykker."], ["28.8.2008", "Slukna 14.05. Det gikk bra!!!"]], "Seks linjer fra gjesteboka. Fire av dem nevner en som heter Solveig."), t: "Vedlegg 15: seks linjer. Navnet på andre personer er tatt ut, etter det du leste i 7C." },
    { les: "Referat, møte 7, sak 6", av: "Rom 114, tirsdag 18. mai", tekst: `Teodor: «Hvem er Solveig? Var hun prest?»

    Bergljot lo. Så sluttet hun å le.

    «Hun vasket her. Fra det åpnet, og til hun ble pensjonist. Det vil si, hun vasket halvparten av tida. Resten satt hun.»

    «Hvor er hun nå?»

    «Hun bor vel oppe i Bakken. Hun må være over åtti.»

    Lidia spurte om noen hadde snakket med henne. Bergljot sa at overlegen, presten, arkitekten, direktøren og møbelfirmaet hadde fått saken til uttalelse.

    «Men Solveig?»

    Bergljot satte fra seg koppen. «Nei», sa hun. «Det er det ingen som har tenkt på.»` },
    `Dette er en av de vanligste feilene når folk skal bestemme noe sammen, og den har ingenting med de fire uheldige grepene å gjøre. Man kan ha den fineste dialog i verden, med jeg-budskap og stålmenn, og likevel mangle den som vet svaret. Hun var ikke uenig med noen. Hun var bare ikke spurt.

    Spør derfor alltid, når en gruppe er blitt enig: *Hvem er ikke her?* Ofte er det den som ikke har tittel, ikke har tid eller ikke tror at noen vil høre. I store saker kan det være barn, folk som ikke snakker språket så godt, eller de som er for syke til å komme på møtet. Ser du på religionshistorien, er den full av slike hull. Vi vet mye om hva biskopene mente, og svært lite om hva kvinnene på bakerste benk tenkte.

    Du kan bruke det samme spørsmålet på deg selv. Er det en i klassen som aldri sier noe når dere diskuterer? Det kan bety at hen er enig. Det kan også bety at hen sluttet å prøve for lenge siden. Forskjellen er lett å finne ut. Du spør, og så venter du litt lenger enn det som er behagelig.

    Det finnes også en annen side av saken. Den som *ikke* er spurt, må få lov til å si nei. Solveig har kanskje ikke lyst til å snakke om det hun så og hørte i det rommet. Folk fortalte henne ting fordi hun var der, og fordi hun ikke skulle bruke det til noe. Det er en slags taushetsplikt, selv om ingen har skrevet den ned. Skal gruppa ringe henne, må de si hva de vil, hva det skal brukes til, og at det er helt i orden å la være.

    Teodor tok på seg å ringe. Han øvde først. «Hei, du kjenner ikke meg» var et dårlig utkast. «Hei, jeg heter Teodor, og jeg har lest om deg» var et mye bedre.

    ### Fire roller
    En vanskelig samtale går lettere når alle har en jobb. Vær fire sammen og velg en påstand, for eksempel «Skolen bør ha et stille rom», «Alle høytider bør nevnes på skolen» eller «Man skal si fra når en venn tar feil, også når andre hører på». Bytt roller etter tre minutter. Ingen trenger å si hva de selv tror på.`,
    { tab: [["Rolle", "Jobben", "Nyttig setning"], ["Taleren", "sier hva hen mener, og hvorfor", "«Jeg mener …, fordi …»"], ["Speilet", "gjengir meningen til taleren sier ja", "«Har jeg forstått deg rett hvis …?»"], ["Graveren", "spør til behovet kommer fram", "«Hva er viktigst med det for deg?»"], ["Vakta", "ser etter uheldige grep og hvem som mangler", "«Hvem har vi glemt?»"]], t: "Fire roller i en samtale" },
    `Når du repeterer kapitlet, kan du ta for deg den siste krangelen du var med på. Du trenger ikke fortelle om den til noen. Hva var dere uenige om: fakta, ord, verdier eller interesser? Brukte du et av de fire grepene? (Ja.) Hva var kravet ditt, og hva trengte du? Til slutt: Er det noen du skylder en unnskyldning? I så fall vet du nå hvordan den ikke skal begynne.`
  ], oppg: [
    { grad: 1, sp: "Hva er forskjellen på debatt, diskusjon og dialog?", svar: "I en debatt prøver du å vinne. I en diskusjon leter dere etter det beste svaret sammen. I en dialog prøver du å forstå den andre." },
    { grad: 2, sp: "Gjør om til jeg-budskap: a) «Du kommer alltid for sent!» b) «Du hører aldri etter.»", svar: "For eksempel: a) «Da jeg sto og ventet i tjue minutter, ble jeg kald og litt lei meg.» b) «Når du ser på telefonen mens jeg snakker, tror jeg at det ikke er viktig for deg.»" },
    { grad: 2, sp: "Kan du holde på hemmeligheten? a) En venn planlegger en overraskelse til søsteren sin. b) En venn skriver at hen skader seg selv. c) En trener ber deg om ikke å fortelle hjemme at dere har vært alene sammen. d) En venn tviler på om hen tror på Gud.", svar: "a) Ja. b) Nei. En trygg voksen må få vite det, også om du har lovet å tie. c) Nei. Voksne skal ikke be barn om å tie om slikt. d) Ja. Det bestemmer vennen din selv hvem som skal få vite." },
    { grad: 3, sp: "Hvem ble spurt om rom 114, og hvem ble ikke? Hva kan grunnen være til at ingen tenkte på Solveig?", svar: "Overlegen, presten, arkitekten, direktøren og møbelfirmaet ble spurt. Solveig ble ikke. Hun hadde ingen tittel, hun er pensjonist, og folk regnet kanskje med at en renholder bare vet noe om gulv. (Hun visste i hvert fall mye om gulvet.)" },
    { grad: 3, sp: "En unnskyldning lyder: «Sorry da, men du er litt hårsår også.» Finn feilene, og skriv en bedre.", svar: "Den sier ikke hva som ble gjort, den legger skylden på den andre med *men*, og den angriper personen. Bedre: «Jeg kalte deg noe stygt foran de andre. Det var urettferdig, og jeg skjønner at det var ekkelt. Jeg skal si til dem at det ikke stemte.»" },
    { grad: 3, sp: "Les chatten i vedlegg 13 én gang til. Hva gjorde Sumaya, Elias og Lidia riktig, og hva gjorde de galt? Hva kunne Sumaya ha gjort før hun sendte bildet?", svar: "Sumaya tok bildet for å dokumentere gulvet, men så ikke etter hva mer som var med. Elias delte uten å spørre, men slettet det med en gang da han forsto det. Lidia så på hele bildet og sa fra kort og tydelig. Sumaya kunne ha lukket døra, klippet bildet eller sett på det i ti sekunder først." },
    { grad: 4, sp: "Noen mener at man alltid skal si det man mener rett ut. Andre mener at man skal tie hvis det sårer. Drøft med to av tankegangene fra kapittel 6 og ett eksempel.", svar: "Plikt: Ærlighet er en regel vi trenger, men respekt er også det. Konsekvens: Å tie kan føre til at urett fortsetter, og å si alt kan skade uten nytte. Dyd: Den ærlige ligger mellom den falske og den sårende. Et eksempel kan være en venn som vil høre hva du synes om et dikt." },
    { grad: 4, sp: "Solveig kjenner historiene til mange som har sittet i rommet. Hva kan hun fortelle gruppa, og hva bør hun holde for seg selv? Lag en regel på høyst to setninger, og prøv den på ett lett og ett vanskelig tilfelle.", svar: "For eksempel: «Fortell hva rommet ble brukt til og hva folk trengte. Fortell aldri noe som gjør at noen kan kjennes igjen, uten at de har sagt ja.» Lett tilfelle: at mange ville ha kaffe. Vanskelig tilfelle: en historie som er så spesiell at naboene vil skjønne hvem det er, også uten navn." },
    { grad: 5, sp: "Velg en sak som ble bestemt på skolen din eller i kommunen det siste året. Finn ut hvem som ble spurt, og hvem som *ikke* ble det. Hva kunne de ha visst som ingen andre visste? Skriv det som et vedlegg på en halv side.", svar: "Et godt svar navngir grupper og ikke enkeltpersoner, bruker en kilde (referater er offentlige i kommunen) og sier hva slags kunnskap som mangler: for eksempel renholderen som vet hvor det søles, eller sjuåringene som vet hvor det er skummelt." },
    { grad: 5, sp: "«Alle skoler bør ha et rom for stillhet og bønn.» Skriv en stålmann på fire linjer for og en på fire linjer mot. Finn behovene under, og foreslå noe som møter begge så langt det går. Hva blir igjen av uenigheten?", svar: "For: Elever som ber, skal slippe å gjøre det i en trapp, og mange andre trenger også ro. Mot: Skolen skal være felles, plassen er knapp, og noen kan bli presset til å være med eller la være. Behovene kan være verdighet, ro og å slippe press. Et forslag kan være et stille rom med klare regler, åpent for alle. Uenigheten om hvor synlig tro bør være på en skole, blir igjen." }
  ] }
  ],
  sam: ["Uenighet kan handle om **fakta**, **ord**, **verdier** eller **interesser**. De trenger ulike løsninger.", "Et **krav** er det noen sier at de vil ha. Et **behov** er det de trenger. Under krav som kolliderer, kan det ligge behov som ikke gjør det.", "Fire uheldige grep er **stråmann**, **personangrep**, **generalisering** og **falskt dilemma**.", "I en **debatt** vil du vinne, i en **diskusjon** leter dere etter det beste svaret, og i en **dialog** vil du forstå.", "Et **jeg-budskap** sier hva som skjedde, og hva det gjorde med deg.", "**Toleranse** er å godta at andre tenker og lever annerledes. Trusler, vold og hets er ikke noe man må tåle.", "Før du deler: Er det sant? Har jeg lov? Hvem kan det skade? Ville jeg sagt det ansikt til ansikt?", "Å **overbevise** er å gi gode grunner. Å **manipulere** er å få noen til å handle før de har tenkt.", "En god unnskyldning sier hva *du* gjorde, uten *hvis* og *men*.", "Når alle er enige, spør: *Hvem er ikke her?*"] }
]; }];
