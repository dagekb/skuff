/* Naturfag 8, kapittel 6: energi og krefter. Klar sikt torsdag 11. mars 2027. Garnet er borte.
   Platene i forskipet er bøyd ut og kjelen er hel: mine, grunnstøting og kjeleksplosjon faller. Igjen står lasten.
   Tallene: 8 t kull i døgnet = 333 kg i timen, 28 MJ/kg. Trykket på 38 m er 3,8 bar fra vannet og 1 bar fra lufta. */
{
const { S, SJO, DYP, BLEK, RUST, KALK, GUL, GRONN, ROD, BLA, GRA, BUNN, KULL, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, flytkort, diagram, vrakplan, skrog, rovtegn } = BOKER["natur-8"].v;

/* ---------- Krefter på ROV-en ---------- */
const rovkrefter = () => fig(640, 330, R(0, 0, 640, 330, "#cfe5ee", 6, 0) + rovtegn(320, 172, 1.05) + pil(320, 96, 320, 14, BLA, 6) + pil(320, 238, 320, 318, ROD, 6) + pil(424, 176, 520, 176, GRONN, 6) + pil(226, 176, 130, 176, "#b06a10", 6) + TX(338, 32, "oppdrift 800 N", { s: 20, a: "start", f: "#1f5590" }) + TX(338, 312, "tyngde 800 N", { s: 20, a: "start", f: "#a02a1c" }) + TX(576, 160, "framdrift", { s: 20, f: "#25633a" }) + TX(576, 186, "120 N", { s: 20, f: "#25633a" }) + TX(66, 160, "motstand", { s: 20, f: "#8a5210" }) + TX(66, 186, "120 N", { s: 20, f: "#8a5210" }), "ROV-en med fire krefter. Oppdriften på 800 newton peker opp, tyngden på 800 newton ned, framdriften på 120 newton framover og motstanden på 120 newton bakover", 580);
/* ---------- Trykk utenfra og innenfra ---------- */
const smell = (x, y, s) => G(x, y, s, P(seri(12, i => { const a = i * Math.PI / 6 - .2, r = i % 2 ? 13 : 30; return `${i ? "L" : "M"}${rd(r * Math.cos(a))} ${rd(r * Math.sin(a))}`; }) + "Z", "#f6b53c", 2));
const skrogsnitt = () => { const U = (x, venstre) => P(`M${x - 88} 30V150C${x - 88} 196 ${x - 50} 214 ${x} 214C${x + 50} 214 ${x + 88} 196 ${x + 88} 150V30`, "#efe6d6", 0) + strek(venstre ? `M${x - 88} 30V92M${x - 82} 178C${x - 66} 204 ${x - 40} 214 ${x} 214C${x + 50} 214 ${x + 88} 196 ${x + 88} 150V30` : `M${x - 88} 30V92M${x - 82} 178C${x - 66} 204 ${x - 40} 214 ${x} 214C${x + 50} 214 ${x + 88} 196 ${x + 88} 150V30`, S, 7) + strek(`M${x - 96} 30H${x + 96}`, S, 6);
  return fig(640, 292, R(0, 0, 640, 246, "#b9d8e6", 6, 0) + U(170, true) + strek("M82 92C94 96 116 104 126 118M88 178C96 168 112 158 128 156", RUST, 8) + smell(36, 136, 1) + pil(66, 130, 104, 130, ROD, 4) + pil(66, 146, 104, 146, ROD, 4) + U(490, false) + strek("M402 92C390 96 368 98 356 88M408 178C398 184 378 190 362 186", RUST, 8) + smell(490, 136, 1) + [[454, 128, 416, 122], [454, 146, 416, 150], [526, 136, 560, 136], [490, 98, 490, 62], [490, 172, 490, 200]].map(([a, b, c, d]) => pil(a, b, c, d, ROD, 4)).join("") + TX(170, 274, "eksplosjon utenfor", { s: 20 }) + TX(490, 274, "eksplosjon inni", { s: 20 }), "To skipsskrog sett forfra i tverrsnitt. Til venstre er eksplosjonen utenfor, og platene er bøyd inn. Til høyre er den inni, og platene er bøyd ut", 580); };
/* ---------- Tørrdrakten ---------- */
const formler = () => { const l = [["arbeid", "energi = kraft · strekning", "J = N · m"], ["varme", "energi = m · c · temperaturendring", "J"], ["2. lov", "kraft = masse · akselerasjon", "N"], ["tyngde", "tyngde = masse · 10 N/kg", "N"], ["fart", "fart = strekning : tid", "m/s"], ["trykk", "trykk = kraft : areal", "Pa = N/m²"]]; return fig(640, 6 * 42 + 38, TX(10, 22, "Formel for", { s: 18, a: "start" }) + TX(630, 22, "enhet", { s: 18, a: "end" }) + l.map(([n, t, e], i) => R(0, 36 + i * 42, 640, 38, i % 2 ? "#ffffff" : "#e9f1ea", 4, 0) + TX(10, 61 + i * 42, n, { s: 18, a: "start" }) + TX(118, 61 + i * 42, t, { s: 19, a: "start", v: 500 }) + TX(630, 61 + i * 42, e, { s: 18, a: "end", v: 500 })).join(""), "Seks formler fra kapitlet med enheter", 560); };
const drakt = () => fig(640, 258, G(0, 46, 1, R(0, 0, 200, 190, "#6ea9c4", 0, 0) + R(200, 0, 26, 190, "#2f3640", 0, 1.6) + R(226, 0, 190, 190, "#f4ecd8", 0, 0) + seri(60, i => { const x = 236 + (i * 37) % 170, y = 8 + (i * 53) % 172; return strek(`M${x} ${y}c8 -10 18 4 10 10s-14 4 -8 -4`, "#c9b382", 2); }) + R(416, 0, 224, 190, "#efc0a4", 0, 1.6) + TX(100, 86, "sjøvann", { s: 20, f: "#fff" }) + TX(100, 114, "5 °C", { s: 22, f: "#fff", v: 700 }) + TX(321, 86, "ull og luft\nsom står stille", { s: 19, halo: "#f4ecd8" }) + TX(528, 86, "huden", { s: 20 }) + TX(528, 114, "33 °C", { s: 22, v: 700 }) + pil(470, 142, 180, 142, ROD, 5) + TX(321, 174, "varmen går denne veien", { s: 18, f: "#a02a1c", halo: "#f4ecd8" }) + strek("M213 -6v-12", S, 2) + TX(213, -26, "tett drakt", { s: 18 })), "Tverrsnitt av en tørrdrakt: sjøvann på 5 grader, tett drakt, ull med luft som står stille, og hud på 33 grader. En pil viser varme fra huden ut mot vannet", 580);
const kopper = () => diagram({ b: 540, h: 290, x: [0, 30, 5], y: [0, 80, 20], xn: "tid (minutter)", yn: "temperatur (°C)", serier: [{ p: [[0, 80], [5, 71], [10, 64], [15, 58], [20, 53], [25, 49], [30, 45]], f: BLA, navn: "uten ull", sted: [22, 40] }, { p: [[0, 80], [5, 76.5], [10, 73], [15, 70], [20, 67], [25, 64.5], [30, 62]], f: ROD, navn: "med ullsokk", sted: [22, 74] }], alt: "Koppen uten ull går fra 80 til 45 grader på en halv time. Koppen med ullsokk går fra 80 til 62", maks: 500 });
/* ---------- Energi ---------- */
const lagring = () => { const l = [["hydrogen", 120], ["bensin", 43], ["kull", 28], ["batteri", .7], ["vann, 100 m opp", .001]]; return fig(640, 222, l.map(([n, v], i) => { const y = 8 + i * 42; return TX(166, y + 21, n, { s: 19, a: "end" }) + R(176, y, Math.max(v * 2.9, 2), 30, ["#8fc3dc", "#e2a11e", "#4b4f58", "#4f9a63", "#3d84a8"][i], 2, 1.6) + TX(176 + Math.max(v * 2.9, 2) + 10, y + 21, `${tall(v)} MJ`, { s: 19, a: "start" }); }).join(""), "Energi per kilogram: hydrogen 120, bensin 43, kull 28, batteri 0,7 og vann i et magasin 100 meter oppe 0,001 megajoule", 580); };
const sprett = () => fig(600, 262, strek("M10 224H590", S, 4) + strek("M60 24C60 120 60 160 60 212C96 40 156 40 190 212C216 106 262 106 288 212C308 148 344 148 364 212C380 172 406 172 422 212", GRA, 2.2, 'stroke-dasharray="6 6"') + [[60, 24, "100 cm"], [125, 83, "60 cm"], [239, 133, "36 cm"], [336, 164, "22 cm"]].map(([x, y, t], i) => C(x, y, 12, "#d9623d") + TX(x + 20, y - (i ? 12 : -6), t, { s: 19, a: "start" })).join("") + TX(300, 252, "hvert sprett når 60 % av høyden før", { s: 18, v: 500 }), "En ball slippes fra 100 centimeter. Den spretter opp til 60, så 36 og så 22 centimeter", 540);
/* ---------- Fart og stopp ---------- */
const stopp = () => { const l = [[30, 8.3, 4.4], [50, 13.9, 12.3], [80, 22.2, 31.5], [100, 27.8, 49.1]]; return fig(640, 212, l.map(([v, a, b], i) => { const y = 6 + i * 44, k = 5.3; return TX(88, y + 22, v + " km/t", { s: 19, a: "end" }) + R(98, y, a * k, 32, "#f0c25a", 0, 1.6) + R(98 + a * k, y, b * k, 32, "#d9623d", 0, 1.6) + TX(98 + (a + b) * k + 8, y + 22, Math.round(a + b) + " m", { s: 19, a: "start" }); }).join("") + R(98, 186, 18, 18, "#f0c25a", 0, 1.6) + TX(124, 201, "reaksjonslengde", { s: 18, a: "start", v: 500 }) + R(300, 186, 18, 18, "#d9623d", 0, 1.6) + TX(326, 201, "bremselengde", { s: 18, a: "start", v: 500 }), "Stopplengden på tørr asfalt: 13 meter i 30, 26 meter i 50, 54 meter i 80 og 77 meter i 100 kilometer i timen", 580); };
const dykkgraf = () => diagram({ b: 560, h: 290, x: [0, 10, 1], y: [0, 40, 10], ned: true, xn: "tid (minutter)", yn: "dybde (m)", serier: [{ p: [[0, 0], [2, 30], [3, 30], [4, 38], [8, 38], [10, 10]], f: BLA, glatt: false }], ekstra: (X, Y) => [["A", 1, 15, 18], ["B", 2.5, 30, 0], ["C", 3.5, 34, 16], ["D", 6, 38, 0], ["E", 9, 24, 18]].map(([t, x, y, d]) => TX(X(x) + d, Y(y) - 9, t, { s: 19, v: 700, halo: "#fff" })).join(""), alt: "Dybden mot tiden. A: fra 0 til 30 meter på to minutter. B: stille på 30 meter i ett minutt. C: ned til 38 meter på ett minutt. D: stille på 38 i fire minutter. E: opp til 10 meter på to minutter", maks: 520 });

BOKER["natur-8"].mer = [...(BOKER["natur-8"].mer || []), () => [
/* ==================== 6 ENERGI OG KREFTER ==================== */
{ navn: "Energi og krefter", f: rovkrefter(),
  laer: ["følge energien fra form til form og bruke loven om energibevaring", "forklare hva energikvalitet og virkningsgrad er", "beskrive måter å lagre og transportere energi på", "skille varme fra temperatur, og forklare de tre måtene varme sprer seg på", "tegne krefter og bruke Newtons tre lover", "regne med fart, tyngde og trykk"],
  inn: [
    `En lykt med parafin gir en flamme på størrelse med en tommel. På ett sekund gir den fra seg så lite energi at du ikke ville merket det i en kopp te. Likevel fikk et skip på 48 meter lukelemmene slått til værs i samme øyeblikk som en lykt kom nær.

Lykta kan ikke ha *gjort* skaden. Den kan ha *startet* den. Resten av energien må ha ligget der fra før, i en eller annen form.

Dette kapitlet handler om å føre regnskap med energi, og om hva krefter gjør med ting. Når vannet klarner i mars, er det akkurat det elevene får bruk for. For krefter etterlater seg spor. En plate som er bøyd, sier hvilken vei den ble dyttet, også etter 108 år.`
  ],
  del: [
  { navn: "Energiens regnskap", ferd: ["nf8-energi"], km: "KM13864", antall: [1, 1, 1, 1, 1], inn: [
    `**Energi** er det som gjør at noe kan skje. Noe kan flytte seg, bli varmere, lyse eller lage lyd. Vi måler energi i **joule** (J). Du bruker omtrent 1 joule når du løfter et lite eple én meter.`,
    { regel: "**energi = kraft · strekning**\n\n1 J = 1 N · 1 m\n\nStørre enheter: 1 kJ = 1000 J, og 1 MJ = 1 000 000 J. På strømregningen står det kWh. 1 kWh = 3,6 MJ.", navn: "Joule" },
    { f: F.bilde("energiformer", { navn: true, anim: false }), stor: true },
    `Noen av formene er *lagret* energi: kjemisk energi i mat og drivstoff, stillingsenergi i noe som er løftet, elastisk energi i en spent fjær. De ligger klare. Andre viser seg når noe skjer: bevegelse, stråling, lyd.

### Loven om energibevaring

Energi kan ikke lages, og den kan ikke bli borte. Den går bare over fra én form til en annen, eller fra en ting til en annen. Dette er en av de best prøvde lovene vi har.

Vi viser det med en **energikjede**. Slik gikk den på «Hauktind»:`,
    { f: flytkort([["kull\nkjemisk", "#c9ccd2"], ["damp\ntermisk", "#f3bfae"], ["stempel\nbevegelse", "#f8dfae"], ["propell\nbevegelse", "#c9dff2"]], { s: 19 }), stor: true },
    `Kullet hadde energien fra sola, fanget av planter for millioner av år siden. Så kjeden begynner egentlig lenge før skipet.

### Kvalitet og virkningsgrad

Hvis energien alltid er bevart, hvorfor må vi da spare på den? Fordi den blir *dårligere*. I hvert ledd går noe over til varme som sprer seg i omgivelsene. Den varmen er der fortsatt, men den er så tynt fordelt at vi ikke får den til å gjøre noe nyttig. Vi sier at energien har lavere **energikvalitet**.`,
    { f: F.bilde("energikvalitet", { navn: true, anim: false }), stor: true },
    `Elektrisk energi har høy kvalitet, for den kan bli til nesten hva som helst. Fjorden inneholder enormt mye termisk energi, men du kan ikke lade telefonen med den.`,
    { regel: "**virkningsgrad = nyttig energi : energi inn**\n\nSvaret skrives gjerne som prosent. Det kan aldri bli over 100 %.", navn: "Virkningsgrad" },
    { eks: "«Hauktind» brente 333 kg kull i timen. Hvert kilo gir 28 MJ. Maskinen leverte omtrent 900 MJ i timen til propellen. Hva var virkningsgraden?", los: ["**Energi inn:** 333 · 28 MJ = 9324 MJ.", "**Nyttig energi:** 900 MJ.", "**Virkningsgrad:** 900 : 9324 = 0,097, altså omtrent 10 %.", "**Resten:** Rundt 90 % gikk ut som varme gjennom pipa, i kjølevannet og i maskinrommet. Slik var det med dampmaskiner. En moderne skipsmotor kommer opp mot 50 %."] },
    { f: F.sankey({ inn: ["kull", 100], ut: [["til propellen", 10, true], ["varme", 90]] }), t: "Bredden på pilene viser hvor mye energi som går hver vei." },
    `En glødepære hadde en virkningsgrad på rundt 5 %. En LED-pære gir like mye lys for en brøkdel av energien. Det betyr ikke at den *bruker opp* mindre. Den *sprer* mindre.`,
    { gjor: "**Du trenger:** en ball som spretter, meterstokk eller målebånd, mobilkamera, hardt gulv.\n\n1. Slipp ballen fra 100 cm. Film med målebåndet i bildet, og les av hvor høyt den spretter.\n2. Gjør det fem ganger, og ta gjennomsnittet.\n3. Slipp fra den høyden du fant, og mål på nytt. Fortsett tre ganger.\n4. Regn ut hvor mange prosent av høyden som er igjen etter hvert sprett.\n\n**Det du ser:** Prosenten er nesten den samme hver gang.\n\n**Forklaringen:** Stillingsenergien er tyngde ganger høyde. Halvert høyde betyr halvert energi. Resten er blitt til varme i ball og gulv, og litt til lyd. Kjenn på en squashball etter ti minutters spill.", navn: "Forsøk: Hvor mye er igjen?" },
    { f: sprett() },
    `### Lagre og flytte

Strøm må brukes i det øyeblikket den blir laget. Skal du ha den senere, må energien gjøres om til en form som kan ligge:

- **Vannmagasin:** stillingsenergi. Det kan holde i måneder, og slipper du vannet ned, kommer det meste ut igjen som strøm.
- **Batteri:** kjemisk energi. Lett å bruke, men tungt for hvor lite det rommer.
- **Drivstoff:** kjemisk energi. Svært mye per kilo. Bensin, kull og ved gir karbondioksid når de brenner. Hydrogen gir bare vann, men må lages først, og det koster energi.
- **Varmt vann:** termisk energi. Enkelt, men lav kvalitet.`,
    { f: lagring(), stor: true, t: "Energi per kilogram, omtrentlige tall. For drivstoffene er oksygenet fra lufta ikke regnet med." },
    `Se på vannet nederst. Ett kilo hundre meter opp i fjellet er nesten ingenting. Derfor må det mye vann til. Et magasin med flere hundre millioner tonn rommer likevel mer energi enn noe batteri som er bygd.

Energi må også **transporteres**: som strøm i ledninger, som drivstoff på skip, som varmt vann i rør til fjernvarme. Hver gang går noe tapt på veien. I kraftlinjer bruker vi svært høy spenning, for da blir det mindre varme i ledningene.`,
    { tenk: "En nettside selger en motor som «lager mer strøm enn den bruker» når den først er i gang. Hvilket spørsmål vil du stille først?", svar: "Hvor kommer energien fra? Hvis den ikke blir tilført utenfra, bryter motoren med loven om energibevaring. Et nyttig prøvespørsmål er: Kan strømmen den lager, drive motoren selv, med støpselet ute? Ingen har noen gang fått til det." }
  ], oppg: [
    { grad: 1, sp: "Skriv energiformen.\n\na) en strikk som er strukket\n\nb) en vedkubbe\n\nc) vannet i et magasin\n\nd) lyset fra sola", svar: "a) elastisk b) kjemisk c) stillingsenergi d) stråling" },
    { grad: 2, sp: "Tegn eller skriv energikjeden når du lader en telefon med strøm fra et vannkraftverk og hører på musikk.", svar: "Stillingsenergi i magasinet → bevegelsesenergi i vannet og turbinen → elektrisk energi → kjemisk energi i batteriet → elektrisk energi → lyd (og varme i alle leddene)." },
    { grad: 3, sp: "Idris løfter en prøvekasse på 25 kg fra dekket og opp på et bord som er 0,8 m høyt.\n\na) Hvor stor er tyngden? Bruk 10 N per kilogram.\n\nb) Hvor mye energi får kassa?", svar: "a) 25 · 10 N = 250 N b) 250 N · 0,8 m = 200 J" },
    { grad: 4, sp: "En elbil bruker 0,18 kWh på en kilometer. En bensinbil bruker 0,7 dL bensin på samme strekning, og 1 dL inneholder 0,9 kWh. Hvor mye energi bruker hver av dem på 100 km, og hvorfor er forskjellen så stor?", svar: "Elbilen: 0,18 · 100 = 18 kWh. Bensinbilen: 0,7 · 100 = 70 dL, og 70 · 0,9 = 63 kWh. Bensinmotoren gjør det meste av energien om til varme, mens elmotoren har høy virkningsgrad. (Regnestykket tar ikke med energien som gikk til å lage strømmen eller bensinen.)" },
    { grad: 4, sp: "Figuren viser at bensin har omtrent 60 ganger så mye energi per kilo som et batteri. Likevel trenger ikke en elbil et batteri som veier 60 ganger så mye som bensinen. Gi to grunner.", svar: "Elmotoren har mye høyere virkningsgrad og trenger mindre energi for samme strekning. Elbilen kan også ta igjen noe av bevegelsesenergien når den bremser. Mange elbiler har dessuten kortere rekkevidde. Batteriet er likevel mye tyngre enn en full bensintank." },
    { grad: 5, sp: "En familie varmer huset med en panelovn på 1000 W. Naboen sier: «Panelovnen har 100 % virkningsgrad. Bedre kan det ikke bli.» En varmepumpe gir likevel tre ganger så mye varme for samme strøm. Forklar hvordan det er mulig uten å bryte loven om energibevaring, og bruk ordet energikvalitet.", svar: "Panelovnen gjør all strømmen om til varme, så naboen har rett i tallet. Varmepumpa lager ikke varmen av strømmen. Den bruker strømmen til å *flytte* termisk energi fra uteluft inn i huset. Én del strøm og to deler varme utenfra gir tre deler varme inne. Energien er bevart. Strøm har høy kvalitet, og det er sløsing å gjøre den rett om til lunken luft når den kan brukes til å hente mer." }
  ] },

  { navn: "Varme som flytter seg", ferd: ["nf8-varme"], km: "KM13864", antall: [1, 1, 1, 1, 1], inn: [
    `De to dykkerne som tok garnet i mars, var nede i tjue minutter i vann på 5 °C. Uten drakt ville de fort blitt farlig nedkjølt. I *luft* på 5 °C kunne de gått tur i genser. Temperaturen er den samme. Hva er det vannet gjør?

### To ord som ikke betyr det samme

**Temperatur** forteller hvor mye partiklene beveger seg i gjennomsnitt. **Varme** er energi som *flytter seg* fra noe med høy temperatur til noe med lavere.

En gnist fra et stjerneskudd kan ha over 1000 °C, men den er så liten at den nesten ikke har energi å gi fra seg. Et badekar på 40 °C har lavere temperatur, men kan varme deg i en time.`,
    { regel: "Varme går av seg selv alltid fra høyere til lavere temperatur. Det stopper når temperaturen er den samme.\n\nDet finnes ikke «kulde» som kommer inn. Det er varme som går ut.", navn: "Retningen" },
    `Laveste mulige temperatur er −273 °C. Der er bevegelsen til partiklene så liten som den kan bli. Forskere bruker ofte **kelvin**, som begynner der: 0 °C er 273 K.

### Tre måter å reise på

**Varmeledning:** Partikler som svinger fort, dytter på naboene. Energien går videre, men partiklene blir der de er. Metaller leder godt. Luft leder dårlig, fordi partiklene er langt fra hverandre.

**Konveksjon:** Varm luft eller varmt vann utvider seg, får lavere massetetthet og stiger. Kaldt synker og tar plassen. Her flytter *stoffet* seg og tar energien med.

**Varmestråling:** Alle varme ting sender ut stråling. Den trenger ikke noe stoff. Slik kommer varmen fra sola gjennom tomt rom.`,
    { rad: [{ f: F.bilde("varmeledning", { anim: false }), t: "Ledning: voksen slipper først nærmest flammen" }, { f: F.bilde("konveksjon", { anim: false }), t: "Konveksjon: varmt vann stiger, kaldt synker" }] },
    `Vann leder varme omtrent 25 ganger så godt som luft som står stille. I tillegg fører strømmen hele tiden bort det vannet du har varmet. Derfor blir du kald så mye fortere i sjøen enn i lufta.

En **tørrdrakt** er tett. Inni har dykkeren ull, og mellom fibrene står lufta stille.`,
    { f: drakt(), stor: true },
    { feil: "«Ull varmer.»", rett: "Ull lager ingen varme. Den holder på luft som står stille, og bremser varmen på vei *ut*. Legg en ullsokk rundt en isbit, og den smelter saktere enn naboen uten." },
    `Sennegress i skaller, som samene har brukt i uminnelige tider, virker på samme måte. Gresset holder på lufta og tar opp fukt. Dun, isopor og hulrommet mellom to vindusglass er varianter av samme idé.

Termosen stopper alle tre måtene på en gang:`,
    { f: F.bilde("termos", { navn: true, anim: false, maks: 330 }) },
    { gjor: "**Du trenger:** to like kopper, varmt vann fra springen, to termometre, en ullsokk, lokk av papp, klokke.\n\n1. Trekk ullsokken utenpå den ene koppen.\n2. Hell like mye vann i hver. Bruk vann på høyst 60 °C, så du ikke skålder deg.\n3. Legg på lokk, og mål hvert femte minutt i en halv time.\n4. Tegn begge kurvene i samme diagram.\n\n**Tenk over:** Hva er den uavhengige variabelen? Hvorfor må lokkene være like? Hvorfor er kurvene brattest i starten?\n\n**Sikkerhet:** Varmt vann skålder. Kommer det på huden, kjøl med rennende, lunkent vann i 20 minutter.", navn: "Forsøk: Hvem holder lengst?" },
    { f: kopper(), t: "Målinger fra ei gruppe som brukte vann på 80 °C sammen med læreren." },
    `Kurvene er brattest i starten fordi *forskjellen* til rommet er størst da. Jo nærmere romtemperatur, jo saktere går det.

### Hvor mye skal til?

Ulike stoffer trenger ulik mengde energi for å bli varmere. Det heter **varmekapasitet**.`,
    { regel: "**varme = masse · varmekapasitet · temperaturendring**\n\nVann: 4180 J for å varme 1 kg med 1 °C. Jern: 450 J.", navn: "Å regne med varme" },
    { eks: "Hvor mye energi trengs for å varme 0,5 kg vann fra 20 °C til 80 °C? Hvor mye ville det trengtes for like mye jern?", los: ["**Temperaturendringen:** 80 − 20 = 60 °C.", "**Vann:** 0,5 · 4180 · 60 = 125 400 J, omtrent 125 kJ.", "**Jern:** 0,5 · 450 · 60 = 13 500 J, altså 13,5 kJ.", "**Sammenlign:** Vannet trenger over ni ganger så mye."] },
    `Det forklarer mer enn kaffekopper. Havet tar opp enorme mengder energi om sommeren og gir den fra seg hele vinteren. Derfor er havnene i Nord-Norge isfrie, mens det kan være 30 minusgrader på vidda noen mil unna.`
  ], oppg: [
    { grad: 1, sp: "Ledning, konveksjon eller stråling?\n\na) Du blir varm i ansiktet foran et bål.\n\nb) Skaftet på stekepanna blir varmt.\n\nc) Varm luft stiger over ovnen.", svar: "a) stråling b) ledning c) konveksjon" },
    { grad: 2, sp: "Gjør om.\n\na) 20 °C til kelvin\n\nb) 77 K til celsius (så kaldt er flytende nitrogen)", svar: "a) 293 K b) −196 °C" },
    { grad: 3, sp: "Et metallrekkverk og et trerekkverk har stått ute i −10 °C hele natta. Hvilket er kaldest, og hvilket *kjennes* kaldest? Forklar.", svar: "De har samme temperatur, −10 °C. Metallet kjennes kaldest fordi det leder varmen bort fra hånda mye fortere." },
    { grad: 4, sp: "200 g vann på 80 °C blandes med 300 g vann på 20 °C i en termos. Hvilken temperatur blir det? Tips: Det varme vannet gir fra seg like mye energi som det kalde tar imot.", svar: "Gjennomsnitt der massene teller med: (200 · 80 + 300 · 20) : 500 = (16 000 + 6000) : 500 = 44 °C. Kontroll: Det varme synker 36 °C: 200 · 36 = 7200. Det kalde stiger 24 °C: 300 · 24 = 7200." },
    { grad: 5, sp: "En gruppe undersøker hvilket stoff som isolerer best: ull, bobleplast eller aluminiumsfolie. De bruker tre ulike kopper, fyller dem til kanten og måler temperaturen én gang etter ti minutter. Finn minst tre svakheter, og skriv en bedre plan.", svar: "Svakheter: Koppene er ulike, så mengden vann og overflaten er ulik. Det er ingen kopp uten isolasjon som kontroll. De måler bare én gang og gjentar ikke. Det står ikke noe om lokk, starttemperatur eller tykkelsen på laget. Bedre: fire like kopper, én uten noe rundt, 200 mL vann med samme starttemperatur, like tykt lag, like lokk, måling hvert andre minutt i en halv time, og hele forsøket gjentatt tre ganger." },
    { grad: 5, sp: "Et varmesøkende kamera viser at vraket har samme temperatur som sjøen rundt, mens selen lyser opp. Forklar hvorfor, og hvorfor kameraet er nesten ubrukelig under vann, men virker godt i luft.", svar: "Vraket har ligget så lenge at temperaturen er blitt lik sjøens. Selen er et pattedyr og holder rundt 37 °C, så huden er litt varmere enn vannet. Vann slipper nesten ikke varmestråling gjennom. Den blir tatt opp i løpet av brøkdelen av en millimeter. I luft når strålingen fram til kameraet. (Bildet må altså være tatt når selen er oppe i lufta.)" }
  ] },

  { navn: "Krefter og bevegelse", ferd: ["nf8-krefter"], km: "KM13855", antall: [1, 1, 1, 1, 1], inn: [
    `ROV-en veier 80 kg på land. Når den svever foran vraket, er den helt i ro. Betyr det at ingen krefter virker på den?

En **kraft** er et dytt eller et drag. Den måles i **newton** (N) og tegnes som en pil. Lengden viser hvor stor kraften er, og retningen viser hvilken vei den virker.

Først i kapitlet ser du ROV-en når den kjører framover med jevn fart. Fire krefter virker på den, og de opphever hverandre to og to.

### Masse er ikke tyngde

**Masse** er hvor mye stoff det er, målt i kilogram. Den er den samme overalt. **Tyngde** er kraften jorda trekker med, målt i newton.`,
    { regel: "**tyngde = masse · 10 N/kg**\n\nMer nøyaktig er det 9,8 N/kg. På månen er det omtrent 1,6 N/kg.", navn: "Tyngde" },
    `### Newtons første lov: ingenting skjer av seg selv

I nesten to tusen år mente folk at en ting må dyttes for å *holde seg* i bevegelse. Slik ser det jo ut. Slutter du å skyve en stol, stopper den. Isaac Newton skrev i 1687 noe annet: Stolen stopper fordi en kraft *bremser* den, nemlig **friksjonen** mot gulvet.`,
    { regel: "**1. lov:** Er summen av kreftene null, står tingen stille eller fortsetter rett fram med samme fart.\n\n**2. lov:** Er summen ikke null, endrer farten seg.\nkraft = masse · akselerasjon, F = m · a\n\n**3. lov:** Dytter du på noe, dytter det like hardt tilbake på deg.", navn: "Newtons tre lover" },
    { f: F.bilde("newton1", { navn: true, anim: false }), stor: true, t: "En puck på glatt is, tatt med like lange mellomrom. Den flytter seg like langt hver gang." },
    `### Andre lov: hvor mye farten endrer seg

**Akselerasjon** er hvor mye farten endrer seg hvert sekund. Enheten er m/s², som leses «meter per sekund per sekund». Stor kraft gir stor akselerasjon. Stor masse gir liten.`,
    { eks: "ROV-en på 80 kg svever i ro. Henrik gir full kraft, 200 N. I starten er motstanden fra vannet nesten null. Hva er akselerasjonen? Hvorfor blir ikke farten større og større?", los: ["**Andre lov:** a = F : m = 200 N : 80 kg = 2,5 m/s².", "**Etter ett sekund** er farten i underkant av 2,5 m/s, *hvis* motstanden fortsatt er liten.", "**Men:** Motstanden øker raskt med farten. Når den også er blitt 200 N, er summen null.", "**Da gjelder første lov:** Farten er konstant. ROV-en har nådd toppfarten."] },
    `### Tredje lov: krefter kommer i par

Propellen skyver vann bakover. Vannet skyver propellen, og dermed ROV-en, framover. Uten noe å dytte på kommer du ingen vei. En rakett skyver gassen den selv sender ut.`,
    { feil: "«Hvis kreftene alltid er like store og motsatte, må de oppheve hverandre. Da kan jo ingenting bevege seg.»", rett: "Kraft og motkraft virker på *hver sin ting*. Den ene virker på vannet, den andre på ROV-en. Bare krefter som virker på *samme* ting, kan oppheve hverandre." },
    `### Fart`,
    { regel: "**fart = strekning : tid**\n\nFra m/s til km/t: gang med 3,6. Fra km/t til m/s: del på 3,6.", navn: "Fart" },
    { f: dykkgraf(), stor: true, t: "Et dykk med ROV-en. Dybden øker nedover." },
    { eks: "Finn farten på strekningene A, B og E i dykket.", los: ["**A:** 30 m på 2 min = 120 s. Fart: 30 m : 120 s = 0,25 m/s nedover.", "**B:** Dybden er den samme. Farten er null. Den vannrette streken betyr stillstand fordi grafen viser *dybde*, ikke fart.", "**E:** Fra 38 m til 10 m er 28 m på 120 s: 28 : 120 = 0,23 m/s oppover."] },
    `På land er det farten som avgjør om du rekker å stoppe. **Stopplengden** består av to deler: strekningen du kjører før foten er på bremsen, og strekningen mens bilen bremser.`,
    { f: stopp(), stor: true, t: "Tørr asfalt og ett sekunds reaksjonstid. På is kan bremselengden bli mange ganger så lang." },
    `Reaksjonslengden øker jevnt med farten. Bremselengden øker mye mer. Dobbel fart gir fire ganger så lang bremselengde, fordi bevegelsesenergien blir fire ganger så stor.

### Trykk

Samme kraft kan gjøre ulik skade. En skistav synker i snøen, en ski gjør det ikke. **Trykk** er kraft fordelt på areal.`,
    { regel: "**trykk = kraft : areal**\n\n1 N/m² = 1 pascal (Pa). 100 000 Pa = 1 bar, omtrent trykket fra lufta rundt deg.\n\nI sjøen øker trykket med 1 bar for hver tiende meter.", navn: "Trykk" },
    { eks: "Hvor stort er trykket på vraket, og hvor stor kraft er det på et kamerahus med en rund glassplate på 80 cm²?", los: ["**Fra vannet:** 38 m gir 3,8 bar. Med 1 bar fra lufta er det 4,8 bar til sammen.", "**Inni huset** er det luft med 1 bar. *Forskjellen* er 3,8 bar = 380 000 N/m².", "**Arealet:** 80 cm² = 0,008 m².", "**Kraften:** 380 000 N/m² · 0,008 m² = 3040 N.", "**Svar:** 4,8 bar, og en kraft på glasset som tyngden av 300 kg."] },
    { gjor: "**Du trenger:** ballong, sugerør, tynn snor (5 m), teip, meterstokk, klokke eller mobilkamera.\n\n1. Tre sugerøret på snora, og spenn den stramt mellom to stoler.\n2. Blås opp ballongen, hold igjen åpningen, og teip den fast under sugerøret.\n3. Slipp. Mål hvor langt den kommer, og hvor lang tid det tar.\n4. Gjenta med mer og mindre luft, tre ganger hver.\n5. Fest så to tikroninger under ballongen, og prøv igjen.\n\n**Forklaringen:** Ballongen skyver lufta bakover, og lufta skyver ballongen framover. Med mer masse blir akselerasjonen mindre av samme kraft.\n\n**Tenk over:** Hvilke av Newtons lover har du sett?", navn: "Forsøk: Ballong på snor" }
  ], oppg: [
    { grad: 1, sp: "En ryggsekk har massen 6 kg. Hvor stor er tyngden på jorda? Hvor stor er massen på månen?", svar: "60 N. Massen er fortsatt 6 kg." },
    { grad: 2, sp: "Ravna sykler 900 m på 3 minutter. Hva er farten i m/s og i km/t?", svar: "900 m : 180 s = 5 m/s. 5 · 3,6 = 18 km/t." },
    { grad: 3, sp: "En fallskjermhopper faller med konstant fart. Tyngden er 850 N. Hvor stor er luftmotstanden? Hvilken lov bruker du?", svar: "850 N. Når farten er konstant, er summen av kreftene null (Newtons første lov)." },
    { grad: 3, sp: "En handlevogn på 20 kg blir dyttet med 60 N. Friksjonen er 20 N. Hva blir akselerasjonen?", svar: "Summen er 60 N − 20 N = 40 N. a = 40 N : 20 kg = 2 m/s²." },
    { grad: 4, sp: "En elsparkesykkel kjører 20 km/t. Føreren ser på telefonen i 2 sekunder. Hvor langt kommer sykkelen på den tiden? Sammenlign med lengden på et klasserom.", svar: "20 : 3,6 = 5,6 m/s. 5,6 m/s · 2 s = 11 m. Det er lenger enn et vanlig klasserom på 8–10 m." },
    { grad: 4, sp: "Et søkk på 5 kg henger i ro i et tau under båten. Tegn kreftene på søkket, og forklar hvilke som er kraft og motkraft, og hvilke som er i balanse.", svar: "På søkket virker tyngden på 50 N nedover, og snordraget og oppdriften oppover. De er i balanse: snordrag + oppdrift = 50 N. Motkraften til snordraget er kraften søkket trekker i tauet med. Motkraften til tyngden er kraften søkket trekker på jorda med. Motkreftene virker på andre ting og hører ikke til på tegningen av søkket." },
    { grad: 5, sp: "En lukelem på 60 kg fløy til værs da det smalt. Tenk deg at den ble slått opp 5 m. Hvor mye energi trengtes det minst til det? Hvor kan energien ha kommet fra, når lykta til Moe ikke kunne gi så mye på et øyeblikk?", svar: "Tyngde: 600 N. Energi: 600 N · 5 m = 3000 J = 3 kJ. Lykta kan bare ha startet det. Energien må ha vært lagret, trolig som kjemisk energi i noe som reagerte svært fort, og blitt til bevegelsesenergi og varme på brøkdelen av et sekund." }
  ] },

  { navn: "Test deg selv", km: "KM13864 KM13855", inn: [
    `Fysikkoppgaver blir enklere når du tegner først. Tegn tingen, sett på piler for alle kreftene som virker *på den*, og skriv tall med enheter. Spør så: Er summen null? For energi tegner du kjeden, og sjekker at like mye går ut som inn. Glem aldri varmen.`,
    { eks: "Et akebrett med et barn har massen 40 kg. Det starter øverst i en bakke som er 6 m høy, og stopper på flata nedenfor. Forklar hva som skjer med energien, og regn ut hvor mye som er blitt til varme.", navn: "Mønstersvar: energi og krefter i samme oppgave", los: ["**Stillingsenergi øverst:** tyngde · høyde = 400 N · 6 m = 2400 J.", "**Nedover bakken** går den over til bevegelsesenergi. Noe blir til varme med en gang på grunn av friksjon.", "**På flata** er summen av kreftene ikke null: Friksjonen virker bakover, og farten synker.", "**Når akebrettet står stille,** er det verken bevegelsesenergi eller stillingsenergi igjen.", "**Svar:** Alle 2400 J er blitt til varme i snø, brett og luft. Snøen under er bitte litt varmere. Energien er bevart, men kvaliteten er lav."] },
    `### Saken: klar sikt

Torsdag 11. mars. Henrik lar ROV-en synke, og for første gang ser de hele forskipet samtidig. Vannet er så klart at masta står fram 25 meter unna.

Åpningen er større enn noen hadde trodd. Og det er ikke mulig å ta feil av kantene.`,
    { f: vrakplan(6, { ut: true }), stor: true, t: "Forskipet uten garn. Nummer 6 er dampkjelen." },
    `Platene er bøyd *ut*. Alle sammen, på begge sider og på dekket. Stål som er bøyd, husker hvilken vei kraften kom.`,
    { f: skrogsnitt(), stor: true },
    `En mine går av i vannet utenfor. Da blir platene slått *inn*. Her er det motsatt: Trykket kom innenfra, og det virket på alle vegger samtidig.

Så setter Henrik kursen mot sprekken midtskips. Lysene treffer noe rundt og stort. Dampkjelen. Den er kledd i rust og anemoner, men den er hel. Hver nagle sitter der den skal. En kjel som eksploderer, etterlater seg fliser.

Langs bunnen leter de etter en flenge fra et skjær. Det er ingen, og nærmeste grunne ligger over en kilometer unna.

Elevene går tilbake til tabellen fra september:`,
    { tab: [["Hypotese", "Måtte finne", "Fant"], ["Mine", "plater bøyd inn", "bøyd ut"], ["Grunn", "lang flenge", "ingen flenge"], ["Kjelen", "sprengt kjel", "hel kjel"], ["Lasten", "plater bøyd ut ved lasterommet", "akkurat det"]] },
    `«En mine, sa retten,» sier Kasper. Det blir stille på arbeidsbåten. Så tar Idris fram blokka.

Å stryke tre hypoteser gjør ikke den fjerde bevist. De mangler fortsatt et svar på det viktigste: *Hva* var det i lasten? De lager en liste over det stoffet må kunne, ut fra alt de har funnet:

- Det inneholder kalsium og karbon.
- Sammen med vann blir det til lesket kalk.
- Samtidig gir det en gass.
- Gassen lukter, og den brenner med lys og sotende flamme.
- Den kan eksplodere hvis den blandes med luft.
- Folk brukte det til å lage lys i gruver.

«Vi har en signalementsliste på noe vi ikke vet navnet på,» sier Thea.

Solveig er ikke helt fornøyd. «Dere glemmer noe. Vi vet fortsatt ikke at dette *er* «Hauktind». Lengden stemmer. Det gjør den for en del andre skip også.»`,
    { snakk: "Bruk listen. Hvilke av punktene er *observasjoner*, hvilke er *slutninger*, og hvilke bygger på hva vitner sa i 1919? Hvilket punkt er dere mest usikre på?", navn: "Snakk sammen: Hvor sikre er punktene?" }
  ], oppg: [
    { grad: 1, sp: "Hvorfor kan ikke virkningsgraden bli over 100 %?", svar: "Da ville det kommet mer energi ut enn inn. Energi kan ikke lages (loven om energibevaring)." },
    { grad: 2, sp: "En heis på 500 kg løftes 12 m. Hvor mye energi trengs minst?", svar: "Tyngde: 5000 N. 5000 N · 12 m = 60 000 J = 60 kJ." },
    { grad: 3, sp: "Hvilke observasjoner fra 11. mars fikk elevene til å stryke minehypotesen og kjelhypotesen?", svar: "Platene er bøyd ut, mens en mine utenfor ville bøyd dem inn. Dampkjelen er hel med alle naglene på plass, mens en eksplodert kjel ville vært i stykker." },
    { grad: 3, sp: "ROV-en på 80 kg kjører med jevn fart. Oppdriften er 800 N. Så mister den et lodd på 5 kg. Hva skjer, og hvorfor?", svar: "Tyngden blir 750 N, mens oppdriften er omtrent den samme (vi ser bort fra volumet av loddet). Summen er rundt 50 N oppover, og ROV-en begynner å stige." },
    { grad: 4, sp: "I 1919 var det *streng kulde* og stille. Hvorfor tror du vitnene la merke til at sjøen «kokte»? Kan den virkelig ha kokt? Bruk varmekapasitet og det du vet om bobler.", svar: "Nei, ikke hele sjøen. Vann har stor varmekapasitet, og det ville trengtes enorme mengder energi for å varme så mye sjøvann til 100 °C. Det ville også kjølt seg raskt i det kalde vannet rundt. Bobler kan ha en annen årsak: en gass som strømmet opp fra lasten. Det så ut som koking." },
    { grad: 4, sp: "Lykta til Moe ga omtrent 200 joule i sekundet. Eksplosjonen kan ha frigjort 500 millioner joule. Hvor lenge måtte lykta brent for å gi like mye energi? Hva forteller tallet?", svar: "500 000 000 : 200 = 2 500 000 sekunder, omtrent 29 døgn. Energien i eksplosjonen kan ikke ha kommet fra lykta. Den ga bare varmen som startet reaksjonen, og energien lå lagret som kjemisk energi." },
    { grad: 5, sp: "En kritiker skriver: «Platene kan ha blitt bøyd ut da skipet traff bunnen.» Hvordan kan elevene undersøke om det er en god innvending? Hva ville de ventet å finne i så fall?", svar: "Hvis støtet mot bunnen bøyde platene, burde skaden vært størst der skroget traff, altså nederst, og resten av skroget burde vist bulker og folder etter støtet. Platene på dekket og høyt på siden burde ikke vært bøyd ut. De kan også se på rustlaget i kantene, og sammenligne med bilder av vrak som har sunket uten eksplosjon. Vitnenes forklaring om braket *før* skipet sank, taler også mot innvendingen." },
    { grad: 5, sp: "Lag din egen fysikkoppgave om ROV-en der man må bruke både en av Newtons lover og energi eller trykk. Skriv fasit med alle stegene, og prøv den på en annen.", svar: "For eksempel: «ROV-en på 80 kg løfter en stein. Oppdriften er 800 N, og steinen har en tyngde i vann på 60 N. a) Hvor stor kraft må propellene gi oppover for at farten skal være konstant? b) Hvor mye energi går med til å løfte steinen 38 m?» Svar: a) 60 N, for da er summen null. b) 60 N · 38 m = 2280 J." }
  ] }
  ],
  samf: formler(),
  sam: ["Energi kan ikke lages eller bli borte. Den skifter form, og i hvert ledd går noe over til varme.", "Virkningsgrad = nyttig energi : energi inn.", "Energi kan lagres i magasiner, batterier, drivstoff og varmt vann, og fraktes i ledninger, rør og tanker.", "Varme er energi som flytter seg fra høy til lav temperatur, ved ledning, konveksjon eller stråling.", "Varme = masse · varmekapasitet · temperaturendring. Vann trenger 4180 J per kilogram og grad.", "Er summen av kreftene null, er farten konstant. Ellers er F = m · a. Krefter kommer i par og virker på hver sin ting.", "Tyngde = masse · 10 N/kg. Fart = strekning : tid. Trykk = kraft : areal.", "I sjøen øker trykket med 1 bar for hver tiende meter."]
}
]];
}
