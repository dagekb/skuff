/* Naturfag 2, kapittel 3: oktober og november. Tilpasset, overvintring, dyrenes sanser og din egen plass i naturen. Plaskomaten er av plast nå og sover om vinteren. Ikke røp hva Dingsen er. */
BOKER["natur-2"].mer = [...(BOKER["natur-2"].mer || []), () => {
const { S, P, C, E, R, G, TX, EM, N, fig, klipp, scene, ark, person, selma, sol, sky, bolge, FOLK, hodet, ho, vi, midt, d, dyr, plante, pl, fr, bl, bilde, ut, pil, merk, skilt, lys, farget, tust, lauv, draape, lupen, potte, drivhus, loggside, kort, strek, kasser, jn, felt, telletabell, soyle, ramme, grant } = BOKER["natur-2"].v();
/* ---------- Tegninger ---------- */
const haug = (x, y, s = 1, dy = "") => G(x, y, s, P("M-80 4C-70 -34 -34 -58 2 -56C44 -54 70 -30 82 4Z", "#b9803a", 2.4) + dy + [...Array(26)].map((_, i) => lauv(-66 + (i * 37) % 134, -4 - ((i * 23) % 44) * (1 - Math.abs(-66 + (i * 37) % 134) / 110), ["#e8a63a", "#d9792f", "#f0c14a", "#b9603a"][i % 4], i * 41, 1.3)).join(""));
const fuglv = (x, y, s = 1) => G(x, y, s, [[0, 0], [-26, 16], [-52, 32], [-78, 48], [26, 16], [52, 32], [78, 48]].map(([a, b]) => farget(`M${a - 12} ${b - 6}Q${a - 5} ${b - 10} ${a} ${b}Q${a + 5} ${b - 10} ${a + 12} ${b - 6}`, S, 3)).join(""));
const bilde3 = () => drivhus("november", { alt: "Drivhuset i november. Bjørka er naken. Barna raker løv til en haug for pinnsvinet.", kar: { munn: "smil" },
  inne: G(742, 556, .82, vi("mira", { munn: "smil", v: [-40, -112] })), ute: dyr("ekorn", 156, 330, 46) + fuglv(500, 40, .9), foran: haug(430, 632, 1.05) + dyr("pinnsvin", 330, 632, 62) + G(544, 634, .86, vi("leo", { munn: "smil", v: [-46, -66] })) + G(240, 636, .86, vi("una", { munn: "smil", h: [44, -64] })) + G(868, 634, .9, vi("omar", { munn: "o", v: [-44, -92] })) });
// Rypene i snøen: tre hvite ryper som er vanskelige å se
const rypene = () => scene(1000, 400, `<rect width="1000" height="400" fill="#dfeaf6"/>` + P("M-10 120C180 60 340 110 520 90C700 60 860 120 1010 80V410H-10Z", "#f7fafe", 2.4) + [[90, 160, .7], [930, 170, .9], [700, 120, .5]].map(([x, y, s]) => grant(x, y, s, "#2d6a4a", true)).join("") + [[300, 190, 90, 12], [640, 240, 120, 12], [180, 330, 130, 12], [820, 350, 110, 12]].map(([x, y, a, b]) => E(x, y, a, b, "#e3ebf6", 0)).join("") + dyr("rypevinter", 262, 228, 62) + dyr("rypevinter", 590, 346, 66, { snu: true }) + dyr("rypevinter", 790, 246, 58) + dyr("harevinter", 420, 350, 84) + tust(520, 180, "#8a8a5a", 1.6) + tust(350, 300, "#8a8a5a", 1.4) + tust(900, 300, "#8a8a5a", 1.6), "Et snødekt fjell med hvite dyr som er vanskelige å se");
// Vinterkartet: hvem er hvor under snøen
const vinterkart = () => { const jord = "#8a5f3f"; let s = `<rect width="1000" height="620" fill="#b9cfe8"/>` + G(120, 70, 1, sky("#eef3fa")) + G(860, 60, .9, sky("#eef3fa")) + fuglv(560, 40, .9) + pil(640, 80, 760, 104, "#3c5a86", 5);
  s += P("M-10 250C140 226 300 250 420 244C470 242 488 254 520 256H1010V630H-10Z", jord, 2.4) + P("M-10 218C140 190 300 214 430 210C480 208 500 236 520 250V262C480 252 460 254 420 256C300 262 140 240 -10 262Z", "#fff", 2.4) + P("M900 250C930 214 980 210 1010 212V262H890Z", "#fff", 2.4);
  // dammen med is
  s += P("M520 252H900C890 380 800 452 700 452C610 452 530 380 520 252Z", "#5a9cc4", 2.6) + P("M516 238H904V262H516Z", "#e4f2fb", 2.4) + dyr("frosk", 690, 438, 78) + [[580, 330], [800, 360], [640, 300]].map(([x, y]) => C(x, y, 5, "#a9d3ea", 1.4)).join("");
  // Treet med ekornet og meisa
  s += P("M262 232C270 130 264 60 256 -10H300C294 60 300 140 312 236Z", "#8a5c38", 2.6) + P("M296 96C340 84 370 70 404 40M262 60C220 50 190 40 160 12", "none", 11) + farget("M296 96C340 84 370 70 404 40M262 60C220 50 190 40 160 12", "#8a5c38", 7) + C(280, 122, 21, "#3a2418", 2.6) + dyr("ekorn", 350, 96, 62) + dyr("kjottmeis", 204, 48, 44);
  // Hi, løvhaug, gang og humle
  s += E(120, 420, 108, 60, "#4a3120", 2.6) + P("M180 376C206 330 208 290 200 250", "none", 26, 'style="stroke:#4a3120"') + dyr("grevling", 118, 456, 138) + haug(424, 262, .62, dyr("pinnsvin", 0, 0, 74)) + E(330, 368, 22, 16, "#4a3120", 2) + dyr("humle", 330, 380, 32) + E(450, 510, 60, 30, "#4a3120", 2.4) + dyr("mus", 450, 530, 62) + farget("M944 262C940 340 900 440 940 560", "#6d4a30", 3) + dyr("meitemark", 900, 540, 78) + dyr("harevinter", 940, 226, 62);
  const m = (n, x, y) => C(x, y, 17, "#fff", 2.6) + TX(x, y + 9, n, { s: 26 });
  return scene(1000, 620, s + m(1, 560, 110) + m(2, 404, 118) + m(3, 160, 84) + m(4, 224, 416) + m(5, 482, 210) + m(6, 286, 382) + m(7, 760, 420) + m(8, 516, 540) + m(9, 890, 196), "Vinter i naturen, sett fra siden, med tall ved ni dyr"); };
const ekko = () => scene(1000, 340, `<rect width="1000" height="340" fill="#28305e"/>` + [...Array(30)].map((_, i) => C((i * 283) % 1000, (i * 97) % 330, 1.8, "#fff", 0)).join("") + dyr("flaggermus", 150, 220, 210) + N(d("mygg"), 836, 120, 92) + [300, 380, 460, 540].map((x, i) => farget(`M${x} ${150 - i * 9}Q${x + 26 + i * 4} 170 ${x} ${190 + i * 9}`, "#ffd23f", 5)).join("") + [780, 710, 640].map((x, i) => farget(`M${x} ${200 + i * 0 - i * 5}Q${x - 24} ${222} ${x} ${244 + i * 5}`, "#8fe0ff", 5)).join("") + pil(300, 70, 560, 70, "#ffd23f", 6) + pil(760, 292, 500, 292, "#8fe0ff", 6) + TX(430, 48, "skrik ut", { s: 32, f: "#ffd23f" }) + TX(630, 330, "ekko tilbake", { s: 32, f: "#8fe0ff" }), "Flaggermusa skriker, og lyden treffer en mygg og kommer tilbake som ekko");
const selfisk = () => scene(1000, 330, `<rect width="1000" height="330" fill="#1f5a7e"/>` + bolge(60, 34, 200, "#6fb0d0") + G(250, 176, 1, `<g transform="rotate(-4)">` + P("M-172 6C-200 -20 -226 -30 -240 -22C-232 -6 -226 2 -214 8C-228 18 -234 30 -228 42C-208 42 -190 28 -172 14Z", "#6f8ca3", 3) + P("M-176 10C-130 -52 -30 -76 70 -62C110 -56 146 -44 164 -20C176 -2 168 22 140 32C80 54 -60 62 -176 10Z", "#8aa5ba", 3) + P("M-120 24C-40 58 80 50 140 32C100 26 -40 40 -120 24Z", "#cfdde8", 0) + P("M20 34C2 62 -20 84 -48 88C-54 76 -40 48 -14 30Z", "#6f8ca3", 3) + [[-90, -16, 7], [-40, -36, 9], [-10, -14, 6], [30, -44, 7], [-120, -2, 5]].map(([x, y, r]) => C(x, y, r, "#6f8ca3", 0)).join("") + C(122, -22, 9, S, 0) + C(125, -25, 3, "#fff", 0) + E(168, -14, 8, 6, S, 0) + farget("M150 2Q196 -4 222 -20M150 6Q196 8 230 2M150 10Q190 20 222 24", "#fff", 2.6) + `</g>`) + dyr("sild", 880, 214, 120, { snu: true }) + [500, 570, 640, 710, 780].map((x, i) => farget(`M${x} 178q18 ${i % 2 ? -26 : 26} 36 0`, "#bfe6f7", 4)).join("") + TX(660, 270, "sporet etter fisken i vannet", { s: 30, f: "#fff" }), "En sel følger sporet etter en sild i mørkt vann");
const spekk = () => fig(300, 300, P("M40 120H260L240 280H60Z", vann2, 3) + [[80, 140], [190, 136], [130, 150], [220, 160]].map(([x, y]) => R(x, y - 16, 30, 26, "#eaf6fd", 5, 2)).join("") + P("M96 20C96 60 100 120 108 200C116 246 184 246 192 200C200 120 204 60 204 20Z", "#fff3c4", 3) + P("M118 20C118 70 122 130 128 190C136 220 164 220 172 190C178 130 182 70 182 20Z", "#f2c7a8", 2.6) + farget("M140 160V206M150 156V212M160 160V206", S, 2) + P("M40 120H260L240 280H60Z", "none", 3), "En hånd i en pose med fett rundt, nede i isvann"), vann2 = "#a9d8f0";
return [
{ navn: "Før vinteren kommer", f: bilde3(),
  laer: ["hvordan dyr og planter passer til stedet de lever", "hva dyrene gjør når det blir vinter", "at noen dyr sanser mer enn oss", "å bli kjent med din egen plass i naturen"],
  inn: [
    "**November.** Bjørka er naken. Trekkfuglene er borte, og det blir tidlig mørkt. Snart kommer vinteren.",
    "Plaskomat nummer 3 er av plast, så den ikke knuser. Men nå tømmer barna den og setter den på hylla. Den skal sove til våren. Det skal nesten alt i hagen.",
    "Dingsen har ikke rørt seg. «Kanskje den er tørr og død?» sier Leo. «Eller så venter den på noe», sier Una.",
    { gjor: "Les av termometrene, og tell pottene med noe grønt i.", navn: "Loggboka", f: loggside(2), bred: true }
  ],
  del: [
  { navn: "Laget for stedet", ferd: ["nf2-tilpasset"], km: "KM13810", antall: 1, inn: [
    "Hvorfor bor ikke torsken i treet? Dumt spørsmål? Tenk litt til. Hva er det med kroppen til torsken som gjør at den passer i havet, og ikke i en gran?",
    "Dyr og planter er **tilpasset** stedet de lever. Kroppen passer til jobben. Frosken har svømmehud mellom tærne. Hakkespetten har et nebb som en hammer. Pinnsvinet har pigger når noen vil ta det.",
    { f: bilde("nebb"), t: "Seks nebb til seks jobber. Hvem river kjøtt, og hvem hakker i tre?" },
    { tenk: "Se på nebbene. Hvem ville klart seg best på stranda, der maten ligger nede i sanda?", svar: "Spoven, den med det lange, buede nebbet. Den stikker nebbet ned i sanda og finner mark." },
    "### Gjemt midt i synet\nNoen dyr har farger som ligner på stedet. Det kalles **kamuflasje**. Rypa er brun om sommeren og hvit om vinteren. Reven ser den nesten ikke. Haren bytter også pels mange steder i landet.",
    { f: rypene(), t: "Hvor mange dyr gjemmer seg i snøen?" },
    { tenk: "Hva skjer med en hvit hare hvis snøen ikke kommer?", svar: "Da blir den lett å se på den brune bakken. Reven, gaupa og ørna finner den lettere." },
    { gjor: "**Kamuflasjejakt.** Klipp 20 biter med grønt ullgarn og 20 med rødt. En voksen strør dem ut på gresset. Dere har ett minutt. Hvor mange av hver farge finner dere? Tell med streker. Plukk opp alle bitene etterpå." },
    "### Planter er tilpasset også\nLøvetannen har en lang rot som når vann dypt nede. Grana har smale nåler med voks på, så den ikke mister vann om vinteren. Bjørka slipper heller bladene. Små fjellplanter ligger lavt mot bakken, der det blåser minst.",
    { rad: [{ f: pl("lovetann"), t: "Løvetann: dyp rot" }, { f: bl("gran"), t: "Gran: nåler med voks" }, { f: pl("nokkerose"), t: "Nøkkerose: blad som flyter" }] },
    "### Tilpasset hverandre\nDyr og planter hører sammen. Humla får mat av blomsten. Blomsten får hjelp til å lage frø. Rogna har røde bær som trosten liker. Trosten spiser, flyr og bæsjer ut frøene et nytt sted. Slik får rogna plantet barna sine.",
    { feil: "Mange tror at haren bestemmer seg for å bli hvit.", rett: "Kroppen til haren gjør det av seg selv når dagene blir kortere. Haren velger det ikke." }
  ], oppg: [
    { grad: 1, sp: "Hvor passer dyret best? Tegn strek.", f: strek([[d("torsk"), "t@i havet"], [d("ekorn"), "t@i skogen"], [d("frosk"), "t@i dammen"]], [2, 0, 1], { h: 380 }), svar: "Torsken: i havet. Ekornet: i skogen. Frosken: i dammen." },
    { grad: 2, sp: "Hva hjelper den med? Tegn strek.", f: strek([["t@pigger", "t@verner mot\nfiender"], ["t@svømmehud", "t@svømme\nfort"], ["t@lang tunge", "t@fange\nfluer"], ["t@tykk pels", "t@holde\nvarmen"]], [2, 3, 0, 1], { h: 380, s: 32 }), svar: "Pigger: verner mot fiender. Svømmehud: svømme fort. Lang tunge: fange fluer. Tykk pels: holde varmen." },
    { grad: 3, sp: "I kamuflasjejakta fant Omar 14 røde og 5 grønne tråder i gresset. Hvorfor fant han flest røde?", linjer: 2, svar: "De grønne trådene ligner på gresset. De er kamuflert. De røde er lette å se." },
    { grad: 4, sp: "Finn opp et dyr som bor i drivhuset. Det spiser snegler, er redd for katten og tåler varme. Tegn det, og skriv hva kroppsdelene er gode til.", linjer: 2, f: felt(["Drivhusdyret"], { h: 340 }), svar: "Det du fant på. Sjekk at kroppen hjelper dyret å finne snegler, gjemme seg for katten og tåle varme." },
    { grad: 5, sp: "En isbjørn har tykt fett og hvit pels. Hvorfor ville den fått det vanskelig i en varm skog? Skriv to grunner.", linjer: 2, svar: "Den ville blitt altfor varm av fettet og pelsen. Den hvite pelsen ville synes godt i den grønne skogen. Den ville heller ikke funnet sel å spise." }
  ] },
  { navn: "Slik klarer de vinteren", ferd: ["nf2-overvintre"], km: "KM13811 KM13810", antall: 1, inn: [
    "Det er fire grader i drivhuset. Leo har på lue inne. «Hva gjør de som ikke har lue?» spør han og ser ut i skogen.",
    "Om vinteren er det kaldt, og det er lite mat. Dyrene har ulike måter å klare det på:\n- **Reise.** Trekkfugler som linerla og svala flyr sørover. Der er det insekter å spise.\n- **Sove.** Pinnsvinet og flaggermusa går i **dvale**. Kroppen blir kald, og hjertet slår sakte. Da varer fettet på kroppen til våren.\n- **Samle.** Ekornet gjemmer kongler, nøtter og sopp. Beveren lagrer greiner under vannet.\n- **Bytte tøy.** Hare, rype og røyskatt blir hvite. Elgen og reven får tykkere pels.",
    { f: vinterkart(), t: "Vinterens hemmelige kart. Finn: 1 trekkfugler, 2 ekorn, 3 kjøttmeis, 4 grevling i hi, 5 pinnsvin i løvhaug, 6 humledronning, 7 frosk, 8 mus og 9 hare." },
    "Frosken ligger på bunnen av dammen, under isen. Der er det kaldt, men det fryser ikke. Den puster gjennom huden. Humledronningen sover alene i et lite hull i jorda. De andre humlene er døde. Hele humleboet neste år begynner med henne! Biene gjør det annerledes. De klumper seg sammen i kuben og holder varmen.",
    "Bjørnen og grevlingen sover i **hi**. De spiser seg tykke om høsten. Bjørnen sover lettere enn pinnsvinet og kan våkne hvis noen bråker. Hoggormen ligger stiv og stille i et hull i bakken til sola varmer igjen.",
    { regel: "Reise, sove, samle eller bytte pels. Det er fire måter å klare vinteren på." },
    { gjor: "**Lag et vinterhotell.** Rak løv til en stor haug i et rolig hjørne, gjerne under en busk. Legg kvister oppå, så løvet ikke blåser bort. La haugen ligge til mai. Kanskje flytter et pinnsvin inn. Insekter gjør det helt sikkert." },
    "### Hvorfor fryser ikke Selma?\nSelma bader i iskaldt vann uten å fryse. Under huden har selen et tykt lag med fett. Det heter **spekk**. Fettet holder varmen inne.",
    { gjor: "**Lag en spekkvott.**\n\n1. Ha margarin i en plastpose.\n2. Sett en tom pose inni. Klem, så fettet ligger rundt.\n3. Fyll en bolle med vann og is.\n4. Stikk den ene hånda i spekkvotten og den andre i to tomme poser.\n5. Hold begge i isvannet. Hvilken fryser først?\n\nTa hendene opp når det blir vondt.", f: spekk() },
    { visste: "Noen fugler blir her hele vinteren. Kjøttmeis, dompap og spurv finner frø. Hvis du mater dem, må du fortsette til våren. Gi dem usaltede frø og nøtter." },
    { feil: "Mange tror at alle dyr som sover om vinteren, går i dvale.", rett: "Bjørnen sover i hi, men kroppen er nesten like varm som før. Pinnsvinet i dvale blir nesten like kaldt som lufta rundt." }
  ], oppg: [
    { grad: 1, sp: "Hva gjør dyret om vinteren? Tegn strek.", f: strek([[d("pinnsvin"), "t@sover"], [d("ekorn"), "t@samler\nmat"], [d("harevinter"), "t@blir hvit"], [(x, y) => fuglv(x, y - 16, .8), "t@reiser"]], [2, 3, 1, 0], { h: 380 }), svar: "Pinnsvinet sover. Ekornet samler mat. Haren blir hvit. Trekkfuglene reiser." },
    { grad: 2, sp: "Stemmer det? Sett kryss.", f: jn([[d("frosk"), "Frosken sover på bunnen av dammen."], [d("ekorn"), "Ekornet sover hele vinteren."], [d("humle"), "Humledronningen sover i jorda."]]), svar: "Ja, nei, ja. Ekornet er våkent og spiser av maten det har samlet." },
    { grad: 3, sp: "Finn frosken på vinterkartet. Hvorfor fryser den ikke i hjel?", linjer: 2, svar: "Den ligger på bunnen av dammen. Isen ligger øverst. Nede ved bunnen er det vann som ikke fryser." },
    { grad: 4, sp: "Tegn hva du ville gjort hvis du var et dyr om vinteren. Ville du reist, sovet, samlet eller byttet pels? Hvorfor?", linjer: 2, f: felt(["Jeg som vinterdyr"], { h: 330 }), svar: "Det du valgte. Skriv også hvorfor, for eksempel: Jeg ville sovet, for da trenger jeg ikke finne mat." },
    { grad: 5, sp: "Svala spiser bare flygende insekter. Kjøttmeisa spiser både insekter og frø. Hvorfor kan meisa bli her om vinteren, men ikke svala?", linjer: 2, svar: "Om vinteren er det ingen flygende insekter. Da finner svala ikke mat. Meisa kan spise frø i stedet." }
  ] },
  { navn: "Dyr som sanser mer enn oss", ferd: ["nf2-dyresanser"], km: "KM13813 KM13810", antall: 1, inn: [
    "Omar husker en kveld i september. Det var nesten mørkt. Da kom noe flaksende mellom trærne. Det svingte rundt en grein uten å treffe den. «Hvordan kan den se?» hvisket Omar.",
    "Det var ei flaggermus. Den **hører** seg fram. Den skriker så lyst at vi ikke kan høre det. Lyden treffer en mygg og kommer tilbake. Det heter **ekko**. Flaggermusa hører ekkoet og vet akkurat hvor myggen er.",
    { f: ekko(), t: "Flaggermusa lager et kart av lyd." },
    { gjor: "**Flaggermus og mygg.** Finn en trygg plass uten ting å snuble i. En er flaggermus og har bind for øynene. En er mygg. Flaggermusa roper «flagg!», og myggen må svare «mygg!» med en gang. Klarer flaggermusa å fange myggen med ørene? De andre står i ring og passer på." },
    "### Selma i mørket\nNede i havet er det mørkt. Likevel finner selen fisken. Den bruker **værhårene**, de lange hårene på snuta. Når en fisk svømmer, rister vannet litt etter den. Selen kjenner det og følger sporet.",
    { f: selfisk(), t: "Fisken er borte, men sporet er i vannet ennå." },
    "Katten har værhår også. Med dem kjenner den om et hull er bredt nok, helt i mørket.",
    "### Nese, øyne og ører\n- **Hunden** lukter mye bedre enn oss. Den kan finne en person under snøen.\n- **Ørna** ser en liten hare på lang avstand.\n- **Ugla og reven** hører ei mus som rasler under snøen.\n- **Slangen** fanger lukter med tunga.\n- **Flua** smaker med føttene, og **torsken** med skjeggtråden under haken!",
    { rad: [{ f: d("hund"), t: "nese" }, { f: d("kongeorn"), t: "øyne" }, { f: d("hubro"), t: "ører" }, { f: d("katt"), t: "værhår" }] },
    { regel: "Dyrene har sanser som passer til livet deres. Den som jakter i mørket, trenger gode ører, god nese eller værhår." },
    { gjor: "**Hareører.** Lytt til en lyd langt borte. Sett så hendene bak ørene som to skåler, og lytt igjen. Hva er forskjellen? Store ører fanger mer lyd. Snu hendene så de peker bakover. Hva hører du nå?" },
    { visste: "Flaggermus er ikke blinde. De ser, men i mørket er ørene mye bedre å bruke." }
  ], oppg: [
    { grad: 1, sp: "Hvilken sans er dyret best kjent for? Tegn strek.", f: strek([[d("hund"), "👃"], [d("kongeorn"), "👁️"], [d("flaggermus"), "👂"]], [1, 2, 0], { h: 380 }), svar: "Hunden: nesa. Ørna: øynene. Flaggermusa: ørene." },
    { grad: 2, sp: "Rop i en tom gymsal eller mot en stor husvegg. Hører du ekko? Hva kommer det av?", linjer: 2, svar: "Lyden treffer veggen og kommer tilbake til deg." },
    { grad: 3, sp: "Hvorfor kan det hjelpe hunden å lukte bedre enn oss når den skal finne noen under snøen?", linjer: 2, svar: "Vi kan ikke se eller høre den som ligger der. Men lukta kommer opp gjennom snøen, og hunden kjenner den." },
    { grad: 4, sp: "Moldvarpen lever i mørke ganger under jorda. Hvilke sanser tror du den bruker mest, og hvilken trenger den minst?", linjer: 2, svar: "Den bruker lukt og følelse mest. Synet trenger den minst, for det er mørkt der." },
    { grad: 5, sp: "Du skal lage en stokk til en som ikke ser. Den skal virke som flaggermusa. Tegn og forklar hvordan den virker.", linjer: 2, f: felt(["Flaggermusstokken"], { h: 300 }), svar: "For eksempel: Stokken sender ut lyd. Når lyden treffer noe, kommer den tilbake, og stokken rister. Slike stokker finnes på ordentlig." }
  ] },
  { navn: "Din plass i naturen", ferd: [], km: "KM13810 KM13811", inn: [
    "«Vi kjenner drivhuset», sier Mira. «Men hva med resten?» Áhkku nikker. «Velg dere en plass ute», sier hun. «Gå dit igjen og igjen. Da begynner du å se.»",
    "En forsker som jobber ute, gjør **feltarbeid**. Nå skal du ha din egen plass. Det kan være et tre, en bekk, en parkbenk eller et hjørne av skolegården.",
    { f: bilde("feltarbeid"), t: "Feltarbeid. Hva bruker barna for å finne ut mer?" },
    { gjor: "**Første tur.** Ta med blyant, denne boka og gjerne lupe.\n\n1. Legg et tau eller fire pinner rundt en liten rute.\n2. Sitt helt stille i to minutter. Hva hører du?\n3. Se på bakken. Løft et blad. Hvem bor under?\n4. Tegn tre ting du finner.\n5. Legg alt tilbake der det lå.\n\n**Voksen med** når dere er nær vann. Spis aldri bær eller sopp uten at en voksen er helt sikker på hva det er." },
    "### Fire besøk\nKom tilbake til plassen din i alle årstidene. Tegn det samme stedet hver gang, fra samme side. Da ser du hva som endrer seg, og hva som er likt.",
    { f: felt(["Høst", "Vinter", "Vår", "Sommer"], { kol: 2, h: 300 }), t: "Min plass: ______________________" },
    { eks: "Mira har valgt ei gran ved dammen. Hvem hører sammen der?", los: ["Hun finner gnagde kongler på bakken. **Ekornet** spiser frøene i konglene.", "Hun ser hull i stammen. **Hakkespetten** har lett etter larver.", "Under grana er det tørt. Der sover **marihøner** under løvet.", "Grana gir mat og hus til mange. Hogger vi den, mister alle noe."] },
    { visste: "I en neve skogsjord kan det være flere levende vesener enn det er mennesker på hele jorda. De fleste er så små at du ikke kan se dem." },
    { tenk: "Hvorfor skal du legge steinen tilbake når du har sett under den?", svar: "Den er taket til dem som bor der. Uten steinen blir det for lyst og tørt for dem." }
  ], oppg: [
    { grad: 1, sp: "Hva tar du med på feltarbeid? Sett kryss.", f: kort([[(x, y) => lupen(x, y, 1.7), "lupe"], ["📺", "TV"], ["✏️", "blyant"], ["🥾", "gode sko"]], { rute: true, h: 260 }), svar: "Lupe, blyant og gode sko." },
    { grad: 2, sp: "Gå til plassen din. Hvor mange ulike dyr finner du på ti minutter? Fugler, insekter og snegler teller også.", f: telletabell([["🐦", "fugler"], [d("marihone"), "insekter"], [d("snegle"), "andre dyr"]], ["Streker", "Tall"]), svar: "Det du fant. Om vinteren er det ofte få. Prøv igjen i mai!" },
    { grad: 3, sp: "Beskriv plassen din for en som aldri har vært der. Skriv hva du ser, hører og lukter.", linjer: 4, svar: "For eksempel: Det er en stor stein ved en bekk. Jeg hører vann som renner. Det lukter våt jord." },
    { grad: 4, sp: "Velg et dyr eller en plante på plassen din. Skriv to ting som gjør at den passer akkurat der.", linjer: 2, svar: "For eksempel: Mosen passer under trærne. Den tåler skygge, og den suger til seg vann som en svamp." },
    { grad: 5, sp: "Tenk deg at noen vil bygge parkeringsplass der plassen din er. Hvem mister noe? Lag en liste med minst fire.", linjer: 4, svar: "For eksempel: maurene i tua, fuglene som har reir, blomstene, humlene som spiser av blomstene, og barna som leker der." }
  ] }
  ],
  sam: ["Dyr og planter er **tilpasset** stedet de lever.", "**Kamuflasje** gjør et dyr vanskelig å se.", "Dyr klarer vinteren ved å reise, sove, samle mat eller bytte pels.", "I **dvale** blir kroppen kald, og hjertet slår sakte.", "Flaggermusa bruker **ekko**. Selen og katten bruker **værhår**.", "På feltarbeid ser vi nøye etter, og vi legger alt tilbake."] }
]; }];
