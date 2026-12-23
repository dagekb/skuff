/* Samfunnsfag 8, kapittel 4: Jorda vi bor på. Klimatallene er normaler for 1991–2020 der ikke annet står. Folketall og næringstall fra SSB og FN. */
{
const H = BOKER["samfunn-8"].h, { LYS, kasse, pil, tl, klima } = H;
const KLIMA = {
  bergen: [[2.6, 2.3, 3.8, 7.2, 10.7, 13.6, 15.6, 15.4, 12.6, 8.6, 5.3, 3.1], [256, 210, 202, 141, 109, 132, 158, 208, 248, 268, 275, 290]],
  karasjok: [[-13.6, -13.4, -9.3, -3.1, 3.4, 9.3, 13.1, 11, 5.8, -1.3, -8, -11.3], [20, 20, 18, 20, 31, 54, 72, 65, 40, 37, 26, 25]],
  livorno: [[9.2, 9.4, 11.7, 14.2, 18.2, 21.9, 24.5, 24.8, 21.4, 17.7, 13.4, 9.9], [69, 65, 58, 63, 52, 34, 23, 29, 88, 123, 142, 93]],
  christiansted: [[25.4, 25.6, 25.7, 26.5, 27.3, 28.2, 28.4, 28.6, 28.2, 27.9, 27, 26], [49, 34, 41, 56, 92, 49, 67, 82, 124, 128, 135, 83]]
};
// Regnskygge: fuktig luft stiger over fjellet
const regnskygge = () => F.svg(640, 270, `<rect width="640" height="270" rx="10" fill="#d9ecf8"/><path d="M0 214H150L330 70L470 190H640V270H0Z" fill="#7d9b73" stroke="var(--ink)" stroke-width="2"/><path d="M262 125L330 70L384 116L352 108L330 122L304 108Z" fill="#fff" stroke="var(--ink)" stroke-width="1.4"/><path d="M0 214H150L134 270H0Z" fill="#3f86c0" stroke="var(--ink)" stroke-width="2"/>` + pil(20, 176, 116, 176, { k: "#1d5fd6" }) + pil(140, 160, 250, 78, { k: "#1d5fd6" }) + pil(396, 78, 500, 156, { k: "#b85c00" }) + `<path d="M176 56q-24 0 -24 -20q2 -20 26 -16q10 -20 36 -10q30 -6 32 20q22 4 16 20q-4 8 -18 6Z" fill="#c9ced8" stroke="var(--ink)" stroke-width="1.8"/>` + [170, 190, 210, 230, 250].map((x, i) => `<path d="M${x} ${64 + i % 2 * 4}l-5 16" stroke="#1d5fd6" stroke-width="3"/>`).join("") + F.tx(64, 246, "Havet", { s: 19, f: "#fff" }) + F.tx(20, 160, "Fuktig luft", { s: 18, a: "start" }) + tl(94, 96, ["Lufta avkjøles,", "og det regner"], { s: 18 }) + tl(548, 92, ["Tørr luft synker", "og varmes opp"], { s: 18 }) + F.tx(560, 226, "Regnskygge", { s: 20, f: "#fff" }), { alt: "Snitt gjennom et fjell ved havet. Fuktig luft fra havet presses opp langs fjellsiden, avkjøles og gir regn. På den andre siden synker tørr luft, og der er det regnskygge.", maks: 620 });
// Klimasonene på et verdenskart
const soner = () => { const l = (b, f) => ({ p: [-179, -140, -100, -60, -20, 20, 60, 100, 140, 179].map(x => [b, x]), farge: f, pil: false, stiplet: b === 0 }); return F.kart("verden", { d: -1, linje: [l(66.5, "bla"), l(23.4, "rod"), l(0, "ink"), l(-23.4, "rod")], tekst: [["Temperert", 49, -150, "gronn", 9], ["Subtropisk", 32, -150, "oransje", 9], ["Tropisk", 11, -150, "rod", 9], ["Subtropisk", -32, -120, "oransje", 9], ["Temperert", -47, -120, "gronn", 9]], alt: "Verdenskart med ekvator, vendesirklene og polarsirkelen i nord tegnet inn. Klimasonene fra ekvator mot polene er tropisk, subtropisk, temperert og polar.", maks: 640 }); };
const KONTR = [["1. Høye fødsels- og dødstall", LYS.rod], ["2. Dødstallet faller", LYS.gul], ["3. Fødselstallet faller", LYS.gronn], ["4. Begge er lave", LYS.bla]];
const faser = () => F.svg(640, 270, `<path d="M56 20V214H626" fill="none" stroke="var(--ink)" stroke-width="2.4"/>` + KONTR.map(([t, f], i) => `<rect x="${58 + i * 142}" y="20" width="142" height="192" fill="${f}"/>`).join("") + `<path d="M58 44Q120 34 200 46T342 58C420 74 440 160 500 176T626 190" fill="none" stroke="${FARGE.bla}" stroke-width="5"/><path d="M58 54Q100 40 200 58C250 80 280 160 342 172T500 182T626 184" fill="none" stroke="${FARGE.rod}" stroke-width="5" stroke-dasharray="12 7"/>` + F.tx(350, 48, "fødte", { s: 19, a: "start", f: "#1d5fd6" }) + F.tx(212, 150, "døde", { s: 19, a: "end", f: "#c02b1c" }) + F.tx(16, 120, "Per 1000", { s: 1, f: "none" }) + ["Fase 1", "Fase 2", "Fase 3", "Fase 4"].map((t, i) => F.tx(129 + i * 142, 240, t, { s: 19 })).join("") + F.tx(341, 264, "Tid", { s: 18, v: 500 }), { alt: "Modell av den demografiske overgangen med fire faser. I fase 1 er begge kurvene høye. I fase 2 faller dødstallet først. I fase 3 faller fødselstallet. I fase 4 er begge lave.", maks: 620 });

// Hvordan natur, klima, folk og arbeid henger sammen, til sammendraget
const henger = () => F.svg(640, 380, kasse(20, 10, 270, 84, ["Landformer", "fjell, fjord, leire, elv"], { f: LYS.oransje, s: 18 }) + kasse(350, 10, 270, 84, ["Klima", "varme, regn, vind"], { f: LYS.bla, s: 18 }) + pil(155, 94, 155, 148) + pil(485, 94, 485, 148) + kasse(20, 148, 270, 84, ["Næringer", "jord, fisk, kraft, olje"], { f: LYS.gul, s: 18 }) + kasse(350, 148, 270, 84, ["Hvor folk bor", "og hvor mange"], { f: LYS.gronn, s: 18 }) + pil(290, 180, 350, 180) + pil(350, 204, 290, 204) + pil(155, 232, 250, 290) + pil(485, 232, 390, 290) + kasse(130, 290, 380, 80, ["Levekår", "avhenger også av historie og politikk"], { f: LYS.lilla, s: 18 }), { alt: "Landformer påvirker næringer, og klima påvirker hvor folk bor. Næringer og bosetting påvirker hverandre, og begge påvirker levekårene, som også avhenger av historie og politikk.", maks: 620 });

BOKER["samfunn-8"].mer = [...(BOKER["samfunn-8"].mer || []), () => [
/* ==================== 4 JORDA VI BOR PÅ ==================== */
{
  navn: "Jorda vi bor på",
  f: H.havn(),
  laer: ["Forklare hvordan krefter inni og utenpå jorda former landskapet", "Lese klimadiagrammer og forklare hvorfor klimaet varierer", "Forklare hvordan og hvorfor folketall vokser, krymper og flytter på seg", "Gjøre rede for hva Norge lever av, og hvordan det har endret seg", "Vise hvordan geografi, politikk og historie virker sammen på levekår"],
  inn: [
    `Avisa skrev i 1957 at havna til høyre på maleriet lå «ved Middelhavet, hvor byens tørrfisk ble solgt». Det var Idris som hengte seg opp i det.

    «Hvis det stemmer, handler bildet om fisk», sa han. «Da visste hun som malte, kanskje ikke noe om side 41. Men hvis det er et annet sted, visste hun noe avisa ikke visste.»

    Det står ikke noe navn på havna. Men et landskap kan leses. Trær vokser der de tåler klimaet, åser har form etter det som har slitt på dem, og hus bygges for det været folk har. Kan man si hvor i verden dette er? Etter to delkapitler skal du kunne svare. De to siste handler om menneskene i landskapet: hvor mange vi er, hvor vi bor, og hva vi lever av.`,
    { gjor: "Se på havna øverst på siden. Skriv ned fem ting i landskapet som kan si noe om hvor i verden det er. Skriv én gjetning, og hvor sikker du er på den, fra 0 til 100 prosent. Ta vare på lappen.", navn: "Gjett først" }
  ],
  del: [
  /* ---------- 4A ---------- */
  { navn: "Krefter som bygger og bryter ned", ferd: ["sf8-landformer"], km: "KM14704", antall: [1, 1, 1, 1, 1], inn: [
    `Øverst på Mount Everest, 8849 meter over havet, finnes det kalkstein med rester av dyr som levde på havbunnen. Ingen flom har vært så høy. Det er havbunnen som har flyttet seg.

    To slags krefter former jordoverflaten. **Indre krefter** får energien sin fra varmen inne i jorda. De bygger opp: fjellkjeder, vulkaner, havbunn. **Ytre krefter** er rennende vann, is, bølger, vind og frost. De bryter ned og flytter. Landskapet du ser fra vinduet, er stillingen akkurat nå i en kamp som aldri tar slutt.`,
    `### Plater på vandring
    Jordskorpa er delt i store **plater** som flyter på seigt, varmt berg. De flytter seg noen centimeter i året, omtrent så fort som neglene vokser. Der platene møtes, skjer nesten alt det dramatiske.`,
    { rad: [{ f: F.bilde("platerfra", { navn: ["rygg", "magma"], anim: false }), t: "**Fra hverandre.** Magma stiger opp og blir ny havbunn." }, { f: F.bilde("platermot", { navn: ["havplate", "vulkan", "grop"], anim: false }), t: "**Mot hverandre, hav og land.** Havplata dykker ned. Det gir vulkaner og jordskjelv." }] },
    { rad: [{ f: F.bilde("platerkollisjon", { navn: ["fjell", "folder"], anim: false }), t: "**Mot hverandre, land og land.** Ingen av dem synker. De foldes til fjell." }, { f: F.bilde("platerforbi", { navn: ["skjelv"], anim: false }), t: "**Forbi hverandre.** Platene henger fast, spenningen bygger seg opp, og så glipper det." }] },
    `**Magma** er smeltet stein under bakken. Når den kommer ut, heter den lava.

    - **Himalaya** bygges fordi India fortsatt presser seg inn i Asia. Det begynte for rundt 50 millioner år siden, og fjellene i Nepal stiger ennå noen millimeter i året.
    - **Island** ligger der den nordamerikanske og den eurasiske plata går fra hverandre. Øya har mye varme og billig energi i bakken, og vulkaner på kjøpet. I november 2023 måtte alle de nesten 4000 innbyggerne i Grindavik flytte ut på få timer, og siden har lava brutt fram ved byen flere ganger.
    - **Norge** ligger midt inne på en plate. Fjellene våre er rester av en kjede som ble foldet opp for over 400 millioner år siden, og som siden er slitt ned og hevet på nytt.`,
    `### Is som verktøy
    Norge ser ut som det gjør på grunn av isen. Under siste istid lå det opptil tre kilometer med is over Skandinavia. Isbreer glir, og steinene som er frosset fast i bunnen, gjør dem til grovt sandpapir. Slik nedsliting kalles **erosjon**.`,
    { f: F.bilde("udal", { navn: true, anim: false }), t: "En elv graver i bunnen og lager en V. En bre graver i hele bredden og lager en U." },
    `Der breen gravde seg dypere enn havnivået, og havet fulgte etter, fikk vi en **fjord**. Sognefjorden er litt over 1300 meter dyp på det dypeste, men nær munningen, der isen var tynnere, er den ganske grunn.

    Når isen smelter, legger den fra seg alt den har båret. **Løsmasser** er fellesordet for sand, grus, leire og stein som ligger oppå fjellet. En rygg av slike masser foran eller langs en bre heter **morene**. Der en elv når havet eller et vann og mister farten, slipper den det den bærer, og bygger et **delta**.

    ### Landet som reiste seg
    Tre kilometer is er tungt. Landet ble presset ned, og da isen smeltet, sto havet langt inn over det som i dag er bondeland. Leire sank til bunns. Så løftet landet seg igjen, og det holder på fremdeles, noen millimeter i året mange steder. Det høyeste nivået havet nådde etter istiden, kalles den **marine grensen**. Ved Oslo ligger den 221 meter over dagens hav. På Jæren er den nesten null, for der var isen tynn.

    Derfor ligger noen av landets beste kornåkrer på gammel havbunn: leirslettene på Østlandet og i Trøndelag. Men gaven har en hake. Når regnvann i tusener av år vasker saltet ut av leira, kan den bli **kvikkleire**, som kan bli flytende på et øyeblikk. I Verdalen døde 116 mennesker i et slikt skred i mai 1893. I Gjerdrum døde ti i romjulen 2020. I dag blir grunnen undersøkt før man bygger under marin grense.`,
    { f: F.flyt(["Isen presser landet ned", "Isen smelter, og havet går inn over landet", "Leire synker til bunns", "Landet hever seg", "Leirslettene blir åkrer"], { farger: ["bla", "bla", "graa", "oransje", "gronn"] }), t: "Slik ble leirslettene til. Hele rekken tok rundt ti tusen år." },
    `### Naturen skjelver, samfunnet avgjør
    Haiti og New Zealand ligger begge på plategrenser. Begge ble rammet av kraftige jordskjelv i 2010.`,
    { tab: [["", "Haiti, januar 2010", "New Zealand, september 2010"], ["Styrke", "7,0", "7,1"], ["Døde", "fra 100 000 til over 300 000 (anslag)", "én, av hjerteinfarkt"], ["Hus", "mange i dårlig betong, uten kontroll", "strenge byggeregler for jordskjelv"], ["Sted og tid", "tett ved hovedstaden, om ettermiddagen", "på landet, mens folk sov"]], t: "Nesten like skjelv, helt ulike katastrofer." },
    `Hvorfor var husene på Haiti dårligere? Da må du tilbake til kapittel 2, til gjelden etter 1825, og videre gjennom diktatur og fattigdom. Slik henger geografi, historie og politikk sammen. Skjelvet er natur. Hvor mange som dør, er for en stor del ikke det.

    Men vær rettferdig med sammenligningen. Skjelvet på New Zealand kom om natten og lenger fra folk. Fem måneder senere kom et svakere etterskjelv rett under byen Christchurch midt på dagen, og 185 mennesker døde. Gode byggeregler gjør en stor forskjell. De gjør deg ikke usårlig.`,
    { tenk: "Hvorfor bor det mange mennesker nær vulkaner, selv om de vet at det er farlig? Finn to grunner.", svar: "For eksempel: Jorda av vulkansk aske er ofte svært fruktbar. Utbruddene kan komme med hundrevis av års mellomrom. Familien har alltid bodd der. Det kan gi arbeid i turisme, eller varme og strøm, som på Island. Noen har ikke råd til å flytte." },
    { regel: "Indre krefter bygger opp (plater, vulkaner, fjell). Ytre krefter bryter ned og flytter (is, vann, vind). I Norge har isen vært den viktigste. Naturen avgjør hvor faren er, men samfunnet avgjør mye av hvor farlig den blir." }
  ], oppg: [
    { grad: 1, sp: "Hva laget landformen? a) V-dal b) U-dal c) delta d) Himalaya", svar: "a) En elv. b) En isbre. c) En elv som mister farten og slipper det den bærer. d) To plater som støter sammen." },
    { grad: 2, sp: "Forklar hvorfor det kan finnes skjell og marin leire i en åker 150 meter over havet på Østlandet.", svar: "Under istiden presset isen landet ned. Da isen smeltet, sto havet over området, og skjell og leire la seg på bunnen. Siden har landet hevet seg." },
    { grad: 3, sp: "To plater går fra hverandre med 2 cm i året. Hvor langt fra hverandre har de kommet etter a) 80 år, b) 1 million år?", svar: "a) 160 cm, altså 1,6 meter. b) 2 000 000 cm = 20 000 meter = 20 kilometer." },
    { grad: 4, sp: "En kommune vil bygge en skole på en flat slette ved en elv, 40 meter over havet på Romerike. Hvilke to naturfarer må undersøkes, og hvorfor akkurat der?", svar: "Kvikkleireskred, for sletta ligger under marin grense og kan bestå av gammel havbunn. Flom, for den ligger ved en elv. Elva kan også grave i skråningen og utløse skred." },
    { grad: 5, sp: "«Det finnes ingen naturkatastrofer, bare naturhendelser og dårlig forberedte samfunn.» Drøft påstanden. Bruk Haiti og New Zealand, og finn også et eksempel som taler *mot* den.", svar: "Et godt svar viser at samme styrke ga helt ulike følger, og knytter det til byggeregler, økonomi og historie. Mot påstanden: Noen hendelser er så store eller brå at selv et rikt land rammes, for eksempel Christchurch i 2011 eller tsunamien i Japan i 2011. Beliggenhet og tidspunkt er også flaks. Konklusjonen kan være at påstanden er nyttig, men for absolutt." }
  ] },
  /* ---------- 4B ---------- */
  { navn: "Hvorfor er det kokospalmer der?", ferd: ["sf8-klima"], km: "KM14704", antall: [1, 1, 1, 1, 1], inn: [
    `«I dag regner det i Bergen» er vær. «Bergen er en regnfull by» er klima. **Vær** er det som skjer i lufta akkurat nå eller en bestemt dag. **Klima** er hvordan været pleier å være på et sted, målt som gjennomsnitt over tretti år. En kald vinter motbeviser ikke et varmere klima, slik én dårlig kamp ikke gjør et lag til et dårlig lag.

    ### Å lese et klimadiagram
    Et **klimadiagram** viser et helt års klima i én figur. Den røde linjen er gjennomsnittstemperaturen hver måned. De blå søylene er nedbøren.`,
    { rad: [{ f: klima("Bergen", ...KLIMA.bergen, { nmaks: 300 }), t: "Bergen: mildt og vått hele året." }, { f: klima("Karasjok", ...KLIMA.karasjok, { nmaks: 300 }), t: "Karasjok: svært kaldt om vinteren, og tørt." }], t: "Normaler for 1991–2020. Skalaene er like, så diagrammene kan sammenlignes." },
    { eks: "Hva kan du lese ut av diagrammet for Karasjok?", los: ["*Temperatur:* Varmest i juli, rundt 13 grader. Kaldest i januar, rundt −14. Forskjellen er omtrent 27 grader.", "*Nedbør:* Mest om sommeren, 72 mm i juli. Resten av året er tørt. Summen er omtrent 430 mm, mot omtrent 2500 i Bergen.", "*Tolkning:* Stor forskjell mellom sommer og vinter og lite nedbør betyr **innlandsklima**. Bergen har **kystklima**: havet gir fra seg varme om vinteren og kjøler om sommeren.", "*Halvkule:* Varmest i juli betyr at stedet ligger nord for ekvator."], navn: "Slik leser du" },
    `### Fire klimasoner
    Ved ekvator står sola høyt hele året, og strålene treffer rett på. Mot polene kommer de på skrå og må varme opp et større område. Det gir fire hovedsoner: **tropisk**, **subtropisk**, **temperert** og **polar**.`,
    { f: soner(), t: "Sonene er grove. De røde linjene er vendesirklene, og den stiplede linjen er ekvator. Polarsonene ligger nord for den blå linjen, polarsirkelen, og langt i sør, utenfor kartet." },
    { tab: [["Sone", "Klima", "Eksempel"], ["Tropisk", "varmt hele året, regnskog eller regntid og tørketid", "Kongo, St. Croix"], ["Subtropisk", "varme somre, milde vintre", "Middelhavet, Nord-Afrika"], ["Temperert", "fire årstider", "det meste av Norge"], ["Polar", "kaldt hele året, uten skog", "Svalbard, Antarktis"]] },
    `### Fire ting som flytter på grensene
    Sone alene forklarer ikke alt. Bergen og Karasjok er i samme land, men har helt ulike vintre. Dette er de fire viktigste **klimafaktorene**:

    1. **Breddegrad.** Jo lenger fra ekvator, jo kaldere.
    2. **Høyde over havet.** Temperaturen faller omtrent 0,6 grader for hver hundrede meter du går opp. Quito i Ecuador ligger nesten på ekvator, men også 2850 meter over havet. Der er det rundt 14 grader året rundt.
    3. **Hav og havstrømmer.** Vann varmes og avkjøles langsomt. Varme strømmer i Atlanterhavet, og vinden som blåser over dem, gir norskekysten isfrie havner på samme breddegrad som Alaska.
    4. **Fjell.** Når fuktig luft presses opp over et fjell, avkjøles den, og det regner. På den andre siden synker lufta tørr ned. Det tørre området ligger i **regnskyggen**.`,
    { f: regnskygge(), t: "Derfor får Bergen rundt 2500 mm nedbør i året, og Skjåk, på den andre siden av fjellene, under 300. I Skjåk har bønder ledet vann til åkrene i hundrevis av år." },
    { tenk: "Det er 18 grader på en strand. Omtrent hvor varmt er det på en fjelltopp like ved, 1500 meter over havet?", svar: "1500 meter er 15 hundremetere. 15 · 0,6 = 9 grader kaldere. Altså omtrent 9 grader. (Vind og skydekke kan gi store avvik.)" },
    { feil: "«Det er sommer når jorda er nærmest sola.»", rett: "Jorda er nærmest sola i begynnelsen av januar. Årstidene kommer av at jordaksen står på skrå. Når den nordlige halvkula heller mot sola, har vi sommer, og da har Australia vinter. I Sydney er januar den varmeste måneden." },
    `### Klima er ikke skjebne
    Klimaet avgjør hva som kan vokse, hvor det finnes vann, og hvilke sykdommer som trives. Det har mye å si for hvor folk bor: Det er langs elver, kyster og frodige sletter kartene over folketall er mørkest. I Mumbai i India faller nesten all nedbøren mellom juni og september. Kommer **monsunen** sent, slår avlingen feil for millioner.

    Men klimaet bestemmer ikke om folk er rike eller fattige. Singapore ligger nesten på ekvator og er et av verdens rikeste land. Forklarer du et lands økonomi med været, har du hoppet over historien og politikken.

    ### Tilbake til havna
    Nå har Idris det han trenger. Slik satte han det opp:`,
    { f: H.havn({ nr: true }), t: "Fem detaljer i det femte feltet på maleriet." },
    { tab: [["Spor", "Hva det tyder på"], ["1. Trær med runde nøtter", "Kokospalmer. De tåler ikke frost og trenger varme hele året"], ["2. Hus med buer i skygge", "Bygd for sterk sol og mye regn. Finnes mange steder"], ["3. Grønne åser", "Nok regn også om sommeren"], ["4. Lette klær", "Varmt. Men folk ved Middelhavet kledde seg også lett om sommeren"], ["5. Fat merket S", "Ikke fisk. Tørrfisk ble pakket i bunter, ikke i fat"]] },
    { rad: [{ f: klima("Livorno, Italia", ...KLIMA.livorno, { nmaks: 150 }), t: "Livorno, der norsk tørrfisk ble solgt" }, { f: klima("Christiansted, St. Croix", ...KLIMA.christiansted, { nmaks: 150 }), t: "Christiansted, byen i regnskapsboka" }], t: "Hvor kan det vokse kokospalmer?" },
    `I Livorno er det rundt ni grader i januar, og somrene er tørre. I Christiansted er det rundt 25 grader også i den kaldeste måneden, og det kommer regn i alle måneder. Det finnes palmer ved Middelhavet, men det er andre slag, og de får ikke kokosnøtter.

    Så fant Ylva et bilde av havna i Christiansted i dag: gule hus med buer mot vannet, og grønne åser bak. «S for sukker», sa hun.

    Avisa tok altså feil. Den som malte veggen i 1957, hadde ikke malt et hvilket som helst sted. Hun hadde malt det stedet som står på side 41.`,
    { regel: "Vær er nå, klima er vanlig vær over tretti år. Fire klimafaktorer forklarer det meste: breddegrad, høyde, hav og fjell. Les alltid temperatur, nedbør og hvilken måned som er varmest." }
  ], oppg: [
    { grad: 1, sp: "Vær eller klima? a) Det snødde 1. mai i Lillehammer i år. b) På Svalbard er det kaldt om sommeren. c) Det blir tåke i natt.", svar: "a) Vær. b) Klima. c) Vær." },
    { grad: 2, sp: "Hvilken klimafaktor forklarer det best? a) Det ligger snø på Kilimanjaro, som ligger nær ekvator. b) Tromsø har isfri havn. c) Det er en ørken på innsiden av en fjellkjede ved havet.", svar: "a) Høyde over havet. b) Hav og havstrømmer. c) Fjell og regnskygge." },
    { grad: 3, sp: "Skriv et kort «signalement» av klimaet i Sydney ut fra disse tallene, uten å bruke navnet på byen. Januar 24 grader, april 18, juli 12, oktober 18. Mer enn 1000 mm regn, spredt over hele året.", svar: "For eksempel: Milde vintre og varme somre, ganske mye regn i alle årstider. Varmest i januar, så stedet ligger på den sørlige halvkula. Subtropisk klima." },
    { grad: 4, sp: "Hvilket av de fem sporene i maleriet er sterkest, og hvilket er svakest? Begrunn. Hvorfor er de fem sammen sterkere enn hvert enkelt?", svar: "Kokospalmene er sterkest, for de kan ikke vokse der det er kaldt om vinteren, og utelukker derfor Middelhavet. Klærne eller buene er svakest, for de finnes mange steder. Sammen må en forklaring passe med alle fem, og da faller de fleste steder bort. (Maleren kan også ha tatt feil eller diktet, så side 41 er en viktig støtte.)" },
    { grad: 5, sp: "Du får vite at et sted har 26 grader hele året og 60 mm nedbør i året. En klassekamerat sier: «Umulig. Tropene er regnskog.» Forklar hvordan stedet kan finnes, og foreslå hvilke klimafaktorer som virker.", svar: "Det er mulig. Varmen passer med tropisk breddegrad og lav høyde. At det er tørt, kan skyldes at stedet ligger i regnskyggen av fjell, at vinden blåser fra land, eller at en kald havstrøm utenfor kysten gir lite regn. Tørre, varme kyster finnes blant annet nord i Somalia og langs Rødehavet." }
  ] },
  /* ---------- 4C ---------- */
  { navn: "Åtte milliarder", ferd: ["sf8-befolkning"], km: "KM14704", antall: [1, 1, 1, 1, 1], inn: [
    `I 1880 døde nesten ett av ti barn i Norge før de fylte ett år. I 2025 var det under to av tusen. Dette er kanskje den største forandringen i historien, og den har ingen egen dag i kalenderen. Den forklarer også hvorfor vi er blitt så mange. Verden passerte åtte milliarder mennesker i november 2022. Det er ikke fordi folk får flere barn enn før. De får mye færre. Det er fordi barna overlever.`,
    `### Ordene du trenger
    - **Demografi** er læren om befolkninger: hvor mange, hvor gamle, hvor de bor.
    - **Fødselsrate** er antall fødte per 1000 innbyggere i året. **Dødsrate** er antall døde per 1000.
    - **Fruktbarhet** er hvor mange barn hver kvinne får i gjennomsnitt. Rundt 2,1 holder folketallet stabilt uten innvandring.
    - **Befolkningstetthet** er antall innbyggere per kvadratkilometer.

    Folketallet endrer seg på bare fire måter: Folk blir født, dør, flytter inn og flytter ut.`,
    { eks: "Ved nyttår 2026 bodde det 5 627 400 mennesker i Norge. I løpet av 2025 ble det født 55 401, og 45 040 døde. 55 243 flyttet inn, og 32 919 flyttet ut. Hvor mye vokste folketallet, og hva betydde mest?", los: ["*Fødselsoverskudd:* 55 401 − 45 040 = 10 361", "*Nettoinnvandring:* 55 243 − 32 919 = 22 324", "*Til sammen:* 10 361 + 22 324 = 32 685 flere", "*Svar:* Omtrent to tredeler av veksten kom fra innvandring, og en tredel fra at flere ble født enn døde."], navn: "Folkeregnskapet 2025" },
    `### Den demografiske overgangen
    Nesten alle land har gått, eller går, gjennom de samme fire fasene. Modellen kalles **den demografiske overgangen**.`,
    { f: faser(), t: "Modellen. Avstanden mellom kurvene er veksten. Den er størst mellom fase 2 og 3." },
    `1. **Fase 1:** Mange fødes og mange dør. Folketallet står nesten stille.
    2. **Fase 2:** Rent vann, bedre mat, vaksiner og helsestell gjør at færre dør. Folk får fortsatt mange barn. Folketallet vokser fort.
    3. **Fase 3:** Foreldre ser at barna overlever. De flytter til byer, jentene går på skole, og prevensjon blir tilgjengelig. Familiene blir mindre.
    4. **Fase 4:** Få fødes og få dør. Veksten stopper, og befolkningen blir eldre.

    Her er de samme kurvene i virkeligheten:`,
    { f: F.utvikling([[1740, 28.6], [2025, 9.9]], { serier: [["Fødte", [[1740, 28.6], [1770, 29.8], [1800, 30.4], [1820, 32.8], [1850, 31.5], [1880, 31.3], [1900, 29.6], [1920, 23.8], [1930, 17.1], [1950, 19.7], [1970, 16.9], [1980, 12.7], [2000, 13.1], [2025, 9.9]], "bla"], ["Døde", [[1740, 27.8], [1770, 26.8], [1800, 23.7], [1820, 19.1], [1850, 18.1], [1880, 17.1], [1900, 15.2], [1920, 13.1], [1930, 10.7], [1950, 8.9], [1970, 9.9], [1980, 10.1], [2000, 9.8], [2025, 8]], "rod"]], h: 240 }), t: "Fødte og døde per 1000 innbyggere i Norge, 1740–2025. Gjennomsnitt for tiårene, unntatt 2025. Kilde: SSB." },
    `På 1800-tallet åpnet gapet seg. Folketallet i Norge ble mer enn doblet på hundre år, og det var ikke jord til alle. Mellom 1836 og 1930 reiste rundt 860 000 nordmenn ut, de fleste til Amerika. Bare i 1882 dro nesten 29 000. Norge var et land folk rømte fra. Bangladesh gikk gjennom det samme på mye kortere tid: Fra 1970 til 2024 falt fruktbarheten fra 6,8 til 2,1 barn per kvinne.

    ### Pyramiden som mister formen
    En **befolkningspyramide** viser hvor stor del av folket som er i hver aldersgruppe, med menn til venstre og kvinner til høyre.`,
    { rad: [{ f: F.pyramide([["0–9", 16.8, 16.3], ["10–19", 12.6, 12.2], ["20–29", 8.4, 8], ["30–39", 5.2, 5], ["40–49", 3.5, 3.3], ["50–59", 2.3, 2.2], ["60–69", 1.4, 1.4], ["70–79", .6, .6], ["80+", .1, .2]], { d: -1 }), t: "Niger, 2024. Fruktbarhet 5,9" }, { f: F.pyramide([["0–9", 5.2, 4.9], ["10–19", 6.1, 5.8], ["20–29", 6.4, 6.1], ["30–39", 7.2, 6.9], ["40–49", 6.6, 6.3], ["50–59", 6.8, 6.6], ["60–69", 5.7, 5.6], ["70–79", 4.3, 4.6], ["80+", 2.1, 2.9]], { d: -1 }), t: "Norge, 2026. Fruktbarhet 1,5" }], t: "Prosent av hele folket. Kilder: FN og SSB." },
    { tenk: "Hva trenger regjeringen i Niger mest av de neste ti årene, og hva trenger regjeringen i Norge mest av?", svar: "I Niger er nesten halvparten under 15 år. Landet trenger skoler, lærere, vaksiner, fødselshjelp og etter hvert mange nye arbeidsplasser. I Norge blir det flere eldre. Landet trenger helsepersonell, sykehjem, og nok folk i arbeid til å betale for det." },
    `### Er vi for mange?
    FN regner med at folketallet når en topp på litt over ti milliarder i 2080-årene, og så begynner å synke. I mer enn halvparten av landene er fruktbarheten alt under 2,1. I Sør-Korea var den 0,75 i 2024. India gikk forbi Kina som verdens mest folkerike land i 2023, men også der får folk nå færre enn to barn i snitt.

    Tetthet er heller ikke det samme som fattigdom. Nederland har omtrent 530 innbyggere per kvadratkilometer, og Norge har 15. Bangladesh har rundt 1300, Australia under fire. Ordet *overbefolket* sier derfor lite alene. Hvor mye hver person bruker av jordas ressurser, betyr minst like mye som hvor mange vi er. Det kommer du tilbake til i 10. klasse.

    ### Hvorfor folk flytter
    Årsakene til at folk flytter, kan deles i to:`,
    { tab: [["Skyvefaktorer (vekk fra)", "Trekkfaktorer (mot)"], ["arbeidsløshet, dårlig lønn", "arbeid og utdanning"], ["krig, forfølgelse", "fred og sikkerhet"], ["tørke, flom, dårlig jord", "familie og venner som alt er der"], ["få tilbud der man bor", "byer med mye å velge i"]], t: "Som regel virker flere samtidig." },
    `En **flyktning** er en som har måttet flykte fra landet sitt fordi hen risikerer forfølgelse eller krig. En arbeidsinnvandrer har valgt å flytte for å få arbeid. Forskjellen betyr mye etter loven, for flyktninger har rett til beskyttelse. De fleste som flykter, drar ikke langt. De blir i sitt eget land eller et naboland.

    Ved nyttår 2026 var 17,5 prosent av dem som bodde i Norge, innvandret selv. De har kommet av alle grunnene i tabellen, akkurat som de som reiste til Amerika.

    Den største flyttingen i verden går ikke mellom land, men fra landsbygda til byene. I 1950 bodde omtrent to av ti mennesker i byer. I 2025 var det nesten halvparten, etter FNs måte å regne på.`,
    { regel: "Når dødeligheten synker, vokser folketallet, helt til foreldre får færre barn. Når noen sier at det er «for mange» et sted, spør: sammenlignet med hva, og hva bruker de?" }
  ], oppg: [
    { grad: 1, sp: "Skyve- eller trekkfaktor? a) Det finnes jobber i byen. b) Avlingen har slått feil tre år på rad. c) Tanta di bor der. d) Det er krig.", svar: "a) Trekk. b) Skyv. c) Trekk. d) Skyv." },
    { grad: 2, sp: "Et land har 4 millioner innbyggere og er 200 000 km² stort. Hva er befolkningstettheten? Er landet tettere eller mer spredt befolket enn Norge?", svar: "4 000 000 : 200 000 = 20 innbyggere per km². Litt tettere enn Norge, som har 15." },
    { grad: 3, sp: "I en kommune blir 120 født og 150 dør. 400 flytter inn, og 310 flytter ut. Hvor mye endrer folketallet seg? Hva ville ha skjedd uten flytting?", svar: "120 − 150 = −30. 400 − 310 = 90. Til sammen vokser det med 60. Uten flytting hadde det sunket med 30." },
    { grad: 4, sp: "Se på kurvene for Norge. Omtrent når går landet fra fase 1 til fase 2, og når fra fase 2 til fase 3? Forklar hva du ser etter. Hvor passer virkeligheten dårlig med modellen?", svar: "Dødsraten begynner å falle tydelig fra omtrent 1800–1820 (fase 2). Fødselsraten faller tydelig fra omtrent 1900 (fase 3). Virkeligheten er mer ujevn: Fødselsraten stiger litt i 1820-årene og igjen rundt 1950, og fallet i dødsraten går langsommere enn i modellen. Andre begrunnede tidspunkter kan godtas." },
    { grad: 5, sp: "En politiker i et land med fruktbarhet 1,3 foreslår tre tiltak: høyere barnetrygd, mer innvandring og høyere pensjonsalder. Hva løser hvert av dem, hvor fort virker det, og hva kan noen ha imot det?", svar: "Barnetrygd kan gjøre det lettere å få barn, men virkningen er usikker og kommer først i arbeidslivet etter 20 år. Innvandring gir folk i arbeidsfør alder raskt, men krever arbeid, bolig og språkopplæring, og folk er uenige om omfanget. Høyere pensjonsalder virker ganske raskt, men rammer dem med tungt arbeid eller dårlig helse. Et godt svar viser at tiltakene løser ulike deler og kan kombineres." }
  ] },
  /* ---------- 4D ---------- */
  { navn: "Hva lever vi av?", ferd: ["sf8-norge"], km: "KM14704 KM14702", antall: [1, 1, 1, 1, 0], inn: [
    `Oldefaren til Kasper rodde fiske. Bestefaren arbeidet på fabrikken som la makrell i boks. Moren hans har ansvar for tolv merder med laks, og styrer fôringen fra et kontor med åtte skjermer. Tre generasjoner, én fjord, og nesten ingenting likt.

    Alle land lever av en blanding av det naturen gir, og det folk har lært å gjøre med det.`,
    `### Ressursene
    En **naturressurs** er noe i naturen vi kan bruke. **Fornybare** ressurser fornyer seg selv hvis vi ikke tar for mye: fisk, skog, vannkraft, jord. **Ikke-fornybare** kan bare brukes én gang: olje, gass, malm.

    Norge er rikt på noe og fattig på annet. Under tre prosent av landet er dyrket jord, og knapt en tredel av den er god nok til matkorn. Til gjengjeld har vi fosser, skog, fisk og en svært lang kyst. Hvor ressursene lå, bestemte lenge hvor folk bodde:

    - **Røros** vokste opp rundt et kobberverk fra 1644, på en fjellvidde der korn nesten ikke modnes. Byen står på UNESCOs verdensarvliste.
    - **Rjukan** og **Odda** kom til på grunn av fossene.
    - **Mo i Rana** ble industriby fordi Stortinget i 1946 vedtok å bygge et statlig jernverk der. Det ble lagt om og solgt ut fra slutten av 1980-årene, og i dag er det en industripark med mange bedrifter.
    - **Stavanger** levde av sild og hermetikk til oljen kom.`,
    { f: F.kart("norge", { d: -1, punkt: [["Røros", 62.57, 11.38, "ink", "h"], ["Rjukan", 59.88, 8.59, "ink", "h"], ["Odda", 60.07, 6.55, "ink", "v"], ["Mo i Rana", 66.31, 14.14, "ink", "h"], ["Stavanger", 58.97, 5.73, "ink", "h"]], alt: "Kart over Norge med Røros, Rjukan, Odda, Mo i Rana og Stavanger", maks: 400 }), t: "Fem steder som fikk vokse på grunn av noe i grunnen, i fossen eller i havet." },
    `### Tre slags arbeid
    Vi deler arbeidslivet i **primærnæringer** (hente råvarer: jordbruk, skogbruk, fiske, oppdrett), **sekundærnæringer** (lage ting: industri, bygg, olje, kraft) og **tertiærnæringer** (tjenester: butikk, skole, helse, transport, data).`,
    { f: F.utvikling([[1970, 13], [2025, 2]], { enhet: "prosent", serier: [["Tertiær", [[1970, 56.2], [2000, 75.8], [2025, 77.9]], "bla"], ["Sekundær", [[1970, 30.6], [2000, 20], [2025, 19.8]], "oransje"], ["Primær", [[1970, 13.1], [2000, 4.1], [2025, 2.3]], "gronn"]], h: 240 }), t: "Andel av de sysselsatte i Norge i 1970, 2000 og 2025. Olje og bergverk er regnet som sekundærnæring. Kilde: SSB." },
    `Bondens traktor er en del av forklaringen. Én person med maskiner produserer i dag mer mat enn en hel grend gjorde for hundre år siden. Folk som ikke trengs på åkeren, kan bli sykepleiere. I 1970 var 188 000 i arbeid i jord- og skogbruk. I 2025 var det 47 000. Samtidig ble mange bygder mindre. Mer enn åtte av ti bor nå i **tettsteder**, altså steder med minst 200 innbyggere tett sammen.

    ### Havet: størst i verden på laks, uenig om torsk
    Norge styrer fisket ut til 200 nautiske mil fra kysten. Det kalles **den økonomiske sonen**, og den er mer enn dobbelt så stor som landet. Fiskene følger ikke grenser, så Norge og Russland avtaler hvert år hvor mye torsk som kan tas i Barentshavet. En **kvote** er den mengden man har lov til å fiske. For 2027 ble de enige om 325 000 tonn torsk til sammen, litt mer enn forskerne rådet til.

    **Akvakultur** er oppdrett av fisk og andre dyr i vann. Laks i merder startet i det små rundt 1970 og er nå en av våre største eksportvarer. Den gir arbeid langs kysten. Den gir også lakselus og rømt fisk som truer villaksen. Hvor mye oppdrett fjordene tåler, er et av spørsmålene norske kommuner krangler mest om.`,
    `### Oljen
    Høsten 1969 fant letere Ekofisk-feltet i Nordsjøen, og fra 1971 pumpet Norge olje. Fossene hadde lært Stortinget noe. Også nå ble det bestemt at ressursen tilhører fellesskapet, og at staten skal ha en stor del av inntekten. Siden 1990-årene har overskuddet gått til et fond i utlandet, **Oljefondet**, og bare en liten del brukes hvert år.

    I 2025 var omtrent seks av ti eksportkroner fra olje og gass.`,
    { f: F.soyler([["Olje og gass", 1081, FARGE.graa], ["Fisk", 174, FARGE.bla], ["Metaller", 81, FARGE.oransje], ["Strøm", 27, FARGE.gul], ["Alt annet", 416, FARGE.gronn]], { over: true, b: 520, h: 220 }), t: "Norges eksport av varer i 2025, i milliarder kroner. Til sammen 1779 milliarder. Kilde: SSB." },
    `**Eksport** er det vi selger til andre land, **import** er det vi kjøper. Vi importerer biler, maskiner, klær, medisiner, frukt og mye av kornet. Et land som bare lagde alt selv, ville vært både fattigere og mer sårbart. Men avhengighet er også sårbart. Da pandemien stengte grenser i 2020, manglet butikker og sykehus varer fra andre siden av jorda.

    To tredeler av eksporten går til land i EU. Norge er ikke medlem av EU, men er med i det indre markedet gjennom **EØS-avtalen**, som begynte å gjelde i 1994. Norske bedrifter kan selge fritt i EU, og folk kan arbeide og studere der. Til gjengjeld må Norge innføre mange av EUs regler uten å ha stemmerett når de blir laget. Noen mener at avtalen er en god ordning, andre at Norge burde gå helt inn eller helt ut.`,
    { feil: "«Norge er rikt fordi vi fant olje.»", rett: "Oljen har betydd svært mye. Men Norge var alt et land med høy levestandard, skole for alle og velfungerende stat i 1969. Flere land har funnet mye olje og fått krig, korrupsjon eller en liten, rik elite. Det avgjørende var både ressursen og hvordan den ble styrt. I tillegg er høy sysselsetting, også blant kvinner, en stor del av forklaringen." },
    { snakk: "Hva kan Norge leve av i 2060? Lag en liste med tre forslag. For hvert forslag: Hvilken ressurs bygger det på (natur, kunnskap eller begge)? Hvem vil tape på det? Hva må landet begynne med nå?" },
    H.utkast(4, `Avisa skrev i 1957 at havna til høyre på maleriet ligger ved Middelhavet. Det tror vi er feil. Kokospalmene, de grønne åsene og husene passer med Christiansted på St. Croix i Karibia, der det er over 25 grader hele året. Det er den samme byen som står i Rafns regnskapsbok. Kunstneren må ha kjent til sammenhengen.`),
    `«*Må* ha?» sa Idris.

    Ylva strøk ut setningen og skrev: *Det kan tyde på at kunstneren kjente til sammenhengen.*

    ### Test deg selv
    Oppgavene under er blandet fra hele kapitlet.`
  ], oppg: [
    { grad: 1, sp: "Primær-, sekundær- eller tertiærnæring? a) lærer b) lakseoppdretter c) snekker d) bussjåfør e) skogsarbeider", svar: "a) Tertiær. b) Primær. c) Sekundær. d) Tertiær. e) Primær." },
    { grad: 2, sp: "Bruk søylene for eksport. Hvor mange prosent av eksporten i 2025 var fisk? Hvor mange ganger større var olje og gass?", svar: "174 : 1779 ≈ 0,098, altså nesten 10 prosent. 1081 : 174 ≈ 6 ganger større." },
    { grad: 3, sp: "Forklar sammenhengen mellom *landheving*, *leire*, *korn* og *bosetting* på Østlandet i tre til fem setninger.", svar: "For eksempel: Etter istiden hevet landet seg, og leire som hadde samlet seg på havbunnen, ble tørt land. Leirjorda egner seg godt til korn. Derfor ble Østlandet tidlig tett bosatt, og byer vokste fram der det var mat og flate områder." },
    { grad: 4, sp: "En øy har to forslag: et stort oppdrettsanlegg eller et verneområde med turisme. Hvilke tre opplysninger ville du ha samlet inn før du tok stilling, og hvordan? Bruk det du lærte om metode i kapittel 1.", svar: "For eksempel antall arbeidsplasser og hvem som får dem (tall fra lignende steder), hvordan fjordbunnen og villfisken har det (målinger fra forskere uten egne interesser), og hva innbyggerne mener (tilfeldig utvalg, nøytrale spørsmål). Et godt svar nevner feilkilder, for eksempel at selskapet selv har laget regnestykket." },
    { grad: 5, sp: "Velg et land du vet lite om. Finn folketall, fruktbarhet, klima og de viktigste næringene i to uavhengige kilder. Skriv en halv side som forklarer levekårene der, med minst én geografisk, én historisk og én politisk årsak. Skriv til slutt hva du er mest usikker på.", svar: "Et godt svar skiller mellom beskrivelse og forklaring, oppgir årstall og kilder, og viser hvordan årsakene henger sammen i stedet for å ramse dem opp. Det unngår å forklare alt med klimaet eller alt med historien." }
  ] }
  ],
  sam: ["Indre krefter (plater, vulkaner, jordskjelv) bygger opp landskapet. Ytre krefter (is, vann, vind) bryter det ned.", "Isen laget U-daler, fjorder og morener i Norge. Landhevingen gjorde gammel havbunn til åkrer.", "Klima er gjennomsnittsværet over tretti år. Breddegrad, høyde, hav og fjell forklarer det meste.", "I den demografiske overgangen faller dødsraten først og fødselsraten etterpå. I mellomtiden vokser folketallet fort.", "Folk flytter på grunn av skyve- og trekkfaktorer, ofte flere samtidig.", "Nesten åtte av ti i Norge arbeider med tjenester. Mesteparten av eksporten er fortsatt olje, gass og fisk.", "Levekår avhenger av geografi, historie og politikk samtidig."],
  samf: henger()
}
]];
}
