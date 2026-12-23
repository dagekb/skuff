/* Norsk 6, kapittel 3: Avisen fra 1952. Tegnesakene og rammen er forklart øverst i norsk-6.js. */
{
const { TEPPE, GULL, NATT, PAPIR, SOT, VANN, TRE, SERIF, p6, c6, e6, r6, g6, t6, ark6, ton6, klipp6, slump6, tavle6, kjede6, O } = BOKER["norsk-6"].v;
const AVIS = "#f1ead8";
// Grå linjer som ligner spaltetekst
const spalt = (x, y, b, n, fro = 3) => { const r = slump6(fro * 97 + n); let s = ""; for (let i = 0; i < n; i++) s += r6(x, y + i * 7.500, i === n - 1 ? b * .55 : b * (.93 + r() * .07), 2.600, "#9b9282"); return s; };
const forside52 = () => { const b = 620, h = 520; return ark6(b, h, r6(0, 0, b, h, AVIS, 2) + p6(`M0 0H${b}V${h}H0Z`, "none", "#cbbd9d", 2) + t6(b / 2, 46, "Dunfoss Blad", { s: 40, font: "'UnifrakturCook',Georgia,serif", v: 700 }) + p6(`M24 60H${b - 24}M24 82H${b - 24}`, "none", SOT, 1.500) + t6(30, 76, "Fredag 12. desember 1952", { s: 13, a: "start", v: 600, font: SERIF }) + t6(b - 30, 76, "Løssalg 25 øre", { s: 13, a: "end", v: 600, font: SERIF })
  + t6(30, 116, "LUKEN STENGT", { s: 33, a: "start", v: 800, font: SERIF }) + t6(30, 138, "Vannet går nå gjennom tunnelen", { s: 16.500, a: "start", v: 600, font: SERIF, kurs: true }) + g6(30, 152, 1, klipp6(r6(0, 0, 366, 170, "#000"), r6(0, 0, 366, 170, "#c9c0ac") + p6("M0 60L70 20L150 54L230 8L366 50V170H0Z", "#8d8677") + p6("M40 170V96L330 74V170Z", "#5f594e") + p6("M40 96L330 74", "none", "#2f2b26", 5) + [0, 1, 2, 3, 4].map(i => p6(`M${78 + i * 54} ${93 - i * 4}V170`, "none", "#48433a", 4)).join("") + r6(168, 112, 44, 58, "#2f2b26") + [120, 262, 290].map((x, i) => c6(x, 62 - i * 3, 7, "#2f2b26") + p6(`M${x - 8} ${90 - i * 3}Q${x} ${62 - i * 3} ${x + 8} ${90 - i * 3}Z`, "#2f2b26")).join(""))) + t6(30, 340, "Den nye demningen torsdag formiddag.", { s: 13, a: "start", v: 500, font: SERIF, kurs: true }) + spalt(30, 352, 116, 11, 1) + spalt(155, 352, 116, 11, 2) + spalt(280, 352, 116, 11, 5)
  + p6("M410 96V500", "none", "#8d8677", 1.200) + t6(424, 118, "INNSENDT", { s: 15, a: "start", v: 800, font: SERIF }) + t6(424, 140, "Lys over Dunfoss", { s: 18, a: "start", v: 700, font: SERIF }) + spalt(424, 150, 168, 9, 7) + t6(424, 240, "Den siste fossen", { s: 18, a: "start", v: 700, font: SERIF }) + spalt(424, 250, 168, 9, 9) + p6("M424 332H592", "none", "#8d8677", 1.200) + t6(424, 354, "Været", { s: 16, a: "start", v: 700, font: SERIF }) + t6(424, 374, "Klart og vindstille.", { s: 13.500, a: "start", v: 400, font: SERIF }) + t6(424, 392, "18 kuldegrader i natt.", { s: 13.500, a: "start", v: 400, font: SERIF }) + r6(424, 410, 168, 82, "none", 0, `stroke="${SOT}" stroke-width="2"`) + t6(508, 434, "JULESILD", { s: 19, v: 800, font: SERIF }) + t6(508, 456, "hos Halfdan Brekke", { s: 14, v: 600, font: SERIF }) + t6(508, 478, "Kr 1,20 pr. kg", { s: 14, v: 400, font: SERIF })
  + p6("M24 446H396", "none", "#8d8677", 1.200) + t6(30, 470, "Forestillingen utgår", { s: 18, a: "start", v: 700, font: SERIF }) + spalt(30, 480, 366, 4, 11), 620, "Forsiden på Dunfoss Blad fredag 12. desember 1952. Hovedsaken heter Luken stengt. Nederst på siden står en liten notis: Forestillingen utgår."); };
const kart = () => { const b = 600, h = 420, N = (x, y, t, a = "middle", o = {}) => t6(x, y, t, { s: 15, a, v: 700, halo: "#dfe6c8", ...o }); return ark6(b, h, klipp6(r6(0, 0, b, h, "#000", 10), r6(0, 0, b, h, "#dfe6c8") + p6("M0 0H600V150C520 176 470 150 420 170C360 194 330 150 262 176C200 200 120 160 0 190Z", "#b9b59f") + p6("M0 0H600V96C500 120 440 92 380 110C300 134 220 96 150 120C90 138 40 118 0 128Z", "#a39e88") + e6(300, 40, 150, 34, VANN) + p6("M318 70C310 100 320 120 316 150", "none", VANN, 16) + p6("M292 150H342V206H292Z", "#5d584d") + p6("M300 150V206M312 150V206M324 150V206M334 150V206", "none", "#d9d3c2", 2.500, `stroke-dasharray="5 5"`) + p6("M318 214C312 250 270 262 262 300C254 340 300 356 330 372C370 392 430 388 600 396", "none", VANN, 14) + p6("M262 74L354 74L350 88H266Z", "#4b463d") + p6("M352 82C420 110 470 200 470 330", "none", TEPPE, 5, `stroke-dasharray="10 8"`) + r6(444, 330, 56, 34, "#e8e2d2", 2, `stroke="${SOT}" stroke-width="2"`) + p6("M472 334l-9 14h9l-5 14 15 -18h-9l5 -10z", GULL)
  + p6("M20 400C120 392 180 330 210 280C228 246 236 226 250 214", "none", "#f7f3e4", 9) + g6(242, 208, 1, r6(-34, -26, 52, 32, TEPPE) + p6("M-40 -24L-8 -46L24 -24Z", "#4d2a1c")) + g6(126, 300, 1, r6(-24, -20, 48, 26, "#d9a441") + p6("M-28 -18L0 -34L28 -18Z", "#7a5a22")) + g6(60, 340, 1, r6(-10, -22, 34, 24, "#fff") + p6("M-14 -20L7 -34L28 -20Z", "#6d675c") + r6(-16, -40, 12, 42, "#fff") + p6("M-18 -40L-10 -62L-2 -40Z", "#6d675c")) + g6(196, 372, 1, r6(-26, -18, 52, 22, "#b98848") + p6("M-30 -16L-26 -30H26L30 -16Z", "#6b4427"))
  + N(300, 44, "vannet bak demningen", "middle", { halo: VANN }) + N(366, 66, "demningen", "start") + N(352, 186, "fossen", "start") + N(436, 236, "tunnelen", "end") + N(472, 384, "kraftverket") + N(150, 190, "Folkets Hus") + N(126, 324, "skolen") + N(66, 366, "kirken") + N(196, 394, "butikken") + t6(560, 382, "elva", { s: 14, v: 600, f: "#2d5f7d" })), 600, "Kart over Dunfoss. Vannet samles bak demningen og går i en tunnel til kraftverket. Fossen ligger midt på kartet, og Folkets Hus står rett ved foten av den."); };
const pyramide = () => { const b = 560, h = 268, L = [["OVERSKRIFT", "Hva har skjedd?"], ["INGRESS", "Det viktigste, kort"], ["MER OM SAKEN", "Kilder og sitater"], ["DETALJER", "Bakgrunn"]], F1 = ["#8c1c2b", "#b3452f", "#cf7f3a", "#e2ab3f"]; return ark6(b, h, L.map(([a, c], i) => { const y = 6 + i * 64, i0 = i * 52, i1 = (i + 1) * 52; return p6(`M${20 + i0} ${y}H${540 - i0}L${540 - i1} ${y + 58}H${20 + i1}Z`, F1[i]) + t6(280, y + 25, a, { s: i === 3 ? 18 : 20, f: i === 3 ? SOT : "#fff", v: 800 }) + t6(280, y + 47, c, { s: i === 3 ? 16 : 18, f: i === 3 ? SOT : "#fff", v: 500 }); }).join(""), 560, "En trekant som står på spissen: overskrift øverst, så ingress, mer om saken og detaljer nederst"); };
const avsnitt = () => { const b = 620, h = 230, L = [["#8c1c2b", "Da Niagara stilnet, merket folk det med en gang.", true], ["#3b6d8c", "Mange våknet, enda det ikke hadde vært noen lyd."], ["#3b6d8c", "Noen løp ut for å se hva som var galt."], ["#3b6d8c", "Andre gikk til kirken, fortelles det."]]; return ark6(b, h, L.map(([f, t, tema], i) => r6(tema ? 10 : 62, 10 + i * 54, tema ? 600 : 548, 44, f, 6) + t6(tema ? 26 : 78, 38 + i * 54, t, { s: 17, a: "start", f: "#fff", v: tema ? 700 : 500 })).join("") + [1, 2, 3].map(i => p6(`M30 ${54 + (i > 1 ? 0 : 0)}V${32 + i * 54}H54`, "none", "var(--ink)", 2.500)).join(""), 620, "Temasetningen står øverst. Tre støttesetninger henger under den."); };

BOKER["norsk-6"].mer = [...(BOKER["norsk-6"].mer || []), () => [
  {
    navn: "Avisen fra 1952", f: forside52(),
    laer: ["hvordan en nyhet er bygd, og hva som ikke er sikkert i den", "forskjellen på fakta, mening og påstand", "å sammenligne to tekster om samme sak", "å vurdere kilder og skrive med egne ord", "å bygge avsnitt med temasetning og støttesetninger"],
    inn: [
      { les: "Elever fant avlysning i 75 år gammel avis", av: "Nyhetssak av Wiktoria, tirsdag 5. oktober 2027", tekst: `**Et skuespill ble avlyst i siste liten i 1952. Nå vet seks elever på Dunfoss skole litt mer om hvorfor.**

Tirsdag formiddag satt elevene i to timer på Dunfoss bibliotek og leste i «Dunfoss Blad» fra desember 1952. Avisen kom ut mandag, onsdag og fredag, helt til den ble lagt ned i 1971.

– Papiret er så tørt at jeg hører det i naborommet når noen blar, sier bibliotekar Tormod Aas.

Klokka 11.40 ropte Eskil (11) så høyt at en mann ved datamaskinene mistet brillene. I avisen fra fredag 12. desember, helt nederst på forsiden, sto det en notis på fem linjer.

– Da vet vi at stykket aldri ble spilt, sier Teodor (12).

Skuespillet «Da fossen tidde» skulle hatt premiere dagen etter. Ifølge notisen hadde en av de medvirkende mistet stemmen. Hvem det var, vet elevene foreløpig ikke. De ber alle som husker noe fra desember 1952, om å ta kontakt med skolen.` },
      { f: F.kilde("Skuespillet «Da fossen tidde», som skulle gå i Folkets Hus lørdag 13. ds., må dessverre utgå. En av de medvirkende har mistet stemmen. Løste billetter refunderes hos kjøpmann Brekke.", { slag: "avis", tittel: "Forestillingen utgår", hvem: "Dunfoss Blad", naar: "fredag 12. desember 1952", tenkt: true }), t: "Notisen. *Ds.* er en gammel forkortelse for «dennes», altså «i denne måneden»." },
      `Nå har gruppa et nytt spørsmål. **Hvem mistet stemmen?** Fem mennesker står på plakaten. Én av dem må det være. Eller?`,
      { tab: tavle6(), t: "Wiktorias tavle. Skriv den av i arbeidsboka di. Hver gang du får vite noe om en av dem, skriver du det i den siste ruta." }
    ],
    del: [
      {
        navn: "Nyheten står på hodet", ferd: ["l6-nyhet"], antall: [0, 1, 0, 1, 0],
        inn: [
          `En fortelling sparer det beste til slutt. En nyhet gjør det motsatte. Den sier det viktigste med en gang, og så kommer detaljene etter hvert som de blir mindre viktige. Du skal kunne slutte å lese når som helst og likevel vite hva som har skjedd.`,
          { f: pyramide(), t: "En nyhet er en trekant på spissen. Måtte avisen korte ned saken, kunne de bare klippe av nederst." },
          `Hovedsaken i avisen fra 1952 er bygd nettopp slik:`,
          { les: "Luken stengt", av: "Dunfoss Blad, fredag 12. desember 1952 (laget for boka)", tekst: `**Vannet går nå gjennom tunnelen. Fra mandag får 140 hus elektrisk lys.**

Torsdag formiddag klokken elleve ble luken i den nye demningen stengt, fire dager før planen. Ifølge ingeniør Henning Krogh ble arbeidet framskyndet på grunn av den strenge kulden.

– Alt gikk som det skulle, sier ingeniøren. Han vil ikke si noe om hvorfor han ikke selv ville holde i hjulet da luken ble senket.

Omtrent seksti mennesker hadde møtt fram. Etter det avisen får opplyst, skal flere ha gått hjem før kaffen ble servert.

Demningen er 11 meter høy, og tunnelen er 900 meter lang. Arbeidet har tatt tre år.` },
          { f: kart(), t: "Kart over Dunfoss, tegnet av Nayla etter en skisse i avisen. Den stiplede linjen er tunnelen." },
          `### Seks spørsmål
En god nyhet svarer på **hva, hvem, hvor, når, hvorfor** og **hvordan**. Prøv dem på saken over. *Hva?* Luken er stengt. *Når?* Torsdag klokken elleve. *Hvorfor så tidlig?* På grunn av kulden, ifølge ingeniøren.

Mangler det et svar, er det ikke alltid en feil. Kanskje vet ingen det ennå. Men av og til mangler svaret fordi noen ikke ville si det. Se på det ingeniøren *ikke* vil svare på.

### Hvem sier det?
Journalisten var ikke inne i hodet på ingeniøren. Derfor står det **ifølge** ingeniør Krogh. Opplysningen kommer fra en **kilde**, og leseren får vite hvem kilden er. Et **sitat** er det kilden sa, ord for ord. I aviser markeres sitater ofte med en strek først på linja.

Småord viser hvor sikker opplysningen er:`,
          { tab: [["Det står …", "Det betyr …"], ["«Luken **ble** stengt»", "Avisen vet det."], ["«**Ifølge** ingeniøren …»", "Én person har sagt det."], ["«Flere **skal ha** gått hjem»", "Avisen har hørt det, men har ikke sett det selv."], ["«**Trolig**», «**antakelig**»", "En gjetning, gjerne en god en."]] },
          { eks: "Wiktoria skrev først: *«Da vi kom til biblioteket, var det kaldt, og Lamin hadde glemt matpakka. Så leste vi i mange aviser, og til slutt fant Eskil noe.»* Hvorfor er dette ikke en nyhet?", los: ["Finn det viktigste. Det er at de fant en avlysning. Det kommer helt til slutt.", "Finn det som kan klippes bort. Kulden og matpakka har ingenting med saken å gjøre.", "Snu teksten: Det viktigste blir overskrift og ingress. Når og hvor kommer rett etter.", "Resultatet kan du lese først i kapitlet. Den første utgaven var ikke dårlig. Den var en **logg**, og det er en annen slags tekst."] },
          { feil: "Mange tror at alt som står i en nyhet, er like sikkert.", rett: "Avisen går god for at ingeniøren *sa* at alt gikk som det skulle. Den går ikke god for at han hadde rett. Spør alltid: Er dette noe journalisten vet, eller noe en kilde mener?" }
        ],
        oppg: [
          O(1, "Bruk «Luken stengt».\n\na) Hva har skjedd?\n\nb) Når skjedde det?\n\nc) Hvor mange hus får lys?", "a) Luken i demningen er stengt, og vannet går gjennom tunnelen. b) Torsdag klokken elleve (11. desember 1952). c) 140 hus"),
          O(2, "Luken ble stengt torsdag. Hvilken dag skulle det egentlig ha skjedd? Hvor finner du svaret?", "Mandag 15. desember. Det står at det skjedde fire dager før planen, og at husene får lys fra mandag."),
          O(3, "Finn to steder i «Luken stengt» der avisen viser at den ikke vet noe helt sikkert, eller at den har det fra andre.", "«Ifølge ingeniør Henning Krogh», «Etter det avisen får opplyst» og «skal flere ha gått hjem»."),
          O(4, "Skriv overskrift og ingress til denne hendelsen: *Mandag kom det en hund inn i Folkets Hus midt under øvingen. Den la seg på scenen og ville ikke gå. Eieren het Per og kom etter en time. Ingen ble skadet. Gruppa øvde rundt hunden.*", "Eksempel: **Hund tok over scenen.** Øvingen i Folkets Hus fikk mandag en uventet deltaker. Hunden ble liggende i en time før eieren kom.", { linjer: 4 }),
          O(5, "På samme side står nyheten om luken og notisen om avlysningen. Avisen sier ikke at de har noe med hverandre å gjøre. Lag to spørsmål journalisten *burde* ha stilt, og skriv hvem hen burde ha stilt dem til.", "Eksempler: «Hvem av dere har mistet stemmen, og når skjedde det?» til E. Lund. «Ingeniør Krogh, De skulle spille på lørdag. Hva gjør De nå?» Gode spørsmål er åpne, og de går til noen som faktisk kan vite svaret.", { linjer: 5 })
        ]
      },
      {
        navn: "Kan det sjekkes?", ferd: ["l6-fakta-mening"], antall: [1, 1, 1, 1, 1],
        inn: [
          `I spalten «Innsendt» skrev folk det de mente. I ukene før luken ble stengt, var spalten full. Her er tre setninger derfra:

> 1. Demningen er 11 meter høy.
> 2. Den er det styggeste som er bygd i Dunfoss.
> 3. Den kommer til å gi arbeid til hele bygda.

Alle tre er skrevet like bestemt. Men de er ikke av samme slag.

**Fakta** er noe som kan sjekkes. Du kan gå til demningen med et målebånd. **Mening** er det noen synes. Du kan være helt uenig om hva som er stygt, og ingen kan måle hvem som har rett. En **påstand** er noe noen sier er sant, men som må undersøkes. Får *hele* bygda arbeid? Det går an å finne ut, men ikke bare ved å høre at noen sier det.`,
          { regel: "Spør: **Hvordan kan vi sjekke det?**\n\n- Finnes det en måte, handler det om fakta, enten det viser seg å stemme eller ikke.\n- Finnes det ingen måte, er det en mening.\n- Finnes det en måte, men ingen har gjort det, er det en påstand du bør be om en **begrunnelse** for." },
          `### Ordene som avslører
Meninger har ofte **vurderende ord**: *fin, stygg, best, kjedelig, viktig, bør, for mye*. Finner du et slikt ord, stopper du opp. Men se deg for. «Broen er 40 meter lang, og det er for langt» har en faktadel og en meningsdel i samme setning.`,
          { tab: [["Setning", "Kan det sjekkes?", "Hva er det?"], ["140 hus får lys på mandag.", "Ja, vent til mandag og tell.", "fakta (hvis det stemmer)"], ["Parafinlampe er koseligere.", "Nei.", "mening"], ["Elektrisk lys er billigere.", "Ja, regn på det.", "påstand"], ["Alle burde få lys.", "Nei, *burde* viser hva noen ønsker.", "mening"]] },
          { eks: "Er dette fakta, mening eller påstand? *«Ingen i Dunfoss kommer til å savne fossen.»*", los: ["Se etter vurderende ord. Det er ingen tydelige.", "Spør: Kan det sjekkes? Ja, man kunne spurt alle i Dunfoss.", "Har noen gjort det? Nei. Den som skriver, kan ikke vite hva alle andre føler.", "Det er altså en **påstand**. Ordet *ingen* gjør den lett å felle. Finner du én person som savner fossen, er den gal."] },
          `### En feil påstand blir ikke en mening
Tenk deg at en skriver: «Demningen er 50 meter høy.» Det er galt. Er det da en mening? Nei. Det *kan* sjekkes, og når vi sjekker, viser det seg å være feil. «Det er bare min mening» hjelper ikke når du har målt galt.

### Når alle er enige
Hele gruppa synes at Oddvars vafler er verdens beste. Seks av seks! Er det dermed fakta? Nei. At seks elever *synes* det, er et faktum, for det kan telles. At vaflene *er* best, er fortsatt en mening, om så hele verden stemte ja.`,
          { feil: "Mange tror at fakta er bra og meninger er dårlige.", rett: "Vi trenger begge. Fakta forteller hvordan verden er. Meninger handler om hvordan vi vil ha den. Å bestemme om det er riktig å legge en foss i rør, går ikke med bare målebånd. Men en god mening bygger på fakta, og den har en begrunnelse." },
          { gjor: "Skriv fem setninger om skolen din: to fakta, to meninger og én påstand som må sjekkes. La en annen finne ut hvilken som er hvilken. Undersøk påstanden sammen.", navn: "Lag en faktatest" }
        ],
        oppg: [
          O(1, "Fakta eller mening?\n\na) Tunnelen er 900 meter lang.\n\nb) Tunnelen er for lang.\n\nc) Avisen kom ut tre dager i uka.\n\nd) Avisen var kjedelig.", "a) fakta b) mening c) fakta d) mening"),
          O(2, "Finn de vurderende ordene: *Den modige Eskil krøp inn i det ekle hullet og fant et utrolig verdifullt hefte.*", "modige, ekle, utrolig verdifullt"),
          O(3, "Hvordan ville du sjekket disse påstandene?\n\na) Folkets Hus er det eldste huset i Dunfoss.\n\nb) Det trekker mer bak scenen enn i salen.", "a) Finne byggeåret for husene, for eksempel i kommunens arkiv eller hos et lokalhistorielag. b) Måle temperaturen begge steder, eller holde opp en tynn silkepapirstrimmel og se hvor den beveger seg mest.", { linjer: 4 }),
          O(4, "Skriv én setning som er både fakta og mening, og sett strek under meningen.", "Eksempel: Stykket har fire akter, og det er minst én for mye. Meningen er «det er minst én for mye».", { linjer: 2 }),
          O(5, "«Folk var lykkeligere før.» Er det mulig å sjekke? Hva måtte du vite, og hva gjør det vanskelig?", "Det er en påstand som er svært vanskelig å sjekke. Du måtte vite hva som menes med *før* og *lykkeligere*, og du måtte ha svar fra mange mennesker den gangen og nå, på samme spørsmål. De som levde før, kan vi ikke spørre. Derfor bør vi ikke tro på den uten videre.", { linjer: 5 })
        ]
      },
      {
        navn: "To som så det samme", ferd: ["l6-sammenligne"], antall: [0, 0, 1, 0, 1],
        inn: [
          `På forsiden av avisen står det to innlegg ved siden av hverandre. Redaktøren må ha gjort det med vilje. Les begge før du bestemmer deg for hvem du liker best.`,
          { les: "Lys over Dunfoss", av: "Innsendt av en mor til fire (laget for boka)", tekst: `Man snakker så vakkert om fossen. Men har De prøvd å lese lekser i lyset fra den?

I høst satt eldstejenta mi med boka så tett inntil lampa at hun svidde luggen. Da minstemann fikk halsbetennelse, måtte doktoren se ham i halsen med ei lommelykt mellom tennene. Om en uke skal jeg kunne skru på en bryter. Det høres lite ut. For meg er det det største som har hendt i denne dalen.

Fossen har vært pen å se på i tusen år. Nå kan den gjøre nytte for seg.` },
          { les: "Den siste fossen", av: "Innsendt av en gammel tømmerfløter (laget for boka)", tekst: `Jeg har ingenting imot lys. Jeg skal ha det i kjøkkenet jeg også.

Men ingen har spurt hva vi mister. Jeg har sovet ved den lyden i syttien år. Når jeg var i skogen og ikke så handa foran meg, visste jeg alltid hvilken vei som var hjem, for jeg hørte det. Ørreten går opp til kulpen under fallet hver høst. Hvor skal den gå nå?

De sier at vi kommer til å venne oss til det. Det er det jeg er redd for.` },
          `Det er lett å si at den ene er *for* og den andre er *mot*. Men se en gang til. Å **sammenligne** er å lete etter både det som er likt, og det som er forskjellig. Den sikreste måten er å stille de samme spørsmålene til begge tekstene.`,
          { tab: [["Spørsmål", "Lys over Dunfoss", "Den siste fossen"], ["Hvem skriver?", "en mor til fire", "en gammel tømmerfløter"], ["Hva vil skriveren?", "vise hva lyset betyr", "vise hva bygda mister"], ["Hvilke grunner?", "lekser, sykdom, hverdagen", "lyden, retningen hjem, ørreten"], ["Hva er de enige om?", "Lys er bra.", "Lys er bra."], ["Hvordan er tonen?", "praktisk, litt utålmodig", "rolig og vemodig"], ["Siste setning", "ser framover", "ser bakover, og er litt redd"]] },
          `Den fjerde raden er den viktigste. De to er ikke uenige om lys. De er uenige om hva det er verdt. Hadde du bare lett etter forskjeller, ville du ha gått glipp av det.

### Hvorfor er tekstene skrevet?
Når du sammenligner tekster av ulike slag, spør du også om **formålet**. En faktatekst vil forklare. En fortelling vil underholde eller røre deg. Et innlegg vil overbevise. Nyheten «Luken stengt» og de to innleggene handler om samme hendelse, men bare innleggene prøver å få deg til å mene noe.`,
          { eks: "Skriv en sammenligning av de to innleggene på fire–fem setninger.", los: ["Start med det de har felles: *Begge innleggene handler om kraftverket i Dunfoss, og begge skriverne vil ha lys.*", "Si så hva som skiller dem, og bruk et bindeord for motsetning: *Moren mener likevel at lyset er det største som har hendt, mens tømmerfløteren er opptatt av det som blir borte.*", "Vis det med eksempler fra teksten: *Hun skriver om barn som svir luggen ved lampa. Han skriver om lyden som viste ham veien hjem.*", "Avslutt med det du la merke til: *Begge skriver om sitt eget liv, og det gjør at man tror på dem.*"] },
          { regel: "Ord som er gode å ha når du sammenligner:\n\n**Likt:** begge, også, på samme måte, i likhet med\n\n**Ulikt:** mens, derimot, på den andre siden, i motsetning til", navn: "Verktøykassa" },
          { feil: "Mange tror at de må velge hvem som har rett når de sammenligner to tekster.", rett: "Å sammenligne er å vise hva som er likt og ulikt. Hva du selv mener, kan du ta til slutt, og da sier du tydelig at det er din mening." },
          `### Og så var det mandagsavisen
Eskil bladde videre til mandag 15. desember. Der sto det en liten sak om en juleauksjon på skolen lørdag kveld. Den ble holdt på én dags varsel, for mange hadde plutselig fått kvelden fri. «Kjøpmann Halfdan Brekke ledet budgivningen i to og en halv time», sto det. «Hans *første, annen, tredje gang!* hørtes helt til kirken.»`,
          { tenk: "Hva forteller denne saken om hvem som mistet stemmen? Hvilken rad på tavla kan du fylle ut?", svar: "Halfdan Brekke, som skulle spille Kjøpmannen, ropte i to og en halv time lørdag 13. desember. Det var dagen da premieren skulle ha vært, og stemmen hans var i orden. Han kan altså strykes." }
        ],
        oppg: [
          O(1, "Hvem av de to kunne ha skrevet dette, moren eller tømmerfløteren?\n\na) «Nå slipper jeg å bære parafin.»\n\nb) «Det er noe eget med å våkne til en lyd du kjenner.»", "a) moren b) tømmerfløteren"),
          O(2, "Skriv én likhet og én forskjell mellom *en plakat* og *en nyhet*.", "Eksempel: Begge skal gi opplysninger raskt, og det viktigste kommer først. En plakat vil få deg til å gjøre noe, mens en nyhet vil fortelle deg hva som har skjedd.", { linjer: 3 }),
          O(3, "Fullfør med *mens*, *begge* og *derimot*.\n\na) … innleggene er skrevet i 1952.\n\nb) Moren skriver om lys, … tømmerfløteren skriver om lyd.\n\nc) Moren gleder seg. Tømmerfløteren er … bekymret.", "a) Begge b) mens c) derimot"),
          O(4, "Finn to små bevis på at tømmerfløteren har tenkt på hva de andre mener, og ikke bare er sint.", "Han skriver «Jeg har ingenting imot lys» og at han selv skal ha det på kjøkkenet. Han nevner også hva de andre sier: «De sier at vi kommer til å venne oss til det.»", { linjer: 3 }),
          O(5, "Skriv et tredje innlegg, på seks til åtte setninger, av en som bor i Dunfoss i 1952 og er midt mellom de to. Hen skal svare på minst ett punkt fra hver av dem.", "Du vurderer selv. Sjekk at innlegget nevner noe konkret fra begge tekstene, og at det har en begrunnelse og ikke bare sier at begge har litt rett.", { linjer: 8 })
        ]
      },
      {
        navn: "Hvor har du det fra?", ferd: ["s6-kilder"], antall: [1, 1, 1, 1, 1], km: "KM14173",
        inn: [
          `«Vi kan jo bare søke det opp», sa Teodor, og det gjorde de. Etter tjue minutter hadde de tre svar på hvem E. Lund var, og hvordan stykket sluttet:`,
          { tab: [["Kilden", "Hva den sier"], ["Nettsiden «Norges glemte skuespill», uten navn og dato", "Stykket er skrevet av sagmester Einar Lund."], ["En samtalerobot (KI)", "«I 4. akt flytter alle fra bygda, og teppet går ned til fiolinmusikk.»"], ["Adresseboka for Dunfoss, 1950, på biblioteket", "Det bodde fire personer med navnet E. Lund i Dunfoss: Einar, Elna, Erling og Edith."]] },
          `Den første kilden er sikker i stemmen, men sier ikke hvor den har det fra. Den andre høres vakker ut. Men da Wiktoria spurte roboten en gang til, svarte den at alle druknet. En slik robot setter sammen ord som *passer sammen*. Den vet ikke om det er sant. Den tredje kilden gir ikke noe svar i det hele tatt, bare fire muligheter. Likevel er det den gruppa stolte mest på.`,
          { regel: "Fem spørsmål til en kilde:\n\n1. **Hvem** står bak? Kan de noe om dette?\n2. **Når** ble den laget? Er den gammel, og betyr det noe?\n3. **Hvorfor** er den laget? For å informere, selge eller overbevise?\n4. **Hvor** har kilden det fra?\n5. Sier **en annen kilde**, som ikke har skrevet av den første, det samme?" },
          `Spørsmål 5 er det sterkeste. Tre nettsider som har kopiert hverandre, er ikke tre kilder. De er én kilde med tre stemmer.

### Fra kilde til egne ord
Når du skal bruke noe du har lest, er det tre steg. **Les** hele teksten. **Noter stikkord**, ikke setninger. **Legg bort kilden** og skriv selv. Lamin prøvde på denne:`,
          { les: "Da Niagara stilnet", tekst: `Mot slutten av mars 1848 skjedde det noe merkelig ved Niagarafallene, på grensen mellom USA og Canada. Den enorme fossen ble stille. Isen på innsjøen Erie hadde løsnet, og vinden drev store flak inn i elva, der de pakket seg sammen til en propp. Vannet kom ikke forbi.

Folk som bodde i nærheten, var så vant til drønnet at mange våknet da det ble borte. Noen gikk ut på det tørre elveleiet for å lete etter gamle ting på bunnen. Etter omtrent halvannet døgn brast proppen, og vannet kom tilbake med et brak.` },
          { tab: [["Hva Lamin gjorde", "Slik ble det"], ["**Skrev av** (ikke lov uten sitattegn)", "Folk som bodde i nærheten, var så vant til drønnet at mange våknet da det ble borte."], ["**Byttet ett ord** (fortsatt avskrift)", "Folk som bodde i nærheten, var så vant til bråket at mange våknet da det ble borte."], ["**Stikkord**", "Niagara 1848 – ispropp – stille 1,5 døgn – våknet av stillheten"], ["**Egne ord**", "I 1848 stoppet is hele Niagara i halvannet døgn. Mange våknet av at det ble *stille*."]] },
          `Den siste utgaven sier det samme, men setningen er bygd på nytt. Du skal likevel fortelle hvor du har det fra. Noter **hvem, hva, når** og **hvor**: *Tormod Aas: Fosser i vinterdrakt, 2019, Dunfoss bibliotek.*

Noen ganger er ordene så gode at du vil ha dem akkurat slik de er. Da bruker du **sitat**: sett dem i anførselstegn, og si hvem som har skrevet dem.`,
          { eks: "En kilde sier at Niagara var stille i 30 timer. En annen sier 40. Hva skriver du?", los: ["Sjekk om en av kildene er bedre. Er en av dem skrevet av noen som viser hvor de har det fra?", "Tenk over hva som kan forklare forskjellen. Folk hadde ikke målt starten og slutten likt. Fossen stoppet kanskje litt etter litt.", "Er du fortsatt i tvil, skriver du tvilen: *Fossen var stille i halvannet døgn, men kildene er ikke enige om nøyaktig hvor lenge.*", "Det er ikke svakt å skrive det. Det er ærlig, og leseren stoler mer på deg."] },
          { feil: "Mange tror at det første treffet i et søk er det beste svaret.", rett: "Rekkefølgen kan komme av at siden er populær, eller at noen har betalt for plassen. Et ferdig svar fra en KI kan være riktig, men du må finne ut hvor det kommer fra før du bruker det. Finner du ingen kilde, er det bare en påstand." },
          { visste: "Et **søk** blir bedre med færre og mer nøyaktige ord. «Hva skjedde med Niagara den gangen det var is» gir mye rart. «Niagara 1848 is» gir det du leter etter." }
        ],
        oppg: [
          O(1, "Hva mangler i denne kilden når du tenker på *hvem, hva, når* og *hvor*? «Livet på bruket, 1949, Dunfoss bibliotek»", "Hvem som har laget den."),
          O(2, "Skriv stikkord til denne teksten, høyst åtte ord: *Suffløren sitter skjult og følger med i manuset. Når en skuespiller glemmer hva hen skal si, hvisker suffløren de neste ordene.*", "Eksempel: sufflør – skjult – følger manus – hvisker når noen glemmer", { linjer: 2 }),
          O(3, "Bruk stikkordene fra forrige oppgave, og skriv med egne ord. Se ikke på teksten mens du skriver.", "Eksempel: En sufflør hjelper skuespillere som står fast. Hen sitter der publikum ikke kan se, og gir dem ordene de har glemt.", { linjer: 3 }),
          O(4, "Nettsiden «Norges glemte skuespill» sier at Einar Lund skrev stykket. Bruk de fem spørsmålene. Hva svarer du på hvert av dem, og hva bør gruppa gjøre?", "Hvem: ukjent. Når: ukjent. Hvorfor: trolig for å informere, men vi vet ikke. Hvor har de det fra: står ikke. Annen kilde: Adresseboka viser at det fantes fire med navnet E. Lund, så Einar kan være en gjetning. Gruppa bør ikke bruke navnet før de har en kilde til, og de kan spørre siden hvor de har det fra.", { linjer: 6 }),
          O(5, "En venn sier: «KI-en er smartere enn alle bøkene på biblioteket, så da må svaret stemme.» Skriv et svar på fire til seks setninger. Bruk det som skjedde da Wiktoria spurte to ganger.", "Eksempel: En KI lager svar som *høres* riktige ut, men den kan ta feil uten å si fra. Da Wiktoria spurte to ganger, fikk hun to helt ulike slutter. Begge kan ikke stemme. Bruk den gjerne til å få ideer, men sjekk alltid svaret i en kilde der du kan se hvem som står bak.", { linjer: 6 })
        ]
      },
      {
        navn: "Ett avsnitt, én sak", ferd: ["s6-avsnitt"], antall: [1, 1, 1, 1, 1],
        inn: [
          `Lamin ville skrive om Niagara til programmet. Han skrev som han snakker, i én lang strøm. Hele teksten var ett eneste avsnitt på tjueto linjer. «Den er god», sa Oline, «men jeg må puste.»

Et **avsnitt** er noen setninger som handler om én ting. Det er pustepausen til leseren, og det er mer enn det: Hver gang du begynner på et nytt avsnitt, sier du «nå er vi ferdige med det, her kommer noe nytt».`,
          { regel: "Et godt avsnitt i en fagtekst har\n\n- en **temasetning** som sier hva avsnittet handler om. Den står oftest først.\n- **støttesetninger** som forklarer, gir eksempler eller begrunner.\n- ingenting som hører til et annet tema." },
          { f: avsnitt(), t: "Temasetningen lover noe. Støttesetningene holder løftet." },
          `### Hvorfor temasetningen står først
Leseren leser resten på en annen måte når hen vet hva det dreier seg om. Prøv selv: «Noen løp ut for å se hva som var galt» er ganske forvirrende alene. Etter temasetningen er den helt klar.

Det gir deg et triks for lange fagtekster: Les bare den første setningen i hvert avsnitt. Er teksten god, får du et sammendrag på et halvt minutt.

### Vaktmesterprøven
Tenk deg at Oddvar står i døra til avsnittet og spør hver setning: «Hører du til her?» Den som ikke gjør det, må ut. Kanskje skal den strykes. Kanskje fortjener den et eget avsnitt.`,
          { eks: "Hvilken setning må ut? *Lyset er viktig på en scene. Et varmt lys gjør at publikum slapper av. Et smalt lys på én person gjør at alle ser dit. Stolene i salen er røde. Blir det helt mørkt, vet vi at scenen er over.*", los: ["Finn temasetningen: *Lyset er viktig på en scene.*", "Still vaktmesterspørsmålet til hver av de andre. Varmt lys? Ja. Smalt lys? Ja. Stolene er røde? Nei. Mørke? Ja.", "*Stolene i salen er røde* handler om farger i salen, ikke om lys på scenen. Den må ut."] },
          `### Slik deler du opp en tekst
1. Skriv en liste over det du vil ha med. Lamin skrev: *isen som laget proppen – folk som våknet – det de fant på bunnen – vannet som kom tilbake*.
2. Hvert punkt blir ett avsnitt. Skriv en temasetning til hvert.
3. Fyll på med to til fire støttesetninger.
4. Hopp over en linje mellom avsnittene, eller rykk inn den første linja. Velg én måte, og hold deg til den.

Et avsnitt på én setning kan være sterkt i en fortelling. I en fagtekst er det som regel et tegn på at du ikke er ferdig med å forklare.`,
          { feil: "Mange tror at de lager et nytt avsnitt når de begynner på en ny linje midt i det samme temaet.", rett: "Da ser det bare ut som om linja ble for kort. Et nytt avsnitt betyr et *nytt tema*. Er temaet det samme, fortsetter du på samme linje." }
        ],
        oppg: [
          O(1, "Hvilken setning er temasetningen? *Han hører når en lampe summer. Han vet hvilken dør som smeller, uten å snu seg. Eskil legger merke til lyder andre overser. Han kan til og med høre om det er Teodor som kommer.*", "Eskil legger merke til lyder andre overser. (Her står den ikke først. Teksten blir lettere å lese hvis du flytter den fram.)"),
          O(2, "Skriv to støttesetninger til temasetningen *Å stå på en scene krever mot*.", "Eksempel: Alle ser på deg samtidig, og du kan ikke gjemme deg. Glemmer du teksten, må du fortsette likevel.", { linjer: 3 }),
          O(3, "Del denne teksten i to avsnitt. Skriv de to første ordene i det nye avsnittet: *Teppet på scenen er laget av fløyel. Stoffet er tungt og stopper både lys og lyd. Derfor merker publikum lite av det som skjer bak det. Lampene er en annen historie. De blir så varme at Eskil må bruke hansker. To av dem virker bare når noen banker på dem.*", "«Lampene er». Der skifter teksten tema fra teppet til lampene."),
          O(4, "Skriv et avsnitt på fem–seks setninger om noe du kan godt. Begynn med en temasetning. Sett strek under den etterpå, og ta vaktmesterprøven på resten.", "Du vurderer selv. Alle setningene skal kunne svare ja på spørsmålet: Handler du om det temasetningen lovet?", { linjer: 7 }),
          O(5, "Bruk Lamins stikkordsliste om Niagara, og skriv en fagtekst med tre avsnitt. Bruk egne ord. Oppgi til slutt at du har opplysningene herfra.", "Du vurderer selv. Sjekk at hvert avsnitt har en temasetning, at du ikke har skrevet av, og at du har med kilden: «Da Niagara stilnet» i Norsk 6.", { linjer: 12 })
        ]
      }
    ],
    samf: BOKER["norsk-6"].v.vegg6("5. oktober", [["«Har mistet", "stemmen.»", "Hvem?"], ["Luken ble stengt", "fire dager", "for tidlig."], ["E. Lund er", "kanskje ikke", "Einar."]], ["Halfdan"]),
    sam: ["En **nyhet** har det viktigste først. Ord som *ifølge, skal ha* og *trolig* viser hva som ikke er helt sikkert.", "**Fakta** kan sjekkes, **meninger** kan diskuteres, og en **påstand** trenger en begrunnelse.", "Når du **sammenligner**, stiller du de samme spørsmålene til begge tekstene og leter etter både likheter og forskjeller.", "Spør kilden: hvem, når, hvorfor og hvor fra? Sier en uavhengig kilde det samme? Noter stikkord, og skriv med egne ord.", "Et **avsnitt** handler om én ting. **Temasetningen** sier hva, og støttesetningene forklarer og viser."]
  }
]];
}
