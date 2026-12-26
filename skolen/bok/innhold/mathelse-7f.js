/* Mat og helse 7, kapittel 6: Rundt bordet (fredag). Rammen, tallene og tegnesakene står i mathelse-7.js. */
{
const { S, NATT, SNO, VARM, ROD, GRONN, BLA, ORA, P, C, E, R, G, TX, strek, pil, fig, inn, seri, flate, klipp, HAND, blaatall, under, byste, plan } = BOKER["mathelse-7"].v;
// Svaret på lappen fredag morgen
const svarlapp = () => fig(640, 330, flate(0, 0, 640, 330, ["#dcc39b", "#c9aa7a"], 14) + blaatall(140, 170, 112) + G(436, 166, 1, `<g transform="rotate(2)">` + R(-178, -132, 356, 264, "#fffdf4", 3, 2.2) + [["1. Hva tåler du ikke?", -84, "#22356b", 24], ["Melk.", -46, "#1b6b4c", 32], ["2. Kommer du?", 10, "#22356b", 24], ["Ja. Tusen takk!", 48, "#1b6b4c", 32], ["T.", 104, "#1b6b4c", 34]].map(([t, y, f, s], i) => TX(i === 4 ? 128 : i % 2 ? -110 : -156, y, t, { ...HAND, s, a: "start", f })).join("") + `</g>`), "Den tomme tallerkenen med blå kant ved siden av lappen. Svarene er skrevet med blyant: Melk. Ja, tusen takk. Signert T.", 600);
// Fra hav til vidde: et snitt gjennom landet, med maten som kommer fra hvert sted
const snitt = () => { const st = [["hav", 76, 262, ["torsk", "torrfisk"]], ["øyer", 206, 238, ["lammekjott"]], ["åker", 326, 240, ["potet", "byggryn"]], ["fjell", 454, 141, ["brunost", "smor"]], ["vidde", 572, 166, ["reinkjott", "molte"]]];
  return fig(640, 340, klipp(`<rect width="640" height="340" rx="14"/>`, flate(0, 0, 640, 340, ["#cfe3f3", "#eef4ee"]) + P("M0 262H640V340H0Z", "#5fa0c4", 0) + P("M150 262C176 236 210 226 246 232C290 238 344 236 372 214C400 180 424 126 456 122C500 116 520 146 574 146C606 146 624 140 640 142V340H150C146 312 140 284 150 262Z", "#9dbb7c", 2.6) + P("M424 146C436 126 446 122 456 122C470 120 480 124 490 130L476 142L460 132L444 148Z", SNO, 0) + P("M150 262C146 284 146 312 150 340H640V300C500 312 300 296 150 262Z", "#a98a64", 0, "none", 'opacity=".55"') + strek("M0 262Q20 256 40 262T80 262T120 262T150 262", "#e4f2fa", 3) + st.map(([t, x, y, m]) => m.map((q, i) => inn(F.mat(q, { b: 120, skygge: false }), x - (m.length > 1 ? 52 : 28) + i * 50, y - (x > 400 ? 62 : 50), 56, 47)).join("") + R(x - 44, 298, 88, 28, "#fffdf6", 8, 2) + TX(x, 318, t, { s: 18 })).join("")), "Et snitt gjennom landet fra hav til vidde. Fra havet kommer torsk og tørrfisk, fra øyene lam, fra åkeren poteter og bygg, fra fjellet brunost og smør, og fra vidda reinkjøtt og molter", 640); };
// Pierogi i fire steg
const pierogisteg = () => fig(640, 220, flate(0, 0, 640, 220, ["#fbf1df", "#f1dfbd"], 14) + ["kjevle tynt", "stikk ut", "legg på fyll", "brett og klyp"].map((t, i) => { const x = 86 + i * 156, y = 96, d = "#f7e6bf"; return C(x, y, 66, "#fffdf6", 2) + [
  () => E(x, y + 10, 48, 30, d, 2.4) + `<g transform="rotate(-18 ${x} ${y - 8})">` + R(x - 34, y - 17, 68, 18, "#c48a52", 8, 2.4) + R(x - 50, y - 12, 17, 8, "#8a5a33", 4, 2) + R(x + 33, y - 12, 17, 8, "#8a5a33", 4, 2) + "</g>",
  () => E(x, y + 6, 52, 34, d, 2.4) + C(x - 20, y, 17, "#fff6dc", 2, "#b98f52") + C(x + 22, y + 10, 17, "#fff6dc", 2, "#b98f52") + P(`M${x + 6} ${y - 40}H${x + 38}L${x + 34} ${y + 4}H${x + 10}Z`, "#dff0f8", 2.2, "#5b7fb0", 'opacity=".85"'),
  () => C(x, y, 42, d, 2.4) + E(x, y, 19, 14, "#efcf7a", 2) + strek(`M${x - 8} ${y - 3}l5 4M${x + 4} ${y - 5}l5 4M${x - 2} ${y + 5}l6 2`, "#a86f2c", 2.6),
  () => P(`M${x - 48} ${y + 16}C${x - 44} ${y - 38} ${x + 44} ${y - 38} ${x + 48} ${y + 16}C${x + 30} ${y + 28} ${x - 30} ${y + 28} ${x - 48} ${y + 16}Z`, d, 2.6) + seri(9, k => strek(`M${x - 38 + k * 9.5} ${y + 23 - Math.abs(k - 4) * .9}v-9`, "#b98f52", 2.2))
][i]() + C(x - 52, y - 52, 15, ROD, 0) + TX(x - 52, y - 46, String(i + 1), { s: 18, f: "#fff" }) + TX(x, 198, t, { s: 19 }); }).join("") + [164, 320, 476].map(x => pil(x - 8, 96, x + 10, 96, S, 3)).join(""), "Fire steg: kjevle deigen tynt, stikk ut sirkler med et glass, legg på fyll, brett til en halvmåne og klyp kanten", 640);
// Kortet til mormor
const kort = () => fig(600, 240, flate(0, 0, 600, 240, ["#e9eef4", "#d5dee9"], 14) + G(300, 120, 1, `<g transform="rotate(-1.5)">` + R(-262, -98, 524, 196, "#fffbea", 5, 2.2) + strek("M-262 -58H262", "#d98a8a", 2) + [-24, 8, 40, 72].map(y => strek(`M-250 ${y}H250`, "#c9d8ea", 1.4)).join("") + TX(-240, -68, "Pierogi", { ...HAND, s: 30, a: "start", v: 700, f: "#22356b" }) + ["5 dl mel, varmt vann, olje, salt", "350 g poteter, 2 løk"].map((t, i) => TX(-240, -30 + i * 32, t, { ...HAND, s: 21, a: "start", f: "#5b6677" })).join("") + TX(0, 62, "Go\u015b\u0107 w dom, B\u00f3g w dom.", { ...HAND, s: 32, v: 700, f: "#1f4fa3" }) + `</g>`), "Et oppskriftskort skrevet for hånd. Øverst står det Pierogi, nederst: Gość w dom, Bóg w dom.", 540);
// Planen for festen, i minutter etter midnatt
const festplan = () => plan([["bidos", [[600, 630, "jobb", ""], [630, 720, "vent", "småkoker"], [720, 735, "jobb", ""], [735, 760, "vent", ""]]], ["gáhkku", [[570, 590, "jobb", ""], [590, 635, "vent", "hever"], [635, 690, "jobb", "steker"]]], ["pierogi", [[600, 690, "jobb", "lager"], [735, 775, "jobb", "koker"]]], ["eplesmuldre", [[690, 720, "jobb", ""], [720, 750, "vent", "ovn"]]], ["bordet", [[720, 765, "jobb", "dekker"]]]], { fra: 570, til: 795, hver: 15, slutt: 780, alt: "Tidslinje fra 9.30 til 13.15 for bidos, gáhkku, pierogi, eplesmuldre og borddekking. Alt er ferdig før klokka 13" });
// Langbordet. Tove sitter midt på, bak den blå tallerkenen
const langbord = () => fig(640, 330, flate(0, 0, 640, 330, ["#f6e6c8", "#ecd2a4"], 14) + R(214, 14, 212, 74, "#bcd9ee", 6, 2.6) + P("M214 88V66C260 54 300 72 340 60C376 50 404 62 426 58V88Z", SNO, 0) + G(330, 80, .56, R(-60, -44, 84, 38, ORA, 5, 3) + R(24, -34, 34, 28, ORA, 4, 3) + R(30, -30, 18, 14, "#dfeefa", 2, 2) + P("M58 -30L78 -36V-2L58 -4Z", "#8b95a5", 3) + C(-38, -4, 10, "#2b2f38", 2) + C(8, -4, 10, "#2b2f38", 2) + C(40, -4, 9, "#2b2f38", 2) + R(30, -44, 14, 9, "#ffd23f", 3, 2)) + strek("M320 14V88", "#fff", 4) + ["ylva", "emre", "kaia", "tove", "biret", "sander"].map((n, i) => byste(n, 70 + i * 100, 150, 1)).join("") + P("M0 214H640V330H0Z", "#fffdf6", 0) + strek("M0 214H640", "#cbb890", 3) + ["pierogi", "bidos", "gahkku", null, "salat", "bidos"].map((m, i) => { const x = 70 + i * 100; return m ? E(x, 246, 42, 20, "#fff", 2.2) + inn(F.rett(m, { b: 160, skygge: false }), x - 32, 216, 64, 48) : E(x, 246, 44, 21, "#fdfdfb", 2.4) + E(x, 246, 38, 17, "none", 4, "#3a6fb4") + inn(F.rett("pierogi", { b: 160, skygge: false }), x - 28, 220, 56, 42); }).join("") + [["torgeir", 190], ["oyvind", 320], ["trygve", 450]].map(([n, x]) => R(x - 54, 290, 108, 30, "#fffaf0", 8, 2) + TX(x, 311, { torgeir: "Torgeir", oyvind: "Øyvind", trygve: "Trygve" }[n], { s: 18 })).join(""), "Langbordet i spisesalen. Tove i lue sitter mellom elevene, bak tallerkenen med blå kant. Utenfor vinduet står brøytebilen", 640);
// De to gjestetallerkenene sett fra undersiden
const gjestene = () => fig(640, 230, flate(0, 0, 640, 230, ["#e9d3b2", "#d9b98d"], 14) + under(200, 114, 92) + C(440, 114, 92, "#f3f1ea", 2.6) + C(440, 114, 55, "#faf8f2", 2.2, "#b9b4a6") + `<g transform="rotate(-7 440 114)">` + TX(440, 124, "GJEST", { ...HAND, s: 32, v: 700, f: "#2b5597" }) + "</g>", "Undersiden av to tallerkener. På den ene står det GOŚĆ 94, på den andre GJEST", 560);

BOKER["mathelse-7"].mer = [...(BOKER["mathelse-7"].mer || []), () => [
{ navn: "Rundt bordet", f: svarlapp(),
  laer: ["forklare hvorfor norske og samiske konserveringsmetoder virker, og presentere én av dem for andre", "se hvordan landskapet har formet maten", "lage retter fra flere matkulturer og fortelle om dem", "planlegge et måltid der alle er med, og forklare hva fellesskapet betyr for helsa"],
  inn: [`Fredag klokka 06.20. Det har falt femten centimeter snø. Gårdsplassen er helt slett, og det finnes ikke ett spor.

Tallerkenen står tom og vasket på benken i bislaget. Oppå den ligger lappen. Noen har svart med blyant.

Kaia leser høyt. Så leser hun det en gang til, som om det kunne stå noe annet.

«*Melk.* Jeg hadde rett!»

«T», sier Emre. «Hvem heter noe på T?»

Alle ser på Torgeir. Så på Trygve.

«Jeg har melk i kaffen», sier Torgeir.

«Jeg spiser brunost på alt», sier Trygve. «Også på vaffel med syltetøy. Særlig på vaffel med syltetøy.»

Da er det altså en T de ikke kjenner. Og den kommer til middag om seks timer og førti minutter.`],
  del: [
  { navn: "Fisken som henger ute", ferd: ["mh7-konservering"], km: "KM13632", antall: [1, 1, 1, 1, 1], inn: [
    `Nede ved fjorden på Skarvøra står hjellen. Der henger tre hundre torsk to og to etter sporden og svinger i vinden. De har hengt siden februar, og de skal ikke ned før i juni.

«Råtner de ikke?» spør Sander.

Trygve banker på en av dem. Det høres ut som en planke. «Hva er det fisk er mest av?» spør han.

Svaret er **vann**. Fersk torsk er omtrent 80 prosent vann. Bakterier, gjær og muggsopp trenger vann akkurat som deg. Tar du det fra dem, står de stille.

### Fem ting mikrober vil ha

Å **konservere** er å behandle maten så den varer. Mikrober trenger *vann, varme, næring, tid* og et sted som *ikke er for surt*. Næringen kan du ikke fjerne, for det er jo den vi vil spise. Men alle metodene tar bort minst én av de andre tingene.`,
    { f: F.bilde("torkfisk"), t: "Tørrfisk på hjell. Nattekulde stopper bakteriene, og vinden tar vannet." },
    { tab: [["Metode", "Hva skjer?", "Norsk mat", "Samisk mat"], ["tørking", "vannet forsvinner", "tørrfisk, flatbrød", "tørket reinkjøtt"], ["salting", "saltet binder vannet", "klippfisk, fenalår", "saltet reinkjøtt"], ["røyking", "røyken hemmer mikrober og tørker utenpå", "røykelaks", "suovas (nordsamisk)"], ["syrning, sylting", "det blir for surt", "surmelk, syltet agurk", "surnet fisk (sjøsamisk, før)"], ["kulde", "alt går saktere", "stabburet om vinteren", "njálla, et lite hus på stolpe"], ["mye sukker", "sukkeret binder vannet", "syltetøy", "syltede molter"]], t: "Fiskehjell, røykeovn og kjøleskap gjør det samme på ulike måter." },
    { eks: "Én kilo fersk torsk uten bein har omtrent 80 % vann. Ferdig tørrfisk har omtrent 20 % vann. Hvor mye veier kiloen når den er tørr?", los: ["Vann i den ferske: 80 % av 1 000 g = 800 g. Alt annet: **200 g**.", "Disse 200 grammene forsvinner ikke. De er fortsatt der når fisken er tørr.", "Nå er de 80 % av vekten: 200 g : 0,8 = **250 g**.", "Kiloen er blitt til en firedel. Den er lett å frakte, og det meste av næringen er med."], navn: "Eksempel: regn på vinden" },
    `Dette gjorde tørrfisk til en av de viktigste varene Norge solgte helt fra vikingtida. Den tålte en lang sjøreise uten kjøling. **Klippfisk** er noe annet: Den blir både *saltet* og tørket. I 1691 fikk en nederlandsk kjøpmann lov av kongen til å lage og selge den fra stedet som nå heter Kristiansund. Fisken ble tørket ute på bergene ved sjøen, på *klippene*. Derav navnet.

### Røyk og kald luft

Biret har med en liten pakke fra tante Ristin. Inni er det tynne, mørke skiver.

«*Suovas*», sier hun. «Det er nordsamisk. Vi salter kjøttet, og så henger det i røyken over åpen ild i omtrent åtte timer. Jeg har sittet og passet på ilden. Du lukter røyk i håret i tre dager etterpå, men det er verdt det.»

Mange samer tørker også reinkjøtt ute seint på vinteren, når lufta er kald og tørr. Skåret i tynne biter er det lett turmat med mye protein. Det er ikke museumsmat. Det er det Biret har i sekken på skitur.`,
    { f: F.bilde("samiskmat"), t: "Tørking og røyking av reinkjøtt." },
    { regel: "Ett hinder kan bakterier komme over. Tre på rad er vanskelig. Røykelaks har salt, røyk og kulde. Tar du bort ett hinder, for eksempel når du åpner pakken, holder maten kortere.", navn: "Hinderløypa" },
    `### Noe overlater vi til voksne som kan det

I hjemmelaget hermetikk, og i rakfisk med for lite salt, kan det vokse en bakterie som heter *Clostridium botulinum*. Den lager en av de sterkeste giftene vi kjenner, og du kan verken se, lukte eller smake den. Derfor er hermetisering, raking og graving bare for voksne med god kunnskap.

**Rask sylting** i kjøleskapet er trygt å lage selv. Eddiken gjør det for surt, og kulda gjør resten. Sander satte fem glass på mandag kveld. I dag er de mer enn klare.`,
    { f: F.oppskrift({ tittel: "Syltet rødløk", porsjoner: 8, tid: "15 min + 1 døgn", voksen: "når laken er varm", bilde: F.mat("rodlok", { b: 130, alt: "En rødløk" }), ting: [[2, "stk.", "store rødløk"], [1, "dl", "eddik, 7 %"], [1, "dl", "sukker"], [2, "dl", "vann"], [0.5, "ts", "salt"], [5, "stk.", "hele pepperkorn"]], utstyr: ["rent glass med lokk, ca. 7 dl", "kjele", "skarp kniv"], steg: ["Skyll glasset med kokende vann. La det tørke uten å tørke av det.", "Skjær løken i tynne ringer, og legg dem i glasset.", "Kok opp eddik, sukker, vann, salt og pepper. Rør til sukkeret er løst.", "Hell den varme laken over, så all løken er dekket. Avkjøl.", "Sett på lokk, skriv dato, og la glasset stå i kjøleskapet til neste dag."], tips: "Holder i to uker i kjøleskapet. Bruk ren gaffel hver gang." }) },
    "**Slik vet du at den er ferdig:** Lilla løk er blitt knall rosa. Fargestoffet i rødløk skifter farge når det blir surt, akkurat som i rødkål.\n\n**Dette lærer rødløken deg:** Forholdet 1 del eddik, 2 deler vann må du ikke tynne ut mer, for syren er hinderet. Sukkeret kan du halvere.",
    `### Presenter en metode

Før middag skal fem grupper fra 7A stå ved hver sin post og fortelle resten av klassen og de voksne om en metode. De har tre minutter hver. Slik bygget Sander opp sin:`,
    { tab: [["Del", "Tid", "Sander ved hjellen"], ["**Fang dem**", "20 s", "Banker i en tørrfisk. «Hva tror dere dette er?»"], ["**Forklar**", "60 s", "Tar vannet fra bakteriene. Viser 1 kg og 250 g på vekta."], ["**Hvem og hvor**", "50 s", "Vikingtida, Lofoten, og hvem som kjøper den nå."], ["**La dem prøve**", "30 s", "Tynne strimler til alle som tåler fisk."], ["**Spør**", "20 s", "«Hvilket hinder bruker kjøleskapet ditt?»"]], t: "Tre minutter, fem deler." },
    { feil: "Mange tror at frysing dreper bakterier.", rett: "Ved −18 grader stopper de. De dør ikke. Når maten tiner, begynner de igjen der de slapp. Derfor tiner vi i kjøleskapet." }
  ], oppg: [
    { grad: 1, sp: "Hvilken ting tar metoden fra mikrobene?\na) tørking\nb) frysing\nc) sylting med eddik", svar: "a) vann  b) varme  c) Den tar ikke bort noe, men gjør det for surt for dem." },
    { grad: 2, sp: "Hva er forskjellen på tørrfisk og klippfisk? Hvilke hindre har hver av dem?", svar: "Tørrfisk er usaltet og bare tørket (ett hinder: lite vann). Klippfisk er både saltet og tørket (to hindre)." },
    { grad: 3, sp: "Forklar hvorfor det er lurt å tørke fisk ute i Lofoten i mars, men ikke i juli.", svar: "I mars er det kaldt nok til at bakterier og fluer ikke ødelegger fisken, men mildt og vindfullt nok til at den tørker. I juli er det for varmt, og fisken ville råtnet før den ble tørr.", linjer: 3 },
    { grad: 4, sp: "Lag et manus til en presentasjon på tre minutter om en norsk eller samisk metode. Bruk de fem delene i tabellen. Skriv hva du viser fram i hver del.", svar: "Et godt manus har noe å se, lukte eller smake på tidlig, forklarer hvilket hinder metoden bruker, sier hvem som har brukt den og bruker den nå, og slutter med et spørsmål. Bruk riktige navn, og si hvilket språk ordet er på hvis det er samisk.", linjer: 8, bred: true },
    { grad: 5, sp: "Tante Ristin har fryser. Likevel tørker og røyker hun reinkjøtt hvert år. Hvorfor holder folk på metoder de ikke lenger *må* bruke? Finn minst tre grunner.", svar: "Smaken, som en fryser ikke gir. Kunnskapen, som blir borte hvis ingen gjør det. Fellesskapet ved ilden. Identitet og stolthet. Det er også praktisk: Tørket kjøtt er lett på tur og trenger ikke strøm. Noen lever av å selge det.", linjer: 4 }
  ] },
  { navn: "Hva finnes her?", ferd: ["mh7-raavarer"], km: "KM13632", antall: [1, 1, 1, 1, 1], inn: [
    `Hvorfor spiser mange på Vestlandet pinnekjøtt til jul, mens mange på Østlandet spiser ribbe? Se på et kart, ikke i en kokebok. I bratte lier kan en sau finne mat, men du får ikke dyrket mye korn der. På flate bygder med store åkrer ble det korn nok til å fôre griser.

En **råvare** er maten slik den kommer fra naturen eller gården. Tradisjonsmat er nesten alltid et svar på ett spørsmål: **Hva finnes her?**`,
    { f: snitt(), t: "Fra hav til vidde. Hvert sted har sitt svar." },
    { tab: [["Landskap", "Råvarer", "Retter som vokste fram der"], ["kysten i nord", "skrei, sei, kveite", "tørrfisk, skreimølje, lutefisk"], ["fjordene i vest", "sau, geit, sild", "pinnekjøtt, geitost, raspeballer"], ["kornbygdene", "bygg, gris, poteter", "flatbrød, ribbe, lefse"], ["innlandet og fjellet", "ørret, melk fra stølen", "rakfisk, brunost, rømmegrøt"], ["Sápmi", "rein, laks, sei, bær", "bidos, tørket kjøtt, gáhkku, fersk fisk"]], t: "Mye er flyttet på siden, men sporene er der." },
    `**Bygg** var det viktigste kornet i Norge i flere tusen år, for det rekker å bli modent på en kort og kjølig sommer. **Poteten** kom først på 1700-tallet, opprinnelig fra Sør-Amerika, og var på alle bord hundre år senere. Så en «eldgammel norsk» lefse med potet er faktisk ganske ny. Tradisjoner står ikke stille.

### Skreien og klokka

Hver vinter svømmer torsk fra Barentshavet til kysten i nord for å gyte. Da kalles den **skrei**. Den kommer i januar og er borte igjen i slutten av april. Tre måneder med mer fisk enn noen klarer å spise: Det er derfor hjellene står der de står.

### Hele reinen

«Folk tror vi bare spiser rein», sier Biret. «Farmor er sjøsamisk. Hun har spist mer sei enn noen av dere.»

I reindrifta følger arbeidet reinen gjennom året, og mange tar vare på *hele dyret*: kjøttet, kraften av beina, blodet og tarmene, som blir skinn til pølser. Sener blir tråd, og av gevir og skinn lager folk kniver og klær. Slikt samisk håndverk heter *duodji* (nordsamisk). Å bruke alt er det samme som vi kalte bærekraft i forrige kapittel. Her er det bare mye eldre enn ordet.

**Bidos** er festmat i mange samiske familier. Den lages i bryllup og på Samefolkets dag 6. februar. Den har få ingredienser og trenger god tid. Biret får lov til å bestemme alt i dag, og hun begynner klokka ti.`,
    { f: F.oppskrift({ tittel: "Bidos", tid: "2 timer", voksen: "ved den store gryta", bilde: F.rett("bidos", { b: 190, alt: "En skål bidos med kjøtt, potet og gulrot" }), ting: [[500, "g", "reinkjøtt i terninger (bog eller nakke)"], [1, "l", "vann"], [1, "ts", "salt"], [1, "stk.", "løk"], [2, "stk.", "gulrøtter"], [4, "stk.", "poteter"], [1, "ss", "smør eller rapsolje"]], utstyr: ["stor gryte med lokk", "skumskje", "skjærefjøl"], steg: ["Brun kjøttet lett i smøret, litt om gangen.", "Hell på vannet, og kok opp. Ta bort skummet med skumskjea. Ha i saltet.", "La det småkoke under lokk i 1 time, til kjøttet er mørt.", "Skjær løk, gulrøtter og poteter i biter på størrelse med kjøttet. Ha dem i.", "Småkok i 25 minutter til. Smak, og la gryta stå i 10 minutter før du serverer."], tips: "Noen potetbiter får gjerne koke i stykker. De gjør kraften tykkere, helt uten mel." }) },
    "**Slik vet du at den er ferdig:** Kjøttet deler seg når du trykker på det med en skje.\n\n**Dette lærer bidosen deg:** Bog og nakke er seige stykker. Lang tid på svak varme løser opp bindevevet og gjør dem møre. Koker det hardt, blir de tørre. Familier gjør det ulikt, og alle mener at deres er den riktige.",
    { eks: "Hvor mye reinkjøtt trenger de til festen? 3 er vegetarianere, og 4 spiser halal. Kjøttet er ikke halalslaktet.", los: ["41 − 3 − 4 = 34 personer spiser bidos med rein.", "34 : 4 = 8,5 ganger oppskriften.", "8,5 · 500 g = 4 250 g = **4,25 kg**.", "De andre får samme gryte med hvite bønner i stedet for kjøtt, 2 ganger oppskriften. Den kokes i sin egen gryte, med sin egen sleiv."], navn: "Eksempel: to gryter" },
    { feil: "Mange tror at samisk mat er det samme som reinkjøtt.", rett: "Sápmi strekker seg over fire land, fra kyst til skog. Sjøsamer har levd mye av fisk fra havet, og andre steder har ferskvannsfisk, fugl og bær vært viktig. Kaffe, brød og melk hører også med. Spør en same hva som var søndagsmiddag, og du kan få hundre ulike svar." },
    `### Brød uten ovn

Ved siden av den store gryta setter Biret en tørr stekepanne. Brødet hun lager, har mormor stekt på en flat stein ved bålet. Hun har også stekt det i panne på komfyren, i en lávvu i regnvær og på en strandkafé i Finnmark. Deigen er den samme.`,
    { f: F.bilde("gahkkusteg"), t: "Fra deig til gáhkku." },
    { f: F.oppskrift({ tittel: "Gáhkku", porsjoner: 8, enhet: "brød", tid: "1 t 20 min", voksen: "ved panna", bilde: F.rett("gahkku", { b: 190, alt: "Flate, runde brød med stekeflekker" }), ting: [[2.5, "dl", "melk eller havredrikk, fingervarm"], [0.25, "pk.", "fersk gjær (12 g)"], [25, "g", "smør eller margarin, smeltet"], [0.5, "ss", "sirup"], [0.5, "ts", "salt"], [400, "g", "hvetemel (6–7 dl)"]], utstyr: ["bolle", "kjevle", "tørr stekepanne", "rent kjøkkenhåndkle"], steg: ["Rør gjæren ut i melken. Ha i smør, sirup, salt og det meste av melet.", "Elt deigen i 5 minutter, til den slipper bollen. Dekk til, og la den heve i 45 minutter.", "Del i 8 biter. Kjevle dem ut til runde leiver, 1 cm tykke. Prikk dem med en gaffel.", "Stek i tørr panne på middels varme i 2–3 minutter på hver side.", "Pakk dem i håndkleet mens de avkjøles, så de holder seg myke."], tips: "Tåler noen ikke melk, bruker du havredrikk og margarin uten melk. Da kan alle ved bordet dele, bortsett fra dem med cøliaki." }) },
    "**Slik vet du at de er ferdige:** Lyse med brune flekker, og hule i lyden når du banker på dem.\n\n**Dette lærer gáhkkuen deg:** Du trenger ikke ovn for å bake brød. *Gáhkku* er nordsamisk. Brødet ble stekt på en stein eller en panne ved bålet, og det kan du fortsatt gjøre. Blir de tykke og rå inni, var varmen for sterk.",
  ], oppg: [
    { grad: 1, sp: "Hvor i landskapet hører råvaren hjemme?\na) skrei\nb) rein\nc) bygg\nd) geitost", svar: "a) kysten  b) vidda og fjellet  c) åkeren  d) fjellet og stølen. Geit finner du også i fjordene i vest, så det er like riktig." },
    { grad: 2, sp: "Poteten kom til Norge på 1700-tallet. Hvilke av disse rettene kan ikke være eldre enn det, slik vi lager dem nå?\na) raspeballer\nb) flatbrød av bygg\nc) bidos med potet\nd) tørrfisk", svar: "a og c. Flatbrød og tørrfisk er eldre. Kjøttsuppe fantes nok før, men uten potet." },
    { grad: 3, sp: "Forklar hvorfor det ble pinnekjøtt på Vestlandet og ribbe på Østlandet. Bruk ordene *landskap*, *korn* og *råvare*.", svar: "Landskapet på Vestlandet er bratt, og der passer sauer som spiser gras. I kornbygdene på Østlandet var det flat jord og korn til å fôre griser. Råvaren de hadde mest av, ble festmaten.", linjer: 3 },
    { grad: 4, sp: "Undersøk en rett fra stedet du bor, eller fra et sted familien din har tilknytning til. Finn ut hvilke råvarer som er i den, og hvorfor nettopp de fantes der. Skriv hvor du fant opplysningene.", svar: "Bruk minst to kilder, for eksempel et leksikon og en person. Et godt svar kobler råvarene til klima, landskap eller handel, og sier fra om det er noe du ikke er sikker på.", linjer: 7, bred: true },
    { grad: 5, sp: "«Taco kan ikke være norsk tradisjonsmat.» Drøft påstanden. Hva skal til for at noe er en tradisjon?", svar: "Mot påstanden: Mange familier i Norge har spist taco på fredager i flere tiår, og poteten var også ny en gang. For påstanden: Retten kommer fra Mexico, og den bygger ikke på råvarer fra Norge. En tradisjon er noe folk gjør igjen og igjen og gir videre. Etter den forklaringen kan taco på fredag være en norsk tradisjon, mens *retten* er meksikansk.", linjer: 5 }
  ] },
  { navn: "Et ord på et kort", ferd: ["mh7-kulturer"], km: "KM13633", antall: [1, 1, 1, 1, 1], inn: [
    `Hele 7A har fått velge retter til festen. Den eneste regelen er at den som foreslår retten, må kunne fortelle noe om den. Biret fikk bidos og gáhkku. Emre ville lage *mantı*, som farmor i Tyrkia lager så små at det går førti på en skje. Nikodem ville lage *pierogi*, som mormor i Polen lager så store at fire er nok.

«Men det er jo det samme», sa Sander. «Deig med noe inni.»

De så på hverandre. Han hadde rett.

### Samme idé, mange steder

**Matkultur** er alt vi har lært om mat av dem rundt oss: råvarer, metoder, smaker og skikker. Reiser du langs et kart, ser du at mange har kommet på de samme lure løsningene. Litt fyll er dyrt eller sjeldent. Pakker du det i deig, rekker det til mange.`,
    { tab: [["Navn", "Kjent fra", "Deig rundt …", "Tilberedes"], ["pierogi", "Polen", "potet, kål, sopp, bær", "kokt, så stekt"], ["mantı", "Tyrkia", "krydret kjøtt", "kokt, med yoghurt"], ["jiaozi", "Kina", "svin, kål, reker", "kokt, dampet eller stekt"], ["momo", "Nepal og Tibet", "kjøtt eller grønnsaker", "dampet"], ["ravioli", "Italia", "ost, spinat, kjøtt", "kokt"], ["samosa", "India og Pakistan", "potet, erter", "stekt i olje"]], t: "Deig rundt fyll. Hvem fant på det først? Det vet ingen sikkert." },
    `Slik er det med flatbrødene også: *lefse, tortilla, chapati, injera, gáhkku*. Fem steder, samme idé, ulikt mel. Grøt og bønnegryter finnes også nesten overalt, som *ugali* av maismel i Kenya og *feijoada* med svarte bønner i Brasil. Det er råvarene som skiller, og de følger klimaet. Der det er varmt og vått, vokser ris. Der sommeren er kort, vokser rug, kål og rødbeter.`,
    { regel: "Skriv «mange i Polen», ikke «polakker spiser». Folk i samme land spiser ulikt, og de fleste spiser mange slags mat. Vil du vite hva én person spiser, spør du den personen.", navn: "Mange, ikke alle" },
    `Noen ganger bestemmer **troen** eller verdiene hva som havner på tallerkenen. Mange muslimer spiser *halal*: ikke svin, og kjøttet er slaktet på en bestemt måte. Mange jøder spiser *kosher*: ikke svin eller skalldyr, og ikke kjøtt og melk i samme måltid. For mange hinduer er kua hellig. Noen er vegetarianere av hensyn til dyr eller klima. Folk følger reglene på sin egen måte. Derfor er det beste spørsmålet det enkleste: «Er det noe du ikke spiser?»`,
    `### Kloke metoder

Metodene er like gamle som rettene, og mange av dem er smartere enn de ser ut. I Mexico koker mange maisen i vann med *kalk* før den blir malt. Da slipper skallet, deigen henger sammen, og kroppen får tak i et vitamin (niacin) som ellers sitter fast i kornet. Folk gjorde dette i tusenvis av år før noen visste hva et vitamin var. De merket bare at de som spiste maisen slik, holdt seg friske.`,
    { f: F.bilde("tortillasteg"), t: "Fra mais til tortilla." },
    `Pierogi har sin egen kloke metode. Potetene er kokt og kan bli kjedelige. Løken stekes derfor lenge, til den er gyllen og søt, og gir smak til alt sammen. Nikodem sier at mormor alltid lager dobbelt så mye løk som det står i oppskriften.`,
    { f: pierogisteg(), t: "Fire steg fra deigklump til pierogi." },
    { f: F.oppskrift({ tittel: "Pierogi med potet og løk", porsjoner: 30, enhet: "stykker", tid: "1 t 30 min", voksen: "ved kokingen og stekingen", bilde: F.rett("pierogi", { b: 190, alt: "Halvmåneformede deigputer på en tallerken" }), ting: ["Deig", [5, "dl", "hvetemel"], [0.5, "ts", "salt"], [1.5, "dl", "varmt vann fra springen"], [1, "ss", "rapsolje"], "Fyll", [350, "g", "poteter"], [2, "stk.", "løk, finhakket"], [2, "ss", "rapsolje"], [0.5, "ts", "salt og litt pepper"]], utstyr: ["kjevle", "glass på ca. 8 cm", "stor kjele", "hullsleiv"], steg: ["Bland mel og salt. Ha i vann og olje, og elt i 5 minutter til deigen er glatt. La den hvile under en bolle i 30 minutter.", "Kok potetene møre, og mos dem. Fres løken gyllen, og bland inn halvparten med salt og pepper. Fyllet skal bli kaldt.", "Kjevle deigen 2 mm tykk. Stikk ut sirkler med glasset.", "Legg 1 toppet ts fyll på hver, brett til en halvmåne, og klyp kanten hardt sammen.", "Kok dem i lettsaltet vann, ti om gangen. Når de flyter opp, skal de ha 3 minutter til. Server med resten av løken."], tips: "Dagen etter kan de stekes gylne i panna. De kan også fryses før de kokes." }) },
    "**Slik vet du at de er ferdige:** De flyter, og deigen er myk når du klemmer på kanten.\n\n**Dette lærer pierogiene deg:** Deigen må *hvile*. Glutenet strammer seg når du elter, og slapper av etterpå. Prøver du å kjevle for tidlig, trekker sirkelen seg sammen igjen. Åpner de seg i vannet? Da var kanten tørr eller full av mel. Fukt den med en våt finger.",
    `### Kortet

Klokka er kvart over ti. Kaia ruller deig med glutenfritt mel på sin egen fjøl. Nikodem har støttet opp mobilen mot en melpose. Mormor har sendt et bilde av kortet hun skrev oppskriften på da hun var ung.

Kaia ser fort på det. Så ser hun en gang til.

Nederst, under oppskriften, har mormor skrevet en setning med blått blekk:`,
    { f: kort(), t: "Kortet til mormor." },
    `«Den der», sier Kaia. «Den S-en. Med streken.»

Nikodem kikker. «Ś? Den er vanlig på polsk. Litt som *sj*.»

«Og Ć?»

«Den også. Hvordan det?»

Hun har allerede løpt etter tallerkenen. Hun snur den og holder den opp ved siden av mobilen. GOŚĆ. *Gość.* Det er ikke et merke. Det er ikke en fabrikk. Det er et ord.

«Hva betyr det?»

«**Gjest**», sier Nikodem. «Hele setningen er et ordtak. *Gjest i huset, Gud i huset.* Det betyr at du skal ta skikkelig godt imot den som kommer.»

Så forteller han at mange familier i Polen setter fram én tallerken ekstra på julaften. Hos ham gjør de det hvert år. Den er til en gjest de ikke venter. Noen sier at den er for en som er langt borte, eller for en som er død. Mormor sier at det ikke er så nøye hva du *mener* med den, bare den står der.

Torgeir har satt seg på en melsekk.

«Hun som var kokk her før meg», sier han, «hun het **Halina**.»`,
    { f: F.bilde("festjul"), t: "Julebord ser ulike ut. Hvor mange tallerkener er det plass til?" },
    `### Alle bitene på ett bord

Ylva har gått fram til tavla. Hun peker på ett punkt av gangen.

«Hen kommer når det har snødd eller blåst. Ikke fordi hen er sulten av snø, men fordi *snø er jobben*. Det gule lyset i taket gikk rundt og rundt. Det skrapte. Og gårdsplassen har vært helt slett hver gang.» Hun snur seg. «Det var aldri noe rart at det ikke var spor. Hen tok dem med seg.»

«**Brøytebilen**», sier Sander.

Det blir helt stille. Så slår klokka halv elleve, og Torgeir roper at bidosen koker over.`
  ], oppg: [
    { grad: 1, sp: "Hvilken rett passer til beskrivelsen?\na) kokt deigpute med potet, kjent fra Polen\nb) flatt, mykt brød med nordsamisk navn\nc) små, kokte deigpakker med yoghurt, kjent fra Tyrkia", svar: "a) pierogi  b) gáhkku  c) mantı" },
    { grad: 2, sp: "Skriv setningene om, så de blir riktigere.\na) Italienere spiser pasta hver dag.\nb) Alle muslimer spiser halal.\nc) I Norge spiser vi brunost.", svar: "For eksempel: a) Mange i Italia spiser ofte pasta.  b) Mange muslimer spiser halal.  c) Mange i Norge spiser brunost." },
    { grad: 3, sp: "Velg to av rettene i tabellen «Deig rundt fyll». Hva er likt, og hva er ulikt? Hva tror du forskjellene kommer av?", svar: "Likt: en tynn deig brettet rundt litt fyll. Ulikt: fyllet og måten de tilberedes på. Forskjellene kan komme av råvarene som finnes (potet, ris, svin eller sau), av tro og av hva slags ovn eller kjele folk har hatt.", linjer: 4 },
    { grad: 4, sp: "Intervju en du kjenner om en rett som betyr noe for dem. Lag fem spørsmål først. Ett av dem skal være «Hvem lærte deg å lage den?». Skriv en kort presentasjon, og spør om du får lov til å vise den til andre.", svar: "Gode spørsmål kan ikke besvares med ja eller nei: Når spiser dere den? Hva lukter det når den lages? Hva må du aldri bytte ut? Hva har forandret seg? Respekter det personen ikke vil dele.", linjer: 8, bred: true },
    { grad: 5, sp: "Nikodem har fått tre ulike forklaringer på den ekstra tallerkenen: en gjest som kommer uventet, en som er langt borte, og en som er død. Kan alle tre være riktige? Forklar hvordan en skikk kan ha flere betydninger.", svar: "Ja. En skikk er noe folk gjør, og de som gjør den, kan legge ulike ting i den. Betydningen kan også endre seg over tid og fra familie til familie. Ofte vet ingen sikkert hva som var den første grunnen. Det går an å si «mange forklarer det slik» i stedet for «det betyr».", linjer: 5 }
  ] },
  { navn: "Plass til én til", ferd: ["mh7-fellesskap"], km: "KM13633", antall: [1, 1, 1, 1, 1], inn: [
    `Det er halvannen time igjen til festen. To gryter bidos, gáhkku, pierogi, rosa løk, kålsalat og eplesmuldre. Alle rettene er laget slik at nesten alle kan spise nesten alt. Kaia skriver lappene, for hun vet hvordan det er å måtte spørre.`,
    { tab: [["Rett", "uten gluten", "uten melk", "halal", "vegetar"], ["bidos med rein", "ja", "ja", "nei", "nei"], ["bidos med bønner", "ja", "ja", "ja", "ja"], ["gáhkku og pierogi", "nei, men egne med annet mel", "ja", "ja", "ja"], ["rødløk og kålsalat", "ja", "ja", "ja", "ja"], ["eplesmuldre", "ja", "ja", "ja", "ja"]], t: "Hvem kan spise hva? Ingen må sitte med noe helt annet enn de andre." },
    `Legg merke til hvordan de har tenkt. De har ikke laget «vanlig mat» og «allergimat». De startet med **gjestene**, og valgte retter som passer for flest mulig. Bare to ting måtte lages for seg.`,
    { f: festplan(), t: "Fredag formiddag. Rød strek: klokka 13." },
    { eks: "Hvorfor står pierogi to steder i planen? Og hvor mange hender trengs klokka 12.20?", los: ["Pierogi er arbeid i to omganger: De lages fra 10.00 til 11.30 og kokes fra 12.15. Imellom ligger de kaldt under et klede.", "Finn 12.20 på den øverste linja, og gå rett ned.", "Da koker pierogi (én person med en voksen), og bordet dekkes (to personer). Bidosen og eplesmuldret passer seg selv.", "Laget har fem. To er ledige til å merke skåler og ta oppvasken."], navn: "Eksempel: les planen loddrett" },
    `Sammenlign denne planen med den Ylva laget på mandag. Da var det én rett. Nå er det fem ting på én gang, og likevel er det roligere på kjøkkenet. Forskjellen er ikke at de er blitt raskere. De vet hvem som gjør hva, de skriver ned klokkeslett, og de roper «bak!» når de går forbi hverandre med noe varmt.`,
    { f: F.oppskrift({ tittel: "Eplesmuldre alle kan spise", tid: "15 min + 30 min i ovnen", ovn: "200 °C", voksen: "ved ovnen", bilde: F.mat("eple", { b: 130, alt: "Et eple" }), ting: [[4, "stk.", "epler"], [1, "ss", "sukker til eplene"], [1, "ts", "kanel"], "Smuldre", [2, "dl", "havregryn, glutenfrie"], [0.5, "dl", "sukker"], [0.5, "dl", "solsikkefrø"], [50, "g", "kald margarin uten melk"]], utstyr: ["ildfast form", "bolle", "kniv og fjøl"], steg: ["Sett ovnen på 200 grader. Skjær eplene i båter, og legg dem i formen med sukker og kanel.", "Ha gryn, sukker, frø og margarin i bollen. Smuldre det mellom fingrene til det ligner våt sand.", "Strø smuldret over eplene.", "Stek i 30 minutter. La det hvile i 10 minutter."], tips: "Bruk skallet på. Det gir farge og fiber, og du slipper å skrelle." }) },
    "**Slik vet du at den er ferdig:** Det bobler i kantene, og smuldret er gyllent.\n\n**Dette lærer smuldret deg:** Å lage noe *uten* betyr ikke at det skal smake mindre. Kald margarin smelter i ovnen og etterlater små lommer. Derfor blir det sprøtt. Er margarinen varm, får du en myk kake i stedet.",
    `### Klokka 12.54

Et gult lys går rundt i taket i spisesalen, midt på lyse dagen. Alle i 7A løper til vinduet.

Ut av brøytebilen klatrer en dame med lue langt ned i panna. Hun banker snøen av støvlene på trappa, selv om hun har vært i huset hundrevis av ganger. På jakka står det *Tove Bakken*.

«Jeg har aldri vært her i dagslys», sier hun.

De har satt den blå tallerkenen midt på bordet. Hun får øye på den og blir stående.

«Hvorfor gikk du aldri inn og hilste på?» spør Sander.

«Klokka halv fem om morgenen? Dere sov jo.»

### Historien om tallerkenen

Så forteller hun. Det var en natt i januar 1994. Faren hennes, Arnulf, kjørte brøytebilen, og Tove var åtte år og fikk være med. Her ute på gårdsplassen satte de seg fast. Det blåste så de ikke så panseret.

«Så gikk det opp en dør, og der sto Halina i nattkjole og støvler. Hun sa ikke et ord. Hun bare vinket. Vi fikk pierogi. De var så varme at jeg brant meg på tunga. Og før vi rakk å si takk, sa hun: *Neste gang dere kommer, står det en tallerken klar.*»

Halina malte et ord og et årstall under den, og så sto den der. Hver gang leirskolen hadde gjester, i over tretti år. Arnulf sluttet å kjøre, og Tove tok over bilen. Halina husket hva hun ikke tålte. I fjor sommer sluttet Halina også, og i farten rakk hun bare å si tre ord til den nye kokken.

«*Alltid én til*», sier Torgeir. «Jeg turte ikke å spørre hva det betydde. Jeg trodde alle andre visste det.»

«Den kvelden kylling og poteter ble stående», sier Tove, «var veien bar. Da sov jeg.»`,
    { f: langbord(), t: "Fredag klokka 13. Førti pluss én." },
    `### Mer enn mat

Hvorfor kjørte hun innom i alle år? Hun har kjøleskap hjemme.

«Det er kaldt og mørkt, og man er ganske alene i den bilen», sier Tove. «Så kommer du til et sted der noen har tenkt på deg. Det varer hele natta.»

Hun beskriver noe som har et eget navn: **sosial helse**. Helse er ikke bare å ha en kropp som virker. Det er også å ha det godt med seg selv, og å ha noen å høre til hos. Et måltid kan hjelpe med alt på en gang:`,
    { tab: [["Det et måltid kan gi", "Hvordan det ser ut"], ["pause", "Vi sitter ned og legger bort det vi holder på med."], ["prat", "Noen hører hva du har gjort i dag."], ["tilhørighet", "Det er en plass til deg, og noen merker om du er borte."], ["trygghet", "Du vet omtrent hva som skjer, og når."], ["ny smak", "Du tør mer når andre smaker først."], ["omsorg", "Noen husket at du ikke tåler melk."]], t: "Maten er bare en del av det." },
    `Et måltid trenger ikke være stort for å virke. To kakaokopper på en trapp er nok. Og noen spiser gjerne alene og har det helt fint. Men det er stor forskjell på å *velge* å sitte alene og på aldri å bli spurt.

### Måten vi gjør det på

- **Spør tidlig** hva folk ikke tåler eller ikke spiser. Spør alle, så blir ingen satt i søkelyset.
- **Sett maten i skåler** med hver sin skje, og skriv små lapper. Da kan gjestene velge selv.
- **Snakk om smaken**, aldri om hvor mye eller lite noen spiser, eller om hvordan de ser ut.
- **La det være plass** til den som er sen, sjenert eller ny.

For noen er mat vanskelig, og det synes ikke alltid utenpå. Gjelder det deg eller en venn, så snakk med en voksen du stoler på, eller med helsesykepleier på skolen. Alarmtelefonen for barn og unge, **116 111**, er gratis og åpen hele døgnet.`,
    { snakk: "Tenk på tre måltider du husker. Hva husker du best: maten, stedet eller folkene? Hvem på skolen kunne trenge en plass ved bordet, uten at du sier navnet høyt?" },
    { gjor: "**Undersøk et måltid.** Velg et vanlig måltid på skolen, og avtal med læreren. Se på det som en forsker i ti minutter: Hvor sitter folk? Hvem snakker? Hvor lang tid tar det? Skriv *aldri* navn. Foreslå én liten forandring, for eksempel et langbord eller fem minutter lenger pause. Prøv i to uker, og spør så alle hva de synes.", navn: "Måltidsforskeren" },
    `### Én til

Bussen går klokka tre. Emre har lagt sammen den siste linja i regnearket. Det er 500 kroner igjen. De får ligge i kassa på Skarvøra, i en konvolutt der det står *Til den førtiførste*.

Så dekker de av. Førti tallerkener i oppvaskmaskinen, og én som blir vasket for hånd.

«Vent», sier Ylva. Hun har funnet en helt vanlig, hvit tallerken i skapet og en porselenspenn på formingsrommet. Hun snur tallerkenen og skriver ett ord. Så setter hun den oppå den blå.

«Fra nå av er vi alltid *én til*», sier hun. «Så da må det jo stå en til.»

Torgeir teller på fingrene på den friske hånda.

«Førtito», sier han.`
  ], oppg: [
    { grad: 1, sp: "Hva kan et måltid sammen gi, i tillegg til næring? Finn fire ting.", svar: "For eksempel pause, prat, tilhørighet, trygghet, mot til å smake noe nytt og omsorg." },
    { grad: 2, sp: "Sett i riktig rekkefølge:\na) dekk bordet og merk skålene\nb) spør gjestene hva de ikke tåler\nc) lag tidsplan og handleliste\nd) velg retter", svar: "b, d, c, a" },
    { grad: 3, sp: "Fem gjester kommer: én med cøliaki, én som er allergisk mot egg, én som spiser halal, og to uten behov. Bruk oppskriftene i boka, og sett sammen en middag og en dessert alle kan spise.", svar: "For eksempel dal med spinat og ris (uten gluten, egg og kjøtt) og eplesmuldre med glutenfrie gryn. Bønnetaco med maistortilla passer også. Husk egen skje til hver skål.", linjer: 4 },
    { grad: 4, sp: "Halina sa ikke hvorfor tallerkenen skulle stå der. Skriv lappen hun *burde* ha lagt igjen til Torgeir. Få med hva, hvem, når og hvorfor.", svar: "For eksempel: «Når det snør eller blåser om natta, kommer Tove med brøytebilen ved halv fem-tiden. Sett en porsjon i kjøleskapet i bislaget på den blå tallerkenen. Hun tåler ikke melk. Faren hennes satt fast her i 1994, og siden har det alltid stått en tallerken. Det er kaldt å brøyte alene.»", linjer: 7, bred: true },
    { grad: 5, sp: "Torgeir var flau over å spørre. Tove ville ikke vekke noen. Forklar hvordan begge mente det godt, og hvordan det likevel gjorde at de aldri møttes. Hva kan dette lære oss om fellesskap?", svar: "Torgeir trodde alle andre visste, og ville ikke virke dum. Tove ville ikke være til bry. Begge tok hensyn, men ingen sa noe, og da forble de fremmede. Fellesskap trenger at noen spør eller inviterer. Et enkelt spørsmål på en lapp var nok.", linjer: 5 }
  ] }
  ],
  sam: ["Å konservere er å sette opp hindre for mikrober: mindre vann, mindre varme eller mer syre.", "Hermetisering, raking og graving er for voksne med god kunnskap. Rask sylting er trygt.", "Tradisjonsmat er svar på spørsmålet «Hva finnes her?»", "Matkulturer låner av hverandre. «Mange i …» er riktigere enn «alle i …».", "Et måltid gir mer enn næring. Å ha noen å spise med er en del av helsa."],
  samf: gjestene()
}
]];
}
