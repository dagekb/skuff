/* KRLE 8, kapittel 8: De store spørsmålene. Her kommer løsningen på saken: ikke røp den i ordlista, på baksiden eller i andre kapitler. */
BOKER["krle-8"].mer = [...(BOKER["krle-8"].mer || []), () => {
const v = BOKER["krle-8"].v(), { rom, F1, HVEM, skrad, FA, S, INK, SVAK, SERIF, P, L, C, R, TX, TL, rd, fig, mork, lys, toning } = v;
// Sirkelen av det du kan gjøre noe med (Epiktet)
const kanikke = () => fig(640, 300, C(320, 150, 144, "#d9dfe3") + C(320, 150, 82, FA.sjo) + TL(320, 136, ["Det jeg kan", "gjøre noe", "med"], { s: 19, v: 800, f: "#fff", lh: 25 }) + TX(320, 48, "Det jeg ikke styrer", { s: 17, v: 800, f: S }) +
  TL(24, 60, ["været", "hva andre tenker", "det som er skjedd"], { a: "start", s: 17.5, v: 500, lh: 27 }) + TL(616, 60, ["å spørre om hjelp", "hva jeg sier videre", "hvem jeg setter", "meg ved siden av"], { a: "end", s: 17.5, v: 500, lh: 27, f: INK }) + L("M182 104Q200 108 210 118", SVAK, 1.8) + L("M480 116Q420 134 386 146", SVAK, 1.8), { maks: 580, alt: "En stor sirkel med det jeg ikke styrer: været, hva andre tenker, det som alt er skjedd. Inni er en mindre sirkel med det jeg kan gjøre noe med: å spørre om hjelp, hva jeg sier videre, hvem jeg setter meg ved siden av." });
// Løsningen: utsikten fra stolene i 1974–2008
const utsikt = () => { const st = "#4a443c", stol = (x, y) => `<g transform="translate(${x} ${y})">` + R(-15, -15, 30, 30, "#e9d8bd", 4, 1.8, "#8a6a42") + L("M-15 17H15", "#8a6a42", 5) + `</g>`; return fig(640, 420, R(14, 14, 612, 120, "#eef1f1", 0, 3, st) + R(14, 134, 612, 78, "#ece6d8", 0, 3, st) + R(120, 212, 506, 194, "#cbd2bd", 0, 3, st) + R(14, 212, 106, 194, "#f3eee2", 0, 3, st) +
  P("M255 128L196 330L372 330L333 128Z", "#ffe08a", 0, S, `opacity=".5"`) + R(252, 129, 84, 9, "#7f9fb0") + R(240, 208, 104, 8, "#ece6d8") + C(294, 112, 13, "#ffcf4a", 2.4, "#b5811e") + Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return L(`M${rd(294 + 18 * Math.cos(a))} ${rd(112 + 18 * Math.sin(a))}L${rd(294 + 27 * Math.cos(a))} ${rd(112 + 27 * Math.sin(a))}`, "#b5811e", 2.4); }).join("") +
  [[256, 262], [326, 258], [258, 318], [328, 322]].map(([x, y]) => stol(x, y)).join("") + L("M240 212L190 246", "#8a5a38", 6) + TX(150, 60, "Operasjon", { s: 20, v: 800, f: S }) + TX(66, 180, "gangen", { s: 18, f: "#5d564c" }) + TL(500, 84, ["lampa: lyser så lenge", "de opererer"], { s: 18, v: 700, f: S, lh: 23 }) + L("M328 108Q360 92 398 86", S, 1.8) + TX(520, 380, "114 Kapell", { s: 20, v: 800, f: S }) + TL(520, 262, ["alteret står", "i den andre", "enden"], { s: 17, v: 500, f: "#4b5240", lh: 22 }) + TL(67, 296, ["112", "Bad"], { s: 17, f: "#5d564c", lh: 22 }) + TX(292, 372, "stoler ved døra", { s: 18, v: 700, f: S }), { maks: 600, alt: "Gangen sett ovenfra. Fire stoler står rett innenfor døra til kapellet og vender mot en lampe over døra til operasjonsavdelingen på den andre siden av gangen." }); };
