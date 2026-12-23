/* Norsk 4, kapittel 3 og 4: Reklamepausen (reklame, nyanser, argumenter, tone, komma) og Skarvetimen (fagtekst, årsak, diagram, sammenligning, faktatekst). Rammen og tegnesakene står i norsk-4.js. */
{
const { S, P, C, E, R, G, TX, fig, klipp, selma, maake, sild, sol, sky, boble, bg, BLA, RODT, GRONT, GUL, MORK, SJO, f4, port, skarv, sender, mik, bolger, mast, vakthus, HAVN, INNE, tb, skrift, LYS, skjema, kortrad, kasser, setn, GF, RF, YF, LF4, NF, annonse, lytterkart, O } = BOKER["norsk-4"].v;
// Ord etter styrke: en trapp fra svakt til sterkt
const styrke = (l, { f = ["#d6ecff", "#a9d3f0", "#f7c48a", "#ee8a5c", "#d8432a"] } = {}) => { const n = l.length, b = 1000 / n; return fig(1000, 270, l.map((t, i) => { const h = 70 + i * (180 / Math.max(1, n - 1)); return R(8 + i * b, 262 - h, b - 16, h, f[Math.round(i * 4 / Math.max(1, n - 1))], 12, 2.6) + TX(b * (i + .5), 262 - h + 44, t, { s: Math.min(34, 34 * (b - 34) / tb(t, 34)), f: i === n - 1 ? "#fff" : S }); }).join(""), "Fra svakt til sterkt: " + l.join(", ")); };
// Tankekart: tema i midten, [tittel, [linjer]] rundt
const tankekart = (tema, gr, { h = 460 } = {}) => { const p = [[180, 96], [820, 96], [180, h - 96], [820, h - 96], [500, 70], [500, h - 70]]; return fig(1000, h, gr.map(([t, l], i) => { const [x, y] = p[i]; return `<path d="M500 ${h / 2}Q${(500 + x) / 2} ${y} ${x} ${y}" fill="none" stroke="${[BLA, RODT, GRONT, "#5b3f9e", "#b06a10", MORK][i]}" stroke-width="7"/>`; }).join("") + gr.map(([t, l], i) => { const [x, y] = p[i], hh = 52 + l.length * 32; return R(x - 170, y - hh / 2, 340, hh, LYS[i % 6], 18, 2.6) + TX(x, y - hh / 2 + 36, t, { s: 29 }) + l.map((q, j) => TX(x, y - hh / 2 + 68 + j * 32, q, { s: Math.min(25, 25 * 316 / tb(q, 25)), v: 400 })).join(""); }).join("") + E(500, h / 2, 130, 56, "#fff0b8", 3) + TX(500, h / 2 + 12, tema, { s: Math.min(36, 36 * 230 / tb(tema, 36)) }), "Tankekart om " + tema + ": " + gr.map(g => g[0] + " (" + g[1].join(", ") + ")").join("; ")); };
// To ringer som går inn i hverandre
const ringer = (a, b, A = [], M = [], B = [], { h = 380 } = {}) => { const ry = h / 2 - 30, cy = h / 2 + 24, el = (x, f, o) => `<ellipse cx="${x}" cy="${cy}" rx="318" ry="${ry}" fill="${f}" fill-opacity="${o}" stroke="${S}" stroke-width="3"/>`; return fig(1000, h, el(340, "#d6ecff", .85) + el(660, "#ffd9cf", .6) + TX(270, 34, a, { s: 32, f: BLA }) + TX(730, 34, b, { s: 32, f: RODT }) + TX(500, 34, "begge", { s: 28, f: MORK }) + [[A, 190, 250], [M, 500, 262], [B, 810, 250]].map(([l, x, b]) => l.map((t, i) => TX(x, cy + 8 + (i - (l.length - 1) / 2) * 44, t, { s: Math.min(25, 25 * b / tb(t, 25)), v: 400 })).join("")).join(""), `To ringer. Bare ${a}: ${A.join(", ") || "tomt"}. Begge: ${M.join(", ") || "tomt"}. Bare ${b}: ${B.join(", ") || "tomt"}.`); };
const bord = (plate, bein) => fig(1000, 300, R(40, 30, 920, 86, "#d9a066", 12, 3) + TX(500, 86, plate, { s: Math.min(36, 36 * 870 / tb(plate, 36)) }) + bein.map((t, i) => { const b = 900 / bein.length, x = 50 + b * (i + .5); return R(x - b / 2 + 12, 116, b - 24, 172, "#f0dcb8", 8, 2.6) + t.split("\n").map((l, j) => TX(x, 116 + 92 - (t.split("\n").length - 1) * 18 + j * 38, l, { s: Math.min(28, 28 * (b - 46) / tb(l, 28)), v: 400 })).join(""); }).join(""), `Et bord. Plata: ${plate}. Beina: ${bein.join("; ").replace(/\n/g, " ")}`);
Object.assign(BOKER["norsk-4"].v, { styrke, tankekart, ringer, bord });

BOKER["norsk-4"].mer = [...(BOKER["norsk-4"].mer || []), () => [
/* ==================== 3 ==================== */
{
  navn: "Reklamepausen",
  f: INNE(500, G(230, 462, 1.05, f4("leo", { munn: "ler", h: [52, -110], over: G(74, -112, 1, R(-24, -34, 48, 64, "#ffe08a", 3) + `<path d="M-14 -20H14M-14 -6H14M-14 8H6" stroke="${RODT}" stroke-width="5"/>`) })) + G(420, 466, 1.05, f4("mira", { munn: "rolig", se: -5 })) + G(540, 466, 1.05, f4("omar", { munn: "o" })) + G(800, 474, .82, selma({ munn: "o", oye: "stor" })) + boble(400, 70, 260, 80, "KIIII-JÆÆÆ!", { til: [60, -40], s: 30, f: "#ffe9e2" }), "Vaktrommet. Leo viser fram en annonse. Selma ligger lavt under benken, og et skrik kommer inn gjennom vinduet.", { kart: true }),
  laer: ["gjennomskue triksene i reklame", "velge ord med riktig styrke", "skrive et leserbrev med gode grunner", "si det du mener uten å såre", "sette komma der leseren trenger det"],
  inn: [
    { les: "Den falske hauken", tekst: `Det er november. Lyttertallet er to. Uka etter er det fortsatt to.

I postkassa til Radio Skarv ligger det et ark. Det er en nyhet, skrevet med blyant. Mira leser den høyt på lufta, for den er god. Nederst, der det pleier å stå et navn, står det ingenting.

«Vi trenger bedre lyd», sier Leo. Han holder opp en annonse.

*KIIII-JÆÆÆ!*

Selma ligger allerede under benken.

Lyden kommer fra taket på fiskemottaket. Der har kommunen satt opp en høyttaler. Hvert tiende minutt spiller den skriket til en hauk, for å skremme bort måsene.

«Virker det?» spør Omar.

De ser ut av vinduet. Rett oppå høyttaleren sitter en måse og pusser fjærene sine.` }
  ],
  del: [
    { navn: "Superantenna 3000", ferd: ["l4-reklame"], antall: [0, 0, 1, 0, 0], inn: [
      "Dette er annonsen Leo har funnet. Les den sakte. Hva får du lyst til?",
      { f: annonse({ tittel: "SUPERANTENNA 3000", linjer: ["Opptil 100 ganger bedre lyd!*", "Alle proffene har den.", "Bare i dag!"], bilde: mast(200), pris: "999,-", liten: "*Sammenlignet med å ikke ha antenne. Batteri, kabel og mast kjøpes for seg. Frakt 349 kr.", h: 410 }), t: "Annonsen for Superantenna 3000." },
      "«Hundre ganger bedre!» sier Leo.\n\n«Les den lille skriften», sier Mira. Hun må ta av seg brillene for å få det til.\n\nReklame er laget for at du skal kjøpe noe eller gjøre noe. Den som lager den, har tenkt nøye gjennom hvert ord. Gjør det samme når du leser.\n\nHer er fem vanlige triks. Alle står i den samme annonsen:",
      { tab: [["Triks", "I annonsen", "Hva det gjør med deg"], ["**Lokkeord**", "super, proffene, bedre", "Du blir glad før du rekker å tenke."], ["**Hastverk**", "Bare i dag!", "Du blir redd for å gå glipp av noe."], ["**Alle andre har den**", "Alle proffene har den.", "Du vil være som dem. Men hvem er «alle»?"], ["**Store tall**", "opptil 100 ganger", "«Opptil» betyr at det også kan være én gang."], ["**Liten skrift**", "Batteri, kabel og mast kjøpes for seg.", "Det dyre blir gjemt nederst."]] },
      { eks: "Hva koster antenna egentlig?", los: ["**Det store tallet:** 999 kr.", "**Den lille skriften:** Frakt 349 kr. Nå er vi på 1348 kr.", "**Det som ikke står der:** Hva koster batteri, kabel og mast? Annonsen sier bare at du må kjøpe dem. Den sier ikke prisen.", "**Er det løgn?** Nei. En antenne gir bedre lyd enn ingen antenne. Alt i annonsen kan være sant. Men det viktigste er gjemt.", "**Hva gjør Leo?** Han venter en dag. Neste morgen er annonsen der fortsatt, og det står fremdeles *Bare i dag!*"] },
      { regel: "Still tre spørsmål til all reklame:\n1. **Hvem** har laget den?\n2. **Hva** vil de at jeg skal gjøre?\n3. Hva sier de **ikke**?", navn: "Reklamebrillene" },
      "### Reklame i forkledning\nIkke all reklame ser ut som en annonse. Noen ganger er det en person du liker, som viser fram noe i en video. Får personen betalt for det, eller får tingen gratis, skal det stå tydelig at det er **reklame**. Det er en lov. Se etter ordet *reklame* eller *annonse*. Noen ganger er det lite og står i et hjørne.\n\nDet er heller ikke lov med reklame som sier rett til barn at de skal kjøpe noe, eller at de skal mase på foreldrene sine. Og rett før og etter barneprogrammer på TV skal det ikke være reklame i det hele tatt. Reglene finnes fordi barn ikke har sett triksene like mange ganger som voksne.",
      { visste: "Samira betaler Radio Skarv i boller for å lese en annonse. Slik lyder den: «Skolebrød. Tjue kroner. De er ferske klokka sju. Kommer du klokka ni, er det tomt, for da har Selma vært her.» Alt i den er sant. Reklame *kan* være ærlig.", navn: "Bakeriets annonse", f: port("samira", { munn: "ler" }) },
      { feil: "«All reklame er løgn.»", rett: "Ofte er alt sant, men **noe mangler**. Da hjelper det ikke å lete etter løgnen. Let etter hullet." }
    ], oppg: [
      O(1, "Se på annonsen for Superantenna 3000.\n\na) Hvilke ord skal gjøre deg glad?\n\nb) Hvilke ord skal gi deg dårlig tid?\n\nc) Hva står med den minste skriften?", "a) super, bedre, proffene. b) Bare i dag! c) At du må kjøpe batteri, kabel og mast for seg, og at frakten koster 349 kr."),
      O(2, "Hvilket triks er det? Velg mellom *lokkeord*, *hastverk* og *alle andre har den*.\n\na) Kun tre igjen på lager!\n\nb) Dette snakker hele klassen om.\n\nc) Nydelig, magisk, fantastisk sjampo.", "a) hastverk, b) alle andre har den, c) lokkeord"),
      O(3, "Her er en annonse: *Vitenskapelig bevist! Opptil 80 % av katter elsker Pus-Pus. Første boks gratis!* Skriv tre spørsmål du ville stilt før du kjøpte den.", "For eksempel: Hvem har bevist det? Hvor mange katter spurte de, og hvordan spurte de dem? Hva koster boks nummer to?", { linjer: 3 }),
      O(4, "Lag en **ærlig** annonse for en ting som er litt ødelagt: en sykkel uten sete, en paraply med hull eller en klokke som går baklengs. Den skal være sann, og likevel skal noen få lyst på den. Tegn gjerne.", "For eksempel: «Sykkel uten sete! Du blir sterk i beina, og ingen spør om å få låne den. 50 kroner. Sete følger ikke med. Det er liksom hele saken.»", { linjer: 5 }),
      O(5, "Finn en ekte annonse. Skriv av tre ord som skal lokke deg. Finn ut hvem som har laget den, hva de vil, og én ting de *ikke* sier. Er den laget for barn eller voksne? Hvordan ser du det?", "Svaret er ditt eget. Se etter farger, figurer og hvem som er på bildet når du skal finne ut hvem den er laget for.", { linjer: 6 })
    ] },
    { navn: "Kjølig, kaldt eller iskaldt?", ferd: ["l4-nyanser"], antall: [1, 1, 0, 1, 1], inn: [
      "«Det er litt kjølig i dag», sier Omar i mikrofonen.\n\nSelma ser på termometeret. Det viser tolv minusgrader. Det henger en istapp fra senderen.\n\n«*Litt kjølig*», sier Selma.",
      "Mange ord betyr nesten det samme, men de har ulik **styrke**. Velger du et for svakt ord, tror ingen på deg. Velger du alltid det sterkeste, har du ingenting igjen den dagen det *virkelig* er iskaldt.",
      { f: styrke(["kjølig", "kald", "iskald", "bitende kald"], { f: ["#e3f1fb", "#b9dcf2", "#8cc0e2", "#5a9bc9", "#1f5f99"] }), t: "Ordene står som trinn i en trapp, fra svakt til sterkt." },
      { tab: [["Svakt", "Sterkere", "Sterkest"], ["fornøyd", "glad", "overlykkelig"], ["sur", "sint", "rasende"], ["sulten", "skrubbsulten", "utsultet"], ["lei seg", "trist", "fortvilet"], ["gikk", "løp", "stormet"]], t: "«Skrubbsulten» og «utsultet» er ikke det samme. En som er utsultet, har ikke fått nok mat på lenge. Det ordet sparer vi til det er sant." },
      "### Ord som dømmer\nNoen ord sier også hva du *synes*. Se på disse to beskrivelsene av den samme mannen:\n- Edvard er **sparsom** med ordene og **bestemt**.\n- Edvard er **mutt** og **sta**.\n\nIngen av dem lyver. Men etter den første vil du drikke kaffe med ham, og etter den andre går du en omvei. Den som velger ordene, bestemmer hvilken Edvard du møter.",
      { f: kasser(["sagt snilt", "sagt strengt"], { n: 4, h: 54, fyll: [["nysgjerrig", "livlig", "forsiktig", "sparsommelig"], ["nesevis", "bråkete", "feig", "gnien"]] }), t: "Parene betyr nesten det samme. Hvilket ord ville du helst fått om deg selv?" },
      { eks: "Finn et bedre ord: «Måsen **tok** pølsa.»", los: ["**Hva skjedde egentlig?** Den kom fra luften, fort, og ingen rakk å reagere.", "**Finn ord som ligner:** grep, stjal, nappet, snappet, snek til seg.", "**Prøv dem i setningen, og se på bildet i hodet.** «Snek til seg» er stille. «Nappet» er lite og raskt. «Snappet» har både farten og nebbet.", "Måsen **snappet** pølsa."] },
      { feil: "«Et sterkere ord er alltid et bedre ord.»", rett: "Det beste ordet er det som **passer**. «Mormor stormet bort til postkassa» er bare riktig hvis hun gjorde det. Skriver du «fantastisk» om alt, betyr det til slutt ingenting." },
      { snakk: "**Termometerleken:** En sier et ord: «liten». Neste sier et sterkere: «bitte liten». Slik går det til ingen finner et sterkere ord. Prøv *stor*, *rar*, *morsom*, *trøtt* og *bråkete*." }
    ], oppg: [
      O(3, "Skriv ordene fra svakest til sterkest.\n\na) skrekkslagen, urolig, redd\n\nb) brølte, sa, ropte\n\nc) hysterisk morsomt, litt artig, morsomt", "a) urolig, redd, skrekkslagen. b) sa, ropte, brølte. c) litt artig, morsomt, hysterisk morsomt", { linjer: 3 }),
      O(4, "Skriv om naboen din (eller en oppdiktet nabo) i to setninger to ganger. Første gang skal leseren like naboen. Andre gang skal leseren bli skeptisk. Alt må være sant begge gangene.", "For eksempel: 1: Hun vet navnet på alle i gata, og hun hilser alltid. 2: Hun følger med på alt vi gjør, og hun slipper deg ikke forbi uten å prate.", { linjer: 5 }),
      O(5, "Hva er forskjellen på å *kikke*, *glo*, *stirre*, *speide* og *myse*? Forklar med én setning til hvert ord, eller tegn øynene.", "For eksempel: Kikke er å se fort eller i smug. Glo er å se lenge og uhøflig. Stirre er å se stivt på én ting. Speide er å lete langt borte. Myse er å se med øynene nesten lukket.", { linjer: 6 })
    ] },
    { navn: "Slå av hauken!", ferd: ["s4-argument"], km: "KM14162", antall: [1, 1, 0, 0, 0], inn: [
      "Una har fått nok av den falske hauken. Hun skriver et **leserbrev**. Det er en tekst der du sier hva du mener, og *hvorfor*. Hun leser det på lufta.",
      { les: "Slå av hauken!", av: "Leserbrev av Una (9)", tekst: `Hvert tiende minutt skriker en hauk over havna. Det er ingen ekte hauk. Det er en høyttaler på taket til fiskemottaket, og den skal skremme måsene. **Jeg mener at den må slås av.**

**For det første** virker den ikke. Jeg har telt. Den første dagen fløy måsene opp 19 ganger. Nå flyr de ikke opp i det hele tatt. På mandag satt det en måse *på* høyttaleren.

**For det andre** plager den alle andre. Edvard Lie får ikke sove middag, babyer gråter, og en jeg kjenner, ligger mer under benken enn oppå den.

**Noen vil si** at måsene skitner til båtene. Det er sant. Men da kan vi heller spenne ut presenninger og kjøpe en god kost.

Måsene bodde her først. Hauken flyttet inn for to uker siden. **Derfor** håper jeg at kommunen slår den av.` },
      "Neste morgen ligger det svar i postkassa. Det er fra en som heter Petter.",
      { les: "Behold hauken!", av: "Leserbrev av Petter (10)", tekst: `Jeg hørte Una på Radio Skarv på fredag, og jeg er helt uenig. Hauken må få bli.

For det første stjeler måsene mat. I sommer tok de tre iskremer fra meg. Den siste hadde jeg ikke engang fått smake på.

For det andre er måsemøkk glatt. Farfar falt på brygga i høst og slo kneet.

Una sier at hauken ikke virker. Men hun har bare telt på ett tak. På brygga der jeg bor, er det færre måser enn før.

Jeg er enig i at den bråker. Derfor foreslår jeg at den skriker én gang i timen i stedet for hvert tiende minutt.` },
      "«Han er imot oss!» sier Leo.\n\n«Han *hørte* på oss!» sier Una. «Hvordan skulle han ellers være uenig?»\n\nBegge brevene er gode, og det er av samme grunn: De sier hva de mener, de gir **argumenter**, og de **svarer** den som er uenig. Et argument er en grunn. Jo lettere grunnen er å sjekke, desto sterkere står den. «Jeg har telt 19 ganger» er mye bedre enn «det virker jo ikke».",
      { f: fig(1000, 250, [["Hva jeg mener", "Den må slås av."], ["For det første", "Den virker ikke."], ["For det andre", "Den plager folk."], ["Noen vil si", "Måsene skitner til."], ["Derfor", "Slå den av!"]].map(([a, b], i) => R(6 + i * 199, 40 + (i === 0 || i === 4 ? 0 : 14), 188, 170, [YF, GF, GF, RF, YF][i], 16, 2.8) + TX(100 + i * 199, 100, a, { s: 25 }) + TX(100 + i * 199, 150, b, { s: Math.min(22, 22 * 168 / tb(b, 22)), v: 400 }) + (i < 4 ? P(`M${191 + i * 199} 124l12 0`, "none", 5) : "")).join(""), "Leserbrevet i fem deler: hva jeg mener, for det første, for det andre, noen vil si, derfor"), t: "Leserbrevet til Una er bygd av fem klosser." },
      { eks: "Hvilket argument er sterkest for å ha lengre åpningstid på biblioteket?", los: ["*«Det hadde vært kult.»* Dette er bare meningen en gang til, med et nytt ord. **Svakt.**", "*«Alle vil ha det.»* Har noen spurt alle? **Svakt.**", "*«Mange er på jobb til klokka fire, og biblioteket stenger klokka fire.»* Det kan sjekkes, og alle skjønner hvorfor det er et problem. **Sterkt.**"] },
      { feil: "«Petter er teit, så jeg trenger ikke å svare ham.»", rett: "Gå etter **saken**, aldri personen. Kaller du noen teit, har du ikke svart på noen ting, og alle som hører på, merker det. Svar på det sterkeste argumentet hans i stedet." },
      { gjor: "Hva bør forandres der du bor eller på skolen din? Skriv et leserbrev til Radio Skarv. Bruk de fem klossene. Kanskje du kan sende det til den som bestemmer, også.", navn: "Send inn til Radio Skarv" },
      { snakk: "**Bytt side:** Bør hauken slås av? Del dere i to lag og diskuter i tre minutter. Så bytter lagene mening, og dere diskuterer i tre minutter til. Hva var det beste argumentet for det du *egentlig* er uenig i?\n\nRegler: Én snakker om gangen. Før du svarer, sier du kort hva den andre mente." },
      "*Kommunen har svart. Fra mandag skriker hauken én gang om dagen, klokka tolv. Nå vet alle på havna når det er lunsj.*"
    ], oppg: [
      O(2, "Finn ordene i leserbrevet til Petter som viser at\n\na) han kommer med sin andre grunn\n\nb) han svarer på noe Una har sagt\n\nc) han er enig i én ting", "a) For det andre, b) Una sier at …, c) Jeg er enig i at …"),
      O(3, "Hvem synes du har de beste argumentene, Una eller Petter? Velg ett argument, og forklar hvorfor det er sterkt.", "For eksempel: Una, fordi hun har telt. Da er det ikke bare noe hun tror. Eller: Petter, fordi farfaren hans slo kneet. Det er farlig, ikke bare irriterende.", { linjer: 3 }),
      O(4, "Fyll ut skjemaet, og skriv leserbrevet i skriveboka.", "Sjekk: Er grunnene mer enn «det er kult»? Har du svart på det en som er uenig, ville sagt? Går du etter saken?", { f: skjema([["Jeg mener at", 1], ["For det første", 1], ["For det andre", 1], ["Noen vil si", 1], ["Derfor", 1]]) }),
      O(5, "Petter foreslår én gang i timen. Verken han eller Una får det helt som de vil. Det kalles et **kompromiss**. Finn et kompromiss her: *Ella vil høre på musikk i bilen. Jonas vil ha det stille.* Skriv to forslag, og si hvilket som er mest rettferdig.", "For eksempel: Musikk den første halvtimen, og stille resten. Eller: Ella bruker hodetelefoner. Det siste er mest rettferdig, for da får begge det de vil ha.", { linjer: 4 })
    ] },
    { navn: "Samme beskjed, ny tone", ferd: ["s4-tone"], km: "KM14160", antall: [0, 0, 1, 1, 1], inn: [
      "Leo har skrevet et svar til Petter. Mira leser det før det går på lufta. Det er redaktørens jobb.",
      { rad: [{ f: F.chat([["Leo", "Du skjønner ingenting. Du klager jo bare fordi du ikke klarer å passe på isen din. Hilsen Radio Skarv"]]), t: "Førsteutkastet" }, { f: F.chat([["Leo", "Takk for brevet! Vi er uenige med deg om hauken, men vi liker forslaget ditt. Det må være surt å miste tre is. Hilsen Radio Skarv"]]), t: "En kopp kakao senere" }] },
      "Begge meldingene sier at Leo er uenig. Det er **tonen** som er forskjellig. Tonen er *måten* du sier noe på. Når vi snakker, ligger den i stemmen og ansiktet. Når vi skriver, er både stemmen og ansiktet borte, og da må ordene gjøre hele jobben.\n\nHva tror du Petter ville gjort etter den første meldingen? Og etter den andre?",
      "### Jeg i stedet for du\nNår du er sint, begynner setningene gjerne med «du»: *Du er alltid … Du ødelegger …* Da må den andre forsvare seg, og så er dere i gang. Begynn med **jeg**, og si hva *du* kjenner:",
      { tab: [["Du-setning", "Jeg-setning"], ["Du hører aldri etter!", "Jeg blir lei meg når jeg blir avbrutt."], ["Du ødela tegningen min med vilje!", "Jeg ble sint da tegningen ble våt. Hva skjedde?"], ["Du bestemmer alltid.", "Jeg vil gjerne velge i dag."]], t: "Se etter «alltid» og «aldri» også. De er nesten aldri helt sanne." },
      "### Hvem skal lese?\nTil bestevennen kan du skrive «kommer om 5 😅». Til havnesjefen passer det dårlig. Ingen av måtene er finere enn den andre. De passer til forskjellige mennesker, som gummistøvler og dansesko.",
      { eks: "Omar skal be om å få låne en stige. Hvordan skriver han til Una, og hvordan skriver han til havnesjefen?", los: ["**Til Una:** Har du stige? Skarven har mistet en fjær på taket!", "**Til havnesjefen:** Hei! Vi trenger en stige på fredag for å hente noe på taket. Kan vi få låne din? Vi lover at det er en voksen som klatrer. Hilsen Omar", "**Hva er likt?** Begge sier hva han trenger, og hvorfor.", "**Hva er ulikt?** Una kjenner skarven og trenger ingen forklaring. Havnesjefen får vite når, og at det er trygt."] },
      { regel: "Før du sender:\n- Les meldingen **en gang til**, og tenk på ansiktet til den som får den.\n- Kan en spøk misforstås? Da skriver du at det er en spøk, eller lar være.\n- Er du sint? **Vent** til i morgen." },
      "### Når ord gjør vondt\nOrd på en skjerm kan bli lest hundre ganger av den de handler om. Ser du at noen blir plaget i en chat, kan du skrive én vennlig setning. Det forandrer mye. Får du stygge meldinger selv, er det ikke din skyld, og du trenger ikke å svare. Ta vare på meldingene, blokker den som sender dem, og vis dem til en voksen du stoler på. Alarmtelefonen for barn og unge er åpen hele døgnet: **116 111**.",
      { feil: "«Det var jo bare en spøk, så hun kan ikke bli lei seg.»", rett: "Den som får spøken, bestemmer om den var morsom. Var den ikke det, sier du unnskyld. «Unnskyld *hvis* du ble lei deg» er en halv unnskyldning. «Unnskyld, det var dumt sagt av meg» er en hel." }
    ], oppg: [
      O(1, "Er tonen vennlig eller sur?\n\na) Kunne du gått litt fortere, eller er det for mye å be om?\n\nb) Skal vi gå sammen? Jeg har litt dårlig tid.\n\nc) Fint at du kom! Vi har spart en plass.", "a) sur, b) vennlig, c) vennlig"),
      O(2, "Skriv om til jeg-setninger.\n\na) Du tar alltid ballen min!\n\nb) Du sladrer!", "For eksempel: a) Jeg vil ha ballen min tilbake, for jeg skal bruke den nå. b) Jeg ble lei meg da du fortalte hemmeligheten min.", { linjer: 2 }),
      O(4, "Du kan ikke komme i bursdagen til en venn. Skriv beskjeden på to måter: en kort melding til vennen, og et svar til foreldrene som sendte invitasjonen.", "For eksempel: Til vennen: «Åååå, vi er på hytta den dagen! Kan vi feire dobbelt på mandag?» Til foreldrene: «Hei! Tusen takk for invitasjonen. Dessverre er vi bortreist den helga. Hilsen Ibrahim»", { linjer: 5 }),
      O(5, "Finn på en melding som kan leses på to måter, både vennlig og sur. For eksempel: «Fint at du endelig kom.» Skriv hva som gjør den tvetydig, og hvordan du kan gjøre den tydelig.", "For eksempel: «Endelig» kan bety at jeg har gledet meg, eller at du er for sen. Jeg kan skrive: «Så fint at du kom! Jeg har gledet meg hele dagen.»", { linjer: 5 })
    ] },
    { navn: "Kommaet som reddet Selma", ferd: ["s4-komma"], antall: [1, 1, 1, 1, 1], inn: [
      "Omar åpner munnen for å lese fra manuset. Så lukker han den igjen. Det står:\n\n> Nå skal vi spise Selma.\n\nSelma leser over skulderen hans. «Jeg vil gjerne ha et komma», sier Selma.",
      { rad: [{ f: fig(480, 300, R(4, 4, 472, 292, "#fff3cf", 18, 0) + G(100, 280, 1.2, f4("leo", { munn: "tunge", h: [46, -100], v: [-40, -90], over: P("M46 -104V-140M38 -140V-126H54V-140", "none", 4) })) + G(310, 280, 1.08, selma({ munn: "o", oye: "stor" })), "Leo holder en gaffel og ser på en skremt Selma"), t: "Nå skal vi spise Selma." }, { f: fig(480, 300, R(4, 4, 472, 292, "#fff3cf", 18, 0) + G(80, 280, 1.05, f4("leo", { munn: "ler", h: [40, -100] })) + G(338, 280, 1, selma({ munn: "ler" })) + R(136, 206, 150, 14, "#8a5c38", 4) + R(148, 220, 10, 64, "#8a5c38", 0) + R(264, 220, 10, 64, "#8a5c38", 0) + E(211, 202, 54, 12, "#fff") + G(192, 188, .8, sild()) + G(230, 186, .8, sild()), "Leo og Selma foran et bord med to sild på et fat"), t: "Nå skal vi spise, Selma." }] },
      "Et komma er en liten pause for øyet. Det viser hvor en del slutter og neste begynner. Når du snakker *til* noen, skiller kommaet navnet fra resten. Uten det kan navnet bli mat.\n\nHer er de fire kommareglene du trenger mest:",
      { tab: [["Regel", "Eksempel"], ["**1. Foran men**", "Måsen er frekk**,** men den er flink til å fly."], ["**2. Mellom to hele setninger**", "Omar leser nyhetene**,** og Una spiller fløyte."], ["**3. Etter en del med** når, da, hvis, mens *eller* selv om", "Når klokka er fem**,** starter sendinga."], ["**4. Mellom ting på rad**", "Vi trenger tape**,** tau**,** batterier og boller."]], t: "Mellom de to siste tingene på rad står det «og», og da er det ikke komma." },
      "Hvorfor finnes regel 3? Les denne uten komma: *Når Leo spiser fisker Selma.* Hæ? Spiser Leo fisker? Og hvor kom Selma fra? Med komma forstår vi det: *Når Leo spiser**,** fisker Selma.* Leseren må få vite når begynnelsen er slutt.\n\nStår når-delen **sist**, trenger du som regel ikke komma: *Selma fisker når Leo spiser.*",
      { eks: "Skal det være komma? *Selma sukket og la seg under benken.*", los: ["**Er det to hele setninger?** «Selma sukket» kan stå alene.", "**Hva med resten?** «La seg under benken.» Hvem gjorde det? Det står ikke. Den kan *ikke* stå alene.", "**Da er det ikke komma.** Det er samme Selma som gjør to ting.", "Hadde det stått *Selma sukket**,** og **hun** la seg under benken*, måtte vi hatt komma. Da har den andre delen også fått et subjekt."] },
      { feil: "«Jeg setter komma der jeg trekker pusten.»", rett: "Det virker av og til, men ikke alltid, for folk puster forskjellig. Spør heller: **Er dette to hele setninger?** Finn verbene. To subjekter og to verb betyr som regel komma." },
      { f: lytterkart(3), t: "Petter får nål nummer tre. «Han er lytter selv om han er uenig», sier Una. «Kanskje mest da.»" }
    ], oppg: [
      O(2, "Sett inn komma der det mangler.\n\na) Leo det er din tur!\n\nb) Vi har brød smør ost og syltetøy.\n\nc) Jeg ville bade men det var is på vannet.", "a) Leo, det er din tur! b) Vi har brød, smør, ost og syltetøy. c) Jeg ville bade, men det var is på vannet."),
      O(4, "Sett inn de fem kommaene som mangler.\n\n*Da sendinga var slutt gikk vi ut. Det snødde og havna var helt stille. Hvis det blåser i morgen må vi feste masta men i kveld slapper vi av. Selma tok med termos sild og et pledd.*", "Da sendinga var slutt, gikk vi ut. Det snødde, og havna var helt stille. Hvis det blåser i morgen, må vi feste masta, men i kveld slapper vi av. Selma tok med termos, sild og et pledd.", { linjer: 5 }),
      O(5, "Lag din egen setning der ett komma forandrer meningen, slik som «Nå skal vi spise(,) Selma». Tegn begge utgavene.", "For eksempel: «Kan du hjelpe Una?» og «Kan du hjelpe, Una?» I den første skal noen hjelpe Una. I den andre er det Una som blir spurt.", { linjer: 3 })
    ] }
  ],
  sam: ["**Reklame:** Hvem har laget den, hva vil de, og hva sier de ikke? Les den lille skriften.", "**Nyanser:** Ord som ligner, har ulik styrke. Noen ord viser også hva du synes.", "**Leserbrev:** Hva jeg mener. For det første. For det andre. Noen vil si. Derfor.", "**Tone:** Si «jeg» i stedet for «du». Tenk på hvem som leser. Vent når du er sint.", "**Komma:** foran men, mellom to hele setninger, etter en del med når, da, hvis, mens eller selv om, og mellom ting på rad."]
},
/* ==================== 4 ==================== */
{
  navn: "Skarvetimen",
  f: fig(1000, 470, R(-5, -5, 1010, 480, "#dcebf2", 0, 0) + G(160, 90, .9, sky("#f4f8fa")) + R(-5, 250, 1010, 230, SJO, 0, 0) + [...Array(8)].map((_, i) => `<path d="M${(i * 137) % 960} ${290 + (i * 41) % 150}q14 -9 28 0t28 0" fill="none" stroke="#fff" opacity=".55" stroke-width="3.5" stroke-linecap="round"/>`).join("") + P("M250 480C270 380 340 330 430 320C480 250 600 240 660 300C760 300 830 380 860 480Z", "#8d8f86", 3) + P("M400 330C430 340 470 330 500 340M600 330C640 320 690 340 720 336M330 420C390 400 440 420 480 410M620 420C680 410 740 430 790 420", "none", 2.4) + P("M470 268C500 252 590 246 640 286C600 300 510 296 470 268Z", "#f4f1e8", 0) + G(440, 316, .8, skarv({ vinger: false })) + G(560, 244, .95, skarv()) + G(690, 304, .8, `<g transform="scale(-1 1)">${skarv({ vinger: false, nebb: "aapen" })}</g>`) + G(790, 400, .72, skarv()) + G(110, 430, 1.05, `${P("M-90 -22H100C94 6 76 22 60 22H-56C-76 22 -86 4 -90 -22Z", "#e58a3a")}` + G(-4, 6, .86, f4("ravdna", { sitt: true, h: [38, -108], v: [18, -96], over: R(20, -118, 34, 18, "#3a3f4e", 5) })) + P("M-90 -22H100C94 6 76 22 60 22H-56C-76 22 -86 4 -90 -22Z", "#e58a3a")), "Ravdna sitter i en båt med kikkert og ser på skarvene på Skarvøya"),
  laer: ["lese en fagtekst og finne det viktigste", "skille mellom årsak og det som bare skjer etterpå", "bruke bindeord som viser sammenhengen", "lese diagrammer, kart og tidslinjer", "sammenligne to tekster", "skrive en faktatekst ut fra stikkord"],
  inn: [
    "Det er januar. Klokka fem er det så mørkt at bare den røde lampa synes. Det står tre nåler i kartet, og Una har begynt å drømme om tallet ti.\n\nSlik er stillingen denne uka:\n- Lyttere: tre\n- Boller spist av Selma: nitten\n- Fugler på masta: én. Den har ikke flyttet seg siden nyttår.",
    { les: "Et anrop fra Skarvøya", tekst: `Telefonen i vaktrommet er like gammel som senderen. Den ringer som en brannalarm.

«Radio Skarv», sier Omar.

«Hei. Jeg heter Ravdna, og jeg teller skarver.» Det suser i røret. «Jeg bor i et telt på Skarvøya. Radioen er den eneste som snakker til meg her ute, bortsett fra vinden. På fredag sa dere at skarven er en slags svart måse.»

Alle ser på Leo.

«Det er den ikke», sier Ravdna.

«Hva er den da?» spør Omar.

Det blir stille i den andre enden. Så begynner Ravdna å snakke, og hun snakker så fort at Mira må be om nytt ark. Fredagen etter har Radio Skarv et helt program som bare handler om én fugl. De kaller det *Skarvetimen*. Det varer i tjue minutter.` }
  ],
  del: [
    { navn: "Direktøren", ferd: ["l4-fagtekst", "l4-hovedtanke"], antall: [0, 0, 0, 1, 0], inn: [
      "Den svarte fuglen på masta har fått navn. Den sitter øverst, den ser ned på alle, og den gjør ingenting. Leo kaller den *Direktøren*. Men stemmer det at den ikke gjør noe? Les, og se.",
      { les: "Storskarven", av: "Fagtekst. Kilde: Store norske leksikon", f: fig(1000, 380, R(4, 4, 992, 372, "#eaf4fa", 18, 0) + G(480, 300, 1.95, skarv()) + [[880, 50, "nebb med krok", 604, 64, 0], [150, 60, "hvit flekk på kinnet", 514, 86, 0], [130, 330, "vinger som tørker", 330, 178, 0], [860, 300, "hvit flekk på låret", 508, 266, 0], [850, 356, "svømmeføtter", 512, 304, 0]].map(([x, y, t, tx, ty]) => TX(x, y, t, { s: 25, f: MORK }) + `<path d="M${x < 500 ? x + tb(t, 25) / 2 + 6 : x - tb(t, 25) / 2 - 6} ${y - 8}L${tx} ${ty}" stroke="${RODT}" stroke-width="2.8"/>`).join(""), "Storskarv med navn på delene"), t: "Storskarv om våren. De hvite flekkene på låret er tydeligst da.", tekst: `**Storskarven** er en stor, svart sjøfugl. På nært hold ser du at fjærene skinner blått. Den veier mellom halvannet og tre og et halvt kilo, og hannene er som regel tyngre enn hunnene. Unge fugler er lysebrune.

Skarven er en dykker. Den svømmer på overflaten, bøyer halsen og forsvinner ned. Under vann skyver den seg fram med føttene. Mellom alle de fire tærne har den **svømmehud**, det vil si tynn hud som gjør foten til en åre. Nebbet har en krok ytterst, så fisken ikke glipper.

Mange sjøfugler har fjær som holder vannet helt ute. Skarven har ikke det. Fjærene blir våte ytterst, og da flyter den dårligere. For en fugl som skal *ned*, er det nyttig. Men når den kommer opp, er den gjennombløt. Derfor setter den seg på en stolpe, en stein eller en antenne og holder vingene ut til de er tørre.

Skarver hekker sammen i **kolonier**, altså mange reir på samme sted. Reirene ligger ofte på små øyer der det ikke finnes rev. Der er det trangt, og det bråker, og det lukter fisk.` },
      "Så Direktøren har jobbet hele dagen. Det vi ser, er tørkepausen.\n\n### Slik holder du fast på det du leser\nOrdene med **tykk skrift** er fagord. Som regel blir de forklart rett etterpå. Se etter *det vil si*, *altså* og *som heter*.\n\nEt **tankekart** viser hele teksten på en gang: temaet i midten, og én grein for hvert avsnitt. Skriv bare stikkord.",
      { f: tankekart("storskarven", [["utseende", ["svart, skinner blått", "1,5–3,5 kilo"]], ["dykking", ["svømmehud", "krok på nebbet"]], ["fjærene", ["blir våte ytterst", "må tørkes"]], ["hekking", ["i kolonier", "på små øyer"]]], { h: 380 }), t: "Fire avsnitt, fire greiner." },
      "### Bordplata og beina\nHvert avsnitt har én **hovedtanke**. Det er det viktigste avsnittet vil si. Resten er detaljer som holder hovedtanken oppe. Tenk på et bord: Hovedtanken er plata, og detaljene er beina. Et bord uten bein ligger på gulvet, og en påstand uten detaljer gjør det samme.",
      { f: bord("Skarven er bygd for å dykke.", ["svømmehud\nmellom tærne", "krok på\nnebbet", "våte fjær\nflyter dårlig"]), t: "Hovedtanken i to av avsnittene om skarven. Beina er detaljene." },
      { eks: "Hva er hovedtanken i det siste avsnittet?", los: ["**Hva handler alle setningene om?** Kolonier, små øyer, trangt, bråk og lukt. Alt handler om hvor og hvordan skarvene hekker.", "**Prøv å si det med én setning:** *Skarver hekker tett sammen på trygge steder.*", "**Test:** Støtter resten av avsnittet dette? Små øyer uten rev: *trygt*. Trangt og bråkete: *tett sammen*. Ja.", "«Det lukter fisk» er sant, men det er bare en detalj."] },
      { feil: "«Hovedtanken er alltid den første setningen.»", rett: "Ofte er den det, men ikke alltid. Noen ganger kommer den til slutt, og noen ganger må du lage den selv. Spør: *Hva ville jeg sagt hvis jeg bare fikk si én setning?*" },
      { visste: "I Kina og Japan har fiskere hatt tamme skarver til hjelp i mer enn tusen år. Fuglen får en ring eller snor rundt halsen, så den ikke svelger de største fiskene selv. I dag gjøres det mest for å vise det fram.", f: port("skarv") }
    ], oppg: [
      O(1, "Finn svaret i teksten om storskarven.\n\na) Hva heter huden mellom tærne?\n\nb) Hvilken farge har unge fugler?\n\nc) Hva er en koloni?", "a) svømmehud, b) lysebrune, c) mange reir på samme sted"),
      O(2, "Hvorfor holder skarven vingene ut? Svar med egne ord, i én setning.", "For eksempel: Fjærene blir våte når den dykker, så den må tørke dem.", { linjer: 2 }),
      O(3, "Lag et bord av dette avsnittet. Hva er plata, og hva er beina?\n\n*Å bo i telt på Skarvøya er ikke for alle. Vinden river i duken hele natta. Alt lukter fisk. Nærmeste do er en stein.*", "Plata: Å bo i telt på Skarvøya er ikke for alle. Beina: vinden, lukten og doen.", { f: bord("", ["", "", ""]) }),
      O(5, "Skriv et avsnitt på fem setninger om et dyr eller en hobby du kan mye om. Hovedtanken skal stå **sist**. Les det for noen, og be dem si hovedtanken.", "For eksempel: Først må du sitte helt stille. Så må du vente. Kanskje kommer den etter en time, kanskje ikke i det hele tatt. Du blir kald, og du får vondt i nakken. Å fotografere fugler er en øvelse i tålmodighet.", { linjer: 5 })
    ] },
    { navn: "Var det skarven som gjorde det?", ferd: ["l4-arsak", "s4-bindeord"], antall: [0, 1, 1, 1, 0], inn: [
      "Lyden i Radio Skarv er rar. Klokka halv fem freser og spraker det så ille at ingen hører et ord. Klokka fem, når sendinga begynner, er lyden klar som glass.\n\n«Det er Direktøren!» sier Leo. «Den sitter der hver gang vi sender. Skarven gjør lyden bedre!»\n\nMira vil sjekke det. I fire uker skriver hun ned hva hun ser og hører:",
      { tab: [["Fredag klokka fem", "Sitter skarven på masta?", "Hvordan er lyden?"], ["uke 1", "ja", "klar"], ["uke 2", "ja", "klar"], ["uke 3", "nei", "klar"], ["uke 4", "nei", "klar"]] },
      { tenk: "Se på tabellen. Er det skarven som gjør lyden god? Hvordan vet du det?", svar: "Nei. I uke 3 og 4 var skarven borte, men lyden var like klar. Da må det være noe annet som er årsaken." },
      "**Årsaken** er det som får noe til å skje. **Virkningen** er det som skjer på grunn av den. Leo hadde sett to ting på samme tid, og trodde at den ene var årsaken til den andre. Det er lett å gjøre. Men at noe skjer *samtidig* eller *etterpå*, betyr ikke at det skjer *på grunn av*. Du kan ta på deg blå sokker og så vinne en fotballkamp. Sokkene får ikke æren.",
      { les: "Det som slutter klokka fem", tekst: `«Vi leter etter noe som *starter* klokka fem», sa Mira. «Men kanskje det er noe som *slutter*.»

De satte seg på kaia fem minutter før og lyttet. Måser. Bølger. En bil. Og under alt sammen: *brrrrr*.

Kirkeklokka slo fem. *Brrrrr* ble borte.

«Ismaskinen!» sa Una. «Den lager is til fiskebåtene. Når den går, lager motoren støy i radioen!»

«Hvem slår den av hver fredag klokka fem?» spurte Omar.

Havnesjefen gikk forbi. Hun hadde et stort nøkkelknippe i hånda.

«Det vet jeg ingenting om», sa hun, og så puttet hun nøklene i lomma.` },
      "### Bindeordene viser hvordan alt henger sammen\nMira skriver ned det de har funnet ut. Se hva som skjer når hun bruker **bindeord**, det vil si ord som binder setninger sammen:",
      { tab: [["Uten bindeord", "Med bindeord"], ["Lyden er dårlig. Ismaskinen går.", "Lyden er dårlig **fordi** ismaskinen går."], ["Ismaskinen stopper. Lyden blir klar.", "Ismaskinen stopper, **så** lyden blir klar."], ["Skarven var borte. Lyden var klar.", "Lyden var klar **selv om** skarven var borte."]] },
      "Uten bindeord må leseren gjette sammenhengen. Med bindeord *forteller* du den. Hvert bindeord har sin jobb:",
      { f: kasser(["grunn", "følge", "motsetning", "tid", "betingelse"], { n: 3, h: 52, s: 28, fyll: [["fordi", "siden", "ettersom"], ["så", "derfor", "slik at"], ["men", "selv om", "likevel"], ["da", "når", "mens"], ["hvis", "dersom", "om"]] }), t: "«Derfor» og «likevel» begynner ofte en ny setning, med verbet rett etter: Derfor **ble** lyden klar." },
      { eks: "Sett sammen: *Det regnet. Vi sendte ute.* Hvilket bindeord passer?", los: ["**Spør mellom setningene:** Sendte de ute *på grunn av* regnet? Nei. Da passer ikke «fordi».", "**Hva venter du når det regner?** At de går inn. De gjorde det motsatte. Da trenger vi en **motsetning**.", "Det regnet, **men** vi sendte ute. Eller: Vi sendte ute **selv om** det regnet.", "Bytt til «fordi», og se hva som skjer: *Vi sendte ute fordi det regnet.* Nå er de noen som elsker regn. Ett ord har forandret dem."] },
      { regel: "**Da** eller **når**? *Den gang da, hver gang når.*\n\n**Da** jeg var fem, falt jeg i havna. (Det skjedde én gang.)\n**Når** jeg fisker, tar jeg på vest. (Det skjer hver gang.)\n**Når** jeg blir stor, skal jeg lage radio. (Det har ikke skjedd ennå. Da bruker vi også *når*.)", navn: "Den gang da" },
      { feil: "«Jeg spiste en banan, og så fikk jeg alt riktig på matteprøven. Derfor skal jeg spise banan før alle prøver.»", rett: "At prøven kom **etter** bananen, betyr ikke at den ble bra **på grunn av** den. Kanskje øvde du også? Skal du vite det sikkert, må du gjøre som Mira: prøve flere ganger, både med og uten." }
    ], oppg: [
      O(1, "Hva er årsak, og hva er virkning?\n\na) Batteriet var tomt. Radioen ble stille.\n\nb) Omar var hes. Han hadde sunget hele natta.", "a) Årsak: Batteriet var tomt. Virkning: Radioen ble stille. b) Årsak: Han hadde sunget. Virkning: Omar var hes."),
      O(2, "Da eller når?\n\na) … jeg blir stor, vil jeg telle skarver.\n\nb) … vi kom hjem i går, var døra åpen.\n\nc) … det regner, tar vi bussen.", "a) Når, b) Da, c) Når"),
      O(4, "Skriv ferdig setningen på fire måter: *Selma ville ikke bade …* Bruk **fordi**, **men**, **selv om** og **før**.", "For eksempel: … fordi vannet var fullt av maneter. … men Leo hoppet uti. … selv om det var varmt. … før sendinga var ferdig.", { linjer: 4 }),
      O(5, "«Hver gang jeg vasker bilen, begynner det å regne», sier Edvard. Hvorfor tror han det? Lag en plan for hvordan han kan sjekke om det stemmer.", "For eksempel: Han husker de gangene det regnet, for da ble han irritert. De andre gangene glemte han. Han kan skrive ned hver gang han vasker bilen, og om det regnet etterpå, i et helt år. Han må også skrive ned hvor ofte det regner når han ikke vasker.", { linjer: 5 }),
      O(5, "Hvem tror du slår av ismaskinen? Pek på to ting i teksten. Hvorfor sier ikke personen det selv?", "For eksempel: Havnesjefen. Hun har et stort nøkkelknippe, og hun putter det i lomma da de spør. Kanskje vil hun ikke vise at hun hjelper dem. Det ligner på det som skjedde med rampen.", { linjer: 3 })
    ] },
    { navn: "Tall kan også fortelle", ferd: ["l4-diagram"], antall: [1, 1, 1, 0, 0], inn: [
      "Ravdna har sendt et brev med nesten bare tall. Hun teller skarvene på Skarvøya den første dagen i hver måned. «Les dette på radio!» skriver hun.\n\nOmar prøver: «Januar tolv, februar femten, mars førtien …» Selma sover før han er kommet til mai. Lange rekker med tall er vanskelige å høre på, og vanskelige å lese også. Et **diagram** viser det samme på et øyeblikk.",
      { f: F.soyler([["jan.", 12], ["feb.", 15], ["mars", 41], ["april", 88], ["mai", 120], ["juni", 134], ["juli", 97], ["aug.", 46], ["sept.", 30], ["okt.", 24], ["nov.", 16], ["des.", 11]], { b: 640, h: 270, enhet: "antall skarver", steg: 20 }), t: "Skarver på Skarvøya den første dagen i hver måned. (Øya finnes bare i denne boka.)" },
      "Les et diagram i denne rekkefølgen:\n1. **Overskriften:** Hva handler det om?\n2. **Aksene**, altså strekene langs kantene: Hva er telt, og når?\n3. **Høyest og lavest:** Hva stikker seg ut?\n4. **Hvorfor?** Hva kan være årsaken? Det svarer diagrammet sjelden på selv.",
      { eks: "Hva forteller diagrammet?", los: ["**Overskrift og akser:** antall skarver, måned for måned.", "**Høyest:** juni, med 134. **Lavest:** desember, med 11.", "**Mønster:** Tallet vokser fort fra mars og synker igjen fra juli.", "**Hvorfor?** Teksten om storskarven sa at skarver hekker i kolonier. Da er det nok hekkingen vi ser. Diagrammet viser *når*, og fagteksten forklarer *hvorfor*. Vi trenger begge."] },
      { feil: "«Det var 88 skarver i mai.»", rett: "Søylen for mai når opp til 120. Det var 88 i **april**. Legg en linjal under når du skal lese av, både nedover til navnet og bortover til tallet." },
      "### Kart og tidslinjer\nPå et kart med ruter tar du **bokstaven først**, så tallet. På en **tidslinje** står det eldste til venstre eller øverst, og avstanden mellom to årstall finner du ved å trekke fra.",
      { f: F.tidslinje([[1924, "«Barnetimen» blir sendt for første gang"], [1933, "NRK blir startet"], [1960, "Fjernsynet åpner i Norge"], [2010, "«Barnetimen» blir sendt for siste gang"], [2017, "De store radiokanalene slutter å sende på FM"]]), t: "Noen viktige år i historien om norsk radio. Små lokalradioer fikk fortsette på FM etter 2017." },
      { gjor: "Lag ditt eget diagram. Velg noe du kan telle i fem dager: biler som kjører forbi på ti minutter, sider du leser, eller ganger noen sier «ikke sant». Tegn en søyle for hver dag, og skriv en overskrift. Hvilken dag stikker seg ut, og hvorfor?", navn: "Tell noe" }
    ], oppg: [
      O(3, "Bruk diagrammet over skarvene.\n\na) Hvor mange flere skarver var det i mai enn i april?\n\nb) I hvilke måneder var det færre enn 20?", "a) 120 − 88 = 32 flere, b) januar, februar, november og desember"),
      O(4, "Skriv tre setninger om diagrammet som Omar kan lese på radio, så ingen sovner. Bruk høyst to tall.", "For eksempel: I desember er Skarvøya nesten tom. Men i mars begynner det å skje noe, og i juni er det fullt hus: 134 skarver på en gang. Det er trangere enn på en skolebuss.", { linjer: 3 }),
      O(4, "Bruk tidslinjen. Hvor mange år varte *Barnetimen*? Hvor gammelt var NRK da fjernsynet kom?", "2010 − 1924 = 86 år (nesten, for den begynte i desember). 1960 − 1933 = 27 år."),
      O(5, "Hvorfor kan ikke Ravdna være helt sikker på at det var 134 skarver på øya hele juni? Skriv to grunner.", "For eksempel: Hun telte bare den første dagen i måneden. Noen fugler kan ha vært ute og fisket da hun telte, og noen kan ha blitt telt to ganger.", { linjer: 3 })
    ] },
    { navn: "To svarte fugler", ferd: ["l4-sammenlign"], antall: [0, 0, 1, 0, 0], inn: [
      "Petter ringer. «Direktøren deres er en *toppskarv*», sier han. «Det står i boka mi.»\n\nFinnes det flere slag? Mira slår opp. Det gjør det. For å finne ut hvem som har rett, må hun lese to tekster og **sammenligne** dem, det vil si finne ut hva som er likt og ulikt.",
      { rad: [{ f: F.ark("Storskarven er stor og kraftig, og den veier opp til tre og et halvt kilo. Fjærene er svarte med blå glans. Om våren har den en hvit flekk på låret. Du kan se den både ved kysten og langt inne i fjordene, og noen ganger ved ferskvann. Den spiser fisk, som den dykker etter. Den hekker i kolonier.", { tittel: "Storskarv", farge: "bla" }) }, { f: F.ark("Toppskarven er mindre og slankere, og den veier opp til to og et halvt kilo. Fjærene er svarte med grønn glans. Om våren får den en liten fjærtopp på hodet. Den holder seg ytterst ved kysten og liker ikke ferskvann. Den dykker etter fisk nær bunnen. Den hekker i kolonier, i sprekker og ur.", { tittel: "Toppskarv", farge: "gronn" }) }], t: "Kilde: Store norske leksikon." },
      "Les én tekst om gangen, med **samme spørsmål**: Hvor stor er den? Hvilken farge har den? Hvor bor den? Hva spiser den? Da ser du likhetene.\n\nSkriv svarene i to ringer som går inn i hverandre. Det som gjelder *begge*, hører hjemme i midten.",
      { f: ringer("storskarv", "toppskarv", ["opp til 3,5 kilo", "blå glans", "hvit flekk på låret", "også i fjordene"], ["svarte sjøfugler", "dykker etter fisk", "hekker i kolonier"], ["opp til 2,5 kilo", "grønn glans", "topp på hodet", "bare ytterst"]), t: "Midten viser hvorfor det er så lett å ta feil." },
      { tenk: "Direktøren har hvit flekk på låret, og den sitter på ei havn langt inne i en fjord. Har Petter rett?", svar: "Nei. Hvit flekk på låret og fjord passer med storskarven. Toppskarven holder seg ytterst ved kysten." },
      "Når du skriver en sammenligning, hjelper disse ordene deg:\n- **Likt:** *begge, også, akkurat som, både … og*\n- **Ulikt:** *men, mens, derimot, større enn, mindre enn*",
      { eks: "Skriv to setninger som sammenligner fuglene.", los: ["**Velg noe fra midten:** *Begge er svarte, og begge dykker etter fisk.*", "**Velg to ting som hører sammen fra sidene.** Glans mot glans, ikke glans mot vekt: *Storskarven har blå glans, mens toppskarven har grønn.*", "**Les over:** Får leseren vite noe om *begge* fuglene i hver setning?"] },
      { feil: "«Storskarven er tung, men toppskarven er grønn.»", rett: "Da sammenligner du vekt med farge. Hold deg til **samme slags ting** i en setning: Storskarven er tung, men toppskarven er *lettere*." }
    ], oppg: [
      O(1, "Hvilke to ting kan du sammenligne i samme setning?\n\na) vekt og farge\n\nb) glans og glans\n\nc) mat og størrelse", "b) glans og glans. Det må være samme slags ting på begge sider."),
      O(2, "Skriv *begge*, *storskarv* eller *toppskarv*.\n\na) har grønn glans\n\nb) hekker i kolonier\n\nc) kan sees ved ferskvann", "a) toppskarv, b) begge, c) storskarv"),
      O(4, "Les de to leserbrevene om hauken i kapittel 3 en gang til. Hva er Una og Petter **enige** om? Hva er de **uenige** om?", "Enige: Hauken bråker, og måsene lager problemer (møkk). Uenige: om hauken virker, og om den skal slås helt av eller bare skrike sjeldnere.", { f: ringer("Una", "Petter", [], [], [], { h: 330 }) }),
      O(5, "Sammenlign en bok med filmen eller serien, eller to bøker om samme person. Skriv tre ting som er like, og tre som er ulike. Hvilken likte du best, og hvorfor?", "Svaret er ditt eget. Spør om det samme på begge sider: hvem er med, hvordan begynner den, hvordan slutter den, hva er morsomst?", { linjer: 7 })
    ] },
    { navn: "Sild. Mer.", ferd: ["s4-fakta"], antall: [1, 1, 1, 0, 0], inn: [
      "Selma har aldri sagt mer enn to ord om sild på lufta. Nå vil Selma skrive en faktatekst. Alle er spente.\n\n«Hvor begynner man?» spør Selma.\n\n«Med å samle», sier Mira.",
      "### 1. Samle stikkord\nLes i to kilder, og skriv **stikkord**: korte ord som hjelper deg å huske. Ikke skriv av hele setninger. Gjør du det, blir teksten noen andres.",
      { f: skrift("i stim – sølvblank – spiser bittesmå krepsdyr – rygg: blågrønn – kan bli over 20 år – tusenvis sammen – mat for torsk, hval, fugl, Selma", { s: 34, lh: 54 }), t: "Stikkordene til Selma. Det siste har Selma skrevet selv." },
      "### 2. Sorter\nHvilke stikkord hører sammen? Hver gruppe blir ett **avsnitt**.",
      { f: kasser(["utseende", "liv", "mat"], { n: 3, h: 54, s: 32, fyll: [["sølvblank", "blågrønn rygg", ""], ["i stim", "tusenvis sammen", "over 20 år"], ["små krepsdyr", "blir spist av torsk,", "hval og fugl"]] }) },
      "### 3. Skriv hele setninger\nGjør stikkordene om til setninger med dine egne ord. Så legger du til overskrift og kilde.",
      { f: fig(1000, 230, R(4, 4, 992, 222, "#4d9cc0", 18, 0) + [...Array(26)].map((_, i) => G(110 + (i % 9) * 92 + (i % 2) * 20 + (i > 17 ? 60 : 0), 52 + Math.floor(i / 9) * 56 + (i % 3) * 12, .82, sild())).join(""), "En stim med sild som alle svømmer samme vei"), t: "En stim: mange fisker, samme retning." },
      { les: "Sild. Mer.", av: "Faktatekst av Selma", tekst: `Silda er sølvblank på magen og blågrønn på ryggen. Ser du den ovenfra, ligner den på havet. Ser du den nedenfra, ligner den på lyset. Slik gjemmer den seg uten å gjemme seg.

Silda lever i **stim**. Det er en stor flokk med fisk som svømmer likt. Det kan være mange tusen i en stim, og alle svinger samtidig. Ei sild kan bli over tjue år gammel. Men det er det få som blir.

Silda spiser bittesmå krepsdyr som driver i vannet. Selv blir den spist av torsk, hval, sjøfugler og sel. Jeg kjenner en av dem godt.

*Kilder: Store norske leksikon og ei bok fra biblioteket*` },
      { eks: "Hvorfor er dette en god faktatekst?", los: ["**Ett tema i hvert avsnitt:** utseende, liv, mat.", "**Fagordet blir forklart:** *stim* er «en stor flokk med fisk som svømmer likt».", "**Alt kan sjekkes**, og kildene står nederst.", "**Den har en stemme.** «Slik gjemmer den seg uten å gjemme seg.» En faktatekst skal være sann. Den trenger ikke å være kjedelig."] },
      { regel: "1. **Samle** stikkord fra to kilder.\n2. **Sorter** dem. Én gruppe er ett avsnitt.\n3. **Skriv** hele setninger med egne ord.\n4. **Sett på** overskrift og kilder.\n5. **Les over:** Er alt fakta? Er fagordene forklart?", navn: "Fra stikkord til faktatekst" },
      { feil: "Å skrive av: «Silda (*Clupea harengus*) er en pelagisk stimfisk.»", rett: "Forstår du ikke setningen selv, skal den ikke stå i teksten din. Legg bort kilden, og fortell høyt hva du har lest. *Det* skriver du ned." },
      { gjor: "Skriv en faktatekst om noe du kan mye om, eller noe du vil vite mer om. Den skal ha tre avsnitt, minst ett fagord som blir forklart, og to kilder. Tegn gjerne en figur med navn på delene, slik som den av storskarven.", navn: "Send inn til Radio Skarv" },
      { f: lytterkart(4), t: "Ravdna får nåla si på Skarvøya. I postkassa ligger det en ny tekst, skrevet med blyant. Den er uten navn." }
    ], oppg: [
      O(3, "Sorter stikkordene i tre grupper, og gi hver gruppe en overskrift: *piggete · sover om vinteren · spiser meitemark og biller · brun og grå · ute om natta · fem–sju tusen pigger · spiser snegler*", "For eksempel: Utseende: piggete, brun og grå, fem–sju tusen pigger. Mat: meitemark og biller, snegler. Liv: sover om vinteren, ute om natta. (Det er et pinnsvin.)", { f: kasser(["", "", ""], { n: 3, h: 50 }) }),
      O(4, "Skriv avsnittet om maten til pinnsvinet. Bruk stikkordene fra oppgaven over. Det skal være minst tre hele setninger, med egne ord.", "For eksempel: Når det blir mørkt, går pinnsvinet på jakt. Det spiser mest meitemark og biller, men sier ikke nei til en snegle. Derfor er mange glade for å ha pinnsvin i hagen.", { linjer: 3 }),
      O(5, "Finn én feil av hvert slag i denne teksten: noe som er en mening, noe som ikke er forklart, og noe som mangler helt. *«Hummeren er havets kuleste dyr. Den har to klør. Den driver med skallskifte.»*", "Mening: «havets kuleste dyr». Ikke forklart: «skallskifte» (at den bytter skall når den vokser). Mangler: kilden, og en overskrift.", { linjer: 3 })
    ] }
  ],
  sam: ["**Fagtekst:** Se etter tykk skrift og forklaringen rett etterpå. Lag tankekart med én grein per avsnitt.", "**Hovedtanken** er bordplata. Detaljene er beina som holder den oppe.", "**Årsak** er det som får noe til å skje. Etterpå er ikke det samme som på grunn av.", "**Bindeord** viser sammenhengen: fordi, så, men, selv om, da, når, hvis. Den gang da, hver gang når.", "**Diagram:** Les overskriften, aksene, det høyeste og det laveste.", "**Sammenlign** ved å spørre om det samme på begge sider.", "**Faktatekst:** samle, sorter, skriv med egne ord, oppgi kildene."]
}
]];
}
