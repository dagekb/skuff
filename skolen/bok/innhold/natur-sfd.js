/* Naturfag SF, kapittel 4: Universet. September til desember 2025: ropet blir stille torsdag 11.9.2025 kl. 14.20, og mørketida begynner.
   Kilder: Planck 2018 (13,8 milliarder år, 2,725 K, 5/27/68 %, 67,4), H0 Distance Network (april 2026: 73,50 ± 0,81), NASA/STScI januar 2026 (MoM-z14, z = 14,44), Charlot m.fl. 2020 (ICRF3, 303 kilder), kvasaren DA 193 (z = 2,365, lysets reisetid regnet ut med Planck-tallene: 11,0 milliarder år).
   natur-10 har fortalt om Payne, duene i antennen og hvor gammelt universet er på tre linjer. Det tas bare kort her. */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, IS, ISBLA, DYP, KULL, LILLA, HAV, JORD, NATT, MORK, HVIT, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, flytkort, diagram, soylediagram, mistenkt, antenne } = BOKER["natur-sf"].v;
const natt = () => { const t = terning(77); let u = `<defs><clipPath id="sfn"><rect width="640" height="340" rx="6"/></clipPath></defs><g clip-path="url(#sfn)">` + R(0, 0, 640, 340, "#0d1b33", 0, 0);
  u += seri(70, () => C(t() * 640, t() * 190, .7 + t() * 1.3, "#e8eefb", 0)) + P("M-10 120C90 60 180 150 300 92C410 40 520 120 660 60V108C520 160 410 86 300 134C180 188 90 104 -10 160Z", "#3f9b78", 0, S, 'opacity=".34"') + P("M-10 134C90 78 180 164 300 106C410 56 520 134 660 76V92C520 146 410 72 300 120C180 176 90 90 -10 146Z", "#7fd8a8", 0, S, 'opacity=".4"');
  u += P("M-10 232L60 180L104 196L170 112L214 150L262 118L330 188L372 172L436 212L512 160L566 188L650 150V242H-10Z", "#22314d", 0) + P("M170 112L214 150L262 118L276 134L246 156L222 156L206 182L186 154L156 168Z", "#53658a", 0) + R(0, 228, 640, 40, "#12243f", 0, 0) + P("M-10 262C120 250 320 256 470 250C560 246 610 248 650 246V350H-10Z", "#c9d6e6", 0) + P("M-10 300C160 286 380 300 650 284V350H-10Z", "#b3c4da", 0);
  u += [[262, "#7c3530"], [302, "#8a7340"], [342, "#375a50"], [380, "#7c3530", 24], [410, "#85837f", 40]].map(([x, f, b = 34]) => R(x, 218, b, 20, f, 0, 1.2, "#1b1c26") + P(`M${x - 3} 218L${x + b / 2} 206L${x + b + 3} 218Z`, "#dfe8f3", 1.2, "#1b1c26") + R(x + 8, 224, 7, 7, "#ffd36b", 0, 0)).join("");
  const q = [470, 26]; u += strek(`M${q[0]} ${q[1]}L172 186M${q[0]} ${q[1]}L586 196`, "#ffd36b", 1.8, 'stroke-dasharray="3 7" opacity=".8"') + C(q[0], q[1], 5, "#ffe7a6", 0) + strek(`M${q[0]} ${q[1] - 14}v28M${q[0] - 14} ${q[1]}h28`, "#ffe7a6", 1.6) + antenne(116, 314, .9, 36, { f: "#dfe6f0", sk: "#8b99ae" }) + antenne(568, 300, .66, -18, { f: "#dfe6f0", sk: "#8b99ae" });
  return fig(640, 340, u + "</g>", "Mørketid i Ny-Ålesund. Snø på bakken, lys i vinduene og nordlys over fjellene. De to radioteleskopene peker mot det samme lyspunktet på himmelen", 640); };
const linjer = () => { const X = l => 130 + (l - 400) / 350 * 500, HL = [434, 486, 656], g = `<defs><linearGradient id="sfsp">${[[0, "#5a2bb0"], [.12, "#3d3fd6"], [.24, "#2b8fd6"], [.34, "#2fb36b"], [.5, "#d9d23a"], [.6, "#eea13a"], [.72, "#d8432f"], [1, "#7c1a1a"]].map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join("")}</linearGradient></defs>`;
  return fig(640, 292, g + [[1, "på jorda", 34], [1.02, "galakse A", 114], [1.1, "galakse B", 194]].map(([k, n, y], j) => TX(118, y + 28, n, { s: 18, a: "end" }) + `<rect x="130" y="${y}" width="500" height="44" fill="url(#sfsp)"/>` + HL.map(l => strek(`M${rd(X(l * k))} ${y}v44`, "#0c0d12", 4) + TX(X(l * k), y - 7, String(Math.round(l * k)), { s: 16, v: 500 })).join("") + (j ? HL.map(l => strek(`M${rd(X(l * (j === 1 ? 1 : 1.02)))} ${y - 34}L${rd(X(l * k))} ${y - 24}`, S, 0)).join("") : "")).join("") + TX(630, 270, "bølgelengde i nanometer", { s: 17, a: "end", v: 500 }), "Tre spektre med de samme tre hydrogenlinjene. På jorda ligger de på 434, 486 og 656 nanometer. Hos galakse A på 443, 496 og 669, og hos galakse B på 477, 535 og 722", 620); };
