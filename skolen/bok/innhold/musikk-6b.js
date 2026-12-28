/* Musikk 6, kapittel 2: bass, groove, samspill og sang. Rammen står øverst i musikk-6.js */
BOKER["musikk-6"].mer = [...(BOKER["musikk-6"].mer || []), () => { const { S, R, C, P, TX, HA, strek, fig, seri, tabfig, spor2, BASSV, tavle, TR, O, sang, tommeruter, byste } = BOKER["musikk-6"].v;
// Halsen på en bass: fire strenger og sju bånd, med tonenavn
const hals = () => { const T = { E: ["E", "F", "Fiss", "G", "Ass", "A", "B", "H"], A: ["A", "B", "H", "C", "Ciss", "D", "Ess", "E"], D: ["D", "Ess", "E", "F", "Fiss", "G", "Ass", "A"], G: ["G", "Ass", "A", "B", "H", "C", "Ciss", "D"] }, B = 72, y0 = 46;
  return fig(620, 236, R(54, y0 - 14, 7 * B, 156, "#7a5236", 4, 2) + R(50, y0 - 14, 7, 156, "#f3eee0", 1, 1.4) + [3, 5, 7].map(i => C(54 + (i - .5) * B, y0 + 64, 7, "#e9dfc6")).join("") + seri(7, i => R(52 + (i + 1) * B, y0 - 14, 4, 156, "#cfd3da", 0, .8)) + ["G", "D", "A", "E"].map((s, j) => strek(`M50 ${y0 + j * 42}H${54 + 7 * B}`, "#f1f2f4", 1.6 + j) + T[s].map((t, i) => { const stor = !/ss$/.test(t) && t !== "B", x = i ? 54 + (i - .5) * B : 24; return i ? C(x, y0 + j * 42, stor ? 15 : 13, stor ? "#fdf6d8" : "#c9b79a", 1.4) + TX(x, y0 + j * 42 + 5.500, t, { s: t.length > 2 ? 13 : 16 }) : C(x, y0 + j * 42, 15, "#f6c453", 1.4) + TX(x, y0 + j * 42 + 5.500, t, { s: 16 }); }).join("")).join("") + seri(7, i => TX(54 + (i + .5) * B, 222, i + 1, { s: 16, v: 700 })) + TX(24, 222, "løs", { s: 15 }), "Halsen på en elbass sett ovenfra, med tonenavn på hver streng til og med sjuende bånd", 620); };
// Plan over hvem som spiller når
const plan = (del, rad, alt) => { const B = Math.min(112, 520 / del.length), w = 96 + B * del.length; return fig(w, 34 + rad.length * 36, del.map((d, i) => TX(96 + (i + .5) * B, 20, d, { s: 15.5 })).join("") + rad.map(([n, m, f], j) => TX(86, 34 + j * 36 + 23, n, { s: 16, a: "end" }) + del.map((_, i) => R(98 + i * B, 34 + j * 36 + 2, B - 4, 32, m[i] === "x" ? f : "#eceef2", 5, 1.2, "#8b91a0")).join("")).join(""), alt, 620); };
const ruter = (tr, o = {}) => F.trommer(tr, { spill: true, ...o });
// Rette og svingte åttedeler: fire slag med to toner i hvert
const rettsving = () => fig(620, 128, [["rett", .5, 26], ["svingt", 2 / 3, 78]].map(([n, a, y]) => TX(86, y + 26, n, { s: 16, a: "end" }) + seri(4, i => { const x = 96 + i * 130; return R(x, y, 126 * a - 3, 38, "#f6c453", 5, 1.4) + R(x + 126 * a, y, 126 * (1 - a), 38, "#cfe0f4", 5, 1.4) + TX(x + 63 * a, y + 25, i + 1, { s: 16 }) + TX(x + 126 * a + 63 * (1 - a), y + 25, "og", { s: 15, v: 500 }); })).join("") + TX(356, 16, "fire slag", { s: 15, v: 600 }), "To rader med fire slag. I den rette raden er begge åttedelene like lange. I den svingte er den første dobbelt så lang som den andre.", 620);
return [
/* ================= 2 ================= */
{ navn: "Fire som spiller", laer: ["lage en basslinje av akkordene", "kjenne igjen groove fra rock, disco, reggae og hiphop", "vite hva hver rolle i et band gjør", "synge i kanon og med andrestemme, og bruke mikrofon"],
  inn: [
    `I oktober har Siste rest kofferten stående midt på gulvet når de øver. Arkene er festet på hver sin notestol. På den fjerde stolen står det et ark som ingen spiller.

– Det er litt som å ha et femte medlem som ikke har kommet, sier Hedda.

Den som laget arkene, het Toni, Kim og Lo. Og J. De må ha vært et band, akkurat som dem. For å forstå hva det fjerde sporet er, må de skjønne de tre andre ordentlig: Hva gjør hvert spor for låta?`,
    { f: F.bilde("band", { navn: true }), stor: true, t: "Et vanlig band. Hvem lager det dype, hvem holder pulsen, og hvem fyller midten?" }
  ],
  del: [
  { navn: "Bass og basslinjer", ferd: ["mu6-bass"], km: "KM13723", antall: [2, 2, 2, 2, 1], inn: [
    `Alma har spilt bass i et halvt år. På øving hører hun ofte det samme: «Bassen hørte jeg ikke.» Men så slutter hun å spille midt i refrenget, og alle ser opp. Noe falt ut av gulvet.

Bassen er limet mellom rytmen og akkordene. Den spiller sammen med basstromma og sier samtidig hvilken akkord vi er på.

### Elbassen

En elbass har fire strenger: **E, A, D og G**, fra den tykkeste til den tynneste. På halsen sitter metallstriper som heter **bånd**. Flytter du fingeren ett bånd oppover, blir tonen et halvt trinn lysere.`,
    { f: hals(), t: "Tonene på bassen. De gule ringene er løse strenger. Finn A på to steder." },
    `### Å lese tab

Spor 2 er skrevet som **tabulatur**, eller tab. De fire linjene er strengene, og tallet sier hvilket bånd du skal holde ned. 0 betyr løs streng. Pass på: Den tykkeste strengen, E, står *nederst*.`,
    { f: spor2(), stor: true, t: "Spor 2. I verset spiller bassen tre toner i hver takt. I refrenget spretter den i oktaver." },
    { eks: "Hvilke toner spiller Kim i verset?", los: ["Takt 1: bånd 5 på E-strengen. E, F, Fiss, G, Ass, A. Tonen er A.", "Takt 2: bånd 1 på E-strengen er F.", "Takt 3: bånd 3 på A-strengen. A, B, H, C. Tonen er C.", "Takt 4: bånd 3 på E-strengen er G.", "Tonene er A, F, C, G: grunntonene i akkordene Am, F, C, G. Spor 2 og spor 3 stemmer."] },
    `### Slik lager du en basslinje

**Begynn med grunntonen.** Står det F, spiller du F på det første slaget. Det er alltid riktig.

**Legg til kvinten.** Den har samme bokstav i dur og moll, så den passer til begge. På bassen er den lett å finne: neste streng, to bånd opp.

**Bygg bro med gangtoner.** Fra C til A kan bassen gå om H. Slike toner heter **gangtoner**. De hører ikke til akkorden, men de fører øret videre.

**Lytt til basstromma.** Når basstromme og bass treffer samtidig, blir begge tyngre.`,
    { f: tabfig([["A", 3, 0], ["D", 5, 2], ["A", 3, 4], ["A", 2, 6], ["A", 0, 8], ["D", 2, 10], ["A", 0, 12], ["E", 3, 14]], ["C", "C", "Am", "Am"], { alt: "Basslinje: C og G i takt 1, C og H i takt 2, A og E i takt 3, A og G i takt 4" }), t: "Grunntone og kvint i takt 1 og 3. I takt 2 og 4 er den siste tonen en gangtone på vei videre." },
    { eks: "Lag en basslinje over G i én takt og C i én takt. Bygg den i tre steg.", los: ["**Steg 1, grunntoner:** G G G G og C C C C. Det virker, men ingenting skjer.", "**Steg 2, kvinter:** Fra G er neste streng, to bånd opp, D. Fra C er det G. Sett dem på slag 3: G G D D og C C G G.", "**Steg 3, bro:** Den siste tonen før C skal peke mot C. Et halvt trinn under C ligger H. Bytt den siste D-en: G G D H, og så C.", "I takt 2 kan den siste G-en bli stående. Den er grunntonen i neste runde.", "På halsen: E-streng 3, E-streng 3, A-streng 5, A-streng 2, og så A-streng 3, A-streng 3, D-streng 5, D-streng 5."], f: tabfig([["E", 3, 0], ["E", 3, 1], ["A", 5, 2], ["A", 2, 3], ["A", 3, 4], ["A", 3, 5], ["D", 5, 6], ["D", 5, 7]], ["G", "C"], { takter: 2, b: 440, alt: "Basslinje i to takter: G G D H og C C G G" }) },
    { tab: [["Stil", "Slik går bassen"], ["rock", "samme tone i jevne åttedeler, ofte grunntonen"], ["disco", "hopper i oktaver: dyp på slaget, lys imellom"], ["reggae", "melodisk, med mange pauser"], ["boogie", "klatrer opp og ned akkorden: grunntone, ters, kvint, sekst"], ["jazz", "én tone på hvert slag, som en gåtur"]], t: "Bassen forteller ofte hvilken stil det er før du har hørt resten." },
    { feil: "Bassisten må spille mange toner for å gjøre en god jobb.", rett: "En basslinje på én tone i takten kan være perfekt. Pauser gjør at tonene får tyngde." },
    `### Noter for bass

Bassen leser i **F-nøkkel**. De to prikkene i nøkkelen står på hver sin side av linja for F. Tab viser hvor fingeren skal stå. Noter viser hvilken tone det er, og hvor lenge den varer.`,
    { f: F.noter("A2:2 A2:.5 A2:1.5 | F2:2 F2:.5 F2:1.5 | C3:2 C3:.5 C3:1.5 | G2:2 G2:.5 G2:1.5", { takt: "4/4", nokkel: "f", b: 620, maks: 640, akk: ["Am", "", "", "F", "", "", "C", "", "", "G"], tekst: "A A A F F F C C C G G G" }), t: "Bassen i verset, i F-nøkkel." },
    ...sang("korobeiniki", { t: "Russisk folkemelodi. Mange kjenner den fra et dataspill.", gjor: "1. Bassgruppa spiller bare grunntonen: E, A, E, A, D, A, E, A og så D, A, E, A. Én tone i starten av hver takt.\n2. Legg til kvinten på slag 3: E og H, A og E, D og A.\n3. Melodigruppa lærer takt 5–8 først. De kommer igjen i takt 9–12.\n4. Øk tempoet litt for hver runde. Hvem holder pulsen stødig, melodien eller bassen?" }),
    { gjor: "Har dere ingen bass, kan dere bruke de dypeste tangentene, de tykkeste strengene på en gitar, eller de lengste boomwhackerne. Dere kan også synge basslinja på «dom, dom-dom».", navn: "Bass uten bass" }
  ], oppg: [
    O(1, "Hva heter de fire strengene på en elbass, fra den tykkeste til den tynneste?", "", "E, A, D, G"),
    O(2, "Hvilken tone er det? a) E-strengen, bånd 3 b) A-strengen, løs c) A-strengen, bånd 5 d) D-strengen, bånd 2", "", "a) G b) A c) D d) E"),
    O(3, "Finn kvinten til hver grunntone: a) C b) G c) D d) A", "", "a) G b) D c) A d) E"),
    O(4, "Bassen skal gå fra C til F på fire slag. Skriv to forslag: ett med grunntone og kvint, og ett med gangtoner.", "", "For eksempel C–C–G–G og så F, eller C–D–E–E og så F.", { linjer: 2 }),
    O(5, "Lag en basslinje til Am – F – C – G. Skriv tallene på strengene. Bruk grunntonen på slag 1 i hver takt, og minst to gangtoner eller kvinter. Spill den, eller be noen spille den.", tabfig([], ["Am", "F", "C", "G"], { alt: "Tom tabulatur med fire takter" }), "Sjekk at slag 1 er A, F, C og G: E-streng 5, E-streng 1, A-streng 3 og E-streng 3. Kvintene er E, C, G og D.", { bred: true })
  ] },
  { navn: "Groove", ferd: ["mu6-groove"], km: "KM13721 KM13723", antall: [1, 2, 1, 2, 2], inn: [
    `Idris spiller spor 1. Først verset, så refrenget. I refrenget begynner Teo å vippe med foten uten å merke det selv.

Det er det en **groove** gjør. En groove er et mønster i trommer og bass som går om og om igjen, og som får kroppen til å ville bli med. Det er ikke mange slag som skal til. Det viktige er hvor de står.

### Tre lag

- **Basstromma** er den dypeste. Den spilles med foten.
- **Skarptromma** er sprakende og lys. Slår den på 2 og 4, kaller vi det **backbeat**.
- **Hi-haten** deler slagene i mindre biter og viser hvor fort det går.

I ruter skriver vi en takt med seksten ruter. Fire ruter er ett slag.`,
    { rad: [{ f: ruter({ hihat: "x.x.x.x.x.x.x.x.", skarptromme: "....x.......x...", basstromme: "x.......x.x....." }, { bpm: 108 }), t: "**Rock.** Basstromme på 1 og 3 og et slag til. Backbeat på 2 og 4. Dette er verset på spor 1." }, { f: ruter(TR.refreng, { bpm: 112 }), t: "**Disco.** Basstromme på alle fire slag, og åpen hi-hat midt imellom." }] },
    { rad: [{ f: ruter({ hihat: "x.x.x.x.x.x.x.x.", kantslag: "........x.......", basstromme: "........x......." }, { bpm: 76 }), t: "**Reggae, one drop.** Slag 1 er tomt. Tyngden kommer på 3." }, { f: ruter({ hihat: "x.x.x.x.x.x.x.x.", skarptromme: "....x.......x...", basstromme: "x......x..x....." }, { bpm: 90 }), t: "**Hiphop.** Backbeaten er på plass, men basstromma hopper mellom slagene." }] },
    `Klapp dem før du spiller dem: Basstromma med foten, skarptromma med et klapp på låret.`,
    { eks: "Her er en groove du ikke har sett før. Hva slags er den?", f: ruter({ hihat: "x.x.x.x.x.x.x.x.", skarptromme: "....x.......x...", basstromme: "x..x......x....." }, { bpm: 88 }), los: ["Finn slagene. Slag 1 er rute 1, slag 2 er rute 5, slag 3 er rute 9, og slag 4 er rute 13.", "Skarptromma er i rute 5 og 13. Det er slag 2 og 4, altså backbeat.", "Basstromma er i rute 1, 4 og 11. Rute 1 er på slaget. Rute 4 er rett *før* slag 2, og rute 11 er midt mellom 3 og 4.", "Slag 3 er tomt i basstromma. Den hopper mellom slagene, og tempoet er 88. Det ligner mest på hiphop."] },
    `### Fire på gulvet

Basstromme på alle fire slag har et eget navn på engelsk: **four on the floor**. Fire på gulvet. Det kommer av at basstromma står på gulvet og spilles med foten.

– *Fire på gulvet!* sier Idris. – Det er jo tittelen på låta. De har lagd en discolåt!

Disco vokste fram på klubbene i New York først i 1970-årene. Der danset mange som ikke alltid var velkomne andre steder: svarte og latinamerikanske ungdommer, og homofile. Den jevne basstromma gjorde det lett å finne pulsen og bli med. Den samme basstromma lever i mye dansemusikk i dag.

### Rett eller svingt

Åttedeler kan være **rette**, slik at alle er like lange, eller **svingte**. Da er den første lengre enn den andre: *laaang-kort, laaang-kort*. Rock, disco og reggae er oftest rette. Jazz og mye blues svinger. Si «epler og pærer» jevnt, og si det så som om du halter litt. Da har du begge.`,
    { f: rettsving(), t: "Pulsen er den samme i begge radene. I den svingte raden kommer «og» seinere." },
    `### Der du ikke venter det

En **synkope** er et trykk på et sted der du ikke venter det, for eksempel rett før et slag. I hiphop kommer basstromma ofte slik. Hiphop ble til i Bronx i New York fra 1973. På festene spilte DJ-er den delen av platen der bare trommene var igjen, om og om igjen, fordi det var da folk danset mest.`,
    { visste: "**Tempoet** måles i slag per minutt, bpm. Reggae ligger ofte på 60–90, hiphop på 80–100, og disco på 110–130. To låter kan ha samme trommemønster og likevel kjennes helt ulike, bare fordi tempoet er forskjellig." },
    `### Noe med spor 4

Milan har kopiert spor 1 og spor 4 på gjennomsiktig plast. Han legger dem oppå hverandre og holder dem mot vinduet.

– Se, sier han. – Hvert eneste merke på spor 4 står rett over et trommeslag. Ikke litt ved siden av. *Rett* over. Men bare på én av trommene.`,
    { tenk: "Bla tilbake til spor 1 og spor 4 i begynnelsen av kapittel 1. Hvilken tromme treffer merkene på spor 4, i verset og i refrenget? Er det noen gang et merke der skarptromma eller hi-haten er alene?", svar: "Merkene treffer basstromma hver eneste gang: slag 1, slag 3 og midt mellom 3 og 4 i verset, og alle fire slag i refrenget. Skarptromma har aldri et merke alene. J. har fulgt basstromma nøyaktig." },
    `Den som laget spor 4, brydde seg bare om basstromma.

– Rar melodi, sier Idris. – Hvis det *er* en tromme, passer teori B. V og H er hendene. Venstre, høyre, venstre, høyre. Sånn øver jeg jo.

De lar B stå.`,
    ...sang("linstead_market", { t: "Folkesang fra Jamaica, mye eldre enn reggaen. Sangen ble trykt første gang i 1907. Refrenget her er fra en nyere utgave.", gjor: "1. Syng uten komp. Kjenn etter hvor ordene kommer *før* slaget. Det er synkoper.\n2. La to elever spille one drop: hi-hat på hvert halve slag, og basstromme og kantslag bare på 3. Hold tempoet rolig.\n3. Tangenter eller ukulele spiller korte akkorder på 2 og 4: D, G og A7.\n4. Teksten handler om en som ikke får solgt varene sine på markedet. I flere utgaver er det en mor med sultne barn hjemme. Den er på jamaicansk. Syng den med respekt for hva den forteller, selv om melodien er lett." })
  ], oppg: [
    O(1, "Hvilken stil er det? a) Slag 1 er tomt b) Basstromme på alle fire slag c) Basstromma hopper mellom slagene, og noen rapper", "", "a) reggae (one drop) b) disco c) hiphop"),
    O(2, "Lag en backbeat. Kryss av for skarptromme på 2 og 4 og basstromme på 1 og 3. Legg hi-hat på hvert halve slag.", tommeruter(["hihat", "skarptromme", "basstromme"]), "Skarptromme i rute 5 og 13. Basstromme i rute 1 og 9. Hi-hat i rute 1, 3, 5, 7, 9, 11, 13 og 15.", { bred: true }),
    O(3, "Klapp tre av mønstrene for noen som ikke ser i boka. Klarer de å si hvilken stil det er? Skriv hva de hørte etter.", "", "Svarene varierer. Det tydeligste er basstromma: alle fire slag i disco, bare slag 3 i one drop, mellom slagene i hiphop.", { linjer: 3 }),
    O(4, "Lag din egen groove. Den skal ha backbeat og minst én synkope i basstromma. Gi den et navn og et tempo.", tommeruter(["hihat", "skarptromme", "basstromme"]), "Skarptromme i rute 5 og 13. En synkope er et kryss i basstromma utenfor hovedslagene, for eksempel i rute 4, 8 eller 11.", { bred: true, linjer: 1 }),
    O(5, "Idris vil spille spor 1 som reggae i verset og disco i refrenget. Hva må han endre i trommene, og hva må Alma endre i bassen? Hva kan bli vanskelig i overgangen?", "", "I verset må slag 1 bli tomt, og basstromme og kantslag flyttes til 3. Bassen kan få flere pauser og spille mer melodisk. I overgangen må alle være enige om tempoet, for reggae går vanligvis roligere enn disco. En fill eller en felles inntelling hjelper.", { linjer: 4 })
  ] },
  { navn: "Samspill og roller", ferd: ["mu6-band"], km: "KM13723", antall: [1, 1, 2, 0, 1], inn: [
    `– *Stopp!* roper Alma.

Ingen hører det. Idris spiller en fill som varer i tre takter. Teo har skrudd opp. Hedda synger «la la» høyere og høyere for å høre seg selv. Milan holder for ørene bak mikseren.

Å spille godt og å spille godt *sammen* er to forskjellige ting.

### Hva hver rolle gjør

- **Trommene** holder pulsen og viser hvor delene begynner.
- **Bassen** binder trommer og akkorder sammen.
- **Gitar og tangenter** spiller akkorder, riff eller lange toner i bakgrunnen.
- **Sangen** har melodien og teksten.
- **Den som styrer lyden**, sørger for at alt kan høres.

Trommer og bass kalles ofte **rytmeseksjonen**, gjerne sammen med gitar eller tangenter. Det som spilles under sangen eller en solo, heter **komp**. Et godt komp gjør at den som er foran, låter bedre.`,
    { regel: "- Hører du ikke de andre, spiller du for sterkt.\n- Alle ser på hverandre når en ny del begynner.\n- Ingen spiller mens noen snakker.\n- Mister du tråden: Finn pulsen i foten, og kom inn igjen på 1.", navn: "Bandregler som virker" },
    `### Ett, to, tre, fire

Før første tone kommer **inntellingen**. Den som teller, bestemmer tempoet. Tell alltid i det tempoet dere skal spille, ikke i det tempoet du er nervøs i. Tenk refrenget inni deg først, og tell så.

Andre ord dere trenger: Et **break** er når kompet stopper kort. En **fill** er en liten trommefigur som sier «nå kommer noe nytt». **Tutti** betyr at alle spiller. En **solo** er når én er i sentrum.

### Ikke alle hele tiden

Når alle spiller alt fra start til slutt, har låta ingen steder å gå. Lag en plan for hvem som er med når. Det heter et **arrangement**.`,
    { f: plan(["intro", "vers 1", "refreng", "vers 2", "bro", "refreng"], [["trommer", ".xxx.x", "#e9682d"], ["bass", ".xxxxx", "#3f6ab0"], ["tangenter", "x.xx.x", "#2c8a6e"], ["gitar", "..x.xx", "#d9a21c"], ["sang", ".xxxxx", "#9a4fa3"]], "Plan over hvem som spiller i intro, vers 1, refreng, vers 2, bro og refreng"), stor: true, t: "En plan for en låt. I vers 1 er det bare trommer, bass og sang. Hvor kommer alle inn for første gang?" },
    { eks: "I planen er hver del åtte takter. Hvor mange takter er tangentene med?", los: ["Tangentene er med i intro, refreng, vers 2 og siste refreng. Det er fire deler.", "4 · 8 = 32 takter."] },
    `### Volum og ører

Et band i et lite rom kan bli like høyt som en motorsag. Da er det ikke lurt å skru opp for å høre seg selv. Skru heller ned de andre. Still trommesettet i et hjørne med et teppe under, vend forsterkerne mot dem som skal høre dem, og bruk ørepropper laget for musikk. Ta en pause når det har vært høyt en stund. Hørsel som er borte, kommer ikke tilbake.

### Tre spor av gangen

Eskil finner en øvelse. *Natt i byen* har tre stemmer og de samme akkordene som verset i «Fire på gulvet», i en annen rekkefølge til slutt. Hver stemme er lett. Kunsten er å spille dem sammen.`,
    ...sang("natt_i_byen", { t: "Stemme 1: melodien.", gjor: "1. Del dere i tre grupper: melodi, ostinat og bass. Alle lærer sin stemme alene først.\n2. Bassen begynner alene i to takter. Så kommer ostinatet, og til slutt melodien.\n3. Spill den to ganger: Første gang er melodien sterkest. Andre gang skal ostinatet høres best. Hvem må spille svakere da?\n4. Bytt stemmer, så alle har prøvd alle tre rollene." }),
    { f: F.noter(F.SANGER.natt_i_byen.to, { takt: "4/4", b: 620, maks: 640 }), t: "Stemme 2: ostinatet, et mønster som gjentas med nye toner for hver akkord." },
    { f: F.noter(F.SANGER.natt_i_byen.tre, { takt: "4/4", nokkel: "f", b: 620, maks: 640 }), t: "Stemme 3: bassen. To toner i hver takt." },
    { snakk: "Hvem bestemmer i et band? Kom fram til tre ting dere *må* være enige om, og tre ting hver enkelt kan bestemme selv på sitt instrument." }
  ], oppg: [
    O(1, "Hvem har rollen? a) holder pulsen b) spiller de dypeste tonene c) har teksten d) fyller midten med akkorder", "", "a) trommene b) bassen c) sangen d) gitar eller tangenter"),
    O(2, "Hva er forskjellen på en fill og et break?", "", "En fill er en liten figur som fører fra én del til den neste. I et break stopper kompet kort."),
    O(3, "Se på planen for låta. I hvilken del spiller færrest? I hvilken del er alle med?", "", "I introen er det bare tangenter. Alle fem er med i begge refrengene."),
    O(4, "Hedda hører ikke seg selv, og skrur opp. Da hører ikke Teo seg selv, og skrur opp han også. Forklar hva som skjer videre, og foreslå to løsninger.", "", "Det blir en runddans der alt blir høyere, og til slutt hører ingen noe. Skru ned dem som er sterkest, flytt høyttaleren mot Hedda (en monitor), eller la færre spille i verset.", { linjer: 4 }),
    O(4, "I denne planen er hver del åtte takter. a) Hvor mange takter er gitaren med? b) I hvilken del spiller færrest? c) Hvor mange takter varer låta? d) Hva tror du skjer med lyden når soloen er over?", plan(["vers 1", "refreng", "vers 2", "solo", "refreng"], [["trommer", "xxxxx", "#e9682d"], ["bass", "xxx.x", "#3f6ab0"], ["gitar", ".x.xx", "#d9a21c"], ["sang", "xxx.x", "#9a4fa3"]], "Plan over hvem som spiller i vers 1, refreng, vers 2, solo og refreng"), "a) 3 · 8 = 24 takter b) i soloen (bare trommer og gitar) c) 5 · 8 = 40 takter d) Bassen og sangen kommer tilbake samtidig, så refrenget kjennes ekstra stort."),
    O(5, "Lag et arrangement for «Fire på gulvet» med de tre sporene dere har. Fyll ut hvem som er med i hver del, og forklar hvor låta er størst.", plan(["intro", "vers 1", "refreng", "vers 2", "refreng", "slutt"], ["trommer", "bass", "akkorder", "riff"].map(x => [x, "", "#fff"]), "Tom plan for et arrangement"), "Svarene varierer. Et godt arrangement har færre med i starten, sparer noe til refreng 2 og har minst én tydelig endring fra vers til refreng.", { bred: true })
  ] },
  { navn: "Sang i band og kor", ferd: ["mu6-sang"], km: "KM13721 KM13723", antall: [1, 2, 1, 1, 2], inn: [
    `Hedda har ingenting å gjøre. Det finnes ingen tekst, og det finnes ingen melodi. I tre øvinger har hun sunget «na na» til akkordene.

– Så synger du noe annet mens vi venter, sier Eskil. – Stemmen trenger trening, akkurat som fingrene.

### Først varmer du opp

Stemmen lages av to små leppeformede folder i halsen, **stemmebåndene**. De svinger når lufta fra lungene går forbi. Begynn mildt: pust rolig, nynn med lukket munn, gli opp og ned som en sirene, og syng så en skala. Til slutt trener du ordene. Gjør det vondt, stopper du. En trøtt stemme trenger pause, vann og lite roping.`,
    `### Pust der setningen puster

Du trenger luft, men lytteren trenger mening. Pust der det er naturlig stopp i teksten, ikke midt i et ord. *«Toget går forbi om natta, (pust) og jeg teller alle vinduene.»* Stå med tyngden på begge føtter, slipp skuldrene, og kjenn at magen blir større når du trekker inn lufta.`,
    ...sang("sju_sjoelover", { t: "En oppvarming for lepper og tunge. Skru opp tempoet først når alle ordene er tydelige.", gjor: "1. Syng sakte og tydelig. Alle sj-, skj- og sk-lydene skal høres.\n2. Flytt sangen opp en halvtone for hver runde: C, Ciss, D …\n3. Stopp når det blir ubehagelig høyt, og gå ned igjen." }),
    `### Mikrofonen

Hold den to–tre fingerbredder fra munnen, og pek den mot munnen, ikke mot taket. Synger du sterkt, trekker du den litt unna. Hold aldri hånda rundt gitteret. Da blir lyden grumsete, og høyttaleren kan begynne å hyle.`,
    { f: F.bilde("mikrofon_deler", { navn: true }), t: "En sangmikrofon tar best imot lyd rett forfra. Bakfra hører den nesten ingenting." },
    { visste: "Når en høyttaler hyler, går lyden i ring: Mikrofonen fanger lyden fra høyttaleren, høyttaleren spiller den sterkere, og mikrofonen fanger den igjen. Det heter **feedback**. Stå bak høyttalerne, ikke foran dem." },
    `### Flere stemmer

Når alle synger det samme, er det **unisont**. Da høres dere ut som én stor stemme. Vil dere ha mer, finnes det flere måter:

- **Vekselsang:** En gruppe synger, og en annen svarer.
- **Kanon:** Alle synger det samme, men gruppene begynner etter hverandre.
- **Tostemt:** Noen synger melodien, og andre synger en **andrestemme**. Den ligger ofte en ters under, og da bruker dere bare tonene i skalaen.

I en kanon må akkordene gå i ring, ellers skurrer det når gruppene er på hvert sitt sted. *Vinden blåser* er laget slik at rekken Am – G – F – E7 går igjen hver andre takt.`,
    { les: F.SANGER.vinden_blaaser.t, tekst: "", av: F.SANGER.vinden_blaaser.o + " Kanon for opptil fire grupper.", f: `<div style="max-width:min(26em,75%);margin:auto">${F.kanon("vinden_blaaser", 4, { ganger: 2 })}</div>`, t: "Tallene over notene viser når neste gruppe begynner: for hver andre takt." },
    { gjor: "1. Syng den unisont til alle kan den utenat.\n2. To grupper: Gruppe 2 begynner når gruppe 1 er ved tallet 2.\n3. Prøv tre og så fire grupper. Bli enige om hvor mange ganger dere synger.\n4. Hold for det ene øret hvis du mister din egen stemme.", navn: "Slik gjør dere" },
    { eks: "Lag en andrestemme til to takter: G A G E og F E D. Akkordene er C og G7.", los: ["Finn tersen under hver tone. Tell tre tonenavn ned: G–F–E, A–G–F, G–F–E, E–D–C. Takt 1 blir E F E C.", "Takt 2: F–E–D, E–D–C, D–C–H. Det blir D C H.", "Sjekk slag 1 og 3 mot akkorden. I takt 1 har vi E og E, og begge er med i C (C E G). I takt 2 har vi D og H, og begge er med i G7 (G H D F).", "Alt passer. Hadde en tone skurret på et tungt slag, kunne vi byttet den med den nærmeste tonen i akkorden."], f: F.noter("G4 A4 G4 E4 | F4 E4 D4:2", { takt: "4/4", b: 400, maks: 420, navn: true, akk: ["C", "", "", "", "G7"] }) + F.noter("E4 F4 E4 C4 | D4 C4 B3:2", { takt: "4/4", b: 400, maks: 420, navn: true }) },
    ...sang("rock_my_soul", { b: 720, deler: [[1, 4], [5, 8], [9, 16]], t: "De to delene, takt 1–8 og takt 9–16, har de samme akkordene.", gjor: "1. Alle lærer hele sangen. Det er bare to akkorder: F og C7.\n2. Gruppe 1 synger takt 1–8 om og om igjen. Gruppe 2 synger takt 9–16 om og om igjen, samtidig.\n3. Bytt etter fire runder. Hør hvordan de korte tonene i del 1 fyller hullene i del 2.\n4. Klapp på 2 og 4. Det er backbeaten fra groove-delen." }),
    { snakk: "Sangen er en **spiritual**. Slike sanger ble laget av mennesker som var slaver i USA. Mange av dem handler om himmel og frihet på samme tid. Hvorfor kan det ha vært lurt å synge om noe med ord som kunne bety to ting?" }
  ], oppg: [
    O(1, "Sett riktig ord: a) Alle synger den samme melodien. b) Gruppene begynner etter hverandre. c) Én gruppe spør, en annen svarer.", "", "a) unisont b) kanon c) vekselsang"),
    O(2, "Skriv av linjene i kladdeboka, og sett en strek der du ville pustet: «Jeg går en tur langs havna mens månen kommer fram, og lyset ligger stille på vannet i en dam.»", "", "Best etter «fram,». Trenger du mer luft, kan du puste etter «havna» og etter «stille»."),
    O(3, "Lag en andrestemme en ters under, bare på hvite tangenter. Skriv tonenavnene: C – D – E – D – C", "", "A – H – C – H – A"),
    O(4, "Fire grupper synger «Vinden blåser» (åtte takter) i kanon. Gruppene begynner med to takters mellomrom, og alle synger sangen to ganger. Hvor mange takter går det fra gruppe 1 begynner til gruppe 4 er ferdig?", "", "Gruppe 4 venter 6 takter og synger 16 takter. 6 + 16 = 22 takter."),
    O(5, "Prøv alene med en venn: Den ene synger melodien i «Vinden blåser», den andre synger tersen under i de to første taktene, uten akkorder. Hva var vanskeligst? Skriv to råd til noen som skal prøve det samme.", "", "Svarene varierer. Gode råd er å lære andrestemmen helt alene først, å stå med ryggen til hverandre, å spille stemmen på et instrument mens man synger, og å synge svakt så man hører den andre.", { linjer: 2 })
  ] }
  ], sam: ["Bassen spiller grunntonen på 1, og kan legge til kvint og gangtoner. Tab viser streng og bånd.", "Backbeat er skarptromme på 2 og 4. Disco har basstromme på alle fire slag, og one drop har tyngden på 3.", "Svingte åttedeler er lang–kort. En synkope kommer der du ikke venter det.", "Et arrangement sier hvem som er med når. Komp er det som spilles under.", "Unisont, vekselsang, kanon og tostemt er fire måter å synge sammen på.", "Merkene på spor 4 følger basstromma, og bare den."] }
]; }];
