/* KRLE 7, kapittel 7: filosofi på Tinghaugen. Jorids bevis er en ugyldig slutning: noen kan gå på leden uten å gå til Nidaros. */
{
BOKER["krle-7"].mer = [...(BOKER["krle-7"].mer || []), () => {
const { PAA, skisse, dagslutt, S, FA, G, P, L, C, El, R, TX, TL, HAND, INK, fig, slump, mork, byste, portrett, dagskort, gaar, aas, snitt, skog, stein, aapning, himmel, strek, kortrad, logg } = BOKER["krle-7"].v();
const bauta = (x, y, k, v = 0) => G(x, y, k, El(0, 2, 20, 5, "#00000026") + P("M-13 0L-10 -54L2 -66L12 -50L14 0Z", "#9aa39b") + P("M2 -66L12 -50L14 0H5Z", "#78827a") + L("M-7 -40h6M-8 -22h8", "#ffffff77", 2.4), v);
const tinget = () => himmel("#b3d1d6", "#f3e6c6") + strek(240, 60, 1.2) + strek(760, 84, 1) + aas(170, 44, "#86a4a9", 17) + R(0, 168, 1000, 44, FA.fjord) + snitt(0, 172, 1000, 34, 34, 3, "#ffffff66") + P("M-10 340V262Q200 190 500 188Q800 190 1010 262V340Z", "#8dab57") + snitt(60, 224, 880, 90, 46, 9, "#ffffff3a") + [[250, 226, .62], [346, 212, .58], [440, 206, .56], [560, 206, .56], [654, 212, .58], [750, 226, .62]].map(q => bauta(...q)).join("") + bauta(500, 250, 1.05) + gaar(330, 268, .66, "hallvard", { sekk: 0, arm: "opp" }) + gaar(664, 270, .66, "hawra", { sekk: 0 }) + gaar(736, 276, .66, "wiktor", { sekk: 0, steg: 1 }) + gaar(258, 278, .66, "vy", { sekk: 0 }) + gaar(556, 262, .66, "jorid", { sekk: 0, arm: "opp" }) + [[150, 270, .8], [850, 270, .8], [230, 318, .95], [390, 326, 1], [620, 326, 1], [780, 318, .95]].map(q => bauta(...q)).join("");
const midt = (x, y, l) => TL(x, l.length > 1 ? y : y + 11, l, { s: 17.5, v: 700, f: "#fff", lh: 21 });
const tårn = (a, b, k, ok) => fig(780, 188, R(1.5, 126, 380, 58, FA.djup, 6, 2) + midt(192, 151, a) + R(398.5, 126, 380, 58, FA.djup, 6, 2) + midt(589, 151, b) + TX(192, 118, "premiss", { s: 15, v: 600, f: INK }) + TX(589, 118, "premiss", { s: 15, v: 600, f: INK }) + R(150, 14, 480, 58, ok ? FA.mose : FA.rust, 6, 2) + midt(390, 39, k) + L("M300 100L330 78M480 100L450 78", INK, 4) + TX(390, 100, "altså", { s: 16, v: 700, f: INK }), { maks: 540, alt: `Premiss: ${[].concat(a).join(" ")} Premiss: ${[].concat(b).join(" ")} Konklusjon: ${[].concat(k).join(" ")}` });
const ringer = () => fig(760, 296, El(300, 148, 292, 142, "#dfe8d2", 0, FA.mose) + `<ellipse cx="300" cy="148" rx="290" ry="140" fill="none" stroke="${FA.mose}" stroke-width="4"/>` + TX(300, 40, "Alle som er på leden", { s: 20, v: 800, f: FA.gran }) + El(210, 166, 150, 82, "#cfe0e4") + `<ellipse cx="210" cy="166" rx="150" ry="82" fill="none" stroke="${FA.djup}" stroke-width="4"/>` + TL(210, 118, ["De som går", "til Nidaros"], { s: 18, v: 800, f: FA.djup, lh: 22 }) + G(140, 236, .52, gaar(0, 0, 1, "jorid")) + G(206, 238, .52, gaar(0, 0, 1, "astri", { stav: 1 })) + G(270, 234, .52, gaar(0, 0, 1, "wiktor")) + G(474, 118, 1, R(-14, -20, 28, 20, FA.rust, 2, 2) + L("M0 0V22", S, 5)) + TX(474, 160, "de som henter post", { s: 16, v: 600 }) + TX(490, 196, "kuene", { s: 16, v: 600 }) + TX(424, 236, "folk på luftetur", { s: 16, v: 600 }) + C(660, 148, 26, "#c23b2a", 2.4) + TX(660, 157, "?", { s: 28, v: 800, f: "#fff" }) + TL(660, 200, ["Damen i", "rød anorakk"], { s: 16, v: 700, lh: 20, f: INK }) + L("M630 148H610", INK, 3) + P("M614 140L600 148L614 156Z", INK), { maks: 440, alt: "En stor ring med alle som er på leden. Inni den er det en mindre ring med dem som går til Nidaros. Utenfor den lille, men i den store, er de som henter post, kuene og folk på luftetur. Damen i rød anorakk hører til et sted i den store ringen." });
const midten = l => fig(780, l.length * 70 + 34, TX(150, 22, "for lite", { s: 16, v: 700, f: PAA(FA.djup) }) + TX(390, 22, "midt på", { s: 16, v: 700, f: PAA("#5d7a35") }) + TX(630, 22, "for mye", { s: 16, v: 700, f: PAA(FA.rust) }) + l.map(([a, m, c], i) => { const y = 66 + i * 70; return L(`M60 ${y}H720`, "#cbbf9f", 8) + L(`M60 ${y}H720`, "#ffffff99", 2) + R(60, y - 21, 180, 42, FA.papir, 21, 2) + TX(150, y + 6, a, { s: 17.5, v: 600 }) + R(290, y - 26, 200, 52, FA.mose, 26, 2) + TX(390, y + 7, m, { s: 20, v: 800, f: "#fff" }) + R(540, y - 21, 180, 42, FA.papir, 21, 2) + TX(630, y + 6, c, { s: 17.5, v: 600 }); }).join(""), { maks: 640, alt: l.map(q => `For lite: ${q[0]}. Midt på: ${q[1]}. For mye: ${q[2]}.`).join(" ") });
const rollering = () => { const roller = [["Spør", FA.rust], ["Svarer og gir grunner", FA.djup], ["Leter etter moteksempler", FA.plomme], ["Gjentar det en annen sa", FA.fjord], ["Passer på at alle får ordet", FA.mose], ["Skriver ned det viktigste", FA.gran]]; return fig(780, 330, El(390, 176, 372, 146, "#dbe6c0") + snitt(70, 70, 640, 210, 40, 4, "#ffffff88") + roller.map(([t, f], i) => { const a = -Math.PI / 2 + i * Math.PI / 3, x = 390 + Math.cos(a) * 236, y = 176 + Math.sin(a) * 104; return G(x, y - 2, .74, bauta(0, 0, 1)) + R(x - 122, y + 4, 244, 32, f, 16, 2) + TX(x, y + 25, t, { s: 15.5, v: 700, f: "#fff" }); }).join("") + TL(390, 172, ["Spørsmålet", "i midten"], { s: 18, v: 800, f: FA.rust, lh: 22 }), { maks: 660, alt: "En ring av steiner med seks roller: spør, svarer og gir grunner, leter etter moteksempler, gjentar det en annen sa, passer på at alle får ordet, skriver ned det viktigste." }); };
const fil = id => F.filosof(id, { maks: 128, anim: false, alt: F.filosof.navn[id] });

const kap7 = { navn: "Tinget", f: aapning(7, tinget(), "Tinghaugen på Frosta: en grønn haug med en ring av høye steiner og én stein i midten. Lag 4 står i ringen og diskuterer."), laer: [
  "sjekke om en slutning holder",
  "kjenne igjen fem vanlige tankefeil",
  "forklare en idé fra Aristoteles, Konfucius, Kant, Mill og Næss",
  "ha en filosofisk samtale der dere tenker sammen"
], inn: [
  { les: "Loggbok for lag 4, dag 7", av: "Skrevet av Jorid", f: dagskort("jorid", 7, "søndag 13. juni", "12 km å gå", "Vind fra vest", ["Hvordan vet vi", "at vi har rett?"]), tekst: `BEVIS.

1. Alle som går herfra til Nidaros, går på leden.

2. Damen i rød anorakk gikk på leden.

3. Altså gikk hun til Nidaros.

Hun er altså i Nidaros nå, uten steinen sin. Vi legger den ved domkirken på tirsdag. Ferdig.

Jeg leste det høyt på Tinghaugen, og jeg synes selv at det var ganske flott. Så rakte Hallvard opp hånda. «Mannen som bor ved siden av Laberget, går på leden hver dag», sa han. «Til postkassa.»

Han satte seg igjen. Stian sa at det var den beste talen på det tinget siden 1200-tallet.

Jeg er litt sur nå. Men jeg skriver det ned, for det er en loggbok. Ingen har forresten ringt på lappen Eivor hengte i gapahuken. Det er også et tegn på noe. Jeg vet bare ikke på hva.` }
], del: [
  { navn: "Jorids bevis", ferd: ["kr7-filosofisk"], antall: [1, 2, 2, 2, 1], inn: [
    `En **slutning** er en tankerekke der du går fra noe du vet, til noe nytt. Setningene du starter med, heter **premisser**. Den du ender med, heter **konklusjon**.`,
    { f: tårn(["Alle filosofer", "stiller spørsmål."], ["Hypatia var filosof."], ["Hypatia stilte spørsmål."], 1), t: "Denne holder. Godtar du de to nederste steinene, *må* du godta den øverste." },
    `En slutning er **gyldig** når konklusjonen *må* være sann hvis premissene er det. Det er noe annet enn at setningene er sanne. «Alle fisker kan synge. Torsken er en fisk. Altså kan torsken synge.» Den slutningen er gyldig. Den bygger bare på noe tull.

Hva med beviset til Jorid?`,
    { f: ringer(), t: "Første premiss sier at den lille ringen ligger inni den store. Andre premiss sier at damen er et sted i den store. **Hvor kan hun være?**" },
    `Konklusjonen til Jorid *kan* være sann. Men den *må* ikke være det, og da er slutningen ugyldig. Hallvard viste det med et **moteksempel**: et eksempel der premissene er sanne, og konklusjonen er feil. Ett moteksempel er nok.`,
    { eks: "«Alle katolikker er kristne. Astri er kristen. Altså er Astri katolikk.» Holder det?", los: ["Finn premissene: *Alle katolikker er kristne* og *Astri er kristen*. Begge er sanne.", "Finn konklusjonen: *Astri er katolikk*.", "Let etter en måte å få sanne premisser og gal konklusjon på. Astri er kristen, men hun er pinsevenn. Der er moteksempelet.", "Slutningen er **ugyldig**. Den ville vært gyldig hvis det sto: «Astri er katolikk. Altså er hun kristen.»"] },
    `### Fem feller
Noen argumenter høres sterke ut, men er **tankefeil**. Her er fem du kommer til å møte, kanskje før middag.`,
    { tab: [["Tankefeil", "Hva skjer?", "Slik høres det ut"], ["Personangrep", "Du går løs på den som snakker.", "«Du kan ikke vite det, du er jo tolv.»"], ["Stråmann", "Du gjør om det den andre sa, til noe dummere.", "«Vil du finne eieren? Så du vil altså sitte her til jul?»"], ["Falskt valg", "Du later som det bare finnes to muligheter.", "«Enten legger vi den i Nidaros, eller så kaster vi den.»"], ["Sirkelargument", "Grunnen er det samme som påstanden.", "«Den skal til Nidaros, for det er dit den skal.»"], ["Glidning", "Du påstår at ett skritt fører rett i grøfta.", "«Hvis vi venter én dag, kommer vi aldri hjem.»"]], t: "Alle eksemplene ble sagt i lag 4 mellom klokka ni og klokka elleve." },
    `### Spørsmål du ikke kan måle
«Hvor høy er midtsteinen?» kan du måle. «Er steiner fine?» er en smakssak. «Er det galt å bryte et løfte?» er et **filosofisk** spørsmål. Ingen kan måle svaret, men noen svar har bedre grunner enn andre.

Filosofer bruker også **tankeeksperimenter**. De tenker seg noe umulig for å finne ut hva de egentlig mener. Robert Nozick fant i 1974 på en *opplevelsesmaskin*: Du kobler deg til, og så føles det som om du lever akkurat det livet du ønsker deg. I virkeligheten ligger du stille på en benk. Ville du ha koblet deg til for alltid? De fleste nøler, og da har de oppdaget noe: De vil ha mer enn gode følelser.

Platon skrev om en **hule** for nesten 2400 år siden. Fangene i hulen har sittet med ansiktet mot veggen hele livet. De ser skygger og tror at skyggene er alt som finnes.`,
    { f: F.bilde("hule", { navn: true, anim: false, maks: 400 }), t: "Platons hule. **Hva kan skygger få deg til å tro, som du ville sett annerledes hvis du snudde deg?**" },
    { feil: "«Du begrunnet det dårlig, altså tar du feil.»", rett: "En dårlig grunn beviser ikke at konklusjonen er gal. Jorid *kan* ha rett i at damen er i Nidaros. Hun har bare ikke vist det." }
  ], oppg: [
    { grad: 2, sp: "Skriv konklusjonen:\na) Alle steiner i fjæra er slitt av vann. Steinar kommer fra fjæra. Altså …\nb) Ingen på lag 4 har solbriller. Den som gikk forbi, hadde solbriller. Altså …", linjer: 2, svar: "a) Altså er Steinar slitt av vann. b) Altså var den som gikk forbi, ikke på lag 4." },
    { grad: 3, sp: "Er slutningen gyldig? Finn et moteksempel hvis den ikke er det.\n«Når det regner, blir arket i gapahuken vått. Arket er vått. Altså har det regnet.»", linjer: 3, svar: "Den er ikke gyldig. Moteksempel: Noen kan ha sølt vann på arket, eller det kan ha vært dugg." },
    { grad: 4, sp: "Lag ett eget eksempel på en stråmann og ett på et falskt valg. Skriv også et godt svar til hvert av dem.", linjer: 5, svar: "Eksempel: Stråmann: «Du vil ha kortere skoledag? Så du synes at ingen skal lære noe.» Svar: «Nei, jeg sa kortere, ikke ingen.» Falskt valg: «Enten er du med på laget, eller så liker du oss ikke.» Svar: «Jeg liker dere, men jeg har ikke tid.»" },
    { grad: 5, sp: "Ville du koblet deg til opplevelsesmaskinen hvis du kunne koble deg av igjen etter én uke? Er svaret annerledes enn hvis det var for alltid? Forklar hva det sier om hva du setter pris på.", linjer: 5, svar: "Eksempel: En uke ville vært som en film eller en ferie, og jeg ville sagt ja. For alltid ville jeg sagt nei, for da mister jeg folk som er ekte, og alt jeg gjør, blir uten betydning. Det viser at jeg vil at ting skal skje på ordentlig." }
  ] },
  { navn: "Kant til middag", ferd: ["kr7-filosofer"], antall: [1, 2, 2, 1, 1], inn: [
    `«I dag er dere noen andre», sa Eivor. Hun delte ut seks kort i lunsjen. «Dere skal svare slik *de* ville svart, helt til middag.»

Spørsmålet var det samme for alle: **Skal vi legge steinen i Nidaros uten å ha funnet eieren?**`,
    { rad: [{ f: fil("sokrates"), t: "**Sokrates** (Hawra)" }, { f: fil("konfucius"), t: "**Konfucius** (Wiktor)" }, { f: fil("aristoteles"), t: "**Aristoteles** (Hallvard)" }] },
    `**Sokrates** levde i Aten på 400-tallet før Kristus. Han stilte spørsmål til folk på torget til de oppdaget at de ikke visste så mye som de trodde. «Hva mener du med å *hjelpe* henne?» spurte Hawra. «Er det å hjelpe hvis hun ikke vet om det?» Hun trengte ikke øve på rollen.

Sokrates skrev ingenting selv. Det meste vi vet, har eleven **Platon** skrevet. Platon sammenlignet et menneske med en vogn med to hester, en ivrig og en vill. Fornuften er kusken og må styre begge.

**Konfucius** levde i Kina omtrent samtidig. Han var opptatt av forholdene mellom oss: forelder og barn, venn og venn, leder og folk. Den som viser respekt hver dag, gjør hele samfunnet bedre. Han sa: «Gjør ikke mot andre det du ikke vil at de skal gjøre mot deg.» «Da må vi spørre først», sa Wiktor. «Jeg ville blitt sprø hvis noen flyttet på tingene mine.»

**Aristoteles** gikk i lære hos Platon. Han mente at vi blir gode av å *øve*. En **dyd** er en god egenskap, som mot eller ærlighet, og du øver på den slik du øver på å skyte straffekast. Ofte ligger dyden midt mellom for lite og for mye. Det kalles **den gylne middelvei**.`,
    { f: midten([["feig", "modig", "dumdristig"], ["gjerrig", "raus", "sløsete"], ["alltid enig", "ærlig", "sårende"]]), t: "Tre dyder. For noen ting finnes det ingen god midte. Det er ikke bra å mobbe *passe* mye." },
    { rad: [{ f: fil("kant"), t: "**Kant** (Brage)" }, { f: fil("mill"), t: "**Mill** (Jorid)" }, { f: fil("naess"), t: "**Næss** (Vy)" }] },
    `**Immanuel Kant** (1724–1804) spurte om *regelen* bak handlingen. Kunne du ønske at alle fulgte den? Han sa også at du aldri må bruke et menneske *bare* som et verktøy for noe du selv vil. «Regelen min er: Den som finner noe, skal levere det til eieren», sa Brage. Så stoppet han Jorid i matkøen og spurte om hun kunne ønske at *alle* snek.

**John Stuart Mill** (1806–1873) så på *følgene*. Det beste er det som gir mest lykke og minst lidelse for alle det angår, og hver person teller like mye. Jorid regnet: «Seks blir glade hvis vi legger den i Nidaros. Hun blir kanskje glad, og kanskje veldig lei seg. Hvor mange av oss er én veldig lei seg verdt?» Det hadde hun ikke noe godt svar på.

**Arne Næss** (1912–2009) var norsk filosof og klatrer. Han mente at også dyr, planter og elver har **egenverdi**, verdi i seg selv, også når ingen har nytte av dem. Vy så på steinen. «Er det noen som har spurt fjæra?» sa hun.`,
    { tab: [["Hvem", "Hovedspørsmålet"], ["Sokrates", "Hva mener du egentlig?"], ["Aristoteles", "Hva ville et godt menneske gjort?"], ["Konfucius", "Hvordan viser jeg respekt for den andre?"], ["Kant", "Hva om alle gjorde det samme?"], ["Mill", "Hva gir mest glede og minst lidelse?"], ["Næss", "Hva med alt som ikke er mennesker?"]] },
    { visste: "**Hypatia** underviste i matematikk, astronomi og filosofi i Alexandria i Egypt rundt år 400. Elevene kom langveisfra, og de var både kristne og ikke-kristne. Nesten ingenting av det hun skrev, er bevart. Vi kjenner henne gjennom brev fra en elev." },
    { eks: "Du ser at en i klassen har glemt lommeboka på bussen. Hva ville Kant, Mill og Aristoteles sagt?", los: ["**Kant:** Regelen må kunne gjelde for alle. Hvis alle beholdt det de fant, kunne ingen stole på noen. Lever den.", "**Mill:** Du får litt glede av pengene. Eieren mister mye mer. Lever den.", "**Aristoteles:** En ærlig person leverer den. Gjør du det i dag, blir det lettere i morgen.", "Alle sier det samme, men av *tre ulike grunner*. Det er når grunnene peker hver sin vei, at det blir vanskelig."] },
    { feil: "«Aristoteles levde for over 2000 år siden, så han er utdatert.»", rett: "En idé blir ikke feil av å være gammel. Men tenkerne kunne ta feil. Aristoteles mente at kvinner og slaver ikke skulle være med og styre. Vi kan bruke det gode og si nei til resten." }
  ], oppg: [
    { grad: 2, sp: "Hvem av tenkerne kunne sagt dette?\na) «Tenk om alle løy når det passet dem.»\nb) «Fossen har verdi selv om ingen lager strøm av den.»\nc) «Du blir modig av å gjøre modige ting.»", svar: "a) Kant b) Arne Næss c) Aristoteles" },
    { grad: 3, sp: "Finn midten: Hva kan være for lite og for mye av *hjelpsomhet*? Beskriv en person på hver side og en midt på.", linjer: 4, svar: "Eksempel: For lite: en som ser at noen strever, og går videre. For mye: en som gjør alt for andre, så de aldri får prøve selv. Midt på: en som spør om du vil ha hjelp, og hjelper med det du trenger." },
    { grad: 4, sp: "Jorid som Mill spurte: «Hvor mange av oss er én veldig lei seg verdt?» Hva er det vanskelige med spørsmålet? Hva ville Brage som Kant sagt?", linjer: 5, svar: "Eksempel: Det er vanskelig å måle følelser og legge dem sammen. Hvis vi bare teller, kan vi gjøre noe galt mot én fordi mange blir glade. Kant ville sagt at damen ikke må brukes som et verktøy for at vi skal føle oss flinke." },
    { grad: 5, sp: "Velg en regel på skolen din. Undersøk den med to av tenkerne, og skriv om de kommer til det samme.", linjer: 6, svar: "Eksempel: Regelen «ingen mobil i timen». Mill: Mange lærer mer og blir mindre forstyrret, men noen blir litt irritert. Det gir mest godt til sammen. Kant: Kunne jeg ønske at alle brukte mobilen når de hadde lyst? Nei, da kunne ingen undervise. Begge er for regelen, men Mill ville endret mening hvis elevene lærte bedre med mobil." }
  ] },
  { navn: "Med lov skal landet bygges", km: "KM14602", inn: [
    `Tinghaugen på Frosta ligger ved Logtun. I middelalderen møttes menn fra hele Trøndelag på tinget her for å dømme i saker og lage lover. Loven de laget, heter **Frostatingsloven**. Den inneholder ordene «med lov skal landet bygges og ikke med ulov ødelegges». Der sto det også at heller ikke kongen hadde lov til å gå løs på folk i hjemmene deres. Steinene som står på haugen i dag, ble satt opp i nyere tid for å minnes tinget.

### Lov og rett
Er alt som er lov, også rett? Lag 4 lette etter eksempler. Det er lov å la være å dele matpakka med en som har glemt sin. Det er lov å late som man ikke ser en som sitter alene. Så snudde de spørsmålet: Er alt som er forbudt, galt? I 1942 var det forbudt å gjemme jøder.

**Loven** er regler staten kan straffe deg for å bryte. **Moral** er det du mener er rett og galt. **Etikk** er å *tenke over* moralen og begrunne den.

### Å tenke sammen
En **filosofisk samtale** er ikke en debatt. I en debatt vil du vinne. I en filosofisk samtale vil du finne ut noe, og da er det en gave å få høre at man tar feil. Hvis noen kommer med et bedre argument, kan du skifte mening. Det er ikke å tape.`,
    { f: rollering(), t: "Seks roller i en samtale. Bytt roller underveis, så alle får prøve." },
    { les: "Fra samtalen på haugen", av: "Skrevet ned av Brage, som hadde skriverollen", tekst: `**Eivor:** Må man alltid levere tilbake det man finner?

**Jorid:** Ja. Alltid.

**Hawra:** Også hvis du finner en kniv, og eieren er sint og roper?

**Jorid:** … Nei. Ikke da. Man må levere det, men ikke hvis noen kan bli skadet.

**Wiktor:** Det Jorid sier, er altså at regelen gjelder, men at liv er viktigere. Er det riktig?

**Jorid:** Ja. Det var bedre enn slik jeg sa det.

**Vy:** Hva hvis eieren er død?

*Det ble stille en stund.*

**Hallvard:** Da er det noen andre som vet hva den betydde.` },
    `Se på hva som skjedde. Jorid startet med en regel. Hawra kom med et moteksempel. Jorid gjorde regelen *bedre* i stedet for å kaste den. Wiktor gjentok det hun hadde sagt, så alle visste at de snakket om det samme. Vy flyttet spørsmålet et sted ingen hadde tenkt på.`,
    { tab: [["Slags spørsmål", "Eksempel", "Slik finner du svaret"], ["Fakta", "Når ble Frostatingsloven skrevet?", "Slå opp, mål eller tell."], ["Smak", "Er kvikklunsj best?", "Kjenn etter. Alle kan svare ulikt."], ["Filosofi", "Kan en gammel lov være klokere enn en ny?", "Tenk, begrunn og prøv svaret mot andres."]] },
    { regel: "- Si *hvorfor* du mener noe.\n- Spør hvis du ikke forstår.\n- Vær uenig med tanken, ikke med mennesket.\n- La stillhet være lov.\n- Det er lov å si «jeg vet ikke ennå».", navn: "Regler på haugen" },
    { snakk: "Velg ett av spørsmålene, og bruk rollene i figuren i ti minutter.\n\na) Må man alltid levere tilbake det man finner?\n\nb) Kan man angre på noe man ikke gjorde?\n\nc) Hvis alle om bord på et skip blir byttet ut én etter én, er det da fortsatt det samme mannskapet?", navn: "Hold ting" }
  ], oppg: [
    { grad: 1, sp: "Er dette et spørsmål om fakta, smak eller filosofi?\na) Hvor langt er det fra Frosta til Nidaros?\nb) Hva er en god venn?\nc) Er regn koselig?", svar: "a) fakta b) filosofi c) smak" },
    { grad: 1, sp: "Hva er forskjellen på en debatt og en filosofisk samtale?", linjer: 2, svar: "I en debatt vil du vinne. I en filosofisk samtale vil dere finne ut noe sammen." },
    { grad: 2, sp: "Skriv ett eksempel på noe som er lov, men som du synes er galt. Skriv også hvorfor.", linjer: 3, svar: "Eksempel: Det er lov å ikke invitere én eneste i klassen til bursdagen sin, men jeg synes det er galt, for den som blir utenfor, får vite det og blir lei seg." },
    { grad: 3, sp: "Finn i samtalen på haugen:\na) et moteksempel\nb) en som gjentar det en annen sa\nc) en som gjør regelen sin bedre", linjer: 3, svar: "a) Hawra spør om kniven og eieren som er sint. b) Wiktor sier igjen det Jorid mente. c) Jorid sier at man må levere det, men ikke hvis noen kan bli skadet." },
    { grad: 4, sp: "Hallvard sier: «Da er det noen andre som vet hva den betydde.» Hva mener han, tror du? Er du enig?", linjer: 4, svar: "Eksempel: Når noen dør, kan familie og venner fortsatt vite hvorfor en ting var viktig. Da bør man spørre dem. Jeg er enig, men noen ganger vet ingen det, og da må vi bestemme selv så godt vi kan." },
    { grad: 5, sp: "«Med lov skal landet bygges.» Skriv én lov du ville lagd for et helt nytt land. Prøv den: Finnes det et tilfelle der loven din ville gjort noe galt? Gjør den bedre.", linjer: 6, svar: "Eksempel: Min lov er: «Alle skal si sannheten.» Men hvis noen spør hvor en venn gjemmer seg fordi de vil skade ham, gjør loven noe galt. Bedre: «Alle skal si sannheten, men ingen må fortelle noe som kan føre til at andre blir skadet.»" }
  ] }
], sam: [
  "En slutning har premisser og en konklusjon. Den er gyldig når konklusjonen må være sann hvis premissene er det. Ett moteksempel kan vise at den ikke er det.",
  "Personangrep, stråmann, falskt valg, sirkelargument og glidning er tankefeil.",
  "Sokrates spurte, Aristoteles ville at vi øver på dyder, og Konfucius la vekt på respekt i hverdagen.",
  "Kant så på regelen, Mill på følgene, og Næss mente at også naturen har egenverdi.",
  "I en filosofisk samtale tenker vi sammen. Da er det lov å skifte mening."
], samf: dagslutt(7, "33 → 21 km", ["Beviset mitt holdt ikke. (Moteksempel: postkassa.)", "Damen gikk på leden. Mer vet vi ikke.", "Ingen har ringt.", "Nytt spørsmål: Er det i det hele tatt vår sak", "å bestemme hvor steinen skal ligge?"]) };
return [kap7]; }];
}
