/* Musikk 8, kapittel 4: lytte og forstå. Hjelperne ligger i musikk-8.js. */
{
const { S, NATT, PAPIR, GUL, ROD, BLA, GRONN, ORA, LILLA, GRA, P, C, E, R, G, TX, strek, fig, seri, inn, instr, rommet, sofa, UG, akkL, under, sang, O, to, stabel, tomme, skjema, ark, SKRIFT } = BOKER["musikk-8"].v();
// Styrken gjennom en låt: [navn, takter, styrke 1–5]. Tida går bortover
const styrke = (deler, { b = 640, h = 220, alt, navn = 1, fra, slutt } = {}) => { const sum = deler.reduce((a, d) => a + d[1], 0), x0 = 44, W = b - x0 - 10, bunn = h - 42, Y = s => bunn - s * (bunn - 16) / 5.4; let x = x0; const FA = ["#b9c3d6", "#8fb0d8", "#7fb893", "#e2b45a", "#d9805f"]; let d = "", u = "";
  deler.forEach(([n, t, s], i) => { const w = t / sum * W, y = Y(s), y0 = i ? Y(deler[i - 1][2]) : Y(.4); d += (i ? "" : `M${rd(x)} ${rd(y0)}`) + `C${rd(x + Math.min(9, w / 3))} ${rd(y0)} ${rd(x + Math.min(9, w / 3))} ${rd(y)} ${rd(x + Math.min(18, w / 2))} ${rd(y)}L${rd(x + w)} ${rd(y)}`; u += `<rect x="${rd(x)}" y="${rd(y)}" width="${rd(w)}" height="${rd(bunn - y)}" fill="${FA[Math.max(0, Math.min(4, Math.round(s) - 1))]}" opacity=".45"/>` + (i ? strek(`M${rd(x)} 12V${bunn}`, "#aab2c2", 1, 'stroke-dasharray="3 5"') : "") + (navn ? TX(x + w / 2, bunn + 24, n, { s: 17, f: "var(--ink)", v: 600 }) : ""); x += w; });
  return fig(b, h, strek(`M${x0} 8V${bunn}H${b - 8}`, "var(--ink)", 1.8) + u + strek(d, ROD, 3.4) + TX(x0 - 8, 22, "ff", { s: 18, a: "end", f: "var(--ink)", k: 'font-style="italic"' }) + TX(x0 - 8, bunn, "pp", { s: 18, a: "end", f: "var(--ink)", k: 'font-style="italic"' }) + (fra ? TX(x0, h - 4, fra, { s: 17, a: "start", f: "var(--ink)" }) : "") + (slutt ? TX(b - 8, h - 4, slutt, { s: 17, a: "end", f: "var(--ink)" }) : ""), alt || "Styrkekurve", 640); };
BOKER["musikk-8"].mer = [...(BOKER["musikk-8"].mer || []), () => [
/* ============================== Kapittel 4 ============================== */
{ navn: "Lytte og forstå", f: rommet({ lys: 1, lamper: [[380, 62]], foran: sofa(300, 196, 1.15), i: [["hodetelefoner", 356, 170, 62], ["gitar", 508, 112, 96, 160]], alt: "Rommet med en sofa, et par hodetelefoner og en gitar" }),
  laer: ["sette ord på virkemidler og forklare hva de gjør", "høre og tegne formen på en låt", "beskrive det du hører så presist at andre kan kjenne det igjen", "bruke fagord uten å gjemme deg bak dem"],
  inn: [
    `I april kommer læreren Borghild ned trappa med kake og et søknadsskjema. «Hvordan låter det her nede nå?»

«Bra», sier Eirik.

«Fett», sier Juni.

«Mye bass», sier Ravi.

Borghild noterer *bra, fett, mye bass*. «Dette skal til kommunen, i en søknad om femten tusen kroner», sier hun. «Prøv en gang til.»

Å høre er noe ørene gjør av seg selv. Å **lytte** er arbeid. Å få en annen til å høre det samme som deg krever ord. Det er de tre tingene dette kapitlet handler om.`,
    { tenk: "Velg en låt du har hørt mange ganger. Skriv tre setninger om den uten å bruke ordene *bra*, *fin*, *kul* eller *dårlig*. Hva måtte du gjøre for å få det til?", svar: "De fleste må høre låta en gang til. Da begynner du å legge merke til instrumenter, rekkefølge og styrke i stedet for bare å huske om du liker den." }
  ],
  del: [
  { navn: "Virkemidler: valg som virker", ferd: ["mu8-virkemidler"], km: "KM13736 KM13734", antall: [1, 2, 1, 1, 1], inn: [
    `Ta den samme melodien, åtte toner. Spill den lyst, raskt og kort. Spill den så dypt, langsomt og bundet. Tonenavnene er de samme. Likevel vil den ene passe til en ekornjakt og den andre til en begravelse.

Et **virkemiddel** er et valg som er gjort for å gi en virkning. Den som lager musikk, velger hele tida. Den som lytter godt, oppdager valgene.

### Verktøykassa`,
    { tab: [["Virkemiddel", "Spør", "Ord du kan bruke"], ["Dynamikk", "Hvor sterkt?", "svak, sterk, crescendo, brå"], ["Tempo", "Hvor fort?", "rolig, drivende, bremser"], ["Register", "Hvor høyt eller dypt?", "lyst, mørkt, midt på"], ["Klang", "Hvilken lyd?", "varm, skarp, luftig, vrengt"], ["Artikulasjon", "Hvordan henger tonene sammen?", "bundet, kort, hogd"], ["Tekstur", "Hvor mange lag?", "tynn, tett, én stemme"], ["Harmoni", "Hvilke samklanger?", "dur, moll, gnissende"]], t: "Sju steder å lete når du ikke vet hva du skal si." },
    `Ordet **register** betyr hvor høyt eller dypt noe ligger. **Artikulasjon** er hvordan tonene spilles. Korte, adskilte toner heter *staccato*. Bundne toner heter *legato*.

### Hør det i praksis: Månen og hesten

Her er to stykker fra 1800-tallet som er laget med nesten motsatte valg.`,
    ...sang("maaneskinnssonaten", { akk: false, t: "Begynnelsen i a-moll, som er enklere å lese enn Beethovens ciss-moll. ♪ Hør på nettsiden, og legg merke til hvor lite som skjer." }),
    `Tre toner går rundt og rundt, svakt og jevnt, i et mørkt register. Under dem synker bassen: A, G, F. Det er ingen melodi ennå. Du sitter og venter på den, og det er *ventingen* som er virkningen.

Beethoven kalte ikke stykket «Måneskinnssonaten». Navnet kom etter hans død. Han skrev bare *quasi una fantasia*, «nesten som en fantasi». Månen er noe vi har lagt til.`,
    ...sang("william_tell", { akk: false, t: "Wilhelm Tell, forenklet. ♪ Hør på nettsiden. Rytmen *kort-kort-lang* høres ut som hover, men ingen har fortalt deg det." }),
    `Her er alt snudd: lyst, raskt, kort og sterkt. Trompet har vært brukt til å gi signaler i årtusener. Derfor hører mange «viktig!» før de har rukket å tenke.

### Når lagene endrer seg

**Tekstur** er hvor mange lag musikken har, og hvordan de henger sammen. Fire vanlige slag:`,
    { f: to([fig(300, 92, R(0, 0, 300, 92, "#f4f6fa", 6, 1) + strek("M14 50C50 20 80 70 120 44S200 20 286 48", BLA, 5), "Én linje"), 300], [fig(300, 92, R(0, 0, 300, 92, "#f4f6fa", 6, 1) + strek("M14 34C50 10 80 50 120 28S200 10 286 32", BLA, 5) + seri(6, i => R(18 + i * 46, 62, 34, 16, "#d9b45a", 3, 1.4)), "Én linje over en rad med klosser"), 300], [fig(300, 92, R(0, 0, 300, 92, "#f4f6fa", 6, 1) + strek("M14 34C50 8 80 40 130 24S220 40 286 20", BLA, 5) + strek("M14 66C60 86 90 48 140 70S230 50 286 74", ROD, 5), "To linjer som går hver sin vei"), 300], [fig(300, 92, R(0, 0, 300, 92, "#f4f6fa", 6, 1) + ["#3d6fa8", "#4b8063", "#c8483a"].map((c, i) => strek(`M14 ${28 + i * 20}C50 ${8 + i * 20} 80 ${48 + i * 20} 120 ${26 + i * 20}S200 ${8 + i * 20} 286 ${30 + i * 20}`, c, 5)).join(""), "Tre linjer som beveger seg likt"), 300]), t: "Øverst: én stemme alene, og melodi med akkorder. Nederst: to selvstendige melodier (**polyfoni**), og stemmer som følger hverandre i samme rytme." },
    `Synger eller spiller alle den samme melodien samtidig, er det **unisont**: mange folk, men bare ett lag. Å gå fra tykt til tynt er ofte sterkere enn å gå fra tynt til tykt. Når hele bandet stopper og bare stemmen er igjen, lener alle seg framover.

### Gnissing og hvile

**Dissonans** er en samklang som gnisser. Den er ikke feil. Den er *uferdig*. C og Fiss sammen skaper uro, og når de glir ut til H og G, føles det som å puste ut. Filmmusikk lever av å la være å løse opp dissonansen.`,
    { f: F.lyder([{ n: "C4+F#4:3", i: "strykere", bpm: 70 }, { n: "C4+F#4:3 B3+G4:4", i: "strykere", bpm: 70 }], { navn: ["Bare gnissing", "Gnissing og hvile"] }) + F.noter("C4+F#4:2 C4+F#4:2 | B3+G4:4", { takt: "4/4", b: 330, maks: 420 }), t: "♪ Hør på nettsiden. Den ene lyden stopper midt i. Den andre kommer hjem." },
    { regel: "1. **Hva** hører du? Bruk et ord fra tabellen.\n2. **Hvor** skjer det? «Rett før refrenget», «i vers 2».\n3. **Hva gjør det** med musikken eller med deg?", navn: "Hva – hvor – hva det gjør" },
    { eks: "Gjør «Det er fett når det kommer tilbake» til en påstand noen kan sjekke.", los: ["**Hva?** Alt stopper, og så kommer basstromme og bass sammen.", "**Hvor?** Fire slag før det siste refrenget.", "**Hva gjør det?** Pausen gjør at vi venter, så inngangen kjennes større enn den er.", "Samlet: «Fire slag før siste refreng blir alt stille. Når bass og basstromme kommer inn samtidig, føles refrenget dobbelt så stort, selv om styrken er som før.»"] },
    `### Nei, moll er ikke alltid trist

Det fins fester med bare molltoner, og triste sanger i dur. «Den fyrste song» fra kapittel 2 går i dur, og den er skrevet av en mann om moren han mistet. Hva musikk gjør med deg, kommer også an på minnene dine, hva du er vant til, og hvor du er. En trommerytme som er bryllup for én, kan være støy for en annen.

Derfor sier vi «det *virker* truende på meg fordi …» og ikke «det *er* truende». Da kan en annen være uenig uten at noen har tatt feil.`,
    { feil: "Å liste opp virkemidler uten å si hva de gjør. «Den har dynamikk, tempo og klang» gjelder all musikk som noen gang er laget. Velg heller ett virkemiddel og forklar det ordentlig." },
    { gjor: "1. Alle kan «Fader Jakob». Trekk en lapp hver: *en flukt*, *en hemmelighet*, *en kongelig ankomst*, *noen som er lei*.\n2. Syng eller spill melodien slik lappen sier. Tonene og rytmen er de samme. Alt annet kan endres.\n3. De andre gjetter, og må begrunne med minst to virkemidler.\n4. Bytt lapper, og bruk *andre* virkemidler enn den forrige.", navn: "Samme melodi, ny virkning" }
  ], oppg: [
    O(1, "Hvilket virkemiddel handler hvert spørsmål om?\n\na) Hvor sterkt er det?\n\nb) Hvor mange lag er det?\n\nc) Hvordan henger tonene sammen?", "a) dynamikk b) tekstur c) artikulasjon"),
    O(2, "Bytt ut «den er litt creepy» med en setning som sier hva, hvor og hva det gjør. Finn på en låt.", "For eksempel: «I introen ligger én lys tone og dirrer uten bass under. Det gjør at jeg føler at noe mangler.»"),
    O(3, "Et band vil at siste refreng skal føles større, men trommisen spiller alt så sterkt hen kan. Nevn tre virkemidler som kan hjelpe uten mer styrke.", "Tynnere tekstur rett før, en ekstra stemme øverst, høyere register, åpen hi-hat, lengre toner i gitaren eller et kort stopp."),
    O(4, "Sammenlign begynnelsen av Måneskinnssonaten og Wilhelm Tell med fire virkemidler. Hvilket av dem tror du betyr mest? Begrunn.", "Måneskinn: svakt, rolig, mørkt, bundet. Tell: sterkt, raskt, lyst, kort. Mange vil si tempo, fordi Tell spilt i halv fart mister galoppen med en gang. Andre begrunnelser er like gode om de bygger på det du hører."),
    O(5, "Lag en plan for 30 sekunder musikk til en scene: Noen låser seg inn i et rom der de ikke skal være. Velg register, tekstur, dynamikk og ett sted med dissonans. Forklar hvert valg.", "Et godt svar kobler hvert valg til noe i scenen, for eksempel én dyp tone alene i gangen, et nytt lag når nøkkelen vris om, og en dissonans som ikke løses opp før lyset slås på.")
  ] },
  { navn: "Form: slik bygges en låt", ferd: ["mu8-form"], km: "KM13734 KM13736", antall: [1, 2, 2, 1, 2], inn: [
    `Den som lager musikk, har tre valg når en del er ferdig: **gjenta**, **variere** eller lage **kontrast**. Gjentar du alt, blir det kjedelig. Er alt nytt, blir det rot. Formen er balansen mellom dem.

### Bokstaver

Den første delen heter **A**. Kommer den igjen, heter den A igjen. Kommer det noe nytt, heter det **B**, så **C**. Er A litt endret, skriver vi A'.`,
    { f: F.formkart(["A", "A", "B", "A"], { takter: [4, 4, 4, 4], b: 390, navn: { A: "kjent", B: "kontrast" } }), t: "**AABA**. Først blir vi kjent, så får vi et avbrekk, og så kommer vi hjem." },
    `AABA var den vanligste formen i jazz og populærmusikk i første halvdel av 1900-tallet. «Nattkatten» er bygd omtrent slik: Tema, tema med ny slutt, en del der alt flytter seg til moll, og så hjem igjen.`,
    ...sang("nattkatten", { t: "Hver del er på fire takter. ♪ Hør på nettsiden. De to første og den siste begynner nesten likt. Den tredje, fra takt 9, går et annet sted.", gjor: "1. Hør hele én gang. Løft hånda når det kommer noe **nytt**.\n2. Følg notene andre gang. Hvilke takter er helt like?\n3. Se på akkordene. Dm7 – G7 – Cmaj7 kommer tre ganger. Hvor kommer det *ikke*?\n4. Spill bare den første tonen i hver takt som bass." }),
    `### Formene du møter oftest`,
    { tab: [["Form", "Slik er den", "Du finner den i"], ["Strofisk", "A A A A", "folkeviser, salmer"], ["AABA", "A A B A", "jazz, gamle filmsanger"], ["Vers og refreng", "A B A B C B", "pop og rock"], ["Rondo", "A B A C A", "klassisk musikk"], ["Tolv takter", "tre linjer, om igjen", "blues, tidlig rock"]] },
    `I **strofisk form** har alle versene samme melodi. Det gjør sangen lett å lære, og oppmerksomheten går til historien. «Á Sprengisandi» er et godt eksempel. Den handler om å ri over en ørken på Island før det blir mørkt.`,
    ...sang("sprengisandi", { vers: false, b: 760, t: "♪ Hør på nettsiden. Rytmen går i skritt hele veien. Den siste halvdelen synges to ganger." }),
    { f: F.sangtekst("sprengisandi", { uttale: true, oversatt: true, tittel: false }), t: "Teksten, uttalen og hva den betyr. Bokstaven ð uttales som i det engelske *the*." },
    { gjor: "1. Klapp hestehover på lårene: *venstre – høyre – venstre – høyre*, én på hvert slag.\n2. Les uttalen høyt i rytmen før dere synger.\n3. Del i to: Første halvdel er landskapet, andre halvdel er bønnen («Drottinn leiði …»). Bruk ulik styrke.\n4. Finn formen inne i strofen: Hvilke linjer er like?", navn: "Slik gjør dere" },
    `### Vers, refreng og bro

I poplåter bruker vi navn i stedet for bokstaver:

- **Intro** setter stemningen, ofte uten sang.
- **Verset** fører fortellingen videre. Melodien er den samme, men teksten er ny.
- **Refrenget** kommer igjen med samme tekst og melodi. Det er ofte det lyseste og tetteste stedet.
- **Broa** er en ny del, oftest rett før siste refreng. Den gir kontrast: ny melodi, nye akkorder eller plutselig stillhet.
- **Mellomspill** er en del uten sang. Det kan komme hvor som helst.
- **Outro** er avslutningen.`,
    { f: F.formkart(["intro", "vers", "refreng", "vers", "refreng", "bro", "refreng", "refreng", "outro"], { takter: [4, 16, 8, 16, 8, 8, 8, 8, 4], per: 3, b: 400 }), t: "Formen i «Under gata» slik den står på arket. Broa har akkorder og melodi, men ingen ord." },
    { eks: "Hvor lang er låta? Hvert slag varer like lenge, og tempoet står på arket.", los: ["Takter: 4 + 16 + 8 + 16 + 8 + 8 + 8 + 8 + 4 = 80", "Slag: 80 · 4 = 320", "Tempo: 80 slag i minuttet", "320 : 80 = 4 minutter"] },
    { regel: "**Takter · slag i takten : bpm = minutter.**\nVil du ha sekunder, ganger du med 60.", navn: "Så lang er låta" },
    `### Slik tegner du et formkart

1. Hør hele låta én gang uten å skrive.
2. Andre gang: Sett en strek hver gang noe endrer seg. Trommene varsler deg som regel med et brekk.
3. Tell taktene i hver del. De fleste er på 4, 8 eller 16. Får du 7, har du sannsynligvis telt feil. Eller så har du funnet noe spennende.
4. Gi like deler samme navn.
5. Marker **høydepunktet**, og skriv hva som skjer rett før.

Det siste punktet er det viktigste. Et høydepunkt lages nesten alltid i taktene *foran*.`,
    { feil: "Å kalle alt nytt for bro. Er det uten sang og midt inne i låta, er det et mellomspill. En bro har ny melodi, kommer sent og leder tilbake til noe vi kjenner." }
  ], oppg: [
    O(1, "Hva er det samme, og hva er nytt, når vers 2 kommer?", "Melodien og akkordene er de samme. Teksten er ny."),
    O(2, "Skriv formen med bokstaver: tema, tema, noe nytt, tema, noe helt annet, tema.", "A A B A C A."),
    O(3, "En låt har 64 takter i 4/4 og går i 128 bpm. Hvor lenge varer den?", "64 · 4 = 256 slag. 256 : 128 = 2 minutter."),
    O(4, "«Under gata» har to refreng på rad mot slutten. Hvorfor kan det virke, selv om det er ren gjentakelse? Foreslå én ting som kan være annerledes i det andre.", "Broa har nettopp gitt oss kontrast, så vi vil hjem. Det andre kan få en ekstra stemme over, åpen hi-hat eller stopp på den første takten."),
    O(5, "Sammenlign strofisk form og vers–refreng-form. Hvilken passer best til å fortelle en lang historie, og hvilken til å få et publikum til å synge med? Begrunn, og finn ett eksempel på hver.", "Strofisk form holder oppmerksomheten på teksten, og det er plass til mange vers. Refrenget gir publikum noe som kommer igjen. Eksempler kan være «Håvard Hedde» eller «Á Sprengisandi» og en poplåt du kjenner.")
  ] },
  { navn: "Fra å lytte til å skrive, og spor 4", oppg: [
    O(1, "Hva er forskjellen på et mellomspill og en bro?", "Mellomspillet er uten sang og kan komme hvor som helst. Broa er en ny del med ny melodi, oftest før siste refreng."),
    O(2, "Hvilket ord passer: Tre stemmer går hver sin vei samtidig, og ingen er viktigst?", "Polyfoni."),
    O(3, "Et refreng på 8 takter i 4/4 varer nøyaktig 16 sekunder. Hva er tempoet?", "8 · 4 = 32 slag på 16 sekunder, altså 2 slag i sekundet. Det er 120 bpm."),
    O(4, "Forklar hvorfor «sangeren var ikke noe bra» er en dårlig setning i en anmeldelse. Skriv en bedre om det samme.", "Den sier ikke hva som skjedde, og leseren kan ikke sjekke den. Bedre: «I de lyse partiene i refrenget forsvant stemmen bak gitarene, og teksten ble borte.»"),
    O(5, "Skriv en omtale på 100–150 ord av en låt eller en konsert. Bruk minst tre fagord, ett sted i låta og én begrunnet mening. La en annen lese den og fortelle hva hen tror hen vil høre.", "Et godt svar er til å kjenne igjen: Den andre skal kunne peke på stedet når låta spilles.")
  ], inn: [
    `Borghild trenger tekst til søknaden, og 8B har fått en hjemlekse som er verdt femten tusen kroner. Det har aldri hendt før.

### Hør tre ganger

**Første gang** hører du bare. Skriv én setning etterpå: Hva sitter du igjen med?

**Andre gang** følger du ett instrument hele veien. Bassen er et godt valg, for den legger ingen merke til.

**Tredje gang** har du et skjema foran deg. Skriv korte stikkord med tid.`,
    { f: F.bilde("lytteskjema", { navn: true, anim: false, maks: 480 }), t: "Et enkelt lytteskjema. Lag ditt eget med de spørsmålene du trenger." },
    `### Fra stikkord til tekst

En god tekst om musikk har tre deler, og de er ikke like lange.

1. **Fakta**, kort: Hvem spiller, hva heter låta, når kom den, hva slags musikk er det?
2. **Beskrivelse**, lengst: Hva skjer, og hvor? Velg to eller tre steder. Du trenger ikke å fortelle alt.
3. **Vurdering**, begrunnet: Hva virket, og hvorfor? Hva kunne vært annerledes?

Her er Sannas utkast og den teksten som ble sendt:

*Utkast:* «Vi spiller en låt som heter Under gata. Den er veldig fin og stemningsfull med mange bra instrumenter.»

*Sendt:* «Under gata begynner med bare gitar og stemme. I vers 2 kommer en bass som følger basstromma, og da merker man for første gang at rommet er av betong: Det brummer i setet. I broa stopper trommene. Broa har ingen ord ennå, for den som skrev låta, ble ikke ferdig.»

Den første teksten kunne handlet om hva som helst. Den andre kan bare handle om én låt i ett rom.`,
    { eks: "Ravi har disse stikkordene fra en låt: *1.52 – stopp – bare stemme – så smell – kult*. Gjør dem om til to setninger.", los: ["**Hvor?** 1.52 sier ikke leseren noe. Formen gjør det: Stedet er rett før det siste refrenget.", "**Hva?** «Stopp» er alle instrumentene. «Smell» er trommer og bass sammen på eneren.", "**Hva gjør det?** «Kult» er en mening uten grunn. Hvorfor? Fordi stillheten får deg til å vente.", "**Beskrivelse:** «Rett før det siste refrenget stopper alle instrumentene, og stemmen står alene i én takt.»", "**Vurdering:** «Den takten er det beste i låta, for når trommer og bass kommer tilbake på eneren, kjennes de tyngre enn før.»"] },
    { regel: "- Skriv det **bare du** kan ha hørt.\n- Bruk et fagord når det er det **korteste** ordet, ikke for å virke flink.\n- Skriv *jeg* når det er en mening, og *låta* når det er et faktum.\n- Vær ærlig, men skriv om musikken, ikke om hvordan folk ser ut.", navn: "Når du skriver om musikk" },
    `Skal du skrive om noen du kjenner, eller noen i klassen, er det siste punktet ekstra viktig. En tilbakemelding skal kunne brukes til noe på neste øving. «Du kom inn for tidlig etter broa» kan brukes. «Du er alltid for tidlig» kan ikke.

`,
    { gjor: "1. Velg en låt ingen andre i klassen har valgt. Hør den **tre ganger**, slik det står over.\n2. Fyll ut fem stikkord: hvem, form, ett sted, ett virkemiddel, din mening.\n3. Skriv åtte setninger: to med fakta, fire som beskriver, og to som vurderer.\n4. Bytt tekst. Den andre hører låta og setter strek under alt som *ikke* er til å høre.\n5. Skriv om én av setningene med strek under.", navn: "Skriv en omtale" },
    `### Å se styrken

Lydmåleren kan tegne hvor sterkt det er, fra *pp* (svært svakt) til *ff* (svært sterkt). Når du kjenner formen på en låt, kan du ofte kjenne den igjen på kurven alene. Verset ligger lavt, refrenget løfter seg, og broa faller sammen før det smeller. En elev som så kurven til en kjent poplåt, gjettet riktig på åtte sekunder. Det var Ravi, og han har fortalt det til alle.

### Spor 4

Fredag 9. april finner Ravi en ny kurve i loggen. Den er fra kvelden før.`,
    { f: styrke([["", 4, 1.2], ["", 16, 2], ["", 8, 4], ["", 16, 2.2], ["", 8, 4], ["", 8, 1.5], ["", 8, 4.3], ["", 8, 4.7], ["", 4, 1.1]], { navn: 0, fra: "22.06", alt: "Styrkekurve fra torsdag 8. april. Den starter klokka 22.06. Svakt og kort, middels og langt, sterkt, middels og langt, sterkt, svakt, to ganger sterkt og til slutt kort og svakt" }), t: "Torsdag 8. april. Lyden begynner klokka 22.06 og går uten stopp. Skriveren gikk tom for blekk, så slutt-tida mangler." },
    `«Der er begynnelsen», sier Ravi. «Men når var det *slutt*?»

«Trenger vi det?» sier Eirik.

Juni har telt hopp på kurven. Hun legger arket fra gitarkassa ved siden av, det med *Rolig* og ♩ = 80 øverst.

Samme ettermiddag kommer Gunnhild innom for å låne stoler. Hun har trekkspillet på ryggen og er både flau og lettet. «Jeg glemte det på bussen i går», sier hun. På veska henger det fortsatt en lapp fra hittegodset: *Funnet på 22.12-bussen fra Torgveien, torsdag 8. april.*

«Var den i rute?» spør Juni.

«På minuttet», sier Gunnhild. «Som alltid.»

Holdeplassen ligger fem minutters gange fra rommet.`,
    { tenk: "**Spor 4.** Hvilken låt viser kurven, og hvordan ser du det? Regn ut når lyden tok slutt. Rekker den som spilte, bussen? Stryk ett navn, og skriv regnestykket ved siden av.", svar: "Tell delene på kurven, og sammenlign med formkartet i 4B. Bruk takter · 4 : 80 for å finne lengden. Legg den til 22.06, og legg så til gangtida. Sammenlign med 22.12 og med nøkkelkortene. Komiteens svar kommer i kapittel 7." }
  ] }
  ],
  sam: ["Et virkemiddel er et valg som skal gi en virkning. Si hva, hvor og hva det gjør.", "Tekstur er lagene. Polyfoni er selvstendige melodier samtidig. Dissonans er spenning som vil videre.", "Moll er ikke alltid trist. Virkningen kommer også av minner og vaner.", "Form er gjentakelse, variasjon og kontrast. AABA, strofisk, rondo, vers og refreng.", "Takter · slag i takten : bpm = minutter.", "En god tekst om musikk kan bare handle om akkurat den låta."]
}
]];
}
