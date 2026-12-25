/* Biologi 2, kapittel 3. Hva står det i DNA-et som henger ved skjellet? Ekte: Hershey og Chase 1952, Chargaff, Franklin, Watson og Crick 1953, Meselson og Stahl 1958, Nirenberg og Matthaei 1961, Jacob og Monod 1961, Lien m.fl. 2016 (laksens genom), Nilsen m.fl. 2007 (saltvannspumpen i gjellene). Figuren av pumpene er skjematisk etter Nilsen. Tegnesakene kommer fra biologi-2.js. */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, LILLA, BRUN, MORK, HVIT, HAV, JORD, SERIF, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, flytkort, blande, lapper, diagram, soyler, skjell, skjellfig, konvolutt, KFELT, stengtkart } = BOKER["biologi-2"].v;
const KODE = (() => { const b = "UCAG", a = "FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG", n = { F: "Phe", L: "Leu", S: "Ser", Y: "Tyr", "*": "stopp", C: "Cys", W: "Trp", P: "Pro", H: "His", Q: "Gln", R: "Arg", I: "Ile", M: "Met", T: "Thr", N: "Asn", K: "Lys", V: "Val", A: "Ala", D: "Asp", E: "Glu", G: "Gly" }, u = {}; [...b].forEach((x, i) => [...b].forEach((y, j) => [...b].forEach((z, k) => { u[x + y + z] = n[a[i * 16 + j * 4 + k]]; }))); return u; })();
const kodetabell = (merk = []) => { const b = "UCAG", f = { U: "#ead9f3", C: "#d6e6f8", A: "#d9eed6", G: "#fbe7bd" }; let u = TX(340, 18, "andre base", { s: 18 }); [...b].forEach((y, j) => { u += R(52 + j * 146, 26, 142, 30, f[y], 5, 1.8) + TX(123 + j * 146, 48, y, { s: 20 }); });
  [...b].forEach((x, i) => { const Y = 62 + i * 104; u += R(16, Y, 32, 100, f[x], 5, 1.8) + TX(32, Y + 57, x, { s: 20 }); [...b].forEach((y, j) => { const X = 52 + j * 146; u += R(X, Y, 142, 100, "#fff", 5, 1.6); [...b].forEach((z, k) => { const c = x + y + z, yy = Y + 22 + k * 24, a = KODE[c]; u += (merk.includes(c) ? R(X + 4, yy - 17, 134, 22, "#ffe27a", 3, 0) : a === "stopp" ? R(X + 4, yy - 17, 134, 22, "#f8d3cb", 3, 0) : c === "AUG" ? R(X + 4, yy - 17, 134, 22, "#cfeacb", 3, 0) : "") + TX(X + 12, yy, c, { s: 18, a: "start" }) + TX(X + 130, yy, a, { s: 18, a: "end", v: 500 }); }); }); });
  return fig(640, 480, u + `<g transform="translate(10 270) rotate(-90)">${TX(0, 0, "første base", { s: 18 })}</g>`, "Kodontabellen med alle 64 kodonene og aminosyren hvert av dem betyr. AUG er start og betyr metionin. UAA, UAG og UGA er stopp" + (merk.length ? ". Merket: " + merk.join(", ") : ""), 620); };
