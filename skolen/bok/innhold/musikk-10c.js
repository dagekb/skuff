/* Musikk 10, kapittel 2 andre del: miks, lydkunst, valg og «Test deg selv». Settes inn i kapitlet i musikk-10b.js */
{
BOKER["musikk-10"].del2 = () => { const { S, GUL, ROD, BLA, GRONN, ORA, LILLA, TURKIS, P, C, R, G, TX, strek, pil, fig, seri, VENT, rekke, ventStk, akkOver, skjema, sang, O, ark, omrade, VERSSTIL } = BOKER["musikk-10"].v();
// EQ-kurve: punkter [hertz, desibel] med myke overganger
const X = f => 20 + Math.log(f / 20) / Math.log(1000) * 600, eq = (l, alt) => { const p = l.map(([f, d]) => [X(f), 80 - d * 5]); let d = `M${p[0][0]} ${p[0][1]}`; for (let i = 1; i < p.length; i++) { const m = (p[i - 1][0] + p[i][0]) / 2; d += `C${m} ${p[i - 1][1]} ${m} ${p[i][1]} ${p[i][0]} ${p[i][1]}`; }
  return fig(640, 176, R(0, 0, 640, 176, "#f8f9fc", 10, 1.6, "#c9cfdd") + strek("M20 80H620", "#8b93a5", 1.8, 'stroke-dasharray="6 5"') + TX(628, 72, "0 dB", { s: 16, a: "end", v: 500 }) + strek(d, BLA, 4.5) + strek("M20 142H620", S, 1.8) + [100, 300, 1000, 3400, 10000].map(f => TX(X(f), 164, f >= 10000 ? "10 000" : f >= 1000 ? String(f).replace(/(\d)(\d{3})/, "$1 $2") : f, { s: 16, v: 500 })).join("") + TX(628, 164, "Hz", { s: 16, v: 500, a: "end" }), alt, 600); };
// Lydbildet sett ovenfra: navn, plass fra -1 (venstre) til 1 (høyre), avstand 0 (nær) til 1
const bilde = l => fig(640, 236, R(0, 0, 640, 236, "#22304a", 12, 0) + strek("M20 226H620", "#8fa2c8", 2) + strek("M320 20V226", "rgba(255,255,255,.18)", 2, 'stroke-dasharray="4 6"') + l.map(([n, p, a, f]) => { const x = 320 + p * 235, y = 190 - a * 140, b = n.length * 10.5 + 26; return R(x - b / 2, y - 17, b, 34, f, 17, 0) + TX(x, y + 6, n, { f: "#fff", s: 18 }); }).join("") + TX(24, 30, "venstre", { f: "#cfd9ee", a: "start", s: 16, v: 500 }) + TX(616, 30, "høyre", { f: "#cfd9ee", a: "end", s: 16, v: 500 }), "Lydbildet sett ovenfra. Nederst er nærmest: " + l.map(q => `${q[0]} ${q[1] < -.2 ? "til venstre" : q[1] > .2 ? "til høyre" : "i midten"}`).join(", "), 600);
// Grafisk partitur over 40 sekunder
const graf = () => fig(640, 270, R(0, 0, 640, 270, "#fffefa", 10, 1.6, "#c9cfdd") + [0, 10, 20, 30, 40].map(t => strek(`M${30 + t * 14.4} 14V236`, "#c9cfdd", 1.6, 'stroke-dasharray="4 6"') + TX(30 + t * 14.4, 260, t + " s", { s: 16, v: 500, a: t === 0 ? "start" : t === 40 ? "end" : "middle" })).join("") + P("M34 216C120 206 190 224 270 214S420 208 460 216V228H34Z", "#8aa7cf", 0) + seri(9, i => C(110 + i * 26, 60 + (i * 37) % 54, 5 + i % 3 * 2, ORA, 0)) + P("M330 190L440 60 446 72 344 198Z", ROD, 0) + seri(5, i => strek(`M${488 + i * 22} ${120 - i * 14}v${70 + i * 16}`, S, 3 + i)) + C(596, 128, 14, "none", 4, LILLA), "Et grafisk partitur. Et blått bånd nederst, oransje prikker øverst, en rød form som stiger, loddrette streker som vokser, og en liten ring til slutt", 640);
// Egen sang
const VV = { n: "G4 | G4 A4 G4 E4 | H4:2 G4 G4 | A4 C5 A4 F4 | Ab4:3 G4 | G4 A4 G4 E4 | C5:2 H4 A4 | A4 A4 G4 F4 | E4:3 r", r: "C5 A4 C5:2 | H4 G4 D5:2 | G4 G4 A4 H4 | C5:4 | C5 A4 C5:2 | C5 Ab4 C5:2 | G4 E4 F4 D4 | C4:3 r" };
const kompV = "r:1 C C:0", bp = (l, i, s) => ({ n: l, i, s });
const AKV = "C Em F Fm C Am Dm:2 G7:2 C", AKR = "F G Em Am F Fm C/G:2 G7:2 C", komp = (s, r = "") => rekke(s).spor.map(x => ({ ...x, n: r + x.n }));
const vvVers = { bpm: 84, spor: [{ n: VV.n.replace(/ \|/g, ""), i: "klarinett", s: 1 }, ...komp(AKV, "r ")] }, vvRef = { bpm: 84, spor: [{ n: VV.r.replace(/ \|/g, ""), i: "klarinett", s: 1 }, ...komp(AKR)] };
return [
  { navn: "Hver lyd sin plass", ferd: ["mu10-miks"], antall: [1, 0, 0, 1, 0], inn: [
    `Leverandøren av telefonsystemet svarer på e-posten til Dawit etter tre uker. Vedlagt ligger en fil, og svaret er på én linje: *Hei, her er filen som er i bruk.* For første gang hører de ventemusikken uten telefon. Og for første gang hører de at den har en **bass**.

«Den har vært der hele tiden», sier Dawit. «Vi har bare aldri fått den.»

For å forstå hva som har skjedd, må du vite hvor lyder bor.

### Dypt, midt og lyst

Tonehøyde måles i **hertz** (Hz), svingninger i sekundet. Et ungt øre hører fra omtrent 20 til 20 000 Hz. En vanlig telefonlinje sender bare det mellom omtrent **300 og 3400 Hz**. Det er nok til å forstå tale, men ikke til musikk.`,
    { f: omrade([["Grunntonene i bassen", 82, 165, BLA], ["Melodien", 330, 523, ORA], ["Tydelige ord", 1000, 4000, GRONN], ["Cymbaler", 6000, 16000, LILLA]], { band: [300, 3400], bandnavn: "telefonen slipper gjennom" }), t: "Bassen i ventemusikken har grunntonene sine godt under det telefonen slipper gjennom. Melodien ligger midt i." },
    `Helt borte er en dyp tone sjelden. Alle toner har svakere **overtoner** over seg, og øret kan noen ganger gjette grunntonen ut fra dem. Men i telefonen var bassen så svak at ingen la merke til den på 32 år. Nyere linjer sender et bredere område, og da kan den dukke opp.

### Volum er halve jobben

Å **mikse** er å gi hver lyd en plass. Begynn med alle volumene helt nede. Ta opp det viktigste først, så det nest viktigste. Bestem hva som er *forgrunn*, og la resten støtte. Når noe ikke høres, er det første spørsmålet ikke «Hva skal jeg skru opp?», men «Hva er i veien?».`,
    { f: F.mikser({ bpm: 60, spor: [["Melodi", { n: VENT.mel11.replace(/ \|/g, ""), i: "vibrafon", s: .9 }], ["Bass", { n: VENT.bass11.replace(/ \|/g, ""), i: "kontrabass", s: .8 }]].map(([n, s]) => ({ navn: n, n: s.n, i: s.i, s: s.s })) }), t: "Filen fra leverandøren, med melodi og bass hver for seg. Hør bassen alene. Hør så takt 1 med begge." },
    `Risten har hodetelefonene. Hun spiller av takt 1 fire ganger på rad.

«Bassen spiller B og D», sier hun. «Melodien ligger på H. B og H samtidig. Det skurrer jo.»

«Kanskje den som spilte bass, bommet?»

«Den samme bommen hver runde? Nei. Her er det to som er uenige om hvilken akkord det er. Og bassen kom først.»

Dawit åpner opplysningene om filen.`,
    { tab: [["Felt", "Innhold"], ["Filnavn", "vent_ny_2.wav"], ["Endret", "14.06.2011"], ["Lengde", "0:32"], ["Merknad", "Renset for støy. Rettet skurrende tone i takt 1."]], t: "Opplysningene som lå lagret i filen." },
    { tenk: "Hva kan ha skjedd i juni 2011? Bruk det du vet om telefonlyd til å forklare hvorfor den som rettet, ikke merket at det ble verre.", svar: "Noen syntes en tone i takt 1 skurret og byttet den ut. Hen hørte trolig på det i telefonen eller en liten høyttaler, der bassen ikke er med. Da hørte hen ikke at melodien passet med bassen fra før, og heller ikke at den nye tonen ikke gjør det." },
    `### Når lyder slåss om plassen

To lyder i det samme området dekker hverandre. Det heter **maskering**. Sang og elgitar er det vanlige eksemplet: Begge bruker mye av området rundt 1000 til 4000 Hz, der ordene blir tydelige. Du har tre løsninger, og de bør prøves i denne rekkefølgen:

1. **Arrangement:** La gitaren spille mindre når noen synger.
2. **Panorering:** Flytt gitaren til siden.
3. **EQ:** Demp gitaren litt akkurat der stemmen trenger plass.

En **EQ** gjør noen områder sterkere og andre svakere. Kurven leses fra dypt til lyst. Over streken er sterkere, under er svakere.`,
    { f: eq([[20, 0], [800, 0], [2200, -6], [6000, 0], [20000, 0]], "En EQ-kurve som er flat, men har en dal rundt 2200 hertz") + eq([[20, -14], [45, -13], [110, 0], [20000, 0]], "En EQ-kurve som er dempet helt til venstre, under omtrent 100 hertz, og flat resten"), t: "Øverst: en liten dal i gitarsporet, så sangen kommer fram. Nederst: Bunnen er dempet i et sangspor. Der er det bare rumling og tråkk i gulvet, og bassen får være i fred." },
    { f: bilde([["Sang", 0, 0, ROD], ["Bass", 0, .32, BLA], ["Trommer", 0, .64, "#5b6474"], ["Gitar 1", -.7, .4, ORA], ["Gitar 2", .7, .4, ORA], ["Kor", -.55, .82, GRONN], ["Synth", .55, .82, LILLA]]), t: "Lydbildet sett ovenfra. Det dype og det viktigste i midten, det andre i par på sidene. Romklang flytter en lyd bakover." },
    `### Desibel er ikke som andre tall

**+3 dB** betyr dobbelt så mye energi, men du hører bare en liten forskjell. Omtrent **+10 dB** må til før det *oppleves* dobbelt så sterkt.`,
    { eks: "Et band skrur opp høyttaleren fra 88 til 98 dB. Hvor mye mer energi er det, og hvor mye sterkere kjennes det?", los: ["Forskjellen er 98 − 88 = **10 dB**.", "Hver 3 dB dobler energien: +3 er 2 ganger, +6 er 4 ganger, +9 er 8 ganger. Ved +10 er det nøyaktig **10 ganger**.", "Det *kjennes* omtrent **dobbelt** så sterkt.", "Tiden øret tåler, følger energien. En vanlig regel er at tiden må halveres for hver tredje desibel. Med ti ganger energien tåler øret bare en tidel av tiden.", "Publikum opplever altså en dobling. Ørene deres får en tidobling. Derfor kan du ikke stole på følelsen."] },
    `I en digital fil er **0 dB** taket. Lyd som skal over, blir kuttet flatt og klinger skarpt og stygt. Det heter **klipping**. La derfor toppene ligge litt under, og skru heller alt ned likt enn å presse.

### Mastring

**Mastring** er siste ledd: å sjekke helheten, jevne ut og bestemme hvor sterk den ferdige låta skal være. Mange strømmetjenester jevner ut styrken mellom låter. Spotify oppgir omtrent **−14 LUFS** som mål. LUFS sier hvor sterk hele låta *oppleves*.`,
    { eks: "En låt er mastret til −8 LUFS, og en annen til −14. Hva skjer når begge spilles i en tjeneste som sikter mot −14?", los: ["Den første er 14 − 8 = **6 dB** for sterk og skrus ned 6 dB.", "Den andre er på målet og får stå.", "Nå oppleves de like sterke.", "Men den første ble presset sammen for å komme til −8. Trommeslagene stikker ikke lenger ut. Den har mistet spennet og ikke vunnet noe."] },
    { gjor: "1. Miks en låt med minst fire spor, bare med volum. Ingen effekter.\n2. Vent til neste dag. Hør igjen med lavt volum.\n3. Hør den på tre steder: hodetelefoner, mobil og en stor høyttaler. Skriv hva som forsvinner hvert sted.\n4. Gjør høyst tre endringer. Skriv ned hvorfor.\n\nTa pauser, og hold volumet moderat. Slitne ører mikser for lyst.", navn: "Miks på tre steder" },
    { feil: "«Jeg hører ikke bassen, så den må opp.»", rett: "Sjekk først hva du lytter på. En mobil kan nesten ikke spille dype toner. Skrur du opp til du hører bassen der, drukner alt i en bil. Legg heller litt vreng på bassen, så den får overtoner en liten høyttaler klarer." }
  ], oppg: [
    O(1, "Hvilke lyder legges vanligvis i midten av lydbildet?", "Sang, bass og basstromme."),
    O(2, "Hvorfor kan du ikke dømme en miks bare på mobilen?", "Den lille høyttaleren gjengir nesten ikke dype toner, så bassen og basstromma høres for svake ut. Du risikerer å skru dem altfor høyt."),
    O(3, "Piano og sang dekker hverandre i refrenget. Foreslå tre løsninger i den rekkefølgen du ville prøvd dem.", "For eksempel: 1. La pianoet spille færre toner eller en annen oktav. 2. Flytt pianoet litt til siden. 3. Demp pianoet litt med EQ der stemmen er tydeligst."),
    O(4, "Lyden økes med 6 dB. Hvor mange ganger så mye energi er det? Et øre tåler et visst nivå i to timer. Hvor lenge tåler det nivået 6 dB høyere, etter regelen om 3 dB?", "4 ganger så mye energi. Tiden halveres to ganger: 2 timer blir til 1 time, og så til en halv time."),
    O(5, "Forklar for en som ikke kan noe om lyd, hvorfor ingen i Lomvær har hørt bassen i ventemusikken. Bruk ordene frekvens, grunntone og overtone.", "For eksempel: Telefonen slipper bare gjennom et område av lyden, omtrent 300 til 3400 hertz. Grunntonene i bassen har lavere frekvens enn det, mellom 82 og 165 hertz, så de blir stoppet. Noen av overtonene er høye nok til å komme gjennom, men de er så svake at ingen har lagt merke til dem.")
  ] },

  { navn: "Når alt kan være musikk", ferd: ["mu10-lydkunst"], antall: [1, 0, 1, 1, 1], inn: [
    `Vetle vil ha med et nummer uten instrumenter. «Kommunen har jo lyder», sier han. «Kopimaskinen. Heisen. Stemplet i postmottaket.» Torunn finner fram pianoet på musikkrommet og tar av frontplata. «Begynn med innsiden av denne», sier hun. «Den tåler det, hvis du er forsiktig.»

### Fire oppfinnelser

I hundre år har noen spurt hva som skjer hvis man tar bort en av reglene for hva musikk er.`,
    { f: F.tidslinje([[1948, "Pierre Schaeffer lager musikk av opptak, blant annet av tog"], [1952, "John Cage: 4′33″"], [1972, "Steve Reich: Clapping Music"], [2002, "Maja S.K. Ratkje: Voice"]], { fra: 1940, til: 2010, b: 640 }), t: "Fire verk som flyttet grensa." },
    `**Schaeffer** tok bort instrumentene. Han klippet, snudde og gjentok opptak av virkelige lyder. **Cage** tok bort tonene: I *4′33″* spiller ikke utøveren noe, og lydene i rommet blir musikken. **Reich** tok bort melodi og harmoni: To personer klapper det samme mønsteret, og den ene forskyver det litt om gangen. Norske **Ratkje** bygde et helt album av sin egen stemme, bearbeidet til den blir nesten alt mulig annet.

Ingen av dem sa at «alt er bra». De valgte én regel og holdt den helt ut.

### Fire ting du kan gjøre med et opptak

Klippe, gjenta, snu og endre farten. På lydbånd henger fart og tonehøyde sammen. Spiller du i **halv fart**, blir lyden **dobbelt så lang** og **en oktav dypere**, fordi svingningene også går halvparten så fort. I et program kan du velge å endre bare den ene.`,
    { eks: "Vetle har tatt opp en kopimaskin. Lyden varer 3 sekunder og har en tone på 440 Hz. Han vil ha en dyp drone på minst 20 sekunder. Hvor mange ganger må farten halveres?", los: ["Første halvering: 6 sekunder, 220 Hz.", "Andre: 12 sekunder, 110 Hz.", "Tredje: **24 sekunder, 55 Hz**. Nå er den lang nok.", "55 Hz er en dyp A, tre oktaver under der den begynte.", "Kontroll: Tre halveringer er 2 · 2 · 2 = 8 ganger så langt. 3 · 8 = 24."] },
    `### Lytt til et sted

Et **lydlandskap** har tre lag. **Grunnlyden** er der hele tiden, og du slutter å høre den. **Signalene** vil ha oppmerksomheten din. **Lydmerkene** finnes bare akkurat her.`,
    { tab: [["Lag", "Ved en kai", "I et kommunehus"], ["Grunnlyd", "bølger mot stein", "ventilasjonen"], ["Signal", "ferga som tuter", "telefonen, brannalarmen"], ["Lydmerke", "den ene løse planken", "32 sekunder, om og om igjen"]], t: "Lydmerker merkes best når de blir borte. Derfor tar noen opp lyden av steder som skal rives." },
    `Vetle finner over tretti lyder i pianoet uten å treffe en eneste tangent. Bak frontplata, klistret mot treverket, finner han også et ark med datoer. Den øverste er fra januar 2003, og så kommer det én hver januar. Etter hver dato står det *B.H.* med blyant.

«Det gjør stemmere», sier Torunn. «De skriver opp når de har vært der.»

Vetle drar neglen langs arket. Det er en fin lyd. Han tar den opp.

### Partitur uten notelinjer

Når lydene ikke er toner, trenger du et annet kart. I et **grafisk partitur** går tiden mot høyre. Høyden viser ofte lyst og dypt, og størrelsen viser styrke. Men du bestemmer selv, så lenge du skriver en forklaring.`,
    { f: graf(), t: "Vetles partitur for «Postmottak», 40 sekunder. Blått bånd: ventilasjon. Prikker: fingertupper på pianostrenger. Rødt: en skuff som åpnes sakte. Streker: stemplet, tettere og sterkere. Ringen: én telefon som ringer én gang." },
    `### La en regel lage musikken

Du kan bestemme reglene og la resultatet bli til av seg selv. **Faseforskyvning** er en slik regel: To like mønstre glir fra hverandre til de er sammen igjen.`,
    { f: F.tabell([["Rute", "1", "2", "3", "4", "5", "6", "7", "8"], ["A hele tiden", "x", "x", "", "x", "", "x", "x", ""], ["B først", "x", "x", "", "x", "", "x", "x", ""], ["B etter ett skift", "x", "", "x", "", "x", "x", "", "x"], ["B etter to skift", "", "x", "", "x", "x", "", "x", "x"]]), t: "Person A klapper det samme hele tiden. Etter fire ganger flytter B mønsteret én rute mot venstre. Klapp det før du leser det neste eksemplet. Mønsteret er laget til denne boka." },
    { eks: "Hvor lenge varer klappestykket hvis hvert mønster klappes fire ganger, og B skifter til de er sammen igjen? Tempoet er 120 slag i minuttet, med to ruter per slag.", los: ["Mønsteret har 8 ruter. Etter **8 skift** er B tilbake der hen begynte.", "Det gir 9 stillinger når vi teller med både den første og den siste.", "Ett mønster er 8 ruter = 4 slag = 4 · 0,5 = 2 sekunder. Fire ganger blir 8 sekunder.", "9 · 8 = **72 sekunder**, av åtte ruter og én regel."] },
    `### Regelen som program

En regel som er så tydelig, kan en maskin følge. Her er klappestykket skrevet i Python. Et x er et klapp, og et punktum er en pause.`,
    { f: F.kode(['monster = "xx.x.xx."', "for skift in range(9):", "    s = skift % 8", "    b = monster[s:] + monster[:s]", "    for gang in range(4):", "        spill(monster, b)"]), t: "**monster[s:]** er alt fra rute s og utover, og **monster[:s]** er det som sto foran. Sammen flytter de mønsteret mot venstre. **spill** er en funksjon du må lage selv. Bytt den ut med **print**, så ser du mønstrene i stedet." },
    `Seks linjer blir 36 mønstre og 72 sekunder musikk. Bytter du ut én ting, får du et nytt stykke: et annet mønster, færre gjentakelser, eller en lyd fra kopimaskinen i stedet for klapp. Det er dette som skiller et program fra et opptak. Opptaket husker *resultatet*, og programmet husker *regelen*.

Bruker du et musikkprogram med blokker eller spor i stedet, er tanken den samme: Lag to like spor, og kutt én rute av det ene for hver fjerde gang.`,
    `Det samme skjer med to telefoner som ikke går helt likt. Spiller den ene ventemusikken i 60 slag i minuttet og den andre i 61, er den raskeste ett slag foran etter ett minutt. Loopen er på 32 slag. Etter 32 minutter er de sammen igjen. Vetle regner det ut på tavla og ser lenge på det. «Vi trenger flere telefoner», sier han.

### Tilfeldigheten som medspiller

Cage kastet mynter og brukte tilfeldigheten til å velge toner. Det høres latt som å gi opp, men er det motsatte. Du slipper vanene dine. Hvis terningen velger tonen, må du bestemme alt annet: hvilke toner som er med på terningen, hvor lenge de varer, og når det er slutt.`,
    { gjor: "1. Gå til et sted på skolen. Sitt stille i to minutter. Skriv opp hver lyd i tre lag: grunnlyd, signal, lydmerke.\n2. Velg fem lyder, og ta dem opp. Spør først hvis noen kan høres på opptaket.\n3. Velg **én** regel. For eksempel: Hver lyd er halvparten så lang som den forrige.\n4. Tegn et partitur på 40 sekunder med forklaring.\n5. La en annen gruppe framføre partituret uten å høre opptaket. Hva ble likt? Hva ble bedre?", navn: "Lag et stykke av et sted" },
    { feil: "«Alt er lov, så da spiller det ingen rolle hva jeg gjør.»", rett: "Når reglene er borte, er det bare valgene dine igjen. Da betyr de mer. Hva er rammen? Hva er med? Når er det slutt? Kan du ikke svare, er du ikke ferdig." }
  ], oppg: [
    O(1, "Hva er forskjellen på et signal og et lydmerke i et lydlandskap?", "Et signal vil ha oppmerksomhet, som en alarm. Et lydmerke er en lyd som er spesiell for akkurat det stedet."),
    O(2, "En lyd på 2 sekunder med tonen 200 Hz spilles i halv fart. Hva skjer med lengden og tonen?", "Den varer 4 sekunder og klinger på 100 Hz, en oktav dypere."),
    O(3, "To klapper et mønster på 12 ruter, og den ene skifter én rute om gangen. Hvor mange skift må til før de er sammen igjen, hvis mønsteret ikke gjentar seg selv underveis?", "12 skift."),
    O(3, "Se på programmet for klappestykket. Hva må du endre for at stykket skal bruke mønsteret «x.xx.» på fem ruter og likevel ende med at de er sammen? Hvor mange mønstre blir det?", "Mønsteret byttes til «x.xx.», «% 8» blir «% 5», og «range(9)» blir «range(6)»: begynnelsen og fem skift. Det blir 6 · 4 = 24 mønstre."),
    O(4, "To telefoner spiller den samme loopen på 32 slag i 60 og 64 slag i minuttet. Hvor lang tid tar det før de er sammen igjen?", "Den raskeste vinner 4 slag i minuttet. 32 : 4 = 8 minutter."),
    O(5, "«4′33″ er ikke musikk.» Skriv ett godt argument for og ett mot påstanden, og si hva du selv mener. Bruk en presis forklaring på hva du mener med musikk.", "For eksempel: For påstanden: Musikk må være formet av noen, og her er lydene tilfeldige. Mot: Cage har bestemt rammen, lengden og hvordan vi skal lytte, og det er å forme en opplevelse. Et godt svar viser at uenigheten handler om hva ordet musikk skal bety.")
  ] },

  { navn: "Fordi", ferd: ["mu10-valg"], antall: [1, 1, 1, 1, 0], inn: [
    `Samira har skrevet et vers. Hun spiller det for de andre, og de sier at det er fint. Hun blir irritert.

«Fint hjelper meg ikke», sier hun. «Hva skjedde i dere? Hvor?»

Det er et bedre spørsmål enn det høres ut som. Å skape er å velge, og valg blir bare bedre når du vet hva du ville med dem.

### Knappene du kan skru på`,
    { tab: [["Valg", "Fra", "Til"], ["Tempo", "langsomt", "raskt"], ["Register", "dypt", "lyst"], ["Dynamikk", "svakt", "sterkt"], ["Tekstur", "tynt, få lag", "tett, mange lag"], ["Artikulasjon", "bundet", "kort"], ["Klangfarge", "varm, dempet", "skarp, lys"]], t: "Seks valg som kan endres uten at en eneste tone byttes ut." },
    { f: F.lyder([{ bpm: 56, spor: [{ n: VENT.mel94.split(" | ").slice(0, 4).join(" "), i: "cello", s: .8, o: -12 }] }, { bpm: 132, spor: [{ n: VENT.mel94.split(" | ").slice(1, 4).join(" "), i: "knips", s: .9 }, { n: "C3 G2 C3 G2 F2 C3 F2 C3 G2 D3 G2 D3", i: "tuba", s: .7 }] }, { bpm: 72, spor: [{ n: VENT.mel94.split(" | ").slice(1, 4).join(" "), i: "klokkespill", s: .7, o: 12 }] }], { navn: ["Utgave 1", "Utgave 2", "Utgave 3"] }), t: "Biter av den samme melodien med ulike valg: dyp og bundet cello, rask og kort med tuba, lys og langsom. Finn ett ord for hver. Hør om dere er enige." },
    `### Mål, grep, virkning

En god begrunnelse har tre ledd.`,
    { f: F.flyt(["**Mål:** Hva skal den som hører, oppleve?", "**Grep:** Hva gjorde jeg?", "**Virkning:** Hva skjer når noen hører det?", "Lytt på nytt, og juster"], { ring: true }), t: "Det tredje leddet er det folk glemmer. Du vet ikke om grepet virker før noen har hørt det." },
    { eks: "Samira vil forklare slutten på verset. Gjør begrunnelsen bedre, steg for steg.", los: ["**Første forsøk:** «Jeg brukte Fm fordi det låter fint.» Her er det bare et grep og en smak.", "**Legg til målet:** «Jeg ville at det skulle synke litt når klokka blir ni.»", "**Vær presis om grepet:** «Akkorden går fra F til Fm, så tonen A synker til Ass på ordet *ni*.»", "**Legg til virkningen:** «Da jeg spilte det for Vetle, sluttet han å smile akkurat der. Så det virket.»", "Nå kan noen svare på begrunnelsen, for eksempel: «Men hva om du venter med det til andre vers?»"] },
    `### Den late forklaringen

«Jeg valgte moll fordi det er trist.» Setningen er vanlig, og den holder ikke. Mange raske danser går i moll, og mange av de såreste sangene går i dur. Det er *summen* av valgene som virker: langsomt + dypt + svakt + moll kan bli sorg. Raskt + lyst + sterkt + moll kan bli fest.

### Prøv det mot målet

- Lag alltid **to utgaver**, og hør dem rett etter hverandre. Det er mye lettere å høre forskjell enn å høre kvalitet.
- Spør om noe bestemt: «Hvor merket du at det skiftet?» Ikke spør: «Var det bra?»
- Ta bort én ting. Savner du den ikke, var den ikke nødvendig.
- Skriv ned det du forkastet. Neste låt kan trenge det.

Noen av de beste grepene er uhell. Bassisten kommer inn en takt for sent, og alle ser på hverandre. Uhellet blir et valg i det øyeblikket du hører at det virker og bestemmer deg for å beholde det.

### Sangen til Samira

Her er resultatet. Verset hviler på én lånt akkord, og refrenget åpner med subdominanten F, så det kjennes som om noe letter.`,
    { les: "Vennligst vent", dikt: true, av: "Laget til Skolen. Tekst og musikk kan brukes fritt.", tekst: "**1.** Jeg ringte klokka åtte, og klokka den ble ni.\nEn røst sa jeg var viktig, og at jeg burde bli.\n\n**Refreng:** Vennligst vent, vennligst vent, noen svarer snart.\nVennligst vent, vennligst vent. Mye er uklart.\n\n**2.** Jeg hørte samme tonen i to og tretti slag,\nog så kom den tilbake, som natt blir til en dag.\n\n**3.** Et sted har noen sittet og valgt hver tone selv,\nog ingen av oss spurte om navnet før i kveld.",
      f: F.hor(vvVers, { t: "Hør verset", takt: "4/4", opptakt: 1, b: 600, maks: 640, akk: akkOver(VV.n, ["", "C", "Em", "F", "Fm", "C", "Am", "Dm", "C"]).map((x, i, l) => x), tekst: "Jeg ring-te klok-ka åt-te, og klok-ka den ble ni. En røst sa jeg var vik-tig, og at jeg bur-de bli.", alt: "Noter til verset i Vennligst vent" }) + F.hor(vvRef, { t: "Hør refrenget", takt: "4/4", b: 600, maks: 640, akk: akkOver(VV.r, ["F", "G", "Em", "Am", "F", "Fm", "C/G", "C"]), tekst: "Venn-ligst vent, venn-ligst vent, no-en sva-rer snart. Venn-ligst vent, venn-ligst vent. My-e er u-klart.", alt: "Noter til refrenget i Vennligst vent" }) + VERSSTIL, t: "Vers og refreng, åtte takter hver. I takt 7 skifter akkorden midt i: Dm – G7 i verset og C/G – G7 i refrenget." },
    { gjor: "1. Lær refrenget først. Alle synger.\n2. Finn Fm i verset og i refrenget. Hvilket ord faller den på? Hva gjør det?\n3. Lag en andrestemme i refrenget: Prøv en ters under melodien, og juster der det skurrer.\n4. Lag to utgaver: én som er irritert, og én som er tålmodig. Du får ikke endre toner eller ord. Skriv hvilke av de seks knappene du brukte.", navn: "Slik gjør dere" },
    { feil: "«Publikum må tolke det selv, så jeg trenger ikke forklare.»", rett: "Publikum får gjerne tolke fritt. Men gruppa di, læreren og du selv trenger å vite hva du prøver på, ellers er det umulig å si om det ble bedre eller verre." }
  ], oppg: [
    O(1, "Hvilke tre ledd bør en begrunnelse ha?", "Mål, grep og virkning."),
    O(2, "Hvorfor er «moll er trist» en dårlig begrunnelse?", "Fordi mye glad og rask musikk går i moll. Virkningen kommer av flere valg samtidig, som tempo, register og styrke."),
    O(3, "Skriv om til en begrunnelse med tre ledd: «Vi hadde bare trommer på slutten, det ble kult.»", "For eksempel: «Vi ville at publikum skulle få lyst til å reise seg. Derfor tok vi bort alt unntatt trommene i de fire siste taktene. Da vi prøvde det på parallellklassen, begynte flere å klappe med.»"),
    O(4, "Gjør begynnelsen av «Vennligst vent» om fra tålmodig til truende ved hjelp av tre av de seks valgene. Forklar hvert av dem.", "For eksempel: Register: en oktav ned, så stemmen kommer nærmere og mørkere. Artikulasjon: korte toner, som om noen teller. Tekstur: bare én dyp tone under, så det blir tomt rundt stemmen."),
    O(5, "Velg et uhell fra noe du har laget eller øvd på. Forklar hvordan det kunne blitt et bevisst valg, og hva du måtte endret rundt det.", "Et godt svar beskriver uhellet konkret, sier hva det gjorde med den som hørte, og viser hva som må til for at det skal virke meningsfullt, for eksempel at det gjentas, forberedes eller får stå alene.")
  ] },

  { navn: "Test deg selv: kapittel 2", km: "KM13731 KM13734 KM13737 KM13738", inn: [
    `Her er en hel låt på vei til å bli ferdig. Oppgavene følger den fra akkorder til miks. Les saken først, og prøv å svare uten å bla.

**Saken:** Fire elever har laget «Siste ferge». De har et besifringsark, et opptak med fem spor og en liste over ting de er uenige om.`,
    { f: ark(["C", "G/H", "Am", "Am/G", "F", "Fm", "C/G", "G7"], { tittel: "Siste ferge, vers (76 slag i minuttet)" }), t: "Åtte takter i 4/4. Refrenget går F – G – Am – C to ganger." },
    `### Slik kan du lese et ark du aldri har sett

**1. Finn hjemme.** Første akkord er C, og siste er G7, som peker tilbake på C. Tonearten er C-dur. Låta er bygd for å gå rundt.

**2. Se på bassen for seg.** C – H – A – G – F – F – G – G. Den går trinnvis ned fra C til F og så ett trinn opp igjen. Da vet bassisten hva som er viktig: linja, ikke pynten.

**3. Finn det som ikke hører til.** Tonen Ass finnes ikke i C-dur, så Fm er lånt. Den står i takt 6 av 8. Det er et vanlig sted for en overraskelse: sent nok til at øret har vent seg til noe, tidlig nok til at det rekker å komme hjem.

**4. Se på slutten.** C/G – G7 er en utvidet dominant: Bassen ligger på G i to takter, og spenningen øker før C kommer. Hvis verset skal gå rett over i refrenget, som begynner på F, blir G7 – F litt uventet. Det kan være fint. Det kan også være grunnen til at overgangen kjennes rar.

**5. Regn ut lengden.** 8 takter · 4 slag = 32 slag. 32 · 60 : 76 ≈ 25 sekunder. To vers og to refrenger er da omtrent 1 minutt og 40 sekunder. Det er en kort låt, og det kan være helt riktig.

### Uenighetene

- **Nadia** synes låta mangler noe og vil legge til strykere, kor og en gitar til.
- **Jonas** synes sangen forsvinner i refrenget og vil skru den opp 6 dB.
- **Ali** vil at Fm skal bli F, fordi «den låter feil».
- **Frida** har lagt på et ekko på 500 millisekunder, og ingen klarer å si hva som er galt med det.

Ingen av dem er dumme. Alle har hørt noe som er sant. Men tre av fire har hoppet rett fra det de hørte til en løsning, uten å spørre hva som er årsaken. Når du svarer på oppgavene, så begynn med å si *hva de har hørt*, og finn så det enkleste grepet som treffer årsaken. Det er slik produsenter arbeider, og det er slik du får andre til å høre på deg.

En siste ting før du begynner: Fagordene er ikke der for å høres kloke ut. De er der for at fire personer skal kunne snakke om det samme øyeblikket. «Der det blir rart» kan være hvor som helst. «Fm i takt 6» er ett sted.`,
{ eks: "En låt har dette problemet: «Refrenget løfter ikke.» Finn årsaken før du velger løsning.", los: ["**Still spørsmålet på nytt:** Løfter det ikke fordi refrenget er for svakt, eller fordi *verset er for sterkt*?", "**Tell lagene:** Vers: trommer, bass, gitar, synth og sang = 5. Refreng: trommer, bass, gitar, synth og sang = 5. Der er svaret. Ingenting forandrer seg.", "**Løsning A, legge til:** Kor og en ekstra gitar i refrenget. Da er det 7 mot 5, men miksen blir trang.", "**Løsning B, ta bort:** Ingen synth og bare basstromme i verset. Da er det 3 lag mot 5, og refrenget løfter uten at noe er lagt til.", "**Prøv begge, og begrunn:** «Jeg valgte B. Målet var løft. Grepet var å fjerne lag i verset. Virkningen var at refrenget kjentes større, selv om det var det samme som før.»"] },
    `### Når du står fast

Nesten alle som lager musikk, sitter fast oftere enn de er i gang. Da hjelper det å bytte *type* arbeid. Har du sittet ved skjermen, så gå bort til et instrument. Har du lagt til i en time, så ta bort i ti minutter. Har du hørt på åtte takter førti ganger, så hører du dem ikke lenger. Ta en pause på en time, og skriv ned det første du tenker når du hører låta igjen. Det første inntrykket er det publikum får, og du får det bare én gang per pause.`,
  ], oppg: [
    O(1, "Hvilken akkord er lånt, og hvilken tone gjør at du ser det?", "Fm i takt 6. Tonen Ass finnes ikke i C-dur."),
    O(2, "Skriv basslinja i verset, én tone per takt.", "C – H – A – G – F – F – G – G."),
    O(3, "Hvor langt er ett slag i 76 slag i minuttet, i millisekunder? Forklar hva som er galt med ekkoet til Frida, og foreslå et bedre tall.", "60 000 : 76 ≈ 789 ms. 500 ms passer verken med et helt slag, et halvt (395) eller tre kvart (592), så ekkoet kommer ved siden av pulsen. For eksempel 395 eller 592 ms."),
    O(4, "Gi Jonas et bedre råd enn å skru opp sangen 6 dB. Begrunn med maskering, og si hvilken rekkefølge du ville prøvd ting i.", "Sangen forsvinner trolig fordi noe annet bruker det samme området, særlig fra 1000 til 4000 Hz. Prøv først å la det sporet spille mindre når det synges, så å flytte det til siden, og så en liten demping med EQ. 6 dB opp gjør sangen sterk, men løser ikke trengselen, og kan gjøre at miksen klipper."),
    O(5, "Ali og resten er uenige om Fm. Lag en prøve som kan avgjøre det, og skriv en begrunnelse for hvert av de to valgene med mål, grep og virkning.", "For eksempel: Lag to utgaver som er like ellers, og spill dem for tre som ikke vet hva de skal lytte etter. Spør hvor det skjedde noe, og hva de tenkte på da. For Fm: Målet er at avskjeden skal kjennes, grepet er at A synker til Ass, og virkningen er et kort stikk. For F: Målet er ro, grepet er å bli i tonearten, og virkningen er at teksten får oppmerksomheten. Resultatet avhenger av hva teksten sier i takt 6.")
  ] }
]; };
}
