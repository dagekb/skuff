/* KRLE 5, kapittel 2: fra norrøn religion til kristendom, kildene, og den samiske historien.
   Kildene: Snorres Heimskringla (Håkon den gode, kapittel 14–18), Store norske leksikon, Saemien Sijte. Funnet på banen er oppdiktet, men bygd etter Ranheim (2011) og Mære (1960-årene). */
{
BOKER["krle-5"].mer = [...(BOKER["krle-5"].mer || []), () => {
const { S, FA, rd, G, P, L, C, E, R, TX, TL, PENN, toning, fig, scene, slump, byste, FOLK, kropp, ball, tavle, protokoll, kortrad, flamme, gran, kirkespir, pilrad, toRinger, tid } = BOKER["krle-5"].v();
const mal = (x, y, k) => G(x, y, k, L("M-60 0V-66H60V0", "#fff", 7) + L("M-60 -66L-40 -30V0M60 -66L40 -30V0", "#ffffffaa", 2) + [-40, -20, 0, 20, 40].map(q => L(`M${q} -66V0`, "#ffffff66", 1.4)).join("") + [-50, -34, -18].map(q => L(`M-60 ${q}H60`, "#ffffff66", 1.4)).join(""));
// Utgravingen midt på fotballbanen
const utgraving = () => { const r = slump(5), jord = [...Array(70)].map(() => E(300 + r() * 480, 176 + r() * 190, 3 + r() * 5, 2 + r() * 2, "#8f6a45", 0)).join("");
  const hull = (x, y) => E(x, y, 19, 9, "#4a3426", 2), kar = (n, x, y, o) => G(x, y, .8, kropp(n, o));
  return scene(1000, 440, R(0, 0, 1000, 440, "#6da565") + R(0, 0, 1000, 92, "#cfe0e4") + P("M0 92L120 46L260 80L430 30L600 78L780 40L1000 84V92Z", "#8fa9a4", 0) + mal(150, 150, .9) + L("M0 150H1000M500 150V440", "#ffffff88", 4)
    + P("M270 166H812L850 390H230Z", "#a87d52", 3) + P("M270 166H812L806 184H264Z", "#7d5a3a", 0) + jord + [[330, 214], [400, 210], [472, 207], [545, 207], [618, 210], [690, 214], [318, 330], [394, 334], [470, 337], [547, 337], [624, 334], [702, 330], [292, 272], [728, 272]].map(q => hull(...q)).join("")
    + E(510, 272, 52, 20, "#3a2a22", 2) + [[486, 268], [500, 278], [520, 266], [534, 276], [508, 264]].map(q => E(q[0], q[1], 9, 5, "#77706a", 1.4)).join("") + L("M318 330L330 214H690L702 330Z", "#fff6d2", 3, 'stroke-dasharray="10 8"')
    + L("M214 404L252 156H830L868 404", "#d8432a", 4, 'stroke-dasharray="22 12"') + kar({ hud: "#d9a27c", haar: "#5a3a26", fris: "bob", drakt: "#e0752f" }, 760, 300, { v: [40, 80], h: [20, 10], bukse: "#394150", sokk: "#394150" }) + L("M728 262l-26 20", "#6a4a34", 5) + P("M704 276l-18 6l10 12z", "#9aa3ad", 1.8)
    + kar("sindre", 80, 424) + kar("anjali", 142, 432, { v: [120, 168] }) + kar("jovna", 912, 426) + kar("yusuf", 966, 432) + ball(196, 424, 1.2), { alt: "Utgraving på fotballbanen. Mørke runde flekker i jorda viser hvor stolpene sto. I midten er det en ildplass." }); };
// Tegnet over hornet: kors eller hammer?
const horn = (x, y, k) => G(x, y, k, P("M-70 -30C-40 40 30 60 96 20C60 24 0 10 -34 -44Z", "#d8b98a", 3) + E(-52, -37, 21, 9, "#7a3b2a", 2.4, S, -22) + L("M-18 4q-10 12 -22 12M20 27q-6 10 -16 14", "#8a6239", 5) + C(98, 19, 6, "#c9a94e", 2));
const toTegn = () => { const felt = (x, t, u, d) => G(x, 0, 1, R(2, 2, 396, 296, "#f1e6cc", 12, 2) + horn(190, 196, 1.15) + L(d, FA.rod, 7, 'stroke-dasharray="14 10"') + TX(200, 34, t, { s: 21, v: 800 }) + TX(200, 284, u, { s: 17, v: 600 })); return fig(820, 300, felt(0, "Tegnet til Håkon", "ned, og så på tvers", "M140 54V148M104 82H176") + felt(420, "Tegnet til Tor", "ned, og så på tvers", "M140 148V66M104 60H176"), { maks: 640, alt: "To drikkehorn. Over det ene er det tegnet et kors i lufta, over det andre en hammer. Tegnene ligner på hverandre." }); };
// To graver sett ovenfra
const graver = () => { const skj = (v) => G(0, 0, 1, C(0, -78, 15, "#efe6d2", 2) + L("M0 -62V0M-24 -52H24M-24 -52L-28 -6M24 -52L28 -6M-18 -38H18M-16 -26H16M0 0L-14 4L-16 62M0 0L14 4L16 62", "#efe6d2", 6)), kompass = (x, y) => G(x, y, 1, C(0, 0, 24, "#fffdf7", 2) + P("M0 -19L6 0H-6Z", FA.rod, 1.4) + P("M0 19L6 0H-6Z", "#fff", 1.4) + TX(0, -29, "N", { s: 15, v: 800 }));
  return fig(860, 330, G(0, 0, 1, R(2, 2, 416, 326, "#a87d52", 12, 2) + E(200, 170, 94, 138, "#7d5a3a", 2.4) + G(200, 178, 1, skj()) + G(262, 170, 1, L("M0 -70V44", "#c3ccd4", 8) + L("M-13 30H13M0 30V56", "#5a4a30", 6)) + G(142, 128, 1, R(-13, -7, 26, 9, "#d9c08a", 2, 1.6) + L("M-10 2v8M-5 2v8M0 2v8M5 2v8M10 2v8", "#d9c08a", 2)) + P("M150 226c10 -10 26 -8 26 4s-16 16 -26 8zM150 226l-10 -10", "#c9a06a", 2) + kompass(48, 60) + TX(48, 308, "Grav A", { s: 21, v: 800, f: "#fff" }))
    + G(440, 0, 1, R(2, 2, 416, 326, "#a87d52", 12, 2) + E(210, 170, 150, 82, "#7d5a3a", 2.4) + G(202, 170, 1, G(0, 0, 1, skj(), -90)) + G(186, 170, 1, L("M0 -8V12M-7 -2H7", "#f7e7a8", 4)) + kompass(48, 60) + TX(48, 308, "Grav B", { s: 21, v: 800, f: "#fff" })), { maks: 660, alt: "To graver. Grav A ligger nord–sør med sverd, kam og et kar. Grav B ligger øst–vest og har bare et lite kors." }); };
// Støpeformen: en stein med plass til både hammer og kors
const stopeform = () => fig(430, 210, P("M20 40Q24 18 52 18H380Q412 20 412 52V160Q410 192 376 192H50Q18 190 18 156Z", "#9c9a92", 3) + G(110, 104, 1.1, P("M-34 -36H34V-10H9V42H-9V-10H-34Z", "#5d5a55", 2)) + G(225, 104, 1, P("M-8 -46H8V-16H34V0H8V46H-8V0H-34V-16H-8Z", "#5d5a55", 2)) + G(336, 104, .9, P("M-8 -46H8V-18H36V-2H8V46H-8V-2H-36V-18H-8Z", "#5d5a55", 2)) + L("M110 60V18M225 58V18M336 62V18", "#5d5a55", 5), { maks: 330, alt: "Støpeform av stein med ett hull formet som en hammer og to som kors" });
// Kulisteinen, forenklet
const kulistein = () => fig(210, 330, P("M52 318C40 220 34 110 62 40C84 6 134 10 152 40C176 120 170 230 164 318Z", "#a9a59c", 3) + L("M106 34V104M80 58H132", "#5d5a55", 7) + (() => { const r = slump(12); return [0, 1].map(k => { const x = 78 + k * 56; return L(`M${x} 118V304`, "#6f6b64", 2) + [...Array(14)].map((_, i) => { const y = 124 + i * 13, q = r(); return L(`M${x + 6} ${y}h12` + (q < .4 ? `m-8 0l6 7` : q < .7 ? `m-4 0v7` : `m-12 7l8 -4`), "#5d5a55", 2.4); }).join(""); }).join(""); })(), { maks: 170, alt: "Runestein med et kors øverst og to rader med runer" });
const STED5 = [["Moster", 59.70, 5.38, "rod", "v"], ["Stiklestad", 63.80, 11.56, "rod", "h"], ["Nidaros", 63.43, 10.40, "bla", "v"], ["Kulisteinen", 63.19, 8.21, "bla", "v"], ["Urnes", 61.30, 7.32, "gronn", "h"], ["Snåsa", 64.25, 12.38, "lilla", "h"]];

const kap2 = { navn: "Banen som heter Hov", f: tavle(["I", "R", "Z", "Y", "S", "", "A"], "hammer", ["M150 118L232 74", "M150 134L232 178"], { i: 5 }), inn: [
  `Mandag i høstferien sto det gravemaskin på banen. Hov skulle få nye flomlys, og det trengtes et dypt hull. Men etter en halv time stoppet maskinen. Føreren klatret ut og ble stående og se ned. I den lyse jorda var det mørke, runde flekker på rekke og rad.

Dagen etter var hele banen stengt med rødt bånd. Arvid skrev i protokollen: «Lør. 10. okt., mot Lo. Mangler: banen. Grunn: arkeologer.»`,
  { f: utgraving(), t: "De mørke flekkene er **stolpehull**. Treet er råtnet bort for lenge siden, men jorda i hullet har fått en annen farge." },
  `«Her har det stått et hus», sa arkeologen til laget, som hang over båndet. «Det er for lite til å bo i. Og se på navnet på stedet deres. Vet dere hva *hov* betyr?»

Ni hoder ristet.

«Det er norrønt. Et **hov** var et hus der folk dyrket de gamle gudene.»

Hov i denne boka er diktet opp, og det er funnet også. Men slike steder finnes. Du finner Hov og Hof på kartet mange steder i landet, og andre navn slutter på -hov, som Torshov og Norderhov. På Ranheim ved Trondheim gravde arkeologer i 2011 fram stolpehull etter det som trolig var et gudehus. Og under kirka på Mære i Trøndelag ligger det spor etter noe som var hellig før kirka kom.`,
  { tenk: `Hvorfor kan folk ha bygd kirka akkurat der det gamle hellige stedet lå? Finn to grunner.`, svar: `Folk var vant til å samles der, så veien var kjent. Noen steder ville kongen og biskopen kanskje også vise at den nye troen hadde tatt over. Begge deler kan ha vært grunnen.` }
], laer: ["hva folk trodde på før kristendommen kom til Norge", "hvordan Norge ble kristnet, og hvorfor det tok flere hundre år", "hvilke kilder vi har, og hvorfor de ikke alltid er enige", "hva som skjedde med den samiske religionen"], del: [
  { navn: "Fra Tor til kors", ferd: ["kr5-norgekristnes"], km: "KM14599", antall: [2, 2, 2, 1, 1], inn: [
    `Før kristendommen kom, hadde folk i Norden **norrøn religion**. De trodde på mange guder. **Odin** var gud for visdom og krig. **Tor** kjørte over himmelen og slo med hammeren så det tordnet. **Frøya** var gudinne for kjærlighet. Verden hang sammen med et enormt tre, **Yggdrasil**. Gudene bodde i **Åsgard** og menneskene i **Midgard**, og de som falt i kamp, kunne komme til Odins hall, **Valhall**.`,
    { f: F.bilde("norron", { navn: true, anim: false }), t: "Slik fortalte noen om verden i norrøn tid. **Hvor bor vi?**" },
    `Gudene fikk gaver. Festen het **blot**, og den som eide den største gården, var ofte den som ledet den. Dyr ble slaktet, og kjøttet ble kokt i store gryter og spist av gjestene. Så drakk de skåler for gudene, for godt år og fred. Noen kvinner var **volver** og kunne spå om framtiden, mente folk. Ingen hadde én hellig bok, og ingen spurte om du *trodde*. Det viktigste var å være med.

Navnene lever fortsatt. **Onsdag** er Odins dag, **torsdag** er Tors dag, og **fredag** er oppkalt etter Frigg. Selv ordet **jul** er eldre enn kristendommen i Norge.`,
    `### Nyheter om en annen gud
I 793 angrep vikinger klosteret **Lindisfarne** i England. De tok gull og folk. Men de som reiste ut, kom ikke bare hjem med gull. De hadde sett kirker og hørt om Jesus. Kjøpmenn møtte kristne i byene, og noen lot seg døpe. Treller som ble ført til Norge, tok troen med seg. Kristendommen kom altså sakte, med mange skip, lenge før noen konge bestemte noe.

Den første kongen som prøvde, het **Håkon den gode**. Han vokste opp i England og var døpt. I Trøndelag fikk han problemer ved middagsbordet.`,
    { les: "Kongen som ikke ville spise", av: "Gjenfortalt etter Snorre Sturlason, som skrev omkring 1230.", tekst: `Om høsten var det blot på Lade. Kong Håkon pleide å spise for seg selv når det var blot. Men bøndene likte det dårlig. En konge skulle sitte i høysetet sammen med folket sitt.

Så han satte seg der. Sigurd jarl, vennen hans, løftet hornet og drakk til Odin. Så rakte han det til kongen. Håkon tok imot. Først tegnet han et kors i lufta over hornet.

«Hva er det kongen gjør?» sa Kår fra Gryting. «Vil han ikke blote?»

Det ble helt stille. Sigurd jarl var rask. «Han gjør som alle som stoler på sin egen styrke», sa han. «Han vier hornet til Tor. Det var hammertegnet dere så.»

Dagen etter sto hestekjøttet på bordet. «Spis!» sa bøndene. Håkon ville ikke. «Så drikk av suppa!» Det ville han heller ikke. Til slutt fikk jarlen ham til å bøye seg over hanken på gryta, der dampen hadde satt seg. Kongen la en linduk over hanken og gapte over den.

Da var ingen fornøyd. Bøndene syntes det var for lite. Kongen syntes det var for mye.

Neste jul, på Mære, sto det enda flere bønder rundt ham. Da spiste han noen biter av hesteleveren, og denne gangen tegnet han ikke noe kors.` },
    { f: toTegn(), t: "Kors eller hammer? **Hvorfor kunne Sigurd jarl slippe unna med det han sa?**" },
    `Håkon ville være kristen, og han ville være konge for folk som ikke var det. Laget til Hov kjente igjen problemet. «Han sto over middagen», sa Yusuf. «Nei», sa Rakel. «Han *prøvde* å stå over middagen.»`,
    `### Konger med sverd og lover
Tretti år senere, i 995, kom **Olav Tryggvason** til landet. Han var ikke like forsiktig. Han reiste rundt og lot folk velge mellom dåp og kamp. Mange lot seg døpe fordi kongen var sterkest. Noen gjorde det for å få en mektig venn, og noen fordi de trodde.

Omkring 1024 sto **Olav Haraldsson** på tinget på **Moster**, sammen med biskopen Grimkjell. Der ble det bestemt at Norge skulle ha kristne lover. Men Olav fikk mange fiender. Han måtte flykte, og da han kom tilbake for å ta landet, falt han i **slaget på Stiklestad** i 1030.

Da skjedde det noe ingen hadde ventet. Folk begynte å fortelle om mirakler ved graven til Olav. Året etter sa biskopen at han var en **helgen**, et hellig menneske. Kongen som mange hadde kjempet mot, ble viktigere død enn levende. **Pilegrimer** gikk i ukevis for å komme til graven i **Nidaros**, som vi i dag kaller Trondheim. I 1153 fikk byen sin egen erkebiskop. Den 29. juli hvert år feirer noen fortsatt **olsok** til minne om ham.`,
    { f: tid([["793", ["Vikinger angriper", "Lindisfarne"]], ["ca. 960", ["Håkon den gode", "dør"]], ["995", ["Olav Tryggvason", "kommer til Norge"]], ["ca. 1024", ["Kristne lover", "på Moster"]], ["1030", ["Slaget på", "Stiklestad"]], ["1153", ["Nidaros får", "erkebiskop"]]]), t: "Tell årene mellom første og siste punkt. En så lang forandring kaller vi en **prosess**." },
    { feil: "Mange tror at Norge ble kristent på én dag, da Olav falt på Stiklestad.", rett: "Det tok flere hundre år. Noen var kristne lenge før 1030, og andre holdt på de gamle skikkene lenge etter. I store deler av Sápmi kom kristendommen enda senere." },
    `### Hva ble annerledes?
De nye lovene gjaldt ikke bare hva folk skulle tro. De forandret hverdagen.

- Det ble forbudt å **sette ut barn**, det vil si å legge et nyfødt barn ute for å dø. Før kunne familier gjøre det når de ikke hadde mat, eller når barnet var sykt.
- Folk skulle døpes, hvile på søndager og faste til bestemte tider.
- De døde skulle ligge i innviet jord ved kirka, ikke i haug på gården.
- Det ble forbudt å blote og å spise hestekjøtt.

**Munker** og **nonner** bygde klostre. Der tok de seg av syke, og de brukte **latinske bokstaver**, de samme som du leser nå. Og overalt reiste folk kirker av tre. Det ble bygd minst 750 **stavkirker**. I dag står 28 igjen. Den eldste, i **Urnes**, er bygd omkring 1130.`,
    { f: F.bilde("stavkirke", { navn: true, anim: false }), t: "Dragehodene ligner på dem fra vikingskipene. **Hvorfor tror du de satt på ei kirke?**" }
  ], oppg: [
    { grad: 1, sp: `Hvilken gud finner du i navnet på dagen?\na) onsdag\nb) torsdag\nc) fredag`, svar: `a) Odin b) Tor c) Frigg. (Tirsdag har navn etter Ty, en krigsgud.)` },
    { grad: 2, sp: `Hvem av disse gjorde hva? Skriv bokstav og navn.\n\n- Håkon den gode\n- Olav Tryggvason\n- Olav Haraldsson\n- Sigurd jarl\n\na) falt på Stiklestad\nb) gapte over hanken på gryta\nc) sa at korset var en hammer\nd) kom til Norge i 995`, svar: `a) Olav Haraldsson b) Håkon den gode c) Sigurd jarl d) Olav Tryggvason` },
    { grad: 3, sp: `Sigurd jarl sa ikke helt sant om tegnet over hornet. Var det klokt? Skriv én grunn for og én grunn mot.`, svar: `For: Han hindret et slagsmål, og kanskje reddet han livet til kongen. Mot: Bøndene ble lurt om noe som var viktig for dem, og problemet kom tilbake neste jul.`, linjer: 4 },
    { grad: 4, sp: `Folk lot seg døpe av ulike grunner. Lag tre personer fra omkring år 1000: en kjøpmann, en trell og en bonde. Skriv én setning fra hver om hvorfor de vil eller ikke vil døpes.`, svar: `For eksempel: Kjøpmannen: «Kristne handler helst med kristne.» Trellen: «Hjemme i Irland var jeg døpt. Nå kan jeg si det høyt.» Bonden: «Far og farfar blotet for godt år. Hvem skal passe på åkeren nå?» Gode svar viser at folk ikke bare tenkte på tro.`, linjer: 5 },
    { grad: 5, sp: `Olav ble viktigere etter at han var død. Hvordan kan det gå til? Finn en person fra vår tid eller fra historien som også ble viktigere etterpå, og sammenlign.`, svar: `Folk fortalte om mirakler, kirka gjorde ham til helgen, og kongene etter ham hadde nytte av å være i slekt med en hellig mann. Kunstnere kan bli berømte etter sin død, og folk som døde for en sak, kan bli symboler for den. Si gjerne hva som er likt, og hva som er helt ulikt.`, linjer: 5 }
  ] },
  { navn: "Hvem kan vi stole på?", km: "KM14599 KM14600", inn: [
    `«Så Snorre var der, da kongen gapte over gryta?» spurte Minh.

Nei. **Snorre Sturlason** bodde på Island og skrev omkring 1230. Da hadde Håkon vært død i nesten tre hundre år. Det er som om du skulle skrive i dag om en middag på 1700-tallet, og hvem som sa hva mens gryta kokte.

Snorre var en dyktig forteller. Han brukte eldre bøker, og han brukte **kvad**, gamle dikt som folk kunne utenat. Men han var også kristen, og han ville skrive en god historie. Derfor må vi spørre den samme boka om to ting: Hva sier den? Og hva finnes det *andre* spor etter?`,
    { rad: [{ f: kulistein(), t: "**Kulisteinen** fra Nordmøre, omkring 1034: «Tolv vintrer hadde kristendommen vært i Norge.»" }, { f: stopeform(), t: "En **støpeform** fra Danmark. Smeden kunne lage både hammere og kors." }] },
    `Runesteinen er fra den samme tiden som den forteller om. Den er en sterk kilde, men den er kort. Støpeformen har ikke et eneste ord, og den sier likevel noe som Snorre ikke skriver om: Det var kunder til begge deler. Kanskje bodde de i samme gate.`,
    `### Graver kan snakke
I norrøn tid fikk mange døde med seg det de trengte på reisen: våpen, smykker, verktøy, noen ganger en hund eller en hest. Kristne ble gravlagt uten slike gaver, og de lå med hodet mot vest og føttene mot øst. På øya **Veøya** i Romsdalen har arkeologer funnet kristne graver fra 900-tallet, altså fra *før* Olav-kongene.`,
    { f: graver(), t: "To graver, sett ovenfra. **Hva er ulikt? Finn tre ting.**" },
    { eks: "Hvilken av gravene er trolig kristen?", los: ["**Se etter retningen.** Grav A ligger nord–sør. Grav B ligger øst–vest.", "**Se etter gaver.** I grav A er det sverd, kam og et kar. I grav B er det bare et lite kors.", "**Trekk en slutning.** Grav B er trolig kristen. Tre tegn peker samme vei.", "**Si hvor sikker du er.** Ganske sikker, men ikke helt. Noen kristne fikk også med seg ting, og et kors kunne være et smykke."], navn: "Slik leser du en grav" },
    `### Sverdet eller handelen?
Historikere er ikke helt enige om hva som betydde mest. Noen legger vekt på kongene, sverdet og lovene. Andre mener at handel, vennskap og reiser gjorde det meste av jobben, og at kongene kom til slutt.

På Stiklestad var det for eksempel ikke bare «kristne mot hedninger». Mange i bondehæren som kjempet mot Olav, var trolig kristne selv. De ville ikke ha *Olav*, og det er noe annet.`,
    { tab: [["Kilde", "Hva den forteller godt", "Hva du må passe på"], ["Snorres saga, ca. 1230", "Hele fortellinger, med navn og grunner", "Skrevet lenge etter, av en kristen som ville fortelle godt"], ["Kulisteinen, ca. 1034", "Laget mens det skjedde", "Få ord. Hvem mente at det var tolv vintrer?"], ["Graver", "Hva folk faktisk gjorde", "Sier ikke hva de tenkte"], ["Støpeformen", "At kors og hammere ble laget side om side", "Sier ikke hvem som kjøpte dem"], ["Stedsnavn, som Hov", "Hvor det gamle hellige stedet kan ha ligget", "Navn kan flytte seg og forandre seg"]], t: "Fem slags kilder. Ingen av dem kan alt." },
    { snakk: `Tenk deg at noen om åtte hundre år skal skrive om klassen din. De har bare tre kilder: en matpakke av plast, et klassebilde og en fortelling skrevet av noen som ikke liker klassen. Hva ville de fått riktig? Hva ville de tatt feil av?`, navn: "Om åtte hundre år" }
  ], oppg: [
    { grad: 1, sp: `Skrev Snorre om noe han hadde sett selv, da han skrev om kong Håkon? Hvordan vet du det?`, svar: `Nei. Håkon døde omkring 960, og Snorre skrev omkring 1230. Det er omtrent 270 år imellom.`, linjer: 2 },
    { grad: 2, sp: `Hvilken kilde passer best til hvert spørsmål?\na) Laget samme smed både hammere og kors?\nb) Hva skal kongen ha sagt på festen?\nc) Hvordan ble folk på Veøya gravlagt på 900-tallet?`, svar: `a) Støpeformen b) Snorre, men husk at han skrev mye senere c) Gravene. De er laget av folk som levde da.` },
    { grad: 3, sp: `Kulisteinen sier at kristendommen hadde vært i Norge i tolv vintrer. Gravene på Veøya er eldre. Betyr det at steinen lyver? Forklar.`, svar: `Ikke nødvendigvis. Den som reiste steinen, kan ha tenkt på da kristendommen ble lov, kanskje på Moster omkring 1024. Noen kunne være kristne lenge før det. To kilder kan si ulike ting fordi de svarer på ulike spørsmål.`, linjer: 4 },
    { grad: 4, sp: `Arkeologen på Hov finner et hull med brent stein, ti stolpehull og ei lita gullplate med et par som holder om hverandre. Skriv en kort rapport med tre deler: *Dette fant vi. Dette tror vi. Dette vet vi ikke.*`, svar: `Fant: brent stein, ti stolpehull, ei gullplate. Tror: Det sto et hus her, folk laget mat eller tente bål, og stedet var viktig siden noen la igjen gull. Vet ikke: hvem de to på plata er, eller om det ble holdt blot. Små gullplater, som kalles gullgubber, er funnet flere steder i Norden, også under kirka på Mære. En god rapport blander ikke det du fant, med det du tror.`, linjer: 6 },
    { grad: 5, sp: `En gravemaskinfører som finner noe gammelt, må melde fra, og da kan banen bli stengt i flere måneder. Er det rettferdig for laget? Skriv svaret som et innlegg til lokalavisa på fem–seks setninger.`, svar: `Her er det to ting som begge er viktige: barna som vil spille, og et spor som blir borte for alltid hvis noen graver det i stykker. Et godt innlegg sier hva du mener, gir minst to grunner og svarer på det de andre ville sagt. Loven sier at arbeidet må stoppe når noen finner gamle spor.`, linjer: 7 }
  ] },
  { navn: "Tromma som manglet i tre hundre år", km: "KM14599", inn: [
    `Lørdagen etter var det Jovna som manglet. Arvid skrev: «Grunn: bestemor og ei tromme.»

De hadde kjørt til **Snåsa**, til det sørsamiske museet **Saemien Sijte**. Der sto de foran et glass og så på noe rundt, med skinn og små røde figurer. Bestemor snakket lavt, slik hun gjør i kirka. «Hun har vært lenge borte», sa hun.`,
    { f: F.kart("norge", { punkt: STED5.map(([n, a, b, f, v]) => [n, a, b, f, v]), d: -1, maks: 420, utsnitt: [58.4, 3, 65, 14.5] }), t: "Steder i dette kapitlet. **Finn Snåsa.**" },
    `Historien om hvordan Norge ble kristnet, blir ofte fortalt som om alle i landet hadde de samme gudene. Men **samene** bodde her også, i **Sápmi**, som strekker seg over deler av Norge, Sverige, Finland og Russland. De hadde sin egen religion lenge etter Stiklestad.

I samisk religion var naturen full av liv. Sola, som heter *biejjie* på sørsamisk, ga varme og kraft. Tordenguden rådde over uværet. Gudinnen **Saaraahka** hjalp kvinner som skulle føde, og hun bodde ved ildstedet midt i teltet. På bestemte steder, ofte ved en merkelig stein eller et fjell, la folk igjen gaver. Slik kunne de be om god jakt eller takke for den.

Den som visste mest om dette, var **noaiden**. Noaiden var en religiøs leder og hjelper. Folk kom når noen var syke, eller når de måtte ta et vanskelig valg.`,
    { f: F.bilde("runebomme", { navn: true, anim: false }), t: "Ei tromme kan ha hatt mange figurer. **Hva tror du den lille ringen, viseren, ble brukt til?**" },
    `Tromma heter **gievrie** på sørsamisk. Figurene på skinnet er malt med rød farge fra bark. Når noen slo lett på skinnet med en hammer av horn, hoppet en liten ring rundt blant figurene. Der den stoppet, kunne det ligge et svar. Noaiden kunne også bruke trommelyden til å reise i tankene til åndenes verden.`,
    `### Misjonærene
På 1700-tallet ville kongen i København at samene skulle bli kristne på ordentlig. Presten **Thomas von Westen** ledet arbeidet fra 1716. Misjonærene bygde skoler og lærte noen barn å lese, og von Westen mente at samene måtte få høre om Gud på sitt eget språk. Men de samlet også inn trommene. Den som hadde ei tromme, kunne bli straffet. Steder folk hadde brukt i hundrevis av år, ble ødelagt.

Vi vet navnet på en av dem som mistet tromma si. Han het **Bendik Andersen** og hørte til i fjellene nord i Trøndelag. I 1723 måtte han levere den fra seg. Før tromma ble sendt av gårde, fikk noen ham til å forklare figurene, og svarene ble skrevet ned. Derfor vet vi mer om akkurat den tromma enn om nesten alle andre.`,
    { f: pilrad([["Trøndelag", "1723"], ["København", "samlingen til", "misjonen"], ["Meiningen", "et museum i", "Tyskland"], ["Snåsa", "2023: hjemme", "igjen"]], { w: 200, h: 92, s: 17 }), t: "Reisen til tromma *Freavnantjahke gievrie*. Den varte i tre hundre år." },
    `Mange av de andre trommene ble brent i en stor bybrann i København i 1728. Bare omtrent sytti av de gamle trommene finnes i dag, og de fleste er i museer langt fra Sápmi.`,
    { feil: "Mange tror at samene bare byttet religion da misjonærene kom.", rett: "Noen ville gjerne bli kristne, noen ble tvunget, og mange levde med begge deler. De gikk til kirka om søndagen og hadde tromma gjemt i fjellet. Folk kan ha flere tanker på én gang." },
    `### I dag
De fleste samer i dag er kristne eller har ingen religion. Den norske kirke har erkjent at den var med på å gjøre urett mot samene. Bestemor til Jovna er glad i kirka si, og hun sang en sørsamisk salme i bilen hele veien hjem. **Joiken**, den samiske sangen som het djevelens verk i noen prekener før, høres nå også i noen kirker. På sørsamisk heter den *vuelie*.

«Er du sint?» spurte Jovna henne.

Bestemor tenkte lenge. «Jeg er glad for salmene», sa hun. «Og jeg er lei meg for tromma. Det er plass til begge deler i ei bestemor.»`,
    { tenk: `Tromma ble tatt i 1723 og kom tilbake i 2023. Hvem fikk noe tilbake? Han som eide den, er jo død for lenge siden.`, svar: `Mange mener at tromma tilhører et helt folk, ikke bare én mann. Barn som Jovna kan nå se den uten å reise til Tyskland, og samiske forskere kan studere den. Å gi noe tilbake kan også være en måte å si at det var galt å ta det.` }
  ], oppg: [
    { grad: 1, sp: `Skriv ordet som mangler.\na) Den samiske tromma heter … på sørsamisk.\nb) Den religiøse lederen het ….\nc) Presten som ledet misjonen fra 1716, het Thomas ….`, svar: `a) gievrie b) noaide c) von Westen` },
    { grad: 2, sp: `Finn én ting som er lik i norrøn religion og samisk religion, og én ting som er ulik.`, svar: `Likt: For eksempel hadde begge flere guder, en gud for tordenvær og steder der folk la igjen gaver. Ulikt: For eksempel noaiden og tromma i den samiske, og Valhall og Odin i den norrøne.`, linjer: 3 },
    { grad: 3, sp: `Hvordan kan vi vite hva figurene på tromma til Bendik Andersen betydde? Hvorfor må vi likevel være forsiktige?`, svar: `Han forklarte dem, og noen skrev det ned. Men han forklarte det til folk som ville ta tromma fra ham. Kanskje sa han ikke alt, og kanskje skrev de ned noe annet enn det han mente.`, linjer: 4 },
    { grad: 4, sp: `Noen misjonærer hjalp barn å lære å lese. De samme misjonærene tok trommene. Kan en person gjøre både godt og galt på en gang? Hva bør stå om dem i en historiebok?`, svar: `Ja, det kan en person. Hvis boka bare skriver om skolene, mangler det noe viktig, og det gjør det også hvis den bare skriver om trommene. Mange mener at en god tekst forteller hva som skjedde, hvem det gikk ut over, og hva misjonærene selv tenkte.`, linjer: 5 },
    { grad: 5, sp: `Et museum i et annet land har en hellig gjenstand som ble tatt for lenge siden. Museet sier: «Her er den trygg, og tusenvis får se den.» Folket den ble tatt fra, sier: «Den er vår.» Lag to grunner til hver side. Hva ville du bestemt?`, svar: `Museet: Den blir tatt godt vare på, og mange lærer av den. Folket: Den ble tatt uten lov, og for dem er den hellig og ikke bare spennende. Det finnes mellomting, som å gi den tilbake og få låne den. Si hva som veier tyngst for deg, og hvorfor.`, linjer: 6 }
  ] }
], sam: ["I **norrøn religion** trodde folk på mange guder og holdt **blot** for dem.", "Norge ble kristnet i en **prosess** som tok flere hundre år, gjennom handel, reiser, misjon, konger og lover.", "Viktige navn og steder: Håkon den gode, Olav Tryggvason (995), Moster (omkring 1024), Stiklestad (1030) og Nidaros.", "Snorre skrev lenge etterpå. Derfor sammenligner historikere ham med runesteiner, graver, ting og stedsnavn.", "Samene hadde sin egen religion. På 1700-tallet tok misjonærer trommene, og noen har kommet hjem igjen i vår tid.", "Spor om Reinert: Noen steder blir dekket til. Noen linjer blir det også."] };
return [kap2];
}];
}