// Rommet slik gruppa foreslår det
const forslag = () => { const r = rom(56, 296, 150); return skrad(r.skall() + r.lyskjegle() + r.vindu() + r.dor({ apen: .75, gang: "#ffe9ac" }) + r.slitt() + r.flate([[0, 3.22, 1.75], [0, 3.36, 1.75], [0, 3.36, 1.89], [0, 3.22, 1.89]], "#ffcf4a", 1.6, "#b5811e") + r.strek([[2.0, 2.75, .01], [2.7, 2.05, .01]], FA.sjo, 5) + r.strek([[2.42, 2.05, .01], [2.7, 2.05, .01], [2.7, 2.33, .01]], FA.sjo, 5) +
  r.sett([[1.5, r.skap(1.2, .06, { apent: 1, hyller: [[.46, [[.1, .24, .2, "#8d3f3a"], [.42, .24, .2, "#2f5d6b"], [.76, .24, .2, "#6d5a2d"], [1.1, .22, .22, "#c9a271"]]], [.86, [[.12, .1, .26, "#7a4a28"], [.3, .12, .28, "#3c6e71"], [.46, .1, .24, "#b5533f"], [.8, .1, .2, "#fbf6e6"], [.98, .1, .2, "#fbf6e6"]]], [1.26, [[.16, .14, .2, "#284b63"], [.4, .1, .24, "#a9762e"], [.9, .3, .14, "#8aa17a"]]]] })], [5.1, r.stol(1.05, 3.72, "v") + F1(r, "d", 1.05, 3.72, { pose: "sitt", r: "v" })], [5.5, r.stol(1.05, 4.35, "v")], [5.4, r.stol(4.5, .95, "n") + F1(r, "c", 4.5, .92, { pose: "sitt", r: "n" })], [4.6, r.stol(3.6, .95, "n")], [6.3, r.stol(5.3, 1.6, "n")], [7.7, r.stol(5.3, 2.5, "n")], [6.6, r.stol(2.4, 4.4, "v")], [7.5, r.stol(3.3, 4.4, "v")], [8.4, F1(r, "b", 4.4, 3.8, { pose: "gulv", r: "n", klaer: "#a3684a" })]]), { alt: "Forslaget til Rom 114: et åpent skap med bøker, tepper og lys, en pil i gulvet mot sørøst, to stoler ved den åpne døra, og flere plasser ved vinduet og på gulvet." }); };