const ror = (x, y, l, t, h = 150) => R(x - 26, y, 52, h, "#eef4f8", 22, 2.2) + R(x - 26, y, 52, 20, "#eef4f8", 0, 0) + strek(`M${x - 26} ${y + 24}V${y}h52v24`, S, 2.2) + l.map(([p, b, f]) => R(x - 22, y + p, 44, b, f, 2, 0)).join("") + (t ? TX(x, y + h + 24, t, { s: 17 }) : "");
const TUNG = "#b0405e", LETT = "#5f9fc9", MIDT = "#8a5aa6";
const meselson = () => { const L = [["før", [[112, 14, TUNG]]], ["etter 1", [[84, 14, MIDT]]], ["etter 2", [[84, 9, MIDT], [54, 9, LETT]]], ["etter 3", [[84, 5, MIDT], [54, 13, LETT]]]]; return fig(640, 236, L.map(([t, l], i) => ror(190 + i * 122, 30, l, t)).join("") + TX(130, 92, "bare ¹⁴N", { s: 17, a: "end", f: LETT }) + TX(130, 124, "halvt om halvt", { s: 17, a: "end", f: MIDT }) + TX(130, 154, "bare ¹⁵N", { s: 17, a: "end", f: TUNG }) + [90, 119, 149].map(y => strek(`M136 ${y}H620`, S, 1, 'stroke-dasharray="3 6" opacity=".45"')).join("") + TX(380, 230, "antall celledelinger i lett næring", { s: 17, v: 500 }), "Fire rør. Før forsøket ligger alt DNA lavt, i tungt bånd. Etter én deling ligger alt i midten. Etter to ligger halvparten i midten og halvparten øverst. Etter tre ligger en firedel i midten og resten øverst", 620); };
const tremodeller = () => { const tr = (x, y, a, b) => strek(`M${x - 5} ${y}v52`, a, 5) + strek(`M${x + 5} ${y}v52`, b, 5), bl = (x, y, o) => seri(4, i => strek(`M${x - 5} ${y + i * 13}v12`, (i + o) % 2 ? TUNG : LETT, 5) + strek(`M${x + 5} ${y + i * 13}v12`, (i + o) % 2 ? LETT : TUNG, 5)), rad = (x, t, u) => R(x, 2, 202, 214, "#f7f9fb", 10, 1.8) + TX(x + 101, 26, t, { s: 18 }) + tr(x + 101, 40, TUNG, TUNG) + pil(x + 80, 98, x + 60, 122, S, 2) + pil(x + 122, 98, x + 142, 122, S, 2) + u; return fig(640, 220, rad(2, "konservativ", tr(56, 130, TUNG, TUNG) + tr(150, 130, LETT, LETT) + TX(103, 206, "to bånd: tungt og lett", { s: 16, v: 500 })) + rad(219, "semikonservativ", tr(273, 130, TUNG, LETT) + tr(367, 130, LETT, TUNG) + TX(320, 206, "ett bånd i midten", { s: 16, v: 500 })) + rad(436, "spredt", bl(490, 130, 0) + bl(584, 130, 1) + TX(537, 206, "ett bånd i midten", { s: 16, v: 500 })), "Tre forslag til hvordan DNA kopieres. Konservativ: den gamle spiralen er hel og den nye er helt ny. Semikonservativ: hver kopi har én gammel og én ny tråd. Spredt: gamle og nye biter om hverandre i begge", 620); };
const fag = (x, y, s, hode, dna) => G(x, y, s, P("M0 -26L17 -14V6L0 18L-17 6V-14Z", hode, 2) + strek("M-8 -8C0 -16 8 -4 0 0S-6 8 6 6", dna, 2.6) + R(-4, 18, 8, 24, hode, 0, 1.8) + strek("M-4 42L-18 54M4 42L18 54M0 42V56", S, 1.8));
const hershey = () => { const rad = (y, h, d, t, s) => TX(4, y + 4, t, { s: 17, a: "start" }) + fag(210, y - 8, .9, h, d) + pil(240, y, 272, y) + E(336, y + 6, 52, 30, "#fdf3e2", 2.2) + fag(336, y - 40, .55, h, d) + strek(`M336 ${y - 12}q-10 12 4 18t2 12`, d, 2.6) + pil(398, y, 430, y) + s; const kule = (y, a, b) => P(`M452 ${y - 44}h54v66q0 18 -27 18t-27 -18z`, "#eef4f8", 2.2) + E(479, y + 26, 20, 9, b, 1.8) + [[464, -22], [488, -30], [478, -8]].map(([x, v]) => C(x, y + v, 5, a, 1.4)).join(""); return fig(640, 292, rad(76, "#f2b134", "#9aa5ae", "³⁵S i\nproteinet", kule(76, "#f2b134", "#e8dcc6") + TX(518, 58, "stråling i\nvæsken", { s: 17, a: "start" })) + rad(216, "#cdd5db", "#c4402f", "³²P i\nDNA-et", kule(216, "#cdd5db", "#c4402f") + TX(518, 226, "stråling i\ncellene", { s: 17, a: "start" })) + strek("M4 146H636", S, 1.2, 'stroke-dasharray="5 6" opacity=".5"') + TX(210, 286, "bland", { s: 16, v: 500 }) + TX(336, 286, "rist løs", { s: 16, v: 500 }) + TX(479, 286, "sentrifuger", { s: 16, v: 500 }), "To utgaver av forsøket. Øverst er proteinet i viruset radioaktivt, og strålingen havner i væsken utenfor bakteriene. Nederst er DNA-et radioaktivt, og strålingen havner inne i bakteriene", 620); };
const lesramme = () => { const rute = (y, l, f, t) => TX(4, y + 24, t, { s: 17, a: "start" }) + l.map(([k, a], i) => R(170 + i * 92, y, 86, 34, f[i] || "#fff", 5, 1.8) + TX(213 + i * 92, y + 23, k, { s: 18 }) + TX(213 + i * 92, y + 54, a, { s: 17, v: 500 })).join(""); const n = "#eef4f8", e = "#f8d3cb"; return fig(640, 268, rute(4, [["AUG", "Met"], ["UCA", "Ser"], ["GAC", "Asp"], ["UGG", "Trp"], ["AAA", "Lys"]], [n, n, n, n, n], "vanlig") + rute(74, [["AUG", "Met"], ["UCA", "Ser"], ["GUC", "Val"], ["UGG", "Trp"], ["AAA", "Lys"]], [n, n, e, n, n], "én byttet") + rute(144, [["AUG", "Met"], ["UCA", "Ser"], ["GAC", "Asp"], ["UGA", "stopp"]], [n, n, n, e], "til stopp") + rute(210, [["AUG", "Met"], ["UCG", "Ser"], ["ACU", "Thr"], ["GGA", "Gly"], ["AAU", "Asn"]], [n, e, e, e, e], "én borte"), "Fire varianter av samme mRNA. Den vanlige gir Met, Ser, Asp, Trp, Lys. Byttes én base, blir én aminosyre en annen. Blir et kodon til stopp, blir kjeden kortere. Forsvinner én base, blir alt etterpå forskjøvet", 620); };
const smoltbryter = () => diagram({ x: [2, 6, 1], xt: v => ["", "", "feb.", "mars", "april", "mai", "juni"][v], y: [0, 100, 25], xn: "måned, før smolten går ut", yn: "mengde mRNA (prosent av det høyeste)", b: 540, h: 290, L: 50, serier: [{ p: [[2, 100], [3, 86], [4, 60], [5, 36], [6, 25]], f: BLA, glatt: false, navn: "ferskvannspumpen", sted: [2.72, 74] }, { p: [[2, 25], [3, 48], [4, 92], [5, 100], [6, 62]], f: ORANSJE, glatt: false, navn: "saltvannspumpen", sted: [4.85, 80] }], alt: "To kurver fra februar til juni. Mengden mRNA for ferskvannspumpen synker jevnt. Mengden for saltvannspumpen stiger og er høyest i april og mai" });
const fenokurver = () => { const X = v => 340 + v * 10, g = x => Math.exp(-((x - 14) ** 2) / 50); let d = ""; for (let i = 0; i <= 28; i++) d += `${i ? "L" : "M"}${X(i)} ${rd(200 - g(i) * 130)}`; return fig(640, 250, TX(130, 24, "ett gen: to grupper", { s: 18 }) + R(50, 74, 60, 126, "#c7a3de", 2, 2) + R(150, 158, 60, 42, "#fff", 2, 2) + TX(80, 224, "lilla", { s: 17 }) + TX(180, 224, "hvit", { s: 17 }) + strek("M30 60V200H232", S, 2.2) + TX(480, 24, "mange gener og miljø: jevn variasjon", { s: 18 }) + P(d + `L${X(28)} 200L${X(0)} 200Z`, "#cfe0f2", 2.4, BLA) + strek("M330 60V200H626", S, 2.2) + TX(480, 224, "høyde", { s: 17 }), "Til venstre to søyler for lilla og hvite blomster. Til høyre en klokkeformet kurve for høyde", 600); };
BOKER["biologi-2"].mer = [...(BOKER["biologi-2"].mer || []), () => [

/* ==================== 3 FRA GEN TIL EGENSKAP ==================== */
{ navn: "Fra gen til egenskap", f: F.bilde("kromosom", { navn: true, anim: false }),
  laer: ["forklare hvordan DNA er bygd og blir kopiert, og hvilke forsøk som viste det", "følge et gen gjennom transkripsjon, spleising og translasjon, og bruke kodontabellen", "forutsi hva ulike mutasjoner gjør med et protein", "gjøre rede for hvor genetisk variasjon kommer fra, og hva miljøet gjør", "forklare hvordan gener slås av og på hos bakterier, planter og dyr"],
  inn: [
    `Når en fisker skraper skjell av en laks, følger det med slim og hudceller. De tørker inn i konvolutten. I kjernen til hver av dem ligger hele oppskriften på fisken.

Ingen tenkte på det da konvoluttene ble sendt inn. DNA kunne ikke leses på 1970-tallet, i hvert fall ikke fra en tørr hudrest på størrelse med et sandkorn. I dag går det helt fint, selv når skjellet har ligget i flere tiår. Hvordan det gjøres, kommer i neste kapittel.

Først må vi vite hva det er vi leser. Laksen har omtrent tre milliarder basepar, nesten like mange som du. Og den har en merkelig historie: For rundt 80 millioner år siden ble hele arvestoffet doblet hos en forfar til laks, ørret og røye. Den fikk to av alt. Mange av de ekstra genene er blitt borte siden, men tusenvis er der fortsatt, og noen har fått nye oppgaver.

Hvordan kan en rekkefølge av fire bokstaver bli til en fisk som finner hjem?`
  ],
  del: [
  { navn: "DNA og kopieringen", ferd: ["bi2-dna"], antall: [2, 1, 1, 1, 1], inn: [
    `Rundt 1950 visste biologer at kromosomer inneholder både DNA og protein. De fleste ville satset på proteinet. Det har tjue slags byggesteiner, DNA bare fire. Hvordan kunne noe så ensformig være oppskriften på alt liv?

### En miksmaster avgjør saken

I 1952 brukte Alfred Hershey og Martha Chase et virus som angriper bakterier. Viruset er bare DNA pakket i protein. Det fester seg utenpå bakterien og sprøyter noe inn, og en halvtime senere er bakterien full av nye virus. Hva var det som ble sprøytet inn?

Protein inneholder svovel, men ikke fosfor. DNA inneholder fosfor, men ikke svovel. Derfor merket de noen virus med radioaktivt svovel, ³⁵S, og andre med radioaktivt fosfor, ³²P. Virusene fikk feste seg. Så ble alt kjørt i en vanlig kjøkkenmikser, slik at de tomme skallene løsnet, og bakteriene ble sentrifugert ned til en klump på bunnen.`,
    { f: hershey(), t: "Svovelet ble igjen utenfor. Fosforet kom inn, og fantes også i mange av de nye virusene." },
    `Det var DNA som gikk inn. Da måtte det være DNA som bar oppskriften.

### Bygningen

Byggesteinen i DNA heter **nukleotid** og består av et fosfat, sukkeret **deoksyribose** og en **base**. Fosfat og sukker danner ryggraden. Basene stikker innover, og det er rekkefølgen på dem som er informasjonen.`,
    { f: F.bilde("dnabit", { navn: true, anim: false }), t: "Fire basepar. Trådene ligger motsatt vei av hverandre." },
    `Kjemikeren Erwin Chargaff hadde målt DNA fra mange arter og funnet noe rart: Det var alltid like mye A som T, og like mye G som C. Rosalind Franklin tok røntgenbilder som viste at molekylet var en spiral med ryggraden på utsiden. I 1953 satte James Watson og Francis Crick brikkene sammen, blant annet ved hjelp av Franklins målinger, som de hadde fått se uten at hun visste om det. A passer med T, G passer med C. **Hydrogenbindinger** holder dem sammen, to mellom A og T og tre mellom G og C.`,
    { eks: "I DNA fra en laks er 28 % av basene A. Hvor mange prosent er T, G og C?", navn: "Chargaffs regel", los: ["**T er lik A:** 28 %.", "**Til sammen:** A og T er 56 %.", "**Resten:** G og C er $100 - 56 = 44\\,\\%$, og de er like store: 22 % hver.", "**Når gjelder det ikke?** Når det bare er én tråd, som i RNA og hos noen virus. Da har ikke basene en makker, og tallene kan være hva som helst."] },
    `### Hver tråd er en mal

Trådene går motsatt vei. Den ene går fra 5′ til 3′ («fem merket» til «tre merket»), den andre fra 3′ til 5′. Tallene er numre på karbonatomene i sukkeret. Det betyr noe, for enzymene som bygger DNA, kan bare feste nye nukleotider i **3′-enden**.

Kjenner du den ene tråden, kjenner du den andre. Watson og Crick skrev at dette straks antydet hvordan arvestoffet kan kopieres. Men det fantes tre muligheter.`,
    { f: tremodeller(), t: "Rødt er gammelt, blått er nytt. Hva skal vi se etter én kopiering?" },
    `Matthew Meselson og Franklin Stahl skilte dem fra hverandre i 1958. De dyrket bakterier i mange generasjoner med tungt nitrogen, ¹⁵N, i næringen, til alt DNA-et var tungt. Så flyttet de bakteriene over til vanlig nitrogen, ¹⁴N. Etter hver celledeling tok de ut litt, og sentrifugerte DNA-et i en saltløsning som er tettest nederst. Hvert molekyl stanser der det er like tungt som løsningen rundt.`,
    { f: meselson(), t: "Resultatet. Bare én av de tre modellene passer med alle rørene." },
    { eks: "Hvilke av de tre modellene blir felt av rør nummer to, og hvilken av rør nummer tre?", navn: "Slik felles en hypotese", los: ["**Etter én deling:** Det er bare ett bånd, i midten. Konservativ kopiering skulle gitt to bånd, ett tungt og ett lett. Den er felt.", "**To igjen:** Både semikonservativ og spredt gir ett bånd i midten. Ett forsøk til trengs.", "**Etter to delinger:** Spredt kopiering skulle gitt ett bånd som gled gradvis oppover. I stedet er det to: ett i midten og ett lett. Den er felt.", "**Igjen:** Semikonservativ kopiering. Hver ny spiral har én gammel og én ny tråd."] },
    `### Maskineriet

**Helikase** åpner spiralen. **DNA-polymerase** setter inn nukleotidene som passer. Den kan ikke begynne av seg selv, så først legges det en kort bit RNA, en **primer**.

Siden polymerasen bare bygger i én retning, går det greit på den ene siden. Den lages i ett strekk og heter **ledetråden**. På den andre siden, **lagtråden**, må den stadig hoppe tilbake og lage korte biter, **Okazaki-fragmenter**. **Ligase** limer dem sammen når primerne er byttet ut med DNA.`,
    { f: F.bilde("replikasjon", { navn: true, anim: false }), t: "Ledetråden lages i ett. Lagtråden lages baklengs, bit for bit." },
    `Polymerasen leser korrektur underveis, og andre enzymer reparerer etterpå. Til slutt gjenstår omtrent én feil per milliard baser. De feilene er opphavet til all variasjon.`,
    { tenk: "Det finnes bakterier som lever i kokende kilder. Mange av dem har mye G og C i de delene av arvestoffet som må holde seg i form. Hvorfor kan det være en fordel?", svar: "G og C holdes sammen av tre hydrogenbindinger, A og T av to. Deler med mye G–C trenger høyere temperatur før de løsner. Det gjelder særlig RNA som må beholde en bestemt form. (Hele genomet til slike bakterier har ikke alltid mye G–C, så andre ting hjelper også til.)" }
  ], oppg: [
    { grad: 1, sp: "Skriv den motsatte tråden: 5′-ATG CCG TTA GAC-3′. Merk endene.", svar: "3′-TAC GGC AAT CTG-5′" },
    { grad: 2, sp: "Koble enzymet til jobben: helikase, DNA-polymerase, ligase, primase.\na) limer sammen Okazaki-fragmenter\nb) åpner spiralen\nc) lager en kort bit RNA som start\nd) setter inn nukleotider som passer", svar: "a) ligase\nb) helikase\nc) primase\nd) DNA-polymerase" },
    { grad: 3, sp: "I forsøket til Meselson og Stahl deler bakteriene seg fire ganger i lett næring. Hvor stor del av DNA-et ligger da i det midterste båndet? Lag en regel for $n$ delinger.", svar: "To av de gamle trådene finnes fortsatt, i hver sin spiral. Etter fire delinger er det $2^4 = 16$ spiraler, så $\\frac{2}{16} = \\frac{1}{8}$ ligger i midten.\nRegel: $\\frac{2}{2^n} = \\frac{1}{2^{n-1}}$ for $n \\ge 1$." },
    { grad: 4, sp: "Hva ville Hershey og Chase ha sett hvis arvestoffet var protein? Hva hvis både DNA og protein måtte inn? Forklar også hvorfor de ikke kunne ha brukt radioaktivt karbon.", svar: "Var det protein, ville ³⁵S fulgt med cellene ned i klumpen, og ³²P blitt igjen i væsken.\nMåtte begge inn, ville begge merkene ligget i klumpen.\nKarbon finnes både i DNA og i protein. Da ville strålingen vært der uansett, og forsøket kunne ikke skilt dem." },
    { grad: 5, sp: "Kopieringen gjør omtrent én feil per milliard baser. Laksen har omtrent 6 milliarder baser per celle (to sett). En laksehunn på 6 kg kan ha 9000 egg.\na) Omtrent hvor mange nye feil blir det hver gang en celle deler seg?\nb) Drøft: Er det en fordel eller en ulempe for arten at kopieringen ikke er perfekt?", svar: "a) Omtrent 6 per deling.\nb) For det enkelte individet er feil oftest uten virkning, noen ganger skadelige og sjelden nyttige. For arten er de nødvendige: Uten nye varianter har naturlig utvalg ingenting å velge mellom når miljøet endrer seg.\nMen flere feil er ikke bedre. Med mye høyere feilrate ville hvert egg fått så mange skader at få overlevde. Enzymene som retter feil, koster energi, og nivået er trolig et resultat av at begge ytterpunktene er dårlige.\nEt godt svar skiller mellom individ og bestand." }
  ] },

  { navn: "Fra gen til protein", ferd: ["bi2-proteinsyntese"], antall: [2, 1, 1, 1, 1], inn: [
    `Et **gen** er et stykke DNA som koder for et protein eller et RNA som gjør en jobb. DNA-et forlater aldri kjernen. Cellen lager i stedet en avskrift, og avskriften går ut til ribosomene, der proteinet bygges. Først **transkripsjon** (avskrift), så **translasjon** (oversettelse).

### Transkripsjon

**RNA-polymerase** fester seg ved starten av genet og åpner spiralen. Den leser den ene tråden, **templattråden**, og bygger et RNA som passer til. RNA skiller seg fra DNA på tre måter: Sukkeret er ribose, det er oftest bare én tråd, og det har **U** i stedet for T.`,
    { f: F.bilde("transkripsjon", { navn: true, anim: false }), t: "mRNA bygges mot templattråden. Det blir likt den kodende tråden, med U for T." },
    { eks: "Den kodende tråden i et (svært kort) gen er 5′-ATG TCA GAC TGG AAA TAA-3′. Skriv templattråden og mRNA.", navn: "Fra DNA til mRNA", los: ["**Templattråden** passer til den kodende: 3′-TAC AGT CTG ACC TTT ATT-5′.", "**mRNA** passer til templattråden, med U for T: 5′-AUG UCA GAC UGG AAA UAA-3′.", "**Kontroll:** mRNA er likt den kodende tråden når du bytter T med U. Det er en rask måte å sjekke seg selv på.", "**Se etter hvilken tråd du får oppgitt.** Det er den vanligste feilen på prøver."] },
    `### Spleising

Hos dyr, planter og sopp er det første RNA-et for langt. Biter som ikke skal være med, **intronene**, klippes ut, og **eksonene** settes sammen. RNA-et får også en hette foran og en hale bak som beskytter det.

Eksonene kan settes sammen på flere måter. Det kalles **alternativ spleising**, og det gjør at ett gen kan gi flere ulike proteiner. Mennesker har bare rundt 20 000 gener som koder for proteiner, men lager mange flere proteiner enn det.`,
    { f: F.bilde("spleising", { navn: true, anim: false }), t: "Intronene klippes ut før mRNA forlater kjernen." },
    `### Koden

Hvordan kan fire baser bety tjue aminosyrer? Én base om gangen gir bare 4 muligheter. To gir $4^2 = 16$. Tre gir $4^3 = 64$, og det er nok. mRNA leses altså tre og tre. Tre baser heter et **kodon**.

I 1961 knekte Marshall Nirenberg og Heinrich Matthaei den første bokstaven. De laget et RNA som bare besto av U, og blandet det med saften fra knuste bakterier og aminosyrer. Ut kom en kjede med bare én aminosyre: fenylalanin. UUU måtte bety Phe. I løpet av noen få år var hele tabellen fylt ut.`,
    { f: kodetabell(), t: "Kodontabellen gjelder for mRNA, lest fra 5′ til 3′. Grønt er start, rødt er stopp.", stor: true },
    { regel: "1. Finn **AUG**. Der starter det.\n2. Del resten i grupper på tre.\n3. Finn første base til venstre, andre base øverst, og let etter kodonet i ruten.\n4. Stopp ved **UAA**, **UAG** eller **UGA**. De gir ingen aminosyre.\n\nTabellen gjelder *mRNA*. Får du DNA, må du lage mRNA først.", navn: "Slik bruker du kodontabellen" },
    { eks: "Hvilken kjede gir mRNA fra forrige eksempel: 5′-AUG UCA GAC UGG AAA UAA-3′?", f: kodetabell(["UCA", "GAC", "UGG", "AAA"]), navn: "Fra mRNA til protein", los: ["**AUG:** start, og metionin (Met).", "**UCA:** U til venstre, C øverst: serin (Ser).", "**GAC:** aspartat (Asp). **UGG:** tryptofan (Trp). **AAA:** lysin (Lys).", "**UAA:** stopp.", "**Svar:** Met–Ser–Asp–Trp–Lys. Seks kodoner gir fem aminosyrer, for det siste er bare et punktum."] },
    `De fleste aminosyrene har flere kodoner. Koden er altså ikke entydig baklengs: Kjenner du proteinet, kan du ikke vite nøyaktig hvilket DNA det kom fra.

### Translasjon

**tRNA** er oversetteren. I den ene enden har det tre baser, **antikodonet**, som passer til kodonet. I den andre henger aminosyren som hører til. Ribosomet går langs mRNA-et, kodon for kodon, og setter aminosyrene sammen. Ved stoppkodonet slippes kjeden, og den folder seg til den formen som avgjør hva den kan gjøre.`,
    { f: F.bilde("translasjon", { navn: true, anim: false }), t: "Ribosomet leser tre baser om gangen. tRNA kommer med riktig aminosyre." },
    `Nesten alt som lever, bruker den samme koden. En bakterie kan lese et gen fra en laks og lage det samme proteinet. Det er et av de sterkeste tegnene på at alt liv har felles opphav, og det er grunnen til at genteknologi i det hele tatt virker.`,
    { feil: "Mange slår opp antikodonet eller DNA-kodonet i tabellen.", rett: "Tabellen gjelder for mRNA. Antikodonet til AUG er UAC, og slår du opp UAC, får du feil aminosyre (Tyr)." },
    { tenk: "Et protein har 150 aminosyrer. Genet er 4000 basepar langt. Hvor blir det av resten?", svar: "150 aminosyrer og stopp trenger $151 \\cdot 3 = 453$ baser. Det meste av resten er introner, som klippes ut. Noe er også områder foran og bak som ikke oversettes, men som styrer når og hvor mye genet leses." }
  ], oppg: [
    { grad: 1, sp: "Hva er antikodonet til hvert kodon, og hvilken aminosyre får vi?\na) AUG\nb) GCU\nc) UUC", svar: "a) UAC, Met\nb) CGA, Ala\nc) AAG, Phe\n(Antikodonene er skrevet 3′ til 5′, så de står rett under kodonet.)" },
    { grad: 2, sp: "Templattråden er 3′-TAC CGA AAG GTT ACT-5′. Skriv mRNA og aminosyrekjeden.", svar: "mRNA: 5′-AUG GCU UUC CAA UGA-3′.\nMet–Ala–Phe–Gln, så stopp." },
    { grad: 3, sp: "Hvor mange ulike mRNA kan gi kjeden Met–Trp–Lys–stopp? Hvor mange kan gi Met–Leu–Ser–stopp?", svar: "Met: 1, Trp: 1, Lys: 2, stopp: 3. $1 \\cdot 1 \\cdot 2 \\cdot 3 = 6$.\nMet: 1, Leu: 6, Ser: 6, stopp: 3. $1 \\cdot 6 \\cdot 6 \\cdot 3 = 108$." },
    { grad: 4, sp: "Nirenberg-gruppen lager et RNA der U og C kommer annenhver gang: UCUCUCUCU… Kjeden som dannes, veksler mellom to aminosyrer. Hvilke? Forklar hvorfor dette støtter at koden leses tre og tre. Hva ville skjedd hvis den ble lest to og to?", svar: "Tre og tre gir UCU CUC UCU CUC …, altså Ser og Leu annenhver gang.\nTo og to ville gitt UC UC UC …, og det er bare ett kodeord. Da ville kjeden hatt én slags aminosyre. Et oddetall gir to vekslende kodeord, et partall gir ett. Forsøket viser altså at lengden er et oddetall, og sammen med andre forsøk peker det mot tre." },
    { grad: 5, sp: "Et gen har tre eksoner på 90, 60 og 120 baser. Ekson 2 kan enten tas med eller hoppes over. I et annet gen er ekson 2 på 61 baser. Drøft hva alternativ spleising gjør med proteinet i de to tilfellene, og hvorfor slik spleising kan være en fordel for organismen.", svar: "60 kan deles på 3. Hoppes ekson 2 over, mangler proteinet 20 aminosyrer, men resten er likt. Det kan gi et protein som mangler én del, for eksempel festet til membranen, og som derfor gjør en litt annen jobb.\n61 kan ikke deles på 3. Hoppes det over, forskyves leserammen i ekson 3. Alt etterpå blir annerledes, og ofte kommer det et stoppkodon tidlig. Slikt mRNA blir gjerne brutt ned.\nFordelen er at ett gen kan gi ulike proteiner i ulike celler eller til ulike tider, uten at DNA-et må bli lengre. Ulempen er at det må styres nøye, for feil i spleisingen kan gi sykdom." }
  ] },
  { navn: "Når teksten endres", ferd: ["bi2-mutasjoner"], antall: [2, 1, 1, 1, 1], inn: [
    `Du har omtrent 60 bokstaver i DNA-et ditt som verken moren eller faren din har. Det har alle. Nesten ingen av dem merkes. En endring i arvestoffet heter **mutasjon**, og ordet betyr ikke at det er farlig. Det betyr bare endring.

Uten mutasjoner ville alt som lever, fortsatt vært like den første cellen. De er kilden til alle nye **alleler**, altså varianter av gener.

### Én base byttes

Når én base byttes med en annen, heter det **punktmutasjon**. Hva som skjer med proteinet, kan du lese rett ut av kodontabellen:

- **Taus:** Det nye kodonet betyr det samme. Proteinet er uendret.
- **Endret aminosyre** (missense): Én aminosyre er byttet. Det kan bety ingenting eller alt, etter hvor i proteinet den sitter.
- **Stopp** (nonsense): Kodonet blir et stoppkodon, og kjeden blir for kort.

### Én base forsvinner

Faller én base ut, eller kommer det en ekstra, blir alt etterpå forskjøvet. Prøv å fjerne én bokstav fra HAN SÅR TRE, og del i grupper på tre igjen: HAN ÅRT RE. Det heter **leserammemutasjon** (rammeskift) og ødelegger som regel proteinet. Mangler det *tre* baser på rad, går det ofte bedre. Da er rammen den samme.`,
    { f: lesramme(), t: "Det samme mRNA-et med tre ulike feil. Rødt viser hva som er endret." },
    { eks: "Hos mennesker med sigdcellesykdom er kodon nummer 6 i genet for den ene kjeden i hemoglobin endret fra GAG til GUG. Hva slags mutasjon er det, og hvorfor får den så stor virkning?", navn: "Én bokstav i hemoglobinet", los: ["**Slå opp:** GAG er glutaminsyre (Glu). GUG er valin (Val).", "**Type:** punktmutasjon, endret aminosyre.", "**Hvor sitter den?** På utsiden av proteinet. Glutaminsyre er ladd og trives i vann. Valin skyr vann.", "**Følgen:** Når oksygenet er sluppet, klistrer hemoglobinmolekylene seg sammen i lange fibrer. De røde blodcellene blir sigdformede og setter seg fast i små blodårer.", "**Tenk videre:** Den som har arvet varianten bare fra den ene forelderen, blir sjelden syk, og er bedre beskyttet mot malaria. Derfor er varianten vanlig der malaria er vanlig. Om en mutasjon er god eller dårlig, avhenger av miljøet."] },
    `Mutasjoner kan også ligge *utenfor* den delen av genet som blir til protein. Treffer de et område som styrer når genet leses, blir proteinet likt, men mengden eller tidspunktet endres.

### Hele kromosomer

Skiller et kromosompar seg ikke i meiosen, får kjønnscellen ett for mye eller ett for lite. Blir den befruktet, får barnet for eksempel tre av kromosom 21. Det heter **trisomi 21** og gir Downs syndrom. Biter av kromosomer kan også bli doblet, snudd eller flyttet.

Hos planter og fisk kan hele kromosomsettet dobles uten at det er galt. Det var det som skjedde med forfaren til laksen for 80 millioner år siden.`,
    { f: F.bilde("karyotype", { kjonn: "XX", ekstra: 21, navn: ["par", "kjonn"], anim: false }), t: "Et kromosomsett med tre av kromosom 21. Tell selv i den nederste raden." },
    `### Hvor kommer de fra?

De fleste er feil i kopieringen som ikke ble rettet. **Mutagener** gir flere: UV-stråling, radioaktiv stråling og stoffer i tobakksrøyk. En mutasjon i en **kroppscelle** arves ikke, men kan bidra til kreft. En mutasjon i en **kjønnscelle** kan havne i hver eneste celle hos neste generasjon.

Mutasjoner er *tilfeldige* i én bestemt forstand: De kommer ikke fordi organismen trenger dem. Laksen får ikke en mutasjon som tåler varme fordi elva blir varm. Men finnes den fra før, kan den bli vanligere.

### Stokkingen

Mutasjoner lager nye kort. **Meiosen** stokker dem. Tre ting gir nye blandinger:

1. **Overkrysning:** Kromosomene i et par bytter biter.
2. **Uavhengig fordeling:** Hvert par legger seg tilfeldig vei. Med 23 par gir det $2^{23} \\approx 8{,}4$ millioner ulike kjønnsceller.
3. **Befruktning:** Hvilken sædcelle som møter hvilken eggcelle, er tilfeldig.

### Gener og miljø

**Genotypen** er allelene du har. **Fenotypen** er det som synes eller kan måles. Miljøet kan gi ulike fenotyper av samme genotype. En hannunge av laks som har vokst godt, kan bli kjønnsmoden i elva, 15 centimeter lang, og befrukte egg fra en hunn på 80. Broren hans, som vokste litt dårligere, svømmer til havs og kommer hjem som storlaks. Genene har betydning for hvor grensen går, men maten avgjør hvilken side av den fisken havner på.`,
    { f: fenokurver(), t: "Én egenskap styrt av ett gen, og én styrt av mange gener og miljøet." },
    { feil: "«Bakterien muterte for å overleve medisinen.»", rett: "Mutasjonen var der tilfeldigvis fra før, hos noen få. Medisinen drepte de andre. Skriv «hadde» og «overlevde», ikke «for å»." },
    { tenk: "En forsker finner to laks med nøyaktig samme mutasjon i samme gen, i to ulike elver. Nevn to forklaringer. Hvordan kan hen finne ut hvilken som er riktig?", svar: "De kan ha arvet den fra en felles forfar, eller den kan ha oppstått to ganger. Hen kan lese DNA-et på begge sider av mutasjonen. Er det likt et langt stykke, har de trolig arvet hele biten. Er omgivelsene ulike, taler det for at mutasjonen har oppstått hver for seg (eller at den er så gammel at overkrysning har byttet ut omgivelsene)." }
  ], oppg: [
    { grad: 1, sp: "Hva slags mutasjon er dette? Bruk kodontabellen.\na) UAC blir til UAU\nb) UAC blir til UAA\nc) UAC blir til CAC\nd) UAC mister C", svar: "a) taus (begge er Tyr)\nb) stopp\nc) endret aminosyre (Tyr til His)\nd) leserammemutasjon" },
    { grad: 2, sp: "mRNA: 5′-AUG GGU CAU UUA GAA UGA-3′. Skriv aminosyrekjeden. Så forsvinner den første G-en i det andre kodonet. Skriv den nye kjeden.", svar: "Met–Gly–His–Leu–Glu, så stopp.\nUten G-en: AUG GUC AUU UAG AAU GA. Det gir Met–Val–Ile, og så stopp (UAG)." },
    { grad: 3, sp: "Laks har 29 par kromosomer (de fleste laks i Europa). Hvor mange ulike kjønnsceller kan én laks lage bare ved uavhengig fordeling? Hvor mange ulike kombinasjoner gir det hos avkommet til to laks?", svar: "$2^{29} = 536\\,870\\,912$, altså over 500 millioner.\nTo foreldre: $2^{29} \\cdot 2^{29} = 2^{58} \\approx 2{,}9 \\cdot 10^{17}$. Og da er ikke overkrysning regnet med." },
    { grad: 4, sp: "Av alle punktmutasjoner i det tredje stedet i et kodon er mange tause, mens nesten ingen i det andre stedet er det. Forklar ut fra kodontabellen. Hva tror du skjer med forskjellen mellom to arter over lang tid på de to stedene?", svar: "Kodoner i samme rute har samme første og andre base. I mange ruter betyr alle fire det samme, for eksempel GCU, GCC, GCA og GCG, som alle er Ala. Da gjør det ingenting at den tredje byttes. Byttes den andre, havner du i en annen kolonne og får nesten alltid en annen aminosyre.\nTause mutasjoner er nesten aldri skadelige, så de blir ikke luket bort. Over lang tid vil to arter derfor få flest forskjeller i det tredje stedet. Slik kan forskere anslå hvor lenge siden artene skilte lag." },
    { grad: 5, sp: "«Høyden din er 80 prosent arvelig.» En elev tolker det slik: «Av mine 180 centimeter kommer 144 fra genene og 36 fra maten.» Forklar hva som er galt, og hva tallet egentlig handler om. Bruk en åker med korn som eksempel: samme frøblanding sådd i god og i dårlig jord.", svar: "Tallet handler om *forskjellene* mellom folk i en bestemt gruppe, ikke om hvor mange centimeter som kommer fra hva. At 80 prosent er arvelig, betyr at mesteparten av forskjellene i høyde i den gruppen henger sammen med forskjeller i gener. Høyden til én person er et resultat av begge deler, og kan ikke deles opp.\nÅkeren: Såes frøblandingen i helt lik, god jord, skyldes forskjellene *innenfor* åkeren nesten bare gener. Det samme gjelder i den dårlige åkeren. Likevel er forskjellen *mellom* åkrene bare miljø. Høy arvelighet innenfor to grupper sier altså ingenting om hvorfor gruppene er ulike.\nTallet gjelder dessuten bare der og da. I et land med stor forskjell i mat blir den arvelige andelen mindre." }
  ] },

  { navn: "Bryterne", ferd: ["bi2-genregulering"], antall: [2, 1, 1, 1, 1], inn: [
    `Cellene i hornhinnen din er gjennomsiktige. Cellene i leveren er fulle av enzymer. Begge har det samme DNA-et. Forskjellen er hvilke gener de *bruker*. Å slå gener av og på heter **genregulering**.

### En bakterie som sparer

I 1961 beskrev François Jacob og Jacques Monod hvordan en bryter kan virke. De arbeidet med tarmbakterien *E. coli*. Den foretrekker glukose, men kan også leve av melkesukker, **laktose**, hvis den lager tre bestemte proteiner. Å lage dem når det ikke er laktose, ville vært sløsing.

Genene for de tre ligger etter hverandre i DNA-et med én felles bryter. En slik gruppe heter **operon**, og denne heter **lac-operonet**. Foran genene ligger **promotoren**, der RNA-polymerasen fester seg, og **operatoren**, der bryteren sitter.`,
    { f: F.bilde("genregulering", { navn: true, anim: false }), t: "Øverst er det ingen laktose, og genene er av. Nederst er det laktose, og genene er på." },
    `**Uten laktose** sitter et protein, **repressoren**, på operatoren og sperrer veien. **Med laktose** fester et stoff laget av laktosen seg til repressoren. Den endrer form og slipper taket. Det er det samme prinsippet som i et allosterisk enzym. Når laktosen er spist opp, setter repressoren seg på plass igjen.

Er det glukose også? Da trenger bakterien ikke bry seg om laktosen. RNA-polymerasen fester seg dårlig alene, og trenger hjelp av en **aktivator**. Den virker bare når det er lite glukose.`,
    { tab: [["Glukose", "Laktose", "Repressor", "Genene"], ["ja", "nei", "sperrer", "av"], ["nei", "nei", "sperrer", "av"], ["ja", "ja", "borte", "svakt på"], ["nei", "ja", "borte", "helt på"]], t: "To brytere i samme krets. Bare den siste raden gir full fart." },
    { eks: "En mutant av *E. coli* lager lac-enzymene hele tiden, også uten laktose. Gi to mulige forklaringer, og foreslå hvordan de kan skilles.", navn: "Feilsøking i et operon", los: ["**Hva holder genene av?** Repressoren på operatoren. En av de to må være ødelagt.", "**Mulighet 1:** Genet for repressoren er skadet. Da finnes det ingen repressor som virker.", "**Mulighet 2:** Operatoren er endret, så repressoren ikke får feste.", "**Forsøket:** Gi bakterien et ekstra, friskt gen for repressoren på en liten ring av DNA.", "**Tolk:** Repressoren kan flyte fritt i cellen. Var feilen i repressorgenet, blir enzymene nå slått av. Er feilen i operatoren, hjelper det ikke. Slik fant Jacob og Monod ut at repressoren er et løst molekyl, mens operatoren er et sted."] },
    `### Dyr og planter har flere brytere

Hos oss er hvert gen omgitt av mange bindingssteder. **Transkripsjonsfaktorer** er proteiner som fester seg der. Noen hjelper RNA-polymerasen i gang, andre bremser. Det er *kombinasjonen* som avgjør, omtrent som en safe med flere nøkler. Bryterne kan ligge langt fra genet, for DNA-et bøyer seg så de kommer nær.

Signaler utenfra kan sette det i gang. Kortisol går inn i cellen, fester seg til en reseptor, og sammen blir de en transkripsjonsfaktor.

### Pakkingen

DNA er surret rundt proteiner som heter **histoner**. Er det tett pakket, kommer ingen til. **Metylgrupper** på DNA-et går ofte sammen med at genet er av. **Acetylgrupper** på histonene løsner pakkingen. Slike merker heter **epigenetikk**. Rekkefølgen på basene er uendret, men bruken er en annen.`,
    { f: F.bilde("epigenetikk", { navn: true, anim: false }), t: "Tett pakket og stille øverst. Åpent og i bruk nederst." },
    `Merkene kopieres når cellen deler seg. Derfor blir en levercelle til to leverceller. Et eksempel du kan se: Hos katter ligger et gen for oransje pels på X-kromosomet. Hunner har to X, og tidlig i fosterlivet slås ett av dem av, tilfeldig hvilket i hver celle. Alle cellene som stammer fra den, holder fast på valget. Har katten ett oransje og ett svart allel, blir pelsen flekkete.

**Hvor langt kan vi gå?** Mat, stress og røyking kan endre merker i kroppen. Men det meste blir visket ut når kjønnsceller og fostre lages. Hos noen planter arves slike merker i flere generasjoner. Hos mennesker er det usikkert og omdiskutert. Påstander om at «du kan arve bestemors traumer i genene», går mye lenger enn forskningen.

### Laksen bygger om gjellene

Gjellene i en fisk er fulle av pumper som flytter salt. I ferskvann må laksen pumpe salt *inn*, for vannet drar det ut av den. I havet må den pumpe *ut*. En lakseunge som slippes rett i sjøen, dør av det. En smolt klarer det.

Norske forskere har målt mRNA for pumpen gjennom våren. Den finnes i flere utgaver fra ulike gener. Én utgave dominerer i ferskvann, en annen i sjøvann.`,
    { f: smoltbryter(), t: "Mens fisken fortsatt er i elva, bytter den pumpe. (Skjematisk, etter Nilsen m.fl. 2007.)" },
    `Se på tidspunktet. Saltvannsutgaven slås på i *ferskvann*, før fisken har kjent sjø. Bryteren styres av dagslengden og hormoner, ikke av saltet. Fisken gjør seg klar til en reise den ikke har vært på.

Forskerne målte også laks fra en stamme som har vært stengt inne i ferskvann i tusenvis av år. Der uteble mye av vårøkningen. Genene var der, men bryteren ble ikke lenger slått på i tide. Det du ikke bruker, er det ingen som retter.`,
    { feil: "«Celler blir ulike fordi de mister genene de ikke trenger.»", rett: "Nesten alle celler beholder alle genene. Det er derfor det går an å lage et helt dyr av kjernen i en kroppscelle. (Røde blodceller hos pattedyr er et unntak. De kvitter seg med hele kjernen.)" },
    { tenk: "Et gen kan også reguleres *etter* at det er lest. Nevn to måter, og en fordel med det.", svar: "mRNA kan brytes ned fort eller sakte. RNA-et kan spleises på ulike måter. Proteinet kan ligge klart og bli slått på av et fosfat eller et annet stoff. Fordelen med å vente er fart: Et ferdig protein kan slås på med en gang, mens det tar tid å lese et gen og bygge et nytt." }
  ], oppg: [
    { grad: 1, sp: "Hva er det?\na) stedet der RNA-polymerasen fester seg\nb) proteinet som sperrer lac-operonet\nc) stedet der sperren sitter\nd) proteiner som DNA er surret rundt", svar: "a) promotor\nb) repressor\nc) operator\nd) histoner" },
    { grad: 2, sp: "Er lac-genene av, svakt på eller helt på?\na) bare glukose i næringen\nb) bare laktose\nc) begge deler\nd) først begge, og så er glukosen brukt opp", svar: "a) av\nb) helt på\nc) svakt på\nd) helt på når glukosen er brukt opp" },
    { grad: 3, sp: "Bakterier dyrkes med litt glukose og mye laktose. Antallet vokser fort, står så stille i en halvtime, og vokser så igjen. Forklar formen på kurven.", svar: "Først bruker bakteriene glukosen. Aktivatoren virker ikke, og det lages lite av enzymene for laktose.\nNår glukosen er slutt, virker aktivatoren. Repressoren er allerede borte fordi det er laktose. Genene leses for fullt, men det tar tid å lage mRNA og protein, så veksten står stille imens.\nNår enzymene er på plass, vokser bakteriene igjen, nå på laktose." },
    { grad: 4, sp: "En repressor er endret slik at den ikke kan binde laktose. En annen er endret slik at den ikke kan binde DNA. Hva skjer med lac-genene i hvert tilfelle, med og uten laktose? En bakterie har begge utgavene av genet samtidig. Hva skjer da?", svar: "Kan ikke binde laktose: Repressoren slipper aldri. Genene er av, både med og uten laktose.\nKan ikke binde DNA: Repressoren sperrer aldri. Genene er på, også uten laktose (helt på når det er lite glukose).\nBegge samtidig: Den første sitter på operatoren og slipper aldri, så genene er av. Den andre er til ingen nytte. Den første utgaven vinner." },
    { grad: 5, sp: "Overskrift i en avis: «Stress endrer genene dine, og barna arver det.» Skriv et leserinnlegg på 120–150 ord som retter det som er galt, og beholder det som er riktig. Begrunn hva du har tatt med.", svar: "Riktig: Stress kan endre hvilke gener som *brukes*, blant annet fordi kortisol virker gjennom en transkripsjonsfaktor. Noen epigenetiske merker kan også endres.\nGalt: Genene, altså rekkefølgen på basene, endres ikke av stress. Og det er ikke vist at slike merker arves hos mennesker: Det meste viskes ut når kjønnsceller og fostre lages. Studier av familier kan vise en sammenheng, men barn av stressede foreldre deler også hjem og oppvekst, så det kan være andre årsaker.\nEt godt innlegg er kort, forklarer forskjellen på gen og genbruk uten fagspråk, sier hva som er usikkert, og latterliggjør ingen." }
  ] },

  { navn: "Test deg selv", km: "KM6284", inn: [
    `Oppgavene blander alt fra kapitlet. Finn først ut *hvilket molekyl* du har fått. Skriv det ned før du gjør noe annet, for de fleste feilene skjer der.`,
    { tab: [["Du får …", "Gjør dette"], ["den kodende tråden", "bytt T med U, så har du mRNA"], ["templattråden", "skriv det som passer til, med U"], ["mRNA", "finn AUG, del i tre, slå opp"], ["antikodoner", "skriv kodonene først, så slår du opp"], ["en aminosyrekjede", "flere mRNA er mulige, regn ut hvor mange"]], t: "Hvor begynner du?" },
    { eks: "Et protein mangler i leveren, men finnes i muskelen til samme fisk. En elev sier: «Leveren må ha en mutasjon.» Finn en bedre forklaring, og et forsøk som kan prøve den.", navn: "Er det genet eller bryteren?", los: ["**Hva vet vi?** Begge organene stammer fra samme befruktede egg og har samme DNA.", "**Bedre forklaring:** Genet er slått av i leveren.", "**Forsøket:** Les DNA-et i begge. Er det likt, er det ikke en mutasjon.", "**Så:** Mål mRNA. Mangler det i leveren, er genet ikke lest. Finnes mRNA, men ikke protein, skjer reguleringen senere.", "**Husk hvorfor:** Hver måling fjerner én mulighet. Du trenger begge."] },
    `### Tre setninger som gir poeng

Når du skal forklare hvordan et gen gir en egenskap, må du innom fire stasjoner: DNA, mRNA, protein og egenskap. De fleste hopper fra den første til den siste. «Laksen har et gen for å bli stor» forklarer ingenting. Skriv i stedet hva genet koder for, hva proteinet *gjør*, og hva det betyr for fisken. Vet du ikke hva proteinet gjør, så skriv det. Det er også kunnskap.

### Konvolutten: én bokstav

I 2015 sammenlignet to forskergrupper DNA fra laks som hadde kommet hjem etter ett år i havet, med laks som hadde vært der i flere. Den ene gruppen brukte fisk fra 57 bestander i Europa. Hvor er arvestoffet forskjellig?

Metoden er enkel å forstå og krevende å gjøre. Du leser DNA-et til mange fisk på mange tusen steder. For hvert sted spør du: Er en av variantene vanligere hos dem som kom tidlig hjem? Men her ligger en felle fra kapittel 1. Undersøker du 200 000 steder med grensen p < 0,05, får du rundt 10 000 treff bare ved flaks. Derfor må grensen være svært mye strengere, og funnet må gjentas i andre elver. Du må også passe på slektskap. Kommer de fleste storlaksene fra samme elv, finner du alt som er spesielt for den elva, ikke det som gjør dem store.

De ventet hundrevis av steder med litt virkning hver, slik det er med høyde hos mennesker. I stedet pekte alt på ett sted, på kromosom 25. Der ligger et gen med det lite minneverdige navnet *vgll3*. Det alene forklarte 39 prosent av forskjellene i hvor gammel laksen er når den gyter.

Hva gjør proteinet? Det er ikke en muskel eller et hormon. Det er med på å styre hvilke andre gener som slås på, blant annet i fettvev og i kjønnsorganer. Altså en bryter for brytere. Det samme genet er funnet hos mennesker, i nærheten av varianter som henger sammen med når vi kommer i puberteten.

Laks som kommer tidlig hjem, har oftest aminosyren Met på plass nummer 54 i proteinet. De som blir lenge ute, har Thr. Ørret og røye har også Thr. Forskerne vet ennå ikke sikkert om det er akkurat dette byttet som virker, eller noe rett ved siden av. Men se i kodontabellen: Fra Thr (ACG) til Met (AUG) er det én eneste bokstav.

Den bokstaven sitter i hudresten på skjellet i konvolutten. Der har den ligget siden fisken ble tatt, og den er like leselig enten fisken het storlaks eller smålaks.`,
    { tab: [["En art", "En stamme", "Et sted"], ["Alle laks har genet vgll3. Det har du også.", "Hvor vanlig hver variant er, skifter fra elv til elv.", "Dagslengde og mat avgjør når mange av bryterne slås på."]], t: "Tre svar, etter kapittel 3." },
    `Men hvordan får man ut én bestemt bokstav av tre milliarder, fra en tørr flekk hud? Det er verktøyene i neste kapittel.`
  ], oppg: [
    { grad: 1, sp: "Sett i rekkefølge fra størst til minst: gen, kromosom, nukleotid, kodon, genom.", svar: "genom, kromosom, gen, kodon, nukleotid" },
    { grad: 2, sp: "Bare ett kodon betyr Met. Hvilket kodon for Thr kan bli til Met ved at én base byttes? Hvilken base må byttes, og i hvilket sted i kodonet?", svar: "Met er AUG. Thr er ACU, ACC, ACA eller ACG. Bare ACG skiller seg i én base. Den midterste, C, må byttes med U." },
    { grad: 3, sp: "Tre utdrag av samme gen fra tre laks, den kodende tråden:\nA: ATG ACG GTT CAA\nB: ATG ATG GTT CAA\nC: ATG ACG GTC CAA\nOversett dem. Hvilke av fiskene lager det samme proteinet?", svar: "A: Met–Thr–Val–Gln. B: Met–Met–Val–Gln. C: Met–Thr–Val–Gln.\nA og C lager det samme. GTT og GTC (GUU og GUC i mRNA) betyr begge Val, så forskjellen er taus." },
    { grad: 4, sp: "En oppdretter vil at laksen skal vokse seg stor før den blir kjønnsmoden, og holder lyset på i merdene om vinteren. Forklar hvordan lys kan påvirke når fisken blir kjønnsmoden, uten at arvestoffet endres. Kan oppdretteren også velge en arvelig vei?", svar: "Dagslengden er et signal som virker gjennom hjernen og hormoner. Hormonene påvirker transkripsjonsfaktorer, som slår gener for kjønnsmodning av eller på. Med lys hele vinteren får fisken ikke det signalet den vanligvis bruker, og modningen utsettes hos mange. Basene i DNA-et er de samme.\nArvelig vei: Velge foreldre med den varianten av vgll3 som gir sen kjønnsmodning. Da følger egenskapen med til avkommet. De to virkemidlene kan brukes sammen." },
    { grad: 5, sp: "To forskergrupper undersøker en stamme med uvanlig små laks.\nGruppe 1: «Det er genene. Vi fant en variant av et vekstgen som er vanligere her enn i andre elver.»\nGruppe 2: «Det er maten. Når vi flytter unger herfra til et anlegg med mye fôr, blir de større enn søsknene i elva.»\nKan begge ha rett? Planlegg et forsøk som kan vise hvor mye hver av dem forklarer.", svar: "Ja. Gruppe 2 viser at miljøet betyr noe, men ikke at det er hele forklaringen. Gruppe 1 viser bare en sammenheng: Varianten kan være vanlig uten å være årsaken.\nForsøket: Ta egg fra mange foreldre i den småvokste stammen og fra en vanlig stamme. Oppdrett begge i samme anlegg, med likt fôr, lik temperatur og lik tetthet, og helst også begge med lite fôr. Da får vi fire grupper.\nEr stammene like store når forholdene er like, er forskjellen i naturen miljø. Er det fortsatt forskjell, er en del arvelig. Er forskjellen stor med mye mat og liten med lite, virker gener og miljø sammen.\nMange familier i hver gruppe trengs, for søsken ligner hverandre. Til slutt kan man undersøke om de med varianten av vekstgenet vokser dårligere *innenfor* samme familie og kar. Da er det vanskelig å forklare med miljø." }
  ] }
  ],
  samf: F.bilde("translasjon", { navn: ["mrna", "trna", "kjede"], anim: false }),
  sam: [
    "Hershey og Chase viste at DNA er arvestoffet. Meselson og Stahl viste at kopieringen er semikonservativ: én gammel og én ny tråd.",
    "A passer med T, G med C. Nye nukleotider kan bare festes i 3′-enden. Derfor lages lagtråden i biter.",
    "Transkripsjon: DNA til mRNA i kjernen, med U for T. Spleising: Intronene klippes ut. Translasjon: Ribosomet leser tre baser om gangen.",
    "Kodontabellen gjelder for mRNA. Start ved AUG, stopp ved UAA, UAG eller UGA.",
    "Punktmutasjoner er tause, gir endret aminosyre eller stopp. Én base for lite forskyver leserammen.",
    "Mutasjoner er tilfeldige og lager nye alleler. Overkrysning, uavhengig fordeling og befruktning blander dem.",
    "Celler er ulike fordi de bruker ulike gener. Lac-operonet er på når det er laktose og lite glukose.",
    "Transkripsjonsfaktorer og pakking styrer genene hos dyr og planter. Epigenetiske merker endrer bruken, ikke rekkefølgen på basene.",
    "Fenotypen er et resultat av gener og miljø sammen."
  ] }
]];
}
