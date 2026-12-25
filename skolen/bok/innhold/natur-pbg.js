/* Naturfag påbygging, kapittel 7: evolusjon og klima. Fyller inn f_i i Drakes likning (gjettet).
   Kilder: Lenskis forsøk (24. februar 1988, 82 000 generasjoner i 2025, MSU; Blount m.fl. 2008: sitrat etter ca. 31 500 generasjoner, og bare fryste prøver fra etter 20 000 gjorde det igjen); lakselus og emamektin (tatt i bruk 1999, redusert følsomhet i Norge fra 2007,
   ett opphav); Loki-arkene (Nature 2015 og 2023); Eunice Foote 1856; WMO (426,8 ppm og 1,43 °C i 2025, 1,47 ± 0,13 °C januar–september 2026); IPCC (3 °C per dobling, 2,5–4); Røst (Fayet m.fl. 2021: 1,41 mill. par i 1979, 274 000 i 2019);
   fjellrev (Miljødirektoratet 2025: 38 kull, 290–350 voksne, 521 utsatte); Karell m.fl. 2011; perm (81–94 % av artene i havet). Drift-kurvene er trukket med drift.py (seed 3). */
{
const DRIFT = {"10": [[50, 40, 25, 20, 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [50, 90, 80, 90, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100], [50, 30, 40, 20, 40, 50, 75, 100, 100, 100, 100, 100, 100, 100, 100, 100], [50, 20, 15, 5, 10, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]], "1000": [[50, 53, 53, 49, 47, 48, 50, 49, 49, 48, 48, 47, 47, 45, 45, 48], [50, 51, 51, 55, 56, 57, 59, 61, 63, 66, 62, 62, 59, 61, 61, 61], [50, 48, 50, 49, 51, 49, 48, 50, 47, 46, 43, 39, 36, 34, 31, 30], [50, 48, 48, 47, 47, 46, 46, 45, 45, 45, 44, 46, 44, 46, 44, 41]]};
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, IS, ISBLA, LILLA, HVIT, MORK, NATT, BRUN, SAND, HAV, FARGER, P, C, E, R, G, TX, strek, pil, fig, seri, terning, flytkort, diagram, soylediagram, likning } = BOKER["natur-pb"].v;
const kolber = () => { const k = (x, f) => P(`M${x - 11} 22V52L${x - 34} 104Q${x - 38} 116 ${x - 26} 116H${x + 26}Q${x + 38} 116 ${x + 34} 104L${x + 11} 52V22Z`, HVIT, 2.4) + P(`M${x - 23} 80H${x + 23}L${x + 32} 103Q${x + 35} 113 ${x + 25} 113H${x - 25}Q${x - 35} 113 ${x - 32} 103Z`, f, 0) + strek(`M${x - 15} 21H${x + 15}`, S, 4); let u = ""; for (let i = 0; i < 12; i++) { const r = i > 5 ? 1 : 0; u += `<g transform="translate(${58 + (i % 6) * 105} ${r * 126})">${k(0, i === 8 ? "#c9b98a" : "#f3edd8")}</g>`; } return fig(640, 256, u, "Tolv glasskolber i to rekker. Elleve har nesten klar væske. Én er grumsete", 580); };
const resist = () => diagram({ x: [0, 10, 2], y: [0, 100, 25], xn: "generasjon med behandling", yn: "motstandsdyktige lus (%)", b: 540, h: 280, L: 48, serier: [{ p: [[0, .1], [1, .4], [2, 2], [3, 8.4], [4, 29.1], [5, 64.9], [6, 89.3], [7, 97.4], [8, 99.4], [9, 99.9], [10, 100]], f: ROD, glatt: false }], maks: 540, alt: "Andelen motstandsdyktige lus er nesten null i tre generasjoner, stiger bratt fra fjerde til sjette og er nesten 100 prosent etter den åttende" });
const drift = N => diagram({ x: [0, 30, 10], y: [0, 100, 50], xn: "generasjoner", yn: "andel av allelet (%)", b: 540, h: 210, L: 48, serier: DRIFT[N].map((r, i) => ({ p: r.map((v, j) => [j * 2, v]), f: [BLA, ROD, GRONN, ORANSJE][i], punkt: false, glatt: false })), maks: 540, alt: N === 10 ? "Fire bestander med ti dyr. Andelen av et allel svinger kraftig, og i alle fire ender den på 0 eller 100 prosent" : "Fire bestander med tusen dyr. Andelen av allelet holder seg mellom 30 og 66 prosent i alle fire" });
const foote = () => { const syl = (x, f, t, grad) => E(x, 34, 40, 11, HVIT, 2.4) + P(`M${x - 40} 34V150A40 11 0 0 0 ${x + 40} 150V34`, f, 2.4) + strek(`M${x} 22V132`, "#9aa3ad", 7) + strek(`M${x} ${132 - grad}V132`, ROD, 5) + C(x, 134, 9, ROD, 2) + TX(x, 190, t, { s: 19 }); return fig(640, 220, `<g>${C(66, 66, 32, "#ffd257", 2.4)}${Array.from({ length: 8 }, (_, i) => { const v = i * Math.PI / 4; return strek(`M${rd(66 + 40 * Math.cos(v))} ${rd(66 + 40 * Math.sin(v))}L${rd(66 + 54 * Math.cos(v))} ${rd(66 + 54 * Math.sin(v))}`, "#d99a1c", 4); }).join("")}</g>` + syl(250, "#eef4fa", "vanlig luft", 50) + syl(470, "#eadfd2", "CO₂", 82) + TX(560, 72, "52 °C", { s: 20, a: "start", f: ROD }) + strek("M516 66H552", ROD, 2), "Sola skinner på to glassylindre med termometer i. I den med vanlig luft står termometeret lavere enn i den med karbondioksid, som viser 52 grader", 580); };
const tre = () => { const r = [["Venus", -43, 464, "#e6c27a"], ["jorda", -18, 15, "#6fa8dc"], ["Mars", -63, -63, "#d98262"]], X = v => 130 + (v + 100) / 600 * 480; return fig(640, 232, [-100, 0, 100, 200, 300, 400, 500].map(v => strek(`M${X(v)} 10V186`, v ? "#dfe4e9" : "#9aa7b3", v ? 1.6 : 2.4) + TX(X(v), 210, tall(v), { s: 17, v: 500 })).join("") + r.map(([n, a, b, f], i) => { const y = 38 + i * 58; return TX(118, y + 7, n, { s: 20, a: "end" }) + (b - a > 5 ? strek(`M${X(a)} ${y}H${X(b)}`, f, 14) : "") + C(X(a), y, 9, HVIT, 3) + C(X(b), y, b - a > 5 ? 9 : 5, ROD, b - a > 5 ? 2.4 : 0); }).join("") + TX(636, 230, "°C", { s: 17, a: "end", v: 500 }), "Temperatur uten luft og med luft for tre planeter. Venus går fra minus 43 til 464 grader. Jorda går fra minus 18 til 15. Mars er minus 63 begge deler", 600); };
const co2 = () => diagram({ x: [1960, 2025, 10], y: [300, 440, 20], xn: "år", yn: "CO₂ i lufta (ppm)", b: 550, h: 280, L: 48, xt: v => String(v), serier: [{ p: [[1960, 317], [1970, 326], [1980, 339], [1990, 354], [2000, 370], [2010, 390], [2020, 414], [2025, 427]], f: ROD, glatt: false }], maks: 560, alt: "CO2 i lufta: 317 ppm i 1960, 326 i 1970, 339 i 1980, 354 i 1990, 370 i 2000, 390 i 2010, 414 i 2020 og 427 i 2025. Kurven blir brattere" });
const ugler = () => diagram({ x: [1980, 2010, 10], y: [0, 60, 20], xn: "år", yn: "brune ugler (%)", b: 540, h: 230, L: 44, xt: v => String(v), serier: [{ p: [[1981, 30], [1986, 28], [1991, 32], [1996, 37], [2001, 42], [2006, 48]], f: BRUN, glatt: false }], maks: 520, alt: "Andelen brune kattugler i Finland: 30 prosent i 1981, 28 i 1986, 32 i 1991, 37 i 1996, 42 i 2001 og 48 i 2006" });

BOKER["natur-pb"].mer = [...(BOKER["natur-pb"].mer || []), () => [
{ navn: "Evolusjon og klima", f: F.bilde("geodogn", { navn: true }),
  laer: ["forklare evolusjon ved naturlig utvalg, og skille den fra tilfeldigheter", "si hva som støtter evolusjonsteorien", "forklare drivhuseffekten, og hvordan vi vet at oppvarmingen skyldes oss", "gjøre rede for tre måter en bestand kan svare på et nytt klima", "forklare hvorfor noe ved evolusjonen kan gjentas, og noe kanskje ikke"],
  inn: [
    `Pakk hele jordas historie inn i ett døgn. De første sikre sporene av liv kommer før klokka seks om morgenen. Så skjer det lite du ville lagt merke til. Klokka går, og havet er fullt av bakterier. Først etter klokka ni om kvelden kommer dyrene. Vi er her i de siste seks sekundene, og radioen har vi hatt i to og en halv *tusendel* av ett sekund.

Hadde noen lyttet mot jorda i dette døgnet, ville de hørt nøyaktig ingenting, nesten hele tida. Ikke fordi planeten var død, men fordi det den var full av, ikke hadde noe å sende med.

To spørsmål følger av det. Hva får livet til å forandre seg? Og hva er det som har holdt planeten beboelig så lenge at det rakk å skje?`
  ],
  del: [
  { navn: "Tolv flasker", ferd: ["nfp-evolusjon"], antall: [1, 1, 1, 1, 1], inn: [
    `Onsdag 24. februar 1988 fylte Richard Lenski tolv flasker med næring og slapp de samme bakteriene i alle sammen. Dagen etter flyttet han en hundredel av innholdet over i tolv nye flasker. Og dagen etter det. Forsøket går fortsatt. I 2025 hadde bakteriene formert seg i over 82 000 generasjoner, og det svarer til over halvannen million år hos mennesker.

Hver 500. generasjon ble noen av dem lagt i fryseren. De kan tines igjen. Lenski hadde altså noe ingen annen biolog har hatt: levende fossiler av hele historien.`,
    { f: kolber(), t: "Tolv like begynnelser. Etter omtrent 31 500 generasjoner ble én av flaskene grumsete." },
    `Bakteriene vokste stadig fortere, i alle tolv. Det er **evolusjon**: Arvelige egenskaper i en **bestand** endrer seg gjennom generasjoner. Ingen enkelt bakterie ble bedre. Det var sammensetningen av dem som endret seg.`,
    { regel: "**Naturlig utvalg** følger av tre ting vi kan se:\n\n1. Individene er **ulike**, og en del av forskjellene er arvelige.\n2. Det fødes flere enn det er mat og plass til.\n3. De som passer best til miljøet, får i snitt flere unger som vokser opp.\n\nDa blir allelene deres vanligere i neste generasjon.", navn: "Slik virker det" },
    `Det i miljøet som gjør at noen klarer seg bedre, kalles et **seleksjonspress**. Det kan være rovdyr, tørke eller en medisin.

**Mutasjonene** er tilfeldige. De kommer ikke fordi det er bruk for dem. **Utvalget** er *ikke* tilfeldig. Det er samspillet mellom de to som gir resultater som ser planlagte ut.

### Lusa som sluttet å dø

I 1999 fikk lakseoppdrettere et nytt middel mot lakselus. Det ble gitt i fôret og virket svært godt. Fra 2007 begynte det å svikte langs norskekysten.`,
    { f: F.kode(["andel = 0.001     # 1 av 1000 lus tåler middelet", "for gen in range(1, 9):", "    taaler = andel * 0.9", "    ikke = (1 - andel) * 0.2", "    andel = taaler / (taaler + ikke)", "    print(gen, round(100 * andel, 1))"], { ut: ["1 0.4", "2 2.0", "3 8.4", "4 29.1", "5 64.9", "6 89.3", "7 97.4", "8 99.4"] }), t: "En modell med oppdiktede tall: 90 % av dem som tåler middelet, overlever hver behandling, og 20 % av de andre. Linje 5 regner ut den nye andelen blant dem som er igjen." },
    { f: resist(), t: "De tre første generasjonene ser alt ut til å virke. Da er det alt for sent." },
    `Middelet *lagde* ikke motstandsdyktige lus. Det fjernet alle de andre. Genetiske undersøkelser tyder på at motstanden oppsto ett sted og spredte seg over hele Nord-Atlanteren på ti år, også til anlegg som aldri hadde brukt middelet.

Det samme skjer med antibiotika og bakterier, og med sprøytemidler og ugress. Den som jobber med dyr, planter eller syke, driver utvalg enten det er meningen eller ikke. Derfor bytter man mellom metoder, bruker full dose og bruker det bare når det trengs.

### Når flaks avgjør

Ikke alt skyldes utvalg. I små bestander kan alleler bli vanlige eller forsvinne ved en ren tilfeldighet. Det heter **genetisk drift**. En skogbrann skiller ikke mellom gode og dårlige gener.`,
    { f: drift(10), t: "Fire bestander med 10 dyr. I alle fire er det ene allelet borte før 30 generasjoner." },
    { f: drift(1000), t: "Fire bestander med 1000 dyr. Alle har begge allelene i behold." },
    `En bestand som en gang har vært svært liten, har gått gjennom en **flaskehals**. Mye av variasjonen er borte, og den kommer ikke tilbake med det samme selv om bestanden vokser.

### Når én art blir to

Deles en bestand, for eksempel av et hav eller en fjellkjede, lever de to gruppene under ulike forhold og får ulike mutasjoner. Til slutt kan de ikke få fruktbare unger sammen. Da er de to **arter**.`,
    { f: F.bilde("artsdanning", { navn: true }), t: "Én art blir to." },
    { tab: [["Bevis", "Hva vi ser"], ["fossiler", "Livet har endret seg, og eldre lag har andre arter enn yngre."], ["bygning", "Armen din, hvalluffen og flaggermusvingen har de samme knoklene."], ["DNA", "Nære slektninger har likest arvestoff."], ["direkte", "Tolv flasker, lakselus og antibiotika."]], t: "Fire uavhengige spor, slik det var fire for big bang." },
    `### Den grumsete flaska

I næringen i flaskene er det også et stoff som heter sitrat. Bakterier av denne arten kan ikke spise det når det er oksygen til stede. I én av tolv flasker lærte de det. Med en ny matkilde ble det mange flere av dem, og væsken ble grumsete.

Var det flaks? Forskerne tinte bakterier fra fryseren og lot dem utvikle seg på nytt fra ulike tidspunkter. De som var fryst før generasjon 20 000, klarte det aldri. De som var fryst senere, klarte det av og til igjen. Noe måtte altså ha skjedd *først*, noe som ikke syntes og ikke var til nytte, for at det skulle bli mulig.

Noe ved evolusjonen kan altså gjentas: Alle tolv ble raskere. Og noe henger på en kjede av hendelser som ikke måtte komme. Husk de to når vi kommer til leddet $f_i$.`,
    { feil: "Dyrene tilpasser seg fordi de trenger det.", rett: "Ingen kan bestille en mutasjon. Er det ikke variasjon å velge i, hjelper det ikke hvor stort behovet er. Si heller: De som tilfeldigvis passet best, fikk flest unger." }
  ], oppg: [
    { grad: 1, sp: "Hva er et seleksjonspress? Gi ett eksempel fra et yrke du kjenner.", svar: "Noe i miljøet som gjør at noen varianter får flere etterkommere enn andre. Eksempler: antibiotika på et sykehjem, rottegift på et lager, sprøytemidler i en åker, garn med en bestemt maskestørrelse i fiske." },
    { grad: 2, sp: "Fiskegarn tar de store fiskene og slipper de små. Etter mange tiår blir fisken kjønnsmoden tidligere og ved mindre størrelse. Forklar det med naturlig utvalg.", svar: "Fiskene er ulike, og noe av forskjellen i når de blir kjønnsmodne, er arvelig. Den som gyter tidlig og liten, rekker å få unger før den blir fanget. Den som venter til den er stor, blir ofte tatt først. Allelene for tidlig kjønnsmodning blir vanligere. Garnet er seleksjonspresset." },
    { grad: 3, sp: "Bruk programmet i kapitlet med andre tall.\na) Sett startandelen til 0,00001. Hvor mange flere generasjoner tar det før motstanden passerer 50 %?\nb) Sett overlevelsen for de andre lusene til 0,8 i stedet for 0,2. Hva skjer, og hvorfor?", svar: "a) Fra 0,001 passeres 50 % i generasjon 5. Fra 0,00001 skjer det i generasjon 8. Hundre ganger færre gir bare tre generasjoner ekstra.\nb) Det går svært sakte: Etter åtte generasjoner er andelen bare 0,3 %. Når nesten alle overlever, er det nesten ingen fordel å tåle middelet, og presset er svakt." },
    { grad: 4, sp: "To bestander av samme museart lever på hver sin øy. På den ene er musene større. Foreslå to hypoteser, én med naturlig utvalg og én med genetisk drift. Hvordan kunne du skilt dem?", svar: "Utvalg: På den ene øya er det for eksempel ingen rovdyr eller kaldere vintre, og store mus får flere unger.\nDrift: Øya ble befolket av noen få mus som tilfeldigvis var store.\nSkille dem: Undersøk flere øyer. Er mus store på *alle* øyer uten rovdyr, tyder det på utvalg. Er det tilfeldig hvilke øyer som har store mus, tyder det på drift. Mål også om store mus på øya faktisk får flere unger. DNA kan vise om bestanden har gått gjennom en flaskehals." },
    { grad: 5, sp: "Øynene har utviklet seg uavhengig minst førti ganger. Evnen til å bygge en radio har utviklet seg én gang. Hva kan vi slutte av det, og hva kan vi ikke slutte? Bruk forsøket med de tolv flaskene.", svar: "At noe har skjedd mange ganger, tyder på at det er en løsning evolusjonen finner lett når det er lys å se med. Det er som farten i alle tolv flaskene. At noe har skjedd én gang, kan bety at det er vanskelig, at det krever en lang rekke hendelser i riktig rekkefølge, som sitraten, eller bare at den første som kom dit, tok plassen eller begynte å lete etter andre.\nVi kan ikke regne ut en sannsynlighet av ett tilfelle. Vi vet bare at den ikke er null, og at det tok over fire milliarder år her. Å si «én av milliarder arter, altså nesten umulig» er å bruke artene som om de var uavhengige forsøk, og det er de ikke." }
  ] },

  { navn: "Glasset i sola", ferd: ["nfp-drivhus"], antall: [1, 1, 1, 1, 1], inn: [
    `I 1856 satte Eunice Foote to glassylindre i sola i delstaten New York. I den ene var det vanlig luft, i den andre karbondioksid. Hun leste av termometrene. Den med CO₂ ble varmest, 52 grader, og den holdt på varmen lengst da hun tok den inn i skyggen.

Så skrev hun én setning som skulle få vente i 150 år før folk la merke til den: En atmosfære av denne gassen ville gi jorda en høy temperatur.`,
    { f: foote(), t: "Forsøket kunne ikke skille mellom sollys og varmestråling. Det gjorde John Tyndall noen år senere. Men hypotesen var hennes." },
    `### Det modellen manglet

I kapittel 3 regnet vi ut hvor varmt det burde være på tre planeter, ut fra avstanden til sola. Vi bommet på to av dem.`,
    { f: tre(), t: "Hvitt er modellen uten luft. Rødt er målt." },
    { tab: [["Planet", "Trykk ved bakken", "CO₂", "Lufta gjør det"], ["Venus", "92 ganger jordas", "96 %", "507 grader varmere"], ["jorda", "1", "0,04 %, og vanndamp", "33 grader varmere"], ["Mars", "under en hundredel", "95 %", "nesten ikke varmere"]], t: "Det er ikke andelen som teller, men hvor mye det er til sammen." },
    { regel: "Bakken får energi fra sola som **synlig lys** og sender den ut igjen som **infrarød** stråling.\n\n**Klimagassene** slipper lyset inn, men tar opp det infrarøde. De sender en del tilbake mot bakken.\n\nDerfor er det rundt 15 °C på jorda i stedet for −18 °C. Det er **drivhuseffekten**.", navn: "Drivhuseffekten" },
    { f: F.bilde("drivhus", { navn: true }), t: "Lys inn, varme ut, og et opphold på veien." },
    { sim: "stralingsbalanse", o: { A: .3, e: .78, S: 1361 }, t: "Regnskapet for jorda. Tar atmosfæren opp mer av varmestrålingen, må bakken bli varmere før like mye slipper ut som kommer inn. Modellen har bare ett luftlag og tar ikke med varm luft som stiger eller vann som fordamper, så tallene mellom bakken og lufta er lavere enn de målte." },
    `De viktigste klimagassene er **vanndamp**, **CO₂**, **metan** og **lystgass**. Nitrogen og oksygen, som er 99 prosent av lufta, er ikke klimagasser. Hvor mye vanndamp det er, styres av temperaturen. De andre styres nå mest av oss.

### Termostaten

Sola var nesten en tredel svakere da jorda var ung. Likevel var det flytende vann. Hvordan? En av forklaringene er **karbonkretsløpet**. CO₂ løser seg i regn og tærer på stein, og karbonet havner i havbunnen. Vulkaner sender det tilbake. Er det varmt, går tæringen fort, og CO₂ minker. Er det kaldt, går den sakte, og CO₂ hoper seg opp. Slik har planeten regulert seg selv i milliarder av år.

Termostaten virker. Men den bruker hundretusener av år på å svare.`,
    { f: F.bilde("karbonkretslop", { navn: true }), t: "Pila opp til høyre, der vi henter det opp, er den nye." },
    `Når vi brenner kull, olje og gass, slipper vi ut på hundre år det som ble lagret på mange millioner. Omtrent halvparten blir i lufta. Resten tas opp av havet og av planter.`,
    { f: co2(), t: "Årsgjennomsnitt, avrundet. Tallene til og med 2020 er fra Mauna Loa på Hawaii, det siste er snittet for hele jorda. Aksen begynner på 300." },
    `Før industrien kom, var det 278 ppm, altså 278 deler per million. I 2025 var det 426,8. Det er 53 prosent mer. **Iskjerner** fra Antarktis viser at det ikke har vært like mye på 800 000 år.`,
    { f: F.bilde("iskjerne", { navn: true }), t: "Boblene i isen er små prøver av gammel luft." },
    `Den globale temperaturen var 1,43 °C over snittet for 1850–1900 i 2025. For de ni første månedene av 2026 er tallet 1,47, med en usikkerhet på 0,13. Husk forskjellen: **Vær** er i dag. **Klima** er gjennomsnittet over lang tid, vanligvis 30 år.`,
    { eks: "En varebil kjører 25 000 km i året og bruker 0,8 liter diesel per mil. En liter gir omtrent 2,7 kg CO₂. Hvor mye blir det?", navn: "Eksempel: hvordan kan en liter veie 2,7 kilo?", los: ["Diesel per år: $2500\\cdot 0{,}8=2000$ liter.", "CO₂: $2000\\cdot 2{,}7=5400$ kg, altså 5,4 tonn.", "**Men en liter diesel veier bare 0,84 kg.** Hvor kommer resten fra? Fra lufta. Hvert karbonatom henter to oksygenatomer, og de veier mer enn karbonet.", "**Svar:** 5,4 tonn i året. Mesteparten av vekten var i lufta fra før. Det er karbonet som er nytt."] },
    `### Hvordan vet vi at det er oss?

Dette er det spørsmålet du oftest får. Svaret er tre målinger som alle kunne ha gått motsatt vei:`,
    { tab: [["Hypotese", "Da skulle vi se", "Målt"], ["Det er sola.", "mer energi fra sola", "uendret siden 1980"], ["", "varmere også høyt oppe", "stratosfæren blir *kaldere*"], ["Det er fossilt karbon.", "mindre karbon-14 i CO₂", "ja"], ["", "varmere nede, kaldere oppe", "ja"]], t: "Karbon-14 er radioaktivt og forsvinner på noen titalls tusen år. Olje og kull har ingenting igjen." },
    `### Det som forsterker

**Tilbakekoblinger** gjør en endring større. Når isen smelter, blir mørkt hav synlig. Det tar opp mer varme, og enda mer smelter. Varmere luft holder på mer vanndamp, som også er en klimagass. FNs klimapanel regner med at en dobling av CO₂ til slutt gir omtrent 3 °C, trolig mellom 2,5 og 4.

Havet **stiger**, fordi varmt vann tar større plass og fordi is på land smelter. Og det blir **surere**, fordi det tar opp CO₂.`,
    { feil: "CO₂ er bare 0,04 prosent av lufta. Så lite kan ikke bety noe.", rett: "99 prosent av lufta er gjennomsiktig for varmestråling. Da er det resten som avgjør. Et par gram av noen stoffer kan ta livet av et menneske på 80 kilo. Små andeler betyr mye når alt det andre ikke gjør noe." }
  ], oppg: [
    { grad: 1, sp: "Hva er forskjellen på drivhuseffekten og global oppvarming?", svar: "Drivhuseffekten er at klimagasser holder på varme. Den har alltid vært der, og uten den ville det vært −18 °C. Global oppvarming er at effekten er blitt *sterkere* fordi vi slipper ut mer klimagass." },
    { grad: 2, sp: "Mars har 95 % CO₂ i lufta, og jorda har 0,04 %. Hvorfor er drivhuseffekten likevel mye større på jorda?", svar: "Lufta på Mars er svært tynn, under en hundredel av trykket her. Det er også nesten ingen vanndamp der. Det er mengden klimagass som teller, ikke andelen." },
    { grad: 3, sp: "Les av grafen over CO₂.\na) Hvor mye økte den i året i snitt mellom 1960 og 1970?\nb) Og mellom 2020 og 2025?\nc) Hvor mye høyere ser 427 ut enn 317 på grafen, og hvor mye høyere er det egentlig?", svar: "a) $(326-317):10=0{,}9$ ppm i året.\nb) $(427-414):5=2{,}6$ ppm i året, altså nesten tre ganger så fort.\nc) Aksen starter på 300. Der ser 427 ut til å være over sju ganger så høyt (127 mot 17). Egentlig er det 35 % mer. Aksen er kuttet for at vi skal se formen, og det er greit når det står." },
    { grad: 4, sp: "En kollega sier: «Klimaet har alltid endret seg, så dette er naturlig.» Skriv et svar på høyst seks setninger som er høflig, som gir personen rett i noe, og som bruker minst én måling.", svar: "Eksempel: Du har rett i at klimaet har endret seg mange ganger. Da hadde det en årsak, for eksempel vulkaner eller små endringer i jordas bane, og vi kan måle om de virker nå. Sola har ikke blitt sterkere siden 1980. Stratosfæren blir kaldere mens bakken blir varmere, og det passer med klimagasser og ikke med sola. Og karbonet i lufta har merket fra kull og olje. At skogbranner kan starte av lynet, betyr ikke at denne gjorde det." },
    { grad: 5, sp: "Hadde jorda vært uten drivhuseffekt, ville havet vært frosset. Hadde den hatt drivhuseffekten til Venus, ville havet kokt bort. Betyr det at vi er heldige, eller at noe holder det på plass? Bruk termostaten, og forklar hva svaret har å si for tallet $n_e$.", svar: "Begge deler kan være sant. Termostaten er en mekanisme som demper: Blir det varmt, tæres mer stein og CO₂ synker, og omvendt. Den forklarer hvorfor det har vært flytende vann i milliarder av år selv om sola er blitt sterkere.\nMen den krever flytende vann, land som kan tæres, og vulkaner som sender karbonet tilbake. Venus har trolig mistet vannet sitt, og Mars ble for liten til å holde på varmen og lufta.\nFor $n_e$ betyr det at rett avstand ikke er nok. Planeten må også ha en termostat som virker lenge. Da kan 0,4 være for høyt. Finnes slike termostater på de fleste steinplaneter med vann, kan det være omtrent riktig. Det vet vi ikke, og derfor er tallet anslått." }
  ] },

  { navn: "Flytte, endre seg eller forsvinne", ferd: ["nfp-klima"], antall: [1, 1, 1, 1, 1], inn: [
    `I 1979 hekket det 1,4 millioner par lunde på Røst, ytterst i Lofoten. Det var en av de største koloniene i verden. I 2019 var det 274 000 par igjen.`,
    { rad: [{ f: F.dyr("lunde", { b: 190, tett: true, alt: "Lunde, en sort og hvit sjøfugl med stort, fargerikt nebb" }), t: "Lunde." }, { f: soylediagram([["1979", 1410, "#7fa3c7"], ["2019", 274, "#e08a6d"]], { yn: "tusen par på Røst", xn: "", b: 340, h: 250, maks: 330, alt: "Søyler: 1410 tusen par lunde i 1979 og 274 tusen i 2019" }), t: "Fire av fem er borte." }] },
    `Ingen har skutt dem. En voksen lunde kan bli over tretti år og får ett egg i året. Ungen må ha små sildelarver som driver forbi akkurat de ukene den sitter i hulen. Kommer de ikke, sulter den. Det har skjedd om og om igjen siden 1970.

Hva har klimaet med det å gjøre? Her må man holde tungen rett i munnen. Silda ble nesten fisket opp på 1960-tallet, og det var *begynnelsen*. Siden har temperaturen i havet hatt mye å si for hvor mange larver som overlever, og når og hvor de driver forbi. Flere årsaker virker sammen. Det er slik det nesten alltid er i naturen, og den som sier at alt skyldes én ting, har sjelden sett på tallene.

### Det alle tåler

Alle arter har grenser. En **toleransekurve** viser hvor godt en art har det ved ulike temperaturer.`,
    { f: F.bilde("toleranse", { navn: true }), t: "Toppen er der arten trives best. Ytterst overlever den ikke." },
    { regel: "Når klimaet endrer seg, flytter stedet med rett temperatur på seg. Da kan en bestand:\n\n1. **flytte** etter,\n2. **tilpasse seg** ved evolusjon,\n3. **forsvinne** der den er.", navn: "Tre muligheter" },
    `### 1. Flytte

Makrellen fiskes lenger nord enn før, og landene krangler om kvotene fordi avtalene ble laget mens fisken var et annet sted. Flåtten har fått fast bestand så langt nord som Dønna i Nordland. Skoggrensa klatrer.`,
    { f: F.bilde("klimaendring", { navn: true }), t: "Nordover og oppover, til det ikke er mer." },
    `Den som bor på toppen av et fjell, har ikke noe høyere sted å dra. **Fjellreven** er et eksempel. Den er bygd for kulde. Når det blir mildere, kommer den større rødreven opp i fjellet og tar både hiene og maten. Rundt 2010 var det knapt femti fjellrever igjen i hele Norge.`,
    { f: F.dyr("fjellrev", { b: 230, tett: true, alt: "Fjellrev" }), t: "Fjellrev. Med så få dyr er det genetisk drift som bestemmer." },
    `En så liten bestand har gått gjennom en flaskehals. Dyr som er i nær slekt, får unger sammen, og recessive sykdommer viser seg. Derfor holder det ikke å mate dem. På en avlsstasjon i Oppdal har man parret rever fra ulike fjellområder og satt ut 521 dyr til og med 2025. Da ble det født 38 kull ute, og det finnes omtrent 300 voksne. Arten er fremdeles sterkt truet. Men det er bevist at det går an å snu.

### 2. Tilpasse seg

I Finland er **kattugler** grå eller brune, og fargen er arvelig. De brune overlevde dårligst i snørike vintre. Så ble vintrene mildere.`,
    { f: ugler(), t: "Andelen brune ugler, avrundet. Etter Karell og medarbeidere, 2011." },
    `Dette er evolusjon på grunn av klima, målt mens det skjer. Men legg merke til hva som måtte være på plass: Den brune fargen *fantes fra før*. Hadde alle vært grå, ville det ikke vært noe å velge i.

Det går fortest hos arter med **mange unger og korte generasjoner**, som insekter og bakterier. En mus som får flere kull i året, gir mange runder med utvalg. En hval som får én kalv annethvert år, gir svært få. Går endringen over noen tiår, rekker de ikke.

Noe *ligner* evolusjon, men er **fleksibilitet** hos den enkelte. En hegg kan blomstre tidligere når våren er varm, uten at et eneste gen er endret. Det hjelper et stykke.

### Ut av takt

Arter lever av hverandre. Når alle svarer ulikt på varmen, kan de komme i utakt. Larvene styres av temperaturen. Trekkfuglen styres av daglengden der den er om vinteren, og den har ikke blitt endret.`,
    { f: F.naeringskjede(["bjørk", "larve", "kjøttmeis"], { roller: false }), t: "Kommer larvene to uker for tidlig, er de blitt til voksne før ungene er sultne." },
    `Noen tjener på det. Liten frostmåler har spredt seg nordover og østover i Finnmark fordi flere egg overlever milde vintre. Larvene kan spise bjørkeskogen snau over store områder.

### 3. Forsvinne

I Norge er 2752 arter regnet som **truet** i rødlista fra 2021. Klimaet er sjelden hovedgrunnen alene. Ni av ti truede arter er rammet av **arealendringer**: hogst, veier, hytter, drenering. Leveområdet blir delt i biter, og hver bit har en liten bestand.`,
    { f: F.bilde("rodliste", { navn: true }), t: "Delt i biter. Hver bit er en liten bestand, og du har sett hva drift gjør med dem." },
    `Se hvordan alt henger sammen: Biter gir små bestander. Små bestander mister variasjon. Uten variasjon er det ikke noe å velge i når klimaet endrer seg. Og veien stopper dem som ville ha flyttet. Klimaendringene kommer *i tillegg* og gjør alt det andre verre.

Å ta vare på **mangfoldet** er derfor også å ta vare på evnen til å endre seg. Økosystemer med mange arter tåler mer, og de gir oss mat, rent vann, pollinering og medisiner. Hvor mye vi skal ofre for det, er et politisk og etisk spørsmål. At det skjer, er målt.`
  ], oppg: [
    { grad: 1, sp: "Er dette flytting, evolusjon eller fleksibilitet?\na) Et tre får løv to uker tidligere i en varm vår.\nb) En insektart finnes tjue mil lenger nord enn for førti år siden.\nc) Etter femti år er det flere i bestanden som har et allel for å tåle varme.", svar: "a) Fleksibilitet.\nb) Flytting.\nc) Evolusjon." },
    { grad: 2, sp: "Hvorfor er det lettere for en bananflue enn for en isbjørn å tilpasse seg et varmere klima ved evolusjon?", svar: "Bananfluen får hundrevis av unger og en ny generasjon på et par uker. Da er det mye variasjon å velge i, og mange runder med utvalg. Isbjørnen får én til tre unger med flere års mellomrom, og bestandene er små." },
    { grad: 3, sp: "Fra 1979 til 2019 gikk lundene på Røst fra 1 410 000 til 274 000 par.\na) Hvor mange prosent er de gått ned?\nb) Hvis nedgangen fortsatte med like mange *par* i året, når ville det være null?\nc) Hvorfor er b) en dårlig modell? Foreslå en bedre.", svar: "a) $\\frac{1\\,410-274}{1\\,410}\\approx 0{,}81$, altså 81 %.\nb) Nedgangen er $1\\,136\\,000:40=28\\,400$ par i året. $274\\,000:28\\,400\\approx 9{,}6$ år, altså rundt 2029.\nc) Det er ikke det samme antallet som forsvinner hvert år. Når det er færre fugler, dør det færre. En bedre modell er en fast *prosent* per år, og her svarer nedgangen til omtrent 4 % i året. Ingen av dem tar med at gode år med mye sild kan snu det." },
    { grad: 4, sp: "En kommune skal bygge en vei gjennom et område med en truet sommerfugl. Utbyggeren sier: «Den mister bare to prosent av leveområdet.» Bruk drift, flaskehals og flytting til å forklare hva som mangler i den setningen, og foreslå et tiltak.", svar: "Det viktige er ikke bare hvor mye som forsvinner, men at det som er igjen, blir *delt*. Krysser ikke sommerfuglen veien, blir det to små bestander i stedet for én stor. Små bestander mister alleler ved tilfeldigheter, og ett dårlig år kan ta hele den ene biten. Blir den borte, kommer det ingen nye fra den andre siden. Når klimaet endrer seg, stopper veien også dem som måtte flytte.\nTiltak: legge veien utenom, eller bygge en bred, grønn overgang eller tunnel, og ha blomsterrik kant på begge sider. Så må man telle etterpå for å se om det virket." },
    { grad: 5, sp: "«Arter har alltid dødd ut, og nye har kommet til. Hvorfor skal vi bruke penger på fjellreven?» Skriv det beste argumentet for å bruke pengene og det beste argumentet mot. Skill mellom det som er målt, og det som er verdier.", svar: "Målt: Arter har alltid dødd ut, men farten er nå mye høyere enn det vanlige. Nye arter dannes over svært lang tid. Avlsprogrammet har virket: fra knapt femti til rundt tre hundre.\nBeste argument for: Vi har selv ført den til kanten, blant annet med jakt på pelsen. Det som er borte, kommer ikke tilbake. Programmet gir kunnskap som kan brukes på andre arter, og fjellet er fattigere uten.\nBeste argument mot: Pengene kunne berget flere arter om de gikk til å verne leveområder i stedet for én art. Blir fjellet for varmt, kan innsatsen være bortkastet. Vi redder det som er søtt, ikke det som er viktig.\nVerdi: om naturen har en egenverdi, og hvor mye vi skylder dem som kommer etter. Tallene kan ikke avgjøre det, men de kan si hva pengene får til." }
  ] },

  { navn: "Test deg selv", km: "KM13967 KM13971", inn: [
    `Kompetansemålet sier «gjøre rede for hvordan klimaendringer påvirker evolusjon, utbredelse av arter og biologisk mangfold». Det er tre ord å svare på, ikke ett.`,
    { tab: [["Ordet i målet", "Hva du må vise", "Et eksempel du kan bruke"], ["evolusjon", "variasjon fra før, arv, ulikt antall unger", "brune kattugler i Finland"], ["utbredelse", "stedet med rett temperatur flytter seg", "makrell, flått, rødrev i fjellet"], ["mangfold", "noen forsvinner, noen tar over", "lunde på Røst, liten frostmåler"]], t: "Ett eksempel per ord. Bruk gjerne et du har sett selv." },
    { feil: "Global oppvarming skyldes hull i ozonlaget.", rett: "Det er to ulike problemer. Ozonlaget stopper UV-stråling. Klimagassene holder på infrarød stråling. Det finnes stoffer som gjør begge deler, og det er kanskje derfor de blandes. Mer om det i kapittel 9." },
    { eks: "«Gjør rede for hvordan mildere vintre kan påvirke en bestand av harer som blir hvite om vinteren.»", navn: "Mønstersvar: tre nivåer av samme svar", los: ["**Kort:** «Harene blir hvite på bar mark og blir lettere tatt. Da blir det færre av dem.» Riktig, men det stopper før evolusjonen.", "**Bedre:** «Harene er ulike. Noen skifter til hvitt senere eller blir mindre hvite, og det er arvelig. De overlever oftere når snøen kommer sent, og får flere unger. Allelene deres blir vanligere.» Nå er alle tre leddene med.", "**Best:** «… Det krever at variasjonen finnes fra før, og at bestanden er stor nok til at den ikke forsvinner ved en tilfeldighet. Skiftet styres av daglengden og ikke av snøen, så den enkelte haren kan ikke velge. Går endringen for fort, rekker de det ikke. Da kan de forsvinne lavt og bli igjen høyt til fjells, og utbredelsen krymper.»", "**Forskjellen:** Det beste svaret sier hva som *må være oppfylt*, og hva som skjer når det ikke er det."] },
    `### Den dagen det nesten tok slutt

For 252 millioner år siden rant det lava ut over et område i Sibir i hundretusener av år. Magmaen brente seg gjennom kull og kalkstein på veien. CO₂ strømmet ut. Havet ble minst ti grader varmere i tropene. Varmt vann holder dårligere på oksygen, og sjødyrene ble kvalt.

Mellom 81 og 94 prosent av artene i havet forsvant. Det er det nærmeste livet med mange celler har vært å ta slutt. Det tok flere millioner år før skogene og korallrevene var tilbake.

Vi er ikke der. Men forskjellen er farten, og farten er på feil side: Vi slipper ut CO₂ mange ganger raskere enn vulkanene gjorde. Termostaten virker, og den bruker hundretusener av år. Den redder planeten hver gang. Den redder ikke dem som bodde der.

### Det som skjedde én gang

Livet fant opp øyne minst førti ganger. Å fly ble funnet opp fire ganger. Det finnes kråker, blekkspruter og aper som bruker redskaper. Slikt ser evolusjonen ut til å finne når det er bruk for det.

Andre ting skjedde bare én gang, så vidt vi vet. Alle celler i planter og dyr stammer fra én hendelse der en celle tok opp en bakterie uten å fordøye den. Bakterien ble til **mitokondriet**, kraftverket i cellene dine.`,
    { f: F.bilde("endosymbiose", { navn: true }), t: "To celler ble til én, for omtrent to milliarder år siden." },
    `Hvem var verten? Et av de beste sporene kom fra Norskehavet. I 2008 fant forskere fra Universitetet i Bergen et felt med varme kilder på over to tusen meters dyp og kalte det Lokeslottet. I slam fra havbunnen noen mil derfra lå det DNA fra en ukjent gruppe encellede organismer. Gruppa ble kalt opp etter funnstedet, og den hører til **Asgard-arkene**, de nærmeste slektningene vi har funnet til alle celler med kjerne.

Livet var encellet i omtrent tre milliarder år. Kanskje er *det* flaskehalsen: ikke å oppstå, men å bli stort nok til å lure på noe.

### Loggen

At evolusjon skjer, er **målt**, i flasker, i merder og i finske skoger. At den *må* ende med noen som lager radio, har ingen vist. Av milliarder arter er det én. Dinosaurene hadde 165 millioner år på seg. Leddet $f_i$ er **gjettet**.`,
    { gjor: "Velg ditt $f_i$, andelen av levende planeter der noen blir kloke nok. Hold det opp mot de tolv flaskene: Er kloke skapninger som farten, som kom i alle tolv, eller som sitraten, som kom i én?\\n\\nNå mangler bare ett ledd. Gang de seks du har, og skriv ned tallet. Det er hvor mange nye i året som kan sende.".replace(/\\n/g, "\n"), navn: "Din egen likning" }
  ], oppg: [
    { grad: 2, sp: "Forklar kort ordene seleksjonspress, flaskehals, tilbakekobling og toleransekurve.", svar: "Seleksjonspress: noe i miljøet som gjør at noen får flere etterkommere enn andre.\nFlaskehals: En bestand har vært svært liten og har mistet variasjon.\nTilbakekobling: En endring fører til noe som gjør endringen større eller mindre.\nToleransekurve: viser hvor godt en art har det ved ulike verdier av for eksempel temperatur." },
    { grad: 3, sp: "Finnes det en tilbakekobling som *demper* oppvarmingen? Forklar en fra kapitlet, og si hvorfor den ikke hjelper oss nå.", svar: "Ja. Når det er varmt og vått, tærer regnvannet raskere på stein, og CO₂ blir bundet og havner i havbunnen. Det senker temperaturen igjen. Men det tar hundretusener av år, og utslippene våre skjer over noen tiår." },
    { grad: 4, sp: "En fjellplante finnes bare over 1100 meter i et fjellområde der toppen er 1400 meter. Det blir omtrent 0,65 °C kaldere for hver 100 meter. Hvor mye varmere må det bli før det ikke er noe igjen av stedet den tåler, hvis det bare er temperaturen som teller? Hvilke forhold utenom temperatur bør en biolog spørre om?", svar: "Det er 300 meter opp til toppen: $3\\cdot 0{,}65=1{,}95$ °C. Blir det omtrent 2 grader varmere, er plassen borte.\nAndre forhold: Hvor lenge snøen ligger, tørke, beite, jordsmonn, om høyere planter skygger den ut, om insektene som pollinerer den, følger med, og om det finnes kalde søkk og nordvendte sider der den kan overleve. Kanskje er grensen på 1100 meter satt av konkurranse og ikke av varme." },
    { grad: 5, sp: "Lag et forsøk som kan vise om en art har tilpasset seg et varmere klima ved *evolusjon* og ikke bare ved fleksibilitet. Velg art, og si hvilket resultat som ville vist det ene eller det andre.", svar: "Eksempel: planten løvetann. Samle frø fra et sted som er blitt mye varmere, og bruk helst også frø som er lagret i fryser fra samme sted for førti år siden. Så begge i *samme* veksthus, ved både lav og høy temperatur, og mål når de blomstrer og hvor mange frø de lager.\nEr de gamle og nye like når de vokser under samme forhold, var forskjellen ute i naturen fleksibilitet. Er de nye fortsatt ulike de gamle, er forskjellen arvelig, og det har skjedd evolusjon.\nMan bør dyrke én generasjon først, så frøene ikke er preget av morplanten. Og man bør ha flere steder, så man ikke forveksler utvalg med drift." }
  ] }
  ],
  sam: ["**Evolusjon** er at arvelige egenskaper i en bestand endrer seg gjennom generasjoner.", "**Naturlig utvalg:** arvelig variasjon, flere unger enn det er plass til, og ulikt antall etterkommere. Mutasjonene er tilfeldige, utvalget er det ikke.", "I små bestander rår **genetisk drift**. En **flaskehals** gjør variasjonen mindre.", "**Drivhuseffekten:** Klimagasser slipper lys inn og holder på varmestråling. Uten den var det −18 °C her.", "CO₂ har økt med 53 % siden før industrien. Sola er uendret, og stratosfæren blir kaldere. Det er oss.", "Et nytt klima gir tre muligheter: **flytte**, **tilpasse seg** eller **forsvinne**.", "Evolusjon krever at variasjonen finnes fra før, og at det er tid nok.", "Arealendringer rammer ni av ti truede arter. Klimaet kommer i tillegg.", "At noe blir klokt nok til å sende, har skjedd én gang. Andelen er **gjettet**."],
  samf: likning(7, { stille: true }) }
]];
}
