/* Mat og helse 9, kapittel 4: Påstander, reklame og makt. Rammen og fasiten står i mathelse-9.js */
{
const B9 = BOKER["mathelse-9"], { S, ROD, BLA, GRONN, GUL, ORANSJE, BRUN, GRA, PAPIR, BLEKK, LYS, SERIF, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, tegn, tavla, ruter, stolper } = B9.v;
/* Avisutklipp: overskrift, ingress og en linje under */
const avis = (navn, dato, tittel, tekst, alt, b = 560) => { const t = tittel.split("\n"), l = tekst.split("\n"), y = 70 + t.length * 40, H = y + l.length * 25 + 20; return fig(b, H, P(`M4 6L${b - 6} 2L${b - 2} ${H - 8}L${b * .7} ${H - 4}L${b * .4} ${H - 9}L6 ${H - 3}Z`, "#fbf8ef", 1.8, "#b9ad93") + TX(24, 34, navn, { s: 20, a: "start", v: 700, serif: true, f: BLEKK || "#22201c" }) + TX(b - 24, 34, dato, { s: 17, a: "end", v: 500, serif: true, f: "#5a5348" }) + strek(`M24 44H${b - 24}`, "#5a5348", 1.6) + t.map((x, i) => TX(24, 82 + i * 40, x, { s: 32, a: "start", v: 700, serif: true, f: "#22201c" })).join("") + l.map((x, i) => TX(24, y + 26 + i * 25, x, { s: 18, a: "start", v: 400, serif: true, f: "#33302a" })).join(""), alt, b); };
/* Trakta: fra visninger til kjøp */
const trakt = (l, alt) => { const M = l[0][1], B = v => Math.max(16, Math.sqrt(v / M) * 340); return fig(640, l.length * 74 + 4, l.map(([n, v, f], i) => { const y = 4 + i * 74, b = B(v), c = l[i + 1] ? B(l[i + 1][1]) : b * .9; return P(`M${rd(180 - b / 2)} ${y}H${rd(180 + b / 2)}L${rd(180 + c / 2)} ${y + 66}H${rd(180 - c / 2)}Z`, f, 2) + strek(`M${rd(180 + (b + c) / 4 + 8)} ${y + 33}H384`, S, 1.4, 'opacity=".4" stroke-dasharray="3 5"') + TX(396, y + 30, v.toLocaleString("nb-NO").replace(/ /g, " "), { s: 21, a: "start", v: 800 }) + TX(396, y + 54, n, { s: 18, a: "start", v: 500 }); }).join(""), alt, 640); };
/* Timeglasset i matkjeden */
const timeglass = () => fig(640, 330, P("M60 16H400L262 150V180L400 314H60L198 180V150Z", "#f3e7cd", 2.4) + P("M60 16H400L352 62H108Z", "#cfe0b8", 2) + P("M176 128H284L262 150V180L284 202H176L198 180V150Z", "#e9b3a4", 2) + P("M108 268H352L400 314H60Z", "#bcd6ea", 2) + TX(230, 46, "mange tusen bønder", { s: 19 }) + TX(230, 100, "meieri og fabrikk", { s: 18, v: 500 }) + TX(230, 172, "tre", { s: 22, v: 800 }) + TX(230, 240, "butikker", { s: 18, v: 500 }) + TX(230, 298, "over fem millioner kunder", { s: 19 }) + pil(410, 165, 292, 165, ROD, 2.6) + TX(424, 152, "Her er det trangest.\nTre kjeder selger ca.\n97 % av dagligvarene.", { s: 18, a: "start", v: 500 }), "Et timeglass. Øverst mange tusen bønder, nederst over fem millioner kunder, og i midten bare tre store kjeder", 640);
Object.assign(B9.v, { avis });

B9.mer = [...(B9.mer || []), () => [
{ navn: "Påstander, reklame og makt",
  laer: ["avsløre mattrender med fem spørsmål", "vurdere kosttilskudd, «detox» og «supermat»", "kjenne igjen skjult reklame, og vite hvilke regler som gjelder", "forklare hvordan algoritmer og butikker påvirker valgene våre", "bruke forbrukermakten din, og vite hvor grensene går"],
  inn: [
    `Torsdag 26. mars ligger det en avis på hver pult. Noen har snakket.`,
    { f: avis("Rossvik Avis", "Tirsdag 24. mars 2026", "Supermaten som holdt\nverftet ungt", "Kokken Severin fra Sunnmøre hadde en hemmelig\nkrydderblanding. Nå er fem av gjestene hans nesten\n90 år. – Det må være maten, sier folk i Rossvik.", "Et avisutklipp fra Rossvik Avis med overskriften Supermaten som holdt verftet ungt"), t: "Rossvik Avis, 24. mars 2026." },
    `«Severin fra *Sunnmøre*?» sier Milan. «Hvem har sagt det?»

«Ikke jeg», sier Unni. «Jeg sa at jeg ikke visste hvor han kom fra.»

Thuy teller på fingrene. Bare én av de fem er nesten 90. Unni er 76. Ingen har nevnt noen krydderblanding. Og de som spiste på Dampen og døde tidlig, har ingen intervjuet.

Dagen etter er saken delt 3000 ganger. Noen kommer på at bestemoren deres også var fra Sunnmøre. Et firma har alt laget en nettside.

I ti uker har klassen skrevet *belegg* ved siden av hver eneste linje på tavla. Nå får de se hva som skjer når ingen gjør det. Dette kapitlet handler om dem som vil at du skal tro på noe, om hva de tjener på det, og om hva du kan gjøre.`
  ],
  del: [
  { navn: "Trender, tilskudd og detox", ferd: ["mh9-trender"], antall: [1, 1, 1, 1, 1], inn: [
    `Nettsiden selger «Verftskrydder Original 14» for 249 kroner. Ine leser høyt: «Renser kroppen naturlig. Bare i dag!» Hun ser opp. «Vi vet ikke engang hva det *var*. Hvordan kan de ha originalen?»`,
    { f: F.reklame({ slagord: "Rens kroppen på 7 dager!", vare: "juice", merke: "Original 14", pris: 249, slag: "post", triks: ["hast", "kjent", "sunn", "skjult"], liten: "Ikke godkjent som medisin.", vis: true }), t: "Den samme siden selger også «Original 14 Juice». Fire triks på ett bilde." },
    `Hvert år kommer det nye mattrender: sellerijuice, kollagen, proteinpudding, faste. Noe er godt, noe er unødvendig, og noe er direkte farlig. Du trenger ikke være ekspert for å avsløre det meste. Du trenger fem spørsmål.`,
    { regel: "1. **Hva** påstås, helt nøyaktig?\n2. **Hvem** tjener på at jeg tror det?\n3. Finnes det gode **studier**, med mange mennesker?\n4. Hva sier **helsemyndighetene**?\n5. **Trenger** jeg det?", navn: "De fem spørsmålene" },
    { eks: "Bruk spørsmålene på «Original 14 renser kroppen naturlig».", los: ["**Hva?** Det står ikke hvilket stoff som blir borte, eller hvordan noen har målt det. Påstanden er så uklar at den ikke kan undersøkes.", "**Hvem tjener?** Firmaet, 249 kroner per glass.", "**Studier?** Ingen er nevnt. Annonsen bruker et ansikt og et hastverk i stedet.", "**Myndighetene?** Lever og nyrer renser blodet ditt hele døgnet, gratis. Forskere har ikke funnet at detox-kurer fjerner giftstoffer.", "**Trenger jeg det?** Nei. Trenger du krydder, koster et glass spisskummen tjue kroner."] },
    `### Supermat

**Supermat** er et ord fra reklamen, ikke fra forskningen. Hvem som helst kan bruke det om hva som helst. Chiafrø og quinoa er helt fin mat, men se på tallene:`,
    { tab: [["Per 100 g", "Fra langt unna", "Herfra"], ["Omega-3", "chiafrø 19 g", "linfrø 23 g"], ["Fiber", "chiafrø 41 g", "linfrø 27 g"], ["Protein", "quinoa 14 g", "havregryn 14 g"], ["Pris (tenkt)", "10–20 kr", "2–5 kr"]], t: "Knus linfrøene. Hele frø går ofte rett gjennom kroppen." },
    `### Protein overalt

«Protein» på pakka selger, også på mat som har mye fra før. Ungdom som spiser variert, får nok, også når de trener mye. En proteinbar er en dyr matbit, ikke et krav. En brødskive med ost og et glass melk gjør samme nytte etter treningen.`,
    { f: stolper([["gulost", 27, "#f0d36b"], ["laks", 20, "#e9a08c"], ["egg", 13, "#f3e3b0"], ["grovt brød", 9, "#c49a66"], ["kokte linser", 8, "#8a6a3f"]], "Protein i 100 gram mat: gulost 27, laks 20, egg 13, grovt brød 9 og kokte linser 8 gram", { enhet: "g protein per 100 g" }), t: "Vanlig mat, uten «protein» på pakka." },
    `### Kosttilskudd

**Kosttilskudd** er tabletter, pulver eller olje med næringsstoffer. Mange tror at noen har godkjent dem før de selges. Det stemmer ikke. Det er produsenten selv som har ansvaret. I 2019 testet norske forskere 93 produkter fra nettbutikker. De valgte de mest risikable, som lovet energi, muskler eller mindre fett. 21 av de 93 hadde dopingmidler, legemidler eller ulovlig mye koffein i seg.

Vitamin D om vinteren eller jern etter råd fra legen er noe annet. Da vet du hva du mangler, og hva du tar.

### «Naturlig»

Hvit fluesopp er helt naturlig. Et E-nummer betyr på sin side ikke at noe er farlig, men at stoffet er vurdert og godkjent. E 300 er vitamin C. All mat består dessuten av kjemiske stoffer, så «uten kjemikalier» er en umulig påstand. Spør hva stoffet gjør og hvor mye det er av det, ikke bare hvor det kommer fra.

### Dietter og kropper

En diett som stryker hele matgrupper, gjør det vanskelig å få i seg nok av alt, særlig når man vokser. Glutenfritt er livsviktig for den som har cøliaki, men ikke sunnere for andre. Den som lover deg en ny kropp på kort tid, selger en drøm. Kropper er forskjellige, og de er ikke prosjekter som må fikses. Blir mat eller kropp noe du tenker på hele tida, så snakk med en voksen du stoler på, helsesykepleier eller Alarmtelefonen 116 111.

### Samtidig er ikke det samme som årsak

«Fem gjester er nesten 90. Det må være maten.» Setningen har to feil. Den ser bare på dem som er igjen, og glemmer alle som ikke ble gamle. Og den blander sammen **sammenheng** og **årsak**. Skal man vite om noe virker, må man trekke lodd: Halvparten får stoffet, halvparten får et liksomprodukt (**placebo**), og ingen vet hvem som har fått hva. Det er blindtesten fra kapittel 2, bare mye større.`,
    { visste: "Under andre verdenskrig ville det amerikanske flyvåpenet vite hvor flyene burde ha ekstra panser. Flyene som kom hjem, hadde flest kulehull i vingene. Statistikeren Abraham Wald pekte på stedene uten hull. Fly som ble truffet der, kom ikke hjem." },
    `### Fem løfter, undersøkt

De fem spørsmålene virker på det meste. Her er fem trender du kan møte, og det som er igjen når spørsmålene er stilt.`,
    { tab: [["Trenden", "Løftet", "Det vi vet"], ["aktivt kull i mat", "renser kroppen", "kan binde medisiner, så de ikke virker"], ["kollagenpulver", "glatt hud", "brytes ned som annet protein, svake studier"], ["eplecidereddik", "gir energi", "ikke vist, og syren kan skade tennene"], ["blåtangpulver", "bedre stoffskifte", "kan gi altfor mye jod"], ["proteinpudding", "større muskler", "treningen bygger, vanlig mat holder"]], t: "Eddik er forresten utmerket. I dressingen." },
    { snakk: "Har noen i klassen prøvd en mattrend? Fortell om den uten å gjøre narr av noen. Hva lovet den, hvem tjente på den, og hva ble igjen da den var over?" },
    { f: F.oppskrift({ tittel: "Kald havrekrem med bær", porsjoner: 2, tid: "10 min + 1 time kaldt", bilde: F.mat("yoghurt", { alt: "Yoghurt" }), ting: [[2, "dl", "yoghurt naturell, gjerne gresk"], [1, "dl", "melk"], [1, "dl", "havregryn"], [1, "", "moden banan"], [1, "ts", "kakao"], [1, "dl", "bær"]], utstyr: ["bolle", "gaffel", "to glass"], steg: ["Mos bananen med en gaffel til den er jevn.", "Rør inn yoghurt, melk, havregryn og kakao.", "Fordel i to glass, og sett dem kaldt i minst en time.", "Legg bærene på toppen rett før dere spiser."], tips: "Uten melk: soyayoghurt og havredrikk. Havregrynene suger vann og tykner kremen, akkurat som stivelse i en saus, bare langsomt og kaldt." }), t: "En «proteinpudding» du kan røre sammen selv." },
    `**Slik vet du at den er ferdig:** Skjea lager et spor som blir stående. Trender kan også være gode. Surdeig, kimchi, havremelk og bålmat fikk fart på den måten. Prøv det som virker godt, og la det som krever at du skal føle deg dårlig først, ligge.`
  ], oppg: [
    { grad: 1, sp: "Hvilket av de fem spørsmålene avslører påstanden raskest?\n\na) «Leger hater dette trikset!»\n\nb) «Pulveret alle snakker om.»\n\nc) «Gir mer energi.»", svar: "For eksempel: a) Hva påstås? (Det står ingenting.) b) Trenger jeg det? eller Hvem tjener? c) Hva påstås? «Energi» kan bety kalorier, og det gir et eple også." },
    { grad: 2, sp: "Et pulver koster 300 kr og gir 20 porsjoner med 20 g protein. Gulost koster 120 kr per kg og har 27 g protein per 100 g. Hva koster 20 g protein fra hver?", svar: "Pulveret: 300 : 20 = 15 kr. Osten: 20 : 27 · 100 ≈ 74 g, som koster 0,074 · 120 ≈ 8,90 kr. (Tenkte priser.)" },
    { grad: 3, sp: "Hvor stor del av de 93 produktene fra 2019 hadde ulovlig innhold? Hvorfor er det galt å si at det gjelder «alle kosttilskudd i Norge»?", svar: "21 : 93 ≈ 23 prosent. Forskerne valgte de mest risikable produktene fra nettbutikker, ikke et tilfeldig utvalg. Tallet kan bare si noe om slike." },
    { grad: 4, sp: "«Ni av ti som brukte Original 14 i en måned, følte seg bedre.» Finn tre grunner til at tallet kan være sant uten at krydderet virker.", svar: "For eksempel: De ventet å bli bedre (placebo). De som ikke likte det, sluttet og ble ikke spurt. Folk kjøper gjerne slikt når de er slitne, og da blir de fleste bedre av seg selv. Kanskje spurte de bare ti personer." },
    { grad: 4, sp: "Hvorfor gjorde historien om flyene Abraham Wald berømt, og hva har den med avisoverskriften om verftet å gjøre?", svar: "Han så at de som manglet, var de viktigste. Hullene viste hvor et fly kunne bli truffet og likevel komme hjem. Avisa gjør samme feil: De ser på de fem som er gamle, og glemmer de gjestene som ikke lever." },
    { grad: 5, sp: "Lag et forsøk som kunne vist om «Original 14» gir bedre søvn. Beskriv gruppene, hva de får, hva du måler, hvor lenge det varer, og hva som kan gå galt.", svar: "For eksempel: 200 frivillige voksne trekker lodd. Halvparten får krydderet og halvparten en blanding som ser lik ut. Verken de eller den som måler, vet hvem som fikk hva. Søvn måles likt i fire uker. Problemer: folk slutter, noen gjetter hva de har fått, og sesong eller stress kan virke inn." }
  ] },

  { navn: "Den du følger", ferd: ["mh9-medier"], antall: [1, 1, 1, 1, 1], inn: [
    `I påskeferien får Milan en melding fra Thuy.`,
    { f: F.chat([["Thuy", "Har du sett Kokkefjes? Han lager nr. 14!!"], ["Milan", "HVA. Med flesk og rømme??"], ["Thuy", "«Sunnmøringens hemmelighet». Rabattkode STREK15"], ["Milan", "Står det at det er reklame"], ["Thuy", "Nederst. «Takk til @original14». Bittelite"], ["Milan", "Da er det jo ikke merket"]]) },
    `Før kom reklamen i pausen på TV. Nå kommer den midt i en video fra noen du liker, og det er hele poenget. Vi hører mer på folk vi føler at vi kjenner. En **påvirker** (influenser) lever av det båndet.

### Når er noe reklame?

Det er reklame når noen får noe igjen for å vise det fram: penger, rabatt, reiser eller gratis varer. Da må det merkes slik at du ser det **med en gang**. «Reklame» og «annonse» er tydelige ord. «Sponset», «i samarbeid med» og «gave» er for uklare, sier **Forbrukertilsynet**, som passer på at reklame følger loven.`,
    { rad: [{ f: F.reklame({ slagord: "Kvelden er reddet!", vare: "chips", merke: "Knasko", slag: "video", triks: ["kjent"], liten: "takk til @knasko" }), t: "Ikke lov: En takk i liten skrift er ikke merking." }, { f: F.reklame({ slagord: "Kvelden er reddet!", vare: "chips", merke: "Knasko", slag: "video", triks: ["kjent"], liten: "REKLAME for Knasko" }), t: "Tydeligere. Men se tabellen under: Chips er usunn mat." }] },
    { tab: [["Regelen", "Gjelder"], ["Skjult reklame er forbudt", "alle medier"], ["Reklame for usunn mat kan ikke rettes mot barn", "alle under 18 år, fra 25. oktober 2025"], ["Energidrikk kan ikke selges til barn", "under 16 år, fra 1. januar 2026"], ["Reklame kan ikke be barn direkte om å kjøpe", "alle under 18 år"]], t: "Usunn mat er blant annet godteri, brus, snacks og is. Det er fortsatt lov å selge det." },
    `Både påvirkeren og firmaet har ansvaret. Ser du skjult reklame, kan du tipse Forbrukertilsynet. Gjelder det reklame for usunn mat rettet mot barn, er det Helsedirektoratet.

Ikke alle er enige om forbudet fra 2025. Noen mener at foreldre og unge bør få bestemme selv, og at grensene er uklare. Andre mener at det er urettferdig å la firmaer med store budsjetter konkurrere om oppmerksomheten til barn.

### Hvorfor virker det?

En **algoritme** er reglene som bestemmer hva du får se i en app. Den måler hva du stopper ved, og viser deg mer av det. Ser du én brusvideo ferdig, får du fem til. Etter hvert virker det som om «alle» drikker akkurat den. Firmaet på sin side måler hvert ledd:`,
    { f: trakt([["så videoen", 5000, "#cfe0f0"], ["klikket på lenken", 400, "#8fb8dc"], ["kjøpte", 80, "#3b78b5"]], "En trakt der 5000 så videoen, 400 klikket på lenken og 80 kjøpte varen"), t: "En tenkt kampanje." },
    { eks: "Kampanjen kostet 6000 kroner, og firmaet tjener 95 kroner på hvert salg. Hvor mange prosent av dem som så videoen, kjøpte noe? Lønte det seg?", los: ["Andelen som kjøpte: $80:5000=0,016$, altså 1,6 prosent.", "Fortjenesten ble $80\\cdot 95=7600$ kr.", "$7600-6000=1600$ kr i pluss.", "Over 98 av 100 kjøpte ingenting, og likevel lønte det seg. Derfor trenger ikke reklamen å virke på *alle*. Den trenger ikke engang å virke på deg."] },
    `### Hva handler reklamen om?

Matreklame handler sjelden om mat. Den handler om vennskap, humor, sommer og å høre til. **Merkevarebygging** er å gi folk gode følelser for et merke over lang tid. Et brusfirma som rydder en strand for plast på film, gjør kanskje en god ting. Men målet er at du skal like brusen.

Butikken er også et medium. Se på tegningen, og finn ut hvor maten med best fortjeneste står.`,
    { f: F.bilde("butikken", { navn: true }), t: "Melk innerst, godteri ved kassa og kjente merker i øyehøyde. Ingenting av det er tilfeldig." },
    { regel: "**Hvem betaler** for dette? Hvilken **følelse** vil de gi meg? Hva sier de **ikke**?", navn: "Tre spørsmål til enhver reklame" },
    `Kokkefjes sa ikke at han aldri hadde smakt retten, at ingen vet hvordan den ble laget, eller at det er flesk i den bare fordi det ser bra ut på film. Maten i reklamen er ofte pyntet, lyssatt og umulig å spise. Isen kan være potetmos.

Thuy skriver under videoen: «Hei! Vi er klassen som leter etter retten. Det er ikke flesk i den, og vi vet ikke hva den heter eller hvor kokken kom fra. Er dette reklame?»

Kommentaren blir slettet etter tre minutter. Milan har tatt skjermbilde.`
  ], oppg: [
    { grad: 1, sp: "Reklame eller ikke?\n\na) En spiller viser energidrikken hen har fått gratis.\n\nb) En journalist tester ti slags pizza og sier hvilken som er dårligst.\n\nc) En venn sier at kantina har god suppe.", svar: "a) Reklame (hen har fått noe igjen). b) Ikke reklame. c) Ikke reklame." },
    { grad: 2, sp: "20 000 ser en video, 900 klikker, og 135 kjøper. Hvor mange prosent av dem som klikket, kjøpte? Hvor mange prosent av dem som så?", svar: "135 : 900 = 15 prosent av dem som klikket. 135 : 20 000 = 0,675 prosent av dem som så." },
    { grad: 3, sp: "Skriv om merkingen til Kokkefjes så den følger reglene. Hvor i videoen skal den stå, og når?", svar: "For eksempel «REKLAME for Original 14» med store, tydelige bokstaver fra første sekund, og gjerne sagt høyt. Ikke nederst i liten skrift eller bak «les mer»." },
    { grad: 4, sp: "«Ni av ti ungdommer velger Sprutt!» Skriv to undersøkelser som begge ville gitt dette tallet, én ærlig og én som lurer.", svar: "Ærlig: 1000 tilfeldig valgte ungdommer smaker fem slags brus blindt, og 900 velger Sprutt. Lurer: Ti ungdommer på Sprutts egen fest får velge mellom Sprutt og lunkent vann, og ni tar Sprutt." },
    { grad: 4, sp: "Regelen fra 2025 gjelder reklame *rettet mot* barn. Finn en reklame som er vanskelig å plassere, og argumenter for begge sider.", svar: "For eksempel godterireklame i en serie som både voksne og barn ser, eller et brusmerke på drakta til et fotballag. For: Mange barn ser det, og figurene er morsomme. Mot: Den er vist sent, og de fleste som ser på, er voksne." },
    { grad: 5, sp: "Kokkefjes slettet spørsmålet fra Thuy. Skriv et tips til Forbrukertilsynet på høyst 80 ord. Ta med hva, hvem, når og hvorfor, og la være å skrive noe du ikke kan belegge.", svar: "For eksempel: «Den 31. mars la profilen Kokkefjes ut en video om Original 14 med rabattkoden STREK15. Eneste merking er «Takk til @original14» i liten skrift nederst. Vi mener at det er reklame som ikke er tydelig merket. Skjermbilde er lagt ved. Vi vet ikke om han har fått betalt.»" }
  ] },
  { navn: "Makten i handlekurven", ferd: ["mh9-forbrukermakt"], antall: [1, 1, 1, 1, 1], inn: [
    `Unni leste avisa og ble så sint at hun gikk på loftet. Der sto klippboka hennes. Hun var tillitsvalgt på kontoret i 1977.`,
    { f: B9.v.avis("Rossvik Avis", "Fredag 11. november 1977", "«Streken» er tilbake", "I fem uker har 20 av de 50 faste torsdagsgjestene spist\nmatpakke utenfor Kafé Dampen. I går ga eieren seg.\n– Vi vil ha nummer fjorten, sto det på plakaten.\n– Jeg tjener jo nesten ikke noe på den, sier Ågot Brekke.", "Et avisutklipp fra 11. november 1977 med overskriften Streken er tilbake"), t: "Fra klippboka til Unni." },
    `Eieren, Ågot Brekke, hadde strøket retten i slutten av september. Kokken brukte halve torsdagen på den, og hun tjente mer på kjøttkakene. Arbeiderne skrev under på et brev. Så tok de med matpakke og satte seg på trappa utenfor.

«Vi sang også», sier Arnfinn. «Det var ikke pent.»

Det heter **forbrukermakt** når valgene til kundene endrer det som selges.`,
    { eks: "20 av de 50 faste torsdagsgjestene boikottet kafeen. I 1977 kostet nummer 14 sju kroner. Hvor stor del av gjestene var det, og hvor mye mindre solgte kafeen for på fem torsdager?", los: ["Andelen er $20:50=0,4$, altså 40 prosent.", "På én torsdag: $20\\cdot 7=140$ kroner.", "På fem: $5\\cdot 140=700$ kroner i salg.", "Merk at det er *salg*, ikke fortjeneste. Ågot slapp også å kjøpe inn råvarene, så hun tapte mindre enn 700 kroner. Men når to av fem gjester sitter på trappa, legger alle merke til det."] },
    `### Slik virker det

Hver gang noe piper i kassa, får butikken vite hva folk vil ha. **Etterspørsel** er hvor mye kundene vil kjøpe. Selger en vare dårlig, forsvinner den fra **utvalget**.`,
    { f: F.bilde("makt", { navn: true }), t: "Signalene går i ring. Kunden kan også si fra direkte." },
    `**Et ekte eksempel:** I 2011 startet organisasjoner en kampanje mot palmeolje i norsk mat, fordi regnskog ble hogd for å dyrke den. Folk skrev til produsentene og valgte andre varer. På ett år falt bruken med omtrent to tredeler.`,
    { f: stolper([["2011", 100, "#e0a63f"], ["2012", 34, "#8fbf7a"]], "Palmeolje i norsk mat: 100 i 2011 og 34 i 2012", { enhet: "palmeolje i mat i Norge, 2011 = 100", maks: 115, h: 40 }), t: "En indeks: Alle tallene er sammenlignet med 2011." },
    `### Seks verktøy

1. **Kjøp** det du vil ha mer av.
2. **La være** å kjøpe, og si hvorfor. Det heter boikott.
3. **Spør** i butikken eller på nett: *Hvor kommer den fra? Hva er i den?*
4. **Klag** når noe er feil. Det heter å reklamere, og det er en rett du har.
5. **Tips** tilsynet når regler blir brutt.
6. **Gå sammen.** Én melding er en melding. Hundre meldinger er et møte på hovedkontoret.

En klage virker best når den er kort, vennlig og konkret: *Hei! Jeg kjøpte havregryn hos dere tirsdag, og posen hadde hull. Jeg legger ved bilde av posen og kvitteringen, og vil gjerne ha en ny pose eller pengene tilbake. Hilsen Kim.*

### Hva merkene svarer på

Et **merke** hjelper når du ikke har tid til å lese alt. Men hvert merke svarer bare på *ett* spørsmål. Godteri kan være økologisk, og mat med Nøkkelhull kan være fløyet hit.`,
    { rad: [["nokkelhull", "Nøkkelhullet: mindre salt, sukker og mettet fett enn lignende varer"], ["okologisk", "Ø-merket: dyrket etter reglene for økologisk mat"], ["rettferdig", "Rettferdig handel: krav til pris og arbeid"], ["fiske", "Bærekraftig fiske: ikke fisket for hardt"]].map(([m, t]) => ({ f: F.merke(m, { b: 110 }), t })), t: "Fire merker, fire ulike spørsmål. Tegningene er forenklet." },
    `**Grønnvasking** er når noen får varen til å virke mer miljøvennlig enn den er, med grønne farger, blader og ord som «klimasmart». Spør etter tallet.

### Prisen per kilo

Butikken må vise **enhetsprisen**, altså pris per kilo eller liter. Den er det raskeste verktøyet du har.`,
    { rad: [{ f: F.prislapp({ navn: "Havregryn A", pris: 19.9, mengde: "750 g", enhetspris: "26,53 kr per kg" }) }, { f: F.prislapp({ navn: "Havregryn B", pris: 24.9, mengde: "1,2 kg", enhetspris: "20,75 kr per kg" }) }], t: "B er dyrest i kassa og billigst per kilo. Men ikke hvis halve posen blir kastet." },
    `### Hvor går grensene?

Ikke alle har råd til å velge det dyreste. Noen ganger finnes det ikke noe valg i hylla. Og i midten av matkjeden er det trangt:`,
    { f: timeglass(), t: "Omtrentlige tall for Norge i 2025." },
    `Når tre kjeder selger nesten alt, bestemmer innkjøpssjefene deres mye av det du kan velge *mellom*. Derfor holder det ikke at hver enkelt velger «riktig». En **lov** gjelder alle på en gang. Da slipper også den som vil gjøre det bedre, å konkurrere mot en som gjør det billigere. Forbudet mot reklame for usunn mat rettet mot barn er et eksempel.

Hvem har mest ansvar: kunden, butikken, produsenten eller politikerne? Folk er uenige, og svaret kan være ulikt fra sak til sak.`,
    { snakk: "Tegn en sirkel hver. Del den i fire etter hvor stort ansvar dere mener kunden, butikken, produsenten og politikerne har for at det finnes sunn mat i kantina. Sammenlign, og forklar det største stykket." },
    { f: F.oppskrift({ tittel: "Halvgrove rundstykker til matpakka", porsjoner: 14, enhet: "rundstykker", tid: "2 timer", ovn: "225 grader", bilde: F.rett("brod", { alt: "Nybakt brød" }), ting: [[5, "dl", "lunkent vann"], [25, "g", "fersk gjær"], [2, "ss", "rapsolje"], [1, "ts", "salt"], [5, "dl", "sammalt hvetemel, grovt"], [8, "dl", "hvetemel"]], utstyr: ["stor bolle", "stekebrett med bakepapir"], steg: ["Rør gjæren ut i vannet. Vannet skal være 37 grader, omtrent som huden din.", "Ha i olje, salt og det grove melet. Rør inn hvetemelet litt etter litt.", "Elt i 8–10 minutter, til deigen er smidig og slipper bollen.", "Dekk til, og la den heve i 45 minutter, til den er dobbelt så stor.", "Del i 14 emner. Rull dem runde, og la dem heve på brettet i 30 minutter.", "Stek midt i ovnen i 12–15 minutter."], tips: "Frys dem samme dag. Ta ut ett om kvelden, så er det ferskt til matpausen." }), t: "Med tenkte priser: ca. 2 kr stykket hjemme, 9 kr i butikken." },
    `**Slik vet du at de er ferdige:** Det høres hult ut når du banker under. **Regn selv:** 755 gram mel, og 275 av dem er sammalt. Det er 36 prosent, og mellom 26 og 50 kalles halvgrovt. Vil du skrive «ekstra grovt» på posen, må det være over 75.`
  ], oppg: [
    { grad: 1, sp: "Hvilket verktøy passer best?\n\na) Yoghurten du kjøpte, er muggen før datoen.\n\nb) Du ser en skjult reklame.\n\nc) Du vil at kantina skal ha mer grønt.", svar: "a) Klage (reklamere) i butikken. b) Tipse Forbrukertilsynet. c) Gå sammen med andre og komme med et forslag." },
    { grad: 2, sp: "Finn enhetsprisen, og velg den som lønner seg:\n\na) 400 g kikerter på boks til 12 kr\n\nb) 500 g tørre kikerter til 20 kr\n\nHusk at 240 g i boksen er kikerter, resten er vann, og at tørre kikerter blir omtrent dobbelt så tunge når de kokes.", svar: "a) 12 kr for 240 g kikerter er 50 kr per kg. b) 500 g blir ca. 1000 g kokte, så 20 kr per kg. De tørre er billigst, men krever tid og planlegging." },
    { grad: 3, sp: "Forklar hvorfor en vare kan ha alle fire merkene i figuren over og likevel ikke svare på om *dyrene* har hatt det bra.", svar: "Hvert merke svarer på sitt eget spørsmål. Næring, dyrkingsmåte, betaling og fiske sier ikke direkte hvordan dyra har det. (Økologisk har noen krav til dyrehold, men det er ikke hovedsaken.) Man må se etter et eget merke eller spørre." },
    { grad: 4, sp: "Et firma skriver «30 % grønnere enn før» på flaska. Skriv tre spørsmål til firmaet, og si hva slags svar som ville overbevist deg.", svar: "Hva er målt (utslipp, plast, vann)? Sammenlignet med hvilket år og hvilken flaske? Hvem har kontrollert det? Et overbevisende svar har tall for før og nå, og en uavhengig kontroll." },
    { grad: 4, sp: "Ågot Brekke hadde en grunn til å stryke retten. Skriv hennes side av saken med fire setninger, og foreslå en løsning som ville gjort begge parter fornøyde.", svar: "For eksempel: Retten tok kokken halve torsdagen og ga lite igjen. Hun måtte betale lønn og husleie, og kjøttkakene ga mer. Løsninger: heve prisen fra 7 til 8 kroner, lage delene dagen før, eller servere den annenhver uke." },
    { grad: 5, sp: "Hvorfor lyktes 20 arbeidere i 1977, når det ofte er vanskelig å få en stor matkjede til å endre noe i dag? Bruk ordene *andel*, *etterspørsel* og *utvalg*.", svar: "De 20 var en stor andel (40 %) av de faste gjestene på én liten kafé, og eieren så hvem de var. Etterspørselen falt synlig med en gang. En kjede har millioner av kunder, så 20 merkes ikke, og med få kjeder er det lite utvalg å gå til i stedet. Derfor trengs mange kunder, organisasjoner, medier eller lover." }
  ] },

  { navn: "Test deg selv", inn: [
    `En god vurdering er ikke det samme som å være imot alt. Den som sier «alt er løgn», blir like lett å lure som den som tror på alt. Her er et eksempel på en vurdering som gir varen ros for det den fortjener ros for, og ikke mer.`,
    { eks: "«**ORKEN Müsli.** *Naturens egen energi!* Med ekte honning. Kilde til fiber. 59 kr for 350 g.» På baksiden: havregryn 52 %, sukker, honning, rosiner, palmeolje, salt. Sukkerarter 24 g, fiber 6 g per 100 g. Vurder pakka.", navn: "Mønstersvar: å vurdere en vare", los: ["**Hva er sant?** Den har havregryn og fiber. 6 g fiber per 100 g er nok til å skrive «kilde til fiber» (grensen er 3 g).", "**Hva er bare ord?** «Naturens egen energi» kan ikke måles. All mat gir energi. «Ekte» honning er fortsatt sukker.", "**Hva sier de ikke?** At nesten en firedel er sukkerarter. Det står på baksiden, ikke på forsiden.", "**Hva koster det?** $59:0,35\\approx 169$ kr per kg. Havregryn koster rundt 21 kr per kg i eksemplet foran.", "**Dommen:** Helt grei på toppen av yoghurten i ny og ne. Vil du ha frokost hver dag, er havregryn, rosiner og nøtter i en boks billigere, og du bestemmer selv hvor søtt det skal være."] },
    `### Avisa retter

Torsdag 9. april får klassen en telefon. Det er journalisten i Rossvik Avis. Hun har fått et brev fra 9B, med kopi av hele tavla og én setning understreket: *Vi vet ikke hvor han kom fra. Ikke dere heller.*

«Hvor hadde dere det fra?» spør Kristin.

Det blir stille i den andre enden. «En på butikken sa at han snakket litt sunnmørsk», sier journalisten. «Så kom det en kommentar på nettet om at han var *derfra*. Og så ble det bare … sånn.»`,
    { f: fig(640, 150, [["«litt rart\nå høre på»", "#eef3e6"], ["«nesten som\nsunnmørsk»", "#e3ecd2"], ["«fra\nSunnmøre»", "#f6e6b8"], ["«Severin fra\nSunnmøre»", "#efc9a4"]].map(([t, f], i) => { const x = 4 + i * 162; return R(x, 18, 142, 92, f, 10, 2) + TX(x + 71, 58, t, { s: 18, v: 600 }) + (i < 3 ? pil(x + 143, 64, x + 161, 64, S, 2.6) : ""); }).join("") + TX(75, 138, "gjest, 1970", { s: 17, v: 500 }) + TX(565, 138, "avis, 2026", { s: 17, v: 500 }), "Fire ruter i rekke viser hvordan en setning endrer seg: Litt rart å høre på, nesten som sunnmørsk, fra Sunnmøre, Severin fra Sunnmøre"), t: "Slik blir et rykte til en opplysning. Ingen av dem løy." },
    `«Hvem sa at det var rart å høre på?» spør Ine.

«Det var vel meg», sier Bjarne. «Han hadde en måte å si *r* på. Jeg hadde hørt den før, et sted, men ikke her hjemme. Jeg kom aldri på hvor.»

Dagen etter står det en liten notis på side 11: *Vi beklager. Opplysningene om kokkens bakgrunn var ikke bekreftet.* Saken om supermat er delt 3000 ganger. Rettelsen blir delt fire.

«Det er alltid sånn», sier Thuy. «Feilen er morsommere enn rettelsen.»

Det har hun rett i. Forskere som har undersøkt nyheter på sosiale medier, har funnet at usanne historier ofte sprer seg både raskere og lenger enn de sanne. De er mer overraskende, og vi deler det som overrasker. Derfor er det klokt å vente litt med å dele noe når det gjør deg svært glad eller svært sint. Det er akkurat da vi leser dårligst.

Kristin tar av seg brillene. «Da får vi finne noe som er *enda* morsommere, og som er sant.»

Unni har én ting til fra loftet. Den lå under klippboka, i en eske det sto ÅGOT på: en tykk, grønn bok med linjer og tall. **Vareboka.** Der står alt kafeen kjøpte inn, uke for uke, fra 1974 til 1979.

«Kjøtt, poteter, kaffe», leser Milan og blar. «Kan vi bruke dette til noe?»

Det kan de. Men først må de lære å lese hva en matvare egentlig koster, og hvem som betaler.`
  ], oppg: [
    { grad: 1, sp: "Hva heter det?\n\na) Reglene som velger hva du får se i en app.\n\nb) Å virke mer miljøvennlig enn man er.\n\nc) Hvor mye kundene vil kjøpe.\n\nd) De som reklamen er laget for å nå.", svar: "a) Algoritme. b) Grønnvasking. c) Etterspørsel. d) Målgruppe." },
    { grad: 2, sp: "«1 av 3 merket bedring», skriver én annonse. «67 % merket ingen forskjell», skriver en avis. Kan begge ha rett? Forklar.", svar: "Ja. Hvis én av tre (33 %) merket bedring, gjorde to av tre (67 %) det ikke. Det er samme resultat sagt på to måter." },
    { grad: 3, sp: "Lag en ærlig forside til ORKEN Müsli. Den skal fortsatt få folk til å ville kjøpe den.", svar: "For eksempel: «Søt og sprø havremüsli med honning og rosiner. 6 g fiber og 24 g sukker per 100 g. God på yoghurt.»" },
    { grad: 3, sp: "Se på figuren med de fire rutene. Hva blir lagt til i hvert steg, og i hvilket steg burde noen ha stilt et spørsmål?", svar: "«Rart» blir til en sammenligning, sammenligningen til et sted, og stedet får et navn. Det viktigste spørsmålet hører til mellom steg to og tre: Vet du at han kom derfra, eller bare at det *lignet*?" },
    { grad: 4, sp: "En rettelse når 4 delinger mens feilen når 3000. Foreslå to regler for klassens nettprat som ville gjort det vanskeligere å spre feil. Finn også én ulempe ved hver regel.", svar: "For eksempel: «Skriv kilden når du deler» (ulempe: færre orker å dele, også det som er sant). «Vent en time før du deler noe som gjør deg sint» (ulempe: viktige advarsler kommer senere fram)." },
    { grad: 4, sp: "Klassen vil ha grovere brød i kantina. Lag en plan med fire steg: hva dere må vite, hvem dere må snakke med, hva dere foreslår, og hvordan dere måler om det virket.", svar: "For eksempel: 1. Spør 50 elever og regn ut hva grovere brød koster. 2. Møt den som driver kantina, og elevrådet. 3. Foreslå to uker der halvparten av rundstykkene er grove, til samme pris. 4. Tell hvor mange som blir solgt av hver, og hva som kastes." },
    { grad: 5, sp: "Bjarne har hørt *r*-en til kokken før, «men ikke her hjemme». Han var sjømann i 30 år. Hva kan klassen slutte av dette, og hva kan de ikke slutte? Hva ville du spurt Bjarne om?", svar: "Det er mulig at kokken hadde et annet morsmål enn norsk, og at Bjarne har hørt det i en havn. Det kan ikke slås fast, for Bjarne husker ikke hvor, og mange dialekter har spesielle r-er. Spør: Hvilke havner var du mest i? Kan du ligne på lyden? Var det flere ord som skilte seg ut?" }
  ] }
  ],
  sam: ["Bruk fem spørsmål på en mattrend: Hva, hvem tjener, hvilke studier, hva sier myndighetene, trenger jeg det?", "Lever og nyrer renser kroppen. «Detox» og «supermat» er ord fra reklamen.", "Kosttilskudd blir ikke godkjent før de selges. Produsenten har ansvaret.", "Det er reklame når noen får noe igjen for det. Den skal merkes tydelig, og skjult reklame er forbudt.", "Siden 25. oktober 2025 er det forbudt å rette reklame for usunn mat mot barn under 18 år.", "Kundene påvirker utvalget ved å kjøpe, la være, spørre, klage, tipse og gå sammen. Lover endrer det for alle på en gang.", "Et merke svarer bare på ett spørsmål. Enhetsprisen viser hva maten egentlig koster."] }
]];
}