const suppe = () => { const pr = (x, y) => C(x, y, 11, "#d9694f", 1.6, KULL), n = (x, y) => C(x, y, 11, "#9fb6cc", 1.6, KULL); return fig(640, 214, TX(132, 20, "14 protoner, 2 nøytroner", { s: 18 }) + seri(16, i => (i === 5 || i === 10 ? n : pr)(40 + (i % 4) * 58 + (i % 3) * 5, 54 + Math.floor(i / 4) * 40 + (i % 2) * 6)) + pil(274, 112, 352, 112, S, 3) + TX(312, 96, "kjøles ned", { s: 17, v: 500 }) + TX(500, 20, "1 helium, 12 hydrogen", { s: 18 }) + C(500, 112, 34, "#fdf0c8", 2, "#c79a2f") + pr(490, 102) + pr(511, 122) + n(511, 101) + n(490, 122) + [[390, 60], [438, 48], [560, 50], [610, 66], [402, 112], [600, 118], [382, 160], [426, 176], [470, 188], [530, 186], [574, 168], [616, 170]].map(p => pr(...p)).join(""), "Før: 14 protoner og 2 nøytroner. Etter: en heliumkjerne med to av hver, og 12 protoner som er hydrogen", 600); };
const rotasjon = () => diagram({ x: [0, 30, 5], y: [0, 300, 50], xn: "avstand fra midten (kiloparsec)", yn: "fart (km/s)", b: 540, h: 310, serier: [{ p: Array.from({ length: 27 }, (_, i) => [4 + i, 230 * Math.sqrt(4 / (4 + i)) * 1.02]), f: GRA, punkt: false, stiplet: true, navn: "ventet, ut fra det som lyser", sted: [15.6, 72] }, { p: [[1, 120], [2, 185], [4, 222], [6, 230], [8, 232], [10, 230], [13, 228], [16, 229], [19, 226], [22, 228], [25, 226], [28, 227]], f: BLA, navn: "målt", sted: [23, 262] }], alt: "Farten til stjerner og gass rundt en galakse. Ut fra det som lyser, skulle farten falle fra omtrent 230 til 85 kilometer i sekundet utover. Målingene ligger flatt på omtrent 230" });
const innhold = () => { const l = [[5, "#e0a04a", "vanlig stoff\n5 %"], [27, "#6b56a8", "mørk materie\n27 %"], [68, "#24324f", "mørk energi\n68 %"]]; let x = 4; return fig(640, 128, l.map(([v, f, n], i) => { const b = v * 6.32, u = R(x, 60, b, 58, f, 0, 2) + (i ? TX(x + b / 2, 84, n, { s: 18, f: "#fff" }) : TX(x, 18, n, { s: 18, a: "start" }) + strek(`M${x + b / 2} 48v10`, S, 2)); x += b; return u; }).join(""), "Universets innhold: 5 prosent vanlig stoff, 27 prosent mørk materie, 68 prosent mørk energi", 600); };
const balanse = () => fig(560, 270, C(280, 135, 96, "#f6c65b", 3, "#c98a1e") + C(280, 135, 34, "#fff1c4", 2, "#e0a63a") + TX(280, 141, "fusjon", { s: 17, f: MORK }) + [0, 90, 180, 270].map(v => { const c = Math.cos(v * Math.PI / 180), s = Math.sin(v * Math.PI / 180), q = v + 45, c2 = Math.cos(q * Math.PI / 180), s2 = Math.sin(q * Math.PI / 180); return pil(280 + c2 * 132, 135 + s2 * 132, 280 + c2 * 72, 135 + s2 * 72, BLA, 4) + pil(280 + c * 44, 135 + s * 44, 280 + c * 92, 135 + s * 92, ROD, 4); }).join("") + TX(148, 44, "tyngde", { s: 20, a: "end", f: BLA }) + TX(404, 142, "trykk", { s: 20, a: "start", f: ROD }), "En stjerne med piler. Tyngden trekker innover fra alle kanter, og trykket fra varmen dytter utover", 440);
const ropslutt = () => { const v = [[6, 50], [7, 48], [8, 47], [9, 48], [10, 47], [11, 27], [12, 0], [13, 0], [14, 0], [15, 0]]; return soylediagram(v.map(([d, n]) => [d + ".", n]), { b: 600, h: 260, xn: "september 2025", yn: "rop per døgn", alt: "Rop per døgn i september 2025: mellom 47 og 50 fra den 6. til den 10., 27 den 11. og null fra den 12.", maks: 580 }); };
BOKER["natur-sf"].mer = [...(BOKER["natur-sf"].mer || []), () => [

/* ==================== 4 UNIVERSET ==================== */
{ navn: "Universet", f: natt(),
  laer: ["bruke rødforskyvning til å si noe om avstand og fart", "forklare big bang-teorien og de tre sporene den bygger på", "gjøre rede for hva mørk materie og mørk energi er navn på", "forklare hvorfor stjerner lyser, og hvordan de dør", "følge atomene i kroppen din tilbake til der de ble laget"],
  inn: [
    `Torsdag 11. september 2025 klokka 14.20 roper avsenderen. Klokka 14.40 skulle den ha ropt igjen. Det gjør den ikke.

Eirin tror først at mottakeren har hengt seg opp. Hun starter den på nytt. Hun sjekker den andre. Klokka blir fem, åtte, midnatt. Fredag er loggen tom.

Hun hadde trodd at hun kom til å bli glad.

«Nå kan du endelig høre det antennene er laget for», sier Tormod, og tar henne med ut. De store hvite skålene snur seg langsomt mot et punkt på himmelen der det ikke er noe å se. «Det der er elleve milliarder år gammelt», sier han. «Og det er helt stille der også. Det er vi som må høre godt etter.»`
  ],
  del: [
  { navn: "Strukket lys", ferd: ["nfs-bigbang"], antall: [2, 1, 1, 0, 2], inn: [
    `Det antennene i Ny-Ålesund peker mot, er **kvasarer**. En kvasar er midten av en fjern galakse, der et enormt sort hull sluker gass. Gassen blir så varm før den forsvinner at den lyser over hele universet, også med radiobølger. De er så langt unna at de ser ut til å stå helt stille. Derfor kan de brukes som faste punkter når man skal måle om *jorda* flytter seg. 303 av dem danner rutenettet alle verdens kart henger i.

En av dem heter DA 193. Bølgene derfra har vært underveis i 11 milliarder år. Da de la i vei, var det over seks milliarder år til jorda ble til.

Hvordan kan noen vite det? Svaret begynner med tre streker.

### Å lese en rødforskyvning

Du husker fra tiende at hvert grunnstoff tar opp lys med helt bestemte bølgelengder, og at det gir mørke linjer i spekteret. Linjene er fingeravtrykk. Hydrogen har tre tydelige på 434, 486 og 656 nanometer. Finner du *det samme mønsteret* et annet sted, vet du at det er hydrogen, og du ser hvor mye det er flyttet.`,
    { f: linjer(), t: "Hydrogen på jorda og i to galakser. Alle tre linjene er ganget med det samme tallet: 1,02 for A og 1,10 for B." },
    { regel: "**Rødforskyvningen** $z$ sier hvor mye bølgelengden er strukket:\n\n$$z = \\frac{\\lambda_{\\text{målt}} - \\lambda_{\\text{jorda}}}{\\lambda_{\\text{jorda}}}$$\n\nFor små $z$ er farten bort fra oss $v \\approx z \\cdot c$. Hubble–Lemaîtres lov gir så avstanden: omtrent 21,5 km/s for hver million lysår.", navn: "Fra linjer til avstand" },
    { eks: "Den røde hydrogenlinja måles til 669 nm i galakse A. Hvor langt unna er den?", los: ["$z = \\frac{669 - 656}{656} = \\frac{13}{656} \\approx 0{,}020$", "$v \\approx 0{,}020 \\cdot 300\\,000\\,\\text{km/s} = 6000\\,\\text{km/s}$ (med to siffer)", "Avstand: $\\frac{6000}{21{,}5} \\approx 280$ millioner lysår.", "Lyset dro av gårde da det bare var ett kontinent på jorda. **Sjekk:** Regn også med linja på 486, som er flyttet til 496. Du får omtrent det samme, og da er du sikrere på at det er hydrogen."] },
    `Dette ligner dopplereffekten fra kapittel 2, men årsaken er en annen. Galaksene kjører ikke gjennom rommet. Det er rommet *mellom* oss som er blitt større mens lyset var på vei, og bølgen er blitt strukket sammen med det. For DA 193 er $z = 2{,}37$. Bølgene derfra er altså 3,37 ganger så lange som da de dro, og rommet mellom galaksene er 3,37 ganger så stort.`,
    { sim: "utvidelse", o: { a: 1.6, hjem: "oss" }, t: "Rommet har vokst til 1,6 ganger så stort. Alle ser de andre dra bort, og ingen er i midten." },
    `### Tre spor, én forklaring

Når alt drar fra hverandre, var det tettere før. **Big bang-teorien** sier at universet for 13,8 milliarder år siden var ekstremt varmt og tett, og at det har utvidet seg og blitt kaldere siden. Den bygger på tre spor som er målt hver for seg.

**1. Rødforskyvningen.** Jo lenger unna, desto mer strukket.

**2. Bakgrunnsstrålingen.** De første 380 000 årene var universet en glødende tåke. Løse elektroner spredte lyset i alle retninger. Så ble det kaldt nok, rundt 3000 kelvin, til at elektronene falt inn i atomer. Tåka lettet, og lyset slapp fri. Det er fortsatt underveis, men rommet er blitt 1100 ganger større siden. Da er også bølgene 1100 ganger lengre, og temperaturen 1100 ganger lavere:

$$\\frac{3000\\,\\text{K}}{1100} \\approx 2{,}7\\,\\text{K}$$

Teorien sa dette *før* noen hadde målt det. I 1964 fikk Arno Penzias og Robert Wilson en jevn støy i en antenne i New Jersey, og prøvde alt for å bli kvitt den. De fikk nobelprisen for å ikke gi opp. Støyen var 2,7 kelvin, og kom fra hele himmelen.`,
    { f: F.bilde("bakgrunn", { navn: true, anim: false }), t: "Hele himmelen, 380 000 år etter starten. Forskjellene er på noen hundretusendeler, og ble senere til galakser." },
    `Den er i støyen til antennene i Ny-Ålesund også, hele tida. Den må regnes bort.

**3. Helium.** I de første minuttene var hele universet varmt nok for fusjon. Da det var kjølig nok til at heliumkjerner holdt sammen, fantes det omtrent 14 protoner for hvert 2. nøytron. Alle nøytronene havnet i helium.`,
    { f: suppe(), t: "Regn selv: En heliumkjerne veier 4, og tolv hydrogenkjerner veier 12. Helium blir 4 av 16, altså 25 %." },
    `Målinger av gammel gass som aldri har vært i en stjerne, gir omtrent 25 % helium. Ingen annen kjent teori treffer det tallet.`,
    { f: F.bilde("bigbang", { navn: true, anim: false }), t: "Historien så langt. Tidsaksen er ikke i målestokk." },
    { visste: "I januar 2026 bekreftet romteleskopet James Webb den fjerneste galaksen som var kjent til da, MoM-z14. Rødforskyvningen er 14,44, og lyset er fra da universet var 280 millioner år. Den var lysere enn noen hadde ventet av en så ung galakse. Teorien om hvordan de første stjernene ble til, må nok justeres.", navn: "14,44" }
  ], oppg: [
    { grad: 1, sp: "Hvilket av de tre sporene er det?\na) det samme mønsteret av linjer, men flyttet\nb) mikrobølger fra hele himmelen\nc) en firedel av gassen er helium", svar: "a) rødforskyvningen  b) bakgrunnsstrålingen  c) grunnstoffene fra de første minuttene" },
    { grad: 2, sp: "Regn ut rødforskyvningen til galakse B i figuren med linja på 486 nm. Hva blir farten, og hvor langt unna er den?", svar: "$z = \\frac{535 - 486}{486} \\approx 0{,}10$. $v \\approx 0{,}10 \\cdot 300\\,000 = 30\\,000$ km/s. $30\\,000 : 21{,}5 \\approx 1400$ millioner lysår, altså 1,4 milliarder." },
    { grad: 3, sp: "En elev sier: «Siden alle galaksene drar bort fra oss, må big bang ha skjedd her.» Forklar hva som er galt, med figuren av rommet som vokser.", svar: "Alle galakser ser det samme: Står du på en annen, drar alle andre bort fra *den*. Når rommet blir større overalt, øker alle avstander, og de lengste øker mest. Det finnes ikke noe midtpunkt. Big bang skjedde overalt, også her." },
    { grad: 4, sp: "Hva ville forholdet mellom helium og hydrogen blitt hvis det var 12 protoner for hvert 2. nøytron? Hva kan forskere altså lære om universets første minutter ved å måle gammel gass i dag?", svar: "To nøytroner tar to protoner. Da er det 1 helium (4) og 10 hydrogen (10): 4 av 14 ≈ 29 % helium.\nMengden helium avslører hvor mange nøytroner det var, og dermed hvor fort universet kjølte seg ned. Gassen er et termometer og en klokke for de første minuttene." },
    { grad: 5, sp: "I 1948 kom en konkurrent til big bang: Universet har alltid sett likt ut, og nytt stoff dannes sakte mens rommet utvider seg. Teorien forklarte rødforskyvningen like godt. Vis hvordan de to andre sporene skilte mellom teoriene. Hva sier det om hvor mye *ett* spor er verdt?", svar: "Har universet alltid sett likt ut, har det aldri vært varmt og tett. Da skal det ikke finnes noe etterlys, og ingen periode der en firedel ble til helium overalt. Bakgrunnsstrålingen ble funnet i 1964, og den andre teorien hadde ingen god forklaring på den.\nEt spor som passer med begge teoriene, kan ikke skille mellom dem, selv om det er aldri så tydelig. Det er den samme grunnen til at kolonnen «taler for» i lista over mistenkte ikke avgjør noe. Den sterkeste støtten får en teori når den sier noe på forhånd som konkurrenten sier er umulig, og det så blir funnet." }
  ] },

  { navn: "Det vi ikke ser", km: "KM13887 KM13878", inn: [
    `Alt du kan ta på, alt som lyser, alle stjerner, planeter og all gass er til sammen omtrent 5 % av det universet består av. Resten har fått navn, men ingen vet hva det er. Slikt er det lett å gjøre mystisk. Det er mer lærerikt å se hvorfor forskere tror på noe de ikke har sett.

### Stjerner som går for fort

Jo lenger ut en planet er i solsystemet, desto langsommere går den. Neptun bruker nesten ni ganger så lang tid som Merkur på hver kilometer. Det er fordi nesten all massen ligger i sola, og trekket blir svakere utover.

En galakse skulle oppføre seg på samme måte. På 1970-tallet målte Vera Rubin og Kent Ford hvor fort stjerner og gass gikk rundt i andre galakser. De brukte doppler: Den ene siden av galaksen kommer mot oss, den andre drar bort.`,
    { f: rotasjon(), t: "Forenklet, men typisk for galakser som vår. Ytterst går alt nesten tre ganger så fort som det skulle. 1 kiloparsec er 3260 lysår." },
    `Farten faller ikke. Da må det være mer masse der ute enn det som lyser, mye mer. Den kalles **mørk materie**. Den sender ikke ut lys, tar ikke opp lys og kaster ingen skygge. Navnet er misvisende: *Gjennomsiktig* materie ville vært bedre.

Én slik måling kunne vært en feil. Men den samme massen dukker opp på helt andre måter. Lys fra fjerne galakser bøyes når det går forbi en galaksehop, og bøyes mer enn det synlige stoffet kan klare. Mønsteret i bakgrunnsstrålingen passer bare hvis det er rundt fem ganger så mye mørk materie som vanlig. Tre metoder gir samme mengde.

Hva er den laget av? Trolig en partikkel ingen har fanget. Store detektorer har lett dypt under jorda i flere tiår uten å finne noe. En liten gruppe forskere mener at det er *tyngdeloven* som må endres i stedet. Den ideen passer godt med galaksene, men dårlig med hopene og bakgrunnsstrålingen.

### Utvidelsen går fortere og fortere

I 1998 skulle to grupper måle hvor mye utvidelsen bremset. Alt stoff trekker på alt annet, så den måtte jo bremse. De brukte en type supernovaer som alltid lyser omtrent like sterkt. Ser den svak ut, er den langt unna. Begge gruppene fant at de fjerneste var *svakere* enn ventet. Utvidelsen bremser ikke. Den øker.

Det som driver den, kalles **mørk energi**. Den ser ut til å høre til selve rommet: Når det blir mer rom, blir det mer av den. Oppdagelsen fikk nobelprisen i 2011. Forklaringen har ingen fått noen pris for ennå.`,
    { f: innhold(), t: "Fordelingen etter målinger fra satellitten Planck (2018)." },
    `### Når tallene ikke møtes

I tiende så du at to målinger av hvor fort rommet utvider seg, ikke stemmer. Regner man fram fra bakgrunnsstrålingen, får man $67{,}4 \\pm 0{,}5$. Måler man avstander til galakser rundt oss, fikk et stort samarbeid i april 2026 $73{,}5 \\pm 0{,}8$. (Enheten er kilometer i sekundet per megaparsec.)

Bruk regelen fra kapittel 1: Det første området slutter på 67,9, og det andre begynner på 72,7. De overlapper ikke. Forskjellen er ekte, enten i universet eller i en av metodene. Målinger fra 2024 og 2025 kan også tyde på at mørk energi har blitt litt svakere med tida. Det er ikke sikkert nok til å kalles funnet.`,
    { tab: [["Påstand", "Hvor sikkert?", "Hvorfor?"], ["Universet utvider seg", "svært sikkert", "millioner av spektre"], ["Det var varmt og tett for 13,8 milliarder år siden", "svært sikkert", "tre uavhengige spor"], ["Det finnes mørk materie", "godt støttet", "tre metoder, men ingen har fanget den"], ["Mørk energi er helt konstant", "usikkert", "nye målinger er uenige"], ["Hva som skjedde før big bang", "vet ikke", "teoriene slutter å virke"]], t: "At noe er usikkert nederst, gjør ikke det øverste usikkert." },
    { feil: "«Forskerne vet ikke hva 95 % av universet er. Da kan big bang like gjerne være feil.»", rett: "At du ikke vet hva naboen heter, betyr ikke at du er usikker på om huset står der. De tre sporene er målt, uansett hva mørk materie viser seg å være. En ny teori må forklare det samme like godt, og mer til." },
    `Slik utvikler teorier seg som regel. De kastes sjelden. Newtons tyngdelov er ikke borte, selv om Einsteins er bedre. Den er blitt et spesialtilfelle som virker utmerket når farten er liten og tyngden svak. Det er derfor du fortsatt lærer den.`,
    { gjor: "**Et univers av strikk.** Du trenger en bred strikk (klipp den opp), en linjal og en penn.\n\n1. Legg strikken flatt uten å strekke den, og sett fem merker med 1 cm mellom. Kall dem A til E.\n2. Mål avstanden fra A til de andre.\n3. La en annen strekke strikken til den er dobbelt så lang. Mål på nytt.\n4. Regn ut hvor mye hver avstand har *økt*, og tegn det i et koordinatsystem med avstanden før bortover.\n5. Gjør det samme fra C.\n\nPunktene ligger på en rett linje gjennom origo. Det er Hubble–Lemaîtres lov. Hva får modellen *ikke* fram?\n\n**Risiko:** En strikk som ryker, kan treffe øyet. Bruk briller, og ikke strekk mer enn til det dobbelte.", navn: "Gjør selv" }
  ], oppg: [
    { grad: 1, sp: "Hvor mange prosent av universet er vanlig stoff, mørk materie og mørk energi?", svar: "Omtrent 5 %, 27 % og 68 %." },
    { grad: 2, sp: "Hvorfor kaller forskerne det *mørk materie* når de aldri har sett den? Hvilken observasjon begynte det med?", svar: "Fordi noe med masse trekker på stjernene, uten å sende ut eller ta opp lys. Det tydeligste sporet var at stjerner og gass langt ute i galakser går mye fortere rundt enn det synlige stoffet kan forklare." },
    { grad: 3, sp: "Bruk grafen over farten i en galakse. Les av den målte og den ventede farten 25 kiloparsec fra midten. Massen innenfor banen øker med *kvadratet* av farten. Hvor mange ganger mer masse må det være enn det som lyser?", svar: "Målt omtrent 226 km/s, ventet omtrent 94 km/s. Forholdet er 2,4, og $2{,}4^2 \\approx 5{,}8$. Det må være nesten seks ganger så mye masse som det som lyser." },
    { grad: 4, sp: "To forklaringer på at stjernene går for fort: A) Det finnes usynlig masse. B) Tyngdeloven er litt annerledes over store avstander. Hva slags observasjon kunne skilt mellom dem?", svar: "Hvis det er masse (A), kan den være et annet sted enn det som lyser. Hvis loven er annerledes (B), må trekket alltid peke mot det synlige stoffet. Man bør altså lete etter et sted der de to er skilt fra hverandre.\nDet finnes: Når to galaksehoper har kollidert, er gassen bremset opp i midten, mens lyset bak bøyes mest på sidene, der det er lite gass. Det taler for A.\nAndre gode svar: finne partikkelen i et laboratorium, eller finne en galakse helt uten virkningen." },
    { grad: 5, sp: "Lag en tabell med tre rader om noe du selv mener du vet: én ting du er svært sikker på, én som er godt støttet, og én du egentlig bare antar. Skriv hva som ville fått deg til å skifte mening om hver av dem.", svar: "Et eksempel: «Jorda er rund» (svært sikkert, mange uavhengige spor; det skulle svært mye til). «Jeg sover dårligere når jeg bruker telefonen sent» (jeg har merket det mange ganger, men aldri testet det; en uke med og en uke uten kunne snudd meg). «De i 1STA har lettere prøver» (har hørt det av én; å se prøvene ville avgjort det).\nPoenget er kolonnen om å skifte mening. Er svaret «ingenting», er det ikke kunnskap, men tro." }
  ] },
  { navn: "Atomene dine", ferd: ["nfs-stjerner"], antall: [1, 2, 2, 2, 2], inn: [
    `Etter big bang fantes det hydrogen, helium og en anelse litium. Ikke noe karbon, ikke noe oksygen, ikke noe jern. Med bare det kan du ikke lage en stein, et glass vann eller en kokk. Alt det andre måtte bakes. Ovnene er stjernene.

### En balanse som varer lenge

En stjerne begynner som en kald sky av gass. Tyngden trekker den sammen, og gass som presses sammen, blir varm. Ved rundt 10 millioner grader treffer hydrogenkjernene hverandre så hardt at de smelter sammen, selv om de er positivt ladde og dytter hverandre fra seg. Det heter **fusjon**.`,
    { f: F.bilde("protonkjede", { navn: true, anim: false }), t: "Fusjon i sola. Regnestykket til slutt: fire hydrogenkjerner inn, én heliumkjerne ut." },
    `Heliumkjernen veier 0,7 % mindre enn de fire hydrogenkjernene som gikk inn. Massen som mangler, er blitt til energi etter Einsteins formel $E = mc^2$. Siden $c^2$ er et svimlende tall, blir det mye energi av lite masse.`,
    { f: balanse(), t: "Tyngden trekker innover. Trykket fra den varme gassen dytter utover." },
    `Blir fusjonen litt for svak, vinner tyngden litt. Da presses kjernen sammen, blir varmere, og fusjonen øker igjen. Stjernen regulerer seg selv, omtrent som en termostat. Slik har sola holdt på i 4,6 milliarder år.`,
    { eks: "Sola stråler ut $3{,}8 \\cdot 10^{26}$ joule i sekundet. Hvor mye masse mister den hvert sekund? Er det farlig?", los: ["$m = \\frac{E}{c^2} = \\frac{3{,}8 \\cdot 10^{26}}{(3{,}00 \\cdot 10^8)^2} \\approx 4{,}2 \\cdot 10^9\\,\\text{kg}$", "Det er 4,2 *millioner tonn* i sekundet.", "Sola veier $2{,}0 \\cdot 10^{30}$ kg. På ett år, $3{,}2 \\cdot 10^7$ sekunder, mister den $1{,}3 \\cdot 10^{17}$ kg.", "Andelen er $\\frac{1{,}3 \\cdot 10^{17}}{2{,}0 \\cdot 10^{30}} \\approx 7 \\cdot 10^{-14}$ per år. Etter en milliard år er det mindre enn en titusendel. Den klarer seg."] },
    `### Massen bestemmer alt

Når hydrogenet i kjernen tar slutt, tar tyngden over. Hva som skjer da, avhenger av hvor tung stjernen er.`,
    { f: F.bilde("stjerneliv", { navn: true, anim: false }), t: "Lette stjerner øverst, tunge nederst." },
    `**Stjerner som sola** sveller opp til røde kjemper. Kjernen blir så varm at helium smelter sammen til karbon og oksygen. Så blåses de ytre lagene av, og kjernen blir liggende igjen som en **hvit dverg**, på størrelse med jorda. Sola har rundt fem milliarder år igjen til det.

**Tunge stjerner**, over omtrent åtte solmasser, blir varme nok til å fortsette: karbon til neon, oksygen til silisium, og silisium til jern. Hvert trinn går fortere enn det forrige. Silisium holder i noen dager.

Der stopper det. Kjernene rundt jern er de tettest bundne av alle, og å smelte dem sammen *krever* energi i stedet for å gi. Ovnen slukner på et øyeblikk. På under et sekund faller kjernen sammen, og resten av stjernen slynges ut i en **supernova**. Igjen ligger en nøytronstjerne eller et sort hull.`,
    { f: F.bilde("fusjonstjerne", { navn: true, anim: false }), t: "Lagene i en tung stjerne rett før slutten. Hvert lag er asken fra laget utenfor." },
    { regel: "**Stor masse:** kort liv, supernova. Millioner av år.\n\n**Liten masse:** langt liv, hvit dverg. Milliarder av år.\n\nEn tung stjerne har mer brennstoff, men sløser så mye at den likevel dør først.", navn: "Tung og kort, lett og lang" },
    `### Gull

Hva med det som er tyngre enn jern? Det må lages der det er enormt mange løse nøytroner på en gang. Torsdag 17. august 2017 fikk astronomene se hvor. Detektorer i USA og Italia fanget opp gravitasjonsbølger, små skjelvinger i selve rommet, fra to nøytronstjerner som kolliderte 130 millioner lysår unna. Under to sekunder senere kom et glimt av gammastråling. Teleskoper over hele verden snudde seg mot stedet, og i lyset lå fingeravtrykkene av nylagde, tunge grunnstoffer. Regnestykkene sier at det ble laget flere jordkloder med gull.

Gullet i en giftering er altså sannsynligvis laget i en slik kollisjon, før sola ble til.`,
    { f: F.bilde("nukleosyntese", { navn: true, anim: false }), t: "Hvor grunnstoffene i periodesystemet er laget." },
    { tab: [["Grunnstoff i kroppen", "Andel av massen", "Laget i"], ["oksygen", "65 %", "tunge stjerner"], ["karbon", "18 %", "stjerner av begge slag"], ["hydrogen", "10 %", "big bang"], ["nitrogen", "3 %", "mest stjerner som sola"], ["kalsium", "1,5 %", "supernovaer"], ["jern", "0,006 %", "supernovaer og hvite dverger som eksploderer"], ["jod", "0,00002 %", "mest nøytronstjerner som kolliderer"]], t: "Et menneske etter opprinnelse. Teller du *atomer* i stedet for masse, er over 60 % hydrogen." },
    `Hydrogenet i deg er nesten like gammelt som universet. Protonene ble til i det første sekundet, og har siden vært med på det meste. Jern gjør at blodet kan frakte oksygen. Jod trengs i stoffskiftet. Uten stjerner som eksploderer og kolliderer, ville du manglet begge.

### Slik vet vi det

Ingen har fulgt én stjerne fra start til slutt. Men du kan stå i en skog en ettermiddag og forstå hvordan trær lever, hvis du ser spirer, unge trær, gamle trær og stubber. Astronomer har millioner av stjerner i alle aldre. Når de sorteres etter temperatur og lysstyrke i et HR-diagram, danner det seg et mønster som passer med det modellene regner ut. Fargen gir temperaturen, linjene gir stoffene, og i en **stjernehop**, der alle er født samtidig, kan du se hvem som dør først: de blå og tunge.`,
    { gjor: "**Et spektroskop av en CD.** Du trenger en gammel CD eller DVD, en tom frokostblandingseske, svart papir og tape.\n\n1. Skjær en smal spalte (1 mm) øverst på den ene kortsiden av esken. Teip svart papir på hver side, så kantene blir skarpe.\n2. Skjær en skrå sprekk på 45–60° på den motsatte siden, og sett CD-en inn med den blanke siden mot spalten.\n3. Lag et kikkhull rett over CD-en, og se ned på den mens spalten peker mot lyset.\n4. Se på en LED-pære, en gammel glødepære, et stearinlys og en gatelampe. Tegn det du ser: en jevn regnbue, eller streker?\n\n**Risiko:** Se *aldri* mot sola, heller ikke via CD-en eller et speil. Det kan gi varig øyeskade på et øyeblikk. Skjær bort fra fingrene.\n**Avfall:** CD-en i restavfall eller på gjenvinningsstasjonen.", navn: "Gjør selv" }
  ], oppg: [
    { grad: 1, sp: "Hvilke to krefter holder en stjerne i balanse, og hvor kommer hver av dem fra?", svar: "Tyngden, som kommer fra stjernens egen masse, trekker innover. Trykket fra den varme gassen, som holdes varm av fusjonen, dytter utover." },
    { grad: 2, sp: "Sett i rekkefølge for en stjerne som sola: rød kjempe, gassky, hvit dverg, stjerne på hovedserien. Hvor er sola nå?", svar: "Gassky, stjerne på hovedserien, rød kjempe, hvit dverg. Sola er på hovedserien, omtrent halvveis." },
    { grad: 3, sp: "I en stjernehop er alle stjernene født samtidig. I hop A finnes det både blå og røde stjerner på hovedserien. I hop B er de blå borte, og det er mange røde kjemper. Hvilken hop er eldst? Forklar.", svar: "Hop B. Blå stjerner er tunge og bruker opp hydrogenet på noen millioner år. Når de er borte, må hopen være eldre enn levetiden deres. De røde kjempene er stjerner som nettopp har gått tom." },
    { grad: 4, sp: "En kjernefysisk reaktor på jorda spalter uran, en tung kjerne, og får energi. Sola slår sammen hydrogen, en lett kjerne, og får også energi. Forklar hvordan begge deler kan stemme. Bruk jern i forklaringen.", svar: "Kjernene er bundet ulikt sterkt, og jern er bundet sterkest. Alt som beveger seg *mot* jern, gir energi. Lette kjerner kommer nærmere jern når de slås sammen (fusjon). Tunge kjerner kommer nærmere når de deles (fisjon). Å gå bort fra jern koster energi, og derfor stopper fusjonen i en stjerne der." },
    { grad: 5, sp: "«Vi er laget av stjernestøv» står på mange plakater. Vurder setningen som naturviter. Hvor mye av den stemmer? Skriv en bedre setning som fortsatt ville passet på en plakat.", svar: "Regnet i masse stemmer det for rundt 90 %: oksygen, karbon, nitrogen, kalsium og resten er laget i stjerner. Men hydrogenet, 10 % av massen og over 60 % av atomene, er fra big bang og har kanskje aldri vært i en stjerne. «Støv» er også unøyaktig: mye var gass.\nForslag: «En tidel av deg er fra big bang. Resten har vært i en stjerne.» Eller: «Du er 90 % aske.»" }
  ] },

  { navn: "Test deg selv", km: "KM13887 KM13878", inn: [
    `Oppgavene er blandet. Mange av dem spør egentlig om det samme: Hva er det vi har *sett*, og hva er det vi har *sluttet* oss til?

Ingen har sett et univers bli til, og ingen har vært inne i en stjerne. Det vi har, er lys, og noen få tall om det: bølgelengden, styrken, retningen og når det kom fram. Alt annet i dette kapitlet er bygd oppå. Blir du bedt om å *gjøre rede for* en teori, er det derfor lurt å begynne med det som er målt, gå videre til forklaringen, og si til slutt hva den ikke dekker. Tre setninger i den rekkefølgen er bedre enn en side i en annen.`,
    { tab: [["Ser du …", "tenk på …"], ["bølgelengder i nm, «målt» og «på jorda»", "$z$, så fart, så avstand"], ["2,7 K, mikrobølger", "etterlyset fra da tåka lettet"], ["25 %, protoner og nøytroner", "helium fra de første minuttene"], ["farge på en stjerne", "blå er varm, rød er kald"], ["tung eller lett stjerne", "kort og voldsomt, langt og rolig"], ["hvor er stoffet laget?", "big bang, stjerne, supernova, kollisjon"]] },
    { feil: "Big bang var en eksplosjon i tomt rom, og universet er røyken.", rett: "Det var ikke noe rom utenfor. Rommet selv utvider seg, overalt, og det var like tett overalt." },
    { feil: "Rødforskyvning betyr at galaksen er rød.", rett: "Den betyr at linjene er flyttet mot lengre bølger. En blå galakse kan ha stor rødforskyvning. Se på linjene, ikke på fargen." },
    { eks: "«En stjerne måles til å være 14,2 ± 0,9 milliarder år gammel. En nettside skriver at big bang-teorien er knust.» Vurder.", navn: "Slik tenker du når én måling står mot mange", los: ["**Hva er sett?** Lys fra en stjerne. Alderen er regnet ut med en modell av hvordan stjerner eldes.", "**Usikkerheten:** Fra 13,3 til 15,1 milliarder år.", "**Sammenlign:** Universet er 13,8. Det ligger godt inne i området, så det er ingen motsigelse.", "**Hvor mye står på den andre siden?** Tre uavhengige spor med millioner av målinger.", "**Svar:** Målingen passer med begge deler. Stjernen er trolig svært gammel, noe yngre enn universet. Nettsiden har lest tallet, men ikke det som står bak ±."] },
    `### Loggen: 96 døgn uten et eneste rop

*Tirsdag 16. desember 2025. Mørketid. Minus 4 og vind fra øst.*

Eirin har skrevet *0* i loggen 96 dager på rad. Det er kjedelig å skrive null. Tormod sier at det er de viktigste tallene hun har.`,
    { f: ropslutt(), t: "Det kom ingen svakere rop mot slutten. Det var fullt trykk til klokka 14.20, og så ingenting." },
    `Hun har brukt høsten på å se på *når* det stoppet. Senderen ropte oftere jo høyere sola sto. Det tyder på solceller. Da burde den ha blitt stadig fattigere utover høsten og tiet da sola gikk ned for godt, den 24. oktober. Men den stoppet seks uker før. Sola sto 15 grader over horisonten den ettermiddagen. Natta før hadde den hatt nok strøm til å rope i mørke.

«Et batteri tåler ikke kulde», sier Kasper. Det var sju plussgrader den ettermiddagen.

Noor har funnet noe annet. Hun har gått tilbake til værdataene fra 19. august. Vinden kom fra nordnordvest, 8 meter i sekundet, hele dagen. En ballong ville drevet mot sørsørøst, inn over fjellene. Prikken for rett vestover. Dagen etter var vinden nesten den samme, og da kom prikken *tilbake*. En ballong har ikke noe den skulle ha sagt om hvor den vil.

Tormod stryker ballongen. Så er det bare ett navn igjen på lista.`,
    mistenkt([["-Ballong på avveie", "kan ha solceller og driver med vinden", "gikk på tvers av vinden, og kom tilbake"], ["Glemt måle-instrument med solceller", "roper mest når sola står høyt, små pakker", "stoppet for tidlig, og hvem bar det?"]]),
    `«Da er det det», sier Kasper fornøyd.

«Nei», sier Eirin. «Da er det det eneste vi har *kommet på*.»

Det er en vanlig felle. Å stryke alle unntatt én beviser bare at den siste er skyldig hvis lista er fullstendig. Og en liste over det folk har kommet på, er aldri det.

Så hun gjør det som skiller en gjetning fra en hypotese. Hun skriver ned hva som må skje hvis den er riktig, *før* det skjer:

*Hvis det er et instrument med solceller som ligger her et sted, skal det våkne når sola kommer tilbake. Sola er over horisonten igjen 17. februar. I midten av april er den oppe hele døgnet. Hører vi ingenting innen 1. mai, er hypotesen feil.*

Hun skriver under, og Tormod skriver under som vitne. Så går de og spiser.`
  ], oppg: [
    { grad: 1, sp: "Sett i rekkefølge, eldst først: sola blir til, bakgrunnsstrålingen slipper fri, de første heliumkjernene, de første stjernene.", svar: "De første heliumkjernene (minutter), bakgrunnsstrålingen (380 000 år), de første stjernene (noen hundre millioner år), sola (for 4,6 milliarder år siden)." },
    { grad: 2, sp: "Den røde hydrogenlinja (656 nm) måles til 689 nm. Regn ut $z$, farten og avstanden.", svar: "$z = \\frac{33}{656} \\approx 0{,}050$. $v \\approx 15\\,000$ km/s. Avstanden er omtrent $15\\,000 : 21{,}5 \\approx 700$ millioner lysår." },
    { grad: 3, sp: "Lyset fra kvasaren DA 193 har brukt 11,0 milliarder år på veien. Universet er 13,8 og jorda 4,6 milliarder år.\na) Hvor gammelt var universet da lyset ble sendt?\nb) Hvor stor del av reisen var over da jorda ble til?", svar: "a) 13,8 − 11,0 = 2,8 milliarder år.\nb) Da var det gått 11,0 − 4,6 = 6,4 milliarder år av reisen, og 6,4 : 11,0 ≈ 58 %." },
    { grad: 3, sp: "Det kom ingen svakere eller sjeldnere rop de siste dagene før 11. september. Hvorfor er det en viktig opplysning? Hva ville du ventet å se hvis batteriet gikk sakte tomt?", svar: "Et batteri som går tomt, eller solceller som får mindre lys, gir gradvis færre eller svakere rop. En brå slutt tyder på at noe *skjedde*: Senderen ble ødelagt, slått av, eller flyttet ut av rekkevidde." },
    { grad: 4, sp: "Eirin skriver ned forutsigelsen og datoen på forhånd, med vitne. Hvorfor er det bedre enn å vente og se hva som skjer? Sammenlign med hvordan bakgrunnsstrålingen støttet big bang-teorien.", svar: "Når forutsigelsen står skrevet, kan hun ikke pynte på den etterpå («den var sikkert ødelagt av kulda»). Hun har gitt hypotesen en ekte sjanse til å feile.\nBig bang-teorien sa at det måtte finnes en stråling på noen få kelvin før noen hadde målt den. At den ble funnet, veide derfor mye mer enn om forklaringen hadde kommet etterpå. Mange forskningsfelt krever i dag at planen registreres på forhånd, av samme grunn." },
    { grad: 5, sp: "«Vi har strøket alle unntatt én, så da må det være den.» Skriv en kort tekst om når denne måten å tenke på er gyldig, og når den er farlig. Bruk mørk materie og lista til Tormod som eksempler.", svar: "Den er gyldig når alle mulighetene er kjent: Er det tre dører, og to er låst, gikk hun ut den tredje. Den er farlig når lista er laget av det noen har kommet på.\nMørk materie: Å stryke kjente partikler og støv beviser ikke én bestemt ny partikkel. Kanskje er det flere slag, eller loven som er feil. Derfor leter forskerne etter *direkte* spor.\nLista til Tormod: Glemt instrument er det eneste som er igjen, men det finnes tre ting som ikke passer. Da er det mer sannsynlig at noen mangler på lista. Det bør få dem til å se på gamle streker en gang til." }
  ] }
  ],
  sam: ["**Rødforskyvning** er at lyset blir strukket sammen med rommet. Jo lenger unna, desto mer.", "**Big bang-teorien** bygger på tre spor: rødforskyvningen, bakgrunnsstrålingen på 2,7 K og 25 % helium.", "Universet er 13,8 milliarder år, jorda 4,6.", "**Mørk materie** (27 %) merkes på tyngden. **Mørk energi** (68 %) får utvidelsen til å øke. Ingen vet hva de er.", "Stjerner lyser av **fusjon**. Tyngden trekker inn, trykket dytter ut.", "Tunge stjerner lever kort og ender som **supernovaer**. Sola ender som en **hvit dverg**.", "Hydrogen er fra big bang. Karbon, oksygen og jern er laget i stjerner, og gull i kollisjoner mellom nøytronstjerner.", "At én mulighet er igjen på lista, beviser ingenting hvis lista ikke er fullstendig."],
  samf: flytkort([["big bang\nH og He", "#fdf0c8"], ["stjerner\nC, O … Fe", "#f6dccb"], ["supernova,\nkollisjon", "#e3dcf0"], ["ny sky\nmed støv", "#dbe8f5"], ["sola, jorda\nog du", "#dcead4"]], { alt: "Fra big bang med hydrogen og helium, til stjerner som lager karbon, oksygen og jern, til supernovaer og kollisjoner, til en ny sky med støv, og til slutt sola, jorda og du" })
}
]];
}
