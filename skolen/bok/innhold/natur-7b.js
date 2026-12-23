/* Naturfag 7, kapittel 2: stoffene i fjellet. Spor: lufta fra sprekken er alltid 4,2 grader (B strykes), og det blir hvite, terningformede korn igjen på båndet når vannet tørker. */
{
const { S, ROD, UT, INN, BERG, LYSB, MORKB, LAMPE, MARMOR, SJO, SERIF, P, C, E, R, G, TX, strek, pil, fig, inn, seri, kast, TV, DAGER, kl, datonavn, snur, doegn, vindpunkt, sprekkside, tavla, LOGG, snitt, langs, hjelm, flytkort, diagram } = BOKER["natur-7"].v;

/* Luftpartikler i en boks. fart = lengden på halene */
const partikler = (x, y, b, h, n, fart, f, fro = 3, r = 7) => { let k = fro * 7919 + 13; const rnd = () => (k = (k * 16807) % 2147483647) / 2147483647, p = []; for (let i = 0; i < 900 && p.length < n; i++) { const X = x + 14 + rnd() * (b - 28), Y = y + 14 + rnd() * (h - 28); if (p.every(q => Math.hypot(q[0] - X, q[1] - Y) > r * 3)) p.push([X, Y, rnd() * 6.28]); }
  return p.map(([X, Y, a]) => { const dx = Math.cos(a) * fart, dy = Math.sin(a) * fart, q = v => Math.max(x + 4, Math.min(x + b - 4, v)), w = v => Math.max(y + 4, Math.min(y + h - 4, v)); return strek(`M${rd(q(X - dx))} ${rd(w(Y - dy))}L${rd(X)} ${rd(Y)}`, f, 3, 'opacity=".45"') + C(X, Y, r, f, 2); }).join(""); };
const toluft = () => fig(640, 262, [["Kald luft", 28, 13, "#4f8fe0", 4], ["Varm luft", 17, 32, "#ff7b2e", 9]].map(([t, n, v, f, fro], i) => { const x = i * 334; return R(x, 0, 306, 210, i ? "#fff1e2" : "#e8f2fd", 10, 3) + partikler(x, 0, 306, 210, n, v, f, fro) + TX(x + 153, 244, t, { s: 23 }); }).join(""), "To like store bokser med luft. I den kalde ligger partiklene tettere og beveger seg sakte. I den varme er det færre partikler, og de beveger seg fort", 560);
const pipe = () => fig(620, 330, R(0, 0, 620, 330, "#dfeaf6", 8, 0) + P("M0 330V286C70 270 110 190 180 130C230 88 290 54 330 48C400 56 440 120 500 180C540 224 580 262 620 270V330Z", BERG, 3) + P("M344 60C330 116 352 170 326 226C306 262 210 270 96 268V292C220 294 322 290 346 236C372 176 352 120 368 64Z", "#ffc08a", 3) + pil(140, 281, 232, 279, UT, 5) + pil(340, 226, 346, 170, UT, 5) + pil(352, 130, 356, 74, UT, 5) + pil(356, 50, 362, 12, UT, 5) + pil(40, 280, 92, 280, INN, 5) + TX(214, 206, "varm luft\nstiger", { s: 21, f: "#fff", halo: S }) + TX(68, 236, "kald luft\ninn", { s: 21, halo: "#fff", f: "#1d5fa8" }) + R(0, 0, 620, 330, "none", 8, 2.6), "Et fjell med en gang som går fra foten til toppen. Kald luft går inn nederst, varm luft stiger inne i gangen og går ut øverst, som i en pipe", 520);
/* Oppvarmingskurven: is til vann til damp */
const kurve = () => diagram({ x: [0, 25, 5], y: [-20, 120, 20], xn: "minutter på plata", yn: "°C", h: 330, L: 66, b: 520, soner: [[1, 9, "#bfe0f7", "smelter"], [19, 25, "#ffd9a8", "koker"]], serier: [{ p: [[0, -20], [1, 0], [9, 0], [19, 100], [25, 100]], f: ROD, glatt: false }], alt: "Temperaturen i en kjele med is. Den stiger fra minus 20 til 0 grader, står stille på 0 mens isen smelter, stiger til 100 og står stille mens vannet koker", maks: 480 });
/* Kornene på båndet */
const korn = () => { const kube = (x, y, a, f = "#fff") => { const b = a * .42; return P(`M${x} ${y}h${a}v${a}h${-a}Z`, f, 2.4) + P(`M${x} ${y}l${b} ${-b}h${a}l${-b} ${b}Z`, "#f1f5fb", 2.4) + P(`M${x + a} ${y}l${b} ${-b}v${a}l${-b} ${b}Z`, "#cfd8e8", 2.4); };
  return fig(560, 250, R(0, 60, 250, 74, "#fff", 0, 2.6) + [0, 1, 2].map(i => R(16 + i * 84, 60, 42, 74, ROD, 0, 0)).join("") + R(0, 60, 250, 74, "none", 0, 2.6) + seri(26, i => C(12 + (i * 47) % 230, 72 + (i * 29) % 54, 2.6, "#fff", 1.4)) + C(150, 98, 30, "none", 3) + strek("M172 120L222 176", S, 3) + strek("M178 82L330 24M170 122L330 216", "#8a90a3", 2, 'stroke-dasharray="6 6"') + C(420, 122, 118, "#dfe7f3", 4) + kube(350, 92, 46) + kube(424, 64, 34) + kube(430, 130, 54) + kube(372, 168, 30) + kube(476, 106, 22) + TX(126, 166, "sperrebåndet", { s: 20 }) + TX(126, 40, "", {}), "Sperrebåndet har små hvite korn på seg. I lupen ser du at kornene er små terninger med rette kanter", 480); };
/* Egget og marmoren i eddik */
const eddik = () => { const glass = (x, inni, t) => P(`M${x} 26V200Q${x} 214 ${x + 14} 214H${x + 126}Q${x + 140} 214 ${x + 140} 200V26`, "#eef6fc", 3) + R(x + 3, 60, 134, 151, "#e8efb8", 10, 0) + strek(`M${x + 3} 60H${x + 137}`, "#b9c46a", 3) + inni + strek(`M${x} 26V200Q${x} 214 ${x + 14} 214H${x + 126}Q${x + 140} 214 ${x + 140} 200V26`, S, 3) + TX(x + 70, 242, t, { s: 20 }); const b = (x, y, r) => C(x, y, r, "#fff", 1.8); const bob = (x, n, k) => seri(n, i => b(x + 24 + (i * 37 + k * 13) % 94, 72 + (i * 53 + k * 7) % 82, 3 + (i % 3) * 1.6));
  return fig(560, 254, glass(6, E(76, 172, 40, 32, "#f3dcc2", 2.8) + bob(6, 14, 1), "eggeskall") + glass(210, P("M240 200L250 150L292 138L322 164L316 204Z", MARMOR, 2.8) + strek("M256 160L284 176L304 170M262 190L296 192", "#a79fb5", 2.4) + bob(210, 14, 2), "marmor") + glass(414, P("M444 202L454 150L498 142L528 170L520 204Z", "#c98d7a", 2.8) + [[466, 166], [488, 160], [506, 178], [474, 188], [498, 194]].map(([x, y], i) => C(x, y, 5, ["#fff", S, "#e9c9b0"][i % 3], 1.4)).join(""), "granitt"), "Tre glass med eddik. Det bobler fra eggeskallet og fra marmoren. Ved granitten skjer det ingenting", 500); };
/* Etiketten på sementsekken */
const etikett = () => fig(600, 372, R(0, 0, 600, 372, "#fbfaf4", 10, 3) + R(0, 0, 600, 58, "#5a6170", 10, 3) + TX(20, 39, "FJELLFAST sement", { s: 28, f: "#fff", a: "start" }) + TX(580, 39, "25 kg", { s: 24, f: "#fff", a: "end" }) + inn(F.fare("etsende"), 26, 76, 128, 128) + inn(F.fare("helsefare"), 26, 218, 128, 128) + TX(184, 116, "FARE", { s: 38, a: "start", f: "#b3261e" }) + ["Irriterer huden. Gir alvorlig øyeskade.", "Kan irritere luftveiene."].map((t, i) => TX(184, 154 + i * 28, t, { s: 21, a: "start", v: 600 })).join("") + strek("M184 200H574", "#b9bfca", 2) + ["Benytt vernehansker og vernebriller.", "Unngå innånding av støv.", "VED KONTAKT MED ØYNENE:", "Skyll forsiktig med vann i flere minutter."].map((t, i) => TX(184, 232 + i * 28, t, { s: 21, a: "start", v: i === 2 ? 700 : 500 })).join("") + TX(184, 352, "Skorva Bygg AS, telefon 00 00 00 00", { s: 17, a: "start", v: 500, f: "#5a6170" }), "En oppdiktet etikett på en sementsekk: faremerkene etsende og helsefare, ordet Fare, setninger om hva som kan skje, setninger om hva du skal gjøre, og hvem som selger varen", 540);

BOKER["natur-7"].mer = [...(BOKER["natur-7"].mer || []), () => [

/* ==================== 2 STOFFENE ==================== */
{ navn: "Lufta fra fjellet", f: korn(),
  laer: ["bruke partikkelmodellen til å forklare trykk, varme og blandinger", "beskrive hva som skjer med partiklene når stoffer smelter, fryser, koker og fordamper", "skille mellom fysiske endringer og kjemiske reaksjoner", "forklare hvorfor massen er den samme før og etter en reaksjon", "lese en fareetikett og forklare hvorfor den finnes"],
  inn: [`Forklaring B på tavla er Sivert sin. «Varm luft stiger,» sier han. «Kanskje det er varmere inne i fjellet enn ute om natta, og kaldere om dagen? Da går lufta først den ene veien og så den andre.»

Det er en god forklaring. Den bygger på noe vi vet, og den kan prøves. Men for å skjønne hvordan man prøver den, må du vite hva lufta er laget av, og hva varme egentlig er.

Imens har Nadia oppdaget noe annet. Sperrebåndet er vått når lufta har blåst ut en stund. Og når det tørker, blir det hvite korn igjen.`],
  del: [
  { navn: "Kald luft og varm luft", ferd: ["nf7-partikkelmodell"], km: "KM13852", antall: 1, inn: [
    `Alt stoff er laget av **partikler**, biter så små at ett eneste pust inneholder flere av dem enn det er stjerner i Melkeveien. Med **partikkelmodellen** kan du forklare det meste du ser stoffer gjøre. Du trenger bare to regler:

1. Partiklene er alltid i bevegelse.
2. Jo høyere **temperatur**, jo fortere beveger de seg.`,
    { f: toluft(), stor: true, t: "Like store bokser, åpne ut mot den samme lufta. I den varme er partiklene raskere, men det er færre av dem." },
    `I varm luft farer partiklene fortere rundt, dytter hardere på hverandre og trenger større plass. Lufta **utvider seg**. Da blir det færre partikler i hver liter, og lufta blir lettere enn den kalde lufta rundt. Derfor stiger den. Slik virker en pipe, og slik kan også et fjell virke, hvis det går en åpen gang fra foten til toppen:`,
    { f: pipe(), t: "Slik tenkte Sivert seg det. Om vinteren er slike fjell varmere enn lufta ute." },
    `### Trykk er støt

Partiklene i en gass treffer veggene hele tida. Hvert støt er bittelite, men det er så mange av dem at de til sammen dytter hardt. Det er dette vi kaller **trykk**.

Trykket øker når du stapper inn *flere partikler*, når du gjør dem *varmere*, og når du gir dem *mindre plass*. Alle tre kan du kjenne på en sykkelpumpe.

**Er trykket ulikt på to steder, går lufta dit trykket er lavest.** Det er alt som skal til for å få vind, og for å tømme en ballong. Skriv den setningen bak øret. Når fjellet puster ut, må trykket være høyere inne enn ute. Når det puster inn, må det være omvendt.`,
    { gjor: "**Du trenger:** en tom glassflaske med smal åpning, en mynt som dekker åpningen, og vann.\n\n1. Legg flaska i kjøleskapet i en halvtime.\n2. Ta den ut. Fukt mynten, og legg den over åpningen så den slutter tett.\n3. Hold begge hendene godt rundt flaska. Vent, og hør etter.\n\n**Forklaring:** Hendene varmer lufta i flaska. Partiklene går fortere og støter hardere, og trykket øker. Når det er stort nok til å løfte mynten, slipper det ut litt luft, og mynten klikker på plass igjen. Til slutt er det like varmt inne som ute. Da slutter flaska å puste.\n\n*Bruk ikke flaske med skruelokk, og varm aldri opp ei tett flaske. Da kan den sprekke.*", navn: "Forsøk: flaska som klikker" },
    `### Lukta de kjente igjen

Partikler blander seg helt av seg selv, fordi de farer rundt. Det kalles **diffusjon**. Slik når lukta av vafler fram til rommet ditt, og slik kan ei nese fange opp stoffer langt inne fra et fjell.

Luft er en **blanding** av flere gasser: omtrent 78 % nitrogen, 21 % oksygen og 1 % andre gasser. I tillegg er det alltid litt vanndamp. Et **rent stoff** har bare én slags partikler. Oksygenet på flaska i en ambulanse er nesten rent, mens fjellufta er en blanding, ganske lik den du puster i nå.`,
    { rad: [{ f: F.partikkelboks({ N2: 8, O2: 2 }, { r: 12, b: 210, fro: 4, alt: "Åtte nitrogenmolekyler og to oksygenmolekyler" }), t: "Luft: en blanding" }, { f: F.partikkelboks({ O2: 10 }, { r: 12, b: 210, fro: 7, alt: "Ti oksygenmolekyler" }), t: "Oksygen: et rent stoff" }] },
    `### Stemmer det med målingene?

Runa henger opp ett termometer i sprekken og ett utenfor tunnelen. Hvis Sivert har rett, må lufta snu når det *skifter* mellom varmt og kaldt ute.`,
    LOGG(2, "Lørdag 26. og søndag 27. september. Overskyet og jevnt, 8 til 9 °C ute hele døgnet.\n\nLufta som kom ut av fjellet, var **4,2 °C hver gang**. Natt og dag. Det var den mandag også, og onsdag.\n\nLikevel snudde den fire ganger i døgnet.\n\n*Sivert:* Fjellet er like kaldt hele tida, og ute var det også likt. Da er det ikke varmen som får lufta til å snu. Jeg stryker min egen.", doegn(["0926", "0927"], { tid: true, maks: 640 })),
    { feil: "Mange tror at partiklene *vokser* når et stoff blir varmt.", rett: "Partiklene er like store som før. Det er **avstanden** mellom dem som øker, fordi de beveger seg fortere. Mellom dem er det ingenting, ikke luft. Luft er jo selv partikler." },
    { eks: "Fjellet er 4 °C inni og båndet er vått. Hvorfor fryser Iben mer på fingrene når hun tar på det våte båndet enn på et tørt, selv om begge er 4 °C?", los: ["**Hva skjer med vannet på huden?** Noe av det fordamper.", "**Hvilke partikler slipper løs?** De raskeste. Bare de har nok fart til å rive seg løs fra de andre.", "**Hva er igjen?** De langsomme. Lavere fart betyr lavere temperatur.", "**Svar:** Fordampingen tar energi fra fingeren. I tillegg leder vann varme bedre enn luft. Det er også derfor svette kjøler deg."] }
  ], oppg: [
    { grad: 1, sp: "Hva skjer med farten til partiklene når et stoff blir varmere? Hva skjer med størrelsen på dem?", svar: "Farten øker. Størrelsen er den samme." },
    { grad: 2, sp: "Forklar med partikler hvorfor lukta av nybakt brød sprer seg i hele huset. Hva heter det?", linjer: 3, svar: "Partiklene fra brødet farer rundt og blander seg med partiklene i lufta, helt av seg selv. Det heter diffusjon." },
    { grad: 3, sp: "Teodor pumper opp en ball inne, der det er 20 °C. Ute er det −5 °C, og ballen blir slapp uten at det er hull i den. Forklar med ordene *partikler*, *fart*, *støt* og *trykk*.", linjer: 4, svar: "Ute blir lufta i ballen kaldere. Partiklene får lavere fart og støter både sjeldnere og svakere mot veggen. Trykket inni blir mindre, og ballen blir slapp. Antall partikler er det samme." },
    { grad: 4, sp: "I et klasserom på 200 m³ er det luft. Bruk tallene for blandingen i luft.\n\na) Omtrent hvor mange kubikkmeter oksygen er det?\n\nb) Hvor mye er nitrogen?\n\nc) Hvorfor kan du ikke se at det er to ulike stoffer?", linjer: 3, svar: "a) 21 % av 200 = 42 m³. b) 78 % av 200 = 156 m³. c) Partiklene er altfor små og ligger jevnt blandet." },
    { grad: 5, sp: "I noen virkelige fjell blåser det ut av et hull øverst om vinteren og *inn* i det samme hullet om sommeren. Forklar hvorfor, med det du vet om kald og varm luft. Hvorfor kan ikke denne forklaringen brukes i Skorva?", linjer: 6, svar: "Fjellet er omtrent like varmt hele året. Om vinteren er lufta inni varmere enn ute, og den stiger og går ut øverst. Om sommeren er lufta inni kaldere og tyngre. Den synker og går ut nederst, og da suges varm luft inn øverst. I Skorva snur lufta fire ganger i døgnet, også når temperaturen er jevn både ute og inne." }
  ] },

  { navn: "Is, damp og hvite korn", km: "KM13841 KM13852", inn: [
    `Etter en stund ved sprekken er vernebrillene kalde. Så puster Teodor ut, og han ser ingenting. Glassene er helt hvite. Lufta fra munnen er varm og full av **vanndamp**, vann i gassform, som du ikke kan se.

Når den fuktige lufta treffer noe kaldt, mister partiklene fart. De klumper seg sammen til små dråper. Dampen **kondenserer**. Det samme skjer på speilet etter en dusj, og når det blir skyer.`,
    { f: F.bilde("faser", { navn: true, anim: false }), stor: true, t: "Seks **faseoverganger**. Stoffet er det samme hele tida. Bare ordenen og avstanden mellom partiklene er ny." },
    { tab: [["Overgang", "Fra → til", "Eksempel"], ["smelte", "fast → væske", "snø som blir vann"], ["størkne (fryse)", "væske → fast", "stearin som stivner"], ["fordampe", "væske → gass", "klær som tørker"], ["kondensere", "gass → væske", "dugg på ei rute"], ["sublimere", "fast → gass", "is som krymper i frysen"], ["avsettes", "gass → fast", "rim på et vindu"]] },
    `Hvor partiklene er, og hvor fritt de beveger seg, bestemmer hvordan stoffet oppfører seg:`,
    { tab: [["", "Fast stoff", "Væske", "Gass"], ["Partiklene", "rister på faste plasser", "ligger tett og glir forbi hverandre", "farer fritt, langt fra hverandre"], ["Formen", "holder formen sin", "får form etter glasset", "fyller hele rommet"], ["Kan presses sammen?", "nesten ikke", "nesten ikke", "ja, mye"]] },
    `### Hvorfor temperaturen stopper

Legg isbiter i en kjele og mål temperaturen mens du varmer. Da skjer noe mange ikke venter seg.`,
    { f: kurve(), t: "Kjelen får like mye varme hele tida. Likevel står temperaturen stille to ganger." },
    `På de flate stykkene brukes all energien til å *rive partiklene løs fra hverandre*. Ingenting blir igjen til å øke farten. Først når den siste isbiten er borte, stiger temperaturen igjen. Derfor er en drikk med is i alltid nær 0 °C, helt til isen er smeltet.

Hvert rent stoff har sitt eget **smeltepunkt** og **kokepunkt**. For vann er det 0 °C og 100 °C ved vanlig lufttrykk. Aluminium smelter ved 660 °C og jern ved 1538 °C. Fordampe kan vannet derimot gjøre ved alle temperaturer. En sølepytt trenger ikke koke for å bli borte.

### Vann som sprenger stein

I de fleste stoffer pakker partiklene seg tettest når stoffet er fast. Vann er motsatt. I is sitter partiklene i et mønster med mye tomrom, og derfor tar isen omtrent 9 % større plass enn vannet gjorde. Isen flyter, og den som legger ei full glassflaske i fryseren, får en overraskelse.

I fjellet kan den samme krafta sprenge løs steinblokker. Vann siver inn i en sprekk, fryser, utvider seg og gjør sprekken bredere. Når det smelter, siver det inn mer vann. Dette kalles **frostsprengning**. Derfor kommer mange steinsprang om våren.`,
    { eks: "Ei flaske på 1,5 liter er helt full av vann. Den blir lagt i fryseren. Hvor stor plass trenger isen, og hva skjer?", los: ["**Hvor mye øker volumet?** 9 % av 1,5 L = 0,09 · 1,5 = 0,135 L", "**Hvor stor plass trenger isen?** 1,5 + 0,135 = 1,635 L, altså omtrent 1,6 L", "**Hva skjer?** Det er ikke plass til isen. Plastflaska bulner, og ei glassflaske sprekker.", "**Hvor mye veier isen?** Akkurat det samme som vannet, 1,5 kg. Det er ikke kommet til noen partikler."] },
    `### Kornene på båndet

Tilbake til det våte sperrebåndet. Lufta fra sprekken bærer med seg ørsmå dråper, fine som tåke, og de setter seg på båndet. Når vannet fordamper, blir noe igjen. Under lupen ser Nadia små terninger med rette kanter. Det må ha vært *løst i vannet*.

Når et stoff **løses** i vann, skiller partiklene lag og fordeler seg mellom vannpartiklene. De er for små til å ses, men de er der ennå. Fordamper vannet, blir de igjen. De setter seg på plass i et fast mønster og danner **krystaller**. Går det sakte, blir krystallene store.

Legg merke til én ting til: Saltet fordamper ikke. Damp fra saltvann er ferskvann. Saltet kan altså bare ha kommet ut av fjellet med *dråper*.`,
    { f: F.bilde("inndamping", { navn: true, anim: false }), t: "Slik gjør du det samme på et laboratorium. Det heter **inndamping**." },
    LOGG(3, "Hvite korn på båndet, størst der det har vært våtest. Terningform. De løser seg i vann. Runa sier at de er **salt**.\n\n*Teodor:* Hva gjør saltvann inne i et fjell?\n\n*Runa:* Jeg kan tenke meg to forklaringer. Noen sprengstoffer inneholder salter. Eller så kommer det fra sjøen. Jeg stryker ingen av dem ennå."),
    { gjor: "**Du trenger:** to flate skåler, varmt vann fra springen, salt, et svart papir og en lupe eller et mobilkamera.\n\n1. Rør salt i et halvt glass varmt vann til det ikke løser seg mer.\n2. Legg svart papir i begge skålene, og hell litt saltvann i hver.\n3. Sett den ene i et varmt vindu og den andre i kjøleskapet.\n4. Se på dem hver dag i ei uke. Tegn krystallene. Hvor blir de størst?\n5. Prøv det samme med sukker. Får krystallene samme form?\n\n**Forklaring:** Når vannet fordamper sakte, får partiklene tid til å bygge store krystaller. Formen kommer av hvordan partiklene passer sammen. Salt blir terninger. Sukker blir skråere og klumpete.", navn: "Forsøk: dyrk dine egne korn" }
  ], oppg: [
    { grad: 1, sp: "Hva heter overgangen?\n\na) Vannet i en sølepytt blir borte.\n\nb) Det kommer dugg på brillene.\n\nc) Smeltet sjokolade stivner.", svar: "a) fordampe b) kondensere c) størkne" },
    { grad: 2, sp: "Se på temperaturkurven. Hvor mange minutter tar det å smelte all isen? Hva er temperaturen etter 14 minutter, omtrent?", svar: "8 minutter (fra 1 til 9). Etter 14 minutter er den omtrent 50 °C." },
    { grad: 3, sp: "Et glass saltvann veier 230 gram. Glasset veier 100 gram. Når alt vannet er fordampet, veier glasset med salt 118 gram.\n\na) Hvor mye salt var det i vannet?\n\nb) Hvor mye vann fordampet?", svar: "a) 118 − 100 = 18 g salt. b) 230 − 118 = 112 g vann" },
    { grad: 4, sp: "En kloss is er 1,09 liter. Hvor mange liter vann blir det når den smelter? Forklar hvorfor vannet i et glass med is ikke renner over når isbitene smelter, selv om glasset er fullt til kanten.", linjer: 4, svar: "1 liter. Isen stikker litt opp over vannet fordi den tar mer plass. Når den smelter, trekker den seg sammen og får akkurat plass i det rommet den fylte under vannflata." },
    { grad: 5, sp: "Runa har to forklaringer på saltet i fjellet. Lag en plan for hvordan hun kan finne ut hvilken som stemmer. Hva bør hun sammenligne med, og hva må være annerledes hvis saltet kommer fra sjøen?", linjer: 6, svar: "Hun kan ta prøver av kornene, av sprengstoffet og av sjøvann og sende alle til et laboratorium. Kommer saltet fra sjøen, skal det være mest vanlig salt, samme stoff som i sjøvannet. Kommer det fra sprengstoffet, skal det være andre salter, og det skal være mest rett etter en salve. Hun bør også ta prøver et sted langt fra sprekken som kontroll." }
  ] },

  { navn: "Når det blir noe nytt", ferd: ["nf7-kjemiskfysisk"], antall: 1, inn: [
    `Runa drypper litt syre på steinen ved sprekken. Den bruser. «Bra,» sier hun. «Da vet jeg hva dette er.» Så går hun tretti skritt lenger ut i tunnelen og drypper på veggen der. Ingenting skjer.

Hjemme kan du gjøre nesten det samme med eddik:`,
    { f: eddik(), t: "Både eggeskall og **marmor** er laget av stoffet *kalsiumkarbonat*, som vi ofte kaller **kalk**. Granitt inneholder ikke kalk." },
    `Boblene er en gass som ikke var der før. Kalken og syra har blitt til *nye stoffer*: karbondioksid, vann og et salt som løser seg i vannet. Dette er en **kjemisk reaksjon**.

Når isen smeltet, var stoffet vann både før og etter. Det var en **fysisk endring**. Still alltid det samme spørsmålet: **Er stoffet det samme før og etter?**`,
    { tab: [["Fysisk endring", "Kjemisk reaksjon"], ["samme stoff, ny form eller fase", "nye stoffer"], ["stein knuses til pukk", "sprengstoff blir til gass"], ["salt løses i vann", "kalk og syre blir til gass og salt"], ["is smelter", "diesel brenner i en motor"]] },
    `### Tegn du kan se etter

Bobler, ny farge, ny lukt, lys, varme eller et fast stoff som dukker opp i ei klar væske, er tegn på en kjemisk reaksjon. Men de er bare tegn. Vann som koker, bobler også, uten at det blir et nytt stoff.

### Slik åpner du et fjell

Hver salve i Skorva starter med at det bores rundt hundre lange hull. De fylles med sprengstoff. Når det tennes, reagerer det på noen tusendeler av et sekund. Litt fast stoff blir til mange hundre ganger så stort volum med varm gass. Gassen får ikke plass, trykket blir enormt, og fjellet sprekker. Reaksjonen er kjemisk. At fjellet går i biter, er fysisk: Biter av stein er fortsatt stein.

Etterpå må ingen gå inn før viftene har fjernet røyken. Den inneholder giftige gasser som ble laget i reaksjonen.

### Betong tørker ikke

Så sprøytes taket med betong, og mange tror at betongen blir hard fordi vannet tørker ut. Det er omvendt. Sement og vann *reagerer* med hverandre og danner nye krystaller som låser sand og stein sammen. Betong blir hard også under vann. Tørker den for fort, blir den dårlig. Derfor vanner byggfolk fersk betong på varme dager.`,
    { f: F.flyt(["**Utgangsstoffer:** sement + vann", "Partiklene slipper hverandre og setter seg sammen på nytt", "**Produkt:** harde krystaller, og litt varme"]) },
    `### Ingenting blir borte

I en kjemisk reaksjon blir **atomene** bare flyttet om. Ingen forsvinner, og ingen kommer til. Derfor er massen den samme før og etter, hvis du veier *alt*.`,
    { rad: [{ f: F.partikkelboks({ CH4: 2, O2: 4 }, { r: 12, b: 210, fro: 4, alt: "To metanmolekyler og fire oksygenmolekyler" }), t: "Før: naturgass og oksygen" }, { f: F.partikkelboks({ CO2: 2, H2O: 4 }, { r: 12, b: 210, fro: 6, alt: "To karbondioksidmolekyler og fire vannmolekyler" }), t: "Etter: karbondioksid og vann" }], t: "Tell kulene av hver farge. Det er like mange på begge sider." },
    { eks: "Nadia legger 12 gram eggeskall i 300 gram eddik. Når det har sluttet å bruse, veier hun glasset. Innholdet veier 308 gram. Har hun gjort en feil?", los: ["**Hvor mye var det til sammen før?** 12 + 300 = 312 g", "**Hvor mye mangler?** 312 − 308 = 4 g", "**Hvor er de 4 grammene?** Det ble laget karbondioksid. Gassen forsvant ut i rommet, og den veier også noe.", "**Kan hun vise det?** Ja, på et laboratorium. Der gjør de det i et solid, tett kar med bare litt eggeskall. Gassen slipper ikke ut, og vekta viser det samme før og etter. Hjemme skal du aldri lukke noe som bruser. Da kan det sprekke."] },
    { feil: "Noen tror at en ting er blitt til et annet stoff når den ser helt annerledes ut.", rett: "Pulver av marmor er fortsatt marmor. Snø ser ikke ut som vann, men er det. Det er *stoffet* som teller, ikke formen." },
    { gjor: "**Du trenger:** et rått egg, et glass, eddik (7 %) og ei skål.\n\n1. Vask egget. Legg det i glasset, og hell over eddik til det er dekket.\n2. Se etter bobler med en gang. Hvor kommer de fra?\n3. La glasset stå i kjøleskapet et døgn. Bytt eddik, og vent et døgn til.\n4. Skyll egget forsiktig over skåla. Kjenn på det. Hva er borte?\n5. Skriv: utgangsstoffer → produkter. Hva er tegnet på at det er en kjemisk reaksjon?\n\n**Forklaring:** Eddiksyra reagerer med kalken i skallet til alt er brukt opp. Hinna under skallet er ikke kalk og blir igjen.\n\n**Husk:** Ikke spis egget. Vask hendene og benken etterpå, for rå egg kan ha bakterier. Eddik svir i øynene.", navn: "Forsøk: egget uten skall" },
    { visste: "**Alfred Nobel** fant i 1867 ut at det farlige, flytende sprengstoffet nitroglyserin ble tryggere når det ble sugd opp i en slags jord av kiselalger. Han kalte det *dynamitt*. Det ble brukt til veier, jernbaner og tunneler, men også i krig. Pengene han tjente, betaler Nobelprisene." }
  ], oppg: [
    { grad: 1, sp: "Fysisk endring eller kjemisk reaksjon?\n\na) Et vindu knuses.\n\nb) Ved brenner i peisen.\n\nc) Smør smelter.\n\nd) Betong herder.", svar: "a) fysisk b) kjemisk c) fysisk d) kjemisk" },
    { grad: 2, sp: "Skriv utgangsstoffer og produkter når kalk reagerer med eddiksyre.", linjer: 2, svar: "Utgangsstoffer: kalk (kalsiumkarbonat) og eddiksyre. Produkter: karbondioksid, vann og et salt." },
    { grad: 3, sp: "En veikritt på 10 gram knuses til pulver. En annen veikritt på 10 gram legges i eddik og bruser bort.\n\na) Hvor mye veier pulveret?\n\nb) I hvilket tilfelle er det blitt nye stoffer? Hvordan vet du det?", linjer: 3, svar: "a) 10 gram. b) I eddiken (hvis krittet er av kalk). Det bobler, altså er det laget en gass som ikke var der før, og krittet kommer ikke tilbake når væska fordamper." },
    { grad: 4, sp: "Et bål av 5 kg ved etterlater 0,1 kg aske. Noen sier: «Resten er brent opp og finnes ikke lenger.» Forklar hva som er galt, og hvorfor gassene som går opp, til sammen veier *mer* enn 4,9 kg.", linjer: 5, svar: "Atomene er ikke borte. De er blitt til karbondioksid og vanndamp som går opp i lufta. Gassene veier mer enn 4,9 kg fordi oksygen fra lufta er med i reaksjonen og sitter i de nye stoffene." },
    { grad: 5, sp: "Regn er litt surt, fordi det tar opp karbondioksid fra lufta. Hva tror du skjer med et fjell av marmor som regnvann siver gjennom i hundre tusen år? Bruk forsøket med eggeskall i svaret, og skriv hva som er likt og ulikt.", linjer: 6, svar: "Den svake syra i regnet reagerer med kalken, akkurat som eddik med eggeskallet, og steinen blir løst opp litt etter litt. Likt: samme stoff og samme slags reaksjon. Ulikt: Regnet er mye svakere, så det tar svært lang tid. Etter lang nok tid kan mye stein være borte. (Mer om dette i kapittel 5.)" }
  ] },

  { navn: "Skiltene på døra", ferd: ["nf7-faremerking"], antall: 1, inn: [
    `På døra til lageret henger det mange skilt. Hanne, bedriftssykepleieren, stopper klassen der. «Jeg vil helst at dere aldri får bruk for meg,» sier hun. «Derfor skal dere lese før dere rører noe.»`,
    { rad: ["eksplosjonsfarlig", "brannfarlig", "gass", "etsende", "giftig", "kronisk"].map(id => ({ f: F.fare(id, { b: 92 }), t: { eksplosjonsfarlig: "kan eksplodere", brannfarlig: "tar lett fyr", gass: "gass under trykk", etsende: "etser hud og øyne", giftig: "giftig med en gang", kronisk: "skader over tid" }[id] })) },
    { rad: ["helsefare", "miljofare", "oksiderende"].map(id => ({ f: F.fare(id, { b: 92 }), t: { helsefare: "irriterer eller skader", miljofare: "skader livet i vann", oksiderende: "får ting til å brenne kraftigere" }[id] })), t: "De ni faremerkene er de samme i det meste av verden." },
    `Merket er bare starten. Les hele etiketten. Hver del har sin jobb:`,
    { f: etikett(), stor: true, t: "En oppdiktet etikett. Finn faremerkene, signalordet og de to slags setningene." },
    `- **Faremerket** viser hva slags fare det er, uten ord. Også den som ikke kan lese norsk, skal forstå det.
- **Signalordet** forteller hvor alvorlig det er. **Fare** er mer alvorlig enn **Advarsel**.
- **Faresetningene** sier hva som *kan skje*.
- **Sikkerhetssetningene** sier hva du *skal gjøre*.
- **Navn og telefonnummer** til den som selger varen, må også stå der.

### Hvorfor sement er etsende

Sement ser ut som mel. Men når den blandes med vann, blir blandingen sterkt basisk. Den kan gi sår på huden uten at det svir i starten. Derfor merker folk det ofte for sent. Slik er det med mange farer: Du kan ikke se dem på stoffet. Noen har prøvd det og målt det, og skrevet det på etiketten så du slipper å finne det ut selv.

### Bytt ut, luft ut, vern deg

Det tryggeste er ikke hansker. I Skorva følger de tre trinn, og rekkefølgen er viktig:

1. **Bytt ut.** Finnes det noe mindre farlig som gjør samme jobben?
2. **Luft ut.** Sørg for at gass og støv ikke blir værende i lufta.
3. **Vern deg.** Bruk briller, hansker og maske. Dette er det *siste* trinnet, for utstyr kan glemmes eller lekke.

Hensikten med merkingen er å verne den som bruker varen, de andre rundt (også dem som tømmer søppelet) og naturen. Derfor er merking en lov, ikke noe produsenten kan velge.`,
    { eks: "Du skal rense vasken. Du har et avløpsmiddel merket etsende og «Fare», og ei gummisugeklokke. Hva gjør du?", los: ["**Kan du bytte ut?** Ja. Sugeklokka virker ofte like godt, og den er ikke farlig.", "**Hvis den ikke virker:** Hent en voksen. Les hele etiketten før korken går av.", "**Luft og vern:** Åpne vinduet, bruk hansker og briller.", "**Det du aldri gjør:** Blande to midler. Noen blandinger lager giftig gass. Og ikke hell det over i ei annen flaske, for da forsvinner etiketten."] },
    `### Når uhellet er ute

- Si fra til en voksen med en gang.
- Søl i øynene eller på huden: Skyll med mye lunkent, rennende vann med en gang. Er stoffet etsende, skal det skylles i minst 30 minutter. En annen ringer Giftinformasjonen mens dere skyller.
- Lurer dere på om noe er giftig, ring **Giftinformasjonen: 22 59 13 00**. De svarer hele døgnet. Ha pakken foran dere. Få ikke noen til å kaste opp uten at de sier det.
- Er noen bevisstløse eller har vondt for å puste, ring **113**.

Det finnes farer hjemme som ikke har noe faremerke. **Knappcellebatterier**, de små, runde i fjernkontroller, leker og blinkende sko, kan etse hull i spiserøret på et par timer hvis noen svelger dem. Sterke magneter kan klemme sammen tarmene. Har noen svelget noe slikt, eller tror dere det kan ha skjedd: **ring 113 med en gang**, selv om barnet virker friskt.`,
    { visste: "Giftinformasjonen fikk omtrent 50 000 henvendelser i 2025, det høyeste tallet siden de begynte i 1961. Rundt en firedel gjaldt barn under fem år. De fleste gikk bra, og mange kunne få hjelp hjemme fordi noen ringte og spurte." },
    { gjor: "**Du trenger:** blyant, papir og en voksen.\n\nGå på leting etter faremerker hjemme. Den voksne holder flaskene. Du leser.\n\n1. Finn minst fem varer med faremerke. Se under vasken, på badet og i boden.\n2. Lag en tabell: vare, merke, signalord, én sikkerhetssetning.\n3. Står de høyt nok og i originalflaska?\n4. Finnes det en vare dere kan bytte ut med noe som ikke er merket?\n5. Hvor i huset ligger det knappcellebatterier? Er lokket skrudd fast?", navn: "Undersøkelse: faremerker hjemme" },
    { f: tavla(2, ["går også når de står", "jevnt 4,2 grader"]), t: "Tavla i brakka 30. september. To er strøket." }
  ], oppg: [
    { grad: 1, sp: "Hvilket ord er mest alvorlig på en etikett, «Fare» eller «Advarsel»? Hvilket nummer ringer du for å spørre om noe er giftig?", svar: "«Fare» er mest alvorlig. Giftinformasjonen: 22 59 13 00." },
    { grad: 2, sp: "Er dette en faresetning eller en sikkerhetssetning?\n\na) «Gir alvorlige etseskader.»\n\nb) «Oppbevares utilgjengelig for barn.»\n\nc) «Meget giftig for liv i vann.»\n\nd) «Bruk vernebriller.»", svar: "a) faresetning b) sikkerhetssetning c) faresetning d) sikkerhetssetning" },
    { grad: 3, sp: "Sprayboksen til oppmerking i tunnelen har merkene *brannfarlig* og *helsefare*. Skriv to ting arbeiderne må passe på, og hvorfor boksen aldri må ligge i sola. Bruk det du kan om partikler.", linjer: 3, svar: "For eksempel: ikke bruke den nær flammer og sørge for god lufting. I varme får gasspartiklene i boksen høyere fart, trykket øker, og boksen kan eksplodere." },
    { grad: 4, sp: "En fabrikk vil slippe å merke en vare med miljøfare, «fordi den ikke er farlig for mennesker». Svar med påstand, belegg og grunn.", linjer: 3, svar: "For eksempel: Påstand: Varen må merkes. Belegg: Den skader livet i vann, og det folk heller i vasken, kan ende i elver og hav. Grunn: Merkingen skal verne naturen også, og bare den som vet om faren, kan levere resten som farlig avfall." },
    { grad: 5, sp: "Bruk rekkefølgen *bytt ut, luft ut, vern deg*. En skole skal male ti benker med ei maling som lukter sterkt og har merket *helsefare*. Lag en plan med minst ett tiltak på hvert trinn, og forklar hvorfor hansker alene er en dårlig plan.", linjer: 4, svar: "For eksempel: 1 Bytt ut: Finn ei vannbasert maling uten faremerke. 2 Luft ut: Mal ute eller med åpne vinduer og ingen andre til stede. 3 Vern deg: Hansker, briller og gamle klær. Hansker alene stopper ikke dampen man puster inn, de kan få hull, og noen kan glemme dem." }
  ] }
  ],
  sam: ["Partiklene er alltid i bevegelse. Høyere **temperatur** betyr høyere fart og større avstand.", "**Trykk** er støt fra partiklene. Luft går dit trykket er lavest.", "I en **faseovergang** er stoffet det samme. Mens et stoff smelter eller koker, står temperaturen stille.", "I en **kjemisk reaksjon** blir det nye stoffer, men ingen atomer blir borte.", "Les hele etiketten: merke, signalord, faresetninger og sikkerhetssetninger. **Bytt ut, luft ut, vern deg.**", "**Giftinformasjonen: 22 59 13 00.** Svelget knappcellebatteri eller sterke magneter: **113** med en gang."] }
]];
}
