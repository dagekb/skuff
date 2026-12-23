/* KRLE 6, kapittel 3: sikhisme. Fortellingene om Guru Amar Das og keiser Akbar og om Bhai Kanhaiya er gjenfortalt etter sikhisk tradisjon. */
{
BOKER["krle-6"].mer = [...(BOKER["krle-6"].mer || []), () => {
const { notat, S, FA, G, P, L, C, E, R, TX, TL, toning, fig, scene, slump, mork, kropp, byste, lok, hage, kortrad, sti, gren, botte, sky } = BOKER["krle-6"].v();
// Kjøkkenet i gurdwaraen: et berg av løk
const berg = () => { const r = slump(5), l = []; for (let j = 0; j < 7; j++) for (let i = 0; i < 13 - j * 1.8; i++) l.push([500 + (i - (12 - j * 1.8) / 2) * 27 + r() * 6, 262 - j * 21 + r() * 5]); return scene(1000, 372, R(0, 0, 1000, 280, "#e9e3d4") + [...Array(26)].map((_, i) => L(`M${i * 40} 0V130`, "#d8d0bd", 2)).join("") + L("M0 44H1000M0 88H1000M0 130H1000", "#d8d0bd", 2) + R(0, 278, 1000, 94, "#b7a68c")
  + [[70, 0], [140, 8], [850, 4], [925, 0]].map(([x, d]) => G(x, 128, 1, P("M-32 -58H32L28 0H-28Z", "#b9c3c8") + E(0, -58, 32, 7, "#8d989c") + L("M-40 -46h-8M40 -46h8", "#6a6f72", 6))).join("") + R(20, 128, 170, 10, "#8d6646") + R(800, 128, 180, 10, "#8d6646") + R(250, 268, 500, 16, "#a9764a", 4) + R(280, 284, 14, 76, "#7d5434") + R(706, 284, 14, 76, "#7d5434") + l.map(([x, y]) => lok(x, y, .92)).join("")
  + G(190, 358, 1.2, kropp("eskil", { v: [14, 8], h: [60, 100], bukse: "#3f5170", forkle: "#f3efe4", ny: { munn: "trist", oye: "lukket" } })) + P("M172 216q-5 9 0 12q5 -3 0 -12M206 218q-5 9 0 12q5 -3 0 -12", "#6db3d6") + G(830, 358, 1.2, kropp("harleen", { v: [60, 100], h: [14, 8], bukse: "#7a3b2a", forkle: "#f3efe4" })) + G(916, 352, 1.26, kropp("jaswinder", { v: [12, 8], h: [140, 170], forkle: "#f3efe4" })) + G(660, 262, .8, botte(0, 0, 1)), { alt: "Et stort berg av løk på et kjøkkenbord. Eskil står ved siden av med tårer i øynene. Harleen og faren hennes hjelper til." }); };
// Keiseren på gulvet: et teppe med tallerkener i rad
const rad = () => scene(1000, 270, R(0, 0, 1000, 170, "#efe2c4") + [120, 340, 560, 780].map(x => P(`M${x} 170V70Q${x + 60} 6 ${x + 120} 70V170Z`, "#dcc79c") + P(`M${x + 12} 170V74Q${x + 60} 20 ${x + 108} 74V170Z`, "#cfe4ec")).join("") + R(0, 168, 1000, 102, "#c9a878") + P("M40 190H960L990 258H10Z", "#a5483c") + L("M50 200H950M22 248H978", "#e6bd4e", 3)
  + [[130, "#5a7f9f", "#8a5737", "tett"], [290, "#d9c27a", "#a96b43", "turban"], [450, "#7b3f63", "#c08a5c", "turban"], [610, "#8a9a58", "#8a5737", "midtskill"], [770, "#c9743a", "#b67a4d", "turban"], [900, "#6d6a86", "#a96b43", "tett"]].map(([x, kl, hud, fr], i) => G(x, 224, 1, P("M-42 0Q-46 -24 -18 -28H18Q46 -24 42 0Q0 10 -42 0Z", mork(kl, .8)) + P("M-24 -20L-20 -66Q0 -76 20 -66L24 -20Z", kl) + G(0, -66, .5, byste({ hud, haar: i === 3 ? "#d8d3cc" : "#231c1c", fris: fr, turban: ["", "#e08a3c", "#e6bd4e", "", "#4f7f5a", ""][i], klaer: kl, munn: "smil", voksen: 1, skjegg: i === 1 || i === 4 ? "#2b2422" : "", bart: i === 2 ? "#231c1c" : "" }).replace(/<path d="M-66 62.*?\/>/, "")) + E(0, 18, 24, 7, "#dfe5e6") + E(-7, 16, 7, 3, "#e0a52e") + E(8, 17, 7, 3, "#7fae62"))).join(""), { alt: "Seks mennesker sitter på rad på et teppe og spiser. En av dem har gullfarget turban, men alle sitter like lavt og har like tallerkener." });
const ide = { be: G(0, 0, 1, C(0, 0, 32, "#f3d98f") + C(0, 0, 21, "#f7ecc6") + [0, 45, 90, 135, 180, 225, 270, 315].map(v => `<g transform="rotate(${v})">` + L("M0 -38V-46", "#e0a52e", 5) + "</g>").join("")), arb: P("M-34 22L16 -28L26 -18L-24 32Z", "#a9764a") + P("M10 -40Q34 -36 42 -10L28 -4Q24 -20 6 -26Z", "#8b9497"), dele: C(0, 4, 30, "#e6c088") + L("M0 -26V34M-30 4H30", "#a9764a", 3) + G(22, -20, 1, C(0, 0, 0, "none") + P("M0 0L18 -20Q26 -4 24 4Z", "#e6c088")) };

const kap = { navn: "Løk til to hundre", f: hage({ tid: "april", vis: [2] }), inn: [
  `«Kan du skjære løk?» spurte Harleen.

«Ja», sa Eskil.

Det var søndag 19. april, og han hadde blitt med henne og faren til **gurdwaraen**, der sikhene i Lindhavn møtes. De hadde fortsatt litt løk igjen fra parsell 2 i fjor, men den rekker aldri. Derfor hadde de kjøpt fem sekker i tillegg. På kjøkkenet sto det ti mennesker rundt et bord. Midt på bordet lå noe som lignet et fjell.

«Hvor mange skal spise?» spurte Eskil.

«Vi pleier å regne med to hundre», sa Jaswinder, faren til Harleen. Til vanlig kjører han lastebil, og i Nonnehagen er han den eneste som får vannpumpa til å virke. «Men det kan bli flere. Vi vet aldri.»

«Hvem er det som kommer, da?»

«De som er sultne», sa Jaswinder.`,
  { f: berg(), t: "Eskil etter fire minutter." }
], laer: ["hvem Guru Nanak var, og hva han lærte bort", "hva som skjer i en gurdwara, og hvorfor alle får mat der", "hva khalsa og de fem K-ene er", "hvorfor sikher viser troen sin på ulike måter"], del: [
  { navn: "Elevene", ferd: ["kr6-sikhisme"], km: "KM14609", antall: [2, 1, 2, 2, 1], inn: [
    `Ordet **sikh** betyr elev. **Sikhismen** er en av de yngste store religionene i verden. Den begynte for omtrent fem hundre år siden i **Punjab**, et område med fem elver som i dag er delt mellom India og Pakistan. Nå finnes det 25 til 30 millioner sikher.

Den første læreren var **Guru Nanak** (1469–1539). En **guru** er en som viser vei. Nanak vokste opp i en hinduistisk familie, og rundt ham bodde det både hinduer og muslimer. Folk så nøye etter hvem som hørte til hvor, og hvem som sto over hvem. Nanak syntes det var feil. Han lærte at det finnes én Gud, som er den samme for alle, og at Gud ser på hvordan du lever, og ikke hvilken gruppe du er født i.

Han reiste langt til fots for å fortelle om dette. Med seg hadde han vennen Mardana, som var muslim og spilte på et strengeinstrument mens Nanak sang.`,
    { f: F.kart("asia", { utsnitt: [18, 60, 38, 92], punkt: [["Amritsar", 31.63, 74.87, "rod", "h"], ["Nankana Sahib", 31.45, 73.71, "gronn", "v"], ["Delhi", 28.61, 77.21, "bla", "h"]], farg: { IN: "gul", PK: "gronn" }, d: -1, maks: 380 }), t: "Guru Nanak ble født der byen Nankana Sahib ligger, i det som nå er Pakistan. I Amritsar i India ligger Det gylne tempelet, som er hellig for sikher." },
    `### Tre ting å gjøre hver dag
Harleen teller dem på fingrene:`,
    { f: kortrad([{ t: "Husk Gud", i: ide.be, u: ["Be, syng og tenk", "på Guds navn"] }, { t: "Arbeid ærlig", i: ide.arb, u: ["Lev av noe som", "ikke skader andre"] }, { t: "Del", i: ide.dele, u: ["Gi av maten, tida", "og pengene dine"] }], { w: 230, h: 200, maks: 640 }), t: "Å hjelpe andre uten å få noe igjen heter **seva**. Å skjære løk til to hundre er seva." },
    `Etter Nanak kom det ni guruer til. Den femte samlet sangene deres i en bok i 1604. Han tok også med sanger som var skrevet av hinduer og muslimer. Den tiende, **Guru Gobind Singh**, sa før han døde i 1708 at det ikke skulle komme flere mennesker etter ham. Fra nå av var boka guruen.

Boka heter **Guru Granth Sahib**, og den blir behandlet som en levende lærer. Den ligger på puter under et tak av stoff, og hver kveld blir den lagt til hvile i et eget rom.`,
    { f: F.bilde("gurdwara", { navn: true, anim: false }), t: "Inne i en gurdwara. **Hvorfor sitter ingen høyere enn boka?**" },
    `### Når du er gjest
Alle er velkomne i en gurdwara. Du tar av deg skoene, vasker hendene og dekker håret. Eskil fikk låne et oransje skjerf, og Harleen måtte knyte det to ganger. Inne i salen bøyer mange seg mot gulvet foran boka. Er du ikke sikh, kan du bare bøye hodet litt eller sette deg stille ned. Etterpå er det mat.

Måltidet heter **langar**, og det er gratis for alle. Maten er uten kjøtt, så flest mulig kan spise den. Alle sitter på gulvet, og det er ikke fordi det mangler stoler.`,
    { les: "Keiseren på gulvet", av: "Etter en fortelling fra sikhisk tradisjon", f: rad(), tekst: `Den tredje guruen het Amar Das. Han hadde en regel: Først spiser vi sammen, og så kan vi snakke.

En dag kom keiser Akbar på besøk. Han styrte nesten hele Nord-India, og han hadde soldater og elefanter med seg. Folk visste ikke hvor de skulle se.

«Guruen vil gjerne møte deg», sa de. «Men vi spiser først.»

Akbar så seg rundt etter en trone. Det var ingen. Det var et teppe på gulvet, og der satt bønder, vaskekoner og et par fattige reisende.

Keiseren satte seg mellom dem. Han fikk linser og brød, og han spiste opp.

Etterpå ville han gi guruen store landområder som takk. Guruen sa nei. Han hadde jo ikke gjort annet enn å gi en gjest mat.` },
    { regel: "Langar viser hva sikher tror: Alle mennesker er like mye verdt. Når alle sitter på samme gulv og spiser den samme maten, kan ingen sitte øverst.", navn: "Et måltid som betyr noe" },
    { visste: "I Det gylne tempelet i Amritsar blir det servert titusenvis av måltider på en vanlig dag. De som skreller, rører og vasker opp, er for det meste frivillige." },
    { tenk: "Løken på bordet var fra parsell 2 og fra butikken. Hvilke av de tre tingene gjorde Harleen og faren da de skar den opp og serverte den?", svar: "De delte, for maten var gratis for alle. De arbeidet også uten betaling, og det heter seva. Mange sikher vil si at de husket på Gud samtidig." }
  ], oppg: [
    { grad: 1, sp: "Hvilket ord passer?\na) Ordet sikh betyr ______.\nb) Å hjelpe andre uten å få noe igjen heter ______.\nc) Den hellige boka heter ______.", svar: "a) elev b) seva c) Guru Granth Sahib" },
    { grad: 2, sp: "Nanak og Mardana hadde ulik religion og reiste sammen i mange år. Hvordan passer det med det Nanak lærte bort?", linjer: 2, svar: "Han lærte at Gud er den samme for alle, og at gruppen du er født i, ikke er det viktigste. Å reise sammen med en muslim viser det i praksis." },
    { grad: 4, sp: "Hvorfor fikk ikke keiser Akbar snakke med guruen med en gang?", linjer: 3, svar: "Fordi regelen var at alle skulle spise sammen først. På gulvet var keiseren en gjest som alle andre, og da var ingen viktigere enn noen annen da samtalen begynte." },
    { grad: 5, sp: "Tenk deg at skolen din hadde langar en dag i uka. Hva kunne blitt bra, og hva kunne blitt vanskelig? Skriv to av hver.", linjer: 5, svar: "Eksempel: Bra: Ingen ville sittet alene, og alle fikk mat. Vanskelig: Noen har allergi, og noen måtte ha ryddet mye." }
  ] },
  { navn: "Fem ting og én turban", ferd: [], km: "KM14609 KM14610", inn: [
    `«Nå har jeg tid», sa Harleen. De satt på trappa med hver sin tallerken. «Du lurte på Vaisakhi.»

Våren 1699 kalte Guru Gobind Singh sikhene sammen til Vaisakhi. Det var en farlig tid. Herskeren i landet ville bestemme hva folk skulle tro, og den niende guruen, faren til Gobind Singh, var blitt henrettet.

Tradisjonen forteller at guruen steg fram og spurte: «Hvem av dere er villig til å gi livet for troen?» Det ble helt stille. Så reiste én seg, og etter ham fire til. De kom fra ulike kaster og ulike deler av landet. De ble de fem første i **khalsa**, fellesskapet av sikher som er døpt og lover å følge bestemte regler.

De skulle ikke lenger bruke navn som viste hvilken kaste de var født i. Mange menn tok navnet **Singh**, som betyr løve, og mange kvinner **Kaur**, som ofte blir oversatt med prinsesse. Harleen heter Harleen Kaur.`,
    { f: F.bilde("vaisakhi", { navn: true, anim: false, maks: 430 }), t: "Vaisakhi med opptog. Mange steder i verden, også i Oslo, går sikher gjennom gatene i april." },
    `### De fem K-ene
Sikher i khalsa bærer fem ting på kroppen. På punjabi begynner alle på *k*:`,
    { tab: [["Navn", "Hva er det?", "Hva kan det bety?"], ["**kesh**", "uklipt hår", "å ta imot kroppen slik Gud ga den"], ["**kangha**", "en liten kam", "orden og renhet"], ["**kara**", "en armring av stål", "Gud har ingen begynnelse og ingen slutt"], ["**kachera**", "en egen type bomullsshorts", "å ha kontroll over seg selv"], ["**kirpan**", "en liten kniv eller et sverd", "plikten til å forsvare de svake"]], t: "De fem K-ene. En **turban** er ikke en av dem, men den holder det lange håret på plass." },
    `### Ikke alle gjør det likt
Jaswinder har turban og skjegg. Han fikk turbanen i en liten seremoni da han var tretten. Broren hans, onkel Raj, klipte håret da han kom til Norge. «Jeg søkte jobb i to år», sier han. «Da jeg tok av turbanen, fikk jeg jobb på tre uker. Det burde ikke ha vært sånn.»`,
    { f: F.bilde("turban", { navn: true, anim: false }), t: "En turban kan være fire til seks meter lang. Mange gutter begynner med en mindre variant, som heter patka." },
    `Harleen har kara, og håret hennes er aldri klipt. Hun er ikke døpt i khalsa, og hun vet ikke om hun vil bli det. «Jeg har god tid», sier hun. «Det er ikke noe man gjør fordi noen maser.»

Omkring 4500 mennesker var medlem i sikhmenigheter i Norge i 2026. De har gurdwaraer blant annet i Oslo og Lier. I 2010 startet unge sikher en turbandag i Oslo sentrum, der folk som gikk forbi, kunne få knyttet en turban og stille spørsmål.`,
    { feil: "«Han har turban, så han er muslim.»", rett: "De fleste som går med turban i Norge, er sikher. Noen muslimer bruker turban også, men da er den gjerne knyttet på en annen måte. Du kan ikke se på et plagg hva et menneske tror. Du kan spørre vennlig." },
    { les: "Han som ga vann til alle", av: "Etter en fortelling fra sikhisk tradisjon, omkring 1705", tekst: `Byen Anandpur var omringet, og det var krig. En sikh som het Bhai Kanhaiya, gikk rundt på slagmarken med en vannsekk på ryggen. Han stoppet hos alle som lå såret, og ga dem noe å drikke.

Soldatene til guruen ble sinte. «Han gir vann til fienden!» sa de. «I morgen står de opp og slåss mot oss igjen.»

Guru Gobind Singh sendte bud etter ham. «Er det sant?»

«Jeg ga vann til dem som var tørste», sa Kanhaiya. «Jeg så ingen fiender. Jeg så bare mennesker, og i alle så jeg det samme lyset fra Gud.»

Det ble stille. Så hentet guruen en krukke med salve og bandasjer.

«Neste gang», sa han, «får du ta med dette også.»` },
    { snakk: "a) Soldatene hadde et argument. Hva var det?\n\nb) Hva ville du sagt hvis du var guruen?\n\nc) Finnes det regler i krig i dag som ligner på det Kanhaiya gjorde? Søk opp Røde Kors.", navn: "Vann til fienden" },
    { tenk: "Harleen sa at fortellingen om Kanhaiya er den hun liker best av alle. Hva sier det om hva hun synes er viktig?", svar: "Eksempel: At man skal hjelpe den som trenger det, også når noen mener at du ikke bør, og uten å spørre hvem det er." }
  ], oppg: [
    { grad: 1, sp: "Hvilke tre av disse er blant de fem K-ene?\na) kam\nb) turban\nc) armring av stål\nd) uklipt hår\ne) sverd av gull", svar: "a (kangha), c (kara) og d (kesh)" },
    { grad: 2, sp: "Hvorfor tok mange sikher navnene Singh og Kaur?", linjer: 2, svar: "For at navnet ikke skulle vise hvilken kaste de var født i. Slik ble alle like." },
    { grad: 3, sp: "Onkel Raj klipte håret for å få jobb. Hvilke to ting måtte han velge mellom?", linjer: 3, svar: "Eksempel: Han måtte velge mellom å vise troen sin slik han pleide, og å tjene penger. Arbeidsgiverne burde ha sett på hva han kunne, ikke på turbanen." },
    { grad: 4, sp: "En kirpan er en kniv, men for en døpt sikh er den et religiøst tegn. I Norge er det forbudt å ha med kniv på offentlig sted uten god grunn. Skriv én grunn for å tillate en liten kirpan på skolen og én grunn mot.", linjer: 4, svar: "Eksempel: For: Den er en del av religionen, den blir ikke brukt som våpen, og den kan være så liten at den bare er et smykke. Mot: Regelen mot kniv skal være lik for alle, og andre elever kan bli redde." },
    { grad: 5, sp: "Sammenlign ahimsa i hinduismen (kapittel 2) med plikten til å forsvare de svake i sikhismen. Hva er likt, og hva er ulikt?", linjer: 5, svar: "Eksempel: Begge handler om å ta vare på andre og ikke la noen lide. Ahimsa betyr å ikke skade noe levende. Mange sikher mener at man kan bruke makt for å beskytte noen hvis alt annet er prøvd. Også blant hinduer er folk uenige om hvor langt man kan gå." }
  ] }
], sam: [
  "Sikh betyr elev. Sikhismen begynte i Punjab med Guru Nanak (1469–1539).",
  "Sikher tror på én Gud og på at alle mennesker er like mye verdt. De skal huske Gud, arbeide ærlig og dele.",
  "Etter ti guruer ble boka Guru Granth Sahib den guruen sikhene følger.",
  "I gurdwaraen får alle gratis mat. Måltidet heter langar, og hjelpen heter seva.",
  "Khalsa ble startet på Vaisakhi i 1699. De som er med, bærer de fem K-ene.",
  "Noen sikher har turban og uklipt hår, og andre har det ikke."
], samf: notat("Hageboka, april", ["19. april. Skåret løk: 1 fjell.", "Ble spist av: 214 (Jaswinder telte).", "Skjerf: falt av tre ganger.", "Alle får mat. Ingen spurte hvem jeg var."]) };
return [kap]; }];
}
