/* Norsk 5, kapittel 2: Hytteboka. Tegnesakene og rammen er forklart øverst i norsk-5.js. */
{
const { NATT, SNO, SNO2, SNO3, VARM, TRE, PAP, BLEKK, TX5, p5, c5, e5, r5, g5, t5, ark5, klipp5, snofall5, folk5, byste5, hytte5, rypestrek5, bokark5, bordet5, skaal5, lykt5, bok5, O, marg5, lapp5, felt5 } = BOKER["norsk-5"].v;
// Fire slags snø
const snobilde = k => { const bak = r5(0, 0, 190, 130, "#cfe0f2"), mark = p5("M0 84C40 74 110 78 190 70V130H0Z", "#fff"); return ark5(190, 130, klipp5(r5(0, 0, 190, 130, "#000", 8), bak + mark + {
  skare: p5("M0 84C40 74 110 78 190 70", "none", "#8fb8e0", 5) + p5("M30 92l22 -4M120 86l30 -4M70 100l26 -4", "none", "#a8c8ea", 2.500) + g5(84, 78, .62, e5(0, 2, 20, 4, "#b7c6dc") + p5("M-6 0L-5 -20M6 0L5 -20", "none", "#2b2f49", 6) + r5(-10, -46, 20, 30, "#c8372d", 6) + c5(0, -55, 9, "#f0c9a6") + p5("M-9 -57Q0 -72 9 -57Z", "#2f6fbf") + p5("M-10 -40L-22 -30M10 -40L22 -30", "none", "#c8372d", 5)),
  fonn: p5("M24 84C50 78 66 34 104 24C140 18 130 50 148 60C160 68 176 70 190 70V130H0V84Z", "#fff") + p5("M104 24C140 18 130 50 148 60", "none", SNO3, 3) + p5("M40 84C64 76 78 44 104 34M60 86C84 78 94 56 118 48", "none", SNO2, 3) + r5(152, 40, 28, 32, TRE, 1) + p5("M148 42L166 26L184 42Z", "#fff", "#8a9ab8", 1.500),
  fokk: snofall5(210, 130, 60, 21, 30) + r5(120, 46, 5, 34, TRE) + p5("M0 60q40 -8 90 2t100 -4M0 40q50 6 100 -4t90 6", "none", "#fff", 4, `opacity=".7"`),
  kram: c5(95, 88, 24, "#fff", `stroke="${SNO3}" stroke-width="2"`) + c5(95, 54, 17, "#fff", `stroke="${SNO3}" stroke-width="2"`) + c5(95, 28, 12, "#fff", `stroke="${SNO3}" stroke-width="2"`) + c5(91, 26, 1.700, TX5) + c5(99, 26, 1.700, TX5) + p5("M95 30l12 3 -12 1z", "#e8792b") + p5("M78 52L58 40M112 52L132 38", "none", TRE, 3) + c5(40, 100, 9, "#fff", `stroke="${SNO3}" stroke-width="2"`)
}[k]), 190); };
// Stumme bokstaver: den som ikke høres, står blek med prikket ramme
const stum = l => { let x = 6; const s = l.map(([a, b, c]) => { let u = ""; [[a, 1], [b, 0], [c, 1]].forEach(([t, st]) => { if (!t) return; const w = t.length * 15.5 + (st ? 4 : 0); u += st ? r5(x, 6, w + 2, 38, "none", 5, `stroke="${FARGE.rod}" stroke-width="2" stroke-dasharray="4 4"`) + F.tx(x + w / 2 + 1, 34, t, { s: 27, f: "rod" }) : F.tx(x + w / 2, 34, t, { s: 27 }); x += w + (st ? 4 : 1); }); x += 30; return u; }).join(""); return F.svg(rd(x - 22), 50, s, { alt: "Ord med stumme bokstaver", maks: x }); };
const sepbilde = { trehus: () => ark5(170, 110, r5(0, 0, 170, 110, "#cfe6f7", 8) + r5(0, 88, 170, 22, "#8fc47a") + r5(48, 44, 74, 46, TRE) + p5("M40 46L85 14L130 46Z", "#4a2415") + r5(78, 60, 16, 30, "#33507e") + r5(56, 54, 14, 14, VARM) + r5(102, 54, 14, 14, VARM) + p5("M48 56h74M48 68h74M48 80h74", "none", "#5f3018", 1.500)), tre: () => ark5(170, 110, r5(0, 0, 170, 110, "#cfe6f7", 8) + r5(0, 88, 170, 22, "#8fc47a") + [[30, "#d23f34"], [85, "#f0bf37"], [140, "#4f8fd0"]].map(([x, f]) => r5(x - 20, 56, 40, 34, f) + p5(`M${x - 25} 58L${x} 36L${x + 25} 58Z`, "#5a4a44") + r5(x - 5, 70, 10, 20, "#fff") + r5(x - 15, 62, 7, 7, "#fff") + r5(x + 8, 62, 7, 7, "#fff")).join("")) };

BOKER["norsk-5"].mer = [...(BOKER["norsk-5"].mer || []), () => [
  {
    navn: "Hytteboka fra 1967",
    laer: ["Finne ut hva et nytt ord betyr ved å lese det som står rundt", "Dele lange ord i forstavelse, rot og endelse", "Skrive sammensatte ord uten mellomrom", "Velge riktig skrivemåte for skj-lyd og kj-lyd", "Huske bokstavene som ikke høres", "Vite når det skal være én og når det skal være to konsonanter"],
    inn: [
      { les: "Dag 2", av: "Tirsdag 16. februar", tekst: `Om morgenen var det ingen utsikt. Snøen lå helt opp til vinduskarmen, og over den var alt grått og i fart. Når vinden tok i, knaket det i hele hytta, som i en båt.

«Hytta har stått her siden 1924», sa Bergljot. «Ho står i dag og.»

Etter frokost hentet Ylva hytteboka fra hylla. Det var ikke én bok, men seks, og den eldste hadde mus i det ene hjørnet. Ikke mus nå, men spor etter tenner.

«Finn en storm som er like lang som vår», sa Idris. «Da vet vi hvordan det går.»

De la bøkene utover golvet og bladde. Der var det regn i 1931, tyttebær i 1946 og en bryllupsreise i 1952. Folk hadde skrevet om blemmer, utsikt og graut. Noen hadde limt inn en billett. Muohta gikk over 1958 med våte poter.

Det var Linh som fant det. «Februar 1967», ropte hun. «Fem døgn!»

Alle bøyde seg over siden. Den var brun i kanten, og skriften var pen og litt skrå.` },
      { f: bokark5(["Femte døgn med storm. Vi er fem ved bordet.", "Fem tallerkener graut, fem skjeer, og til slutt", "var gryta tom. Veden holder. I kveld fikk vi høre", "om rypa en gang til, for alle ba om det.", { t: "Ingeniør T. Halvorsen, Oslo", x: 70, s: 15 }, { t: "Fru E. Halvorsen, Oslo", x: 70, s: 15 }, { t: "Anna Lid, lærar, Jølster", x: 70, s: 15 }, { t: "Olav Moen, Trondheim", x: 70, s: 15 }, ""], { dato: "18. februar 1967", b: 500, gulnet: true, figur: g5(330, 224, 1.150, rypestrek5()), alt: "Side fra hytteboka 18. februar 1967 med fire navn og en tegning av ei rype" }), t: "Siden Linh fant" },
      `«Halvorsen, Halvorsen, Lid, Moen», leste Kasper. Han telte på fingrene. «Det er fire.»

«Og fem tallerkener», sa Mattis.

De så på tegningen nederst. Ei rype, tegnet med blå penn. Den hadde litt for mange tær.

«Kanskje det var rypa som spiste», sa Kasper.

«En spion», sa Ylva. «En som ikke ville bli funnet.»

«En hund», sa Idris og klødde Muohta bak øret.

Sunniva lente seg mot kjøkkenet. «Bergljot? Var du her i 1967?»

Det skramlet i oppvaskbaljen. Så ble det stille der ute, og så skramlet det igjen. «Det e lenge sia, det», sa Bergljot.`,
      { tenk: "Hva er det som ikke stemmer på siden fra 1967?", svar: "Det var fem ved bordet og fem tallerkener, men bare fire har skrevet navnet sitt. I stedet for et femte navn er det en tegning av ei rype." },
      { tenk: "Får Sunniva svar på spørsmålet sitt? Forklar.", svar: "Nei. Bergljot svarer på noe annet: at det er lenge siden. Hun sier verken ja eller nei.", linjer: 2 },
      { snakk: "Hvorfor kan en person la være å skrive navnet sitt? Finn minst fem ulike grunner. Hvilken tror dere mest på her? Skriv ned gjettet, og ta vare på det til kapittel 8." }
    ],
    del: [
      {
        navn: "Nye ord har naboer", ferd: ["l5-nyeord"], antall: 1,
        inn: [
          `Den som blar i gamle bøker, møter ord som ingen bruker lenger. Den som leser om noe nytt, møter ord som ikke har vært i bruk hos dem før. Du trenger ikke slå opp alle. Ofte står forklaringen rett ved siden av, for **naboordene** er ledetråder.

Les siden fra 1958, den Muohta gikk over. Fem ord er uthevet. Ikke spør noen om dem ennå.`,
          { les: "Endelig framme", av: "Fra hytteboka, påsken 1958", tekst: `Skiføret var elendig. Oppå den løse snøen lå det **skare**, så hard at den bar oss, men blank som glass. Nede ved brua hadde vinden bygd ei **fonn** så høy som en låve, og vi måtte grave oss gjennom. Da vi endelig sto i gangen, var vi **lemstre**. Det verket fra nakken og helt ned i tærne. Selv Johan, som ellers er **seig** og kan gå hele dagen uten å klage, la seg rett ned på golvet. Men etter to tallerkener suppe **kviknet** han til og spilte munnspill til klokka to.` },
          { eks: "Hva er ei **fonn**?", los: ["Se på ordene rundt: *vinden hadde bygd*, *så høy som en låve*, *måtte grave oss gjennom*.", "Hva lager vinden av snø, som er høyt, og som man må grave seg gjennom? Det må være en stor haug.", "**Bytt ut og sjekk:** «Vinden hadde bygd *en stor snøhaug* så høy som en låve.» Det gir mening.", "**Svar:** Ei fonn er en stor haug av snø som vinden har samlet."] },
          { regel: "**Tre steg for et nytt ord**\n\n1. **Let** i setningen, og i setningen før og etter.\n2. **Gjett** hva ordet må bety for at det skal passe.\n3. **Bytt ut** ordet med gjettet ditt. Gir det mening, er du trolig på rett vei. Hvis ikke, spør eller slå opp.", navn: "Let, gjett, bytt ut" },
          `### Småordene peker
Noen små ord sier hva slags ledetråd du har foran deg.`,
          { tab: [["Småord", "Hva det sier deg", "Eksempel"], ["fordi, for", "Her kommer grunnen", "Han var *lemster*, **for** han hadde gått i ti timer."], ["så", "Her kommer følgen", "Skaren var *blank*, **så** alle skled."], ["men", "Her kommer det motsatte", "Han er *seig*, **men** nå la han seg ned."], ["som, for eksempel", "Her kommer en forklaring", "Vi hadde *proviant*, **som** brød, ost og sjokolade."]], t: "Følg pilen fra småordet" },
          `Prøv på **seig**. «Selv Johan, som ellers er seig, la seg ned.» Ordet *selv* viser at dette var overraskende. Å være seig må altså være det motsatte av å gi seg fort: En som er seig, holder ut lenge.

Men en karamell kan også være seig. Da betyr det at den er tung å tygge. Samme ord, to betydninger. Derfor kan du aldri bestemme hva et ord betyr, uten å se på setningen det står i.

### Når det er lov å la det ligge
Av og til er et ukjent ord ikke viktig. «På veggen hang en gammel *barometerkasse*, og under den sto tre par ski.» Er det skiene du leser om, kan du gå videre. Kommer det samme ordet tre ganger til, er det på tide å finne det ut.

Språket har mange ord for det folk trenger å snakke om. Her er fire slags snø.`,
          { rad: [{ f: snobilde("skare"), t: "**skare:** hardt lag oppå snøen" }, { f: snobilde("fonn"), t: "**fonn:** stor haug vinden har samlet" }, { f: snobilde("fokk"), t: "**snøfokk:** snø som driver i vinden" }, { f: snobilde("kram"), t: "**kram snø:** våt snø som henger sammen" }] },
          { feil: "Mange tror at et ord betyr det samme som et ord det *ligner* på.", rett: "Å være *lemster* har ikke noe med hamster å gjøre, og ei *fonn* er ikke en telefon. Likheten kan være ren tilfeldighet. Setningen bestemmer." }
        ],
        oppg: [
          O(1, "Bruk siden fra 1958. Finn ledetrådene, og forklar ordet **lemster**.", "Ledetrådene er «det verket fra nakken og helt ned i tærne». Å være lemster er å ha vondt i musklene og leddene, å være støl."),
          O(1, "Hva betyr **kviknet til** i den siste setningen?", "Ble våken og frisk igjen, fikk krefter igjen."),
          O(2, "«Hun var *grundig*. Hver skje ble vasket to ganger, og så holdt hun den opp mot lyset.» Hva betyr grundig? Hvilke ord hjalp deg?", "At hun gjør noe nøye og helt ferdig. Ledetrådene er «to ganger» og «holdt den opp mot lyset».", { linjer: 3 }),
          O(3, "Bruk småordet. Hva må det uthevede ordet bety?\n\na) Kista så **skrøpelig** ut, men den tålte at tre voksne satt på den.\n\nb) Vi måtte **rasjonere** sjokoladen, for det var bare én plate igjen til ni personer.", "a) svak, som om den kunne gå i stykker (men viser det motsatte av å tåle mye). b) dele ut litt om gangen (for gir grunnen: det var lite igjen).", { linjer: 4 }),
          O(4, "Ordet **løpe** har flere betydninger. Skriv tre setninger der det betyr tre ulike ting.", "For eksempel: Hunden løper i snøen. Tiden løper fra oss. Nesa løper. / Veien løper langs elva.", { linjer: 4 }),
          O(5, "Finn på et ord som ikke finnes. Skriv en tekst på fem til sju setninger der ordet er med minst to ganger. La en annen prøve å finne ut hva det betyr, bare ved å lese.", "Du vurderer selv. Gjettet den andre riktig, hadde du nok ledetråder. Hvis ikke, legger du til en setning med *fordi* eller *men*.", { linjer: 8 })
        ]
      },
      {
        navn: "Se inni ordet", ferd: ["l5-orddeler"], antall: 1,
        inn: [
          `Hva betyr **uframkommelig**? Du har kanskje aldri sett ordet før. Se inni det: *u* + *framkomme* + *lig*. Veien er slik at du ikke kan komme fram. Så enkelt var det.

Mange lange ord er bygd av kortere biter. Kan du bitene, kan du tusenvis av ord du aldri har lært.`,
          { f: felt5([["mis", "oransje", "forstavelse"], ["forstå", "bla", "rot"], ["else", "gronn", "endelse"]], "Ordet misforståelse delt i tre: forstavelse, rot og endelse"), t: "Roten er kjernen. Det foran og bak endrer den. Her kan selv roten deles én gang til: for- + stå." },
          `### Forstavelser
En **forstavelse** henger seg på foran. Den endrer *hva* ordet betyr.`,
          { tab: [["Foran", "Betyr", "Eksempler"], ["u-", "ikke, eller noe dårlig", "usikker, uklok, uvær"], ["mis-", "feil, dårlig", "misforstå, mislykkes, mislike"], ["gjen-", "på nytt, tilbake", "gjenbruk, gjenta, gjensyn"], ["sam-", "sammen", "samarbeid, samtale, samboer"], ["for-", "endrer verbet på mange måter", "forsvinne, forstå, forlate"]] },
          `### Endelser
En **endelse** henger seg på bak. Den kan gjøre et substantiv til et adjektiv: *håp* er en ting du har, *håpløs* sier hvordan noe er.`,
          { tab: [["Bak", "Betyr", "Eksempler"], ["-løs", "uten", "søvnløs, prisløs, målløs"], ["-bar", "som kan gjøres", "vaskbar, lesbar, brukbar"], ["-full", "med mye av", "smertefull, verdifull"], ["-rik", "med mye av", "fiskerik, innholdsrik"], ["-som", "som pleier å", "arbeidsom, hjelpsom"], ["-het", "gjør ordet til en ting", "frihet, ensomhet"]] },
          { eks: "Del ordet, og finn ut hva det betyr: **uoppnåelig**", los: ["Forstavelsen er **u-**: ikke.", "Roten er **oppnå**: å klare noe eller komme fram til noe.", "Endelsen er **-elig**: som kan gjøres.", "**Svar:** Noe som er uoppnåelig, kan man ikke klare å nå."] },
          `### Les ordet bakfra
I et **sammensatt ord** er det det *siste* leddet som sier hva tingen er. Det første sier hvilken type.

- Ei **hyttebok** er ei bok. Ei **bokhytte** ville vært ei hytte full av bøker.
- En **snøstorm** er en storm. **Stormsnø** er snø.
- Ei **vedkasse** er ei kasse. **Kasseved** er ved.

Er ordet langt, begynner du likevel bakerst. En *fjellhyttevert* er en vert. For hva? For ei fjellhytte.`,
          { visste: "Norske ord kan bli så lange du vil. *Fjellhyttevertsbrillefutteral* står ikke i noen ordbok, men det er et riktig ord. Alle som leser det sakte, bakfra, forstår at det er et futteral til brillene til verten på fjellhytta." },
          { feil: "Mange tror at alle ord som begynner på *u*, har forstavelsen *u-*.", rett: "Ta bort u-en og se om det står igjen et ord med motsatt betydning. *Uvenn* gir *venn*, så der er u- en forstavelse. *Ugle* gir *gle*, så der er u-en bare den første bokstaven." }
        ],
        oppg: [
          O(1, "Sett sammen, og forklar hva ordet betyr:\n\na) u + modig b) hjelp + løs c) spis + elig", "a) umodig: ikke modig. b) hjelpeløs: uten hjelp, som ikke klarer seg selv (det kommer en e imellom). c) spiselig: som kan spises."),
          O(2, "Hva er forskjellen på en **steinmur** og en **murstein**?", "En steinmur er en mur bygd av stein. En murstein er en stein som brukes til å mure med."),
          O(3, "Hvilke av ordene har forstavelsen *u-*? *uhell, ull, uro, ute, uenig, ulv, utrygg, uke*", "uhell, uro, uenig og utrygg. (Tar du bort u-en, står det igjen hell, ro, enig og trygg. *Te* er også et ord, men *ute* har ikke noe med te å gjøre.)"),
          O(4, "Hvor mange nye ord kan du bygge av roten **venn**? Bruk både forstavelser, endelser og sammensetninger. Finn minst seks.", "For eksempel: uvenn, vennskap, vennlig, uvennlig, vennlighet, vennløs, venninne, barndomsvenn, vennebok.", { linjer: 4 }),
          O(4, "En på hytta er «målløs», og en annen har «prisløs» humor. Hvorfor betyr ikke det at den ene mangler et fotballmål, og at den andre er gratis?", "Mål betyr også språk eller stemme, så målløs er å være så overrasket at man ikke får sagt noe. Prisløs betyr så verdifull (eller så morsom) at det ikke går an å sette en pris på det.", { linjer: 4 }),
          O(5, "Lag tre ord som ikke finnes, men som alle likevel vil forstå, for eksempel *sokkeløs* eller *suppebar*. Skriv en setning med hvert av dem.", "For eksempel: Etter vasken var jeg helt sokkeløs. Tallerkenen var så flat at den ikke var suppebar. Muohta er en utrolig snorkerik hund.", { linjer: 5 })
        ]
      },
      {
        navn: "Ett ord eller to?", ferd: ["s5-sammensatte-ord"], antall: [1, 1, 1, 2, 1],
        inn: [
          `Idris skrev en lapp til tørkerommet: *Her er det tre stoler*. Kasper gikk inn for å telle dem. Han fant ti. Alle var av tre.

Idris mente **trestoler**. Mellomrommet gjorde materialet om til et tall.`,
          { rad: [{ f: sepbilde.trehus(), t: "et trehus" }, { f: sepbilde.tre(), t: "tre hus" }], t: "Ett mellomrom, to ulike bilder" },
          { regel: "Når to ord slår seg sammen til navnet på **én ting**, skriver vi dem **i ett ord**, uten mellomrom og uten strek." },
          `### Hør på trykket
Hvordan vet du om det er ett eller to ord? Si det høyt. I et sammensatt ord ligger det sterkeste trykket på den *første* delen. Er det to ord, får *begge* hvert sitt tunge slag.`,
          { tab: [["Ett ord", "To ord", "Hva blir forskjellen?"], ["**HVIT**løk", "**HVIT** **LØK**", "En krydderplante. En løk som er hvit."], ["**STOR**bror", "**STOR** **BROR**", "En eldre bror. En bror som er høy."], ["**SMÅ**barn", "**SMÅ** **BARN**", "Barn på ett til tre år. Barn som er korte."], ["**KYLLING**lever", "**KYLLING** **LEVER**", "Mat. En god nyhet for kyllingen."]], t: "Klapp trykkene" },
          `### Limet mellom ordene
Noen ganger trengs det litt lim. Det kalles **bindebokstav**, og er enten **e** eller **s**.

- **uten lim:** snø + måke = snømåke, bok + hylle = bokhylle
- **med e:** barn + hage = barn**e**hage, hest + sko = hest**e**sko
- **med s:** arbeid + dag = arbeid**s**dag, kjærlighet + brev = kjærlighet**s**brev

Det finnes ingen regel som alltid virker, men øret ditt vet det som regel. Én ting er til god hjelp: Er *det første leddet selv et sammensatt ord*, kommer det ofte en s. Vi sier *bordlampe*, men *skrivebord**s**lampe*, og *dagbok*, men *bursdag**s**kake*.`,
          { eks: "Skriv riktig: *snø måke*, *natt himmel*, *arbeid plass*", los: ["Si dem høyt. Alle har ett trykk, på den første delen. Altså ett ord hver.", "Trengs det lim? snø-måke: nei. natt-himmel: ja, vi sier natt**e**himmel. arbeid-plass: ja, vi sier arbeid**s**plass.", "**Svar:** snømåke, nattehimmel, arbeidsplass."] },
          `### Hvorfor gjør så mange feil?
På engelsk skrives mange slike ord hver for seg: {en:snow storm}, {en:chicken soup}. Vi ser mye engelsk, og feilen smitter. Mobilen gjør det ikke bedre, for den foreslår gjerne to korte ord den kjenner, i stedet for ett langt den ikke har sett før. Stol på øret ditt, ikke på mobilen.`,
          { feil: "Mange tror at et ord må deles når det blir langt.", rett: "Lengden spiller ingen rolle. *Fjellredningstjenesten* er ett ord. Får du ikke plass på linja, deler du med bindestrek helt til slutt, og fortsetter på neste: *fjellrednings-tjenesten*." }
        ],
        oppg: [
          O(1, "Skriv som ett ord:\n\na) ull + sokk b) barn + lue c) kjærlighet + film d) ved + ovn", "a) ullsokk b) barnelue c) kjærlighetsfilm d) vedovn"),
          O(2, "Rett lappen: *Gratis barne klær. Vinter støvler og ull gensere i god stand.*", "Gratis barneklær. Vinterstøvler og ullgensere i god stand.", { linjer: 2 }),
          O(3, "Forklar forskjellen, eller tegn den:\n\na) en stekt fisker / en stekt fisk er\n\nb) lammekoteletter / lamme koteletter\n\nc) glassmugge / glass, mugge", "a) Det første er en fisker som er stekt (eller solbrent). Det andre er begynnelsen på en setning om en fisk. b) Kjøtt fra lam, eller koteletter som ikke kan bevege seg. c) Ei mugge av glass, eller to ting på en liste.", { linjer: 4 }),
          O(4, "Skriv en kort meny for Stormbu med seks retter. Alle rettene skal ha et sammensatt navn, og minst to skal ha bindebokstav.", "For eksempel: ertesuppe, havregrøt med smørøye, brunostsaus, fårepølse, julekake, fjellørret.", { linjer: 7 }),
          O(5, "«Folk skjønner jo hva jeg mener, så det spiller ingen rolle om jeg deler ord», sier Kasper. Har han rett? Skriv et svar med minst to gode grunner.", "For eksempel: Ofte skjønner de det, men de må stoppe og tenke. Noen ganger blir meningen en annen, som med *tre hus* og *trehus*. Leseren kan også tro at du ikke bryr deg om teksten.", { linjer: 6 })
        ]
      },
      {
        navn: "Skj-lyd og kj-lyd", ferd: ["s5-skj"], antall: [1, 2, 1, 1, 1],
        inn: [
          `«Har vi et skinn?» spurte Linh. «Du har da to kinn», sa Kasper. «*Skinn*», sa Linh. «Til å sitte på.»

Norsk har to lyder som ligger tett ved hverandre. **Skj-lyden** hører du i *sjø, ski, skjerm*. **Kj-lyden** hører du i *kjole, kino, tjue*. Si *skjære* og *kjære* etter hverandre. I skj-lyden trekker du leppene fram, som når du hysjer på noen. I kj-lyden ligger tunga lenger fram og høyere, og lufta freser som en sint katt.

Mange sier bare skj-lyden i dag, også i ord som *kino* og *kjole*. Det er måten språket forandrer seg på. Men på papiret må forskjellen være med, for *kjære* og *skjære* er fortsatt to ord.`,
          { tab: [["Kj-lyd", "Skj-lyd"], ["**kj**ære (glad i)", "**skj**ære (med kniv)"], ["**k**inn (på ansiktet)", "**sk**inn (på kroppen, eller på dyr)"], ["**k**ylling (på gården)", "**sk**ylling (av kopper)"], ["**kj**enne (vite hvem)", "**skj**enne (kjefte)"], ["**ky**ss (på kinnet)", "**sky**ss (med bilen)"]], t: "Én lyd skiller ordene" },
          `### Når trenger du j?
Lyden er bestemt. Så er spørsmålet hvordan den skrives, og da må du se på **vokalen som kommer etter**.`,
          { regel: "**Foran i og y trengs det ingen j.** Skriv *k* eller *sk*.\n\nkino, kirke, kyst, kyss · ski, skilt, sky, skygge\n\nDet samme gjelder *sk* foran **øy** (og *ei*): skøyte, skei, skeiv.\n\n**Foran de andre vokalene må j-en være med:** kjole, kjøre, kjære · skjorte, skjule, skjære", navn: "Se på vokalen" },
          { f: ark5(560, 190, r5(0, 0, 560, 190, "#eef4fb", 12) + r5(30, 64, 140, 60, FARGE.lilla, 10) + t5(100, 101, "kj-lyd", { s: 22, f: "#fff" }) + p5("M172 84C210 60 220 48 252 48M172 104C210 130 220 142 252 142", "none", TX5, 3) + p5("M244 40l10 8 -10 8M244 134l10 8 -10 8", "none", TX5, 3) + t5(312, 55, "i, y", { s: 20, f: FARGE.rod }) + t5(316, 149, "e, æ, ø, o, u", { s: 17, f: FARGE.bla }) + r5(388, 20, 160, 54, "#fff", 8, `stroke="${FARGE.rod}" stroke-width="2.500"`) + t5(468, 54, "k: kino, kyss", { s: 18 }) + r5(388, 114, 160, 54, "#fff", 8, `stroke="${FARGE.bla}" stroke-width="2.500"`) + t5(468, 148, "kj: kjøre", { s: 18 }), 560, "Skjema: kj-lyd foran i og y skrives k. Foran andre vokaler skrives den kj."), t: "Følg pilen fra lyden til skrivemåten. For skj-lyden bytter du bare ut k med sk." },
          { eks: "Hvordan skriver du? *s_ære, s_i, _øleskap, _irke*", los: ["**s_ære** (med saks): skj-lyd foran æ. Æ er ikke i eller y, så j-en må med: **skjære**.", "**s_i**: skj-lyd foran i. Ingen j: **ski**.", "**_øleskap**: kj-lyd foran ø. J-en må med: **kjøleskap**.", "**_irke**: kj-lyd foran i. Ingen j: **kirke**."] },
          `### Skj eller sj?
Begge skrives foran de samme vokalene, og lyden er helt lik. Her finnes det ingen regel. Heldigvis er det ikke så mange ord, og du kan de fleste alt.`,
          { tab: [["sj", "skj"], ["sjø, sjøl, sjokolade, sjakk, sju, sjelden, sjef, sjal, sjanse, sjørøver", "skje, skjerf, skjerm, skjell, skjema, skjegg, skjorte, skjule, skjønne, skjelve"]], t: "Ord det lønner seg å kunne. Lær dem i små grupper, tre om dagen." },
          `### Noen få ord med tj, og noen gjester
Bare noen få ord har **tj**: *tjue, tjern, tjukk, tjene, tjære, tjor*. Og i ord som er lånt fra andre språk, gjemmer skj-lyden seg i **-sjon** og **-sje**: *stasjon, invitasjon, garasje, bagasje*. I helt nye låneord kan den også skrives på engelsk: *shorts, show*.`,
          { feil: "Mange skriver *skjøyter* og *skji*, fordi de hører skj-lyden og husker at den heter «skj».", rett: "Se på vokalen etter lyden: Foran *i*, *y* og *øy* er *sk* nok. Det heter *skøyter* og *ski*." }
        ],
        oppg: [
          O(2, "Fyll inn **k** eller **kj**: ___ino, ___ole, ___yst, ___øre, ___irsebær, ___eks", "kino, kjole, kyst, kjøre, kirsebær, kjeks"),
          O(2, "Fyll inn **sk**, **skj** eller **sj**: ___ilpadde, ___okolade, ___orte, ___øyte, ___ørøver, ___ygge", "skilpadde, sjokolade, skjorte, skøyte, sjørøver, skygge"),
          O(3, "Finn de fire feilene, og skriv teksten riktig.\n\n*Herman sjønte ikke hvorfor kjøkkenet luktet tjære. Så fant han skistøvlene oppi kjøleskapet, ved siden av en skjål med sjøttkaker. «Dette er et skjeldent dårlig sted for skisko», sa han.*", "sjønte = skjønte, skjål = skål, sjøttkaker = kjøttkaker, skjeldent = sjeldent. (Resten er riktig.)", { linjer: 4 }),
          O(4, "Lag to setninger der et av ordene i paret kan misforstås: *kinn/skinn*, *kyss/skyss*, *kjære/skjære*. Vis hvorfor det er viktig å stave riktig.", "For eksempel: «Kan jeg få et kyss hjem?» i stedet for «Kan jeg få skyss hjem?» Den første setningen ber om noe helt annet enn en biltur.", { linjer: 4 }),
          O(5, "I mange byer sier unge *skjino* og *skjole*. Noen voksne synes det er stygt. Andre sier at språk alltid har forandret seg. Hva mener du? Gi minst to grunner.", "Du bestemmer selv. Mulige grunner: Vi forstår hverandre like godt. / Noen ordpar blir like, som *kinn* og *skinn*. / Slik folk snakker, har alltid endret seg.", { linjer: 6 })
        ]
      },
      {
        navn: "Bokstaver som tier", ferd: ["s5-stumme"], antall: [1, 1, 1, 0, 0],
        inn: [
          `Bergljot hørte på mens Linh leste høyt fra 1931. «Det er rart», sa Linh. «Det står *hvit* med h, men jeg sier bare *vit*.»

En bokstav som skrives, men ikke høres, kalles **stum**. Hvorfor har vi dem? Fordi de *ble* hørt en gang. For tusen år siden sa folk virkelig h-en i *hvit*. Uttalen forandret seg, men skrivemåten ble stående, omtrent som merkene i tømmerstokkene på Stormbu. I noen dialekter kan du høre rester: Der folk sier *kvit* i stedet for *vit*, er det den gamle h-lyden som er blitt til en k.`,
          { f: stum([["h", "jelm"], ["h", "vor"], ["", "vikti", "g"]]) },
          { f: stum([["", "kvel", "d"], ["", "bor", "d"], ["", "huse", "t"]]), t: "Bokstavene i rammene står der, men sier ikke noe." },
          { tab: [["Stum", "Hvor den gjemmer seg", "Eksempler"], ["**h**", "foran j og v", "hjelpe, hjem, hjul · hva, hvem, hvor, hvit, hval"], ["**g**", "i slutten av ord på -ig og -lig", "viktig, ferdig, vennlig, deilig"], ["**d**", "etter l, n og r", "kveld, sild · hund, land · bord, ord"], ["**d**", "etter lang vokal, i noen ord", "rød, brød, glad, tid"], ["**t**", "i slutten av et-ord i bestemt form", "huset, taket, været, golvet"]], t: "Fem gjemmesteder" },
          { regel: "**Gjør ordet lengre, så hører du den ofte.**\n\nviktig: vikti**g**e · tid: ti**d**er · skyld: skyl**d**ig\n\nEtter n og r virker det sjelden (*hund, bord*). De ordene må du lære med øynene.", navn: "Strekktrikset" },
          `### Spørreordene hører sammen
*Hva, hvem, hvor, hvorfor, hvordan, hvilken* har alle en stum h foran v. Det samme gjelder *hver* (hver dag) og *hvert* (hvert år). Kan du én, kan du alle. Men *være* og *været* har ingen h. Å *være* er å finnes, og *været* er det som er ute.

### Endelsen -et
Et-ordene får *-et* i bestemt form: *et hus – huset*. T-en høres ikke i de fleste dialekter, og derfor glemmer mange den. Men skriver du *huse*, har du skrevet et helt annet ord: Å huse noen er å la dem bo hos seg.`,
          { eks: "Rett teksten: *Vi gikk jem i mørke. Været var stikk motsatt av værmellinga. En hun løp over jore. Det var bare så vit vi så den.*", los: ["**jem** = **hjem**. H foran j.", "**mørke** = **mørket**. Et mørke, i mørket.", "**værmellinga** = **værmeldinga**. D etter l. (Å *melde*.)", "**En hun** = **en hund**, og **jore** = **jordet**. D etter n og r, og -et til slutt.", "**vit** = **vidt**. *Bare så vidt* kommer av *vid*. Det må du lære."] },
          { feil: "Noen begynner å sette på stumme bokstaver overalt når de først har lært om dem: *hvære*, *hvann*, *mandt*.", rett: "Sjekk gjemmestedene. H foran v finnes nesten bare i spørreordene og i *hver, hvit, hval, hvil, hvete, hvelv, hvese, hviske*. Vann og vær har aldri hatt noen h." }
        ],
        oppg: [
          O(1, "Skriv av ordene, og lag en ramme rundt den stumme bokstaven: *hjørne, kald, hvile, deilig, eplet, tid*", "**h**jørne, kal**d**, **h**vile, deili**g**, eple**t**, ti**d**", { linjer: 2 }),
          O(2, "Skriv ordene i bestemt form: *et bord, et eventyr, et slott, et vindu*", "bordet, eventyret, slottet, vinduet", { linjer: 2 }),
          O(3, "Bruk strekktrikset. Skriv en lengre form der du hører den stumme bokstaven.\n\na) farlig b) tid c) modig d) skyld", "a) farlige b) tider, tidene c) modige d) skyldig. Du kan ha andre ord."),
          O(4, "Hver eller vær? Hvert eller vært? Fyll inn.\n\na) ___ dag sjekket Idris trykket.\n\nb) Har du ___ på Stormbu før?\n\nc) Kan du ___ så snill å lukke døra?\n\nd) ___ år kommer det nye gjester.", "a) Hver b) vært c) være d) Hvert"),
          O(4, "Finn alle feilene, og skriv teksten på nytt.\n\n*Om kvellen satt vi run bore og spiste brø. Jul og jelmer lå i gangen. Lyse i vindue var gult, og det var deili å være inne.*", "Om kvelden satt vi rundt bordet og spiste brød. Hjul og hjelmer lå i gangen. Lyset i vinduet var gult, og det var deilig å være inne.", { linjer: 5 }),
          O(5, "«Vi burde fjerne alle de stumme bokstavene, så ble det lettere å skrive.» Skriv én god grunn for og én god grunn mot.", "For: Alle som skal lære å skrive, ville spart mye tid. Mot: Gamle bøker ville bli vanskeligere å lese, og vi ville miste forskjellen på ord som *hver* og *vær*.", { linjer: 6 })
        ]
      },
      {
        navn: "Én m eller to?", ferd: ["s5-enkel-m"], antall: [1, 1, 2, 1, 1],
        inn: [
          `På hylla over ovnen står ei gammel konvolutt. Utenpå står det med blyant: *Ikke kast. Komer tilbake etter den*. Ingen kom tilbake. Nå diskuterer Ylva og Idris om det skal være én m eller to i *komer*.

Du kan regelen for andre konsonanter: Etter en **kort** vokal skriver vi dobbelt. *Hatt, penn, katt, sokk*. Etter en **lang** vokal er det nok med én: *hat, pen, tak*.

Men m har sin egen lov.`,
          { regel: "**Et norsk ord slutter aldri på to m-er.**\n\nTo m-er kan bare stå **mellom to vokaler**: *lomme, komme, drømmer*.\n\nkam – kammen · rom – rommet · lam – lammet · dum – dumme", navn: "M-loven" },
          { f: ark5(560, 170, r5(0, 0, 560, 170, "#eef4fb", 12) + [["KO", 90], ["E", 470]].map(([t, x]) => r5(x - 48, 74, 96, 40, FARGE.bla, 6) + t5(x, 102, t, { s: 23, f: "#fff" })).join("") + p5("M138 94H422", "none", TRE, 9) + [225, 335].map(x => c5(x, 62, 27, FARGE.oransje) + t5(x, 71, "M", { s: 25, f: "#fff" })).join("") + p5("M42 116V150M138 116V150M422 116V150M518 116V150", "none", TX5, 3) + t5(280, 134, "To m-er trenger en vokal", { s: 15.500, v: 600 }) + t5(280, 154, "på hver side å stå på.", { s: 15.500, v: 600 }), 560, "To kuler med bokstaven M ligger på en planke mellom KO og E"), t: "Planken tåler to m-er så lenge det er en vokal i hver ende. Ta bort den ene, og en m faller av." },
          `Når et ord får en ny endelse, må du derfor se etter på nytt. Følg m-ene i verbet *å drømme*:

- å dr**ømme**: vokal på begge sider, altså to.
- jeg dr**ømte**: nå kommer det en t etter. Én.
- en dr**øm**: ordet er slutt. Én.
- dr**ømmen**: vokalen er tilbake. To igjen.`,
          { tab: [["Slutter på m", "To foran vokal", "Én foran konsonant"], ["et rom", "rommet, rommene", "romfart"], ["dum", "dumme, dummere", "dumt, dumhet"], ["en klem", "klemmen, klemmer", "klemte"], ["morsom", "morsomme", "morsomt"], ["et program", "programmet, programmer", "programleder"]], t: "Samme ord, ulik lengde" },
          `### Er vokalen lang, er det alltid én
*Lim* har lang i. Derfor heter det *limet* og *limer*, med én m, selv om det er vokal på begge sider. Slik er det også med *krem – kremen* og *time – timer*. *Strøm* har derimot kort vokal, så det blir *strømmen*. Si ordet høyt, og hør etter hver gang.`,
          { eks: "Hvor mange m-er? *Vi svøm_te i det kalde vannet og glem_te håndklærne. Etterpå kom_ de andre og klem_te oss.*", los: ["**svømte**: *å svømme*, men her kommer det en t etter. Én m.", "**glemte**: *å glemme*, men en t etter. Én m.", "**kom**: ordet er slutt. Én m.", "**klemte**: t etter. Én m.", "Her var det én m overalt. Slik er det ofte i fortid."] },
          { feil: "Mange skriver *hjemm*, *framm* og *komm*, fordi vokalen er kort og de fleste andre konsonanter da ville vært doble.", rett: "M-loven slår alltid den vanlige regelen. *Hjem, fram, kom, dum, rom*. Aldri to m-er til slutt. Men *hjemme* og *framme* har to, for der er vokalen tilbake." }
        ],
        oppg: [
          O(1, "Skriv i bestemt form: *et lam, en klem, en stamme, et program*", "lammet, klemmen, stammen, programmet", { linjer: 2 }),
          O(2, "Skriv i fortid: *å glemme, å svømme, å drømme, å stemme*", "glemte, svømte, drømte, stemte", { linjer: 2 }),
          O(3, "Hvorfor heter det *timen* med én m, men *kammen* med to?", "Fordi i-en i *time* er lang, mens a-en i *kam* er kort. Etter lang vokal er det bare én konsonant.", { linjer: 2 }),
          O(4, "Rett konvolutten på hylla, og skriv tre setninger til den som eier den. Bruk minst fire ord med *mm*.", "Det skal stå «Kommer tilbake etter den». Resten bestemmer du selv, for eksempel: Konvolutten ligger ennå på hylla i det varme rommet. Kommer du snart? Vi drømmer om å få vite hva du har gjemt i den, og alle sammen hilser.", { linjer: 5 }),
          O(5, "Lag en huskeregel om m, som et lite dikt, en tegning eller en tegneseriestripe. Den skal forklare både *kam*, *kammen* og *glemte*.", "Du vurderer selv. Sjekk at regelen virker på alle de tre ordene.", { linjer: 5 })
        ]
      },
      {
        navn: "Når dobbel blir enkel", ferd: ["s5-dobbel"], antall: [1, 1, 1, 1, 1],
        inn: [
          `M er strengest, men de andre doble konsonantene mister også en bokstav av og til. Se på disse to setningene fra hytteboka:

> Vi **kjente** at det kom snø.
> **Kjennskap** til fjellet er bra å ha.

I begge ordene ligger *kjenne*. I det ene er det blitt én n, i det andre er det fortsatt to. Hvorfor?`,
          { regel: "**Bøyd ord:** Kommer det en ny konsonant rett etter de to like, faller den ene bort.\n\nkje**nn**e – kje**n**te · try**gg** – try**g**t · vi**ll** – vi**l**t\n\n**Sammensatt ord:** Hver del beholder alt sitt. Det gjelder også foran endelser som *-het* og *-skap*, som lager et nytt ord.\n\nvi**ll**mark · tr**ygg**het · kje**nn**skap", navn: "Bøyd eller satt sammen?" },
          `Tenk på det slik: Når et ord *bøyes*, er det fortsatt ett ord som bare har skiftet klær. Da blir det trangt, og én må gå. Når to ord *settes sammen*, flytter to familier inn i samme hus, og begge tar med seg alt de eier.`,
          { tab: [["Grunnord", "Bøyd – én blir borte", "Satt sammen – begge blir"], ["spille", "spilte", "spillbrett"], ["grønn", "grønt", "grønnsak"], ["vill", "vilt", "villkatt"], ["trygg", "trygt", "trygghet"], ["snill", "snilt", "snillhet"], ["fjell", "", "fjelltur, fjellvett"], ["natt", "", "nattbord"]], t: "Spør: Er dette ett ord i nye klær, eller to som er slått sammen?" },
          { eks: "Én eller to? *fje__sko (l), he__te (l), kje__te (n), ful__t (l)*", los: ["**fjellsko**: fjell + sko. Satt sammen, altså to l-er.", "**helte**: å helle vann, i fortid. Bøyd, altså én l.", "**kjente**: å kjenne, i fortid. Bøyd, altså én n.", "**fullt**: Unntak! Se under."] },
          `### To unntak det er verdt å pugge
**Fullt** beholder begge l-ene, enda det er bøyd: *Glasset er fullt.* Slik skiller vi det fra *fult*, av *ful*, som betyr lur: *et fult triks*.

**Visste** kommer av *å vite* og har to s-er. **Viste** kommer av *å vise* og har én:

- Hun *visste* svaret. (Hun hadde det i hodet.)
- Hun *viste* svaret. (Hun holdt det opp.)

Hører du etter, er i-en kort i *visste* og lang i *viste*.`,
          { feil: "Mange tror at regelen om kort vokal alltid krever to like konsonanter, og skriver *kjennte* og *spillte*.", rett: "Etter kort vokal skal det stå *mer enn én* konsonant. I *kjente* kommer det to ulike: n og t. Det er nok til å vise at vokalen er kort." },
          { gjor: "I hytteboka mangler det en stemme. Skriv siden fra 18. februar 1967 slik **den femte ved bordet** kunne ha skrevet den. Hva så du? Hva hørte du? Hvorfor skriver du ikke navnet ditt til slutt?\n\nSkriv en hel side i skriveboka. Når du er ferdig, leser du gjennom med blyant og sjekker tre ting: at sammensatte ord er skrevet i ett, at de stumme bokstavene er på plass, og at doble konsonanter er riktige.", navn: "Din side i hytteboka" }
        ],
        oppg: [
          O(1, "Skriv ordene med *et* foran, slik: *en trygg stol, et trygt bord*\n\na) en grønn genser, et ___ skjerf b) en snill hund, et ___ barn c) en tynn is, et ___ islag", "a) grønt b) snilt c) tynt"),
          O(2, "Skriv i fortid: *å kjenne, å spille, å helle, å begynne*", "kjente, spilte, helte, begynte", { linjer: 2 }),
          O(3, "Visste eller viste?\n\na) Risten ___ dem et bilde av hjemstedet sitt.\n\nb) Ingen ___ hvem den femte var.\n\nc) Idris ___ at trykket ville stige.\n\nd) Kartet ___ en annen vei.", "a) viste b) visste c) visste d) viste"),
          O(4, "Forklar hvorfor det er to t-er i *nattog* og ikke tre, selv om det er *natt* + *tog*.", "Vi skriver aldri tre like konsonanter etter hverandre på norsk. *Natt + tog* skulle hatt tre t-er, men den ene faller bort. Det samme skjer i *busstopp* (buss + stopp).", { linjer: 3 }),
          O(5, "Lag en diktat på fem setninger for en annen elev. Den skal ha minst tre bøyde ord der en konsonant faller bort, tre sammensatte der begge blir, og ett av unntakene. Skriv fasit også.", "Du vurderer selv. For eksempel: *Vi kjente lukta av grønnsaksuppe. Det var trygt i fjellhytta. Alle begynte å spise. Etterpå lette vi i skap og skuffer. Ingen visste at spillkortene var borte.* Bøyd: kjente, trygt, begynte. Satt sammen: grønnsaksuppe, fjellhytta, spillkortene. Unntak: visste.", { linjer: 8 })
        ]
      }
    ],
    sam: ["Et nytt ord har naboer: let i setningene rundt, gjett, og bytt ut for å sjekke.", "Forstavelser (u-, mis-, gjen-, sam-) endrer betydningen, og endelser (-løs, -bar, -full) gjør ordet til noe nytt.", "I et sammensatt ord sier det siste leddet hva tingen er. Det skrives i ett når det er én ting og ett hovedtrykk.", "Foran i, y og øy skriver vi k og sk uten j. Foran de andre vokalene må j-en med.", "Stumme bokstaver har faste gjemmesteder: h foran j og v, g i -ig, d etter l, n og r, t i -et.", "Et ord slutter aldri på mm. To m-er trenger vokal på begge sider.", "Blir ordet bøyd, faller den ene av to like konsonanter bort foran en ny konsonant. Er det satt sammen, blir begge."]
  }
]];
}
