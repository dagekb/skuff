/* Naturfag 7, kapittel 5: under oss og over oss. Her blir gåten løst: 5A skjelv, 5B grotter blir til i marmor, 5C havet har stått høyere, 5D rytmen er 24 timer og 50 minutter, 5E månen og tidevannet.
   Klokkeslettene for flo og fjære er Kartverkets beregninger for Narvik høsten 2026. */
{
const { S, ROD, UT, INN, BERG, LYSB, MORKB, LAMPE, MARMOR, SJO, SERIF, P, C, E, R, G, TX, strek, pil, fig, inn, seri, kast, TV, DAGER, kl, datonavn, snur, doegn, vindpunkt, sprekkside, tavla, LOGG, snitt, langs, hjelm, flytkort, diagram } = BOKER["natur-7"].v;

/* Åpningen: månen over fjellet, lagene under */
const oppned = () => fig(660, 430, R(0, 0, 660, 430, "#1d2547", 8, 0) + [[60, 50], [150, 26], [246, 74], [330, 30], [420, 60], [610, 120], [96, 110], [580, 40], [370, 104]].map(([x, y], i) => C(x, y, i % 3 ? 2 : 3, "#fff", 0)).join("") + C(510, 76, 40, "#f4efdc", 3) + C(498, 66, 8, "#d8d1b8", 0) + C(522, 88, 11, "#d8d1b8", 0) + C(528, 60, 5, "#d8d1b8", 0) + P("M0 232H210L262 190L318 140L352 152L396 104L440 150L486 158L560 210L660 226V300H0Z", "#59627e", 3) + P("M0 232H214C196 250 176 262 150 284H0Z", SJO, 3) + P("M0 284H150C240 276 420 280 660 270V338C440 350 200 340 0 350Z", "#8d8597", 3) + P("M0 350C200 340 440 350 660 338V392C440 402 220 392 0 404Z", "#d9774a", 3) + P("M0 404C220 392 440 402 660 392V430H0Z", "#f0b13c", 3) + R(372, 226, 16, 14, LAMPE, 3, 2.4) + strek("M380 220V188", "#fff", 3, 'stroke-dasharray="6 7"') + TX(380, 178, "?", { s: 34, f: "#fff" }) + TX(92, 262, "fjorden", { s: 20, f: "#fff" }) + TX(400, 240, "tunnelen", { s: 18, f: "#fff", a: "start" }) + TX(330, 318, "jordskorpa", { s: 20, f: "#fff" }) + TX(330, 379, "varm, seig stein", { s: 20 }) + TX(454, 84, "månen", { s: 20, f: "#fff", a: "end" }) + R(0, 0, 660, 430, "none", 8, 2.6), "Fjellet Skorva om natta. Månen står over fjorden og fjellet. Under fjellet ligger jordskorpa og den varme, seige steinen", 600);
/* Strikkforsøket */
const strikk = () => fig(520, 190, R(0, 0, 520, 190, "#f6efe2", 10, 0) + R(20, 128, 480, 20, "#caa56e", 3, 2.6) + strek("M30 134H490", "#8f6f42", 3, 'stroke-dasharray="2 5"') + R(70, 74, 110, 54, "#e9e2f4", 6, 3) + [[92, 82], [122, 80], [150, 84]].map(([x, y]) => E(x, y - 6, 15, 11, "#8d8597", 2.4)).join("") + strek("M180 104L200 96L216 112L232 96L248 112L264 96L280 104", "#c8463a", 5) + R(280, 92, 74, 24, "#f3cfa6", 12, 2.6) + pil(368, 104, 440, 104, S, 4) + [0, 1, 2, 3, 4, 5, 6].map(i => strek(`M${184 + i * 28} 156V${i % 2 ? 164 : 170}`, S, 2.4)).join("") + strek("M184 156H352", S, 2.4) + TX(362, 172, "linjal", { s: 18, a: "start" }) + TX(125, 50, "eske med steiner", { s: 19 }) + TX(230, 80, "strikk", { s: 19 }) + TX(404, 82, "dra sakte", { s: 19 }) + R(0, 0, 520, 190, "none", 10, 2.6), "En eske med steiner blir dratt sakte bortover et sandpapir med en strikk. En linjal ligger ved siden av strikken", 460);
/* Sukkergrotta */
const sukker = () => fig(400, 270, R(0, 0, 400, 270, "#eaf2f8", 10, 0) + P("M80 60H250V236Q250 246 240 246H90Q80 246 80 236Z", "#fff", 3) + seri(3, r => seri(5, k => R(86 + k * 32, 132 + r * 36, 31, 35, "#fffdf6", 2, 1.6, "#a7a08f"))) + P("M118 132C116 150 128 156 132 172C140 198 176 186 190 204C202 222 226 214 248 222V240H176C160 232 138 226 124 204C108 186 104 156 106 132Z", "#8ec7ea", 2.6) + P("M82 112C120 104 210 106 248 112V132H82Z", "#6fa35c", 2.8) + C(112, 121, 5, "#1f2033", 0) + P("M112 84C104 94 106 102 112 102C118 102 120 94 112 84Z", "#4e9fd6", 2) + P("M96 14L128 14L120 62L112 74L104 62Z", "#dbeaf3", 2.6) + [["dråper", 140, 84], ["leire med hull", 262, 126], ["sukkerbiter", 262, 164], ["en hule!", 262, 222]].map(([t, x, y]) => TX(x, y, t, { s: 18, a: "start" })).join("") + R(0, 0, 400, 270, "none", 10, 2.6), "Et glass med sukkerbiter under et lokk av modelleire. Vann drypper gjennom et hull i leira og lager en hul gang i sukkeret", 330);
/* Fjellsiden med marin grense */
const strandlinje = () => fig(640, 330, R(0, 0, 640, 330, "#dfeaf6", 8, 0) + P("M0 290H150C230 262 300 190 380 128C440 82 520 60 640 34V330H0Z", BERG, 3) + P("M0 118H396C340 158 296 196 246 236C214 262 180 278 150 290H0Z", "#9fd0ee", 0, S, 'opacity=".55"') + P("M0 290H150C146 304 144 318 142 330H0Z", SJO, 2.6) + strek("M0 118H396", "#1f6aa8", 3.4, 'stroke-dasharray="10 8"') + P("M258 226C274 214 292 198 312 182L324 192C306 210 288 226 272 238Z", "#a7b6a0", 2.4) + [[276, 222], [292, 208], [306, 195]].map(([x, y]) => E(x, y, 7, 5, "#fff", 2)).join("") + R(420, 244, 34, 22, LAMPE, 4, 3) + TX(20, 106, "havet for 11 000 år siden: 96 m høyere", { s: 19, a: "start", f: "#134a78" }) + TX(20, 316, "fjorden i dag", { s: 19, a: "start", f: "#fff" }) + TX(250, 190, "leire med skjell,\n62 m over havet", { s: 18, a: "end" }) + TX(466, 262, "tunnelen,\n26 m over havet", { s: 18, a: "start", f: "#fff", halo: S }) + TX(402, 112, "marin grense", { s: 20, a: "start", halo: "#fff" }) + R(0, 0, 640, 330, "none", 8, 2.6), "Fjellsiden ved Skorvdal. En stiplet linje 96 meter over havet viser hvor høyt havet sto etter istida. Under linja ligger leira med skjell og tunnelen", 580);
/* Et fjelldøgn */
const deling = () => fig(620, 128, [["ut", UT, 6.2], ["inn", INN, 6.2], ["ut", UT, 6.2], ["inn", INN, 6.25]].reduce((a, [t, f, l]) => { const x = 10 + a.t * 24, b = l * 24; a.u += R(x, 34, b, 40, f, 0, 2.6) + TX(x + b / 2, 61, t, { s: 20, f: "#fff", halo: S }); a.t += l; return a; }, { u: "", t: 0 }).u + strek("M10 90V84M10 87H606M606 90V84", S, 2.6) + TX(308, 112, "24 timer og 50 minutter", { s: 21 }) + strek("M586 24V82", ROD, 4, 'stroke-dasharray="7 5"') + TX(580, 20, "ett vanlig døgn", { s: 18, a: "end", f: "#b3261e" }), "To pust, ut, inn, ut og inn, tar 24 timer og 50 minutter. Det er litt lengre enn ett vanlig døgn", 540);
/* Flo og fjære i grotta: to bilder */
const pumpe = hoy => { const w = hoy ? 96 : 150; return fig(300, 230, R(0, 0, 300, 230, BERG, 8, 0) + R(0, 0, 74, 230, "#dfeaf6", 0, 0) + R(0, w, 74, 230 - w, SJO, 0, 0) + P("M74 0V176H100V200H74V230", "none", 3) + P("M74 176H104C104 100 110 44 160 38C200 34 214 62 214 100V206H74Z", "#1f2033", 3) + `<clipPath id="pu${hoy ? 1 : 2}"><path d="M74 176H104C104 100 110 44 160 38C200 34 214 62 214 100V206H74Z"/></clipPath><g clip-path="url(#pu${hoy ? 1 : 2})">` + R(60, w, 170, 140, SJO, 0, 0) + "</g>" + P("M200 60L262 52V60L212 72Z", "#1f2033", 2) + R(262, 36, 38, 44, LAMPE, 0, 3) + (hoy ? pil(150, 146, 150, 104, "#fff", 5) + pil(178, 66, 258, 56, UT, 6) : pil(150, 104 + 4, 150, 144, "#fff", 5) + pil(258, 56, 178, 66, INN, 6)) + (hoy ? pil(36, 160, 36, 104, "#fff", 5) : pil(36, 112, 36, 160, "#fff", 5)) + TX(37, 28, "fjord", { s: 19 }) + TX(294, 104, "tunnel", { s: 17, f: "#fff", a: "end", halo: S }) + R(0, 0, 300, 230, "none", 8, 2.6), hoy ? "Vannet stiger i fjorden og i grotta. Lufta blir presset ut i tunnelen" : "Vannet synker i fjorden og i grotta. Lufta blir sugd inn fra tunnelen", 270); };
/* Månen gjennom loggen */
const styrke = () => { const d = ["1026", "1027", "1028", "1029", "1030", "1031", "1101", "1102", "1103", "1104", "1105", "1106", "1107", "1108", "1109", "1110", "1111", "1112", "1113", "1114", "1115", "1116", "1117", "1118", "1119", "1120", "1121", "1122", "1123", "1124", "1125", "1126"]; const p = d.map((x, i) => { const v = TV[x].map(e => e.cm); return [i, (Math.max(...v) - Math.min(...v)) / 100]; }); const m = [[0, 15], [6, 22], [14, 0], [22, 7.4], [29, 14.8]]; return fig(640, 330, m.map(([i, f]) => inn(F.manefase(f, { b: 46 }), 60 + i * 18.2 - 23, 4, 46, 46)).join("") + inn(diagram({ x: [0, 31, 7], y: [0, 4, 1], xn: "", yn: "forskjell på flo og fjære (m)", b: 640, h: 270, L: 60, xt: h => ["26. okt.", "2. nov.", "9. nov.", "16. nov.", "23. nov."][h / 7] || "", serier: [{ p, f: "#1f6aa8", punkt: true, linje: true }] }), 0, 56, 640, 270), "Graf over forskjellen på flo og fjære fra 26. oktober til 26. november. Den er størst rundt fullmåne og nymåne og minst rundt halvmåne", 480); };

BOKER["natur-7"].mer = [...(BOKER["natur-7"].mer || []), () => [

/* ==================== 5 UNDER OSS OG OVER OSS ==================== */
{ navn: "Under oss og over oss", f: oppned(),
  laer: ["bruke jordplatene til å forklare jordskjelv, vulkaner og fjellkjeder", "forklare hvordan bergarter blir til, brytes ned og blir til på nytt", "fortelle hvordan Norge fikk fjellene, fjordene og leira si", "sammenligne jorda med andre kloder og forklare hvorfor det er liv her", "forklare døgn, måneder og årstider"],
  inn: [`På tavla i brakka står bare bokstaven E igjen. Men klassen har to spor, og de peker i hver sin retning.

Det ene peker *ned*. Stripa med reinroser, saltet og det gamle vindhullet handler om fjellet selv. Hva slags hulrom kan det være der inne, og hvordan ble det til?

Det andre peker *opp*. Lufta kommer litt seinere hver dag, og den går sterkest når månen er full eller helt borte.

Runa tar det første sporet. Teodor vil ikke slippe det andre.`],
  del: [
  { navn: "Et skjelv klokka tre om natta", ferd: ["nf7-plater"], antall: 1, inn: [
    `I tunnelen henger det en måler som kjenner hvor mye fjellet rister når de sprenger. Natt til torsdag 29. oktober slår den ut klokka 03.12. Da var det ingen salve. Ingen var der.

«Et lite jordskjelv,» sier Runa, «langt ute i havet. Vi har mange hundre slike i Norge hvert år. De fleste kjenner du ikke.»

Sivert spør det alle lurer på: Kan det være et skjelv som har laget sprekken? For å svare må Runa begynne med hele jorda.

### Et skall i biter

Jordskorpa er delt i sju store **plater** og mange små. Under dem er steinen så varm at den siger, seig som kald honning, bare mye saktere. Noen steder er platene gamle, kalde og tunge. De synker ned i dypet og drar resten med seg. Læren om dette heter **platetektonikk**. Farten er noen centimeter i året, omtrent som neglene dine.`,
    { f: F.bilde("platekart", { navn: ["nordam", "euras", "stille", "afrik", "indoaus"], anim: false }), stor: true, t: "De store platene. Finn Norge. Hvor langt er det til nærmeste grense?" },
    `Det er der platene *møtes*, at det skjer mest. Tenk alltid: Hvilken vei beveger de seg?`,
    { rad: [{ f: F.bilde("platerfra", { navn: ["rygg", "magma"], anim: false }), t: "**Fra hverandre:** Magma stiger opp og størkner til ny havbunn. Det blir en **midthavsrygg**." }, { f: F.bilde("platermot", { navn: ["vulkan", "grop"], anim: false }), t: "**Havplate under land:** Det blir en **dyphavsgrop**, vulkaner og sterke skjelv." }] },
    { rad: [{ f: F.bilde("platerkollisjon", { navn: ["fjell"], anim: false }), t: "**Land mot land:** Ingen av dem synker. Skorpa bretter seg til en fjellkjede, som Himalaya." }, { f: F.bilde("platerforbi", { navn: ["forkastning"], anim: false }), t: "**Forbi hverandre:** Platene henger fast og rykker løs. Ingen vulkaner, men mange skjelv." }] },
    { eks: "Norge og Grønland glir fra hverandre med omtrent 2 cm i året. Det begynte for 55 millioner år siden. Hvor bredt er havet mellom dem blitt?", los: ["**Regn i centimeter:** 55 000 000 · 2 cm = 110 000 000 cm", "**Gjør om:** 110 000 000 cm = 1 100 000 m = 1100 km", "**Sjekk:** På kartet er det omtrent 1400 km fra Lofoten til Grønland. Det stemmer ganske bra, for ytterst på begge sider er det grunt hav over gammelt land.", "**Lærdom:** Noe som går så sakte at ingen ser det, kan lage et helt hav."] },
    `### Når berget rykker

Et **jordskjelv** kommer når stein har hengt fast og plutselig slipper. Styrken måles på en skala. Går du *ett* trinn opp, blir energien omtrent 30 ganger større. Skjer rykket under havet, kan hele havet over få et dytt. Bølgen, en **tsunami**, er lav og rask der det er dypt og vokser når det blir grunt.

Norge ligger langt fra plategrensene, men platene presser på steinen vår også, og gamle sprekker kan gi etter. Det største skjelvet på land i Norge i nyere tid kom 31. august **1819** ved Rana i Nordland. Styrken var nesten 6. Steiner raste ned fra fjellene, og folk merket det helt til Stockholm.`,
    { feil: "Mange tror at det er magma overalt under oss, og at vulkaner derfor kan dukke opp hvor som helst.", rett: "Nesten all steinen i mantelen er fast, selv om den siger. Magma blir til på bestemte steder, mest ved plategrensene. Derfor har Island vulkaner, og ikke Skorvdal." },
    `«Så ja,» sier Runa. «Et skjelv kan ha åpnet en sprekk. Men et skjelv varer i sekunder. Det kan ikke få lufta til å gå fram og tilbake i to måneder.»`,
    { gjor: "**Du trenger:** en liten eske, noen steiner, en strikk, sandpapir eller et ru bord, teip, linjal og en å samarbeide med.\n\n1. Fest strikken til eska med teip. Legg steiner i eska.\n2. Dra *svært sakte* i strikken. Eska står stille, strikken blir lengre, og så: rykk!\n3. Mål hvor lang strikken er akkurat når eska slipper. Gjør det ti ganger.\n4. Legg i flere steiner. Hva skjer med rykkene?\n5. Kan du *varsle* det neste rykket? Skriv ned et tips på lengden før hvert forsøk.\n\n**Forklaring:** Strikken er berget som blir tøyd. Steinene er trykket som holder platene fast. Farten din er jevn, men rykkene er det ikke. Derfor kan forskere si *hvor* store skjelv kan komme, men ikke dagen.", navn: "Forsøk: varsle et jordskjelv", f: strikk() }
  ], oppg: [
    { grad: 1, sp: "Hva skjer med platene her?\n\na) ny havbunn midt i Atlanterhavet\n\nb) Himalaya blir høyere\n\nc) en dyphavsgrop og en rekke vulkaner i Japan\n\nVelg mellom: land mot land, fra hverandre, havplate under en annen plate.", svar: "a) fra hverandre b) land mot land c) havplate under en annen plate" },
    { grad: 2, sp: "Hvorfor er det mange jordskjelv på Island, men få sterke i Norge?", linjer: 3, svar: "Island ligger midt på en plategrense der platene går fra hverandre. Norge ligger inne på en plate, langt fra grensene." },
    { grad: 3, sp: "En plate flytter seg 6 cm i året.\n\na) Hvor langt flytter den seg på 50 år?\n\nb) Hvor mange år bruker den på 1 km?", linjer: 2, svar: "a) 300 cm = 3 m b) 100 000 cm : 6 cm = omtrent 16 700 år" },
    { grad: 4, sp: "Du er på ferie ved havet langt borte. Bakken rister lenge. Etterpå trekker vannet seg uvanlig langt ut, og folk går ut for å plukke skjell. Hva skjer trolig, og hva gjør du? Forklar hvorfor.", linjer: 4, svar: "Det kan være en tsunami på vei. Skjelvet har flyttet havbunnen, og vannet trekker seg ofte ut før bølgen kommer inn. Rop til andre, og gå eller løp straks opp på høyt land. Bli der til myndighetene sier at det er trygt, for det kan komme flere bølger." },
    { grad: 5, sp: "I 1912 sa Alfred Wegener at kontinentene hadde flyttet seg. Mange geologer lo. Han hadde kyster som passer sammen, like fossiler og like bergarter. Hva manglet han? Hvilke funn seinere gjorde at de fleste skiftet mening? Hva kan vi lære av det?", linjer: 7, svar: "Han kunne ikke forklare *hva* som flytter kontinentene. Seinere fant forskere midthavsryggene og at havbunnen er yngst i midten og eldst ytterst, og i dag kan farten måles med satellitter. Vi kan lære at det er riktig å kreve gode forklaringer, men også at man må skifte mening når bevisene kommer." }
  ] },

  { navn: "Stein som går i ring", km: "KM13848", inn: [
    `Dagen etter tar Runa med seg to steiner i lomma. Den ene er grå og glitrende **glimmerskifer**. Den andre er hvit **marmor**. Begge er fra tunnelen, og bare noen meter skilte dem. Hvorfor er de så forskjellige?

Fordi de *var* forskjellige. Den hvite lå en gang på bunnen av et varmt, grunt hav, for mer enn 500 millioner år siden. Der samlet det seg kalkslam, lag på lag. Den grå var leire i det samme havet.

### Tre måter å bli stein på

- **Magmatiske** bergarter er størknet magma: granitt, basalt, gabbro.
- **Sedimentære** bergarter er lag av sand, leire eller kalk som er presset sammen: sandstein, leirstein, kalkstein.
- **Metamorfe** bergarter er stein som er omdannet av trykk og varme *uten* å smelte. Kalkstein blir marmor, leirstein blir skifer.`,
    { f: F.bilde("bergartskretslop", { navn: true, anim: false }), stor: true, t: "Det **geologiske kretsløpet**. En stein kan ta hvilken vei som helst, og den har god tid." },
    `**Indre krefter** får energien sin fra varmen inne i jorda. De bygger: vulkaner, fjell, heving. **Ytre krefter** får energien sin fra sola og tyngden. De sliter ned: regn, frost, elver, bølger og is. Først **forvitrer** steinen, altså den går i stykker eller løses opp der den ligger. Så blir bitene fraktet bort. Det heter **erosjon**.

### Stein som blir borte i vann

De fleste bergarter tåler regn godt. Marmor gjør ikke det. Husker du eggeskallet i eddik i kapittel 2? Regnvann tar opp litt karbondioksid fra lufta og enda mer fra jorda. Da blir det en veldig svak syre. Siver det ned i en sprekk i marmor, løser det opp litt av steinen og tar den med seg.

Sprekken blir bredere. Da går det mer vann der, og den blir enda bredere. Etter lang nok tid er det en **grotte**.`,
    { eks: "Tenk deg at vannet gjør en trang gang i marmoren 0,03 mm bredere hvert år. Hvor bred er den etter 100 000 år?", los: ["**Regn ut:** 100 000 · 0,03 mm = 3000 mm", "**Gjør om:** 3000 mm = 3 m", "**Sjekk:** En gang på tre meter er stor nok til å gå i. Slike ganger finnes det mange av i Nordland.", "**Husk:** Tallet 0,03 er tenkt. Farten endrer seg med vær, istider og hvor mye vann som renner."] },
    { f: F.bilde("grotte", { navn: ["regn", "sprekk", "stalaktitt", "stalagmitt", "elv"], anim: false }), t: "Der vannet drypper ned i en luftfylt grotte, kan kalken komme tilbake som stein." },
    { visste: "Norges lengste kjente grotte heter **Tjoarvekrájgge** og ligger i Sørfold i Nordland. Den er mer enn 25 kilometer lang. Navnet er lulesamisk, og *rájgge* til slutt betyr hull. På nordsamisk heter det *ráigi*. Hvor har du hørt det før?" },
    `Kalken forsvinner ikke. Elva tar den med til havet, der muslinger og snegler bruker den til skall. Når de dør, blir skallene til nytt kalkslam. Slik går steinen i ring.

### Runa tegner

Nå tar Runa fram tverrsnittet fra september og en hvit fargeblyant.

- Sprekken ligger i marmor.
- Reinrosene viser at marmoren går i ei stripe helt ned til fjorden.
- I marmor blir det grotter.
- Fjellet puster 1000 kubikkmeter. Så stort må hulrommet *minst* være.`,
    { f: snitt({ marmor: true, gjett: true, maal: false, maks: 540 }), t: "Runas nye tegning. Alt hvitt er marmor. Den prikkede linja er en gjetning." },
    `«Der inne er det en grotte,» sier Runa. «Det er jeg ganske sikker på. Men en grotte puster ikke av seg selv. Noe må *dytte* lufta.»`,
    { gjor: "**Du trenger:** et rett glass, 12–15 sukkerbiter, modelleire, dråpeteller eller sugerør, lunkent vann med litt konditorfarge, og en tannpirker.\n\n1. Stable sukkerbitene tett i glasset, helt inntil den ene siden, så du ser dem.\n2. Lag et lokk av modelleire over sukkeret. Trykk det tett mot glasset.\n3. Stikk *ett* hull i lokket, nær glassveggen.\n4. Drypp vann i hullet, en dråpe om gangen. Tell dråpene.\n5. Tegn hulrommet etter 20, 40 og 60 dråper. Hvilken vei går det?\n6. Prøv en gang til med to hull. Hva blir annerledes?\n\n**Forklaring:** Vannet løser opp sukkeret der det kan komme til, og finner stadig lettere vei samme sted. Slik blir også grotter til. Men sukker *løses bare opp*, mens marmor reagerer med syra i vannet.", navn: "Forsøk: ei grotte av sukker", f: sukker() }
  ], oppg: [
    { grad: 1, sp: "Magmatisk, sedimentær eller metamorf?\n\na) sandstein\n\nb) granitt\n\nc) marmor", svar: "a) sedimentær b) magmatisk c) metamorf" },
    { grad: 2, sp: "Er dette en indre eller en ytre kraft?\n\na) frost som sprenger en stein\n\nb) et vulkanutbrudd\n\nc) ei elv som graver\n\nd) platene som presser opp et fjell", svar: "a) ytre b) indre c) ytre d) indre" },
    { grad: 3, sp: "Et sandkorn ligger på en strand i dag. Fortell reisen det kan ha hatt, og reisen det kan få. Bruk ordene *granitt*, *forvitring*, *elv*, *sandstein*, *trykk* og *kvartsitt*.", linjer: 5, svar: "For eksempel: Kornet satt i granitt i et fjell. Forvitring løsnet det, og ei elv fraktet det til havet. En gang kan det bli dekket av mange lag og bli til sandstein. Kommer steinen dypt ned under stort trykk og varme, blir den til kvartsitt." },
    { grad: 4, sp: "Hvorfor finnes det grotter i marmor, men nesten aldri i granitt? Hvilke to steder ville du lett etter grotter på et kart over bergarter og planter?", linjer: 4, svar: "Marmor er kalk og blir løst opp av den svake syra i regnvann. Granitt reagerer nesten ikke. Jeg ville lett der kartet viser kalkstein eller marmor, og der det vokser planter som vil ha kalk, for eksempel reinrose." },
    { grad: 5, sp: "Regn ut hvor stor hallen inne i fjellet minst må være hvis den er 3 meter høy og fjellet puster ut 1000 m³ luft. Hvor mange klasserom på 60 m² er det? Hvilke antagelser har du gjort?", linjer: 5, svar: "1000 : 3 = omtrent 333 m² gulv. 333 : 60 = omtrent 5,6, altså fem til seks klasserom. Jeg har antatt at all lufta blir byttet ut, at høyden er lik overalt, og at det er ett rom. I virkeligheten kan det være mange ganger." }
  ] },

  { navn: "Skjell på et jorde", ferd: ["nf7-norge"], antall: 1, inn: [
    `Tirsdag 3. november skal gravemaskinen ta ut masser ved den gamle veien. Sivert ser det først: Leira er full av skjell. Blåskjell og kamskjell, hele og hvite. Men fjorden ligger 62 meter lenger nede.

«Hvem har spist blåskjell her?» spør han.

«Ingen,» sier Runa. «De har *bodd* her.»

### Norge i fire deler`,
    { f: flytkort([["430 mill. år\nkollisjon", "#e9b7a4"], ["290 mill. år\nsprekker,\nvulkaner", "#f3c86a"], ["2,6 mill. år\nistidene\nbegynner", "#cfe3f3"], ["11 000 år\nisen smelter,\nlandet stiger", "#bfe0b0"]], { h: 96, s: 18, alt: "Fra 430 millioner år siden til i dag: kollisjon, sprekker og vulkaner, istider, og så smelter isen og landet stiger" }), t: "Tallene sier hvor lenge siden det er." },
    `**Krasjet.** For omtrent 430 millioner år siden kolliderte landet vårt med Grønland. Fjellene ble kanskje like høye som Himalaya. Kalkslammet på havbunnen ble presset ned i dypet og kom opp igjen som marmor. Granitt ble til stripete **gneis**.

**Sprekkene.** Seinere var landet nær ved å dele seg der Oslo ligger. Magma steg opp, og noe av den ble til **larvikitt**, den blåglitrende nasjonalbergarten vår.

**Isen.** De siste 2,6 millioner årene har isen kommet og gått mange ganger. På det tykkeste lå det opptil tre kilometer is over landet. Med stein fastfrosset i bunnen skled breene mot havet, slipte fjellet og gjorde trange elvedaler om til brede **U-daler**.`,
    { f: F.bilde("fjord", { navn: ["fjell", "heng", "vann", "bunn"], anim: false }), t: "En **fjord** er en dal som isen har gravd dypere enn havet utenfor. Da isen var borte, kom sjøen inn." },
    `**Hevingen.** Så mye is er tung. Den presset hele landet ned, som når du setter deg i en god sofa. Da isen smeltet, begynte landet å stige, og det gjør det ennå. I Oslo er **landhevingen** omtrent 5 millimeter i året (Kartverket).

Men havet kom inn over det nedpressede landet lenge før det rakk å heve seg. Det høyeste havet har stått etter istida, heter den **marine grensen**. I Oslo ligger den 221 meter over dagens hav. I Skorvdal ligger den på 96.`,
    { f: strandlinje(), stor: true, t: "Alt som ligger under den stiplede linja, har vært havbunn. Også skjellene." },
    { eks: "Skjellene ligger 62 meter over havet. Et laboratorium finner ut at de er 10 500 år gamle. Hvor fort har landet steget i gjennomsnitt?", los: ["**Gjør om:** 62 m = 62 000 mm", "**Del på årene:** 62 000 : 10 500 = omtrent 6 mm i året", "**Sammenlign:** I dag stiger Skorvdal bare omtrent 3 mm i året.", "**Forklaring:** Da må det ha gått fortere i begynnelsen. Slik er det overalt i Norge: raskt først, så stadig saktere.", "**Husk:** Havet har også endret høyde. Regnestykket er en modell, men en nyttig en."] },
    `### Leira som kan renne

Leire fra havet inneholder salt som holder den sammen. Når ferskvann har vasket ut saltet gjennom tusenvis av år, kan den bli til **kvikkleire**. Den er fast helt til den blir forstyrret. Da kan den renne som suppe. I Gjerdrum i 2020 mistet mennesker livet i et slikt skred.

Derfor blir grunnen undersøkt før noen graver eller bygger under den marine grensen. Ser du nye sprekker i bakken ved ei leirskråning, eller at ei leirelv plutselig blir grumsete, går du bort og sier fra til en voksen med en gang.`,
    `### Siverts spørsmål

På vei tilbake er Sivert stille lenge. Så regner han høyt.

«Havet sto 96 meter høyere. Sprekken ligger på 26. Da har grotta vært full av sjøvann.»

«Ja,» sier Runa. «Den ble trolig til lenge før siste istid, og så har havet fylt den og tømt den.»

«Men er den *tom*?»

Runa stopper.

«Marmoren går jo helt ned i fjorden,» sier Sivert. «Hvem har sagt at alt vannet har rent ut?»`,
    { gjor: "**Du trenger:** en skål med myk deig (4 dl hvetemel, 1,5 dl vann, 2 ss olje), et tungt glass, linjal og klokke. Spør på hjemkunnskapsrommet eller hjemme.\n\n1. Kna deigen glatt og flat, omtrent 4 cm tykk. La den hvile i 20 minutter. Mål høyden.\n2. Sett glasset oppå. Det er isen. Vent i fem minutter.\n3. Ta bort «isen», og mål høyden i gropa med en gang.\n4. Mål igjen etter 10 sekunder, 30 sekunder, 1 minutt, 2 minutter og 5 minutter.\n5. Tegn en graf. Når steg det fortest?\n\nSpis ikke rå deig.\n\n**Forklaring:** Deigen gir etter og kommer sakte tilbake, raskest i starten. Kom den *helt* tilbake? Hva er likt med Norge, og hva er ikke likt?", navn: "Forsøk: landheving i en skål" }
  ], oppg: [
    { grad: 1, sp: "Hva har laget det: isen, kollisjonen eller vulkanene?\n\na) larvikitt\n\nb) Sognefjorden\n\nc) skurestriper på svaberg\n\nd) den norske fjellkjeden", svar: "a) vulkanene (magma) b) isen c) isen d) kollisjonen" },
    { grad: 2, sp: "Hvordan kan det ligge blåskjell på et jorde 100 meter over havet i Norge?", linjer: 3, svar: "Isen presset landet ned. Da den smeltet, sto havet høyere enn landet gjør i dag, og skjellene levde der. Siden har landet hevet seg." },
    { grad: 3, sp: "Landet stiger 4 mm i året et sted, samtidig som havet stiger 4,5 mm i året.\n\na) Hva skjer med strandlinja?\n\nb) Hvor stor blir endringen på 100 år?", linjer: 3, svar: "a) Havet vinner litt, så strandlinja flytter seg opp på land. b) 0,5 · 100 = 50 mm = 5 cm" },
    { grad: 4, sp: "Tegn en V-dal og en U-dal. Forklar hva som har laget hver av dem, og hvorfor de har ulik form.", linjer: 5, svar: "V-dalen er gravd av ei elv, som bare sliter i bunnen. U-dalen er gravd av en isbre, som fyller hele dalen og sliter både i bunnen og på sidene." },
    { grad: 5, sp: "Kommunen vil bygge en skole på ei flat slette 70 meter over havet. Den marine grensen er 96 meter. Hva bør undersøkes, hvem må være med, og hva kan man gjøre hvis svaret er dårlig?", linjer: 6, svar: "Sletta er gammel havbunn, så det kan være kvikkleire. Geologer må bore prøver, og naboer og bekker nedenfor må tas med. Er det kvikkleire, kan man bygge et annet sted, gjøre skråningen slakere, sikre bekken mot graving eller stabilisere leira." }
  ] },

  { navn: "Rytmer røper det du ikke ser", ferd: ["nf7-himmellegemer"], antall: 1, inn: [
    `Nadia vil bli astronom. På skolen er det felles kikkertkveld torsdag 5. november, og hun får holde et lite foredrag. Det handler om noe hun ikke kan vise fram, for ingen har sett det tydelig: planeter rundt andre stjerner.

### Tre søsken

Hun begynner hjemme. Venus, jorda og Mars ble til på samme tid, av samme støv. Se hvor ulikt det gikk:`,
    { rad: [{ f: F.planet("venus", { b: 130, natt: false }), t: "**Venus** 465 °C" }, { f: F.planet("jorda", { b: 130, natt: false, lon: 10, lat: 40 }), t: "**Jorda** 15 °C" }, { f: F.planet("mars", { b: 130, natt: false }), t: "**Mars** −60 °C" }] },
    { tab: [["", "Venus", "Jorda", "Mars"], ["Avstand til sola (mill. km)", "108", "150", "228"], ["Lufttrykk (jorda = 1)", "92", "1", "under 0,01"], ["Karbondioksid i lufta", "nesten alt", "svært lite", "nesten alt"], ["Vann på overflaten", "nei", "hav", "is"]], t: "Temperaturene over er gjennomsnitt på overflaten." },
    `Avstanden er bare en del av svaret. Venus har så tykk luft av karbondioksid at varmen nesten ikke slipper ut. Mars er liten, med for svak tyngdekraft til å holde godt på lufta. Med så lavt trykk koker eller fryser vann bort. Spor etter elver viser at det en gang rant vann der.

Livet slik vi kjenner det, trenger fire ting: **flytende vann, energi, de rette stoffene og god tid**. Jorda har passe avstand, passe masse og passe mye klimagasser. Den har også et **magnetfelt** som skjermer mot partikler fra sola.

Området rundt en stjerne der vann *kan* være flytende, kalles **den beboelige sonen**. Ordet er litt frekt, for ingen vet om noen bor der.`,
    `Liv kan kanskje finnes utenfor sonen også. Under isen på **Europa**, en av månene til Jupiter, er det trolig et salt hav. Den holdes varm fordi Jupiter drar og klemmer i den. En måne som blir klemt på i takt, altså. Husk det til neste delkapittel.`,
    { f: F.bilde("livsvilkar", { navn: ["het", "sone", "kald"], anim: false }), t: "Rundt en svak stjerne ligger sonen nær. Rundt en sterk stjerne ligger den langt ute." },
    `### Et lite dypp i lyset

Den nærmeste stjernen etter sola ligger så langt borte at lyset bruker over fire år hit. En planet der er altfor liten til å se. Men går den *foran* stjernen, blir lyset bitte litt svakere. Etter en stund skjer det igjen, og igjen. Forskerne tegner det som en **lyskurve**.`,
    { f: F.lyskurve({ dybde: 1, periode: 4, dager: 14, forste: 2 }), t: "Hvert dypp er en planet som går foran stjernen." },
    { eks: "Hva kan lyskurven fortelle om en planet ingen har sett?", los: ["**Rytmen:** Dyppene kommer på dag 2, 6, 10 og 14. Det er 4 døgn mellom dem. Altså er et år på planeten 4 døgn langt.", "**Avstanden:** Et så kort år betyr at planeten går svært nær stjernen. Den er trolig glovarm.", "**Størrelsen:** Lyset blir 1 % svakere. Jo dypere dypp, jo større planet.", "**Forbeholdet:** Ett dypp er ikke nok. Det kan være en feil. Det er *gjentakelsen* som overbeviser."] },
    `På denne og andre måter har astronomene funnet mer enn **6000 planeter** utenfor solsystemet (NASA, september 2025). Nesten ingen er sett direkte.

### Nadia prøver det på fjellet

Da foredraget er over, blir Nadia stående. «En rytme røper noe du ikke ser,» sier hun sakte. «Vi har jo en rytme!»

Hun finner fram loggen. Den 13. september begynte lufta å gå ut omtrent klokka 09.10. Den 13. oktober begynte den også å gå ut omtrent klokka 09.10. I mellomtida hadde fjellet pustet 58 ganger.`,
    { eks: "Hvor lang tid bruker fjellet på ett pust, ut og inn?", los: ["**Hele tida:** 30 døgn · 24 timer = 720 timer", "**Del på antall pust:** 720 : 58 = omtrent 12,41 timer", "**Gjør om:** 0,41 · 60 = omtrent 25 minutter. Ett pust tar 12 timer og 25 minutter.", "**To pust:** 24 timer og 50 minutter"] },
    { f: deling(), t: "To pust passer nesten i et døgn. Men bare nesten." },
    `Det kan ikke være sola. Den har et døgn på 24 timer. Det kan ikke være folk, for vi følger klokka.

«Hvem,» spør Nadia, «har et døgn på 24 timer og 50 minutter?»

Teodor svarer ikke. Han ser ut av vinduet.`,
    { gjor: "**Du trenger:** en LED-lampe, et stort hvitt ark eller et tynt laken, to baller av ulik størrelse på hver sin pinne, og en klokke. Mørklegg rommet.\n\n1. Heng arket mellom lampa og de som skal gjette. De skal bare se en lys flekk.\n2. En «planetfører» bak arket lar en ball gå i ring rundt lampa i jevn fart.\n3. De andre noterer tida for hvert dypp i lyset.\n4. Hvor lang tid tar en runde? Er ballen stor eller liten?\n5. Bytt ball og fart uten å si hva dere gjør. Kan de andre finne ut hva som er endret?\n6. Vanskelig: bruk begge ballene samtidig.\n\n**Forklaring:** Dere finner tid og størrelse uten å se ballen. Astronomene gjør det samme, men deres dypp er ofte mindre enn en hundredel.", navn: "Forsøk: planeten bak arket" }
  ], oppg: [
    { grad: 1, sp: "Hvilken planet er det: Venus, jorda eller Mars?\n\na) Lufttrykket er 92 ganger så høyt som på jorda.\n\nb) Den har hav på overflaten.\n\nc) Den har svært tynn luft og is.", svar: "a) Venus b) jorda c) Mars" },
    { grad: 2, sp: "Skriv fire ting livet på jorda trenger, og hvor det får dem fra.", linjer: 4, svar: "For eksempel: flytende vann fra hav, elver og regn, energi fra sola, stoffer fra luft, vann og jord, og god tid med ganske stabile forhold." },
    { grad: 3, sp: "En lyskurve viser dypp på dag 3, 10, 17 og 24.\n\na) Hvor langt er et år på planeten?\n\nb) Når kommer det neste dyppet?\n\nc) Hvorfor må forskerne vente på flere dypp før de er sikre?", linjer: 3, svar: "a) 7 døgn b) dag 31 c) Ett dypp kan skyldes en feil eller en flekk på stjernen. Når det gjentar seg i takt, er en planet en god forklaring." },
    { grad: 4, sp: "Månen er like langt fra sola som jorda, midt i den beboelige sonen. Likevel er det ikke liv der. Forklar hvorfor.", linjer: 4, svar: "Månen er liten og har for svak tyngdekraft til å holde på luft. Uten luft er det ikke noe trykk, så vann kan ikke være flytende, og temperaturen svinger veldig mellom dag og natt. Sonen er ikke nok alene." },
    { grad: 5, sp: "En avis skriver: «Forskere har funnet en ny jord!» Under står det at planeten ligger i den beboelige sonen og er litt større enn jorda. Hva vet vi, og hva vet vi ikke? Skriv en bedre overskrift.", linjer: 6, svar: "Vi vet omtrent hvor stor den er og hvor langt fra stjernen den går. Vi vet ikke om den har luft, vann, magnetfelt eller liv. En bedre overskrift: «Ny planet kan ha rett avstand for flytende vann»." }
  ] },

  { navn: "Femti minutter for seint", ferd: ["nf7-arstider"], antall: 1, inn: [
    `Mandag 9. november står 7B på kaia med luer og vindmåler. Klokka er halv ett, og sola er så vidt over fjellene. Om et par uker når den ikke over fjellene i det hele tatt.

De skal prøve å løse to ting: hvorfor det er så lite lys, og hvem som har et døgn på 24 timer og 50 minutter.

### Tre rytmer

**Døgnet:** Jorda snurrer én gang rundt seg selv på 24 timer. Halve kloden har dag og halve natt.

**Året:** Jorda går rundt sola på omtrent 365 døgn og 6 timer. Aksen heller hele tida, og den peker samme vei. I juni heller Norge *mot* sola. Da står den høyt, og dagen er lang. I desember heller vi *bort*.`,
    { f: F.bilde("jordbanen", { navn: ["sola", "sommer", "vinter", "akse"], anim: false }), stor: true, t: "Se på aksen: Den heller samme vei hele året." },
    { feil: "Mange tror at det er vinter fordi jorda er lengst unna sola.", rett: "Jorda er *nærmest* sola i januar. Når det er vinter her, er det sommer i Australia, enda begge er like langt fra sola. Det er hellingen som avgjør." },
    `Nord for **polarsirkelen** heller landet så langt bort om vinteren at sola ikke kommer opp midt på dagen heller. Det er **mørketid**. Om sommeren er det **midnattssol**. Dyra bruker lyset som kalender. Rypa skifter til hvite fjær når dagene blir kortere, enten snøen har kommet eller ikke.

**Måneden:** Månen går rundt jorda. Sola lyser alltid på halve månen, men vi ser ulike deler av den lyse siden. Fra **nymåne** til nymåne går det 29 og et halvt døgn. Månen snur alltid den samme siden mot oss.`,
    { rad: [{ f: F.manefase(0.6, { b: 100 }), t: "**Nymåne** 9. nov." }, { f: F.manefase(7.4, { b: 100 }), t: "**Første kvarter** 17. nov." }, { f: F.manefase(14.8, { b: 100 }), t: "**Fullmåne** 24. nov." }, { f: F.manefase(22.1, { b: 100 }), t: "**Siste kvarter** 1. des." }], t: "Månefasene i november 2026" },
    { eks: "Hvor lang tid går det fra månen står i sør en dag, til den står i sør neste dag?", los: ["**Jorda snurrer** én gang på 24 timer. Men i mellomtida har månen flyttet seg litt videre i banen sin.", "**Hvor mye?** Månen bruker 29,5 døgn på å komme tilbake til samme sted i forhold til sola. Den kommer altså 24 timer for seint på 29,5 døgn.", "**Per døgn:** 24 · 60 : 29,5 = omtrent 49 minutter", "**Svar:** Et månedøgn er omtrent **24 timer og 50 minutter**."] },
    `Teodor stirrer på tallet. «Det er månen,» sier han. «Jeg *visste* det. Men hvordan kan månen flytte luft inne i et fjell?»

Han leser opp fra loggen for å tenke bedre: «I dag snudde lufta klokka 06.43. Den skal snu igjen 12.48.»

På en kasse ytterst på kaia sitter **Torleif**. Han er 84 år og har fisket i fjorden siden han var ti. Nå snur han seg.

«Hva er det dere driver med? Står dere og leser opp tidevannstabellen min?»`,
    { tab: [["9. november", "Fra tabellen til Torleif", "Lufta snudde"], ["Fjære (lavest)", "06.23", "06.43"], ["Flo (høyest)", "12.28", "12.48"]], t: "Alltid 20 minutter etter" },
    `### Flo og fjære

Månens tyngdekraft drar i jorda og i havet. Den drar litt mer i vannet på den siden som er nærmest, og litt mindre på den andre siden. Derfor buler havet ut to steder: mot månen og bort fra den. Jorda snurrer gjennom begge bulene hvert månedøgn. Slik blir det **flo** to ganger og **fjære** to ganger, med drøyt seks timer imellom.`,
    { f: F.bilde("tidevannet", { navn: true, anim: false }), stor: true, t: "Bulene er tegnet altfor store. På åpent hav er de under en meter." },
    `Sola drar også i havet, men svakere. Når sola og månen drar langs samme linje, ved nymåne og fullmåne, blir forskjellen stor. Det heter **springflo**. Ved halvmåne drar de på tvers, og det blir **nippflo**. Når og hvor høyt vannet kommer, avhenger også av kysten og bunnen.`,
    { f: styrke(), t: "Forskjellen på flo og fjære hver dag. Toppene kommer ved fullmåne og nymåne, som oftest et døgn eller to etter." },
    `### E får et navn

Nå går det fort. Alle snakker samtidig, og Nadia skriver.

Marmoren går ned i fjorden. Inne i marmoren er det en grotte. Den ligger *lavere* enn havet, så det står sjøvann i bunnen. Når det blir flo ute, stiger vannet der inne også. Lufta over har bare én vei å gå: ut gjennom sprekken. Når det blir fjære, synker vannet, og fjellet trekker pusten.`,
    { rad: [{ f: pumpe(true), t: "**Vannet stiger:** Lufta blir presset ut." }, { f: pumpe(false), t: "**Vannet synker:** Luft blir sugd inn." }] },
    { eks: "Kan det stemme med 1000 m³ luft?", los: ["**Forskjellen på flo og fjære** var 2,9 meter den 10. september.", "**Hvor stor vannflate trengs?** 1000 m³ : 2,9 m = omtrent 345 m². Det er mindre enn en håndballbane, som er 800 m².", "**Ved nippflo** er forskjellen bare 0,9 m: 345 · 0,9 = omtrent 310 m³. Da må lufta gå mye saktere.", "**Sjekk mot loggen:** Den 19. oktober, ved nippflo, målte vindmåleren svakest. Det stemmer!"] },
    `Alt passer. Saltet er sjøsprøyt. Lukta Iben kjente igjen den første dagen, var fjæra. Klokka som hoppet, var vår egen. Og bestemora til Máret hadde rett.

Men Berit ser lenge på tavla. «Det er en veldig god forklaring,» sier hun. «Er den *sann*?»

Ingen har sett grotta. En god forklaring må tåle å bli satt på prøve. Den må kunne si noe om det som *ikke* har hendt ennå.`,
    LOGG(7, "**Et varsel.** Skrevet mandag 9. november og låst inn i skapet til Berit.\n\nTorsdag **26. november** skal lufta begynne å gå *ut* klokka **07.36** og *inn* klokka **13.48**. Det er to døgn etter fullmåne, så det skal blåse kraftig.\n\nTar vi feil med mer enn ti minutter, må vi tenke på nytt.\n\n*Lagt til 26. november:* Ut 07.35. Inn 13.50. Opp mot 2,5 meter i sekundet.", doegn(["1126"], { tid: true, maks: 640 })),
    { visste: "Fjellet i denne boka er funnet på, men havet er ekte: Klokkeslettene er Kartverkets beregninger for Narvik høsten 2026. Fenomenet er ekte også. I Hongkong har forskere målt at tidevannet presser luft ut og inn av bakken. I Sveits blir en ring av maskiner på 27 kilometer strukket omtrent en millimeter når månen drar i selve *berget*. Og gjennom Saltstraumen ved Bodø renner det omtrent 400 millioner kubikkmeter vann hver sjette time." },
    { gjor: "**Du trenger:** en stor flaske av plast, en balje med vann, en tynn papirstrimmel, saks og teip.\n\nLag et fjell som puster.\n\n1. Klipp av bunnen på flaska. Teip over den skarpe kanten.\n2. Lag et lite hull i korken, omtrent 3 mm. Skru den på.\n3. Teip papirstrimmelen så den henger foran hullet.\n4. Hold flaska rett opp og ned i vannet. Press den ned, og løft den opp igjen uten at bunnen kommer ut av vannet. Hvilken vei går strimmelen?\n5. Prøv fort og sakte. Når blåser det mest?\n6. Lag et større hull. Hva skjer med farten på lufta?\n\n**Forklaring:** Når vannet stiger i flaska, blir det mindre plass til lufta. Trykket øker, og lufta går ut. Hva er likt med Skorva, og hva mangler i modellen?", navn: "Forsøk: et fjell i en flaske" }
  ], oppg: [
    { grad: 1, sp: "Hvilken bevegelse er årsaken: jorda rundt seg selv, månen rundt jorda eller jorda rundt sola?\n\na) dag og natt\n\nb) sommer og vinter\n\nc) nymåne og fullmåne", svar: "a) jorda rundt seg selv b) jorda rundt sola, med aksen på skrå c) månen rundt jorda" },
    { grad: 2, sp: "Flo er klokka 08.10. Omtrent når er det\n\na) fjære?\n\nb) neste flo?\n\nc) den første floa i morgen?", svar: "a) omtrent 14.20 b) omtrent 20.35 c) omtrent 09.00" },
    { grad: 3, sp: "Forklar hvorfor det er mørketid i Tromsø, men ikke i Oslo. Tegn gjerne jorda med aksen på skrå.", linjer: 4, svar: "Om vinteren heller Nordpolen bort fra sola. Tromsø ligger nord for polarsirkelen og snurrer hele døgnet i skyggen. Oslo ligger lenger sør og kommer ut i lyset noen timer midt på dagen." },
    { grad: 3, sp: "Lag en modell. Du trenger et mørkt rom, ei lampe uten skjerm (bruk ledpære, for den blir ikke så varm), en ball, ei klementin og en blyant. Lampa er sola.\n\na) Du er jorda. Snurr sakte rundt. Når har nesa di dag, og når har den natt?\n\nb) Ballen er månen. Hold den på strak arm, litt høyere enn hodet, og snurr sakte. Tegn ballen når den er mot lampa, midt imellom og bort fra lampa. Hva heter fasene?\n\nc) Klementina er jorda. Stikk blyanten gjennom den, hold den på skrå og gå rundt lampa. Blyanten skal hele tida peke mot den samme veggen. Når har den øverste halvdelen sommer?", linjer: 4, svar: "a) Dag når nesa er mot lampa, natt når den er bort fra lampa. b) Mot lampa: nymåne, siden du ser, er mørk. Midt imellom: halvmåne. Bort fra lampa: fullmåne. c) Når den øverste enden av blyanten heller mot lampa." },
    { grad: 4, sp: "Bruk grafen over forskjellen på flo og fjære.\n\na) Omtrent hvilke dager er forskjellen størst?\n\nb) Hvilken månefase var det omtrent samtidig?\n\nc) Når ville du målt det svakeste pustet i november? Begrunn.", linjer: 3, svar: "a) Rundt 27. oktober, 9. november og 25.–26. november. b) Fullmåne, nymåne og fullmåne. c) Rundt 17. november, ved halvmåne, for da er forskjellen minst og minst vann går inn og ut." },
    { grad: 5, sp: "Tenk deg at jordaksen sto helt rett opp og ned. Hva ville skjedd med årstidene, mørketida, trekkfuglene og flo og fjære? Skriv hva du er sikker på og hva du bare tror.", linjer: 4, svar: "Det ville ikke blitt årstider, for alle steder ville fått like mye lys hele året, og dag og natt ville vært like lange. Mørketida og midnattssola ble borte. Trekkfugler ville neppe trukket like langt, for sommeren i nord ville ikke vært lys. Flo og fjære ville fortsatt vært der, for den skyldes månen og sola." }
  ] }
  ],
  sam: ["**Platene** flytter seg noen centimeter i året. Vulkaner, skjelv og fjellkjeder kommer der de møtes.", "Bergarter er **magmatiske**, **sedimentære** eller **metamorfe**. De går i ring.", "Kollisjonen bygde fjellene, isen gravde fjordene, og landet hever seg ennå.", "Livet trenger flytende vann, energi, de rette stoffene og god tid.", "Jorda snurrer: døgn. Månen går rundt jorda: måned. Jorda går rundt sola: år.", "Månen drar i havet. Det blir flo to ganger i hvert **månedøgn** (24 t 50 min).", "En god forklaring kan **varsle** noe som ikke har skjedd ennå."] }
]];
}
