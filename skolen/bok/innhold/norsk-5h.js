/* Norsk 5, kapittel 8: Spor. Tegnesakene og rammen er forklart øverst i norsk-5.js. */
{
const { NATT, SNO, SNO2, SNO3, VARM, TRE, TRE2, PAP, BLEKK, TX5, p5, c5, e5, r5, g5, t5, ark5, ton5, glod5, klipp5, snofall5, folk5, byste5, rygg5, hytte5, rypestrek5, spor5, scene5, bokark5, bordet5, lykt5, bok5, hund5, O, marg5, lapp5, felt5 } = BOKER["norsk-5"].v;
// En mening bygd som ei hytte: taket er påstanden, veggene er grunnene
const meningshytte = () => { const stokk = (y, t, u, f) => r5(130, y, 340, 44, f, 22, `stroke="#4a2716" stroke-width="2.500"`) + e5(146, y + 22, 9, 17, "#e8c79a", `stroke="#4a2716" stroke-width="2"`) + t5(308, y + 20, t, { s: 16, f: "#fff" }) + t5(308, y + 37, u, { s: 13, f: "#ffe9cf", v: 600 }); return ark5(600, 330, klipp5(r5(0, 0, 600, 330, "#000", 12), r5(0, 0, 600, 330, "#e4eef8") + p5("M0 296C150 282 420 290 600 298V330H0Z", "#fff") + stokk(142, "Grunn 1", "med et eksempel", "#8a5232") + stokk(190, "Grunn 2", "også med et eksempel", "#8a5232") + stokk(238, "Svar til dem som er uenige", "Noen vil si … Ja, men …", "#6d4a7a") + r5(120, 284, 360, 16, "#7d7f8c", 5) + p5("M96 140L300 26L504 140Z", "#c23f1c", "#7a2a16", 3) + t5(300, 100, "PÅSTANDEN", { s: 21, f: "#fff", v: 800 }) + t5(300, 124, "Dette mener jeg.", { s: 14, f: "#ffe2d6", v: 600 })), 520, "Ei hytte av tømmerstokker. På taket står det påstanden. Stokkene under er grunn 1, grunn 2 og svar til dem som er uenige."); };
// Tastatur med fargede fingerområder
const tastatur5 = (rader = ["QWERTYUIOPÅ", "ASDFGHJKLØÆ", "ZXCVBNM,.-"]) => { const F5 = { vl: "#d98ab0", vr: "#e6b84c", vm: "#8fbf78", vp: "#7fb4de", hp: "#a893cf", hm: "#8fbf78", hr: "#e6b84c", hl: "#d98ab0" }, hvem = { Q: "vl", A: "vl", Z: "vl", W: "vr", S: "vr", X: "vr", E: "vm", D: "vm", C: "vm", R: "vp", F: "vp", V: "vp", T: "vp", G: "vp", B: "vp", Y: "hp", H: "hp", N: "hp", U: "hp", J: "hp", M: "hp", I: "hm", K: "hm", ",": "hm", O: "hr", L: "hr", ".": "hr" }, tast = (x, y, t, k, b = 42) => r5(x, y, b, 42, F5[k], 7, `stroke="${TX5}" stroke-width="1.600"`) + t5(x + b / 2, y + 27, t, { s: t.length > 1 ? 13 : 18 }) + (t === "F" || t === "J" ? p5(`M${x + 14} ${y + 35}h14`, "none", TX5, 3) : ""); return ark5(640, 236, r5(2, 2, 636, 232, "#eceff5", 14, `stroke="#a9b3c6" stroke-width="2"`) + rader.map((l, r) => [...l].map((t, i) => tast([44, 58, 82][r] + i * 47, 16 + r * 48, t, hvem[t] || "hl")).join("")).join("") + tast(12, 112, "Shift", "vl", 64) + tast(556, 112, "Shift", "hl", 70) + r5(178, 162, 250, 32, "#fff", 7, `stroke="${TX5}" stroke-width="1.600"`) + t5(303, 183, "mellomrom: tommelen", { s: 13 }) + [["lille", "vl"], ["ring", "vr"], ["lang", "vm"], ["peke", "vp"], ["peke", "hp"], ["lang", "hm"], ["ring", "hr"], ["lille", "hl"]].map(([t, k], i) => { const x = 22 + i * 68 + (i > 3 ? 52 : 0); return r5(x, 204, 62, 22, F5[k], 11) + t5(x + 31, 220, t, { s: 13 }); }).join("") + t5(317, 220, "V · H", { s: 13 }), 600, "Tastatur med en farge for hver finger. F og J har en liten kant."); };
// Mobil med et bilde og en tekst under
const mobil5 = tekst => { const l = []; tekst.split(" ").forEach(o => { if (l.length && (l[l.length - 1] + " " + o).length < 25) l[l.length - 1] += " " + o; else l.push(o); }); return ark5(230, 300, r5(8, 4, 214, 292, "#1f2438", 24) + r5(18, 24, 194, 252, "#fff", 8) + klipp5(r5(26, 32, 178, 150, "#000", 6), r5(26, 32, 178, 150, "#6b4027") + glod5(170, 60, 90, VARM, .5) + folk5("Herman", { x: 48, y: 44, s: 1.300, mine: "lukket" }) + e5(118, 156, 15, 7, "#f3e2bd", `stroke="#cbb27e" stroke-width="1.500"`) + e5(104, 164, 6, 4, "#f3e2bd", `stroke="#cbb27e" stroke-width="1.500"`) + t5(176, 66, "z", { s: 18, f: "#fff" }) + t5(188, 52, "z", { s: 13, f: "#fff" })) + l.map((q, i) => t5(28, 208 + i * 20, q, { s: 14.500, a: "start", v: 600 })).join("") + r5(90, 283, 50, 5, "#8d93a3", 3), 200, "En mobil med et bilde av Herman som sover med grøt i skjegget. Teksten under er: " + tekst); };
// Hytteboka på den siste dagen: den tomme linja er fylt
const sisteside = () => bokark5(["om rypa en gang til, for alle ba om det.", { t: "Ingeniør T. Halvorsen, Oslo", x: 70, s: 15 }, { t: "Fru E. Halvorsen, Oslo", x: 70, s: 15 }, { t: "Anna Lid, lærar, Jølster", x: 70, s: 15 }, { t: "Olav Moen, Trondheim", x: 70, s: 15 }, ""], { b: 500, h: 268, gulnet: true, figur: g5(352, 84, 1.050, rypestrek5()) + `<text x="70" y="226" font-size="19" font-weight="700" fill="#1d2430" font-family="Kildeserif,Georgia,serif" dy="0 2 -3 2 -1 2 -2 1 -1 2 -2 1 1 -2 2 -1 -1 2 -3 2 0 1 -2 1 1 -2 2" rotate="0 4 -5 3 0 -4 5 0 3 -3 2 0 -4 0 5 -3 4 -5 2 6 -3 0 4 -4 3 -2">Æ va me i 1967.  Bergljot Moen</text>`, alt: "Siden fra 1967 med fire navn. Under dem er det skrevet én linje til med blyant: Æ va me i 1967. Bergljot Moen" });
// Sporene ut fra hytta
const hjemover = () => ark5(700, 300, scene5(700, 300, { natt: false, s: .9, x: 500, y: 206, spor: false, innhold: p5("M486 214C440 236 330 226 260 250S120 280 60 300M494 214C448 240 338 232 268 256S130 288 74 304", "none", "#9fb6d6", 4) + spor5(410, 258, 11, 24, 3.500, "#7d96be", 1.100) + F.dyr("rypevinter", { x: 612, y: 224, b: 74, snu: true, skygge: false }) }), 660, "Stormbu i klart vær. Fra trappa går det et langt skispor nedover fjellet, og ved siden av går det spor etter ei rype.");
BOKER["norsk-5"].mer = [...(BOKER["norsk-5"].mer || []), () => [
  {
    navn: "Spor",
    laer: ["Si hva du mener, og gi grunner som holder", "Skrive et leserinnlegg", "Skrive riktig de ordene som mange skriver feil", "Gi tilbakemelding som hjelper, og bruke den du får", "Skrive med alle fingrene på tastatur, og med en håndskrift andre kan lese", "Tenke deg om før du deler noe om deg selv eller andre på nettet"],
    inn: [
      { les: "Dag 8", av: "Mandag 22. februar", tekst: `«God morgen, Stormbu», sa radioen. «Snøen har satt seg. Klokka tolv kommer det to fra oss og går foran dere ned.»

Ingen jublet. Det var rart. I en uke hadde de snakket om dusj og pizza, og nå satt de med hver sin skål havregrøt og ville ikke at den skulle ta slutt.

«Den som reiser, vasker golvet og bærer inn ved til den neste», sa Herman. «Og så skal hver av dere ha én tekst i hytteboka som er *ferdig*. Med slutt.»

Han så ikke på Ylva da han sa det. Hun så ikke på ham heller.

«Vet dere hva vi burde gjøre?» sa Kasper. «Legge den på nettet! Hele hytteboka. Folk hadde blitt gale etter den. Særlig etter 1967.»

Sunniva la fra seg skjea. «Kven skal bestemme det?» sa hun.

Alle så ned i skålene sine. Bergljot sto ved komfyren med ryggen til. Men denne gangen gikk hun ikke ut.` },
      { tenk: "Bør hytteboka legges på nettet? Skriv det *første* du tenker, og én grunn. Du skal få bruk for svaret senere i kapitlet.", svar: "Du svarer selv. Se på det igjen når du har lest leserinnleggene i del 8B. Har du skiftet mening, eller har du fått bedre grunner?", linjer: 3 }
    ],
    del: [
      {
        navn: "Hvorfor det?", ferd: ["s5-mening"], antall: [1, 1, 1, 1, 1],
        inn: [
          `Det ble diskusjon. Idris skrev referat. Les det, og finn stedet der samtalen snur.`,
          { les: "Skal hytteboka på nettet?", av: "Referat fra frokostbordet, ved Idris", tekst: `**Kasper:** Alle seks bøkene bør legges ut. Da kan hvem som helst lese dem.

**Linh:** Ja, og da kan man *søke*. Skriver du «1967», får du opp siden med en gang.

**Kasper:** Og mus har spist på den eldste! Brenner hytta, er alt borte.

**Sunniva:** Men har nokon spurt dei som skreiv?

**Kasper:** De fleste er sikkert døde.

**Sunniva:** Det er ikkje eit svar. Dei skreiv til dei som sit *her*. Hadde eg visst at heile verda fekk lese, hadde eg skrive noko heilt anna.

**Mattis:** Jeg skrev om s-stamminga mi. Det kan ligge her. Men ikke der.

**Kasper:** Men alle synes jo at det er en god idé!

**Idris:** Vi er seks. Tre synes det.

**Kasper:** ... Ok. Men hvis ingen får lese den, er det jo bare støv.

**Ylva:** Kan vi ta *noe* av det? Bare det eldste? Og bare hvis familien sier ja?

**Linh:** Ja, og så kan vi ta bort etternavnene.

**Kasper:** Det der er faktisk bedre enn det jeg sa.` },
          `Det du mener, sagt i én setning, heter en **påstand**. *Alle seks bøkene bør legges ut* er en påstand. Den er ikke sann eller usann, slik fakta er. Noen er enige, og andre er uenige.

En påstand alene overbeviser ingen. Den andre vil alltid spørre: **Hvorfor det?** Svaret er en **grunn**.`,
          { f: meningshytte(), t: "En mening må stå på noe. Uten stokker faller taket ned." },
          { regel: "- handler om **saken**\n- gjelder for **flere enn deg selv**\n- kan **forklares** eller vises med et eksempel\n- sier **noe nytt**, ikke det samme en gang til", navn: "En god grunn …" },
          { tab: [["Det noen sa", "Er det en god grunn?"], ["Mus har spist på den eldste.", "**Ja.** Den handler om saken, og alle kan se tannmerkene."], ["Alle synes det er en god idé.", "**Nei.** Det var ikke sant. Og selv om det var sant, sier det ikke *hvorfor* ideen er god."], ["De skrev til dem som sitter her.", "**Ja.** Den handler om hva som er rettferdig mot dem som skrev."], ["Fordi jeg vil.", "**Nei.** Det er påstanden en gang til."]], t: "Test grunnen før du bruker den" },
          `### De som er uenige, kan hjelpe deg
Et **motargument** er en grunn som taler imot det du mener. Mange later som om det ikke finnes. Det er dumt, for den andre tenker på det likevel. Ta det opp selv, og svar på det: *Noen vil si at … Det er riktig, men …*

Av og til har den andre et godt poeng. Da kan du gjøre som Ylva og finne et nytt forslag som tar med noe fra begge. Å skifte mening fordi du har hørt en god grunn, er ikke å tape. Da har du tenkt.`,
          { tab: [["Når du vil …", "kan du si"], ["bygge videre", "Ja, og da kan vi også … / Det minner meg om …"], ["være uenig", "Jeg skjønner hva du mener, men … / Jeg ser det annerledes, fordi …"], ["forstå bedre", "Mener du at …? / Kan du gi et eksempel?"], ["skifte mening", "Det hadde jeg ikke tenkt på. Da …"]], t: "Nyttige setninger" },
          { eks: "Finn en god grunn til påstanden *Alle i 5. klasse bør lære å lage tre middager*.", los: ["Prøv den første ideen: *Fordi pannekaker er godt.* Det handler mest om deg. Bort med den.", "Spør: Hvem får det bedre hvis dette skjer? Barna, og de voksne hjemme.", "**Grunn:** *Da kan de hjelpe til hjemme, og de klarer seg selv når de flytter ut.* Den gjelder mange og kan forklares.", "**Motargument:** *Noen vil si at det er farlig med varm komfyr.* **Svar:** *Ja, og derfor bør de lære det sammen med en voksen først.*"] },
          { feil: "Mange angriper den som snakker: «Du skjønner jo ingenting, du er jo bare redd.»", rett: "Svar på det personen *sa*, ikke på hvordan du synes personen *er*. «Jeg tror ikke det er så farlig, fordi …»" },
          { gjor: "**Fire hjørner.** Skriv *helt enig, litt enig, litt uenig* og *helt uenig* på fire ark, og heng dem i hvert sitt hjørne. Én leser opp en påstand, for eksempel «Man bør få lov til å ha hund på skolen». Alle går til et hjørne og sier én grunn. Etterpå får alle lov til å flytte seg. Hvilken grunn flyttet flest?" }
        ],
        oppg: [
          O(1, "Hva er påstanden til Kasper i referatet?", "Alle seks hyttebøkene bør legges ut (på nettet)."),
          O(2, "Hvor snur samtalen? Hvem sier noe som bygger på det *begge* sidene har sagt?", "Der Ylva foreslår å legge ut bare det eldste, og bare hvis familien sier ja. Hun tar med noe fra Kasper og noe fra Sunniva og Mattis."),
          O(3, "Finn en god grunn og et motargument til hver påstand:\n\na) Skolen bør begynne klokka ti. b) Alle elever bør få låne musikkinstrumenter gratis.", "For eksempel: a) Grunn: Mange er trøtte tidlig om morgenen og lærer bedre når de har sovet. Motargument: Mange voksne må på jobb før ti. b) Grunn: Da kan alle få prøve, ikke bare de som har råd. Motargument: Det koster penger, og instrumenter kan bli ødelagt.", { linjer: 6 }),
          O(4, "Mattis sier: «Det kan ligge her. Men ikke der.» Forklar forskjellen med dine egne ord. Er det en god grunn?", "For eksempel: På hytta er det bare gjester som leser, og de har kommet dit selv. På nettet kan hvem som helst lese det, og det kan bli liggende for alltid. Det er en god grunn, for den gjelder mange andre enn ham.", { linjer: 5 }),
          O(5, "Velg noe du er helt sikker på at du har rett i. Skriv tre gode grunner for det **motsatte**. Hva lærte du?", "Du vurderer selv. Klarte du å finne tre grunner som de som er uenige med deg, ville ha nikket til?", { linjer: 8 })
        ]
      },
      {
        navn: "Skriv så noen endrer mening", ferd: ["s5-skriv"], antall: [1, 0, 1, 0, 1],
        inn: [
          `Et **leserinnlegg** er en tekst der du sier meningen din til mange på en gang. Den kan stå i avisa, og alle kan sende inn. Du trenger ikke være voksen. Du trenger en påstand, minst to grunner og en **oppfordring**: noe du vil at leseren skal *gjøre*.

Kasper skrev sitt mens de andre vasket. Det tok tid, og han spurte Linh om sju ord. Se hva han gjør i hvert avsnitt.`,
          marg5([["**Slipp boka fri!**", "Kort tittel som viser hva han mener."], ["I ei hylle på Stormbu står det seks bøker som nesten ingen får lese. **Jeg mener at de eldste hyttebøkene bør legges på nettet.**", "Først saken, så **påstanden**. Leseren vet med en gang hva det gjelder."], ["For det første holder bøkene på å bli ødelagt. Mus har spist av den fra 1924, og sidene smuldrer. Hvis det brenner, er hundre år med historier borte for alltid.", "**Grunn 1** med et eksempel vi kan se for oss."], ["For det andre er bøkene viktige for flere enn dem som kan gå på ski. En som sitter i rullestol i Vadsø, bør også få lese om stormen i 1967.", "**Grunn 2.** Han tenker på andre enn seg selv."], ["Noen vil si at det folk skrev, bare var ment for hytta. Det har de et poeng i. Derfor bør vi spørre familiene først og ta bort etternavnene.", "**Motargument og svar.** Han lyttet til Sunniva og Mattis."], ["Kjære dere som eier Stormbu: Send opp en skanner med første snøscooter. Jeg kan holde den.", "**Oppfordring.** Hvem skal gjøre hva? Litt humor til slutt skader ikke."], ["Kasper, 5B", "Navnet ditt. Du står for det du mener."]], "", "Leserinnlegget til Kasper"),
          `Sunniva var ikke enig. Hun skrev et svar.`,
          { les: "La boka liggje", av: "Leserinnlegg av Sunniva", tekst: `Kvar kveld i ei veke har eg skrive i hytteboka på Stormbu. Eg har skrive om ting eg ikkje har sagt til nokon. No vil Kasper leggje boka på nettet. Eg meiner at ho skal få liggje der ho ligg.

Den som skriv i ei hyttebok, veit kven som skal lese: dei som kjem etter, med våte sokkar og raude kinn. Dei har gått den same vegen. På nettet veit du aldri kven som les, og det du har lagt ut, får du ikkje alltid tilbake.

Det er også noko fint med at ein må gå for å få lese. Ikkje alt treng å vere tre tastetrykk unna.

Kasper seier at bøkene kan brenne. Ja, det kan dei. Så lag ein kopi, og legg han i ein trygg skuff nede i bygda. Ein kopi treng ikkje liggje på nettet.

Til alle som er nyfikne på kva som står der: Kom hit! Det er god plass på golvet.

Sunniva, 5B` },
          { tenk: "Hvilken av tekstene overbeviste deg mest? Pek på *én* setning som gjorde det. Har du skiftet mening siden i morges?", svar: "Du svarer selv, men du skal kunne peke på setningen og si hvorfor den virker.", linjer: 3 },
          { regel: "**1. Bestem deg.** Skriv påstanden i én setning.\n\n**2. Finn grunnene.** Skriv ned fem. Stryk de tre dårligste.\n\n**3. Tenk på leseren.** Hvem skal du overbevise? Hva bekymrer *de* seg for?\n\n**4. Skriv:** påstand, grunn 1, grunn 2, motargument med svar, oppfordring. Ett avsnitt til hver.\n\n**5. Les høyt**, og stryk det du sier to ganger.", navn: "Slik lager du et leserinnlegg" },
          `### Fra sint til sterk
Når du er opprørt, blir det første utkastet ofte bare følelser. Det er greit. Men så skriver du om. Linh var sint for at alle bøkene på skolebiblioteket er like gamle som faren hennes:`,
          { tab: [["Utkast", "Etter omskriving"], ["Biblioteket er teit. Alle bøkene er kjempegamle. Det er SÅ dårlig!!! Noen må gjøre noe NÅ!!!", "Skolebiblioteket vårt trenger nye bøker. Jeg telte ei hylle, og bare 4 av 60 bøker var fra de siste ti årene. Når bøkene er gamle, tror mange at lesing er noe gammelt. Kan skolen sette av penger til tretti nye bøker i året? Vi elevene kan velge dem."]], t: "Linh ble ikke mindre sint. Hun ble lettere å være enig med." },
          { feil: "Mange stabler utropstegn og store bokstaver for å virke sterkere.", rett: "ROPING får folk til å holde seg for ørene. Et tall, et eksempel eller en rolig setning virker bedre. Bruk høyst ett utropstegn, og la det være til tittelen." }
        ],
        oppg: [
          O(1, "Hva er påstanden til Sunniva, og hva er oppfordringen? Skriv svarene på bokmål.", "Påstand: Hytteboka skal få ligge der den ligger. Oppfordring: Kom hit (til Stormbu) og les den selv."),
          O(2, "Både Kasper og Sunniva bruker brannfaren. Hvordan bruker hver av dem den?", "Kasper bruker den som grunn til å legge bøkene ut. Sunniva svarer at det holder å lage en kopi og legge den i en trygg skuff."),
          O(2, "Begynnelsen på denne fagteksten er ferdig. Skriv to avsnitt til: ett om hva snøen er god for, og en avslutning som samler det viktigste.\n\n*Snø er små iskrystaller som har festet seg til hverandre. De blir til oppe i skyene når det er kaldt nok. Når krystallene blir tunge, faller de ned som snøfnugg.*", "For eksempel: Snøen er til nytte for mange. Vi går på ski og bygger snøhuler, og fjellrypa og lemenet holder varmen under den. Om våren smelter snøen og fyller elvene med vann. / Snø er altså frosset vann som både dyr og mennesker har bruk for. / Sjekk at avslutningen ikke har nye fakta.", { linjer: 7 }),
          O(3, "Skriv om dette utkastet til et avsnitt med påstand, én god grunn med eksempel, og en oppfordring:\n\n*Fotgjengerfeltet er helt dust!!! Det er livsfarlig og alle er enige!!!*", "For eksempel: Vi trenger bedre lys ved fotgjengerfeltet i Skoleveien. Der er det så mørkt om vinteren at bilene ikke ser oss før vi står i veien. I går måtte ei jente i 2. klasse hoppe tilbake. Kan kommunen sette opp en lyktestolpe før høsten?", { linjer: 7 }),
          O(4, "Dette leserinnlegget mangler store bokstaver, punktum, komma og avsnitt. Skriv det riktig, og gjør minst én setning bedre.\n\n*vi trenger flere sykkelstativ ved skolen hver morgen ligger syklene i en haug ved døra i forrige uke falt en førsteklassing over dem et stativ koster ikke mye og da kan flere sykle til skolen kan rektor bestille ett før sommeren hilsen nora 5a*", "For eksempel: Vi trenger flere sykkelstativ ved skolen! / Hver morgen ligger syklene i en haug ved døra. I forrige uke falt en førsteklassing over dem. / Et stativ koster ikke mye, og da kan flere sykle til skolen. / Kan rektor bestille ett før sommeren? / Hilsen Nora, 5A", { linjer: 8 }),
          O(4, "Skriv et leserinnlegg om noe du vil forandre der du bor. Bruk de fem stegene. Skriv minst fem avsnitt i skriveboka. **Sjekk:** påstand tidlig · to grunner med eksempel · motargument med svar · oppfordring til en bestemt person eller gruppe · navn.", "Du vurderer selv med sjekklista. Bruk Kaspers tekst som mønster, men ikke hans grunner.", { fri: true }),
          O(5, "Skriv svaret som en uenig leser kunne ha sendt inn på *ditt eget* leserinnlegg. Vær like saklig og like god som i den første teksten.", "Du vurderer selv. Ble svaret så godt at du får lyst til å endre noe i det første innlegget? Gjør det.", { fri: true })
        ]
      },
      {
        navn: "Ord som lurer de fleste", ferd: ["s5-vanlige-feil"], antall: [1, 1, 1, 1, 1],
        inn: [
          `Linh skrev et kort til Røde Kors i Austdalen. Hun ville ha det med seg ned. Les det først for å forstå det, og så én gang til med blyant. Det er **åtte** ord som er skrevet feil.`,
          { f: lapp5("Kjære Røde Kors!", ["Tusen takk for at dere ringte jem til alle foreldrene våre. Det har vert fint og være her, men desverre er vi litt lei av havregrøt.", "Vi er spesiellt glade for stemmen på radioen klokka seks. Idag kommer vi ned.", "Tilslutt lurer vi på hva hun heter. Vi er så nyskjerrige!", "Hilsen alle på Stormbu"]), t: "Første utkast" },
          `Fant du alle? Ikke fortvil hvis du gikk glipp av noen. Dette er ord som voksne også skriver feil, og det er en grunn til det: **De skrives ikke slik de høres ut.** Da hjelper det ikke å lytte. Du må ha et triks for hvert ord.`,
          { tab: [["Riktig", "Triks"], ["**dessverre**", "*dess* + *verre*. To s-er, to r-er."], ["**nysgjerrig**", "*nys* + *gjerrig*. Du vil ha alle nyhetene selv."], ["**spesielt, spesiell**", "Når du legger til t, ryker den ene l-en."], ["**interessant**", "*interesse* + *-ant*. Én r, to s-er."], ["**annerledes**", "Tenk på *annen*. To n-er, og ingen d rett etter dem."], ["**hjem, hjelp, hjul**", "Stum h foran j. Det er ikke mange slike ord. Lær dem som en liste."], ["**i dag, i går, til slutt, etter hvert, i stedet**", "Alltid **to** ord."], ["**egentlig, endelig, plutselig**", "Slutter på *-ig*, selv om g-en er stum."]], t: "Triks for ord som lurer deg" },
          `### Vært, hvert, verdt og vert
De høres nesten like ut, men betyr helt ulike ting. Da må du tenke på **betydningen**:

- *Jeg har **vært** på fjellet.* (av *å være*)
- *Vi leser **hvert** ord.* (alle, ett for ett)
- *Boka er **verdt** å lese.* (har verdi)
- *Bergljot er **vert** på Stormbu.* (den som tar imot gjester)

### Og eller å?`,
          { regel: "**Å** står foran et verb i grunnform: *Det er fint **å være** her. Jeg prøver **å sove**.*\n\n**Og** binder sammen to ting som er like mye verdt: *Hun ler **og** synger. Snø **og** vind.*\n\n**Er du i tvil?** Flytt setningen til fortid. Endrer *begge* verbene seg, er det *og*: *Han sitter **og** leser* → *Han satt **og** leste*. Står det andre verbet stille, er det *å*: *Han liker **å** lese* → *Han likte **å** lese*.", navn: "Prøv med fortid" },
          { eks: "*Og* eller *å*? *Muohta ligger … sover. Hun elsker … sove.*", los: ["Flytt til fortid: *Muohta lå … sov.* Begge verbene endret seg. Det blir **og**.", "*Hun elsket … sove.* *Sove* står stille. Det blir **å**.", "**Svar:** *Muohta ligger **og** sover. Hun elsker **å** sove.*"] },
          `### Slik leser du korrektur
Hodet ditt vet hva du *mente* å skrive, og derfor ser du ikke hva som står der. Du må lure det:

1. La teksten ligge litt. En time er bra, en natt er bedre.
2. Les bare etter **én ting** om gangen: først punktum, så stor bokstav, så ord du vet at du strever med.
3. Les den **bakfra**, ord for ord. Da kan du ikke lese deg inn i historien.
4. Lag din egen liste over ord du pleier å skrive feil. De fleste har bare ti til femten.`,
          { visste: "Et enkelt retteprogram finner *desverre*, men ikke alltid *Det har vert fint*. Hvorfor? Fordi *vert* er et ekte ord. Programmet vet ikke hva du mener. Det gjør bare du." },
          { feil: "Mange blir så redde for å skrive feil at de velger et kjedeligere ord. Da står det *rar* i stedet for *besynderlig*.", rett: "Skriv ordet du vil ha, og sett en prikk under. Slå det opp til slutt. Feil kan rettes, men et ord du ikke turte å skrive, kan ingen lese." }
        ],
        oppg: [
          O(1, "Skriv de åtte ordene i kortet til Linh riktig.", "hjem, vært, å (være), dessverre, spesielt, i dag, til slutt, nysgjerrige", { linjer: 4 }),
          O(2, "*Vært, hvert, verdt* eller *vert*?\n\na) Er den … pengene? b) Hvor har du …? c) Vi drar til fjells … eneste år. d) Hvem er … for festen?", "a) verdt b) vært c) hvert d) vert"),
          O(3, "*Og* eller *å*?\n\na) Idris står … måler vinden. b) Det er lurt … ha med ekstra votter. c) Kan du komme … hjelpe meg? d) Linh glemte … lukke døra … slukke lyset.", "a) og b) å c) og (Kom og hjelp meg!) d) å, og"),
          O(4, "Lag dine egne triks for fire av disse ordene: *kanskje, foreldre, sannsynlig, appelsin, egentlig, restaurant, forresten, bibliotek*.", "Du vurderer selv. For eksempel: *forresten* = for + resten. *Kanskje* = kan + skje.", { linjer: 6 }),
          O(5, "Skriv et kort på fem setninger til noen som har hjulpet deg. Gjem fem feil fra dette delkapitlet i det, og gi det til noen som skal finne dem. Skriv det riktig etterpå, og send det.", "Du vurderer selv. Den som leter, skal kunne finne alle fem med triksene i tabellen.", { linjer: 8 })
        ]
      },
      {
        navn: "To stjerner og et ønske", ferd: ["s5-tilbakemelding"], km: "KM14174", antall: [1, 1, 1, 1, 1],
        inn: [
          `Kasper manglet fortsatt en tekst til hytteboka. Leserinnlegget hadde tatt hele morgenen. «Jeg har den i hodet», sa han. «Men hånda er tom.» Mattis tok et ark. «Si den», sa han. «Så skriver j-jeg.» Slik ble det første utkastet:`,
          { les: "Solcella", av: "Fortalt av Kasper, skrevet ned av Mattis. Første utkast.", tekst: `Vi skulle måke solcella. Så falt jeg av stigen. Så satt jeg fast i snøen. Så kom jeg ikke opp. Så kom Muohta. Det var gøy.` },
          `Mattis sa ikke «bra», og han sa ikke «dårlig». Han sa dette:

- **Stjerne:** «Du går rett på sak. Vi er i gang med en gang.»
- **Stjerne:** «Det er gøy at det er hunden som finner deg.»
- **Ønske:** «Jeg skulle ønske jeg fikk vite hvordan det var der nede. Hva så du? Hva hørte du? Og fire setninger begynner med *så*.»

Kasper tenkte så lenge at Mattis rakk å spisse blyanten. Så fortalte han en gang til.`,
          { les: "Bare Kasper", av: "Fortalt av Kasper, skrevet ned av Mattis. Andre utkast.", tekst: `Herman holdt i stigen. Han holdt ikke i meg.

Jeg skulle bare nå det siste hjørnet av solcella. Det neste jeg så, var hvitt.

Det er ganske mykt å falle i nysnø. Det er verre å komme opp. Jeg hadde landet med beina først, og snøen gikk meg til haka. Løftet jeg det ene beinet, sank det andre. Armene mine pekte rett ut, som på en snømann.

«Hallo?» sa jeg. Snøen spiste det opp. Det eneste jeg hørte, var mitt eget hjerte og noe som dryppet fra taket, rett på lua mi. *Plipp.*

Jeg begynte å tenke på hvor lang tid det tar før noen savner meg. Som regel tar det to minutter, for da er det blitt stille.

*Plipp.*

Da kjente jeg ei varm, våt snute inni øret.

«Hva har du funnet?» ropte Linh til Muohta.

«B-bare Kasper», sa Mattis.` },
          { tab: [["Det Mattis ønsket", "Det Kasper gjorde"], ["Hva så du? Hva hørte du?", "Alt er hvitt. Vi hører hjertet, og vi hører *plipp*. Nå er vi der nede sammen med ham."], ["Fire setninger begynner med *så*.", "Nå begynner ingen av dem slik."], ["(Ingen ba om det)", "Kasper fant på ny tittel, og den siste setningen svarer på den. Når du først er i gang, ser du mer."]], t: "Fra ønske til ny tekst" },
          { regel: "**1.** Les hele teksten før du sier noe.\n\n**2.** Gi **to stjerner**. Pek på et bestemt sted, og si hva det gjorde med deg som leser.\n\n**3.** Gi **ett ønske**. Si *hva* som kan bli bedre, og *hvordan*.\n\n**4.** Snakk om **teksten**, ikke om den som skrev den.", navn: "To stjerner og et ønske" },
          `### Kriterier: Bli enige om hva dere ser etter
Skal du se etter alt på en gang, ser du ingenting. Velg to eller tre **kriterier** på forhånd. For en fortelling kan det være *Er det et problem i den?* og *Er det noe jeg kan se eller høre?* For et leserinnlegg kan det være *Kommer påstanden tidlig?* og *Har hver grunn et eksempel?*`,
          { tab: [["Hjelper lite", "Hjelper mye"], ["Kjempebra!", "Jeg lo da det sto at det tar to minutter før noen savner deg."], ["Bruk bedre ord.", "Du skriver *gikk* fire ganger. Kan du bytte ut to av dem?"], ["Du er slurvete.", "Her mangler det punktum to steder. Se på linje 3 og 5."], ["Jeg skjønte ingenting.", "Jeg skjønte ikke hvem *han* er i andre avsnitt. Idris eller Herman?"]], t: "Si hva og hvor" },
          { eks: "Gi to stjerner og et ønske til denne teksten: *Bakeren sto opp klokka tre. Byen sov. Han bakte brød. Brødene var gode. Han solgte dem.* Kriterium: *Kan leseren se, høre eller lukte noe?*", los: ["**Stjerne:** «*Byen sov* er bare to ord, men jeg ser de mørke vinduene.»", "**Stjerne:** «Fint at vi får klokkeslettet. Da skjønner jeg hvor tidlig det er.»", "**Ønske:** «*Brødene var gode* får jeg ikke lukte på. Kan du si hvordan det var i bakeriet da ovnen ble åpnet?»"] },
          `### Når det er du som får tilbakemelding
Det kan svi litt, også når den er snill. Gjør slik: Hør hele uten å forsvare deg. Si takk. Prøv rådet på *ett* sted, og se om teksten blir bedre. Så **bestemmer du selv**. Det er din tekst. Men sier tre lesere at de ikke skjønner slutten, er det nok slutten det er noe med.`,
          { feil: "Mange sier bare «den var fin», for de er redde for å såre.", rett: "Da får den andre ingenting å jobbe med. Et vennlig ønske viser at du har lest ordentlig, og at du tror teksten kan bli enda bedre." }
        ],
        oppg: [
          O(1, "Hva likte Mattis ved det første utkastet? Hva ønsket han seg?", "Han likte at det går rett på sak, og at det er hunden som finner Kasper. Han ønsket å få vite hva Kasper så og hørte, og at færre setninger begynner med *så*."),
          O(2, "Gjør tilbakemeldingene mer nyttige. Du må finne på litt selv.\n\na) «Fin tekst.» b) «Den var for kort.» c) «Du kan ikke tegnsetting.»", "For eksempel: a) «Jeg likte at hunden fikk navnet Torsdag.» b) «Jeg vil vite mer om hva som skjedde i kjelleren.» c) «Det mangler anførselstegn når bestemor snakker.»", { linjer: 5 }),
          O(3, "Finn lydordet og vendepunktet i «Bare Kasper». Hva gjør lydordet med ventingen?", "Lydordet er *plipp*. Vendepunktet er snuta i øret. *Plipp* viser hvor stille det er, og at tida går sakte: Det skjer ikke noe annet enn at det drypper.", { linjer: 4 }),
          O(4, "Finn en tekst du har skrevet tidligere i år. Lat som om en annen har skrevet den. Gi den to stjerner og et ønske, og skriv om det stedet ønsket gjelder.", "Du vurderer selv. Peker stjernene på bestemte steder? Sier ønsket både hva og hvordan?", { linjer: 9 }),
          O(5, "Kasper fortalte, og Mattis skrev. Hvem er da forfatteren? Hvem andre i denne boka har laget en tekst på samme måte? Er det «ordentlig» å lage en tekst uten å skrive den selv?", "For eksempel: Kasper er forfatteren, for det er han som har funnet på ordene. Rypeeventyret ble også fortalt av én og skrevet ned av en annen, Anna Lid. Mange gamle fortellinger ble til slik, og du kan også snakke inn en tekst.", { linjer: 6 })
        ]
      },
      {
        navn: "Fingrene kan veien", ferd: ["s5-tastatur"], km: "KM14180", antall: [1, 1, 1, 1, 1],
        inn: [
          `Det fantes ingen datamaskin på Stormbu. Men Linh hadde tegnet et tastatur på et matpapir og øvd med det på bordkanten hver kveld. «Fingrene vet ikke at det er papir», sa hun.

Det kan du også gjøre. Når fingrene finner tastene selv, slipper hodet å lete, og du kan bruke all kraft på det du vil *si*.`,
          { f: tastatur5(), t: "Hver farge er én finger. Kjenn etter den lille kanten på F og J.", stor: true },
          { regel: "**1.** Legg pekefingrene på **F** og **J**. De andre fingrene legger seg på tastene ved siden av: ASDF og JKLØ. Det er *hjemmeraden*.\n\n**2.** Hver finger går opp eller ned til sine egne taster og **hjem igjen**.\n\n**3.** Tommelen tar mellomrom.\n\n**4.** Til stor bokstav holder lillefingeren på den **andre** hånda nede Shift.\n\n**5.** Se på teksten, ikke på fingrene.", navn: "Slik sitter fingrene" },
          { eks: "Hvilke fingrer skriver ordet *Fjell*?", los: ["**F** er stor. Høyre lillefinger holder Shift, og venstre pekefinger tar F.", "**j** tar høyre pekefinger. Den ligger der allerede.", "**e** er rett over D: venstre langfinger.", "**l** tar høyre ringfinger, to ganger."] },
          { feil: "Mange vil skrive fort med en gang og ser ned på fingrene for hvert ord.", rett: "Skriv **sakte og riktig**. Farten kommer av seg selv når fingrene har gått den samme veien mange ganger. Ti minutter om dagen i tre uker virker bedre enn to timer på en søndag." },
          { gjor: "**Øv på papiret.** Legg fingrene på tegningen over, eller tegn av tastaturet på et matpapir, så stort at hånda di passer. Si bokstavene lavt mens du skriver:\n\n- **Dag 1:** fff jjj fjf jfj ddd kkk dkd\n- **Dag 2:** ask dal fall lass kald flak\n- **Dag 3:** jeg er her, du er der\n- **Dag 4:** Snøen la seg sakte over taket.\n- **Dag 5:** Skriv navnet ditt og adressen din ti ganger.\n\nGjør det samme på et ekte tastatur etterpå. Går det fortere enn før?" },
          { tab: [["Snarvei", "Hva den gjør"], ["Ctrl + C, Ctrl + V", "kopiere og lime inn"], ["Ctrl + X", "klippe ut"], ["Ctrl + Z", "angre det siste du gjorde"], ["Ctrl + F", "finne et ord i teksten"], ["Ctrl + S", "lagre"]], t: "Nyttige snarveier. På en Mac bruker du Cmd i stedet for Ctrl." },
          `### Hånda kan også noe
På Stormbu ble alt skrevet for hånd, og det gikk fint an å lese etter seksti år. Håndskrift er god når du skal notere, lage tankekart, skrive et kort eller sitte et sted uten strøm. Mange husker også bedre det de har skrevet med hånda.

Håndskriften din trenger ikke være pen. Den skal være **lett å lese** og **god å skrive**. Se på fire ting:`,
          { tab: [["Se etter", "Slik"], ["**Linje**", "Bokstavene står på linja. Bare g, j, p, q og y går under."], ["**Høyde**", "b, d, f, h, k, l og t er tydelig høyere enn a, e og n."], ["**Mellomrom**", "Omtrent én liten *o* mellom ordene. Ikke midt i dem!"], ["**Helling**", "Alle bokstavene heller samme vei."]], t: "Fire ting som gjør håndskrift lett å lese" }
        ],
        oppg: [
          O(1, "Hvilken finger tar disse tastene? a) K b) S c) mellomrom d) M e) E", "a) høyre langfinger b) venstre ringfinger c) tommelen d) høyre pekefinger e) venstre langfinger"),
          O(2, "Skriv setningen to ganger for hånd. Første gang så fort du kan, andre gang sakte: *Den som går, setter spor.* Hvilken er lettest å lese? Hvor lang tid tok hver av dem?", "Du vurderer selv. Sjekk linje, høyde, mellomrom og helling.", { linjer: 4 }),
          O(3, "Hånd eller tastatur? Velg, og gi en grunn:\n\na) en huskelapp på kjøleskapet b) en fortelling på fire sider som skal rettes c) et takkekort til bestefar d) stikkord mens noen forklarer noe", "For eksempel: a) hånd, det går fort b) tastatur, for da kan du rette og flytte uten å skrive alt på nytt c) hånd, for det er mer personlig d) begge deler går an, men mange husker bedre når de skriver for hånd", { linjer: 5 }),
          O(4, "Finn seks ord du kan skrive *bare* med venstre hånd, og fire du kan skrive *bare* med høyre. Bruk tegningen.", "For eksempel venstre: *var, sett, begge, farge, svart, rev*. Høyre: *hull, kino, mil, jul*. Sjekk hver bokstav mot fargene.", { linjer: 4 }),
          O(5, "Skriv den samme lille teksten (fem setninger) både for hånd og på tastatur. Ta tida. Tell feil. Skriv tre setninger om hva du bør øve på.", "Du vurderer selv. Skriver du saktere på tastatur enn for hånd, er det helt vanlig i 5. klasse.", { linjer: 5 })
        ]
      },
      {
        navn: "Før du deler", km: "KM14182",
        inn: [
          `Rett før elleve pep mobilen til Linh. Én strek. Alle løp til vinduet.

Kasper hadde tatt et bilde lørdag kveld. Herman hadde sovnet i stolen med grøt i skjegget. Nå fant Kasper det fram, klar til å sende det til hele klassen. Se på de to bildene. Det er samme bilde, men er det den samme beskjeden?`,
          { rad: [{ f: mobil5("Verdens beste lærer. En uke i storm, og ingen frøs."), t: "Tekst 1" }, { f: mobil5("Se hvordan læreren vår ser ut!!!"), t: "Tekst 2" }] },
          `Teksten bestemmer hva vi ser. I det første bildet ser vi en som er trøtt fordi han har passet på andre. I det andre ser vi en vi skal le av. Herman er den samme.

«Får jeg se?» sa Herman. Han så lenge på det. «Den første er fin», sa han. «Men spør meg *før* du trykker. Ikke etterpå.»

### Tre spørsmål`,
          { regel: "**1. Har jeg spurt?** Du skal ha lov av den som er på bildet. Det gjelder venner, søsken og voksne.\n\n**2. Hva om det var meg?** Tenk deg at den du er mest sjenert for, ser det samme bildet av deg.\n\n**3. Tåler det å bli liggende?** Når du har delt noe, kan andre lagre det og sende det videre. Du får det kanskje aldri tilbake.\n\nEr svaret nei på ett av dem, lar du være.", navn: "Før du deler" },
          `### Den du er på nettet
Alt du legger ut, tegner et bilde av *deg* også. Et navn, en profil, kommentarene du skriver, det du ler av. Ingen viser hele seg selv, og det trenger du ikke. Det er lurt å holde noe tilbake: adressen, skolen, passordene og hvor du er akkurat nå. Retten til å bestemme over opplysninger om deg selv heter **personvern**.

Husk også at andre gjør det samme. Venninnen med de perfekte feriebildene har også hatt oppvask og dårlig vær. Hun har bare ikke tatt bilde av det.`,
          { tab: [["Situasjon", "Tenk på"], ["Noen i klassen har skrevet noe pinlig. Du kan ta et bilde av det og sende det videre.", "Den som skrev det, skrev det til *deg*. Sender du det videre, har du brutt en avtale, selv om ingen sa det høyt."], ["Alle ler av et bilde av en gutt i 4B. Du vet at han ikke vet om det.", "Den som ler med, er også med. Du kan si «slett det», fortelle det til en voksen og spørre gutten hvordan han har det."], ["En KI har laget et falskt bilde av læreren.", "Det ser ekte ut, og derfor kan det skade mer enn en tegning. Ikke del det."], ["Du skrev noe slemt da du var sint.", "Slett det, og si unnskyld. Å rydde opp er også en måte å vise hvem du er på."]], t: "Hva ville du ha gjort?" },
          { eks: "Kasper vil legge ut diktet «Stamme» fordi han synes det er så bra. Er det greit?", los: ["**Har han spurt?** Nei. Diktet er Mattis sitt, og det handler om noe personlig.", "**Hva om det var meg?** Kasper ville kanskje ha likt det. Men Mattis er ikke Kasper.", "**Svar:** Han må spørre. Sier Mattis ja, skal navnet til Mattis stå på det. Sier han nei, er det nei, også når diktet er bra."] },
          { feil: "«Det var bare en spøk.»", rett: "Det er den andre som avgjør om det var morsomt. Er dere begge glade etterpå, var det en spøk." },
          { visste: "Har noen delt et bilde av deg som du vil ha bort, kan **slettmeg.no** hjelpe deg gratis. Blir du truet eller plaget, eller har du det vondt, kan du ringe **Alarmtelefonen for barn og unge på 116 111**. Den er åpen hele døgnet. Det er aldri din skyld når noen plager deg eller gjør deg noe vondt." },
          { snakk: "Hytteboka fra 1967 har ligget i ei hylle i seksti år. Det du skriver på nettet i dag, kan også finnes om seksti år. Hva håper du at noen finner? Hva håper du at ingen finner?" }
        ],
        oppg: [
          O(1, "Hvilke av disse opplysningene bør du ikke legge åpent på nettet? *yndlingsfarge, adresse, passord, navnet på ei bok du liker, hvor du er akkurat nå*", "Adresse, passord og hvor du er akkurat nå."),
          O(2, "Skriv to ulike tekster til samme bilde: *Et barn sitter alene på ei huske.* Den ene skal gjøre bildet trist, den andre skal gjøre det fredelig.", "For eksempel: Trist: «Ingen kom i dag heller.» Fredelig: «Endelig fem minutter for meg selv.»", { linjer: 3 }),
          O(3, "En venn har lagt ut et bilde av deg uten å spørre. Du liker det ikke. Skriv en melding som er vennlig, men tydelig.", "For eksempel: «Hei! Kan du ta bort bildet av meg fra i går? Jeg liker det ikke. Fint om du spør først neste gang.»", { linjer: 4 }),
          O(4, "Sunniva mente at det man skriver i hytteboka, er noe annet enn det man skriver på nettet. Finn tre forskjeller, og forklar hvorfor de betyr noe.", "For eksempel: Hvem som kan lese det, hvor lenge det finnes og hvor lett det kan kopieres. I hytteboka vet du omtrent hvem leseren er. På nettet vet du det ikke, og derfor må du tenke deg mer om.", { linjer: 6 }),
          O(5, "Skriv fem regler for hvordan klassen din skal ha det i en felles gruppechat. Hver regel skal ha en grunn. Skriv dem slik at de sier hva dere *skal* gjøre, ikke bare hva dere ikke skal.", "For eksempel: «Vi spør før vi legger ut bilder, fordi alle skal få bestemme over sitt eget ansikt.»", { linjer: 10 })
        ]
      },
      {
        navn: "Den siste siden", km: "KM14181 KM14179",
        inn: [
          `Herman hadde sagt at alle skulle ha én ferdig tekst i boka. Dette er den siste som ble skrevet på Stormbu den vinteren. Ta deg god tid. Les den gjerne høyt for noen.`,
          { les: "Den femte tallerkenen", av: "Ylva, mandag 22. februar", tekst: `Det var en time igjen. Sekkene sto på rad i gangen, golvet var vasket, og veden lå i stabel til den neste som kom.

Bergljot dekket på til lunsj. Vi var ni, men det sto ti tallerkener på bordet.

«Det er én for mye», sa Idris. Han teller alt.

«Itj i dag», sa Bergljot.

Så satte hun seg. Det hadde vi aldri sett før. Hun pleide å stå når vi andre spiste. Hun tok sleiva ned fra kroken og la den i fanget og så på rypa som var skåret inn i skaftet.

«I 1967», sa hun, «va vi fem ved bordet.»

Ingen rørte seg. Muohta sluttet å klø seg.

«Han far skulle reparer ovnen, og æ fikk vær med. Æ va elleve. Så kom stormen. Den siste kvelden skulle alle skriv navnet sitt i boka. Ingeniøren skreiv, og frua, og læreren. Han far skreiv. Så skøyv han boka bort te mæ.»

Hun snudde sleiva i hendene.

«Bokstavan sto aldri stille for mæ. Dæm hoppa. På skolen sa dæm at æ va lat. Så æ lærte mæ å le når dæm andre lo, og å hør godt etter, så ingen skulle merk nåkka. Og no satt æ der, med blyanten, og alle så på. Æ sa at æ hadde vondt i hånda.»

Kasper så ned på hendene sine.

«Så æ tegna ei rype i stedet. Æ hadde fortalt om den kvar kveld, om ho som itj kunne flyg. Fortell, det kunne æ.»

«Og koke graut», sa Linh lavt.

«Og kok graut.» Hun smilte litt. «Læreren så det nok. Ho sa itj nåkka da. Men da dæm andre hadde lagt sæ, kom ho med et ark. ‹Fortel›, sa ho, ‹så skriv eg.› Æ fortalte, og ho skreiv kvart ord. Te slutt spurte ho om ho skulle skriv navnet mitt under. Æ sa nei. ‹Då får det liggje her til du vil›, sa ho. Og så stakk ho arket inn bak permen.»

«Og sleiva?» sa Mattis.

«Den skar han far i dagan etterpå, mens vi venta på at føret skulle bli bra. Æ holdt lykta. Han tegna av rypa mi. Med alle tærne.»

Det knitret i ovnen.

«Æ va voksen før æ fikk vite at det hadde et navn», sa Bergljot. «Dysleksi. Æ va itj lat. Æ les no, men æ les seint, og æ skriv feil, og æ har gjemt det i seksti år. Trettiåtte vintra har æ hatt den regelen på veggen der ute. *Den som sover her, skriver her.* Og æ e den eneste som aldri har gjort det.»

Ingen av oss visste hva vi skulle si. Da er det best å ikke si noe. Det har vi lært her.

Mattis reiste seg. Han gikk bort til hylla, tok ned den femte hytteboka og la den på bordet, åpen på 18. februar. Under de fire navnene var det ei tom linje. Den hadde vært der hele tida. Han la blyanten ved siden av.

Det tok lang tid. Bergljot skrev én bokstav, så på den, og skrev den neste. Ingen hjalp. Ingen så bort heller.

Så snudde hun boka mot oss.

*Æ va me i 1967. Bergljot Moen*

Kanskje mangler det en d. Ingen sa det, ikke engang Herman, og han er lærer. Jeg tror ikke det mangler noe. Det er sånn hun sier det.

«Les det, du», sa hun til Mattis.

Mattis tok boka i begge hendene. «Æ v-va», leste han. Så stoppet det. Det var en lang stopp, og vi hørte klokka til Idris tikke. Ingen gjettet. Ingen hjalp. «Æ va m-me i 1967», leste Mattis. «B-b-bergljot Moen.»

«Ja», sa Bergljot. «Det e mæ.»

Så spiste vi. Bergljot tok den tiende tallerkenen selv, den som sto ved siden av hennes egen, og fylte den helt opp. «Ho va alltid sulten, ho», sa hun.

Før vi gikk, tok hun med seg Risten ut i gangen. Vi hørte at noen skrapte på noe. Da vi skulle hente jakkene, var den første regelen strøket ut, og det sto en ny der. Halvparten var skrevet med Ristens skrift, og halvparten med bokstaver som ikke sto helt stille:

*Den som sover her, setter spor her. Skriv, tegn, syng eller fortell. Alt teller.*

Klokka tolv sto det to fra Røde Kors på trappa. Den ene sa hei, og alle kjente igjen stemmen. Hun heter Vigdis.

Idris ga vindloggen til Bergljot. Sunniva bladde fram en ny side i hytteboka og lot den ligge åpen, så den som kommer etter, skal se at det er plass. Den andre fra Røde Kors skulle følge Risten og Muohta ned til Lidalen, og Linh snudde seg så mange ganger etter den hunden at hun gikk rett i en stolpe. Kasper gikk ved siden av Herman hele veien ned. De snakket om noe. Jeg hørte ikke hva det var, men jeg så at Herman nikket, og at Kasper hadde tatt av seg lua, enda det var kaldt.

Der løypa svinger nedover, stoppet jeg og så tilbake. Bergljot sto på trappa og telte oss. Bak oss lå sporet vårt i snøen, helt fra døra. Og ved siden av det gikk det et spor til, tre små streker og tre til.

Jeg har begynt på elleve fortellinger. Dette er den tolvte, og nå gjør jeg noe jeg aldri har gjort før.

Jeg setter punktum.` },
          { rad: [{ f: sisteside(), t: "Den femte hytteboka, 18. februar 1967" }] },
          { tenk: "Finn fram gjettet ditt fra kapittel 2, utregningen fra kapittel 4 og lista fra kapittel 6. Når skjønte du hvem den femte var? Hvilket spor avgjorde det?", svar: "Du svarer selv. Sporene lå for eksempel her: brillene i panna (1), svaret som ikke var et svar (2), rypa på sleiva (3), «Æ va elleve» og ovnen (4), slutten hun kunne utenat (5), rollen hun lærte ved å høre (6) og ordet *itj* i en nynorsk tekst (7).", linjer: 4 },
          { f: hjemover(), t: "Den som går, setter spor.", side: true },
          `### Å lese mellom linjene i en lang tekst
Ylva forteller aldri hva Kasper og Herman snakket om. Hun lar oss se det i stedet: en som ser ned på hendene sine, en som nikker, ei lue som er tatt av. Du husker kanskje at Kasper hadde vondt i begge hendene den første dagen, at han sa «jeg gjør sånn selv», og at Mattis måtte skrive for ham. Legg sporene sammen, så vet du det du trenger.

Slutten virker fordi den svarer på noe vi har lurt på lenge. En god slutt gjør gjerne én av tre ting: Den **gir et svar**, den **vender tilbake** til noe fra begynnelsen, eller den **lar en liten dør stå åpen**. Ylva gjør alle tre. Finner du hvor?`,
          { visste: "Omtrent én av tjue, kanskje flere, har **dysleksi**. Det har ingenting med hvor smart du er, å gjøre. Hjernen strever med å koble lyder og bokstaver raskt nok. Får du hjelp, for eksempel lydbøker, retteprogram og mer tid, kan du bli både forfatter og lærer. Lurer du på om du har det, så si det til en lærer eller en annen voksen du stoler på. Du trenger ikke finne på noe morsomt først." },
          { eks: "Hva betyr det at Bergljot setter fram en tiende tallerken?", los: ["Hva vet vi? De er ni. Hun sier at det ikke er én for mye i dag.", "Når har vi hørt om tallerkener før? I 1967: fem tallerkener og fire navn.", "Hva sier hun når hun fyller den? «*Ho* va alltid sulten.» Hun snakker om noen som var barn.", "**Tolkning:** Den er til jenta på elleve år, som endelig får en plass ved bordet med navnet sitt."] },
          { gjor: "Nå er det din tur til å sette punktum. Velg én:\n\n- **Finn fram en tekst du aldri ble ferdig med**, og skriv slutten.\n- **Skriv om en gang du lot som**, eller om noen du tror gjorde det. Hva skjedde da det kom fram? Du kan dikte.\n- **Skriv et brev** til Bergljot, til Anna Lid eller til den som skal sove på Stormbu neste vinter.\n\nBruk det du har lært: Planlegg, skriv utkast, be om to stjerner og et ønske, skriv om, og rett til slutt. Skriv datoen under, og navnet ditt. Eller tegn ei rype.", navn: "Din siste side i hytteboka" }
        ],
        oppg: [
          O(1, "Hvorfor skrev ikke Bergljot navnet sitt i 1967? Hva sa hun i stedet?", "Hun hadde dysleksi og klarte ikke å skrive det mens alle så på. Hun sa at hun hadde vondt i hånda, og tegnet ei rype."),
          O(2, "Hvem gjorde hva i 1967? Finn hva hver av disse gjorde for Bergljot: a) Anna Lid b) Olav Moen", "a) Hun skrev ned eventyret ord for ord og gjemte arket til Bergljot ville. b) Han var faren hennes, tok henne med og skar rypa hennes inn i sleiva."),
          O(2, "Hvorfor sto det *æ* i det nynorske eventyret?", "Fordi Anna Lid skrev det slik Bergljot sa det. Hun ville at stemmen hennes skulle være med."),
          O(3, "Den gamle regelen var *Den som sover her, skriver her.* Hva er annerledes med den nye? Hvem ville ha hatt det bedre i 1967 hvis den hadde hengt der da?", "Nå kan man tegne, synge eller fortelle også. Bergljot ville ha hatt det bedre, for hun hadde både fortalt og tegnet.", { linjer: 4 }),
          O(4, "Mattis får lese setningen høyt. Hvorfor akkurat han, tror du? Sammenlign med den første dagen, da han prøvde å si at det blåste.", "For eksempel: Bergljot vet at Mattis kjenner til hvordan det er når ord ikke kommer lett. Den første dagen gjettet Kasper hva han ville si. Nå venter alle til han er ferdig. Det viser at de har lært å lytte.", { linjer: 5 }),
          O(4, "Finn tre steder i teksten der Ylva *viser* noe i stedet for å si det rett ut. Skriv hva du skjønte.", "For eksempel: Kasper ser ned på hendene sine (han kjenner seg igjen). Muohta slutter å klø seg (det er helt stille). Herman nikker (Kasper har fortalt noe viktig, og Herman vil hjelpe).", { linjer: 5 }),
          O(5, "«Kanskje mangler det en d. … Jeg tror ikke det mangler noe.» Når er det viktig å skrive riktig, og når er noe annet viktigere? Bruk eksempler fra boka og fra ditt eget liv.", "Du vurderer selv. Et godt svar har eksempler på begge deler: I en bruksanvisning eller et leserinnlegg kan feil gjøre at folk ikke forstår eller ikke tror på deg. Når noen skriver noe modig for første gang, er det viktigere at de tør.", { linjer: 9 }),
          O(5, "Skriv den samme timen sett av en annen: Kasper, Bergljot, Herman eller Muohta. Hva vet den personen som Ylva ikke vet?", "Du vurderer selv. Har du holdt deg til det *den* personen kan se, vite og føle? Da har du brukt fortellersynsvinkelen riktig.", { fri: true })
        ]
      }
    ],
    sam: ["En påstand trenger grunner. En god grunn handler om saken, gjelder flere enn deg selv og kan forklares.", "Et leserinnlegg har påstand, minst to grunner, svar på et motargument og en oppfordring.", "Ord som *dessverre, nysgjerrig* og *spesielt* må læres med triks. Prøv med fortid når du lurer på *og* eller *å*.", "Gi to stjerner og et ønske. Si hva og hvor, og snakk om teksten, ikke om den som skrev den.", "Pekefingrene hviler på F og J. Skriv sakte og riktig først. Håndskrift skal være lett å lese.", "Spør før du deler, tenk deg at det var du, og husk at det kan bli liggende.", "Det finnes mange måter å sette spor på. Du har nå prøvd de fleste."]
  }
]];
}