return [
{ navn: "De store spørsmålene", f: v.natt(),
  laer: ["å skille mellom spørsmål som kan slås opp, og spørsmål som må leves med", "å gjøre rede for hva noen filosofer, religioner og livssyn sier om frihet, mening, lidelse og død", "å reflektere over hvem du er, og hva du skylder andre, i en stor verden", "å samle det du har lært, i en begrunnet innstilling"],
  inn: [
    { les: "Referat, uten møte", av: "Rom 114, natt til torsdag 3. juni, klokka 03.20. Til stede: Teodor", tekst: `**Sak 1: Referenten får ikke sove.** Referenten skal opereres klokka åtte. Det er fjerde gang, så han kan det. Det hjelper litt på dagen.

    **Sak 2: Rommet.** Det er helt stille her. Jeg har tatt den ene stolen bort til vinduet. Man ser parkeringshuset og én stjerne, som viste seg å være et fly.

    **Sak 3: Eventuelt.** Hva om det går galt? Sannsynligheten er liten. Vetle har regnet på det for meg, og jeg tror han mente det pent. Men det er ikke tallet jeg lurer på.

    Tror jeg på noe? Jeg har skrevet «vet ikke» på det spørsmålet i alle skjemaer siden jeg var ti. Nå er klokka 03.31, og jeg vet fortsatt ikke. Det føles annerledes å ikke vite det om natta.

    **Vedtak:** Ingen.` },
    `Hittil i boka har de fleste spørsmålene hatt svar som kan sjekkes eller begrunnes. Når kom skiltet? Hva betyr *sharia*? Hvilket grep er det? Teodors spørsmål er av en annen type.

    De er ikke bedre eller finere. Men alle mennesker møter dem før eller siden, og religioner og livssyn er blant annet det folk har laget for å slippe å møte dem alene.`
  ],
  del: [
  { navn: "Spørsmål uten fasit", km: "KM14619", inn: [
    `«Hvor langt er det til månen?» kan måles. «Hva skal vi ha til middag?» kan bestemmes. «Hvorfor finnes jeg?» kan verken måles eller bestemmes. Slike spørsmål kalles **eksistensielle**. De handler om å være til.

    At et spørsmål ikke har fasit, betyr ikke at alle svar er like gode. Du kan svare mer eller mindre *ærlig*, og med bedre eller dårligere *grunner*. Du kan også leve med spørsmålet en stund. Dikteren Rainer Maria Rilke rådet en ung mann til akkurat det for over hundre år siden.`,
    { f: F.bilde("livssyn", { navn: true, anim: false }), t: "Noen av spørsmålene mennesker alltid har stilt." },
    `### Hvem er jeg?
    **Identitet** er svaret på hvem du er. Det har mange deler: familie, språk, kropp, interesser, tro, minner og hva andre ser når de ser deg. Noen deler har du fått, og noen har du valgt. De fleste er en blanding.

    Lidia er født i Norge, ber på *ge’ez* i kirken, snakker tigrinja med bestemor, drømmer på norsk og svarer «herfra» når folk spør hvor hun er fra. Så spør de «Ja, men *egentlig*?». «Det ordet», sa hun på møte to, «er det minst høflige i språket». Hun hører til flere steder. For henne er det ikke et problem som skal løses. Det er et svar.

    ### Er jeg fri?
    Den franske filosofen **Jean-Paul Sartre** (1905–1980) mente at mennesker ikke er ferdig laget når de blir født. En saks er laget *til* noe. Du er ikke det. Du blir til gjennom det du velger. Det er en gave, og det er også litt av en jobb, for da kan du ikke skylde på at du bare *er* sånn.

    Den danske filosofen **Søren Kierkegaard** (1813–1855) skrev at friheten kan gjøre oss svimle, omtrent som når man ser ned i et dypt stup. Angst var for ham ikke bare en feil. Den var et tegn på at noe står på spill.

    **Simone de Beauvoir** (1908–1986), som levde livet sitt nær Sartre, var enig i mye, men minnet om noe han hadde lett for å glemme: Samfunnet former oss, og noen får langt færre valg enn andre. Hun skrev særlig om hvordan jenter blir *gjort* til det andre forventer.

    ### Er det en mening?
    Her svarer mennesker svært ulikt, og de svarer ulikt også innenfor samme tro.`,
    { tab: [["Hvem", "Et vanlig svar"], ["Mange kristne", "Gud har skapt og elsker hvert menneske og vil noe med det."], ["Mange muslimer", "Livet er en gave og en prøve. Vi har ansvar for hvordan vi bruker det."], ["Mange jøder", "Oppgaven er å gjøre verden litt helere, én handling om gangen."], ["Mange buddhister", "Å se klart, slippe taket i begjæret og ha medfølelse."], ["Mange humanister", "Det finnes ingen ferdig mening. Vi lager den selv, sammen."]], t: "Fem svar. «Mange» betyr ikke alle." },
    { tenk: "Teodor svarer «vet ikke». Er det et livssyn, en pause eller en måte å slippe unna på?", svar: "Det kan være alle tre. Noen kaller seg agnostikere og mener at man *ikke kan* vite. Da er det et standpunkt. For andre er det en pause mens de tenker. Og noen ganger er det en måte å slippe å si det til andre. Bare den det gjelder, vet hvilken." }
  ], oppg: [
    { grad: 1, sp: "Hvilke av spørsmålene er eksistensielle? a) Når ble sykehuset bygd? b) Hva er et godt liv? c) Hvor mange bein har en edderkopp? d) Er jeg fri til å velge?", svar: "b) og d)" },
    { grad: 2, sp: "Hvem mente hva? Sartre, Kierkegaard, de Beauvoir. a) Friheten kan gjøre oss svimle. b) Vi blir til gjennom valgene våre. c) Samfunnet former oss, og noen får færre valg.", svar: "a) Kierkegaard b) Sartre c) de Beauvoir" },
    { grad: 3, sp: "Skriv ti svar på spørsmålet «Hvem er jeg?». Sett F ved det du har fått, V ved det du har valgt, og B ved det som er begge deler. Du trenger ikke vise lista til noen. Hva overrasket deg?", svar: "Det finnes ikke noe riktig svar. Mange oppdager at det de er mest stolt av, er en blanding: De fikk et talent og valgte å øve, eller de fikk en familie og valgte å være med i den." },
    { grad: 4, sp: "Finn en svakhet ved Sartres tanke om at vi er helt frie. Finn også noe som er sterkt ved den.", svar: "Svakhet: Fattigdom, sykdom, krig og forventninger setter grenser, og det er lett å si at folk har valgt noe de ikke kunne velge bort. Styrke: Den minner om at vi nesten alltid har *noe* å velge, om så bare hvordan vi møter det som skjer, og at vi ikke er dømt til å fortsette som før." },
    { grad: 5, sp: "Du leser hver dag om mennesker du aldri kommer til å møte: en flom i Pakistan, en streik i Frankrike, en familie på flukt. Hva skylder du dem? Bruk ett svar fra tabellen, én tankegang fra kapittel 6 og ditt eget syn.", svar: "For eksempel: En humanist kan si at vi lager mening sammen, og da er grensa mellom «vi» og «dem» tilfeldig. Nærhetsetikken sliter her, for vi ser dem ikke, mens konsekvensetikken sier at lidelse teller like mye langt borte. Et eget syn kan skille mellom det jeg må, det jeg bør, og det ingen kan kreve av en ungdom." }
  ] },

  { navn: "Når det gjør vondt", ferd: ["kr8-eksistens"], km: "KM14619", inn: [
    `I 34 år har folk skrevet i gjesteboka om natta. Nesten ingen har skrevet noe klokt. Det er kanskje derfor den er så god å lese.

    ### Hvorfor er det så mye vondt?
    Hvis det finnes en god Gud som kan alt, hvorfor får barn kreft? Spørsmålet er gammelt og har et eget navn, *det ondes problem*. Troende har ikke latt være å se det. Det står midt i Bibelen.

    I **Jobs bok** mister Job alt: barna, helsa og alt han eier. Vennene kommer og sitter hos ham i sju dager og sju netter uten å si et ord. Det er det beste de gjør. Så begynner de å snakke. De sier at han må ha gjort noe galt, for Gud er rettferdig. Job nekter. Til slutt taler Gud og gir vennene uretten, men forklarer aldri *hvorfor*. Mange jøder og kristne leser boka som et vern mot å gi den som lider, skylden.

    I islam ser mange på vanskelige tider som en prøve, og på tålmodighet som en dyd. I buddhismen er lidelse noe alle møter, og veien ut går gjennom å slippe det vi klamrer oss til. Mange humanister sier at verden ikke er rettferdig av seg selv. Den blir det bare så langt vi gjør den til det.

    ### Å ha noe å leve for
    Legen **Viktor Frankl** (1905–1997) var jøde fra Wien og overlevde nazistenes konsentrasjonsleirer. Han mente at mennesker kan bære svært mye hvis de har noe å leve *for*: en oppgave, noen de er glad i, eller en måte å møte det vonde på når det ikke kan endres. Han mente ikke at lidelse er bra. Kan den fjernes, skal den fjernes. Og han visste at mange som hadde nok å leve for, likevel ble drept.

    ### Døden
    Mange tror på et liv etter døden, og mange gjør det ikke. Kristne og muslimer håper på oppstandelse og et liv hos Gud. Mange hinduer og buddhister tror på gjenfødsel. Den greske filosofen **Epikur** (341–270 før Kristus) mente at vi ikke trenger å frykte døden: Når vi er her, er den ikke her, og når den er her, er ikke vi her lenger. Humanister sier gjerne at vi lever videre i det vi har betydd for andre.

    Epikurs tanke er elegant. Den hjelper likevel lite den som er redd for å miste *noen andre*.`,
    { feil: "Mange tror at man må ha noe klokt å si til en som sørger, og holder seg unna fordi de ikke har det.", rett: "Jobs venner gjorde det bra helt til de åpnet munnen. «Jeg vet ikke hva jeg skal si, men jeg er her» holder lenge. En brødskive holder også. Og husk å spørre igjen etter tre uker, når alle andre har sluttet." },
    `### En stor verden i lomma
    Du får nyheter fra hele kloden hver dag. Ingen på din alder har noen gang visst så mye om så mange ulykker, og det kan gi vondt i magen. De gamle **stoikerne** hadde et råd. En av dem, *Epiktet*, hadde vært slave og visste noe om å ikke bestemme selv. Han sa: Skill mellom det du kan gjøre noe med, og det du ikke styrer. Bruk kreftene på det første.`,
    { f: kanikke(), t: "Epiktets skille. Rådet er ikke at resten er uviktig, men at det er der du kan begynne." },
    { eks: "Bruk Epiktets skille på Teodors natt.", navn: "Slik kan det gjøres", los: ["**Styrer ikke:** om operasjonen går bra, at klokka går sakte, at han har den kroppen han har.", "**Kan gjøre noe med:** spørre nattsykepleieren om hen kan sitte der litt, si til mor at han er redd, bestemme hva han vil høre på når han sovner.", "**Innvending:** Er det ikke litt kaldt? Noen ganger *vil* man være redd sammen med noen, ikke sortere. Ja. Derfor står «spørre om hjelp» innerst."] },
    `Det han gjorde, var å gå ut i gangen. Nattsykepleieren het Yusuf og spilte kabal. De snakket om fotball i førti minutter. Så sov Teodor.

    ### Når det blir for tungt
    Det er vanlig å være trist, redd eller tom av og til, og store tanker hører ungdomstida til. Men blir det mørkt over tid, skal du ikke bære det alene. Si det til en voksen du stoler på eller helsesykepleieren på skolen. **Alarmtelefonen for barn og unge** har nummer **116 111**, og **Mental Helse** har **116 123**. Begge er åpne hele døgnet, også klokka 03.20. Er noen i akutt fare, ring **113**.`
  ], oppg: [
    { grad: 2, sp: "Hva gjør vennene til Job riktig, og hva gjør de galt?", svar: "Riktig: De kommer, og de sitter stille sammen med ham i sju dager. Galt: De forklarer lidelsen med at han må ha gjort noe galt." },
    { grad: 3, sp: "Hva mente Frankl at mennesker trenger for å bære mye? Hvorfor er det viktig at han *ikke* sa at lidelse er bra?", svar: "Noe å leve for: en oppgave, noen å være glad i eller en måte å møte det vonde på. Hvis lidelse var bra, ville det ikke vært noen grunn til å hjelpe folk ut av den, og man kunne gitt skylden til dem som ikke klarte seg." },
    { grad: 5, sp: "Skriv et brev til en som sitter i Rom 114 en natt. Du vet ikke hvem det er, eller hva hen tror på. Hva kan du skrive som passer for alle, uten at det blir tomt?", svar: "Gode brev lover ikke at alt går bra og sier ikke hva personen bør tro. De kan være konkrete: hvor kaffen står, at andre har sittet der før, at det er lov å gråte, at det blir morgen klokka omtrent fire i juni. Det som passer for alle, er oftere en handling enn en forklaring." }
  ] },

  { navn: "Møte 8", km: "KM14619 KM14612", inn: [
    { les: "Referat, møte 8", av: "Rom 114, tirsdag 8. juni. Til stede: Teodor (med ni sting), Sumaya, Elias, Lidia, Vetle, Bergljot og Solveig Aune (81), renholder 1974–2009", tekst: `**Sak 1: Velkommen.** Solveig gikk en runde langs veggene. Hun sa at de burde ha vasket listene. Så gikk hun bort til døra, dro en stol etter seg og satte seg i det slitte feltet med ansiktet ut mot gangen. Hun gjorde det uten å se etter hvor det var.

    **Sak 2: Lyset.** Teodor spurte. Solveig så på oss, en etter en.

    «Har dere ikke skjønt det? *Lampa*», sa hun. «Over døra til operasjon. Den hang der», og hun pekte tvers over gangen, på en dør der det nå står «Lønn og personal». «Den lyste så lenge de holdt på. Når den slukna, var de ferdige.»

    Det var helt stille.

    «De fikk ikke sitte i gangen, for sengene skulle fram. Venteplassen lå i andre enden, og derfra så du ingenting. Men herfra så du den. Hvis døra sto åpen. Og hvis noen hadde satt fram en stol.»

    Bergljot: «Dørpumpa. Det var *deg*.»

    Solveig: «I tretti år.»

    Bergljot: «Den lampa har jeg byttet pære i selv.»` },
    `Slå opp i kapittel 1 og les de seks linjene i gjesteboka én gang til. *Det lyser ennå. Kl. 04.10: slukna. Takk. Lyste hele natta.*

    Ingen av dem handler om et stearinlys, et sabbatslys, Guds nærvær eller en lyskaster. De handler om noen som lå på et bord på den andre siden av gangen, og om en som satt og så på en lampe.`,
    { f: utsikt(), t: "Utsikten fra stolene. Sammenlign med vedlegg 9 i kapittel 5." },
    `### Alt lå der
    Gå gjennom sporene. Stolene vendte mot døra (vedlegg 7). Pumpa ble koblet fra (vaktmesterboka). Etasjeplanen viste «Operasjon» rett overfor (vedlegg 9). Avdelingen flyttet i september 2008, og i oktober skrev noen at det ikke var noe lys her lenger (vedlegg 8). Og folk i den nye gangen setter seg på gulvet der de ser *døra* (vedlegg 10 og 11).

    Hvorfor så ingen det? Fordi alle så etter noe *religiøst*. Rommet het Kapell, og derfor måtte lyset bety noe hellig. Vetle så etter noe som kunne telles. Bergljot ble spurt om lys i rommet og svarte helt riktig at det bare var lysrør i taket. Hun ble aldri spurt om gangen. Det er lett å le av i juni. I januar hadde du kanskje en teori selv.

    Hent fram lappen fra kapittel 1. Hva hadde du skrevet? Hvis du tok feil, er du i godt selskap: fem i ungdomsrådet, en driftsleder som har vært der siden 1991 og en KI-tjeneste. Hvis du hadde rett, så se etter *hvilket* spor som avgjorde det. Det er det du har lært.`,
    { tenk: "Var lampa hellig?", svar: "Den var en signallampe til 40 watt, kjøpt inn av et sykehus. For dem som satt der, var den likevel det viktigste i verden, og noen ba mens de så på den. Hvis hellig betyr noe som er satt til side fra det vanlige og som man ser på med alt man har, kan svaret være ja. Bruker du en annen definisjon, blir det nei. Ordene fra kapittel 1 avgjør ikke, men de hjelper deg å si hva du mener." },
    `### Hva rommet egentlig var
    Elias sa det først: «De ba jo. Mange av dem.» Vetle: «Og mange gjorde det ikke. *Jeg tror ikke på noe. Satt her likevel.*» Begge hadde rett, og ingen av dem trengte å ta noe tilbake. Rommet var et kapell for noen, et venterom for andre og begge deler for de fleste. De trengte tre ting: å *vite* at det ikke var over, å slippe å være alene, og at noen hadde tenkt på dem på forhånd og satt fram en stol.

    Så skrev de innstillingen.`,
    { les: "Innstilling fra ungdomsrådet ved Skarvik sykehus", av: "Vedtatt i møte 8. juni", tekst: `**1.** Rommet skal hete **Rom 114**. Kapell sier for mye til noen, og Stillerom sier for lite til andre. Under nummeret skal det stå: «Åpent for alle. Du kan be, tie, gråte, synge lavt eller bare sitte.»

    **2.** Alt som hører til en tro eller et livssyn, ligger i et *åpent skap*: kors, ikon, Bibel, Tanakh, Koranen, bønnetepper, sabbatslys med pære, meditasjonsputer, en bok med dikt og et teppe til den som fryser. Det kan tas fram og settes tilbake. Ingen må spørre.

    **3.** En pil i gulvet viser sørøst, og et merke på veggen viser øst.

    **4.** To stoler skal alltid stå ved døra, vendt ut. En ny lampe i rommet og en i gangen ved operasjon lyser så lenge det opereres. Avdelingen styrer dem med en bryter. Der ute skal det stå fire stoler.

    **5.** Det slitte feltet i gulvet skal få ligge.

    **6.** Boka skal ligge framme.` },
    { tab: [["Post", "Kroner"], ["Skap og det som ligger i det", "38 000"], ["Åtte stoler til rommet, fire til gangen", "46 000"], ["To lamper med bryter", "47 000"], ["Lys som kan dempes", "16 000"], ["Lav vask på badet ved siden av", "24 000"], ["Pil, merke, skilt og gjestebok", "3 500"], ["Til sammen", "174 500"]], t: "Budsjettet. Grensa var 180 000 kroner." },
    `En egen vask i rommet, som både Sumaya og Lidia ønsket seg, kostet 70 000. Den ble for dyr. Badet vegg i vegg får i stedet en lav kran der man kan vaske hender og føtter. Det er et **kompromiss**: Ingen fikk alt. De 5 500 kronene som var igjen, gikk til filmapparatet på barneavdelingen. Det var ikke nok. Det skrev de også.`,
    { f: forslag(), t: "Vedlegg 16: forslaget. Tegnet av Sumaya Warsame. Pila i gulvet viser sørøst." },
    { les: "To merknader", av: "Skrevet inn i innstillingen etter ønske fra dem det gjelder", tekst: `**Elias Haugland** mener at korset burde ha hengt synlig, fordi den som trenger det mest, kanskje ikke orker å åpne et skap. Han støtter resten.

    **Vetle Bråten** mener at skapet burde ha stått på et kontor og blitt hentet fram ved behov, fordi et rom for alle bør begynne tomt. Han støtter resten, og særlig stolene.` },
    `En innstilling med to som er uenige, er ikke en dårlig innstilling. Den som leser den om tretti år, får vite hva som var vanskelig. Det er den samme tanken som i Talmud.`
  ], oppg: [
    { grad: 1, sp: "Hva var «lyset»? Forklar det med én setning til en som ikke har lest boka.", svar: "En lampe over døra til operasjonsavdelingen på andre siden av gangen, som lyste så lenge en operasjon varte, og som pårørende så på fra stoler innenfor døra til kapellet." },
    { grad: 2, sp: "Finn minst fire spor som pekte mot lampa, og skriv hvor i boka de står.", svar: "For eksempel: stolmerkene (vedlegg 7), døra som ble holdt åpen (vaktmesterboka), etasjeplanen (vedlegg 9), flyttingen i 2008 (vedlegg 8), linjene om at lyset «slukna» på bestemte klokkeslett (kapittel 1), mannen Hanna så ved døra (kapittel 3), svaret «Her ser du i det minste døra» (vedlegg 11)." },
    { grad: 3, sp: "Hvorfor hjalp det ikke å spørre Bergljot om lys i rommet? Hva sier det om hvordan man bør spørre?", svar: "Hun svarte riktig på det hun ble spurt om. Spørsmålet hadde en antakelse i seg: at lyset var *i* rommet. Åpne spørsmål («Hva kunne man se herfra?») er bedre når du ikke vet hva du leter etter." },
    { grad: 4, sp: "Finn behovet bak hvert av de seks punktene i innstillingen. Hvilket punkt er du mest uenig i? Skriv en merknad på tre setninger.", svar: "For eksempel: 1: å føle seg velkommen. 2: å slippe å spørre. 3: å gjøre det riktig uten å lete. 4: å vite, og å ikke være alene. 5: å huske. 6: å få sagt noe. En god merknad sier hva du støtter, hva du er uenig i, og hvorfor." },
    { grad: 5, sp: "Vetle sier at et rom for alle bør begynne tomt. Elias sier at et tomt rom heller ikke er nøytralt. Hvem har rett? Bruk ordene *livssynsnøytral* og *livssynsåpen*, og ett eksempel fra et annet sted enn et sykehus.", svar: "Livssynsnøytral: Ingen tro skal synes. Livssynsåpen: Alle kan synes. Et tomt rom gir ingen fordeler, men kan si at tro er noe man bør gjøre et annet sted. Et åpent rom gir plass, men de største gruppene fyller det lettest. Skoler, flyplasser og fengsler har det samme spørsmålet. Et godt svar innrømmer hva ens egen løsning koster." }
  ] },

  { navn: "Test deg selv", inn: [
    `Nå er det din tur. Hele boka har handlet om ett rom på tretti kvadratmeter. Du kan bruke det samme arbeidet på et annet sted: et stille hjørne på skolen, en gravplass, et klubbhus, en flyplass, et asylmottak eller et rom på en ferge.

    ### Din egen innstilling
    1. **Velg stedet**, og beskriv det med de sju sidene fra kapittel 1. Hvem bruker det nå?
    2. **Finn kilder**: minst ett tall, én tekst og ett menneske. Bruk de fem spørsmålene på hver av dem.
    3. **Skriv et skjema** med «ber om» og «trenger» for minst fem ulike mennesker. Minst ett av dem skal være uten religion, og minst to skal ha samme religion og være uenige.
    4. **Finn historien**: Hva har stedet vært før? Hva endret det, og hva kom først?
    5. **Drøft ett dilemma** med Redskap 5, og si hva som går tapt.
    6. **Skriv innstillingen** på høyst én side, med et budsjett og minst én merknad fra noen som er uenig.
    7. **Spør hvem som ikke er spurt.** Gå og spør.

    Det siste punktet er det eneste som ikke kan gjøres fra en stol.`,
    { f: v.gjestebok([["9.6.2027", "Første linje i ny bok. Lampa kommer i august. Teodor"], ["12.8.2027", "Den lyser nå."]], [["12.8.2027", "Kl. 16.50: slukna. Hun er våken."], ["13.8.2027", "Takk for stolen."]], "Fire linjer i den nye gjesteboka fra juni og august."), t: "Vedlegg 17: den nye gjesteboka." },
    `### Det du kan nå
    Du kan forklare tre religioner innenfra uten å tro på dem, og utenfra uten å gjøre narr. Du vet at ingen av dem har bare én stemme. Du kan lese et tall om tro og spørre hva det måler. Du kan finne ut om noe er en årsak eller bare et sammentreff. Du har fire spørsmål til et vanskelig valg og fem trinn når de kolliderer. Du vet hva en stråmann er, og kommer til å oppdage at du har laget en selv, sannsynligvis i løpet av uka.

    Neste år møter du hinduismen, buddhismen og humanismen på nærmere hold, og folk som tror på helt andre måter. Du trenger ikke begynne forfra. Redskapene er de samme, og det er spørsmålene også.`,
    { tab: [["Redskap", "Spør", "Kapittel"], ["1 Sju sider", "Hvilken side er viktigst for dem det gjelder?", "1"], ["2 Tall", "Hva er målt, av hvem og når?", "1"], ["3 Kilder", "Hvem har laget den, og hva mangler?", "1"], ["4 Endring", "Hva kom først, og er det flere årsaker?", "5"], ["5 Dilemma", "Hvem blir berørt, og hva går tapt?", "6"], ["6 Uenighet", "Hva er vi uenige om, og hva trenger den andre?", "7"]], t: "Seks redskaper, seks spørsmål" },
    `### Tre ting det er lett å glemme
    **Ordene er verktøy, ikke bokser.** «Muslim», «kristen», «humanist» og «vet ikke» sier noe om et menneske, men aldri alt. Teodor, Lidia og Turi ville alle krysset av i en rute på et skjema. Ingen av dem ligner på ruta.

    **Et tall er et svar på et spørsmål.** Hvor mange som er medlem, hvor mange som tror, og hvor mange som ber, er tre ulike tall. Den som bare oppgir ett av dem, har enten dårlig plass eller en mening.

    **Den som er uenig med deg, har ofte sett noe du ikke har sett.** Elias så dem som ikke orker å lete. Vetle så dem som føler seg som gjest. Rommet ble bedre av begge, og det ble best av en som ingen hadde tenkt på å spørre.

    ### Før prøven
    Les sammendragene, og prøv å forklare hvert fagord høyt for noen som ikke går i klassen din. En katt duger, men en lillebror stiller bedre spørsmål. Der du begynner å si «liksom» og «på en måte», er det et hull. Slå opp der, og bare der.

    Velg så ett av redskapene og bruk det på noe som står i avisa i dag. Det tar et kvarter, og det er den beste øvingen som finnes, for prøven kommer til å handle om noe du ikke har lest om før.

    Hva som er sant om Gud, livet og døden, har boka ikke sagt noe om. Det var meningen. Den har bare prøvd å sette fram en stol.`
  ], oppg: [
    { grad: 1, sp: "Skriv navnet på den hellige boka og huset for bønn i kristendommen, jødedommen og islam.", svar: "Kristendommen: Bibelen, kirke. Jødedommen: Tanakh (med Toraen), synagoge. Islam: Koranen, moské." },
    { grad: 2, sp: "Hva er forskjellen? a) religion og livssyn b) medlemskap og tro c) normativ og beskrivende d) krav og behov", svar: "a) Et livssyn kan være religiøst eller ikke. En religion er en slags livssyn. b) Medlemskap er å stå på en liste, tro er det man mener er sant. c) Normativ sier hvordan noe bør være, beskrivende hvordan det er. d) Krav er det man sier at man vil ha, behov er det man trenger." },
    { grad: 3, sp: "Kristendom, jødedom og islam forteller alle om Abraham. Finn to likheter og to forskjeller mellom de tre religionene. Velg forskjeller tilhengerne selv ville ha nevnt.", svar: "Likheter: én Gud, hellige skrifter, bønn, omsorg for fattige. Forskjeller: synet på Jesus (Guds sønn, ikke en del av troen, profet), synet på Muhammed, hvilke bøker som gjelder, og hviledag eller fellesbønn på ulike dager." },
    { grad: 3, sp: "Velg ett av de seks redskapene i boka. Forklar det til en i sjette klasse med et eksempel fra friminuttet.", svar: "For eksempel Redskap 4: «At det begynte å regne da Ole kom, betyr ikke at Ole lagde regnet. Du må sjekke hva som kom først, og om det finnes andre grunner.»" },
    { grad: 4, sp: "«KRLE handler om hva andre tror. Jeg tror ikke på noe, så jeg trenger det ikke.» Skriv et svar på åtte til ti linjer. Bruk minst tre eksempler fra boka, og ingen stråmenn.", svar: "Et godt svar begynner med det som er rett: Ingen må tro noe, og faget skal ikke få noen til å tro. Så kan det vise at faget gir redskaper (kilder, tall, årsaker, etikk), at også den som ikke tror, har et livssyn og et spørsmål klokka 03.20, og at man skal bo, arbeide og sitte på venterom med mennesker som tror." },
    { grad: 5, sp: "Boka har én svakhet du selv kan finne: Den er skrevet av noen, med et bestemt utvalg. Hva mangler? Hvem fikk mye plass, og hvem fikk lite? Skriv et brev til forfatteren på en halv side, med ett råd til neste utgave.", svar: "For eksempel: Kristendommen får mest plass, og det bestemmer læreplanen. Kvinner, barn og folk uten makt er sjelden med i historien. Alle ungdommene i gruppa er ganske greie. Bruk redskapene: Er boka normativ eller beskrivende? Hvem er ikke spurt?" }
  ] }
  ],
  sam: ["**Eksistensielle** spørsmål handler om å være til. De har ingen fasit, men man kan svare mer eller mindre ærlig og med bedre eller dårligere grunner.", "**Identitet** har mange deler. Noe har du fått, og noe har du valgt.", "**Sartre:** Vi blir til gjennom valgene våre. **Kierkegaard:** Friheten kan gjøre oss svimle. **De Beauvoir:** Samfunnet former oss, og noen får færre valg.", "**Jobs bok** kan leses som et vern mot å gi den som lider, skylden. **Frankl** mente at vi kan bære mye når vi har noe å leve for.", "**Epikur** mente at døden ikke er noe å frykte. **Stoikerne** rådet oss til å skille mellom det vi kan gjøre noe med, og det vi ikke styrer.", "Det som hjelper den som har det vondt, er ofte mennesker, ikke svar. **116 111** og **116 123** er åpne hele døgnet.", "Når du skal lage noe for mange: Finn behovene, sjekk sporene, spør den som ikke er spurt, og skriv ned hva dere er uenige om."] }
]; }];
