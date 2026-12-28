/* Musikk 7, kapittel 6: Sjette uke, med løsningen i 6D. Regnestykkene står øverst i musikk-7.js */
BOKER["musikk-7"].mer = [...(BOKER["musikk-7"].mer || []), () => {
const { forlop, S, GUL, ROD, BLA, FARGE, SVAK, PAPIR, P, C, E, R, G, TX, strek, pil, fig, seri, flate, instr, HEIS, RING, RAP, GROOVE, AKKTONER, BASS, drei, stykke, partitur, byste, kinosal, sjakt, heisfasade, sang, O, liten, skjema, tomme, taktruter, lagkart } = BOKER["musikk-7"].v();
const TAKT = nr => HEIS[nr].n.split(" | "), STAV = nr => HEIS[nr].tx.replace(/-/g, "- ").split(/\s+/);
// Stavelsene til takt a til b (telt fra 0) i et nummer
const stav = (nr, a, b) => { let k = 0; const ut = []; TAKT(nr).forEach((t, i) => { const n = t.split(" ").filter(x => x[0] !== "r").length; if (i >= a && i < b) ut.push(...STAV(nr).slice(k, k + n)); k += n; }); return ut; };
// Rappen i finalen: ordene på de fire slagene i hver takt (linje 1 i takt 3)
const RAPT = drei(RAP, 6).map(l => l.split(/\s+/).filter(o => /[A-ZÆØÅ]{2}/.test(o)).map(o => o.replace(/[^A-Za-zÆØÅæøå]/g, "").toLowerCase().replace(/^tasjer$/, "etasjer")));
const finale = (a, b) => partitur([...[[6, "Elektronisk"], [2, "Barokk"], [1, "Ballade"], [3, "Jazz"], [4, "Rock"]].map(([nr, navn]) => ({ navn, n: TAKT(nr).slice(a, b).join(" | "), tx: stav(nr, a, b), f: FARGE[nr] })), { navn: "Rap", nokkel: "slag", n: seri2(b - a, () => "x x x x"), tx: RAPT.slice(a, b).flat(), f: FARGE[5] }], { fra: a + 1, per: 2, akk: [...RING, ...RING].slice(a, b), navnB: 86, luft: 5, ruter: [[0, 2], [1, 4], [2, 1], [3, 6], [4, 0], [5, 5]].filter(r => r[1] >= a && r[1] < b).map(r => [r[0], r[1] - a]), alt: `Partitur til finalen, takt ${a + 1} til ${b}: fem sangstemmer og rap under hverandre` });
const seri2 = (n, f) => Array.from({ length: n }, f).join(" | ");
// Lyden av alle seks samtidig
const BA = [...RING, ...RING], bass = BA.map(a => `${BASS[a]}:2 ${BASS[a]}:2`).join(" | "), kl = BA.map(a => `${AKKTONER[a]}:2 ${AKKTONER[a]}:2`).join(" | ");
const alle = { bpm: 96, spor: [[1, "blokkfloyte", .75], [2, "fiolin", .55], [3, "trompet", .5], [4, "elgitar", .55], [6, "vibrafon", .5]].map(([n, i, s]) => ({ n: HEIS[n].n, i, s })).concat([{ n: kl, i: "piano", s: .3 }, { n: bass, i: "elbass", s: .55 }]), tr: { basstromme: "x.......x.......", skarptromme: "....x.......x...", hihat: "x.x.x.x.x.x.x.x." }, trs: .4 };
// Ringen med fire akkorder, og hvor nummerne hopper på
const ringen = () => { const p = [["C", 150, 52], ["G", 268, 160], ["Am", 150, 268], ["F", 32, 160]]; return fig(640, 330, R(0, 0, 640, 330, "#f8f9fc", 12, 1.6, "#c9cfdd") + G(24, 6, 1, C(150, 160, 104, "none", 12, "#dfe4ef") + [[-45, 0], [45, 0], [135, 0], [225, 0]].map(([v]) => { const r = v * Math.PI / 180, x = 150 + 104 * Math.sin(r), y = 160 - 104 * Math.cos(r); return pil(x - 12 * Math.cos(r), y - 12 * Math.sin(r), x + 12 * Math.cos(r), y + 12 * Math.sin(r), "#6b7490", 4); }).join("") + p.map(([a, x, y]) => C(x, y, 32, "#fff", 3) + TX(x, y + 8, a, { s: 24 })).join("")) + [[70, "Nr. 1, 2, 3 og 4", "begynner på C", 4], [156, "Nr. 5", "begynner på Am, to takter senere", 5], [242, "Nr. 6", "begynner på F, tre takter senere", 6]].map(([y, a, b, f]) => R(344, y - 34, 284, 68, SVAK[f], 8, 2, FARGE[f]) + TX(358, y - 7, a, { s: 19, a: "start" }) + TX(358, y + 18, b, { s: 16.5, a: "start", v: 500 })).join(""), "Fire akkorder i ring: C, G, Am og F. Nummer 1 til 4 begynner på C, nummer 5 på Am og nummer 6 på F", 640); };
const slutten = () => kinosal({ etasje: 6, alt: "Premieren. Alle de seks elevene står på scenen foran den åpne heisen", folk: ["linnea", "sverre", "aida", "elle", "tobias", "mio"].map((n, i) => byste(n, [120, 178, 232, 408, 462, 520][i], 196, .72)).join("") });
const STIL = [["Punk", { bpm: 176, spor: [{ n: "A2 A2 A2 A2 D3 D3 E3 E3 A2 A2 A2 A2 D3 D3 E3 E3".split(" ").map(x => x + ":.5").join(" "), i: "elbass", s: .6 }, { n: "A3+E4:.5 A3+E4:.5 A3+E4:.5 A3+E4:.5 D4+A4:.5 D4+A4:.5 E4+B4:.5 E4+B4:.5 A3+E4:.5 A3+E4:.5 A3+E4:.5 A3+E4:.5 D4+A4:.5 D4+A4:.5 E4+B4:.5 E4+B4:.5", i: "vrenggitar", s: .5 }], tr: { basstromme: "x...x...x...x...", skarptromme: "..x...x...x...x.", hihat: "x.x.x.x.x.x.x.x." } }],
  ["Reggae", { bpm: 76, spor: [{ n: "A2 r:.5 C3:.5 E3 r | D3 r:.5 F3:.5 A2 r", i: "elbass", s: .75 }, { n: "r A3+C4+E4:.5 r:.5 r A3+C4+E4:.5 r:.5 | r A3+D4+F4:.5 r:.5 r A3+D4+F4:.5 r:.5", i: "elgitar", s: .45 }], tr: { basstromme: "........x.......", skarptromme: "........x.......", hihat: "x.x.x.x.x.x.x.x." } }],
  ["Hiphop", { bpm: 88, spor: [{ n: "A2:1.5 A2:.5 r C3 | F2:1.5 F2:.5 r G2", i: "synthbass", s: .7 }, { n: "A4+C5+E5:4 | A4+C5+F5:4", i: "vibrafon", s: .35 }], tr: { basstromme: "x..x......x.....", skarptromme: "....x.......x...", hihat: "x.x.x.x.x.x.xxx." } }],
  ["Metal", { bpm: 132, spor: [{ n: "E3:.5 E3:.5 G3:.5 E3:.5 E3:.5 A3:.5 E3:.5 G3:.5 | E3:.5 E3:.5 B3:.5 A3:.5 G3 E3", i: "vrenggitar", s: .6 }, { n: "E2:.5 E2:.5 G2:.5 E2:.5 E2:.5 A2:.5 E2:.5 G2:.5 | E2:.5 E2:.5 B2:.5 A2:.5 G2 E2", i: "elbass", s: .6 }], tr: { basstromme: "xxxxxxxxxxxxxxxx", skarptromme: "....x.......x...", hihat: "x...x...x...x..." } }]];
return [
{ navn: "Sjette uke: Ingen tid å miste", f: kinosal({ etasje: 6, apen: 0, alt: "Kinosalen i uke 6. Dørene til heisen er lukket, og lampen for sjette etasje lyser" }), laer: ["å drøfte hva musikk betyr for hvem vi er, og for grupper vi hører til", "å vite mer om joik og samisk musikk før og nå", "å ta vare på hørselen", "å gjøre en forestilling ferdig"],
  inn: [
    `Mandag 7. desember. Alle de 140 billettene er borte. Sverre har kjøpt sju selv.

På veggen i garderoben henger en liste. *Nummer 1: ferdig. Nummer 2: ferdig. Nummer 3, 4, 5, 6: ferdig.* Nederst har noen skrevet *Finale*, og bak det er det bare et spørsmålstegn.

I heisen henger konvolutten på spikeren sin. Den kan åpnes torsdag klokka 18. Da er det to dager til premieren.

«Hvis svaret ligger i den», sier Elle, «så rekker vi ikke å øve.»`
  ],
  del: [
  { navn: "Musikk og identitet: hvem er vi?", ferd: ["mu7-subkulturer"], antall: [1, 1, 1, 1, 1], inn: [
    `Mens de venter på strøm til forsterkeren, spør Mio: «Hvis alle etasjene hadde en kantine, hvor ville dere spist lunsj?»

Aida vil til tredje. Sverre vil også til tredje. «Du?» sier Aida. «Du spiller jo barokk.»

«Jeg *spiller* det», sier Sverre. «Jeg er det ikke.»

**Identitet** er svaret på spørsmålet «Hvem er jeg?». Musikken vi hører på, kan være en liten del av svaret. En sang kan minne om et sted, en person eller en sommer. Tenk på en slik sang. Du trenger ikke fortelle hvilken.

### Når musikken blir en gjeng

En **subkultur** er en gruppe som deler smak, stil, ord og verdier, litt på siden av det de fleste gjør. Fire ting binder den sammen:

- **Lyd:** låter og artister alle kjenner.
- **Stil:** klær, hår, dans og symboler.
- **Steder:** en klubb, et ungdomshus, en gruppe på nett.
- **Verdier:** for eksempel frihet, likeverd eller å lage ting selv.`,
    { f: F.lydbord(STIL.map(([navn, s]) => ({ navn, s }))), t: "Fire groover. Lytt etter tempoet, og hvor skarptromma slår." },
    { tab: [["Kultur", "Begynte", "Hva var viktig?"], ["**Punk**", "New York og London, ca. 1976", "Gjør det selv. Tre akkorder og noe å si holder."], ["**Hiphop**", "Bronx i New York, 1973", "Lag noe stort av det du har. Vær deg selv."], ["**Reggae**", "Jamaica, slutten av 1960-årene", "Frihet, tro og rettferdighet. På UNESCOs liste siden 2018."], ["**Metal**", "England og USA, rundt 1970", "Kraft, ferdighet og samhold på konserter."]] },
    { f: F.bilde("punk", { navn: true, anim: false, maks: 460 }), t: "Punkerne laget klær, blader og plakater selv." },
    `### Trygghet og press

For mange er det en lettelse å finne en gruppe: *Her er det noen som er som meg.* Andre ganger kan gruppa bli trang. Noen kan holdes utenfor, eller kjenne at de *må* like det samme. Da er det bra å huske at ingen eier en sjanger. Du kan like både opera og hiphop, og bytte mening på en onsdag.

Klær og låter forteller dessuten lite om hvor snill noen er. De som ble redde for punkerne i 1977, kunne ha spurt dem.

### Små og store «vi»

Musikk lager også fellesskap der folk er ganske ulike: korpset på 17. mai, sangen til et fotballag, salmene i en kirke, bønneropet fra en moské, dansene fra landet til besteforeldrene. De fleste av oss hører til i mange grupper samtidig.`,
    ...sang("santa_lucia", { oversatt: true, gjor: "Dette er en båtsang fra Napoli i Italia, trykt i 1849. *Santa Lucia* er en bydel ved havna der. Folk som reiste ut fra Italia, tok sangen med seg, og for mange ble den lyden av hjemme.\n\nMelodien fikk også et helt nytt liv i nord. I Norden synger barn den 13. desember med nye ord om lys i mørket. De samme tonene betyr altså havn og sommer for noen, og lussekatter og vinter for andre.\n\n1. Syng den på italiensk med uttalen under. Den går i 3/4 og skal gynge som en båt.\n2. Kan dere Lucia-sangen på norsk, så syng den til de samme notene.\n3. Snakk om det: Hvem «eier» melodien nå?\n4. Skriv to linjer til melodien om et sted du kjenner." }),
    `Noen sanger blir farlige å synge. «Nkosi Sikelel’ iAfrika» ble skrevet av den sørafrikanske læreren **Enoch Sontonga** i 1897. Fra 1948 til begynnelsen av 1990-årene hadde Sør-Afrika **apartheid**: Loven skilte folk etter hudfarge, og svarte fikk ikke stemme ved valg. Sangen ble brukt av dem som kjempet mot det. Siden 1997 er den første del av landets nasjonalsang.`,
    { eks: "Hvilken rolle spiller musikken? 1. En gjeng synger fotballsangen på vei til kamp. 2. En jente hører på den samme låta hver kveld etter at hun flyttet. 3. Folk synger på et torg foran en regjeringsbygning.", los: ["**Hvem gjelder det?** 1 er en gruppe, 2 er én person, 3 er en gruppe som vil ha noe forandret.", "**Hva gjør musikken?** 1 viser hvem som hører sammen. 2 gir trygghet og binder sammen før og nå. 3 gjør at mange høres som én stemme.", "**Kan det ha en bakside?** I 1 kan de som heier på et annet lag, bli holdt utenfor. I 3 kan noen få problemer fordi de synger."] },
    { gjor: "Spør en voksen du kjenner:\n\n1. Hva hørte du på da du var tolv?\n2. Hvor hørte du det, og sammen med hvem?\n3. Hadde det noe å si for klærne eller håret?\n4. Hva sa de voksne om musikken da?\n5. Hva kjenner du når du hører den nå?\n\nSkriv svarene som en tekst på ti linjer, eller lag en plakat. Spør om lov før du viser den til andre.", navn: "Intervju", f: '<div style="height:4px"></div>' },
    { snakk: "Hva kan gjøre at noen later som de liker en låt? Hva kan en gruppe gjøre så det er plass til flere smaker? Snakk om grupper dere har lest om eller sett på film, ikke om folk i klassen." }
  ], oppg: [
    O(1, "Hvilke fire ting binder en subkultur sammen?", "Lyd, stil, steder og verdier.", { linjer: 2 }),
    O(2, "Hvilken kultur er det?\n\na) begynte i Bronx\n\nb) gitaren spiller på etterslagene, og bassen er tung\n\nc) «gjør det selv»", "a) hiphop b) reggae c) punk"),
    O(3, "Gi ett eksempel på at musikk kan samle en gruppe, og ett på at den kan stenge noen ute.", "For eksempel: Et korps samler folk i ulik alder. En gjeng som ler av dem som liker en annen sjanger, stenger noen ute.", { linjer: 4 }),
    O(4, "Hvorfor kan den samme sangen bety noe helt annet for to personer? Bruk ordet *identitet*.", "Et godt svar viser at minner, sted, slekt og erfaringer er ulike, og at sangen derfor blir knyttet til ulike deler av identiteten.", { linjer: 5 }),
    O(5, "Drøft påstanden: «Man er det man hører på.» Skriv ett argument for, ett mot og en konklusjon.", "Et godt svar har begge sider. For: Musikk kan vise verdier og hvem man hører sammen med. Mot: Smaken forandrer seg, og ulike mennesker liker det samme. Konklusjonen skal følge av argumentene.", { linjer: 8 })
  ] },

  { navn: "Samisk musikk: joik og nye uttrykk", ferd: ["mu7-sapmi"], antall: [1, 1, 1, 1, 1], inn: [
    `I første utgave av manuset hadde Tobias skrevet: *Kjelleren: noen joiker. Veldig gammelt.*

Elle leste det to ganger. «Hvorfor i kjelleren?»

«Fordi det er det eldste vi har?»

«Søskenbarnet mitt joiker på telefonen når hun venter på bussen», sa Elle. «Det er ikke noe gammelt sted. Det er nå.»

De tok det bort. Så satte de seg ned og spurte.

**Sápmi** er området der samene har bodd fra gammelt av. Det strekker seg over deler av Norge, Sverige, Finland og Russland. **Joik** er en av de eldste musikkformene i Europa som fortsatt er i bruk. Den heter **luohti** på nordsamisk, **vuolle** på lulesamisk og **vuelie** på sørsamisk.

### Å joike noen

En joik er gjerne kort, og den går i ring uten en tydelig slutt. Den kan ha få ord eller ingen. Man joiker ikke *om* noen. Man **joiker noen**: et menneske, et dyr eller et sted. Mange forteller at den de joiker, kjennes nær.

En **personjoik** hører til den som blir joiket, ikke den som laget den. Derfor spør man før man bruker den. I denne boka står det ingen noter til joik, og du finner heller ingen etterligning. Joik skal du høre av dem som kan den.`,
    { f: F.bilde("samisk_konsert", { navn: true, anim: false, maks: 520 }), t: "Joik på en scene i dag, med gitar, synth og trommer." },
    `### Det som ble tatt

På 1600- og 1700-tallet kalte misjonærer og prester joiken og den samiske trommen synd og trolldom. Trommer ble tatt, sendt bort eller brent. I dag finnes det bare 80–90 av de gamle trommene, og de fleste ligger på museer. Under **fornorskingen**, da staten ville gjøre samer norske, ble joik forbudt mange steder på skolen og i kirken. Det slo **Sannhets- og forsoningskommisjonen** fast i 2023.

Noen steder ble joiken nesten borte. Andre steder levde den videre hjemme, på vidda og i det stille. For mange samer handler den om slekt, språk og steder de hører til. Når en gruppe får musikken sin gjort skamfull, mister den mer enn sanger. Når den tar musikken tilbake, får den mer enn sanger tilbake.

### Det som ble nytt`,
    { f: F.tidslinje([[1968, "Valkeapää gir ut «Joikuja»"], [1989, "Mari Boine: «Gula Gula»"], [1994, "joik på åpningen av OL på Lillehammer"], [2013, "«Vuelie» åpner filmen «Frost»"], [2022, "Sámi eatnan duoddariid blir nasjonaljoik"]], { b: 600 }), t: "Samisk musikk siden 1968." },
    `**Nils-Aslak Valkeapää** (1943–2001), også kalt **Áillohaš**, satte joik sammen med gitar og andre nye instrumenter. **Mari Boine** blandet joik, rock og jazz, og sang om undertrykking. **Frode Fjellheim** skrev «Vuelie», som mange kjenner fra kino uten å vite at tittelen er sørsamisk. **Marja Mortensson** finner fram sørsamiske joiker fra gamle opptak og synger dem i dag. **Ella Marie Hætta Isaksen** og bandet ISÁK blandet joik og elektronisk pop fram til 2023.

### To fellessanger

- **Sámi soga lávlla** er nasjonal*sangen*. Teksten er av Isak Saba.
- **Sámi eatnan duoddariid** er nasjonal*joiken*. Den er av Valkeapää og ble vedtatt i 2022.

Samenes nasjonaldag er 6. februar.`,
    { regel: "- **Hør på samiske artister,** og si hvem de er, og hvor de kommer fra.\n- **Spør** før du bruker en joik til noe, og godta et nei.\n- **Ikke herm** for moro, og ikke kle deg ut.\n- **Ikke klipp** joik inn i en beat uten lov.\n- **Ikke be** noen joike eller forklare fordi de er samer. De bestemmer selv om de vil.", navn: "Respekt i praksis" },
    `Elle ringte *áhkku*, bestemoren sin, og spurte om de kunne bruke en luohti fra familien i musikalen.

Det var stille en stund. «Nei», sa áhkku. «Den er til han som har den. Men jeg kan komme på premieren.»

«Var du skuffet?» spør Tobias.

«Nei», sier Elle. «Nå vet jeg hvem den tilhører.»`,
    { eks: "En klasse vil ha samisk musikk på en kulturkveld. Forslag 1: De finner en joik på nett og lager en remiks. Forslag 2: De inviterer en samisk artist, betaler for det og presenterer hen skikkelig. Hva er best?", los: ["**Hvem eier musikken?** I forslag 1 vet de ikke hvem joiken tilhører. Det kan være en personjoik.", "**Er noen spurt?** Bare i forslag 2.", "**Hvem får fortelle?** I forslag 2 kan artisten selv velge hva som passer, og si noe om det.", "**Har de ikke råd?** Da kan de spille av en utgitt låt, si navnet på artisten og språket, og snakke om den."] },
    { gjor: "Finn tre samiske artister sammen med en voksen, for eksempel Mari Boine, Marja Mortensson og ISÁK. Hør én låt med hver.\n\n1. Hvilke instrumenter hører du?\n2. Hva kommer igjen?\n3. Hvordan ville du beskrevet stemningen med to fagord?\n4. Hva forteller artisten selv om låta?", navn: "Lytt og skriv", f: skjema([["Artist og låt", "Instrumenter", "Det som kommer igjen", "Stemning"], ["", "", "", ""], ["", "", "", ""], ["", "", "", ""]], 40), bred: true },
    { gjor: "Lag en liten melodi om et sted du er glad i. Den skal *ikke* være en joik, bare din egen melodi:\n\n1. Bruk fire eller fem toner.\n2. Lag to takter som kan gå rundt og rundt.\n3. Syng den på stavelser du finner på selv.\n4. Forandre den litt når været på stedet forandrer seg.\n5. Skriv hva stedet er, eller la det være en hemmelighet.", navn: "Et sted du er glad i", f: tomme(1), bred: true }
  ], oppg: [
    O(1, "Hva heter joik på nordsamisk, lulesamisk og sørsamisk?", "luohti, vuolle og vuelie", { linjer: 1 }),
    O(2, "Hva er forskjellen på Sámi soga lávlla og Sámi eatnan duoddariid?", "Den første er den samiske nasjonalsangen, med tekst av Isak Saba. Den andre er nasjonaljoiken, laget av Nils-Aslak Valkeapää.", { linjer: 2 }),
    O(3, "Hvorfor må man spørre før man bruker en personjoik?", "Den hører til den som blir joiket. Å bruke den uten lov er å ta noe som er en del av et annet menneske.", { linjer: 3 }),
    O(4, "Tobias ville først legge joiken i kjelleren, som det eldste i huset. Forklar hvorfor Elle protesterte.", "Joik er ikke bare noe gammelt. Den er i bruk i dag og forandrer seg, og den er en del av livet til folk som lever nå.", { linjer: 3 }),
    O(5, "Hvordan kan det påvirke et barn at musikken i familien blir kalt synd eller blir forbudt på skolen? Hvordan kan det påvirke hele gruppa? Skriv begge deler.", "Et godt svar skiller mellom personen (skam, å skjule hvem man er, å miste noe av språket) og gruppa (sanger og kunnskap blir ikke gitt videre). Ta gjerne med hva som kan skje når musikken tas tilbake.", { linjer: 8 })
  ] },

  { navn: "Ta vare på ørene", ferd: ["mu7-horsel"], antall: [1, 1, 1, 1, 1], inn: [
    `Tirsdag øver gruppe 4 med forsterkeren på fullt. Etterpå sier Elle noe til Tobias.

«Hva?» sier han.

Hun sier det en gang til. Det piper i ørene hennes også.

Gudveig kommer ned fra maskinrommet med en eske ørepropper. «Tretti år ved siden av en filmframviser», sier hun. «Jeg hører ikke sirisser lenger. Dere har ett sett ører hver.»

### Fra luft til hjerne

Lyd er små trykkbølger i lufta. De går inn i **øregangen** og får **trommehinna** til å svinge. Tre bittesmå bein sender svingningene videre til **sneglehuset**. Der gjør tusenvis av **hårceller** dem om til signaler, og **hørselsnerven** sender signalene til hjernen.`,
    { f: F.bilde("oret_inni", { navn: true, anim: false, maks: 520 }), t: "Inne i øret. Sneglehuset er omtrent så stort som en ert." },
    `Hårcellene er sårbare. Er lyden for sterk, eller varer den for lenge, kan de bli ødelagt, og de vokser ikke ut igjen. **Piping** i ørene, eller at alt høres dumpt ut, er et tegn på at det har vært for mye. Piping som ikke kommer utenfra, heter **tinnitus**. Ofte går den over, men ikke alltid.

### Styrke og tid

Lydstyrke måles i **desibel (dB)**. Skalaen er litt rar: Når tallet øker med **10**, høres lyden omtrent dobbelt så sterk ut. Samtidig blir den trygge tiden mye kortere.`,
    { tab: [["Styrke", "For eksempel", "Trygg tid i uka"], ["80 dB", "trafikk tett på", "40 timer"], ["90 dB", "høy musikk i øretelefoner", "4 timer"], ["100 dB", "konsert, nær høyttalerne", "20 minutter"]], t: "Råd fra Verdens helseorganisasjon for voksne. For barn er rådet lavere: 75 dB i 40 timer i uka." },
    { eks: "Gruppe 4 øver i 95–100 dB i 30 minutter, to ganger i uka. Er det for mye?", los: ["**Hvor lenge i uka?** 2 · 30 = 60 minutter.", "**Hva sier tabellen?** Ved 100 dB er det trygt i 20 minutter, og det gjelder voksne. 60 minutter er altså for lenge.", "**Hva kan de gjøre?** Skru ned til rundt 80 dB, bruke ørepropper, og la forsterkeren peke bort fra hodene.", "**Virker det?** Ved 80 dB er en time i uka godt innenfor. De hører hverandre bedre også."] },
    { regel: "**Øretelefoner:** Husk **60/60**: ikke over 60 prosent volum, og pause etter 60 minutter. Støydemping gjør at du slipper å overdøve bussen.\n\n**På konsert:** Bruk ørepropper. Stå et stykke fra høyttalerne. Gå ut i ti minutter hver time.\n\n**På øving:** Må du rope til en som står en armlengde unna, er det for høyt.\n\n**Piper det lenge,** eller hører du dårligere, så si fra hjemme eller til **helsesykepleieren**.", navn: "Slik passer du på" },
    { f: F.bilde("horselvern", { navn: true, anim: false, maks: 440 }), t: "Fire enkle ting som hjelper." },
    `### Musikk for alle

Hørselen er forskjellig fra person til person. Noen hører lite eller ingenting. Noen bruker høreapparat, og noen er ekstra følsomme for lyd. Alle kan oppleve musikk: gjennom vibrasjoner, rytme, lys, tegnspråk og dans.

På premieren skal det sitte to døve på rad fire. Derfor lager Linnea og Mio plass til en tolk ved siden av scenen, og basskassen settes rett på tregulvet. Da kan man kjenne finalen i beina.`,
    { gjor: "1. Blås opp en ballong, og hold den mellom hendene foran en høyttaler. Kjenner du bassen?\n2. Skru ned til dere bare så vidt hører musikken. Kjenner du den fortsatt?\n3. Spill rytmen i refrenget til gruppa di på et bord. En som holder fingertuppene på bordet med lukkede øyne, skal klappe den etter deg.\n4. Lag bevegelser eller tegn som viser refrenget helt uten lyd. Lær gjerne noen ord på norsk tegnspråk av en som kan det.", navn: "Musikk du kan kjenne" },
    { gjor: "Lag en plakat til øvingsrommet. Den skal ha tre råd, ett tall og én tegning. Den skal kunne leses på fem sekunder.", navn: "Trygg lyd", f: fig(640, 200, R(0, 0, 640, 200, "#fffefa", 12, 2), "Tomt felt til en plakat", 640), bred: true }
  ], oppg: [
    O(1, "Sett i rekkefølge: sneglehuset, øregangen, hørselsnerven, trommehinna, de tre beina.", "øregangen, trommehinna, de tre beina, sneglehuset, hørselsnerven", { linjer: 2 }),
    O(2, "Hva er armlengde-regelen?", "Må du rope til en som står en armlengde unna, er lyden for høy.", { linjer: 2 }),
    O(3, "Et band øver i 90 dB. Hvor mange øvinger på 45 minutter kan de ha i uka før de når fire timer?", "4 timer er 240 minutter. 240 : 45 = 5,33, altså fem øvinger. Rådet gjelder voksne, så barn bør holde seg under.", { linjer: 3 }),
    O(4, "Hvorfor er det ikke nok å spørre «Hvor høyt er det?» når du vil vite om musikken er trygg?", "Fordi tiden også teller. En sterk lyd kan være trygg i noen minutter, men ikke i flere timer. Pauser og avstand hjelper også.", { linjer: 3 }),
    O(5, "Lag en plan for en skolekonsert med 200 i salen, der noen er følsomme for lyd og noen hører lite. Hva gjør dere med lyden, plassene, pausene og informasjonen?", "Et godt svar har for eksempel måling av lyden, gratis ørepropper, et stille rom, plasser et stykke fra høyttalerne, tolk eller tekst, og beskjed på forhånd om sterke lyder og lys.", { linjer: 7 })
  ] },

  { navn: "Generalprøve og finale", km: "KM13723 KM13722 KM13728", inn: [
    `Onsdag 9. desember, klokka 15.10. Tavla fra garderoben står på scenen. Alle seks har satt seg på gulvet.

«Vi har fem nei», sier Aida. «Det er ikke gjemt. Det er ikke nytt. Ordene er ikke teksten. Kortene er ikke feil. Etasjene skal stå der de står.»

«Altså har vi alt», sier Linnea. «Hun sa det den første dagen.»

Mio sitter med telefonen. For å høre om numrene ligner, har hen lagt alle seks inn i det samme prosjektet, ett spor for hvert nummer. Alle er flyttet til C-dur. Alle har samme tempo.

«Vent», sier Sverre. «Ikke spill dem etter hverandre.»`,
    { tenk: "Stopp her hvis du vil finne finalen selv. Du trenger tre ting: akkordene til alle seks i C-dur (kapittel 1 og 4), ringen fra 2E og ordene med taktnumrene fra 3C. Samle alt i tabellen, og skriv løsningen din før du leser videre.", f: skjema([["Nr.", "Akkordene i C-dur", "Ordet", "Takt på kortet"], ["1", "", "", ""], ["2", "", "", ""], ["3", "", "", ""], ["4", "", "", ""], ["5", "", "", ""], ["6", "", "", ""]], 30), linjer: 5, svar: "Løsningen står rett etter denne oppgaven, steg for steg." },
    `### Alle samtidig

Mio slår på spor 1 og 2. Balladen og barokken klinger sammen, som om de var skrevet for hverandre. Så spor 3. Så 4.

«*De har de samme akkordene*», sier Linnea. «Hele tiden. C, G, Am, F.»

Så slår Mio på spor 5 og 6, og det skurrer.

«Feil på kortene», sier Tobias.

«Nei», sier Aida. «Vi spurte om det.» Hun går bort til tavla og tegner en ring. «Kort 5 er Am, F, C, G. Det er *også* ringen. Den begynner bare et annet sted.»`,
    { f: ringen(), t: "Alle de seks numrene går rundt i den samme ringen, men de hopper på ulike steder." },
    `Nummer 5 begynner på den *tredje* akkorden. Skal det passe, må det vente i to takter. Nummer 6 begynner på den *fjerde*, og må vente i tre.

Mio flytter de to sporene bortover. Så holder alle pusten.

Det skurrer ikke lenger.`,
    { regel: "**1. Flytt til samme toneart.** Alle seks i C-dur:\n\nNr. 1, 2, 3 og 4: C – G – Am – F. Nr. 5: Am – F – C – G. Nr. 6: F – C – G – Am.\n\n**2. Finn ringen.** Alle har de samme fire akkordene i samme rekkefølge. Bare startstedet er ulikt.\n\n**3. Rett inn starten.** Nr. 5 begynner to takter etter de andre. Nr. 6 begynner tre takter etter.\n\n**4. Prøv med ordene.** *Etasjer* sto i takt 4. 4 + 2 = 6. *Alle* sto i takt 8. 8 + 3 = 11, og siden runden er åtte takter, blir det takt 3 i neste runde.\n\n**5. Les på nytt.** Nå (1), synger (2), alle (3), seks (5), etasjer (6), sammen (7).", navn: "Løsningen, steg for steg" },
    { f: taktruter({ 1: ["NÅ", 4], 2: ["SYNGER", 1], 3: ["ALLE", 6], 5: ["SEKS", 2], 6: ["ETASJER", 5], 7: ["SAMMEN", 3] }, "Åtte ruter for åtte takter. I takt 1 står NÅ, i takt 2 SYNGER, i takt 3 ALLE, i takt 5 SEKS, i takt 6 ETASJER og i takt 7 SAMMEN"), t: "De samme ordene når nummer 5 og 6 begynner til riktig tid." },
    `«*Nå synger alle seks etasjer sammen*», leser Tobias høyt.

Det er helt stille i kinoen. Så begynner Elle å le.

Ragna står bakerst i salen. Hun har stått der en stund. «Det er ikke teksten til finalen», sier hun. «Det er *bruksanvisningen*.»`,
    { visste: "Når flere melodier passer oppå hverandre fordi de har de samme akkordene, kalles det gjerne en **quodlibet** eller en partnersang. Ordet er latin og betyr omtrent «det som behager». Den siste variasjonen i «Goldbergvariasjonene» av Johann Sebastian Bach, fra ca. 1741, er en quodlibet der bitene er hentet fra folkeviser." },
    `### Partituret

Fra nå av leser du alle etasjene samtidig, slik en dirigent gjør. Følg én farge om gangen, og se så rett ned på eneren i hver takt. Kodeordene ligger i de gule feltene.`,
    { f: finale(0, 2) + F.lyd(alle, { t: "Hør alle sammen" }), t: "Finalen, takt 1–2." },
    { f: finale(2, 4), t: "Takt 3–4. Her kommer nummer 6 inn med ordet sitt." },
    { f: finale(4, 6), t: "Takt 5–6. Rappen viser bare ordene på de fire slagene. Hele teksten står i 2D." },
    { f: finale(6, 8), t: "Takt 7–8. Etterpå begynner runden på nytt." },
    { regel: "**Toneart:** C-dur. **Tempo:** 96 slag i minuttet. Alle spiller rett, også jazzen, så åttedelene treffer hverandre.\n\n**Form:** sju runder på åtte takter. Én etasje til kommer inn i hver av de seks første rundene, i rekkefølge fra 1 til 6. Nr. 5 venter to takter inn i sin runde og nr. 6 tre. I runde 7 er alle med hele veien.\n\n**Slutt:** én lang C-akkord der alle roper «Nå!».", navn: "Slik er finalen bygd" },
    { f: lagkart(["1", "2", "3", "4", "5", "6", "7"], [["Ballade", "xxxxxxx", FARGE[1]], ["Barokk", "-xxxxxx", FARGE[2]], ["Jazz", "--xxxxx", FARGE[3]], ["Rock", "---xxxx", FARGE[4]], ["Hiphop", "----xxx", FARGE[5]], ["Elektronisk", "-----xx", FARGE[6]]]), t: "Formkart: Teksturen blir tykkere for hver runde." },
    { eks: "Hvor lang er finalen?", los: ["**Takter:** 7 · 8 = 56. Pluss slutten: 57.", "**Slag:** 57 · 4 = 228.", "**Tid:** 228 : 96 = 2,375 minutter.", "**I sekunder:** 2,375 · 60 = 142,5. Finalen varer omtrent 2 minutter og 23 sekunder."] },
    { gjor: "1. **Lær deres egen stemme i C.** Start med den gruppa som har enklest melodi for dere.\n2. **To og to:** Legg sammen nr. 1 og 4. Så nr. 2 og 3.\n3. **Tell takter høyt** når nr. 5 og 6 skal inn. En dirigent viser med fingrene.\n4. **Lytt etter kodeordene.** Hører dere hele setningen, er dere på rett sted.\n5. **Balanse:** Den nyeste stemmen skal høres best i sin runde. De andre går ett hakk ned.\n6. **Få personer?** Velg tre stemmer: ballade, rock og rap. Eller ta opp én stemme om gangen i et musikkprogram.\n\nTrompet og klarinett i B leser stemmene to halvtoner opp, i D-dur.", navn: "Spill finalen" },
    { gjor: "Bruk ringen C – G – Am – F og lag en *sjuende* etasje. Åtte takter, egen stil, ett ord som skal lande på eneren i takt 4 eller 8. Der er det ledig. Prøv den mot akkordene først, og så mot en av melodiene.", navn: "Sjuende etasje er din", f: tomme(2), bred: true },
    `### Konvolutten

Torsdag klokka 18 går de inn i heisen alle seks og tar den ned fra spikeren. De vet svaret allerede. De må bare vite hva som står der.

Det ligger en liten lapp i den.

*Her er det ingenting. Jeg stolte på dere.*

### Fredag: generalprøve

En **generalprøve** er hele forestillingen fra start til slutt, med lys, klær og bytter. Ingen får stoppe. Går noe galt, må de løse det mens de spiller, akkurat som på premieren.

I andre etasje faller parykken til Sverre av. Han fanger den, bukker og setter den på igjen. Salen er tom, bortsett fra Gudveig. Hun klapper.

«Den må dere beholde», sier hun.

På veggen bak scenen henger **kjøreplanen**. Den viser hvem som er på, og hvem som må stå klar.`,
    { tab: [["Når", "På scenen", "Klar på siden", "Lyd og lys"], ["Åpning", "heisføreren", "gruppe 1", "brumming, klikk, rykk"], ["1. etasje", "gruppe 1", "gruppe 2", "varmt lys"], ["2. etasje", "gruppe 2", "gruppe 3", "cembaloet svakere enn sangen"], ["3.–6. etasje", "gruppe 3, 4, 5 og 6", "den neste gruppa", "stille før hver dør"], ["Finale", "alle", "ingen", "lys i hele salen"]], t: "Kjøreplanen til 7A." },
    { regel: "1. **Gå inn rolig,** finn plassen din, og se på dem du spiller med.\n2. **Vent** til det er stille. Tenk de to første taktene inni deg. Så teller én inn.\n3. **Bommer du, så fortsett.** Hopp til neste ener. De fleste i salen merker det ikke, med mindre du viser det med ansiktet.\n4. **Hold slutten.** Stå stille til den siste lyden er borte. Så bukker dere sammen.\n5. **Er du nervøs?** Det er vanlig, og det går som regel over når du har begynt. Pust langsomt ut, kjenn begge føttene i gulvet, og øv ekstra på de fire første taktene.", navn: "Når du står på scenen" },
    { gjor: "Velg noe dere kan godt, og hold en generalprøve for én annen gruppe.\n\n1. Skriv kjøreplan: Hvem går inn, hvem teller inn, hvem sier hva stykket heter?\n2. Spill uten å stoppe, samme hva som skjer.\n3. Tilhørerne skriver to ting: ett sted de ble grepet, og ett sted der de ikke hørte alt.\n4. Forandre én ting, og spill en gang til.", navn: "Hold din egen generalprøve" },
    `### Lørdag 12. desember

Hver plass er tatt. På rad to sitter áhkku. På rad fire har to stykker tatt av seg skoene.

Lyset går. Først brumming. Et klikk. Et rykk. Så går dørene opp i første etasje, og Linnea synger om vinden i muren.

Etasje for etasje sier heisføreren det samme: «Fullt!» Etter den sjette åpner døra seg igjen, og der står alle sammen, fra åtte hundre år, og venter. Heisføreren ser på dem. Så ser hen ut i salen.

«Nå», sier hen.

Og så går hen ut av heisen.`,
    { f: slutten(), t: "Premieren på «Heisen»." },
    { snakk: "Hvorfor sa ikke Ragna svaret med en gang? Hva hadde klassen gått glipp av? Finn tre steder i boka der noen sa noe som egentlig var et spor, uten å vite det selv." },
    `### Etterpå

En forestilling er ikke ferdig når applausen slutter. Mandag setter 7A seg ned og ser på arbeidet:`,
    { gjor: "Bruk skjemaet på noe du har laget eller framført.\n\n- Hva ble slik vi håpet?\n- Hva forandret seg underveis, og hvorfor?\n- Hvilket virkemiddel virket best på publikum?\n- Hva lærte jeg som jeg kan bruke neste gang?", navn: "Se tilbake", f: skjema([["Det jeg laget", "Det virket fordi …", "Neste gang vil jeg …"], ["", "", ""], ["", "", ""]], 60), bred: true }
  ], oppg: [
    O(1, "Hvilke fire akkorder er alle numrene bygd på, i C-dur?", "C, G, Am og F."),
    O(2, "Hvilken etasje kommer inn i runde 3? Hvor mange stemmer hører du da?", "Jazzen. Da er det tre stemmer.", { linjer: 1 }),
    O(3, "En ny gruppe har akkordene G – Am – F – C. Hvor mange takter etter de andre må den begynne?", "Én takt. G er den andre akkorden i ringen.", { linjer: 2 }),
    O(4, "Hvorfor kan ikke jazzgruppa spille med swing i finalen?", "Åttedelene i swing er lange og korte annenhver gang. Da treffer de ikke de rette åttedelene i de andre stemmene, og det låter upresist.", { linjer: 3 }),
    O(5, "Akkordene til nr. 5 passer også hvis gruppa venter *seks* takter, og nr. 6 passer hvis gruppa venter *sju*. Vis hvorfor. Hvorfor er det likevel ikke løsningen?", "Runden er åtte takter, men akkordene gjentas etter fire. Da passer akkordene både etter 2 og 6 takter, og etter 3 og 7. Men ordene må også passe: 4 + 6 = 10, altså takt 2, der *synger* alt står. 8 + 7 = 15, altså takt 7, der *sammen* alt står.", { linjer: 6 }),
    O(5, "Hvor lang blir finalen i 120 slag i minuttet? Hva annet forandrer seg enn lengden?", "228 : 120 = 1,9 minutter, altså 1 minutt og 54 sekunder. Ordene blir vanskeligere å uttale, de korte tonene blir tettere, og stemningen blir mer hektisk.", { linjer: 4 })
  ] }
  ], sam: ["Musikk kan være en del av identiteten vår. En subkultur deler lyd, stil, steder og verdier.", "Joik er levende musikk. Man joiker noen, og en personjoik hører til den som blir joiket.", "Hårceller vokser ikke ut igjen. Både styrke og tid teller.", "Melodier med de samme akkordene i samme rekkefølge kan klinge sammen.", "Se tilbake på arbeidet, så blir det neste bedre."] }
]; }];
