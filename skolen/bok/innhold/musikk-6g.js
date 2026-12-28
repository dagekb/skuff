/* Musikk 6, kapittel 7: gåten løses, konserten, og leserens eget spor. Rammen og løsningen står øverst i musikk-6.js */
BOKER["musikk-6"].mer = [...(BOKER["musikk-6"].mer || []), () => { const { S, R, C, P, E, G, TX, HA, strek, pil, fig, flate, seri, byste, spor1, spor2, spor4, O, tommelinjer, tommeruter } = BOKER["musikk-6"].v;
const VERS = "E4 | A4 A4 C5 B4 | A4 G4 F4 G4 | G4 G4 E4 G4 | G4 A4 B4 B4 | C5 C5 B4 A4 | A4 A4:.5 C5 A4:.5 G4 | G4 E4 G4 A4 | B4 A4 G4 r", VTXT = "Det lå en låt på fi-re ark i kof-fer-ten vi bar med hjem. Tre spor var grei-e. Num-mer fi-re var skre-vet u-ten ord av hvem?";
const V1 = [VERS.split(" | ").slice(0, 5).join(" | "), VTXT.split(" ").slice(0, 14).join(" ")], V2 = [VERS.split(" | ").slice(5).join(" | "), VTXT.split(" ").slice(14).join(" ")];
const VAKK = ["", "Am", "", "", "", "F", "", "", "", "C", "", "", "", "G", "", "", "", "Am", "", "", "", "F", "", "", "", "", "C", "", "", "", "G", "", "", ""];
const REF = "A4 A4:.5 A4:.5 C5 A4 | B4 B4:.5 A4:.5 G4:2 | A4 A4:.5 B4:.5 C5 C5:.5 B4:.5 | A4 G4:.5 E4:.5 A4:2 | A4 A4:.5 A4:.5 C5 A4 | B4 B4:.5 C5:.5 D5:2 | C5 C5:.5 B4:.5 C5 G4:.5 G4:.5 | E4 E4:.5 D4:.5 C4:2", RTXT = "Fi-re på gul-vet, sok-ker og sko, ven-stre og høy-re, og én blir til to. Fi-re på gul-vet, al-le får plass, ett spor til føt-ter og ett spor til bass.";
const RAKK = ["F", "", "", "", "", "G", "", "", "", "Am", "", "", "", "", "", "Am", "", "", "", "F", "", "", "", "", "G", "", "", "", "C", "", "", "", "", "", "C", "", "", ""];
const noter = (n, tekst, akk) => F.noter(n, { takt: "4/4", b: 460, maks: 640, tekst, akk });
// Scenen i kulturhuset sett ovenfra
const scene = () => { const m = (x, y, n, t, f) => C(x, y, 19, f, 2.2) + TX(x, y + 6, n, { s: 17, f: "#fff" }) + (t ? TX(x, y + 38, t, { s: 15 }) : ""); return fig(640, 380, R(0, 0, 640, 380, "#e9e3d6", 8) + R(60, 12, 520, 150, "#8b5a3a", 6, 2.4) + TX(320, 36, "SCENEN", { s: 16, f: "#fff" })
  + R(130, 46, 96, 82, "#b9835b", 6, 1.6) + R(272, 46, 96, 82, "#b9835b", 6, 1.6) + R(414, 46, 96, 82, "#b9835b", 6, 1.6) + [["trommer", 178], ["bass", 320], ["tangenter", 462]].map(([t, x]) => TX(x, 93, t, { s: 16, f: "#fff" })).join("")
  + R(225, 180, 170, 150, "#f3e2c4", 4, 2.6, "#c98a12") + TX(310, 262, "4 x 4 m", { s: 20 }) + TX(310, 206, "fritt gulv", { s: 16, v: 600 }) + R(140, 214, 50, 62, "#3a3f4d", 6, 2.4) + C(165, 232, 9, "#8b91a0") + C(165, 256, 13, "#8b91a0") + TX(165, 298, "høyttaler", { s: 15 }) + TX(165, 316, "på gulvet", { s: 15 }) + C(450, 238, 18, "#c8372d", 2.4) + TX(450, 278, "sang", { s: 15 }) + C(510, 216, 18, "#2c8a6e", 2.4) + TX(530, 256, "tolk", { s: 15 }) + C(310, 354, 14, "#46566e", 2.4) + TX(334, 360, "den som nikker", { s: 15, a: "start" }), "Kart over scenen: trommer, bass og tangenter på scenen, fritt gulv foran, en høyttaler på gulvet til venstre, sang og tolk til høyre", 640); };
const linjetabell = rader => fig(620, rader.length * 58 + 6, rader.map((t, i) => R(3, 3 + i * 58, 614, 54, i % 2 ? "#f3f5f9" : "#fff", 4, 1.4, "#8b91a0") + TX(16, 35 + i * 58, t, { s: 16, a: "start" }) + strek(`M250 ${42 + i * 58}H604`, "#8b91a0", 1.2)).join(""), "Skjema med tomme linjer: " + rader.join(", "), 640);
const applaus = () => fig(620, 210, flate(0, 0, 620, 210, ["#2b3355", "#4a4f7d"], 10) + ["#f3cfae", "#7d4d31", "#e6b78c", "#f8dcc6", "#a8714d", "#d9a67c", "#5c3a28"].map((f, i) => { const x = 60 + i * 83, y = 150 - (i % 2) * 14, a = ["#c9472f", "#1d7a72", "#5a55b4", "#d58a12", "#2f6b3f", "#a8466f", "#e0b23c"][i]; const hand = (hx, hy) => strek(`M${hx < x ? x - 24 : x + 24} ${y + 40}L${hx} ${hy + 14}`, a, 13) + seri(5, k => { const v = (-70 + k * 32) * Math.PI / 180; return strek(`M${hx} ${hy}L${hx + 17 * Math.sin(v)} ${hy - 17 * Math.cos(v)}`, f, 5.500); }) + C(hx, hy + 3, 8.500, f) + strek(`M${hx - 22} ${hy - 8}q-5 8 0 16M${hx + 22} ${hy - 8}q5 8 0 16`, "#f6c453", 2); return P(`M${x - 32} 210C${x - 30} ${y + 34} ${x - 14} ${y + 26} ${x} ${y + 26}C${x + 14} ${y + 26} ${x + 30} ${y + 34} ${x + 32} 210Z`, a, 2) + hand(x - 28, y - 46 + (i % 3) * 5) + hand(x + 28, y - 42 - (i % 3) * 5) + E(x, y, 18, 22, f, 2) + P(`M${x - 19} ${y - 2}C${x - 20} ${y - 32} ${x + 20} ${y - 32} ${x + 19} ${y - 2}C${x + 10} ${y - 14} ${x - 10} ${y - 14} ${x - 19} ${y - 2}Z`, ["#7a3d22", "#17110f", "#2a1d18", "#e2bd68", "#17110f", "#8f5a33", "#1c1513"][i], 1.6) + C(x - 6, y + 1, 2.2, S) + C(x + 6, y + 1, 2.2, S) + strek(`M${x - 6} ${y + 10}q6 6 12 0`, S, 2); }).join(""), "Folk på rad med hendene i været. De vifter med fingrene.", 620);
return [
/* ================= 7 ================= */
{ navn: "Lørdag 12. desember", laer: ["samle spor til en forklaring", "tenke over hva musikk betyr for hvem du er", "lage en konsert der alle kan være med", "sette ord på en musikkopplevelse", "lage et helt spor fra start til slutt"],
  inn: [
    `Hedda skriver brevet sju ganger. Den sjuende gangen er det kort.

*Hei Jarle! Vi har funnet spor 4 og danset det. Får vi bruke det lørdag 12. desember? Er det sant at du laget det i en gang med tregulv? Hilsen Hedda og Siste rest.*

Under limer Milan inn et bilde av føttene på teipen, og bak på arket skriver Alma adressen sin og en e-postadresse til Eskil. Toni tar bilde av begge sidene og sender dem samme kveld. Arket kommer etter i posten.

De har sporene. Alle sammen. Nå har du dem også.`
  ],
  del: [
  { navn: "Hvem er J.?", antall: 0, km: "KM13724", inn: [
    { f: linjetabell(["Lappen: «Send arkene!»", "Brevet: «jeg må kjenne den»", "Brevet: «Nikk meg inn»", "Brevet: «så det på munnen»", "Høyttaleren på gulvet", "Toni: «Det nytter ikke å ringe»"]), stor: true, t: "Skriv hva hvert spor kan bety. Bruk blyant." },
    { tenk: "Skriv svaret ditt: Hvem er Jarle, og hvorfor er spor 4 skrevet på papir? Prøv å forklare alle de seks sporene med *én* tanke.", svar: "Jarle er døv. Han kunne ikke få låta på kassett, så alt måtte skrives ned og sendes. Han leser på munnen, kjenner basstromma gjennom gulvet og begynner når han ser fire nikk. Derfor hjelper det ikke å ringe.", linjer: 4 },
    `### Fredag 4. desember

Svaret kommer som e-post, og Eskil skriver det ut. De leser det i ring på gulvet.`,
    { les: "Brevet fra Jarle", tekst: "Hei Siste rest!\n\nJeg måtte sette meg da jeg så bildet. Det *er* trinnene mine. Snurren i takt fire hadde jeg glemt!\n\nJeg er døv. Det har jeg vært siden jeg var liten. I 1987 gikk jeg på en skole for døve i en annen by, og vi bodde der. Lo er nabogutten min, og han hadde lært seg tegnspråk da vi var små. De tre laget låta. Jeg laget dansen. Toni sendte arkene i posten, og jeg fylte ut spor 4 i gangen der det var tregulv.\n\nLørdag 17. oktober sto jeg på kaia med skoene i en pose. Det var storm, og båten gikk ikke. Vi hadde ikke mobil. De tre sto i Kjelleren og ventet. De ville ikke spille uten meg. Så ble det ikke noe av, og så ble vi voksne.\n\nDere spør om gulvet. På tregulv kjenner jeg de dype tonene i beina, hvis høyttaleren står rett på. På betong kjenner jeg nesten ingenting. Men *mest* teller jeg, og så ser jeg på foten til Toni. Folk tror ofte at døve «hører med føttene». Det gjør vi ikke. Jeg har øvd mye, det er alt.\n\nNoen døve er glade i musikk, og andre bryr seg ikke om det. Akkurat som dere som hører. Jeg er glad i dans.\n\nSelvfølgelig får dere bruke sporet. Men jeg har et spørsmål. Båten går 14.10 ennå. Er det plass til én til?\n\nJarle" },
    `Ingen sier noe på en stund.

– *Kassetten kan dere beholde*, sier Idris. – Det var ikke fordi J. var sur. Han hadde ikke bruk for den.

– Og *vi sees*, sier Hedda. – Han skrev aldri «vi høres».

– Vi lette etter en feil på arket, sier Milan. – Det var ikke noe feil med det. Det var bare vi som ikke spurte hvem det var til.`,
    { tab: [["Sporet", "Det vi trodde", "Det det var"], ["V og H", "toner, hender, høyttalere", "venstre og høyre fot"], ["Pilene, prikken, rundingen", "opp og ned", "retning, samle, snurr"], ["Merkene følger basstromma", "en ekstra tromme", "stegene lander på slagene"], ["«Send arkene!»", "at J. var streng", "arkene var det Jarle kunne lese"], ["«Nikk meg inn»", "en vane", "slik så han når han skulle begynne"], ["Høyttaler på gulvet", "rar plassering", "da kjenner han basstromma"], ["Fritt gulv, 4 x 4 meter", "mye plass", "scenen til en danser"]], t: "Slik henger sporene sammen." },
    `### Tegnspråk

**Norsk tegnspråk** er et eget språk med egen grammatikk. Det er ikke norsk med hendene, og det er ikke likt i alle land. Siden 2022 står det i språkloven at norsk tegnspråk er landets nasjonale tegnspråk, og at det er like mye verdt som norsk.

Slik har det ikke alltid vært. Den første skolen for døve i Norge åpnet i Trondheim i 1825, og den som startet den, Andreas Christian Møller, var selv døv. Men seinere var det i mange år lite tegnspråk i timene. Elevene skulle lære å snakke og lese på munnen. Tegnspråket levde videre på sovesalene og i skolegården, fordi elevene lærte det av hverandre. Fra 1980-årene fikk det plass i klasserommene igjen.

### Musikk på flere måter

- **Evelyn Glennie** fra Skottland er en av verdens mest kjente slagverkere. Hun mistet det meste av hørselen som barn. Hun spiller ofte barbeint for å kjenne vibrasjonene.
- **Signmark** (Marko Vuoriheimo) fra Finland er døv og rapper på tegnspråk, med rytme i hendene.
- På mange konserter står det **tegnspråktolker** som framfører tekstene, med rytme og stemning.`,
    { f: F.sim("streng"), t: "Lyd er svingninger. En streng som svinger, setter luft, bord og gulv i bevegelse. De dype tonene kjennes best." },
    { gjor: "1. Sett en høyttaler rett på et tregulv eller et bord, og spill musikk med tydelig bass, ikke for sterkt.\n2. Legg håndflaten på bordet. Hva kjenner du? Prøv også med en ballong mellom hendene.\n3. Skru ned til dere som hører, nesten ikke hører noe. Kan dere fortsatt klappe på slaget? Hva følger dere da?\n4. Prøv å begynne sammen uten å telle høyt. Finn et tegn alle kan se.", navn: "Kjenn, se, tell" },
    `### Musikk og hvem du er

Toni er trommeslager når hun kjører hjullaster også. Hun slår takten på rattet. Kim ble en som står bak og får andre til å danse. Lo lærte tegnspråk for å snakke med nabogutten, og i dag er han tolk.

Musikk kan være en del av hvem du er: språket i sangene hjemme, joiken noen har fått, korpset du vokste opp i, låta dere alltid spiller i bilen. Den kan vise at du hører til et sted. Den kan også være en måte å være *annerledes* på. Begge deler er lov, og det kan endre seg. Du trenger ikke like det samme som i fjor.

For **døve** er tegnspråket og fellesskapet en viktig del av identiteten for mange. Da er det å være døv ikke en feil som skal rettes, men et språk og en måte å være i verden på.`,
    { snakk: "Når har musikk eller dans gjort at du følte deg som en del av noe? Når har den gjort det motsatte? Du bestemmer selv hvor mye du vil fortelle." }
  ], oppg: [
    O(1, "Hva heter det nasjonale tegnspråket i Norge? Er det likt i alle land?", "", "Norsk tegnspråk. Nei, tegnspråk er forskjellige fra land til land."),
    O(2, "Hvordan visste Jarle når han skulle begynne, og hvordan holdt han takten? Finn to ting i brevene.", "", "Toni nikket fire ganger. Han telte og så på foten til Toni. På tregulv kjente han også basstromma."),
    O(3, "Hvorfor er setningen «døve hører med føttene» ikke sann? Skriv den om så den stemmer.", "", "De kan kjenne svingninger, men det er ikke det samme som å høre, og for mange er synet og tellingen viktigst. For eksempel: «Noen døve dansere kjenner dype toner i gulvet, og de fleste teller og ser.»", { linjer: 2 }),
    O(4, "Lag en spilleliste på fem låter som sier noe om deg. Skriv én setning til hver: hvorfor er den med?", "", "Svarene varierer. Det er ingen som har rett eller galt om sin egen liste.", { linjer: 6 }),
    O(5, "Se på tabellen «Slik henger sporene sammen». Klassen gjettet feil fire ganger. Hvilken antakelse hadde alle de gale teoriene felles? Skriv tre–fire linjer.", "", "Alle teoriene gikk ut fra at spor 4 var noe man skulle *høre*: en melodi, en tromme, en høyttaler, eller ingenting. Ingen tenkte på at et spor kunne være for noen som ikke hører, og at det kunne være noe man *ser*.", { linjer: 4 })
  ] },
  { navn: "Konserten", antall: 0, km: "KM13726 KM13721", inn: [
    `En konsert begynner lenge før noen spiller. Siste rest har en uke.

### Planen

En god konsertplan svarer på: *Hva* skal vi spille, *i hvilken rekkefølge*, *hvem* gjør hva, *hva* trenger vi, og *hvordan* får alle med seg det som skjer? Det siste har de aldri tenkt på før. Nå er det det første de tenker på.`,
    { f: scene(), stor: true, t: "Kartet Alma tegnet til vaktmesteren i kulturhuset." },
    { regel: "1. Sett den nest beste låta først og den beste sist.\n2. Veksle mellom raskt og rolig, sterkt og svakt.\n3. Skriv hvem som sier hva mellom låtene. Korte setninger.\n4. Øv på å gå inn, bukke og gå ut.\n5. Øv på hva dere gjør når noe går galt: fortsett, og finn eneren.", navn: "Rekkefølge og rutiner" },
    { tab: [["Tid", "Hva", "Hvem"], ["0:00", "Velkommen, på norsk og tegnspråk", "Hedda og Lo"], ["0:40", "Mandagsblues", "alle, solo på klokkespill"], ["3:10", "Pulsen i meg", "hele 6A, med kroppen"], ["5:00", "Hedda forteller om kofferten", "Hedda og Lo"], ["6:00", "Fire på gulvet", "alle, og én til"], ["8:30", "Takk", "alle"]], t: "Ti minutter er ikke så lenge. Skriv tidene." },
    `### Nerver

Raskt hjerte, kalde hender og tørr munn er kroppen som gjør seg klar. Pust ut lenger enn du puster inn. Spill første takt inni deg. Se på noen du liker. Nesten alle på en scene er nervøse, også de som har gjort det i førti år.

### Alle skal få det med seg

Det koster lite å tenke på flere: en plass foran der man ser tolken, programmet skrevet på papir med tekstene i, en rampe til scenen, et sted å gå hvis det blir for mye lyd, og ørepropper i en skål ved døra.

### Klokka 14.10

Båten legger til i lett snøvær. En mann med grått hår går i land. Han har en pose i hånda. Oppi er det et par sko.

Alma har øvd på det hele uka. Nå gjør hun tegnet akkurat slik Lo har vist henne. *Takk.* Det skulle vært *hei*, men Jarle ler så skuldrene rister.

Han prøver gulvet i kulturhuset med hælen. Tre. Han nikker. Så peker han på den teipede firkanten, på de fem og på seg selv, og løfter øyebrynene.

– Han spør hvem som nikker ham inn, sier Lo.

Det blir stille. Idris må se på trommene. Teo ser på tangentene.

– Jeg kan, sier Milan.

Alle snur seg.

– Jeg trenger ikke stå *på* scenen, sier han. – Bare foran.`,
    { f: F.bilde("konsert", { navn: true }), stor: true, t: "En konsert har mange jobber. Hvor mange av dem ser publikum aldri?" },
    `Etter seks minutter er det bare «Fire på gulvet» igjen.

Kulturhuset er fullt. Jarle står i firkanten med skoene fra posen på. Toni sitter på første rad med hendene på knærne. Kim står bakerst, for hun klarer ikke å sitte. Milan står på gulvet med ryggen til to hundre mennesker og ser på én av dem.

Han nikker. En. To. Tre. Fire.

*V fram.*

Basstromma kommer i det samme. Høyttaleren står rett på gulvet, og folk på de første radene kjenner det i skosålene. Hedda synger, og Lo synger med hendene. Bassen går opp en oktav i refrenget. I takt fire snurrer Jarle, og så snurrer hele 6A, tjueto stykker langs veggene, *venstre-høyre-venstre-samle*, for dem har Siste rest lært det i all hemmelighet.

Det er trettini år og åtte uker for seint. Det er helt i takt.

Etterpå klapper noen. Så ser de på Lo, og så på Jarle, og en etter en løfter de hendene og vifter med fingrene i lufta, til hele salen er full av hender og nesten ikke lager en lyd.`,
    { f: applaus(), stor: true, t: "Applaus på tegnspråk." },
    `### Å sette ord på det

Hvordan forteller du om en konsert til en som ikke var der? «Den var bra» hjelper ikke. Prøv fire trinn:

1. **Rammen:** Hvem, hvor, når? Hva sto på programmet?
2. **Det du hørte og så:** Velg *ett* øyeblikk. Beskriv det med fagord og bilder.
3. **Det som skjedde med deg:** Hva kjente du, og når skiftet det?
4. **Vurderingen:** Hva virket, og hva ville du endret? Gi en grunn.`,
    { les: "Fra klasseavisa", tekst: "**Fire på gulvet, for første gang**\n\nLørdag spilte Siste rest i kulturhuset. De hadde ti minutter.\n\nDet beste skjedde før siste refreng. Bassen tok pause i to slag, og det ble et hull. I det hullet hørtes bare skoene til danseren. Jeg har aldri tenkt på at sko er et instrument.\n\nJeg ble varm i ansiktet, og jeg vet ikke hvorfor.\n\nStarten var litt rotete. Bluesen gikk for fort, og sangen druknet i første vers. Det ordnet de på miksepulten etterpå.\n\nJeg ville ha spart velkomsttalen til midten. Men jeg ville ikke ha endret ett eneste steg.", av: "Skrevet av en elev i 6B" },
    { f: F.bilde("lytteskjema", { navn: true }), t: "Et lytteskjema gjør det lettere å huske. Skriv stikkord mens det skjer, og setninger etterpå." }
  ], oppg: [
    O(1, "Hvilke av opplysningene hører til rammen i en anmeldelse? a) Lørdag 12. desember b) Jeg fikk gåsehud c) kulturhuset i Lauvsund d) Bassen var for svak", "", "a) og c)"),
    O(2, "Les anmeldelsen på nytt. Finn én beskrivelse, én følelse og ett forslag til endring.", "", "Beskrivelse: Bassen tok pause i to slag, og bare skoene hørtes. Følelse: Jeg ble varm i ansiktet. Endring: Velkomsttalen kunne vært spart til midten."),
    O(3, "Lag et program på ti minutter for klassen din. Skriv rekkefølge, tid og hvem som gjør hva.", linjetabell(["1.", "2.", "3.", "4."]), "Svarene varierer. Regn sammen tidene, og husk tid til å gå inn og ut.", { bred: true }),
    O(4, "Regn ut: Hvor mange år og uker er det fra lørdag 17. oktober 1987 til lørdag 12. desember 2026? Stemmer det boka sier?", "", "Fra 17. oktober 1987 til 17. oktober 2026 er det 39 år. Fra 17. oktober til 12. desember er det 14 dager i oktober, 30 i november og 12 i desember, altså 56 dager. Det er 8 uker. Ja, det stemmer."),
    O(5, "Skriv en anmeldelse av en konsert, en danseforestilling eller en øving du har vært på. Bruk de fire trinnene og minst tre fagord.", "", "Svarene varierer. Sjekk at det finnes ett bestemt øyeblikk i teksten, og at vurderingen har en grunn.", { linjer: 10, bred: true })
  ] },
  { navn: "Spor 5: ditt eget", antall: 0, km: "KM13721 KM13722", inn: [
    `Her er hele låta. De gamle arkene hadde ingen tekst, så den laget Hedda i november. Melodien fant Milan på klokkespillet.

Alt i «Fire på gulvet» er laget til denne boka: teksten, melodien, riffet og stegene. Du kan fritt synge, spille, danse og endre den.`,
    { les: "Fire på gulvet: verset", tekst: "", av: "Laget til Musikk 6.", f: noter(V1[0], V1[1], VAKK.slice(0, 17)), t: "De fire første taktene. Den første tonen er en opptakt. Tempo: 108 bpm." },
    { f: noter(V2[0], V2[1], VAKK.slice(17)), stor: true, t: "Resten av verset." },
    { f: noter(REF, RTXT, RAKK), stor: true, t: "Refrenget." },
    `Se hvordan teksten og melodien hjelper hverandre. Verset ligger lavt og går mest trinnvis, som når noen forteller. I refrenget kommer to raske toner rett etter eneren, så det spretter. Den høyeste tonen, D, faller på *plass*. Der er det flest som synger med.`,
    { les: "Versene", dikt: true, tekst: "**1.** Det lå en låt på fire ark\ni kofferten vi bar med hjem.\nTre spor var greie. Nummer fire\nvar skrevet uten ord – av hvem?\n\n**2.** En dag la noen arket ned\npå gulvet, og da skjønte vi:\nen venstre fot, en høyre etter,\nog hele gåten var forbi.\n\nRefreng:\nFire på gulvet, sokker og sko,\nvenstre og høyre, og én blir til to.\nFire på gulvet, alle får plass,\nett spor til føtter og ett spor til bass." },
    { gjor: "1. **Trommer:** spor 1 fra kapittel 1. Alle fire slag på basstromma i refrenget.\n2. **Bass:** A – F – C – G i verset, og F – G – A – A – F – G – C – C i refrenget. Én tone på hvert slag, eller basslinja fra spor 2.\n3. **Akkorder:** Am – F – C – G, ett grep i hver takt. Refreng: F – G – Am – Am – F – G – C – C.\n4. **Riff:** som mellomspill før hvert vers.\n5. **Dans:** verset danses to ganger og refrenget to ganger. Fire nikk først.\n6. **Form:** riff, vers 1, refreng, riff, vers 2, refreng, refreng.", navn: "Slik setter dere det sammen" },
    { f: F.formkart(["riff", "vers", "refreng", "riff", "vers", "refreng", "refreng"], { takter: [4, 8, 8, 4, 8, 8, 8] }), t: "48 takter med fire slag er 192 slag. I 108 bpm varer det omtrent 1 minutt og 47 sekunder." },
    `### Det femte sporet

Kvarts 4 hadde bare plass til fire. Det har ikke du. Hva mangler låta? Et rop? En fløyte? En rap? Noe man lukter, ser eller kjenner? Lag et spor 5, og skriv det slik at en fremmed om trettini år kan forstå det. Husk det Siste rest lærte: Forklar hva tegnene betyr. Og tenk på hvem arket er til: Skal det leses, høres, danses eller smakes på?`,
    { f: fig(640, 470, R(0, 0, 640, 470, "#fbf9ef", 6, 2, "#9a927c") + R(0, 0, 640, 34, "#c7d0dc", 6) + TX(20, 24, "SPORARK", { s: 18, a: "start", v: 800 }) + ["Låt:", "Spor: 5", "Laget av:"].map((t, i) => TX(24 + i * 205, 66, t, { s: 17, a: "start", v: 600 })).join("") + strek("M62 74H210M516 74H616", "#9a927c", 1.2) + TX(24, 108, "Tegnene mine betyr:", { s: 17, a: "start", v: 600 }) + strek("M190 114H616M24 144H616", "#9a927c", 1.2)
      + ["Vers", "Refreng"].map((t, d) => TX(24, 176 + d * 146, t, { s: 18, a: "start", v: 800 }) + seri(4, j => TX(88, 203 + d * 146 + j * 27, "takt " + (j + 1), { s: 15, a: "end", v: 600 }) + seri(16, i => R(98 + i * 32.4, 184 + d * 146 + j * 27, 31, 25, i % 8 < 4 ? "#fff" : "#e8ebf0", 2, 1, "#a9aeb8")))).join("") + seri(4, k => TX(114 + k * 129.6, 176, k + 1, { s: 15, v: 600 })), "Et tomt sporark med plass til tegnforklaring, fire takter vers og fire takter refreng", 640), stor: true, t: "Ditt ark. Fire ruter er ett slag." },
    { f: tommelinjer(3, 4), stor: true, t: "Trenger du noter, er det plass her." },
    `Kofferten står på musikkrommet nå. Alle får låne den. I lokket sitter det en ny lapp, ved siden av den gamle:

> *Kassetten finnes ikke lenger.*
> *Arkene ligger under.*
> *Legg gjerne i et til.*`
  ], oppg: [
    O(1, "Hvor mange takter er det i ett vers og ett refreng til sammen i «Fire på gulvet»?", "", "8 + 8 = 16 takter (og en opptakt)."),
    O(2, "Hvilken rolle har akkorden Am i verset og C i slutten av refrenget? Hvor kjennes det mest ferdig?", "", "Am er hjemme i verset, og C er hjemme på slutten av refrenget. Refrenget kjennes ferdig fordi melodien lander på C over C-akkorden. Verset slutter på G og vil videre."),
    O(3, "Skriv vers 3. Det skal ha 8, 8, 9 og 8 stavelser, og linje 2 og 4 skal rime.", "", "Svarene varierer. For eksempel: «Nå ligger arkene på rad / på hylla ved et vindu her. / Det femte sporet lages siden / av hvem som helst som kommer nær.» Klapp stavelsene: 8, 8, 9, 8.", { linjer: 4 }),
    O(4, "Bytt spor 5 med en annen. Spill eller framfør det *bare* etter arket, uten å spørre. Hva ble annerledes enn du mente? Skriv hva du vil endre på arket.", "", "Svarene varierer. Det som ble misforstått, trenger ofte en tegnforklaring, et tempo eller et eksempel.", { linjer: 4 }),
    O(5, "Lag en helt ny låt på minst 16 takter med vers og refreng. Skriv tekst, akkorder, trommer og en melodi. Bruk arkene i boka, og før logg underveis.", "", "Svarene varierer. Sjekk at refrenget skiller seg fra verset, at teksten har jevne stavelser, at melodien passer til akkordene på 1, og at noen andre kan spille låta etter arket.", { linjer: 3 })
  ] }
  ], sam: ["Jarle er døv. Han laget dansen på papir, og derfor måtte arkene sendes.", "Norsk tegnspråk er et eget språk, likeverdig med norsk.", "Musikk og dans kan oppleves ved å høre, se, kjenne og telle.", "Musikk kan være en del av hvem du er, og det kan endre seg.", "En god anmeldelse har en ramme, ett tydelig øyeblikk, en opplevelse og en begrunnet vurdering.", "Skriv alltid hva tegnene dine betyr. Du vet ikke hvem som finner arket."] }
]; }];
