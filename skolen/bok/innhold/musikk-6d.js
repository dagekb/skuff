/* Musikk 6, kapittel 4: sampling og miksing. Rammen står øverst i musikk-6.js */
BOKER["musikk-6"].mer = [...(BOKER["musikk-6"].mer || []), () => { const { S, R, C, P, E, TX, HA, strek, pil, fig, flate, seri, tavle, O, tommeruter } = BOKER["musikk-6"].v;
// Lydbølge delt i biter. rekke: hvilken bit som står på hver plass
const BIT = [[8, 30, 20, 10], [6, 12, 9, 4], [26, 34, 16, 6], [5, 8, 14, 7], [10, 28, 22, 9], [18, 10, 6, 3], [32, 36, 24, 12], [14, 8, 4, 2]], FBIT = ["#e9682d", "#3f6ab0", "#2c8a6e", "#d9a21c", "#9a4fa3", "#c03a55", "#4b8fa6", "#7a6a4c"];
const bolge = (rekke, alt) => fig(620, 124, rekke.map((n, i) => R(4 + i * 76.500, 6, 73, 88, "#f3f4f7", 5, 1.2, "#8b91a0") + seri(12, k => { const h = BIT[n - 1][Math.floor(k / 3)] * (.72 + .28 * Math.abs(Math.sin(k * 2.1 + n))); return strek(`M${10 + i * 76.500 + k * 5.600} ${50 - h}V${50 + h}`, FBIT[n - 1], 3.4); }) + TX(40 + i * 76.500, 116, n, { s: 17 })).join(""), alt, 620);
// Mikser: [[navn, farge, glider 0–1, panorering −1 til 1, "" | "M" | "S"], …]
const mikser = (l, alt) => fig(24 + l.length * 104, 300, R(0, 0, 24 + l.length * 104, 300, "#3a3f4d", 10, 2.4) + l.map(([n, f, g, p, ms], i) => { const x = 14 + i * 104, v = p * 130 * Math.PI / 180; return R(x, 10, 96, 280, "#4a5062", 6, 1.2, "#23263a") + TX(x + 20, 36, "V", { s: 15, f: "#fff" }) + TX(x + 77, 36, "H", { s: 15, f: "#fff" }) + C(x + 48, 46, 19, "#d9dce4", 2) + strek(`M${x + 48} 46L${x + 48 + 16 * Math.sin(v)} ${46 - 16 * Math.cos(v)}`, "#c8372d", 3.6)
  + ["M", "S"].map((b, k) => R(x + 12 + k * 40, 76, 32, 24, ms === b ? (b === "M" ? "#e9682d" : "#f6c453") : "#6b7288", 4, 1.4) + TX(x + 28 + k * 40, 94, b, { s: 15, f: ms === b ? S : "#fff" })).join("") + R(x + 45, 112, 6, 136, "#20232e", 3) + seri(5, k => strek(`M${x + 24} ${118 + k * 31}h12`, "#a9b0c2", 1.4)) + R(x + 28, 233 - g * 120, 40, 20, f, 4, 2) + strek(`M${x + 30} ${243 - g * 120}h36`, "#fff", 1.6) + TX(x + 48, 276, n, { s: 16, f: "#fff" }); }).join(""), alt, 24 + l.length * 104);
// EQ-kurve for ett spor: gammel (rett) og ny (det dype er tatt ned)
const eq = () => fig(620, 190, seri(3, i => R(4 + i * 204, 28, 200, 128, ["#e3ebf7", "#fdf3d8", "#f9e2dc"][i], 4) + TX(104 + i * 204, 180, ["bass", "mellomtone", "diskant"][i], { s: 16 })) + strek("M4 82H612", "#6b7080", 2, 'stroke-dasharray="7 6"') + strek("M4 140C120 138 150 84 230 82H612", "#2c8a6e", 5) + TX(608, 72, "slik det var", { s: 15, a: "end", v: 600 }) + TX(16, 18, "sterkere", { s: 15, a: "start", v: 500 }) + TX(110, 146, "tatt ned", { s: 15, a: "start", f: "#1b6b52" }), "En EQ-kurve for akkordsporet. Bassen er skrudd ned, mens mellomtone og diskant er som før.", 620);
const maskinbak = () => fig(560, 190, flate(0, 0, 560, 190, ["#dfe3ea", "#bcc3d0"], 10) + R(40, 34, 480, 118, "#7f848e", 10, 3) + C(120, 88, 20, "#2b2e38", 3) + C(120, 88, 8, "#0f1016") + TX(120, 134, "STRØM", { s: 16, f: "#fff" }) + C(300, 88, 20, "#c9ccd6", 3) + C(300, 88, 9, "#0f1016") + TX(300, 134, "UT (MONO)", { s: 16, f: "#fff" }) + R(400, 62, 90, 52, "#5d626d", 5, 2) + TX(445, 93, "BATTERI", { s: 15, f: "#fff" }), "Baksiden av maskinen: ett hull merket strøm, ett hull merket ut, mono, og en batteriluke", 520);
return [
/* ================= 4 ================= */
{ navn: "Klipp og lim", laer: ["lage loops og nye fraser av korte lydklipp", "forklare forskjellen på sample, cover, remiks og inspirasjon", "vite når du må spørre om lov", "bruke volum, panorering, klang og EQ til å lage en tydelig miks"],
  inn: [
    `Milan skrur ikke opp ting for å være slem. Han må bare se hvordan de er laget. I november er det Kvarts 4 sin tur.

Han vil koble maskinen til skolens PC og ta opp hvert spor for seg, så de kan mikse låta ordentlig. Da er det noe Hedda kommer på.

– Har vi egentlig *lov* til å spille den? Vi har jo ikke laget den.`,
    { f: F.bilde("daw", { navn: true }), stor: true, t: "Et musikkprogram på PC. Sporene ligger under hverandre, akkurat som arkene i kofferten." }
  ],
  del: [
  { navn: "Sampling", ferd: ["mu6-sampling"], km: "KM13728 KM13725", antall: [1, 2, 2, 1, 2], inn: [
    `Å **sample** er å ta en liten bit av et opptak og bruke den i ny musikk. Biten heter et **sample**. Det kan være et trommeslag, et rop, en akkord, eller lyden av et kjøleskap.

DJ-ene på festene i Bronx i 1970-årene hadde to like plater på hver sin platespiller. Da kunne de spille trommedelen på den ene mens de skrudde den andre tilbake, og slik holde den i gang så lenge de ville. Seinere kom maskiner som kunne huske noen sekunder lyd. Hele hiphopen vokste ut av dette, og i dag finner du samples i nesten all slags musikk.

### Hva du kan gjøre med et klipp

- **Loop:** La klippet gå i ring.
- **Hakk:** Del det i biter, og sett bitene i ny rekkefølge.
- **Tonehøyde:** Gjør det lysere eller dypere.
- **Snu:** Spill det baklengs. En cymbal baklengs høres ut som et sug.`,
    { f: bolge([1, 2, 3, 4, 5, 6, 7, 8], "En lydbølge delt i åtte nummererte biter"), t: "En trommetakt delt i åtte like biter. De høye toppene er de sterkeste slagene." },
    { f: bolge([1, 2, 1, 7, 5, 5, 3, 8], "De samme bitene i rekkefølgen 1, 2, 1, 7, 5, 5, 3, 8"), t: "Det samme klippet hakket opp: 1–2–1–7–5–5–3–8. Bitene passer sammen fordi de har samme tempo, toneart og klang." },
    { eks: "En loop er 2 takter med fire slag. Tempoet er 80 bpm. Hvor lang er den?", los: ["2 takter med fire slag er 8 slag.", "80 slag i minuttet betyr at ett slag varer 60 : 80 = 0,75 sekunder.", "8 · 0,75 = 6 sekunder."] },
    `For at en loop ikke skal hakke, må du klippe nøyaktig på slaget, ikke litt før eller litt etter. Klipp gjerne der bølgen er nær midtlinja, ellers hører du et lite *klikk*.`,
    { eks: "Trommetakten har fire slag og er delt i åtte like biter. Hva skjer når du setter bit 7 på plass 2?", los: ["Åtte biter på fire slag gir to biter på hvert slag. Bit 1 er slag 1, bit 2 er «og» etter 1, bit 3 er slag 2, og slik går det videre. Bit 7 er slag 4.", "På slag 4 er det skarptromme, for klippet har backbeat på 2 og 4. Skarptromma er altså i bit 3 og bit 7.", "Plass 2 er midt mellom slag 1 og slag 2. Der kommer nå et ekstra slag på skarptromma. Det venter du ikke, så det blir en synkope.", "Bit 3 og bit 7 står fortsatt på sine egne plasser også. Da er backbeaten hel, og takten henger sammen."], f: bolge([1, 7, 3, 4, 5, 6, 7, 8], "Bitene i rekkefølgen 1, 7, 3, 4, 5, 6, 7, 8") },
    `

### Sju sekunder som alle har hørt

I 1969 ga gruppa The Winstons ut låta «Amen, Brother». Midt i den spiller trommeslageren Gregory Coleman alene i omtrent sju sekunder. Fra 1980-årene ble de sju sekundene samplet i tusenvis av låter, i hiphop, drum'n'bass og popmusikk. Klippet kalles *Amen break*. Coleman døde uten å ha fått betalt for det. Det er en viktig del av historien om sampling: Den har gitt oss mye musikk, men ikke alle som laget lyden, fikk noe igjen.

### Sample, cover, remiks eller inspirasjon?`,
    { tab: [["", "Hva du gjør", "Hvem du må spørre"], ["**Sample**", "bruker en bit av selve opptaket", "den som eier opptaket, *og* den som laget låta"], ["**Cover**", "spiller inn låta på nytt selv", "den som laget låta (ofte gjennom organisasjoner som ordner det)"], ["**Remiks**", "gir sporene i et opptak ny form", "den som eier opptaket, og den som laget låta"], ["**Inspirasjon**", "tar med deg en stemning, en stil eller en akkordrekke", "ingen"]], t: "Hvem må si ja før du legger det ut?" },
    { feil: "Det er lov å bruke noen sekunder uten å spørre.", rett: "Det finnes ingen slik regel. Også et kort klipp kan være vernet. Det avgjørende er om du bruker en del av opptaket eller låta." },
    { eks: "Samir lager en låt han vil legge ut. Trommene er klippet fra en gammel plate. Bassgangen er fra en annen kjent låt, men Samir har spilt den inn selv. Teksten har Samir skrevet. Hvem må spørres?", los: ["Ta én ting om gangen, og spør: Er det en bit av et *opptak*, en bit av en *låt*, eller noe eget?", "Trommene er klippet fra et opptak. Det er et sample. Samir må spørre den som eier opptaket, og den som laget låta.", "Bassgangen er ikke klippet, så den som eier opptaket, er ute av bildet. Men er den en tydelig del av låta, må den som laget låta, si ja.", "Teksten er Samirs egen. Der trengs det ikke lov fra noen.", "Enkleste vei: Spill inn trommene selv, og lag en ny bassgang. Da er alt eget."] },
    `Loven som bestemmer dette, handler om **opphavsrett**. Den som har laget noe, bestemmer over det i hele livet, og arvingene i sytti år etterpå. Derfor kan vi spille Mozart fritt, men ikke alt som er spilt inn av Mozart. Selve *opptaket* kan være nytt.

Lager du noe hjemme bare for deg selv, kan du prøve deg fram. Skal det ut til andre, må du ha lov. Den enkleste løsningen er å lage lydene selv.`,
    { gjor: "1. Finn fem lyder i rommet på under tre sekunder hver: en skuff, en glidelås, en penn mot radiatoren. Ta dem opp med telefon eller nettbrett. Spør først hvis det kan høres folk på opptaket.\n2. Bestem roller: Hvilken er basstromme (dyp), hvilken er skarptromme (kort og sterk), og hvilken er hi-hat (lys)?\n3. Skriv en takt i ruter før du setter den sammen i programmet.\n4. Legg på én lyd som *ikke* er en tromme, og la den komme bare én gang hver fjerde takt.\n5. Har dere ikke PC? Spill det med tingene selv. Tre personer, én lyd hver.", navn: "Et trommesett av skolesaker" },
    `Siste rest lager sitt av kofferten. Låsen er skarptromme. Lokket er basstromme. Den gule lappen, dratt sakte løs, er noe helt for seg selv.`,
    { f: F.trommer({ hihat: "x.x.x.x.x.x.x.xx", skarptromme: "....x.......x...", basstromme: "x.....x.x......." }, { spill: true, bpm: 92, navn: { hihat: "glidelås", skarptromme: "lås", basstromme: "lokk" } }), t: "Koffertbeaten." },
    `### De må spørre

– Den som laget låta, eier den, sier Eskil. – Å øve på den på skolen er greit. Skal dere spille den for publikum og legge ut et opptak, må dere spørre.

– Men vi vet jo ikke hvem de *er*! sier Teo. – Toni, Kim, Lo og J. Ingen etternavn.

De lager en plakat. Den blir hengt opp på biblioteket, på butikken og på kaia.`,
    { regel: "**Hvem er Toni, Kim, Lo og J.?**\n\nVi har funnet låta deres, «Fire på gulvet», i en koffert fra ungdomsklubben Kjelleren. Vi vil gjerne spille den lørdag 12. desember, og vi vil spørre om lov først.\n\nVi vet ikke hva spor 4 er. **Vær så snill og ikke røp det!** Bare si om vi får bruke låta.\n\nHilsen Siste rest, 6A, Lauvsund skole", navn: "Plakaten" },
    { snakk: "Dere finner en gammel sang ingen vet hvem som har laget. Hva ville dere gjort før dere brukte den? Hva kan den som laget den, synes om at noen finner den fram?" }
  ], oppg: [
    O(1, "Sett riktig ord: a) et klipp som går i ring b) en bit av et opptak i en ny låt c) en ny innspilling av en annens låt", "", "a) loop b) sample c) cover"),
    O(2, "Hvor lenge varer loopen? a) 1 takt med fire slag i 60 bpm b) 4 takter med fire slag i 120 bpm", "", "a) 4 slag på 1 sekund hver er 4 sekunder. b) 16 slag på et halvt sekund hver er 8 sekunder."),
    O(3, "Lag en takt av tre lyder du finner hjemme. Skriv hva hver rad er, og sett kryss.", tommeruter(["triangel", "klapp", "basstromme"], 1, { navn: { triangel: "lys", klapp: "kort", basstromme: "dyp" } }), "Svarene varierer. En trygg begynnelse er dyp lyd på 1 og 3 og kort lyd på 2 og 4.", { bred: true, linjer: 1 }),
    O(4, "Må de spørre om lov? Forklar: a) Nora legger ut en video der hun spiller en ny poplåt på piano. b) Omid lager en låt med de samme fire akkordene som en kjent låt. c) Lea bruker to sekunder av et opptak som bakgrunn i en låt hun legger ut.", "", "a) Ja, melodien tilhører låtskriveren. Mange nettsteder har avtaler om dette, men det må sjekkes. b) Nei, akkordrekker er fri. c) Ja, både den som eier opptaket, og den som laget låta.", { linjer: 4 }),
    O(5, "Klippet er delt i åtte biter. Bit 1 og 5 har basstromme, bit 3 og 7 har skarptromme, og 2, 4, 6 og 8 har bare hi-hat. Sett sammen en ny takt på åtte biter med backbeat på 2 og 4 og en synkope i basstromma. Forklar valgene.", "", "Hver bit er et halvt slag. Skarptromma (3 eller 7) må stå på plass 3 og 7. Basstromma (1 eller 5) kan stå på plass 1 og på en plass mellom slagene, for eksempel plass 4 eller 6. Ett forslag er 1–2–3–5–4–1–7–8.", { linjer: 3 })
  ] },
  { navn: "Miks", ferd: ["mu6-miks"], km: "KM13728", antall: [2, 1, 2, 2, 1], inn: [
    `De har tatt opp øvingen, ett spor for hvert instrument. Når Milan spiller av alt samtidig, er det bare grøt.

– Alt er jo der, sier Idris.

– Ja, sier Milan. – *Samtidig.*

Å **mikse** er å gi hver lyd sin plass, slik at øret finner fram. Du har fire hjelpere: styrke, retning, rom og klangfarge.`,
    { f: mikser([["trommer", "#e9682d", .72, 0, ""], ["bass", "#3f6ab0", .66, 0, ""], ["akkorder", "#2c8a6e", .42, -.6, ""], ["riff", "#d9a21c", .5, .6, ""], ["sang", "#9a4fa3", .82, 0, "S"]], "En mikser med fem spor. Trommer, bass og sang er i midten. Akkordene er skrudd mot venstre og riffet mot høyre. Sangen står på solo."), stor: true, t: "En mikser. Øverst: knott for retning. I midten: M og S. Nederst: glideren for styrke." },
    `### Styrke

**Glideren** (fader) stiller styrken på ett spor. Knappen **M** står for *mute* og gjør sporet stille. Knappen **S** står for *solo*, og da hører du bare det sporet. Begynn alltid med det viktigste, ofte sangen, og bygg resten rundt. Når noe ikke høres, er det fristende å skru det opp. Prøv heller å skru *ned* det som ligger i veien.

### Retning

Med to høyttalere kan du plassere lyder mellom dem. Det heter **panorering**. På knotten står det V og H, for venstre og høyre. Bass, basstromme og sang ligger som regel i midten. Gitar, tangenter og kor kan ligge ut til sidene, så det blir plass til sangen.

### Rom

I en kirke henger lyden igjen. I et klesskap er den borte med en gang. Du kan legge til **klang** etterpå, som om musikken ble spilt i et rom. **Ekko** er noe annet: Da kommer lyden tilbake som tydelige gjentakelser. Mye klang gjør at noe høres langt borte ut. Lite klang gjør det nært.

### Klangfarge

Med **EQ** skrur du opp eller ned bare de dype, de midterste eller de lyse delene av en lyd. Er det grumsete, ligger det ofte for mye i det dype. Ta bort litt dypt fra gitar og tangenter, så får bassen plass.`,
    { f: eq(), t: "EQ på sporet med akkorder. Den stiplede linja er lyden uten endring. Den grønne kurven viser at bare det dype er skrudd ned." },
    { tab: [["Område", "Hva ligger der?", "For mye gir"], ["bass (dypt)", "basstromme, elbass", "buldring"], ["mellomtone", "sang, gitar, tangenter", "lyd som i en gammel telefon"], ["diskant (lyst)", "hi-hat, s-lyder, pust", "skarp og slitsom lyd"]], t: "Hver lyd har et sted den hører mest hjemme." },
    { regel: "Er signalet for sterkt for utstyret, blir toppene kuttet av. Det heter **klipping**, og det skurrer. På mikseren er 0 dB taket. La det være luft opp dit, for eksempel til −6 dB. Klipping i et opptak kan ikke repareres etterpå.", navn: "Ikke slå hodet i taket" },
    { eks: "Lytt deg gjennom en miks som er grøt. Hva gjør Milan?", los: ["Han tar alt helt ned, og henter fram ett spor om gangen, i den rekkefølgen det er viktig.", "Først trommer og bass. De må høres som ett.", "Så sangen. Den skal ligge øverst.", "Så akkordene, svakt og litt til venstre, og riffet litt til høyre.", "Akkordene og bassen krangler. Han tar bort noe av det dype i akkordene.", "Til slutt hører han på en telefon også. Basstromma er nesten borte der, men han kan fortsatt høre hvor den er. Da virker miksen."] },
    `### Ferdig fil

Til slutt lager programmet én fil av alle sporene. En **WAV** beholder alle detaljene og er stor. En **MP3** er presset sammen, blir mye mindre og er lett å sende. Lagre alltid begge.

### Ta vare på ørene

Den som mikser, sitter lenge med hodetelefoner. Skru volumet ned til godt under halvparten, ta pauser, og stopp hvis det piper i ørene. Etter en time hører du dårligere enn du tror, og da skrur du opp. Miks heller i morgen.`,
    { gjor: "1. Tre eller fire elever spiller en groove sammen. Én er «mikser» og står foran med ryggen til.\n2. Mikseren styrer med hendene: opp og ned for styrke. Peker mikseren på noen og legger hånda flatt, er det mute.\n3. Prøv å flytte lyden: Hva skjer når den ene spilleren går ut til siden? Når én står ute på gangen med åpen dør?\n4. Bytt mikser etter to minutter.", navn: "Levende mikser" },
    `### Teori C

Milan har ventet med å si det, for han er nesten sikker. V og H. På mikseren! Hele spor 4 er retning. J. har bestemt når lyden skal gå til venstre høyttaler og når den skal gå til høyre.

Han snur Kvarts 4 for å finne kablene.`,
    { f: maskinbak(), t: "Baksiden av maskinen." },
    { tenk: "Se på baksiden av maskinen og på punkt 2 i brevet fra J. i kapittel 3. Hvorfor kan ikke teori C stemme?", svar: "Maskinen har bare én utgang, og den er i mono. Da spiller alle høyttalere det samme, og det finnes ingen venstre og høyre. I brevet står det dessuten «høyttaleren», altså bare én." },
    `Milan ser på det ene hullet ganske lenge.

– *Mono*, sier han til slutt.

Han går bort til tavla og stryker sin egen teori.`,
    { f: tavle("ABCD"), t: "Tavla onsdag 11. november. Ingen teorier igjen." },
    `– Vi vet ingenting, sier Teo.

– Jo, sier Eskil. – Dere vet at det ikke er en melodi. At det følger basstromma. At V og H alltid bytter. At det er ferdig. At det *virker* på tregulv. Skriv det opp. Så går vi videre med noe annet, og lar det ligge og godgjøre seg.`,
    { f: fig(620, 212, R(0, 0, 620, 212, "#fbf9ef", 8, 2, "#9a927c") + TX(310, 34, "Dette vet vi om spor 4", { s: 21 }) + ["Merkene står bare der basstromma slår.", "V og H bytter hver gang. Aldri to like på rad.", "Pilene går i fire retninger. Noen ganger er det en prikk eller en runding.", "Det er ferdig, og det «virker» i en gang med tregulv.", "J. vil kjenne basstromma og ha høyttaleren på gulvet."].map((t, i) => TX(24, 68 + i * 30, "✓", { s: 18, a: "start", f: "#1b7f3b" }) + TX(50, 68 + i * 30, t, { s: 16.5, a: "start", v: 500 })).join(""), "Liste over det klassen vet om spor 4", 620), t: "Lista ved siden av tavla. Kan du legge til noe?" }
  ], oppg: [
    O(1, "Hva gjør delen på mikseren? a) glideren b) M-knappen c) S-knappen d) knotten med V og H", "", "a) stiller styrken b) gjør sporet stille c) hører bare det sporet d) flytter lyden mellom venstre og høyre"),
    O(2, "Hører lyden til i bass, mellomtone eller diskant? a) basstromme b) hi-hat c) en stemme som snakker d) nøkler som rasler", "", "a) bass b) diskant c) mellomtone d) diskant"),
    O(3, "Forklar forskjellen på klang og ekko for en som ikke har hørt ordene før. Bruk to ekte steder som eksempler.", "", "Klang er lyd som henger igjen og blir svakere, som i en kirke eller en trappeoppgang. Ekko er en tydelig gjentakelse, som når du roper mot en fjellvegg.", { linjer: 3 }),
    O(4, "Sangen drukner i gitaren. Skriv fire ulike ting du kan prøve, og hva du ville prøvd først.", "", "Skru ned gitaren, panorere gitaren til siden, ta bort noe av mellomtonene i gitaren med EQ, la gitaren spille færre toner, eller skru litt opp sangen. Å skru ned det som ligger i veien, er ofte det beste å begynne med.", { linjer: 4 }),
    O(5, "Tegn en miks for et band med trommer, bass, to gitarer, sang og kor. Sett navn på sporene, og tegn hvor glideren og knotten skal stå. Begrunn to av valgene.", mikser([["", "#d9dce4", 0, 0, ""], ["", "#d9dce4", 0, 0, ""], ["", "#d9dce4", 0, 0, ""], ["", "#d9dce4", 0, 0, ""], ["", "#d9dce4", 0, 0, ""], ["", "#d9dce4", 0, 0, ""]], "Tom mikser med seks spor").replace(/<path d="M[\d.]+ 46L[^>]*>/g, ""), "Svarene varierer. Vanlig er trommer, bass og sang i midten, én gitar til hver side og kor til begge sider. Sangen ligger sterkest, og koret svakere enn sangen.", { bred: true })
  ] }
  ], sam: ["Et sample er en bit av et opptak. En loop går i ring, og et hakk setter bitene i ny rekkefølge.", "Du må ha lov av både låtskriveren og den som eier opptaket. Det finnes ingen regel om «noen sekunder».", "Glideren stiller styrken, M gjør stille, S lar deg høre ett spor alene.", "Panorering plasserer lyden mellom venstre og høyre. I mono er alt på ett sted.", "Klang er rommet, ekko er gjentakelser, og EQ er klangfargen.", "Alle fire teoriene om spor 4 er strøket."] }
]; }];
