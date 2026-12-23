/* Norsk 6, kapittel 4: Folk som husker. Tegnesakene og rammen er forklart øverst i norsk-6.js. */
{
const { TEPPE, GULL, NATT, PAPIR, SOT, SERIF, p6, c6, e6, r6, g6, t6, ark6, ton6, glod6, klipp6, lyd6, tavle6, ledd6, O } = BOKER["norsk-6"].v;
// Karins kjøkken en kveld: bord, kaffe, klokke og et bilde på veggen. Lydene i loggen har hvert sitt nummer
const kjokken = () => { const b = 680, h = 330, [d, f] = ton6(["#f3e4c6", "#e6cfa4"]), nr = (x, y, n) => c6(x, y, 13, "#c23f1c") + t6(x, y + 5.500, n, { s: 15, f: "#fff", v: 800 }); return ark6(b, h, d + klipp6(r6(0, 0, b, h, "#000", 10), r6(0, 0, b, h, f) + r6(0, 250, b, 80, "#9c7248") + r6(0, 246, b, 6, "#7d5233") + r6(54, 34, 150, 136, "#fff", 4) + r6(64, 44, 130, 116, "#25375e") + c6(168, 72, 11, "#f6e7b8") + p6("M64 160L100 108L132 138L160 104L194 146V160Z", "#17223f") + p6("M129 44V160M64 102H194", "none", "#fff", 5) + p6("M44 26C60 60 50 120 60 186L30 190V26ZM214 26C198 60 208 120 198 186L228 190V26Z", "#8c1c2b")
  + r6(300, 40, 74, 92, "#7d5233", 4) + r6(308, 48, 58, 76, "#e8dcc3") + g6(337, 122, .44, `<g opacity=".9">` + p6("M-34 0L-26 -78Q-22 -98 0 -98Q22 -98 26 -78L34 0Z", "#6c675e") + c6(0, -116, 21, "#cfc4ae") + p6("M-24 -126Q-22 -150 0 -150Q22 -150 24 -126Z", "#4a463f") + r6(-30, -128, 60, 7, "#2f2c28", 3) + "</g>") + c6(470, 82, 38, "#7d5233") + c6(470, 82, 31, "#fdf8ea") + p6("M470 82V60M470 82L486 90", "none", SOT, 3.500) + [0, 3, 6, 9].map(i => c6(470 + 25 * Math.sin(i * Math.PI / 6), 82 - 25 * Math.cos(i * Math.PI / 6), 2.200, SOT)).join("")
  + r6(560, 60, 92, 160, "#dfe7ea", 6) + r6(560, 128, 92, 4, "#aab6bb") + r6(570, 92, 6, 24, "#8e9aa0", 3) + r6(570, 142, 6, 30, "#8e9aa0", 3)
  + p6("M150 224H520L540 244H130Z", "#c08a54") + r6(130, 242, 410, 12, "#8a5b34") + p6("M160 254V322M508 254V322", "none", "#8a5b34", 12) + g6(330, 224, 1, p6("M-26 0L-20 -44H18L24 0Z", "#c9402f") + p6("M20 -36Q40 -34 32 -10", "none", "#c9402f", 6) + p6("M-20 -36L-36 -44", "none", "#c9402f", 7) + r6(-12, -52, 24, 8, "#8c1c2b", 3)) + [220, 420].map(x => p6(`M${x - 13} 206h26l-4 19h-18z`, "#fff", "#b9a88b", 1.500) + p6(`M${x - 4} 198q-5 -7 0 -13M${x + 5} 198q-5 -7 0 -13`, "none", "#fff", 2.500)).join("") + e6(278, 228, 32, 6, "#fff") + [262, 278, 294].map(x => e6(x, 222, 12, 6, "#d9a35a")).join("")
  + nr(470, 134, "1") + nr(372, 176, "2") + nr(664, 76, "3") + nr(220, 170, "4") + nr(204, 34, "5")), 680, "Et kjøkken om kvelden. På bordet står en rød kaffekjele, to kopper og vafler. På veggen henger en klokke og et bilde av en mann med uniformslue."); };
const tidslinje = () => { const b = 640, h = 220, y = 118, P = [[96, "hadde øvd", "preteritum perfektum", "#7a4bb3"], [262, "ble avlyst", "preteritum", "#c23f1c"], [446, "har lurt", "presens perfektum", "#1f7a8c"], [580, "forteller", "presens", "#2f7d32"]]; return ark6(b, h, r6(0, 0, b, h, "#fdf7ea", 8) + p6(`M20 ${y}H620M610 ${y - 7}l10 7 -10 7`, "none", SOT, 3) + p6(`M270 ${y}H572`, "none", "#1f7a8c", 9, `opacity=".45"`) + P.map(([x, t, n, f], i) => c6(x, y, 10, f) + t6(x, y - 26, t, { s: 21, f }) + t6(x, y + 34, n.split(" ")[0], { s: 18, v: 600 }) + (n.split(" ")[1] ? t6(x, y + 53, n.split(" ")[1], { s: 18, v: 600 }) : "")).join("") + t6(96, y + 80, "før det", { s: 17, v: 500, kurs: true }) + t6(262, y + 80, "fredag 12. des. 1952", { s: 17, v: 500, kurs: true }) + t6(446, y + 80, "helt til i dag", { s: 17, v: 500, kurs: true }) + t6(580, y + 80, "nå", { s: 17, v: 500, kurs: true }), 640, "Tidslinje med fire verbformer: hadde øvd, ble avlyst, har lurt, forteller"); };
const valgtre = () => { const b = 600, h = 260, B = (x, y, w, t, f, u) => r6(x - w / 2, y, w, u ? 52 : 38, f, 8, `stroke="${SOT}" stroke-width="1.500"`) + t6(x, y + (u ? 22 : 26), t, { s: 19 }) + (u ? t6(x, y + 43, u, { s: 16.5, v: 500 }) : ""); return ark6(b, h, r6(0, 0, b, h, "#fdf7ea", 8) + p6("M300 48L130 96M300 48L420 96M420 134L330 186M420 134L510 186", "none", SOT, 2.500) + B(300, 12, 250, "Er verbet i fortid?", "#fff") + B(130, 96, 170, "NÅR", "#f4b8a8", "når det regner …") + B(420, 96, 270, "Skjedde det bare én gang?", "#fff") + B(322, 186, 178, "DA", "#b9d7ec", "da luken ble stengt …") + B(507, 186, 174, "NÅR", "#f4b8a8", "når far hadde vakt …") + t6(196, 72, "nei", { s: 15, a: "end", halo: "#fdf7ea" }) + t6(376, 72, "ja", { s: 15, a: "start", halo: "#fdf7ea" }) + t6(360, 164, "ja", { s: 15, a: "end", halo: "#fdf7ea" }) + t6(476, 164, "nei, flere", { s: 15, a: "start", halo: "#fdf7ea" }), 600, "Valgtre for da og når: Er verbet i fortid? Nei gir når. Ja: Skjedde det bare én gang? Ja gir da, nei gir når."); };
const peker = (biter, fra, til, alt) => { const b = 420, h = 116; return ark6(b, h, r6(0, 0, b, h, "#fdf7ea", 8) + biter.map(([x, t, f]) => t6(x, 88, t, { s: 22, a: "start", f: f || SOT, v: f ? 800 : 600 })).join("") + p6(`M${fra} 62C${fra} 14 ${til} 14 ${til} 60M${til - 8} 49l8 12 8 -12`, "none", "#c23f1c", 3.500), 420, alt); };

BOKER["norsk-6"].mer = [...(BOKER["norsk-6"].mer || []), () => [
  {
    navn: "Folk som husker", f: kjokken(),
    laer: ["å stille spørsmål som gir gode svar, og å lese mellom linjene i et intervju", "å bygge videre på det andre sier, og være uenig på en god måte", "å bruke de fire verbtidene riktig", "når det heter da, og når det heter når", "forskjellen på sin og hans, hennes eller deres"],
    inn: [
      { les: "Lydlogg fra et kjøkken, tirsdag 19. oktober", av: "Av Eskil", tekst: `Jeg bruker høreapparat på begge ørene. De gjør lyder sterkere, men de velger ikke ut det viktige. Det må jeg gjøre selv. Derfor legger jeg merke til lyder andre ikke tenker på at de hører. Her er de jeg skrev ned hos Karin Moan (84), hun som ringte til skolen dagen etter at saken vår sto i avisen.

**1. Klokka.** To tikk, en liten hvil, to tikk. Den halter.

**2. Kaffekjelen.** Først ingenting. Så en lyd som når noen drar en stol i rommet over. Så koker den.

**3. Kjøleskapet.** Det tier hver gang noen snakker. Nei, det gjør det ikke. Men jeg slutter å høre det.

**4. Karin når hun tenker.** Hun snurrer koppen på fatet en halv gang. Det gjorde hun fire ganger, og hver gang kom det noe viktig etterpå.

**5. Utenfor vinduet.** Ingenting. Elva går forbi huset hennes, men det er for lite vann i den til at den lager lyd.

Til slutt skrudde jeg av apparatene et øyeblikk, bare for å se. Karin snakket videre. Da så jeg at hun kikket på bildet av faren sin hver gang hun sa ordet «vi».` },
      `Eskil har skrevet en liste, men listen forteller. Legg merke til at den siste lyden ikke er en lyd i det hele tatt.

Karin er datteren til Johan Moan, som spilte Nattvakten. Hun var ni år i 1952. Hun er den første gruppa møter som *var der*.`
    ],
    del: [
      {
        navn: "Spørsmål som åpner dører", ferd: ["l6-intervju"], antall: [0, 1, 0, 0, 1],
        inn: [
          `Før besøket hadde alle seks skrevet hvert sitt spørsmål. Ingvild leste dem høyt og la dem i to bunker.`,
          { tab: [["Lukkede spørsmål", "Åpne spørsmål"], ["Var du redd?", "Hvordan føltes det å sitte der inne?"], ["Husker du stykket?", "Hva er det første du kommer på når jeg sier *Da fossen tidde*?"], ["Hvor gammel var du?", "Hvorfor tror du ingen har snakket om det siden?"]], t: "Et **lukket** spørsmål kan besvares med ja, nei eller ett ord. Et **åpent** spørsmål må besvares med en fortelling." },
          `Du trenger begge slag. Lukkede spørsmål gir deg fakta du kan sjekke. Åpne spørsmål gir deg det du ikke visste at du skulle spørre om. Og det aller beste spørsmålet står sjelden på lista. Det er **oppfølgingsspørsmålet**, det du bare kan stille hvis du har hørt etter.`,
          { les: "«Vi unger fikk ikke se resten»", av: "Oline og Lamin intervjuer Karin Moan (84)", tekst: `**Hva er det første du kommer på når vi sier «Da fossen tidde»?**

Våt ull. Vi satt på gulvet bak i salen, fem–seks unger, og tørket vottene våre på ovnen. Far var nattvakt på bruket, så han spilte jo seg selv. «Det letteste jeg har gjort», sa han. Men han øvde i fjøset når han trodde ingen hørte det.

**Hvordan var øvingene?**

Lund sto alltid bakerst med ei klokke i handa. «En gang til», kom det derfra. «Og saktere.» Det var strengt. Men ingen gikk hjem.

**Så du hele stykket?**

*(Hun snurrer på koppen.)* Vi så tre akter. Så ble vi unger sendt ut på gangen, og døra ble lukket. De voksne tok på seg ytterfrakkene først. Det skjønte jeg aldri. De skulle jo ikke hjem.

**Tok de på seg frakkene inne?**

Ja. Skjerf også. Og Åsta fikk være med, enda hun bare var tre år eldre enn meg. Det var jeg sur for lenge.

**Hva skjedde den lørdagen forestillingen skulle ha vært?**

Mange hadde ikke lest avisen. Far sto utenfor Folkets Hus i to timer og ropte til dem som kom kjørende. «Det er avlyst! Kjør hjem og varm dere!» Han hadde ei stemme som kunne åpne dører.

**Vet du hvem som hadde mistet stemmen?**

*(Hun ser ut av vinduet.)* Vi spurte far om det. Han sa: «Gå ut og hør selv.» Så vi gikk ut. Det var ikke noe å høre.` },
          { tenk: "Hva røper intervjuet om Johan Moan? Kan han ha mistet stemmen? Hvilken setning beviser det?", svar: "Nei. Han sto utenfor og ropte i to timer den lørdagen. «Han hadde ei stemme som kunne åpne dører.» Johan Moan kan strykes på tavla." },
          `### Det som står mellom linjene
Karin svarer på alt, men ikke alltid på det hun blir spurt om. *Vet du hvem som hadde mistet stemmen?* Hun sier verken ja eller nei. Hun ser ut av vinduet og gir videre et svar hun selv fikk da hun var ni.

Å **lese mellom linjene** er å legge merke til det folk ikke sier rett ut: at de ler, blir stille, bytter tema, eller at de svarer på noe annet. I «Det skjønte jeg aldri» ligger det syttifem års undring.`,
          { regel: "Spør deg selv når du leser et intervju:\n\n- Hva sier personen?\n- Hva *gjør* personen mens hen sier det?\n- Hva svarer personen *ikke* på?\n- Hva har journalisten valgt å ta med?" },
          `### Fra intervju til portrett
Et intervju med spørsmål og svar viser hva en person mener. Et **portrett** viser hvordan personen *er*. Da er journalisten med i rommet og beskriver det hen ser: hendene, klærne, latteren, stillheten. Eskils lydlogg er nesten et portrett. Slik begynte Oline sitt:

> Karin Moan har satt fram sju kopper, enda vi bare er tre. «Man vet aldri», sier hun og snurrer på sin egen.

To setninger, og du vet allerede noe om henne som hun ikke har fortalt.`,
          { eks: "Lamins første spørsmål var: *«Var det ikke fryktelig trist at forestillingen ble avlyst?»* Hva er galt med det, og hvordan kan det bli bedre?", los: ["Det er lukket. Karin kan si «jo», og så er det slutt.", "Det er **ledende**. Lamin har allerede bestemt hva hun skal føle, og de fleste svarer det de tror du vil høre.", "Gjør det åpent: *«Hvordan husker du den dagen forestillingen ble avlyst?»*", "Ha et oppfølgingsspørsmål i lomma: *«Fortell mer om det.»* Det passer nesten alltid."] },
          { feil: "Mange tror at det som står i et intervju, er det journalisten mener.", rett: "Svarene er personens egne ord. Journalisten har likevel makt: Hen velger hvem som får spørsmål, hvilke spørsmål det er, og hvilke svar som blir med. Derfor bør den du intervjuer, få lese sitatene sine før andre gjør det." },
          { gjor: "Intervju en voksen om noe som skjedde før du ble født. Skriv fem åpne spørsmål på forhånd. Du får bare lov til å bruke tre av dem. Resten skal være oppfølgingsspørsmål. Spør om det er greit at du tar opp samtalen eller noterer, og les opp sitatene til slutt.", navn: "Gjør et intervju" }
        ],
        oppg: [
          O(1, "Åpent eller lukket spørsmål?\n\na) Likte du skolen?\n\nb) Hvordan var en vanlig skoledag?\n\nc) Hvor mange søsken hadde du?\n\nd) Hvorfor flyttet dere?", "a) lukket b) åpent c) lukket d) åpent"),
          O(2, "Gjør spørsmålene åpne.\n\na) Er det gøy å spille teater?\n\nb) Var faren din streng?", "Eksempler: a) Hva er det beste med å spille teater? b) Hvordan var faren din?", { linjer: 2 }),
          O(3, "«Tok de på seg frakkene inne?» Hva slags spørsmål er dette: åpent, lukket, oppfølging? Hvorfor er det likevel et av de beste i intervjuet?", "Det er lukket (Karin kan svare ja), men det er også et oppfølgingsspørsmål. Det viser at intervjueren har hørt etter og lagt merke til noe merkelig. Svaret gir en ny opplysning: skjerf også.", { linjer: 4 }),
          O(3, "Finn to steder der Karin *gjør* noe i stedet for å si noe. Hva tror du det betyr?", "Hun snurrer på koppen før hun forteller at ungene ble sendt ut. Hun ser ut av vinduet når hun blir spurt om stemmen. Begge deler kan bety at hun tenker seg om, eller at det er noe som ikke er lett å si."),
          O(4, "Skriv begynnelsen på et portrett av en du kjenner godt, uten å si hvordan hen er. Vis det med én ting hen gjør, én ting hen har rundt seg, og ett sitat. Spør personen først.", "Du vurderer selv. Sjekk at du ikke har brukt ord som *snill* eller *morsom*. Leseren skal finne dem selv.", { linjer: 6 }),
          O(5, "Karin får høre: «Gå ut og hør selv.» Forklar hvordan samme setning kan være både et svar og en måte å slippe å svare på.", "Den er en måte å slippe unna på, fordi faren ikke sier noe navn. Men den kan også være et ekte svar, der han mener at det er noe der ute de kan finne ut av. Ungene hørte ikke noe og trodde det ikke var noe svar. Leseren må velge mellom de to, eller holde begge åpne.", { linjer: 5 })
        ]
      },
      {
        navn: "Hvem bestemmer slutten?", ferd: ["l6-samtale"], km: "KM14169", antall: [1, 0, 0, 1, 0],
        inn: [
          `De tre andre sto og ventet utenfor Folkets Hus, og der begynte krangelen. Skulle de skrive fjerde akt selv? Eller måtte de vente til de visste hva som egentlig skulle stå der? Lamin hadde glemt å slå av opptakeren, så hele samtalen finnes.`,
          { f: F.chat([["Teodor", "Vi skriver slutten selv. Det er fem uker igjen."], ["Oline", "Du vil bare bestemme."], ["Teodor", "Det har ingenting med det å gjøre!"], ["Nayla", "Vent. Teodor sier fem uker. Hva må være ferdig når, da?"], ["Teodor", "Teksten må være ferdig om to, for ellers rekker vi ikke å lære den."], ["Oline", "Ok. Det er et godt poeng. Men hvis noen vet svaret, blir det rart å ha funnet på et annet."], ["Eskil", "Kan vi gjøre begge deler? Vi skriver en slutt nå, og leter videre til første november."], ["Wiktoria", "Ja, og alle kan skrive hver sin. Så har vi seks å velge i."]]), t: "Samtalen utenfor Folkets Hus, skrevet ned etter opptaket" },
          `Det tok under to minutter, og de kom fram til noe ingen av dem hadde tenkt da de begynte. Se på vendepunktet. Den andre replikken er et angrep på **personen**: «Du vil bare bestemme.» Da må Teodor forsvare seg selv, og ingen snakker lenger om slutten. Nayla redder det ved å gå tilbake til **saken**. Hun gjentar det Teodor sa, og spør om det.`,
          { tab: [["Hva du vil gjøre", "Slik kan det høres ut"], ["**Bygge videre**", "Ja, og da kan vi også …"], ["**Spørre**", "Mener du at …? Hva må til for at …?"], ["**Gi rett i noe**", "Det er et godt poeng. Samtidig …"], ["**Være uenig i saken**", "Jeg ser det annerledes, for …"], ["**Oppsummere**", "Så vi er enige om … og uenige om …"]], t: "Replikker som fører en samtale videre" },
          `### Standpunkt og begrunnelse
«Vi skriver slutten selv» er et **standpunkt**. Det viser hva Teodor mener, men ikke hvorfor. Først når han sier «for ellers rekker vi ikke å lære den», får de andre noe å tenke på. Det er **begrunnelsen**. Uten den kan de bare svare ja eller nei. Med den kan de svare på *grunnen*, og kanskje finne en løsning ingen hadde tenkt på.`,
          { regel: "- Si hva du mener, og si hvorfor. Bruk *for* eller *fordi*.\n- Vær uenig i saken, ikke i personen.\n- Vis at du har hørt etter før du svarer: Gjenta det viktigste, og spør om du har forstått det riktig.\n- Det er lov å skifte mening. Det kalles å tenke.", navn: "Regler for samtaler som kommer videre" },
          `### Regelen med steinen
Da gruppa begynte å øve, snakket alle på en gang. «Når tre snakker samtidig, blir det grøt i høreapparatene mine», sa Eskil. «Da hører jeg ingen.» De lette i steinrøysa utenfor og fant en flat, svart stein. Bare den som holder den, får snakke. De andre ser på den som har den.

Regelen ble laget for Eskil. Etter en uke merket de at den virket for alle. Wiktoria, som pleier å tenke lenge, fikk snakke ferdig. Teodor, som pleier å tenke høyt, måtte vente, og da fant han ut at han hadde bedre ideer når han hadde hørt de andres først.`,
          { eks: "Lamin sier: *«Jeg synes Jenta skal dø til slutt.»* Skriv tre svar: ett som stopper samtalen, ett som spør, og ett som bygger videre.", los: ["**Stopper:** «Nei, det er teit.» Lamin får ingenting å svare på, og han kommer trolig ikke med neste forslag.", "**Spør:** «Hvorfor tenker du det? Hva skal publikum føle?» Nå må Lamin tenke grundigere, og de andre får vite mer.", "**Bygger videre:** «Du vil at noe skal være borte for alltid, ikke sant? Kan det være noe annet enn henne som blir borte?» Dette svaret tar tak i ideen *bak* forslaget. Det er ofte der gullet ligger."] },
          { feil: "Mange tror at den som snakker mest, vinner samtalen.", rett: "En samtale er ikke en konkurranse. Målet er å komme lenger sammen enn dere hadde klart hver for dere. Ofte er det den som stiller det gode spørsmålet, som flytter samtalen mest. Nayla sa bare én ting." },
          { snakk: "Gjør som gruppa: Finn en ting dere kan sende rundt. Bestem dere for en sak dere faktisk er uenige om, for eksempel hva klassen skal gjøre siste skoledag. Regelen er at du må gjenta det den forrige sa, med egne ord, før du får si ditt eget. Hva skjedde med samtalen?" }
        ],
        oppg: [
          O(1, "Uenig i saken eller i personen?\n\na) Det blir dyrt å leie lys.\n\nb) Du har aldri gode ideer.\n\nc) Jeg tror publikum blir trøtte av så lange scener.", "a) saken b) personen c) saken"),
          O(2, "Skriv et standpunkt og en begrunnelse om dette: *Bør telefoner være avslått under forestillingen?*", "Eksempel: Jeg mener telefonene bør være av, for lyset fra én skjerm forstyrrer alle som sitter bak.", { linjer: 3 }),
          O(3, "Gjør replikken bedre: *«Det går jo aldri, det skjønner vel alle.»* Behold uenigheten, men gjør den til noe de andre kan svare på.", "Eksempel: «Jeg er redd for at vi ikke rekker det, for vi har bare tre øvinger igjen. Hva kan vi kutte?»", { linjer: 3 }),
          O(3, "Hvem i samtalen gjør hva? Finn en som spør, en som gir den andre rett i noe, og en som kommer med et kompromiss.", "Nayla spør («Hva må være ferdig når, da?»). Oline gir Teodor rett («Det er et godt poeng»). Eskil kommer med kompromisset («Kan vi gjøre begge deler?»)."),
          O(4, "Skriv en samtale på åtte replikker mellom to som er uenige om et kjæledyr skal få være med på scenen. Den skal begynne dårlig og bli god. Marker replikken der den snur.", "Du vurderer selv. Replikken der den snur, er ofte et spørsmål, eller et sted der en gir den andre rett i noe.", { linjer: 9 }),
          O(5, "Er det alltid et mål å bli enige? Skriv hva du mener, begrunn det, og ta med et eksempel der det kan være bra å fortsatt være uenige.", "Du vurderer selv. Et godt svar skiller mellom ting vi *må* bli enige om fordi vi skal gjøre noe sammen (hvilken dag forestillingen er), og ting vi kan være uenige om (om stykket er trist eller morsomt).", { linjer: 6 })
        ]
      },
      {
        navn: "Fire slags tid", ferd: ["s6-verbtider"], antall: [1, 1, 1, 1, 1],
        inn: [
          `«De *hadde øvd* i tre måneder da det *ble* avlyst», sier Karin. «Jeg *har lurt* på det siden, og nå *forteller* jeg det til dere.» Fire verb, fire tider, og alle på rett plass. Hadde hun byttet om på dem, ville vi ikke forstått hva som skjedde når.`,
          { f: tidslinje(), t: "Verbtidene plassert på en tidslinje. Den tykke streken viser at undringen til Karin varer helt fram til nå." },
          `**Presens** er nåtid: *forteller, øver, tier*. Du kan sette *nå* foran.

**Preteritum** er fortid. Det er over: *fortalte, øvde, tidde*. Du kan sette *i går* foran.

**Presens perfektum** lager du med *har*: *har lurt, har øvd*. Det begynte eller skjedde før, men det betyr noe nå. «Jeg har mistet nøkkelen» sier du når du står utenfor en låst dør.

**Preteritum perfektum** lager du med *hadde*: *hadde øvd*. Det skjedde *før* noe annet i fortida. Vi kan kalle det fortidas fortid.`,
          { regel: "Se på hjelpeverbet:\n\n**har** + verb = viktig *nå* (*har* er presens)\n\n**hadde** + verb = før noe annet *da* (*hadde* er preteritum)\n\nNavnet på tiden følger altså hjelpeverbet: *presens* perfektum og *preteritum* perfektum.", navn: "Slik husker du navnene" },
          `### Svake og sterke verb
Hvordan vet du at det heter *øvde*, men *sang* og ikke *syngte*? Verbene deler seg i to lag. **Svake** verb får en endelse i preteritum: *-et, -te, -de* eller *-dde*. **Sterke** verb får ingen endelse. De skifter ofte vokal i stedet.`,
          { tab: [["å …", "Presens", "Preteritum", "Har …"], ["kaste", "kaster", "kastet", "kastet"], ["lyse", "lyser", "lyste", "lyst"], ["øve", "øver", "øvde", "øvd"], ["tro", "tror", "trodde", "trodd"], ["synge", "synger", "sang", "sunget"], ["skrive", "skriver", "skrev", "skrevet"], ["finne", "finner", "fant", "funnet"]], t: "De fire første er svake verb. De tre siste er sterke." },
          `De sterke verbene er blant de eldste og mest brukte ordene vi har, og derfor sitter de. Nye verb blir nesten alltid svake: Ingen sier *jeg gagl* om å google. Vi sier *googlet*.

*Å tie* kan bøyes på to måter i ordboka: *tidde* eller *tiet*. Forfatteren av stykket valgte *tidde*. Mange verb på *-et* kan også få *-a*: *kastet* eller *kasta*. Velg én av dem, og hold på den. Er du usikker på et verb, slår du det opp på **ordbokene.no**. Der ser du alle formene som er lov.`,
          { eks: "Sett verbene i riktig tid: *Da vi (komme) til Folkets Hus, (være) døra åpen. Noen (være) der før oss.*", los: ["Fortellingen skjer i fortid. Hovedtiden er preteritum: *Da vi **kom** til Folkets Hus, **var** døra åpen.*", "Den siste setningen skjedde *før* det. Noen kom og gikk før vi kom. Da trenger vi fortidas fortid: *Noen **hadde vært** der før oss.*", "Prøv å skrive *Noen var der før oss*. Det går, men forskjellen er mindre tydelig. *Hadde vært* lar leseren se tilbake."] },
          { feil: "Mange hopper mellom nåtid og fortid i samme fortelling: *Vi gikk ned i kjelleren, og så ser vi et lys.*", rett: "Velg én hovedtid, og hold på den. *Vi gikk ned i kjelleren, og så så vi et lys.* Eller hele i nåtid: *Vi går ned i kjelleren, og så ser vi et lys.* Nåtid kjennes nærmere, fortid er roligere. Begge er lov, men ikke begge på en gang." },
          `Det finnes ett unntak. Replikker følger ikke fortellerens tid. *«Jeg fryser», sa hun.* Hun sa det i fortid, men i det øyeblikket hun sa det, frøs hun *nå*.`
        ],
        oppg: [
          O(1, "Hvilken tid står verbet i?\n\na) har sovet\n\nb) lytter\n\nc) hadde gått\n\nd) ropte", "a) presens perfektum b) presens c) preteritum perfektum d) preteritum"),
          O(2, "Skriv verbene i preteritum, og si om de er svake eller sterke: *å hviske, å fryse, å bo, å bære*.", "hvisket (svakt), frøs (sterkt), bodde (svakt), bar (sterkt)", { linjer: 2 }),
          O(3, "Rett teksten så den står i fortid hele veien: *Johan sto i snøen og ropte. En hest kommer kjørende. Mannen på sleden stopper og spurte hva som var i veien.*", "Johan sto i snøen og ropte. En hest **kom** kjørende. Mannen på sleden **stoppet** og spurte hva som var i veien.", { linjer: 3 }),
          O(4, "Hva er forskjellen i betydning?\n\na) Oddvar bodde i Dunfoss i førti år.\n\nb) Oddvar har bodd i Dunfoss i førti år.", "a) Han bor der ikke lenger. Det er over. b) Han bor der fortsatt. Det begynte før og varer til nå."),
          O(5, "Skriv fem setninger om en dag da noe gikk galt. Bruk alle de fire verbtidene, og skriv navnet på tiden over hvert verb. Hint: Presens og presens perfektum passer i begynnelsen eller slutten, der du snakker til leseren nå.", "Eksempel: Jeg **har** aldri **fortalt** dette til noen (presens perfektum). Den dagen **glemte** jeg nøkkelen (preteritum). Søsteren min **hadde** allerede **gått** (preteritum perfektum). Jeg **klatret** inn gjennom vinduet (preteritum). Naboen **ler** fortsatt når hun ser meg (presens).", { linjer: 7 })
        ]
      },
      {
        navn: "Den gang da, hver gang når", ferd: ["s6-da-naar"], antall: [1, 1, 1, 1, 0],
        inn: [
          `Karin fortalte dette mens hun tørket koppene:

> **Da** jeg var ni, fikk jeg sitte på gulvet i Folkets Hus. **Når** Lund løftet handa, ble alle stille. **Når** det var kaldt, luktet det brent ull av vottene. Men **da** de lukket døra etter tredje akt, var det bare jeg som ble stående.

Fire ganger velger hun mellom *da* og *når*, og hun velger riktig hver gang uten å tenke. Mange som skriver, bommer. Den gamle regelen er kort nok til å stå på et kaffekrus:`,
          { regel: "**Den gang da, hver gang når.**" },
          `**Da** bruker du om noe som skjedde *én gang i fortida*, eller i én periode: *da jeg var ni, da de lukket døra, da bestefar gikk på skolen.* Du er ni bare én gang i livet, selv om det varer et helt år.

**Når** bruker du om noe som skjedde *flere ganger* i fortida. Lund løftet hånda mange ganger. Derfor heter det *når Lund løftet handa*.

Om **nåtid** og **framtid** er det alltid *når*, uansett hvor mange ganger det skjer: *Når teppet går opp på fredag, er jeg klar.* Det skjer bare én gang, men det har ikke skjedd ennå.`,
          { f: valgtre(), t: "Se på verbet etter ordet. Er det i fortid? Bare da trenger du å tenke på hvor mange ganger det skjedde." },
          { eks: "Da eller når? *… Åsta kom inn på scenen, glemte jeg at jeg kjente henne.*", los: ["Finn verbet etter ordet: *kom*. Det er preteritum, altså fortid.", "Skjedde det én eller flere ganger? Det kan ikke setningen svare på alene.", "Mener Karin *én bestemt øving*, skriver hun: *Da Åsta kom inn på scenen …*", "Mener hun *hver eneste øving*, skriver hun: *Når Åsta kom inn på scenen …* Begge er riktige, men de betyr ikke det samme. Du velger ut fra hva du vil si."] },
          `### Prøv å bytte
Er du i tvil, kan du bytte ut ordet:

- Passer **den gangen**? Da er det *da*.
- Passer **hver gang**? Da er det *når*.

*Den gangen luken ble stengt* → **Da** luken ble stengt. *Hver gang luken ble åpnet* → **Når** luken ble åpnet.

### Det andre «da»
Ordet *da* gjør også andre jobber. *Da gikk vi hjem* betyr «på det tidspunktet» eller «så». *Hva gjør vi da?* er et vanlig spørsmål om nåtid. Regelen over gjelder bare når *da* eller *når* **innleder en leddsetning**, altså når det kommer noe som *ikke kan stå alene*: *Da jeg var ni …* Ja, hva da?`,
          { feil: "Mange skriver *når* om alt: *Når jeg ble født, bodde vi i Tromsø.*", rett: "Du ble født én gang, og det er over: *Da jeg ble født, bodde vi i Tromsø.* I mange dialekter sier folk *når* her også, og det er helt greit i tale. I skriftspråket skiller vi." },
          { visste: "På engelsk er det samme ord begge steder: *when I was nine* og *when it rains*. Svenskene sier som regel *när* begge steder: *när jag var nio* og *när det regnar*. Danskene skiller derimot omtrent som vi gjør: *da jeg var ni* og *når det regner*." }
        ],
        oppg: [
          O(1, "Da eller når?\n\na) … jeg blir stor, vil jeg bli sufflør.\n\nb) … jeg var fem, trodde jeg at folkene bodde inni TV-en.\n\nc) … det tordner, gjemmer hunden seg.", "a) Når b) Da c) Når"),
          O(2, "Fullfør setningene.\n\na) Da jeg våknet i dag, …\n\nb) Når jeg våkner om natta, …\n\nc) Når vi var hos farmor om sommeren, …", "Eksempler: a) … var det helt stille ute. b) … hører jeg kjøleskapet. c) … fikk vi alltid jordbær.", { linjer: 3 }),
          O(3, "Forklar hvorfor det heter *da* i den ene og *når* i den andre: *Da vi øvde i går, falt Lamin.* *Når vi øvde i høst, falt Lamin.*", "Den første handler om én bestemt øving. Den andre handler om mange øvinger, og betyr at Lamin falt hver gang (eller ofte).", { linjer: 3 }),
          O(4, "Rett de tre feilene: *Når planene var klare, begynte de å bygge. Når arbeidet var ferdig i 1952, ble luken stengt. Da folk står ved elva i dag, hører de nesten ingenting.*", "**Da** planene var klare, begynte de å bygge. **Da** arbeidet var ferdig i 1952, ble luken stengt. **Når** folk står ved elva i dag, hører de nesten ingenting.", { linjer: 4 }),
          O(5, "Skriv en kort tekst om et sted du kjente godt da du var liten. Bruk *da* minst to ganger og *når* minst to ganger, begge om fortid.", "Du vurderer selv. Prøv hvert ord: Kan du bytte *da* med «den gangen» og *når* med «hver gang»?", { linjer: 7 }),
          O(5, "Oline skriver: *«Når gardinene ble trukket for, visste vi at noen var død.»* Hva får vi vite om stedet, bare av ordet *når*? Hva ville blitt annerledes med *da*?", "*Når* forteller at det skjedde flere ganger. Det var en skikk: Trakk noen for gardinene, betydde det at noen var død. Med *da* ville det handlet om ett bestemt dødsfall.", { linjer: 4 })
        ]
      },
      {
        navn: "Hvem sin er den?", ferd: ["s6-pronomen"], antall: [1, 1, 1, 1, 1],
        inn: [
          `I opptaket fra kjøkkenet sier Karin: *«Johan tok med seg sønnen til Halfdan og lua hans.»* Lamin skrev det ned og ble sittende og se på det. *Hvem* sin lue? Johans, Halfdans eller sønnens?

**Pronomen** er ord som står i stedet for navn: *han, hun, hen, de*. Når vi vil si hvem noe tilhører, bruker vi *hans, hennes, dens* og *deres*, men også et lite ord som gjør en stor jobb: **sin**.`,
          { rad: [{ f: peker([[14, "Johan", "#8c1c2b"], [94, "tok på seg lua"], [258, "si", "#8c1c2b"]], 270, 46, "Pil fra si til Johan"), t: "*Si* peker på **subjektet**, den som gjør noe. Det er Johans egen lue." }, { f: peker([[14, "Johan"], [80, "tok på seg lua"], [236, "hans", "#1f5f8a"], [312, "Halfdan", "#1f5f8a"]], 262, 358, "Pil fra hans til Halfdan, som står utenfor setningen"), t: "*Hans* peker på en annen. Lua er Halfdans." }] },
          { regel: "**Sin, si, sitt** og **sine** peker alltid tilbake på subjektet i den samme setningen.\n\n**Hans, hennes, dens** og **deres** peker på noen *andre* enn subjektet.\n\n**Egen-prøven:** Kan du sette inn *egen*? *Johan tok på seg si egen lue.* Går det, er *sin, si, sitt* eller *sine* riktig." },
          `*Sin* retter seg etter tingen som eies, ikke etter eieren:`,
          { tab: [["Ordet er", "Eksempel"], ["en-ord", "Karin fant nøkkelen **sin**."], ["ei-ord", "Karin fant lua **si**. (Skriver du *luen*, blir det *luen **sin***.)"], ["et-ord", "Karin åpnet vinduet **sitt**."], ["flertall", "Karin lette etter brillene **sine**."]] },
          `### Når eieren er en del av subjektet
Her er det mange gode skrivere som går i fella: *Karin og broren … bodde ved elva.* Skal det stå *sin* eller *hennes*?

Finn subjektet. Hvem bodde ved elva? *Karin og broren*. Broren er altså selv en del av subjektet. *Sin* kan ikke peke på det den selv er en del av. Derfor heter det:`,
          { f: ledd6([["Karin og broren hennes", "S"], ["bodde", "V"], ["ved elva", "A"]]) },
          `Men: *Karin besøkte broren **sin***. Her er *Karin* alene subjektet, og broren er objektet. Da er *sin* riktig igjen.`,
          { eks: "Sett inn riktig ord: *Oline ga Nayla blyanten …* Oline eier blyanten.", los: ["Finn subjektet: Hvem ga? *Oline*.", "Hvem eier blyanten? Oline, altså subjektet.", "Egen-prøven: *Oline ga Nayla sin egen blyant.* Det går, og det betyr Olines.", "Svar: *Oline ga Nayla blyanten **sin**.* Var det Naylas blyant, som Oline hadde lånt, måtte det hete *blyanten **hennes***."] },
          { feil: "Mange skriver *«Eskil og faren sin skrur på lyset»*.", rett: "Faren er en del av subjektet, så det må være *«Eskil og faren **hans** skrur på lyset»*. Skriver du *«Eskil skrur på lyset sammen med faren **sin**»*, er det riktig, for nå er bare Eskil subjekt." },
          `### Det Karin ikke sa
Mens Wiktoria skrev rent intervjuet, stoppet hun. «Se her», sa hun. «Teodor sier *han* om Lund hele tiden. *Han* sto bakerst. *Han* hadde klokka.» Hun bladde. «Karin sier det ikke. Hun sier *Lund* sto bakerst. Det *kom* derfra. Det *var* strengt. Hun sier aldri han.»

Teodor hadde lest *Einar* på en nettside uten kilde, og siden den dagen hadde han sett for seg en mann. Et eneste pronomen kan føre deg langt av veien. Er du ikke sikker, bruker du navnet, eller **hen**.`,
          { tenk: "Gå tilbake til intervjuet og sjekk det Wiktoria sier. Finn de tre stedene der Karin snakker om Lund. Hvorfor tror du hun gjør det på den måten?", svar: "«Lund sto alltid bakerst», «kom det derfra» og «Det var strengt». Vi vet ikke hvorfor. Kanskje er hun bare vant til å bruke etternavnet, eller kanskje la hun merke til at gruppa trodde noe som ikke stemte." }
        ],
        oppg: [
          O(1, "Sett inn *sin, sitt* eller *sine*.\n\na) Teodor mistet manuset …\n\nb) Hunden begravde beinet …\n\nc) Barna hentet jakkene …", "a) sitt b) sitt c) sine"),
          O(2, "Hvem eier katten?\n\na) Lamin matet katten sin.\n\nb) Lamin matet katten hans.", "a) Lamin b) en annen gutt eller mann, ikke Lamin"),
          O(3, "Rett setningene som er gale.\n\na) Nayla og søsteren sin tegnet hele helga.\n\nb) Nayla tegnet sammen med søsteren sin.\n\nc) Oddvar og kona si drikker kaffe.", "a) Nayla og søsteren **hennes** tegnet hele helga. b) riktig c) Oddvar og kona **hans** drikker kaffe.", { linjer: 3 }),
          O(4, "«Johan tok med seg sønnen til Halfdan og lua hans.» Skriv setningen på tre måter, slik at det blir helt klart hvem som eier lua: Johan, Halfdan eller sønnen.", "Eksempler: Johan tok med seg lua si og sønnen til Halfdan. Johan tok med seg både sønnen og lua til Halfdan. Johan tok med seg sønnen til Halfdan, og gutten hadde med lua si.", { linjer: 5 }),
          O(5, "En overskrift lyder: *«Skuespiller møtte forfatter i huset sitt»*. En annen: *«Skuespiller møtte forfatter i huset hans»*. Hvem eier huset i de to? Er begge helt klare?", "I den første peker *sitt* på subjektet, altså skuespilleren. I den andre eier en annen huset, trolig forfatteren, men *hans* kan også peke på en tredje. Skal det bli helt klart, må du skrive hvem: *hjemme hos forfatteren*.", { linjer: 4 })
        ]
      }
    ],
    samf: BOKER["norsk-6"].v.vegg6("19. oktober", [["De voksne tok", "på seg frakkene", "før 4. akt."], ["Lund øvde med", "klokke i hånda."], ["Johan sa: «Gå ut", "og hør selv.»"]], ["Halfdan", "Johan"]),
    sam: ["**Åpne spørsmål** gir fortellinger, **lukkede** gir fakta. Det beste spørsmålet er ofte oppfølgingsspørsmålet. Les mellom linjene: Hva sier personen *ikke*?", "I en god samtale bygger du videre på det andre sier. Vær uenig i **saken**, ikke i personen, og gi en **begrunnelse**.", "**Presens** (øver), **preteritum** (øvde), **presens perfektum** (har øvd) og **preteritum perfektum** (hadde øvd). Velg én hovedtid i en fortelling.", "**Den gang da, hver gang når.** Om nåtid og framtid er det alltid *når*.", "**Sin** peker på subjektet i samme setning. Er eieren en del av subjektet, må det være *hans, hennes* eller *deres*."]
  }
]];
}
